"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "pointer" | "whatsapp";

export function CursorEngagement() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        "a, button, [role='button'], input, select, [data-cursor]"
      ) as HTMLElement | null;

      if (!interactive) {
        setMode("default");
        return;
      }

      const href = interactive.getAttribute("href") ?? "";
      if (
        interactive.dataset.cursor === "whatsapp" ||
        href.includes("wa.me")
      ) {
        setMode("whatsapp");
      } else {
        setMode("pointer");
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [mouseX, mouseY]);

  const size = mode === "whatsapp" ? 44 : mode === "pointer" ? 36 : 24;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.85 : 1,
        borderColor:
          mode === "whatsapp"
            ? "rgba(22, 163, 74, 0.7)"
            : mode === "pointer"
            ? "rgba(13, 148, 136, 0.65)"
            : "rgba(13, 148, 136, 0.35)",
        backgroundColor:
          mode === "whatsapp"
            ? "rgba(22, 163, 74, 0.08)"
            : mode === "pointer"
            ? "rgba(13, 148, 136, 0.07)"
            : "rgba(13, 148, 136, 0)",
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden rounded-full border-[1.5px] md:block"
    />
  );
}
