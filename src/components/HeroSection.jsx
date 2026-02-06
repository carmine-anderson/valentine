import { useEffect, useRef } from 'react';

const HeroSection = () => {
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
    <section className="text-center py-12 px-4 mb-12 animate-slideDown" role="banner">
      {/* Background Music */}
      <audio ref={audioRef} src="/assets/sounds/let-her-go.mp3" loop />

      <h1 className="text-4xl md:text-5xl lg:text-6xl text-red-400 mb-4 animate-pulse-custom">
        To my Lien Liu Lancaster
      </h1>
      <div className="">
        <p>
          _______________________________________________
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          Each day I continue to fall more in love with you. I am always so thankful for everything you have done for me and how you've continuously changed my life for the better. I am grateful that you have yet to give up on me and always love me like I want to be loved.
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          Your care is unmatched and you truly are one in a million.
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          I will always be able to confidently say that I have won in life just simply because I still get to call you mine.
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          I love you!
        </p>
        <p>
          _______________________________________________
        </p>
      </div>
    </section>
  );
};

export default HeroSection;

{/* <section className="text-center py-12 px-4 mb-12 animate-slideDown" role="banner">
      <h1 className="text-4xl md:text-5xl lg:text-6xl text-red-400 mb-4 animate-pulse-custom">
        To my Lien Liu Lancaster
      </h1>
      <div className="">
        <p>
          _______________________________________________
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          Each day I continue to fall more in love with you. I am always so thankful for everything you have done for me and how you've continuously changed my life for the better. I am grateful that you have yet to give up on me and always love me like I want to be loved.
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          Your care is unmatched and you truly are one in a million.
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          I will always be able to confidently say that I have won in life just simply because I still get to call you mine.
        </p>
        <p className="text-lg md:text-xl lg:text-2xl text-red-100 font-light max-w-2xl mx-auto">
          I love you!
        </p>
        <p>
          _______________________________________________
        </p>
      </div>
    </section> */}