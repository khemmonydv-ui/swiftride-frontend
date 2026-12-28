"use client";

import { useEffect, useState } from "react";
import { staff } from "../../data/adminData";

const inputClass =
  "w-full rounded-[var(--radius-button)] border border-border bg-background px-4 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-brand-primary";

const emptyPasswords = { current: "", next: "", confirm: "" };

// The logged-in admin = the first user with role ADMIN (static for now).
const admin = staff.find((user) => user.role === "ADMIN");

function initials(name) {
  return name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

function Field({ label, children }) {
  return (
    // The label wraps the box, so clicking the text selects the box
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">{label}</span>
      {children}
    </label>
  );
}

export default function ProfileView() {
  const [profile, setProfile] = useState(admin); // the info shown on the page
  const [info, setInfo] = useState({ fullName: admin.fullName, email: admin.email, phone: admin.phone });
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [showPasswords, setShowPasswords] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState({ type: "", text: "" });

  // Leaving the page: clear the messages and password boxes
  useEffect(() => {
    return () => {
      setPasswords(emptyPasswords);
      setShowPasswords(false);
      setInfoMessage("");
      setPasswordMessage({ type: "", text: "" });
    };
  }, []);

  function saveInfo(event) {
    event.preventDefault();
    setProfile((current) => ({ ...current, ...info }));
    setInfoMessage("Profile updated.");
  }

  function savePassword(event) {
    event.preventDefault();
    // These rules are the same ones the backend will check later
    if (passwords.next.length < 8) return setPasswordMessage({ type: "error", text: "New password must be at least 8 characters." });
    if (passwords.next !== passwords.confirm) return setPasswordMessage({ type: "error", text: "The two new passwords do not match." });
    if (passwords.next === passwords.current) return setPasswordMessage({ type: "error", text: "New password must be different from the current password." });

    setPasswords(emptyPasswords);
    setPasswordMessage({ type: "success", text: "Password changed." });
  }

  const messageClass = (type) =>
    `rounded-[var(--radius-button)] px-4 py-3 text-sm ${type === "error" ? "bg-danger/10 text-danger" : "bg-success/10 font-semibold text-success"}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold md:text-3xl">Profile</h1>
        <p className="mt-1 text-text-secondary">Manage your account details and password</p>
      </div>

      {/* Card 1: the information of the admin */}
      <section className="flex flex-wrap items-center gap-6 rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-sm">
        <span className="flex size-20 items-center justify-center rounded-full bg-brand-primary text-2xl font-bold text-background">
          {initials(profile.fullName)}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-extrabold text-brand-navy">{profile.fullName}</h2>
          <p className="text-sm font-semibold text-brand-primary">Administrator</p>
        </div>
        <dl className="grid w-full gap-4 sm:grid-cols-3">
          {[
            ["Email", profile.email],
            ["Phone", profile.phone],
            ["Member since", profile.createAt],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[var(--radius-button)] bg-surface px-5 py-4">
              <dt className="text-xs font-bold uppercase tracking-wide text-text-secondary">{label}</dt>
              <dd className="mt-1.5 break-words text-base font-semibold text-brand-navy">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Card 2: change the information */}
        <form onSubmit={saveInfo} className="space-y-5 rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-sm">
          <h2 className="text-lg font-bold text-brand-navy">Personal information</h2>
          {infoMessage && <p role="status" className={messageClass("success")}>{infoMessage}</p>}

          <Field label="Full name">
            <input required value={info.fullName} onChange={(e) => setInfo({ ...info, fullName: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Email">
            <input required type="email" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Phone">
            <input required type="tel" value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} className={inputClass} />
          </Field>

          <button type="submit" className="rounded-[var(--radius-button)] bg-brand-primary px-5 py-2.5 text-sm font-bold text-background hover:opacity-90">
            Save changes
          </button>
        </form>

        {/* Card 3: change the password (at least 8 characters) */}
        <form onSubmit={savePassword} className="space-y-5 rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-sm">
          <h2 className="text-lg font-bold text-brand-navy">Change password</h2>
          {passwordMessage.text && (
            <p role={passwordMessage.type === "error" ? "alert" : "status"} className={messageClass(passwordMessage.type)}>
              {passwordMessage.text}
            </p>
          )}

          <Field label="Current password">
            <input required type={showPasswords ? "text" : "password"} value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className={inputClass} />
          </Field>
          <Field label="New password">
            <input required type={showPasswords ? "text" : "password"} value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} placeholder="At least 8 characters" className={inputClass} />
          </Field>
          <Field label="Confirm new password">
            <input required type={showPasswords ? "text" : "password"} value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className={inputClass} />
          </Field>

          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input type="checkbox" checked={showPasswords} onChange={(e) => setShowPasswords(e.target.checked)} /> Show passwords
          </label>

          <button type="submit" className="rounded-[var(--radius-button)] bg-brand-primary px-5 py-2.5 text-sm font-bold text-background hover:opacity-90">
            Change password
          </button>
        </form>
      </div>
    </div>
  );
}