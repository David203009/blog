import type { Post, Category, User, TokenResponse, RegisterRequest, PostCreate } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const { headers: optHeaders, ...restOptions } = options ?? {};
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...optHeaders },
    ...restOptions,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "Request failed");
  }

  return res.json() as Promise<T>;
}

function authHeaders(): HeadersInit {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("auth_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  auth: {
    login: (data: { email: string; password: string }): Promise<TokenResponse> =>
      request("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },

  users: {
    create: (data: RegisterRequest): Promise<User> =>
      request("/user", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    getById: (id: number): Promise<User> =>
      request(`/user/${id}`, {
        headers: authHeaders(),
      }),
  },

  posts: {
    list: (): Promise<Post[]> => request("/posts"),

    byId: (id: number): Promise<Post> => request(`/post/${id}`),

    bySlug: async (slug: string): Promise<Post | undefined> => {
      const posts = await request<Post[]>("/posts");
      return posts.find((p) => p.slug === slug);
    },

    byUserId: (userId: number): Promise<Post[]> =>
      request(`/post/user/${userId}`, {
        headers: authHeaders(),
      }),

    create: (data: PostCreate): Promise<Post> =>
      request("/post", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(data),
      }),

    update: (id: number, data: PostCreate): Promise<Post> =>
      request(`/post/${id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(data),
      }),

    remove: (id: number): Promise<Post> =>
      request(`/post/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      }),

    changeStatus: (id: number, status: number): Promise<Post> =>
      request(`/post/${id}/status?status=${status}`, {
        method: "PATCH",
        headers: authHeaders(),
      }),
  },

  categories: {
    list: (): Promise<Category[]> => request("/categories"),
  },
};
