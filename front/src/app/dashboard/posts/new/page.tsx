"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PostForm } from "@/components/blog/PostForm";
import { useAuth } from "@/context/AuthContext";

export default function NewPostPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) router.replace("/auth/login");
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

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
              New article
            </p>
            <h1 className="text-3xl font-bold text-[#09090B]">Create post</h1>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-2xl border border-[#E4E4E7] p-8">
            <PostForm authorId={user.id} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
