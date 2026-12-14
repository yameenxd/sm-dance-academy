import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

const PHONE_DISPLAY = "+91 97698 92490";
const PHONE_LINK = "tel:+919769892490";
const WHATSAPP_BASE = "https://wa.me/919769892490";
const DIRECTIONS_LINK = "https://maps.app.goo.gl/3D3hLuCiwQziomPJ8";
const INSTAGRAM_LINK = "https://www.instagram.com/s_m_danceacademy/";
const STUDIO_ADDRESS =
  "No. 1, Hanuman Mandir, beside Badhwar Park, Machimar Nagar Colony, Cuffe Parade, Mumbai, Maharashtra 400005";

function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

type PageView =
  | "home"
  | "fees"
  | "rental"
  | "demo"
  | "achievements"
  | "videos"
  | "branch";

type MediaItem =
  | { type: "video"; src: string; title: string; subtitle: string }
  | { type: "image"; src: string; title: string; subtitle: string };

const regularMonthlyClasses = [
  { name: "Kids Dance", fee: "₹1,200", note: "Fun rhythm, coordination & stage confidence" },
  { name: "Adult Dance", fee: "₹2,000", note: "High-energy choreography, groove & technique" },
  { name: "Ladies Dance", fee: "₹1,500", note: "Dedicated ladies batch for fitness & expression" },
  { name: "Ladies Zumba", fee: "₹1,200", note: "Cardio dance workout in an energetic group" },
];

const privateClasses = [
  {
    type: "Online Private",
    fee: "₹700 / hour",
    detail: "1-on-1 live personalized choreography & technique training from anywhere.",
  },
  {
    type: "Studio Private",
    fee: "₹800 / hour",
    detail: "Dedicated 1-on-1 session at our fully air-conditioned Cuffe Parade studio.",
  },
  {
    type: "Home Private",
    fee: "₹1,000 / hour",
    detail: "Personal home coaching for individuals, weddings, or private events.",
  },
];

const weekendSpecialBatches = [
  {
    batch: "Saturday Only",
    classes: "4 classes / month",
    fee: "₹1,500",
    detail: "Focused weekend training session every Saturday.",
  },
  {
    batch: "Sunday Only",
    classes: "4 classes / month",
    fee: "₹1,500",
    detail: "Focused weekend training session every Sunday.",
  },
  {
    batch: "Saturday + Sunday",
    classes: "8 classes / month",
    fee: "₹2,500",
    detail: "Complete weekend intensive across both Saturday & Sunday.",
  },
];

const specialEventChoreography = [
  {
    title: "Wedding Choreography",
    tag: "SANGEET · BRIDAL · FAMILY ACTS",
    image: "/wedding.png",
    description:
      "Custom sangeet medleys, couple entries, bridal solos, and high-energy family performances tailored for every age group.",
    whatsappMsg:
      "Hello SM Dance Academy, I would like to enquire about Wedding Choreography.",
  },
  {
    title: "School Annual Choreography",
    tag: "ANNUAL DAY · INTER-SCHOOL · THEME ACTS",
    image: "/annual.png",
    description:
      "Synchronized group formations, prop choreography, and stage-ready annual day productions for schools and colleges.",
    whatsappMsg:
      "Hello SM Dance Academy, I would like to enquire about School Annual Choreography.",
  },
  {
    title: "Corporate Shows Choreography",
    tag: "ANNUAL GALAS · PRODUCT LAUNCHES · TEAM ACTS",
    image: "/corporate.png",
    description:
      "Dynamic corporate event routines, team flashmobs, and stage shows choreographed for corporate galas and offsites.",
    whatsappMsg:
      "Hello SM Dance Academy, I would like to enquire about Corporate Shows Choreography.",
  },
];

const studioRentalPackages = [
  {
    duration: "1 Hour",
    fee: "₹1,500",
    idealFor: "Solo rehearsals, auditions & quick dance reels",
  },
  {
    duration: "3 Hours",
    fee: "₹4,000",
    idealFor: "Group choreography, workshops & content shoots",
  },
  {
    duration: "5 Hours",
    fee: "₹6,500",
    idealFor: "Full crew rehearsals, production shoots & masterclasses",
  },
];

const tickerStyles = [
  "Kids Dance",
  "Adult Choreography",
  "Ladies Dance",
  "Ladies Zumba",
  "Wedding Choreography",
  "School Annual Choreography",
  "Corporate Shows Choreography",
  "Private Coaching",
  "Studio Rental",
];

const ambienceSlides = [
  {
    src: "/ambience-1.png",
    tag: "01 · MAIN FLOOR",
    title: "Expansive Mirrored Training Floor",
    caption: "Full-wall acoustic mirrors and spacious floor geometry built for clean formations.",
  },
  {
    src: "/ambience-2.png",
    tag: "02 · LIGHTING & ENERGY",
    title: "Performance-Grade Stage Lighting",
    caption: "Warm architectural tones and dynamic studio lighting designed for rehearsals and filming.",
  },
  {
    src: "/ambience-3.png",
    tag: "03 · ATMOSPHERE",
    title: "Dedicated Movement Sanctuary",
    caption: "A welcoming, high-energy space where beginners and seasoned dancers train side by side.",
  },
  {
    src: "/ambience-4.png",
    tag: "04 · STUDIO SPACE",
    title: "Built for Rhythm & Precision",
    caption: "Thoughtfully designed interiors supporting intensive workshops and group choreography.",
  },
  {
    src: "/ambience-5.png",
    tag: "05 · ACOUSTICS & FLOW",
    title: "High-Energy Rehearsal Zone",
    caption: "Balanced sound distribution and unobstructed sightlines across the entire dance floor.",
  },
  {
    src: "/ambience-6.png",
    tag: "06 · TRAINING FLOOR",
    title: "Designed for Every Movement Style",
    caption: "From foundation drills to full-crew routines, crafted for comfort and durability.",
  },
  {
    src: "/ambience-7.png",
    tag: "07 · PRODUCTION READY",
    title: "Camera-Ready Studio Backdrop",
    caption: "Clean architectural lines and atmospheric lighting tailored for dance reels and shoots.",
  },
  {
    src: "/ambience-8.png",
    tag: "08 · CREATIVE SPACE",
    title: "Focused Practice Environment",
    caption: "A distraction-free sanctuary where choreography and musicality take center stage.",
  },
  {
    src: "/ambience-9.png",
    tag: "09 · ACADEMY INTERIOR",
    title: "Spacious Formation Geometry",
    caption: "Generous floor width accommodating large batch sessions and synchronized group sets.",
  },
  {
    src: "/ambience-10.png",
    tag: "10 · STUDIO VIBE",
    title: "Warm Editorial Aesthetics",
    caption: "Modern finishes paired with the raw energy of daily dance training.",
  },
  {
    src: "/ambience-11.png",
    tag: "11 · SM DANCE ACADEMY",
    title: "Where Passion Meets Discipline",
    caption: "Every corner of our Cuffe Parade studio is built to elevate your craft from day one.",
  },
];

const achievementItems = [
  {
    src: "/ach-1.png",
    year: "MILESTONE",
    title: "Championship Honour I",
    description:
      "Recognized for outstanding choreography, stage presence, and disciplined team synchronization.",
  },
  {
    src: "/ach-2.png",
    year: "STAGE HONOUR",
    title: "Stage Excellence Award",
    description:
      "Celebrated for dynamic live stage execution and high-energy group formations.",
  },
  {
    src: "/ach-3.png",
    year: "CREW SHOWCASE",
    title: "Crew Showcase Victory",
    description:
      "SM Dance Academy performers delivering precision, musicality, and crowd-winning energy.",
  },
  {
    src: "/ach-4.png",
    year: "REGIONAL",
    title: "Regional Dance Honours",
    description:
      "Bringing pride to Cuffe Parade and Mumbai through dedicated practice and mentorship.",
  },
  {
    src: "/ach-5.png",
    year: "SPOTLIGHT",
    title: "Spotlight Performance",
    description:
      "Students stepping into the spotlight with confidence built inside the studio.",
  },
  {
    src: "/ach-6.png",
    year: "TROPHY",
    title: "Academy Trophy Collection",
    description:
      "A growing wall of trophies earned across inter-academy and city-wide competitions.",
  },
  {
    src: "/ach-7.png",
    year: "MENTORSHIP",
    title: "Dancer & Mentor Recognition",
    description:
      "Guided by Maddy Kasare from foundational steps to competitive stage readiness.",
  },
  {
    src: "/ach-8.png",
    year: "FINALE",
    title: "Grand Showcase Finale",
    description:
      "Memorable finale performances uniting kids, adults, and crew batches on one stage.",
  },
];

const galleryVideos: MediaItem[] = [
  {
    type: "video",
    src: "/vid-1.mp4",
    title: "Studio Choreography I",
    subtitle: "Performance & Rhythm Showcase",
  },
  {
    type: "video",
    src: "/vid-2.mp4",
    title: "Studio Choreography II",
    subtitle: "Energy & Precision in Motion",
  },
  {
    type: "video",
    src: "/vid-3.mp4",
    title: "Studio Choreography III",
    subtitle: "Synchronization & Groove",
  },
  {
    type: "video",
    src: "/vid-4.mp4",
    title: "Studio Choreography IV",
    subtitle: "Floorwork & Dynamics",
  },
  {
    type: "video",
    src: "/vid-5.mp4",
    title: "Studio Choreography V",
    subtitle: "Crew Energy & Musicality",
  },
  {
    type: "video",
    src: "/vid-6.mp4",
    title: "Studio Choreography VI",
    subtitle: "SM Dance Academy Showcase",
  },
];

const parentReviews = [
  {
    quote:
      "“Children and beginners build real confidence on stage within weeks. Every session is structured, energetic, and welcoming.”",
    tag: "Stage confidence",
  },
  {
    quote:
      "“Maddy Kasare and his team break down every step clearly so students of all ages enjoy learning and improving fast.”",
    tag: "Choreography they love",
  },
  {
    quote:
      "“Clean, fully air-conditioned studio in Cuffe Parade with genuine opportunities to perform at shows and competitions.”",
    tag: "Real chances to perform",
  },
];

function CardIcon({
  name,
}: {
  name: "clock" | "spark" | "pin" | "phone" | "play" | "trophy" | "star";
}) {
  switch (name) {
    case "clock":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <line x1="12" y1="3" x2="12" y2="7" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <line x1="3" y1="12" x2="7" y2="12" />
          <line x1="17" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="8.5" y2="8.5" />
          <line x1="15.5" y1="15.5" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="15.5" y2="8.5" />
          <line x1="8.5" y1="15.5" x2="5.6" y2="18.4" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.8 2.1z" />
        </svg>
      );
    case "play":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <polygon points="10 8.5 16 12 10 15.5 10 8.5" />
        </svg>
      );
    case "trophy":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 4h12v5a6 6 0 0 1-12 0V4z" />
          <path d="M6 6H3v2a3 3 0 0 0 3 3" />
          <path d="M18 6h3v2a3 3 0 0 1-3 3" />
          <line x1="12" y1="15" x2="12" y2="19" />
          <line x1="8" y1="19" x2="16" y2="19" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12 3 14.8 8.8 21 9.7 16.5 14.1 17.6 20.3 12 17.3 6.4 20.3 7.5 14.1 3 9.7 9.2 8.8 12 3" />
        </svg>
      );
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SM Dance Academy | Cuffe Parade, Mumbai" },
      {
        name: "description",
        content:
          "SM Dance Academy in Cuffe Parade, Mumbai led by Maddy Kasare. Kids Dance, Adult Dance, Ladies Dance & Zumba, Wedding & Corporate Choreography, and Studio Rental.",
      },
      { property: "og:title", content: "SM Dance Academy | Cuffe Parade, Mumbai" },
      {
        property: "og:description",
        content:
          "Dance classes that build confidence on stage. Book a free demo class or reserve our air-conditioned studio in Cuffe Parade.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: SmDanceAcademyPage,
});

function StageCurtainIntro({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"glow" | "open" | "done">("glow");

  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      setStage("open");
    }, 1350);

    const doneTimer = window.setTimeout(() => {
      setStage("done");
      onComplete();
    }, 2650);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (stage === "done") return null;

  return (
    <div
      className={`sm-curtain-overlay ${stage === "open" ? "is-open" : ""}`}
      aria-hidden="true"
    >
      <div className="sm-curtain-panel sm-curtain-left" />
      <div className="sm-curtain-panel sm-curtain-right" />
      <div className="sm-curtain-seam" />
      <div className="sm-curtain-emblem">
        <div className="sm-curtain-ring">
          <img src="/logo.png" alt="SM Dance Academy Logo" />
        </div>
        <p className="sm-curtain-label">SM DANCE ACADEMY</p>
      </div>
      <button
        type="button"
        className="sm-curtain-skip"
        onClick={() => {
          setStage("done");
          onComplete();
        }}
      >
        Enter Studio →
      </button>
    </div>
  );
}

function SmDanceAcademyPage() {
  const [activePage, setActivePage] = useState<PageView>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCurtain, setShowCurtain] = useState(true);
  const [curtainKey, setCurtainKey] = useState(0);
  const [demoSubmittedUrl, setDemoSubmittedUrl] = useState<string | null>(null);
  const [rentalSubmittedUrl, setRentalSubmittedUrl] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  function navigateTo(page: PageView) {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToAboutMaster() {
    setMobileMenuOpen(false);
    if (activePage !== "home") {
      setActivePage("home");
      window.setTimeout(() => {
        document
          .getElementById("about-master")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document
        .getElementById("about-master")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function replayCurtain() {
    setMobileMenuOpen(false);
    setCurtainKey((k) => k + 1);
    setShowCurtain(true);
  }

  function handleDemoSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const studentName = String(fd.get("studentName") ?? "").trim();
    const ageGroup = String(fd.get("ageGroup") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const batchCategory = String(fd.get("batchCategory") ?? "").trim();
    const preferredTiming = String(fd.get("preferredTiming") ?? "").trim();

    const msg = [
      "Hello SM Dance Academy, I would like to book a Free Demo Class:",
      `• Student Name: ${studentName}`,
      `• Age Group: ${ageGroup}`,
      `• Phone: ${phone}`,
      `• Class Category: ${batchCategory}`,
      `• Preferred Schedule: ${preferredTiming}`,
    ].join("\n");

    const url = buildWhatsAppUrl(msg);
    setDemoSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleRentalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("renterName") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const packageChoice = String(fd.get("packageChoice") ?? "").trim();
    const purpose = String(fd.get("purpose") ?? "").trim();
    const date = String(fd.get("preferredDate") ?? "").trim();
    const timeSlot = String(fd.get("timeSlot") ?? "").trim();

    const msg = [
      "Hello SM Dance Academy, I would like to book Studio Rental:",
      `• Name / Group: ${name}`,
      `• Phone: ${phone}`,
      `• Rental Package: ${packageChoice}`,
      `• Purpose: ${purpose}`,
      `• Preferred Date: ${date || "Flexible"}`,
      `• Preferred Time Slot: ${timeSlot}`,
    ].join("\n");

    const url = buildWhatsAppUrl(msg);
    setRentalSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="sm-site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        :root {
          --bg-cream: #FAF7F2;
          --bg-cream-alt: #F3EDE3;
          --bg-card: #FFFFFF;
          --navy: #14213D;
          --navy-deep: #0E172C;
          --navy-soft: #23355B;
          --gold: #C59B27;
          --gold-light: #DFB94C;
          --gold-soft: rgba(197, 155, 39, 0.14);
          --ink: #14213D;
          --ink-muted: #586174;
          --border: rgba(20, 33, 61, 0.12);
          --font-serif: 'Playfair Display', Georgia, serif;
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          background: var(--bg-cream);
          color: var(--ink);
          font-family: var(--font-sans);
        }

        body {
          margin: 0;
          background: var(--bg-cream);
          color: var(--ink);
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }

        .sm-container {
          width: min(1200px, 100% - 2.5rem);
          margin-inline: auto;
        }

        /* Stage Curtain Intro Overlay */
        .sm-curtain-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: auto;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sm-curtain-overlay.is-open {
          pointer-events: none;
        }

        .sm-curtain-panel {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50.5%;
          background-color: #152342;
          background-image: repeating-linear-gradient(
            90deg,
            rgba(10, 17, 34, 0.45) 0px,
            rgba(10, 17, 34, 0.45) 18px,
            rgba(33, 52, 94, 0.45) 18px,
            rgba(33, 52, 94, 0.45) 36px
          );
          box-shadow: inset 0 0 80px rgba(0, 0, 0, 0.55);
          transition: transform 1.25s cubic-bezier(0.77, 0, 0.175, 1);
        }

        .sm-curtain-left {
          left: 0;
          transform: translateX(0);
        }

        .sm-curtain-right {
          right: 0;
          transform: translateX(0);
        }

        .sm-curtain-overlay.is-open .sm-curtain-left {
          transform: translateX(-102%);
        }

        .sm-curtain-overlay.is-open .sm-curtain-right {
          transform: translateX(102%);
        }

        .sm-curtain-seam {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 3px;
          transform: translateX(-50%);
          background: linear-gradient(180deg, #9c7417, #f0c95c, #9c7417);
          box-shadow: 0 0 18px rgba(240, 201, 92, 0.65);
          transition: opacity 0.45s ease;
        }

        .sm-curtain-overlay.is-open .sm-curtain-seam {
          opacity: 0;
        }

        .sm-curtain-emblem {
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          transition: opacity 0.45s ease, transform 0.55s ease;
        }

        .sm-curtain-overlay.is-open .sm-curtain-emblem {
          opacity: 0;
          transform: scale(0.92);
        }

        .sm-curtain-ring {
          width: 148px;
          height: 148px;
          border-radius: 50%;
          background: #0b1120;
          border: 2.5px solid var(--gold-light);
          box-shadow:
            0 0 0 6px rgba(197, 155, 39, 0.18),
            0 0 55px rgba(223, 185, 76, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem;
          animation: emblemPulse 1.4s ease-in-out infinite alternate;
        }

        .sm-curtain-ring img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }

        .sm-curtain-label {
          margin: 0;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          color: var(--gold-light);
        }

        .sm-curtain-skip {
          position: absolute;
          bottom: 1.75rem;
          right: 1.75rem;
          z-index: 4;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: rgba(255, 255, 255, 0.85);
          border-radius: 999px;
          padding: 0.45rem 1rem;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
        }

        @keyframes emblemPulse {
          from {
            transform: scale(0.97);
            box-shadow: 0 0 0 4px rgba(197, 155, 39, 0.16), 0 0 36px rgba(223, 185, 76, 0.4);
          }
          to {
            transform: scale(1.02);
            box-shadow: 0 0 0 8px rgba(197, 155, 39, 0.24), 0 0 64px rgba(223, 185, 76, 0.72);
          }
        }

        /* Top Navigation Bar — Clean Zero-Gap Responsive Header */
        .sm-navbar {
          position: sticky;
          top: 0;
          z-index: 40;
          background: rgba(250, 247, 242, 0.96);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }

        .sm-navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.8rem 0;
        }

        .sm-brand {
          display: flex;
          align-items: center;
          gap: 0.72rem;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
          color: var(--navy);
          flex-shrink: 0;
        }

        .sm-brand-logo {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          background: #0e172c;
          border: 1.5px solid var(--gold);
          flex-shrink: 0;
        }

        .sm-brand-text {
          display: flex;
          flex-direction: column;
        }

        .sm-brand-text strong {
          font-family: var(--font-serif);
          font-size: 1.18rem;
          font-weight: 700;
          line-height: 1.08;
          color: var(--navy);
          white-space: nowrap;
        }

        .sm-brand-text span {
          font-size: 0.74rem;
          font-weight: 500;
          color: var(--ink-muted);
          margin-top: 0.1rem;
          white-space: nowrap;
        }

        .sm-nav-links {
          display: flex;
          align-items: center;
          gap: 1.45rem;
        }

        .sm-nav-btn {
          background: none;
          border: none;
          padding: 0.35rem 0;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--navy);
          cursor: pointer;
          white-space: nowrap;
          position: relative;
          transition: color 0.2s ease;
        }

        .sm-nav-btn:hover,
        .sm-nav-btn.is-active {
          color: var(--gold);
        }

        .sm-nav-btn.is-active::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -2px;
          height: 2px;
          background: var(--gold);
          border-radius: 2px;
        }

        .sm-nav-cta {
          background: var(--navy);
          color: #fff;
          border: 1px solid var(--navy);
          border-radius: 999px;
          padding: 0.65rem 1.35rem;
          font-family: var(--font-sans);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .sm-nav-cta:hover {
          background: var(--navy-soft);
          transform: translateY(-1px);
        }

        /* Mobile Menu Pill Button & Dropdown Drawer */
        .sm-menu-toggle {
          display: none;
          align-items: center;
          gap: 0.55rem;
          background: transparent;
          color: var(--navy);
          border: 1.5px solid var(--navy);
          border-radius: 999px;
          padding: 0.52rem 1.05rem;
          font-family: var(--font-sans);
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .sm-menu-bars {
          display: inline-flex;
          flex-direction: column;
          gap: 4px;
          width: 16px;
        }

        .sm-menu-bars span {
          display: block;
          height: 1.8px;
          width: 100%;
          background: var(--navy);
          border-radius: 2px;
          transition: transform 0.2s ease;
        }

        .sm-mobile-drawer {
          display: none;
          background: var(--bg-cream);
          border-top: 1px solid var(--border);
          padding: 1rem 1.25rem 1.35rem;
        }

        .sm-mobile-drawer.is-open {
          display: block;
        }

        .sm-mobile-drawer-list {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .sm-mobile-drawer-link {
          background: none;
          border: none;
          text-align: left;
          padding: 0.72rem 0.5rem;
          font-family: var(--font-sans);
          font-size: 0.96rem;
          font-weight: 600;
          color: var(--navy);
          border-bottom: 1px solid rgba(20, 33, 61, 0.07);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sm-mobile-drawer-link.is-active {
          color: var(--gold);
        }

        .sm-mobile-drawer-cta {
          margin-top: 0.85rem;
          width: 100%;
          background: var(--navy);
          color: #fff;
          border: none;
          border-radius: 999px;
          padding: 0.85rem 1.25rem;
          font-family: var(--font-sans);
          font-size: 0.92rem;
          font-weight: 600;
          cursor: pointer;
        }

        /* Editorial Hero Section */
        .sm-hero {
          position: relative;
          overflow: hidden;
          padding: 3.75rem 0 4.75rem;
          background: radial-gradient(circle at 80% 30%, #f5efe4 0%, var(--bg-cream) 65%);
        }

        .sm-hero-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -52%);
          font-family: var(--font-serif);
          font-size: clamp(7rem, 22vw, 19rem);
          font-weight: 800;
          color: rgba(20, 33, 61, 0.032);
          white-space: nowrap;
          pointer-events: none;
          user-select: none;
          line-height: 1;
        }

        .sm-hero-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 3rem;
          align-items: center;
        }

        .sm-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--gold);
          margin: 0 0 1rem;
        }

        .sm-kicker-line {
          width: 24px;
          height: 1.5px;
          background: var(--gold);
        }

        .sm-hero h1 {
          font-family: var(--font-serif);
          font-size: clamp(2.65rem, 5.2vw, 4.35rem);
          font-weight: 700;
          line-height: 1.06;
          color: var(--navy);
          margin: 0 0 1.25rem;
          letter-spacing: -0.01em;
        }

        .sm-hero-desc {
          font-size: 1.05rem;
          line-height: 1.65;
          color: var(--ink-muted);
          max-width: 46ch;
          margin: 0 0 2rem;
        }

        .sm-hero-desc strong {
          color: var(--navy);
        }

        .sm-hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
        }

        .sm-btn-primary {
          background: var(--navy);
          color: #fff;
          border: 1.5px solid var(--navy);
          border-radius: 999px;
          padding: 0.88rem 1.75rem;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
        }

        .sm-btn-primary:hover {
          background: var(--navy-soft);
          transform: translateY(-1px);
        }

        .sm-btn-outline {
          background: transparent;
          color: var(--navy);
          border: 1.5px solid rgba(20, 33, 61, 0.28);
          border-radius: 999px;
          padding: 0.88rem 1.75rem;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
        }

        .sm-btn-outline:hover {
          border-color: var(--navy);
          background: rgba(20, 33, 61, 0.04);
        }

        .sm-hero-visual {
          position: relative;
          padding: 1rem 0;
        }

        .sm-hero-frame {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          border: 4px solid #fff;
          box-shadow: 0 24px 54px rgba(20, 33, 61, 0.14);
          background: var(--navy);
          aspect-ratio: 4 / 3;
        }

        .sm-hero-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sm-float-badge-top {
          position: absolute;
          top: -0.35rem;
          right: -0.5rem;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 0.65rem 1rem;
          box-shadow: 0 12px 28px rgba(20, 33, 61, 0.1);
        }

        .sm-float-badge-top small {
          display: block;
          font-size: 0.68rem;
          color: var(--ink-muted);
        }

        .sm-float-badge-top strong {
          font-size: 0.86rem;
          color: var(--navy);
        }

        .sm-float-badge-bottom {
          position: absolute;
          bottom: -0.35rem;
          left: -0.5rem;
          background: var(--navy);
          color: #fff;
          border-radius: 14px;
          padding: 0.75rem 1.15rem;
          display: flex;
          align-items: center;
          gap: 0.65rem;
          box-shadow: 0 14px 32px rgba(20, 33, 61, 0.24);
        }

        .sm-float-trophy {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(197, 155, 39, 0.2);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.95rem;
          font-weight: 700;
        }

        .sm-float-badge-bottom small {
          display: block;
          font-size: 0.68rem;
          color: rgba(255, 255, 255, 0.72);
        }

        .sm-float-badge-bottom strong {
          font-size: 0.88rem;
          color: #fff;
        }

        /* Section Common */
        .sm-section {
          padding: 4.75rem 0;
        }

        .sm-section-alt {
          background: var(--bg-cream-alt);
        }

        .sm-section-top {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2.35rem;
        }

        .sm-section-title {
          font-family: var(--font-serif);
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 700;
          color: var(--navy);
          margin: 0;
          line-height: 1.12;
        }

        .sm-section-sub {
          margin: 0.5rem 0 0;
          color: var(--ink-muted);
          font-size: 0.98rem;
        }

        /* What Would You Like To Do Grid */
        .sm-action-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .sm-action-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 1.65rem;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.15rem;
          text-decoration: none;
          color: inherit;
          transition: all 0.22s ease;
        }

        .sm-action-card:hover {
          border-color: var(--gold);
          transform: translateY(-3px);
          box-shadow: 0 16px 34px rgba(20, 33, 61, 0.08);
        }

        .sm-action-card.is-highlighted {
          border-color: rgba(197, 155, 39, 0.55);
          background: linear-gradient(180deg, #fffdf9 0%, #ffffff 100%);
        }

        .sm-action-icon {
          width: 48px;
          height: 48px;
          border-radius: 13px;
          background: var(--navy);
          color: var(--gold-light);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sm-action-icon svg {
          width: 21px;
          height: 21px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.85;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .sm-action-copy strong {
          display: block;
          font-size: 1.05rem;
          color: var(--navy);
          margin-bottom: 0.25rem;
        }

        .sm-action-copy span {
          display: block;
          font-size: 0.85rem;
          color: var(--ink-muted);
        }

        /* Tilted Continuous Marquee Ribbon */
        .sm-ticker-wrap {
          padding: 1.25rem 0;
          overflow: hidden;
        }

        .sm-ticker {
          background: var(--navy);
          color: #fff;
          padding: 1rem 0;
          overflow: hidden;
          border-block: 1px solid rgba(197, 155, 39, 0.32);
          transform: rotate(-1.35deg) scale(1.02);
          box-shadow: 0 14px 30px rgba(20, 33, 61, 0.12);
        }

        .sm-ticker-track {
          display: flex;
          width: max-content;
          animation: smMarqueeScroll 26s linear infinite;
        }

        .sm-ticker:hover .sm-ticker-track {
          animation-play-state: paused;
        }

        .sm-ticker-group {
          display: flex;
          align-items: center;
          gap: 2.25rem;
          padding-right: 2.25rem;
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 1.2rem;
          white-space: nowrap;
        }

        .sm-ticker-dot {
          color: var(--gold-light);
          font-style: normal;
          font-size: 0.85rem;
        }

        @keyframes smMarqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* Stats Strip */
        .sm-stats-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 18px;
          overflow: hidden;
          margin-bottom: 4.5rem;
        }

        .sm-stat-box {
          padding: 1.65rem 1.5rem;
          border-right: 1px solid var(--border);
        }

        .sm-stat-box:last-child {
          border-right: none;
        }

        .sm-stat-box strong {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.85rem;
          color: var(--navy);
          margin-bottom: 0.25rem;
        }

        .sm-stat-box span {
          font-size: 0.84rem;
          color: var(--ink-muted);
        }

        /* 3-Category Strip ("More than dance") */
        .sm-cat-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .sm-cat-card {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 1.25rem 1.35rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          cursor: pointer;
          text-align: left;
          transition: all 0.22s ease;
        }

        .sm-cat-card:hover {
          border-color: var(--navy);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(20, 33, 61, 0.07);
        }

        .sm-cat-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .sm-cat-thumb {
          width: 68px;
          height: 68px;
          border-radius: 14px;
          overflow: hidden;
          background: var(--navy);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sm-cat-thumb svg {
          width: 26px;
          height: 26px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.85;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .sm-cat-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sm-cat-left strong {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: var(--navy);
          margin-bottom: 0.2rem;
        }

        .sm-cat-left span {
          display: block;
          font-size: 0.82rem;
          color: var(--ink-muted);
          line-height: 1.4;
        }

        .sm-cat-arrow {
          color: var(--navy);
          font-size: 1.1rem;
          font-weight: 700;
        }

        /* Special Event & Awards Cards */
        .sm-awards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5rem;
        }

        .sm-award-card {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          text-align: left;
          padding: 0;
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }

        .sm-award-card:hover {
          border-color: var(--gold);
          transform: translateY(-3px);
          box-shadow: 0 16px 34px rgba(20, 33, 61, 0.08);
        }

        .sm-award-img {
          aspect-ratio: 16 / 10;
          width: 100%;
          overflow: hidden;
          background: var(--navy);
        }

        .sm-award-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sm-award-body {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          justify-content: space-between;
          gap: 0.85rem;
        }

        .sm-award-body small {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--gold);
          margin-bottom: 0.35rem;
        }

        .sm-award-body h3 {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          color: var(--navy);
          margin: 0 0 0.45rem;
        }

        .sm-award-body p {
          margin: 0;
          font-size: 0.86rem;
          line-height: 1.55;
          color: var(--ink-muted);
        }

        /* Vertical Videos Strip ("See them perform") */
        .sm-videos-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .sm-video-card {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .sm-video-frame {
          position: relative;
          aspect-ratio: 9 / 15;
          border-radius: 18px;
          overflow: hidden;
          background: #0e172c;
          border: 1px solid var(--border);
          box-shadow: 0 12px 28px rgba(20, 33, 61, 0.08);
        }

        .sm-video-frame video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sm-video-expand {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: rgba(20, 33, 61, 0.85);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 999px;
          padding: 0.32rem 0.7rem;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
        }

        .sm-video-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--navy);
        }

        /* About Maddy Kasare */
        .sm-master-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 3.5rem;
          align-items: center;
        }

        .sm-master-photo-wrap {
          background: #fff;
          padding: 0.85rem;
          border-radius: 22px;
          border: 1px solid var(--border);
          box-shadow: 0 20px 44px rgba(20, 33, 61, 0.1);
        }

        .sm-master-photo {
          aspect-ratio: 4 / 5;
          border-radius: 16px;
          overflow: hidden;
          background: #0e172c;
        }

        .sm-master-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .sm-master-bullets {
          list-style: none;
          padding: 0;
          margin: 1.5rem 0 2rem;
          display: grid;
          gap: 0.65rem;
        }

        .sm-master-bullets li {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--navy);
        }

        .sm-master-bullets li::before {
          content: "★";
          color: var(--gold);
          font-size: 0.9rem;
        }

        /* Reviews Section */
        .sm-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.35rem;
        }

        .sm-review-card {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.25rem;
        }

        .sm-stars {
          color: var(--gold);
          letter-spacing: 0.14em;
          font-size: 0.92rem;
          margin-bottom: 0.85rem;
        }

        .sm-review-quote {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          line-height: 1.48;
          color: var(--navy);
          margin: 0;
        }

        .sm-review-tag {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--gold);
        }

        /* Single Branch Card */
        .sm-branch-single {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 1.85rem 2rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          max-width: 820px;
          box-shadow: 0 14px 32px rgba(20, 33, 61, 0.05);
        }

        .sm-branch-left {
          display: flex;
          align-items: flex-start;
          gap: 1.15rem;
          max-width: 560px;
        }

        /* Instagram Banner */
        .sm-ig-banner {
          background: var(--navy);
          color: #fff;
          border-radius: 24px;
          padding: 2.75rem 3rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.75rem;
          position: relative;
          overflow: hidden;
        }

        .sm-ig-banner::after {
          content: "";
          position: absolute;
          right: -40px;
          top: -40px;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 1px solid rgba(197, 155, 39, 0.25);
          pointer-events: none;
        }

        .sm-ig-handle {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.78);
          margin-bottom: 0.45rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .sm-ig-banner h2 {
          font-family: var(--font-serif);
          font-size: clamp(1.85rem, 3.5vw, 2.75rem);
          margin: 0 0 0.45rem;
          line-height: 1.1;
        }

        .sm-ig-banner h2 span {
          color: var(--gold-light);
        }

        .sm-ig-banner p {
          margin: 0;
          color: rgba(255, 255, 255, 0.76);
          font-size: 0.95rem;
        }

        .sm-btn-gold {
          background: var(--gold);
          color: var(--navy-deep);
          border: none;
          border-radius: 999px;
          padding: 0.95rem 1.85rem;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .sm-btn-gold:hover {
          background: var(--gold-light);
          transform: translateY(-1px);
        }

        /* Dedicated Sub-Page Styles */
        .sm-subpage {
          padding: 3rem 0 5.5rem;
        }

        .sm-back-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 2.25rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border);
        }

        .sm-fee-category {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 0 12px 30px rgba(20, 33, 61, 0.04);
        }

        .sm-fee-header {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }

        .sm-fee-header h3 {
          font-family: var(--font-serif);
          font-size: 1.65rem;
          color: var(--navy);
          margin: 0;
        }

        .sm-fee-badge {
          background: var(--gold-soft);
          color: var(--navy);
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.38rem 0.85rem;
          border-radius: 999px;
        }

        .sm-fee-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 1.1rem;
        }

        .sm-fee-item {
          background: var(--bg-cream);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.85rem;
        }

        .sm-fee-item strong {
          font-size: 1.05rem;
          color: var(--navy);
          display: block;
        }

        .sm-fee-price {
          font-family: var(--font-serif);
          font-size: 1.65rem;
          font-weight: 700;
          color: var(--navy);
          margin: 0.35rem 0;
        }

        .sm-fee-meta-box {
          margin-top: 1.35rem;
          background: var(--navy);
          color: #fff;
          border-radius: 14px;
          padding: 1.15rem 1.4rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          font-size: 0.88rem;
        }

        .sm-fee-meta-box span strong {
          color: var(--gold-light);
        }

        /* Forms inside Subpages */
        .sm-form-card {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 2.25rem;
          box-shadow: 0 16px 38px rgba(20, 33, 61, 0.05);
        }

        .sm-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.15rem;
        }

        .sm-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .sm-field-full {
          grid-column: 1 / -1;
        }

        .sm-field span {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--navy);
        }

        .sm-field input,
        .sm-field select {
          width: 100%;
          padding: 0.82rem 0.95rem;
          border-radius: 12px;
          border: 1px solid rgba(20, 33, 61, 0.22);
          background: var(--bg-cream);
          font-family: var(--font-sans);
          font-size: 0.94rem;
          color: var(--navy);
          outline: none;
        }

        .sm-field input:focus,
        .sm-field select:focus {
          border-color: var(--gold);
          background: #fff;
        }

        /* Footer */
        .sm-footer {
          background: var(--navy-deep);
          color: rgba(255, 255, 255, 0.78);
          padding: 3rem 0 6rem;
          margin-top: 2rem;
        }

        .sm-footer-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .sm-footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .sm-footer-links a,
        .sm-footer-links button {
          background: none;
          border: none;
          padding: 0;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          font-family: var(--font-sans);
          font-size: 0.86rem;
          cursor: pointer;
        }

        .sm-footer-links a:hover,
        .sm-footer-links button:hover {
          color: var(--gold-light);
        }

        /* Desktop Floating Quick Action Buttons */
        .sm-fab-wrap {
          position: fixed;
          right: 1.15rem;
          bottom: 1.15rem;
          z-index: 45;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .sm-fab {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: #fff;
          font-size: 1.1rem;
          box-shadow: 0 10px 24px rgba(14, 23, 44, 0.35);
          transition: transform 0.2s ease;
        }

        .sm-fab:hover {
          transform: translateY(-2px);
        }

        /* Mobile Bottom Action Bar */
        .sm-mobile-bottom-bar {
          display: none;
          position: fixed;
          left: 0.75rem;
          right: 0.75rem;
          bottom: 0.75rem;
          z-index: 48;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(10px);
          border: 1px solid var(--border);
          border-radius: 999px;
          padding: 0.38rem;
          gap: 0.5rem;
          box-shadow: 0 14px 32px rgba(20, 33, 61, 0.18);
        }

        .sm-mobile-bar-demo {
          flex: 1;
          background: var(--navy);
          color: #fff;
          border: none;
          border-radius: 999px;
          padding: 0.78rem 1rem;
          font-family: var(--font-sans);
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
        }

        .sm-mobile-bar-call {
          background: #fff;
          color: var(--navy);
          border: 1.5px solid rgba(20, 33, 61, 0.24);
          border-radius: 999px;
          padding: 0.78rem 1.25rem;
          font-family: var(--font-sans);
          font-size: 0.88rem;
          font-weight: 700;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
        }

        .sm-live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }

        /* Lightbox */
        .sm-lightbox {
          position: fixed;
          inset: 0;
          z-index: 70;
          background: rgba(10, 17, 34, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .sm-lightbox-card {
          max-width: min(860px, 95vw);
          background: #0e172c;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 18px;
          overflow: hidden;
          color: #fff;
        }

        .sm-lightbox-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.2rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }

        .sm-lightbox-media {
          max-height: 76vh;
          width: 100%;
          object-fit: contain;
          display: block;
          background: #000;
        }

        @media (max-width: 1024px) {
          .sm-nav-links,
          .sm-nav-cta {
            display: none;
          }

          .sm-menu-toggle {
            display: inline-flex;
          }

          .sm-hero-grid,
          .sm-master-grid {
            grid-template-columns: 1fr;
          }

          .sm-action-grid,
          .sm-cat-grid,
          .sm-awards-grid,
          .sm-reviews-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .sm-videos-grid,
          .sm-stats-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .sm-stat-box:nth-child(2) {
            border-right: none;
          }
        }

        @media (max-width: 640px) {
          .sm-container {
            width: min(1200px, 100% - 2rem);
          }

          .sm-hero {
            padding: 2.25rem 0 3.5rem;
          }

          .sm-hero-buttons {
            flex-direction: column;
            width: 100%;
          }

          .sm-hero-buttons .sm-btn-primary,
          .sm-hero-buttons .sm-btn-outline {
            width: 100%;
          }

          .sm-fab-wrap {
            display: none;
          }

          .sm-mobile-bottom-bar {
            display: flex;
          }

          .sm-action-grid,
          .sm-cat-grid,
          .sm-awards-grid,
          .sm-videos-grid,
          .sm-reviews-grid,
          .sm-stats-strip,
          .sm-form-grid {
            grid-template-columns: 1fr;
          }

          .sm-stat-box {
            border-right: none;
            border-bottom: 1px solid var(--border);
          }

          .sm-ig-banner {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>

      {showCurtain && (
        <StageCurtainIntro
          key={curtainKey}
          onComplete={() => setShowCurtain(false)}
        />
      )}

      {/* Header */}
      <header className="sm-navbar">
        <div className="sm-container sm-navbar-inner">
          <button
            type="button"
            className="sm-brand"
            onClick={() => navigateTo("home")}
          >
            <img
              src="/logo.png"
              alt="SM Dance Academy"
              className="sm-brand-logo"
            />
            <span className="sm-brand-text">
              <strong>SM Dance Academy</strong>
              <span>Cuffe Parade, Mumbai</span>
            </span>
          </button>

          <nav className="sm-nav-links" aria-label="Primary Navigation">
            <button
              type="button"
              className={`sm-nav-btn ${activePage === "fees" ? "is-active" : ""}`}
              onClick={() => navigateTo("fees")}
            >
              Classes &amp; Fees
            </button>
            <button
              type="button"
              className={`sm-nav-btn ${activePage === "rental" ? "is-active" : ""}`}
              onClick={() => navigateTo("rental")}
            >
              Studio Rental
            </button>
            <button
              type="button"
              className={`sm-nav-btn ${activePage === "achievements" ? "is-active" : ""}`}
              onClick={() => navigateTo("achievements")}
            >
              Achievements
            </button>
            <button
              type="button"
              className={`sm-nav-btn ${activePage === "videos" ? "is-active" : ""}`}
              onClick={() => navigateTo("videos")}
            >
              Photos &amp; Videos
            </button>
            <button
              type="button"
              className="sm-nav-btn"
              onClick={goToAboutMaster}
            >
              About Maddy Kasare
            </button>
            <button
              type="button"
              className={`sm-nav-btn ${activePage === "branch" ? "is-active" : ""}`}
              onClick={() => navigateTo("branch")}
            >
              Branch
            </button>
          </nav>

          <button
            type="button"
            className="sm-nav-cta"
            onClick={() => navigateTo("demo")}
          >
            Book a free demo
          </button>

          <button
            type="button"
            className="sm-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="sm-menu-bars" aria-hidden="true">
              <span />
              <span />
            </span>
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Mobile Slide-Down Drawer */}
        <div className={`sm-mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}>
          <div className="sm-mobile-drawer-list">
            <button
              type="button"
              className={`sm-mobile-drawer-link ${activePage === "home" ? "is-active" : ""}`}
              onClick={() => navigateTo("home")}
            >
              <span>Home</span>
              <span>→</span>
            </button>
            <button
              type="button"
              className={`sm-mobile-drawer-link ${activePage === "fees" ? "is-active" : ""}`}
              onClick={() => navigateTo("fees")}
            >
              <span>Classes &amp; Fees</span>
              <span>→</span>
            </button>
            <button
              type="button"
              className={`sm-mobile-drawer-link ${activePage === "rental" ? "is-active" : ""}`}
              onClick={() => navigateTo("rental")}
            >
              <span>Studio Rental</span>
              <span>→</span>
            </button>
            <button
              type="button"
              className={`sm-mobile-drawer-link ${activePage === "achievements" ? "is-active" : ""}`}
              onClick={() => navigateTo("achievements")}
            >
              <span>Achievements</span>
              <span>→</span>
            </button>
            <button
              type="button"
              className={`sm-mobile-drawer-link ${activePage === "videos" ? "is-active" : ""}`}
              onClick={() => navigateTo("videos")}
            >
              <span>Photos &amp; Videos</span>
              <span>→</span>
            </button>
            <button
              type="button"
              className="sm-mobile-drawer-link"
              onClick={goToAboutMaster}
            >
              <span>About Maddy Kasare</span>
              <span>→</span>
            </button>
            <button
              type="button"
              className={`sm-mobile-drawer-link ${activePage === "branch" ? "is-active" : ""}`}
              onClick={() => navigateTo("branch")}
            >
              <span>Branch &amp; Directions</span>
              <span>→</span>
            </button>
          </div>
          <button
            type="button"
            className="sm-mobile-drawer-cta"
            onClick={() => navigateTo("demo")}
          >
            Book a free demo class
          </button>
        </div>
      </header>

      {/* ==================== HOME VIEW ==================== */}
      {activePage === "home" && (
        <main>
          {/* Editorial Split Hero with /new.png */}
          <section className="sm-hero">
            <div className="sm-hero-watermark" aria-hidden="true">
              SM Dance
            </div>
            <div className="sm-container sm-hero-grid">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Cuffe Parade, Mumbai
                </p>
                <h1>Dance classes that build confidence on stage.</h1>
                <p className="sm-hero-desc">
                  Kids Dance, Adult Dance, Ladies Dance, Zumba &amp; Event Choreography led by{" "}
                  <strong>Maddy Kasare</strong>.{" "}
                  <strong>Book your free demo class today.</strong>
                </p>
                <div className="sm-hero-buttons">
                  <button
                    type="button"
                    className="sm-btn-primary"
                    onClick={() => navigateTo("demo")}
                  >
                    Book a free demo class
                  </button>
                  <button
                    type="button"
                    className="sm-btn-outline"
                    onClick={() => navigateTo("fees")}
                  >
                    See timings &amp; fees
                  </button>
                </div>
              </div>

              <div className="sm-hero-visual">
                <div className="sm-hero-frame">
                  <img
                    src="/new.png"
                    alt="SM Dance Academy live performance and choreography"
                  />
                </div>
                <div className="sm-float-badge-top">
                  <small>Follow on Instagram</small>
                  <strong>26.8K+ Dancers &amp; Fans</strong>
                </div>
                <div className="sm-float-badge-bottom">
                  <span className="sm-float-trophy">★</span>
                  <div>
                    <small>Fully Air Conditioned Studio</small>
                    <strong>SM Dance Academy · Mumbai</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What Would You Like To Do? (Opens Dedicated Pages) */}
          <section className="sm-section">
            <div className="sm-container">
              <div className="sm-section-top">
                <div>
                  <h2 className="sm-section-title">What would you like to do?</h2>
                  <p className="sm-section-sub">
                    Tap any card to open its dedicated page.
                  </p>
                </div>
              </div>

              <div className="sm-action-grid">
                <button
                  type="button"
                  className="sm-action-card"
                  onClick={() => navigateTo("fees")}
                >
                  <div className="sm-action-icon">
                    <CardIcon name="clock" />
                  </div>
                  <div className="sm-action-copy">
                    <strong>Timings &amp; fees</strong>
                    <span>
                      Regular Monthly (from ₹1,200), Private &amp; Weekend Batches
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  className="sm-action-card is-highlighted"
                  onClick={() => navigateTo("demo")}
                >
                  <div className="sm-action-icon">
                    <CardIcon name="spark" />
                  </div>
                  <div className="sm-action-copy">
                    <strong>Book a free demo</strong>
                    <span>Experience a class with Maddy Kasare</span>
                  </div>
                </button>

                <button
                  type="button"
                  className="sm-action-card"
                  onClick={() => navigateTo("rental")}
                >
                  <div className="sm-action-icon">
                    <CardIcon name="pin" />
                  </div>
                  <div className="sm-action-copy">
                    <strong>Studio rental</strong>
                    <span>AC studio space from ₹1,500 / hour</span>
                  </div>
                </button>

                <a className="sm-action-card" href={PHONE_LINK}>
                  <div className="sm-action-icon">
                    <CardIcon name="phone" />
                  </div>
                  <div className="sm-action-copy">
                    <strong>Call us</strong>
                    <span>{PHONE_DISPLAY}</span>
                  </div>
                </a>

                <button
                  type="button"
                  className="sm-action-card"
                  onClick={() => navigateTo("videos")}
                >
                  <div className="sm-action-icon">
                    <CardIcon name="play" />
                  </div>
                  <div className="sm-action-copy">
                    <strong>Watch performances</strong>
                    <span>Choreography reels &amp; studio videos</span>
                  </div>
                </button>

                <button
                  type="button"
                  className="sm-action-card"
                  onClick={() => navigateTo("achievements")}
                >
                  <div className="sm-action-icon">
                    <CardIcon name="trophy" />
                  </div>
                  <div className="sm-action-copy">
                    <strong>Our achievements</strong>
                    <span>Awards, trophies &amp; studio gallery</span>
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* Tilted Continuous Scrolling Marquee Ribbon */}
          <div className="sm-ticker-wrap" aria-hidden="true">
            <div className="sm-ticker">
              <div className="sm-ticker-track">
                {[0, 1].map((loopIndex) => (
                  <div className="sm-ticker-group" key={loopIndex}>
                    {tickerStyles.map((styleName) => (
                      <span
                        key={`${loopIndex}-${styleName}`}
                        style={{ display: "inline-flex", alignItems: "center", gap: "2.25rem" }}
                      >
                        <span>{styleName}</span>
                        <span className="sm-ticker-dot">✦</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Strip + 3 Segregated Program Categories */}
          <section className="sm-section">
            <div className="sm-container">
              <div className="sm-stats-strip">
                <div className="sm-stat-box">
                  <strong>12 / mo</strong>
                  <span>MWF regular sessions (1 hr each)</span>
                </div>
                <div className="sm-stat-box">
                  <strong>100% AC</strong>
                  <span>Fully air-conditioned Cuffe Parade studio</span>
                </div>
                <div className="sm-stat-box">
                  <strong>1 Branch</strong>
                  <span>Badhwar Park, Cuffe Parade, Mumbai</span>
                </div>
                <div className="sm-stat-box">
                  <strong>26.8K</strong>
                  <span>Instagram followers &amp; community</span>
                </div>
              </div>

              <div className="sm-section-top">
                <div>
                  <p className="sm-kicker">
                    <span className="sm-kicker-line" />
                    Programs &amp; Studio Space
                  </p>
                  <h2 className="sm-section-title">
                    Regular batches, private coaching &amp; studio rental
                  </h2>
                </div>
                <button
                  type="button"
                  className="sm-btn-outline"
                  onClick={() => navigateTo("fees")}
                >
                  See all timings &amp; fees
                </button>
              </div>

              <div className="sm-cat-grid">
                <button
                  type="button"
                  className="sm-cat-card"
                  onClick={() => navigateTo("fees")}
                >
                  <div className="sm-cat-left">
                    <div className="sm-cat-thumb">
                      <img src="/ambience-1.png" alt="Regular Monthly Classes" />
                    </div>
                    <div>
                      <strong>Regular Monthly Classes</strong>
                      <span>Kids, Adult, Ladies &amp; Zumba · from ₹1,200/mo</span>
                    </div>
                  </div>
                  <span className="sm-cat-arrow">→</span>
                </button>

                <button
                  type="button"
                  className="sm-cat-card"
                  onClick={() => navigateTo("fees")}
                >
                  <div className="sm-cat-left">
                    <div className="sm-cat-thumb">
                      <CardIcon name="star" />
                    </div>
                    <div>
                      <strong>Private &amp; Weekend Batches</strong>
                      <span>1-on-1 from ₹700/hr · Weekend from ₹1,500/mo</span>
                    </div>
                  </div>
                  <span className="sm-cat-arrow">→</span>
                </button>

                <button
                  type="button"
                  className="sm-cat-card"
                  onClick={() => navigateTo("rental")}
                >
                  <div className="sm-cat-left">
                    <div className="sm-cat-thumb">
                      <img src="/ambience-2.png" alt="Studio Rental" />
                    </div>
                    <div>
                      <strong>Studio Rental</strong>
                      <span>1 Hr ₹1,500 · 3 Hrs ₹4,000 · 5 Hrs ₹6,500</span>
                    </div>
                  </div>
                  <span className="sm-cat-arrow">→</span>
                </button>
              </div>
            </div>
          </section>

          {/* Special Event & Show Choreography (Wedding, School Annual, Corporate Shows) */}
          <section className="sm-section sm-section-alt" id="event-choreography">
            <div className="sm-container">
              <div className="sm-section-top">
                <div>
                  <p className="sm-kicker">
                    <span className="sm-kicker-line" />
                    Custom Productions &amp; Events
                  </p>
                  <h2 className="sm-section-title">
                    Wedding, school annual &amp; corporate choreography
                  </h2>
                  <p className="sm-section-sub">
                    End-to-end song editing, rehearsals, and stage direction led by Maddy
                    Kasare.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    "Hello SM Dance Academy, I would like to enquire about Event / Show Choreography.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm-btn-outline"
                >
                  Enquire for events →
                </a>
              </div>

              <div className="sm-awards-grid">
                {specialEventChoreography.map((ev) => (
                  <a
                    key={ev.title}
                    href={buildWhatsAppUrl(ev.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm-award-card"
                  >
                    <div className="sm-award-img">
                      <img src={ev.image} alt={ev.title} loading="lazy" />
                    </div>
                    <div className="sm-award-body">
                      <div>
                        <small>{ev.tag}</small>
                        <h3>{ev.title}</h3>
                        <p>{ev.description}</p>
                      </div>
                      <span
                        style={{
                          fontSize: "0.84rem",
                          fontWeight: 700,
                          color: "var(--navy)",
                        }}
                      >
                        Book on WhatsApp →
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Awards & Big Stages */}
          <section className="sm-section">
            <div className="sm-container">
              <div className="sm-section-top">
                <div>
                  <p className="sm-kicker">
                    <span className="sm-kicker-line" />
                    Proud moments
                  </p>
                  <h2 className="sm-section-title">Awards &amp; big stages</h2>
                </div>
                <button
                  type="button"
                  className="sm-btn-outline"
                  onClick={() => navigateTo("achievements")}
                >
                  See all 8 achievements
                </button>
              </div>

              <div className="sm-awards-grid">
                {achievementItems.slice(0, 3).map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    className="sm-award-card"
                    onClick={() => navigateTo("achievements")}
                  >
                    <div className="sm-award-img">
                      <img src={item.src} alt={item.title} loading="lazy" />
                    </div>
                    <div className="sm-award-body">
                      <div>
                        <small>{item.year}</small>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* See Them Perform (Videos) */}
          <section className="sm-section sm-section-alt">
            <div className="sm-container">
              <div className="sm-section-top">
                <div>
                  <p className="sm-kicker">
                    <span className="sm-kicker-line" />
                    Watch
                  </p>
                  <h2 className="sm-section-title">See them perform</h2>
                </div>
                <button
                  type="button"
                  className="sm-btn-outline"
                  onClick={() => navigateTo("videos")}
                >
                  All 6 videos
                </button>
              </div>

              <div className="sm-videos-grid">
                {galleryVideos.slice(0, 4).map((vid) => (
                  <div key={vid.src} className="sm-video-card">
                    <div className="sm-video-frame">
                      <video
                        src={vid.src}
                        controls
                        playsInline
                        preload="metadata"
                      />
                      <button
                        type="button"
                        className="sm-video-expand"
                        onClick={() => setLightboxItem(vid)}
                      >
                        Expand
                      </button>
                    </div>
                    <span className="sm-video-title">{vid.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About Maddy Kasare (/master.jpg) */}
          <section className="sm-section" id="about-master">
            <div className="sm-container sm-master-grid">
              <div className="sm-master-photo-wrap">
                <div className="sm-master-photo">
                  <img
                    src="/master.jpg"
                    alt="Maddy Kasare — Founder & Master Choreographer at SM Dance Academy"
                  />
                </div>
              </div>

              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Founder &amp; master choreographer
                </p>
                <h2 className="sm-section-title">Maddy Kasare</h2>
                <p
                  style={{
                    color: "var(--ink-muted)",
                    lineHeight: 1.7,
                    fontSize: "1.02rem",
                    marginTop: "1rem",
                  }}
                >
                  Maddy Kasare leads SM Dance Academy in Cuffe Parade, Mumbai with a focus on
                  musicality, discipline, and stage-ready confidence. From young kids stepping
                  onto the dance floor for the first time to ladies’ fitness batches,
                  weddings, school annual days, and corporate productions, every routine is
                  crafted to bring out each dancer’s best.
                </p>

                <ul className="sm-master-bullets">
                  <li>Founder &amp; Lead Choreographer at SM Dance Academy</li>
                  <li>Kids, Adults, Ladies Dance &amp; Zumba Specialist</li>
                  <li>Wedding, School Annual &amp; Corporate Show Choreographer</li>
                </ul>

                <div className="sm-hero-buttons">
                  <button
                    type="button"
                    className="sm-btn-primary"
                    onClick={() => navigateTo("demo")}
                  >
                    Train with Maddy Kasare
                  </button>
                  <button
                    type="button"
                    className="sm-btn-outline"
                    onClick={() => navigateTo("fees")}
                  >
                    View class fees
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Reviews Section */}
          <section className="sm-section sm-section-alt">
            <div className="sm-container">
              <div className="sm-section-top">
                <div>
                  <p className="sm-kicker">
                    <span className="sm-kicker-line" />
                    What students &amp; parents say
                  </p>
                  <h2 className="sm-section-title">
                    Trusted by dancers across South Mumbai
                  </h2>
                </div>
              </div>

              <div className="sm-reviews-grid">
                {parentReviews.map((rev) => (
                  <article key={rev.tag} className="sm-review-card">
                    <div>
                      <div className="sm-stars" aria-label="5 out of 5 stars">
                        ★★★★★
                      </div>
                      <p className="sm-review-quote">{rev.quote}</p>
                    </div>
                    <span className="sm-review-tag">{rev.tag}</span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Single Branch Section */}
          <section className="sm-section">
            <div className="sm-container">
              <div className="sm-section-top">
                <div>
                  <p className="sm-kicker">
                    <span className="sm-kicker-line" />
                    Visit us
                  </p>
                  <h2 className="sm-section-title">Our studio branch</h2>
                  <p className="sm-section-sub">
                    Fully air-conditioned dance floor in the heart of Cuffe Parade, Mumbai.
                  </p>
                </div>
              </div>

              <div className="sm-branch-single">
                <div className="sm-branch-left">
                  <div className="sm-action-icon">
                    <CardIcon name="pin" />
                  </div>
                  <div>
                    <small
                      style={{
                        color: "var(--gold)",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        letterSpacing: "0.06em",
                      }}
                    >
                      CUFFE PARADE · MUMBAI
                    </small>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.45rem",
                        margin: "0.2rem 0 0.4rem",
                        color: "var(--navy)",
                      }}
                    >
                      SM Dance Academy — Badhwar Park
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.9rem",
                        color: "var(--ink-muted)",
                        lineHeight: 1.55,
                      }}
                    >
                      {STUDIO_ADDRESS}
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <a
                    href={DIRECTIONS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm-btn-primary"
                  >
                    Open Google Maps →
                  </a>
                  <button
                    type="button"
                    className="sm-btn-outline"
                    onClick={() => navigateTo("branch")}
                  >
                    Branch details
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Instagram Follow Banner (26.8K Followers) */}
          <section className="sm-section">
            <div className="sm-container">
              <div className="sm-ig-banner">
                <div>
                  <div className="sm-ig-handle">
                    <span>◎</span>
                    <span>@s_m_danceacademy</span>
                  </div>
                  <h2>
                    Join <span>26.8K</span> followers
                  </h2>
                  <p>
                    New routines, stage shows, and behind-the-scenes reels every week.
                  </p>
                </div>

                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm-btn-gold"
                >
                  Follow on Instagram
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== PAGE 2: TIMINGS & FEES ==================== */}
      {activePage === "fees" && (
        <main className="sm-subpage">
          <div className="sm-container">
            <div className="sm-back-bar">
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("home")}
              >
                ← Back to Home
              </button>
              <button
                type="button"
                className="sm-btn-primary"
                onClick={() => navigateTo("demo")}
              >
                Book a free demo class
              </button>
            </div>

            <div className="sm-section-top">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Transparent Fee Structure
                </p>
                <h1 className="sm-section-title">Classes, Timings &amp; Fees</h1>
                <p className="sm-section-sub">
                  Choose between Regular Monthly Classes, 1-on-1 Private Coaching, Weekend
                  Special Batches, or Event Choreography.
                </p>
              </div>
            </div>

            {/* Category 1: Regular Monthly Classes */}
            <section className="sm-fee-category">
              <div className="sm-fee-header">
                <h3>1. Regular Monthly Classes</h3>
                <span className="sm-fee-badge">Monday, Wednesday, Friday</span>
              </div>

              <div className="sm-fee-cards">
                {regularMonthlyClasses.map((cls) => (
                  <div key={cls.name} className="sm-fee-item">
                    <div>
                      <strong>{cls.name}</strong>
                      <div className="sm-fee-price">{cls.fee}</div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.85rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {cls.note}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello SM Dance Academy, I would like to enrol in ${cls.name} (${cls.fee}/month - MWF).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-btn-outline"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      Enquire on WhatsApp
                    </a>
                  </div>
                ))}
              </div>

              <div className="sm-fee-meta-box">
                <span>
                  <strong>Days:</strong> Monday, Wednesday, Friday
                </span>
                <span>
                  <strong>Schedule:</strong> 12 sessions / month · 1 hour per session
                </span>
                <span>
                  <strong>Facility:</strong> Fully Air Conditioned Studio
                </span>
                <span>
                  <strong>Registration Charges:</strong> ₹500
                </span>
              </div>
            </section>

            {/* Category 2: Private Classes */}
            <section className="sm-fee-category">
              <div className="sm-fee-header">
                <h3>2. Private Classes</h3>
                <span className="sm-fee-badge">1-on-1 Personalized Coaching</span>
              </div>

              <div className="sm-fee-cards">
                {privateClasses.map((priv) => (
                  <div key={priv.type} className="sm-fee-item">
                    <div>
                      <strong>{priv.type}</strong>
                      <div className="sm-fee-price">{priv.fee}</div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.85rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {priv.detail}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello SM Dance Academy, I would like to book ${priv.type} (${priv.fee}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-btn-outline"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      Book {priv.type}
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Category 3: Weekend Special Private Batch */}
            <section className="sm-fee-category">
              <div className="sm-fee-header">
                <h3>3. Weekend Special Private Batch</h3>
                <span className="sm-fee-badge">Saturday &amp; Sunday Batches</span>
              </div>

              <div className="sm-fee-cards">
                {weekendSpecialBatches.map((wk) => (
                  <div key={wk.batch} className="sm-fee-item">
                    <div>
                      <strong>{wk.batch}</strong>
                      <div className="sm-fee-price">{wk.fee}</div>
                      <p
                        style={{
                          margin: "0 0 0.35rem",
                          fontSize: "0.82rem",
                          fontWeight: 700,
                          color: "var(--gold)",
                        }}
                      >
                        {wk.classes}
                      </p>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.85rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {wk.detail}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello SM Dance Academy, I would like to join the Weekend Special Private Batch: ${wk.batch} (${wk.classes} - ${wk.fee}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-btn-outline"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      Enquire on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Category 4: Event & Show Choreography */}
            <section className="sm-fee-category">
              <div className="sm-fee-header">
                <h3>4. Event &amp; Show Choreography</h3>
                <span className="sm-fee-badge">Custom Packages · Studio or On-Site</span>
              </div>

              <div className="sm-fee-cards">
                {specialEventChoreography.map((ev) => (
                  <div key={ev.title} className="sm-fee-item">
                    <div>
                      <strong>{ev.title}</strong>
                      <p
                        style={{
                          margin: "0.45rem 0",
                          fontSize: "0.85rem",
                          color: "var(--ink-muted)",
                          lineHeight: 1.5,
                        }}
                      >
                        {ev.description}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(ev.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-btn-outline"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      Get Custom Quote
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      )}

      {/* ==================== PAGE 3: STUDIO RENTAL ==================== */}
      {activePage === "rental" && (
        <main className="sm-subpage">
          <div className="sm-container">
            <div className="sm-back-bar">
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("home")}
              >
                ← Back to Home
              </button>
              <a
                href={DIRECTIONS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="sm-btn-outline"
              >
                View Studio Location →
              </a>
            </div>

            <div className="sm-section-top">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Fully Air-Conditioned Dance Floor
                </p>
                <h1 className="sm-section-title">Studio Rental</h1>
                <p className="sm-section-sub">
                  Rent our mirrored, sound-equipped studio in Cuffe Parade for rehearsals,
                  workshops, auditions, and video shoots.
                </p>
              </div>
            </div>

            {/* Studio Rental Charges Cards */}
            <div className="sm-fee-category">
              <div className="sm-fee-header">
                <h3>Studio Rental Charges</h3>
                <span className="sm-fee-badge">Cuffe Parade · Fully Air Conditioned</span>
              </div>

              <div className="sm-fee-cards">
                {studioRentalPackages.map((pkg) => (
                  <div key={pkg.duration} className="sm-fee-item">
                    <div>
                      <strong>{pkg.duration}</strong>
                      <div className="sm-fee-price">{pkg.fee}</div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.86rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {pkg.idealFor}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello SM Dance Academy, I would like to book Studio Rental for ${pkg.duration} (${pkg.fee}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-btn-primary"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      Book {pkg.duration} Slot
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Rental Quick Booking Form */}
            <div className="sm-form-card">
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.8rem",
                  margin: "0 0 0.5rem",
                  color: "var(--navy)",
                }}
              >
                Check Studio Availability
              </h2>
              <p
                style={{
                  margin: "0 0 1.5rem",
                  color: "var(--ink-muted)",
                  fontSize: "0.94rem",
                }}
              >
                Select your rental duration and preferred time—your request opens directly in
                WhatsApp.
              </p>

              <form onSubmit={handleRentalSubmit} className="sm-form-grid">
                <label className="sm-field">
                  <span>Your Name / Crew Name *</span>
                  <input
                    name="renterName"
                    type="text"
                    required
                    placeholder="Full name or group name"
                  />
                </label>

                <label className="sm-field">
                  <span>Phone Number *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="Your WhatsApp number"
                  />
                </label>

                <label className="sm-field">
                  <span>Rental Duration Package *</span>
                  <select name="packageChoice" required defaultValue="">
                    <option value="">Choose duration</option>
                    <option value="1 Hour — ₹1,500">1 Hour — ₹1,500</option>
                    <option value="3 Hours — ₹4,000">3 Hours — ₹4,000</option>
                    <option value="5 Hours — ₹6,500">5 Hours — ₹6,500</option>
                  </select>
                </label>

                <label className="sm-field">
                  <span>Purpose of Booking *</span>
                  <select name="purpose" required defaultValue="">
                    <option value="">Select purpose</option>
                    <option value="Dance Rehearsal / Practice">
                      Dance Rehearsal / Practice
                    </option>
                    <option value="Reel / Video Shoot">Reel / Video Shoot</option>
                    <option value="Workshop / Masterclass">Workshop / Masterclass</option>
                    <option value="Wedding / Event Practice">
                      Wedding / Event Practice
                    </option>
                  </select>
                </label>

                <label className="sm-field">
                  <span>Preferred Date</span>
                  <input name="preferredDate" type="date" />
                </label>

                <label className="sm-field">
                  <span>Preferred Time Window *</span>
                  <input
                    name="timeSlot"
                    type="text"
                    required
                    placeholder="e.g. 2:00 PM – 5:00 PM"
                  />
                </label>

                <div className="sm-field-full">
                  <button type="submit" className="sm-btn-primary">
                    Send Studio Rental Enquiry on WhatsApp →
                  </button>
                </div>
              </form>

              {rentalSubmittedUrl && (
                <p style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
                  Message prepared! If WhatsApp didn’t open automatically,{" "}
                  <a href={rentalSubmittedUrl} target="_blank" rel="noopener noreferrer">
                    click here to continue
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ==================== PAGE 4: BOOK A FREE DEMO ==================== */}
      {activePage === "demo" && (
        <main className="sm-subpage">
          <div className="sm-container" style={{ maxWidth: "820px" }}>
            <div className="sm-back-bar">
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("home")}
              >
                ← Back to Home
              </button>
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("fees")}
              >
                View Timings &amp; Fees
              </button>
            </div>

            <div className="sm-form-card">
              <p className="sm-kicker">
                <span className="sm-kicker-line" />
                Start Your Dance Journey
              </p>
              <h1 className="sm-section-title" style={{ marginBottom: "0.65rem" }}>
                Book a free demo class
              </h1>
              <p
                style={{
                  margin: "0 0 1.75rem",
                  color: "var(--ink-muted)",
                  lineHeight: 1.6,
                }}
              >
                Fill in the student’s details below and we’ll prepare your WhatsApp booking
                message for SM Dance Academy, Cuffe Parade.
              </p>

              <form onSubmit={handleDemoSubmit} className="sm-form-grid">
                <label className="sm-field">
                  <span>Student Name *</span>
                  <input
                    name="studentName"
                    type="text"
                    required
                    placeholder="Enter student name"
                  />
                </label>

                <label className="sm-field">
                  <span>Age / Age Group *</span>
                  <input
                    name="ageGroup"
                    type="text"
                    required
                    placeholder="e.g. 7 years, Teen, Adult"
                  />
                </label>

                <label className="sm-field">
                  <span>Phone Number *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="Your contact number"
                  />
                </label>

                <label className="sm-field">
                  <span>Class / Choreography Category *</span>
                  <select name="batchCategory" required defaultValue="">
                    <option value="">Choose a category</option>
                    <option value="Kids Dance (₹1,200/month)">
                      Kids Dance (₹1,200/month)
                    </option>
                    <option value="Adult Dance (₹2,000/month)">
                      Adult Dance (₹2,000/month)
                    </option>
                    <option value="Ladies Dance (₹1,500/month)">
                      Ladies Dance (₹1,500/month)
                    </option>
                    <option value="Ladies Zumba (₹1,200/month)">
                      Ladies Zumba (₹1,200/month)
                    </option>
                    <option value="Private Class (Online / Studio / Home)">
                      Private Class (Online / Studio / Home)
                    </option>
                    <option value="Weekend Special Private Batch">
                      Weekend Special Private Batch
                    </option>
                    <option value="Wedding Choreography">Wedding Choreography</option>
                    <option value="School Annual Choreography">
                      School Annual Choreography
                    </option>
                    <option value="Corporate Shows Choreography">
                      Corporate Shows Choreography
                    </option>
                  </select>
                </label>

                <label className="sm-field sm-field-full">
                  <span>Preferred Days / Time *</span>
                  <select name="preferredTiming" required defaultValue="">
                    <option value="">Choose preferred days</option>
                    <option value="Monday, Wednesday, Friday (Regular Batch)">
                      Monday, Wednesday, Friday (Regular Batch)
                    </option>
                    <option value="Saturday Only (Weekend Batch)">
                      Saturday Only (Weekend Batch)
                    </option>
                    <option value="Sunday Only (Weekend Batch)">
                      Sunday Only (Weekend Batch)
                    </option>
                    <option value="Saturday + Sunday (Weekend Batch)">
                      Saturday + Sunday (Weekend Batch)
                    </option>
                    <option value="Flexible Private / Event Slot">
                      Flexible Private / Event Slot
                    </option>
                  </select>
                </label>

                <div className="sm-field-full">
                  <button type="submit" className="sm-btn-primary">
                    Continue on WhatsApp →
                  </button>
                </div>
              </form>

              {demoSubmittedUrl && (
                <p style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
                  Your demo request is ready! If WhatsApp didn’t open,{" "}
                  <a href={demoSubmittedUrl} target="_blank" rel="noopener noreferrer">
                    click here to send
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ==================== PAGE 5: ACHIEVEMENTS & AMBIENCE ==================== */}
      {activePage === "achievements" && (
        <main className="sm-subpage">
          <div className="sm-container">
            <div className="sm-back-bar">
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("home")}
              >
                ← Back to Home
              </button>
              <button
                type="button"
                className="sm-btn-primary"
                onClick={() => navigateTo("demo")}
              >
                Join SM Dance Academy
              </button>
            </div>

            <div className="sm-section-top">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Awards, Competitions &amp; Studio Space
                </p>
                <h1 className="sm-section-title">Achievements &amp; Studio Ambience</h1>
                <p className="sm-section-sub">
                  Tap any photo to inspect full screen.
                </p>
              </div>
            </div>

            <div className="sm-awards-grid" style={{ marginBottom: "4rem" }}>
              {achievementItems.map((ach) => (
                <button
                  key={ach.src}
                  type="button"
                  className="sm-award-card"
                  onClick={() =>
                    setLightboxItem({
                      type: "image",
                      src: ach.src,
                      title: ach.title,
                      subtitle: ach.description,
                    })
                  }
                >
                  <div className="sm-award-img">
                    <img src={ach.src} alt={ach.title} loading="lazy" />
                  </div>
                  <div className="sm-award-body">
                    <div>
                      <small>{ach.year}</small>
                      <h3>{ach.title}</h3>
                      <p>{ach.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="sm-section-top">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Inside Our Cuffe Parade Studio
                </p>
                <h2 className="sm-section-title">Training Ambience</h2>
              </div>
            </div>

            <div className="sm-awards-grid">
              {ambienceSlides.map((slide) => (
                <button
                  key={slide.src}
                  type="button"
                  className="sm-award-card"
                  onClick={() =>
                    setLightboxItem({
                      type: "image",
                      src: slide.src,
                      title: slide.title,
                      subtitle: slide.caption,
                    })
                  }
                >
                  <div className="sm-award-img">
                    <img src={slide.src} alt={slide.title} loading="lazy" />
                  </div>
                  <div className="sm-award-body">
                    <div>
                      <small>{slide.tag}</small>
                      <h3>{slide.title}</h3>
                      <p>{slide.caption}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* ==================== PAGE 6: PHOTOS & VIDEOS ==================== */}
      {activePage === "videos" && (
        <main className="sm-subpage">
          <div className="sm-container">
            <div className="sm-back-bar">
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("home")}
              >
                ← Back to Home
              </button>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="sm-btn-primary"
              >
                Watch more on Instagram (26.8K) →
              </a>
            </div>

            <div className="sm-section-top">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Choreography &amp; Reels
                </p>
                <h1 className="sm-section-title">Watch SM Dance Academy Perform</h1>
                <p className="sm-section-sub">
                  Play any performance video directly or expand it to full screen.
                </p>
              </div>
            </div>

            <div className="sm-videos-grid">
              {galleryVideos.map((vid) => (
                <div key={vid.src} className="sm-video-card">
                  <div className="sm-video-frame">
                    <video
                      src={vid.src}
                      controls
                      playsInline
                      preload="metadata"
                    />
                    <button
                      type="button"
                      className="sm-video-expand"
                      onClick={() => setLightboxItem(vid)}
                    >
                      Expand
                    </button>
                  </div>
                  <span className="sm-video-title">{vid.title}</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--ink-muted)" }}>
                    {vid.subtitle}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* ==================== PAGE 7: BRANCH & LOCATION ==================== */}
      {activePage === "branch" && (
        <main className="sm-subpage">
          <div className="sm-container" style={{ maxWidth: "880px" }}>
            <div className="sm-back-bar">
              <button
                type="button"
                className="sm-btn-outline"
                onClick={() => navigateTo("home")}
              >
                ← Back to Home
              </button>
              <button
                type="button"
                className="sm-btn-primary"
                onClick={() => navigateTo("demo")}
              >
                Book a free demo class
              </button>
            </div>

            <div className="sm-section-top">
              <div>
                <p className="sm-kicker">
                  <span className="sm-kicker-line" />
                  Visit Our Studio
                </p>
                <h1 className="sm-section-title">Cuffe Parade Branch, Mumbai</h1>
              </div>
            </div>

            <div className="sm-fee-category">
              <div className="sm-fee-header">
                <h3>SM Dance Academy — Main Studio</h3>
                <span className="sm-fee-badge">Fully Air Conditioned Studio</span>
              </div>

              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.65,
                  color: "var(--navy)",
                  margin: "0 0 1.5rem",
                }}
              >
                <strong>Address:</strong> {STUDIO_ADDRESS}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "1rem",
                  marginBottom: "1.75rem",
                }}
              >
                <div className="sm-fee-item">
                  <strong>Regular Batch Days</strong>
                  <span>Monday, Wednesday, Friday (12 sessions/month · 1 hr/session)</span>
                </div>
                <div className="sm-fee-item">
                  <strong>Weekend Batches</strong>
                  <span>Saturday &amp; Sunday Special Private Batches</span>
                </div>
                <div className="sm-fee-item">
                  <strong>Direct Contact</strong>
                  <span>{PHONE_DISPLAY}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
                <a
                  href={DIRECTIONS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm-btn-primary"
                >
                  Open in Google Maps →
                </a>
                <a href={PHONE_LINK} className="sm-btn-outline">
                  Call {PHONE_DISPLAY}
                </a>
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm-btn-outline"
                >
                  WhatsApp Studio
                </a>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="sm-footer">
        <div className="sm-container sm-footer-inner">
          <div>
            <strong
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.25rem",
                color: "#fff",
                display: "block",
              }}
            >
              SM Dance Academy
            </strong>
            <span style={{ fontSize: "0.82rem" }}>
              {STUDIO_ADDRESS}
            </span>
          </div>

          <div className="sm-footer-links">
            <button type="button" onClick={replayCurtain}>
              Replay Curtain Intro
            </button>
            <button type="button" onClick={() => navigateTo("fees")}>
              Classes &amp; Fees
            </button>
            <button type="button" onClick={() => navigateTo("rental")}>
              Studio Rental
            </button>
            <a href={PHONE_LINK}>Call</a>
            <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer">
              Directions
            </a>
            <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer">
              Instagram (26.8K)
            </a>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Quick Action Buttons */}
      <div className="sm-fab-wrap" aria-label="Quick contact">
        <a
          href={PHONE_LINK}
          className="sm-fab"
          style={{ background: "var(--navy)", color: "var(--gold-light)" }}
          aria-label="Call SM Dance Academy"
          title="Call"
        >
          ☎
        </a>
        <a
          href={WHATSAPP_BASE}
          target="_blank"
          rel="noopener noreferrer"
          className="sm-fab"
          style={{ background: "#25D366" }}
          aria-label="WhatsApp SM Dance Academy"
          title="WhatsApp"
        >
          💬
        </a>
        <a
          href={INSTAGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="sm-fab"
          style={{
            background:
              "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
          }}
          aria-label="Instagram SM Dance Academy"
          title="Instagram"
        >
          ◎
        </a>
      </div>

      {/* Mobile Bottom Action Pill Bar */}
      <div className="sm-mobile-bottom-bar" aria-label="Mobile quick actions">
        <button
          type="button"
          className="sm-mobile-bar-demo"
          onClick={() => navigateTo("demo")}
        >
          <span>💬</span>
          <span>Book free demo</span>
        </button>
        <a href={PHONE_LINK} className="sm-mobile-bar-call">
          <span className="sm-live-dot" />
          <span>Call</span>
        </a>
      </div>

      {/* Fullscreen Media Lightbox */}
      {lightboxItem && (
        <div
          className="sm-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="sm-lightbox-card">
            <div className="sm-lightbox-head">
              <div>
                <strong>{lightboxItem.title}</strong>
                <span
                  style={{
                    display: "block",
                    fontSize: "0.78rem",
                    color: "rgba(255,255,255,0.72)",
                  }}
                >
                  {lightboxItem.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "none",
                  color: "#fff",
                  borderRadius: "999px",
                  padding: "0.4rem 0.85rem",
                  cursor: "pointer",
                }}
              >
                Close ✕
              </button>
            </div>

            {lightboxItem.type === "video" ? (
              <video
                src={lightboxItem.src}
                controls
                autoPlay
                playsInline
                className="sm-lightbox-media"
              />
            ) : (
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="sm-lightbox-media"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
