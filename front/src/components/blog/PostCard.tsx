import Link from "next/link";
import Image from "next/image";
import { Calendar, Eye, User } from "lucide-react";
import type { Post, Category } from "@/lib/types";
import { CategoryBadge } from "./CategoryBadge";

interface PostCardProps {
  post: Post;
  categories: Category[];
  variant?: "default" | "featured";
}

function formatDate(timestamp: number | null): string {
  if (!timestamp) return "Draft";
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function readingTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function excerpt(content: string, maxLength = 140): string {
  const plain = content.replace(/<[^>]*>/g, "");
  return plain.length > maxLength ? plain.slice(0, maxLength).trimEnd() + "…" : plain;
}

const PLACEHOLDER_BG = [
  "bg-[#0F2942]",
  "bg-[#1A1A2E]",
  "bg-[#1F1F1F]",
  "bg-[#2D1B00]",
  "bg-[#0D2B1F]",
];

export function PostCard({ post, categories, variant = "default" }: PostCardProps) {
  const category = categories.find((c) => c.id === post.category_id);
  const placeholder = PLACEHOLDER_BG[post.id % PLACEHOLDER_BG.length];

  if (variant === "featured") {
    return (
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <article className="relative h-full min-h-[320px] rounded-3xl overflow-hidden card-hover cursor-pointer">
          {/* Cover */}
          {post.coverage_image_url ? (
            <Image
              src={post.coverage_image_url}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className={`absolute inset-0 ${placeholder}`} />
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            {category && (
              <div className="mb-3">
                <CategoryBadge category={category} />
              </div>
            )}
            <h2 className="text-xl font-bold text-white leading-tight mb-2 line-clamp-2">
              {post.title}
            </h2>
            <p className="text-sm text-white/75 line-clamp-2 mb-3">
              {excerpt(post.content)}
            </p>
            <div className="flex items-center gap-3 text-white/60 text-xs">
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {formatDate(post.published_at)}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={11} />
                {post.views_count}
              </span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className="bg-white rounded-xl border border-[#E4E4E7] overflow-hidden h-full flex flex-col card-hover">
        {/* Cover */}
        <div className="relative h-44 shrink-0 overflow-hidden">
          {post.coverage_image_url ? (
            <Image
              src={post.coverage_image_url}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className={`w-full h-full ${placeholder}`}>
              <div className="absolute inset-0 dot-pattern opacity-15" />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-5">
          {category && (
            <div className="mb-2">
              <CategoryBadge category={category} />
            </div>
          )}
          <h2 className="font-bold text-[#09090B] leading-snug mb-2 line-clamp-2 group-hover:text-[#0077CC] transition-colors">
            {post.title}
          </h2>
          <p className="text-sm text-[#71717A] line-clamp-3 flex-1">
            {excerpt(post.content)}
          </p>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E4E4E7] text-xs text-[#71717A]">
            <span className="flex items-center gap-1">
              <User size={12} />
              Author #{post.author_id}
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {formatDate(post.published_at)}
              </span>
              <span className="text-gray-300">·</span>
              <span>{readingTime(post.content)}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
