import Cookies from "js-cookie";
import axios, { AxiosInstance } from "axios";
import APP_CONSTANTS from "@/lib/constants";

const API_URL = APP_CONSTANTS.API_URL;
const TOKEN_KEY = APP_CONSTANTS.TOKEN_KEY;

interface APIResponse<T> {
  data: T;
  message: string;
  success: boolean;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  content: Array<T>;
  first: boolean;
  last: boolean;
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

// Get auth token from cookies
export function getToken(): string | undefined {
  return Cookies.get(TOKEN_KEY);
}

// Set auth token in cookies
export function setToken(token: string): void {
  Cookies.set(TOKEN_KEY, token, {
    expires: 1,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });
}

// Remove auth token from cookies
export function removeToken(): void {
  Cookies.remove(TOKEN_KEY);
}

// Base API client with authentication
class ApiClient {
  private client: AxiosInstance;

  constructor(baseUrl: string) {
    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Add auth token to requests
    this.client.interceptors.request.use((config) => {
      const token = getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        this.client.defaults.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        const message =
          error.response?.data?.message || error.message || "An error occurred";
        return Promise.reject(new Error(message));
      }
    );
  }

  async get<T>(
    endpoint: string,
    params?: Record<string, string>
  ): Promise<APIResponse<T>> {
    const response = await this.client.get<APIResponse<T>>(endpoint, {
      params,
    });
    return response.data;
  }

  async post<T>(endpoint: string, data?: unknown): Promise<APIResponse<T>> {
    const response = await this.client.post<APIResponse<T>>(endpoint, data);
    return response.data;
  }

  async put<T>(endpoint: string, data?: unknown): Promise<APIResponse<T>> {
    const response = await this.client.put<APIResponse<T>>(endpoint, data);
    return response.data;
  }

  async delete<T>(endpoint: string): Promise<APIResponse<T>> {
    const response = await this.client.delete<APIResponse<T>>(endpoint);
    return response.data;
  }
}

export const apiClient = new ApiClient(API_URL);
