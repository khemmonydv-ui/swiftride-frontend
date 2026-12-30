
"use client";

import { useEffect, useState } from "react";
import PageHeader from "./PageHeader";
import ProfileInfoForm from "./ProfileInfoForm";
import ChangePasswordForm from "./ChangePasswordForm";
import { adminApi } from "../../services/adminApi";
import { getInitials } from "../../utils/profile";

const cardClass =
  "rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-sm";

function normalizeProfile(data) {
  return {
    ...data,
    name: data.full_name ?? data.fullName ?? data.name ?? "",
    email: data.email ?? "",
    phone: data.phone ?? "",
    role: data.role ?? "Administrator",
  };
}

export default function ProfileContent() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setError("");

      try {
        const data = await adminApi.get("/api/admin/profile");

        if (active) {
          setProfile(normalizeProfile(data));
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [attempt]);

  function handleProfileSaved(data) {
    setProfile(normalizeProfile(data));
  }

  if (loading) {
    return <div className="p-10 text-center">Loading profile...</div>;
  }

  if (error) {
    return (
      <div className="space-y-4">
        <PageHeader
          title="My Profile"
          description="View and manage your administrator account."
        />

        <div className={`${cardClass} text-center`}>
          <p className="font-semibold text-danger">{error}</p>
          <button
            onClick={() => setAttempt((value) => value + 1)}
            className="mt-4 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="View and manage your administrator account."
      />

      {/* Profile overview */}
      <section className={cardClass}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-brand-primary text-2xl font-extrabold text-white">
            {getInitials(profile.name)}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm text-text-secondary">
              Administrator account
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
              {profile.name || "Name not available"}
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              {profile.role}
            </p>
          </div>
        </div>
      </section>

      {/* Account information */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-brand-navy">
          Account information
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Your current administrator information.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {[
            { label: "Full name", value: profile.name },
            { label: "Email address", value: profile.email },
            { label: "Phone number", value: profile.phone },
            { label: "Account role", value: profile.role },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <p className="text-xs font-semibold text-text-secondary">
                {item.label}
              </p>
              <p className="mt-2 break-words font-bold text-brand-navy">
                {item.value || "Not provided"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Edit profile */}
      <ProfileInfoForm
        key={profile.email}
        profile={profile}
        onSaved={handleProfileSaved}
      />

      {/* Change password */}
      <ChangePasswordForm />
    </div>
  );
}
