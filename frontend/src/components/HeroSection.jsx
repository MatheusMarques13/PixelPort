import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { getProfile } from '../api';

// Pixel grid decoration component
const PixelGrid = ({ className, colors, size = 6, gap = 2 }) => {
  return (
    <div
      className={`grid ${className}`}
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
        gap: `${gap}px`,
      }}
    >
      {colors.map((color, i) => (
        <motion.div
          key={i}
          className="aspect-square rounded-[1px]"
          style={{ backgroundColor: color || 'transparent' }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: color ? 1 : 0, scale: color ? 1 : 0 }}
          transition={{ delay: 0.8 + i * 0.02, duration: 0.3 }}
        />
      ))}
    </div>
  );
};

// Generate pixel art heart pattern
const heartPattern = [
  '', '#ff84e4', '#ff84e4', '', '', '#ff84e4', '#ff84e4', '',
  '#ff84e4', '#ffd1e7', '#ffd1e7', '#ff84e4', '#ff84e4', '#ffd1e7', '#ffd1e7', '#ff84e4',
  '#ff84e4', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ff84e4',
  '#ff84e4', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ff84e4',
  '', '#ff84e4', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ffd1e7', '#ff84e4', '',
  '', '', '#ff84e4', '#ffd1e7', '#ffd1e7', '#ff84e4', '', '',
  '', '', '', '#ff84e4', '#ff84e4', '', '', '',
  '', '', '', '', '', '', '', '',
];

// Generate pixel art star pattern
const starPattern = [
  '', '', '#ffe03d', '', '', '',
  '', '#ffe03d', '#f6fd87', '#ffe03d', '', '',
  '#ffe03d', '#f6fd87', '#f6fd87', '#f6fd87', '#ffe03d', '',
  '', '#ffe03d', '#f6fd87', '#ffe03d', '', '',
  '', '#ffe03d', '', '#ffe03d', '', '',
  '#ffe03d', '', '', '', '#ffe03d', '',
];

const HeroSection = () => {
  const [cursorVisible, setCursorVisible] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getProfile().then(setProfile).catch(console.error);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  const scrollToWorks = () => {
    const el = document.querySelector('#works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#151515] overflow-hidden">
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
        }}
      />

      {/* Floating pixel decorations */}
      <motion.div
        className="absolute top-[15%] left-[8%] hidden md:block"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <PixelGrid colors={heartPattern} size={8} gap={3} className="w-16 h-16" />
      </motion.div>

      <motion.div
        className="absolute top-[25%] right-[10%] hidden md:block"
        animate={{ y: [0, 12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <PixelGrid colors={starPattern} size={6} gap={3} className="w-14 h-12" />
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[12%] hidden lg:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <PixelGrid colors={starPattern} size={6} gap={2} className="w-10 h-8 opacity-60" />
      </motion.div>

      {/* Ambient pixel dots */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 md:w-1.5 md:h-1.5 rounded-[1px]"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            backgroundColor: [
              '#ffd1e7', '#d987ff', '#f6fd87', '#88a2ff', '#78d692', '#ff965a', '#b7fbff'
            ][i % 7],
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        {/* Pixel cursor icon */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 border border-[#2a2a2a] rounded-full"
        >
          <div className="w-2 h-2 bg-[#78d692] rounded-[1px] animate-pulse" />
          <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa]">
            Available for projects
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-pixel text-[#ffd1e7] leading-none mb-6"
          style={{ fontSize: 'clamp(2rem, 8vw, 5.5rem)' }}
        >
          {profile?.name || 'PIXEL_CRAFT'}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-body text-[#aaa] text-lg md:text-xl lg:text-2xl leading-relaxed mb-4 max-w-2xl mx-auto"
        >
          {profile?.tagline || 'Crafting Worlds One Pixel at a Time'}
        </motion.p>

        {/* Role with blinking cursor */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-1 mb-12"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.0875em] uppercase text-[#717171]">
            {'>'} {profile?.role || 'Pixel Art Director & Game Artist'}
          </span>
          <span
            className="inline-block w-2 h-4 bg-[#d987ff] rounded-[1px]"
            style={{ opacity: cursorVisible ? 1 : 0 }}
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToWorks}
            className="font-mono text-[10px] tracking-[0.0875em] uppercase bg-[#ffd1e7] text-[#151515] rounded-full px-8 py-3.5 hover:bg-white transition-colors active:scale-[0.98]"
          >
            View My Work
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-mono text-[10px] tracking-[0.0875em] uppercase border border-[#717171] text-[#aaa] rounded-full px-8 py-3.5 hover:border-[#ffd1e7] hover:text-[#ffd1e7] transition-colors"
          >
            Start a Project
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToWorks}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[#717171] hover:text-[#ffd1e7] transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} />
      </motion.button>
    </section>
  );
};

export default HeroSection;
