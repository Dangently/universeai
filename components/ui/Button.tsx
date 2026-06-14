"use client";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "gold" | "danger";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow-[0_0_0_0] hover:shadow-[0_8px_25px_rgba(37,99,235,0.4)]",
  secondary: "bg-transparent hover:bg-white/5 text-[var(--text)] border-white/10 hover:border-white/20",
  ghost: "bg-transparent hover:bg-[var(--bg3)] text-[var(--text2)] hover:text-[var(--text)] border-[var(--border)]",
  gold: "bg-gradient-to-r from-[var(--gold)] to-[#a07830] text-[#1a0e00] border-transparent hover:shadow-[0_8px_25px_rgba(201,168,76,0.35)]",
  danger: "bg-red-600/10 hover:bg-red-600/20 text-red-400 border-red-500/30",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs rounded-md",
  md: "px-5 py-2.5 text-sm rounded-lg",
  lg: "px-7 py-3.5 text-base rounded-lg",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-2 font-medium
          border transition-all duration-200 cursor-pointer
          disabled:opacity-40 disabled:cursor-not-allowed
          active:scale-[0.98]
          ${variants[variant]} ${sizes[size]} ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
