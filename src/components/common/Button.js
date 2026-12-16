
import Link from "next/link";

export default function Button({
  href,
  children,
  type = "button",
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-[#286344] text-white hover:bg-[#1e5037] shadow-sm",
    secondary:
      "border border-[#b8cbbb] bg-white text-[#286344] hover:bg-[#f1f7f1]",
    light:
      "bg-white text-[#286344] hover:bg-[#eff6ef]",
  };

  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${styles[variant] || styles.primary} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
