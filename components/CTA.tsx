'use client';

import { motion, useDragControls, useMotionValue, useTransform } from 'framer-motion';
import { useState } from 'react';

export default function CTA() {
  // State for interactive elements
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  /*
    DRAG CONTROLS
    useDragControls gives you programmatic control over drag interactions
    Useful when you want custom drag handles or complex drag behavior
  */
  const dragControls = useDragControls();

  /*
    MOTION VALUES FOR DRAG INTERACTION
    Track the x position during drag to create reactive effects
  */
  const x = useMotionValue(0);

  // Transform x position into rotation for a fun effect
  // When dragged 200px right, rotates 15 degrees
  const rotate = useTransform(x, [-200, 200], [-15, 15]);

  // Transform x into opacity - gets more transparent as you drag away
  const opacity = useTransform(x, [-200, 0, 200], [0.5, 1, 0.5]);

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main heading with typing effect simulation */}
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-white text-center mb-6"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            type: 'spring',
            stiffness: 100,
          }}
        >
          Ready to Start Animating?
        </motion.h2>

        <motion.p
          className="text-xl text-white/90 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Join the animation revolution and create stunning experiences
        </motion.p>

        {/*
          DRAGGABLE CARD DEMO
          Shows how to implement drag gestures with constraints and reactions
        */}
        <motion.div
          className="mb-12 p-8 bg-white/10 backdrop-blur-lg rounded-2xl border-2 border-white/20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-white text-center mb-6 font-medium">
            Try dragging this card! (Drag interaction demo)
          </p>

          <motion.div
            /*
              drag: enables dragging
              - true: drag in all directions
              - "x": only horizontal
              - "y": only vertical
            */
            drag
            /*
              dragConstraints: limits how far you can drag
              Can be an object with pixel values or a ref to a container element
            */
            dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
            /*
              dragElastic: how much the drag overshoots constraints
              0 = no overshoot, 1 = full overshoot (feels stretchy)
            */
            dragElastic={0.2}
            /*
              dragTransition: physics for drag movement
              bounceStiffness: how stiff the bounce back is
              bounceDamping: how much the bounce dampens
            */
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            className="p-6 bg-white rounded-xl cursor-grab active:cursor-grabbing shadow-2xl"
            // Apply motion values from drag
            style={{ x, rotate, opacity }}
            /*
              whileDrag: state while dragging
              Great for visual feedback
            */
            whileDrag={{
              scale: 1.1,
              cursor: 'grabbing',
            }}
            /*
              onDragEnd: callback when drag ends
              Useful for swipe gestures or detecting where user dropped
            */
            onDragEnd={(event, info) => {
              // info.offset: how far from start position
              // info.velocity: how fast the drag ended
              console.log('Drag ended:', info.offset, info.velocity);
            }}
          >
            <div className="text-center">
              <div className="text-4xl mb-2">🎯</div>
              <p className="text-gray-800 font-semibold">Drag me around!</p>
              <p className="text-sm text-gray-600 mt-2">
                Notice the rotation and opacity change
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/*
          EMAIL SUBSCRIPTION FORM
          Demonstrates form animations and state-based transitions
        */}
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {/*
            AnimatePresence for conditional rendering
            Shows different content based on subscription state
          */}
          {!isSubscribed ? (
            <motion.form
              className="flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setIsSubscribed(true);
              }}
              // exit: animation when this component is removed
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <motion.input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-full text-gray-900 outline-none"
                required
                /*
                  whileFocus: state when input is focused
                  Great for drawing attention to active fields
                */
                whileFocus={{
                  scale: 1.02,
                  boxShadow: '0 0 0 3px rgba(255,255,255,0.5)',
                }}
                transition={{ duration: 0.2 }}
              />

              <motion.button
                type="submit"
                className="px-8 py-4 bg-white text-purple-600 rounded-full font-bold"
                /*
                  Multiple gesture states combined
                  Each state can have different animations
                */
                whileHover={{
                  scale: 1.05,
                  backgroundColor: '#fef3c7', // yellow-100
                  transition: { duration: 0.2 },
                }}
                whileTap={{ scale: 0.95 }}
                /*
                  Tilt effect on hover using 3D transforms
                */
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                Subscribe
              </motion.button>
            </motion.form>
          ) : (
            /*
              Success message with entrance animation
              Different layout and animation from the form
            */
            <motion.div
              className="text-center p-8 bg-white/10 rounded-2xl backdrop-blur"
              initial={{ opacity: 0, scale: 0.8, rotateX: -90 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 20,
              }}
            >
              {/* Success icon with spring animation */}
              <motion.div
                className="text-6xl mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 10,
                  delay: 0.2,
                }}
              >
                ✅
              </motion.div>

              <motion.h3
                className="text-2xl font-bold text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                You&apos;re all set!
              </motion.h3>

              <motion.p
                className="text-white/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Check your inbox for the welcome email
              </motion.p>
            </motion.div>
          )}
        </motion.div>

        {/*
          FLOATING ACTION BUTTONS
          Demonstrate hover effects and micro-interactions
        */}
        <motion.div
          className="flex justify-center gap-6 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {[
            { icon: '📚', label: 'Docs', color: 'bg-blue-500' },
            { icon: '💬', label: 'Community', color: 'bg-green-500' },
            { icon: '🎨', label: 'Examples', color: 'bg-purple-500' },
          ].map((item, index) => (
            <motion.button
              key={index}
              className={`${item.color} text-white px-6 py-3 rounded-full font-semibold
                       shadow-lg flex items-center gap-2`}
              /*
                Staggered entrance with different delays
                Creates a wave effect
              */
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.7 + index * 0.1,
                type: 'spring',
                stiffness: 200,
              }}
              /*
                Complex hover animation with multiple properties
                Combines scale, rotation, and shadow
              */
              whileHover={{
                scale: 1.1,
                y: -5,
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                transition: {
                  type: 'spring',
                  stiffness: 400,
                  damping: 10,
                },
              }}
              whileTap={{
                scale: 0.95,
                y: 0,
              }}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/*
          LOADING DOTS ANIMATION
          Shows how to create infinite looping animations with stagger
        */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/70 mb-4 text-sm">Loading animation example:</p>
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-4 h-4 bg-white rounded-full"
                animate={{
                  y: [0, -20, 0], // Bounce up and down
                  opacity: [0.5, 1, 0.5], // Fade in and out
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: index * 0.15, // Each dot starts slightly after the previous
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
