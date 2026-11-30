import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * Primary: solid light pill with a spinning aurora halo behind it.
 * Secondary: glass pill with a rotating aurora hairline border.
 * On hover the label rolls up to a fresh copy and the arrow slides through.
 */
export default function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const primary = variant === "primary";

  return (
    <a
      className={`group relative isolate inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[14px] font-medium tracking-[-0.005em] transition-transform duration-500 ${ease} active:scale-[0.97] ${
        primary ? "text-bg" : "border-aurora text-ink"
      } ${className}`}
      {...props}
    >
      {/* Layers paint in DOM order: halo, then the fill, then the content. */}
      {primary ? <span aria-hidden="true" className="btn-halo" /> : null}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full transition-colors duration-500 ${
          primary ? "bg-ink group-hover:bg-white" : "bg-white/[0.03] backdrop-blur-md group-hover:bg-white/[0.08]"
        }`}
      />

      <span className="relative block overflow-hidden">
        <span className={`block transition-transform duration-500 ${ease} group-hover:-translate-y-full`}>{children}</span>
        <span
          aria-hidden="true"
          className={`absolute inset-0 block translate-y-full transition-transform duration-500 ${ease} group-hover:translate-y-0`}
        >
          {children}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={`relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full text-[13px] ${
          primary ? "bg-bg text-ink" : "bg-white/10 text-ink"
        }`}
      >
        <span className={`block transition-transform duration-500 ${ease} group-hover:translate-x-[200%]`}>→</span>
        <span className={`absolute -translate-x-[200%] transition-transform duration-500 ${ease} group-hover:translate-x-0`}>
          →
        </span>
      </span>
    </a>
  );
}
