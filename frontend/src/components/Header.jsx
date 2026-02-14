import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#151515]/95 backdrop-blur-sm border-b border-[#2a2a2a]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-8 h-8 relative">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-[1px]">
                  {[...Array(16)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="rounded-[1px]"
                      style={{
                        backgroundColor:
                          [0, 1, 4, 5, 2, 3, 8, 12, 7, 11, 13, 14].includes(i)
                            ? '#ffd1e7'
                            : 'transparent',
                        opacity: [0, 1, 4, 5].includes(i) ? 1 : 0.5,
                      }}
                      animate={{
                        opacity: [0, 1, 4, 5].includes(i)
                          ? [1, 0.6, 1]
                          : [0.5, 0.3, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.05,
                      }}
                    />
                  ))}
                </div>
              </div>
              <span className="font-pixel text-[10px] md:text-xs text-[#ffd1e7] tracking-wider group-hover:text-white transition-colors">
                PXL_CRAFT
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[#ffd1e7] hover:text-white text-sm font-body tracking-wide transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#d987ff] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="font-mono text-[10px] tracking-[0.0875em] uppercase bg-[#151515] text-white border border-[#ffd1e7] rounded-full px-5 py-2.5 hover:bg-[#ffd1e7] hover:text-[#151515] transition-colors"
              >
                Say Hello
              </a>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-[#ffd1e7] hover:text-white transition-colors p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#151515]/98 backdrop-blur-md pt-20"
          >
            <nav className="flex flex-col items-center gap-8 p-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-[#ffd1e7] hover:text-white text-lg font-body tracking-wide transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-mono text-xs tracking-[0.0875em] uppercase bg-[#ffd1e7] text-[#151515] rounded-full px-6 py-3 hover:bg-white transition-colors"
              >
                Say Hello
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
