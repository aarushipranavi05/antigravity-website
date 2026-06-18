import { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import animationData from '../../public/Scene__1_.json';

export default function LottieHero() {
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (isPlaying) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    // Fallback: unlock after 15s in case animation fails to load
    const timer = setTimeout(() => {
      setIsPlaying(false);
      document.body.style.overflow = 'auto';
    }, 15000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, [isPlaying]);

  return (
    <section id="hero" className="w-screen h-screen flex items-center justify-center bg-[#02040b]">
      <div className="w-full h-full relative">
        <Lottie
          animationData={animationData}
          loop={false}
          onComplete={() => setIsPlaying(false)}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
    </section>
  );
}
