import { ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "warn" | "danger" | "success" | "ghost" | "neutral";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  children?: ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  icon: Icon,
  iconPosition = "left",
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  // Base classes with MD3 styling (rounded corners, transition, tracking)
  const baseClasses = "inline-flex items-center justify-center font-sans font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none tracking-wide active:scale-95";

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs rounded-full gap-1.5",
    md: "px-5 py-2.5 text-sm rounded-full gap-2",
    lg: "px-6 py-3.5 text-base rounded-full gap-2.5",
  };

  const variantClasses = {
    primary: "bg-[#1A73E8] text-white hover:bg-[#1557B0] dark:bg-[#8ab4f8] dark:text-[#202124] dark:hover:bg-[#a8c7fa] focus:ring-[#1A73E8]",
    secondary: "bg-[#1E8E3E] text-white hover:bg-[#137333] dark:bg-[#81c995] dark:text-[#202124] dark:hover:bg-[#a8fab6] focus:ring-[#1E8E3E]",
    warn: "bg-[#F9AB00] text-[#202124] hover:bg-[#E39A00] dark:bg-[#fdd663] dark:text-[#202124] dark:hover:bg-[#ffe082] focus:ring-[#F9AB00]",
    danger: "bg-[#D93025] text-white hover:bg-[#B0120A] dark:bg-[#f28b82] dark:text-[#202124] dark:hover:bg-[#f6aea9] focus:ring-[#D93025]",
    success: "bg-[#1E8E3E] text-white hover:bg-[#137333] dark:bg-[#81c995] dark:text-[#202124] dark:hover:bg-[#a8fab6] focus:ring-[#1E8E3E]",
    ghost: "bg-transparent text-slate-700 dark:text-slate-300 hover:bg-[#F1F3F4] dark:hover:bg-[#303134] focus:ring-slate-400",
    neutral: "bg-[#F1F3F4] text-slate-800 hover:bg-[#E8EAED] dark:bg-[#303134] dark:text-[#E8EAED] dark:hover:bg-[#3c4043] focus:ring-slate-400",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      className={cn(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || isLoading}
      {...(props as any)}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}

      {!isLoading && Icon && iconPosition === "left" && (
        <Icon className={cn("shrink-0", size === "sm" ? "w-3.5 h-3.5" : size === "md" ? "w-4.5 h-4.5" : "w-5.5 h-5.5")} />
      )}

      <span>{children}</span>

      {!isLoading && Icon && iconPosition === "right" && (
        <Icon className={cn("shrink-0", size === "sm" ? "w-3.5 h-3.5" : size === "md" ? "w-4.5 h-4.5" : "w-5.5 h-5.5")} />
      )}
    </motion.button>
  );
}
