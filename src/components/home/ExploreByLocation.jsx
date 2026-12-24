"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MapPin,
  GraduationCap,
  Building2,
  LayoutGrid,
  Globe2,
  Check,
} from "lucide-react";

import { COLLEGES } from "@/data/colleges";

import "./ExploreByLocation.scss";

const IMAGE_BASE = "/images/locations";

const LOCATION_IMAGES = {
  jaipur: `${IMAGE_BASE}/jaipur.jpg`,
  dehradun: `${IMAGE_BASE}/dehradun.jpg`,
  "greater-noida": `${IMAGE_BASE}/greater-noida.jpg`,
  pune: `${IMAGE_BASE}/pune.jpg`,
  jalandhar: `${IMAGE_BASE}/jalandhar.jpg`,
  mohali: `${IMAGE_BASE}/mohali.jpg`,
  panipat: `${IMAGE_BASE}/panipat.jpg`,
  gurugram: `${IMAGE_BASE}/gurugram.jpg`,
  "lodhi-road": `${IMAGE_BASE}/lodhi-road.jpg`,
  lucknow: `${IMAGE_BASE}/lucknow.jpg`,
  bulandshahr: `${IMAGE_BASE}/bulandshahr.jpg`,
  mathura: `${IMAGE_BASE}/mathura.jpg`,
  waknaghat: `${IMAGE_BASE}/waknaghat.jpg`,
  guna: `${IMAGE_BASE}/guna.jpg`,
  vadodara: `${IMAGE_BASE}/vadodara.jpg`,
  gujarat: `${IMAGE_BASE}/gujarat.jpg`,
  mumbai: `${IMAGE_BASE}/mumbai.jpg`,
  hyderabad: `${IMAGE_BASE}/hyderabad.jpg`,
  "pan-india": "/images/banners/hero-banner.webp",
};

const IMAGE_CREDITS = [
  {
    name: "Panipat",
    author: "Aadil0008",
    source:
      "https://commons.wikimedia.org/wiki/File:Kabuli_bagh_Mosque_and_Chabutara_e_Fateh_Mubarak_1.jpg",
    license: "CC BY 4.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    name: "Bulandshahr",
    author: "Whispyhistory",
    source:
      "https://commons.wikimedia.org/wiki/File:Clock_tower_and_water_tank,_Bulandshahr.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    name: "Waknaghat",
    author: "DeepakBerwal12",
    source:
      "https://commons.wikimedia.org/wiki/File:Waknaghat,_Shimla_1.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    name: "Guna",
    author: "Teacher1943",
    source:
      "https://commons.wikimedia.org/wiki/File:Hanuman_Mandir_,Cantt_Guna.JPG",
    license: "CC BY-SA 4.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by-sa/4.0/",
  },
];

function cleanValue(value) {
  const result = String(value ?? "").trim();

  if (
    /^(?:n\/a|na|none|null|undefined|unknown|not available|not provided|location pending|-)$/i.test(
      result
    )
  ) {
    return "";
  }

  return result;
}

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createLocations(colleges) {
  const groups = new Map();

  colleges.forEach((college) => {
    const city = cleanValue(college.city);
    const region = cleanValue(college.region);

    const name =
      city || region || "Location pending";

    const key = createSlug(name);

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        name,
        region:
          region.toLowerCase() !== name.toLowerCase()
            ? region
            : "",
        image: LOCATION_IMAGES[key] || null,
        colleges: [],
      });
    }

    groups.get(key).colleges.push(college);
  });

  return Array.from(groups.values()).sort((a, b) => {
    if (a.key === "location-pending") return 1;
    if (b.key === "location-pending") return -1;

    if (a.key === "jaipur") return -1;
    if (b.key === "jaipur") return 1;

    return (
      b.colleges.length - a.colleges.length ||
      a.name.localeCompare(b.name)
    );
  });
}

const LOCATIONS = createLocations(COLLEGES);

function LocationPhoto({ location }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="cci-location-card__media">
      {location.image && !failed ? (
        <Image
          src={location.image}
          alt=""
          fill
          sizes="(max-width: 600px) 80vw, (max-width: 1024px) 40vw, 420px"
          className="cci-location-card__image"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="cci-location-card__fallback">
          {location.key === "pan-india" ? (
            <Globe2 size={64} />
          ) : (
            <MapPin size={64} />
          )}
        </div>
      )}
    </div>
  );
}

function LocationCard({
  location,
  selected,
  onSelect,
}) {
  const count = location.colleges.length;

  return (
    <button
      type="button"
      className={[
        "cci-location-card",
        location.key === "jaipur"
          ? "cci-location-card--featured"
          : "",
        selected
          ? "cci-location-card--selected"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={() => onSelect(location.key)}
      aria-pressed={selected}
    >
      <LocationPhoto location={location} />

      <span className="cci-location-card__overlay" />

      <span className="cci-location-card__count">
        <GraduationCap size={15} />

        {count} {count === 1 ? "College" : "Colleges"}
      </span>

      <div className="cci-location-card__content">
        <div>
          {location.region && (
            <span className="cci-location-card__region">
              <MapPin size={12} />
              {location.region}
            </span>
          )}

          <h3>{location.name}</h3>

          {location.key === "gujarat" && (
            <span className="cci-location-card__note">
              City details pending
            </span>
          )}

          {location.key === "location-pending" && (
            <span className="cci-location-card__note">
              Location to be confirmed
            </span>
          )}
        </div>

        <span className="cci-location-card__arrow">
          {selected ? (
            <Check size={20} />
          ) : (
            <ArrowUpRight size={20} />
          )}
        </span>
      </div>
    </button>
  );
}

function CollegeItem({ college }) {
  const name =
    college.name ||
    college.shortName ||
    "College";

  const place = [
    ...new Set(
      [
        cleanValue(college.city),
        cleanValue(college.region),
      ].filter(Boolean)
    ),
  ].join(", ");

  return (
    <Link
      href={
        college.slug
          ? `/colleges/${encodeURIComponent(college.slug)}`
          : "/colleges"
      }
      className="cci-locations__college"
    >
      <span className="cci-locations__college-icon">
        <Building2 size={22} />
      </span>

      <div className="cci-locations__college-text">
        <h4>{name}</h4>

        <span>
          <MapPin size={13} />

          {place || "Location pending"}
        </span>
      </div>

      <ArrowUpRight
        size={19}
        className="cci-locations__college-arrow"
      />
    </Link>
  );
}

export default function ExploreByLocation() {
  const railRef = useRef(null);

  const [selectedLocation, setSelectedLocation] =
    useState(
      LOCATIONS.some((item) => item.key === "jaipur")
        ? "jaipur"
        : "all"
    );

  const [expanded, setExpanded] = useState(false);
  const [showAllColleges, setShowAllColleges] =
    useState(false);

  const activeLocation = LOCATIONS.find(
    (item) => item.key === selectedLocation
  );

  const filteredColleges =
    activeLocation?.colleges || COLLEGES;

  const displayedColleges = showAllColleges
    ? filteredColleges
    : filteredColleges.slice(0, 6);

  const selectLocation = (key) => {
    setSelectedLocation(key);
    setShowAllColleges(false);
  };

  const scrollLocations = (direction) => {
    const rail = railRef.current;

    if (!rail) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    rail.scrollBy({
      left:
        direction *
        Math.min(rail.clientWidth * 0.85, 700),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      className="cci-locations"
      aria-labelledby="location-heading"
    >
      <div className="cci-locations__container">
        {/* Section heading */}

        <div className="cci-locations__header">
          <div className="cci-locations__heading">
            <h2 id="location-heading">
              Explore colleges
              <span> by location.</span>
            </h2>

            <p>
              Discover your next academic destination
              across India.
            </p>
          </div>

          <div className="cci-locations__controls">
            {!expanded && (
              <div className="cci-locations__navigation">
                <button
                  type="button"
                  aria-label="Previous locations"
                  onClick={() => scrollLocations(-1)}
                >
                  <ChevronLeft size={21} />
                </button>

                <button
                  type="button"
                  aria-label="Next locations"
                  onClick={() => scrollLocations(1)}
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            )}

            <button
              type="button"
              className="cci-locations__expand"
              aria-expanded={expanded}
              aria-controls="location-gallery"
              onClick={() =>
                setExpanded((prev) => !prev)
              }
            >
              <LayoutGrid size={17} />

              {expanded
                ? "Show gallery"
                : "View all locations"}
            </button>
          </div>
        </div>

        {/* Location image gallery */}

        <div
          id="location-gallery"
          ref={railRef}
          className={`cci-locations__gallery ${
            expanded
              ? "cci-locations__gallery--expanded"
              : ""
          }`}
        >
          {LOCATIONS.map((location) => (
            <LocationCard
              key={location.key}
              location={location}
              selected={
                selectedLocation === location.key
              }
              onSelect={selectLocation}
            />
          ))}
        </div>

        {/* Filtered college results */}

        <div className="cci-locations__results">
          <div className="cci-locations__results-header">
            <div aria-live="polite">
              <h3>
                {activeLocation
                  ? `Colleges in ${activeLocation.name}`
                  : "Explore all colleges"}
              </h3>

              <p>
                {filteredColleges.length}{" "}
                {filteredColleges.length === 1
                  ? "college"
                  : "colleges"}{" "}
                available
              </p>
            </div>

            <button
              className="cci-locations__all-button"
              type="button"
              aria-pressed={
                selectedLocation === "all"
              }
              onClick={() => selectLocation("all")}
            >
              All {COLLEGES.length} colleges

              <ArrowRight size={17} />
            </button>
          </div>

          <div className="cci-locations__college-grid">
            {displayedColleges.map((college) => (
              <CollegeItem
                key={college.id || college.slug}
                college={college}
              />
            ))}
          </div>

          {filteredColleges.length > 6 && (
            <button
              type="button"
              className="cci-locations__more"
              aria-expanded={showAllColleges}
              onClick={() =>
                setShowAllColleges((prev) => !prev)
              }
            >
              {showAllColleges
                ? "Show less"
                : `View all ${filteredColleges.length} colleges`}

              <ChevronDown
                size={17}
                className={
                  showAllColleges ? "is-rotated" : ""
                }
              />
            </button>
          )}
        </div>

        {/* Image licensing */}

        <details className="cci-locations__credits">
          <summary>Image credits</summary>

          <ul>
            {IMAGE_CREDITS.map((credit) => (
              <li key={credit.name}>
                <a
                  href={credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {credit.name} — {credit.author}
                </a>

                {" · "}

                <a
                  href={credit.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {credit.license}
                </a>

                {" · Displayed cropped"}
              </li>
            ))}

            <li>
              Other location photography from{" "}
              <a
                href="https://www.pexels.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pexels
              </a>
              .
            </li>
          </ul>
        </details>
      </div>
    </section>
  );
}