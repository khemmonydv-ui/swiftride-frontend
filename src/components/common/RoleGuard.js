"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ROLE_HOME } from "@/constants/roles";

export default function RoleGuard({ allow, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  const allowed = user && allow.includes(user.role);

  useEffect(() => {
    if (loading) return; // still reading the saved login: wait

    if (!user) {
      router.replace("/login");                      // not logged in
    } else if (!allow.includes(user.role)) {
      router.replace(ROLE_HOME[user.role] ?? "/");   // wrong role → own home
    }
  }, [user, loading, allow, router]);

  // Show nothing until we know the user is allowed (no flash of the page)
  if (loading || !allowed) return null;

  return children;
}