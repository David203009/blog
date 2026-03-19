"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  FileText,
  AlertCircle,
  Globe,
  FileEdit,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Post } from "@/lib/types";

const STATUS_CONFIG: Record<number, { label: string; className: string; icon: React.ReactNode }> = {
  1: { label: "Draft", className: "bg-amber-50 text-amber-700 border border-amber-200", icon: <FileEdit size={11} /> },
  2: { label: "Published", className: "bg-emerald-50 text-emerald-700 border border-emerald-200", icon: <Globe size={11} /> },
};

function statusInfo(status: number) {
  return STATUS_CONFIG[status] ?? { label: "Archived", className: "bg-gray-100 text-gray-500 border border-gray-200", icon: null };
}

function Spinner() {
  return (
    <svg className="animate-spin h-5 w-5 text-[#0077CC]" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  const [posts, setPosts] = useState<Post[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState<number | null>(null);

  const loadPosts = useCallback(async (userId: number) => {
    setFetching(true);
    try {
      const data = await api.posts.byUserId(userId);
      setPosts(data.filter((p) => p.status !== 3));
    } catch {
      setError("Failed to load your posts.");
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/auth/login");
      return;
    }
    if (user) loadPosts(user.id);
  }, [user, isLoading, loadPosts, router]);

  async function handleToggleStatus(post: Post) {
    const next = post.status === 2 ? 1 : 2;
    setActionId(post.id);
    try {
      const updated = await api.posts.changeStatus(post.id, next);
      setPosts((prev) => prev.map((p) => (p.id === post.id ? updated : p)));
    } catch {
      setError("Failed to update status.");
    } finally {
      setActionId(null);
    }
  }

  async function handleDelete(post: Post) {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setActionId(post.id);
    try {
      await api.posts.remove(post.id);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } catch {
      setError("Failed to delete post.");
    } finally {
      setActionId(null);
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAFAF8]">
        {/* Page header — same pattern as /blog */}
        <section className="bg-white border-b border-[#E4E4E7]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0077CC] mb-2">
                Your workspace
              </p>
              <h1 className="text-3xl font-bold text-[#09090B]">My posts</h1>
              <p className="text-[#71717A] text-sm mt-1">
                {fetching
                  ? "Loading…"
                  : `${posts.length} post${posts.length !== 1 ? "s" : ""}`}
              </p>
            </div>
            <Link href="/dashboard/posts/new">
              <Button size="md" className="shrink-0">
                <Plus size={15} />
                New post
              </Button>
            </Link>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm">
              <AlertCircle size={15} className="shrink-0" />
              {error}
            </div>
          )}

          {fetching ? (
            <div className="flex justify-center py-24">
              <Spinner />
            </div>
          ) : posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#F4F4F5] flex items-center justify-center mb-5">
                <FileText size={28} className="text-[#A1A1AA]" />
              </div>
              <h3 className="font-semibold text-[#09090B] mb-1">No posts yet</h3>
              <p className="text-sm text-[#71717A] mb-6">Start writing and share your ideas with the world.</p>
              <Link href="/dashboard/posts/new">
                <Button size="md">
                  <Plus size={15} />
                  Write your first post
                </Button>
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E4E4E7] overflow-hidden">
              {posts.map((post, i) => {
                const { label, className, icon } = statusInfo(post.status);
                const busy = actionId === post.id;
                return (
                  <div
                    key={post.id}
                    className={`flex items-center gap-4 px-6 py-4 transition-colors hover:bg-[#FAFAF8] ${
                      i !== 0 ? "border-t border-[#F4F4F5]" : ""
                    }`}
                  >
                    {/* Status dot */}
                    <div className={`shrink-0 w-2 h-2 rounded-full ${
                      post.status === 2 ? "bg-emerald-500" : "bg-amber-400"
                    }`} />

                    {/* Title + slug */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#09090B] truncate">{post.title}</p>
                      <p className="text-xs text-[#A1A1AA] truncate mt-0.5">/{post.slug}</p>
                    </div>

                    {/* Status badge */}
                    <span className={`shrink-0 hidden sm:inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${className}`}>
                      {icon}
                      {label}
                    </span>

                    {/* Actions */}
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        onClick={() => handleToggleStatus(post)}
                        disabled={busy}
                        title={post.status === 2 ? "Unpublish" : "Publish"}
                        className="p-2 rounded-lg text-[#A1A1AA] hover:text-[#0077CC] hover:bg-[#EFF6FF] transition-colors disabled:opacity-40"
                      >
                        {busy ? <Spinner /> : post.status === 2 ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                      <Link
                        href={`/dashboard/posts/${post.id}/edit`}
                        className="p-2 rounded-lg text-[#A1A1AA] hover:text-[#09090B] hover:bg-[#F4F4F5] transition-colors"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() => handleDelete(post)}
                        disabled={busy}
                        title="Delete"
                        className="p-2 rounded-lg text-[#A1A1AA] hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-40"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
