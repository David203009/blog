"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ImageIcon, Link2, AlertCircle, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { api } from "@/lib/api";
import type { Post, Category, PostCreate } from "@/lib/types";

interface PostFormProps {
  authorId: number;
  initial?: Post;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function PostForm({ authorId, initial }: PostFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initial);

  const [form, setForm] = useState({
    title: initial?.title ?? "",
    slug: initial?.slug ?? "",
    content: initial?.content ?? "",
    coverage_image_url: initial?.coverage_image_url ?? "",
    category_id: initial?.category_id?.toString() ?? "",
  });
  const [slugEdited, setSlugEdited] = useState(isEditing);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.categories.list().then(setCategories).catch(() => {});
  }, []);

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const title = e.target.value;
    setForm((prev) => ({
      ...prev,
      title,
      slug: slugEdited ? prev.slug : slugify(title),
    }));
  }

  function handleSlugChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSlugEdited(true);
    setForm((prev) => ({ ...prev, slug: e.target.value }));
  }

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) { setError("Title is required."); return; }
    if (!form.slug.trim()) { setError("Slug is required."); return; }
    if (!form.content.trim()) { setError("Content is required."); return; }

    const payload: PostCreate = {
      title: form.title.trim(),
      slug: form.slug.trim(),
      content: form.content.trim(),
      author_id: authorId,
      coverage_image_url: form.coverage_image_url.trim() || undefined,
      category_id: form.category_id ? parseInt(form.category_id, 10) : undefined,
    };

    setLoading(true);
    try {
      if (isEditing && initial) {
        await api.posts.update(initial.id, payload);
      } else {
        await api.posts.create(payload);
      }
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
          <AlertCircle size={15} className="shrink-0" />
          {error}
        </div>
      )}

      <Input
        label="Title"
        type="text"
        value={form.title}
        onChange={handleTitleChange}
        placeholder="My awesome post"
        required
      />

      <Input
        label="Slug"
        type="text"
        value={form.slug}
        onChange={handleSlugChange}
        placeholder="my-awesome-post"
        hint="Used in the URL — auto-generated from the title."
        required
        icon={<Link2 size={14} />}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Content</label>
        <textarea
          value={form.content}
          onChange={set("content")}
          rows={16}
          placeholder="Write your post here…"
          required
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900
            placeholder:text-gray-400 bg-white
            focus:outline-none focus:ring-2 focus:ring-[#0077CC]/20 focus:border-[#0077CC]
            hover:border-[#A1A1AA] transition-all duration-200 resize-y"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Cover image URL"
          type="url"
          value={form.coverage_image_url}
          onChange={set("coverage_image_url")}
          placeholder="https://…"
          icon={<ImageIcon size={14} />}
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Category</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <Tag size={14} />
            </span>
            <select
              value={form.category_id}
              onChange={set("category_id")}
              className="w-full pl-10 pr-4 rounded-xl border border-gray-200 py-3 text-sm text-gray-900
                bg-white focus:outline-none focus:ring-2 focus:ring-[#0077CC]/20 focus:border-[#0077CC]
                hover:border-[#A1A1AA] transition-all duration-200 appearance-none"
            >
              <option value="">No category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#F4F4F5]">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/dashboard")}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {isEditing ? "Save changes" : "Publish post"}
        </Button>
      </div>
    </form>
  );
}
