'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

// Sample feature data
const features = [
  {
    title: 'Smooth Animations',
    description: 'Create buttery-smooth 60fps animations with spring physics',
    icon: '🎨',
  },
  {
    title: 'Gesture Support',
    description: 'Built-in hover, tap, drag, and pan gesture recognizers',
    icon: '👆',
  },
  {
    title: 'Layout Animations',
    description: 'Automatically animate layout changes with layoutId',
    icon: '📐',
  },
  {
    title: 'Scroll Animations',
    description: 'Trigger animations based on scroll position and velocity',
    icon: '📜',
  },
  {
    title: 'Server Components',
    description: 'Works seamlessly with Next.js and React Server Components',
    icon: '⚡',
  },
  {
    title: 'TypeScript',
    description: 'Fully typed API for better developer experience',
    icon: '🔷',
  },
];

export default function Features() {
  // useRef creates a reference to the DOM element
  // We'll use this to detect when the section is in view
  const ref = useRef(null);

  // useInView hook returns true when the element enters the viewport
  // once: true means it only triggers once (won't re-trigger when scrolling back up)
  const isInView = useInView(ref, { once: true, amount: 0.2 }); // Triggers when 20% is visible

  /*
    STAGGER ANIMATIONS PATTERN:
    Parent container defines when to start (delayChildren) and
    how much time between each child animation (staggerChildren)
  */
  const containerVariants = {
    // hidden: state before animation
    hidden: { opacity: 0 },
    // visible: target state
    visible: {
      opacity: 1,
      transition: {
        // delayChildren: wait this long before starting child animations
        delayChildren: 0.3,
        // staggerChildren: delay between each child's animation start
        // Creates the "one after another" effect
        staggerChildren: 0.2,
      },
    },
  };

  /*
    CHILD VARIANTS:
    Each child uses these variants automatically when parent animates
    The parent's "visible" state triggers all children's "visible" state
  */
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20, // Starts 20px below
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.48, 0.15, 0.25, 0.96] as [number, number, number, number], // Custom easing curve
      },
    },
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header with separate animation */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          // animate prop can be conditional based on isInView
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create world-class animations
          </p>
        </motion.div>

        {/*
          Grid container with stagger animation
          ref={ref}: attaches the reference for useInView
          variants: defines the animation states
          initial: starting state (uses "hidden" from containerVariants)
          animate: target state (switches to "visible" when in view)
        */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Each feature card is a motion.div that inherits parent's variants */}
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200"
              // variants: child uses these animation states
              // The parent controls WHEN these animate (via stagger)
              variants={itemVariants}
              /*
                whileHover: creates interactive hover states
                You can animate any CSS property or transform
              */
              whileHover={{
                scale: 1.05, // Scales up 5%
                // Rotate slightly for a playful effect
                rotate: [0, 1, -1, 0], // Wiggle animation
                // Change border color on hover
                borderColor: 'rgb(147, 51, 234)', // purple-600
                transition: {
                  duration: 0.3,
                  // rotate has its own transition for the wiggle
                  rotate: {
                    duration: 0.5,
                  },
                },
              }}
              // Custom hover effect using className won't work, so we use motion values
              style={{ cursor: 'pointer' }}
            >
              {/* Icon with its own animation */}
              <motion.div
                className="text-5xl mb-4"
                // Inherits parent's variants, but can also have local whileHover
                whileHover={{
                  scale: 1.2,
                  rotate: 360, // Full rotation on hover
                  transition: { duration: 0.6 },
                }}
              >
                {feature.icon}
              </motion.div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/*
          Additional demonstration: Staggered list with different direction
          This shows items coming in from the left instead of from bottom
        */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Developers Love It
          </h3>

          <motion.div
            className="max-w-3xl mx-auto space-y-6"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15, // Faster stagger
                },
              },
            }}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {[
              'Declarative API that feels natural in React',
              'Hardware-accelerated animations for smooth performance',
              'Automatic cleanup prevents memory leaks',
              'Works with CSS variables and SVG',
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 p-6 bg-purple-50 rounded-xl"
                variants={{
                  hidden: { opacity: 0, x: -50 }, // Comes from the left
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.5 },
                  },
                }}
                whileHover={{
                  x: 10, // Slides right on hover
                  backgroundColor: 'rgb(243, 232, 255)', // Lighter purple
                  transition: { duration: 0.2 },
                }}
              >
                <motion.div
                  className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold"
                  // Pulse animation on hover
                  whileHover={{
                    scale: [1, 1.2, 1],
                    transition: {
                      duration: 0.4,
                      repeat: Infinity,
                    },
                  }}
                >
                  ✓
                </motion.div>
                <p className="text-gray-800 text-lg">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
