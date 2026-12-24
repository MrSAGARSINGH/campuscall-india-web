"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  MapPin,
  GitCompareArrows,
  Clock3,
  Plus,
  X,
  RotateCcw,
} from "lucide-react";

import "./CollegeComparison.scss";

const MAX_COLLEGES = 3;

const CAMPUS_IMAGES = {
  1: "/images/colleges/vgu.jpg",
  2: "/images/colleges/sgvu.jpg",
  3: "/images/colleges/jklu.jpg",
};

const LOCATION_IMAGES = new Set([
  "jaipur",
  "dehradun",
  "greater-noida",
  "pune",
  "jalandhar",
  "mohali",
  "panipat",
  "gurugram",
  "lodhi-road",
  "lucknow",
  "bulandshahr",
  "mathura",
  "waknaghat",
  "guna",
  "vadodara",
  "gujarat",
  "mumbai",
  "hyderabad",
]);

const IMAGE_CREDITS = {
  "/images/colleges/vgu.jpg": [
    "VikramSingh Valera",
    "VGU_Front_Photo.jpg",
    "CC BY-SA 4.0",
  ],
  "/images/colleges/sgvu.jpg": [
    "Jaipursharma",
    "MainBuildingSGVU.jpg",
    "CC BY-SA 4.0",
  ],
  "/images/colleges/jklu.jpg": [
    "Pavani916",
    "Institute_of_Engineering.jpg",
    "CC0 1.0",
  ],
  "/images/locations/panipat.jpg": [
    "Aadil0008",
    "Kabuli_bagh_Mosque_and_Chabutara_e_Fateh_Mubarak_1.jpg",
    "CC BY 4.0",
  ],
  "/images/locations/bulandshahr.jpg": [
    "Whispyhistory",
    "Clock_tower_and_water_tank,_Bulandshahr.jpg",
    "CC BY-SA 4.0",
  ],
  "/images/locations/waknaghat.jpg": [
    "DeepakBerwal12",
    "Waknaghat,_Shimla_1.jpg",
    "CC BY-SA 4.0",
  ],
  "/images/locations/guna.jpg": [
    "Teacher1943",
    "Hanuman_Mandir_,Cantt_Guna.JPG",
    "CC BY-SA 4.0",
  ],
};

/* ==============================
   HELPER FUNCTIONS
============================== */

function clean(value) {
  const text = String(value ?? "").trim();

  return /^(?:n\/a|na|none|null|undefined|unknown|location pending|not available|-)$/i.test(
    text
  )
    ? ""
    : text;
}

function getLocation(college) {
  return (
    clean(college.city) ||
    clean(college.region) ||
    ""
  );
}

function getAddress(college) {
  const city = clean(college.city);
  const region = clean(college.region);

  if (
    city.toLowerCase() ===
    region.toLowerCase()
  ) {
    return city || "Location pending";
  }

  return (
    [city, region].filter(Boolean).join(", ") ||
    "Location pending"
  );
}

function getPhotos(college) {
  const photos = [];

  if (CAMPUS_IMAGES[college.id]) {
    photos.push({
      src: CAMPUS_IMAGES[college.id],
      label: "Campus photo",
    });
  }

  const location = getLocation(college)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  if (LOCATION_IMAGES.has(location)) {
    photos.push({
      src: `/images/locations/${location}.jpg`,
      label: clean(college.city)
        ? "Area photo"
        : "Regional photo",
    });
  }

  return photos;
}

function getLicenseUrl(license) {
  if (license === "CC0 1.0") {
    return "https://creativecommons.org/publicdomain/zero/1.0/";
  }

  if (license === "CC BY 4.0") {
    return "https://creativecommons.org/licenses/by/4.0/";
  }

  return "https://creativecommons.org/licenses/by-sa/4.0/";
}

function createInitialSelection(
  colleges,
  initialSlugs
) {
  const requested = initialSlugs
    .map((slug) =>
      colleges.find(
        (college) => college.slug === slug
      )
    )
    .filter(Boolean);

  const selected = requested.length
    ? requested
    : colleges.slice(0, 2);

  const ids = Array.from(
    new Set(
      selected.map((college) => college.id)
    )
  ).slice(0, MAX_COLLEGES);

  return Array.from(
    { length: MAX_COLLEGES },
    (_, index) => ids[index] || ""
  );
}

/* ==============================
   COLLEGE PHOTO
============================== */

function ComparisonPhoto({ college }) {
  const [index, setIndex] =
    useState(0);

  const photos = getPhotos(college);
  const photo = photos[index];

  const credit = photo
    ? IMAGE_CREDITS[photo.src]
    : null;

  return (
    <div>

      <div className="cci-compare-card__media">

        {photo ? (
          <>
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(max-width: 700px) 100vw, 45vw"
              onError={() =>
                setIndex(
                  (previous) => previous + 1
                )
              }
            />

            <span className="cci-compare-card__photo-label">
              {photo.label}
            </span>
          </>
        ) : (
          <div className="cci-compare-card__fallback">
            <Building2
              size={50}
              strokeWidth={1.3}
            />
          </div>
        )}

      </div>

      {credit && (
        <div className="cci-compare-card__credit">

          <a
            href={`https://commons.wikimedia.org/wiki/File:${credit[1]}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {credit[0]}
          </a>

          {" · "}

          <a
            href={getLicenseUrl(credit[2])}
            target="_blank"
            rel="noopener noreferrer"
          >
            {credit[2]}
          </a>

          {" · Displayed cropped"}

        </div>
      )}

    </div>
  );
}

/* ==============================
   COMPARISON CARD
============================== */

function ComparisonCard({
  college,
  onRemove,
}) {
  const programmes =
    college.programmes || [];

  return (
    <article className="cci-compare-card">

      {/* PHOTO */}

      <div className="cci-compare-card__photo-wrapper">

        <ComparisonPhoto college={college} />

        <button
          type="button"
          className="cci-compare-card__remove"
          aria-label={`Remove ${college.name}`}
          onClick={onRemove}
        >
          <X size={18} />
        </button>

      </div>

      <div className="cci-compare-card__body">

        {/* COLLEGE INFORMATION */}

        <h2>{college.name}</h2>

        <div className="cci-compare-card__location">
          <MapPin size={15} />

          {getAddress(college)}
        </div>

        {/* PUBLIC COMPARISON FIELDS */}

        <div className="cci-compare-card__facts">

          <div>
            <span>City</span>

            <strong>
              {clean(college.city) ||
                "Not confirmed"}
            </strong>
          </div>

          <div>
            <span>Region</span>

            <strong>
              {clean(college.region) ||
                "Not confirmed"}
            </strong>
          </div>

          <div>
            <span>Listed programmes</span>

            <strong>
              {programmes.length ||
                "Not confirmed"}
            </strong>
          </div>

        </div>

        {/* PROGRAMMES */}

        <h3>Available programmes</h3>

        {programmes.length > 0 ? (
          <div className="cci-compare-card__programmes">

            {programmes.map(
              (programme, index) => (
                <div
                  key={`${programme.name}-${index}`}
                  className="cci-compare-card__programme"
                >
                  <GraduationCap size={18} />

                  <div>
                    <strong>
                      {programme.name}
                    </strong>

                    {programme.duration && (
                      <span>
                        <Clock3 size={12} />

                        {programme.duration}
                      </span>
                    )}
                  </div>
                </div>
              )
            )}

          </div>
        ) : (
          <p className="cci-compare-card__pending">
            Programme information is yet to be
            confirmed.
          </p>
        )}

        {/* PROFILE CTA */}

        {college.slug && (
          <Link
            href={`/colleges/${encodeURIComponent(
              college.slug
            )}`}
            className="cci-compare-card__button"
          >
            Explore College

            <ArrowUpRight size={17} />
          </Link>
        )}

      </div>

    </article>
  );
}

/* ==============================
   MAIN COMPARISON
============================== */

export default function CollegeComparison({
  colleges = [],
  initialSlugs = [],
}) {
  const [selectedIds, setSelectedIds] =
    useState(() =>
      createInitialSelection(
        colleges,
        initialSlugs
      )
    );

  const selectedColleges = selectedIds
    .map((id) =>
      colleges.find(
        (college) => college.id === id
      )
    )
    .filter(Boolean);

  const sortedColleges = [...colleges].sort(
    (a, b) =>
      a.name.localeCompare(b.name)
  );

  function selectCollege(index, id) {
    setSelectedIds((previous) => {
      if (
        id &&
        previous.some(
          (value, slot) =>
            value === id && slot !== index
        )
      ) {
        return previous;
      }

      return previous.map(
        (value, slot) =>
          slot === index ? id : value
      );
    });
  }

  function removeCollege(id) {
    setSelectedIds((previous) =>
      previous.map((value) =>
        value === id ? "" : value
      )
    );
  }

  function clearSelection() {
    setSelectedIds(
      Array(MAX_COLLEGES).fill("")
    );
  }

  return (
    <section className="cci-compare">

      {/* PAGE HERO */}

      <div className="cci-compare__hero">

        <div className="cci-compare__container">

          <nav
            className="cci-compare__breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>

            <ChevronRight size={14} />

            <span>Compare</span>
          </nav>

          <div className="cci-compare__hero-content">

            <div>
              <h1>
                Compare colleges.
                <span> Choose confidently.</span>
              </h1>

              <p>
                Compare up to three colleges
                and discover which academic
                options suit your goals.
              </p>
            </div>

            <div className="cci-compare__hero-icon">
              <GitCompareArrows
                size={62}
                strokeWidth={1.4}
              />
            </div>

          </div>

        </div>

      </div>

      <div className="cci-compare__container">

        {/* COLLEGE SELECTION */}

        <div className="cci-compare__selection">

          <div className="cci-compare__selection-header">

            <div>
              <h2>Select colleges to compare</h2>

              <p aria-live="polite">
                {selectedColleges.length} of{" "}
                {MAX_COLLEGES} colleges selected
              </p>
            </div>

            <button
              type="button"
              className="cci-compare__reset"
              onClick={clearSelection}
              disabled={
                selectedColleges.length === 0
              }
            >
              <RotateCcw size={16} />

              Clear all
            </button>

          </div>

          <div className="cci-compare__selectors">

            {selectedIds.map((id, index) => (
              <div
                key={index}
                className="cci-compare__selector"
              >
                <label htmlFor={`compare-${index}`}>
                  College {index + 1}
                </label>

                <div className="cci-compare__select-wrapper">

                  {id ? (
                    <Building2 size={19} />
                  ) : (
                    <Plus size={19} />
                  )}

                  <select
                    id={`compare-${index}`}
                    value={id}
                    onChange={(event) =>
                      selectCollege(
                        index,
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Select a college
                    </option>

                    {sortedColleges.map((college) => (
                      <option
                        key={college.id}
                        value={college.id}
                        disabled={
                          selectedIds.some(
                            (value, slot) =>
                              value === college.id &&
                              slot !== index
                          )
                        }
                      >
                        {college.name}
                        {getLocation(college)
                          ? ` — ${getLocation(college)}`
                          : ""}
                      </option>
                    ))}
                  </select>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* COMPARISON RESULTS */}

        {selectedColleges.length >= 2 ? (
          <>

            <div className="cci-compare__heading">
              <h2>College comparison</h2>

              <p>
                Compare the listed academic
                programmes and locations.
              </p>
            </div>

            <div
              className="cci-compare__grid"
              data-count={selectedColleges.length}
            >

              {selectedColleges.map((college) => (
                <ComparisonCard
                  key={college.id}
                  college={college}
                  onRemove={() =>
                    removeCollege(college.id)
                  }
                />
              ))}

            </div>

            <p className="cci-compare__note">
              Programme counts reflect the currently
              listed 2026–27 information, not the
              full academic catalog.
            </p>

          </>
        ) : (
          <div className="cci-compare__empty">

            <GitCompareArrows
              size={46}
              strokeWidth={1.4}
            />

            <h3>
              {selectedColleges.length === 1
                ? "Select one more college"
                : "Start comparing colleges"}
            </h3>

            <p>
              Choose at least two colleges
              using the selectors above.
            </p>

          </div>
        )}

        {/* ADMISSION ASSISTANCE */}

        <div className="cci-compare__assistance">

          <div>
            <h3>
              Still deciding between colleges?
            </h3>

            <p>
              Get personalized admission guidance
              from Campus Call India.
            </p>
          </div>

          <Link href="/counselling">
            Get Counselling

            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}