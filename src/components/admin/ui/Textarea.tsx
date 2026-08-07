import type { ReactNode, TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: string;
  label?: ReactNode;
};

export function Textarea({ label, error, className = "", ...props }: Props) {
  return (
    <label className="flex flex-col gap-2">
      {label ? (
        <span className="text-xs font-semibold tracking-wide text-white/70">{label}</span>
      ) : null}
      <textarea
        className={`min-h-[120px] rounded-xl border border-border bg-input p-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-rose-500">{error}</span> : null}
    </label>
  );
}
