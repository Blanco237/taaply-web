import { apiClient } from "@/services/api";
import { Category, CreateCategoryDTO, UpdateCategoryDTO } from "@/types";

export async function getCategories(): Promise<Category[]> {
  const response = await apiClient.get<Category[]>("/categories");
  return response.data;
}

export async function getCategory(id: string): Promise<Category> {
  const response = await apiClient.get<Category>(`/categories/${id}`);
  return response.data;
}

export async function createCategory(
  data: CreateCategoryDTO
): Promise<Category> {
  const response = await apiClient.post<Category>("/categories", data);
  return response.data;
}

export async function updateCategory(
  id: string,
  data: UpdateCategoryDTO
): Promise<Category> {
  const response = await apiClient.put<Category>(`/categories/${id}`, data);
  return response.data;
}

export async function deleteCategory(id: string): Promise<void> {
  const response = await apiClient.delete(`/categories/${id}`);
}
