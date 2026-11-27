'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar: hidden on mobile, sticky on desktop */}
      <Sidebar />

      {/* Main Workspace Flow */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />
        {/* Extra left padding on mobile to clear the hamburger button */}
        <main className="flex-1 p-4 pt-16 md:pt-4 md:p-8 max-w-[1680px] w-full mx-auto space-y-5">
          {children}
        </main>
      </div>
    </div>
  );
};
