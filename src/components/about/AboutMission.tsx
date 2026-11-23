"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChatCircleDots,
  Handshake,
  ShieldCheck,
  type Icon,
} from "@phosphor-icons/react";
import missionImage from "@/images/about1.jpg";
import {
  lightInView,
  staggerContainer,
  staggerItem,
  staggerParent,
} from "./aboutMotion";

const pillars: { title: string; body: string; icon: Icon }[] = [
  {
    title: "You are heard first",
    body: "Before we pitch, we listen. You leave the first talk knowing we understood the real ask — not a template reply.",
    icon: ChatCircleDots,
  },
  {
    title: "You get a clear path",
    body: "Scope, timing, and next steps stay plain. You should never wonder what happens after you say yes.",
    icon: Handshake,
  },
  {
    title: "You keep an open line",
    body: "After delivery, you still have people to call. Support is part of the promise, not an afterthought.",
    icon: ShieldCheck,
  },
];

export default function AboutMission() {
  const reduced = !!useReducedMotion();
  const item = staggerItem(reduced);

  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="scroll-mt-28 bg-[#F5F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div className="max-w-3xl" {...lightInView(0, reduced)}>
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Our mission for you
          </p>
          <h2
            id="mission-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
          >
            You should feel safe saying yes
          </h2>
          <p className="mt-4 text-base leading-7 text-[#475569] text-pretty sm:text-lg sm:leading-8">
            Zairo grew from Kanpur into a company that builds and runs multiple
            brands. What has not changed: when you work with us, the goal is
            that you walk away with work you trust — and a team that still picks
            up after launch.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="relative overflow-hidden rounded-3xl lg:col-span-5"
            {...lightInView(0.04, reduced)}
          >
            <div className="relative aspect-[4/5] min-h-[280px] sm:min-h-[360px]">
              <Image
                src={missionImage}
                alt="People collaborating with care at Zairo"
                fill
                className="object-cover object-center transition-transform duration-700 ease-motion hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent"
                aria-hidden
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                  Since day one
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-white text-balance sm:text-2xl">
                  Built to earn your confidence — then keep it.
                </p>
              </div>
            </div>
            <div
              className="absolute -bottom-3 -left-3 h-16 w-16 border-b-[5px] border-l-[5px] border-primary sm:-bottom-4 sm:-left-4"
              aria-hidden
            />
          </motion.div>

          <motion.ul
            className="flex flex-col gap-4 lg:col-span-7"
            variants={staggerContainer}
            {...staggerParent(reduced)}
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.li
                  key={pillar.title}
                  variants={item}
                  whileHover={
                    reduced
                      ? undefined
                      : { y: -3, transition: { duration: 0.2 } }
                  }
                  className="group cursor-default rounded-2xl border border-[#E6E8EC] bg-white p-6 shadow-sm transition-shadow duration-300 ease-motion hover:shadow-md sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon weight="regular" className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-xl font-semibold tracking-tight text-navy">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-[#475569] text-pretty sm:text-base sm:leading-7">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
