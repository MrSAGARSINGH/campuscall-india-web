"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Building2,
  BookOpen,
  Search,
  MapPin,
  Clock3,
  Headset,
  X,
} from "lucide-react";

import "./CourseProfile.scss";

/* ==============================
   CONFIGURATION
============================== */

const LEVEL_LABELS = {
  UG: "Undergraduate",
  PG: "Postgraduate",
  Diploma: "Diploma",
  Integrated: "Integrated Degree",
  Other: "Academic Programme",
};

/* ==============================
   HELPER FUNCTIONS
============================== */

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function cleanValue(value) {
  const text = String(value ?? "").trim();

  return /^(?:n\/a|na|none|null|undefined|unknown|not available|location pending|-)$/i.test(
    text
  )
    ? ""
    : text;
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

  if (
    city.toLowerCase() ===
    region.toLowerCase()
  ) {
    return city || "Location pending";
  }

  return (
    [city, region]
      .filter(Boolean)
      .join(", ") ||
    "Location pending"
  );
}

function matchesSearch(value, query) {
  const text = normalize(value);
  const search = normalize(query);

  if (!search) return true;

  return (
    search
      .split(/\s+/)
      .every((word) => text.includes(word)) ||
    text
      .replace(/\s/g, "")
      .includes(search.replace(/\s/g, ""))
  );
}

/* ==============================
   GROUP PROGRAMMES BY COLLEGE
============================== */

function groupProgrammes(programmes) {
  const groups = new Map();

  programmes.forEach((programme) => {
    const key =
      programme.collegeId ||
      programme.collegeSlug ||
      [
        programme.collegeName,
        programme.city,
        programme.region,
      ].join("|");

    if (!groups.has(key)) {
      groups.set(key, {
        id: key,
        name: programme.collegeName,
        slug: programme.collegeSlug,
        city: programme.city,
        region: programme.region,
        programmes: [],
      });
    }

    const college = groups.get(key);

    const alreadyExists =
      college.programmes.some(
        (item) =>
          item.name === programme.name &&
          item.duration === programme.duration
      );

    if (!alreadyExists) {
      college.programmes.push({
        name: programme.name,
        duration: programme.duration,
      });
    }
  });

  return Array.from(groups.values());
}

/* ==============================
   COURSE PHOTO
============================== */

function CoursePhoto({ course }) {
  const [failed, setFailed] =
    useState(false);

  return (
    <div className="cci-course-profile__photo cci-course-profile__image">

      {course.image && !failed ? (
        <>
          <Image
            src={course.image}
            alt=""
            fill
            priority
            sizes="(max-width: 700px) 100vw, 45vw"
            onError={() => setFailed(true)}
          />

          <span className="cci-course-profile__photo-label">
            Subject illustration
          </span>
        </>
      ) : (
        <div className="cci-course-profile__photo-fallback cci-course-profile__fallback">
          <GraduationCap
            size={80}
            strokeWidth={1.2}
          />
        </div>
      )}

    </div>
  );
}

/* ==============================
   COLLEGE PROGRAMME CARD
============================== */

function ProgrammeCollegeCard({
  college,
}) {
  const [expanded, setExpanded] =
    useState(false);

  const programmes = expanded
    ? college.programmes
    : college.programmes.slice(0, 3);

  return (
    <article className="cci-programme-college cci-course-college">

      {/* COLLEGE HEADER */}

      <div className="cci-programme-college__header cci-course-college__header">

        <div className="cci-programme-college__icon cci-course-college__icon">
          <Building2 size={24} />
        </div>

        <div className="cci-programme-college__identity cci-course-college__identity">

          <h3>{college.name}</h3>

          <span>
            <MapPin size={14} />

            {getAddress(college)}
          </span>

        </div>

        {college.slug && (
          <Link
            href={`/colleges/${encodeURIComponent(
              college.slug
            )}`}
            className="cci-course-college__arrow"
            aria-label={`Explore ${college.name}`}
          >
            <ArrowUpRight size={19} />
          </Link>
        )}

      </div>

      {/* AVAILABLE PROGRAMMES */}

      <div className="cci-programme-college__programmes cci-course-college__programmes">

        <h4>Available programmes</h4>

        {programmes.map(
          (programme, index) => (
            <div
              className="cci-programme-college__programme cci-course-college__programme"
              key={`${programme.name}-${index}`}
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

        {college.programmes.length > 3 && (
          <button
            type="button"
            className="cci-programme-college__more"
            aria-expanded={expanded}
            onClick={() =>
              setExpanded(
                (previous) => !previous
              )
            }
          >
            {expanded
              ? "Show less"
              : `View all ${college.programmes.length} programmes`}
          </button>
        )}

      </div>

      {/* COLLEGE PROFILE LINK */}

      {college.slug ? (
        <Link
          href={`/colleges/${encodeURIComponent(
            college.slug
          )}`}
          className="cci-programme-college__link cci-course-college__button"
        >
          Explore College

          <ArrowUpRight size={18} />
        </Link>
      ) : (
        <span className="cci-programme-college__pending">
          College profile pending
        </span>
      )}

    </article>
  );
}

/* ==============================
   MAIN COURSE PROFILE
============================== */

export default function CourseProfile({
  course,
}) {
  const [search, setSearch] =
    useState("");

  const [location, setLocation] =
    useState("all");

  /* ==============================
     PROGRAMME DATA
  ============================== */

  const programmes = Array.isArray(
    course.programmes
  )
    ? course.programmes
    : [];

  const colleges =
    groupProgrammes(programmes);

  const programmeCount =
    colleges.reduce(
      (total, college) =>
        total + college.programmes.length,
      0
    );

  /* ==============================
     AVAILABLE LOCATIONS
  ============================== */

  const locations = Array.from(
    new Map(
      colleges.map((college) => {
        const name =
          getLocation(college);

        return [
          name.toLowerCase(),
          name,
        ];
      })
    ).entries()
  ).sort((a, b) =>
    a[1].localeCompare(b[1])
  );

  /* ==============================
     SEARCH AND FILTERS
  ============================== */

  const query = normalize(search);

  const filteredColleges = colleges

    .filter((college) => {
      return (
        location === "all" ||
        getLocation(college).toLowerCase() ===
          location
      );
    })

    .map((college) => {
      if (!query) return college;

      const collegeText = [
        college.name,
        college.city,
        college.region,
        getLocation(college),
      ]
        .filter(Boolean)
        .join(" ");

      if (
        matchesSearch(
          collegeText,
          query
        )
      ) {
        return college;
      }

      const matchingProgrammes =
        college.programmes.filter(
          (programme) =>
            matchesSearch(
              [
                programme.name,
                programme.duration,
              ]
                .filter(Boolean)
                .join(" "),
              query
            )
        );

      return {
        ...college,
        programmes: matchingProgrammes,
      };
    })

    .filter(
      (college) =>
        college.programmes.length > 0
    );

  const counsellingUrl =
    `/counselling?course=${encodeURIComponent(
      course.slug
    )}`;

  function resetFilters() {
    setSearch("");
    setLocation("all");
  }

  return (
    <div className="cci-course-profile">

      {/* ==============================
          COURSE HERO
      ============================== */}

      <section className="cci-course-profile__hero">

        <div className="cci-course-profile__container">

          {/* BREADCRUMB */}

          <nav
            className="cci-course-profile__breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">
              Home
            </Link>

            <ChevronRight size={13} />

            <Link href="/courses">
              Courses
            </Link>

            <ChevronRight size={13} />

            <span>{course.name}</span>
          </nav>

          <div className="cci-course-profile__hero-grid">

            {/* COURSE INFORMATION */}

            <div className="cci-course-profile__intro">

              <span className="cci-course-profile__level">
                <GraduationCap size={16} />

                {LEVEL_LABELS[course.level] ||
                  course.level}
              </span>

              <h1>{course.name}</h1>

              <p>{course.category}</p>

              {/* COURSE STATISTICS */}

              <div className="cci-course-profile__stats">

                <div>
                  <Building2 size={23} />

                  <span>
                    <strong>
                      {colleges.length}
                    </strong>

                    Listed Colleges
                  </span>
                </div>

                <div>
                  <BookOpen size={23} />

                  <span>
                    <strong>
                      {programmeCount}
                    </strong>

                    Listed Programmes
                  </span>
                </div>

              </div>

              <a
                href="#available-colleges"
                className="cci-course-profile__primary"
              >
                Explore Colleges

                <ArrowRight size={18} />
              </a>

            </div>

            <CoursePhoto course={course} />

          </div>

        </div>

      </section>

      {/* ==============================
          MAIN CONTENT
      ============================== */}

      <div
        id="available-colleges"
        className="cci-course-profile__container"
      >

        <div className="cci-course-profile__layout">

          <div className="cci-course-profile__main">

            {/* SECTION HEADING */}

            <div className="cci-course-profile__heading">

              <h2>
                Colleges offering {course.name}
              </h2>

              <p aria-live="polite">
                {filteredColleges.length} listed colleges
                found
              </p>

            </div>

            {/* ==============================
                FILTERS
            ============================== */}

            <div className="cci-course-profile__filters">

              {/* SEARCH BAR */}

              <div className="cci-course-profile__search">

                <Search size={19} />

                <input
                  type="search"
                  placeholder="Search colleges or specializations"
                  aria-label="Search listed programmes"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() =>
                      setSearch("")
                    }
                  >
                    <X size={16} />
                  </button>
                )}

              </div>

              {/* LOCATION FILTER */}

              <div className="cci-course-profile__location-filter">

                <MapPin size={17} />

                <select
                  aria-label="Filter by location"
                  value={location}
                  onChange={(event) =>
                    setLocation(event.target.value)
                  }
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

            </div>

            {/* ==============================
                COLLEGE RESULTS
            ============================== */}

            {filteredColleges.length > 0 ? (
              <div className="cci-course-profile__college-grid">

                {filteredColleges.map(
                  (college) => (
                    <ProgrammeCollegeCard
                      key={college.id}
                      college={college}
                    />
                  )
                )}

              </div>
            ) : (

              /* EMPTY STATE */

              <div className="cci-course-profile__empty">

                <Search
                  size={42}
                  strokeWidth={1.4}
                />

                <h3>No colleges found</h3>

                <p>
                  Try another college name,
                  location or specialization.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                >
                  Clear Filters
                </button>

              </div>
            )}

            <p className="cci-course-profile__note">
              Listed colleges and programmes reflect
              the currently available 2026–27
              programme information.
            </p>

          </div>

          {/* ==============================
              COUNSELLING SIDEBAR
          ============================== */}

          <aside className="cci-course-profile__sidebar">

            <div className="cci-course-profile__support">

              <span className="cci-course-profile__support-icon">
                <Headset size={28} />
              </span>

              <h3>
                Need help with {course.name}?
              </h3>

              <p>
                Get admission guidance, explore
                eligibility requirements and find
                the right college for your future.
              </p>

              <Link href={counsellingUrl}>
                Get Counselling

                <ArrowRight size={17} />
              </Link>

            </div>

            <Link
              href="/courses"
              className="cci-course-profile__back"
            >
              Explore other courses

              <ArrowUpRight size={17} />
            </Link>

          </aside>

        </div>

      </div>

    </div>
  );
}