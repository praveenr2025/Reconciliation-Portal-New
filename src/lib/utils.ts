import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { MatchStatus, AuditCategory } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number | null | undefined,
  currency = '₹'
): string {
  if (amount == null || isNaN(Number(amount))) {
    return `${currency} 0.00`;
  }

  return `${currency} ${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-IN');
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getStatusBadgeClass(status: MatchStatus): string {
  switch (status) {
    case 'Matched':
      return 'badge-matched';
    case 'Partial':
      return 'badge-partial';
    case 'Unmatched':
      return 'badge-unmatched';
    default:
      return '';
  }
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 90) return 'bg-green-500';
  if (confidence >= 70) return 'bg-amber-500';
  return 'bg-red-500';
}

export function getConfidenceTextColor(confidence: number): string {
  if (confidence >= 90) return 'text-green-600';
  if (confidence >= 70) return 'text-amber-600';
  return 'text-red-600';
}

export function getAuditCategoryClass(category: AuditCategory): string {
  const map: Record<AuditCategory, string> = {
    Resolution: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Reconciliation: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Security: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    Upload: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    System: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  };
  return map[category] ?? '';
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function getTotalPages(total: number, pageSize: number): number {
  return Math.ceil(total / pageSize);
}

export function filterBySearch<T extends Record<string, unknown>>(
  items: T[],
  query: string,
  keys: (keyof T)[]
): T[] {
  if (!query.trim()) return items;
  const q = query.toLowerCase();
  return items.filter((item) =>
    keys.some((key) => String(item[key] ?? '').toLowerCase().includes(q))
  );
}
