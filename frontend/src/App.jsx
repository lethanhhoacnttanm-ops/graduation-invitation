import { useState, useRef } from 'react';
import { SoundOutlined, MutedOutlined } from '@ant-design/icons';
import WelcomePage from './components/WelcomePage.jsx';
import GuestForm from './components/GuestForm.jsx';
import InvitationCard from './components/InvitationCard.jsx';
import GuestList from './components/GuestList.jsx';
import campusBg from './assets/campus-bg.jpg';
import MapPage from './components/MapPage.jsx';
import ClosingPage from './components/ClosingPage.jsx';
import bgMusic from './assets/bg-music.mp3';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://graduation-invitation-3vq4.onrender.com/api';

const normalizeName = (name = '') => name.trim().replace(/\s+/g, ' ').toLowerCase();

export default function App() {
  const [step, setStep] = useState(0);
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      startMusic();
    }
  };

 
  const fetchGuests = async () => {
    try {
      const response = await fetch(`${API_URL}/guests`);
      if (!response.ok) return;
      const result = await response.json();
      const seen = new Set();
      const uniqueGuests = (result.data || []).filter((g) => {
        const key = normalizeName(g.fullName);
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      setGuests(uniqueGuests);
    } catch (err) {
      console.error('Lỗi tải danh sách khách mời:', err);
    }
  };

  const handleSaveGuest = async (fullName) => {
    setIsLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_URL}/guests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName }),
      });

      if (!response.ok) {
        throw new Error('Không thể lưu tên. Vui lòng thử lại!');
      }

      await fetchGuests();
      setGuestName(fullName);
      startMusic();
      setStep(2); // Trượt sang Trang 3 (Thiệp mời chính)
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="pink-depth-bg relative min-h-screen w-full overflow-hidden">
      <audio ref={audioRef} src={bgMusic} loop preload="auto" />

      {/* Nút bật/tắt nhạc góc phải trên */}
      <button
        onClick={toggleMusic}
        title={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        className="fixed top-5 right-5 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/75 text-base text-pink-accent shadow-sm backdrop-blur-sm transition hover:scale-105"
      >
        {isPlaying ? <SoundOutlined /> : <MutedOutlined />}
      </button>

      {/* Thanh trượt 5 trang */}
      <div
        className="flex min-h-screen w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${step * 100}%)` }}
      >
        <div className="flex min-h-screen w-full shrink-0 items-center justify-center py-10">
          <WelcomePage onNext={() => setStep(1)} />
        </div>

        <div className="flex min-h-screen w-full shrink-0 items-center justify-center py-10">
          <GuestForm
            onSubmit={handleSaveGuest}
            onBack={() => setStep(0)}
            isLoading={isLoading}
            errorMsg={errorMsg}
            isActive={step === 1}
          />
        </div>

        <div className="flex min-h-screen w-full shrink-0 flex-col items-center justify-center px-4 py-10">
  <InvitationCard
    guestName={guestName || 'Bạn'}
    isActive={step === 2}
    onBack={() => setStep(1)}
    onNext={() => setStep(3)}
  />
</div>

        <div className="flex min-h-screen w-full shrink-0 items-center justify-center py-10">
          <MapPage onPrev={() => setStep(2)} onNext={() => setStep(4)} />
        </div>

        <div className="flex min-h-screen w-full shrink-0 items-center justify-center py-10">
  <ClosingPage
    guests={guests}
    currentGuestName={guestName}
    isActive={step === 4}
    onPrev={() => setStep(3)}
  />
</div>
      </div>

      {/* Thanh chấm tiến độ tối giản ở dưới cùng */}
      <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/60 px-3.5 py-2 backdrop-blur-sm">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step === idx ? 'w-6 bg-pink-accent' : 'w-1.5 bg-pink-200'
            }`}
          />
        ))}
      </div>
    </main>
  );
}