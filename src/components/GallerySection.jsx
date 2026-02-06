import { useEffect, useRef } from 'react';

const GallerySection = () => {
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

  const images = [
    {
      src: 'assets/images/IMG_0186.JPG',
      alt: 'Special memory 1',
      delay: 'animate-delay-100'
    },
    {
      src: 'assets/images/IMG_0359.JPG',
      alt: 'Special memory 2',
      delay: 'animate-delay-200'
    },
    {
      src: 'assets/images/IMG_8197.jpeg',
      alt: 'Special memory 3',
      delay: 'animate-delay-300'
    },
    {
      src: 'assets/images/IMG_0958.JPG',
      alt: 'Special memory 4',
      delay: 'animate-delay-400'
    },
    {
      src: 'assets/images/IMG_1332.JPG',
      alt: 'Special memory 5',
      delay: 'animate-delay-500'
    },
    {
      src: 'assets/images/IMG_0239.JPG',
      alt: 'Special memory 6',
      delay: 'animate-delay-600'
    },
    {
      src: 'assets/images/IMG_9211.JPG',
      alt: 'Special memory 6',
      delay: 'animate-delay-600'
    },
    {
      src: 'assets/images/IMG_9034.JPG',
      alt: 'Special memory 6',
      delay: 'animate-delay-600'
    },
    {
      src: 'assets/images/IMG_0515.JPG',
      alt: 'Special memory 6',
      delay: 'animate-delay-600'
    },
  ];

  return (
    <section className="mb-16" aria-label="Photo gallery">
      {/* Background Music */}
      <audio ref={audioRef} src="/assets/sounds/let-her-go.mp3" loop />

      <h1 className="text-center text-3xl md:text-4xl text-red-400 mb-8">
        Some of my favorite moments of ours.
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4">
        {images.map((image, index) => (
          <div
            key={index}
            className={`relative rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-primary-pink/30 animate-fadeInUp ${image.delay}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full h-full object-cover aspect-square block"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
