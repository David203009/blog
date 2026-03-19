"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { Search, Filter, BookOpen } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PostCard } from "@/components/blog/PostCard";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { api } from "@/lib/api";
import type { Post, Category } from "@/lib/types";
import { useSearchParams } from "next/navigation";

function BlogContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam,
  );

  useEffect(() => {
    Promise.all([api.posts.list(), api.categories.list()])
      .then(([p, c]) => {
        setPosts(p);
        setCategories(c);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filteredPosts = useMemo(() => {
    let result = posts.filter((p) => p.status === 1);

    if (selectedCategory) {
      const cat = categories.find((c) => c.slug === selectedCategory);
      if (cat) result = result.filter((p) => p.category_id === cat.id);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q),
      );
    }

    return result.sort(
      (a, b) => (b.published_at ?? 0) - (a.published_at ?? 0),
    );
  }, [posts, categories, selectedCategory, search]);

  return (
    <>
      {/* Page Header */}
      <section className="bg-white py-14 border-b border-[#E8E4DC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0077CC] mb-2">
            All Articles
          </p>
          <h1 className="text-4xl font-bold text-[#09090B] mb-3">The Blog</h1>
          <p className="text-[#71717A] text-base mb-8">
            {loading
              ? "Loading articles…"
              : `${filteredPosts.length} article${filteredPosts.length !== 1 ? "s" : ""} ${selectedCategory || search ? "found" : "published"}`}
          </p>

          {/* Search */}
          <div className="relative max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles…"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#E4E4E7] bg-white focus:outline-none focus:ring-2 focus:ring-[#0077CC]/20 focus:border-[#0077CC] transition-all"
            />
          </div>
        </div>
      </section>

      {/* Category filters */}
      {categories.length > 0 && (
        <section className="border-b border-gray-100 sticky top-16 bg-white/90 backdrop-blur-sm z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3 overflow-x-auto scrollbar-none">
            <Filter size={14} className="text-gray-400 shrink-0" />
            <button
              onClick={() => setSelectedCategory(null)}
              className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-semibold border transition-all ${
                selectedCategory === null
                  ? "bg-[#09090B] text-white border-[#09090B]"
                  : "text-[#71717A] border-[#E4E4E7] hover:text-[#09090B] hover:border-[#09090B]"
              }`}
            >
              All posts
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === cat.slug ? null : cat.slug,
                  )
                }
                className={`shrink-0 transition-all ${
                  selectedCategory === cat.slug ? "scale-105" : ""
                }`}
              >
                <CategoryBadge category={cat} size="sm" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Posts grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 h-80 animate-pulse"
              >
                <div className="h-44 bg-gray-100 rounded-t-2xl" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-100 rounded-full w-1/3" />
                  <div className="h-4 bg-gray-100 rounded-full w-3/4" />
                  <div className="h-3 bg-gray-100 rounded-full w-full" />
                  <div className="h-3 bg-gray-100 rounded-full w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <BookOpen size={24} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No articles found
            </h3>
            <p className="text-gray-500">
              {search || selectedCategory
                ? "Try a different search or category."
                : "Check back soon for new content!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} categories={categories} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-32 text-gray-400">
              <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          }
        >
          <BlogContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
