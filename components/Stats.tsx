'use client';

import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

// Stats data to display
const stats = [
  { value: 10000, label: 'Developers', suffix: '+' },
  { value: 98, label: 'Satisfaction', suffix: '%' },
  { value: 500, label: 'Companies', suffix: '+' },
  { value: 45, label: 'Countries', suffix: '+' },
];

/*
  COUNTER COMPONENT:
  Demonstrates how to animate numbers from 0 to target value
  This is a common pattern for stats sections
*/
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  // useMotionValue creates a motion value that won't trigger re-renders when it changes
  // Perfect for high-frequency updates like a counting animation
  const count = useMotionValue(0);

  // useTransform creates a rounded version of the count for display
  // Math.round ensures we show whole numbers, not decimals
  const rounded = useTransform(count, (latest) => Math.round(latest));

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true }); // Only animate once when in view

  useEffect(() => {
    if (isInView) {
      /*
        animate() is the imperative animation API
        Useful when you need more control than declarative props

        Parameters:
        1. The motion value to animate
        2. Target value
        3. Options object
      */
      const controls = animate(count, value, {
        duration: 2, // Takes 2 seconds to count up
        ease: 'easeOut', // Starts fast, slows down at the end
        /*
          onUpdate callback fires on every frame
          We could use this to trigger other effects
        */
        onUpdate: (latest) => {
          // You can do something on each update if needed
          // console.log(latest);
        },
      });

      // Cleanup function to stop animation if component unmounts
      return controls.stop;
    }
  }, [count, value, isInView]);

  return (
    <div ref={ref} className="tabular-nums">
      {/*
        motion.span with useTransform
        The rounded value automatically updates as count changes
      */}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  /*
    Container variants for staggering the stat cards
    Similar to Features component, but with different timing
  */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8, // Starts smaller
      y: 30,
    },
    visible: {
      opacity: 1,
      scale: 1, // Grows to normal size
      y: 0,
      transition: {
        duration: 0.6,
        // Spring physics for bouncy effect
        type: 'spring' as const,
        // Stiffness: higher = faster oscillation
        stiffness: 100,
        // Damping: lower = more bouncy
        damping: 10,
      },
    },
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Trusted Worldwide
          </h2>
          <p className="text-xl text-purple-200">
            Join thousands of developers building amazing experiences
          </p>
        </motion.div>

        {/* Stats grid with stagger animation */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20"
              variants={itemVariants}
              /*
                whileHover with multiple properties
                Creates an engaging interactive experience
              */
              whileHover={{
                scale: 1.1,
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                borderColor: 'rgba(255, 255, 255, 0.4)',
                transition: {
                  duration: 0.3,
                  ease: 'easeOut',
                },
              }}
            >
              {/* Animated background gradient on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10 text-center">
                {/*
                  The counter component with custom number animation
                  Font size is large to make the counting effect prominent
                */}
                <motion.div
                  className="text-5xl md:text-6xl font-bold text-white mb-2"
                  /*
                    Spring animation on mount
                    type: 'spring' creates realistic physics-based motion
                  */
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                    delay: index * 0.1, // Each stat appears slightly after the previous
                  }}
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                </motion.div>

                <motion.p
                  className="text-lg text-purple-200 font-medium"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {stat.label}
                </motion.p>
              </div>

              {/*
                Decorative corner accent
                Adds visual interest with subtle animation
              */}
              <motion.div
                className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.2, // Each dot pulses at different times
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/*
          Progress bar animation example
          Shows how to animate width and other CSS properties
        */}
        <motion.div
          className="mt-20 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">
            Performance Metrics
          </h3>

          <div className="space-y-6">
            {[
              { label: 'Bundle Size', percentage: 95, color: 'bg-green-400' },
              { label: 'Performance', percentage: 98, color: 'bg-blue-400' },
              { label: 'Developer Experience', percentage: 100, color: 'bg-purple-400' },
            ].map((metric, i) => (
              <div key={i}>
                <div className="flex justify-between text-white mb-2">
                  <span>{metric.label}</span>
                  <span>{metric.percentage}%</span>
                </div>
                {/* Progress bar container */}
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  {/*
                    Animated progress bar
                    scaleX transforms from left to right (origin is left)
                  */}
                  <motion.div
                    className={`h-full ${metric.color} origin-left`}
                    initial={{ scaleX: 0 }} // Starts at 0 width
                    animate={isInView ? { scaleX: metric.percentage / 100 } : { scaleX: 0 }}
                    transition={{
                      duration: 1.5,
                      delay: 1 + i * 0.2, // Each bar fills after the previous
                      ease: 'easeOut',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
