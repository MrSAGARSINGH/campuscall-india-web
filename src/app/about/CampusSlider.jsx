"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";

const SLIDE_INTERVAL = 5000;

export default function CampusSlider({
  slides = [],
  collegeCount = 0,
}) {
  const total = slides.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeIndex = total ? index % total : 0;
  const active = slides[activeIndex];

  /* ==============================
     REDUCED MOTION
  ============================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReducedMotion(media.matches);

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  /* ==============================
     AUTO SLIDER
  ============================== */

  useEffect(() => {
    if (
      total < 2 ||
      paused ||
      hovered ||
      focused ||
      reducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((previous) => (previous + 1) % total);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [total, paused, hovered, focused, reducedMotion]);

  /* ==============================
     NAVIGATION
  ============================== */

  const navigate = (direction) => {
    if (total < 2) return;

    setIndex(
      (previous) =>
        (previous % total + direction + total) % total
    );
  };

  return (
    <section
      className="cci-campus-slider"
      aria-label="Explore university campuses"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      {/* CAMPUS IMAGES */}

      <div className="cci-campus-slider__viewport">
        {!total ? (
          <div className="cci-campus-slider__fallback">
            <Building2 size={42} aria-hidden="true" />

            <p>Discover colleges across India</p>
          </div>
        ) : (
          slides.map((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;

            return (
              <div
                key={slide.src}
                className={`cci-campus-slider__slide${
                  isActive ? " is-active" : ""
                }`}
                aria-hidden={!isActive}
                style={
                  reducedMotion
                    ? { transition: "none" }
                    : undefined
                }
              >
                <Image
                  src={slide.src}
                  alt={slide.alt || slide.name}
                  fill
                  priority={slideIndex === 0}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="cci-campus-slider__image"
                />

                <div
                  className="cci-campus-slider__gradient"
                  aria-hidden="true"
                />

                <div className="cci-campus-slider__caption">
                  <h2>{slide.name}</h2>

                  <div className="cci-campus-slider__location">
                    <MapPin size={15} aria-hidden="true" />

                    {slide.location}
                  </div>
                </div>
              </div>
            );
          })
        )}

        {/* SLIDER CONTROLS */}

        {total > 1 && (
          <div className="cci-campus-slider__controls">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Previous campus"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() =>
                  setPaused((previous) => !previous)
                }
                aria-label={
                  paused
                    ? "Resume slideshow"
                    : "Pause slideshow"
                }
              >
                {paused ? (
                  <Play size={17} aria-hidden="true" />
                ) : (
                  <Pause size={17} aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="Next campus"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* BOTTOM SECTION */}

      <div className="cci-campus-slider__bottom">
        <div className="cci-campus-slider__summary">
          <div className="cci-campus-slider__icon">
            <Building2 size={25} aria-hidden="true" />
          </div>

          <div className="cci-campus-slider__count">
            <strong>{collegeCount}</strong>

            <span>Colleges to explore</span>
          </div>
        </div>

        {/* PAGINATION */}

        {total > 1 && (
          <div
            className="cci-campus-slider__pagination"
            aria-label="Choose a campus"
          >
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.src}
                type="button"
                className={
                  slideIndex === activeIndex
                    ? "is-active"
                    : ""
                }
                aria-label={`Show ${slide.name}`}
                aria-current={
                  slideIndex === activeIndex
                    ? "true"
                    : undefined
                }
                onClick={() => setIndex(slideIndex)}
              />
            ))}
          </div>
        )}

        {/* EXPLORE COLLEGES */}

        <Link
          href="/colleges"
          className="cci-campus-slider__explore"
          aria-label="Explore all colleges"
        >
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </div>

      {/* IMAGE CREDITS */}

      {active?.credit && (
        <p className="cci-campus-slider__credit">
          Photo:{" "}

          <a
            href={active.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            {active.credit}
          </a>

          {active.license && active.licenseUrl && (
            <>
              {" · "}

              <a
                href={active.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {active.license}
              </a>
            </>
          )}
        </p>
      )}
    </section>
  );
}
