import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
import hubLogo from '../assets/hub-logo.png';
import graduatePhoto from '../assets/graduate.JPG';

const EVENT_INFO = {
  graduateName: 'Nguyễn Ngọc Bảo Trân', 
  schoolName: 'Trường Đại học Ngân hàng TP.HCM',
  date: 'Thứ bảy, 16/01/2027',
  time: '07:30 - 11:30',
  location: 'Hội trường A, Cơ sở chính',
  contact: '+84 903 414 848',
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

function launchFireworks() {
  const colors = ['#f472b6', '#fbcfe8', '#fde047', '#ffffff', '#e06c8f'];

  // Chùm pháo hoa chính giữa thiệp
  confetti({
    particleCount: 85,
    spread: 95,
    origin: { x: 0.5, y: 0.58 },
    colors,
  });

  // 2 đợt pháo hoa hai bên + nổ trên cao kiểu lễ hội
  const timers = [
    setTimeout(() => {
      confetti({ particleCount: 45, angle: 60, spread: 65, origin: { x: 0.08, y: 0.72 }, colors });
      confetti({ particleCount: 45, angle: 120, spread: 65, origin: { x: 0.92, y: 0.72 }, colors });
    }, 280),
    setTimeout(() => {
      confetti({ particleCount: 60, spread: 120, startVelocity: 38, origin: { x: 0.5, y: 0.35 }, colors });
    }, 650),
  ];

  return () => timers.forEach(clearTimeout);
}

export default function InvitationCard({ guestName, isActive = false, onBack, onNext }) {
  const wasActiveRef = useRef(false);

  useEffect(() => {
    let cleanupTimers;

    if (isActive && !wasActiveRef.current) {
      // Đợi ~350ms để nhịp sliding tới Trang 3 rõ nét rồi mới nổ pháo hoa
      const startTimer = setTimeout(() => {
        cleanupTimers = launchFireworks();
      }, 350);

      wasActiveRef.current = true;
      return () => {
        clearTimeout(startTimer);
        if (cleanupTimers) cleanupTimers();
      };
    }

    if (!isActive) {
      wasActiveRef.current = false;
    }
  }, [isActive]);

  return (
    <div className="flex w-full max-w-md flex-col items-center">
      <div
        className="relative w-full rounded-[1.75rem] border-[6px] border-dashed border-pink-200/95 p-4 shadow-2xl shadow-pink-300/40 sm:p-5"
        style={{
          backgroundColor: '#fcf8e8',
          backgroundImage: 'radial-gradient(#eadbb8 1.2px, transparent 1.2px)',
          backgroundSize: '14px 14px',
        }}
      >
        <SparkleStar className="top-3 left-3 h-5 w-5 text-pink-400" style={{ animationDelay: '0s' }} />
        <SparkleStar className="top-6 right-4 h-6 w-6 text-amber-300" style={{ animationDelay: '0.6s' }} />
        <SparkleStar className="bottom-16 left-2 h-5 w-5 text-white" style={{ animationDelay: '1.1s' }} />
        <SparkleStar className="right-3 bottom-10 h-5 w-5 text-pink-400" style={{ animationDelay: '1.6s' }} />

        <div className="relative z-10 mb-2 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-rose-ink shadow-xs">
            <img src={hubLogo} alt="Logo HUB" className="h-4 w-4 object-contain" />
            <span>{EVENT_INFO.schoolName}</span>
          </span>
          <span className="rounded-full bg-pink-100/90 px-2.5 py-0.5 text-[11px] font-bold text-pink-accent">
            Mời {guestName}
          </span>
        </div>

        <div className="relative z-10 mt-2 flex justify-center">
          <span className="absolute top-2 left-2 -rotate-12 rounded-xl border-2 border-pink-400 bg-pink-100 px-2 py-0.5 text-[10px] font-extrabold text-pink-600 shadow-xs">
            LEVEL UP
          </span>
          <span className="absolute top-3 right-2 rotate-12 rounded-xl border-2 border-pink-400 bg-yellow-200 px-2 py-0.5 text-[10px] font-extrabold text-pink-600 shadow-xs">
            JUST GRADUATED!
          </span>

          <div className="h-44 w-44 overflow-hidden rounded-3xl border-4 border-white bg-pink-50 shadow-lg sm:h-48 sm:w-48">
            <img
              src={graduatePhoto}
              alt={EVENT_INFO.graduateName}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="relative z-10 -mt-3 text-center">
          <h2 className="inline-block rounded-2xl bg-[#fcf8e8]/95 px-4 py-1 font-display text-3xl font-black tracking-wide text-pink-500 drop-shadow-[0_3px_0_#fff] sm:text-4xl">
            LỄ TỐT NGHIỆP
          </h2>
        </div>

        <div className="relative z-10 mt-1 rounded-t-[2.25rem] rounded-b-2xl bg-pink-100/95 px-5 py-5 text-center text-pink-600 shadow-inner">
          <p className="text-xs font-medium text-pink-500">Thời gian</p>
          <p className="mt-0.5 flex items-center justify-center gap-1.5 text-lg font-extrabold sm:text-xl">
            <ClockCircleOutlined className="text-sm" />
            <span>{EVENT_INFO.time}</span>
            <CalendarOutlined className="ml-1 text-sm" />
            <span>ngày {EVENT_INFO.date}</span>
          </p>

          <div className="mx-auto my-3 h-px w-4/5 bg-pink-300/80" />

          <p className="text-xs font-medium text-pink-500">Địa điểm</p>
          <p className="mt-0.5 flex items-center justify-center gap-1.5 text-base font-extrabold sm:text-lg">
            <EnvironmentOutlined className="text-sm" />
            <span>{EVENT_INFO.location}</span>
          </p>

          <div className="mx-auto my-3 h-px w-4/5 bg-pink-300/80" />

          <p className="text-xs font-medium text-pink-500">Liên hệ</p>
          <p className="mt-0.5 flex items-center justify-center gap-1.5 text-sm font-extrabold sm:text-base">
            <PhoneOutlined className="text-xs" />
            <span>{EVENT_INFO.contact}</span>
          </p>
          <p className="text-xs font-bold text-pink-500">{EVENT_INFO.social}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-xs font-semibold text-rose-ink transition hover:bg-white"
        >
          <ArrowLeftOutlined />
          <span>Đổi tên</span>
        </button>

        <button
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-pink-accent px-6 py-2 text-xs font-semibold text-white shadow-md shadow-pink-300/40 transition hover:bg-[#d15c7f]"
        >
          <span>Xem bản đồ khuôn viên</span>
          <ArrowRightOutlined />
        </button>
      </div>
    </div>
  );
}