import Link from "next/link";

import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  Phone,
  Headphones,
} from "lucide-react";

import FooterVisibility from "./FooterVisibility";

import "./Footer.scss";

const EXPLORE_LINKS = [
  {
    label: "Explore Colleges",
    href: "/colleges",
  },
  {
    label: "Explore Courses",
    href: "/courses",
  },
  {
    label: "Compare Colleges",
    href: "/compare",
  },
];

const SUPPORT_LINKS = [
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
  {
    label: "Admission Guidance",
    href: "/counselling",
  },
];

const LOCATIONS = [
  "Jaipur",
  "Greater Noida",
  "Dehradun",
  "Pune",
  "Mumbai",
];

function getContactDetails() {
  const rawEmail = (
    process.env.CONTACT_EMAIL || ""
  ).trim();

  const rawPhone = (
    process.env.CONTACT_PHONE || ""
  ).trim();

  const email =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)
      ? rawEmail
      : "";

  const phone = rawPhone
    .replace(/[\s()-]/g, "")
    .replace(/^(\+91|91)(?=[6-9]\d{9}$)/, "");

  return {
    email,
    phone: /^[6-9]\d{9}$/.test(phone)
      ? `+91${phone}`
      : "",
  };
}

function FooterLinks({ title, links }) {
  return (
    <div className="cci-footer__column">

      <h2>{title}</h2>

      <ul className="cci-footer__links">

        {links.map((link) => (
          <li key={link.href}>

            <Link href={link.href}>

              {link.label}

            </Link>

          </li>
        ))}

      </ul>

    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const { email, phone } = getContactDetails();

  const legalPagesReady =
    process.env.LEGAL_PAGES_READY === "true";

  return (
    <FooterVisibility>

      <footer className="cci-footer">

        <div className="cci-footer__container">

          {/* MAIN FOOTER */}

          <div className="cci-footer__grid">

            {/* BRAND */}

            <div className="cci-footer__brand">

              <Link
                href="/"
                className="cci-footer__brand-link"
                aria-label="Campus Call India home"
              >

                <div className="cci-footer__brand-icon">

                  <GraduationCap
                    size={29}
                    strokeWidth={1.7}
                  />

                </div>

                <div className="cci-footer__brand-name">

                  <strong>Campus Call</strong>

                  <span>INDIA</span>

                </div>

              </Link>

              <p className="cci-footer__description">
                Unlock the path to India’s best
                universities. Discover colleges,
                explore programmes and take your
                next academic step with confidence.
              </p>

              <Link
                href="/counselling"
                className="cci-footer__counselling"
              >

                <Headphones size={18} />

                Get Counselling

                <ArrowUpRight size={17} />

              </Link>

            </div>

            {/* EXPLORE */}

            <FooterLinks
              title="Explore"
              links={EXPLORE_LINKS}
            />

            {/* SUPPORT */}

            <FooterLinks
              title="Student Support"
              links={SUPPORT_LINKS}
            />

            {/* LOCATIONS */}

            <div className="cci-footer__column">

              <h2>Explore by Location</h2>

              <ul className="cci-footer__links">

                {LOCATIONS.map((location) => (

                  <li key={location}>

                    <Link
                      href={`/colleges?city=${encodeURIComponent(
                        location
                      )}`}
                    >

                      Colleges in {location}

                    </Link>

                  </li>

                ))}

              </ul>

            </div>

          </div>

          {/* VERIFIED CONTACT INFORMATION */}

          {(email || phone) && (

            <div className="cci-footer__contact">

              {email && (

                <a href={`mailto:${email}`}>

                  <Mail size={18} />

                  <span>{email}</span>

                </a>

              )}

              {phone && (

                <a href={`tel:${phone}`}>

                  <Phone size={18} />

                  <span>{phone}</span>

                </a>

              )}

            </div>

          )}

          {/* FOOTER BOTTOM */}

          <div className="cci-footer__bottom">

            <p>
              &copy; {currentYear} Campus Call India.
              All rights reserved.
            </p>

            {legalPagesReady && (

              <div className="cci-footer__legal">

                <Link href="/privacy-policy">

                  Privacy Policy

                </Link>

                <Link href="/terms">

                  Terms & Conditions

                </Link>

              </div>

            )}

            <a
              href="#cci-page-top"
              className="cci-footer__top"
            >

              Back to top

              <ArrowUpRight size={16} />

            </a>

          </div>

        </div>

      </footer>

    </FooterVisibility>
  );
}