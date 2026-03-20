'use client';

import { useState, useMemo } from 'react';
import { StatusBadge, ConfidenceBar, Pagination, SearchInput, SelectFilter } from '@/components/ui';
import { formatCurrency, cn } from '@/lib/utils';
import { usePagination } from '@/hooks';
import type { ReconTransaction, MatchStatus } from '@/types';
import { BANK_TRANSACTIONS, mapToReconRows } from '@/data/mock';
import { Fragment } from 'react';

interface ReconTableProps {
  transactions: ReconRow[];
  title: string;
}

type ReconRow = {
  id: string;

  bankDate: string;
  glDate: string;

  bankDescription: string;
  glDescription: string;

  bankAmount: number;
  glAmount: number;

  variance: number;
  status: MatchStatus;
  confidence: number;
};

const STATUS_OPTIONS = [
  { label: 'Matched', value: 'Matched' },
  { label: 'Partial', value: 'Partial' },
  { label: 'Unmatched', value: 'Unmatched' },
];

const VARIANCE_PRESETS = [
  { label: 'Any variance', value: '' },
  { label: 'Zero variance', value: '0' },
  { label: '> ₹100', value: '100' },
  { label: '> ₹1,000', value: '1000' },
  { label: '> ₹10,000', value: '10000' },
];


export default function ReconTable({ transactions, title }: ReconTableProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [varianceFilter, setVarianceFilter] = useState('');
  const [sortKey, setSortKey] = useState<keyof ReconRow>('bankDate');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedLedger, setSelectedLedger] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [threshold, setThreshold] = useState(0); 
  const [dateTolerance, setDateTolerance] = useState(0); 
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
const rows = mapToReconRows(BANK_TRANSACTIONS);
  const toggleRow = (id: string) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  
  const truncate = (text: string, limit = 25) => {
  if (!text) return '';
  return text.length > limit ? text.slice(0, limit) + '...' : text;
  };

  const filtered = useMemo(() => {
    let result = [...transactions];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.bankDescription.toLowerCase().includes(q) ||
        t.glDescription.toLowerCase().includes(q) ||
        t.bankDate.toLowerCase().includes(q) ||
        t.glDate.toLowerCase().includes(q)
    );
  }

    if (statusFilter) {
      result = result.filter((t) => t.status === statusFilter);
    }

    if (varianceFilter) {
      const threshold = Number(varianceFilter);
      result = result.filter((t) => t.variance >= threshold);
    }

    result.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];

      if (av == null) return 1;
      if (bv == null) return -1;

      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }

      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });

    return result;
  }, [transactions, search, statusFilter, varianceFilter, sortKey, sortDir]);

  const { page, totalPages, total, paged, goTo } = usePagination(filtered, 10);

  const stats = useMemo(() => ({
    total: transactions.length,
    matched: transactions.filter((t) => t.status === 'Matched').length,
    partial: transactions.filter((t) => t.status === 'Partial').length,
    unmatched: transactions.filter((t) => t.status === 'Unmatched').length,
    totalVariance: transactions.reduce((s, t) => s + t.variance, 0),
  }), [transactions]);

  const handleSort = (key: keyof ReconRow) => {
    if (key === sortKey) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const SortIcon = ({ colKey }: { colKey: keyof ReconRow }) => (
    <span className={cn('material-symbols-outlined text-[14px] ml-0.5', sortKey === colKey ? 'text-primary' : 'text-muted/40')}>
      {sortKey === colKey ? (sortDir === 'asc' ? 'arrow_upward' : 'arrow_downward') : 'unfold_more'}
    </span>
  );

  const hasActiveFilters = search || statusFilter || varianceFilter;

  return (
    <div className="flex flex-col gap-5">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total Records', value: stats.total.toLocaleString(), color: 'text-[#111418] dark:text-white' },
          { label: 'Matched', value: stats.matched.toLocaleString(), color: 'text-green-600 dark:text-green-400' },
          { label: 'Partial Match', value: stats.partial.toLocaleString(), color: 'text-amber-600 dark:text-amber-400' },
          { label: 'Unmatched', value: stats.unmatched.toLocaleString(), color: 'text-red-600 dark:text-red-400' },
          { label: 'Total Variance', value: formatCurrency(stats.totalVariance), color: 'text-primary' },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1">{s.label}</p>
            <p className={cn('text-lg font-black', s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4">
        
          <div className="flex flex-col gap-4">

            {/* Top Row */}
            <div className="flex flex-wrap items-center gap-3">

              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search by ref, counterparty, date..."
                className="flex-1 min-w-[200px] max-w-sm"
              />

              <SelectFilter
                value={statusFilter}
                onChange={setStatusFilter}
                options={STATUS_OPTIONS}
                placeholder="All Statuses"
                className="w-44"
              />

              <SelectFilter
                value={varianceFilter}
                onChange={setVarianceFilter}
                options={VARIANCE_PRESETS}
                placeholder="Variance Filter"
                className="w-44"
              />

            </div>

            <div className="card p-3">
              <div className="flex flex-wrap items-center gap-4 lg:flex-nowrap">

                {/* Bank */}
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="input w-40"
                >
                  <option value="">Bank</option>
                  <option value="axis">Axis</option>
                  <option value="hdfc">HDFC</option>
                  <option value="cbi">CBI</option>
                </select>

                {/* Ledger */}
                <select
                  value={selectedLedger}
                  onChange={(e) => setSelectedLedger(e.target.value)}
                  className="input w-40"
                >
                  <option value="">Ledger</option>
                  <option value="opera">Opera</option>
                  <option value="alif">Alif</option>
                </select>

                {/* From Date */}
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="input"
                />

                {/* To Date */}
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="input"
                />

                {/* Variance Slider */}
                <div className="flex flex-col w-40">
                  <label className="text-xs font-semibold text-muted">
                    Variance: ₹{threshold}
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={10000}
                    step={100}
                    value={threshold}
                    onChange={(e) => setThreshold(Number(e.target.value))}
                  />
                </div>

                {/* Date Tolerance */}
                <div className="flex flex-col w-36">
                  <label className="text-xs font-semibold text-muted">
                    Date Tol: {dateTolerance}d
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    value={dateTolerance}
                    onChange={(e) => setDateTolerance(Number(e.target.value))}
                  />
                </div>

                <div className="ml-auto flex items-center gap-2">

                  {/* Reset Button */}
                  <button
                    onClick={() => {
                      setSelectedBank('');
                      setSelectedLedger('');
                      setFromDate('');
                      setToDate('');
                      setThreshold(0);
                      setDateTolerance(0);
                    }}
                    className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700 px-3 py-2 rounded-xl border border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      restart_alt
                    </span>
                    Reset
                  </button>

                  {/* Export */}
                  <button className="btn-secondary h-9 px-4 text-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    Export
                  </button>

                  {/* Run Match */}
                  <button
                    onClick={() => {
                      console.log({
                        selectedBank,
                        selectedLedger,
                        fromDate,
                        toDate,
                        threshold,
                        dateTolerance
                      });
                    }}
                    className="btn-primary h-9 px-5 text-xs flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      play_arrow
                    </span>
                    Run Match
                  </button>

                </div>

              </div>
            </div>
          </div>
        </div>
     

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/60 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                {[
                  { key: 'bankDate', label: 'Bank Date' },
                  { key: 'glDate', label: 'GL Date' },
                  { key: 'bankDescription', label: 'Bank Desc' },
                  { key: 'glDescription', label: 'GL Desc' },
                  { key: 'bankAmount', label: 'Bank Amount' },
                  { key: 'glAmount', label: 'GL Amount' },
                  { key: 'variance', label: 'Variance' },
                  { key: 'status', label: 'Status' },
                  { key: 'confidence', label: 'Confidence' },
                  { key: 'details', label: '' }, 
                ].map(({ key, label }) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key as keyof ReconRow)}
                    className="table-header-cell cursor-pointer hover:text-primary select-none"
                  >
                    <span className="flex items-center gap-0.5">
                      {label}
                      <SortIcon colKey={key as keyof ReconRow} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-16 text-muted text-sm">
                    <span className="material-symbols-outlined text-[32px] block mb-2 opacity-40">
                      search_off
                    </span>
                    No transactions match your filters
                  </td>
                </tr>
              ) : (
                paged.map((tx) => {
                  const isExpanded = expandedRows.has(tx.id);

                  return (
                    <Fragment key={tx.id}>
                      
                      {/* MAIN ROW */}
                      <tr
                        className="table-row group cursor-pointer"
                        onClick={() => toggleRow(tx.id)}
                      >
                        <td className="table-cell text-xs">{tx.bankDate}</td>
                        <td className="table-cell text-xs">{tx.glDate}</td>

                        <td className="table-cell text-sm">
                          {truncate(tx.bankDescription)}
                        </td>

                        <td className="table-cell text-sm">
                          {truncate(tx.glDescription)}
                        </td>

                        <td className="table-cell text-right">
                          {formatCurrency(tx.bankAmount)}
                        </td>

                        <td className="table-cell text-right">
                          {formatCurrency(tx.glAmount)}
                        </td>

                        <td className="table-cell text-right">
                          <span className={cn(
                            'font-bold',
                            tx.variance === 0 ? 'text-green-600' : 'text-red-600'
                          )}>
                            {formatCurrency(tx.variance)}
                          </span>
                        </td>

                        <td className="table-cell">
                          <StatusBadge status={tx.status} />
                        </td>

                        <td className="table-cell">
                          
                            <ConfidenceBar value={tx.confidence} />

                        </td>
                        <td className="table-cell text-right w-10">
                          <span className="material-symbols-outlined text-[18px] text-muted cursor-pointer">
                            {isExpanded ? 'expand_less' : 'expand_more'}
                          </span>
                        </td>
                      </tr>

                      {/* EXPANDED ROW */}
                      {isExpanded && (
                        <tr className="bg-gray-50 dark:bg-gray-900/40">
                          <td colSpan={9} className="p-4">

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                              <div>
                                <p className="text-xs font-semibold text-muted mb-1">BANK DETAILS</p>
                                <p className="text-sm">{tx.bankDescription}</p>
                                <p className="text-xs text-muted">{tx.bankDate}</p>
                              </div>

                              <div>
                                <p className="text-xs font-semibold text-muted mb-1">LEDGER DETAILS</p>
                                <p className="text-sm">{tx.glDescription}</p>
                                <p className="text-xs text-muted">{tx.glDate}</p>
                              </div>

                              <div>
                                <p className="text-xs font-semibold text-muted mb-1">MATCH INFO</p>
                                <p className="text-sm">Variance: {formatCurrency(tx.variance)}</p>
                                <p className="text-sm">Confidence: {tx.confidence}%</p>
                              </div>

                            </div>

                          </td>
                        </tr>
                      )}

                    </Fragment>
                  );
                })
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
  );
}
