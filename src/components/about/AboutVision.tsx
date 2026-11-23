"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import visionImage from "@/images/about2.jpg";
import {
  lightInView,
  staggerContainer,
  staggerItem,
  staggerParent,
} from "./aboutMotion";

const values = [
  {
    title: "Clear ownership",
    body: "You always know who is on your work, what the timeline is, and what done looks like.",
  },
  {
    title: "Straight answers",
    body: "You hear what we can deliver and what it costs — then we keep that promise.",
  },
  {
    title: "Fast follow-through",
    body: "You get updates without chasing. Questions close. Momentum stays.",
  },
  {
    title: "Room to return",
    body: "When your next need appears, you pick up with people who already know your context.",
  },
];

export default function AboutVision() {
  const reduced = !!useReducedMotion();
  const item = staggerItem(reduced);

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="scroll-mt-28 relative overflow-hidden bg-[#070f18] px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-28"
    >
      {!reduced ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-25 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]"
            style={{ backgroundSize: "64px 64px" }}
          />
        </>
      ) : null}

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.div {...lightInView(0, reduced)}>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              What you can expect
            </p>
            <h2
              id="vision-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              One company.
              <span className="text-primary"> One standard for you.</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-white/65 text-pretty sm:text-lg sm:leading-8">
              You may meet Zairo through any of our brands. The experience
              should feel the same: fair terms, careful craft, and people who
              answer when you need them.
            </p>
          </motion.div>

          <motion.ul
            className="mt-10 grid gap-4 sm:grid-cols-2"
            variants={staggerContainer}
            {...staggerParent(reduced)}
          >
            {values.map((value) => (
              <motion.li
                key={value.title}
                variants={item}
                whileHover={
                  reduced
                    ? undefined
                    : {
                        y: -3,
                        borderColor: "rgba(220,16,29,0.35)",
                        transition: { duration: 0.2 },
                      }
                }
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors duration-300"
              >
                <h3 className="text-base font-semibold tracking-tight text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65 text-pretty">
                  {value.body}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none"
          {...lightInView(0.08, reduced)}
        >
          <div
            className="absolute -right-4 -top-4 h-20 w-20 border-r-[5px] border-t-[5px] border-primary sm:-right-5 sm:-top-5"
            aria-hidden
          />
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/6]">
            <Image
              src={visionImage}
              alt="Looking ahead with Zairo International"
              fill
              className="object-cover object-center transition-transform duration-700 ease-motion group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#050b12]/70 via-[#050b12]/15 to-transparent"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                Our vision
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-white text-balance sm:text-xl">
                Brands under one roof — care that always feels personal to you.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
