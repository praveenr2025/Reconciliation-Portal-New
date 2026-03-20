'use client';

import { useState, useRef } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Pagination, SelectFilter, SectionHeader } from '@/components/ui';
import { cn, formatCurrency, formatFileSize } from '@/lib/utils';
import { usePagination } from '@/hooks';
import { UPLOAD_PREVIEW_RECORDS } from '@/data/mock';
import type { DataType, UploadRecord } from '@/types';

const DATA_TYPES: { label: string; value: DataType }[] = [
  { label: 'Bank Statement', value: 'Bank Statement' },
  { label: 'GL Ledger', value: 'GL Ledger' },
  { label: 'Credit Card Statement', value: 'Credit Card Statement' },
  { label: 'OTA Report', value: 'OTA Report' },
];

// ─── UploadZone ───────────────────────────────────────────────────────────────
function UploadZone({
  onFile,
  file,
}: {
  onFile: (f: File) => void;
  file: File | null;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        'border-2 border-dashed rounded-xl p-5 flex items-center gap-4 cursor-pointer transition-all',
        isDragging ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/20 hover:border-primary/60 hover:bg-gray-50 dark:hover:bg-gray-800/40'
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.txt"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }}
      />
      <div className={cn('size-12 rounded-full flex items-center justify-center shrink-0 transition-all', isDragging ? 'bg-primary text-white scale-110' : 'bg-primary/10 text-primary')}>
        <span className="material-symbols-outlined text-[24px]">cloud_upload</span>
      </div>
      <div className="flex-1 min-w-0">
        {file ? (
          <>
            <p className="text-sm font-bold text-[#111418] dark:text-white truncate">{file.name}</p>
            <p className="text-xs text-muted">{formatFileSize(file.size)} · Ready to process</p>
          </>
        ) : (
          <>
            <p className="text-sm font-bold text-[#111418] dark:text-white">Upload Data File</p>
            <p className="text-xs text-muted">Drag & drop or click to browse (CSV, XLSX, TXT)</p>
          </>
        )}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
        className="btn-primary h-9 px-5 text-xs shrink-0"
      >
        {file ? 'Change File' : 'Select File'}
      </button>
    </div>
  );
}

// ─── Uploads Page ─────────────────────────────────────────────────────────────
export default function UploadsPage() {
  const [search, setSearch] = useState('');
  const [dataType, setDataType] = useState<DataType>('Bank Statement');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processed, setProcessed] = useState(false);
  const [flagFilter, setFlagFilter] = useState('');
  const [integrityOpen, setIntegrityOpen] = useState(true);

  const filteredRecords = UPLOAD_PREVIEW_RECORDS.filter((r) => {
    const matchesSearch =
      !search ||
      r.ref.toLowerCase().includes(search.toLowerCase()) ||
      r.counterparty.toLowerCase().includes(search.toLowerCase());
    const matchesFlag = !flagFilter || r.flag === flagFilter;
    return matchesSearch && matchesFlag;
  });

  const { page, totalPages, total, paged, goTo } = usePagination(filteredRecords, 8);

  const freshCount = UPLOAD_PREVIEW_RECORDS.filter((r) => r.flag === 'new').length;
  const dupCount = UPLOAD_PREVIEW_RECORDS.filter((r) => r.flag === 'duplicate').length;
  const toInsert = freshCount;

  const handleProcess = () => {
    setIsProcessing(true);
    setTimeout(() => { setIsProcessing(false); setProcessed(true); }, 2000);
  };

  return (
    <AppLayout
      topBarTitle="Data Upload Dashboard"
      searchPlaceholder="Search records..."
      onSearch={setSearch}
      searchValue={search}
    >
      <div className="p-8 max-w-[1400px] mx-auto w-full space-y-6">
        <SectionHeader title="Data Upload" subtitle="Import and validate transaction files for reconciliation" />

        {/* Upload Panel */}
        <div className="card p-5">
          <div className="flex flex-col lg:flex-row items-stretch gap-4">
            <div className="w-full lg:w-64 shrink-0">
              <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">
                Data Type
              </label>
              <div className="relative">
                <select
                  value={dataType}
                  onChange={(e) => setDataType(e.target.value as DataType)}
                  className="w-full bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 appearance-none text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  {DATA_TYPES.map((dt) => (
                    <option key={dt.value} value={dt.value}>{dt.label}</option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-muted pointer-events-none">expand_more</span>
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">File</label>
              <UploadZone onFile={setUploadedFile} file={uploadedFile} />
            </div>
          </div>

          {uploadedFile && !processed && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleProcess}
                disabled={isProcessing}
                className={cn('btn-primary h-10 px-6', isProcessing && 'opacity-70 cursor-not-allowed')}
              >
                {isProcessing ? (
                  <>
                    <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                    Process File
                  </>
                )}
              </button>
            </div>
          )}

          {processed && (
            <div className="mt-4 flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-900/40">
              <span className="material-symbols-outlined text-green-600 text-[20px]">check_circle</span>
              <p className="text-sm text-green-700 dark:text-green-400 font-semibold">
                File processed successfully — {freshCount} new records ready to insert
              </p>
              <button onClick={() => { setProcessed(false); setUploadedFile(null); }} className="ml-auto text-xs text-muted hover:text-[#111418] dark:hover:text-white">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          )}
        </div>

        {/* Grid: KPIs + Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Summary KPIs */}
          <div className="lg:col-span-1">
            <div className="card p-6 h-full">
              <h4 className="text-sm font-bold mb-5 flex items-center gap-2 text-[#111418] dark:text-white">
                <span className="material-symbols-outlined text-primary text-[18px]">assessment</span>
                Summary KPIs
              </h4>
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Fresh Records</span>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">{freshCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Already in DB</span>
                  <span className="text-sm font-bold text-gray-400">{dupCount.toLocaleString()}</span>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 dark:bg-primary/10 border border-primary/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-primary">To Insert</span>
                    <span className="text-2xl font-black text-primary">{toInsert.toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-primary/70">Click to review & confirm insertion</p>
                </div>
                <button className="btn-primary w-full h-10 text-xs">
                  <span className="material-symbols-outlined text-[16px]">publish</span>
                  Confirm Insert
                </button>
              </div>
            </div>
          </div>

          {/* Preview Table */}
          <div className="lg:col-span-3">
            <div className="card overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-[#111418] dark:text-white">Fresh Data Preview</h3>
                  <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Preview
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <SelectFilter
                    value={flagFilter}
                    onChange={setFlagFilter}
                    options={[
                      { label: 'New only', value: 'new' },
                      { label: 'Duplicates', value: 'duplicate' },
                    ]}
                    placeholder="All Records"
                    className="w-36"
                  />
                  <button className="btn-secondary h-9 px-4 text-xs">
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    Export
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/60 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                      <th className="table-header-cell">Date</th>
                      <th className="table-header-cell">Ref #</th>
                      <th className="table-header-cell">Counterparty</th>
                      <th className="table-header-cell text-right">Amount</th>
                      <th className="table-header-cell text-center">Type</th>
                      <th className="table-header-cell text-center">Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paged.map((record: UploadRecord) => (
                      <tr key={record.id} className="table-row">
                        <td className="table-cell text-xs text-muted">{record.date}</td>
                        <td className="table-cell font-mono text-sm text-primary font-semibold">{record.ref}</td>
                        <td className="table-cell text-sm font-medium">{record.counterparty}</td>
                        <td className="table-cell text-right">
                          <span className={cn('text-sm font-semibold tabular-nums', record.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-[#111418] dark:text-gray-200')}>
                            {record.type === 'credit' ? '+' : '-'}{formatCurrency(record.amount)}
                          </span>
                        </td>
                        <td className="table-cell text-center">
                          <span className={cn('text-[10px] font-bold uppercase px-2 py-0.5 rounded-full', record.type === 'credit' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400')}>
                            {record.type}
                          </span>
                        </td>
                        <td className="table-cell text-center">
                          <span className={cn('text-[10px] font-bold uppercase px-2 py-0.5 rounded-full', record.flag === 'new' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400')}>
                            {record.flag}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Pagination page={page} totalPages={totalPages} total={total} pageSize={8} onPageChange={goTo} />
            </div>
          </div>
        </div>

        {/* Data Integrity Panel */}
        <div className="card overflow-hidden">
          <button
            onClick={() => setIntegrityOpen((o) => !o)}
            className="flex items-center justify-between w-full px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-amber-600 text-[18px]">security</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-[#111418] dark:text-white">Data Integrity Check</p>
                <p className="text-xs text-muted">2 gaps detected in upload range</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-muted transition-transform" style={{ transform: integrityOpen ? 'rotate(180deg)' : '' }}>
              expand_more
            </span>
          </button>

          {integrityOpen && (
            <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-800 pt-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                {[
                  { label: 'Date Range', value: 'Jan 1 – Jan 31', icon: 'date_range', color: 'text-primary' },
                  { label: 'Coverage', value: '94.3%', icon: 'verified', color: 'text-green-600' },
                  { label: 'Gaps Found', value: '2 days', icon: 'warning', color: 'text-amber-600' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-background-light dark:bg-gray-800/50">
                    <span className={cn('material-symbols-outlined text-[20px]', item.color)}>{item.icon}</span>
                    <div>
                      <p className="text-xs text-muted">{item.label}</p>
                      <p className={cn('text-sm font-bold', item.color)}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-bold text-muted uppercase tracking-wider mb-2">Timeline Coverage</p>
                <div className="flex items-end gap-0.5 h-8 rounded-lg overflow-hidden">
                  <div className="h-full bg-green-500 flex-[1.2] rounded-l-md" title="Jan 1–14: Present" />
                  <div className="h-8 w-5 bg-red-300/40 border-2 border-dashed border-red-400 rounded-sm relative group cursor-help">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10">
                      Missing: Jan 15
                    </div>
                  </div>
                  <div className="h-full bg-green-500 flex-[1.5]" title="Jan 16–22: Present" />
                  <div className="h-8 w-8 bg-red-300/40 border-2 border-dashed border-red-400 rounded-sm relative group cursor-help">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10">
                      Missing: Jan 23–24
                    </div>
                  </div>
                  <div className="h-full bg-green-500 flex-1 rounded-r-md" title="Jan 25–31: Present" />
                </div>
                <div className="flex justify-between mt-1.5 text-[9px] text-muted font-medium uppercase tracking-tight">
                  <span>Jan 01</span>
                  <span>Jan 15 (Gap)</span>
                  <span>Jan 23 (Gap)</span>
                  <span>Jan 31</span>
                </div>
                <p className="text-[10px] text-muted mt-3 italic">
                  Note: Missing dates indicate days with no recorded transactions. Hover over red segments for details.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
