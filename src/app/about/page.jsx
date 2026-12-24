import { existsSync } from "node:fs";
import path from "node:path";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Building2,
  BookOpen,
  GitCompareArrows,
  Headphones,
  Compass,
  Target,
  Search,
  ListChecks,
  MessageCircle,
} from "lucide-react";

import Header from "@/components/layout/Header";

import { COLLEGES } from "@/data/colleges";

import CampusSlider from "./CampusSlider";

import "./page.scss";

export const metadata = {
  title: "About Us | Campus Call India",
  description:
    "Discover how Campus Call India helps students explore colleges, compare courses and request admission guidance.",
};

export const runtime = "nodejs";

const CAMPUS_IMAGES = [
  {
    src: "/images/colleges/sgvu.jpg",
    name: "Suresh Gyan Vihar University",
    location: "Jaipur, Rajasthan",
    alt: "Suresh Gyan Vihar University campus",
  },
  {
    src: "/images/colleges/vgu.jpg",
    name: "Vivekananda Global University",
    location: "Jaipur, Rajasthan",
    alt: "Swami Vivekananda statue at VGU Jaipur",
    credit: "VikramSingh Valera",
    source:
      "https://commons.wikimedia.org/wiki/File:VGU_Front_Photo.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    src: "/images/colleges/chandigarh-university.jpg",
    name: "Chandigarh University",
    location: "Mohali, Punjab",
    alt: "Academic building at Chandigarh University",
    credit: "Navyison",
    source:
      "https://commons.wikimedia.org/wiki/File:Block_1_of_Chandigarh_University.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    src: "/images/colleges/lpu.jpg",
    name: "Lovely Professional University",
    location: "Punjab",
    alt: "Entrance of Lovely Professional University",
    credit: "Gopal Aggarwal",
    source:
      "https://commons.wikimedia.org/wiki/File:Lovely_Professional_University_(LPU),_Jalandhar-Phagwara_Highway,_Jalandhar.jpg",
    license: "CC BY 2.0",
    licenseUrl:
      "https://creativecommons.org/licenses/by/2.0/",
  },
];

const SERVICES = [
  {
    icon: Building2,
    title: "Discover colleges",
    description:
      "Find institutions that align with your ambitions and preferred locations.",
    image: "/images/colleges/sgvu.jpg",
    href: "/colleges",
    action: "Explore colleges",
  },
  {
    icon: BookOpen,
    title: "Explore courses",
    description:
      "Find academic programmes suited to your interests and career goals.",
    image: "/images/streams/computer-applications.jpg",
    href: "/courses",
    action: "Explore courses",
  },
  {
    icon: GitCompareArrows,
    title: "Compare options",
    description:
      "Compare institutions side by side and shortlist your preferred colleges.",
    image: "/images/streams/management.jpg",
    href: "/compare",
    action: "Compare colleges",
  },
  {
    icon: Headphones,
    title: "Get guidance",
    description:
      "Request personalised guidance for your next academic step.",
    image: "/images/banners/hero-banner.webp",
    href: "/counselling",
    action: "Get counselling",
  },
];

const JOURNEY = [
  {
    icon: Search,
    title: "Discover",
    description:
      "Explore colleges and courses based on your interests.",
  },
  {
    icon: ListChecks,
    title: "Shortlist",
    description:
      "Compare institutions and choose your preferred options.",
  },
  {
    icon: MessageCircle,
    title: "Take the next step",
    description:
      "Request admission guidance and plan your future.",
  },
];

// Only render configured assets that exist.
function imageExists(src) {
  if (
    typeof src !== "string" ||
    !src.startsWith("/images/")
  ) {
    return false;
  }

  return existsSync(
    path.join(
      process.cwd(),
      "public",
      src.slice(1)
    )
  );
}

export default function AboutPage() {
  const collegeCount = COLLEGES.length;

  const campusSlides = CAMPUS_IMAGES.filter(
    (campus) => imageExists(campus.src)
  );

  return (
    <>
      <Header />

      <main
        className="cci-about"
        id="main-content"
        tabIndex={-1}
      >

        {/* HERO */}

        <section className="cci-about__hero">

          <div className="cci-about__container">

            <nav
              className="cci-about__breadcrumb"
              aria-label="Breadcrumb"
            >

              <Link href="/">Home</Link>

              <ChevronRight size={14} />

              <span aria-current="page">
                About Us
              </span>

            </nav>

            <div className="cci-about__hero-grid">

              <div className="cci-about__hero-content">

                <h1>
                  The right choice.
                  <span>
                    A brighter future.
                  </span>
                </h1>

                <p>
                  We help students discover colleges,
                  explore opportunities and make
                  informed decisions about their
                  academic future.
                </p>

                <div className="cci-about__hero-actions">

                  <Link
                    href="/colleges"
                    className="cci-about__button cci-about__button--primary"
                  >

                    Explore Colleges

                    <ArrowRight size={18} />

                  </Link>

                  <Link
                    href="/counselling"
                    className="cci-about__button cci-about__button--secondary"
                  >

                    Get Counselling

                    <ArrowUpRight size={18} />

                  </Link>

                </div>

              </div>

              <CampusSlider
                slides={campusSlides}
                collegeCount={collegeCount}
              />

            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="cci-about__story">

          <div className="cci-about__container">

            <div className="cci-about__story-grid">

              <div>

                <h2>
                  Your ambitions.
                  <span>
                    Our purpose.
                  </span>
                </h2>

              </div>

              <div className="cci-about__story-copy">

                <p>
                  Finding the right college is more
                  than choosing a place to study.
                  It's about discovering opportunities,
                  building confidence and preparing
                  for the future.
                </p>

                <p>
                  Campus Call India brings college
                  discovery, course exploration,
                  comparison tools and admission
                  guidance into one accessible
                  platform.
                </p>

              </div>

            </div>
          </div>
        </section>

        {/* SERVICES */}

        <section className="cci-about__services">

          <div className="cci-about__container">

            <div className="cci-about__section-heading">

              <h2>
                Everything you need
                <span> to move forward.</span>
              </h2>

              <p>
                Your college discovery journey,
                simplified.
              </p>

            </div>

            <div className="cci-about__service-grid">

              {SERVICES.map(
                ({
                  icon: Icon,
                  title,
                  description,
                  image,
                  href,
                  action,
                }) => (
                  <Link
                    href={href}
                    key={title}
                    className="cci-about__service-card"
                  >

                    <div className="cci-about__service-media">

                      {imageExists(image) && (
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 600px) 50vw, (max-width: 1000px) 50vw, 25vw"
                          className="cci-about__service-image"
                        />
                      )}

                      <div
                        className="cci-about__service-overlay"
                        aria-hidden="true"
                      />

                      <div className="cci-about__service-icon">

                        <Icon
                          size={24}
                          strokeWidth={1.8}
                        />

                      </div>

                    </div>

                    <div className="cci-about__service-content">

                      <h3>{title}</h3>

                      <p>{description}</p>

                      <span className="cci-about__service-action">

                        {action}

                        <ArrowUpRight size={16} />

                      </span>

                    </div>

                  </Link>
                )
              )}

            </div>
          </div>
        </section>

        {/* MISSION & VISION */}

        <section className="cci-about__purpose">

          <div className="cci-about__container">

            <div className="cci-about__purpose-grid">

              <article className="cci-about__purpose-card">

                <div className="cci-about__purpose-icon">

                  <Target
                    size={30}
                    strokeWidth={1.7}
                  />

                </div>

                <h2>Our mission</h2>

                <p>
                  To simplify college discovery by
                  making academic information and
                  admission guidance more
                  accessible to students.
                </p>

              </article>

              <article className="cci-about__purpose-card cci-about__purpose-card--vision">

                <div className="cci-about__purpose-icon">

                  <Compass
                    size={30}
                    strokeWidth={1.7}
                  />

                </div>

                <h2>Our vision</h2>

                <p>
                  To help students make informed
                  educational choices and build
                  a future aligned with their
                  interests and aspirations.
                </p>

              </article>

            </div>
          </div>
        </section>

        {/* JOURNEY */}

        <section className="cci-about__journey">

          <div className="cci-about__container">

            <div className="cci-about__section-heading cci-about__section-heading--center">

              <h2>
                From discovery
                <span> to direction.</span>
              </h2>

              <p>
                Three simple steps towards your
                next academic chapter.
              </p>

            </div>

            <ol className="cci-about__journey-grid">

              {JOURNEY.map(
                ({
                  icon: Icon,
                  title,
                  description,
                }) => (
                  <li
                    className="cci-about__journey-step"
                    key={title}
                  >

                    <div className="cci-about__journey-icon">

                      <Icon
                        size={27}
                        strokeWidth={1.7}
                      />

                    </div>

                    <div className="cci-about__journey-content">

                      <h3>{title}</h3>

                      <p>{description}</p>

                    </div>

                  </li>
                )
              )}

            </ol>
          </div>
        </section>

        {/* CTA */}

        <section className="cci-about__cta-section">

          <div className="cci-about__container">

            <div className="cci-about__cta">

              <div className="cci-about__cta-content">

                <h2>
                  Your next chapter
                  <span> starts here.</span>
                </h2>

                <p>
                  Let’s explore your options and
                  find the right direction
                  for your future.
                </p>

              </div>

              <Link
                href="/counselling"
                className="cci-about__cta-button"
              >

                Get Admission Guidance

                <ArrowUpRight size={19} />

              </Link>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}