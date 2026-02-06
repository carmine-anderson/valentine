import { useEffect, useRef } from 'react';

const LoveYouPage = ({ onContinue }) => {
  const audioRef = useRef(null);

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

  return (
    <section
      className="text-center py-12 px-4 animate-fadeIn flex flex-col items-center justify-center min-h-screen"
      role="region"
      aria-label="Love you page"
    >
      {/* Background Music */}
      <audio ref={audioRef} src="/assets/sounds/tristam-follow-me3.mp3" loop />

      <h1 className="text-4xl md:text-5xl lg:text-6xl text-red-400 font-light mb-8">
        This is why I love you :)
      </h1>
      
      <div className="mt-8">
        <img
          src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWlzbHF4aWUzbTRuYTB4aGljM3ZocGhnbWdlOW8wamgzMjhyOWl0ZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/pAHAgWYYjWIE9DNLcC/giphy.gif"
          alt="Happy cat"
          className="mx-auto w-64 md:w-80 lg:w-96 rounded-lg shadow-lg"
        />
      </div>
      
      <button
        onClick={onContinue}
        className="mt-12 font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 animate-scaleIn"
      >
        Continue 💕
      </button>
    </section>
  );
};

export default LoveYouPage;
