import { useState } from 'react';
import { SendOutlined, UserOutlined } from '@ant-design/icons';

function GradCapIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-6.18 8.7L12 15.1l6.18-3.4V15.5c0 1.66-2.77 3.5-6.18 3.5s-6.18-1.84-6.18-3.5V11.7z" />
    </svg>
  );
}

export default function GuestForm({ onSubmit, isLoading, errorMsg }) {
  const [name, setName] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim());
  };

  return (
    <div className="animate-card w-full max-w-md rounded-3xl border-2 border-gold-soft/60 bg-cream/95 p-8 text-center shadow-2xl backdrop-blur-md">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-navy-royal text-amber-300 shadow-md">
        <GradCapIcon className="h-8 w-8" />
      </div>

      <h1 className="font-display text-3xl font-bold text-navy-royal md:text-4xl">
        Thư Mời Tốt Nghiệp
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Vui lòng nhập họ và tên đầy đủ của bạn để mở thiệp mời nhé!
      </p>

      <form onSubmit={handleFormSubmit} className="mt-7 space-y-4">
        {/* Ô input có mũ tốt nghiệp ở góc */}
        <div className="relative">
          <span
            title="Lễ Tốt Nghiệp"
            className="pointer-events-none absolute -top-3.5 -left-2 z-10 flex h-8 w-8 -rotate-12 items-center justify-center rounded-full border border-gold-soft bg-navy-royal text-amber-300 shadow-md"
          >
            <GradCapIcon className="h-4 w-4" />
          </span>

          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400">
            <UserOutlined />
          </span>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Nguyễn Văn A"
            required
            className="w-full rounded-2xl border-2 border-amber-200 bg-white py-3 pr-4 pl-10 text-center text-base font-medium text-navy-royal outline-none transition focus:border-gold-soft focus:ring-4 focus:ring-amber-100"
          />
        </div>

        {errorMsg && (
          <p className="text-sm font-medium text-rose-600">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={isLoading || !name.trim()}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-navy-royal px-6 py-3 text-base font-semibold text-amber-100 shadow-lg transition hover:bg-slate-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isLoading ? 'Đang mở thiệp...' : 'Mở Thiệp Mời'}</span>
          {!isLoading && <SendOutlined />}
        </button>
      </form>
    </div>
  );
}