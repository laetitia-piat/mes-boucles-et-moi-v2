import type { Category } from "@/lib/types";
import { apiFetch } from "../api";

export function getCategories() {
  return apiFetch<Category[]>("/categories/");
}

export function getCategory(slug: string) {
  return apiFetch<Category>(`/categories/${slug}/`);
}
