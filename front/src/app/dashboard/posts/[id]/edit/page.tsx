"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PostForm } from "@/components/blog/PostForm";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import type { Post } from "@/lib/types";

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const { user, isLoading } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [fetching, setFetching] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/auth/login");
      return;
    }
    if (!user) return;

    const id = parseInt(String(params.id), 10);
    if (isNaN(id)) { setNotFound(true); setFetching(false); return; }

    api.posts.byId(id)
      .then((p) => {
        if (p.author_id !== user.id) { setNotFound(true); return; }
        setPost(p);
      })
      .catch(() => setNotFound(true))
      .finally(() => setFetching(false));
  }, [user, isLoading, params.id, router]);

  if (isLoading || fetching) return null;

  if (notFound) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#FAFAF8] flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#71717A] mb-4">Post not found.</p>
            <Link href="/dashboard" className="text-sm font-medium text-[#0077CC] hover:underline">
              Back to my posts
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAFAF8]">
        {/* Page header */}
        <section className="bg-white border-b border-[#E4E4E7]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#71717A] hover:text-[#09090B] transition-colors mb-4"
            >
              <ArrowLeft size={13} />
              My posts
            </Link>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0077CC] mb-1">
              Editing
            </p>
            <h1 className="text-3xl font-bold text-[#09090B] truncate">{post!.title}</h1>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-2xl border border-[#E4E4E7] p-8">
            <PostForm authorId={user!.id} initial={post!} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
