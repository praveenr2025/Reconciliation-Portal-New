'use client';

import { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { KPICard, SectionHeader, SelectFilter } from '@/components/ui';
import { cn, formatNumber } from '@/lib/utils';
import { BATCH_ITEMS, EXCEPTION_ITEMS, SYSTEM_FEEDS } from '@/data/mock';
import type { BatchItem } from '@/types';

// ─── Date Range Picker (inline) ───────────────────────────────────────────────
function DateRangePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const presets = [
    { label: 'Last 7 days', value: 'last7' },
    { label: 'Last 30 days', value: 'last30' },
    { label: 'This Month', value: 'thisMonth' },
    { label: 'Last Month', value: 'lastMonth' },
    { label: 'Jan 2024', value: 'jan2024' },
  ];

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 rounded-xl h-10 px-4 bg-white dark:bg-gray-800 border border-border dark:border-gray-700 text-sm font-medium text-[#111418] dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
        <span className="material-symbols-outlined text-[18px] text-primary">calendar_today</span>
        <span>{presets.find((p) => p.value === value)?.label ?? 'Jan 01 - Jan 31, 2024'}</span>
        <span className="material-symbols-outlined text-[16px] text-muted">expand_more</span>
      </button>
      <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#1a222c] rounded-xl border border-border dark:border-gray-800 shadow-card-hover z-10 hidden group-focus-within:block hover:block">
        {presets.map((p) => (
          <button
            key={p.value}
            onClick={() => onChange(p.value)}
            className={cn(
              'flex w-full items-center px-4 py-2.5 text-sm transition-colors first:rounded-t-xl last:rounded-b-xl',
              value === p.value
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-[#111418] dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
            )}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Batch Status ─────────────────────────────────────────────────────────────
function BatchStatusBadge({ status }: { status: BatchItem['status'] }) {
  const map = {
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    pending: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  };
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase', map[status])}>
      {status}
    </span>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState('last30');
  const [batchFilter, setBatchFilter] = useState('');

  const filteredBatches = BATCH_ITEMS.filter((b) => {
    const matchesSearch = !search || b.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !batchFilter || b.status === batchFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AppLayout
      topBarTitle="Operational Overview"
      searchPlaceholder="Search transactions, batches, or templates..."
      onSearch={setSearch}
      searchValue={search}
    >
      <div className="p-8 max-w-[1400px] mx-auto w-full space-y-8">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div>
            <h1 className="text-[30px] font-black text-[#111418] dark:text-white tracking-tight">
              System Dashboard
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="flex size-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-muted text-sm font-medium">
                Reconciliation health: <span className="text-green-600 font-bold">98.2% healthy</span> · Live
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <DateRangePicker value={dateRange} onChange={setDateRange} />
            <SelectFilter
              value={batchFilter}
              onChange={setBatchFilter}
              options={[
                { label: 'Processing', value: 'processing' },
                { label: 'Completed', value: 'completed' },
                { label: 'Failed', value: 'failed' },
                { label: 'Pending', value: 'pending' },
              ]}
              placeholder="All Statuses"
              className="w-44"
            />
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <KPICard label="Total Records" value="1.24M" delta="+8.2%" deltaType="positive" icon="database" iconBg="bg-primary/10" iconColor="text-primary" />
          <KPICard label="Matched" value="1.18M" delta="+6.1%" deltaType="positive" icon="check_circle" iconBg="bg-green-100 dark:bg-green-900/30" iconColor="text-green-600" />
          <KPICard label="Exceptions" value="22,356" delta="+1.3%" deltaType="negative" icon="warning" iconBg="bg-red-100 dark:bg-red-900/30" iconColor="text-red-600" />
          <KPICard label="Avg Processing" value="2.4s" delta="-12%" deltaType="positive" icon="speed" iconBg="bg-purple-100 dark:bg-purple-900/30" iconColor="text-purple-600" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left: Batches + Exceptions */}
          <div className="xl:col-span-2 flex flex-col gap-6">
            {/* Active Batches */}
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-[#111418] dark:text-white text-base font-bold">Active Batches</h3>
                <button className="text-xs font-semibold text-primary hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/60 dark:bg-gray-800/40">
                      <th className="table-header-cell">File</th>
                      <th className="table-header-cell">Type</th>
                      <th className="table-header-cell">Progress</th>
                      <th className="table-header-cell">Status</th>
                      <th className="table-header-cell">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBatches.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-muted text-sm">No batches match your filters</td>
                      </tr>
                    ) : (
                      filteredBatches.map((batch) => (
                        <tr key={batch.id} className="table-row">
                          <td className="table-cell">
                            <div className="flex items-center gap-2">
                              <span className="material-symbols-outlined text-[16px] text-muted">description</span>
                              <span className="text-sm font-medium text-[#111418] dark:text-gray-200 max-w-[200px] truncate">{batch.name}</span>
                            </div>
                          </td>
                          <td className="table-cell">
                            <span className="text-xs text-muted font-medium">{batch.type}</span>
                          </td>
                          <td className="table-cell">
                            <div className="flex items-center gap-2">
                              <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                <div
                                  className={cn('h-full rounded-full transition-all', batch.status === 'failed' ? 'bg-red-500' : 'bg-primary')}
                                  style={{ width: `${batch.progress}%` }}
                                />
                              </div>
                              <span className="text-xs text-muted tabular-nums">{batch.progress}%</span>
                            </div>
                          </td>
                          <td className="table-cell">
                            <BatchStatusBadge status={batch.status} />
                          </td>
                          <td className="table-cell text-xs text-muted">{batch.timestamp}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Exceptions */}
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <h3 className="text-[#111418] dark:text-white text-base font-bold">Exception Summary</h3>
                  <p className="text-xs text-muted mt-0.5">
                    Total: <span className="text-red-600 font-bold">{formatNumber(EXCEPTION_ITEMS.reduce((s, i) => s + i.count, 0))}</span> items require attention
                  </p>
                </div>
                <button className="btn-primary text-xs h-9 px-4">
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                  Review All
                </button>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/60 dark:bg-gray-800/40">
                    <th className="table-header-cell">Exception Type</th>
                    <th className="table-header-cell text-center">Count</th>
                    <th className="table-header-cell">Last Seen</th>
                    <th className="table-header-cell text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {EXCEPTION_ITEMS.map((item) => (
                    <tr key={item.id} className="table-row">
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          <div className={cn('size-8 rounded-lg flex items-center justify-center', item.iconBg)}>
                            <span className={cn('material-symbols-outlined text-[16px]', item.iconColor)}>{item.icon}</span>
                          </div>
                          <span className="text-sm font-semibold text-[#111418] dark:text-gray-200">{item.type}</span>
                        </div>
                      </td>
                      <td className="table-cell text-center">
                        <span className="text-sm font-bold text-[#111418] dark:text-gray-200">{formatNumber(item.count)}</span>
                      </td>
                      <td className="table-cell">
                        <span className="text-xs text-muted">{item.timestamp}</span>
                      </td>
                      <td className="table-cell text-right">
                        <button className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Health Summary */}
            <div className="card p-6">
              <h3 className="text-[#111418] dark:text-white text-base font-bold mb-4">Reconciliation Health</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Auto-Match', value: '94.8%', color: 'text-green-600 dark:text-green-400' },
                  { label: 'Manual Rule', value: '3.4%', color: 'text-amber-600 dark:text-amber-400' },
                  { label: 'Fail Rate', value: '1.8%', color: 'text-red-600 dark:text-red-400' },
                  { label: 'Total Records', value: '1.2M', color: 'text-primary' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 rounded-xl bg-background-light dark:bg-gray-800/50">
                    <p className="text-muted text-[10px] font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className={cn('text-lg font-black', stat.color)}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Quick Actions */}
            <div className="card p-6">
              <h3 className="text-[#111418] dark:text-white text-base font-bold mb-5">Quick Actions</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: 'upload', bg: 'bg-primary/10', color: 'text-primary', title: 'Upload CSV/Excel', sub: 'Import transaction batches', href: '/uploads' },
                  { icon: 'assessment', bg: 'bg-green-100 dark:bg-green-900/30', color: 'text-green-600', title: 'Generate Report', sub: 'Monthly closure statement', href: '/reports' },
                  { icon: 'rule', bg: 'bg-purple-100 dark:bg-purple-900/30', color: 'text-purple-600', title: 'Auto-match Rules', sub: 'Configure reconciliation logic', href: '/templates' },
                  { icon: 'ios_share', bg: 'bg-gray-100 dark:bg-gray-800', color: 'text-gray-600 dark:text-gray-400', title: 'Export Audit Log', sub: 'Download activity history', href: '/audit-log' },
                ].map((action) => (
                  <a
                    key={action.title}
                    href={action.href}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-all"
                  >
                    <div className={cn('size-10 rounded-xl flex items-center justify-center shrink-0', action.bg)}>
                      <span className={cn('material-symbols-outlined text-[20px]', action.color)}>{action.icon}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111418] dark:text-white truncate">{action.title}</p>
                      <p className="text-xs text-muted">{action.sub}</p>
                    </div>
                    <span className="material-symbols-outlined text-[18px] text-muted ml-auto shrink-0">arrow_forward_ios</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Approval Banner */}
            <div className="bg-primary rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-base font-bold mb-2">Pending Your Approval</h4>
                <p className="text-white/80 text-xs mb-4 leading-relaxed">
                  You have <span className="font-bold text-white">12 high-priority exceptions</span> assigned that require sign-off by EOD.
                </p>
                <button className="w-full bg-white text-primary rounded-xl h-10 text-sm font-bold hover:bg-gray-100 transition-colors">
                  Start Approval Flow
                </button>
              </div>
              <div className="absolute -right-8 -bottom-8 size-32 bg-white/10 rounded-full pointer-events-none" />
              <div className="absolute -right-2 -bottom-2 size-20 bg-white/10 rounded-full pointer-events-none" />
            </div>

            {/* System Feeds */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#111418] dark:text-white text-sm font-bold">System Feeds</h3>
                <button className="text-xs text-primary font-medium hover:underline">Manage</button>
              </div>
              <div className="flex flex-col gap-3.5">
                {SYSTEM_FEEDS.map((feed) => (
                  <div key={feed.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'size-2 rounded-full',
                          feed.status === 'online' ? 'bg-green-500' : feed.status === 'warning' ? 'bg-amber-500 animate-pulse' : 'bg-red-500'
                        )}
                      />
                      <span className="text-xs font-medium text-[#111418] dark:text-gray-300">{feed.name}</span>
                    </div>
                    <span className={cn('text-[10px] font-medium', feed.status === 'warning' ? 'text-amber-500' : 'text-muted')}>
                      {feed.syncedAt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
