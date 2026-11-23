"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import {
  lightInView,
  staggerContainer,
  staggerItem,
  staggerParent,
  landingEase,
} from "./aboutMotion";

const steps = [
  {
    index: "01",
    title: "You share what you need",
    body: "A problem, a brief, or a half-formed idea. You do not need a perfect pitch — just an honest starting point.",
  },
  {
    index: "02",
    title: "We shape the plan with you",
    body: "You see options, trade-offs, and a timeline you can follow. No fog. No surprise scope.",
  },
  {
    index: "03",
    title: "We build while you stay informed",
    body: "You get progress you can check, decisions you can weigh in on, and a finish line that stays visible.",
  },
  {
    index: "04",
    title: "You keep support after launch",
    body: "When something needs a tweak or a question, you still have a team — not a closed ticket.",
  },
];

export default function AboutConnect() {
  const reduced = !!useReducedMotion();
  const item = staggerItem(reduced);

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="scroll-mt-28 relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-28"
    >
      {!reduced ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        />
      ) : null}

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          {...lightInView(0, reduced)}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              How we meet you
            </p>
            <h2
              id="connect-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              A simple path from hello to done
            </h2>
            <p className="mt-4 text-base leading-7 text-[#475569] text-pretty">
              This is the rhythm you can expect with Zairo — whether you are
              starting a project, joining a brand, or asking for help after
              something ships.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-[transform,opacity] duration-300 ease-motion hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Begin with your need
            <ArrowRight
              weight="bold"
              className="h-4 w-4 transition-transform duration-300 ease-motion group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </motion.div>

        <motion.ol
          className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
          variants={staggerContainer}
          {...staggerParent(reduced)}
        >
          {!reduced ? (
            <div
              aria-hidden
              className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block"
            />
          ) : null}

          {steps.map((step, index) => (
            <motion.li
              key={step.index}
              variants={item}
              whileHover={
                reduced ? undefined : { y: -4, transition: { duration: 0.2 } }
              }
              className="relative rounded-2xl border border-[#E6E8EC] bg-[#F5F6F8] p-6 transition-shadow duration-300 ease-motion hover:border-primary/25 hover:bg-white hover:shadow-lg"
            >
              <motion.span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-xs font-semibold tracking-wide text-white"
                initial={reduced ? false : { scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: 0.1 + index * 0.08,
                  ease: landingEase,
                }}
              >
                {step.index}
              </motion.span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#475569] text-pretty">
                {step.body}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
