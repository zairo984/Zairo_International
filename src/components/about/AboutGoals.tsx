"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChartLineUp,
  Lightning,
  Pulse,
  UsersThree,
  type Icon,
} from "@phosphor-icons/react";
import {
  lightInView,
  staggerContainer,
  staggerItem,
  staggerParent,
  landingEase,
} from "./aboutMotion";

const goals: { title: string; body: string; icon: Icon }[] = [
  {
    title: "Service you can rely on",
    body: "You should feel steady delivery and fair pricing — never surprise costs or silence.",
    icon: Pulse,
  },
  {
    title: "More ways to start",
    body: "As Zairo grows, you get more doors to walk through when you need help, craft, or a partner.",
    icon: Lightning,
  },
  {
    title: "Better every time you return",
    body: "The brands and teams you already know keep getting clearer, faster, and easier to work with.",
    icon: ChartLineUp,
  },
  {
    title: "Faster answers for your asks",
    body: "We keep sharpening how we learn so your problem moves from open to solved in less time.",
    icon: UsersThree,
  },
];

export default function AboutGoals() {
  const reduced = !!useReducedMotion();
  const item = staggerItem(reduced);

  return (
    <section
      id="goals"
      aria-labelledby="goals-heading"
      className="scroll-mt-28 bg-[#F5F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div className="max-w-3xl" {...lightInView(0, reduced)}>
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            What comes next for you
          </p>
          <h2
            id="goals-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
          >
            We keep making it easier to choose us
          </h2>
          <p className="mt-4 text-base leading-7 text-[#475569] text-pretty sm:text-lg sm:leading-8">
            You can reach Zairo from anywhere. Our measure of success is how
            quickly your real need gets solved — and how comfortable you feel
            coming back.
          </p>
        </motion.div>

        <motion.ol
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5"
          variants={staggerContainer}
          {...staggerParent(reduced)}
        >
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            return (
              <motion.li
                key={goal.title}
                variants={item}
                whileHover={
                  reduced ? undefined : { y: -5, transition: { duration: 0.2 } }
                }
                className="group flex h-full flex-col rounded-2xl border border-[#E6E8EC] bg-white p-6 transition-shadow duration-300 ease-motion hover:border-primary/20 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon weight="regular" className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-navy">
                  {goal.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#475569] text-pretty">
                  {goal.body}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>

        <motion.div
          className="relative mt-12 overflow-hidden rounded-2xl bg-[#101010] px-6 py-8 sm:mt-14 sm:rounded-3xl sm:px-10 sm:py-10"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: landingEase }}
        >
          <div
            className="pointer-events-none absolute -left-14 -top-16 h-36 w-28 -rotate-12 rounded-br-[70px] border-r-[8px] border-[#b90012] bg-[#dc101d] opacity-90 sm:-left-16 sm:-top-20 sm:h-48 sm:w-36 sm:rounded-br-[90px] sm:border-r-[10px]"
            aria-hidden
          />
          <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:pl-10 md:text-left lg:pl-8">
            <div className="max-w-xl space-y-2">
              <h3 className="text-xl font-bold leading-snug text-white text-balance sm:text-2xl">
                Ready when you are
              </h3>
              <p className="text-sm leading-6 text-[#ccc] text-pretty">
                Tell us what you need. We will meet you with a clear next step —
                not a sales script.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#dc101d] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 ease-motion hover:bg-[#b90012] hover:shadow-lg active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Talk to us
              <ArrowRight weight="bold" className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
