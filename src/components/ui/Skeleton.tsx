import { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "rectangular" | "circular";
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({
  variant = "rectangular",
  width,
  height,
  className,
  ...props
}: SkeletonProps) {
  const baseClasses = "animate-pulse bg-slate-200/80 dark:bg-slate-800/80 shrink-0";

  const variantClasses = {
    text: "h-3.5 w-full rounded",
    rectangular: "rounded-xl",
    circular: "rounded-full",
  };

  const style = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading content placeholder"
      className={cn(baseClasses, variantClasses[variant], className)}
      style={style}
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
