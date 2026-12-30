"use client";

import { useState } from "react";
import { adminApi } from "../../services/adminApi";
import { PROFILE_UPDATED } from "../../hooks/useAdminProfile";

const inputClass =
  "w-full rounded-[var(--radius-button)] border border-border bg-background px-4 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-brand-primary";

export default function ProfileInfoForm({ profile, onSaved }) {
  const [values, setValues] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  function setValue(name, value) {
    setSaved(false);
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const updated = await adminApi.put("/api/admin/profile", values);
      onSaved(updated);
      window.dispatchEvent(new Event(PROFILE_UPDATED));
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    { name: "name", label: "Full name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Phone", type: "text" },
  ];

  return (
    <form onSubmit={handleSubmit} className="rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-sm">
      <h2 className="text-lg font-bold">Personal information</h2>
      <p className="mt-1 text-sm text-text-secondary">Update your name and contact details.</p>

      {error && <p role="alert" className="mt-5 rounded-[var(--radius-button)] bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>}
      {saved && <p role="status" className="mt-5 rounded-[var(--radius-button)] bg-success/10 px-4 py-3 text-sm text-success">Profile saved.</p>}

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.name === "name" ? "sm:col-span-2" : ""}>
            <label htmlFor={`profile-${field.name}`} className="mb-1.5 block text-sm font-semibold text-brand-navy">{field.label}</label>
            <input
              id={`profile-${field.name}`}
              required
              type={field.type}
              value={values[field.name]}
              onChange={(event) => setValue(field.name, event.target.value)}
              className={inputClass}
            />
          </div>
        ))}

        <div>
          <label htmlFor="profile-role" className="mb-1.5 block text-sm font-semibold text-brand-navy">Role</label>
          <input id="profile-role" value={profile.role} disabled className={`${inputClass} cursor-not-allowed bg-surface`} />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button type="submit" disabled={saving} className="rounded-[var(--radius-button)] bg-brand-primary px-5 py-2.5 text-sm font-bold text-background hover:opacity-90 disabled:opacity-60">
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}