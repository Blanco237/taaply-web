import { apiClient } from "@/services/api";
import { Task, CreateTaskDTO, UpdateTaskDTO, TaskFilters } from "@/types";

// Get all tasks with optional filters
export async function getTasks(filters?: TaskFilters): Promise<Task[]> {
  const params: Record<string, string> = {};

  if (filters?.status) params.status = filters.status;
  if (filters?.priority) params.priority = filters.priority;
  if (filters?.categoryId) params.categoryId = filters.categoryId;
  if (filters?.search) params.search = filters.search;
  if (filters?.sortBy) params.sortBy = filters.sortBy;
  if (filters?.sortOrder) params.sortOrder = filters.sortOrder;

  return apiClient.get<Task[]>("/tasks", params);
}

// Get single task by ID
export async function getTask(id: string): Promise<Task> {
  return apiClient.get<Task>(`/tasks/${id}`);
}

// Create a new task
export async function createTask(data: CreateTaskDTO): Promise<Task> {
  return apiClient.post<Task>("/tasks", data);
}

// Update an existing task
export async function updateTask(
  id: string,
  data: UpdateTaskDTO
): Promise<Task> {
  return apiClient.put<Task>(`/tasks/${id}`, data);
}

// Delete a task
export async function deleteTask(id: string): Promise<void> {
  return apiClient.delete(`/tasks/${id}`);
}
