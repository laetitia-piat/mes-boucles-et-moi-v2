import { apiFetch } from "../api";
import type { Collection, CollectionDetail } from "../types";

export function getCollections() {
  return apiFetch<Collection[]>("/collections/");
}

export function getCollection(slug: string) {
  return apiFetch<CollectionDetail>(`/collections/${slug}/`);
}
