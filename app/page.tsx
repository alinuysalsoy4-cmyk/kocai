import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    const role = session.user?.role;
    if (role === 'TEACHER') redirect('/dashboard/teacher');
    if (role === 'ADMIN') redirect('/dashboard/admin');
    redirect('/dashboard/student');
  }

  redirect('/auth/login');
}
