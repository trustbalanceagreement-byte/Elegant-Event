import type {ReactNode} from 'react';
import {useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#9D7A38] via-[#DFC48C] to-[#C6A25E] pointer-events-none"
      style={{scaleX}}
    />
  );
}

export function LuxuryPreloader({onDone}: {onDone: () => void}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      initial={{opacity: 1}}
      animate={{opacity: 0, transition: {delay: 0.9, duration: 0.55, ease: LUXURY_EASE}}}
      onAnimationComplete={onDone}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120F0E] text-[#FBF9F5] pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.55, ease: LUXURY_EASE}}
        className="text-center px-6"
      >
        <div className="w-12 h-[1px] bg-[#C6A25E] mx-auto mb-5" />
        <p className="font-serif text-3xl sm:text-4xl tracking-wide text-[#DFC48C]">
          Elegant Event
        </p>
        <p className="mt-2 text-xs tracking-[0.26em] text-[#FBF9F5]/65">
          KALYANI · WEST BENGAL
        </p>
        <motion.div
          initial={{scaleX: 0}}
          animate={{scaleX: 1}}
          transition={{duration: 0.7, delay: 0.15, ease: LUXURY_EASE}}
          className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#C6A25E] to-transparent mx-auto mt-5 origin-center"
        />
      </motion.div>
    </motion.div>
  );
}

interface LuxuryRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function LuxuryReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: LuxuryRevealProps) {
  const prefersReduced = useReducedMotion();

  const offsets = {
    up: {y: 26, x: 0},
    down: {y: -26, x: 0},
    left: {x: 28, y: 0},
    right: {x: -28, y: 0},
    none: {x: 0, y: 0},
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, ...offsets[direction]}}
      whileInView={{opacity: 1, x: 0, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.65, delay, ease: LUXURY_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextLineReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{y: '100%', opacity: 0}}
        whileInView={{y: '0%', opacity: 1}}
        viewport={{once: true, amount: 0.2}}
        transition={{duration: 0.72, delay, ease: LUXURY_EASE}}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxFrame({
  children,
  className = '',
  distance = 40,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={prefersReduced ? undefined : {y}} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

export function TiltCard3D({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0});

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 7;
    setTilt({rotateX, rotateY});
  };

  const handleMouseLeave = () => {
    setTilt({rotateX: 0, rotateY: 0});
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReduced ? undefined : {rotateX: tilt.rotateX, rotateY: tilt.rotateY}}
      transition={{duration: 0.18, ease: LUXURY_EASE}}
      style={{transformPerspective: 1000, transformStyle: 'preserve-3d'}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransitionShell({
  routeKey,
  children,
}: {
  routeKey: string;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <main>{children}</main>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={routeKey}
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -8}}
        transition={{duration: 0.35, ease: LUXURY_EASE}}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
