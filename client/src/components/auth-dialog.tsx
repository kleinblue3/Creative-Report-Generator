import { useState } from "react";
import { useSendOtp, useVerifyOtp } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2, ArrowRight, Mail, KeyRound } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultOrderId?: string;
}

export function AuthDialog({ open, onOpenChange, defaultOrderId = "" }: AuthDialogProps) {
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [orderId, setOrderId] = useState(defaultOrderId);
  const [otp, setOtp] = useState("");

  const sendOtp = useSendOtp();
  const verifyOtp = useVerifyOtp();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendOtp.mutateAsync({ email, orderId: orderId || undefined });
    setStep("otp");
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    await verifyOtp.mutateAsync({ email, code: otp, orderId: orderId || undefined });
    window.location.href = "/dashboard"; // Redirect on success
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md overflow-hidden border-0 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 z-0 pointer-events-none" />
        
        <DialogHeader className="relative z-10 space-y-3">
          <DialogTitle className="text-2xl font-display text-center">
            {step === "email" ? "Start Your Journey" : "Verify Email"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {step === "email" 
              ? "Enter your Xiaohongshu order details to access the platform." 
              : `We sent a 4-digit code to ${email}`}
          </DialogDescription>
        </DialogHeader>

        <div className="relative z-10 mt-4">
          <AnimatePresence mode="wait">
            {step === "email" ? (
              <motion.form
                key="email-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSendOtp}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="orderId">Order ID (Xiaohongshu)</Label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="orderId"
                      placeholder="e.g., S12345678"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      className="pl-9 bg-white/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-9 bg-white/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full btn-gradient mt-4" 
                  disabled={sendOtp.isPending}
                >
                  {sendOtp.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <ArrowRight className="w-4 h-4 mr-2" />
                  )}
                  {sendOtp.isPending ? "Sending Code..." : "Continue"}
                </Button>
              </motion.form>
            ) : (
              <motion.form
                key="otp-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleVerifyOtp}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="otp" className="sr-only">Verification Code</Label>
                  <Input
                    id="otp"
                    placeholder="0000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                    className="text-center text-3xl tracking-[1em] font-mono h-16 bg-white/50 border-primary/20"
                    maxLength={4}
                    autoFocus
                  />
                  <p className="text-xs text-center text-muted-foreground">
                    Enter the 4-digit code sent to your email
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Button 
                    type="submit" 
                    className="w-full btn-gradient"
                    disabled={verifyOtp.isPending || otp.length !== 4}
                  >
                    {verifyOtp.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : null}
                    Verify & Enter
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="ghost" 
                    className="w-full text-xs text-muted-foreground"
                    onClick={() => setStep("email")}
                  >
                    Change email or resend
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
