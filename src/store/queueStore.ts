import { create } from 'zustand';
import type { Token, Department, TokenStatus, SmsLog } from '@/types/queue';
import { DEPARTMENT_PREFIXES, AVG_SERVICE_TIME } from '@/types/queue';

interface QueueState {
  tokens: Token[];
  smsLogs: SmsLog[];
  counters: Record<Department, number>;
  undoStack: { action: string; token: Token }[];

  generateToken: (name: string, phone: string, department: Department) => Token;
  callNext: (department: Department) => Token | null;
  markServed: (tokenId: string) => void;
  skipToken: (tokenId: string) => void;
  setPriority: (tokenId: string) => void;
  moveToWaiting: (tokenId: string) => void;
  undoLast: () => void;
  cancelToken: (tokenId: string) => void;
  getQueueByDepartment: (department: Department) => Token[];
  getNowServing: (department: Department) => Token | undefined;
  getWaitingCount: (department: Department) => number;
  getEstimatedWait: (department: Department, position: number) => number;
  addSmsLog: (log: Omit<SmsLog, 'message_id' | 'timestamp'>) => void;
}

export const useQueueStore = create<QueueState>((set, get) => ({
  tokens: [],
  smsLogs: [],
  counters: { OPD: 0, Lab: 0, Pharmacy: 0, Consultation: 0 },
  undoStack: [],

  generateToken: (name, phone, department) => {
    const state = get();
    const newCount = state.counters[department] + 1;
    const tokenNumber = `${DEPARTMENT_PREFIXES[department]}${newCount.toString().padStart(2, '0')}`;
    const waitingCount = state.getWaitingCount(department);

    const token: Token = {
      token_id: crypto.randomUUID(),
      user_name: name,
      phone_number: phone,
      department,
      token_number: tokenNumber,
      status: 'waiting',
      created_time: new Date(),
      position: waitingCount + 1,
      estimated_wait: (waitingCount + 1) * AVG_SERVICE_TIME[department],
    };

    set((s) => ({
      tokens: [...s.tokens, token],
      counters: { ...s.counters, [department]: newCount },
    }));

    return token;
  },

  callNext: (department) => {
    const state = get();
    // Priority tokens first, then by created_time
    const waiting = state.tokens
      .filter((t) => t.department === department && (t.status === 'waiting' || t.status === 'priority'))
      .sort((a, b) => {
        if (a.status === 'priority' && b.status !== 'priority') return -1;
        if (b.status === 'priority' && a.status !== 'priority') return 1;
        return a.created_time.getTime() - b.created_time.getTime();
      });

    if (waiting.length === 0) return null;

    const next = waiting[0];

    set((s) => ({
      tokens: s.tokens.map((t) => {
        if (t.token_id === next.token_id) return { ...t, status: 'serving' as TokenStatus };
        if (t.department === department && t.status === 'serving') return { ...t, status: 'served' as TokenStatus };
        return t;
      }),
      undoStack: [...s.undoStack, { action: 'callNext', token: next }],
    }));

    return next;
  },

  markServed: (tokenId) => {
    set((s) => ({
      tokens: s.tokens.map((t) =>
        t.token_id === tokenId ? { ...t, status: 'served' as TokenStatus } : t
      ),
      undoStack: [...s.undoStack, { action: 'markServed', token: s.tokens.find((t) => t.token_id === tokenId)! }],
    }));
  },

  skipToken: (tokenId) => {
    set((s) => ({
      tokens: s.tokens.map((t) =>
        t.token_id === tokenId ? { ...t, status: 'skipped' as TokenStatus } : t
      ),
      undoStack: [...s.undoStack, { action: 'skipToken', token: s.tokens.find((t) => t.token_id === tokenId)! }],
    }));
  },

  setPriority: (tokenId) => {
    set((s) => ({
      tokens: s.tokens.map((t) =>
        t.token_id === tokenId ? { ...t, status: 'priority' as TokenStatus } : t
      ),
    }));
  },

  moveToWaiting: (tokenId) => {
    set((s) => ({
      tokens: s.tokens.map((t) =>
        t.token_id === tokenId ? { ...t, status: 'waiting' as TokenStatus } : t
      ),
    }));
  },

  cancelToken: (tokenId) => {
    set((s) => ({
      tokens: s.tokens.filter((t) => t.token_id !== tokenId),
    }));
  },

  undoLast: () => {
    const state = get();
    const last = state.undoStack[state.undoStack.length - 1];
    if (!last) return;

    set((s) => ({
      tokens: s.tokens.map((t) =>
        t.token_id === last.token.token_id ? { ...t, status: last.token.status } : t
      ),
      undoStack: s.undoStack.slice(0, -1),
    }));
  },

  getQueueByDepartment: (department) => {
    return get()
      .tokens.filter((t) => t.department === department && (t.status === 'waiting' || t.status === 'priority'))
      .sort((a, b) => {
        if (a.status === 'priority' && b.status !== 'priority') return -1;
        if (b.status === 'priority' && a.status !== 'priority') return 1;
        return a.created_time.getTime() - b.created_time.getTime();
      });
  },

  getNowServing: (department) => {
    return get().tokens.find((t) => t.department === department && t.status === 'serving');
  },

  getWaitingCount: (department) => {
    return get().tokens.filter((t) => t.department === department && (t.status === 'waiting' || t.status === 'priority')).length;
  },

  getEstimatedWait: (department, position) => {
    return position * AVG_SERVICE_TIME[department];
  },

  addSmsLog: (log) => {
    set((s) => ({
      smsLogs: [
        ...s.smsLogs,
        { ...log, message_id: crypto.randomUUID(), timestamp: new Date() },
      ],
    }));
  },
}));
