"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function InputField({ label, icon: Icon, type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">{label}</span>
      <div className="relative">
        {Icon && (
          <Icon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
        )}
        <input
          {...props}
          type={isPassword && show ? "text" : type}
          className={`h-12 w-full rounded-[10px] border border-border bg-white text-sm text-text-primary outline-none transition placeholder:text-text-secondary/60 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15 ${
            Icon ? "pl-11" : "pl-4"
          } ${isPassword ? "pr-11" : "pr-4"}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-text-secondary hover:text-brand-primary"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </label>
  );
}