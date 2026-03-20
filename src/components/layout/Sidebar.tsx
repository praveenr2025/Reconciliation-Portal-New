'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
  { label: 'Reconciliation', href: '/reconciliation/bank', icon: 'sync_alt' },
  { label: 'Uploads', href: '/uploads', icon: 'upload_file' },
  { label: 'Templates', href: '/templates', icon: 'description' },
  { label: 'Reports', href: '/reports', icon: 'bar_chart' },
  { label: 'Audit Log', href: '/audit-log', icon: 'history_edu' },
];

interface SidebarProps {
  onNewRecon?: () => void;
}

export default function Sidebar({ onNewRecon }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/reconciliation/bank') {
      return pathname.startsWith('/reconciliation');
    }
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col bg-white dark:bg-[#1a222c] border-r border-border dark:border-gray-800 h-screen sticky top-0">
      <div className="p-6 flex flex-col h-full justify-between">
        <div className="flex flex-col gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-xl p-2.5 text-white shadow-sm">
              <span className="material-symbols-outlined text-[22px]">account_balance</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[15px] font-bold leading-none text-[#111418] dark:text-white">
                ReconSaaS
              </h1>
              <p className="text-muted text-[11px] font-medium mt-0.5">Enterprise Finance</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150',
                  isActive(item.href)
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-muted dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium hover:text-[#111418] dark:hover:text-white'
                )}
              >
                <span
                  className={cn(
                    'material-symbols-outlined text-[20px]',
                    isActive(item.href) && '[font-variation-settings:"FILL"_1]'
                  )}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-4">
          <button
            onClick={onNewRecon}
            className="btn-primary w-full h-11 shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>New Recon</span>
          </button>

          <div className="flex flex-col gap-0.5 border-t border-gray-100 dark:border-gray-800 pt-4">
            <Link
              href="/settings"
              className="flex items-center gap-3 px-3 py-2 text-muted dark:text-gray-400 hover:text-primary text-sm font-medium rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">settings</span>
              <span>Settings</span>
            </Link>
            <button className="flex items-center gap-3 px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg text-sm font-medium transition-colors w-full text-left">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
