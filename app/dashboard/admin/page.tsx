import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const metadata = { title: 'Yönetim Paneli' };

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const [totalUsers, students, teachers] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.user.count({ where: { role: 'TEACHER' } }),
  ]);

  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, examType: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <div>
        <h1 style={{ marginBottom: 6 }}>⚙️ Kurum Yönetim Paneli</h1>
        <p>Kullanıcıları ve kurumu yönet.</p>
      </div>

      <div className="grid-3">
        {[
          { label: 'Toplam Kullanıcı', value: totalUsers, icon: '👥', color: 'var(--color-primary)' },
          { label: 'Öğrenci', value: students, icon: '🎓', color: 'var(--color-secondary)' },
          { label: 'Rehber Öğretmen', value: teachers, icon: '👨‍🏫', color: 'var(--color-accent)' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}20` }}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>👥 Son Kayıt Olan Kullanıcılar</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {users.map((u) => (
            <div key={u.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 14px', background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', gap: 12, flexWrap: 'wrap',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--gradient-primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '0.75rem', flexShrink: 0,
                }}>
                  {u.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>{u.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{u.email}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {u.examType && <span className="badge badge-primary">{u.examType}</span>}
                <span className={`badge ${u.role === 'TEACHER' ? 'badge-warning' : u.role === 'ADMIN' ? 'badge-danger' : 'badge-success'}`}>
                  {u.role === 'STUDENT' ? 'Öğrenci' : u.role === 'TEACHER' ? 'Öğretmen' : 'Admin'}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  {new Date(u.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
