import type { Category } from "@/lib/types";

const COLORS = [
  "bg-[#EBF4FB] text-[#0077CC] border-[#C3DFF5]",
  "bg-orange-50 text-orange-600 border-orange-200",
  "bg-slate-100 text-slate-600 border-slate-200",
  "bg-[#FFF3EE] text-[#FF6B35] border-[#FECDBA]",
  "bg-sky-50 text-sky-600 border-sky-200",
  "bg-stone-100 text-stone-600 border-stone-200",
  "bg-blue-50 text-blue-600 border-blue-200",
  "bg-amber-50 text-amber-600 border-amber-200",
];

interface CategoryBadgeProps {
  category: Pick<Category, "id" | "name">;
  size?: "sm" | "md";
}

export function CategoryBadge({ category, size = "sm" }: CategoryBadgeProps) {
  const colorClass = COLORS[category.id % COLORS.length];
  const sizeClass =
    size === "md"
      ? "px-3 py-1 text-sm font-semibold"
      : "px-2.5 py-0.5 text-xs font-medium";

  return (
    <span
      className={`inline-flex items-center rounded-full border ${colorClass} ${sizeClass}`}
    >
      {category.name}
    </span>
  );
}
