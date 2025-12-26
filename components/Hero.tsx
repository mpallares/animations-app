'use client';

// Import motion from framer-motion - this is the core component for animations
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  // useScroll hook tracks scroll position and progress
  // scrollYProgress gives us a value between 0 and 1 based on scroll position
  const { scrollYProgress } = useScroll();

  // useTransform creates a new motion value that transforms the input value
  // Here we're transforming scroll progress (0 to 1) into different ranges for different effects

  // As you scroll down (0 to 1), the opacity decreases (1 to 0)
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // As you scroll, the content moves up (transforms in the Y axis)
  // 0px at top, -100px when scrolled halfway
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  // Scale effect - starts at 1 (normal size), scales down to 0.8 as you scroll
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Background animated circles for visual interest */}
      <motion.div
        className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        // animate prop: the target state for the animation
        animate={{
          // Creates floating effect by moving in X and Y directions
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        // transition prop: controls how the animation behaves
        transition={{
          duration: 20, // Takes 20 seconds for one complete cycle
          repeat: Infinity, // Repeats forever
          ease: "easeInOut", // Smooth acceleration and deceleration
        }}
      />

      <motion.div
        className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main content container with scroll-based animations */}
      <motion.div
        className="relative z-10 text-center px-6"
        // style prop: applies motion values from useTransform
        // These values change automatically as you scroll
        style={{ opacity, y, scale }}
      >
        {/*
          initial: starting state of the animation (before it animates in)
          animate: target state to animate to
          transition: controls the animation behavior
        */}
        <motion.h1
          className="text-6xl md:text-8xl font-bold text-white mb-6"
          initial={{
            opacity: 0, // Starts invisible
            y: 50 // Starts 50px below its final position
          }}
          animate={{
            opacity: 1, // Fades in to full opacity
            y: 0 // Moves to its natural position
          }}
          transition={{
            duration: 1, // Animation takes 1 second
            delay: 0.2, // Waits 0.2 seconds before starting
            ease: [0.6, 0.05, 0.01, 0.9] // Custom cubic-bezier easing for smooth motion
          }}
        >
          Master Framer Motion
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.4, // Starts after the h1 (staggered effect)
            ease: [0.6, 0.05, 0.01, 0.9]
          }}
        >
          Learn the most powerful animation library for React through beautiful, practical examples
        </motion.p>

        {/*
          whileHover: state when cursor hovers over the element
          whileTap: state when the element is clicked/tapped
          These are gesture animations - very useful for interactive elements
        */}
        <motion.button
          className="px-8 py-4 bg-white text-purple-900 rounded-full text-lg font-semibold"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          whileHover={{
            scale: 1.05, // Grows 5% larger on hover
            boxShadow: "0 20px 40px rgba(0,0,0,0.3)", // Adds shadow
            transition: { duration: 0.2 } // Quick response
          }}
          whileTap={{
            scale: 0.95 // Shrinks slightly when clicked (feedback)
          }}
        >
          Get Started
        </motion.button>

        {/*
          Animated scroll indicator with infinite animation
          Shows users they can scroll down
        */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
            animate={{
              y: [0, 10, 0] // Bouncing effect: 0px -> 10px -> 0px
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity, // Loops forever
              ease: "easeInOut"
            }}
          >
            {/* Inner dot that moves within the scroll indicator */}
            <motion.div
              className="w-2 h-2 bg-white rounded-full mt-2"
              animate={{
                y: [0, 12, 0] // Moves down and up inside the border
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
