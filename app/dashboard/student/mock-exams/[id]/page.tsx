import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface Props { params: { id: string } }

export async function generateMetadata({ params }: Props) {
  const exam = await prisma.mockExam.findUnique({ where: { id: params.id }, select: { examName: true } });
  return { title: exam?.examName ?? 'Deneme Detayı' };
}

export default async function ExamDetailPage({ params }: Props) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const exam = await prisma.mockExam.findUnique({
    where: { id: params.id, userId: session.user.id },
    include: { subjectResults: { orderBy: { net: 'desc' } } },
  });

  if (!exam) notFound();

  const totalNet = exam.subjectResults.reduce((s, r) => s + r.net, 0);
  const totalCorrect = exam.subjectResults.reduce((s, r) => s + r.correct, 0);
  const totalWrong = exam.subjectResults.reduce((s, r) => s + r.wrong, 0);
  const totalEmpty = exam.subjectResults.reduce((s, r) => s + r.empty, 0);
  const totalQ = exam.subjectResults.reduce((s, r) => s + r.totalQuestions, 0);

  const maxNet = Math.max(...exam.subjectResults.map((r) => r.net));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)', maxWidth: 900 }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'flex', gap: 8, alignItems: 'center' }}>
        <Link href="/dashboard/student/mock-exams" style={{ color: 'var(--color-primary-light)' }}>Denemelerim</Link>
        <span>›</span>
        <span>{exam.examName}</span>
      </div>

      {/* Header card */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.1) 100%)',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-xl)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-primary">{exam.examType.replace('_', ' ')}</span>
              {exam.publisher && <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>{exam.publisher}</span>}
            </div>
            <h1 style={{ marginBottom: 6 }}>{exam.examName}</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              📅 {new Date(exam.examDate).toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px 32px',
            textAlign: 'center',
            border: '1px solid rgba(99,102,241,0.3)',
          }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Toplam Net</div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-light)', lineHeight: 1 }}>
              {totalNet.toFixed(2)}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{totalQ} soruda</div>
          </div>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid-4">
        {[
          { label: 'Doğru', value: totalCorrect, color: 'var(--color-success)', bg: 'rgba(16,185,129,0.1)', icon: '✓' },
          { label: 'Yanlış', value: totalWrong, color: 'var(--color-danger)', bg: 'rgba(239,68,68,0.1)', icon: '✗' },
          { label: 'Boş', value: totalEmpty, color: 'var(--color-text-muted)', bg: 'rgba(255,255,255,0.05)', icon: '○' },
          { label: 'Başarı %', value: `${totalQ > 0 ? ((totalCorrect / totalQ) * 100).toFixed(1) : 0}%`, color: 'var(--color-primary-light)', bg: 'var(--color-primary-glow)', icon: '🏆' },
        ].map((s) => (
          <div key={s.label} className="stat-card" style={{ background: s.bg, border: `1px solid ${s.color}30` }}>
            <div style={{ fontSize: 24 }}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{ color: s.color, fontSize: '1.75rem' }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Subject breakdown */}
      <div className="card">
        <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>📊 Ders Bazında Sonuçlar</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {exam.subjectResults.map((r) => {
            const pct = r.totalQuestions > 0 ? (r.correct / r.totalQuestions) * 100 : 0;
            const barWidth = maxNet > 0 ? (r.net / maxNet) * 100 : 0;
            const strength = pct >= 70 ? 'Güçlü' : pct >= 40 ? 'Orta' : 'Zayıf';
            const strengthColor = pct >= 70 ? 'var(--color-success)' : pct >= 40 ? 'var(--color-warning)' : 'var(--color-danger)';

            return (
              <div key={r.id} style={{
                padding: 'var(--space-md)',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{r.subject}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                      {r.totalQuestions} soru
                      {r.topic ? ` · ${r.topic}` : ''}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>{r.correct}D</span>
                      {' / '}
                      <span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>{r.wrong}Y</span>
                      {' / '}
                      <span style={{ color: 'var(--color-text-muted)' }}>{r.empty}B</span>
                    </span>
                    <span className="badge" style={{ background: `${strengthColor}20`, color: strengthColor, border: `1px solid ${strengthColor}40` }}>
                      {strength}
                    </span>
                    <div className="net-display" style={{ minWidth: 60 }}>
                      <span className="net-label">NET</span>
                      <span className="net-value" style={{ fontSize: '0.95rem' }}>{r.net.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{
                  height: 6, background: 'rgba(255,255,255,0.05)',
                  borderRadius: 'var(--radius-full)', overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%', width: `${Math.min(100, barWidth)}%`,
                    background: `linear-gradient(90deg, ${strengthColor}, ${strengthColor}bb)`,
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 1s ease',
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingBottom: 'var(--space-xl)' }}>
        <Link href="/dashboard/student/mock-exams" className="btn btn-secondary">
          ← Denemelerime Dön
        </Link>
        <Link href="/dashboard/student/analytics" className="btn btn-primary">
          📊 Analizimi Gör
        </Link>
      </div>
    </div>
  );
}
