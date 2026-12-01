import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const metadata = { title: 'Analizim' };

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const exams = await prisma.mockExam.findMany({
    where: { userId: session.user.id },
    include: { subjectResults: true },
    orderBy: { examDate: 'asc' },
  });

  if (exams.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
        <div>
          <h1 style={{ marginBottom: 6 }}>📊 Analizim</h1>
          <p>Deneme geçmişini, güçlü ve zayıf konularını görüntüle.</p>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>📊</div>
          <h2>Henüz analiz verisi yok</h2>
          <p style={{ marginBottom: 24 }}>Deneme sonuçlarını girdikçe analiz ve grafikler burada görünecek.</p>
          <a href="/dashboard/student/new-exam" className="btn btn-primary btn-lg">
            📝 Deneme Gir
          </a>
        </div>
      </div>
    );
  }

  // Compute per-subject averages across all exams
  const subjectMap: Record<string, { nets: number[]; corrects: number[]; totals: number[] }> = {};
  for (const exam of exams) {
    for (const r of exam.subjectResults) {
      if (!subjectMap[r.subject]) subjectMap[r.subject] = { nets: [], corrects: [], totals: [] };
      subjectMap[r.subject].nets.push(r.net);
      subjectMap[r.subject].corrects.push(r.correct);
      subjectMap[r.subject].totals.push(r.totalQuestions);
    }
  }

  const subjectStats = Object.entries(subjectMap).map(([subject, data]) => ({
    subject,
    avgNet: data.nets.reduce((a, b) => a + b, 0) / data.nets.length,
    lastNet: data.nets[data.nets.length - 1],
    trend: data.nets.length > 1 ? data.nets[data.nets.length - 1] - data.nets[data.nets.length - 2] : 0,
    avgPct: data.corrects.reduce((a, b) => a + b, 0) / data.totals.reduce((a, b) => a + b, 0) * 100,
    examCount: data.nets.length,
  })).sort((a, b) => b.avgNet - a.avgNet);

  const strong = subjectStats.filter((s) => s.avgPct >= 65);
  const weak = subjectStats.filter((s) => s.avgPct < 40);

  // Net trend (overall per exam)
  const netTrend = exams.map((e) => ({
    name: e.examName,
    date: new Date(e.examDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
    total: e.subjectResults.reduce((s, r) => s + r.net, 0),
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <div>
        <h1 style={{ marginBottom: 6 }}>📊 Analizim</h1>
        <p>{exams.length} deneme sonucu üzerinden performans analizi</p>
      </div>

      {/* Net Trend (text) */}
      <div className="card">
        <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>📈 Net Gelişim Trendi</h2>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8 }}>
          {netTrend.map((n, i) => {
            const prev = i > 0 ? netTrend[i - 1].total : n.total;
            const diff = n.total - prev;
            return (
              <div key={i} style={{
                minWidth: 110, padding: '14px 12px', borderRadius: 'var(--radius-md)',
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)',
                textAlign: 'center', flexShrink: 0,
              }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginBottom: 6 }}>{n.date}</div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: 'var(--color-primary-light)' }}>
                  {n.total.toFixed(1)}
                </div>
                {i > 0 && (
                  <div style={{ fontSize: '0.75rem', marginTop: 4, color: diff >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                    {diff >= 0 ? '↑' : '↓'} {Math.abs(diff).toFixed(1)}
                  </div>
                )}
                <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {n.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strong / Weak */}
      <div className="grid-2">
        <div className="card" style={{ borderTop: '3px solid var(--color-success)' }}>
          <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-md)', color: 'var(--color-success)' }}>
            💪 Güçlü Dersler ({strong.length})
          </h2>
          {strong.length === 0 ? (
            <p style={{ fontSize: '0.875rem' }}>Henüz belirlenmedi. Daha fazla deneme gir.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {strong.map((s) => (
                <div key={s.subject} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(16,185,129,0.06)', borderRadius: 'var(--radius-sm)' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>{s.subject}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{s.examCount} deneme</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--color-success)', fontWeight: 700 }}>{s.avgNet.toFixed(1)} net</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-success)' }}>%{s.avgPct.toFixed(0)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ borderTop: '3px solid var(--color-danger)' }}>
          <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-md)', color: 'var(--color-danger)' }}>
            ⚠️ Zayıf Dersler ({weak.length})
          </h2>
          {weak.length === 0 ? (
            <p style={{ fontSize: '0.875rem' }}>Çok iyi! Zayıf ders görünmüyor.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {weak.map((s) => (
                <div key={s.subject} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(239,68,68,0.06)', borderRadius: 'var(--radius-sm)' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>{s.subject}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{s.examCount} deneme · Öncelikli</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--color-danger)', fontWeight: 700 }}>{s.avgNet.toFixed(1)} net</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-danger)' }}>%{s.avgPct.toFixed(0)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full subject table */}
      <div className="card">
        <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>📋 Ders Bazında Ortalamalar</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {subjectStats.map((s) => {
            const barW = subjectStats[0].avgNet > 0 ? (s.avgNet / subjectStats[0].avgNet) * 100 : 0;
            const color = s.avgPct >= 65 ? 'var(--color-success)' : s.avgPct >= 40 ? 'var(--color-warning)' : 'var(--color-danger)';
            return (
              <div key={s.subject} style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ fontWeight: 600 }}>{s.subject}</div>
                  <div style={{ display: 'flex', gap: 16, fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Ort: <strong style={{ color }}>{s.avgNet.toFixed(2)}</strong></span>
                    <span style={{ color: 'var(--color-text-muted)' }}>Son: <strong style={{ color: 'var(--color-primary-light)' }}>{s.lastNet.toFixed(2)}</strong></span>
                    {s.trend !== 0 && (
                      <span style={{ color: s.trend > 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                        {s.trend > 0 ? '↑' : '↓'} {Math.abs(s.trend).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.min(100, barW)}%`, background: color, borderRadius: 'var(--radius-full)', transition: 'width 1s ease' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
