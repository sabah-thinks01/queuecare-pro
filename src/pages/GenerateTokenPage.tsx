import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useQueueStore } from '@/store/queueStore';
import type { Department } from '@/types/queue';
import { DEPARTMENTS } from '@/types/queue';
import Navbar from '@/components/Navbar';

type Step = 'name' | 'phone' | 'department' | 'done';

const GenerateTokenPage = () => {
  const navigate = useNavigate();
  const generateToken = useQueueStore((s) => s.generateToken);
  const cancelToken = useQueueStore((s) => s.cancelToken);

  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState<Department | null>(null);
  const [generatedToken, setGeneratedToken] = useState<ReturnType<typeof generateToken> | null>(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);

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

  const handleNewToken = () => {
    setStep('name');
    setName('');
    setPhone('');
    setDepartment(null);
    setGeneratedToken(null);
  };

  const handleLeaveQueue = () => {
    if (generatedToken) {
      cancelToken(generatedToken.token_id);
    }
    setShowCancelDialog(false);
    handleNewToken();
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          {/* Token Result — full screen when done */}
          {step === 'done' && generatedToken ? (
            <div className="animate-fade-in">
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

              <p className="text-center text-muted-foreground mt-6 italic font-body">
                "Grab a seat. We'll handle the rest."
              </p>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => navigate('/queue')} className="flex-1">
                  View Live Queue
                </Button>
                <Button onClick={handleNewToken} className="flex-1">
                  New Token
                </Button>
              </div>

              <Button
                variant="outline"
                onClick={() => setShowCancelDialog(true)}
                className="w-full mt-3 border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                Leave Queue
              </Button>

              <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Leave Queue?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to leave the queue? Your token will be cancelled.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setShowCancelDialog(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleLeaveQueue}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Confirm
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ) : (
            <>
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
              {(step === 'phone' || step === 'department') && (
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
              {step === 'department' && (
                <div className="mt-8 animate-fade-in">
                  <label className="block font-display text-2xl font-700 text-foreground mb-4">
                    Select your department
                  </label>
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
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default GenerateTokenPage;
