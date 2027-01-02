import { useState } from 'react';
import { SendOutlined, UserOutlined, ArrowLeftOutlined } from '@ant-design/icons';

function GradCapIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-6.18 8.7L12 15.1l6.18-3.4V15.5c0 1.66-2.77 3.5-6.18 3.5s-6.18-1.84-6.18-3.5V11.7z" />
    </svg>
  );
}

export default function GuestForm({ onSubmit, onBack, isLoading, errorMsg, isActive }) {
  const [name, setName] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim());
  };

  return (
    <section className="flex w-full max-w-md flex-col items-center px-4">
      <div
        className={`w-full rounded-[2rem] border border-white/80 bg-cream/90 p-8 text-center shadow-xl shadow-pink-200/50 backdrop-blur-md ${
          isActive ? 'animate-drop-in' : ''
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-muted">
          Một chút cá nhân hóa
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-rose-ink">
          Cho Trân xin tên bạn nhé
        </h2>
        <p className="mt-2 text-xs text-rose-muted sm:text-sm">
          Nhập họ và tên đầy đủ để mở chiếc thiệp mời dành riêng cho bạn.
        </p>

        <form onSubmit={handleFormSubmit} className="mt-7 space-y-4">
          <div className="relative">
            <span
              title="Lễ Tốt Nghiệp"
              className="pointer-events-none absolute -top-3.5 -left-2 z-10 flex h-8 w-8 -rotate-12 items-center justify-center rounded-full border border-white bg-pink-accent text-white shadow-sm"
            >
              <GradCapIcon className="h-4 w-4" />
            </span>

            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-pink-300">
              <UserOutlined />
            </span>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Văn A"
              required
              className="w-full rounded-2xl border border-pink-200 bg-white py-3 pr-4 pl-10 text-center text-base font-medium text-rose-ink outline-none transition placeholder:text-pink-200 focus:border-pink-accent focus:ring-4 focus:ring-pink-100"
            />
          </div>

          {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}

          <button
            type="submit"
            disabled={isLoading || !name.trim()}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-pink-accent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-300/40 transition hover:bg-[#d15c7f] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoading ? 'Đang mở thiệp...' : 'Mở thiệp mời'}</span>
            {!isLoading && <SendOutlined />}
          </button>
        </form>

        <button
          type="button"
          onClick={onBack}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-rose-muted transition hover:text-rose-ink"
        >
          <ArrowLeftOutlined />
          <span>Quay lại lời chào</span>
        </button>
      </div>
    </section>
  );
}