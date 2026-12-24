import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const ref = useRef(null);
  const [reducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || reducedMotion) return;

    let rafId = null;

    const updateTransform = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const cardCenter = rect.top + rect.height / 2;

      // Normalized position relative to viewport center (-1 at top, 0 at center, +1 at bottom)
      const distFromCenter = (cardCenter - vh * 0.52) / (vh * 0.65);
      const clamped = Math.max(-1.2, Math.min(1.2, distFromCenter));

      // Deadzone in the middle so cards sit crisp and flat when reading
      const absD = Math.abs(clamped);
      const curved = absD < 0.25 ? 0 : (absD - 0.25) / 0.95;
      const signedCurve = clamped < 0 ? -curved : curved;

      const rotX = signedCurve * 34; // +34deg entering from bottom, -34deg exiting top
      const rotY =
        direction === "left"
          ? Math.max(0, signedCurve) * 18
          : direction === "right"
            ? Math.max(0, signedCurve) * -18
            : signedCurve * ((delay % 2 === 0 ? 1 : -1) * 8);

      const transY = Math.max(0, signedCurve) * 48;
      const transZ = -curved * 110;
      const scale = 1 - curved * 0.16;
      const opacity = Math.max(0.22, 1 - curved * 0.72);

      node.style.opacity = opacity.toFixed(3);
      node.style.transform = `perspective(1000px) translate3d(0px, ${transY.toFixed(
        1
      )}px, ${transZ.toFixed(1)}px) rotateX(${rotX.toFixed(
        2
      )}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    };

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransform);
    };

    updateTransform();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [delay, direction, reducedMotion]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              transition: "transform 0.1s ease-out, opacity 0.15s ease-out",
              transformStyle: "preserve-3d",
              willChange: "transform, opacity",
            }
      }
    >
      {children}
    </div>
  );
}
