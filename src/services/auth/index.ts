import { signInWithPopup } from "firebase/auth";
import { getFirebaseAuth, getGoogleProvider } from "@/lib/firebase/config";
import { apiClient, setToken, removeToken, getToken } from "@/services/api";
import { AuthResponse, User, LoginDTO, RegisterDTO } from "@/types";

// Login with email and password
export async function login(credentials: LoginDTO): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(
    "/auth/login",
    credentials
  );
  setToken(response.token);
  return response;
}

// Register with email and password
export async function register(
  credentials: RegisterDTO
): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(
    "/auth/register",
    credentials
  );
  setToken(response.token);
  return response;
}

// Google OAuth - get Firebase token and send to backend
export async function googleAuth(): Promise<AuthResponse> {
  const auth = getFirebaseAuth();
  const googleProvider = getGoogleProvider();

  if (!auth || !googleProvider) {
    throw new Error(
      "Firebase is not configured. Please set up Firebase credentials."
    );
  }

  const result = await signInWithPopup(auth, googleProvider);
  const idToken = await result.user.getIdToken();

  const response = await apiClient.post<AuthResponse>("/auth/google", {
    idToken,
  });
  setToken(response.token);
  return response;
}

// Logout
export async function logout(): Promise<void> {
  try {
    await apiClient.post("/auth/logout");
  } finally {
    removeToken();
  }
}

// Get current user
export async function getMe(): Promise<User | null> {
  const token = getToken();
  if (!token) return null;

  try {
    return await apiClient.get<User>("/auth/me");
  } catch {
    removeToken();
    return null;
  }
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return !!getToken();
}
