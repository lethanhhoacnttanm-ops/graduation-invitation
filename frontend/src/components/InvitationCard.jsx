import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import hubLogo from '../assets/hub-logo.png';
import graduatePhoto from '../assets/graduate.JPG';
import graduateLeft from '../assets/graduate-left.JPG'; 
import graduateRight from '../assets/graduate-right.JPG';

const EVENT_INFO = {
  graduateName: 'Nguyễn Ngọc Bảo Trân', 
  schoolName: 'Trường Đại học Ngân hàng TP.HCM',
  date: 'Thứ bảy, 16/01/2027',
  time: '9h30-10h30',
  location: '56 Đ. Hoàng Diệu 2, Thủ Đức, Hồ Chí Minh',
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

  confetti({
    particleCount: 85,
    spread: 95,
    origin: { x: 0.5, y: 0.58 },
    colors,
  });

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

        {/* Header: Logo trường + tên khách mời */}
        <div className="relative z-10 mb-10 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-rose-ink shadow-xs">
            <img src={hubLogo} alt="Logo HUB" className="h-4 w-4 object-contain" />
            <span>{EVENT_INFO.schoolName}</span>
          </span>
          <span className="rounded-full bg-pink-100/90 px-2.5 py-0.5 text-[11px] font-bold text-pink-accent">
            Mời {guestName}
          </span>
        </div>

        {/* Cụm 3 ảnh cân đối: 2 ảnh nhỏ hai bên + 1 ảnh chính ở giữa */}
        <div className="relative z-10 mt-3 flex items-center justify-center gap-2 sm:gap-3">
          <span className="absolute -top-2 left-1 -rotate-12 rounded-full border-2 border-pink-400 bg-pink-100 px-2 py-0.5 text-[9px] font-extrabold text-pink-600 shadow-xs sm:text-[10px]">
            LEVEL UP
          </span>
          <span className="absolute -top-2 right-1 rotate-12 rounded-full border-2 border-pink-400 bg-yellow-200 px-2 py-0.5 text-[9px] font-extrabold text-pink-600 shadow-xs sm:text-[10px]">
            JUST GRADUATED!
          </span>

          {/* Ảnh phụ bên trái */}
          <div className="h-20 w-20 shrink-0 -rotate-6 overflow-hidden rounded-2xl border-[3px] border-white bg-pink-50 shadow-md sm:h-24 sm:w-24">
            <img
              src={graduateLeft}
              alt={`${EVENT_INFO.graduateName} - ảnh trái`}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Ảnh chính ở giữa */}
          <div className="h-36 w-36 shrink-0 overflow-hidden rounded-3xl border-4 border-white bg-pink-50 shadow-lg sm:h-40 sm:w-40">
            <img
              src={graduatePhoto}
              alt={EVENT_INFO.graduateName}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Ảnh phụ bên phải */}
          <div className="h-20 w-20 shrink-0 rotate-6 overflow-hidden rounded-2xl border-[3px] border-white bg-pink-50 shadow-md sm:h-24 sm:w-24">
            <img
              src={graduateRight}
              alt={`${EVENT_INFO.graduateName} - ảnh phải`}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Tiêu đề LỄ TỐT NGHIỆP: giữ nguyên vị trí, size gọn hơn nhưng vẫn nổi bật */}
        <div className="relative z-20 -mt-2 text-center">
          <h2 className="inline-block rounded-2xl border border-white/80 bg-[#fcf8e8]/95 px-5 py-1 font-display text-2xl font-black tracking-wider text-pink-500 shadow-xs drop-shadow-[0_2px_0_#fff] sm:text-3xl">
            LỄ TỐT NGHIỆP
          </h2>
        </div>

        {/* Khối thông tin hồng nhạt bên dưới */}
        <div className="relative z-10 mt-2 rounded-t-[2.25rem] rounded-b-2xl bg-pink-100/95 px-5 py-4 text-center text-pink-600 shadow-inner">
          <p className="text-[11px] font-medium text-pink-500">Thời gian</p>
          <div className="mt-1 flex flex-col items-center gap-0.5 text-sm font-bold sm:text-base">
            <span className="inline-flex items-center gap-1.5">
              <ClockCircleOutlined className="text-xs" />
              <span>{EVENT_INFO.time}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-500 sm:text-sm">
              <CalendarOutlined className="text-xs" />
              <span>Ngày {EVENT_INFO.date}</span>
            </span>
          </div>

          <div className="mx-auto my-3 h-px w-4/5 bg-pink-300/80" />

          <p className="text-[11px] font-medium text-pink-500">Địa điểm</p>
          <p className="mt-0.5 flex items-center justify-center gap-1.5 text-xs font-bold sm:text-sm">
            <EnvironmentOutlined className="text-xs" />
            <span>{EVENT_INFO.location}</span>
          </p>
        </div>
      </div>

      {/* Nút điều hướng chuyển trang */}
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