'use client';

import { cn } from '@/lib/utils';
import type { MatchStatus } from '@/types';

// ─── StatusBadge ──────────────────────────────────────────────────────────────
interface StatusBadgeProps {
  status: MatchStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const classes = {
    Matched: 'badge-matched',
    Partial: 'badge-partial',
    Unmatched: 'badge-unmatched',
  }[status];

  return (
    <span className={cn(classes, className)}>{status}</span>
  );
}

// ─── ConfidenceBar ────────────────────────────────────────────────────────────
interface ConfidenceBarProps {
  value: number;
  className?: string;
}

export function ConfidenceBar({ value, className }: ConfidenceBarProps) {
  const barColor = value >= 90 ? 'bg-green-500' : value >= 70 ? 'bg-amber-500' : 'bg-red-500';
  const textColor = value >= 90 ? 'text-green-600 dark:text-green-400' : value >= 70 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400';

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="w-14 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', barColor)} style={{ width: `${value}%` }} />
      </div>
      <span className={cn('text-xs font-bold tabular-nums', textColor)}>{value}%</span>
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="size-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-[32px] text-muted">{icon}</span>
      </div>
      <h3 className="text-[#111418] dark:text-white text-base font-bold mb-1">{title}</h3>
      {description && <p className="text-muted text-sm max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, total, pageSize, onPageChange }: PaginationProps) {
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const getPages = () => {
    const pages: (number | '...')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
        pages.push(i);
      }
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1a222c]">
      <p className="text-sm text-muted">
        Showing <span className="font-semibold text-[#111418] dark:text-white">{start}–{end}</span> of{' '}
        <span className="font-semibold text-[#111418] dark:text-white">{total.toLocaleString()}</span> items
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed text-muted transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">chevron_left</span>
        </button>

        {getPages().map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="px-1 text-muted text-sm">...</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={cn(
                'size-8 rounded-lg text-sm font-medium transition-colors',
                p === page
                  ? 'bg-primary text-white font-bold'
                  : 'text-[#111418] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              )}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed text-muted transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">chevron_right</span>
        </button>
      </div>
    </div>
  );
}

// ─── KPICard ──────────────────────────────────────────────────────────────────
interface KPICardProps {
  label: string;
  value: string;
  delta?: string;
  deltaType?: 'positive' | 'negative' | 'neutral';
  icon: string;
  iconBg: string;
  iconColor: string;
}

export function KPICard({ label, value, delta, deltaType, icon, iconBg, iconColor }: KPICardProps) {
  const deltaClass =
    deltaType === 'positive'
      ? 'text-green-600 dark:text-green-400'
      : deltaType === 'negative'
      ? 'text-red-600 dark:text-red-400'
      : 'text-muted';

  return (
    <div className="card p-6 hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={cn('size-10 rounded-xl flex items-center justify-center', iconBg)}>
          <span className={cn('material-symbols-outlined text-[20px]', iconColor)}>{icon}</span>
        </div>
        {delta && (
          <span className={cn('text-xs font-semibold flex items-center gap-0.5', deltaClass)}>
            <span className="material-symbols-outlined text-[14px]">
              {deltaType === 'positive' ? 'trending_up' : deltaType === 'negative' ? 'trending_down' : 'trending_flat'}
            </span>
            {delta}
          </span>
        )}
      </div>
      <p className="text-2xl font-black text-[#111418] dark:text-white tracking-tight">{value}</p>
      <p className="text-xs font-semibold text-muted uppercase tracking-wider mt-1">{label}</p>
    </div>
  );
}

// ─── SearchInput ──────────────────────────────────────────────────────────────
interface SearchInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({ value, onChange, placeholder = 'Search...', className }: SearchInputProps) {
  return (
    <div className={cn('flex items-center bg-background-light dark:bg-gray-800 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary/20 transition-shadow', className)}>
      <span className="material-symbols-outlined text-muted text-[20px] mr-2 shrink-0">search</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-transparent border-none focus:outline-none text-sm w-full placeholder:text-muted dark:text-gray-200"
      />
      {value && (
        <button onClick={() => onChange('')} className="text-muted hover:text-[#111418] dark:hover:text-white ml-1 shrink-0">
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      )}
    </div>
  );
}

// ─── SelectFilter ─────────────────────────────────────────────────────────────
interface SelectFilterProps {
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  className?: string;
}

export function SelectFilter({ value, onChange, options, placeholder, className }: SelectFilterProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl pl-4 pr-9 py-2 text-sm font-medium text-[#111418] dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-muted pointer-events-none">
        expand_more
      </span>
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function SectionHeader({ title, subtitle, actions }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-[28px] font-black text-[#111418] dark:text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted text-sm mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}
