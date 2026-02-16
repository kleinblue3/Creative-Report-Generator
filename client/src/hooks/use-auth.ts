import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Helper to manage token
export const getToken = () => localStorage.getItem("auth_token");
export const setToken = (token: string) => localStorage.setItem("auth_token", token);
export const removeToken = () => localStorage.removeItem("auth_token");

export function useSendOtp() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: { email: string; orderId?: string }) => {
      const res = await fetch(api.auth.sendOtp.path, {
        method: api.auth.sendOtp.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send OTP");
      }
      
      return api.auth.sendOtp.responses[200].parse(await res.json());
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error sending OTP",
        description: error.message,
      });
    },
  });
}

export function useVerifyOtp() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.auth.verifyOtp.input>) => {
      const res = await fetch(api.auth.verifyOtp.path, {
        method: api.auth.verifyOtp.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Invalid code");
      }

      const result = api.auth.verifyOtp.responses[200].parse(await res.json());
      setToken(result.token); // Save token immediately
      return result;
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Verification Failed",
        description: error.message,
      });
    },
  });
}

export function useLogout() {
  return () => {
    removeToken();
    window.location.href = "/";
  };
}
