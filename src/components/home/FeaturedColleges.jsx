"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  GraduationCap,
  Building2,
} from "lucide-react";

import { COLLEGES } from "@/data/colleges";

import "./FeaturedColleges.scss";

const FEATURED_DETAILS = [
  {
    id: 1,
    name: "Vivekananda Global University",
    campusPhoto: "/images/colleges/vgu.jpg",
    fallback: "/images/streams/pharmacy.jpg",
    course: "B.Pharm",
    fee: 110000,
    feeUnit: "Per year",
  },
  {
    id: 2,
    name: "Suresh Gyan Vihar University",
    campusPhoto: "/images/colleges/sgvu.jpg",
    fallback: "/images/streams/engineering.jpg",
    course: "B.Tech CSE",
    fee: 200000,
    feeUnit: "Per year",
  },
  {
    id: 3,
    name: "JK Lakshmipat University",
    campusPhoto: "/images/colleges/jklu.jpg",
    fallback: "/images/streams/design.jpg",
    course: "B.Tech CSE – AI & DS",
    fee: 284000,
    feeUnit: "Per year (approx.)",
  },
  {
    id: 4,
    name: "JECRC University",
    campusPhoto: null,
    fallback: "/images/streams/engineering.jpg",
    course: null,
    fee: null,
    feeUnit: null,
  },
  {
    id: 5,
    name: "Amity University Jaipur",
    campusPhoto: null,
    fallback: "/images/streams/commerce.jpg",
    course: "BBA (Hons.)",
    fee: 124000,
    feeUnit: "Per semester",
  },
  {
    id: 6,
    name: "IILM Jaipur",
    campusPhoto: null,
    fallback: "/images/streams/management.jpg",
    course: "PGDM",
    fee: 900000,
    feeUnit: "Total fee (approx.)",
  },
  {
    id: 7,
    name: "Jaipur National University",
    campusPhoto: null,
    fallback: "/images/streams/science.jpg",
    course: "B.Tech Computer Science",
    fee: 159280,
    feeUnit: "1st-year academic fee",
  },
  {
    id: 8,
    name: "Apex University",
    campusPhoto: null,
    fallback: "/images/streams/computer-applications.jpg",
    course: "BCA",
    fee: 110000,
    feeUnit: "Per year",
  },
];

const FEATURED_COLLEGES = FEATURED_DETAILS
  .map((details) => {
    const college = COLLEGES.find(
      (item) => String(item.id) === String(details.id)
    );

    if (!college) return null;

    return {
      ...college,
      ...details,
    };
  })
  .filter(Boolean);

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function CampusImage({ college }) {
  const [stage, setStage] = useState(
    college.campusPhoto ? 0 : 1
  );

  const imageSrc =
    stage === 0
      ? college.campusPhoto
      : stage === 1
        ? college.fallback
        : null;

  return (
    <div className="cci-featured-card__media">
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={
            stage === 0
              ? `${college.name} campus`
              : ""
          }
          fill
          sizes="(max-width: 600px) 85vw, (max-width: 1000px) 45vw, 350px"
          className="cci-featured-card__image"
          onError={() =>
            setStage((previous) => previous + 1)
          }
        />
      ) : (
        <div className="cci-featured-card__fallback">
          <Building2 size={65} strokeWidth={1.2} />
        </div>
      )}

      <div className="cci-featured-card__gradient" />

      <div className="cci-featured-card__location">
        <MapPin size={13} />
        {college.city || "India"}
      </div>

      {stage === 1 && (
        <span className="cci-featured-card__photo-label">
          Illustrative photo
        </span>
      )}
    </div>
  );
}

function FeaturedCollegeCard({ college }) {
  const href = college.slug
    ? `/colleges/${encodeURIComponent(college.slug)}`
    : "/colleges";

  return (
    <article className="cci-featured-card">
      <Link
        href={href}
        className="cci-featured-card__media-link"
        aria-label={`Explore ${college.name}`}
      >
        <CampusImage college={college} />

        <span className="cci-featured-card__open">
          <ArrowUpRight size={19} />
        </span>
      </Link>

      <div className="cci-featured-card__body">
        <h3>
          <Link href={href}>
            {college.name}
          </Link>
        </h3>

        <div className="cci-featured-card__address">
          <MapPin size={15} />

          <span>
            {[college.city, college.region]
              .filter(Boolean)
              .join(", ") || "Location pending"}
          </span>
        </div>

        <div className="cci-featured-card__fee">
          {college.fee !== null ? (
            <>
              <div className="cci-featured-card__course">
                <GraduationCap size={16} />
                <span>{college.course}</span>
              </div>

              <strong>
                {currency.format(college.fee)}
              </strong>

              <small>{college.feeUnit}</small>
            </>
          ) : (
            <>
              <div className="cci-featured-card__course">
                <GraduationCap size={16} />
                Courses & fees
              </div>

              <strong className="is-pending">
                Fee details pending
              </strong>
            </>
          )}
        </div>

        <Link
          href={href}
          className="cci-featured-card__button"
        >
          Explore College

          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default function FeaturedColleges() {
  const railRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(false);

  useEffect(() => {
    const rail = railRef.current;

    if (!rail) return;

    const updateNavigation = () => {
      const remaining =
        rail.scrollWidth -
        rail.scrollLeft -
        rail.clientWidth;

      setCanScrollLeft(rail.scrollLeft > 5);
      setCanScrollRight(remaining > 5);
    };

    updateNavigation();

    rail.addEventListener(
      "scroll",
      updateNavigation,
      { passive: true }
    );

    const observer = new ResizeObserver(
      updateNavigation
    );

    observer.observe(rail);

    return () => {
      rail.removeEventListener(
        "scroll",
        updateNavigation
      );

      observer.disconnect();
    };
  }, []);

  const navigate = (direction) => {
    const rail = railRef.current;

    if (!rail) return;

    const card = rail.querySelector(
      ".cci-featured-card"
    );

    if (!card) return;

    const gap =
      parseFloat(getComputedStyle(rail).columnGap) ||
      0;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    rail.scrollBy({
      left:
        direction *
        (card.getBoundingClientRect().width + gap),

      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  if (!FEATURED_COLLEGES.length) return null;

  return (
    <section
      className="cci-featured"
      aria-labelledby="featured-heading"
    >
      <div className="cci-featured__container">
        <div className="cci-featured__header">
          <div className="cci-featured__heading">
            <h2 id="featured-heading">
              Featured colleges
              <span> in Jaipur.</span>
            </h2>

            <p>
              Explore campuses, discover programmes
              and compare your admission options.
            </p>
          </div>

          <div className="cci-featured__navigation">
            <button
              type="button"
              aria-label="Previous colleges"
              disabled={!canScrollLeft}
              onClick={() => navigate(-1)}
            >
              <ChevronLeft size={23} />
            </button>

            <button
              type="button"
              aria-label="Next colleges"
              disabled={!canScrollRight}
              onClick={() => navigate(1)}
            >
              <ChevronRight size={23} />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="cci-featured__rail"
          aria-label="Featured college gallery"
        >
          {FEATURED_COLLEGES.map((college) => (
            <FeaturedCollegeCard
              key={college.id}
              college={college}
            />
          ))}
        </div>

        <div className="cci-featured__bottom">
          <p>
            Selected programme fees for 2026–27.
            Additional charges may apply.
          </p>

          <Link
            href="/colleges"
            className="cci-featured__view-all"
          >
            View all {COLLEGES.length} colleges

            <ArrowUpRight size={18} />
          </Link>
        </div>

        <details className="cci-featured__credits">
          <summary>Image credits</summary>

          <ul>
            <li>
              <a
                href="https://commons.wikimedia.org/wiki/File:VGU_Front_Photo.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                VGU — VikramSingh Valera
              </a>
              {" · "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY-SA 4.0
              </a>
              {" · Displayed cropped"}
            </li>

            <li>
              <a
                href="https://commons.wikimedia.org/wiki/File:MainBuildingSGVU.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                SGVU — Jaipursharma
              </a>
              {" · "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY-SA 4.0
              </a>
              {" · Displayed cropped"}
            </li>

            <li>
              <a
                href="https://commons.wikimedia.org/wiki/File:Institute_of_Engineering.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                JKLU — Pavani916
              </a>
              {" · "}
              <a
                href="https://creativecommons.org/publicdomain/zero/1.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC0 1.0
              </a>
            </li>
          </ul>
        </details>
      </div>
    </section>
  );
}