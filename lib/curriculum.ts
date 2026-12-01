// Standart TYT/AYT/LGS Müfredat Verisi
// MEB ve ÖSYM kaynaklı güncel müfredat

export type ExamType = 'TYT' | 'AYT_SAY' | 'AYT_EA' | 'AYT_SOZ' | 'LGS';

export interface Topic {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
  totalQuestions: number;
  topics: Topic[];
}

export interface ExamStructure {
  examType: ExamType;
  label: string;
  totalQuestions: number;
  duration: number; // dakika
  subjects: Subject[];
}

// ─── TYT ────────────────────────────────────────────────────────────────────
const TYT_STRUCTURE: ExamStructure = {
  examType: 'TYT',
  label: 'TYT (Temel Yeterlilik Testi)',
  totalQuestions: 120,
  duration: 135,
  subjects: [
    {
      id: 'tyt-turkce',
      name: 'Türkçe',
      totalQuestions: 40,
      topics: [
        { id: 'tyt-tr-01', name: 'Sözcükte Anlam' },
        { id: 'tyt-tr-02', name: 'Cümlede Anlam' },
        { id: 'tyt-tr-03', name: 'Paragraf' },
        { id: 'tyt-tr-04', name: 'Sözcük Türleri' },
        { id: 'tyt-tr-05', name: 'Fiilimsi' },
        { id: 'tyt-tr-06', name: 'Cümlenin Ögeleri' },
        { id: 'tyt-tr-07', name: 'Cümle Türleri' },
        { id: 'tyt-tr-08', name: 'Yazım Kuralları' },
        { id: 'tyt-tr-09', name: 'Noktalama İşaretleri' },
        { id: 'tyt-tr-10', name: 'Söz Sanatları' },
        { id: 'tyt-tr-11', name: 'Anlatım Bozukluğu' },
        { id: 'tyt-tr-12', name: 'Dil Bilgisi (Ses Bilgisi)' },
      ],
    },
    {
      id: 'tyt-sosyal',
      name: 'Sosyal Bilimler',
      totalQuestions: 20,
      topics: [
        { id: 'tyt-sos-01', name: 'Tarih — Osmanlı Dönemi' },
        { id: 'tyt-sos-02', name: 'Tarih — Kurtuluş Savaşı' },
        { id: 'tyt-sos-03', name: 'Tarih — Cumhuriyet Dönemi' },
        { id: 'tyt-sos-04', name: 'Coğrafya — Türkiye Coğrafyası' },
        { id: 'tyt-sos-05', name: 'Coğrafya — Fiziki Coğrafya' },
        { id: 'tyt-sos-06', name: 'Coğrafya — Beşeri & Ekonomik Coğrafya' },
        { id: 'tyt-sos-07', name: 'Felsefe — Felsefeye Giriş' },
        { id: 'tyt-sos-08', name: 'Felsefe — Bilgi Felsefesi' },
        { id: 'tyt-sos-09', name: 'Din Kültürü' },
      ],
    },
    {
      id: 'tyt-matematik',
      name: 'Temel Matematik',
      totalQuestions: 40,
      topics: [
        { id: 'tyt-mat-01', name: 'Temel Kavramlar (Sayılar)' },
        { id: 'tyt-mat-02', name: 'Sayı Basamakları' },
        { id: 'tyt-mat-03', name: 'Bölme & Bölünebilme' },
        { id: 'tyt-mat-04', name: 'EBOB - EKOK' },
        { id: 'tyt-mat-05', name: 'Rasyonel Sayılar' },
        { id: 'tyt-mat-06', name: 'Basit Eşitsizlikler' },
        { id: 'tyt-mat-07', name: 'Mutlak Değer' },
        { id: 'tyt-mat-08', name: 'Üslü Sayılar' },
        { id: 'tyt-mat-09', name: 'Köklü Sayılar' },
        { id: 'tyt-mat-10', name: 'Oran - Orantı' },
        { id: 'tyt-mat-11', name: 'Yüzde - Faiz' },
        { id: 'tyt-mat-12', name: 'Denklemler' },
        { id: 'tyt-mat-13', name: 'Problemler (Yaş, Hız, İş vb.)' },
        { id: 'tyt-mat-14', name: 'Kümeler' },
        { id: 'tyt-mat-15', name: 'Mantık' },
        { id: 'tyt-mat-16', name: 'Veri, İstatistik & Olasılık' },
        { id: 'tyt-mat-17', name: 'Geometri — Temel Kavramlar' },
        { id: 'tyt-mat-18', name: 'Üçgenler' },
        { id: 'tyt-mat-19', name: 'Dörtgenler' },
        { id: 'tyt-mat-20', name: 'Çember & Daire' },
      ],
    },
    {
      id: 'tyt-fen',
      name: 'Fen Bilimleri',
      totalQuestions: 20,
      topics: [
        { id: 'tyt-fen-01', name: 'Fizik — Madde & Özellikleri' },
        { id: 'tyt-fen-02', name: 'Fizik — Kuvvet & Hareket' },
        { id: 'tyt-fen-03', name: 'Fizik — Enerji' },
        { id: 'tyt-fen-04', name: 'Fizik — Dalgalar & Optik' },
        { id: 'tyt-fen-05', name: 'Fizik — Elektrik' },
        { id: 'tyt-fen-06', name: 'Kimya — Atom & Periyodik Tablo' },
        { id: 'tyt-fen-07', name: 'Kimya — Kimyasal Bağlar' },
        { id: 'tyt-fen-08', name: 'Kimya — Kimyasal Tepkimeler' },
        { id: 'tyt-fen-09', name: 'Kimya — Asit-Baz & pH' },
        { id: 'tyt-fen-10', name: 'Biyoloji — Hücre' },
        { id: 'tyt-fen-11', name: 'Biyoloji — Canlıların Sınıflandırılması' },
        { id: 'tyt-fen-12', name: 'Biyoloji — Sistemler' },
        { id: 'tyt-fen-13', name: 'Biyoloji — Kalıtım & Evrim' },
      ],
    },
  ],
};

// ─── AYT SAYISAL ─────────────────────────────────────────────────────────────
const AYT_SAY_STRUCTURE: ExamStructure = {
  examType: 'AYT_SAY',
  label: 'AYT Sayısal',
  totalQuestions: 80,
  duration: 180,
  subjects: [
    {
      id: 'ayt-say-mat',
      name: 'Matematik',
      totalQuestions: 30,
      topics: [
        { id: 'ayt-mat-01', name: 'Polinomlar' },
        { id: 'ayt-mat-02', name: 'İkinci Dereceden Denklemler & Eşitsizlikler' },
        { id: 'ayt-mat-03', name: 'Mantık & Kümeler' },
        { id: 'ayt-mat-04', name: 'Fonksiyonlar' },
        { id: 'ayt-mat-05', name: 'Trigonometri' },
        { id: 'ayt-mat-06', name: 'Logaritma & Üstel Fonksiyonlar' },
        { id: 'ayt-mat-07', name: 'Diziler (Aritmetik & Geometrik)' },
        { id: 'ayt-mat-08', name: 'Limit & Süreklilik' },
        { id: 'ayt-mat-09', name: 'Türev' },
        { id: 'ayt-mat-10', name: 'İntegral' },
        { id: 'ayt-mat-11', name: 'Olasılık & İstatistik' },
        { id: 'ayt-mat-12', name: 'Permütasyon & Kombinasyon' },
        { id: 'ayt-mat-13', name: 'Analitik Geometri — Doğru' },
        { id: 'ayt-mat-14', name: 'Analitik Geometri — Çember' },
        { id: 'ayt-mat-15', name: 'Uzay Geometri' },
      ],
    },
    {
      id: 'ayt-say-fizik',
      name: 'Fizik',
      totalQuestions: 14,
      topics: [
        { id: 'ayt-fiz-01', name: 'Vektörler & Kuvvet' },
        { id: 'ayt-fiz-02', name: 'Hareket (Kinematik)' },
        { id: 'ayt-fiz-03', name: 'Newton Kanunları & Dinamik' },
        { id: 'ayt-fiz-04', name: 'Enerji, İş & Güç' },
        { id: 'ayt-fiz-05', name: 'İmpuls & Momentum' },
        { id: 'ayt-fiz-06', name: 'Dairesel Hareket & Kütle Çekimi' },
        { id: 'ayt-fiz-07', name: 'Basit Harmonik Hareket' },
        { id: 'ayt-fiz-08', name: 'Dalgalar & Ses' },
        { id: 'ayt-fiz-09', name: 'Optik' },
        { id: 'ayt-fiz-10', name: 'Elektrostatik' },
        { id: 'ayt-fiz-11', name: 'Doğru Akım Devreleri' },
        { id: 'ayt-fiz-12', name: 'Manyetizma & Elektromanyetik İndüksiyon' },
        { id: 'ayt-fiz-13', name: 'Modern Fizik' },
      ],
    },
    {
      id: 'ayt-say-kimya',
      name: 'Kimya',
      totalQuestions: 13,
      topics: [
        { id: 'ayt-kim-01', name: 'Atom Yapısı & Periyodik Sistem' },
        { id: 'ayt-kim-02', name: 'Kimyasal Türler & Bağlar' },
        { id: 'ayt-kim-03', name: 'Mol & Kimyasal Hesaplamalar' },
        { id: 'ayt-kim-04', name: 'Gazlar' },
        { id: 'ayt-kim-05', name: 'Sıvı Çözeltiler & Çözünürlük' },
        { id: 'ayt-kim-06', name: 'Kimyasal Tepkimeler & Denge' },
        { id: 'ayt-kim-07', name: 'Asit-Baz & pH' },
        { id: 'ayt-kim-08', name: 'Çözünme Dengesi' },
        { id: 'ayt-kim-09', name: 'Elektrokimya' },
        { id: 'ayt-kim-10', name: 'Organik Kimya — Hidrokarbon' },
        { id: 'ayt-kim-11', name: 'Organik Kimya — Fonksiyonel Gruplar' },
      ],
    },
    {
      id: 'ayt-say-biyoloji',
      name: 'Biyoloji',
      totalQuestions: 13,
      topics: [
        { id: 'ayt-bio-01', name: 'Hücre Yapısı & Organeller' },
        { id: 'ayt-bio-02', name: 'Hücre Bölünmesi (Mitoz & Mayoz)' },
        { id: 'ayt-bio-03', name: 'Madde Taşınması' },
        { id: 'ayt-bio-04', name: 'Fotosentez & Solunum' },
        { id: 'ayt-bio-05', name: 'Kalıtım — Mendel Genetiği' },
        { id: 'ayt-bio-06', name: 'Kalıtım — İleri Genetik' },
        { id: 'ayt-bio-07', name: 'DNA & RNA & Protein Sentezi' },
        { id: 'ayt-bio-08', name: 'Sinir Sistemi' },
        { id: 'ayt-bio-09', name: 'Hormonlar & Endokrin Sistem' },
        { id: 'ayt-bio-10', name: 'Destek & Hareket Sistemi' },
        { id: 'ayt-bio-11', name: 'Dolaşım Sistemi' },
        { id: 'ayt-bio-12', name: 'Solunum Sistemi' },
        { id: 'ayt-bio-13', name: 'Boşaltım Sistemi' },
        { id: 'ayt-bio-14', name: 'Üreme & Gelişme' },
        { id: 'ayt-bio-15', name: 'Ekosistem & Biyoçeşitlilik' },
        { id: 'ayt-bio-16', name: 'Evrim' },
      ],
    },
  ],
};

// ─── AYT EA ──────────────────────────────────────────────────────────────────
const AYT_EA_STRUCTURE: ExamStructure = {
  examType: 'AYT_EA',
  label: 'AYT Eşit Ağırlık',
  totalQuestions: 80,
  duration: 180,
  subjects: [
    {
      id: 'ayt-ea-mat',
      name: 'Matematik',
      totalQuestions: 30,
      topics: AYT_SAY_STRUCTURE.subjects[0].topics,
    },
    {
      id: 'ayt-ea-edebiyat',
      name: 'Türk Dili ve Edebiyatı',
      totalQuestions: 24,
      topics: [
        { id: 'ayt-edeb-01', name: 'Sözcükte Anlam & Deyimler' },
        { id: 'ayt-edeb-02', name: 'Cümle Bilgisi' },
        { id: 'ayt-edeb-03', name: 'Paragraf & Metin Türleri' },
        { id: 'ayt-edeb-04', name: 'Şiir Bilgisi & Nazım Şekilleri' },
        { id: 'ayt-edeb-05', name: 'Divan Edebiyatı' },
        { id: 'ayt-edeb-06', name: 'Halk Edebiyatı' },
        { id: 'ayt-edeb-07', name: 'Tanzimat Dönemi' },
        { id: 'ayt-edeb-08', name: 'Servet-i Fünun & Fecr-i Ati' },
        { id: 'ayt-edeb-09', name: 'Milli Edebiyat Dönemi' },
        { id: 'ayt-edeb-10', name: 'Cumhuriyet Dönemi Edebiyatı' },
        { id: 'ayt-edeb-11', name: 'Roman & Hikâye Analizi' },
        { id: 'ayt-edeb-12', name: 'Söz Sanatları & Üslup' },
      ],
    },
    {
      id: 'ayt-ea-tarih1',
      name: 'Tarih-1',
      totalQuestions: 10,
      topics: [
        { id: 'ayt-tar1-01', name: 'Tarih Bilimi & Metodoloji' },
        { id: 'ayt-tar1-02', name: 'İlk Uygarlıklar & Türk Tarihi' },
        { id: 'ayt-tar1-03', name: 'İslam Tarihi & Medeniyeti' },
        { id: 'ayt-tar1-04', name: 'Orta Çağ Türk Devletleri' },
        { id: 'ayt-tar1-05', name: 'Osmanlı Kuruluş & Yükseliş' },
        { id: 'ayt-tar1-06', name: 'Osmanlı Duraklama & Gerileme' },
        { id: 'ayt-tar1-07', name: 'Osmanlı Çöküş & Reform' },
      ],
    },
    {
      id: 'ayt-ea-cografya1',
      name: 'Coğrafya-1',
      totalQuestions: 6,
      topics: [
        { id: 'ayt-cog1-01', name: 'Doğal Sistemler (İklim, Bitki Örtüsü)' },
        { id: 'ayt-cog1-02', name: 'Beşeri Sistemler (Nüfus, Göç, Yerleşme)' },
        { id: 'ayt-cog1-03', name: 'Küresel Ortam' },
        { id: 'ayt-cog1-04', name: 'Çevre ve Toplum' },
      ],
    },
  ],
};

// ─── AYT SÖZEL ───────────────────────────────────────────────────────────────
const AYT_SOZ_STRUCTURE: ExamStructure = {
  examType: 'AYT_SOZ',
  label: 'AYT Sözel',
  totalQuestions: 80,
  duration: 180,
  subjects: [
    {
      id: 'ayt-soz-edebiyat',
      name: 'Türk Dili ve Edebiyatı',
      totalQuestions: 24,
      topics: AYT_EA_STRUCTURE.subjects[1].topics,
    },
    {
      id: 'ayt-soz-tarih1',
      name: 'Tarih-1',
      totalQuestions: 10,
      topics: AYT_EA_STRUCTURE.subjects[2].topics,
    },
    {
      id: 'ayt-soz-cografya1',
      name: 'Coğrafya-1',
      totalQuestions: 6,
      topics: AYT_EA_STRUCTURE.subjects[3].topics,
    },
    {
      id: 'ayt-soz-tarih2',
      name: 'Tarih-2',
      totalQuestions: 11,
      topics: [
        { id: 'ayt-tar2-01', name: 'Osmanlı Çöküş & 1. Dünya Savaşı' },
        { id: 'ayt-tar2-02', name: 'Kurtuluş Savaşı' },
        { id: 'ayt-tar2-03', name: 'Türk İnkılabı' },
        { id: 'ayt-tar2-04', name: 'Atatürk Dönemi Dış Politika' },
        { id: 'ayt-tar2-05', name: '2. Dünya Savaşı & Sonrası' },
        { id: 'ayt-tar2-06', name: 'Soğuk Savaş Dönemi' },
        { id: 'ayt-tar2-07', name: 'Yakın Dönem Türkiye Tarihi' },
      ],
    },
    {
      id: 'ayt-soz-cografya2',
      name: 'Coğrafya-2',
      totalQuestions: 11,
      topics: [
        { id: 'ayt-cog2-01', name: 'Türkiye\'nin Coğrafi Konumu' },
        { id: 'ayt-cog2-02', name: 'Türkiye\'de İklim & Bitki Örtüsü' },
        { id: 'ayt-cog2-03', name: 'Türkiye\'de Su Kaynakları' },
        { id: 'ayt-cog2-04', name: 'Türkiye\'de Nüfus & Yerleşme' },
        { id: 'ayt-cog2-05', name: 'Türkiye Ekonomisi (Tarım, Sanayi)' },
        { id: 'ayt-cog2-06', name: 'Türkiye\'de Ulaşım & Ticaret' },
        { id: 'ayt-cog2-07', name: 'Bölgesel Coğrafya' },
      ],
    },
    {
      id: 'ayt-soz-felsefe',
      name: 'Felsefe',
      totalQuestions: 12,
      topics: [
        { id: 'ayt-fel-01', name: 'Felsefenin Konusu & Önemi' },
        { id: 'ayt-fel-02', name: 'Bilgi Felsefesi & Epistemoloji' },
        { id: 'ayt-fel-03', name: 'Varlık Felsefesi & Ontoloji' },
        { id: 'ayt-fel-04', name: 'Ahlak Felsefesi & Etik' },
        { id: 'ayt-fel-05', name: 'Siyaset Felsefesi' },
        { id: 'ayt-fel-06', name: 'Sanat Felsefesi & Estetik' },
        { id: 'ayt-fel-07', name: 'Din Felsefesi' },
        { id: 'ayt-fel-08', name: 'Psikoloji — Psikolojiye Giriş' },
        { id: 'ayt-fel-09', name: 'Psikoloji — Öğrenme, Bellek, Algı' },
        { id: 'ayt-fel-10', name: 'Mantık & Çıkarım' },
      ],
    },
    {
      id: 'ayt-soz-dinkultur',
      name: 'Din Kültürü',
      totalQuestions: 6,
      topics: [
        { id: 'ayt-din-01', name: 'İslam\'ın İnanç Esasları' },
        { id: 'ayt-din-02', name: 'İslam\'ın İbadet Esasları' },
        { id: 'ayt-din-03', name: 'Hz. Muhammed\'in Hayatı' },
        { id: 'ayt-din-04', name: 'Kur\'an\'ı Kerim' },
        { id: 'ayt-din-05', name: 'Ahlak & Değerler Eğitimi' },
      ],
    },
  ],
};

// ─── LGS ─────────────────────────────────────────────────────────────────────
const LGS_STRUCTURE: ExamStructure = {
  examType: 'LGS',
  label: 'LGS (Liselere Geçiş Sınavı)',
  totalQuestions: 90,
  duration: 100,
  subjects: [
    {
      id: 'lgs-turkce',
      name: 'Türkçe',
      totalQuestions: 20,
      topics: [
        { id: 'lgs-tr-01', name: 'Sözcükte Anlam (Eş anlamlı, Zıt vb.)' },
        { id: 'lgs-tr-02', name: 'Deyim & Atasözü' },
        { id: 'lgs-tr-03', name: 'Cümlede Anlam' },
        { id: 'lgs-tr-04', name: 'Paragraf (Ana Fikir, Başlık vb.)' },
        { id: 'lgs-tr-05', name: 'Metin Türleri (Hikâye, Şiir, Makale vb.)' },
        { id: 'lgs-tr-06', name: 'Sözcük Türleri' },
        { id: 'lgs-tr-07', name: 'Cümlenin Ögeleri' },
        { id: 'lgs-tr-08', name: 'Fiilimsi' },
        { id: 'lgs-tr-09', name: 'Söz Sanatları' },
        { id: 'lgs-tr-10', name: 'Yazım Kuralları & Noktalama' },
        { id: 'lgs-tr-11', name: 'Anlatım Bozukluğu' },
      ],
    },
    {
      id: 'lgs-matematik',
      name: 'Matematik',
      totalQuestions: 20,
      topics: [
        { id: 'lgs-mat-01', name: 'Çarpanlar & Katlar' },
        { id: 'lgs-mat-02', name: 'Üslü İfadeler' },
        { id: 'lgs-mat-03', name: 'Kareköklü İfadeler' },
        { id: 'lgs-mat-04', name: 'Veri Analizi' },
        { id: 'lgs-mat-05', name: 'Olasılık' },
        { id: 'lgs-mat-06', name: 'Cebirsel İfadeler & Denklemler' },
        { id: 'lgs-mat-07', name: 'Eşitsizlikler' },
        { id: 'lgs-mat-08', name: 'Doğrusal Denklemler (Grafik)' },
        { id: 'lgs-mat-09', name: 'Üçgenler' },
        { id: 'lgs-mat-10', name: 'Dönüşüm Geometrisi' },
        { id: 'lgs-mat-11', name: 'Geometrik Cisimler' },
        { id: 'lgs-mat-12', name: 'Çember & Daire' },
        { id: 'lgs-mat-13', name: 'Temel Geometri (Açılar, Üçgenler, Eşlik)' },
      ],
    },
    {
      id: 'lgs-fen',
      name: 'Fen Bilimleri',
      totalQuestions: 20,
      topics: [
        { id: 'lgs-fen-01', name: 'Mevsimler & Dünya (8. Sınıf)' },
        { id: 'lgs-fen-02', name: 'DNA & Genetik Kod' },
        { id: 'lgs-fen-03', name: 'Mitoz & Mayoz' },
        { id: 'lgs-fen-04', name: 'Basit Makineler' },
        { id: 'lgs-fen-05', name: 'Elektrik Yükleri & Elektrik Enerjisi' },
        { id: 'lgs-fen-06', name: 'Maddenin Halleri & Isı' },
        { id: 'lgs-fen-07', name: 'Kimyasal Tepkimeler' },
        { id: 'lgs-fen-08', name: 'Asitler ve Bazlar' },
        { id: 'lgs-fen-09', name: 'Madde Döngüleri' },
        { id: 'lgs-fen-10', name: 'Ses & Işık' },
      ],
    },
    {
      id: 'lgs-inkılap',
      name: 'İnkılap Tarihi',
      totalQuestions: 10,
      topics: [
        { id: 'lgs-ink-01', name: 'Bir Kahraman Doğuyor (Atatürk\'ün Hayatı)' },
        { id: 'lgs-ink-02', name: 'Milli Uyanış' },
        { id: 'lgs-ink-03', name: 'Ya İstiklal Ya Ölüm (Kurtuluş Savaşı)' },
        { id: 'lgs-ink-04', name: 'Atatürkçülük & İnkılaplar' },
        { id: 'lgs-ink-05', name: '10. Yıldan Günümüze Türkiye' },
      ],
    },
    {
      id: 'lgs-ingilizce',
      name: 'İngilizce',
      totalQuestions: 10,
      topics: [
        { id: 'lgs-eng-01', name: 'Friendship' },
        { id: 'lgs-eng-02', name: 'Teen Life' },
        { id: 'lgs-eng-03', name: 'Cooking' },
        { id: 'lgs-eng-04', name: 'Wild Animals' },
        { id: 'lgs-eng-05', name: 'Inventions' },
        { id: 'lgs-eng-06', name: 'Biographies' },
        { id: 'lgs-eng-07', name: 'Natural Forces' },
        { id: 'lgs-eng-08', name: 'A Story' },
        { id: 'lgs-eng-09', name: 'Science & Technology' },
        { id: 'lgs-eng-10', name: 'Saving the Planet' },
      ],
    },
    {
      id: 'lgs-dinkultur',
      name: 'Din Kültürü',
      totalQuestions: 10,
      topics: [
        { id: 'lgs-din-01', name: 'Kader & Kaza' },
        { id: 'lgs-din-02', name: 'Zekât & Hac' },
        { id: 'lgs-din-03', name: 'Peygamberlere İman' },
        { id: 'lgs-din-04', name: 'İslam Düşüncesinde Yorumlar' },
        { id: 'lgs-din-05', name: 'Ahlak & Değerler' },
      ],
    },
  ],
};

// ─── Export ──────────────────────────────────────────────────────────────────
export const EXAM_STRUCTURES: Record<ExamType, ExamStructure> = {
  TYT: TYT_STRUCTURE,
  AYT_SAY: AYT_SAY_STRUCTURE,
  AYT_EA: AYT_EA_STRUCTURE,
  AYT_SOZ: AYT_SOZ_STRUCTURE,
  LGS: LGS_STRUCTURE,
};

export const EXAM_TYPE_LABELS: Record<ExamType, string> = {
  TYT: 'TYT',
  AYT_SAY: 'AYT Sayısal',
  AYT_EA: 'AYT Eşit Ağırlık',
  AYT_SOZ: 'AYT Sözel',
  LGS: 'LGS',
};

// Net hesaplama (YKS: 4 yanlış = 1 doğru silinir; LGS: 3 yanlış = 1 doğru)
export function calculateNet(correct: number, wrong: number, examType: ExamType): number {
  const penalty = examType === 'LGS' ? 1 / 3 : 1 / 4;
  return Math.max(0, correct - wrong * penalty);
}

export function getExamStructure(examType: string): ExamStructure | null {
  return EXAM_STRUCTURES[examType as ExamType] ?? null;
}

export function getAllSubjectsForExam(examType: string): Subject[] {
  return getExamStructure(examType)?.subjects ?? [];
}
