import { useState, useRef, useEffect } from 'react';

const QuestionSection = ({ onYesClick }) => {
  const [noButtonPosition, setNoButtonPosition] = useState({ left: null, top: null });
  const [isMoving, setIsMoving] = useState(false);
  const noButtonRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    // Play the sound automatically when the component mounts
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.log('Audio playback failed:', error);
      });
    }
  }, []);

  const moveNoButton = () => {
    setIsMoving(true);
    
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    const buttonRect = noButtonRef.current?.getBoundingClientRect();
    if (!buttonRect) return;
    
    const buttonWidth = buttonRect.width;
    const buttonHeight = buttonRect.height;
    
    const padding = 20;
    const maxX = viewportWidth - buttonWidth - padding;
    const maxY = viewportHeight - buttonHeight - padding;
    const minX = padding;
    const minY = padding;
    
    let newX = Math.random() * (maxX - minX) + minX;
    let newY = Math.random() * (maxY - minY) + minY;
    
    const currentX = buttonRect.left;
    const currentY = buttonRect.top;
    const minDistance = 100;
    
    let attempts = 0;
    while (attempts < 10) {
      const distance = Math.sqrt(Math.pow(newX - currentX, 2) + Math.pow(newY - currentY, 2));
      if (distance >= minDistance) {
        break;
      }
      newX = Math.random() * (maxX - minX) + minX;
      newY = Math.random() * (maxY - minY) + minY;
      attempts++;
    }
    
    setNoButtonPosition({ left: newX, top: newY });
  };

  const handleNoButtonClick = (e) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleNoButtonTouch = (e) => {
    e.preventDefault();
    moveNoButton();
  };

  return (
    <section className="text-center py-12 px-4 mb-12" role="region" aria-label="Valentine's question">
      <audio ref={audioRef} src="/assets/sounds/question3_2.mp3" />
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-red-400 mb-12 animate-bounceIn">
        Will you be my Valentine? 💕
      </h2>
      <div className='w-full h-full'>
        <img src="https://media.tenor.com/_WZy7E7hoTcAAAAM/cat-smile.gif" alt="catgif" className='w-full'/>
      </div>
      
      <div className="relative flex justify-center items-center gap-8 min-h-[300px] md:min-h-[250px] flex-nowrap px-8" role="group" aria-label="Response buttons">
        <button
          onClick={onYesClick}
          className="font-poppins text-2xl md:text-3xl font-semibold py-6 px-16 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 hover:animate-wiggle active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 animate-scaleIn"
          aria-label="Yes, I will be your Valentine"
        >
          Yes! 💖
        </button>
        
        <button
          ref={noButtonRef}
          onMouseEnter={moveNoButton}
          onTouchStart={handleNoButtonTouch}
          onClick={handleNoButtonClick}
          className={`font-poppins text-lg md:text-xl font-semibold py-3 px-8 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-gray-400 to-gray-600 text-white hover:from-gray-600 hover:to-gray-800 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 animate-scaleIn ${
            isMoving ? 'fixed z-[1000]' : 'relative'
          }`}
          style={
            isMoving && noButtonPosition.left !== null
              ? { left: `${noButtonPosition.left}px`, top: `${noButtonPosition.top}px` }
              : {}
          }
          aria-label="No, I won't be your Valentine"
        >
          No 😢
        </button>
      </div>
    </section>
  );
};

export default QuestionSection;
