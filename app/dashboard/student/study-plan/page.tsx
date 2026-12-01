export const metadata = { title: 'Çalışma Programı' };

export default function StudyPlanPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <div>
        <h1 style={{ marginBottom: 6 }}>📅 Çalışma Programı</h1>
        <p>Kişiselleştirilmiş haftalık çalışma programın burada görünecek.</p>
      </div>
      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🚀</div>
        <h2>Çalışma Programı — Faz 3'te Gelecek</h2>
        <p style={{ maxWidth: 500, margin: '12px auto 0' }}>
          En az 2 deneme girişinden sonra AI, eksik konularını analiz ederek 
          sana özel haftalık çalışma programı oluşturacak.
        </p>
      </div>
    </div>
  );
}
