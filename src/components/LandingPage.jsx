import { useState, useEffect, useRef } from 'react';

function LandingPage({ onOpenLetter }) {
  const [mailPosition, setMailPosition] = useState({ x: 50, y: 50 });
  const [mailVelocity, setMailVelocity] = useState({ x: 2, y: 1.5 });
  const audioRef = useRef(null);

  // Play background music on mount and on any user interaction
  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch((error) => {
          console.log('Audio autoplay prevented:', error);
        });
      }
    };

    // Try to play immediately
    playAudio();

    // Also try to play on first user interaction
    const handleInteraction = () => {
      playAudio();
      // Remove listeners after first interaction
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);
    document.addEventListener('keydown', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  useEffect(() => {
    const animateMail = () => {
      setMailPosition((prev) => {
        let newX = prev.x + mailVelocity.x;
        let newY = prev.y + mailVelocity.y;
        let newVelX = mailVelocity.x;
        let newVelY = mailVelocity.y;

        // Bounce off edges
        if (newX <= 0 || newX >= 90) {
          newVelX = -newVelX;
          newX = newX <= 0 ? 0 : 90;
        }
        if (newY <= 0 || newY >= 85) {
          newVelY = -newVelY;
          newY = newY <= 0 ? 0 : 85;
        }

        setMailVelocity({ x: newVelX, y: newVelY });
        return { x: newX, y: newY };
      });
    };

    const interval = setInterval(animateMail, 50);
    return () => clearInterval(interval);
  }, [mailVelocity]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Background Music */}
      <audio ref={audioRef} src="/assets/sounds/romanceeeeeeeeeeeeee.mp3" loop />

      {/* Main Title */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl text-center mb-8 animate-fadeIn text-pink-100 drop-shadow-lg z-10">
        Dear Lien Liu Lancaster
      </h1>

      {/* Animated Mail Envelope */}
      <div
        className="absolute transition-all duration-75 ease-linear"
        style={{
          left: `${mailPosition.x}%`,
          top: `${mailPosition.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="text-8xl md:text-9xl animate-pulse drop-shadow-2xl">
          ✉️
        </div>
      </div>

      {/* Open Letter Button */}
      <button
        onClick={onOpenLetter}
        className="font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 z-10 animate-scaleIn"
      >
        Open Letter 💌
      </button>

      {/* Decorative hearts in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 text-4xl opacity-20 animate-pulse">💕</div>
        <div className="absolute top-20 right-20 text-5xl opacity-15 animate-pulse" style={{ animationDelay: '0.5s' }}>💖</div>
        <div className="absolute bottom-20 left-20 text-6xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>💗</div>
        <div className="absolute bottom-10 right-10 text-4xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}>💝</div>
        <div className="absolute top-1/2 left-5 text-5xl opacity-15 animate-pulse" style={{ animationDelay: '2s' }}>💓</div>
        <div className="absolute top-1/3 right-10 text-4xl opacity-20 animate-pulse" style={{ animationDelay: '2.5s' }}>💞</div>
      </div>
    </div>
  );
}

export default LandingPage;
