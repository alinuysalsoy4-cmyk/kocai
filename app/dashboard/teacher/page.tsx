import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const metadata = { title: 'Öğretmen Paneli' };

export default async function TeacherDashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const totalStudents = await prisma.user.count({ where: { role: 'STUDENT' } });
  const totalExams = await prisma.mockExam.count();
  const recentExams = await prisma.mockExam.findMany({
    include: { user: { select: { name: true } }, subjectResults: true },
    orderBy: { examDate: 'desc' },
    take: 10,
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <div>
        <h1 style={{ marginBottom: 6 }}>👨‍🏫 Rehber Öğretmen Paneli</h1>
        <p>Öğrenci gelişimlerini takip et, eksik konuları gör.</p>
      </div>

      <div className="grid-3">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.15)' }}>👥</div>
          <div className="stat-info">
            <div className="stat-label">Toplam Öğrenci</div>
            <div className="stat-value">{totalStudents}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.15)' }}>📝</div>
          <div className="stat-info">
            <div className="stat-label">Girilen Deneme</div>
            <div className="stat-value">{totalExams}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.15)' }}>🏆</div>
          <div className="stat-info">
            <div className="stat-label">Aktif Öğrenci</div>
            <div className="stat-value">{recentExams.length > 0 ? new Set(recentExams.map(e => e.userId)).size : 0}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>📋 Son Girilen Denemeler</h2>
        {recentExams.length === 0 ? (
          <p style={{ textAlign: 'center', padding: 'var(--space-xl)', color: 'var(--color-text-muted)' }}>
            Henüz öğrenci deneme girişi yapmamış.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recentExams.map((exam) => {
              const totalNet = exam.subjectResults.reduce((s, r) => s + r.net, 0);
              return (
                <div key={exam.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 14px', background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', gap: 12, flexWrap: 'wrap',
                }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{exam.user.name}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                      {exam.examName} · {new Date(exam.examDate).toLocaleDateString('tr-TR')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span className="badge badge-primary">{exam.examType.replace('_', ' ')}</span>
                    <div className="net-display" style={{ minWidth: 60 }}>
                      <span className="net-label">NET</span>
                      <span className="net-value" style={{ fontSize: '0.95rem' }}>{totalNet.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', borderTop: '3px solid var(--color-warning)' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🚧</div>
        <h2 style={{ fontSize: '1.1rem' }}>Tam Öğretmen Paneli — Faz 5'te Gelecek</h2>
        <p style={{ maxWidth: 500, margin: '12px auto 0' }}>
          Öğrenci bazında detaylı takip, ortak eksik konu raporu, 
          bireysel not yazma ve Excel dışa aktarma bu aşamada eklenecek.
        </p>
      </div>
    </div>
  );
}
