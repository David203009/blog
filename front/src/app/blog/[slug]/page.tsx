import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Eye, Clock, User } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { api } from "@/lib/api";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await api.posts.bySlug(slug);
    if (!post) return { title: "Post not found" };
    return {
      title: post.title,
      description: post.content.slice(0, 160),
    };
  } catch {
    return { title: "Post not found" };
  }
}

function formatDate(timestamp: number | null): string {
  if (!timestamp) return "Draft";
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function readingTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

const PLACEHOLDER_BG = [
  "bg-[#0D4F8C]",
  "bg-[#1E2D40]",
  "bg-[#2C2C3E]",
  "bg-[#7D3000]",
];

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  let post;
  let categories;

  try {
    [post, categories] = await Promise.all([
      api.posts.bySlug(slug),
      api.categories.list(),
    ]);
  } catch {
    notFound();
  }

  if (!post) notFound();

  const category = categories?.find((c) => c.id === post.category_id);
  const placeholder = PLACEHOLDER_BG[post.id % PLACEHOLDER_BG.length];

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative h-72 sm:h-96 overflow-hidden">
          {post.coverage_image_url ? (
            <Image
              src={post.coverage_image_url}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <div className={`w-full h-full ${placeholder}`}>
              <div className="absolute inset-0 dot-pattern opacity-15" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

          {/* Back link */}
          <div className="absolute top-6 left-0 right-0 max-w-3xl mx-auto px-4 sm:px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              <ArrowLeft size={14} />
              Back to blog
            </Link>
          </div>
        </section>

        {/* Content */}
        <article className="max-w-3xl mx-auto px-4 sm:px-6 -mt-16 relative z-10 pb-16">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-6 sm:p-10">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                {category && <CategoryBadge category={category} size="md" />}
                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Calendar size={12} />
                  {formatDate(post.published_at)}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock size={12} />
                  {readingTime(post.content)}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-400 ml-auto">
                  <Eye size={12} />
                  {post.views_count} views
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-6">
                {post.title}
              </h1>

              {/* Author */}
              <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0077CC] to-[#FF6B35] flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Author #{post.author_id}
                  </p>
                  <p className="text-xs text-gray-400">Contributor</p>
                </div>
              </div>

              {/* Content */}
              <div className="prose-content">
                {post.content.split("\n").map((paragraph, i) =>
                  paragraph.trim() ? (
                    <p key={i}>{paragraph}</p>
                  ) : (
                    <br key={i} />
                  ),
                )}
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
