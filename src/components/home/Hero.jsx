"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Search,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  MapPin,
  Headphones,
  GitCompareArrows,
} from "lucide-react";

import "./Hero.scss";

/* ==========================================
   SEARCH CONFIGURATION
========================================== */

const SEARCH_MODES = [
  {
    id: "colleges",
    label: "Colleges",
    icon: GraduationCap,
    route: "/colleges",
    param: "q",
    placeholder: "Search colleges or universities",
  },
  {
    id: "courses",
    label: "Courses",
    icon: BookOpen,
    route: "/courses",
    param: "q",
    placeholder: "Search courses",
  },
  {
    id: "cities",
    label: "Cities",
    icon: MapPin,
    route: "/colleges",
    param: "city",
    placeholder: "Search colleges by city",
  },
];

const POPULAR_COURSES = [
  "B.Tech",
  "MBA",
  "BCA",
  "BBA",
  "B.Com",
];

const QUICK_ACTIONS = [
  {
    title: "Explore Colleges",
    href: "/colleges",
    icon: GraduationCap,
    color: "indigo",
  },
  {
    title: "Compare Colleges",
    href: "/compare",
    icon: GitCompareArrows,
    color: "purple",
  },
  {
    title: "Counselling",
    href: "/counselling",
    icon: Headphones,
    color: "gold",
  },
];

/* ==========================================
   HERO COMPONENT
========================================== */

export default function Hero() {
  const router = useRouter();
  const inputRef = useRef(null);

  const [mode, setMode] = useState("colleges");
  const [query, setQuery] = useState("");

  const activeMode =
    SEARCH_MODES.find((item) => item.id === mode) ||
    SEARCH_MODES[0];

  /* CHANGE SEARCH CATEGORY */

  function handleModeChange(id) {
    if (id === mode) return;

    setMode(id);
    setQuery("");

    inputRef.current?.setCustomValidity("");
  }

  /* SEARCH SUBMISSION */

  function handleSearch(event) {
    event.preventDefault();

    const value = query.trim();

    if (!value) {
      inputRef.current?.setCustomValidity(
        "Please enter a search term."
      );

      inputRef.current?.reportValidity();

      return;
    }

    const params = new URLSearchParams({
      [activeMode.param]: value,
    });

    router.push(
      `${activeMode.route}?${params.toString()}`
    );
  }

  return (
    <section
      className="cci-hero"
      aria-labelledby="hero-title"
    >

      {/* =================================
          CINEMATIC BACKGROUND
      ================================= */}

      <div className="cci-hero__stage">

        <div
          className="cci-hero__background"
          aria-hidden="true"
        >
          <Image
            src="/images/banners/hero-banner.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="cci-hero__image"
          />
        </div>

        <div className="container cci-hero__stage-container">

          <div className="cci-hero__content">

            <h1 id="hero-title">
              Find your college.

              <span>
                Shape your future.
              </span>
            </h1>

            <p>
              Explore colleges, compare courses and
              discover the right path for your future.
            </p>

          </div>
        </div>

      </div>

      {/* =================================
          FLOATING DISCOVERY PANEL
      ================================= */}

      <div className="container cci-hero__discovery">

        <div className="cci-hero__search-card">

          {/* SEARCH CATEGORY TABS */}

          <div
            className="cci-hero__tabs"
            role="group"
            aria-label="Search category"
          >
            {SEARCH_MODES.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={mode === item.id}
                  className={`cci-hero__tab ${
                    mode === item.id
                      ? "is-active"
                      : ""
                  }`}
                  onClick={() =>
                    handleModeChange(item.id)
                  }
                >

                  <Icon
                    size={20}
                    aria-hidden="true"
                  />

                  <span>{item.label}</span>

                </button>
              );
            })}
          </div>

          {/* MAIN SEARCH FORM */}

          <form
            className="cci-hero__search-form"
            action={activeMode.route}
            method="GET"
            onSubmit={handleSearch}
          >

            <div className="cci-hero__input-wrap">

              <Search
                size={23}
                aria-hidden="true"
              />

              <label
                htmlFor="cci-hero-search"
                className="sr-only"
              >
                Search {activeMode.label}
              </label>

              <input
                ref={inputRef}
                id="cci-hero-search"
                name={activeMode.param}
                type="search"
                value={query}
                placeholder={activeMode.placeholder}
                autoComplete="off"
                maxLength={100}
                required
                onChange={(event) => {
                  setQuery(event.target.value);

                  event.currentTarget.setCustomValidity("");
                }}
              />

            </div>

            <button
              type="submit"
              className="cci-hero__submit btn btn-primary"
            >
              Search

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </button>

          </form>

          {/* POPULAR COURSE SHORTCUTS */}

          <div className="cci-hero__popular">

            <span className="cci-hero__popular-label">
              Popular courses
            </span>

            <div className="cci-hero__tags">

              {POPULAR_COURSES.map((course) => (
                <Link
                  key={course}
                  href={{
                    pathname: "/courses",
                    query: { q: course },
                  }}
                  className="cci-hero__tag"
                >
                  {course}

                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                  />
                </Link>
              ))}

            </div>
          </div>

        </div>

        {/* =================================
            PREMIUM QUICK ACTIONS
        ================================= */}

        <div className="cci-hero__actions">

          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.href}
                href={action.href}
                className="cci-hero__action"
              >

                <span
                  className={`cci-hero__action-icon cci-hero__action-icon--${action.color}`}
                >
                  <Icon
                    size={23}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </span>

                <span className="cci-hero__action-title">
                  {action.title}
                </span>

                <ArrowUpRight
                  size={17}
                  className="cci-hero__action-arrow"
                  aria-hidden="true"
                />

              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}