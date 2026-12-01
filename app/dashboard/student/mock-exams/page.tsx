import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const metadata = { title: 'Denemelerim' };

export default async function MockExamsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const exams = await prisma.mockExam.findMany({
    where: { userId: session.user.id },
    include: { subjectResults: true },
    orderBy: { examDate: 'desc' },
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>📋 Denemelerim</h1>
          <p>{exams.length} deneme sonucu kayıtlı</p>
        </div>
        <Link href="/dashboard/student/new-exam" className="btn btn-primary">
          ➕ Yeni Deneme Gir
        </Link>
      </div>

      {exams.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>📋</div>
          <h2>Henüz deneme eklemediniz</h2>
          <p style={{ marginBottom: 24 }}>İlk deneme sonuçlarınızı girerek analiz etmeye başlayın.</p>
          <Link href="/dashboard/student/new-exam" className="btn btn-primary btn-lg">
            ➕ İlk Denemeyi Gir
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {exams.map((exam) => {
            const totalNet = exam.subjectResults.reduce((s, r) => s + r.net, 0);
            const totalQ = exam.subjectResults.reduce((s, r) => s + r.totalQuestions, 0);
            const totalC = exam.subjectResults.reduce((s, r) => s + r.correct, 0);
            const totalW = exam.subjectResults.reduce((s, r) => s + r.wrong, 0);

            return (
              <Link
                key={exam.id}
                href={`/dashboard/student/mock-exams/${exam.id}`}
                style={{ textDecoration: 'none' }}
              >
                <div className="card card-hover" style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <h3 style={{ fontSize: '1rem' }}>{exam.examName}</h3>
                        <span className="badge badge-primary">{exam.examType.replace('_', ' ')}</span>
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                        📅 {new Date(exam.examDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        {exam.publisher ? ` · ${exam.publisher}` : ''}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-success)', fontWeight: 700 }}>{totalC}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Doğru</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-danger)', fontWeight: 700 }}>{totalW}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Yanlış</div>
                      </div>
                      <div className="net-display">
                        <span className="net-label">NET</span>
                        <span className="net-value">{totalNet.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Subject mini-breakdown */}
                  <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {exam.subjectResults.map((r) => (
                      <div key={r.id} style={{
                        padding: '4px 10px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.75rem',
                        color: 'var(--color-text-secondary)',
                      }}>
                        {r.subject}: <strong style={{ color: 'var(--color-primary-light)' }}>{r.net.toFixed(1)}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
