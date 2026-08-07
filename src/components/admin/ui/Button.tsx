import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "gold";
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  const base =
    "inline-flex h-12 items-center justify-center rounded-lg px-5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50";

  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground shadow-lg shadow-black/10 hover:brightness-95"
      : variant === "gold"
        ? "bg-amber-500 text-white shadow-lg shadow-black/10 hover:brightness-95"
        : "border border-border bg-secondary text-secondary-foreground hover:bg-muted";

  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
