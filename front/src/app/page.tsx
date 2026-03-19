import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PostCard } from "@/components/blog/PostCard";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { api } from "@/lib/api";
import type { Post, Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pulse — Ideas Worth Reading",
};

export const revalidate = 60;

async function getData(): Promise<{ posts: Post[]; categories: Category[] }> {
  try {
    const [posts, categories] = await Promise.all([
      api.posts.list(),
      api.categories.list(),
    ]);
    return { posts, categories };
  } catch {
    return { posts: [], categories: [] };
  }
}

export default async function HomePage() {
  const { posts, categories } = await getData();

  const publishedPosts = posts
    .filter((p) => p.status === 1)
    .sort((a, b) => (b.published_at ?? 0) - (a.published_at ?? 0));

  const featuredPosts = publishedPosts.slice(0, 3);
  const recentPosts = publishedPosts.slice(3, 9);

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <Hero />

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#0077CC] mb-1">Featured</p>
                <h2 className="text-2xl font-bold text-[#09090B]">
                  This week&apos;s picks
                </h2>
              </div>
              <Link
                href="/blog"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-[#0077CC] hover:text-[#0060A8] link-underline"
              >
                View all
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  categories={categories}
                  variant="featured"
                />
              ))}
            </div>
          </section>
        )}

        {/* Recent Posts */}
        {recentPosts.length > 0 && (
          <section className="bg-[#FAFAF8] border-t border-[#E4E4E7] py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-[#09090B]">
                  Recent Posts
                </h2>
                <Link
                  href="/blog"
                  className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-[#0077CC] hover:text-[#0060A8] link-underline"
                >
                  See more
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {recentPosts.map((post) => (
                  <PostCard key={post.id} post={post} categories={categories} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Empty state */}
        {publishedPosts.length === 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F4F4F5] flex items-center justify-center mx-auto mb-5">
                <Sparkles size={28} className="text-[#0077CC]" />
            </div>
            <h2 className="text-2xl font-bold text-[#09090B] mb-2">
              No posts yet
            </h2>
            <p className="text-[#71717A] mb-6">
              Be the first to publish something amazing.
            </p>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#FF6B35] hover:bg-[#E55E2B] rounded-lg transition-colors"
            >
              Start writing
              <ArrowRight size={16} />
            </Link>
          </section>
        )}

        {/* Categories */}
        {categories.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <h2 className="text-2xl font-bold text-[#09090B] mb-5">
              Explore Topics
            </h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <Link key={cat.id} href={`/blog?category=${cat.slug}`}>
                  <CategoryBadge category={cat} size="md" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

