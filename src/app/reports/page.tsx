'use client';

import { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { SectionHeader } from '@/components/ui';
import { cn } from '@/lib/utils';
import { SCHEDULED_REPORTS } from '@/data/mock';
import type { ScheduledReport } from '@/types';

const REPORT_CATEGORIES = [
  {
    id: 'recon-summary',
    title: 'Reconciliation Summary',
    description: 'High-level matched vs. unmatched stats across all active reconciliation batches.',
    icon: 'analytics',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    id: 'variance-analysis',
    title: 'Variance Analysis',
    description: 'Detailed breakdown of discrepancies and exceptions across general ledgers.',
    icon: 'bar_chart',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30',
    iconColor: 'text-amber-600',
  },
  {
    id: 'account-aging',
    title: 'Account Aging Report',
    description: 'Tracking outstanding and unresolved items by duration (30/60/90 days).',
    icon: 'hourglass_empty',
    iconBg: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-600',
  },
  {
    id: 'audit-trail',
    title: 'Audit Trail Export',
    description: 'Comprehensive historical log of all financial adjustments and manual entries.',
    icon: 'history_edu',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600',
  },
];

// ─── ScheduleModal ────────────────────────────────────────────────────────────
function ScheduleModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState('Monthly');
  const [format, setFormat] = useState('PDF');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name) return;
    setSubmitted(true);
    setTimeout(onClose, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#1a222c] rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-fade-in overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-bold text-[#111418] dark:text-white">Schedule New Report</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-muted">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="px-6 py-6 space-y-4">
          {submitted ? (
            <div className="flex flex-col items-center py-8 gap-3">
              <div className="size-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px] text-green-600">check_circle</span>
              </div>
              <p className="font-bold text-[#111418] dark:text-white">Report Scheduled!</p>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Report Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Monthly Close Summary"
                  className="input-base border border-gray-200 dark:border-gray-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Frequency</label>
                  <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="input-base border border-gray-200 dark:border-gray-700">
                    <option>Daily</option><option>Weekly</option><option>Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Format</label>
                  <select value={format} onChange={(e) => setFormat(e.target.value)} className="input-base border border-gray-200 dark:border-gray-700">
                    <option>PDF</option><option>XLSX</option><option>CSV</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Report Type</label>
                <select className="input-base border border-gray-200 dark:border-gray-700">
                  {REPORT_CATEGORIES.map((r) => <option key={r.id}>{r.title}</option>)}
                </select>
              </div>
            </>
          )}
        </div>

        {!submitted && (
          <div className="flex gap-3 px-6 pb-6">
            <button onClick={onClose} className="btn-secondary flex-1 h-10">Cancel</button>
            <button onClick={handleSubmit} disabled={!name} className={cn('btn-primary flex-1 h-10', !name && 'opacity-50 cursor-not-allowed')}>
              Schedule Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Reports Page ─────────────────────────────────────────────────────────────
export default function ReportsPage() {
  const [search, setSearch] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const [reports, setReports] = useState<ScheduledReport[]>(SCHEDULED_REPORTS);
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const filteredReports = reports.filter(
    (r) => !search || r.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleGenerate = (id: string) => {
    setGeneratingId(id);
    setTimeout(() => {
      setGeneratingId(null);
      alert(`Report "${id}" generated! In production, this would download a file.`);
    }, 1800);
  };

  const toggleStatus = (id: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Active' ? 'Paused' : 'Active' } : r
      )
    );
  };

  const handleAiQuery = () => {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiResult(`Analysis for: "${aiQuery}"\n\n• Total matched transactions: 1,184,562 (94.8%)\n• Variance exceptions: 22,356\n• Largest variance: ₹4,300 (PAYTM SERVICES)\n• Recommendation: Review partial matches in Oct 23-24 batch.`);
      setAiLoading(false);
    }, 1500);
  };

  return (
    <AppLayout
      topBarTitle="Reconciliation Reports Center"
      searchPlaceholder="Search reports or logs..."
      onSearch={setSearch}
      searchValue={search}
    >
      <div className="p-8 max-w-[1200px] mx-auto w-full space-y-8">
        <SectionHeader
          title="Reports Dashboard"
          subtitle="Generate operational financial insights, audit logs, and recurring automated reconciliation reports."
          actions={
            <button onClick={() => setShowSchedule(true)} className="btn-primary h-11 px-6">
              <span className="material-symbols-outlined text-[18px]">calendar_today</span>
              Schedule New Report
            </button>
          }
        />

        {/* Report Categories */}
        <section>
          <h2 className="text-lg font-bold text-[#111418] dark:text-white mb-5">Standard Report Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REPORT_CATEGORIES.map((cat) => (
              <div key={cat.id} className="card p-5 flex flex-col gap-4 hover:shadow-card-hover transition-shadow">
                <div className={cn('size-12 rounded-xl flex items-center justify-center', cat.iconBg)}>
                  <span className={cn('material-symbols-outlined text-[24px]', cat.iconColor)}>{cat.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="text-base font-bold text-[#111418] dark:text-white">{cat.title}</p>
                  <p className="text-sm text-muted mt-1 leading-relaxed">{cat.description}</p>
                </div>
                <button
                  onClick={() => handleGenerate(cat.id)}
                  disabled={generatingId === cat.id}
                  className={cn('w-full py-2 rounded-lg text-sm font-bold transition-all', generatingId === cat.id ? 'bg-primary text-white' : 'bg-background-light dark:bg-gray-800 text-primary hover:bg-primary hover:text-white')}
                >
                  {generatingId === cat.id ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                      Generating...
                    </span>
                  ) : 'Generate'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Scheduled Reports */}
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
            <div>
              <h2 className="text-base font-bold text-[#111418] dark:text-white">Scheduled Automations</h2>
              <p className="text-sm text-muted">Automated delivery for recurring internal compliance.</p>
            </div>
            <button onClick={() => setShowSchedule(true)} className="btn-secondary h-9 px-4 text-xs">
              <span className="material-symbols-outlined text-[16px]">add</span>
              Add Schedule
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/60 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                  <th className="table-header-cell">Report Name</th>
                  <th className="table-header-cell">Frequency</th>
                  <th className="table-header-cell">Next Run</th>
                  <th className="table-header-cell">Recipients</th>
                  <th className="table-header-cell">Status</th>
                  <th className="table-header-cell text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((report) => (
                  <tr key={report.id} className="table-row">
                    <td className="table-cell">
                      <div>
                        <p className="text-sm font-bold text-[#111418] dark:text-gray-200">{report.name}</p>
                        <p className="text-xs text-muted">Format: {report.formats.join(', ')}</p>
                      </div>
                    </td>
                    <td className="table-cell text-sm">{report.frequency}</td>
                    <td className="table-cell text-sm tabular-nums">{report.nextRun}</td>
                    <td className="table-cell">
                      <div className="flex -space-x-2">
                        {report.recipients.map((r, i) => (
                          <div
                            key={i}
                            className="size-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold border-2 border-white dark:border-[#1a222c] text-primary"
                          >
                            {r}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', report.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600')}>
                        {report.status}
                      </span>
                    </td>
                    <td className="table-cell text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toggleStatus(report.id)}
                          className={cn('text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors', report.status === 'Active' ? 'text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20' : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20')}
                        >
                          {report.status === 'Active' ? 'Pause' : 'Resume'}
                        </button>
                        <button className="text-muted hover:text-primary p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <span className="material-symbols-outlined text-[18px]">more_horiz</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AI Query Banner */}
        <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="size-12 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]">auto_awesome</span>
            </div>
            <div>
              <p className="font-bold text-[#111418] dark:text-white">AI Analytics Query</p>
              <p className="text-sm text-muted mt-0.5">Describe what you want to analyze in plain English.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAiQuery()}
              placeholder="e.g. Show me variance trends for October with top mismatches..."
              className="input-base border border-primary/20 flex-1"
            />
            <button
              onClick={handleAiQuery}
              disabled={!aiQuery || aiLoading}
              className={cn('btn-primary h-11 px-6 shrink-0', (!aiQuery || aiLoading) && 'opacity-60 cursor-not-allowed')}
            >
              {aiLoading ? <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span> : 'Analyze'}
            </button>
          </div>
          {aiResult && (
            <div className="mt-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
              <pre className="text-sm text-[#111418] dark:text-gray-200 whitespace-pre-wrap font-sans">{aiResult}</pre>
            </div>
          )}
        </div>
      </div>

      {showSchedule && <ScheduleModal onClose={() => setShowSchedule(false)} />}
    </AppLayout>
  );
}
