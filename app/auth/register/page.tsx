'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { signIn } from 'next-auth/react';

type Role = 'STUDENT' | 'TEACHER' | 'ADMIN';

const EXAM_TYPES = [
  { value: 'TYT', label: 'TYT (12. Sınıf)' },
  { value: 'AYT_SAY', label: 'AYT Sayısal' },
  { value: 'AYT_EA', label: 'AYT Eşit Ağırlık' },
  { value: 'AYT_SOZ', label: 'AYT Sözel' },
  { value: 'LGS', label: 'LGS (8. Sınıf)' },
];

const GRADE_LEVELS = [
  { value: '8', label: '8. Sınıf' },
  { value: '9', label: '9. Sınıf' },
  { value: '10', label: '10. Sınıf' },
  { value: '11', label: '11. Sınıf' },
  { value: '12', label: '12. Sınıf' },
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<Role>('STUDENT');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    examType: 'TYT',
    gradeLevel: '12',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateForm = (key: string, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
  };

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'En az 2 karakter girin.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Geçerli bir e-posta girin.';
    if (form.password.length < 6) e.password = 'En az 6 karakter olmalı.';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Şifreler eşleşmiyor.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.toLowerCase(),
          password: form.password,
          role,
          examType: role === 'STUDENT' ? form.examType : null,
          gradeLevel: role === 'STUDENT' ? form.gradeLevel : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || 'Kayıt başarısız.');
        setLoading(false);
        return;
      }

      toast.success('Hesap oluşturuldu! Giriş yapılıyor...');

      // Auto sign-in
      const result = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (result?.ok) {
        router.push('/dashboard');
        router.refresh();
      } else {
        router.push('/auth/login');
      }
    } catch {
      toast.error('Bir hata oluştu. Tekrar deneyin.');
      setLoading(false);
    }
  };

  const roleOptions = [
    { value: 'STUDENT', label: 'Öğrenci', emoji: '🎓', desc: 'Deneme analizi ve kişisel program' },
    { value: 'TEACHER', label: 'Rehber Öğretmen', emoji: '👨‍🏫', desc: 'Öğrencileri izle ve yönlendir' },
  ];

  return (
    <div className="auth-page">
      <div className="auth-container animate-fadeInUp">
        <div className="auth-logo">
          <div className="auth-logo-icon">🎯</div>
          <div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.3rem', lineHeight: 1.1 }}>KoçAI</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', letterSpacing: '0.08em' }}>YKS & LGS KOÇLUK SİSTEMİ</div>
          </div>
        </div>

        <div className="auth-card">
          {/* Step indicator */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            {[1, 2].map((s) => (
              <div key={s} style={{
                flex: 1, height: 4, borderRadius: 99,
                background: s <= step ? 'var(--gradient-primary)' : 'var(--color-border)',
                transition: 'background 0.3s',
              }} />
            ))}
          </div>

          {step === 1 ? (
            <>
              <h1 className="auth-title">Hesap Oluştur</h1>
              <p className="auth-subtitle">Bilgilerini gir, hemen başla.</p>

              <div className="auth-form">
                <div className="form-group">
                  <label>Ad Soyad</label>
                  <input id="name" className={`input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Adın ve soyadın"
                    value={form.name} onChange={(e) => updateForm('name', e.target.value)} autoFocus />
                  {errors.name && <span className="error-msg">⚠ {errors.name}</span>}
                </div>

                <div className="form-group">
                  <label>E-posta</label>
                  <input id="email" type="email" className={`input ${errors.email ? 'input-error' : ''}`}
                    placeholder="ornek@email.com"
                    value={form.email} onChange={(e) => updateForm('email', e.target.value)} />
                  {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
                </div>

                <div className="form-group">
                  <label>Şifre</label>
                  <input id="password" type="password" className={`input ${errors.password ? 'input-error' : ''}`}
                    placeholder="En az 6 karakter"
                    value={form.password} onChange={(e) => updateForm('password', e.target.value)} />
                  {errors.password && <span className="error-msg">⚠ {errors.password}</span>}
                </div>

                <div className="form-group">
                  <label>Şifre Tekrar</label>
                  <input id="confirm-password" type="password" className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
                    placeholder="Şifreyi tekrar gir"
                    value={form.confirmPassword} onChange={(e) => updateForm('confirmPassword', e.target.value)} />
                  {errors.confirmPassword && <span className="error-msg">⚠ {errors.confirmPassword}</span>}
                </div>

                <button id="btn-next" type="button" className="btn btn-primary btn-block btn-lg" onClick={handleNext}>
                  Devam Et →
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="auth-title">Rolünü Seç</h1>
              <p className="auth-subtitle">Sistemi nasıl kullanacaksın?</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {roleOptions.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    id={`role-${r.value.toLowerCase()}`}
                    onClick={() => setRole(r.value as Role)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '14px 16px', borderRadius: 'var(--radius-md)',
                      border: `2px solid ${role === r.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      background: role === r.value ? 'var(--color-primary-glow)' : 'rgba(255,255,255,0.02)',
                      cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: 28 }}>{r.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--color-text-primary)', fontSize: '0.9375rem' }}>{r.label}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{r.desc}</div>
                    </div>
                    {role === r.value && (
                      <span style={{ marginLeft: 'auto', color: 'var(--color-primary-light)', fontSize: 20 }}>✓</span>
                    )}
                  </button>
                ))}
              </div>

              {role === 'STUDENT' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                  <div className="form-group">
                    <label>Hedef Sınav</label>
                    <select className="input" value={form.examType} onChange={(e) => updateForm('examType', e.target.value)}>
                      {EXAM_TYPES.map((et) => <option key={et.value} value={et.value}>{et.label}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Sınıf</label>
                    <select className="input" value={form.gradeLevel} onChange={(e) => updateForm('gradeLevel', e.target.value)}>
                      {GRADE_LEVELS.map((gl) => <option key={gl.value} value={gl.value}>{gl.label}</option>)}
                    </select>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)} style={{ flex: '0 0 auto' }}>
                  ← Geri
                </button>
                <button
                  id="btn-register"
                  type="button"
                  className={`btn btn-primary btn-block ${loading ? 'btn-loading' : ''}`}
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {!loading && '🚀 Hesap Oluştur'}
                </button>
              </div>
            </>
          )}

          <div className="auth-footer">
            Zaten hesabın var mı?{' '}
            <Link href="/auth/login" style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>
              Giriş Yap
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
