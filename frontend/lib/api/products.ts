import { apiFetch } from "../api";
import type { Product } from "../types";

export function getProducts() {
  return apiFetch<Product[]>("/products/");
}

export function getProduct(id: number) {
  return apiFetch<Product>(`/products/${id}/`);
}

export async function getProductsByCollection(
  slug: string,
): Promise<Product[]> {
  const products = await getProducts();

  return products.filter((product) => product.collection_slug === slug);
}

export async function getProductsByCategory(
  categoryId: number,
): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((product) => product.category === categoryId);
}
