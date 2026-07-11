import { HTMLAttributes, ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../utils/cn";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  subtitle?: ReactNode;
  headerActions?: ReactNode;
  footer?: ReactNode;
  hoverable?: boolean;
  variant?: "default" | "outlined" | "glass" | "accent";
  accentColor?: "primary" | "secondary" | "warn" | "danger" | "success";
  padding?: "none" | "sm" | "md" | "lg";
  children?: ReactNode;
}

export default function Card({
  title,
  subtitle,
  headerActions,
  footer,
  hoverable = false,
  variant = "default",
  accentColor = "primary",
  padding = "md",
  children,
  className,
  id,
  ...props
}: CardProps) {
  const cardId = id || (typeof title === "string" ? `card-${title.toLowerCase().replace(/\s+/g, "-")}` : undefined);

  const baseClasses = "rounded-[28px] transition-all duration-300 font-sans border text-slate-800 dark:text-slate-100 overflow-hidden";

  const paddingClasses = {
    none: "p-0",
    sm: "p-3 sm:p-4",
    md: "p-5 sm:p-6",
    lg: "p-6 sm:p-8",
  };

  const variantClasses = {
    default: "bg-white dark:bg-[#303134] border-[#DADCE0] dark:border-[#3C4043] shadow-sm",
    outlined: "bg-transparent border-[#DADCE0] dark:border-[#3C4043]",
    glass: "bg-white/70 dark:bg-[#303134]/75 backdrop-blur-md border-white/20 dark:border-[#3C4043]/40 shadow-sm",
    accent: cn(
      "bg-white dark:bg-[#303134] border-[#DADCE0] dark:border-[#3C4043] shadow-sm",
      accentColor === "primary" && "border-l-4 border-l-primary-light dark:border-l-primary-dark",
      accentColor === "secondary" && "border-l-4 border-l-secondary-light dark:border-l-secondary-dark",
      accentColor === "warn" && "border-l-4 border-l-warn-light dark:border-l-warn-dark",
      accentColor === "danger" && "border-l-4 border-l-danger-light dark:border-l-danger-dark",
      accentColor === "success" && "border-l-4 border-l-success-light dark:border-l-success-dark"
    ),
  };

  const Component = hoverable ? motion.div : "div";
  
  const hoverProps = hoverable
    ? {
        whileHover: { y: -4, scale: 1.01, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)" },
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <Component
      id={cardId}
      className={cn(baseClasses, variantClasses[variant], className)}
      {...(hoverProps as any)}
      {...props}
    >
      {/* Header section */}
      {(title || subtitle || headerActions) && (
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#F1F3F4] dark:border-[#3C4043] flex flex-row items-center justify-between gap-2 sm:gap-4">
          <div className="flex-1 min-w-0">
            {title && (
              <h3 className="text-sm sm:text-base md:text-lg font-display font-semibold tracking-tight text-slate-900 dark:text-white truncate">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
          {headerActions && <div className="shrink-0 flex items-center">{headerActions}</div>}
        </div>
      )}

      {/* Content section */}
      <div className={paddingClasses[padding]}>{children}</div>

      {/* Footer section */}
      {footer && (
        <div className="px-6 py-3.5 bg-[#F8F9FA] dark:bg-[#202124] border-t border-[#DADCE0] dark:border-[#3C4043] flex items-center justify-between gap-4">
          {footer}
        </div>
      )}
    </Component>
  );
}
