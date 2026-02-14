import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { submitContact } from '../api';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSubmitting(true);
    try {
      await submitContact(formData);
      setSubmitted(true);
      toast.success('Message sent! I will get back to you soon.');
      setFormData({ name: '', email: '', projectType: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error(err);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const projectTypes = [
    'Game Art Direction',
    'Sprite Animation',
    'Character Design',
    'Brand & Identity',
    'Other',
  ];

  return (
    <section id="contact" className="bg-[#111111] py-20 md:py-32 px-4 lg:px-8">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#78d692] rounded-[1px]" />
                <div className="w-2 h-2 bg-[#f6fd87] rounded-[1px]" />
                <div className="w-2 h-2 bg-[#ffd1e7] rounded-[1px]" />
              </div>
              <span className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171]">
                Get In Touch
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-pixel text-[#ffd1e7] mb-6"
              style={{ fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}
            >
              New Quest?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-lg text-[#aaa] leading-relaxed mb-8 max-w-md"
            >
              Ready to bring your pixel art vision to life? Drop me a message and
              let's create something extraordinary together.
            </motion.p>

            {/* Pixel art decoration */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="hidden lg:block"
            >
              <div className="inline-grid p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg" style={{ gridTemplateColumns: 'repeat(8, 1fr)', gap: '3px' }}>
                {/* Small pixel art envelope */}
                {generateEnvelopePixels().map((color, i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-4 rounded-[1px]"
                    style={{
                      backgroundColor: color || 'transparent',
                    }}
                    animate={{ opacity: color ? [0.5, 1, 0.5] : 0 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.05,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171] mb-2 block">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 font-body text-sm text-white placeholder:text-[#717171] focus:outline-none focus:border-[#ffd1e7]/50 transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171] mb-2 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 font-body text-sm text-white placeholder:text-[#717171] focus:outline-none focus:border-[#ffd1e7]/50 transition-colors"
                />
              </div>

              {/* Project Type */}
              <div>
                <label className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171] mb-2 block">
                  Project Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          projectType: prev.projectType === type ? '' : type,
                        }))
                      }
                      className={`font-mono text-[10px] tracking-[0.0875em] uppercase rounded-full px-4 py-1.5 border transition-colors ${
                        formData.projectType === type
                          ? 'bg-[#d987ff] text-[#151515] border-[#d987ff]'
                          : 'bg-transparent text-[#aaa] border-[#2a2a2a] hover:border-[#717171]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="font-mono text-[10px] tracking-[0.0875em] uppercase text-[#717171] mb-2 block">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 font-body text-sm text-white placeholder:text-[#717171] focus:outline-none focus:border-[#ffd1e7]/50 transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.0875em] uppercase bg-[#ffd1e7] text-[#151515] rounded-full px-8 py-3.5 hover:bg-white transition-colors disabled:opacity-50 active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Sending...
                  </>
                ) : submitted ? (
                  'Message Sent!'
                ) : (
                  <>
                    <Send size={14} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Simple envelope pixel art (1D array, displayed as inline flex)
function generateEnvelopePixels() {
  return [
    '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87',
    '#f6fd87', '', '', '#f6fd87', '#f6fd87', '', '', '#f6fd87',
    '#f6fd87', '', '', '', '', '', '', '#f6fd87',
    '#f6fd87', '#f6fd87', '', '', '', '', '#f6fd87', '#f6fd87',
    '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87', '#f6fd87',
  ];
}

export default ContactSection;
