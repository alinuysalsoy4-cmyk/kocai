import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';

const studentNav = [
  { href: '/dashboard/student', label: 'Ana Sayfa', icon: '🏠' },
  { href: '/dashboard/student/mock-exams', label: 'Denemelerim', icon: '📝' },
  { href: '/dashboard/student/new-exam', label: 'Deneme Gir', icon: '➕' },
  { href: '/dashboard/student/study-plan', label: 'Çalışma Programı', icon: '📅' },
  { href: '/dashboard/student/analytics', label: 'Analizim', icon: '📊' },
  { href: '/dashboard/student/checkin', label: 'Günlük Odak', icon: '🧘' },
];

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) redirect('/auth/login');
  if (session.user?.role !== 'STUDENT') redirect('/dashboard');

  return (
    <div className="app-layout">
      <Sidebar items={studentNav} role="STUDENT" />
      <main className="main-content">
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
