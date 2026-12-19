export type Collection = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  is_active: boolean;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  is_active: boolean;
};

export type Product = {
  id: number;
  reference: string;
  name: string;
  description: string;
  price: string;
  stock: number;
  image: string | null;
  is_active: boolean;
  is_featured: boolean;
  category: number;
  category_name: string;
  category_slug: string | null;
  collection_name: string | null;
  collection_slug: string | null;
  average_rating: number | null;
  reviews_count: number;
  reviews: {
    id: number;
    customer_name: string;
    rating: number;
    comment: string;
    created_at: string;
  }[];
};

export type CollectionDetail = Collection & {
  products: Product[];
};
