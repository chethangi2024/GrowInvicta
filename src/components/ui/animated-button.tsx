"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface AnimatedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "brand" | "outline";
  href?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = "primary",
  href,
  className = "",
  size = "md",
  onClick,
  disabled,
  type = "button",
  ...rest
}) => {
  const sizeClasses = {
    sm: "h-9 px-4 text-xs",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-sm",
  };

  const variantClasses = {
    primary:
      "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover-bg)] border border-[var(--btn-primary-border)]",
    secondary:
      "bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-text)] hover:bg-[var(--btn-secondary-hover-bg)] border border-[var(--btn-secondary-border)] hover:border-[var(--btn-secondary-hover-border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
    brand:
      "bg-[#7C3AED] text-white hover:bg-[#6D28D9] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]",
    outline:
      "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04] border border-[var(--border)] hover:border-[var(--border-hover)]",
  };

  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap select-none cursor-pointer transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080A] disabled:pointer-events-none disabled:opacity-50",
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      {...rest}
    >
      {children}
    </button>
  );
};

export default AnimatedButton;
