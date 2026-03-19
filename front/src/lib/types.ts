export interface Post {
  id: number;
  title: string;
  content: string;
  slug: string;
  coverage_image_url: string | null;
  status: number;
  views_count: number;
  author_id: number;
  category_id: number | null;
  published_at: number | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export interface User {
  id: number;
  username: string;
  email: string;
  name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  is_active: number;
  is_admin: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  /** The backend hashes this field, so send the raw password here */
  password_hash: string;
  name?: string;
  last_name?: string;
}

export interface PostCreate {
  title: string;
  content: string;
  slug: string;
  coverage_image_url?: string;
  author_id: number;
  category_id?: number;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  exp: number;
}
