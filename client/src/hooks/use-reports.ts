import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { getToken } from "./use-auth";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Helper for authorized fetch
async function authFetch(url: string, options: RequestInit = {}) {
  const token = getToken();
  const headers = {
    ...options.headers,
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const res = await fetch(url, { ...options, headers });
  
  if (res.status === 401) {
    window.location.href = "/"; // Simple redirect on auth failure
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Request failed");
  }
  
  return res;
}

export function useReports() {
  return useQuery({
    queryKey: [api.reports.list.path],
    queryFn: async () => {
      const res = await authFetch(api.reports.list.path);
      return api.reports.list.responses[200].parse(await res.json());
    },
    retry: false,
  });
}

export function useReport(id: number) {
  return useQuery({
    queryKey: [api.reports.get.path, id],
    queryFn: async () => {
      const url = api.reports.get.path.replace(":id", String(id));
      const res = await authFetch(url);
      return api.reports.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useGenerateReport() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: z.infer<typeof api.reports.generate.input>) => {
      const res = await authFetch(api.reports.generate.path, {
        method: api.reports.generate.method,
        body: JSON.stringify(data),
      });
      return api.reports.generate.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.reports.list.path] });
      toast({
        title: "Report Generated!",
        description: "Your business analysis is ready.",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error.message,
      });
    },
  });
}
