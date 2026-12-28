import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  HeartFilled,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import hubLogo from '../assets/hub-logo.png';
import graduatePhoto from '../assets/graduate.jpg';

const EVENT_INFO = {
  graduateName: 'Nguyễn Ngọc Bảo Trân', 
  schoolName: 'Trường Đại học Ngân hàng TP.HCM',
  date: 'Thứ bảy, 16/01/2027',
  time: '07:30 - 11:30',
  location: 'Hội trường A, Cơ sở chính',
  note: 'Sự hiện diện của bạn là niềm vui lớn nhất trong ngày đặc biệt này của mình!',
};

function SparkleStar({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`bling-sparkle pointer-events-none absolute ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4L12 1z" />
    </svg>
  );
}

export default function InvitationCard({ guestName, onBack }) {
  useEffect(() => {
    const duration = 2500;
    const end = Date.now() + duration;

    const frame = () => {
      // Pháo hoa bắn từ góc trái
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.7 },
        colors: ['#facc15', '#d4af37', '#f472b6', '#ffffff', '#60a5fa'],
      });
      // Pháo hoa bắn từ góc phải
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.7 },
        colors: ['#facc15', '#d4af37', '#f472b6', '#ffffff', '#60a5fa'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    // Bắn một chùm lớn ở giữa ngay lúc mở thiệp
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#facc15', '#fbbf24', '#f472b6', '#fffbeb', '#1e3a8a'],
    });

    frame();
  }, []);

  return (
    <div className="animate-card sunflower-border relative w-full max-w-lg rounded-4xl border-2 border-gold-soft p-5 shadow-2xl sm:p-8">
      {/* Các hạt lấp lánh bling bling quanh viền thiệp */}
      <SparkleStar className="top-3 left-6 h-5 w-5 text-amber-400" style={{ animationDelay: '0s' }} />
      <SparkleStar className="top-8 right-5 h-6 w-6 text-yellow-200" style={{ animationDelay: '0.5s' }} />
      <SparkleStar className="bottom-10 left-4 h-6 w-6 text-yellow-300" style={{ animationDelay: '1s' }} />
      <SparkleStar className="bottom-4 right-8 h-5 w-5 text-amber-400" style={{ animationDelay: '1.5s' }} />
      <SparkleStar className="top-1/2 -left-2 h-5 w-5 text-white" style={{ animationDelay: '0.8s' }} />
      <SparkleStar className="top-1/3 -right-2 h-5 w-5 text-yellow-200" style={{ animationDelay: '1.2s' }} />

      {/* Khung nội dung chính */}
      <div className="relative rounded-3xl border border-dashed border-gold-soft/90 bg-cream/95 p-6 text-center shadow-inner backdrop-blur-xs sm:p-8">
        {/* Logo trường Đại học Ngân hàng TP.HCM */}
        <div className="mb-3 flex flex-col items-center">
          <img
            src={hubLogo}
            alt="Logo Trường Đại học Ngân hàng TP.HCM"
            className="h-14 w-auto object-contain sm:h-16"
          />
          <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-navy-royal">
            {EVENT_INFO.schoolName}
          </span>
        </div>

        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          Trân trọng kính mời
        </p>

        <h2 className="mt-2 font-display text-3xl font-bold text-navy-royal sm:text-4xl">
          {guestName}
        </h2>

        <div className="mx-auto my-3 h-px w-24 bg-gold-soft/70" />

        {/* Ảnh chân dung người tốt nghiệp */}
        <div className="my-4 flex justify-center">
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-amber-400 bg-white shadow-lg sm:h-36 sm:w-36">
            <img
              src={graduatePhoto}
              alt={EVENT_INFO.graduateName}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          Đến tham dự <span className="font-bold text-navy-royal">Lễ Tốt Nghiệp</span> của
          <br />
          <span className="font-display text-2xl font-bold text-pink-600">
            {EVENT_INFO.graduateName}
          </span>
        </p>

        {/* Khối thông tin sự kiện */}
        <div className="mt-5 space-y-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-left text-sm text-navy-royal">
          <p className="flex items-start gap-2.5">
            <CalendarOutlined className="mt-1 text-base text-amber-600" />
            <span>
              <strong>Ngày:</strong> {EVENT_INFO.date}
            </span>
          </p>
          <p className="flex items-start gap-2.5">
            <ClockCircleOutlined className="mt-1 text-base text-amber-600" />
            <span>
              <strong>Giờ:</strong> {EVENT_INFO.time}
            </span>
          </p>
          <p className="flex items-start gap-2.5">
            <EnvironmentOutlined className="mt-1 text-base text-amber-600" />
            <span>
              <strong>Địa điểm:</strong> {EVENT_INFO.location}
            </span>
          </p>
        </div>

        <p className="mt-5 text-sm italic text-slate-600">"{EVENT_INFO.note}"</p>

        <div className="mt-6 flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-5 py-1.5 text-xs font-semibold text-amber-800">
            Hẹn gặp bạn ở buổi lễ nhé! <HeartFilled className="text-rose-500" />
          </span>

          <button
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-navy-royal"
          >
            <ArrowLeftOutlined />
            <span>Nhập lại tên khác</span>
          </button>
        </div>
      </div>
    </div>
  );
}