'use client';

import React, { useMemo } from 'react';

const FinancialBackground: React.FC = () => {
  // Use useMemo to generate random values ONCE.
  // This prevents the elements from jumping/resetting their random properties
  // every time the parent component re-renders (e.g. on mouse move).
  
  const bars = useMemo(() => {
    return [...Array(15)].map((_, i) => ({
      id: i,
      height: Math.random() * 40 + 20, // 20% to 60%
      // Slowed down animation duration for ASMR feel (4s to 8s)
      duration: Math.random() * 4 + 4, 
      delay: Math.random() * 2
    }));
  }, []);

  const candles = useMemo(() => {
    return [...Array(12)].map((_, i) => ({
      id: i,
      isGreen: Math.random() > 0.4,
      left: Math.random() * 100,
      // Slowed down float duration (20s to 35s)
      duration: Math.random() * 15 + 20, 
      delay: Math.random() * -20,
      size: Math.random() * 0.8 + 0.5
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-slate-950 overflow-hidden pointer-events-none">
        
        {/* Animated 3D Grid Floor - Increased Opacity */}
        <div className="absolute inset-0 opacity-40" style={{ perspective: '1000px' }}>
          <div className="absolute inset-0 bottom-[-50%] bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:50px_50px] perspective-grid [mask-image:linear-gradient(to_bottom,transparent,black)]"></div>
        </div>

        {/* Ambient Glow Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] rounded-full bg-emerald-950/40 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] rounded-full bg-slate-900/60 blur-[120px]" />

        {/* Isometric 3D Bars - Increased Visibility & Stable Animation */}
        <div className="absolute inset-0 flex items-end justify-center opacity-60" style={{ transform: 'rotateX(45deg) scale(1.5)' }}>
            <div className="flex gap-4 items-end h-[60vh] w-[120vw] justify-center flex-wrap">
                {bars.map((bar) => (
                    <div 
                        key={`bar-${bar.id}`} 
                        className="w-8 md:w-16 bg-gradient-to-t from-emerald-900/40 to-emerald-500/40 border-t border-emerald-400/50 backdrop-blur-sm"
                        style={{
                            height: `${bar.height}%`,
                            animation: `bar-pulse ${bar.duration}s ease-in-out infinite alternate`,
                            animationDelay: `${bar.delay}s`
                        }}
                    >
                        {/* Fake 3D side - Increased visibility */}
                        <div className="absolute top-0 right-[-5px] h-full w-[5px] bg-emerald-600/30 origin-left skew-y-[-45deg]"></div>
                    </div>
                ))}
            </div>
        </div>

        {/* Floating Candlesticks - Increased Visibility & Stable Animation */}
        <div className="absolute inset-0 overflow-hidden">
           {candles.map((candle) => {
               // Increased opacity values
               const colorClass = candle.isGreen ? 'bg-emerald-500/30 border-emerald-400/40' : 'bg-slate-500/30 border-slate-400/40';
               const wickColor = candle.isGreen ? 'bg-emerald-400/40' : 'bg-slate-400/40';

               return (
                <div 
                    key={`candle-${candle.id}`}
                    className={`absolute flex flex-col items-center justify-center opacity-0`}
                    style={{
                        left: `${candle.left}%`,
                        animation: `candle-float ${candle.duration}s linear infinite`,
                        animationDelay: `${candle.delay}s`,
                        transform: `scale(${candle.size})`
                    }}
                >
                    {/* Top Wick */}
                    <div className={`w-[2px] h-8 ${wickColor}`}></div>
                    {/* Body */}
                    <div className={`w-4 h-12 border ${colorClass} backdrop-blur-sm shadow-lg`}></div>
                    {/* Bottom Wick */}
                    <div className={`w-[2px] h-8 ${wickColor}`}></div>
                </div>
               );
           })}
        </div>
    </div>
  );
};

export default React.memo(FinancialBackground);