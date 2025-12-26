'use client';

import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useState } from 'react';

// Testimonial data
const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Frontend Developer',
    company: 'TechCorp',
    text: 'Framer Motion transformed how we build animations. The API is intuitive and the results are stunning.',
    avatar: '👩‍💻',
  },
  {
    name: 'Marcus Johnson',
    role: 'Creative Director',
    company: 'DesignStudio',
    text: 'Finally, an animation library that designers and developers can both love. The spring physics feel incredibly natural.',
    avatar: '👨‍🎨',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Product Manager',
    company: 'StartupXYZ',
    text: 'Our conversion rate improved by 40% after adding Framer Motion animations to our landing page. Game changer!',
    avatar: '👩‍💼',
  },
  {
    name: 'Alex Kim',
    role: 'Full Stack Engineer',
    company: 'WebAgency',
    text: 'The best part? Animations that would take hours in vanilla CSS take minutes with Framer Motion.',
    avatar: '👨‍💻',
  },
];

export default function Testimonials() {
  // State to track current testimonial index
  const [current, setCurrent] = useState(0);

  // Direction for exit animation (1 = right, -1 = left)
  const [direction, setDirection] = useState(0);

  /*
    CAROUSEL NAVIGATION FUNCTIONS
    These handle moving between testimonials and setting the animation direction
  */
  const next = () => {
    setDirection(1); // Exiting to left, entering from right
    setCurrent((prev) => (prev + 1) % testimonials.length); // Loop back to 0 after last item
  };

  const prev = () => {
    setDirection(-1); // Exiting to right, entering from left
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length); // Loop to end if at 0
  };

  /*
    VARIANT PATTERN FOR CAROUSEL
    This creates the slide-in/slide-out effect based on direction
  */
  const variants = {
    // enter: where the incoming item starts (off-screen)
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000, // Start from right or left
      opacity: 0,
    }),
    // center: the final position (on-screen)
    center: {
      x: 0,
      opacity: 1,
    },
    // exit: where the outgoing item goes (off-screen)
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000, // Exit to left or right
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            What Developers Say
          </h2>
          <p className="text-xl text-gray-600">
            Real feedback from real developers
          </p>
        </motion.div>

        {/* Carousel container */}
        <div className="relative">
          {/*
            AnimatePresence enables exit animations
            - mode="wait": wait for exit animation to finish before entering next item
            - initial={false}: don't animate on first mount
            - custom: pass the direction value to variants
          */}
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            {/*
              The key prop is CRUCIAL for AnimatePresence
              When key changes, AnimatePresence knows to animate out the old component
              and animate in the new one
            */}
            <motion.div
              key={current} // Changes when testimonial changes
              custom={direction} // Pass direction to variants
              variants={variants}
              initial="enter" // Start in enter position
              animate="center" // Animate to center position
              exit="exit" // When removed, animate to exit position
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="bg-white rounded-3xl p-12 shadow-xl"
            >
              {/* Avatar with scale animation */}
              <motion.div
                className="text-6xl mb-6 text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 10,
                  delay: 0.2,
                }}
              >
                {testimonials[current].avatar}
              </motion.div>

              {/* Testimonial text */}
              <motion.p
                className="text-2xl text-gray-700 text-center mb-8 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                &quot;{testimonials[current].text}&quot;
              </motion.p>

              {/* Author info */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-xl font-semibold text-gray-900">
                  {testimonials[current].name}
                </p>
                <p className="text-gray-600">
                  {testimonials[current].role} at {testimonials[current].company}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/*
            NAVIGATION BUTTONS
            Positioned absolutely on the sides
            Include gesture animations for better UX
          */}
          <motion.button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-16
                     w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center
                     text-2xl hover:bg-purple-600 hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }} // Shrinks when clicked
            aria-label="Previous testimonial"
          >
            ←
          </motion.button>

          <motion.button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-16
                     w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center
                     text-2xl hover:bg-purple-600 hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next testimonial"
          >
            →
          </motion.button>
        </div>

        {/*
          PAGINATION DOTS
          Shows which testimonial is currently active
          Each dot is clickable
        */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > current ? 1 : -1);
                setCurrent(index);
              }}
              className="relative"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to testimonial ${index + 1}`}
            >
              {/* Inactive dot */}
              <div className="w-3 h-3 rounded-full bg-gray-300" />

              {/*
                Active dot indicator
                AnimatePresence + layoutId creates smooth transitions between dots
              */}
              {current === index && (
                <motion.div
                  layoutId="activeTestimonial" // Magic! This creates morphing animation
                  className="absolute inset-0 rounded-full bg-purple-600"
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/*
          ADDITIONAL DEMO: Auto-play indicator
          Shows a visual timer for auto-advancing
        */}
        <motion.div className="mt-12 max-w-md mx-auto">
          <p className="text-center text-sm text-gray-500 mb-2">
            Auto-advance progress
          </p>
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            {/*
              This bar fills up and triggers next() when complete
              In a real implementation, you'd use setInterval or similar
              This is just a visual demonstration
            */}
            <motion.div
              key={current} // Reset animation when testimonial changes
              className="h-full bg-purple-600"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 5, // 5 seconds to fill
                ease: 'linear',
              }}
              onAnimationComplete={next} // Auto-advance when animation completes
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
