'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './Sidebar';
import {
  Sheet,
  SheetContent,
} from '@/components/ui/sheet';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <Sidebar className="hidden md:sticky md:top-0 md:flex md:h-dvh w-64 shrink-0" />

      {/* Mobile sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent>
          <Sidebar onClose={() => setSheetOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        {/* Barra superior en celular: siempre a mano */}
        <button
          type="button"
          className="sticky top-0 z-40 -mx-4 -mt-4 mb-4 flex h-12 w-[calc(100%+2rem)] items-center gap-2 bg-scrick-charcoal px-4 text-sm font-medium text-scrick-latte sm:-mx-6 sm:-mt-6 sm:w-[calc(100%+3rem)] sm:px-6 md:hidden"
          onClick={() => setSheetOpen(true)}
        >
          <Menu className="size-5" />
          Menú
        </button>
        {children}
      </main>
    </div>
  );
}
