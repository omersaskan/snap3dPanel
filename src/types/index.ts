export interface Category {
  id: string;
  name: string;
  item_count?: number;
  created_at?: string;
  user_id?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category_id?: string;
  image_url?: string;
  glb_url?: string;
  status: string;
  description?: string;
  created_at?: string;
  user_id?: string;
  categories?: { name: string };
}
