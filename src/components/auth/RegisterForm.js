"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import InputField from "./InputField";
import { useAuth } from "@/contexts/AuthContext";
import { ROLE_HOME } from "@/constants/roles";

export default function RegisterForm() {
  const router = useRouter();
  const { user, loading, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace(ROLE_HOME[user.role] ?? "/");
  }, [user, loading, router]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Check the inputs one by one; stop at the first problem
    if (!form.name.trim() || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      // Register + auto login. New accounts are ALWAYS customers.
      const newUser = await register({
        name: form.name.trim(),
        email: form.email,
        password: form.password,
      });
      router.replace(ROLE_HOME[newUser.role] ?? "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1 className="text-[32px] font-extrabold">Create account</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Book your first trip in less than two minutes.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <InputField label="Full name" name="name" placeholder="Your name"
          autoComplete="name" value={form.name} onChange={handleChange} />
        <InputField label="Email address" type="email" name="email" placeholder="you@example.com"
          autoComplete="email" value={form.email} onChange={handleChange} />
        <InputField label="Password" type="password" name="password" placeholder="At least 6 characters"
          autoComplete="new-password" value={form.password} onChange={handleChange} />
        <InputField label="Confirm password" type="password" name="confirm" placeholder="Repeat password"
          autoComplete="new-password" value={form.confirm} onChange={handleChange} />

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-primary text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting && <Loader2 size={18} className="animate-spin" />}
          {submitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-primary hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}