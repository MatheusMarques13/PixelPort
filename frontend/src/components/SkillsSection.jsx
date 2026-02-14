import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSkills, getServices } from '../api';

const SkillBar = ({ skill, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group"
  >
    <div className="flex items-center justify-between mb-2">
      <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#ccc]">
        {skill.name}
      </span>
      <span className="font-pixel text-[10px] text-[#717171] group-hover:text-[#ffd1e7] transition-colors">
        {skill.level}
      </span>
    </div>
    <div className="h-2 bg-[#1a1a1a] rounded-[2px] overflow-hidden border border-[#2a2a2a]">
      <motion.div
        className="h-full rounded-[1px]"
        style={{
          background:
            skill.category === 'Core'
              ? '#ffd1e7'
              : skill.category === 'Tools'
              ? '#d987ff'
              : '#88a2ff',
        }}
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2, duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  </motion.div>
);

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [skills, setSkills] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    getSkills().then(setSkills).catch(console.error);
    getServices().then(setServices).catch(console.error);
  }, []);

  const categories = ['All', 'Core', 'Tools', 'Design'];

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const categoryColors = {
    All: '#ffd1e7',
    Core: '#ffd1e7',
    Tools: '#d987ff',
    Design: '#88a2ff',
  };

  return (
    <section id="skills" className="bg-[#151515] py-20 md:py-32 px-4 lg:px-8">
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
              <div className="w-2 h-2 bg-[#f6fd87] rounded-[1px]" />
              <div className="w-2 h-2 bg-[#ff965a] rounded-[1px]" />
              <div className="w-2 h-2 bg-[#d987ff] rounded-[1px]" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171]">
              Skills & Services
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
            Power Stats
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left - Skills */}
          <div>
            {/* Category filters */}
            <div className="flex gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="font-mono text-[10px] tracking-[0.0875em] uppercase rounded-full px-4 py-1.5 border transition-colors"
                  style={{
                    backgroundColor:
                      activeCategory === cat ? categoryColors[cat] : 'transparent',
                    color: activeCategory === cat ? '#151515' : '#aaa',
                    borderColor:
                      activeCategory === cat ? categoryColors[cat] : '#2a2a2a',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Skill bars */}
            <div className="space-y-5">
              {filteredSkills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} delay={i * 0.05} />
              ))}
            </div>
          </div>

          {/* Right - Services */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-pixel text-sm md:text-base text-[#f6fd87] mb-8"
            >
              Services
            </motion.h3>
            <div className="space-y-4">
              {services.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="group p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg hover:border-opacity-50 transition-colors cursor-pointer"
                  style={{ '--hover-color': service.color }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = service.color + '50';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#2a2a2a';
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-3 h-3 rounded-[2px] mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: service.color }}
                    />
                    <div>
                      <h4 className="font-body text-base text-white mb-1.5 group-hover:text-opacity-100">
                        {service.title}
                      </h4>
                      <p className="font-body text-sm text-[#717171] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
