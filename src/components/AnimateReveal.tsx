"use client";
import React, { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade" | "scale-up" | "blur";
  className?: string;
  duration?: number;
}

export default function AnimateReveal({ 
  children, 
  delay = 0, 
  direction = "up", 
  className = "", 
  duration = 1100 
}: Props) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Fire slightly before it fully enters viewport
      if (entry.isIntersecting) {
         setIsVisible(true);
         observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const styles: React.CSSProperties = {
    transition: `opacity ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms, filter ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms`,
    opacity: isVisible ? 1 : 0,
  };

  switch (direction) {
    case "up":
      styles.transform = isVisible ? "translateY(0)" : "translateY(40px)";
      styles.filter = isVisible ? "blur(0)" : "blur(4px)";
      break;
    case "down":
      styles.transform = isVisible ? "translateY(0)" : "translateY(-40px)";
      styles.filter = isVisible ? "blur(0)" : "blur(4px)";
      break;
    case "left":
      styles.transform = isVisible ? "translateX(0)" : "translateX(40px)";
      styles.filter = isVisible ? "blur(0)" : "blur(4px)";
      break;
    case "right":
      styles.transform = isVisible ? "translateX(0)" : "translateX(-40px)";
      styles.filter = isVisible ? "blur(0)" : "blur(4px)";
      break;
    case "scale-up":
      styles.transform = isVisible ? "scale(1)" : "scale(0.96)";
      styles.filter = isVisible ? "blur(0)" : "blur(10px)";
      break;
    case "blur":
      styles.transform = "translateY(0)";
      styles.filter = isVisible ? "blur(0)" : "blur(10px)";
      break;
    default:
      styles.transform = "translateY(0)";
      styles.filter = "none";
  }

  return (
    <div ref={ref} style={styles} className={`will-change-[opacity,transform,filter] ${className}`}>
      {children}
    </div>
  );
}
