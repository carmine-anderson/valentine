import { useEffect, useState } from 'react';

const HeartRain = ({ isActive }) => {
  const [hearts, setHearts] = useState([]);
  const HEART_COUNT = 100;
  const ANIMATION_DURATION = 8000;

  useEffect(() => {
    if (!isActive) return;

    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞'];
    const newHearts = [];

    for (let i = 0; i < HEART_COUNT; i++) {
      newHearts.push({
        id: i,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
        left: Math.random() * 100,
        size: Math.random() * 1.5 + 1,
        duration: Math.random() * 3 + 3,
        delay: Math.random() * 2,
        rotation: Math.random() * 360,
      });
    }

    setHearts(newHearts);

    const timer = setTimeout(() => {
      setHearts([]);
    }, ANIMATION_DURATION);

    return () => clearTimeout(timer);
  }, [isActive]);

  if (!isActive || hearts.length === 0) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-2xl opacity-80 animate-fall"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}rem`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            transform: `rotate(${heart.rotation}deg)`,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  );
};

export default HeartRain;
