import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useQueueStore } from '@/store/queueStore';
import type { Department } from '@/types/queue';
import { DEPARTMENTS } from '@/types/queue';

type Step = 'name' | 'phone' | 'department' | 'done';

const GenerateTokenPage = () => {
  const navigate = useNavigate();
  const generateToken = useQueueStore((s) => s.generateToken);
  
  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState<Department | null>(null);
  const [generatedToken, setGeneratedToken] = useState<ReturnType<typeof generateToken> | null>(null);

  const handleNameSubmit = () => {
    if (name.trim().length >= 2) setStep('phone');
  };

  const handlePhoneSubmit = () => {
    if (phone.trim().length >= 7) setStep('department');
  };

  const handleDepartmentSelect = (dept: Department) => {
    setDepartment(dept);
    const token = generateToken(name.trim(), phone.trim(), dept);
    setGeneratedToken(token);
    setStep('done');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border px-6 py-4">
        <button onClick={() => navigate('/')} className="font-display text-2xl font-800 tracking-tight text-foreground">
          Queue<span className="text-primary">Care</span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          {/* Step: Name */}
          <div className={`transition-opacity duration-300 ${step === 'name' ? 'opacity-100' : 'opacity-60 pointer-events-none'}`}>
            <label className="block font-display text-2xl font-700 text-foreground mb-4">
              What is your name?
            </label>
            {step === 'name' ? (
              <div className="flex gap-3">
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="text-lg py-6"
                  onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                  autoFocus
                />
                <Button onClick={handleNameSubmit} disabled={name.trim().length < 2} className="px-6 py-6">
                  Next
                </Button>
              </div>
            ) : (
              <p className="text-lg text-foreground font-body">{name}</p>
            )}
          </div>

          {/* Step: Phone */}
          {(step === 'phone' || step === 'department' || step === 'done') && (
            <div className={`mt-8 transition-opacity duration-300 ${step === 'phone' ? 'opacity-100' : 'opacity-60 pointer-events-none'}`}>
              <label className="block font-display text-2xl font-700 text-foreground mb-4">
                What is your phone number?
              </label>
              {step === 'phone' ? (
                <div className="flex gap-3">
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    type="tel"
                    className="text-lg py-6"
                    onKeyDown={(e) => e.key === 'Enter' && handlePhoneSubmit()}
                    autoFocus
                  />
                  <Button onClick={handlePhoneSubmit} disabled={phone.trim().length < 7} className="px-6 py-6">
                    Next
                  </Button>
                </div>
              ) : (
                <p className="text-lg text-foreground font-body">{phone}</p>
              )}
            </div>
          )}

          {/* Step: Department */}
          {(step === 'department' || step === 'done') && (
            <div className={`mt-8 transition-opacity duration-300 ${step === 'department' ? 'opacity-100' : 'opacity-60 pointer-events-none'}`}>
              <label className="block font-display text-2xl font-700 text-foreground mb-4">
                Select your department
              </label>
              {step === 'department' ? (
                <div className="grid grid-cols-2 gap-3">
                  {DEPARTMENTS.map((dept) => (
                    <Button
                      key={dept}
                      variant="outline"
                      onClick={() => handleDepartmentSelect(dept)}
                      className="py-6 text-lg font-display font-600 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {dept}
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-lg text-foreground font-body">{department}</p>
              )}
            </div>
          )}

          {/* Step: Token Result */}
          {step === 'done' && generatedToken && (
            <div className="mt-10 crossfade-enter">
              <div className="bg-card border-2 border-primary rounded-lg p-8 text-center">
                <p className="text-sm font-display font-600 text-muted-foreground uppercase tracking-wider mb-2">Your Token</p>
                <p className="font-display text-6xl font-800 text-primary mb-4">{generatedToken.token_number}</p>
                <div className="flex justify-center gap-8 text-sm text-muted-foreground">
                  <div>
                    <p className="font-display font-600 text-foreground text-2xl">{generatedToken.position}</p>
                    <p>Queue Position</p>
                  </div>
                  <div>
                    <p className="font-display font-600 text-foreground text-2xl">{generatedToken.estimated_wait} min</p>
                    <p>Est. Wait</p>
                  </div>
                </div>

                {/* Progress bar anchor - the "Live Token" signature moment */}
                <div className="mt-6">
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full progress-animate"
                      style={{ width: `${Math.max(5, 100 - ((generatedToken.position || 1) / ((generatedToken.position || 1) + 1)) * 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Your position in the queue</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => navigate('/queue')} className="flex-1">
                  View Live Queue
                </Button>
                <Button onClick={() => { setStep('name'); setName(''); setPhone(''); setDepartment(null); setGeneratedToken(null); }} className="flex-1">
                  New Token
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GenerateTokenPage;
