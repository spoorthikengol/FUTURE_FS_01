import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type CursorMode = "default" | "project" | "view" | "action";

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState<string>("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia("(pointer: fine)");
    const updateMedia = () => setEnabled(media.matches && window.innerWidth >= 1024);
    updateMedia();

    media.addEventListener("change", updateMedia);
    window.addEventListener("resize", updateMedia);

    return () => {
      media.removeEventListener("change", updateMedia);
      window.removeEventListener("resize", updateMedia);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest<HTMLElement>("[data-cursor]");
      if (cursorTarget) {
        const nextMode = (cursorTarget.dataset.cursor as CursorMode) || "action";
        setMode(nextMode);
        setLabel(cursorTarget.dataset.cursorLabel || "");
        return;
      }

      const interactive = target.closest("a, button, input, textarea, [role='button']");
      if (interactive) {
        setMode("action");
        setLabel("");
      } else {
        setMode("default");
        setLabel("");
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const isExpanded = mode === "project" || mode === "view";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{
        x: ringX,
        y: ringY,
      }}
    >
      <motion.div
        animate={{
          width: isExpanded ? 88 : mode === "action" ? 38 : 24,
          height: isExpanded ? 32 : mode === "action" ? 38 : 24,
          borderRadius: isExpanded ? 9999 : 9999,
          borderColor:
            mode === "project"
              ? "rgba(230, 198, 142, 0.85)"
              : mode === "view"
              ? "rgba(157, 134, 247, 0.9)"
              : mode === "action"
              ? "rgba(157, 134, 247, 0.65)"
              : "rgba(242, 244, 250, 0.28)",
          backgroundColor:
            mode === "project"
              ? "rgba(230, 198, 142, 0.14)"
              : mode === "view"
              ? "rgba(157, 134, 247, 0.16)"
              : "rgba(8, 10, 18, 0)",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center border backdrop-blur-[2px]"
      >
        {isExpanded && label ? (
          <span className="font-tag text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F2F4FA]">
            {label}
          </span>
        ) : (
          <span
            className="h-1 w-1 rounded-full transition-colors duration-200"
            style={{
              backgroundColor: mode === "action" ? "#E6C68E" : "#9D86F7",
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
