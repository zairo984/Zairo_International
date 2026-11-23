"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import {
  TestimonialGlobe,
  type GlobeTestimonial,
} from "@/components/ui/testimonial-globe";
import ananya from "@/images/reviews/review-ananya.jpg";
import rohan from "@/images/reviews/review-rohan.jpg";
import priya from "@/images/reviews/review-priya.jpg";
import karthik from "@/images/reviews/review-karthik.jpg";
import lakshmi from "@/images/reviews/review-lakshmi.jpg";
import amit from "@/images/reviews/review-amit.jpg";
import nikos from "@/images/reviews/review-nikos.jpg";
import eleni from "@/images/reviews/review-eleni.jpg";
import dimitris from "@/images/reviews/review-dimitris.jpg";
import layla from "@/images/reviews/review-layla.jpg";

// Mix: ~60% India, ~30% Greece, ~10% other. Coordinates real. Portraits: local.
const REVIEWS: GlobeTestimonial[] = [
  // India (6)
  {
    id: "mumbai",
    quote:
      "Tech Tunes rebuilt our product site and analytics stack in one sprint. Board updates now pull from the same dashboard our ops team uses daily.",
    name: "Ananya Iyer",
    role: "Head of Product Operations",
    company: "Monsoon Analytics",
    city: "Mumbai",
    country: "IN",
    lat: 19.08,
    lng: 72.88,
    image: ananya.src,
    rating: 5,
    tone: 1,
  },
  {
    id: "delhi",
    quote:
      "We needed a brand system that survived investor decks and live campaigns. Zairo set the rules once — design and launch stopped drifting apart.",
    name: "Rohan Mehta",
    role: "Founder",
    company: "Northgate Ventures",
    city: "New Delhi",
    country: "IN",
    lat: 28.61,
    lng: 77.21,
    image: rohan.src,
    rating: 5,
    tone: 2,
  },
  {
    id: "bengaluru",
    quote:
      "Their engineers treated our API surface like production from day one. We shipped a clean buyer flow without the usual hand-off rework.",
    name: "Priya Nair",
    role: "CTO",
    company: "Cedar Labs",
    city: "Bengaluru",
    country: "IN",
    lat: 12.97,
    lng: 77.59,
    image: priya.src,
    rating: 4,
    tone: 3,
  },
  {
    id: "hyderabad",
    quote:
      "Silken Knot-level retail polish, applied to our catalog. Conversion rose after they fixed the PDP path — not after another ad spend cycle.",
    name: "Karthik Reddy",
    role: "Growth Lead",
    company: "Deccan Commerce",
    city: "Hyderabad",
    country: "IN",
    lat: 17.39,
    lng: 78.49,
    image: karthik.src,
    rating: 4,
    tone: 5,
  },
  {
    id: "chennai",
    quote:
      "Client onboarding used to burn a full week of calls. With their playbooks live, most accounts are configured before the kickoff meeting.",
    name: "Lakshmi Krishnan",
    role: "Director of Client Success",
    company: "Bayfront Soft",
    city: "Chennai",
    country: "IN",
    lat: 13.08,
    lng: 80.27,
    image: lakshmi.src,
    rating: 5,
    tone: 1,
  },
  {
    id: "kanpur",
    quote:
      "We asked for a storefront that matched how we sell in person. What we got was commerce ops we can run without calling an agency every week.",
    name: "Amit Saxena",
    role: "Managing Director",
    company: "Ganges Retail",
    city: "Kanpur",
    country: "IN",
    lat: 26.45,
    lng: 80.33,
    image: amit.src,
    rating: 4,
    tone: 2,
  },
  // Greece (3)
  {
    id: "athens",
    quote:
      "Housing Saga finally put Golden Visa inquiries and residential listings on one workflow. Agents stop juggling three tools for a single buyer.",
    name: "Nikos Papadopoulos",
    role: "Operations Director",
    company: "Aegean Homes",
    city: "Athens",
    country: "GR",
    lat: 37.98,
    lng: 23.73,
    image: nikos.src,
    rating: 5,
    tone: 3,
  },
  {
    id: "thessaloniki",
    quote:
      "Vacation Saga gave us short stays and monthly rentals under one booking path. Guests understand the offer; we stopped explaining the site.",
    name: "Eleni Kostas",
    role: "Founder",
    company: "Thermaikos Stays",
    city: "Thessaloniki",
    country: "GR",
    lat: 40.64,
    lng: 22.94,
    image: eleni.src,
    rating: 5,
    tone: 5,
  },
  {
    id: "heraklion",
    quote:
      "Island inventory stayed out of sync for years. After the Housing Saga rollout, listings update once and show correctly across our agents.",
    name: "Dimitris Antonis",
    role: "COO",
    company: "Cretan Residence",
    city: "Heraklion",
    country: "GR",
    lat: 35.34,
    lng: 25.13,
    image: dimitris.src,
    rating: 4,
    tone: 1,
  },
  // Other (1)
  {
    id: "dubai",
    quote:
      "Cross-border teams finally share one operating view. Zairo built the layer we needed without forcing us into a generic SaaS template.",
    name: "Layla Rahman",
    role: "COO",
    company: "Gulf Residence",
    city: "Dubai",
    country: "AE",
    lat: 25.2,
    lng: 55.27,
    image: layla.src,
    rating: 5,
    tone: 2,
  },
];

/**
 * Dark navy band (same family as FeaturedProjects).
 * Local `dark` scopes shadcn tokens for the globe; hero theme only
 * nudges band depth via `.band-dark` / wash.
 */
const SECTION_STYLE = {
  ["--background" as string]: "210 58% 6%",
  ["--color-background" as string]: "#070f18",
  ["--card" as string]: "210 40% 10%",
  ["--color-card" as string]: "hsl(210 40% 10%)",
  ["--border" as string]: "0 0% 100% / 0.1",
  ["--chart-4" as string]: "38 85% 55%",
};

export default function TestimonialsGlobe() {
  return (
    <div
      id="voices"
      className="band-dark band-dark-wash dark scroll-mt-28 text-white"
      style={SECTION_STYLE}
    >
      <TestimonialGlobe
        items={REVIEWS}
        heading="Operators who shipped with Zairo."
        caption="India, Greece, and the Gulf — product, property, and growth teams on the work, not the pitch."
        autoplay
        interval={3000}
        className="bg-transparent"
        action={
          <Link
            href="/contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Talk to us
            <ArrowRight weight="bold" className="size-3.5" aria-hidden />
          </Link>
        }
      />
    </div>
  );
}
