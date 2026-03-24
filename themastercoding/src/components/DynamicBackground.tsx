import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  progress: number;
  isPaused: boolean;
}

export const DynamicBackground: React.FC<Props> = ({ progress, isPaused }) => {
  const isDay = progress < 0.5;
  // subProgress goes from 0 to 1 for each half cycle
  const subProgress = (progress % 0.5) / 0.5;

  // Background colors
  const skyColor = isDay 
    ? 'linear-gradient(to bottom, #9ca3af, #e5e7eb)' 
    : 'linear-gradient(to bottom, #1f2937, #111827)';

  // Arc path calculation
  const getPos = (p: number) => {
    const x = `${p * 100}vw`;
    const yOffset = -80 * (1 - Math.pow((p - 0.5) * 2, 2));
    const y = `${yOffset}vh`;
    return { x, y };
  };

  const sunPos = getPos(isDay ? subProgress : 1);
  const moonPos = getPos(!isDay ? subProgress : 1);

  // Static stars
  const stars = useMemo(() => [...Array(100)].map(() => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    opacity: Math.random() * 0.5 + 0.1,
  })), []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden transition-colors duration-1000" style={{ background: skyColor }}>
      <AnimatePresence>
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            {/* Stars (Static) */}
            <div className={`absolute inset-0 transition-opacity duration-1000 ${isDay ? 'opacity-0' : 'opacity-100'}`}>
              {stars.map((star, i) => (
                <div
                  key={i}
                  className="absolute bg-white rounded-full"
                  style={{
                    width: '1px',
                    height: '1px',
                    top: star.top,
                    left: star.left,
                    opacity: star.opacity,
                  }}
                />
              ))}
            </div>

            {/* Sun */}
            <AnimatePresence>
              {isDay && (
                <motion.div
                  key="sun"
                  initial={{ opacity: 0, x: '0vw', y: '0vh' }}
                  animate={{ 
                    opacity: 1, 
                    x: sunPos.x, 
                    y: sunPos.y 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.5 },
                    x: { duration: isPaused ? 0 : 0.5, ease: "linear" },
                    y: { duration: isPaused ? 0 : 0.5, ease: "linear" }
                  }}
                  className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-yellow-400 shadow-[0_0_40px_#FBBF24]"
                />
              )}
            </AnimatePresence>

            {/* Moon */}
            <AnimatePresence>
              {!isDay && (
                <motion.div
                  key="moon"
                  initial={{ opacity: 0, x: '0vw', y: '0vh' }}
                  animate={{ 
                    opacity: 1, 
                    x: moonPos.x, 
                    y: moonPos.y 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.5 },
                    x: { duration: isPaused ? 0 : 0.5, ease: "linear" },
                    y: { duration: isPaused ? 0 : 0.5, ease: "linear" }
                  }}
                  className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-gray-200 shadow-[0_0_40px_#E5E7EB]"
                />
              )}
            </AnimatePresence>
          </motion.div>
      </AnimatePresence>
    </div>
  );
};
