import { useEffect, useRef, useState } from "react";

export default function UserCursor({
  containerRef,
  label = "Explore",
  color = "#38bdf8",
}) {
  const arrowRef = useRef(null);
  const labelRef = useRef(null);
  const rippleRef = useRef(null);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOnly = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchOnly) return;

    container.classList.add("user-cursor-area");

    let visible = false;
    let rafId = null;

    let targetX = 0;
    let targetY = 0;
    let arrowX = 0;
    let arrowY = 0;
    let labelX = 0;
    let labelY = 0;
    let labelTilt = 0;

    const animate = () => {
      // Crisp arrow spring + slightly trailing leashed name tag
      const prevArrowX = arrowX;
      arrowX += (targetX - arrowX) * 0.42;
      arrowY += (targetY - arrowY) * 0.42;

      const vx = arrowX - prevArrowX;
      const dx = arrowX - labelX;
      const dy = arrowY - labelY;

      // Clamp leash distance so the tag trails smoothly without drifting too far
      const maxLeash = 26;
      const dist = Math.hypot(dx, dy);
      if (dist > maxLeash) {
        const pull = (dist - maxLeash) / dist;
        labelX += dx * pull * 0.6;
        labelY += dy * pull * 0.6;
      }
      labelX += (arrowX - labelX) * 0.22;
      labelY += (arrowY - labelY) * 0.22;

      const targetTilt = Math.max(-14, Math.min(14, vx * 1.15));
      labelTilt += (targetTilt - labelTilt) * 0.2;

      if (arrowRef.current) {
        arrowRef.current.style.transform = `translate3d(${arrowX}px, ${arrowY}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${labelX + 16}px, ${
          labelY + 18
        }px, 0) rotate(${labelTilt.toFixed(2)}deg)`;
      }

      const settled =
        Math.abs(targetX - arrowX) < 0.2 &&
        Math.abs(targetY - arrowY) < 0.2 &&
        Math.abs(arrowX - labelX) < 0.2 &&
        Math.abs(arrowY - labelY) < 0.2 &&
        Math.abs(labelTilt) < 0.1;

      if (visible && !settled) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (!rafId && visible) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onPointerEnter = (e) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      arrowX = e.clientX;
      arrowY = e.clientY;
      labelX = e.clientX;
      labelY = e.clientY;
      visible = true;
      setActive(true);
      startLoop();
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        arrowX = e.clientX;
        arrowY = e.clientY;
        labelX = e.clientX;
        labelY = e.clientY;
        visible = true;
        setActive(true);
      }
      startLoop();
    };

    const onPointerLeave = () => {
      visible = false;
      setActive(false);
      setPressed(false);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onPointerDown = (e) => {
      if (e.pointerType === "touch") return;
      setPressed(true);
      if (rippleRef.current) {
        rippleRef.current.animate(
          [
            { transform: "translate(-50%, -50%) scale(0.3)", opacity: 0.85 },
            { transform: "translate(-50%, -50%) scale(1.9)", opacity: 0 },
          ],
          { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
    };

    const onPointerUp = () => {
      setPressed(false);
    };

    container.addEventListener("pointerenter", onPointerEnter, { passive: true });
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    return () => {
      container.classList.remove("user-cursor-area");
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[60] transition-opacity duration-150 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Collaborator Arrow + Click Ripple */}
      <div ref={arrowRef} className="fixed top-0 left-0 will-change-transform">
        <div
          ref={rippleRef}
          className="absolute top-1 left-1 w-8 h-8 rounded-full border-2 opacity-0 pointer-events-none"
          style={{ borderColor: color }}
        />
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          className={`drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)] transition-transform duration-100 ${
            pressed ? "scale-85" : "scale-100"
          }`}
        >
          <path
            d="M4.5 3.5L19.5 10.5L12.5 13L9.5 20L4.5 3.5Z"
            fill={color}
            stroke="#090d1a"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Floating Leashed Name Tag */}
      <div ref={labelRef} className="fixed top-0 left-0 will-change-transform">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-slate-950 shadow-lg whitespace-nowrap border border-white/25 transition-colors duration-200"
          style={{ backgroundColor: color }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
