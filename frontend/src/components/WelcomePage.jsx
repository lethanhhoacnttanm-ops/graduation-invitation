import { ArrowRightOutlined, HeartFilled } from '@ant-design/icons';

export default function WelcomePage({ onNext }) {
  return (
    <section className="flex w-full max-w-xl flex-col items-center px-6 py-12 text-center">
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-xl text-pink-accent shadow-sm ring-1 ring-pink-200/70">
        <HeartFilled />
      </span>

      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-muted">
        Graduation Invitation
      </p>

      <h1 className="mt-4 font-display text-4xl leading-tight font-bold text-rose-ink sm:text-5xl md:text-6xl">
        Hello, cảm ơn bạn
        <br />
        <span className="text-pink-accent">đã ở đây vì Bảo Trân</span>
      </h1>

      <p className="mt-5 max-w-md text-sm leading-relaxed text-rose-muted sm:text-base">
        Mình đã chuẩn bị một chiếc thiệp nhỏ cho ngày tốt nghiệp sắp tới.
        Bấm tiếp tục để mở nhé!
      </p>

      <button
        onClick={onNext}
        className="mt-9 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-pink-accent px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-pink-300/50 transition hover:bg-[#d15c7f] active:scale-[0.98]"
      >
        <span>Bắt đầu</span>
        <ArrowRightOutlined />
      </button>
    </section>
  );
}