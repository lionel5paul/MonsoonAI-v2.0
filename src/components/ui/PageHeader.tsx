import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon: LucideIcon;
  actions?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  icon: Icon,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8 pb-5 border-b border-slate-100 dark:border-slate-800/60">
      <div className="flex items-start gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-primary-light/10 text-primary-light dark:bg-primary-dark/10 dark:text-primary-dark flex items-center justify-center shrink-0 shadow-sm">
          <Icon className="w-5.5 h-5.5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:justify-end">
          {actions}
        </div>
      )}
    </div>
  );
}
