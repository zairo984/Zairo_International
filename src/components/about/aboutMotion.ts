import { landingEase } from "@/components/landing/landingMotion";

export { landingEase };

/** Scroll enter — transform/opacity only (no blur/clip hitch). */
export const lightInView = (delay = 0, reduced = false) =>
  reduced
    ? {
        initial: false as const,
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, delay, ease: landingEase },
      };

export const staggerParent = (reduced: boolean) =>
  reduced
    ? { initial: false as const, whileInView: "show", viewport: { once: true } }
    : {
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, amount: 0.18 },
      };

export const staggerItem = (reduced: boolean) =>
  reduced
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: landingEase },
        },
      };

export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};
