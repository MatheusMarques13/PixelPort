import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { getProjects } from '../api';

const categoryColors = {
  'Game Art': '#ffd1e7',
  'Character Design': '#d987ff',
  'World Building': '#88a2ff',
  'Animation': '#f6fd87',
  'UI Design': '#b7fbff',
  'Design System': '#ff965a',
  'Sprite Animation': '#78d692',
  'Portraits': '#ffd1e7',
  'Brand Design': '#d987ff',
  'Campaign': '#f6fd87',
  'Illustration': '#88a2ff',
  'Fine Art': '#ff84e4',
};

const WorksSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(setProjects).catch(console.error);
  }, []);

  const allCategories = ['All', ...new Set(projects.flatMap((p) => p.categories))];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="works" className="bg-[#151515] py-20 md:py-32 px-4 lg:px-8">
      <div className="max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#ffd1e7] rounded-[1px]" />
              <div className="w-2 h-2 bg-[#d987ff] rounded-[1px]" />
              <div className="w-2 h-2 bg-[#f6fd87] rounded-[1px]" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171]">
              Selected Works
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-pixel text-[#ffd1e7] mb-8"
            style={{ fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}
          >
            My Projects
          </motion.h2>

          {/* Filter tags */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`font-mono text-[10px] tracking-[0.0875em] uppercase rounded-full px-4 py-1.5 border transition-colors ${
                  activeFilter === cat
                    ? 'bg-[#ffd1e7] text-[#151515] border-[#ffd1e7]'
                    : 'bg-transparent text-[#aaa] border-[#2a2a2a] hover:border-[#717171] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  type: 'spring',
                  stiffness: 100,
                  damping: 12,
                  delay: index * 0.05,
                }}
                className="group cursor-pointer rounded-lg overflow-hidden"
                style={{ backgroundColor: project.bgColor }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ imageRendering: 'auto' }}
                    loading="lazy"
                  />
                  {/* Pixel overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-black/30 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.0875em] uppercase text-white bg-[#151515]/80 px-4 py-2 rounded-full">
                      <Eye size={14} />
                      View Project
                    </div>
                  </motion.div>
                  {/* Year badge */}
                  <div className="absolute top-3 right-3 font-mono text-[10px] tracking-[0.0875em] bg-[#151515]/70 text-white px-2.5 py-1 rounded-full">
                    {project.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3
                      className="font-body text-lg font-medium leading-tight"
                      style={{ color: project.textColor }}
                    >
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: project.textColor, opacity: 0.5 }}
                    />
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed mb-4"
                    style={{ color: project.textColor, opacity: 0.6 }}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="font-mono text-[9px] tracking-[0.0875em] uppercase rounded-full px-3 py-1 border"
                        style={{
                          borderColor: project.textColor + '30',
                          color: project.textColor,
                          opacity: 0.8,
                        }}
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default WorksSection;
