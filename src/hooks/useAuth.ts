"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import * as authService from "@/services/auth";
import { LoginDTO, RegisterDTO, User } from "@/types";
import { useRouter } from "next/navigation";

// Hook to get current user
export function useUser() {
  return useQuery({
    queryKey: queryKeys.auth.user(),
    queryFn: authService.getMe,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
  });
}

// Hook for login mutation
export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (credentials: LoginDTO) => authService.login(credentials),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.auth.user(), data.user);
      router.push("/");
    },
  });
}

// Hook for registration mutation
export function useRegister() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (credentials: RegisterDTO) => authService.register(credentials),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.auth.user(), data.user);
      router.push("/");
    },
  });
}

// Hook for Google auth mutation
export function useGoogleAuth() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.googleAuth(),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.auth.user(), data.user);
      router.push("/");
    },
  });
}

// Hook for logout mutation
export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.auth.user(), null);
      queryClient.clear();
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
