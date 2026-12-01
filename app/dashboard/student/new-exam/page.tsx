'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useSession } from 'next-auth/react';
import {
  EXAM_STRUCTURES,
  EXAM_TYPE_LABELS,
  calculateNet,
  type ExamType,
  type Subject,
} from '@/lib/curriculum';

type SubjectEntry = {
  subject: string;
  correct: number | '';
  wrong: number | '';
  empty: number | '';
  net: number;
  totalQuestions: number;
};

const EXAM_OPTIONS: { value: ExamType; label: string }[] = [
  { value: 'TYT', label: 'TYT (Temel Yeterlilik Testi)' },
  { value: 'AYT_SAY', label: 'AYT Sayısal' },
  { value: 'AYT_EA', label: 'AYT Eşit Ağırlık' },
  { value: 'AYT_SOZ', label: 'AYT Sözel' },
  { value: 'LGS', label: 'LGS (Liselere Geçiş Sınavı)' },
];

function initEntries(examType: ExamType): SubjectEntry[] {
  const structure = EXAM_STRUCTURES[examType];
  return structure.subjects.map((s: Subject) => ({
    subject: s.name,
    correct: '',
    wrong: '',
    empty: '',
    net: 0,
    totalQuestions: s.totalQuestions,
  }));
}

export default function NewExamPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const userExamType = (session?.user as any)?.examType as ExamType | undefined;

  const [examType, setExamType] = useState<ExamType>(userExamType ?? 'TYT');
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [publisher, setPublisher] = useState('');
  const [entries, setEntries] = useState<SubjectEntry[]>(() => initEntries(userExamType ?? 'TYT'));
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleExamTypeChange = (type: ExamType) => {
    setExamType(type);
    setEntries(initEntries(type));
  };

  const updateEntry = useCallback((index: number, field: 'correct' | 'wrong' | 'empty', rawValue: string) => {
    const value = rawValue === '' ? '' : Math.max(0, parseInt(rawValue) || 0);
    setEntries((prev) => {
      const updated = [...prev];
      const entry = { ...updated[index], [field]: value };
      const c = typeof entry.correct === 'number' ? entry.correct : 0;
      const w = typeof entry.wrong === 'number' ? entry.wrong : 0;
      const e = typeof entry.empty === 'number' ? entry.empty : 0;
      entry.net = calculateNet(c, w, examType);
      // Auto-fill empty if correct+wrong <= totalQ
      if (field !== 'empty' && entry.totalQuestions > 0) {
        const autoEmpty = entry.totalQuestions - c - w;
        if (autoEmpty >= 0) entry.empty = autoEmpty;
      }
      updated[index] = entry;
      return updated;
    });
  }, [examType]);

  const totalNet = entries.reduce((sum, e) => sum + e.net, 0);
  const totalCorrect = entries.reduce((sum, e) => sum + (typeof e.correct === 'number' ? e.correct : 0), 0);
  const totalWrong = entries.reduce((sum, e) => sum + (typeof e.wrong === 'number' ? e.wrong : 0), 0);
  const totalEmpty = entries.reduce((sum, e) => sum + (typeof e.empty === 'number' ? e.empty : 0), 0);
  const totalQ = entries.reduce((sum, e) => sum + e.totalQuestions, 0);

  const validate = () => {
    if (!examName.trim()) { toast.error('Deneme adını girin.'); return false; }
    if (!examDate) { toast.error('Deneme tarihini seçin.'); return false; }
    const hasData = entries.some((e) => typeof e.correct === 'number' && e.correct > 0);
    if (!hasData) { toast.error('En az bir derse doğru sayısı girin.'); return false; }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitted(true);
    setLoading(true);

    const subjects = entries
      .filter((e) => typeof e.correct === 'number' || typeof e.wrong === 'number')
      .map((e) => ({
        subject: e.subject,
        correct: typeof e.correct === 'number' ? e.correct : 0,
        wrong: typeof e.wrong === 'number' ? e.wrong : 0,
        empty: typeof e.empty === 'number' ? e.empty : 0,
      }));

    try {
      const res = await fetch('/api/mock-exams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examName: examName.trim(), examType, examDate, publisher, subjects }),
      });

      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Kayıt başarısız.'); setLoading(false); setSubmitted(false); return; }

      toast.success('Deneme başarıyla kaydedildi! 🎉');
      router.push(`/dashboard/student/mock-exams/${data.id}`);
    } catch {
      toast.error('Bağlantı hatası.');
      setLoading(false);
      setSubmitted(false);
    }
  };

  const netColor = (net: number) => {
    if (net <= 0) return 'var(--color-danger)';
    if (net < 5) return 'var(--color-warning)';
    return 'var(--color-success)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)', maxWidth: 900 }}>
      {/* Header */}
      <div>
        <h1 style={{ marginBottom: 6 }}>📝 Deneme Sonucu Gir</h1>
        <p>Deneme sınavı bilgilerini ve ders bazında D/Y/B sayılarını gir; net otomatik hesaplanır.</p>
      </div>

      {/* Exam info */}
      <div className="card">
        <h2 style={{ fontSize: '1rem', marginBottom: 'var(--space-md)' }}>📋 Deneme Bilgileri</h2>
        <div className="grid-2" style={{ gap: 'var(--space-md)' }}>
          <div className="form-group">
            <label>Sınav Türü *</label>
            <select
              id="exam-type"
              className="input"
              value={examType}
              onChange={(e) => handleExamTypeChange(e.target.value as ExamType)}
            >
              {EXAM_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>Deneme Tarihi *</label>
            <input
              id="exam-date"
              type="date"
              className="input"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="form-group">
            <label>Deneme Adı *</label>
            <input
              id="exam-name"
              type="text"
              className="input"
              placeholder="örn: AYT Denemesi #3"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Yayınevi / Kaynak</label>
            <input
              id="publisher"
              type="text"
              className="input"
              placeholder="örn: Hız, AYT, İsem (opsiyonel)"
              value={publisher}
              onChange={(e) => setPublisher(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Subject entries */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
          <h2 style={{ fontSize: '1rem' }}>📚 Ders Bazında Sonuçlar</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="badge badge-success">D = Doğru</span>
            <span className="badge badge-danger">Y = Yanlış</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>B = Boş</span>
          </div>
        </div>

        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.5fr 80px 80px 80px 100px',
          gap: 'var(--space-sm)', padding: '8px var(--space-md)',
          borderRadius: 'var(--radius-sm)',
          marginBottom: 8,
        }}>
          {['Ders', 'D ✓', 'Y ✗', 'B ○', 'Net'].map((h) => (
            <div key={h} style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: h !== 'Ders' ? 'center' : 'left' }}>
              {h}
            </div>
          ))}
        </div>

        {/* Entries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {entries.map((entry, i) => (
            <div key={entry.subject} className="subject-row" style={{ gridTemplateColumns: '1.5fr 80px 80px 80px 100px' }}>
              <div>
                <div className="subject-name">{entry.subject}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  {entry.totalQuestions} soru
                </div>
              </div>

              {(['correct', 'wrong', 'empty'] as const).map((field) => (
                <input
                  key={field}
                  id={`entry-${i}-${field}`}
                  type="number"
                  min={0}
                  max={entry.totalQuestions}
                  className="input"
                  style={{ textAlign: 'center', padding: '8px 6px', fontSize: '0.9rem' }}
                  placeholder="0"
                  value={entry[field] === '' ? '' : entry[field]}
                  onChange={(e) => updateEntry(i, field, e.target.value)}
                />
              ))}

              {/* Net display */}
              <div className="net-display">
                <span className="net-label">NET</span>
                <span className="net-value" style={{ color: netColor(entry.net), fontSize: '1rem' }}>
                  {entry.net > 0 ? entry.net.toFixed(2) : '—'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.5fr 80px 80px 80px 100px',
          gap: 'var(--space-sm)', padding: '14px var(--space-md)',
          marginTop: 12,
          borderRadius: 'var(--radius-md)',
          background: 'rgba(99,102,241,0.08)',
          border: '1px solid rgba(99,102,241,0.2)',
        }}>
          <div style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>TOPLAM ({totalQ} soru)</div>
          <div style={{ textAlign: 'center', fontWeight: 700, color: 'var(--color-success)' }}>{totalCorrect}</div>
          <div style={{ textAlign: 'center', fontWeight: 700, color: 'var(--color-danger)' }}>{totalWrong}</div>
          <div style={{ textAlign: 'center', fontWeight: 700, color: 'var(--color-text-muted)' }}>{totalEmpty}</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: 'var(--color-primary-light)' }}>
              {totalNet.toFixed(2)}
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Toplam Net</div>
          </div>
        </div>

        {/* Net formula note */}
        <div style={{
          marginTop: 12, padding: '10px 14px',
          background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
          borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--color-warning)',
        }}>
          ℹ️ Net formülü: {examType === 'LGS'
            ? 'D − (Y × ⅓) — LGS penaltı: 3 yanlış 1 doğruyu siler'
            : 'D − (Y × ¼) — YKS penaltı: 4 yanlış 1 doğruyu siler'}
        </div>
      </div>

      {/* Submit */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', paddingBottom: 'var(--space-xl)' }}>
        <button type="button" className="btn btn-secondary" onClick={() => router.back()}>
          İptal
        </button>
        <button
          id="btn-save-exam"
          type="button"
          className={`btn btn-primary btn-lg ${loading ? 'btn-loading' : ''}`}
          onClick={handleSubmit}
          disabled={loading || submitted}
        >
          {!loading && '💾 Denemeyi Kaydet'}
        </button>
      </div>
    </div>
  );
}
