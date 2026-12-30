"use client";

import { useState } from "react";
import { Mail, Phone, Building2, CalendarDays, Briefcase, ShieldCheck, IdCard, User, Pencil, Lock, Eye, EyeOff, Check, X } from "lucide-react";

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

// [key, label, icon, input type]
const personalFields = [
  ["fullName", "Full name", User, "text"],
  ["email", "Email address", Mail, "email"],
  ["phone", "Phone number", Phone, "tel"],
];

// [key, label, icon]
const workFields = [
  ["department", "Department", Building2],
  ["joinDate", "Join date", CalendarDays],
  ["position", "Position", Briefcase],
  ["status", "Account status", ShieldCheck],
];

// shared styles
const inputClass = "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[15px] text-gray-900 outline-none transition focus:border-[#1f8a7e] focus:ring-4 focus:ring-[#1f8a7e]/10";
const cardClass = "overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm";
const greenButton = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f8a7e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#187267]";

// icon + label + value (or an input when editing)
function Field({ icon: Icon, label, locked, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8f4f2] text-[#1f8a7e]">
        <Icon size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-sm text-gray-500">
          {label} {locked && <Lock size={12} aria-label="Managed by an administrator" />}
        </p>
        {children}
      </div>
    </div>
  );
}

function PasswordField({ name, label, action }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={name} className="text-sm font-semibold text-gray-700">{label}</label>
        {action}
      </div>
      <div className="relative">
        <input id={name} name={name} type={show ? "text" : "password"} required className={`${inputClass} pr-12`} />
        <button type="button" onClick={() => setShow(!show)} aria-label="Show or hide password" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700">
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function StaffProfilePage() {
  const [staff, setStaff] = useState(initialStaff);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [pwError, setPwError] = useState("");
  const [forgot, setForgot] = useState(""); // "", "open" or "sent"
  const [toast, setToast] = useState("");

  const initials = staff.fullName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  }

  function stopEditing() {
    setErrors({});
    setEditing(false);
  }

  function saveProfile(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const fullName = data.fullName.trim();
    const email = data.email.trim();
    const phone = data.phone.trim();

    const found = {};
    if (!fullName) found.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "Enter a valid email address.";
    if (phone && !/^[+\d\s()-]{7,}$/.test(phone)) found.phone = "Enter a valid phone number.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // TODO: send the data to your API here
    setStaff({ ...staff, fullName, email, phone });
    stopEditing();
    showToast("Profile updated");
  }

  function savePassword(e) {
    e.preventDefault();
    const { current, next, confirm } = Object.fromEntries(new FormData(e.target));
    if (next.length < 8) return setPwError("New password must be at least 8 characters.");
    if (next === current) return setPwError("New password must be different from the current one.");
    if (next !== confirm) return setPwError("Passwords don't match.");

    // TODO: send current and next to your API here
    setPwError("");
    e.target.reset();
    showToast("Password updated");
  }

  return (
    <div className="mx-auto max-w-6xl px-2 py-2">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">My profile</h1>
        <p className="mt-1 text-gray-500">Manage your personal information and account security.</p>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        {/* Profile card */}
        <form onSubmit={saveProfile} noValidate className={cardClass}>
          <div className="flex flex-col gap-5 px-8 py-8 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#1f8a7e] text-3xl font-bold text-white">{initials}</div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-900">{staff.fullName}</h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> {staff.status}
                </span>
              </div>
              <p className="mt-1 text-[15px] text-gray-500">{staff.position} · {staff.department}</p>
            </div>
            {!editing && (
              <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">
                <Pencil size={16} /> Edit profile
              </button>
            )}
          </div>

          <div className="divide-y divide-gray-100 border-t border-gray-100">
            <section className="px-8 py-7">
              <h3 className="text-lg font-bold text-gray-900">Personal information</h3>
              <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {personalFields.map(([key, label, icon, type]) => (
                  <Field key={key} icon={icon} label={label}>
                    {editing ? (
                      <>
                        <input name={key} type={type} aria-label={label} defaultValue={staff[key]} className={`${inputClass} mt-1.5 ${errors[key] ? "border-red-400" : ""}`} />
                        {errors[key] && <span className="mt-1 block text-sm text-red-600">{errors[key]}</span>}
                      </>
                    ) : (
                      <p className="mt-0.5 truncate text-[17px] font-semibold text-gray-900">{staff[key] || "Not set"}</p>
                    )}
                  </Field>
                ))}
                <Field icon={IdCard} label="Employee ID" locked>
                  <p className="mt-0.5 text-[17px] font-semibold text-gray-900">{staff.employeeId}</p>
                </Field>
              </div>
            </section>

            <section className="px-8 py-7">
              <h3 className="text-lg font-bold text-gray-900">Work information</h3>
              <p className="mt-1 text-sm text-gray-500">Managed by an administrator. Contact them to request changes.</p>
              <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {workFields.map(([key, label, icon]) => (
                  <Field key={key} icon={icon} label={label} locked>
                    <p className={`mt-0.5 text-[17px] font-semibold ${key === "status" ? "text-emerald-600" : "text-gray-900"}`}>{staff[key]}</p>
                  </Field>
                ))}
              </div>
            </section>
          </div>

          {editing && (
            <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50 px-8 py-4">
              <button type="button" onClick={stopEditing} className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-200/60">
                <X size={16} /> Cancel
              </button>
              <button type="submit" className={greenButton}>
                <Check size={16} /> Save changes
              </button>
            </div>
          )}
        </form>

        {/* Password card */}
        <form onSubmit={savePassword} className={`${cardClass} xl:sticky xl:top-6`}>
          <div className="px-6 py-7">
            <h3 className="text-lg font-bold text-gray-900">Password</h3>
            <p className="mt-1 text-sm text-gray-500">Use at least 8 characters with a mix of letters, numbers and symbols.</p>

            <div className="mt-6 grid gap-5">
              <div>
                <PasswordField
                  name="current"
                  label="Current password"
                  action={
                    <button type="button" onClick={() => setForgot(forgot ? "" : "open")} className="text-sm font-semibold text-[#1f8a7e] hover:underline">
                      Forgot password?
                    </button>
                  }
                />

                {forgot && (
                  <div className="mt-3 rounded-2xl bg-[#f2f9f8] p-4 text-sm text-gray-700">
                    {forgot === "sent" ? (
                      <>
                        <p className="flex items-center gap-2 font-semibold text-emerald-700"><Check size={16} /> Reset link sent</p>
                        <p className="mt-1">Check {staff.email} and follow the link to set a new password.</p>
                      </>
                    ) : (
                      <>
                        <p>We'll email a reset link to <b>{staff.email}</b>.</p>
                        <div className="mt-3 flex justify-end gap-2">
                          <button type="button" onClick={() => setForgot("")} className="rounded-lg px-3.5 py-2 font-semibold text-gray-600 hover:bg-white">Cancel</button>
                          {/* TODO: call your forgot password API before showing "sent" */}
                          <button type="button" onClick={() => setForgot("sent")} className={greenButton}>Send reset link</button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              <PasswordField name="next" label="New password" />
              <PasswordField name="confirm" label="Confirm new password" />
            </div>

            {pwError && <p role="alert" className="mt-4 text-sm font-medium text-red-600">{pwError}</p>}
          </div>

          <div className="border-t border-gray-100 bg-gray-50 px-6 py-4">
            <button type="submit" className={`${greenButton} w-full`}>
              <Lock size={16} /> Update password
            </button>
          </div>
        </form>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 right-6 flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
          <Check size={16} className="text-emerald-400" /> {toast}
        </div>
      )}
    </div>
  );
}