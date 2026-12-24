"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Search,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Building2,
  SlidersHorizontal,
} from "lucide-react";

import CollegeDirectoryHero from "./CollegeDirectoryHero";

import "./CollegeGrid.scss";

/* ==============================
   CONFIGURATION
============================== */

const PAGE_SIZE = 12;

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

/* ==============================
   IMAGE CREDITS
============================== */

const IMAGE_CREDITS = [
  {
    author: "VikramSingh Valera",
    name: "VGU",
    source: "VGU_Front_Photo.jpg",
  },
  {
    author: "Jaipursharma",
    name: "SGVU",
    source: "MainBuildingSGVU.jpg",
  },
  {
    author: "Pavani916",
    name: "JKLU",
    source: "Institute_of_Engineering.jpg",
    cc0: true,
  },
  {
    author: "Aadil0008",
    name: "Panipat",
    source:
      "Kabuli_bagh_Mosque_and_Chabutara_e_Fateh_Mubarak_1.jpg",
    attributionOnly: true,
  },
  {
    author: "Whispyhistory",
    name: "Bulandshahr",
    source:
      "Clock_tower_and_water_tank,_Bulandshahr.jpg",
  },
  {
    author: "DeepakBerwal12",
    name: "Waknaghat",
    source: "Waknaghat,_Shimla_1.jpg",
  },
  {
    author: "Teacher1943",
    name: "Guna",
    source: "Hanuman_Mandir_,Cantt_Guna.JPG",
  },
];

/* ==============================
   HELPER FUNCTIONS
============================== */

function cleanValue(value) {
  const text = String(value ?? "").trim();

  return /^(?:n\/a|na|none|null|undefined|unknown|not available|not provided|location pending|-)$/i.test(
    text
  )
    ? ""
    : text;
}

function normalize(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

function createSlug(value) {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getLocation(college) {
  return (
    cleanValue(college.city) ||
    cleanValue(college.region) ||
    "Location pending"
  );
}

function getAddress(college) {
  const city = cleanValue(college.city);
  const region = cleanValue(college.region);

  if (normalize(city) === normalize(region)) {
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

  const location = createSlug(
    getLocation(college)
  );

  if (LOCATION_IMAGES.has(location)) {
    photos.push({
      src: `/images/locations/${location}.jpg`,
      label: cleanValue(college.city)
        ? "Area photo"
        : "Regional photo",
    });
  }

  if (location === "pan-india") {
    photos.push({
      src: "/images/banners/hero-banner.webp",
      label: "Illustrative photo",
    });
  }

  return photos;
}

/* ==============================
   COLLEGE PHOTO
============================== */

function CollegePhoto({ college }) {
  const [imageIndex, setImageIndex] =
    useState(0);

  const photos = getPhotos(college);

  const photo = photos[imageIndex];

  return (
    <div className="cci-directory-card__media">
      {photo ? (
        <>
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(max-width: 600px) 120px, (max-width: 1000px) 45vw, 420px"
            className="cci-directory-card__image"
            onError={() =>
              setImageIndex(
                (previous) => previous + 1
              )
            }
          />

          <span className="cci-directory-card__photo-label">
            {photo.label}
          </span>
        </>
      ) : (
        <div className="cci-directory-card__fallback">
          <Building2
            size={48}
            strokeWidth={1.2}
          />
        </div>
      )}
    </div>
  );
}

/* ==============================
   INDIVIDUAL COLLEGE CARD
============================== */

function DirectoryCard({ college }) {
  const href = college.slug
    ? `/colleges/${encodeURIComponent(
        college.slug
      )}`
    : null;

  const content = (
    <>
      <CollegePhoto college={college} />

      <div className="cci-directory-card__body">

        <div>
          <h3>{college.name}</h3>

          <div className="cci-directory-card__location">
            <MapPin size={15} />

            <span>
              {getAddress(college)}
            </span>
          </div>
        </div>

        <div className="cci-directory-card__bottom">
          {href
            ? "Explore College"
            : "Profile pending"}

          {href && (
            <ArrowUpRight size={18} />
          )}
        </div>

      </div>
    </>
  );

  return (
    <article className="cci-directory-card">
      {href ? (
        <Link
          href={href}
          className="cci-directory-card__link"
        >
          {content}
        </Link>
      ) : (
        <div className="cci-directory-card__link">
          {content}
        </div>
      )}
    </article>
  );
}

/* ==============================
   MAIN COLLEGE DIRECTORY
============================== */

export default function CollegeGrid({
  colleges = [],
  initialSearch = "",
  initialLocation = "",
}) {
  const resultsRef = useRef(null);

  /* ==============================
     AVAILABLE LOCATIONS
  ============================== */

  const locations = Array.from(
    new Map(
      colleges.map((college) => {
        const name = getLocation(college);

        return [
          normalize(name),
          name,
        ];
      })
    ).entries()
  ).sort((a, b) =>
    a[1].localeCompare(b[1])
  );

  /* ==============================
     DEFAULT LOCATION
  ============================== */

  const requestedLocation =
    normalize(initialLocation);

  const defaultLocation =
    requestedLocation &&
    locations.some(
      ([key]) => key === requestedLocation
    )
      ? requestedLocation
      : "all";

  /* ==============================
     STATE
  ============================== */

  const [search, setSearch] =
    useState(initialSearch);

  const [location, setLocation] =
    useState(defaultLocation);

  const [sort, setSort] =
    useState("default");

  const [page, setPage] =
    useState(1);

  const searchTerm = normalize(search);

  /* ==============================
     SEARCH AND FILTERING
  ============================== */

  const filteredColleges =
    colleges.filter((college) => {
      const searchableText = [
        college.name,
        college.shortName,
        college.city,
        college.region,
        getLocation(college),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchTerm ||
        searchableText.includes(searchTerm);

      const matchesLocation =
        location === "all" ||
        normalize(
          getLocation(college)
        ) === location;

      return (
        matchesSearch &&
        matchesLocation
      );
    });

  /* ==============================
     SORTING
  ============================== */

  if (sort === "az") {
    filteredColleges.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sort === "za") {
    filteredColleges.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  /* ==============================
     PAGINATION
  ============================== */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredColleges.length / PAGE_SIZE
    )
  );

  const currentPage = Math.min(
    page,
    totalPages
  );

  const startIndex =
    (currentPage - 1) * PAGE_SIZE;

  const visibleColleges =
    filteredColleges.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );

  /* ==============================
     EVENT HANDLERS
  ============================== */

  function resetFilters() {
    setSearch("");
    setLocation("all");
    setSort("default");
    setPage(1);
  }

  function changePage(nextPage) {
    setPage(nextPage);

    const reduceMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    resultsRef.current?.scrollIntoView({
      behavior: reduceMotion
        ? "instant"
        : "smooth",

      block: "start",
    });
  }

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function handleHeroLocation(value) {
    setLocation(value);
    changePage(1);
  }

  return (
    <section className="cci-directory">

      {/* ==============================
          PREMIUM DIRECTORY HERO
      ============================== */}

      <CollegeDirectoryHero
        collegeCount={colleges.length}
        search={search}
        activeLocation={location}
        locations={locations}
        onSearchChange={handleSearch}
        onLocationChange={handleHeroLocation}
      />

      {/* ==============================
          COLLEGE LISTING
      ============================== */}

      <div
        className="cci-directory__container"
        ref={resultsRef}
      >

        {/* FILTER TOOLBAR */}

        <div className="cci-directory__toolbar">

          <div className="cci-directory__results">
            <h2>Explore colleges</h2>

            <p aria-live="polite">
              {filteredColleges.length} colleges found
            </p>
          </div>

          <div className="cci-directory__filters">

            {/* LOCATION FILTER */}

            <div className="cci-directory__filter">
              <MapPin size={16} />

              <select
                aria-label="Filter by location"
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value);
                  setPage(1);
                }}
              >
                <option value="all">
                  All locations
                </option>

                {locations.map(([key, name]) => (
                  <option
                    key={key}
                    value={key}
                  >
                    {name}
                  </option>
                ))}
              </select>
            </div>

            {/* SORT FILTER */}

            <div className="cci-directory__filter">
              <SlidersHorizontal size={16} />

              <select
                aria-label="Sort colleges"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setPage(1);
                }}
              >
                <option value="default">
                  Default order
                </option>

                <option value="az">
                  Name: A to Z
                </option>

                <option value="za">
                  Name: Z to A
                </option>
              </select>
            </div>

          </div>
        </div>

        {/* ==============================
            COLLEGE RESULTS
        ============================== */}

        {visibleColleges.length > 0 ? (
          <>
            <div className="cci-directory__grid">
              {visibleColleges.map((college) => (
                <DirectoryCard
                  key={college.id}
                  college={college}
                />
              ))}
            </div>

            {/* ==============================
                PAGINATION
            ============================== */}

            <div className="cci-directory__pagination">

              <p>
                Showing {startIndex + 1}–
                {startIndex + visibleColleges.length}
                {" of "}
                {filteredColleges.length} colleges
              </p>

              {totalPages > 1 && (
                <nav
                  aria-label="College result pages"
                  className="cci-directory__page-controls"
                >
                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() =>
                      changePage(currentPage - 1)
                    }
                  >
                    <ChevronLeft size={20} />
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((number) => (
                    <button
                      key={number}
                      type="button"
                      aria-label={`Page ${number}`}
                      aria-current={
                        currentPage === number
                          ? "page"
                          : undefined
                      }
                      className={
                        currentPage === number
                          ? "is-active"
                          : ""
                      }
                      onClick={() =>
                        changePage(number)
                      }
                    >
                      {number}
                    </button>
                  ))}

                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={
                      currentPage === totalPages
                    }
                    onClick={() =>
                      changePage(currentPage + 1)
                    }
                  >
                    <ChevronRight size={20} />
                  </button>

                </nav>
              )}

            </div>
          </>
        ) : (

          /* ==============================
             EMPTY STATE
          ============================== */

          <div className="cci-directory__empty">
            <Search
              size={42}
              strokeWidth={1.5}
            />

            <h3>No colleges found</h3>

            <p>
              Try another college name or location.
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          </div>
        )}

        {/* ==============================
            COUNSELLING CTA
        ============================== */}

        <div className="cci-directory__assistance">

          <div>
            <h3>
              Need help choosing a college?
            </h3>

            <p>
              Get guidance for your admission
              journey.
            </p>
          </div>

          <Link href="/counselling">
            Get Counselling

            <ArrowRight size={18} />
          </Link>

        </div>

        {/* ==============================
            IMAGE ATTRIBUTION
        ============================== */}

        <details className="cci-directory__credits">
          <summary>
            Image credits
          </summary>

          <ul>
            {IMAGE_CREDITS.map((credit) => {
              const license = credit.cc0
                ? "CC0 1.0"
                : credit.attributionOnly
                  ? "CC BY 4.0"
                  : "CC BY-SA 4.0";

              const licenseUrl = credit.cc0
                ? "https://creativecommons.org/publicdomain/zero/1.0/"
                : credit.attributionOnly
                  ? "https://creativecommons.org/licenses/by/4.0/"
                  : "https://creativecommons.org/licenses/by-sa/4.0/";

              return (
                <li key={credit.name}>
                  <a
                    href={`https://commons.wikimedia.org/wiki/File:${credit.source}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {credit.name} — {credit.author}
                  </a>

                  {" · "}

                  <a
                    href={licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {license}
                  </a>

                  {" · Displayed cropped"}
                </li>
              );
            })}

            <li>
              Other location photographs from{" "}

              <a
                href="https://www.pexels.com/"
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