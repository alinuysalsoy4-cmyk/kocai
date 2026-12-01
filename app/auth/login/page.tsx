'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email) e.email = 'E-posta zorunlu';
    if (!form.password) e.password = 'Şifre zorunlu';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error('E-posta veya şifre hatalı.');
        setErrors({ password: 'E-posta veya şifre hatalı.' });
      } else {
        toast.success('Giriş başarılı! Yönlendiriliyorsunuz...');
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      toast.error('Bir hata oluştu. Tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container animate-fadeInUp">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">🎯</div>
          <div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.3rem', lineHeight: 1.1 }}>
              KoçAI
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', letterSpacing: '0.08em' }}>
              YKS & LGS KOÇLUK SİSTEMİ
            </div>
          </div>
        </div>

        <div className="auth-card">
          <h1 className="auth-title">Tekrar Hoş Geldin 👋</h1>
          <p className="auth-subtitle">Hesabına giriş yap ve çalışmaya devam et.</p>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label htmlFor="email">E-posta Adresi</label>
              <input
                id="email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="ornek@email.com"
                value={form.email}
                onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({}); }}
                autoComplete="email"
                autoFocus
              />
              {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Şifre</label>
              <input
                id="password"
                type="password"
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({}); }}
                autoComplete="current-password"
              />
              {errors.password && <span className="error-msg">⚠ {errors.password}</span>}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Link href="/auth/forgot-password" style={{ fontSize: '0.8125rem', color: 'var(--color-primary-light)' }}>
                Şifremi Unuttum
              </Link>
            </div>

            <button
              type="submit"
              id="btn-login"
              className={`btn btn-primary btn-block btn-lg ${loading ? 'btn-loading' : ''}`}
              disabled={loading}
            >
              {!loading && '→ Giriş Yap'}
            </button>
          </form>

          <div className="auth-footer">
            Hesabın yok mu?{' '}
            <Link href="/auth/register" style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>
              Ücretsiz Kayıt Ol
            </Link>
          </div>
        </div>

        {/* Demo hint */}
        <div style={{
          marginTop: '16px',
          padding: '12px 16px',
          background: 'rgba(99,102,241,0.1)',
          border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)',
          textAlign: 'center',
        }}>
          🧪 Test için kayıt sayfasından hesap oluşturun.
        </div>
      </div>
    </div>
  );
}
