import { apiClient } from "@/services/api";
import { Category, CreateCategoryDTO, UpdateCategoryDTO } from "@/types";

// Get all categories
export async function getCategories(): Promise<Category[]> {
  return apiClient.get<Category[]>("/categories");
}

// Get single category by ID
export async function getCategory(id: string): Promise<Category> {
  return apiClient.get<Category>(`/categories/${id}`);
}

// Create a new category
export async function createCategory(
  data: CreateCategoryDTO
): Promise<Category> {
  return apiClient.post<Category>("/categories", data);
}

// Update an existing category
export async function updateCategory(
  id: string,
  data: UpdateCategoryDTO
): Promise<Category> {
  return apiClient.put<Category>(`/categories/${id}`, data);
}

// Delete a category
export async function deleteCategory(id: string): Promise<void> {
  return apiClient.delete(`/categories/${id}`);
}
