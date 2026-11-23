"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import aboutHero from "@/images/about.jpg";
import { landingEase } from "./aboutMotion";

export default function AboutHero() {
  const reduced = !!useReducedMotion();

  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#050b12] text-white"
      aria-labelledby="about-hero-heading"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={
            reduced ? "absolute inset-0" : "hero-aperture absolute inset-0"
          }
        >
          <Image
            src={aboutHero}
            alt=""
            fill
            priority
            className={`object-cover object-center opacity-75 ${
              reduced ? "" : "hero-drift"
            }`}
            sizes="100vw"
            aria-hidden
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-[#050b12]/55" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#050b12]/30 via-[#050b12]/55 to-[#050b12]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(225,20,40,0.3),transparent_50%)]"
        aria-hidden
      />

      {!reduced ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hero-grid-pulse opacity-30 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)]"
            style={{
              backgroundSize: "72px 72px",
              maskImage:
                "radial-gradient(ellipse at 50% 40%, black 20%, transparent 72%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="hero-beam absolute inset-y-[8%] left-0 w-[18%] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
          >
            <motion.path
              d="M80 620 C 220 420, 340 510, 480 360 S 760 220, 980 300"
              fill="none"
              stroke="rgba(225,20,40,0.45)"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: landingEase, delay: 0.35 }}
            />
            <motion.path
              d="M140 180 C 320 260, 420 120, 610 210 S 880 340, 1080 240"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 0.55] }}
              transition={{ duration: 2.6, ease: landingEase, delay: 0.55 }}
            />
            {[
              [480, 360],
              [610, 210],
              [760, 220],
              [980, 300],
            ].map(([cx, cy], i) => (
              <motion.circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r={3.5}
                fill="hsl(var(--primary))"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.55, 1], opacity: [0.55, 1, 0.55] }}
                transition={{
                  duration: 2.8,
                  delay: 1 + i * 0.25,
                  repeat: Infinity,
                  ease: landingEase,
                }}
              />
            ))}
          </svg>
        </>
      ) : null}

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-6 pb-10 pt-24 sm:pb-12 sm:pt-28">
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center text-center">
          <motion.p
            className="text-xs font-semibold tracking-[0.22em] uppercase"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: landingEase }}
          >
            <span className="text-white/70">About </span>
            <span className="text-white">Zairo</span>{" "}
            <span className="text-primary">International</span>
          </motion.p>

          <motion.h1
            id="about-hero-heading"
            className="mt-3 text-[2.15rem] font-semibold leading-[1.05] tracking-tight text-balance sm:mt-4 sm:text-5xl md:text-6xl"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: landingEase }}
          >
            <span
              className={
                reduced ? "text-white" : "hero-shimmer-text text-white"
              }
            >
              You bring the need.
            </span>
            <br />
            <span className="text-primary">We stay for the work.</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/70 text-pretty sm:mt-5 sm:text-base sm:leading-7"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: landingEase }}
          >
            Zairo is a company that designs, builds, and operates brands. When
            you reach out, you get a team that listens first, explains clearly,
            and remains accountable after the work ships.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44, ease: landingEase }}
          >
            <Link
              href="#mission"
              className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(220,16,29,0.85)] transition-[transform,opacity] duration-300 ease-motion hover:opacity-95 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-7"
            >
              {!reduced ? (
                <span
                  aria-hidden
                  className="hero-beam pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
              ) : null}
              See how we work with you
              <ArrowRight
                weight="bold"
                className="h-4 w-4 transition-transform duration-300 ease-motion group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold text-white/90 ring-1 ring-white/15 backdrop-blur-md transition-[transform,background-color] duration-300 ease-motion hover:bg-white/15 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-7"
            >
              Start a conversation
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
