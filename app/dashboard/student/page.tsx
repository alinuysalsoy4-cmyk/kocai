import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const metadata = { title: 'Ana Sayfa' };

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, examType: true, gradeLevel: true },
  });

  const exams = await prisma.mockExam.findMany({
    where: { userId: session.user.id },
    include: { subjectResults: true },
    orderBy: { examDate: 'desc' },
    take: 5,
  });

  const totalExams = await prisma.mockExam.count({ where: { userId: session.user.id } });

  // Calculate totals from latest exam
  const latestExam = exams[0];
  const totalNet = latestExam
    ? latestExam.subjectResults.reduce((s, r) => s + r.net, 0)
    : 0;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar';

  const examTypeLabel: Record<string, string> = {
    TYT: 'TYT', AYT_SAY: 'AYT Sayısal', AYT_EA: 'AYT Eşit Ağırlık',
    AYT_SOZ: 'AYT Sözel', LGS: 'LGS',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      {/* Hero greeting */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.1) 100%)',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-xl)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -20, right: -20, fontSize: 120, opacity: 0.05,
          userSelect: 'none', pointerEvents: 'none',
        }}>🎯</div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 4, fontSize: '0.875rem', fontWeight: 500 }}>
            {greeting},
          </p>
          <h1 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 8 }}>
            {user?.name?.split(' ')[0]} 👋
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 480 }}>
            {user?.examType
              ? `${examTypeLabel[user.examType]} hedefin için bugün ne çalışacaksın?`
              : 'Bugün ne çalışacaksın?'}
          </p>
          <div style={{ marginTop: 'var(--space-md)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/dashboard/student/new-exam" className="btn btn-primary">
              📝 Deneme Gir
            </Link>
            <Link href="/dashboard/student/analytics" className="btn btn-secondary">
              📊 Analize Bak
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.15)' }}>📝</div>
          <div className="stat-info">
            <div className="stat-label">Toplam Deneme</div>
            <div className="stat-value">{totalExams}</div>
            <div className="stat-change" style={{ color: 'var(--color-text-muted)' }}>girilen deneme sayısı</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.15)' }}>🏆</div>
          <div className="stat-info">
            <div className="stat-label">Son Deneme Neti</div>
            <div className="stat-value">{latestExam ? totalNet.toFixed(2) : '—'}</div>
            <div className="stat-change" style={{ color: 'var(--color-text-muted)' }}>toplam net</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.15)' }}>📅</div>
          <div className="stat-info">
            <div className="stat-label">Hedef Sınav</div>
            <div className="stat-value" style={{ fontSize: '1.1rem' }}>
              {user?.examType ? examTypeLabel[user.examType] : '—'}
            </div>
            <div className="stat-change" style={{ color: 'var(--color-text-muted)' }}>
              {user?.gradeLevel ? `${user.gradeLevel}. sınıf` : ''}
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(168,85,247,0.15)' }}>🔥</div>
          <div className="stat-info">
            <div className="stat-label">Günlük Seri</div>
            <div className="stat-value">—</div>
            <div className="stat-change" style={{ color: 'var(--color-text-muted)' }}>gün üst üste</div>
          </div>
        </div>
      </div>

      {/* Recent exams */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-lg)' }}>
          <h2 style={{ fontSize: '1.125rem' }}>Son Denemeler</h2>
          <Link href="/dashboard/student/mock-exams" className="btn btn-ghost btn-sm">
            Tümünü Gör →
          </Link>
        </div>

        {exams.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: 'var(--space-3xl)',
            border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-lg)',
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
            <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>Henüz deneme girmediniz</h3>
            <p style={{ marginBottom: 20 }}>İlk deneme sonuçlarınızı girerek analiz etmeye başlayın.</p>
            <Link href="/dashboard/student/new-exam" className="btn btn-primary">
              ➕ İlk Denemeyi Gir
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {exams.map((exam) => {
              const totalNetExam = exam.subjectResults.reduce((s, r) => s + r.net, 0);
              return (
                <Link
                  key={exam.id}
                  href={`/dashboard/student/mock-exams/${exam.id}`}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '14px 16px', borderRadius: 'var(--radius-md)',
                    background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)',
                    transition: 'all 0.2s', textDecoration: 'none',
                  }}
                  className="card-hover"
                >
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 4 }}>
                      {exam.examName}
                    </div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                      {new Date(exam.examDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                      {exam.publisher ? ` · ${exam.publisher}` : ''}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="badge badge-primary" style={{ fontSize: '0.875rem', padding: '4px 12px' }}>
                      {totalNetExam.toFixed(2)} net
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                      {exam.examType.replace('_', ' ')}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid-3">
        {[
          { href: '/dashboard/student/new-exam', icon: '📝', title: 'Deneme Gir', desc: 'Yeni sınav sonuçlarını ekle', color: '#6366f1' },
          { href: '/dashboard/student/study-plan', icon: '📅', title: 'Çalışma Programı', desc: 'Haftalık planını görüntüle', color: '#10b981' },
          { href: '/dashboard/student/checkin', icon: '🧘', title: 'Günlük Odak', desc: 'Ruh halini kaydet, motivasyonu artır', color: '#a855f7' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{ textDecoration: 'none' }}
          >
            <div className="card card-hover" style={{ cursor: 'pointer', borderTop: `3px solid ${item.color}` }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
              <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>{item.title}</h3>
              <p style={{ fontSize: '0.875rem' }}>{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
