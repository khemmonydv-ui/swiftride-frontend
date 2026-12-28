"use client";

import { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";

// Pages call window.dispatchEvent(new Event(PROFILE_UPDATED)) after saving the profile,
// so the header and the dashboard show the new name straight away.
export const PROFILE_UPDATED = "admin-profile-updated";

export function useAdminProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    let active = true;

    function load() {
      adminApi
        .get("/api/admin/profile")
        .then((data) => {
          if (active) setProfile(data);
        })
        .catch(() => {}); // if the backend is down, the pages show their own error
    }

    load();
    window.addEventListener(PROFILE_UPDATED, load);
    return () => {
      active = false;
      window.removeEventListener(PROFILE_UPDATED, load);
    };
  }, []);

  return profile;
}