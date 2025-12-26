# Framer Motion Learning Guide

This project is a comprehensive learning resource for mastering Framer Motion. Every component is heavily commented to explain the animation concepts being demonstrated.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
components/
├── Hero.tsx          - Scroll-based animations & parallax
├── Features.tsx      - Stagger animations & in-view triggers
├── Stats.tsx         - Counter animations & spring physics
├── Testimonials.tsx  - Carousel & AnimatePresence
└── CTA.tsx          - Drag gestures & form animations
```

## Core Concepts Covered

### 1. Basic Animations (Hero.tsx)

**initial → animate → exit**
- `initial`: Starting state before animation
- `animate`: Target state to animate to
- `exit`: State when component unmounts (requires AnimatePresence)

```typescript
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
/>
```

### 2. Scroll-Based Animations (Hero.tsx)

**useScroll + useTransform**
- Track scroll position and create parallax effects
- Transform scroll progress into different animation values

```typescript
const { scrollYProgress } = useScroll();
const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
```

### 3. Gesture Animations (Throughout)

**whileHover, whileTap, whileFocus**
- Animate on user interactions
- Great for buttons, cards, and interactive elements

```typescript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
/>
```

### 4. Stagger Animations (Features.tsx)

**Parent-child variant pattern**
- Parent controls when children animate
- Creates wave/cascade effects

```typescript
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delay between each child
      delayChildren: 0.3    // Wait before starting
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
```

### 5. In-View Animations (Features.tsx, Stats.tsx)

**useInView hook**
- Trigger animations when scrolling into viewport
- `once: true` - only animate once
- `amount: 0.2` - trigger when 20% visible

```typescript
const ref = useRef(null);
const isInView = useInView(ref, { once: true, amount: 0.2 });

<motion.div
  ref={ref}
  animate={isInView ? 'visible' : 'hidden'}
/>
```

### 6. Custom Counter Animations (Stats.tsx)

**useMotionValue + animate()**
- Imperative API for more control
- Perfect for counting numbers

```typescript
const count = useMotionValue(0);
const rounded = useTransform(count, latest => Math.round(latest));

useEffect(() => {
  const controls = animate(count, targetValue, {
    duration: 2,
    ease: 'easeOut'
  });
  return controls.stop;
}, []);
```

### 7. Spring Physics (Stats.tsx)

**type: 'spring'**
- Natural, physics-based motion
- `stiffness`: How strong the spring is (higher = faster)
- `damping`: How much bounce (lower = more bouncy)

```typescript
transition={{
  type: 'spring',
  stiffness: 100,
  damping: 10
}}
```

### 8. AnimatePresence & Exit Animations (Testimonials.tsx)

**Animate elements leaving the DOM**
- Required wrapper for exit animations
- `mode="wait"`: Wait for exit before entering next
- Must have unique `key` prop

```typescript
<AnimatePresence mode="wait">
  <motion.div
    key={currentIndex}
    initial="enter"
    animate="center"
    exit="exit"
  />
</AnimatePresence>
```

### 9. Layout Animations (Testimonials.tsx)

**layoutId**
- Automatically animate between different positions
- Creates morphing effects

```typescript
{isActive && (
  <motion.div layoutId="highlight" />
)}
```

### 10. Drag Gestures (CTA.tsx)

**drag interactions**
- `drag`: true, "x", or "y"
- `dragConstraints`: Limit drag area
- `dragElastic`: Overshoot amount

```typescript
<motion.div
  drag
  dragConstraints={{ left: -100, right: 100 }}
  dragElastic={0.2}
  onDragEnd={(e, info) => console.log(info)}
/>
```

### 11. Motion Values (CTA.tsx)

**useMotionValue + useTransform**
- High-performance values that don't cause re-renders
- Transform one value into another

```typescript
const x = useMotionValue(0);
const rotate = useTransform(x, [-200, 200], [-15, 15]);

<motion.div style={{ x, rotate }} />
```

### 12. Variants Pattern

**Reusable animation states**
- Define animation states as objects
- Can pass custom props to variants

```typescript
const variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
/>
```

## Animation Patterns by Use Case

### Entrance Animations
- Fade in: `opacity: 0 → 1`
- Slide in: `y: 50 → 0` or `x: -50 → 0`
- Scale in: `scale: 0.8 → 1`
- Rotate in: `rotate: -180 → 0`

### Hover Effects
- Lift: `y: 0 → -5`
- Grow: `scale: 1 → 1.05`
- Glow: `boxShadow: subtle → prominent`
- Tilt: `rotateX: 0 → 10`

### Loading States
- Spinner: `rotate: [0, 360]` with `repeat: Infinity`
- Pulse: `scale: [1, 1.2, 1]` with `repeat: Infinity`
- Skeleton: `opacity: [0.5, 1, 0.5]`

### Micro-interactions
- Button press: `scale: 1 → 0.95` on tap
- Toggle switch: `x: 0 → 20` with `layoutId`
- Checkbox: `pathLength: 0 → 1` for SVG

## Performance Tips

1. **Use transform and opacity** - These are GPU-accelerated
2. **Avoid animating layout properties** (width, height, padding) - Use scale instead
3. **Use will-change CSS** for complex animations
4. **Batch animations** - Animate multiple properties together
5. **Use useMotionValue** for high-frequency updates

## Common Patterns

### Card Hover Effect
```typescript
<motion.div
  whileHover={{
    scale: 1.05,
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
  }}
  transition={{ duration: 0.3 }}
/>
```

### Staggered List
```typescript
<motion.div variants={container}>
  {items.map(item => (
    <motion.div key={item.id} variants={itemVariants} />
  ))}
</motion.div>
```

### Page Transition
```typescript
<AnimatePresence mode="wait">
  <motion.div
    key={pathname}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  />
</AnimatePresence>
```

### Scroll Progress Bar
```typescript
const { scrollYProgress } = useScroll();

<motion.div
  style={{ scaleX: scrollYProgress }}
  className="fixed top-0 h-1 bg-blue-500 origin-left"
/>
```

## Next Steps

1. **Experiment** - Change values in the components to see effects
2. **Combine** - Mix different animation types together
3. **Create** - Build your own components using these patterns
4. **Optimize** - Use the performance tips above
5. **Explore** - Check out the [Framer Motion docs](https://www.framer.com/motion/)

## Component Breakdown

### Hero.tsx
- Scroll-linked parallax
- Floating background elements
- Infinite bounce animation
- Gesture-based button interactions

### Features.tsx
- Viewport-triggered animations
- Grid with staggered children
- Icon hover rotations
- List items sliding from left

### Stats.tsx
- Animated number counters
- Spring-based card entrance
- Progress bars (scaleX)
- Pulsing decorative dots

### Testimonials.tsx
- Carousel with directional slides
- Auto-advancing with timer
- Clickable pagination dots
- layoutId morphing effect

### CTA.tsx
- Draggable card with constraints
- Form state transitions
- Focus animations on inputs
- Floating action buttons
- Loading indicator dots

## Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Motion One](https://motion.dev/) - Underlying animation engine
- [Animation Principles](https://www.youtube.com/watch?v=1khGhFX8GP0)
- [Easing Functions](https://easings.net/)

Happy animating! 🎨✨
