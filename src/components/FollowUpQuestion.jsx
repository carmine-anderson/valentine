import { useEffect, useRef } from 'react';

const FollowUpQuestion = ({ onAnswerClick }) => {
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
      className="text-center py-12 px-4 animate-fadeIn"
      role="region"
      aria-label="Follow-up question"
    >
      {/* Background Music */}
      <audio ref={audioRef} src="/assets/sounds/angrycat.mp3" loop />

      <h2 className="text-3xl md:text-4xl lg:text-5xl text-red-400 mb-8 font-light max-w-3xl mx-auto">
        Was there a part of you that wanted to say no?
      </h2>
      
      <div className="my-8">
        <img
          src="https://media.giphy.com/media/VbnUQpnihPSIgIXuZv/giphy.gif"
          alt="Smart cat thinking"
          className="mx-auto w-64 md:w-80 lg:w-96 rounded-lg shadow-lg"
        />
      </div>
      
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8">
        <button
          onClick={() => onAnswerClick('yes')}
          className="font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-red-500 to-red-700 text-white hover:scale-110 hover:shadow-2xl hover:shadow-red-600/40 active:scale-95 focus:outline-red-500 focus:outline-offset-4 focus:outline-2"
        >
          Yes
        </button>
        
        <button
          onClick={() => onAnswerClick('no')}
          className="font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2"
        >
          No
        </button>
      </div>
    </section>
  );
};

export default FollowUpQuestion;
