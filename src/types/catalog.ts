export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string | null;
  size: string | null;
  origin: string | null;
  description: string | null;
  specification: Record<string, string> | null;
  gallery: string[] | null;
  featured_videos: string[] | null;
  is_active: boolean;
  sort_order: number;
};

export type Variant = {
  id: string;
  product_id: string;
  label: string;
  qty: number;
  price: number | null;
  compare_at: number | null;
  is_highlight: boolean;
  is_draft: boolean;
  sort_order: number;
};

export type Testimonial = {
  id: number;
  product_id: string | null;
  author: string | null;
  location: string | null;
  variation: string | null;
  body: string;
  avatar_url: string | null;
  image_url: string | null;
  review_date: string | null;
  is_approved: boolean;
  is_seed: boolean;
  sort_order: number;
};

export type Faq = {
  id: number;
  category: string | null;
  question: string;
  answer: string;
  is_draft: boolean;
  sort_order: number;
};

export type NewOrder = {
  ref: string;
  full_name: string;
  phone: string;
  phone_alt: string | null;
  province: string;
  city: string;
  barangay: string;
  street: string;
  landmark: string | null;
  notes: string | null;
  subtotal: number | null;
  shipping_fee: number;
  total: number | null;
  payment_method: string;
  is_draft: boolean;
};

export type NewOrderItem = {
  product_id: string | null;
  variant_id: string | null;
  label: string;
  qty: number;
  price: number | null;
};
