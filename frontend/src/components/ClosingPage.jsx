import { useEffect, useState } from 'react';
import { ArrowLeftOutlined, HeartFilled, TeamOutlined } from '@ant-design/icons';

export default function ClosingPage({
  guests,
  currentGuestName,
  isActive = false,
  onPrev,
}) {
  // 'hidden' -> 'hero' (đúng tâm màn hình) -> 'docked' (trượt lên làm tiêu đề) -> 'ready' (hiện danh sách)
  const [phase, setPhase] = useState('hidden');

  useEffect(() => {
    if (!isActive) {
      setPhase('hidden');
      return;
    }

    let rafId;
    const t1 = setTimeout(() => {
      rafId = requestAnimationFrame(() => setPhase('hero'));
    }, 200);

    // Giữ câu chốt ở giữa màn hình ~1.7s rồi trượt êm lên trên
    const t2 = setTimeout(() => setPhase('docked'), 1900);

    // Khi tiêu đề gần hạ cánh thì cho danh sách hiện mờ -> rõ dần
    const t3 = setTimeout(() => setPhase('ready'), 2550);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isActive]);

  const isDocked = phase === 'docked' || phase === 'ready';
  const showList = phase === 'ready';

  return (
    <section className="relative flex h-screen w-full max-w-xl flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* Tiêu đề dùng position: absolute để lúc đầu nằm chính giữa tuyệt đối màn hình */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex w-full max-w-xl flex-col items-center px-4 will-change-transform"
        style={{
          transform:
            phase === 'hidden'
              ? 'translate(-50%, -44%) scale(0.92)'
              : isDocked
                ? 'translate(-50%, calc(-50% - 28vh)) scale(0.68)'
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

      {/* Khối "Danh sách tình yêu của Trân" nằm phía dưới tiêu đề */}
      <div
        className={`mt-32 w-full max-w-md will-change-transform sm:mt-36 ${
          showList ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform: showList ? 'translateY(0)' : 'translateY(28px)',
          opacity: showList ? 1 : 0,
          transition:
            'transform 950ms cubic-bezier(0.16, 1, 0.3, 1), opacity 950ms ease-out',
        }}
      >
        <div className="rounded-3xl border border-white/80 bg-cream/85 p-5 shadow-lg shadow-pink-200/40 backdrop-blur-md">
          <div className="mb-3 flex items-center justify-between border-b border-pink-100 pb-2.5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-rose-ink">
              <HeartFilled className="text-xs text-pink-accent" />
              <span>Danh sách tình yêu của Trân</span>
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-pink-soft px-2.5 py-0.5 text-[11px] font-semibold text-rose-muted">
              <TeamOutlined />
              {guests.length}
            </span>
          </div>

          <ul className="max-h-52 space-y-1.5 overflow-y-auto pr-1 text-left">
            {guests.length === 0 ? (
              <li className="py-5 text-center text-xs italic text-rose-muted/70">
                Chưa có ai xác nhận...
              </li>
            ) : (
              guests.map((guest, index) => {
                const isCurrent =
                  guest.fullName?.trim().toLowerCase() ===
                  currentGuestName?.trim().toLowerCase();

                return (
                  <li
                    key={guest._id || index}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                      isCurrent
                        ? 'bg-pink-soft font-semibold text-rose-ink'
                        : 'bg-white/70 text-rose-muted'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <HeartFilled
                        className={`shrink-0 text-[10px] ${
                          isCurrent ? 'text-pink-accent' : 'text-pink-200'
                        }`}
                      />
                      <span className="truncate">{guest.fullName}</span>
                    </span>
                    {isCurrent && (
                      <span className="ml-2 shrink-0 rounded-full bg-pink-accent px-2 py-0.5 text-[10px] font-semibold text-white">
                        Bạn
                      </span>
                    )}
                  </li>
                );
              })
            )}
          </ul>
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