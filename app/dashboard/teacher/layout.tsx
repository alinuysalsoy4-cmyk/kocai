import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';

const teacherNav = [
  { href: '/dashboard/teacher', label: 'Genel Bakış', icon: '🏠' },
  { href: '/dashboard/teacher/students', label: 'Öğrencilerim', icon: '👥' },
  { href: '/dashboard/teacher/reports', label: 'Raporlar', icon: '📊' },
];

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/login');
  if (session.user?.role !== 'TEACHER' && session.user?.role !== 'ADMIN') redirect('/dashboard');

  return (
    <div className="app-layout">
      <Sidebar items={teacherNav} role="TEACHER" />
      <main className="main-content">
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
