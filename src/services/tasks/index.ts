import { apiClient, PaginatedResponse } from "@/services/api";
import { Task, CreateTaskDTO, UpdateTaskDTO, TaskFilters } from "@/types";

// Get all tasks with optional filters
export async function getTasks(
  filters?: TaskFilters
): Promise<PaginatedResponse<Task>> {
  const params: Record<string, string> = {};

  if (filters?.status) params.status = filters.status;
  if (filters?.priority) params.priority = filters.priority;
  if (filters?.categoryId) params.categoryId = filters.categoryId;
  if (filters?.search) params.search = filters.search;
  if (filters?.sortBy) params.sortBy = filters.sortBy;
  if (filters?.sortOrder) params.sortDir = filters.sortOrder;
  if (filters?.page !== undefined) params.page = filters.page.toString();
  if (filters?.size !== undefined) params.size = filters.size.toString();

  const response = await apiClient.get<PaginatedResponse<Task>>(
    "/tasks",
    params
  );
  return response.data;
}

// Get single task by ID
export async function getTask(id: string): Promise<Task> {
  const response = await apiClient.get<Task>(`/tasks/${id}`);
  return response.data;
}

// Create a new task
export async function createTask(data: CreateTaskDTO): Promise<Task> {
  const response = await apiClient.post<Task>("/tasks", data);
  return response.data;
}

// Update an existing task
export async function updateTask(
  id: string,
  data: UpdateTaskDTO
): Promise<Task> {
  const response = await apiClient.put<Task>(`/tasks/${id}`, data);
  return response.data;
}

// Delete a task
export async function deleteTask(id: string): Promise<void> {
  const response = await apiClient.delete(`/tasks/${id}`);
}
