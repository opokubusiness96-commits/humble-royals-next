"use client";

import { useEffect, useRef, useState } from "react";

interface ImpactCounterProps {
  number: string;
  suffix?: string;
  label: string;
}

export default function ImpactCounter({
  number,
  suffix = "",
  label,
}: ImpactCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const target = parseInt(number, 10);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasAnimated]);

  function animateCount() {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      setCount(current);

      if (step >= steps) {
        clearInterval(interval);
        setCount(target);
      }
    }, duration / steps);
  }

  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <span
        className="font-heading"
        style={{
          fontSize: "clamp(3rem, 5vw, 4.5rem)",
          fontWeight: 400,
          color: "#C9A84C",
          lineHeight: 1,
          fontStyle: "italic",
          display: "block",
          marginBottom: "0.75rem",
        }}
      >
        {count.toLocaleString()}
        {suffix}
      </span>
      <p
        style={{
          fontSize: "0.75rem",
          color: "#B0AAA2",
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
        }}
      >
        {label}
      </p>
    </div>
  );
}
