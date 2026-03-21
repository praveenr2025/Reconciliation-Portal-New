'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLayout from '@/components/layout/AppLayout';
import ReconTable from '@/components/reconciliation/ReconTable';
import { CREDIT_TRANSACTIONS } from '@/data/mock';
import { mapToReconRows } from '@/data/mock';
import { cn } from '@/lib/utils';

const RECON_TABS = [
  { label: 'Bank Reconciliation', href: '/reconciliation/bank' },
  { label: 'Credit Card Reconciliation', href: '/reconciliation/credit' },
  { label: 'OTA Reconciliation', href: '/reconciliation/ota' },
];

const reconRows = mapToReconRows(CREDIT_TRANSACTIONS);

export default function CreditReconPage() {
  const [search, setSearch] = useState('');
  const pathname = usePathname();

  return (
    <AppLayout
      topBarTitle="Reconciliation Variance Analysis"
      searchPlaceholder="Search transactions, references..."
      onSearch={setSearch}
      searchValue={search}
    >
      <div className="p-8 max-w-[1600px] mx-auto w-full space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800">
          <nav className="flex gap-8 -mb-px">
            {RECON_TABS.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  'pb-4 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap',
                  pathname === tab.href
                    ? 'text-primary border-primary'
                    : 'text-muted border-transparent hover:text-[#111418] dark:hover:text-white hover:border-gray-300'
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>
       <ReconTable 
          transactions={reconRows} 
          title="Credit Card Reconciliation" 
        />
      </div>
    </AppLayout>
  );
}
