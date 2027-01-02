import { useEffect, useState } from 'react';
import {
  ArrowLeftOutlined,
  CheckOutlined,
  CopyOutlined,
  HeartFilled,
  PhoneOutlined,
} from '@ant-design/icons';

const CONTACTS = [
  { label: 'Trân', phone: '0707008912' },
  { label: 'Nhung', phone: '0363926842' },
];

export default function ClosingPage({ isActive = false, onPrev }) {
  const [phase, setPhase] = useState('hidden');
  const [copiedPhone, setCopiedPhone] = useState('');

  useEffect(() => {
    if (!isActive) {
      setPhase('hidden');
      return;
    }

    let rafId;
    const t1 = setTimeout(() => {
      rafId = requestAnimationFrame(() => setPhase('hero'));
    }, 200);

    const t2 = setTimeout(() => setPhase('docked'), 1900);
    const t3 = setTimeout(() => setPhase('ready'), 2550);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isActive]);

  const handleCopy = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      setTimeout(() => setCopiedPhone(''), 1800);
    } catch {
      setCopiedPhone('');
    }
  };

  const isDocked = phase === 'docked' || phase === 'ready';
  const showCard = phase === 'ready';

  return (
    <section className="relative flex h-screen w-full max-w-xl flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* Tiêu đề: hiện giữa màn hình rồi trượt mượt lên thu nhỏ */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex w-full max-w-xl flex-col items-center px-4 will-change-transform"
        style={{
          transform:
            phase === 'hidden'
              ? 'translate(-50%, -44%) scale(0.92)'
              : isDocked
                ? 'translate(-50%, calc(-50% - 27vh)) scale(0.68)'
                : 'translate(-50%, -50%) scale(1)',
          opacity: phase === 'hidden' ? 0 : 1,
          transition:
            'transform 1200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 900ms ease-out',
        }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-muted">
          See you soon
        </p>

        <h2
          className="mt-2 font-display text-5xl leading-tight font-bold tracking-wide text-pink-accent sm:text-6xl"
          style={{
            textShadow: isDocked
              ? '0 2px 12px rgba(224, 108, 143, 0.2)'
              : '0 6px 26px rgba(224, 108, 143, 0.34), 0 2px 0 rgba(255, 255, 255, 0.85)',
            transition: 'text-shadow 1200ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          Thank you for joining
        </h2>

        <p className="mt-2 font-sans text-base font-medium text-rose-ink/85">
          Bảo Trân mong chờ được gặp bạn
        </p>

        <div className="mx-auto mt-3 flex items-center justify-center gap-2 text-pink-accent">
          <span className="h-px w-12 bg-pink-300/70" />
          <HeartFilled className="text-sm" />
          <span className="h-px w-12 bg-pink-300/70" />
        </div>
      </div>

      {/* Khối lời nhắn & số liên hệ thay thế danh sách */}
      <div
        className={`mt-28 w-full max-w-md will-change-transform sm:mt-32 ${
          showCard ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform: showCard ? 'translateY(0)' : 'translateY(28px)',
          opacity: showCard ? 1 : 0,
          transition:
            'transform 950ms cubic-bezier(0.16, 1, 0.3, 1), opacity 950ms ease-out',
        }}
      >
        <div className="rounded-3xl border border-white/85 bg-cream/90 p-6 shadow-lg shadow-pink-200/45 backdrop-blur-md">
          <p className="font-sans text-sm leading-relaxed font-medium text-rose-ink sm:text-[15px]">
            Trái đất tuy tròn nhưng tìm Bảo Trân ở HUB sẽ khó khăn. Khi đến bạn
            liên hệ Bảo Trân qua số nì nha:
          </p>

          <div className="mt-4 space-y-2.5">
            {CONTACTS.map((item) => {
              const isCopied = copiedPhone === item.phone;
              return (
                <div
                  key={item.phone}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-pink-100 bg-white/85 px-4 py-3 text-left shadow-2xs"
                >
                  <a
                    href={`tel:${item.phone}`}
                    className="flex items-center gap-2.5 text-sm font-semibold text-rose-ink transition hover:text-pink-accent sm:text-base"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pink-soft text-pink-accent">
                      <PhoneOutlined className="text-xs" />
                    </span>
                    <span className="tabular-nums tracking-wide">
                      {item.phone}
                    </span>
                    <span className="text-xs font-medium text-rose-muted">
                      - {item.label}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.phone)}
                    title={`Copy số ${item.label}`}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-pink-soft/80 px-2.5 py-1 text-[11px] font-semibold text-rose-ink transition hover:bg-pink-accent hover:text-white"
                  >
                    {isCopied ? <CheckOutlined /> : <CopyOutlined />}
                    <span>{isCopied ? 'Đã copy' : 'Copy'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onPrev}
          className="mt-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200 bg-white/75 px-5 py-2 text-xs font-semibold text-rose-ink transition hover:bg-white"
        >
          <ArrowLeftOutlined />
          <span>Quay lại bản đồ</span>
        </button>
      </div>
    </section>
  );
}