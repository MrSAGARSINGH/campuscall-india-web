"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Building2,
  GraduationCap,
  BookOpen,
  FileText,
  Headset,
  Clock3,
  Globe2,
} from "lucide-react";

import "./CollegeProfile.scss";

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

const PHOTO_CREDITS = {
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

const TABS = [
  {
    id: "overview",
    label: "Overview",
    icon: Building2,
  },
  {
    id: "courses",
    label: "Courses",
    icon: GraduationCap,
  },
  {
    id: "brochure",
    label: "Brochure",
    icon: FileText,
  },
  {
    id: "admission",
    label: "Admissions",
    icon: BookOpen,
  },
];

function clean(value) {
  const text = String(value ?? "").trim();

  return /^(?:n\/a|na|none|null|undefined|unknown|not available|location pending|-)$/i.test(
    text,
  )
    ? ""
    : text;
}

function getAddress(college) {
  const city = clean(college.city);
  const region = clean(college.region);

  if (city.toLowerCase() === region.toLowerCase()) {
    return city || "Location pending";
  }

  return [city, region].filter(Boolean).join(", ") || "Location pending";
}

function getPhotos(college) {
  const photos = [];

  if (CAMPUS_IMAGES[college.id]) {
    photos.push({
      src: CAMPUS_IMAGES[college.id],
      label: "Campus photo",
    });
  }

  const location = (clean(college.city) || clean(college.region))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  if (LOCATION_IMAGES.has(location)) {
    photos.push({
      src: `/images/locations/${location}.jpg`,
      label: clean(college.city) ? "Area photo" : "Regional photo",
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

function getLicenseUrl(license) {
  if (license === "CC0 1.0") {
    return "https://creativecommons.org/publicdomain/zero/1.0/";
  }

  if (license === "CC BY 4.0") {
    return "https://creativecommons.org/licenses/by/4.0/";
  }

  return "https://creativecommons.org/licenses/by-sa/4.0/";
}

/* ==============================
   PROFILE PHOTO
============================== */

function ProfilePhoto({ college }) {
  const [index, setIndex] = useState(0);

  const photos = getPhotos(college);
  const photo = photos[index];

  const credit = photo && PHOTO_CREDITS[photo.src];

  return (
    <div className="cci-profile__photo-wrapper">
      <div className="cci-profile__photo">
        {photo ? (
          <>
            <Image
              src={photo.src}
              alt={
                photo.label === "Campus photo" ? `${college.name} campus` : ""
              }
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              priority
              onError={() => setIndex((previous) => previous + 1)}
            />

            <span className="cci-profile__photo-label">{photo.label}</span>
          </>
        ) : (
          <div className="cci-profile__photo-fallback">
            <Building2 size={80} strokeWidth={1} />
          </div>
        )}
      </div>

      {credit && (
        <div className="cci-profile__photo-credit">
          <a
            href={`https://commons.wikimedia.org/wiki/File:${credit[1]}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Photo: {credit[0]}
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
   PROGRAMME CARD
============================== */

function ProgrammeCard({ programme }) {
  return (
    <div className="cci-profile-programme">
      <div className="cci-profile-programme__icon">
        <GraduationCap size={24} />
      </div>

      <div className="cci-profile-programme__content">
        <h3>{programme.name}</h3>

        {programme.duration && (
          <span>
            <Clock3 size={13} />
            {programme.duration}
          </span>
        )}
      </div>
    </div>
  );
}

/* ==============================
   MAIN COLLEGE PROFILE
============================== */

export default function CollegeProfile({ college }) {
  const [activeTab, setActiveTab] = useState("overview");

  const contentRef = useRef(null);

  const programmes = college.programmes || [];

  const address = getAddress(college);

  const counsellingUrl = `/counselling?college=${encodeURIComponent(
    college.slug,
  )}`;

  function changeTab(tab, scroll = false) {
    setActiveTab(tab);

    if (scroll) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      contentRef.current?.scrollIntoView({
        behavior: reduced ? "instant" : "smooth",
        block: "start",
      });
    }
  }

  return (
    <div className="cci-profile">
      {/* HERO */}

      <section className="cci-profile__hero">
        <div className="cci-profile__container">
          <nav className="cci-profile__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>

            <ChevronRight size={13} />

            <Link href="/colleges">Colleges</Link>

            <ChevronRight size={13} />

            <span>{college.shortName || college.name}</span>
          </nav>

          <div className="cci-profile__hero-grid">
            <div className="cci-profile__intro">
              <div className="cci-profile__location">
                <MapPin size={17} />
                {address}
              </div>

              <h1>{college.name}</h1>

              <p>
                Explore programmes, discover admission options and take the next
                step in your academic journey.
              </p>

              <div className="cci-profile__actions">
                <button
                  type="button"
                  className="cci-profile__primary"
                  onClick={() => changeTab("courses", true)}
                >
                  Explore Courses
                  <ArrowRight size={18} />
                </button>

                <Link href={counsellingUrl} className="cci-profile__secondary">
                  Get Counselling
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href={`/compare?college=${encodeURIComponent(college.slug)}`}
                  className="cci-profile__secondary"
                >
                  Compare College
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            <ProfilePhoto college={college} />
          </div>
        </div>
      </section>

      {/* PROFILE NAVIGATION */}

      <div className="cci-profile__navigation" ref={contentRef}>
        <div className="cci-profile__container">
          <nav
            className="cci-profile__tabs"
            aria-label="College information sections"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeTab === tab.id}
                  className={activeTab === tab.id ? "is-active" : ""}
                  onClick={() => changeTab(tab.id)}
                >
                  <Icon size={18} />

                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}

      <div className="cci-profile__container">
        <div className="cci-profile__layout">
          <div className="cci-profile__main">
            {/* OVERVIEW */}

            {activeTab === "overview" && (
              <section className="cci-profile__panel">
                <h2>College overview</h2>

                <div className="cci-profile__facts">
                  <div>
                    <Building2 size={21} />

                    <span>Institution</span>

                    <strong>{college.name}</strong>
                  </div>

                  <div>
                    <MapPin size={21} />

                    <span>City</span>

                    <strong>{clean(college.city) || "To be confirmed"}</strong>
                  </div>

                  <div>
                    <Globe2 size={21} />

                    <span>Region</span>

                    <strong>
                      {clean(college.region) || "To be confirmed"}
                    </strong>
                  </div>
                </div>

                <div className="cci-profile__section-heading">
                  <h2>Explore programmes</h2>

                  {programmes.length > 0 && (
                    <button type="button" onClick={() => changeTab("courses")}>
                      View programmes
                      <ArrowRight size={16} />
                    </button>
                  )}
                </div>

                {programmes.length > 0 ? (
                  <div className="cci-profile__programme-grid">
                    {programmes.slice(0, 4).map((programme) => (
                      <ProgrammeCard
                        key={programme.name}
                        programme={programme}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="cci-profile__muted">
                    Programme information is yet to be confirmed.
                  </p>
                )}
              </section>
            )}

            {/* COURSES */}

            {activeTab === "courses" && (
              <section className="cci-profile__panel">
                <h2>Courses & programmes</h2>

                <p className="cci-profile__muted">
                  Selected programme information for the 2026–27 academic
                  session.
                </p>

                {programmes.length > 0 ? (
                  <div className="cci-profile__programme-grid">
                    {programmes.map((programme) => (
                      <ProgrammeCard
                        key={programme.name}
                        programme={programme}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="cci-profile__empty">
                    <GraduationCap size={42} />

                    <h3>Programme details pending</h3>

                    <p>Contact an admission counsellor for more information.</p>
                  </div>
                )}
              </section>
            )}

            {/* BROCHURE */}

            {activeTab === "brochure" && (
              <section className="cci-profile__panel">
                <h2>College brochure</h2>

                <div className="cci-profile__empty">
                  <FileText size={42} strokeWidth={1.4} />

                  <h3>Brochure not available yet</h3>

                  <p>
                    Contact our counselling team to receive available programme
                    and admission information.
                  </p>
                </div>
              </section>
            )}

            {/* ADMISSIONS */}

            {activeTab === "admission" && (
              <section className="cci-profile__panel">
                <h2>Admission guidance</h2>

                <p className="cci-profile__muted">
                  Get information about programme eligibility, required
                  documents and the application process.
                </p>

                <Link href={counsellingUrl} className="cci-profile__primary">
                  Request Admission Guidance
                  <ArrowRight size={18} />
                </Link>
              </section>
            )}
          </div>

          {/* RIGHT SIDEBAR */}

          <aside className="cci-profile__sidebar">
            <div className="cci-profile__support">
              <span className="cci-profile__support-icon">
                <Headset size={27} />
              </span>

              <h3>Need admission guidance?</h3>

              <p>
                Connect with Campus Call India to discuss your college and
                course options.
              </p>

              <Link href={counsellingUrl}>
                Get Counselling
                <ArrowRight size={18} />
              </Link>
            </div>

            <Link href="/colleges" className="cci-profile__back">
              Explore other colleges
              <ArrowUpRight size={17} />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
