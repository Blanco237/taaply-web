import { signInWithPopup } from "firebase/auth";
import { getFirebaseAuth, getGoogleProvider } from "@/lib/firebase/config";
import { apiClient, setToken, removeToken, getToken } from "@/services/api";
import { AuthResponse, User } from "@/types";

export async function googleAuth(): Promise<AuthResponse> {
  const auth = getFirebaseAuth();
  const googleProvider = getGoogleProvider();

  if (!auth || !googleProvider) {
    throw new Error(
      "Firebase is not configured. Please set up Firebase credentials."
    );
  }

  const result = await signInWithPopup(auth, googleProvider);
  const name = result.user.displayName;
  const email = result.user.email;

  const response = await apiClient.post<AuthResponse>("/auth/google", {
    email,
    name,
  });
  setToken(response.data.accessToken);
  return response.data;
}

export async function logout(): Promise<void> {
  removeToken();
  return;
}

export async function getMe(): Promise<User | null> {
  const token = getToken();
  if (!token) return null;

  try {
    const res = await apiClient.get<AuthResponse>("/auth/me");
    return res.data.user;
  } catch {
    removeToken();
    return null;
  }
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
