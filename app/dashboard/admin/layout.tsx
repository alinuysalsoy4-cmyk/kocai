import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';

const adminNav = [
  { href: '/dashboard/admin', label: 'Yönetim Paneli', icon: '⚙️' },
  { href: '/dashboard/admin/users', label: 'Kullanıcılar', icon: '👥' },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/login');
  if (session.user?.role !== 'ADMIN') redirect('/dashboard');

  return (
    <div className="app-layout">
      <Sidebar items={adminNav} role="ADMIN" />
      <main className="main-content">
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
