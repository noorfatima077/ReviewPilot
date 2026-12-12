import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AppShell({ title, breadcrumb, maxWidthClass = 'max-w-[1440px]', children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased relative overflow-x-hidden min-h-screen">
      {/* Ambient Soft Green Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-10 w-[560px] h-[420px] rounded-full bg-sage-green/20 blur-3xl" />
        <div className="absolute bottom-0 left-64 w-[460px] h-[360px] rounded-full bg-soft-sage/10 blur-3xl" />
      </div>

      <div className="relative min-h-screen flex">
        <Sidebar
          currentPath={location.pathname}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <Header
            title={title}
            breadcrumb={breadcrumb}
            onOpenMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
          />

          <main className={`flex-1 p-6 lg:p-8 ${maxWidthClass} w-full mx-auto flex flex-col gap-6`}>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
