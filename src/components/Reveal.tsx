"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  as?: ElementType;
  delay?: number;
  variant?: "fade" | "mask" | "line" | "line-y" | "words" | "stagger" | "curtain";
  className?: string;
};

const variantClass = {
  fade: "reveal",
  mask: "reveal-mask",
  line: "reveal-line",
  "line-y": "reveal-line-y",
  words: "reveal-words",
  stagger: "reveal-stagger",
  curtain: "reveal-curtain",
} as const;

export default function Reveal({ children, as: Tag = "div", delay = 0, variant = "fade", className = "" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // --reveal-delay lets child animations (words, staggered items) inherit the same offset.
  const style = visible
    ? ({ animationDelay: `${delay}ms`, "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag ref={ref} className={`${variantClass[variant]} ${visible ? "is-visible" : ""} ${className}`} style={style}>
      {children}
    </Tag>
  );
}
