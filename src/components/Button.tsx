"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { Icon } from "./Icons";

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  disabled,
  loading,
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "icon";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  const magnet = (event: MouseEvent) => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${(event.clientX - r.left - r.width / 2) * 0.12}px`);
    ref.current.style.setProperty("--my", `${(event.clientY - r.top - r.height / 2) * 0.12}px`);
  };

  const resetMagnet = () => {
    ref.current?.style.setProperty("--mx", "0px");
    ref.current?.style.setProperty("--my", "0px");
  };

  const content = (
    <>
      {loading && <span className="spinner" />}
      <span>{children}</span>
      {variant !== "icon" && !loading && <Icon name="arrow" size={17} />}
    </>
  );

  if (href) {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={`button button--${variant} ${className}`}
        onClick={onClick}
        onMouseMove={magnet}
        onMouseLeave={resetMagnet}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      className={`button button--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      onMouseMove={magnet}
      onMouseLeave={resetMagnet}
    >
      {content}
    </button>
  );
}
