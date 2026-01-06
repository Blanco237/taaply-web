// Domain Types and Enums

// Auth Provider Enum
export enum AuthProvider {
  EMAIL = "EMAIL",
  GOOGLE = "GOOGLE",
}

// Task Priority Enum (fixed, non-editable)
export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

// Task Status Enum
export enum Status {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  BLOCKED = "BLOCKED",
  COMPLETED = "COMPLETED",
}

// User interface
export interface User {
  id: string;
  email: string;
  authProvider: AuthProvider;
  createdAt: string;
}

// Category interface
export interface Category {
  id: string;
  name: string;
  color: string; // pastel hex value
  userId: string;
}

// Task interface
export interface Task {
  id: string;
  title: string;
  description?: string;
  categoryId?: string;
  category?: Category;
  priority: Priority;
  status: Status;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

// API Request/Response DTOs
export interface CreateTaskDTO {
  title: string;
  description?: string;
  categoryId?: string;
  priority: Priority;
  status: Status;
  dueDate?: string;
}

export interface UpdateTaskDTO extends Partial<CreateTaskDTO> {}

export interface CreateCategoryDTO {
  name: string;
  color: string;
}

export interface UpdateCategoryDTO extends Partial<CreateCategoryDTO> {}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  email: string;
  password: string;
}

export interface GoogleAuthDTO {
  idToken: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Task Filters
export interface TaskFilters {
  status?: Status;
  priority?: Priority;
  categoryId?: string;
  search?: string;
  sortBy?: "dueDate" | "priority" | "createdAt";
  sortOrder?: "asc" | "desc";
}
