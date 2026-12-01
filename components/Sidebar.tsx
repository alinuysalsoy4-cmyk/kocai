'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

interface SidebarProps {
  items: NavItem[];
  role: string;
}

export function Sidebar({ items, role }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const initials = session?.user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() ?? '??';

  const roleLabel: Record<string, string> = {
    STUDENT: 'Öğrenci',
    TEACHER: 'Rehber Öğretmen',
    ADMIN: 'Kurum Yöneticisi',
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🎯</div>
        <div className="sidebar-logo-text">
          KoçAI
          <div className="sidebar-logo-sub">YKS & LGS KOÇLUK</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar-link ${pathname === item.href || pathname.startsWith(item.href + '/') ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* User footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{initials}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{session?.user?.name ?? 'Kullanıcı'}</div>
            <div className="sidebar-user-role">{roleLabel[role] ?? role}</div>
          </div>
        </div>
        <button
          id="btn-logout"
          onClick={() => signOut({ callbackUrl: '/auth/login' })}
          className="btn btn-ghost btn-sm btn-block"
          style={{ marginTop: 8, justifyContent: 'flex-start', gap: 8 }}
        >
          <span>🚪</span> Çıkış Yap
        </button>
      </div>
    </aside>
  );
}
