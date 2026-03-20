'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import NewReconModal from '@/components/ui/NewReconModal';

interface AppLayoutProps {
  children: React.ReactNode;
  topBarTitle: string;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  searchValue?: string;
}

export default function AppLayout({
  children,
  topBarTitle,
  searchPlaceholder,
  onSearch,
  searchValue,
}: AppLayoutProps) {
  const [showNewRecon, setShowNewRecon] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      <Sidebar onNewRecon={() => setShowNewRecon(true)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          title={topBarTitle}
          searchPlaceholder={searchPlaceholder}
          onSearch={onSearch}
          searchValue={searchValue}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {showNewRecon && (
        <NewReconModal onClose={() => setShowNewRecon(false)} />
      )}
    </div>
  );
}
