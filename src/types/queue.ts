export type Department = 'OPD' | 'Lab' | 'Pharmacy' | 'Consultation';

export type TokenStatus = 'waiting' | 'serving' | 'served' | 'skipped' | 'priority';

export interface Token {
  token_id: string;
  user_name: string;
  phone_number: string;
  department: Department;
  token_number: string;
  status: TokenStatus;
  created_time: Date;
  position?: number;
  estimated_wait?: number;
}

export interface SmsLog {
  message_id: string;
  phone_number: string;
  message_content: string;
  direction: 'inbound' | 'outbound';
  timestamp: Date;
}

export const DEPARTMENTS: Department[] = ['OPD', 'Lab', 'Pharmacy', 'Consultation'];

export const DEPARTMENT_PREFIXES: Record<Department, string> = {
  OPD: 'A',
  Lab: 'B',
  Pharmacy: 'C',
  Consultation: 'D',
};

export const AVG_SERVICE_TIME: Record<Department, number> = {
  OPD: 5,
  Lab: 8,
  Pharmacy: 3,
  Consultation: 10,
};

export const STATUS_LABELS: Record<TokenStatus, string> = {
  waiting: 'Waiting',
  serving: 'Now Serving',
  served: 'Served',
  skipped: 'Skipped',
  priority: 'Priority',
};
