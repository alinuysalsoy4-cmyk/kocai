import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: {
    default: 'KoçAI — YKS & LGS Dijital Öğrenci Koçu',
    template: '%s | KoçAI',
  },
  description:
    'YKS (TYT/AYT) ve LGS öğrencileri için yapay zekâ destekli kişiselleştirilmiş çalışma programı ve deneme analiz platformu.',
  keywords: ['YKS', 'TYT', 'AYT', 'LGS', 'deneme analizi', 'çalışma programı', 'öğrenci koçu'],
  authors: [{ name: 'KoçAI' }],
  openGraph: {
    title: 'KoçAI — YKS & LGS Dijital Öğrenci Koçu',
    description: 'Deneme sonuçlarını analiz et, kişisel çalışma programı oluştur.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1a2235',
                color: '#f1f5f9',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#fff' },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
