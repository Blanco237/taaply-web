"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import * as authService from "@/services/auth";
import { User } from "@/types";
import { useRouter } from "nextjs-toploader/app";

// Hook to get current user
export function useUser() {
  return useQuery({
    queryKey: queryKeys.auth.user(),
    queryFn: authService.getMe,
  });
}

export function useGoogleAuth() {
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.googleAuth(),
    onSuccess: (data, _, __, context) => {
      context.client.setQueryData(queryKeys.auth.user(), data.user);
      router.push("/");
    },
  });
}

// Hook for logout mutation
export function useLogout() {
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: (_, __, ___, context) => {
      context.client.clear();
      router.push("/login");
    },
  });
}

// Hook to check auth status
export function useAuthStatus() {
  const { data: user, isLoading } = useUser();

  return {
    user: user as User | null,
    isAuthenticated: !!user,
    isLoading,
  };
}
