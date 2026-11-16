import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2";
  const styles =
    variant === "primary"
      ? "border-ink bg-ink text-paper hover:border-accent"
      : "border-ink/25 text-ink hover:border-ink hover:text-paper";
  const fill = variant === "primary" ? "bg-accent" : "bg-ink";

  return (
    <a className={`${base} ${styles} ${className}`} {...props}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 translate-y-full rounded-full ${fill} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0`}
      />
      {children}
      <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
