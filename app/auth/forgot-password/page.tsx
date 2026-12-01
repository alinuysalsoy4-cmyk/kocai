'use client';

import Link from 'next/link';

export default function ForgotPasswordPage() {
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
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔒</div>
            <h1 className="auth-title">Şifremi Unuttum</h1>
            <p className="auth-subtitle">
              E-posta adresinizi girin, şifre sıfırlama bağlantısı gönderelim.
            </p>
          </div>

          <div className="auth-form">
            <div className="form-group">
              <label>E-posta Adresi</label>
              <input id="forgot-email" type="email" className="input" placeholder="ornek@email.com" autoFocus />
            </div>

            <div style={{
              padding: '12px 16px',
              background: 'var(--color-warning-bg)',
              border: '1px solid rgba(245,158,11,0.3)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8125rem',
              color: 'var(--color-warning)',
            }}>
              ⚠️ Bu özellik henüz e-posta sunucusu yapılandırılmadığından aktif değil. 
              Lütfen yöneticinize başvurun.
            </div>

            <button type="button" className="btn btn-primary btn-block btn-lg" disabled>
              Şifre Sıfırlama Bağlantısı Gönder
            </button>
          </div>

          <div className="auth-footer">
            <Link href="/auth/login" style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>
              ← Giriş sayfasına dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
