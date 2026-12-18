"use client";

import { useState, useId } from "react";
import {
  Mail,
  Phone,
  Building2,
  CalendarDays,
  Briefcase,
  ShieldCheck,
  IdCard,
  User,
  Pencil,
  Lock,
  Eye,
  EyeOff,
  Check,
  X,
} from "lucide-react";

const initialStaff = {
  fullName: "Jordan Smith",
  email: "jordan.smith@swiftride.com",
  phone: "+41 79 123 4567",
  employeeId: "STF-001",
  department: "Operations",
  position: "Staff Administrator",
  joinDate: "January 15, 2025",
  status: "Active",
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[15px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#1f8a7e] focus:ring-4 focus:ring-[#1f8a7e]/10";

function IconTile({ icon: Icon }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8f4f2] text-[#1f8a7e]">
      <Icon size={20} strokeWidth={2} />
    </div>
  );
}

function InfoItem({ icon, label, value, valueClass = "text-gray-900", locked }) {
  return (
    <div className="flex items-start gap-4">
      <IconTile icon={icon} />
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-sm text-gray-500">
          {label}
          {locked && <Lock size={12} aria-label="Managed by an administrator" />}
        </p>
        <p className={`mt-0.5 truncate text-[17px] font-semibold ${valueClass}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

function EditField({ icon, label, error, ...props }) {
  return (
    <div className="flex items-start gap-4">
      <IconTile icon={icon} />
      <label className="min-w-0 flex-1">
        <span className="mb-1.5 block text-sm text-gray-500">{label}</span>
        <input
          className={`${inputClass} ${error ? "border-red-400" : ""}`}
          {...props}
        />
        {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
      </label>
    </div>
  );
}

function PasswordField({ label, value, onChange, autoComplete, placeholder, labelAction }) {
  const [show, setShow] = useState(false);
  const id = useId();
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={`${inputClass} pr-12`}
          required
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-400 transition hover:text-gray-700"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function StaffProfilePage() {
  const [saved, setSaved] = useState(initialStaff);
  const [form, setForm] = useState(initialStaff);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotSending, setForgotSending] = useState(false);

  const [toast, setToast] = useState("");

  const initials = saved.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();


  const handleForgot = async () => {
    setForgotSending(true);
    try {
      // TODO: await fetch("/api/staff/forgot-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: saved.email }),
      // });
      setForgotSent(true);
    } finally {
      setForgotSending(false);
    }
  };

  const closeForgot = () => {
    setForgotOpen(false);
    setForgotSent(false);
  };


  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const startEdit = () => {
    setForm(saved);
    setErrors({});
    setEditing(true);
  };

  const cancelEdit = () => {
    setForm(saved);
    setErrors({});
    setEditing(false);
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.phone && !/^[+\d\s()-]{7,}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    return e;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    setSaving(true);
    try {
      // TODO: await fetch("/api/staff/profile", {
      //   method: "PUT",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ fullName: form.fullName, email: form.email, phone: form.phone }),
      // });
      setSaved({
        ...saved,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      });
      setEditing(false);
      showToast("Profile updated");
    } finally {
      setSaving(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    setPwError("");
    if (pw.next.length < 8) return setPwError("New password must be at least 8 characters.");
    if (pw.next === pw.current) return setPwError("New password must be different from the current one.");
    if (pw.next !== pw.confirm) return setPwError("Passwords don't match.");

    setPwSaving(true);
    try {
      // TODO: const res = await fetch("/api/staff/password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next }),
      // });
      // if (!res.ok) return setPwError("Current password is incorrect.");
      setPw({ current: "", next: "", confirm: "" });
      showToast("Password updated");
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-2 py-2">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">My profile</h1>
        <p className="mt-1 text-gray-500">
          Manage your personal information and account security.
        </p>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        {/* Profile card */}
        <form
          onSubmit={handleSave}
          className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="flex flex-col gap-5 px-8 py-8 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#1f8a7e] text-3xl font-bold text-white">
              {initials}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-900">{saved.fullName}</h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {saved.status}
                </span>
              </div>
              <p className="mt-1 text-[15px] text-gray-500">
                {saved.position} · {saved.department}
              </p>
            </div>

            {!editing && (
              <button
                type="button"
                onClick={startEdit}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                <Pencil size={16} />
                Edit profile
              </button>
            )}
          </div>

          <div className="divide-y divide-gray-100 border-t border-gray-100">
            <section className="px-8 py-7">
              <h3 className="text-lg font-bold text-gray-900">Personal information</h3>
              <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {editing ? (
                  <>
                    <EditField
                      icon={User}
                      label="Full name"
                      value={form.fullName}
                      onChange={setField("fullName")}
                      error={errors.fullName}
                      autoComplete="name"
                    />
                    <EditField
                      icon={Mail}
                      label="Email address"
                      type="email"
                      value={form.email}
                      onChange={setField("email")}
                      error={errors.email}
                      autoComplete="email"
                    />
                    <EditField
                      icon={Phone}
                      label="Phone number"
                      type="tel"
                      value={form.phone}
                      onChange={setField("phone")}
                      error={errors.phone}
                      autoComplete="tel"
                    />
                  </>
                ) : (
                  <>
                    <InfoItem icon={User} label="Full name" value={saved.fullName} />
                    <InfoItem icon={Mail} label="Email address" value={saved.email} />
                    <InfoItem icon={Phone} label="Phone number" value={saved.phone || "Not set"} />
                  </>
                )}
                <InfoItem icon={IdCard} label="Employee ID" value={saved.employeeId} locked />
              </div>
            </section>

            <section className="px-8 py-7">
              <h3 className="text-lg font-bold text-gray-900">Work information</h3>
              <p className="mt-1 text-sm text-gray-500">
                Managed by an administrator. Contact them to request changes.
              </p>
              <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                <InfoItem icon={Building2} label="Department" value={saved.department} locked />
                <InfoItem icon={CalendarDays} label="Join date" value={saved.joinDate} locked />
                <InfoItem icon={Briefcase} label="Position" value={saved.position} locked />
                <InfoItem
                  icon={ShieldCheck}
                  label="Account status"
                  value={saved.status}
                  valueClass="text-emerald-600"
                  locked
                />
              </div>
            </section>
          </div>

          {editing && (
            <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50 px-8 py-4">
              <button
                type="button"
                onClick={cancelEdit}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-200/60"
              >
                <X size={16} />
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1f8a7e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#187267] disabled:opacity-60"
              >
                <Check size={16} />
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          )}
        </form>

        {/* Password card */}
        <form
          onSubmit={handlePassword}
          className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm xl:sticky xl:top-6"
        >
          <div className="px-6 py-7">
            <h3 className="text-lg font-bold text-gray-900">Password</h3>
            <p className="mt-1 text-sm text-gray-500">
              Use at least 8 characters with a mix of letters, numbers and symbols.
            </p>

            <div className="mt-6 grid gap-5">
              <div>
                <PasswordField
                  label="Current password"
                  value={pw.current}
                  onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))}
                  autoComplete="current-password"
                  labelAction={
                    <button
                      type="button"
                      onClick={() => (forgotOpen ? closeForgot() : setForgotOpen(true))}
                      className="text-sm font-semibold text-[#1f8a7e] transition hover:text-[#187267] hover:underline"
                    >
                      Forgot password?
                    </button>
                  }
                />

                {forgotOpen && (
                  <div className="mt-3 rounded-2xl bg-[#f2f9f8] p-4">
                    {forgotSent ? (
                      <>
                        <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                          <Check size={16} />
                          Reset link sent
                        </p>
                        <p className="mt-1 text-sm text-gray-600">
                          Check {saved.email} and follow the link to set a new password.
                        </p>
                      </>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-gray-700">
                          We'll email a reset link to{" "}
                          <span className="font-semibold">{saved.email}</span>.
                        </p>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={closeForgot}
                            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-gray-600 transition hover:bg-white"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleForgot}
                            disabled={forgotSending}
                            className="rounded-lg bg-[#1f8a7e] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#187267] disabled:opacity-60"
                          >
                            {forgotSending ? "Sending..." : "Send reset link"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <PasswordField
                  label="New password"
                  value={pw.next}
                  onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))}
                  autoComplete="new-password"
                />
              </div>

              <PasswordField
                label="Confirm new password"
                value={pw.confirm}
                onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
                autoComplete="new-password"
              />
            </div>

            {pwError && (
              <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                {pwError}
              </p>
            )}
          </div>

          <div className="border-t border-gray-100 bg-gray-50 px-6 py-4">
            <button
              type="submit"
              disabled={pwSaving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1f8a7e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#187267] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f8a7e] disabled:opacity-60"
            >
              <Lock size={16} />
              {pwSaving ? "Updating..." : "Update password"}
            </button>
          </div>
        </form>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <Check size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}