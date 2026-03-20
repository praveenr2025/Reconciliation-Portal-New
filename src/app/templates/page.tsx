'use client';

import { useState, useMemo } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { SectionHeader, SearchInput } from '@/components/ui';
import { cn } from '@/lib/utils';
import { TEMPLATES } from '@/data/mock';
import type { Template, FieldMapping } from '@/types';

// ─── Template Drawer ──────────────────────────────────────────────────────────
function TemplateDrawer({
  template,
  onClose,
}: {
  template: Template;
  onClose: () => void;
}) {
  const [mappings, setMappings] = useState<FieldMapping[]>(
    template.fieldMappings ?? [
      { systemField: 'Date', sourceField: 'booking_date', rule: 'Parsed & normalized automatically' },
      { systemField: 'Description', sourceField: 'description', rule: 'Used for matching, review & audit' },
      { systemField: 'Debit', sourceField: 'transaction_amount', rule: 'IF debit_credit_flag = D THEN Amount ELSE 0' },
      { systemField: 'Credit', sourceField: 'transaction_amount', rule: 'IF debit_credit_flag = C THEN Amount ELSE 0' },
    ]
  );

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-30" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-[480px] bg-white dark:bg-[#1a222c] shadow-2xl z-40 flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">{template.icon}</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#111418] dark:text-white">{template.name}</h2>
              <p className="text-xs text-muted">{template.description}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-muted transition-colors">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 px-6 py-3 bg-gray-50/50 dark:bg-gray-800/30 border-b border-gray-100 dark:border-gray-800">
          <div className="text-center">
            <p className="text-xs text-muted">Fields</p>
            <p className="text-sm font-bold text-[#111418] dark:text-white">{template.fieldsCount}</p>
          </div>
          <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
          <div className="text-center">
            <p className="text-xs text-muted">Usage</p>
            <p className="text-sm font-bold text-[#111418] dark:text-white">{template.usageCount.toLocaleString()} runs</p>
          </div>
          <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
          <div className="text-center">
            <p className="text-xs text-muted">Last Used</p>
            <p className="text-sm font-bold text-[#111418] dark:text-white">{template.lastUsed}</p>
          </div>
          <span className={cn('ml-auto text-[10px] font-bold uppercase px-2 py-0.5 rounded-full', template.type === 'System' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700')}>
            {template.type}
          </span>
        </div>

        {/* Field Mappings */}
        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Field Mappings</p>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-muted uppercase">System Field</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-muted uppercase">Source Field</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {mappings.map((mapping, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 font-semibold text-[#111418] dark:text-white text-sm">{mapping.systemField}</td>
                    <td className="px-4 py-3">
                      <select
                        defaultValue={mapping.sourceField}
                        onChange={(e) => {
                          const updated = [...mappings];
                          updated[i] = { ...updated[i], sourceField: e.target.value };
                          setMappings(updated);
                        }}
                        className="w-full bg-background-light dark:bg-gray-800 rounded-lg px-3 py-1.5 text-sm border-none focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                      >
                        {['booking_date', 'transaction_date', 'description', 'remarks', 'transaction_amount', 'closing_balance', 'debit_credit_flag', 'reference_no'].map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={() => setMappings([...mappings, { systemField: 'New Field', sourceField: 'source_field', rule: '' }])}
            className="mt-3 flex items-center gap-2 text-xs text-primary font-semibold hover:underline"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Add Field Mapping
          </button>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 flex gap-3">
          <button
            onClick={handleSave}
            className={cn('btn-primary flex-1 h-10', saved && 'bg-green-600 hover:bg-green-700')}
          >
            {saved ? (
              <><span className="material-symbols-outlined text-[18px]">check</span> Saved!</>
            ) : (
              'Save Template'
            )}
          </button>
          <button className="btn-secondary h-10 px-5 text-sm">
            Test Mapping
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Template Card ────────────────────────────────────────────────────────────
function TemplateCard({ template, onClick }: { template: Template; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="card p-6 flex flex-col gap-5 hover:shadow-card-hover cursor-pointer transition-all border-l-4 border-l-primary group"
    >
      <div className="flex justify-between items-start">
        <div className="size-11 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[22px]">{template.icon}</span>
        </div>
        <span className={cn('text-[10px] font-bold uppercase px-2 py-0.5 rounded-full', template.type === 'System' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700')}>
          {template.type}
        </span>
      </div>

      <div>
        <h3 className="font-bold text-[#111418] dark:text-white mb-1">{template.name}</h3>
        <p className="text-xs text-muted">{template.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-gray-100 dark:border-gray-700 pt-4">
        <div>
          <p className="text-[10px] font-bold text-muted uppercase tracking-wider">Fields</p>
          <p className="text-sm font-bold text-[#111418] dark:text-white mt-0.5">{template.fieldsCount} mapped</p>
        </div>
        <div>
          <p className="text-[10px] font-bold text-muted uppercase tracking-wider">Usage</p>
          <p className="text-sm font-bold text-[#111418] dark:text-white mt-0.5">{template.usageCount.toLocaleString()} runs</p>
        </div>
      </div>

      <div className="text-xs text-muted flex items-center gap-1 mt-auto">
        <span className="material-symbols-outlined text-[14px]">schedule</span>
        Last used: {template.lastUsed}
      </div>

      <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-1 flex gap-2">
        <button className="btn-primary flex-1 h-8 text-xs" onClick={(e) => { e.stopPropagation(); onClick(); }}>
          Edit Mapping
        </button>
        <button className="btn-secondary h-8 px-3" onClick={(e) => e.stopPropagation()}>
          <span className="material-symbols-outlined text-[16px]">more_horiz</span>
        </button>
      </div>
    </div>
  );
}

// ─── Templates Page ───────────────────────────────────────────────────────────
export default function TemplatesPage() {
  const [search, setSearch] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [typeFilter, setTypeFilter] = useState('');

  const filtered = useMemo(() => {
    return TEMPLATES.filter((t) => {
      const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase());
      const matchType = !typeFilter || t.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [search, typeFilter]);

  return (
    <AppLayout
      topBarTitle="Settings / File Templates"
      searchPlaceholder="Search templates (e.g., HDFC, Amex...)"
      onSearch={setSearch}
      searchValue={search}
    >
      <div className="p-8 max-w-[1400px] mx-auto w-full">
        <SectionHeader
          title="Reconciliation File Templates"
          subtitle="Manage and configure source-to-destination file mapping rules for automated reconciliations."
          actions={
            <>
              <button className="btn-secondary h-10 px-4 text-sm">
                <span className="material-symbols-outlined text-[18px]">download</span>
                Export All
              </button>
              <button className="btn-primary h-10 px-4 text-sm">
                <span className="material-symbols-outlined text-[18px]">add</span>
                New Template
              </button>
            </>
          }
        />

        {/* Filters */}
        <div className="flex items-center gap-3 mb-6">
          <SearchInput value={search} onChange={setSearch} placeholder="Search templates..." className="max-w-sm" />
          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="appearance-none bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl pl-4 pr-9 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="System">System</option>
              <option value="Custom">Custom</option>
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-muted pointer-events-none">expand_more</span>
          </div>
          <p className="text-sm text-muted ml-2">{filtered.length} template{filtered.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {/* Create New */}
          <div
            onClick={() => alert('Create new template — connect to backend to persist')}
            className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center p-8 gap-4 hover:border-primary/60 hover:bg-primary/5 transition-all cursor-pointer group min-h-[260px]"
          >
            <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[28px]">add</span>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-[#111418] dark:text-white">Create New Template</h3>
              <p className="text-sm text-muted mt-1">Define a new data source mapping</p>
            </div>
          </div>

          {filtered.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onClick={() => setSelectedTemplate(template)}
            />
          ))}
        </div>
      </div>

      {selectedTemplate && (
        <TemplateDrawer
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
        />
      )}
    </AppLayout>
  );
}
