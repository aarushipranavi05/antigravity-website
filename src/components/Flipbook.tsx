import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

export default function Flipbook() {
  const [currentLeaf, setCurrentLeaf] = useState(0);
  
  // 6 pages = 3 leaves. 
  // Leaf index 0: pages 1 & 2
  // Leaf index 1: pages 3 & 4
  // Leaf index 2: pages 5 & 6
  const leaves = [
    { front: 1, back: 2 },
    { front: 3, back: 4 },
    { front: 5, back: 6 },
  ];

  const next = () => {
    if (currentLeaf < leaves.length) {
      setCurrentLeaf((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (currentLeaf > 0) {
      setCurrentLeaf((prev) => prev - 1);
    }
  };

  return (
    <motion.section
      id="flipbook"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="w-full bg-[#02040b] py-[100px] overflow-hidden"
    >
      <h2 className="text-white text-[11px] tracking-[0.3em] uppercase text-center mb-12">
        CHECK US OUT
      </h2>
      
      <div className="w-full max-w-[900px] mx-auto aspect-[1.5] relative flex items-center justify-center">
        {/* Book back cover background */}
        <div className="absolute inset-0 bg-[#0d1117] rounded-sm shadow-[0_28px_112px_rgba(0,0,0,0.6)]" />
        
        {/* Leaves container with 3D perspective */}
        <div className="absolute inset-0" style={{ perspective: '2000px' }}>
          {leaves.map((leaf, index) => {
            const isFlipped = currentLeaf > index;
            return (
              <div 
                key={index}
                className="absolute top-0 right-0 w-1/2 h-full"
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1.000)',
                  transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                  zIndex: isFlipped ? index : leaves.length - index,
                }}
              >
                {/* Front Face (Right side of spread) */}
                <div 
                  className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 border-l border-[rgba(255,255,255,0.03)]"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    background: '#0d1117',
                    boxShadow: 'inset 8px 0 16px rgba(0,0,0,0.4)',
                  }}
                >
                  <div className="flex-1 flex items-center justify-center text-center text-white/50 text-[13px] leading-relaxed max-w-[80%]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </div>
                  <div className="text-white font-bold text-xs font-serif small-caps uppercase tracking-widest mt-4">
                    Page {leaf.front}
                  </div>
                </div>
                
                {/* Back Face (Left side of spread) */}
                <div 
                  className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 border-r border-[rgba(255,255,255,0.03)]"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    background: '#0d1117',
                    transform: 'rotateY(180deg)',
                    boxShadow: 'inset -8px 0 16px rgba(0,0,0,0.4)',
                  }}
                >
                  <div className="flex-1 flex items-center justify-center text-center text-white/50 text-[13px] leading-relaxed max-w-[80%]">
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </div>
                  <div className="text-white font-bold text-xs font-serif small-caps uppercase tracking-widest mt-4">
                    Page {leaf.back}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Flip Controls */}
        <button 
          onClick={prev} 
          disabled={currentLeaf === 0}
          className="absolute -left-16 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] transition-colors hover:bg-[rgba(255,255,255,0.16)] disabled:opacity-30 disabled:hover:bg-[rgba(255,255,255,0.08)]"
        >
          <ChevronLeftIcon className="h-5 w-5 text-white" />
        </button>
        <button 
          onClick={next} 
          disabled={currentLeaf === leaves.length}
          className="absolute -right-16 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] transition-colors hover:bg-[rgba(255,255,255,0.16)] disabled:opacity-30 disabled:hover:bg-[rgba(255,255,255,0.08)]"
        >
          <ChevronRightIcon className="h-5 w-5 text-white" />
        </button>
      </div>
    </motion.section>
  );
}
