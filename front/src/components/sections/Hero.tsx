import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-white border-b border-[#E4E4E7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
        {/* Eyebrow */}
        <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-[#0077CC] mb-8">
          <span className="block w-6 h-px bg-[#0077CC]" />
          Ideas Worth Reading
          <span className="block w-6 h-px bg-[#0077CC]" />
        </p>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#09090B] tracking-tight leading-[1.08] mb-6">
          Stories that{" "}
          <em className="gradient-text not-italic">spark</em>
          <br />
          curiosity and fuel ideas
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-[#71717A] leading-relaxed max-w-xl mx-auto mb-10">
          Thoughtful articles on technology, design, and the ideas shaping our
          world. Written by humans, for humans.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#FF6B35] hover:bg-[#E55E2B] rounded-lg transition-colors"
          >
            Browse all posts
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#09090B] border border-[#E4E4E7] hover:border-[#A1A1AA] rounded-lg transition-colors"
          >
            Start writing
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 flex items-center justify-center divide-x divide-[#E4E4E7]">
          {[
            { label: "Articles published", value: "100+" },
            { label: "Happy readers", value: "5K+" },
            { label: "Topics covered", value: "12+" },
          ].map(({ label, value }) => (
            <div key={label} className="px-10 sm:px-14">
              <div className="text-2xl font-bold text-[#09090B]">{value}</div>
              <div className="text-xs text-[#71717A] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
