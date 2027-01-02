import { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CloseOutlined,
  DownloadOutlined,
  EnvironmentOutlined,
  ExpandOutlined,
} from '@ant-design/icons';
import campusMap from '../assets/campus-map.JPG';

export default function MapPage({ onPrev, onNext }) {
  const [isZoomed, setIsZoomed] = useState(false);

  const openZoom = () => setIsZoomed(true);
  const closeZoom = () => setIsZoomed(false);

  const modal = isZoomed
    ? createPortal(
        <div
          onClick={closeZoom}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col items-center justify-center rounded-3xl bg-white p-3 shadow-2xl sm:p-5"
          >
            <button
              type="button"
              onClick={closeZoom}
              aria-label="Đóng bản đồ phóng to"
              className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-rose-ink text-white shadow-md transition hover:opacity-90"
            >
              <CloseOutlined />
            </button>

            <img
              src={campusMap}
              alt="Bản đồ khuôn viên trường phóng to"
              className="max-h-[82vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <section className="flex w-full max-w-5xl flex-col items-center px-3 text-center sm:px-6">
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-rose-muted">
        <EnvironmentOutlined className="text-pink-accent" />
        <span>Bản đồ khuôn viên</span>
      </p>
      <h2 className="mt-1.5 font-display text-3xl font-bold text-rose-ink sm:text-4xl">
        Đường đến điểm hẹn với Trân
      </h2>
      <p className="mt-1.5 text-xs text-rose-muted sm:text-sm">
        Bấm vào ảnh để phóng to hoặc tải về máy để dễ xem các &ldquo;điểm nóng&rdquo; nhé.
      </p>

      <div className="mt-4 w-full overflow-hidden rounded-3xl border border-white/85 bg-white/90 p-3 shadow-xl shadow-pink-200/50 backdrop-blur-md sm:p-5">
        <div
          onClick={openZoom}
          title="Bấm để phóng to bản đồ"
          className="group relative flex cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl bg-pink-50/50"
        >
          <img
            src={campusMap}
            alt="Bản đồ khuôn viên trường"
            className="max-h-[68vh] min-h-[300px] w-full object-contain transition duration-300 group-hover:scale-[1.01] sm:min-h-[440px]"
          />

          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-rose-ink/80 px-3 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-xs">
            <ExpandOutlined />
            <span>Phóng to</span>
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 pb-1">
          <button
            type="button"
            onClick={openZoom}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-2.5 text-xs font-semibold text-rose-ink transition hover:bg-pink-50 sm:text-sm"
          >
            <ExpandOutlined />
            <span>Xem toàn màn hình</span>
          </button>

          <a
            href={campusMap}
            download="ban-do-khuon-vien-bao-tran.JPG"
            className="inline-flex items-center gap-2 rounded-full bg-pink-accent px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-pink-300/40 transition hover:bg-[#d15c7f] sm:text-sm"
          >
            <DownloadOutlined />
            <span>Tải ảnh bản đồ về máy</span>
          </a>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200 bg-white/75 px-5 py-2 text-xs font-semibold text-rose-ink transition hover:bg-white"
        >
          <ArrowLeftOutlined />
          <span>Xem lại thiệp</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-ink px-6 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <span>Trang cuối</span>
          <ArrowRightOutlined />
        </button>
      </div>

      {modal}
    </section>
  );
}