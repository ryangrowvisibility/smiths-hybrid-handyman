"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const PHOTOS = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/nFfXWtGCpkGT5UeadzZhtA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/DEEf9RUUTu36IfZHewT7uQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/_1F5qyhqJAXFeVYo9nkCPg/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/-2pLQ4pInOisWX51GLFEOA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/uq1cHVGZU8CdH1O60S7uzw/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/qqhb6FAbfCq1AFE4l7MI8g/l.jpg",
];

const SERVICES = [
  { n: "01", title: "Emergency Roof Repair", desc: "Leak at 9pm in a rainstorm? Trevor shows up. Same-night, rain-ready." },
  { n: "02", title: "Siding Replacement", desc: "Warped, cracked, or storm-damaged siding replaced cleanly and correctly." },
  { n: "03", title: "Custom Carpentry", desc: "Reclaimed redwood barn doors built by hand from materials that tell a story." },
  { n: "04", title: "Custom Metal Gates", desc: "Metal-framed double wood rolling gates on v-rail — industrial precision, custom fit." },
  { n: "05", title: "Door Installation & Repair", desc: "Interior and exterior doors hung right the first time." },
  { n: "06", title: "Appliance Installation", desc: "Gas, electric, or built-in. Set up and tested before Trevor leaves." },
  { n: "07", title: "Data & Security Wiring", desc: "Network cable runs, security camera setup, and low-voltage installs." },
  { n: "08", title: "General Repairs", desc: "If it's around the house and broken, chances are Trevor has fixed one before." },
];

const TESTIMONIALS = [
  {
    quote:
      "Called him at 9pm during a rainstorm — he came out that night, stopped the leak, and checked in the next morning to make sure everything was still dry. Very reasonable price.",
    context: "Emergency Roof Repair · Merced",
  },
  {
    quote:
      "Very thorough and very reasonably priced. I've recommended him to everyone in my neighborhood on Nextdoor.",
    context: "General Repairs · Delhi",
  },
];

export default function SmithsHybridHandyman() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[oklch(0.65_0.14_58)] focus:text-[oklch(0.15_0.020_240)] focus:rounded-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Nav */}
      <nav
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: scrolled ? "oklch(0.97 0.010 82)" : "transparent",
          boxShadow: scrolled ? "0 1px 0 oklch(0.88 0.008 82)" : "none",
          transition: "background-color 300ms ease, box-shadow 300ms ease",
        }}
      >
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "4rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-piazzolla), serif",
              fontWeight: 600,
              fontSize: "1.05rem",
              letterSpacing: "-0.01em",
              color: scrolled ? "oklch(0.22 0.020 240)" : "oklch(0.95 0.006 82)",
              transition: "color 300ms ease",
            }}
          >
            Smith&apos;s Hybrid Handyman
          </span>

          <div
            style={{ display: "flex", alignItems: "center", gap: "2rem" }}
            className="hidden md:flex"
          >
            {["Services", "About", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: scrolled ? "oklch(0.40 0.020 240)" : "oklch(0.80 0.010 237)",
                  textDecoration: "none",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "oklch(0.65 0.14 58)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = scrolled
                    ? "oklch(0.40 0.020 240)"
                    : "oklch(0.80 0.010 237)")
                }
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+12096784886"
              style={{
                fontSize: "0.875rem",
                fontWeight: 600,
                backgroundColor: "oklch(0.65 0.14 58)",
                color: "oklch(0.15 0.020 240)",
                padding: "0.5rem 1.125rem",
                borderRadius: "2px",
                textDecoration: "none",
                transition: "background-color 150ms ease, transform 150ms ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.backgroundColor = "oklch(0.60 0.14 58)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.backgroundColor = "oklch(0.65 0.14 58)")
              }
              onMouseDown={(e) =>
                ((e.target as HTMLElement).style.transform = "scale(0.97)")
              }
              onMouseUp={(e) =>
                ((e.target as HTMLElement).style.transform = "scale(1)")
              }
            >
              (209) 678-4886
            </a>
          </div>

          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0.5rem",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: scrolled ? "oklch(0.30 0.020 240)" : "oklch(0.90 0.006 82)",
            }}
            className="md:hidden"
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5 5L17 17M5 17L17 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M3 7h16M3 11h16M3 15h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              backgroundColor: "oklch(0.97 0.010 82)",
              borderTop: "1px solid oklch(0.90 0.008 82)",
              padding: "1rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
            className="md:hidden"
          >
            {["Services", "About", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  color: "oklch(0.35 0.020 240)",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+12096784886"
              style={{
                fontSize: "0.9rem",
                fontWeight: 700,
                color: "oklch(0.65 0.14 58)",
                textDecoration: "none",
              }}
            >
              (209) 678-4886
            </a>
          </div>
        )}
      </nav>

      <main id="main-content">
        {/* ── Hero ── */}
        <section
          aria-labelledby="hero-heading"
          style={{
            position: "relative",
            minHeight: "100dvh",
            backgroundColor: "oklch(0.18 0.045 237)",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Ghost "17" */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-3%",
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: "var(--font-piazzolla), serif",
              fontWeight: 700,
              lineHeight: 1,
              color: "oklch(0.24 0.045 237)",
              userSelect: "none",
              pointerEvents: "none",
              fontSize: "clamp(200px, 36vw, 480px)",
              letterSpacing: "-0.04em",
            }}
          >
            17
          </span>

          <div
            style={{
              position: "relative",
              zIndex: 10,
              maxWidth: "72rem",
              margin: "0 auto",
              padding: "6rem 1.5rem 4rem",
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "3rem",
              alignItems: "center",
              width: "100%",
            }}
            className="lg:grid-cols-2-custom"
          >
            {/* Left: text */}
            <div style={{ maxWidth: "42rem" }}>
              <div
                className="animate-fade-up anim-d1"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                  padding: "0.375rem 0.875rem",
                  backgroundColor: "oklch(0.25 0.045 237)",
                  borderRadius: "2px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "oklch(0.65 0.14 58)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: "oklch(0.72 0.018 237)",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                  }}
                >
                  17 Years · Merced, CA
                </span>
              </div>

              <h1
                id="hero-heading"
                className="animate-fade-up anim-d2"
                style={{
                  fontFamily: "var(--font-piazzolla), serif",
                  fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: "oklch(0.96 0.006 82)",
                  marginBottom: "1.5rem",
                  letterSpacing: "-0.02em",
                }}
              >
                Handyman work<br />
                <em style={{ color: "oklch(0.65 0.14 58)", fontStyle: "italic" }}>done right.</em>
                <br />
                Call at 9pm.
              </h1>

              <p
                className="animate-fade-up anim-d3"
                style={{
                  fontSize: "1.1rem",
                  lineHeight: 1.65,
                  color: "oklch(0.70 0.018 237)",
                  marginBottom: "2rem",
                  maxWidth: "36rem",
                }}
              >
                Trevor Smith has been fixing, building, and crafting in the Merced Valley for over
                17 years. Emergency roofing, custom metalwork, reclaimed wood doors — and yes, he
                answers the phone at night.
              </p>

              <div
                className="animate-fade-up anim-d4"
                style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", marginBottom: "2rem" }}
              >
                <a
                  href="tel:+12096784886"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "oklch(0.65 0.14 58)",
                    color: "oklch(0.15 0.020 240)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    padding: "0.875rem 1.75rem",
                    borderRadius: "2px",
                    textDecoration: "none",
                    transition: "background-color 150ms ease, transform 150ms ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.60 0.14 58)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.65 0.14 58)")
                  }
                  onMouseDown={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
                  }
                  onMouseUp={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
                  }
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M2 3a1 1 0 011-1h2.5a1 1 0 01.95.684l.65 1.94a1 1 0 01-.23 1.01L5.55 6.9A8 8 0 009.1 10.45l1.265-1.27a1 1 0 011.01-.23l1.94.65A1 1 0 0114 10.5V13a1 1 0 01-1 1C5.935 14 2 10.065 2 5.5V3z"
                      fill="currentColor"
                    />
                  </svg>
                  (209) 678-4886
                </a>
                <a
                  href="mailto:Trev04ein@gmail.com"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid oklch(0.40 0.025 237)",
                    color: "oklch(0.80 0.012 237)",
                    fontWeight: 500,
                    fontSize: "0.95rem",
                    padding: "0.875rem 1.75rem",
                    borderRadius: "2px",
                    textDecoration: "none",
                    transition: "border-color 150ms ease, color 150ms ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.65 0.14 58)";
                    (e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.14 58)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.40 0.025 237)";
                    (e.currentTarget as HTMLElement).style.color = "oklch(0.80 0.012 237)";
                  }}
                >
                  Email Trevor
                </a>
              </div>

              <div
                className="animate-fade-up anim-d5"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1.25rem",
                  fontSize: "0.8rem",
                  color: "oklch(0.58 0.018 237)",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path
                      d="M6.5 1L7.9 4.7H12L8.7 7.1L9.9 10.8L6.5 8.5L3.1 10.8L4.3 7.1L1 4.7H5.1z"
                      fill="oklch(0.65 0.14 58)"
                    />
                  </svg>
                  5-star rated on Yelp
                </span>
                <span aria-hidden="true">·</span>
                <span>Emergency calls welcome</span>
                <span aria-hidden="true">·</span>
                <span>Free estimates</span>
                <span aria-hidden="true">·</span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path
                      d="M6.5 1.5A5 5 0 1111.5 6.5 5.006 5.006 0 016.5 1.5zm0 1.2c.76 0 1.3.6 1.3 1.3s-.54 1.3-1.3 1.3-1.3-.6-1.3-1.3.54-1.3 1.3-1.3zm0 6.5c-1.15 0-2.17-.6-2.75-1.5.015-.9 1.83-1.4 2.75-1.4s2.735.5 2.75 1.4A3.2 3.2 0 016.5 9.2z"
                      fill="oklch(0.75 0.12 318)"
                    />
                  </svg>
                  LGBTQ+ friendly
                </span>
              </div>
            </div>

            {/* Right: 2×2 photo grid (desktop only) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
              className="hidden lg:grid"
              aria-hidden="true"
            >
              {PHOTOS.slice(0, 4).map((url, i) => (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    overflow: "hidden",
                    borderRadius: "2px",
                  }}
                >
                  <Image
                    src={url}
                    alt={`Work photo ${i + 1}`}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="22vw"
                    priority={i < 2}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust bar ── */}
        <div
          role="region"
          aria-label="Trust signals"
          style={{
            backgroundColor: "oklch(0.24 0.040 237)",
            padding: "1rem 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.5rem 2rem",
              fontSize: "0.8rem",
              color: "oklch(0.78 0.018 237)",
            }}
          >
            {[
              { icon: "star", text: "5-Star Yelp Rating" },
              { icon: "check", text: "17+ Years Experience" },
              { icon: "clock", text: "Emergency Service Available" },
              { icon: "person", text: "LGBTQ+ Friendly" },
              { icon: "tag", text: "Free Estimates" },
            ].map(({ icon, text }) => (
              <span
                key={text}
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                {icon === "star" && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 1L8.5 5H13L9.5 7.5L10.8 12L7 9.5L3.2 12L4.5 7.5L1 5H5.5z" fill="oklch(0.65 0.14 58)" />
                  </svg>
                )}
                {icon === "check" && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5.5" stroke="oklch(0.65 0.14 58)" strokeWidth="1.3" />
                    <path d="M4.5 7l2 2 3-3" stroke="oklch(0.65 0.14 58)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {icon === "clock" && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5.5" stroke="oklch(0.65 0.14 58)" strokeWidth="1.3" />
                    <path d="M7 4v3.5l2.5 1.25" stroke="oklch(0.65 0.14 58)" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                )}
                {icon === "person" && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="4.5" r="2.2" fill="oklch(0.78 0.10 318)" />
                    <path d="M2 12c0-2.2 2.24-4 5-4s5 1.8 5 4" stroke="oklch(0.78 0.10 318)" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                )}
                {icon === "tag" && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1.5 7.5V3.5a2 2 0 012-2h4l5 5-6 6-5-5z" stroke="oklch(0.65 0.14 58)" strokeWidth="1.3" strokeLinejoin="round" />
                    <circle cx="4.5" cy="5.5" r="1" fill="oklch(0.65 0.14 58)" />
                  </svg>
                )}
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* ── Services ── */}
        <section
          id="services"
          aria-labelledby="services-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.97 0.010 82)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <div style={{ marginBottom: "3.5rem" }}>
              <p
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "oklch(0.65 0.14 58)",
                  marginBottom: "0.75rem",
                }}
              >
                What We Do
              </p>
              <h2
                id="services-heading"
                style={{
                  fontFamily: "var(--font-piazzolla), serif",
                  fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: "oklch(0.22 0.020 240)",
                  letterSpacing: "-0.02em",
                }}
              >
                From leaky roofs to<br />
                <em style={{ fontStyle: "italic", color: "oklch(0.42 0.020 240)" }}>
                  custom metalwork.
                </em>
              </h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1rem",
              }}
            >
              {SERVICES.map((s) => (
                <div
                  key={s.n}
                  style={{
                    padding: "1.5rem",
                    backgroundColor: "oklch(0.93 0.008 82)",
                    borderRadius: "2px",
                    transition: "background-color 200ms ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor =
                      "oklch(0.89 0.010 82)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor =
                      "oklch(0.93 0.008 82)")
                  }
                >
                  <p
                    style={{
                      fontFamily: "monospace",
                      fontSize: "0.7rem",
                      color: "oklch(0.65 0.14 58)",
                      marginBottom: "0.75rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {s.n}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-piazzolla), serif",
                      fontWeight: 600,
                      fontSize: "1.05rem",
                      color: "oklch(0.22 0.020 240)",
                      marginBottom: "0.5rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "oklch(0.45 0.018 240)",
                      lineHeight: 1.6,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── About Trevor ── */}
        <section
          id="about"
          aria-labelledby="about-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.18 0.045 237)",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "4rem",
              alignItems: "center",
            }}
            className="lg:about-grid"
          >
            {/* Photos (desktop: left) */}
            <div
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}
              className="lg:order-first order-last"
            >
              {PHOTOS.slice(4, 6).map((url, i) => (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 4",
                    overflow: "hidden",
                    borderRadius: "2px",
                  }}
                >
                  <Image
                    src={url}
                    alt={`Trevor's work ${i + 1}`}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* Text */}
            <div>
              <p
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "oklch(0.65 0.14 58)",
                  marginBottom: "1rem",
                }}
              >
                About Trevor
              </p>
              <h2
                id="about-heading"
                style={{
                  fontFamily: "var(--font-piazzolla), serif",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: "oklch(0.96 0.006 82)",
                  marginBottom: "1.5rem",
                  letterSpacing: "-0.02em",
                }}
              >
                The guy who picks up<br />the phone at 9pm.
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                  color: "oklch(0.68 0.018 237)",
                  marginBottom: "2rem",
                }}
              >
                <p>
                  Trevor Smith has been a handyman in the Merced Valley since before smartphones
                  existed. 17 years of roofing, framing, carpentry, and custom fabrication — and he
                  still answers when you call.
                </p>
                <p>
                  His signature work includes custom rolling metal gates on v-rail, reclaimed redwood
                  barn doors built by hand, and emergency roof repairs that happen the same night you
                  call. He follows up the next morning to make sure everything held.
                </p>
                <p>
                  Serving Merced, Delhi, Turlock, and the surrounding Central Valley. LGBTQ+ friendly.
                  Free estimates on every job.
                </p>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1rem",
                }}
              >
                {[
                  { stat: "17+", label: "Years in business" },
                  { stat: "5.0★", label: "Yelp rating" },
                  { stat: "Same-night", label: "Emergency response" },
                ].map((s) => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontFamily: "var(--font-piazzolla), serif",
                        fontWeight: 700,
                        fontSize: "1.4rem",
                        color: "oklch(0.65 0.14 58)",
                        lineHeight: 1,
                        marginBottom: "0.35rem",
                      }}
                    >
                      {s.stat}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "oklch(0.52 0.018 237)" }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Reviews ── */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.97 0.010 82)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "oklch(0.65 0.14 58)",
                marginBottom: "0.75rem",
              }}
            >
              What Customers Say
            </p>
            <h2
              id="reviews-heading"
              style={{
                fontFamily: "var(--font-piazzolla), serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                color: "oklch(0.22 0.020 240)",
                marginBottom: "3rem",
                letterSpacing: "-0.02em",
              }}
            >
              Five stars, every time.
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
                marginBottom: "2rem",
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={i}
                  style={{
                    margin: 0,
                    padding: "2rem",
                    backgroundColor: "oklch(0.93 0.008 82)",
                    borderRadius: "2px",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: "3px", marginBottom: "1rem" }}
                    aria-label="5 out of 5 stars"
                  >
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M7 1L8.5 5H13L9.5 7.5L10.8 12L7 9.5L3.2 12L4.5 7.5L1 5H5.5z"
                          fill="oklch(0.65 0.14 58)"
                        />
                      </svg>
                    ))}
                  </div>
                  <blockquote
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-piazzolla), serif",
                      fontStyle: "italic",
                      fontSize: "0.975rem",
                      lineHeight: 1.65,
                      color: "oklch(0.30 0.020 240)",
                      marginBottom: "1rem",
                    }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "oklch(0.55 0.018 240)",
                    }}
                  >
                    {t.context}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p
              style={{
                textAlign: "center",
                fontSize: "0.85rem",
                color: "oklch(0.50 0.018 240)",
              }}
            >
              Read more reviews on{" "}
              <a
                href="https://www.yelp.com/biz/smiths-hybrid-handyman-merced"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "oklch(0.65 0.14 58)", textDecoration: "none" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.textDecoration = "underline")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.textDecoration = "none")
                }
              >
                Yelp
              </a>{" "}
              and{" "}
              <a
                href="https://nextdoor.com/pages/smiths-hybrid-handyman-merced-ca/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "oklch(0.65 0.14 58)", textDecoration: "none" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.textDecoration = "underline")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.textDecoration = "none")
                }
              >
                Nextdoor
              </a>
            </p>
          </div>
        </section>

        {/* ── Contact ── */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.22 0.040 237)",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "4rem",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "oklch(0.65 0.14 58)",
                  marginBottom: "1rem",
                }}
              >
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                style={{
                  fontFamily: "var(--font-piazzolla), serif",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: "oklch(0.96 0.006 82)",
                  marginBottom: "1rem",
                  letterSpacing: "-0.02em",
                }}
              >
                Ready to get<br />the job done?
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  color: "oklch(0.68 0.018 237)",
                  marginBottom: "2rem",
                }}
              >
                Call or email Trevor directly. He picks up. If he&apos;s mid-job, he&apos;ll call
                you back within the hour.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <a
                  href="tel:+12096784886"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "oklch(0.82 0.015 237)",
                    textDecoration: "none",
                    transition: "color 150ms ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.14 58)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "oklch(0.82 0.015 237)")
                  }
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M3 4a1 1 0 011-1h3a1 1 0 01.95.684l.8 2.4a1 1 0 01-.23 1.01L7.1 8.4A10 10 0 0011.6 12.9l1.306-1.42a1 1 0 011.01-.23l2.4.8A1 1 0 0117 13v3a1 1 0 01-1 1C8.56 17 3 11.44 3 4z"
                      fill="currentColor"
                    />
                  </svg>
                  (209) 678-4886
                </a>
                <a
                  href="mailto:Trev04ein@gmail.com"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "oklch(0.82 0.015 237)",
                    textDecoration: "none",
                    transition: "color 150ms ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.14 58)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "oklch(0.82 0.015 237)")
                  }
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2" y="5" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Trev04ein@gmail.com
                </a>
              </div>
            </div>

            <div>
              <h3
                style={{
                  fontFamily: "var(--font-piazzolla), serif",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                  color: "oklch(0.78 0.018 237)",
                  marginBottom: "1rem",
                }}
              >
                Hours
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { day: "Monday – Friday", hours: "7:00 AM – 7:00 PM" },
                  { day: "Saturday", hours: "8:00 AM – 12:00 PM" },
                  { day: "Sunday", hours: "Closed" },
                  { day: "Emergencies", hours: "Call anytime" },
                ].map((r) => (
                  <div
                    key={r.day}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.625rem 0",
                      borderBottom: "1px solid oklch(0.30 0.040 237)",
                      fontSize: "0.875rem",
                      color: r.day === "Emergencies" ? "oklch(0.65 0.14 58)" : "oklch(0.62 0.018 237)",
                    }}
                  >
                    <span>{r.day}</span>
                    <span style={{ fontWeight: r.day === "Emergencies" ? 600 : 400 }}>{r.hours}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "2rem" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-piazzolla), serif",
                    fontWeight: 600,
                    fontSize: "1.05rem",
                    color: "oklch(0.78 0.018 237)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Service Area
                </h3>
                <p style={{ fontSize: "0.875rem", color: "oklch(0.62 0.018 237)", lineHeight: 1.6 }}>
                  Merced · Delhi · Turlock<br />and surrounding Central Valley communities
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "oklch(0.14 0.035 237)",
          padding: "1.75rem 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "oklch(0.42 0.018 237)" }}>
            © 2024 Smith&apos;s Hybrid Handyman · Merced, CA
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <a
              href="https://www.yelp.com/biz/smiths-hybrid-handyman-merced"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Smith's Hybrid Handyman on Yelp"
              style={{
                color: "oklch(0.42 0.018 237)",
                transition: "color 150ms ease",
                display: "flex",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.14 58)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "oklch(0.42 0.018 237)")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21.111 18.226c-.141.969-2.119 3.483-3.029 3.847-.311.124-.611.094-.85-.09-.154-.12-.314-.365-2.447-3.827l-.773-1.272c-.2-.336-.176-.767.066-1.089a1.44 1.44 0 011.02-.57c.031-.003.063-.004.094-.004.316 0 .61.141.828.396l.03.038c1.984 2.274 2.118 2.44 2.154 2.497a.385.385 0 00.48.12c.36-.148.864-1.012.877-1.071.037-.156.01-.308-.083-.415-.067-.08-.152-.12-1.797-.777-1.09-.43-2.602-1.023-2.805-1.15a1.09 1.09 0 01-.52-.726c-.074-.356.018-.736.251-1.043l.036-.044c.202-.24.477-.373.775-.373.098 0 .198.014.298.044 1.85.563 4.896 1.495 4.956 1.516.252.083.437.239.53.451.11.254.088.579-.091.942zm-7.576 3.25c-.083.97-1.776 3.012-2.629 3.384-.226.097-.453.11-.643-.022-.133-.087-.258-.265-1.371-3.972-.289-.97-.672-2.25-.762-2.512a1.091 1.091 0 01.238-1.087 1.073 1.073 0 01.75-.32c.104 0 .211.016.315.049.023.007.046.016.069.025.312.12.668.4.927.638.109.101.184.162.346.277l.38.273c1.085.778 1.154.835 1.192.874a.386.386 0 00.48.047c.32-.198.576-1.128.542-1.191a.426.426 0 00-.203-.29c-.068-.043-.166-.074-2.018-.684a21.01 21.01 0 01-.857-.302 1.1 1.1 0 01-.614-.748c-.09-.38-.01-.775.22-1.08.015-.02.03-.039.047-.057.215-.243.507-.376.83-.376.085 0 .172.01.258.03 1.985.474 5.15 1.254 5.212 1.27.26.067.46.21.566.408.125.232.118.547-.02.895zm-4.748-6.337c-.03.04-.065.077-.1.112-.375.36-.936.596-1.498.63l-.011.001c-.24.017-.446-.04-.554-.152-.072-.074-.308-.378-1.95-4.67-.43-1.13-.95-2.508-1.05-2.763a1.091 1.091 0 01.21-1.188 1.09 1.09 0 011.116-.278l.008.003c.333.107.64.329.855.623.012.016.025.032.036.048.156.21.282.438.391.64.048.09.096.18.14.26l.207.37c.601 1.07.644 1.148.673 1.202a.386.386 0 00.503.163c.357-.168.856-.956.838-1.02a.425.425 0 00-.135-.323c-.056-.056-.14-.1-1.726-1.13a20.953 20.953 0 01-.722-.494 1.097 1.097 0 01-.441-.84c-.02-.388.139-.76.432-1.022.02-.018.042-.035.063-.05.256-.187.56-.274.872-.25.085.007.17.02.254.044 1.957.553 5.09 1.46 5.15 1.48.255.083.443.238.537.448.113.254.094.58-.054.944zm-5.477-.63c-.18.11-.41.147-.655.104L.63 13.437c-.232-.04-.42-.17-.527-.37-.117-.214-.104-.498.036-.776l.007-.014c.152-.296.423-.576.703-.743.014-.009.028-.017.042-.024l.315-.168c1.128-.603 1.202-.646 1.253-.67a.386.386 0 00.2-.484c-.148-.363-1.016-.838-1.077-.849a.425.425 0 00-.363.053c-.068.046-.127.116-1.01 1.597a20.868 20.868 0 01-.488.79 1.098 1.098 0 01-.837.463c-.387.015-.757-.155-1.008-.456-.017-.022-.034-.044-.049-.067-.173-.264-.238-.573-.19-.882.008-.086.024-.171.05-.254.615-1.93 1.597-5.033 1.62-5.093.085-.252.244-.438.456-.529.254-.11.578-.083.942.064l.012.006c.942.421 2.844 1.347 2.986 1.593.198.343.07.784-.302 1.042l-.04.027c-.234.152-.493.225-.761.197zm3.8-5.563a1.1 1.1 0 01-1.086-.294c-.065-.069-.134-.186-1.1-4.563C4.64 2.93 4.37 1.663 4.352 1.6A1.094 1.094 0 015.36.386l.014-.001c.972-.08 4.053.218 4.928 1.03.317.294.426.644.305.992-.079.228-.33.62-2.285 2.865a20.892 20.892 0 01-.59.649 1.097 1.097 0 01-.622.025z" />
              </svg>
            </a>
            <a
              href="https://nextdoor.com/pages/smiths-hybrid-handyman-merced-ca/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Smith's Hybrid Handyman on Nextdoor"
              style={{
                color: "oklch(0.42 0.018 237)",
                transition: "color 150ms ease",
                display: "flex",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.14 58)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "oklch(0.42 0.018 237)")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 3a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm0 14.2a7.96 7.96 0 01-5.998-2.72C6.16 14.7 9.52 13.5 12 13.5s5.84 1.2 5.998 2.98A7.96 7.96 0 0112 19.2z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
