"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  AtSign,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Zap,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      await api.users.create({
        username: form.username,
        email: form.email,
        password_hash: form.password,
        name: form.name || undefined,
        last_name: form.last_name || undefined,
      });
      setSuccess(true);
      setTimeout(() => router.push("/auth/login"), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] px-4 py-12">
      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <span
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#0077CC] to-[#FF6B35] shadow-lg group-hover:shadow-[#E8E4DC] transition-shadow">
              <Zap size={18} strokeWidth={2.5} className="text-white" />
            </span>
            <span className="font-bold text-2xl text-gray-900">Pulse</span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md border border-[#E4E4E7] p-8">
          {success ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Account created!
              </h2>
              <p className="text-gray-500 text-sm">
                Redirecting you to sign in…
              </p>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <h1 className="text-2xl font-bold text-gray-900">
                  Create your account
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                  Join Pulse and start sharing your ideas.
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm">
                  <AlertCircle size={15} className="shrink-0" />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Jane"
                    autoComplete="given-name"
                    icon={<User size={14} />}
                  />
                  <Input
                    label="Last name"
                    type="text"
                    value={form.last_name}
                    onChange={update("last_name")}
                    placeholder="Doe"
                    autoComplete="family-name"
                  />
                </div>

                <Input
                  label="Username"
                  type="text"
                  value={form.username}
                  onChange={update("username")}
                  placeholder="janedoe"
                  autoComplete="username"
                  required
                  icon={<AtSign size={14} />}
                />

                <Input
                  label="Email address"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  icon={<Mail size={14} />}
                />

                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={update("password")}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  required
                  icon={<Lock size={14} />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  }
                />

                <Input
                  label="Confirm password"
                  type={showPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={update("confirmPassword")}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  required
                  icon={<Lock size={14} />}
                />

                <Button
                  type="submit"
                  loading={loading}
                  size="lg"
                  className="w-full mt-2"
                >
                  Create account
                </Button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-6">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="font-semibold text-[#0077CC] hover:text-[#4a6080] transition-colors"
                >
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          <Link href="/" className="hover:text-gray-600 transition-colors">
            ← Back to Pulse
          </Link>
        </p>
      </div>
    </div>
  );
}
