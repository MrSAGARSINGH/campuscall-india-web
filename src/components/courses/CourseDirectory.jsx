"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Search,
  X,
  ChevronRight,
  ArrowUpRight,
  GraduationCap,
  Building2,
  BookOpen,
  ArrowRight,
} from "lucide-react";

import "./CourseDirectory.scss";

const FILTERS = [
  {
    id: "all",
    label: "All Courses",
  },
  {
    id: "UG",
    label: "Undergraduate",
  },
  {
    id: "PG",
    label: "Postgraduate",
  },
  {
    id: "Diploma",
    label: "Diploma",
  },
  {
    id: "Integrated",
    label: "Integrated",
  },
  {
    id: "Other",
    label: "Other",
  },
];

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function matchesSearch(course, search) {
  const query = normalize(search);

  if (!query) return true;

  const text = normalize(
    [
      course.name,
      course.category,
      course.level,
      course.slug,

      ...course.programmes.flatMap(
        (programme) => [
          programme.name,
          programme.collegeName,
          programme.city,
          programme.region,
        ]
      ),
    ].join(" ")
  );

  const tokens = query.split(/\s+/);

  return (
    tokens.every((token) =>
      text.includes(token)
    ) ||
    text
      .replace(/\s/g, "")
      .includes(query.replace(/\s/g, ""))
  );
}

/* ==============================
   COURSE CARD
============================== */

function DirectoryCourseCard({ course }) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="cci-course-directory-card">

      <Link
        href={`/courses/${course.slug}`}
        className="cci-course-directory-card__link"
      >

        <div className="cci-course-directory-card__media">

          {course.image && !failed ? (
            <Image
              src={course.image}
              alt=""
              fill
              sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 340px"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="cci-course-directory-card__fallback">
              <GraduationCap
                size={48}
                strokeWidth={1.4}
              />
            </div>
          )}

          <span
            className={`cci-course-directory-card__level ${
              course.level === "PG"
                ? "is-postgraduate"
                : ""
            }`}
          >
            {course.level}
          </span>

          <span className="cci-course-directory-card__arrow">
            <ArrowUpRight size={19} />
          </span>

        </div>

        <div className="cci-course-directory-card__body">

          <h2>{course.name}</h2>

          <p>{course.category}</p>

          <div className="cci-course-directory-card__stats">

            <div>
              <Building2 size={15} />

              <span>
                {course.collegeCount}{" "}
                {course.collegeCount === 1
                  ? "College"
                  : "Colleges"}
              </span>
            </div>

            <div>
              <BookOpen size={15} />

              <span>
                {course.programmeCount}{" "}
                {course.programmeCount === 1
                  ? "Programme"
                  : "Programmes"}
              </span>
            </div>

          </div>

          <div className="cci-course-directory-card__button">
            Explore Course

            <ArrowRight size={17} />
          </div>

        </div>

      </Link>

    </article>
  );
}

/* ==============================
   MAIN COURSE DIRECTORY
============================== */

export default function CourseDirectory({
  courses = [],
  initialSearch = "",
}) {
  const [search, setSearch] =
    useState(initialSearch);

  const [activeLevel, setActiveLevel] =
    useState("all");

  const availableFilters = FILTERS.filter(
    (filter) =>
      filter.id === "all" ||
      courses.some(
        (course) => course.level === filter.id
      )
  );

  const filteredCourses = courses.filter(
    (course) => {
      const matchesLevel =
        activeLevel === "all" ||
        course.level === activeLevel;

      return (
        matchesLevel &&
        matchesSearch(course, search)
      );
    }
  );

  function resetFilters() {
    setSearch("");
    setActiveLevel("all");
  }

  return (
    <section className="cci-course-directory">

      {/* DIRECTORY HERO */}

      <div className="cci-course-directory__hero">

        <div className="cci-course-directory__container">

          <nav
            className="cci-course-directory__breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>

            <ChevronRight size={14} />

            <span>Courses</span>
          </nav>

          <div className="cci-course-directory__hero-grid">

            <div className="cci-course-directory__intro">

              <h1>
                Discover your
                <span> career path.</span>
              </h1>

              <p>
                Explore degrees, specializations and
                professional programmes that match
                your ambitions.
              </p>

              <div className="cci-course-directory__search">
                <Search size={22} />

                <input
                  type="search"
                  aria-label="Search courses"
                  placeholder="Search courses or specializations"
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
                    <X size={18} />
                  </button>
                )}
              </div>

            </div>

            {/* HERO QUICK FILTERS */}

            <div className="cci-course-directory__quick">

              <button
                type="button"
                aria-pressed={activeLevel === "UG"}
                onClick={() =>
                  setActiveLevel(
                    activeLevel === "UG"
                      ? "all"
                      : "UG"
                  )
                }
              >
                <span className="cci-course-directory__quick-icon">
                  <GraduationCap size={27} />
                </span>

                <span>
                  <strong>Undergraduate</strong>
                  <small>Explore bachelor degrees</small>
                </span>

                <ArrowUpRight size={21} />
              </button>

              <button
                type="button"
                aria-pressed={activeLevel === "PG"}
                onClick={() =>
                  setActiveLevel(
                    activeLevel === "PG"
                      ? "all"
                      : "PG"
                  )
                }
              >
                <span className="cci-course-directory__quick-icon">
                  <BookOpen size={27} />
                </span>

                <span>
                  <strong>Postgraduate</strong>
                  <small>Explore advanced degrees</small>
                </span>

                <ArrowUpRight size={21} />
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* COURSE RESULTS */}

      <div className="cci-course-directory__container">

        <div className="cci-course-directory__toolbar">

          <div>
            <h2>Explore courses</h2>

            <p aria-live="polite">
              {filteredCourses.length} course categories
              available
            </p>
          </div>

          <div
            className="cci-course-directory__filters"
            aria-label="Filter course level"
          >
            {availableFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={
                  activeLevel === filter.id
                }
                className={
                  activeLevel === filter.id
                    ? "is-active"
                    : ""
                }
                onClick={() =>
                  setActiveLevel(filter.id)
                }
              >
                {filter.label}
              </button>
            ))}
          </div>

        </div>

        {filteredCourses.length > 0 ? (
          <div className="cci-course-directory__grid">

            {filteredCourses.map((course) => (
              <DirectoryCourseCard
                key={course.slug}
                course={course}
              />
            ))}

          </div>
        ) : (
          <div className="cci-course-directory__empty">
            <Search
              size={42}
              strokeWidth={1.4}
            />

            <h3>No courses found</h3>

            <p>
              Try another course name or filter.
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          </div>
        )}

        <p className="cci-course-directory__note">
          Availability counts are based on the currently
          listed programme information.
        </p>

        <div className="cci-course-directory__assistance">

          <div>
            <h3>Not sure which course to choose?</h3>

            <p>
              Get guidance for your academic journey.
            </p>
          </div>

          <Link href="/counselling">
            Get Counselling

            <ArrowRight size={18} />
          </Link>

        </div>

        <p className="cci-course-directory__credits">
          Subject illustrations from our existing
          stream photography.
        </p>

      </div>

    </section>
  );
}