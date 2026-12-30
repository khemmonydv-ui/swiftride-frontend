"use client";

import { useState } from "react";
import { adminApi } from "../../services/adminApi";

const MIN_LENGTH = 8;

const inputClass =
  "w-full rounded-[var(--radius-button)] border border-border bg-background px-4 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-brand-primary";

const empty = { current: "", next: "", confirm: "" };

export default function ChangePasswordForm() {
  const [values, setValues] = useState(empty);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  function setValue(name, value) {
    setDone(false);
    setValues((current) => ({ ...current, [name]: value }));
  }

  function validate() {
    const found = {};
    if (!values.current) found.current = "Enter your current password.";
    if (values.next.length < MIN_LENGTH) found.next = `Password must be at least ${MIN_LENGTH} characters.`;
    else if (values.next === values.current) found.next = "New password must be different from the current one.";
    if (values.confirm !== values.next) found.confirm = "Passwords do not match.";
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");
    setDone(false);

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await adminApi.put("/api/admin/profile/password", {
        currentPassword: values.current,
        newPassword: values.next,
      });
      setValues(empty);
      setDone(true);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    { name: "current", label: "Current password", autoComplete: "current-password" },
    { name: "next", label: "New password", autoComplete: "new-password" },
    { name: "confirm", label: "Confirm new password", autoComplete: "new-password" },
  ];

  const longEnough = values.next.length >= MIN_LENGTH;

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-sm">
      <h2 className="text-lg font-bold">Change password</h2>
      <p className="mt-1 text-sm text-text-secondary">Use a password you do not use anywhere else.</p>

      {serverError && <p role="alert" className="mt-5 rounded-[var(--radius-button)] bg-danger/10 px-4 py-3 text-sm text-danger">{serverError}</p>}
      {done && <p role="status" className="mt-5 rounded-[var(--radius-button)] bg-success/10 px-4 py-3 text-sm text-success">Password changed.</p>}

      <div className="mt-5 space-y-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={`password-${field.name}`} className="mb-1.5 block text-sm font-semibold text-brand-navy">{field.label}</label>
            <input
              id={`password-${field.name}`}
              type={show ? "text" : "password"}
              autoComplete={field.autoComplete}
              value={values[field.name]}
              onChange={(event) => setValue(field.name, event.target.value)}
              aria-invalid={Boolean(errors[field.name])}
              className={`${inputClass} ${errors[field.name] ? "border-danger" : ""}`}
            />
            {errors[field.name] && <p className="mt-1.5 text-xs text-danger">{errors[field.name]}</p>}
          </div>
        ))}
      </div>

      <p className={`mt-4 text-xs font-semibold ${longEnough ? "text-success" : "text-text-secondary"}`}>
        {longEnough ? "\u2713" : "\u2022"} At least {MIN_LENGTH} characters
      </p>

      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-text-secondary">
        <input type="checkbox" checked={show} onChange={(event) => setShow(event.target.checked)} className="size-4 accent-brand-primary" />
        Show passwords
      </label>

      <div className="mt-6 flex justify-end">
        <button type="submit" disabled={saving} className="rounded-[var(--radius-button)] bg-brand-primary px-5 py-2.5 text-sm font-bold text-background hover:opacity-90 disabled:opacity-60">
          {saving ? "Saving..." : "Update password"}
        </button>
      </div>
    </form>
  );
}