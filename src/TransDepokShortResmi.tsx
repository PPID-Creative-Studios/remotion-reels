import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Accessibility,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  HelpCircle,
  MessageCircle,
  MessageSquare,
  Phone,
  Search,
  Star,
  User,
} from 'lucide-react';

const PALETTE = {
  bg: '#F8FAFC',
  navy: '#0F294A',
  blue: '#1D4ED8',
  sky: '#0284C7',
  yellow: '#FACC15',
  white: '#FFFFFF',
  slate: '#334155',
  border: '#CBD5E1',
};

const BackgroundTransDepok: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
      <Img
        src={staticFile('bg_batik.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transform: 'scale(1.06)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(248, 250, 252, 0.87)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -120,
          left: '50%',
          marginLeft: -360,
          width: 720,
          height: 720,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(250,204,21,0.22) 0%, rgba(29,78,216,0.10) 48%, rgba(248,250,252,0) 72%)',
        }}
      />
    </AbsoluteFill>
  );
};

const KarakterGitaCenter: React.FC<{
  ukuran?: number;
  bawah?: number;
  hideOnLandscape?: boolean;
  karakter?: 'gita' | 'hubi' | 'duet';
}> = ({ ukuran = 450, bawah = -30, hideOnLandscape = false, karakter = 'gita' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isLandscape = width > height;

  if (isLandscape && hideOnLandscape) return null;

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 135, mass: 0.9 },
  });

  const gitaWidth = isLandscape ? Math.round(ukuran * 1.25) : ukuran;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isLandscape ? -20 : bawah,
        ...(isLandscape ? { right: '2.2%' } : { left: '50%', marginLeft: -gitaWidth / 2 }),
        width: gitaWidth,
        transformOrigin: 'bottom center',
        transform: `translateY(${(1 - pop) * 150}px) scale(${0.86 + 0.14 * pop})`,
        opacity: Math.min(1, pop * 1.4),
        zIndex: 15,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 14px 26px rgba(15, 41, 74, 0.22))',
      }}
    >
      {karakter === 'duet' ? (
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: '115%', marginLeft: '-7.5%' }}>
          <Img src={staticFile('gita.png')} style={{ width: '52%', height: 'auto', display: 'block', marginRight: '-6%' }} />
          <Img src={staticFile('hubi.png')} style={{ width: '52%', height: 'auto', display: 'block' }} />
        </div>
      ) : (
        <Img
          src={staticFile(karakter === 'hubi' ? 'hubi.png' : 'gita.png')}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      )}
    </div>
  );
};

const Stabilo: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: 3,
          height: '82%',
          width: `${Math.min(100, Math.max(0, progress * 100))}%`,
          backgroundColor: PALETTE.yellow,
          borderRadius: 8,
          zIndex: 0,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1, fontWeight: 900, color: PALETTE.navy }}>
        {children}
      </span>
    </span>
  );
};

const HeaderBadge: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      backgroundColor: PALETTE.navy,
      color: PALETTE.white,
      padding: '13px 26px',
      borderRadius: 999,
      fontSize: 24,
      fontWeight: 800,
      letterSpacing: 0.8,
      boxShadow: '0 8px 18px rgba(15, 41, 74, 0.16)',
    }}
  >
    <span
      style={{
        width: 13,
        height: 13,
        borderRadius: '50%',
        backgroundColor: PALETTE.yellow,
      }}
    />
    {label}
  </div>
);

const Scene1TarifBaru: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const cardUmum = spring({ frame: frame - 135, fps, config: { damping: 14, stiffness: 130 } });
  const cardKhusus = spring({ frame: frame - 185, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? '48px 44% 48px 60px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 28,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div
        style={{
          fontSize: 19,
          fontWeight: 600,
          color: '#475569',
          marginBottom: 8,
        }}
      >
        Berdasarkan PMK No. 79 Tahun 2026 &amp; PM No. 44 Tahun 2023
      </div>
      <div style={{ transform: `translateY(${(1 - titlePop) * 30}px)`, opacity: titlePop, zIndex: 20 }}>
        <HeaderBadge label="DISHUB KOTA DEPOK • INFO TARIF" />
        <h1
          style={{
            fontSize: 64,
            lineHeight: 1.15,
            fontWeight: 900,
            color: PALETTE.navy,
            marginTop: 22,
            marginBottom: 14,
          }}
        >
          Mulai <Stabilo delay={25}>17 Desember 2026</Stabilo>,<br />
          Layanan Teman Bus TransDepok Koridor 2 Resmi Bertarif!
        </h1>
        <div
          style={{
            fontSize: 19,
            fontWeight: 600,
            color: '#475569',
            marginBottom: 8,
          }}
        >
          Berdasarkan PMK No. 79 Tahun 2026 &amp; PM No. 44 Tahun 2023
        </div>
        <p style={{ fontSize: 31, color: PALETTE.slate, lineHeight: 1.35, fontWeight: 700 }}>
          Tersedia 2 Kategori Tarif Perjalanan:
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%', zIndex: 20 }}>
        <div
          style={{
            transform: `scale(${0.92 + 0.08 * cardUmum}) translateY(${(1 - cardUmum) * 28}px)`,
            opacity: cardUmum,
            backgroundColor: PALETTE.white,
            border: `4px solid ${PALETTE.navy}`,
            borderRadius: 28,
            padding: '30px 34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 10px 0 #0F294A',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 20,
                backgroundColor: '#E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MessageCircle size={44} color={PALETTE.navy} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: PALETTE.slate }}>
                PENUMPANG REGULER
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: PALETTE.navy }}>
                TARIF UMUM
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: PALETTE.navy,
              backgroundColor: '#F1F5F9',
              padding: '12px 24px',
              borderRadius: 18,
              border: `3px solid ${PALETTE.border}`,
            }}
          >
            Rp 6.000
          </div>
        </div>

        <div
          style={{
            transform: `scale(${0.92 + 0.08 * cardKhusus}) translateY(${(1 - cardKhusus) * 28}px)`,
            opacity: cardKhusus,
            backgroundColor: PALETTE.navy,
            border: `4px solid ${PALETTE.navy}`,
            borderRadius: 28,
            padding: '32px 34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 12px 28px rgba(15, 41, 74, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 20,
                backgroundColor: PALETTE.yellow,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Star size={44} color={PALETTE.navy} fill={PALETTE.navy} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: PALETTE.yellow }}>
                SUBSIDI PENERIMA MANFAAT
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: PALETTE.white }}>
                TARIF KHUSUS
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: PALETTE.navy,
              backgroundColor: PALETTE.yellow,
              padding: '12px 24px',
              borderRadius: 18,
            }}
          >
            Rp 2.000
          </div>
        </div>
      </div>

      <BackgroundTransDepok />
      <KarakterGitaCenter ukuran={450} bawah={-30} />
    </AbsoluteFill>
  );
};

const Scene2PenerimaManfaat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const kategoriList = [
    { judul: 'DIFABEL', gol: 'GOLONGAN 1', icon: <Accessibility size={46} color={PALETTE.navy} />, delay: 35 },
    { judul: 'LANSIA', gol: 'GOLONGAN 2', icon: <User size={46} color={PALETTE.navy} />, delay: 55 },
    { judul: 'PELAJAR / MAHASISWA', gol: 'GOLONGAN 3', icon: <GraduationCap size={46} color={PALETTE.navy} />, delay: 75 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? '48px 44% 48px 60px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 24,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div style={{ transform: `translateY(${(1 - titlePop) * 30}px)`, opacity: titlePop, zIndex: 20 }}>
        <HeaderBadge label="PENERIMA MANFAAT TARIF RP 2.000" />
        <h1
          style={{
            fontSize: 62,
            lineHeight: 1.15,
            fontWeight: 900,
            color: PALETTE.navy,
            marginTop: 22,
            marginBottom: 14,
          }}
        >
          Berlaku untuk <Stabilo delay={12}>3 Kategori</Stabilo> Penumpang:
        </h1>
        <p style={{ fontSize: 31, color: PALETTE.slate, lineHeight: 1.35, fontWeight: 600 }}>
          Penerima manfaat tarif khusus Rp 2.000:
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%', zIndex: 20 }}>
        {kategoriList.map((item) => {
          const cardPop = spring({
            frame: frame - item.delay,
            fps,
            config: { damping: 15, stiffness: 130 },
          });
          return (
            <div
              key={item.judul}
              style={{
                transform: `scale(${0.92 + 0.08 * cardPop}) translateY(${(1 - cardPop) * 26}px)`,
                opacity: cardPop,
                backgroundColor: PALETTE.white,
                border: `4px solid ${PALETTE.navy}`,
                borderRadius: 26,
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 10px 0 #0F294A',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 20,
                    backgroundColor: PALETTE.yellow,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: 42, fontWeight: 900, color: PALETTE.navy, lineHeight: 1.1 }}>
                    {item.judul}
                  </div>
                  <div style={{ fontSize: 25, fontWeight: 800, color: PALETTE.sky, marginTop: 4 }}>
                    {item.gol}
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: PALETTE.navy,
                  color: PALETTE.yellow,
                  padding: '12px 22px',
                  borderRadius: 16,
                  fontSize: 26,
                  fontWeight: 900,
                }}
              >
                Rp 2.000
              </div>
            </div>
          );
        })}
      </div>

      <BackgroundTransDepok />
      <KarakterGitaCenter karakter="hubi" ukuran={450} bawah={-30} />
    </AbsoluteFill>
  );
};

const Scene3LinkBarcodeDokumen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isLandscape = width > height;

  const browserPop = spring({ frame, fps, config: { damping: 15 } });
  const docBoxPop = spring({ frame: frame - 140, fps, config: { damping: 15 } });
  const dokumen = [
    { nama: 'KTP / Identitas', ket: 'Asli & Masih Berlaku', icon: <CreditCard size={42} color={PALETTE.navy} />, delay: 160 },
    { nama: 'Nomor Telepon', ket: 'Aktif WhatsApp', icon: <CreditCard size={42} color={PALETTE.navy} />, delay: 190 },
    { nama: 'Kartu Uang Elektronik', ket: 'e-Money / Flazz / TapCash / Brizzi', icon: <CreditCard size={42} color={PALETTE.navy} />, delay: 220 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? '48px 44% 48px 60px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 24,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          transform: `scale(${0.93 + 0.07 * browserPop})`,
          opacity: browserPop,
          backgroundColor: PALETTE.white,
          borderRadius: 28,
          border: `4px solid ${PALETTE.navy}`,
          overflow: 'hidden',
          boxShadow: '0 12px 28px rgba(15, 41, 74, 0.12)',
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: PALETTE.navy,
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FACC15' }} />
          <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#22C55E' }} />
          <div
            style={{
              marginLeft: 12,
              backgroundColor: 'rgba(255,255,255,0.14)',
              color: PALETTE.white,
              padding: '8px 20px',
              borderRadius: 12,
              fontSize: 26,
              fontWeight: 700,
              flex: 1,
            }}
          >
            🌐 daftar.karcisku.id
          </div>
        </div>

        <div
          style={{
            padding: '14px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 25, fontWeight: 900, color: PALETTE.navy, marginBottom: 14 }}>
              1. Buka Link atau Scan Barcode:
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {['Difabel', 'Lansia', 'Pelajar/Mahasiswa'].map((kat, idx) => {
                const aktif = frame > 45 + idx * 25 && frame < 85 + idx * 25;
                return (
                  <div
                    key={kat}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '16px 8px',
                      borderRadius: 14,
                      backgroundColor: aktif ? PALETTE.yellow : '#EFF6FF',
                      border: `3px solid ${aktif ? PALETTE.navy : PALETTE.blue}`,
                      fontSize: 25,
                      fontWeight: 900,
                      color: PALETTE.navy,
                    }}
                  >
                    {kat}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              width: 124,
              flexShrink: 0,
              backgroundColor: PALETTE.yellow,
              border: `3px solid ${PALETTE.navy}`,
              borderRadius: 20,
              padding: '6px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                height: 94,
                backgroundColor: PALETTE.white,
                borderRadius: 12,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Img
                src={staticFile('QrCodeFinal.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  translate: '1.6px 0px',
                }}
              />
            </div>
            <div style={{ fontSize: 13, fontWeight: 900, color: PALETTE.navy, marginTop: 4 }}>
              SCAN DI SINI
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          opacity: docBoxPop,
          transform: `translateY(${(1 - docBoxPop) * 28}px)`,
          backgroundColor: PALETTE.white,
          borderRadius: 28,
          border: `4px solid ${PALETTE.navy}`,
          padding: '28px 32px',
          boxShadow: '0 10px 0 #0F294A',
          zIndex: 20,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, color: PALETTE.navy, marginBottom: 10 }}>
          2. Siapkan <Stabilo delay={145}>Dokumen Utama</Stabilo>:
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {dokumen.map((doc) => {
            const pop = spring({
              frame: frame - doc.delay,
              fps,
              config: { damping: 14, stiffness: 130 },
            });
            return (
              <div
                key={doc.nama}
                style={{
                  opacity: pop,
                  transform: `translateX(${(1 - pop) * 30}px)`,
                  backgroundColor: '#F8FAFC',
                  borderRadius: 18,
                  padding: '18px 24px',
                  border: `3px solid ${PALETTE.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <div style={{ flexShrink: 0 }}>{doc.icon}</div>
                  <div>
                    <div style={{ fontSize: 25, fontWeight: 900, color: PALETTE.navy }}>
                      {doc.nama}
                    </div>
                    <div style={{ fontSize: 19, color: PALETTE.slate, fontWeight: 600 }}>
                      {doc.ket}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: PALETTE.yellow,
                    color: PALETTE.navy,
                    padding: '8px 16px',
                    borderRadius: 12,
                    fontSize: 21,
                    fontWeight: 900,
                  }}
                >
                  WAJIB
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {isLandscape && (
        <>
          <div
            style={{
              width: '100%',
              backgroundColor: PALETTE.white,
              borderRadius: 28,
              border: `4px solid ${PALETTE.navy}`,
              padding: '18px 24px',
              boxShadow: '0 10px 0 #0F294A',
              zIndex: 20,
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
              gap: 18,
            }}
          >
            {[
              { label: 'Appstore', img: 'QRAppstoreTransdepok.jpg' },
              { label: 'Playstore', img: 'QRPlaystoreTransdepok.jpg' },
            ].map((store) => (
              <div key={store.label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 112, height: 165, borderRadius: 16, border: `3px solid ${PALETTE.border}`, padding: 8, backgroundColor: PALETTE.white }}>
                  <Img src={staticFile(store.img)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 26, fontWeight: 900, color: PALETTE.navy }}>
                  <CheckCircle2 size={26} color="#16A34A" /> {store.label}
                </div>
              </div>
            ))}
          </div>
          <Img
            src={staticFile('MockupAplikasiTransdepok.png')}
            style={{
              position: 'absolute',
              right: '4%',
              bottom: '6%',
              height: '82%',
              width: 'auto',
              objectFit: 'contain',
              zIndex: 20,
              filter: 'drop-shadow(0 18px 34px rgba(15, 41, 74, 0.25))',
            }}
          />
        </>
      )}

      <BackgroundTransDepok />
      <KarakterGitaCenter ukuran={450} bawah={-30} hideOnLandscape={true} />
    </AbsoluteFill>
  );
};

const Scene4SyaratKategori: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blok = [
    {
      judul: 'KATEGORI DIFABEL',
      icon: <Accessibility size={32} color={PALETTE.blue} />,
      syarat1: 'Tanpa batas usia • Wajib melampirkan:',
      highlight: 'KPD / Surat dari Puskesmas atau Rumah Sakit',
      delay: 5,
      hlDelay: 55,
    },
    {
      judul: 'KATEGORI LANSIA',
      icon: <User size={32} color={PALETTE.blue} />,
      syarat1: 'Syarat usia penerima manfaat:',
      highlight: 'Usia Minimal 60 Tahun',
      delay: 165,
      hlDelay: 205,
    },
    {
      judul: 'KATEGORI PELAJAR / MAHASISWA',
      icon: <GraduationCap size={32} color={PALETTE.blue} />,
      syarat1: 'Pelajar & Mahasiswa Aktif • Melampirkan:',
      highlight: 'NISN (Pelajar) / Kartu Mahasiswa (KTM)',
      delay: 270,
      hlDelay: 330,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? '48px 44% 48px 60px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 24,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div style={{ zIndex: 20 }}>
        <HeaderBadge label="SYARAT KHUSUS PER KATEGORI" />
        <h2 style={{ fontSize: 56, fontWeight: 900, color: PALETTE.navy, marginTop: 20 }}>
          Cek Syarat Tambahahannya:
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%', zIndex: 20 }}>
        {blok.map((b) => {
          const pop = spring({
            frame: frame - b.delay,
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          return (
            <div
              key={b.judul}
              style={{
                opacity: pop,
                transform: `scale(${0.93 + 0.07 * pop}) translateY(${(1 - pop) * 26}px)`,
                backgroundColor: PALETTE.white,
                borderRadius: 26,
                padding: '28px 32px',
                border: `4px solid ${PALETTE.navy}`,
                borderLeft: `16px solid ${PALETTE.blue}`,
                boxShadow: '0 10px 0 #0F294A',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 34, fontWeight: 900, color: PALETTE.blue, marginBottom: 8 }}>
                {b.icon} {b.judul}
              </div>
              <div style={{ fontSize: 28, color: PALETTE.slate, fontWeight: 600, marginBottom: 10 }}>
                {b.syarat1}
              </div>
              <div style={{ fontSize: 33, lineHeight: 1.3 }}>
                <Stabilo delay={b.hlDelay}>{b.highlight}</Stabilo>
              </div>
            </div>
          );
        })}
      </div>

      <BackgroundTransDepok />
      <KarakterGitaCenter karakter="hubi" ukuran={450} bawah={-30} />
    </AbsoluteFill>
  );
};

const Scene5CaraDaftarDanCS: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const step1 = spring({ frame: frame - 5, fps, config: { damping: 15 } });
  const step2 = spring({ frame: frame - 190, fps, config: { damping: 15 } });
  const step3 = spring({ frame: frame - 270, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? '48px 44% 48px 60px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 24,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div style={{ zIndex: 20 }}>
        <HeaderBadge label="ALUR PENDAFTARAN & BANTUAN" />
        <h2 style={{ fontSize: 54, fontWeight: 900, color: PALETTE.navy, marginTop: 18 }}>
          Langkah Submit Formulir
        </h2>
      </div>

      <div
        style={{
          width: '100%',
          opacity: step1,
          transform: `scale(${0.93 + 0.07 * step1})`,
          backgroundColor: PALETTE.white,
          borderRadius: 26,
          padding: '28px 30px',
          border: `4px solid ${PALETTE.navy}`,
          boxShadow: '0 10px 0 #0F294A',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <span style={{ fontSize: 32, fontWeight: 900, color: PALETTE.navy }}>
            Formulir Registrasi Online
          </span>
          <span
            style={{
              backgroundColor: PALETTE.blue,
              color: PALETTE.white,
              padding: '10px 18px',
              borderRadius: 12,
              fontSize: 23,
              fontWeight: 800,
            }}
          >
            Registrasi Sekarang
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 18 }}>
          {[
            'Nama Lengkap & NIK',
            'Tipe dan Nomor Kartu Elektronik',
            'No. Telp & Tgl Lahir',
            'Upload KTP, Foto Diri dan Kartu Elektronik',
          ].map((field) => (
            <div
              key={field}
              style={{
                backgroundColor: '#F1F5F9',
                padding: '16px 18px',
                borderRadius: 14,
                fontSize: 23,
                fontWeight: 700,
                color: PALETTE.slate,
                border: '2px solid #CBD5E1',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <CheckCircle2 size={24} color="#16A34A" /> {field}
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: frame > 230 ? '#16A34A' : PALETTE.navy,
            color: PALETTE.white,
            textAlign: 'center',
            padding: '18px',
            borderRadius: 16,
            fontSize: 31,
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
          }}
        >
          {frame > 230 ? (
            <>
              <CheckCircle2 size={32} color={PALETTE.white} /> DATA BERHASIL DIKIRIM!
            </>
          ) : (
            'KLIK KIRIM'
          )}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%', zIndex: 20 }}>
        <div
          style={{
            opacity: step2,
            transform: `translateY(${(1 - step2) * 26}px)`,
            backgroundColor: PALETTE.yellow,
            border: `4px solid ${PALETTE.navy}`,
            borderRadius: 24,
            padding: '24px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 8px 0 #0F294A',
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: PALETTE.navy }}>PANTAU PENGAJUAN</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: PALETTE.navy, marginTop: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Search size={32} color={PALETTE.navy} /> Cek Status Registrasi Kartu
            </div>
          </div>
          <HelpCircle size={42} color={PALETTE.navy} />
        </div>

        <div
          style={{
            opacity: step3,
            transform: `translateY(${(1 - step3) * 26}px)`,
            backgroundColor: PALETTE.navy,
            color: PALETTE.white,
            borderRadius: 24,
            padding: '24px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 10px 24px rgba(15, 41, 74, 0.22)',
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: PALETTE.yellow }}>
              KESULITAN? HUBUNGI CS
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, letterSpacing: 1, marginTop: 2, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Phone size={38} color={PALETTE.yellow} /> 0812-8228-4902
            </div>
          </div>
          <MessageSquare size={42} color={PALETTE.yellow} />
        </div>
      </div>

      <BackgroundTransDepok />
      <KarakterGitaCenter ukuran={450} bawah={-30} />
    </AbsoluteFill>
  );
};

const TITIK_PERGI = [
  'Terminal Depok',
  'Kembang Lio',
  'SD Anyelir',
  'Komplek SDN Depok Jaya',
  'Jalan Dukuh',
  'Taman Secawan 1',
  'Sekolah Setia Negara',
  'Rs Bakti Yudha',
  'Cakrabuana 1',
  'Simpang Kodim 1',
  'Halte DTC',
  'Samudera Jaya',
  'Tol Sawangan 1',
  'Simpang Parung Bingung 1',
  'Pemuda 1 (Villa Casablanca)',
  'Terminal Sawangan',
  'Yapan',
  'Rivaria Puskesmas Sawangan 1',
  'SDN Sawangan 1',
  'RSUD KISA Sawangan',
  'Simpang Pengasinan 1',
  'Alun Alun 1',
  'BSSN 1',
  'Simpang MCD Bojongsari 1',
  'Hypermart',
  'Kecamatan Bojongsari 1',
  'Kampus UIN Bojongsari 1',
  'Halte Gardens',
];

const TITIK_PULANG = [
  'Kampus UIN Bojongsari 2',
  'Kecamatan Bojongsari 2',
  'Halte SDN Bojongsari',
  'Shila at Sawangan',
  'Simpang MCD Bojongsari 2',
  'BSSN 2',
  'Alun Alun 2',
  'Simpang Pengasinan 2',
  'RSUD KISA / Kecamatan Sawangan',
  'SDN Sawangan 2',
  'Rivaria Puskesmas Sawangan 2',
  'Enggram 1',
  'Enggram 2',
  'Pemuda',
  'Pemuda 2 (Villa Casablanca)',
  'Simpang Parung Bingung 2',
  'Tol Sawangan 2',
  'Samudera Jaya 2',
  'DTC',
  'Simpang Kodim 2',
  'Cakrabuana 2',
  'Simpang Tanah Baru',
  'Taman Secawan 2',
  'Apotik',
  'Balai Kota',
  'ITC',
  'Terminal Depok',
];

const Scene5bTitikPemberhentian: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isLandscape = width > height;

  const titlePop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const cardLeftPop = spring({ frame: frame - 15, fps, config: { damping: 15, stiffness: 120 } });
  const cardRightPop = spring({ frame: frame - 30, fps, config: { damping: 15, stiffness: 120 } });

  const scrollProgress = Math.min(1, Math.max(0, (frame - 45) / 500));
  const maxScrollPergi = 890;
  const maxScrollPulang = 850;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: isLandscape ? '44px 42% 44px 56px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 20,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div style={{ transform: `translateY(${(1 - titlePop) * 26}px)`, opacity: titlePop, zIndex: 20 }}>
        <HeaderBadge label="RUTE & TITIK PEMBERHENTIAN KORIDOR 2" />
        <h2
          style={{
            fontSize: 48,
            lineHeight: 1.15,
            fontWeight: 900,
            color: PALETTE.navy,
            marginTop: 16,
            marginBottom: 6,
          }}
        >
          Terminal Depok <Stabilo delay={15}>⇄</Stabilo> Halte Gardens
        </h2>
        <p style={{ fontSize: 24, color: PALETTE.slate, fontWeight: 700, margin: 0 }}>
          Naik &amp; turun resmi hanya di titik pemberhentian berikut:
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isLandscape ? '1fr 1fr' : '1fr',
          gap: 20,
          width: '100%',
          flex: 1,
          minHeight: 0,
          zIndex: 20,
        }}
      >
        <div
          style={{
            opacity: cardLeftPop,
            transform: `translateY(${(1 - cardLeftPop) * 24}px)`,
            backgroundColor: PALETTE.white,
            borderRadius: 24,
            border: `4px solid ${PALETTE.navy}`,
            boxShadow: '0 10px 0 #0F294A',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.navy,
              color: PALETTE.white,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 900 }}>🚌 ARAH BERANGKAT</span>
            <span
              style={{
                backgroundColor: PALETTE.yellow,
                color: PALETTE.navy,
                padding: '4px 12px',
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              {TITIK_PERGI.length} TITIK
            </span>
          </div>

          <div style={{ padding: '14px 18px', overflow: 'hidden', position: 'relative', flex: 1 }}>
            <div
              style={{
                transform: `translateY(${-scrollProgress * maxScrollPergi}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {TITIK_PERGI.map((titik, idx) => {
                const isEndpoint = idx === 0 || idx === TITIK_PERGI.length - 1;
                return (
                  <div
                    key={`pergi-${idx}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      backgroundColor: isEndpoint ? '#FEF9C3' : '#F8FAFC',
                      border: `2px solid ${isEndpoint ? PALETTE.navy : PALETTE.border}`,
                      borderRadius: 12,
                      padding: '8px 12px',
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: isEndpoint ? PALETTE.navy : PALETTE.blue,
                        color: isEndpoint ? PALETTE.yellow : PALETTE.white,
                        fontSize: 15,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 800, color: PALETTE.navy, lineHeight: 1.2 }}>
                      {titik}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          style={{
            opacity: cardRightPop,
            transform: `translateY(${(1 - cardRightPop) * 24}px)`,
            backgroundColor: PALETTE.white,
            borderRadius: 24,
            border: `4px solid ${PALETTE.navy}`,
            boxShadow: '0 10px 0 #0F294A',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.blue,
              color: PALETTE.white,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 900 }}>🚌 ARAH PULANG</span>
            <span
              style={{
                backgroundColor: PALETTE.yellow,
                color: PALETTE.navy,
                padding: '4px 12px',
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              {TITIK_PULANG.length} TITIK
            </span>
          </div>

          <div style={{ padding: '14px 18px', overflow: 'hidden', position: 'relative', flex: 1 }}>
            <div
              style={{
                transform: `translateY(${-scrollProgress * maxScrollPulang}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {TITIK_PULANG.map((titik, idx) => {
                const isEndpoint = idx === 0 || idx === TITIK_PULANG.length - 1;
                return (
                  <div
                    key={`pulang-${idx}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      backgroundColor: isEndpoint ? '#FEF9C3' : '#F8FAFC',
                      border: `2px solid ${isEndpoint ? PALETTE.navy : PALETTE.border}`,
                      borderRadius: 12,
                      padding: '8px 12px',
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: isEndpoint ? PALETTE.navy : PALETTE.sky,
                        color: isEndpoint ? PALETTE.yellow : PALETTE.white,
                        fontSize: 15,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 800, color: PALETTE.navy, lineHeight: 1.2 }}>
                      {titik}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <BackgroundTransDepok />
      <KarakterGitaCenter karakter="gita" ukuran={450} bawah={-30} />
    </AbsoluteFill>
  );
};

const Scene6Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 110 } });
  const qrPulse = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.navy,
        padding: typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? '48px 44% 48px 60px' : '85px 44px 510px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          transform: `scale(${0.92 + 0.08 * pop})`,
          opacity: pop,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: PALETTE.yellow,
            color: PALETTE.navy,
            padding: '14px 36px',
            borderRadius: 999,
            fontSize: 29,
            fontWeight: 900,
            marginBottom: 24,
          }}
        >
          MULAI 17 DESEMBER 2026 • TARIF KHUSUS RP 2.000
        </div>

        <h1
          style={{
            fontSize: 64,
            lineHeight: 1.15,
            fontWeight: 900,
            color: '#FFFFFF',
            marginBottom: 30,
          }}
        >
          Daftar Sekarang &<br />
          <span style={{ color: PALETTE.yellow }}>Nikmati Tarif Khusus</span>
          <br />
          TransDepok!
        </h1>

        <div
          style={{
            width: '100%',
            backgroundColor: PALETTE.white,
            color: PALETTE.navy,
            padding: '28px 32px',
            borderRadius: 28,
            boxShadow: '0 14px 34px rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ textAlign: 'left', flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: PALETTE.blue, marginBottom: 8 }}>
              PENDAFTARAN LEBIH MUDAH:
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: PALETTE.navy, lineHeight: 1.15 }}>
              🌐 daftar.karcisku.id
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: PALETTE.slate, marginTop: 12 }}>
              Dinas Perhubungan Kota Depok
            </div>
          </div>

          <div
            style={{
              width: 245,
              flexShrink: 0,
              backgroundColor: PALETTE.yellow,
              border: `4px solid ${PALETTE.navy}`,
              borderRadius: 22,
              padding: '10px',
              transform: `scale(${qrPulse})`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                height: 218,
                backgroundColor: PALETTE.white,
                borderRadius: 14,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Img
                src={staticFile('QrCodeFinal.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  translate: '3px 3px',
                }}
              />
            </div>
            <div style={{ fontSize: 21, fontWeight: 900, color: PALETTE.navy, marginTop: 6 }}>
              SCAN DI SINI YA!
            </div>
          </div>
        </div>
      </div>

      <KarakterGitaCenter karakter="duet" ukuran={460} bawah={-30} />
    </AbsoluteFill>
  );
};

export const TransDepokShortResmi: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg }}>
      <Sequence durationInFrames={595}>
        <Audio src={staticFile('vo/vo_01_gita.mp3')} />
        <Scene1TarifBaru />
      </Sequence>

      <Sequence from={595} durationInFrames={278}>
        <Audio src={staticFile('vo/vo_02_hubi.mp3')} />
        <Scene2PenerimaManfaat />
      </Sequence>

      <Sequence from={873} durationInFrames={686}>
        <Audio src={staticFile('vo/vo_03_gita.mp3')} />
        <Scene3LinkBarcodeDokumen />
      </Sequence>

      <Sequence from={1559} durationInFrames={573}>
        <Audio src={staticFile('vo/vo_04_hubi.mp3')} />
        <Scene4SyaratKategori />
      </Sequence>

      <Sequence from={2132} durationInFrames={549}>
        <Audio src={staticFile('vo/vo_05_gita.mp3')} />
        <Scene5CaraDaftarDanCS />
      </Sequence>

      <Sequence from={2681} durationInFrames={653}>
        <Audio src={staticFile('vo/vo_koridor2_rute.mp3')} />
        <Scene5bTitikPemberhentian />
      </Sequence>

      <Sequence from={3334} durationInFrames={238}>
        <Audio src={staticFile('vo/vo_06_gita.mp3')} volume={0.85} />
        <Audio src={staticFile('vo/vo_06_hubi_sync.mp3')} volume={0.85} />
        <Scene6Closing />
      </Sequence>
    </AbsoluteFill>
  );
};




