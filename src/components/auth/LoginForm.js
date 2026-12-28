"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import InputField from "./InputField";
import { useAuth } from "@/contexts/AuthContext";
import { ROLES, ROLE_HOME, ROLE_LABELS } from "@/constants/roles";

const TABS = [ROLES.CUSTOMER, ROLES.STAFF, ROLES.ADMIN];

const SUBTITLES = {
  CUSTOMER: "Sign in to manage your journeys.",
  STAFF: "Staff portal. Sign in to manage trips and bookings.",
  ADMIN: "Admin portal. Sign in to manage buses, routes and users.",
};

export default function LoginForm() {
  const router = useRouter();
  const { user, loading, login } = useAuth();

  const [tab, setTab] = useState(ROLES.CUSTOMER);
  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Already logged in → go to your own home page
  useEffect(() => {
    if (!loading && user) router.replace(ROLE_HOME[user.role] ?? "/");
  }, [user, loading, router]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const changeTab = (role) => {
    setTab(role);
    setError("");
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      // expectedRole = the tab. The server's role must match it.
      const loggedUser = await login(form, { expectedRole: tab, remember });
      router.replace(ROLE_HOME[loggedUser.role] ?? "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1 className="text-[32px] font-extrabold">Welcome back</h1>
      <p className="mt-1 text-sm text-text-secondary">{SUBTITLES[tab]}</p>

      {/* Tabs */}
      <div role="tablist" className="mt-6 grid grid-cols-3 rounded-xl bg-surface p-1">
        {TABS.map((role) => (
          <button
            key={role}
            type="button"
            role="tab"
            aria-selected={tab === role}
            onClick={() => changeTab(role)}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${
              tab === role
                ? "bg-white text-brand-primary shadow-sm"
                : "text-text-secondary hover:text-brand-navy"
            }`}
          >
            {ROLE_LABELS[role]}
          </button>
        ))}
      </div>

      {process.env.NEXT_PUBLIC_USE_MOCK === "true" && (
        <div className="mt-5 rounded-lg bg-surface p-3 text-xs text-text-secondary">
          <p className="font-semibold text-brand-navy">Demo accounts (password 123456)</p>
          <p>customer@swiftride.com · staff@swiftride.com · admin@swiftride.com</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <InputField
          label="Email address"
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-text-secondary">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 accent-[var(--brand-primary)]"
            />
            Remember me
          </label>
          {/* Page not built yet: gives a 404 until you add /forgot-password */}
          <Link href="/forgot-password" className="font-semibold text-brand-primary hover:underline">
            Forgot password?
          </Link>
        </div>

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
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      {/* Only customers can create an account */}
      {tab === ROLES.CUSTOMER ? (
        <p className="mt-6 text-center text-sm text-text-secondary">
          New to SwiftRide?{" "}
          <Link href="/register" className="font-semibold text-brand-primary hover:underline">
            Create an account
          </Link>
        </p>
      ) : (
        <p className="mt-6 text-center text-sm text-text-secondary">
          {ROLE_LABELS[tab]} accounts are created by an administrator.
        </p>
      )}
    </>
  );
}