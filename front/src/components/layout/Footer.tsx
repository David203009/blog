import Link from "next/link";
import { Zap, Github, Twitter, Rss } from "lucide-react";

const footerLinks = [
  {
    title: "Navigate",
    links: [
      { href: "/", label: "Home" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/auth/login", label: "Sign In" },
      { href: "/auth/register", label: "Register" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#0077CC] to-[#FF6B35]">
                <Zap size={16} strokeWidth={2.5} className="text-white" />
              </span>
              <span className="font-bold text-xl text-white">Pulse</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              A place for thoughtful writing. Ideas that spark conversation,
              fuel creativity, and shape tomorrow.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="#"
                aria-label="GitHub"
                className="hover:text-white transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                aria-label="RSS"
                className="hover:text-white transition-colors"
              >
                <Rss size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-semibold text-sm mb-3">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} Pulse. All rights reserved.</p>
          <p>Built with Next.js &amp; FastAPI ⚡</p>
        </div>
      </div>
    </footer>
  );
}
