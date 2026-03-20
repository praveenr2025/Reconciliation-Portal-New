'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface NewReconModalProps {
  onClose: () => void;
}

const RECON_TYPES = [
  { value: 'bank', label: 'Bank Reconciliation', icon: 'account_balance', description: 'Match bank statements with GL entries' },
  { value: 'credit', label: 'Credit Card Recon', icon: 'credit_card', description: 'Reconcile corporate card statements' },
  { value: 'ota', label: 'OTA Reconciliation', icon: 'hotel', description: 'Online travel agent revenue matching' },
];

export default function NewReconModal({ onClose }: NewReconModalProps) {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState('');
  const [name, setName] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => onClose(), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#1a222c] rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-fade-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h2 className="text-lg font-bold text-[#111418] dark:text-white">New Reconciliation</h2>
            <p className="text-xs text-muted mt-0.5">Step {step} of 2</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-muted transition-colors">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 pt-4">
          <div className="flex gap-2">
            {[1, 2].map((s) => (
              <div key={s} className={cn('h-1 flex-1 rounded-full transition-colors', step >= s ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700')} />
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {submitted ? (
            <div className="flex flex-col items-center py-8 gap-4">
              <div className="size-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-[32px] text-green-600">check_circle</span>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#111418] dark:text-white">Reconciliation Created!</p>
                <p className="text-sm text-muted mt-1">Processing will begin shortly.</p>
              </div>
            </div>
          ) : step === 1 ? (
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-[#111418] dark:text-white mb-1">Select Reconciliation Type</p>
              {RECON_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={cn(
                    'flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all',
                    selectedType === type.value
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary/40'
                  )}
                >
                  <div className={cn('size-10 rounded-xl flex items-center justify-center', selectedType === type.value ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-muted')}>
                    <span className="material-symbols-outlined text-[20px]">{type.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111418] dark:text-white">{type.label}</p>
                    <p className="text-xs text-muted">{type.description}</p>
                  </div>
                  {selectedType === type.value && (
                    <span className="material-symbols-outlined text-primary ml-auto text-[20px]">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Reconciliation Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. HDFC Bank - October 2024"
                  className="input-base border border-gray-200 dark:border-gray-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Date From</label>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="input-base border border-gray-200 dark:border-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Date To</label>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="input-base border border-gray-200 dark:border-gray-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">Template</label>
                <div className="relative">
                  <select className="input-base border border-gray-200 dark:border-gray-700 appearance-none pr-9">
                    <option>HDFC Bank Statement</option>
                    <option>American Express Corp</option>
                    <option>Booking.com OTA Feed</option>
                    <option>Oracle GL Export</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-muted pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {!submitted && (
          <div className="flex gap-3 px-6 pb-6">
            {step === 2 && (
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">
                Back
              </button>
            )}
            <button
              onClick={step === 1 ? () => setStep(2) : handleSubmit}
              disabled={step === 1 ? !selectedType : !name}
              className={cn('btn-primary flex-1', (!selectedType && step === 1) || (!name && step === 2) ? 'opacity-50 cursor-not-allowed' : '')}
            >
              {step === 1 ? 'Continue' : 'Create Reconciliation'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
