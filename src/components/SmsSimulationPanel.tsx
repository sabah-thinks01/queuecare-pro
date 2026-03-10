import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useQueueStore } from '@/store/queueStore';
import { DEPARTMENTS, AVG_SERVICE_TIME } from '@/types/queue';
import type { Department } from '@/types/queue';

interface SmsMessage {
  direction: 'inbound' | 'outbound';
  text: string;
}

const SmsSimulationPanel = () => {
  const { generateToken, getWaitingCount, addSmsLog } = useQueueStore();
  const [smsInput, setSmsInput] = useState('');
  const [messages, setMessages] = useState<SmsMessage[]>([]);

  const handleSend = () => {
    const input = smsInput.trim().toUpperCase();
    if (!input) return;

    // Add inbound message
    const inbound: SmsMessage = { direction: 'inbound', text: smsInput.trim() };
    const newMessages = [...messages, inbound];

    addSmsLog({ phone_number: '+1-555-0100', message_content: smsInput.trim(), direction: 'inbound' });

    // Parse JOIN <DEPT>
    const match = input.match(/^JOIN\s+(.+)$/);
    let reply: string;

    if (match) {
      const deptInput = match[1].trim();
      const dept = DEPARTMENTS.find((d) => d.toUpperCase() === deptInput) as Department | undefined;

      if (dept) {
        const token = generateToken('SMS User', '+1-555-0100', dept);
        const ahead = (token.position ?? 1) - 1;
        const wait = ahead * AVG_SERVICE_TIME[dept];
        reply = `QueueCare:\nYour token is ${token.token_number} for ${dept}.\n${ahead} patient${ahead !== 1 ? 's' : ''} ahead of you.\nEstimated wait time: ${wait} minutes.`;
      } else {
        reply = `QueueCare:\nUnknown department "${deptInput}".\nAvailable: ${DEPARTMENTS.join(', ')}.\nSend: JOIN OPD`;
      }
    } else {
      reply = `QueueCare:\nInvalid command.\nTo join a queue, send:\nJOIN OPD\nJOIN Lab\nJOIN Pharmacy\nJOIN Consultation`;
    }

    addSmsLog({ phone_number: '+1-555-0100', message_content: reply, direction: 'outbound' });
    newMessages.push({ direction: 'outbound', text: reply });
    setMessages(newMessages);
    setSmsInput('');
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-display font-700 text-foreground">📱 SMS Simulation</h3>
        <p className="text-xs text-muted-foreground mt-1">Simulate feature phone SMS. Try: JOIN OPD</p>
      </div>

      {/* Message log */}
      <div className="px-4 py-3 max-h-64 overflow-y-auto space-y-2 min-h-[80px]">
        {messages.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">No messages yet. Send "JOIN OPD" to simulate.</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.direction === 'inbound' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] px-3 py-2 rounded-lg text-sm whitespace-pre-line ${
                msg.direction === 'inbound'
                  ? 'bg-primary text-primary-foreground rounded-br-none'
                  : 'bg-secondary text-secondary-foreground rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border flex gap-2">
        <Input
          value={smsInput}
          onChange={(e) => setSmsInput(e.target.value)}
          placeholder="Type SMS command (e.g. JOIN OPD)"
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="text-sm"
        />
        <Button onClick={handleSend} size="sm" disabled={!smsInput.trim()}>
          Send
        </Button>
      </div>
    </div>
  );
};

export default SmsSimulationPanel;
