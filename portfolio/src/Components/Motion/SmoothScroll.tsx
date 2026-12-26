import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { MotionConfig, cancelFrame, frame, useReducedMotion } from "motion/react";

type SmoothScrollProps = {
  children: ReactNode;
};

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.09,
      smoothWheel: true,
      orientation: "vertical",
      gestureOrientation: "vertical",
    });

    function update(data: { timestamp: number }) {
      lenis.raf(data.timestamp);
    }

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
