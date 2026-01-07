import { apiClient } from "@/services/api";
import { Category, CreateCategoryDTO, UpdateCategoryDTO } from "@/types";

// Get all categories
export async function getCategories(): Promise<Category[]> {
  const response = await apiClient.get<Category[]>("/categories");
  return response.data;
}

// Get single category by ID
export async function getCategory(id: string): Promise<Category> {
  const response = await apiClient.get<Category>(`/categories/${id}`);
  return response.data;
}

// Create a new category
export async function createCategory(
  data: CreateCategoryDTO
): Promise<Category> {
  const response = await apiClient.post<Category>("/categories", data);
  return response.data;
}

// Update an existing category
export async function updateCategory(
  id: string,
  data: UpdateCategoryDTO
): Promise<Category> {
  const response = await apiClient.put<Category>(`/categories/${id}`, data);
  return response.data;
}

// Delete a category
export async function deleteCategory(id: string): Promise<void> {
  const response = await apiClient.delete(`/categories/${id}`);
}
