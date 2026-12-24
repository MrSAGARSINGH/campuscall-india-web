import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

import { STREAMS } from "@/constants/streams";

import "./ExploreByStream.scss";

/* ==========================================
   VERIFIED LOCAL IMAGE FILENAMES
========================================== */

const STREAM_IMAGES = {
  engineering: "/images/streams/engineering.jpg",

  management: "/images/streams/management.jpg",

  "computer-applications":
    "/images/streams/computer-applications.jpg",

  commerce: "/images/streams/commerce.jpg",

  law: "/images/streams/law.jpg",

  design: "/images/streams/design.jpg",

  science: "/images/streams/science.jpg",

  pharmacy: "/images/streams/pharmacy.jpg",
};

/* ==========================================
   SAFE IMAGE RESOLUTION
========================================== */

function getStreamImage(stream) {
  return STREAM_IMAGES[stream.id] || null;
}

/* ==========================================
   EXPLORE BY STREAM
========================================== */

export default function ExploreByStream() {
  return (
    <section
      className="cci-streams"
      aria-labelledby="streams-title"
    >
      <div className="container">

        {/* =================================
            SECTION HEADING
        ================================= */}

        <div className="cci-streams__heading">

          <div className="cci-streams__heading-content">

            <h2 id="streams-title">
              Explore by Stream
            </h2>

            <p>
              Discover the academic path that matches
              your interests and ambitions.
            </p>

          </div>

          <Link
            href="/courses"
            className="cci-streams__view-all"
          >
            View all courses

            <ArrowRight
              size={18}
              aria-hidden="true"
            />
          </Link>

        </div>

        {/* =================================
            STREAM CARDS
        ================================= */}

        <div className="cci-streams__grid">

          {STREAMS.map((stream) => {

            const imagePath = getStreamImage(stream);

            return (
              <Link
                key={stream.id}
                href={{
                  pathname: "/colleges",
                  query: {
                    stream: stream.id,
                  },
                }}
                className={`cci-streams__card cci-streams__card--${stream.color}`}
              >

                {/* CARD IMAGE */}

                <div className="cci-streams__image-wrap">

                  {imagePath ? (
                    <Image
                      src={imagePath}
                      alt=""
                      fill
                      loading="lazy"
                      sizes="
                        (max-width: 767px) 50vw,
                        (max-width: 1024px) 33vw,
                        315px
                      "
                      className="cci-streams__image"
                    />
                  ) : (
                    <div className="cci-streams__fallback">

                      <GraduationCap
                        size={36}
                        aria-hidden="true"
                      />

                    </div>
                  )}

                  <div
                    className="cci-streams__image-overlay"
                    aria-hidden="true"
                  />

                </div>

                {/* CARD CONTENT */}

                <div className="cci-streams__card-content">

                  <div className="cci-streams__details">

                    <h3>{stream.name}</h3>

                    <p>{stream.examples}</p>

                  </div>

                  <span
                    className="cci-streams__arrow"
                    aria-hidden="true"
                  >
                    <ArrowUpRight size={19} />
                  </span>

                </div>

              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}