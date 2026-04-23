import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type BlurTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  by?: "word" | "letter";
  direction?: "bottom" | "top";
};

export function BlurText({
  text,
  className,
  delay = 0,
  stagger = 0.1,
  by = "word",
  direction = "bottom",
}: BlurTextProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const parts = useMemo(
    () => (by === "letter" ? Array.from(text) : text.split(" ")),
    [by, text],
  );

  const startY = direction === "bottom" ? 50 : -50;
  const midY = direction === "bottom" ? -5 : 5;

  return (
    <h1 ref={ref} className={cn(className)}>
      {parts.map((part, index) => (
        <motion.span
          key={`${part}-${index}`}
          className="inline-block will-change-transform"
          initial={{ filter: "blur(10px)", opacity: 0, y: startY }}
          animate={
            inView
              ? {
                  filter: ["blur(10px)", "blur(5px)", "blur(0px)"],
                  opacity: [0, 0.5, 1],
                  y: [startY, midY, 0],
                }
              : undefined
          }
          transition={{
            delay: delay + index * stagger,
            duration: 1.05,
            ease: "easeOut",
            times: [0, 0.55, 1],
          }}
        >
          {part === " " ? "\u00A0" : part}
          {by === "word" && index < parts.length - 1 ? "\u00A0" : null}
        </motion.span>
      ))}
    </h1>
  );
}
