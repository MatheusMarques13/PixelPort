import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: 'Twitter', href: profileData.socialLinks.twitter },
    { label: 'GitHub', href: profileData.socialLinks.github },
    { label: 'Dribbble', href: profileData.socialLinks.dribbble },
    { label: 'Instagram', href: profileData.socialLinks.instagram },
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-12 md:py-16 px-4 lg:px-8">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 grid grid-cols-3 grid-rows-3 gap-[1px]">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="rounded-[1px]"
                    style={{
                      backgroundColor: [0, 2, 4, 6, 8].includes(i)
                        ? '#ffd1e7'
                        : 'transparent',
                      opacity: [0, 4, 8].includes(i) ? 1 : 0.4,
                    }}
                  />
                ))}
              </div>
              <span className="font-pixel text-[10px] text-[#ffd1e7] tracking-wider">
                PXL_CRAFT
              </span>
            </div>
            <p className="font-body text-sm text-[#717171] leading-relaxed max-w-xs">
              Crafting pixel-perfect worlds and characters that bring games and brands
              to life, one pixel at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa] mb-4">
              Navigation
            </h4>
            <nav className="space-y-2">
              {['Works', 'About', 'Skills', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(`#${link.toLowerCase()}`)
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block font-body text-sm text-[#717171] hover:text-[#ffd1e7] transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#aaa] mb-4">
              Connect
            </h4>
            <div className="space-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-body text-sm text-[#717171] hover:text-[#ffd1e7] transition-colors group"
                >
                  {link.label}
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1a1a1a] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171]">
            &copy; {currentYear} Pixel_Craft. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            {/* Pixel decoration */}
            {['#ffd1e7', '#d987ff', '#f6fd87', '#88a2ff', '#78d692', '#ff965a'].map(
              (color, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-[1px]"
                  style={{ backgroundColor: color }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
