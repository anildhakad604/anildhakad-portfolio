import type { ReactNode } from "react";

/**
 * Fluid page container. The side gutter scales with the viewport (≈4.5vw) and the
 * cap is wide (2200px), so zoomed-out and ultra-wide screens use the full width
 * instead of parking the content in a narrow column.
 */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[2200px] px-5 sm:px-8 lg:px-[clamp(2rem,4.5vw,7rem)] ${className}`}>
      {children}
    </div>
  );
}
