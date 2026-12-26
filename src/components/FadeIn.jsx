import { useEffect, useRef, useState } from "react";

export default function FadeIn({
  children,
  delay = 0,
  variant = "default",
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const hiddenClasses =
    variant === "heading"
      ? "opacity-0 translate-y-5 scale-[0.98] blur-[3px]"
      : "opacity-0 translate-y-4";

  const visibleClasses =
    variant === "heading"
      ? "opacity-100 translate-y-0 scale-100 blur-0"
      : "opacity-100 translate-y-0";

  const durationClass = variant === "heading" ? "duration-700" : "duration-500";

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${durationClass} ${
        visible ? visibleClasses : hiddenClasses
      } ${className}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
