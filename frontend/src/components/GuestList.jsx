import { HeartFilled, TeamOutlined } from '@ant-design/icons';

export default function GuestList({ guests, currentGuestName }) {
  return (
    <aside className="animate-card w-full max-w-xs rounded-3xl border-2 border-gold-soft/80 bg-cream/95 p-5 shadow-2xl backdrop-blur-md lg:w-72 lg:shrink-0">
      {/* Tiêu đề danh sách */}
      <div className="mb-4 border-b border-dashed border-gold-soft/70 pb-3 text-center">
        <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-rose-500 shadow-xs">
          <HeartFilled className="text-lg" />
        </div>
        <h3 className="font-display text-2xl font-bold text-navy-royal">
          Danh sách tình yêu của Trân
        </h3>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <TeamOutlined />
          <span>{guests.length} người đã xác nhận</span>
        </p>
      </div>

      {/* Danh sách họ tên (cuộn mượt nếu danh sách dài) */}
      <ul className="max-h-72 space-y-2 overflow-y-auto pr-1 lg:max-h-105">
        {guests.length === 0 ? (
          <li className="py-6 text-center text-xs italic text-slate-400">
            Chưa có ai đăng ký...
          </li>
        ) : (
          guests.map((guest, index) => {
            const isCurrent =
              guest.fullName?.trim().toLowerCase() ===
              currentGuestName?.trim().toLowerCase();

            return (
              <li
                key={guest._id || index}
                className={`flex items-center justify-between rounded-2xl border px-3 py-2 text-sm transition ${
                  isCurrent
                    ? 'border-pink-300 bg-pink-50 font-bold text-navy-royal shadow-xs'
                    : 'border-amber-100 bg-white/85 text-slate-700'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <HeartFilled
                    className={`shrink-0 text-xs ${
                      isCurrent ? 'text-rose-500' : 'text-pink-300'
                    }`}
                  />
                  <span className="truncate">{guest.fullName}</span>
                </span>
                {isCurrent && (
                  <span className="ml-2 shrink-0 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Bạn
                  </span>
                )}
              </li>
            );
          })
        )}
      </ul>
    </aside>
  );
}