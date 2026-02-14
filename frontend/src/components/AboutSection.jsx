import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Calendar, Award } from 'lucide-react';
import { getProfile, getTestimonials } from '../api';

const StatCard = ({ value, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-5 text-center group hover:border-[#ffd1e7]/30 transition-colors"
  >
    <div className="font-pixel text-xl md:text-2xl text-[#ffd1e7] mb-2">{value}</div>
    <div className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171]">
      {label}
    </div>
  </motion.div>
);

const AboutSection = () => {
  const [profile, setProfile] = useState(null);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    getProfile().then(setProfile).catch(console.error);
    getTestimonials().then(setTestimonials).catch(console.error);
  }, []);

  if (!profile) return null;

  return (
    <section id="about" className="bg-[#111111] py-20 md:py-32 px-4 lg:px-8">
      <div className="max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#88a2ff] rounded-[1px]" />
              <div className="w-2 h-2 bg-[#b7fbff] rounded-[1px]" />
              <div className="w-2 h-2 bg-[#78d692] rounded-[1px]" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171]">
              About Me
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-pixel text-[#ffd1e7]"
            style={{ fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}
          >
            The Artist
          </motion.h2>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left - Pixel art avatar area */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md rounded-lg overflow-hidden bg-[#1a1a1a] border border-[#2a2a2a]">
              {/* Pixel art self-portrait using CSS grid */}
              <div className="absolute inset-0 p-6 flex items-center justify-center">
                <div className="w-full max-w-[280px] grid grid-cols-12 gap-[3px]">
                  {/* Row by row pixel art character */}
                  {generatePixelCharacter().map((color, i) => (
                    <motion.div
                      key={i}
                      className="aspect-square rounded-[1px]"
                      style={{ backgroundColor: color || 'transparent' }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: color ? 1 : 0, scale: color ? 1 : 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.003, duration: 0.2 }}
                    />
                  ))}
                </div>
              </div>
              {/* Corner decorations */}
              <div className="absolute top-3 left-3 flex gap-1">
                <div className="w-2 h-2 bg-[#d987ff] rounded-[1px]" />
                <div className="w-2 h-2 bg-[#ffd1e7] rounded-[1px]" />
              </div>
              <div className="absolute bottom-3 right-3 font-mono text-[9px] text-[#717171]">
                self_portrait.pxl
              </div>
            </div>
          </motion.div>

          {/* Right - Bio */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-lg md:text-xl text-[#ccc] leading-relaxed mb-6"
            >
              {profileData.bio}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-body text-base text-[#aaa] leading-relaxed mb-8"
            >
              {profileData.longBio}
            </motion.p>

            {/* Info chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full">
                <MapPin size={13} className="text-[#88a2ff]" />
                <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa]">
                  {profileData.location}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full">
                <Mail size={13} className="text-[#d987ff]" />
                <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa]">
                  {profileData.email}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full">
                <Calendar size={13} className="text-[#f6fd87]" />
                <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa]">
                  Since 2017
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full">
                <Award size={13} className="text-[#78d692]" />
                <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa]">
                  12 Awards
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          <StatCard value={profileData.stats.projectsCompleted + '+'} label="Projects Done" delay={0.1} />
          <StatCard value={profileData.stats.clientsWorldwide} label="Clients" delay={0.15} />
          <StatCard value={profileData.stats.yearsExperience} label="Years Exp" delay={0.2} />
          <StatCard value={profileData.stats.awardsWon} label="Awards" delay={0.25} />
        </div>

        {/* Testimonials */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-pixel text-sm md:text-base text-[#d987ff] mb-8"
          >
            What They Say
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 hover:border-[#d987ff]/30 transition-colors"
              >
                <p className="font-body text-sm text-[#aaa] leading-relaxed mb-5">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center">
                    <span className="font-mono text-[9px] text-[#ffd1e7]">{t.avatar}</span>
                  </div>
                  <div>
                    <div className="font-body text-sm text-white">{t.name}</div>
                    <div className="font-mono text-[9px] tracking-[0.0875em] uppercase text-[#717171]">
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Generate a simple pixel art character (12x16 grid)
function generatePixelCharacter() {
  const _ = '';
  const B = '#151515'; // outline
  const S = '#ffd1e7'; // skin
  const H = '#d987ff'; // hair/hat
  const E = '#88a2ff'; // eyes
  const T = '#78d692'; // shirt
  const P = '#1f47e6'; // pants

  return [
    // Row 1 - hat top
    _, _, _, _, H, H, H, H, _, _, _, _,
    // Row 2 - hat
    _, _, _, H, H, H, H, H, H, _, _, _,
    // Row 3 - hat brim
    _, _, H, H, H, H, H, H, H, H, _, _,
    // Row 4 - face top
    _, _, _, S, S, S, S, S, S, _, _, _,
    // Row 5 - face with eyes
    _, _, S, S, E, S, S, E, S, S, _, _,
    // Row 6 - face
    _, _, S, S, S, S, S, S, S, S, _, _,
    // Row 7 - face mouth
    _, _, _, S, S, B, B, S, S, _, _, _,
    // Row 8 - neck
    _, _, _, _, S, S, S, S, _, _, _, _,
    // Row 9 - shoulders
    _, _, T, T, T, T, T, T, T, T, _, _,
    // Row 10 - body
    _, T, T, T, T, T, T, T, T, T, T, _,
    // Row 11 - body
    _, T, T, S, T, T, T, T, S, T, T, _,
    // Row 12 - body lower
    _, _, T, S, T, T, T, T, S, T, _, _,
    // Row 13 - waist
    _, _, _, _, P, P, P, P, _, _, _, _,
    // Row 14 - legs
    _, _, _, P, P, _, _, P, P, _, _, _,
    // Row 15 - legs lower
    _, _, _, P, P, _, _, P, P, _, _, _,
    // Row 16 - feet
    _, _, P, P, P, _, _, P, P, P, _, _,
  ];
}

export default AboutSection;
