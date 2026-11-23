import type { Metadata } from "next";
import PageTransition from "@/components/page-transition";
import {
  AboutHero,
  AboutMission,
  AboutConnect,
  AboutVision,
  AboutGoals,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About Us | Zairo International",
  description:
    "Learn how Zairo International works with you — from first conversation to lasting support across the brands we build and operate.",
};

/**
 * About page — visitor-first company story:
 * 1. Hero     — connection + cinematic motion
 * 2. Mission  — why saying yes should feel safe
 * 3. Connect  — how we meet you step by step
 * 4. Vision   — standards you feel
 * 5. Goals    — what improves for you next + CTA
 */
export default function AboutPage() {
  return (
    <PageTransition>
      <main id="main-content">
        <AboutHero />
        <AboutMission />
        <AboutConnect />
        <AboutVision />
        <AboutGoals />
      </main>
    </PageTransition>
  );
}
