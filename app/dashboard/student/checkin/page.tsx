export const metadata = { title: 'Günlük Odak' };

export default function CheckinPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <div>
        <h1 style={{ marginBottom: 6 }}>🧘 Günlük Odak</h1>
        <p>Ruh halini kaydet, motivasyonunu canlı tut.</p>
      </div>
      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🧘</div>
        <h2>Günlük Odak & Motivasyon — Faz 4'te Gelecek</h2>
        <p style={{ maxWidth: 500, margin: '12px auto 0' }}>
          Ruh hali takibi, kaygı analizi, nefes egzersizleri, 
          Pomodoro zamanlayıcısı ve kişiselleştirilmiş motivasyon mesajları 
          bu alanda olacak.
        </p>
      </div>
    </div>
  );
}
