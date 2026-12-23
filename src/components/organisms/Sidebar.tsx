'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/actions/auth';
import { cn } from '@/lib/utils';
import {
  CookingPot,
  LayoutDashboard,
  LogOut,
  Package,
  Receipt,
  Users,
  Wallet,
} from 'lucide-react';

const links = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/clientes', label: 'Clientes', icon: Users },
  { href: '/productos', label: 'Inventario', icon: Package },
  { href: '/inventario', label: 'Producción', icon: CookingPot },
  { href: '/ventas', label: 'Ventas', icon: Receipt },
  { href: '/finanzas', label: 'Finanzas', icon: Wallet },
];

export function Sidebar({
  className,
  onClose,
}: {
  className?: string;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'flex h-full flex-col overflow-y-auto bg-scrick-charcoal text-scrick-latte',
        className
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-center px-6 py-4">
        <img
          src="/logo.png"
          alt="Scrick"
          className="h-24 w-auto object-contain brightness-0 invert"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        {links.map((link) => {
          const isActive =
            link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-scrick-salmon text-scrick-charcoal'
                  : 'text-scrick-latte/70 hover:bg-scrick-latte/10 hover:text-scrick-latte'
              }`}
            >
              <Icon className="size-[18px] shrink-0" aria-hidden />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Cerrar sesión */}
      <div className="border-t border-scrick-latte/10 px-3 py-3">
        <form action={signOut}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-scrick-latte/70 transition-colors hover:bg-scrick-latte/10 hover:text-scrick-latte"
          >
            <LogOut className="size-[18px] shrink-0" aria-hidden />
            Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  );
}
