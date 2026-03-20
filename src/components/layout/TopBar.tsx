'use client';

import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface TopBarProps {
  title: string;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  searchValue?: string;
  showNotifications?: boolean;
}

export default function TopBar({
  title,
  searchPlaceholder = 'Search...',
  onSearch,
  searchValue = '',
  showNotifications = true,
}: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  return (
    <header className="flex items-center justify-between bg-white dark:bg-[#1a222c] border-b border-gray-100 dark:border-gray-800 px-8 py-3.5 sticky top-0 z-20 h-[64px]">
      {/* Left: title + search */}
      <div className="flex items-center gap-6 flex-1 min-w-0">
        <h2 className="text-[#111418] dark:text-white text-[15px] font-bold whitespace-nowrap shrink-0">
          {title}
        </h2>

        {onSearch && (
          <div className="flex items-center bg-background-light dark:bg-gray-800 rounded-xl px-3.5 py-2 w-full max-w-md focus-within:ring-2 focus-within:ring-primary/20 transition-shadow">
            <span className="material-symbols-outlined text-muted text-[20px] mr-2">search</span>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="bg-transparent border-none focus:outline-none text-sm w-full placeholder:text-muted dark:text-gray-200"
            />
            {searchValue && (
              <button onClick={() => onSearch('')} className="text-muted hover:text-[#111418] dark:hover:text-white ml-1">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Right: actions + profile */}
      <div className="flex items-center gap-3 pl-4 shrink-0">
        {showNotifications && (
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen((o) => !o)}
              className="relative p-2 rounded-xl bg-background-light dark:bg-gray-800 text-[#111418] dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-[#1a222c] rounded-xl border border-border dark:border-gray-800 shadow-card-hover z-50 animate-fade-in">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-sm font-bold">Notifications</span>
                  <button className="text-xs text-primary font-medium hover:underline">Mark all read</button>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-gray-800 max-h-72 overflow-y-auto">
                  {[
                    { icon: 'warning', color: 'text-red-500', msg: '234 amount mismatches need review', time: '5m ago' },
                    { icon: 'check_circle', color: 'text-green-500', msg: 'HDFC batch processing completed', time: '22m ago' },
                    { icon: 'sync', color: 'text-primary', msg: 'Oracle ERP reconnected successfully', time: '1h ago' },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer">
                      <span className={cn('material-symbols-outlined text-[18px] mt-0.5', n.color)}>{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#111418] dark:text-white leading-snug">{n.msg}</p>
                        <p className="text-[10px] text-muted mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 border-t border-gray-100 dark:border-gray-800">
                  <button className="text-xs text-primary font-medium hover:underline w-full text-center">View all notifications</button>
                </div>
              </div>
            )}
          </div>
        )}

        <button className="p-2 rounded-xl bg-background-light dark:bg-gray-800 text-[#111418] dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <span className="material-symbols-outlined text-[20px]">help_outline</span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-gray-200 dark:border-gray-700 pl-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-[#111418] dark:text-white leading-none">Alex Rivera</p>
            <p className="text-[10px] font-medium text-muted mt-1">Finance Lead</p>
          </div>
          <div
            className="size-9 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center text-primary text-xs font-bold cursor-pointer hover:border-primary transition-colors"
          >
            AR
          </div>
        </div>
      </div>
    </header>
  );
}
