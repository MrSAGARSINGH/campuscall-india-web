"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Search,
  X,
  ChevronRight,
  ArrowUpRight,
  MapPin,
  Check,
} from "lucide-react";

import "./CollegeDirectoryHero.scss";

const CITIES = [
  {
    key: "jaipur",
    name: "Jaipur",
    image: "/images/locations/jaipur.jpg",
  },
  {
    key: "dehradun",
    name: "Dehradun",
    image: "/images/locations/dehradun.jpg",
  },
  {
    key: "mumbai",
    name: "Mumbai",
    image: "/images/locations/mumbai.jpg",
  },
];

function CityTile({
  city,
  active,
  onSelect,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      className={`cci-discovery-city ${
        active ? "is-active" : ""
      }`}
      aria-label={`Explore colleges in ${city.name}`}
      aria-pressed={active}
      onClick={onSelect}
    >
      {!failed ? (
        <Image
          src={city.image}
          alt=""
          fill
          sizes="(max-width: 600px) 33vw, (max-width: 1000px) 40vw, 340px"
          className="cci-discovery-city__image"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="cci-discovery-city__fallback">
          <MapPin size={38} strokeWidth={1.3} />
        </div>
      )}

      <span className="cci-discovery-city__overlay" />

      <span className="cci-discovery-city__content">
        <strong>{city.name}</strong>

        <span className="cci-discovery-city__arrow">
          {active ? (
            <Check size={17} />
          ) : (
            <ArrowUpRight size={17} />
          )}
        </span>
      </span>
    </button>
  );
}

export default function CollegeDirectoryHero({
  collegeCount = 0,
  search = "",
  activeLocation = "all",
  locations = [],
  onSearchChange,
  onLocationChange,
}) {
  const availableCities = CITIES.filter(
    (city) =>
      locations.some(([key]) => key === city.key)
  );

  return (
    <section
      className="cci-discovery-hero"
      aria-labelledby="college-discovery-heading"
    >
      <div className="cci-discovery-hero__container">

        {/* BREADCRUMB */}

        <nav
          className="cci-discovery-hero__breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>

          <ChevronRight size={14} />

          <span>Colleges</span>
        </nav>

        <div className="cci-discovery-hero__layout">

          {/* LEFT CONTENT */}

          <div className="cci-discovery-hero__content">
            <h1 id="college-discovery-heading">
              Find your ideal
              <span> college.</span>
            </h1>

            <p>
              Discover {collegeCount} colleges across India
              and find the right place for your future.
            </p>

            {/* LIVE SEARCH */}

            <div className="cci-discovery-hero__search">
              <Search size={22} />

              <input
                type="search"
                value={search}
                aria-label="Search colleges"
                placeholder="Search colleges, cities or states"
                onChange={(event) =>
                  onSearchChange(event.target.value)
                }
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange("")}
                >
                  <X size={18} />
                </button>
              )}
            </div>

          </div>

          {/* RIGHT PHOTO GALLERY */}

          {availableCities.length > 0 && (
            <div
              className="cci-discovery-hero__gallery"
              aria-label="Explore colleges by city"
            >
              {availableCities.map((city) => (
                <CityTile
                  key={city.key}
                  city={city}
                  active={activeLocation === city.key}
                  onSelect={() =>
                    onLocationChange(
                      activeLocation === city.key
                        ? "all"
                        : city.key
                    )
                  }
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}