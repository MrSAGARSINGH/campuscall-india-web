"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import "./PopularCourses.scss";

const COURSES = [
  {
    id: 1,
    name: "B.Tech",
    slug: "b-tech",
    title: "Engineering & Technology",
    level: "UG",
    image: "/images/streams/engineering.jpg",
    example: "SGVU · B.Tech CSE",
    fee: 200000,
    unit: "/ year",
  },
  {
    id: 2,
    name: "MBA",
    slug: "mba",
    title: "Business & Management",
    level: "PG",
    image: "/images/streams/management.jpg",
    example: "Amity Jaipur · MBA",
    fee: 223000,
    unit: "/ sem",
  },
  {
    id: 3,
    name: "BCA",
    slug: "bca",
    title: "Computer Applications",
    level: "UG",
    image: "/images/streams/computer-applications.jpg",
    example: "Apex University · BCA",
    fee: 110000,
    unit: "/ year",
  },
  {
    id: 4,
    name: "BBA",
    slug: "bba",
    title: "Business Administration",
    level: "UG",
    image: "/images/streams/management.jpg",
    example: "JKLU · General/Fintech/Hons",
    fee: 175000,
    unit: "/ year",
    approximate: true,
  },
  {
    id: 5,
    name: "B.Com",
    slug: "b-com",
    title: "Commerce & Finance",
    level: "UG",
    image: "/images/streams/commerce.jpg",
    example: "Amity Jaipur · B.Com Hons.",
    fee: 61000,
    unit: "/ sem",
  },
  {
    id: 6,
    name: "B.Pharm",
    slug: "b-pharm",
    title: "Pharmaceutical Sciences",
    level: "UG",
    image: "/images/streams/pharmacy.jpg",
    example: "VGU · B.Pharm",
    fee: 110000,
    unit: "/ year",
  },
  {
    id: 7,
    name: "B.Des",
    slug: "b-des",
    title: "Design & Innovation",
    level: "UG",
    image: "/images/streams/design.jpg",
    example: "JKLU · Product Design",
    fee: 351000,
    unit: "/ year",
    approximate: true,
  },
  {
    id: 8,
    name: "B.Sc",
    slug: "b-sc",
    title: "Science & Research",
    level: "UG",
    image: "/images/streams/science.jpg",
    example: "VGU · Agriculture Hons.",
    fee: 110000,
    unit: "/ year",
  },
  {
    id: 9,
    name: "M.Tech",
    slug: "m-tech",
    title: "Advanced Engineering",
    level: "PG",
    image: "/images/streams/engineering.jpg",
    example: "Apex · M.Tech CSE",
    fee: 90000,
    unit: "/ year",
  },
  {
    id: 10,
    name: "M.Sc",
    slug: "m-sc",
    title: "Advanced Sciences",
    level: "PG",
    image: "/images/streams/science.jpg",
    example: "VGU · M.Sc Agronomy",
    fee: 100000,
    unit: "/ year",
  },
];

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
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function CourseCard({ course }) {
  const [imageFailed, setImageFailed] =
    useState(false);

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="cci-course-card"
    >
      <div className="cci-course-card__top">
        <div className="cci-course-card__image">
          {!imageFailed ? (
            <Image
              src={course.image}
              alt=""
              fill
              sizes="(max-width: 600px) 45vw, 230px"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="cci-course-card__fallback">
              <GraduationCap
                size={42}
                strokeWidth={1.4}
              />
            </div>
          )}
        </div>

        <span
          className={`cci-course-card__level ${
            course.level === "PG"
              ? "is-postgraduate"
              : ""
          }`}
        >
          {course.level}
        </span>
      </div>

      <div className="cci-course-card__body">
        <div className="cci-course-card__heading">
          <h3>{course.name}</h3>

          <span className="cci-course-card__arrow">
            <ArrowUpRight size={19} />
          </span>
        </div>

        <p className="cci-course-card__title">
          {course.title}
        </p>

        <div className="cci-course-card__fee">
          <span className="cci-course-card__example">
            {course.example}
          </span>

          <div className="cci-course-card__price">
            <strong>
              {currency.format(course.fee)}
            </strong>

            <small>{course.unit}</small>
          </div>

          {course.approximate && (
            <span className="cci-course-card__approx">
              Approximate fee
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function PopularCourses() {
  const [activeFilter, setActiveFilter] =
    useState("all");

  const filteredCourses = COURSES.filter(
    (course) =>
      activeFilter === "all" ||
      course.level === activeFilter
  );

  return (
    <section
      className="cci-courses"
      aria-labelledby="popular-courses-heading"
    >
      <div className="cci-courses__container">

        {/* Section heading */}

        <div className="cci-courses__header">
          <div className="cci-courses__heading">
            <h2 id="popular-courses-heading">
              Find your
              <span> perfect course.</span>
            </h2>

            <p>
              Explore degrees that match your
              interests and career aspirations.
            </p>
          </div>

          <Link
            href="/courses"
            className="cci-courses__view-all"
          >
            Explore all courses
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {/* Course filters */}

        <div className="cci-courses__toolbar">
          <div
            className="cci-courses__filters"
            aria-label="Filter by course level"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={
                  activeFilter === filter.id
                }
                onClick={() =>
                  setActiveFilter(filter.id)
                }
                className={
                  activeFilter === filter.id
                    ? "is-active"
                    : ""
                }
              >
                {filter.label}
              </button>
            ))}
          </div>

          <span
            className="cci-courses__count"
            aria-live="polite"
          >
            {filteredCourses.length} courses
          </span>
        </div>

        {/* Course cards */}

        <div className="cci-courses__grid">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>

        <div className="cci-courses__bottom">
          <p>
            Programme fee examples for 2026–27.
            Fees vary by institution and course.
          </p>

          <Link href="/courses">
            Discover more courses
            <ArrowRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}