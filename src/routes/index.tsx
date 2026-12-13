import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";

const PHONE_LINK = "tel:+919769892490";
const WHATSAPP_BASE = "https://wa.me/919769892490";
const DIRECTIONS_LINK = "https://maps.app.goo.gl/3D3hLuCiwQziomPJ8";
const INSTAGRAM_LINK = "https://www.instagram.com/s_m_danceacademy/";

function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

type MediaItem =
  | {
      type: "video";
      src: string;
      title: string;
      subtitle: string;
    }
  | {
      type: "image";
      src: string;
      title: string;
      subtitle: string;
    };

const ambienceSlides = [
  {
    src: "/ambience-1.png",
    tag: "01 · MAIN FLOOR",
    title: "Expansive Mirrored Training Floor",
    caption: "Full-wall acoustic mirrors and spacious floor geometry built for clean formations and focus.",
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
    caption: "Thoughtfully designed interiors supporting intensive workshops, solo practice, and group choreography.",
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
    caption: "Every corner of the studio is built to elevate your craft from day one.",
  },
];

const achievementItems = [
  {
    src: "/ach-1.png",
    title: "Championship Honour I",
    subtitle: "SM DANCE ACADEMY Milestone",
  },
  {
    src: "/ach-2.png",
    title: "Stage Excellence Award",
    subtitle: "Performance Recognition",
  },
  {
    src: "/ach-3.png",
    title: "Crew Showcase Victory",
    subtitle: "Team Choreography",
  },
  {
    src: "/ach-4.png",
    title: "Regional Dance Honours",
    subtitle: "Academy Pride",
  },
  {
    src: "/ach-5.png",
    title: "Spotlight Performance",
    subtitle: "Live Stage Milestone",
  },
  {
    src: "/ach-6.png",
    title: "Academy Trophy Collection",
    subtitle: "Competitive Distinction",
  },
  {
    src: "/ach-7.png",
    title: "Dancer & Mentor Recognition",
    subtitle: "Artistic Achievement",
  },
  {
    src: "/ach-8.png",
    title: "Grand Showcase Finale",
    subtitle: "SM DANCE ACADEMY Legacy",
  },
];

const galleryVideos: MediaItem[] = [
  {
    type: "video",
    src: "/vid-1.mp4",
    title: "Studio Choreography Reel I",
    subtitle: "Performance & Rhythm Showcase",
  },
  {
    type: "video",
    src: "/vid-2.mp4",
    title: "Studio Choreography Reel II",
    subtitle: "Energy & Precision in Motion",
  },
  {
    type: "video",
    src: "/vid-3.mp4",
    title: "Studio Choreography Reel III",
    subtitle: "Synchronization & Groove",
  },
  {
    type: "video",
    src: "/vid-4.mp4",
    title: "Studio Choreography Reel IV",
    subtitle: "Floorwork & Dynamics",
  },
  {
    type: "video",
    src: "/vid-5.mp4",
    title: "Studio Choreography Reel V",
    subtitle: "Crew Energy & Musicality",
  },
  {
    type: "video",
    src: "/vid-6.mp4",
    title: "Studio Choreography Reel VI",
    subtitle: "SM DANCE ACADEMY Showcase",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SM DANCE ACADEMY | Performing Arts & Dance Studio" },
      {
        name: "description",
        content:
          "SM DANCE ACADEMY — Book a trial dance class, reserve studio space, and explore our training ambience and achievements.",
      },
      { property: "og:title", content: "SM DANCE ACADEMY" },
      {
        property: "og:description",
        content: "Movement, discipline, and rhythm. Book your trial class or reserve our studio.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: SmDanceAcademyPage,
});

function UniversalLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`sm-universal-links ${className}`}>
      <a href={PHONE_LINK}>Call 09769892490</a>
      <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer">
        Directions
      </a>
      <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer">
        Instagram
      </a>
    </div>
  );
}

function SmDanceAcademyPage() {
  const [trialLink, setTrialLink] = useState<string | null>(null);
  const [studioLink, setStudioLink] = useState<string | null>(null);
  const [studioMuted, setStudioMuted] = useState(true);
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const studioVideoRef = useRef<HTMLVideoElement | null>(null);
  const ambienceTrackRef = useRef<HTMLDivElement | null>(null);

  function toggleStudioMute() {
    const next = !studioMuted;
    setStudioMuted(next);
    if (studioVideoRef.current) {
      studioVideoRef.current.muted = next;
    }
  }

  function scrollAmbience(direction: "prev" | "next") {
    const track = ambienceTrackRef.current;
    if (!track) return;
    const delta = direction === "next" ? 380 : -380;
    track.scrollBy({ left: delta, behavior: "smooth" });
  }

  function handleTrialSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("studentName") ?? "").trim();
    const ageGroup = String(fd.get("ageGroup") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const interest = String(fd.get("interest") ?? "").trim();
    const timeWindow = String(fd.get("timeWindow") ?? "").trim();

    const msg = [
      "Hello SM DANCE ACADEMY, I would like to book a Trial Class:",
      `• Student Name: ${name}`,
      `• Age Group: ${ageGroup}`,
      `• Phone: ${phone}`,
      `• Dance Interest / Level: ${interest}`,
      `• Preferred Time: ${timeWindow}`,
    ].join("\n");

    const url = buildWhatsAppUrl(msg);
    setTrialLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleStudioSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("bookerName") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const purpose = String(fd.get("purpose") ?? "").trim();
    const date = String(fd.get("preferredDate") ?? "").trim();
    const slot = String(fd.get("timeSlot") ?? "").trim();
    const notes = String(fd.get("notes") ?? "").trim();

    const lines = [
      "Hello SM DANCE ACADEMY, I would like to check availability & book the Studio:",
      `• Name / Group: ${name}`,
      `• Phone: ${phone}`,
      `• Purpose: ${purpose}`,
      `• Preferred Date: ${date || "Flexible"}`,
      `• Time Slot: ${slot}`,
    ];
    if (notes) lines.push(`• Notes: ${notes}`);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setStudioLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="sm-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        :root {
          --bg-ivory: #FAF8F5;
          --bg-warm: #F2EDE4;
          --bg-obsidian: #111111;
          --bg-obsidian-elevated: #1A1918;
          --ink-dark: #181818;
          --ink-muted: #5A5650;
          --ink-light: #F7F4EF;
          --ink-light-muted: rgba(247, 244, 239, 0.72);
          --accent-gold: #C6924B;
          --accent-gold-hover: #B37E37;
          --border-light: rgba(24, 24, 24, 0.12);
          --border-dark: rgba(255, 255, 255, 0.14);
          --font-display: 'Cormorant Garamond', Georgia, serif;
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          background: var(--bg-ivory);
          color: var(--ink-dark);
          font-family: var(--font-sans);
        }

        body {
          margin: 0;
          background: var(--bg-ivory);
          color: var(--ink-dark);
          -webkit-font-smoothing: antialiased;
        }

        .sm-shell {
          width: min(1240px, 100% - 2.5rem);
          margin-inline: auto;
        }

        /* Sticky Header */
        .sm-header {
          position: sticky;
          top: 0;
          z-index: 40;
          background: rgba(17, 17, 17, 0.96);
          backdrop-filter: blur(12px);
          color: var(--ink-light);
          border-bottom: 1px solid var(--border-dark);
        }

        .sm-header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.9rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .sm-wordmark {
          text-decoration: none;
          color: var(--ink-light);
          display: flex;
          flex-direction: column;
        }

        .sm-wordmark-title {
          font-family: var(--font-display);
          font-size: clamp(1.35rem, 2.4vw, 1.8rem);
          font-weight: 700;
          letter-spacing: 0.06em;
          line-height: 1;
        }

        .sm-wordmark-sub {
          font-size: 0.65rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: var(--accent-gold);
          margin-top: 0.28rem;
        }

        .sm-universal-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.55rem;
        }

        .sm-universal-links a {
          color: var(--ink-light);
          text-decoration: none;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          padding: 0.42rem 0.78rem;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 999px;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .sm-universal-links a:hover {
          border-color: var(--accent-gold);
          background: rgba(198, 146, 75, 0.14);
          color: #fff;
        }

        .sm-nav {
          overflow-x: auto;
          scrollbar-width: none;
        }

        .sm-nav::-webkit-scrollbar {
          display: none;
        }

        .sm-nav-inner {
          display: flex;
          align-items: center;
          gap: 1.75rem;
          padding: 0.7rem 0;
        }

        .sm-nav-inner a {
          color: var(--ink-light-muted);
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .sm-nav-inner a:hover {
          color: var(--accent-gold);
        }

        /* Buttons */
        .sm-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.88rem 1.55rem;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-decoration: none;
          border-radius: 4px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .sm-btn-gold {
          background: var(--accent-gold);
          color: #111;
        }

        .sm-btn-gold:hover {
          background: var(--accent-gold-hover);
          color: #fff;
        }

        .sm-btn-dark {
          background: var(--bg-obsidian);
          color: #fff;
        }

        .sm-btn-dark:hover {
          background: #2b2927;
        }

        /* Full-Bleed Landscape Hero Focused on the Dancers */
        .sm-hero {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: flex-end;
          background: #0c0c0c;
          color: #fff;
          overflow: hidden;
        }

        .sm-hero-stage-wrap {
          position: absolute;
          inset: 0;
          display: flex;
          justify-content: center;
          background: #0c0c0c;
        }

        .sm-hero-video {
          width: min(1060px, 100%);
          height: 100%;
          object-fit: cover;
          object-position: center 55%;
          filter: contrast(1.04) saturate(1.06);
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
        }

        .sm-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(12, 12, 12, 0.86) 0%,
            rgba(12, 12, 12, 0.44) 38%,
            rgba(12, 12, 12, 0.08) 72%,
            rgba(12, 12, 12, 0.65) 100%
          ),
          linear-gradient(
            180deg,
            rgba(12, 12, 12, 0.25) 0%,
            rgba(12, 12, 12, 0.06) 65%,
            rgba(12, 12, 12, 0.55) 100%
          );
        }

        .sm-hero-content {
          position: relative;
          z-index: 2;
          padding: 4.5rem 0 4rem;
        }

        .sm-eyebrow {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--accent-gold);
          margin: 0 0 0.75rem;
        }

        .sm-hero h1 {
          font-family: var(--font-display);
          font-size: clamp(2.8rem, 6.2vw, 5.2rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: 0.03em;
          margin: 0 0 0.85rem;
          max-width: 13ch;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
        }

        .sm-hero-sub {
          font-size: clamp(0.95rem, 1.4vw, 1.12rem);
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.92);
          max-width: 38ch;
          margin: 0 0 1.45rem;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.6);
        }

        .sm-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.85rem;
        }

        /* Section Common */
        .sm-section {
          padding: 5.5rem 0;
        }

        .sm-section-header {
          max-width: 62ch;
          margin-bottom: 3rem;
        }

        .sm-section-header h2 {
          font-family: var(--font-display);
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          font-weight: 700;
          line-height: 1.08;
          margin: 0 0 0.85rem;
        }

        .sm-section-header p {
          margin: 0;
          color: var(--ink-muted);
          line-height: 1.65;
          font-size: 1rem;
        }

        /* Book Trial Class */
        .sm-trial-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
          align-items: start;
        }

        .sm-trial-card {
          background: #fff;
          border: 1px solid var(--border-light);
          padding: 2.25rem;
          border-radius: 6px;
          box-shadow: 0 18px 40px rgba(17, 17, 17, 0.04);
        }

        .sm-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.15rem;
        }

        .sm-field {
          display: flex;
          flex-direction: column;
          gap: 0.42rem;
        }

        .sm-field-full {
          grid-column: 1 / -1;
        }

        .sm-field span {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--ink-dark);
        }

        .sm-field input,
        .sm-field select,
        .sm-field textarea {
          width: 100%;
          padding: 0.8rem 0.9rem;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          color: var(--ink-dark);
          background: var(--bg-ivory);
          border: 1px solid rgba(24, 24, 24, 0.18);
          border-radius: 4px;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .sm-field input:focus,
        .sm-field select:focus,
        .sm-field textarea:focus {
          border-color: var(--accent-gold);
          background: #fff;
        }

        .sm-form-note {
          margin: 0.85rem 0 0;
          font-size: 0.82rem;
          color: var(--ink-muted);
          line-height: 1.5;
        }

        .sm-form-confirm {
          margin: 0.75rem 0 0;
          padding: 0.75rem 0.9rem;
          background: var(--bg-warm);
          border-left: 3px solid var(--accent-gold);
          font-size: 0.85rem;
        }

        .sm-form-confirm a {
          color: var(--ink-dark);
          font-weight: 600;
        }

        .sm-trial-highlights {
          display: grid;
          gap: 1.25rem;
          margin-top: 2rem;
          padding-top: 1.75rem;
          border-top: 1px solid var(--border-light);
        }

        .sm-highlight-item strong {
          display: block;
          font-size: 0.95rem;
          margin-bottom: 0.2rem;
        }

        .sm-highlight-item span {
          font-size: 0.88rem;
          color: var(--ink-muted);
        }

        /* Book Studio Split Section */
        .sm-studio-section {
          background: var(--bg-obsidian);
          color: var(--ink-light);
          padding: 5.5rem 0;
        }

        .sm-studio-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: stretch;
        }

        .sm-studio-media {
          position: relative;
          border-radius: 6px;
          overflow: hidden;
          min-height: 520px;
          background: #000;
          border: 1px solid var(--border-dark);
        }

        .sm-studio-media video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sm-studio-media-badge {
          position: absolute;
          left: 1.25rem;
          bottom: 1.25rem;
          right: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.85rem 1rem;
          background: rgba(17, 17, 17, 0.78);
          backdrop-filter: blur(8px);
          border: 1px solid var(--border-dark);
          border-radius: 4px;
        }

        .sm-mute-btn {
          background: var(--accent-gold);
          color: #111;
          border: none;
          border-radius: 999px;
          padding: 0.4rem 0.9rem;
          font-size: 0.76rem;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
        }

        .sm-studio-form-card {
          background: var(--bg-obsidian-elevated);
          border: 1px solid var(--border-dark);
          border-radius: 6px;
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .sm-studio-form-card h2 {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.4vw, 2.8rem);
          margin: 0 0 0.65rem;
          line-height: 1.08;
        }

        .sm-studio-form-card > p {
          color: var(--ink-light-muted);
          margin: 0 0 1.75rem;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        .sm-studio-form-card .sm-field span {
          color: var(--ink-light);
        }

        .sm-studio-form-card .sm-field input,
        .sm-studio-form-card .sm-field select,
        .sm-studio-form-card .sm-field textarea {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.18);
          color: #fff;
        }

        .sm-studio-form-card .sm-field select option {
          background: #1A1918;
          color: #fff;
        }

        .sm-studio-form-card .sm-field input:focus,
        .sm-studio-form-card .sm-field select:focus,
        .sm-studio-form-card .sm-field textarea:focus {
          border-color: var(--accent-gold);
          background: rgba(255, 255, 255, 0.1);
        }

        .sm-studio-form-card .sm-form-note {
          color: var(--ink-light-muted);
        }

        .sm-studio-form-card .sm-form-confirm {
          background: rgba(198, 146, 75, 0.14);
          color: #fff;
        }

        .sm-studio-form-card .sm-form-confirm a {
          color: var(--accent-gold);
        }

        /* Ambience Carousel — 11 Unique Photos, Zero Repetition */
        .sm-ambience-section {
          background: var(--bg-warm);
          padding: 5.5rem 0;
          overflow: hidden;
        }

        .sm-ambience-top {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .sm-ambience-controls {
          display: flex;
          gap: 0.6rem;
        }

        .sm-icon-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(24, 24, 24, 0.25);
          background: #fff;
          color: var(--ink-dark);
          font-size: 1.1rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .sm-icon-btn:hover {
          background: var(--bg-obsidian);
          color: #fff;
          border-color: var(--bg-obsidian);
        }

        .sm-ambience-track {
          display: flex;
          gap: 1.5rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding-left: max(1.25rem, calc((100vw - 1240px) / 2));
          padding-right: 1.25rem;
        }

        .sm-ambience-track::-webkit-scrollbar {
          display: none;
        }

        .sm-ambience-card {
          flex: 0 0 clamp(290px, 32vw, 400px);
          scroll-snap-align: start;
          background: #fff;
          border: 1px solid var(--border-light);
          border-radius: 6px;
          overflow: hidden;
        }

        .sm-ambience-card-img {
          aspect-ratio: 4 / 5;
          width: 100%;
          overflow: hidden;
          background: #1a1918;
          cursor: pointer;
        }

        .sm-ambience-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .sm-ambience-card:hover .sm-ambience-card-img img {
          transform: scale(1.03);
        }

        .sm-ambience-card-body {
          padding: 1.25rem 1.35rem;
        }

        .sm-ambience-card-body small {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: var(--accent-gold);
          margin-bottom: 0.35rem;
        }

        .sm-ambience-card-body h3 {
          font-family: var(--font-display);
          font-size: 1.45rem;
          margin: 0 0 0.45rem;
        }

        .sm-ambience-card-body p {
          margin: 0;
          font-size: 0.88rem;
          line-height: 1.55;
          color: var(--ink-muted);
        }

        /* Achievements Section — 8 Unique Photos */
        .sm-ach-header-split {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 2.5rem;
          align-items: end;
          margin-bottom: 3rem;
        }

        .sm-ach-pillars {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }

        .sm-ach-pillar {
          padding: 1rem 1.15rem;
          background: #fff;
          border: 1px solid var(--border-light);
          border-left: 3px solid var(--accent-gold);
          border-radius: 4px;
        }

        .sm-ach-pillar strong {
          display: block;
          font-family: var(--font-display);
          font-size: 1.2rem;
          margin-bottom: 0.25rem;
        }

        .sm-ach-pillar span {
          font-size: 0.82rem;
          color: var(--ink-muted);
          line-height: 1.45;
          display: block;
        }

        .sm-ach-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .sm-ach-card {
          background: #fff;
          border: 1px solid var(--border-light);
          border-radius: 6px;
          overflow: hidden;
          padding: 0;
          text-align: left;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .sm-ach-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(17, 17, 17, 0.08);
        }

        .sm-ach-card-img {
          aspect-ratio: 4 / 5;
          width: 100%;
          overflow: hidden;
          background: #1a1918;
        }

        .sm-ach-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }

        .sm-ach-card:hover .sm-ach-card-img img {
          transform: scale(1.04);
        }

        .sm-ach-card-body {
          padding: 0.9rem 1rem;
        }

        .sm-ach-card-body strong {
          display: block;
          font-size: 0.92rem;
          color: var(--ink-dark);
          margin-bottom: 0.18rem;
        }

        .sm-ach-card-body span {
          font-size: 0.76rem;
          color: var(--ink-muted);
        }

        /* Gallery Section — All 6 Choreography Videos */
        .sm-gallery-section {
          background: var(--bg-obsidian);
          color: var(--ink-light);
          padding: 5.5rem 0;
        }

        .sm-gallery-section .sm-section-header p {
          color: var(--ink-light-muted);
        }

        .sm-gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5rem;
        }

        .sm-gallery-card {
          background: var(--bg-obsidian-elevated);
          border: 1px solid var(--border-dark);
          border-radius: 6px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .sm-gallery-media {
          position: relative;
          aspect-ratio: 4 / 5;
          width: 100%;
          background: #000;
          overflow: hidden;
        }

        .sm-gallery-media video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sm-gallery-caption {
          padding: 1rem 1.15rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .sm-gallery-caption strong {
          display: block;
          font-size: 0.95rem;
          color: #fff;
        }

        .sm-gallery-caption span {
          font-size: 0.78rem;
          color: var(--ink-light-muted);
        }

        .sm-zoom-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid var(--border-dark);
          color: #fff;
          border-radius: 4px;
          padding: 0.4rem 0.7rem;
          font-size: 0.75rem;
          cursor: pointer;
          white-space: nowrap;
        }

        .sm-zoom-btn:hover {
          border-color: var(--accent-gold);
          color: var(--accent-gold);
        }

        /* Footer */
        .sm-footer {
          background: #0B0B0B;
          color: var(--ink-light);
          border-top: 1px solid var(--border-dark);
          padding: 3rem 0;
        }

        .sm-footer-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        /* Bottom-Right Floating Action Icon Stack (Call, WhatsApp, Instagram) */
        .sm-fab-stack {
          position: fixed;
          right: 1.1rem;
          bottom: 1.15rem;
          z-index: 50;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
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
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42);
          border: 1px solid rgba(255, 255, 255, 0.18);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .sm-fab:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.55);
        }

        .sm-fab-call {
          background: #181818;
          color: var(--accent-gold);
        }

        .sm-fab-wa {
          background: #25D366;
          color: #fff;
        }

        .sm-fab-ig {
          background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%);
          color: #fff;
        }

        /* Lightbox */
        .sm-lightbox {
          position: fixed;
          inset: 0;
          z-index: 60;
          background: rgba(0, 0, 0, 0.88);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .sm-lightbox-box {
          max-width: min(820px, 94vw);
          max-height: 90vh;
          background: #141414;
          border: 1px solid var(--border-dark);
          border-radius: 6px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .sm-lightbox-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          color: #fff;
          border-bottom: 1px solid var(--border-dark);
        }

        .sm-lightbox-media {
          max-height: 75vh;
          width: 100%;
          object-fit: contain;
          background: #000;
        }

        @media (max-width: 980px) {
          .sm-ach-header-split {
            grid-template-columns: 1fr;
          }

          .sm-ach-grid,
          .sm-gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 920px) {
          .sm-trial-grid,
          .sm-studio-split {
            grid-template-columns: 1fr;
          }

          .sm-studio-media {
            min-height: 400px;
          }

          .sm-hero {
            align-items: flex-start;
            min-height: 88vh;
          }

          .sm-hero-content {
            padding: 2rem 0 3rem;
          }

          .sm-hero-overlay {
            background: linear-gradient(
              180deg,
              rgba(12, 12, 12, 0.82) 0%,
              rgba(12, 12, 12, 0.42) 44%,
              rgba(12, 12, 12, 0.04) 72%,
              rgba(12, 12, 12, 0.22) 100%
            );
          }

          .sm-hero-video {
            width: 100%;
            object-position: center 52%;
            mask-image: none;
            -webkit-mask-image: none;
          }
        }

        @media (max-width: 680px) {
          .sm-header-contact {
            display: none;
          }

          .sm-form-grid,
          .sm-ach-pillars,
          .sm-gallery-grid {
            grid-template-columns: 1fr;
          }

          .sm-trial-card,
          .sm-studio-form-card {
            padding: 1.5rem;
          }

          .sm-fab-stack {
            right: 0.85rem;
            bottom: 0.95rem;
            gap: 0.55rem;
          }

          .sm-fab {
            width: 44px;
            height: 44px;
          }
        }
      `}</style>

      {/* Sticky Header */}
      <header className="sm-header">
        <div className="sm-shell sm-header-top">
          <a className="sm-wordmark" href="#home" aria-label="SM DANCE ACADEMY Home">
            <span className="sm-wordmark-title">SM DANCE ACADEMY</span>
            <span className="sm-wordmark-sub">Rhythm · Discipline · Expression</span>
          </a>
          <UniversalLinks className="sm-header-contact" />
        </div>
        <nav className="sm-nav" aria-label="Primary Navigation">
          <div className="sm-shell sm-nav-inner">
            <a href="#home">Home</a>
            <a href="#book-trial">Book Trial Class</a>
            <a href="#book-studio">Book Studio</a>
            <a href="#ambience">Ambience</a>
            <a href="#achievements">Achievements</a>
            <a href="#gallery">Gallery</a>
          </div>
        </nav>
      </header>

      <main>
        {/* 1. Clean Hero Banner — Academy Name, Description & Book Trial Class */}
        <section className="sm-hero" id="home" aria-labelledby="hero-heading">
          <div className="sm-hero-stage-wrap">
            <video
              className="sm-hero-video"
              src="/hero-banner.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
          <div className="sm-hero-overlay" />
          <div className="sm-shell sm-hero-content">
            <p className="sm-eyebrow">Performing Arts &amp; Training Studio</p>
            <h1 id="hero-heading">SM DANCE ACADEMY</h1>
            <p className="sm-hero-sub">
              Where raw passion meets disciplined choreography and expression.
            </p>
            <div className="sm-hero-actions">
              <a className="sm-btn sm-btn-gold" href="#book-trial">
                Book Trial Class <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. Book Trial Class */}
        <section className="sm-section" id="book-trial">
          <div className="sm-shell sm-trial-grid">
            <div>
              <p className="sm-eyebrow">Step In &amp; Experience</p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                  lineHeight: 1.08,
                  margin: "0 0 1rem",
                }}
              >
                Book a Trial Class
              </h2>
              <p style={{ color: "var(--ink-muted)", lineHeight: 1.65, margin: 0 }}>
                Experience our teaching energy firsthand before committing. Share your details
                and preferred timing—our team will confirm your trial slot directly on WhatsApp
                or over a quick call.
              </p>

              <div className="sm-trial-highlights">
                <div className="sm-highlight-item">
                  <strong>All Skill Levels Welcome</strong>
                  <span>Structured sessions tailored for first-time movers and experienced dancers alike.</span>
                </div>
                <div className="sm-highlight-item">
                  <strong>Direct Studio Confirmation</strong>
                  <span>
                    Prefer speaking directly? Call us at{" "}
                    <a href={PHONE_LINK} style={{ color: "var(--ink-dark)", fontWeight: 600 }}>
                      09769892490
                    </a>{" "}
                    or visit via{" "}
                    <a
                      href={DIRECTIONS_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--ink-dark)", fontWeight: 600 }}
                    >
                      Google Maps
                    </a>
                    .
                  </span>
                </div>
              </div>
            </div>

            <form className="sm-trial-card" onSubmit={handleTrialSubmit}>
              <div className="sm-form-grid">
                <label className="sm-field">
                  <span>Dancer / Student Name</span>
                  <input name="studentName" autoComplete="name" required placeholder="Your full name" />
                </label>

                <label className="sm-field">
                  <span>Phone Number</span>
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="Mobile / WhatsApp number"
                  />
                </label>

                <label className="sm-field">
                  <span>Age Group</span>
                  <select name="ageGroup" defaultValue="" required>
                    <option value="" disabled>
                      Select age group
                    </option>
                    <option>Kids</option>
                    <option>Teens</option>
                    <option>Adults</option>
                  </select>
                </label>

                <label className="sm-field">
                  <span>Preferred Time Window</span>
                  <select name="timeWindow" defaultValue="" required>
                    <option value="" disabled>
                      Select timing
                    </option>
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </label>

                <label className="sm-field sm-field-full">
                  <span>Dance Interest / Experience Level</span>
                  <select name="interest" defaultValue="" required>
                    <option value="" disabled>
                      Choose your focus
                    </option>
                    <option>Beginner Foundation</option>
                    <option>Intermediate Choreography</option>
                    <option>Freestyle &amp; Hip-Hop</option>
                    <option>Bollywood &amp; Contemporary</option>
                    <option>Wedding / Event Choreography</option>
                  </select>
                </label>
              </div>

              <button
                className="sm-btn sm-btn-dark"
                type="submit"
                style={{ width: "100%", marginTop: "1.35rem" }}
              >
                Book Trial Class via WhatsApp <span aria-hidden="true">↗</span>
              </button>

              <p className="sm-form-note">
                Opens WhatsApp with your trial request ready to send to SM DANCE ACADEMY.
              </p>

              {trialLink && (
                <p className="sm-form-confirm" role="status">
                  WhatsApp didn’t open automatically?{" "}
                  <a href={trialLink} target="_blank" rel="noopener noreferrer">
                    Tap here to send your trial booking.
                  </a>
                </p>
              )}
            </form>
          </div>
        </section>

        {/* 3. Book Studio (50/50 Split: studio-vid on left, Availability & Booking on right) */}
        <section className="sm-studio-section" id="book-studio">
          <div className="sm-shell sm-studio-split">
            <div className="sm-studio-media">
              <video
                ref={studioVideoRef}
                src="/studio-vid.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="sm-studio-media-badge">
                <div>
                  <strong style={{ display: "block", fontSize: "0.9rem" }}>
                    SM DANCE ACADEMY Floor
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--ink-light-muted)" }}>
                    Mirrors · Acoustics · Performance Lighting
                  </span>
                </div>
                <button
                  type="button"
                  className="sm-mute-btn"
                  onClick={toggleStudioMute}
                  aria-label={studioMuted ? "Unmute studio video" : "Mute studio video"}
                >
                  {studioMuted ? "Unmute Audio" : "Mute Audio"}
                </button>
              </div>
            </div>

            <div className="sm-studio-form-card">
              <p className="sm-eyebrow">Studio Space Reservation</p>
              <h2>Book the Studio</h2>
              <p>
                Reserve our mirrored dance floor for rehearsals, content shoots, workshops, or
                private practice. Check slot availability directly with our team.
              </p>

              <form onSubmit={handleStudioSubmit}>
                <div className="sm-form-grid">
                  <label className="sm-field">
                    <span>Your Name / Crew Name</span>
                    <input name="bookerName" required placeholder="Name or group" />
                  </label>

                  <label className="sm-field">
                    <span>Phone Number</span>
                    <input name="phone" type="tel" inputMode="tel" required placeholder="Contact number" />
                  </label>

                  <label className="sm-field">
                    <span>Purpose</span>
                    <select name="purpose" defaultValue="" required>
                      <option value="" disabled>
                        Select purpose
                      </option>
                      <option>Dance Rehearsal</option>
                      <option>Video / Reel Shoot</option>
                      <option>Workshop / Masterclass</option>
                      <option>Private Practice</option>
                    </select>
                  </label>

                  <label className="sm-field">
                    <span>Preferred Date</span>
                    <input name="preferredDate" type="date" />
                  </label>

                  <label className="sm-field sm-field-full">
                    <span>Preferred Availability Slot</span>
                    <select name="timeSlot" defaultValue="" required>
                      <option value="" disabled>
                        Choose time window
                      </option>
                      <option>Morning Slot</option>
                      <option>Afternoon Slot</option>
                      <option>Evening Slot</option>
                      <option>Full-Day Block</option>
                    </select>
                  </label>

                  <label className="sm-field sm-field-full">
                    <span>Session Notes (Optional)</span>
                    <textarea
                      name="notes"
                      rows={2}
                      placeholder="Group size, lighting preference, or duration"
                    />
                  </label>
                </div>

                <button
                  className="sm-btn sm-btn-gold"
                  type="submit"
                  style={{ width: "100%", marginTop: "1.35rem" }}
                >
                  Check Availability &amp; Book via WhatsApp <span aria-hidden="true">↗</span>
                </button>

                <p className="sm-form-note">
                  Instant WhatsApp message with your requested date and slot for live availability
                  confirmation.
                </p>

                {studioLink && (
                  <p className="sm-form-confirm" role="status">
                    WhatsApp didn’t open?{" "}
                    <a href={studioLink} target="_blank" rel="noopener noreferrer">
                      Open your studio availability request here.
                    </a>
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* 4. Ambience — All 11 Unique Studio Photos */}
        <section className="sm-ambience-section" id="ambience">
          <div className="sm-shell sm-ambience-top">
            <div className="sm-section-header" style={{ marginBottom: 0 }}>
              <p className="sm-eyebrow">Inside the Academy</p>
              <h2>Studio Ambience</h2>
              <p>
                Designed to inspire confidence and focus—explore all eleven views of our floors,
                mirrors, lighting, and atmosphere.
              </p>
            </div>

            <div className="sm-ambience-controls" aria-label="Ambience gallery controls">
              <button
                type="button"
                className="sm-icon-btn"
                onClick={() => scrollAmbience("prev")}
                aria-label="Previous ambience view"
              >
                ←
              </button>
              <button
                type="button"
                className="sm-icon-btn"
                onClick={() => scrollAmbience("next")}
                aria-label="Next ambience view"
              >
                →
              </button>
            </div>
          </div>

          <div ref={ambienceTrackRef} className="sm-ambience-track">
            {ambienceSlides.map((item) => (
              <article className="sm-ambience-card" key={item.src}>
                <div
                  className="sm-ambience-card-img"
                  onClick={() =>
                    setLightboxItem({
                      type: "image",
                      src: item.src,
                      title: item.title,
                      subtitle: item.tag,
                    })
                  }
                >
                  <img src={item.src} alt={item.title} loading="lazy" />
                </div>
                <div className="sm-ambience-card-body">
                  <small>{item.tag}</small>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Achievements — All 8 Unique Achievement Photos */}
        <section className="sm-section" id="achievements">
          <div className="sm-shell">
            <div className="sm-ach-header-split">
              <div>
                <p className="sm-eyebrow">Pride on Every Stage</p>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                    lineHeight: 1.08,
                    margin: "0 0 0.9rem",
                  }}
                >
                  Achievements &amp; Milestones
                </h2>
                <p style={{ color: "var(--ink-muted)", lineHeight: 1.65, margin: 0 }}>
                  Every trophy and stage appearance reflects months of discipline, teamwork, and
                  artistic growth from our dancers and mentors. Tap any frame to inspect up close.
                </p>
              </div>

              <div className="sm-ach-pillars">
                <div className="sm-ach-pillar">
                  <strong>Championships</strong>
                  <span>Standout choreography &amp; synchronization on regional stages.</span>
                </div>
                <div className="sm-ach-pillar">
                  <strong>Student Growth</strong>
                  <span>From first trial class to confident live stage performances.</span>
                </div>
                <div className="sm-ach-pillar">
                  <strong>Dance Culture</strong>
                  <span>Rooted in musicality, consistency, and creative excellence.</span>
                </div>
              </div>
            </div>

            <div className="sm-ach-grid">
              {achievementItems.map((ach) => (
                <button
                  key={ach.src}
                  type="button"
                  className="sm-ach-card"
                  onClick={() =>
                    setLightboxItem({
                      type: "image",
                      src: ach.src,
                      title: ach.title,
                      subtitle: ach.subtitle,
                    })
                  }
                  aria-label={`View ${ach.title}`}
                >
                  <div className="sm-ach-card-img">
                    <img src={ach.src} alt={ach.title} loading="lazy" />
                  </div>
                  <div className="sm-ach-card-body">
                    <strong>{ach.title}</strong>
                    <span>{ach.subtitle}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Gallery — All 6 Choreography Videos */}
        <section className="sm-gallery-section" id="gallery">
          <div className="sm-shell">
            <div className="sm-section-header">
              <p className="sm-eyebrow">In Motion</p>
              <h2>Academy Video Gallery</h2>
              <p>
                Watch all six choreography reels in action straight from SM DANCE ACADEMY.
              </p>
            </div>

            <div className="sm-gallery-grid">
              {galleryVideos.map((item) => (
                <article className="sm-gallery-card" key={item.src}>
                  <div className="sm-gallery-media">
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                    />
                  </div>
                  <div className="sm-gallery-caption">
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                    <button
                      type="button"
                      className="sm-zoom-btn"
                      onClick={() => setLightboxItem(item)}
                    >
                      Expand ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="sm-footer">
        <div className="sm-shell sm-footer-inner">
          <div>
            <strong
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.45rem",
                letterSpacing: "0.06em",
                display: "block",
              }}
            >
              SM DANCE ACADEMY
            </strong>
            <span style={{ fontSize: "0.82rem", color: "var(--ink-light-muted)" }}>
              Trial Classes · Studio Space · Choreography
            </span>
          </div>
          <UniversalLinks />
        </div>
      </footer>

      {/* Bottom-Right Floating Action Icon Stack: Call, WhatsApp, Instagram */}
      <div className="sm-fab-stack" aria-label="Quick Contact Actions">
        <a
          className="sm-fab sm-fab-call"
          href={PHONE_LINK}
          aria-label="Call SM DANCE ACADEMY"
          title="Call 09769892490"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>

        <a
          className="sm-fab sm-fab-wa"
          href={WHATSAPP_BASE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.46-8.41zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.89 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
          </svg>
        </a>

        <a
          className="sm-fab sm-fab-ig"
          href={INSTAGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow on Instagram"
          title="Instagram"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="sm-lightbox"
          role="presentation"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="sm-lightbox-box"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm-lightbox-top">
              <strong style={{ fontSize: "0.95rem" }}>{lightboxItem.title}</strong>
              <button
                type="button"
                className="sm-zoom-btn"
                onClick={() => setLightboxItem(null)}
              >
                Close ×
              </button>
            </div>
            {lightboxItem.type === "video" ? (
              <video
                className="sm-lightbox-media"
                src={lightboxItem.src}
                autoPlay
                controls
                playsInline
              />
            ) : (
              <img
                className="sm-lightbox-media"
                src={lightboxItem.src}
                alt={lightboxItem.title}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
