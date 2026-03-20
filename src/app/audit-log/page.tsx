'use client';

import { useState, useMemo } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Pagination, SectionHeader } from '@/components/ui';
import { cn, getAuditCategoryClass } from '@/lib/utils';
import { usePagination } from '@/hooks';
import { AUDIT_LOGS } from '@/data/mock';
import type { AuditLog, AuditCategory } from '@/types';

const CATEGORIES: AuditCategory[] = ['Resolution', 'Reconciliation', 'Security', 'Upload', 'System'];
const DATE_PRESETS = [
  { label: '7 Days', value: '7' },
  { label: '30 Days', value: '30' },
  { label: '90 Days', value: '90' },
];

// ─── AuditRow ─────────────────────────────────────────────────────────────────
function AuditRow({ log }: { log: AuditLog }) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = !!(log.prevState || log.newState);

  return (
    <>
      <tr
        className={cn('table-row', hasDetails && 'cursor-pointer')}
        onClick={() => hasDetails && setExpanded((e) => !e)}
      >
        <td className="table-cell whitespace-nowrap">
          <div className="text-sm font-medium text-[#111418] dark:text-white">{log.timestamp}</div>
          <div className="text-xs text-muted">{log.time}</div>
        </td>
        <td className="table-cell">
          <div className="flex items-center gap-2">
            {log.isSystem ? (
              <span className="material-symbols-outlined text-muted text-[18px]">bolt</span>
            ) : (
              <div className={cn('size-7 rounded-full flex items-center justify-center text-[10px] font-bold', log.userColor)}>
                {log.userInitials}
              </div>
            )}
            <span className={cn('text-sm font-medium', log.isSystem ? 'text-muted italic' : 'text-[#111418] dark:text-gray-200')}>
              {log.user}
            </span>
          </div>
        </td>
        <td className="table-cell">
          <span className={cn('px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase', getAuditCategoryClass(log.category))}>
            {log.category}
          </span>
        </td>
        <td className="table-cell font-mono text-sm text-primary font-semibold">{log.entity}</td>
        <td className="table-cell text-sm text-muted max-w-xs">
          <span className="truncate block">{log.description}</span>
        </td>
        <td className="table-cell text-right">
          {hasDetails && (
            <button className={cn('text-muted hover:text-primary transition-colors', expanded && 'text-primary')}>
              <span className="material-symbols-outlined text-[20px]">
                {expanded ? 'unfold_less' : 'unfold_more'}
              </span>
            </button>
          )}
        </td>
      </tr>

      {expanded && hasDetails && (
        <tr className="bg-gray-50/50 dark:bg-gray-800/20">
          <td colSpan={6} className="px-8 py-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {log.prevState && (
                <div>
                  <p className="text-[10px] font-bold text-muted uppercase tracking-widest flex items-center gap-1 mb-2">
                    <span className="material-symbols-outlined text-[14px]">history</span>
                    Previous State
                  </p>
                  <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-700 font-mono text-xs text-red-500 overflow-x-auto">
                    <code>{log.prevState}</code>
                  </div>
                </div>
              )}
              {log.newState && (
                <div>
                  <p className="text-[10px] font-bold text-muted uppercase tracking-widest flex items-center gap-1 mb-2">
                    <span className="material-symbols-outlined text-[14px]">update</span>
                    New State
                  </p>
                  <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-700 font-mono text-xs text-green-600 overflow-x-auto">
                    <code>{log.newState}</code>
                  </div>
                </div>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

// ─── AuditLog Page ────────────────────────────────────────────────────────────
export default function AuditLogPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [userFilter, setUserFilter] = useState('');
  const [datePreset, setDatePreset] = useState('30');

  const uniqueUsers = useMemo(
    () => Array.from(new Set(AUDIT_LOGS.map((l) => l.user))),
    []
  );

  const filtered = useMemo(() => {
    return AUDIT_LOGS.filter((log) => {
      const matchSearch =
        !search ||
        log.entity.toLowerCase().includes(search.toLowerCase()) ||
        log.description.toLowerCase().includes(search.toLowerCase()) ||
        log.user.toLowerCase().includes(search.toLowerCase());
      const matchCategory = !categoryFilter || log.category === categoryFilter;
      const matchUser = !userFilter || log.user === userFilter;
      return matchSearch && matchCategory && matchUser;
    });
  }, [search, categoryFilter, userFilter]);

  const { page, totalPages, total, paged, goTo } = usePagination(filtered, 10);

  const handleExport = () => {
    const csv = [
      ['Timestamp', 'Time', 'User', 'Category', 'Entity', 'Description'].join(','),
      ...filtered.map((l) =>
        [l.timestamp, l.time, l.user, l.category, l.entity, `"${l.description}"`].join(',')
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'audit-log.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasFilters = search || categoryFilter || userFilter;

  return (
    <AppLayout
      topBarTitle="System Audit Log"
      searchPlaceholder="Search by entity, user, or description..."
      onSearch={setSearch}
      searchValue={search}
    >
      <div className="p-8 max-w-[1400px] mx-auto w-full space-y-6">
        <SectionHeader
          title="System Audit Log"
          subtitle={`${AUDIT_LOGS.length.toLocaleString()} events tracked in the last 30 days`}
          actions={
            <button onClick={handleExport} className="btn-secondary h-10 px-4 text-sm">
              <span className="material-symbols-outlined text-[18px]">cloud_download</span>
              Export CSV
            </button>
          }
        />

        {/* Filters */}
        <div className="card p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-background-light dark:bg-gray-800 rounded-xl px-3.5 py-2.5 w-full max-w-sm">
              <span className="material-symbols-outlined text-muted text-[20px]">search</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by entity, user, or description..."
                className="bg-transparent border-none focus:outline-none text-sm w-full placeholder:text-muted"
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-muted hover:text-[#111418] dark:hover:text-white">
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}
            </div>

            {/* User Filter */}
            <div className="relative">
              <select
                value={userFilter}
                onChange={(e) => setUserFilter(e.target.value)}
                className="appearance-none bg-gray-100 dark:bg-gray-800 border-none rounded-xl pl-4 pr-8 py-2 text-xs font-medium uppercase tracking-wider text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
              >
                <option value="">User: All</option>
                {uniqueUsers.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[16px] text-muted pointer-events-none">expand_more</span>
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="appearance-none bg-gray-100 dark:bg-gray-800 border-none rounded-xl pl-4 pr-8 py-2 text-xs font-medium uppercase tracking-wider text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
              >
                <option value="">Action: All</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[16px] text-muted pointer-events-none">expand_more</span>
            </div>

            {/* Date Preset */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              {DATE_PRESETS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setDatePreset(p.value)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                    datePreset === p.value ? 'bg-white dark:bg-gray-700 text-primary shadow-sm' : 'text-muted hover:text-[#111418] dark:hover:text-white'
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {hasFilters && (
              <button
                onClick={() => { setSearch(''); setCategoryFilter(''); setUserFilter(''); }}
                className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700 px-3 py-2 rounded-xl border border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">filter_alt_off</span>
                Clear
              </button>
            )}

            <div className="ml-auto">
              <button
                onClick={() => { setSearch(''); setCategoryFilter(''); setUserFilter(''); }}
                className="btn-primary h-9 px-4 text-xs"
              >
                <span className="material-symbols-outlined text-[16px]">filter_list</span>
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/60 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                  <th className="table-header-cell">Timestamp</th>
                  <th className="table-header-cell">User</th>
                  <th className="table-header-cell">Category</th>
                  <th className="table-header-cell">Entity</th>
                  <th className="table-header-cell">Description</th>
                  <th className="table-header-cell text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {paged.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-muted text-sm">
                      <span className="material-symbols-outlined text-[32px] block mb-2 opacity-40">search_off</span>
                      No audit events match your filters
                    </td>
                  </tr>
                ) : (
                  paged.map((log) => <AuditRow key={log.id} log={log} />)
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            pageSize={10}
            onPageChange={goTo}
          />
        </div>
      </div>
    </AppLayout>
  );
}
