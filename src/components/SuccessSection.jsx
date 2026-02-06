import { useEffect, useRef } from 'react';

const SuccessSection = ({ onContinue }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    // Play the sound automatically when the component mounts
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.log('Audio playback failed:', error);
      });
    }
  }, []);

  return (
    <section
      className="text-center py-12 px-4 animate-zoomIn"
      role="region"
      aria-label="Success message"
      aria-live="polite"
    >
      <audio ref={audioRef} src="/assets/sounds/happy-happy-happy-cat.mp3" />
      
      <h2 className="text-4xl md:text-5xl lg:text-6xl text-red-400 mb-6 animate-bounceIn">
        🎉 Correct Answer! 💕
      </h2>
      <div>
        <img src="https://media.tenor.com/VGWpu8FH82AAAAAM/happy-cat-yippee-cat.gif" alt="happy cat" className="mx-auto w-64 md:w-80 lg:w-96" />
      </div>
      <p className="text-xl md:text-2xl lg:text-3xl text-red-100 font-light mb-8">
        I love you and cant wait to celebrate with you! ❤️
      </p>
      
      <button
        onClick={onContinue}
        className="mt-8 font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 animate-scaleIn"
      >
        Continue 💕
      </button>
    </section>
  );
};

export default SuccessSection;
