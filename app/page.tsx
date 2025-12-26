'use client';

/*
  MAIN PAGE COMPONENT
  This brings together all the animated sections we created
  Demonstrates page-level animations and layout transitions
*/

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';

export default function Home() {
  /*
    PAGE TRANSITION VARIANTS
    These can be used when navigating between pages
    In a multi-page app, you'd wrap this in AnimatePresence
  */
  const pageVariants = {
    initial: {
      opacity: 0,
      // Start slightly scaled down
      scale: 0.98,
    },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    /*
      motion.main wraps the entire page
      This creates a smooth fade-in effect on page load
    */
    <motion.main
      className="min-h-screen"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/*
        Each section is a separate component with its own animations
        They're stacked vertically to create a scrolling experience

        KEY CONCEPTS DEMONSTRATED:

        1. HERO SECTION (Hero.tsx):
           - useScroll and useTransform for scroll-based animations
           - Parallax effects (opacity, y-position, scale)
           - Background floating animations
           - Gesture animations (whileHover, whileTap)
           - Infinite animations for scroll indicator

        2. FEATURES SECTION (Features.tsx):
           - useInView to trigger animations when scrolling into view
           - Stagger animations (parent-child variant pattern)
           - Grid layout with animated children
           - Interactive hover states on cards
           - Multiple stagger groups with different directions

        3. STATS SECTION (Stats.tsx):
           - Custom counter animation using useMotionValue
           - animate() imperative API
           - useTransform for derived values
           - Spring physics for bouncy entrance
           - Progress bar animations with scaleX
           - Pulse animations for decorative elements

        4. TESTIMONIALS SECTION (Testimonials.tsx):
           - AnimatePresence for exit animations
           - Carousel with directional animations
           - Custom variants with parameters
           - layoutId for smooth transitions between states
           - Auto-advancing with onAnimationComplete
           - Drag gestures (drag, dragConstraints, dragElastic)

        5. CTA SECTION (CTA.tsx):
           - Drag interactions with constraints
           - useMotionValue and useTransform for reactive effects
           - Form animations with state changes
           - whileFocus for input fields
           - Complex gesture combinations
           - Conditional rendering with AnimatePresence
           - Loading indicators and micro-interactions
      */}

      <Hero />
      <Features />
      <Stats />
      <Testimonials />
      <CTA />

      {/*
        FOOTER SECTION
        Simple footer with animation demonstration
      */}
      <motion.footer
        className="bg-gray-900 text-white py-12 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Footer column 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-4">Framer Motion</h3>
              <p className="text-gray-400">
                The most powerful animation library for React
              </p>
            </motion.div>

            {/* Footer column 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                {['Documentation', 'Examples', 'Community', 'GitHub'].map((link) => (
                  <motion.li
                    key={link}
                    whileHover={{ x: 5, color: '#fff' }}
                    transition={{ duration: 0.2 }}
                    className="cursor-pointer"
                  >
                    {link}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Footer column 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-xl font-bold mb-4">Connect</h3>
              <div className="flex gap-4">
                {['🐦', '💼', '📺'].map((icon, i) => (
                  <motion.button
                    key={i}
                    className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-2xl"
                    whileHover={{
                      scale: 1.2,
                      backgroundColor: '#4f46e5', // indigo-600
                      rotate: 360,
                    }}
                    whileTap={{ scale: 0.9 }}
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 17,
                    }}
                  >
                    {icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Copyright section with divider */}
          <motion.div
            className="pt-8 border-t border-gray-800 text-center text-gray-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p>Built with Framer Motion + Next.js</p>
            <motion.p
              className="mt-2 text-sm"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Scroll up to see more animations
            </motion.p>
          </motion.div>
        </div>
      </motion.footer>
    </motion.main>
  );
}
