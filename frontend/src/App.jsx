import { useState, useRef } from 'react';
import { SoundOutlined, MutedOutlined } from '@ant-design/icons';
import GuestForm from './components/GuestForm';
import InvitationCard from './components/InvitationCard.jsx';
import GuestList from './components/GuestList.jsx';
import campusBg from './assets/campus-bg.jpg';
import bgMusic from './assets/bg-music.mp3';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function App() {
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;  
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

  const normalizeName = (name = '') => name.trim().replace(/\s+/g, ' ').toLowerCase();

  const fetchGuests = async () => {
  try {
    const response = await fetch(`${API_URL}/guests`);
    if (!response.ok) return;
    const result = await response.json();
    const rawGuests = result.data || [];

    const seen = new Set();
    const uniqueGuests = rawGuests.filter((guest) => {
      const key = normalizeName(guest.fullName);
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

      startMusic();
      setGuestName(fullName);
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-10"
      style={{ backgroundImage: `url(${campusBg})` }}
    >
       <audio ref={audioRef} src={bgMusic} loop preload="auto" />

       <button
        onClick={toggleMusic}
        title={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        className="fixed top-5 right-5 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-soft/70 bg-navy-royal/85 text-lg text-amber-300 shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-navy-royal"
      >
        {isPlaying ? <SoundOutlined /> : <MutedOutlined />}
      </button>

       <div className="pointer-events-none absolute inset-0 bg-navy-royal/45 backdrop-blur-[2px]" />

      <div className="relative z-10 flex w-full max-w-6xl justify-center">
        {!guestName ? (
          <GuestForm
            onSubmit={handleSaveGuest}
            isLoading={isLoading}
            errorMsg={errorMsg}
          />
        ) : (
           <div className="flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:items-start">
            <div className="hidden lg:block lg:w-72 lg:shrink-0" aria-hidden="true" />
            <InvitationCard guestName={guestName} onBack={() => setGuestName('')} />
            <GuestList guests={guests} currentGuestName={guestName} />
          </div>
        )}
      </div>
    </main>
  );
}