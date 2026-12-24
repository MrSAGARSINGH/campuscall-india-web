import Link from "next/link";

import {
  ChevronRight,
  Headphones,
  Mail,
  Phone,
  ArrowUpRight,
  GraduationCap,
  Building2,
} from "lucide-react";

import Header from "@/components/layout/Header";
import ContactForm from "@/components/forms/ContactForm";

import "./page.scss";

export const metadata = {
  title: "Contact Us | Campus Call India",
  description:
    "Contact Campus Call India for college enquiries, admission guidance and information about your academic opportunities.",
};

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

export default function ContactPage() {
  const { email, phone } = getContactDetails();

  return (
    <>
      <Header />

      <main
        className="cci-contact"
        id="main-content"
        tabIndex={-1}
      >

        {/* PAGE HERO */}

        <section className="cci-contact__hero">

          <div className="cci-contact__container">

            <nav
              className="cci-contact__breadcrumb"
              aria-label="Breadcrumb"
            >

              <Link href="/">Home</Link>

              <ChevronRight size={14} />

              <span aria-current="page">
                Contact Us
              </span>

            </nav>

            <div className="cci-contact__hero-content">

              <h1>
                Let's start a
                <span> conversation.</span>
              </h1>

              <p>
                Have a question about colleges,
                courses or admissions? We’re here
                to help you find your next step.
              </p>

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="cci-contact__main">

          <div className="cci-contact__container">

            <div className="cci-contact__grid">

              {/* INFORMATION */}

              <aside className="cci-contact__sidebar">

                <div className="cci-contact__support">

                  <div className="cci-contact__support-icon">

                    <Headphones
                      size={30}
                      strokeWidth={1.6}
                    />

                  </div>

                  <h2>
                    How can we help?
                  </h2>

                  <p>
                    Whether you're exploring colleges
                    or planning your admissions,
                    Campus Call India is here to
                    help you explore your options.
                  </p>

                  <Link
                    href="/counselling"
                    className="cci-contact__support-link"
                  >

                    Get Admission Guidance

                    <ArrowUpRight size={18} />

                  </Link>

                </div>

                {/* VERIFIED CONTACT DETAILS */}

                {(email || phone) && (

                  <div className="cci-contact__details">

                    <h3>Reach out to us</h3>

                    {email && (

                      <a
                        href={`mailto:${email}`}
                        className="cci-contact__detail"
                      >

                        <div className="cci-contact__detail-icon">
                          <Mail size={22} />
                        </div>

                        <div>

                          <span>Email us</span>

                          <strong>{email}</strong>

                        </div>

                      </a>

                    )}

                    {phone && (

                      <a
                        href={`tel:${phone}`}
                        className="cci-contact__detail"
                      >

                        <div className="cci-contact__detail-icon">
                          <Phone size={22} />
                        </div>

                        <div>

                          <span>Call us</span>

                          <strong>{phone}</strong>

                        </div>

                      </a>

                    )}

                  </div>

                )}

                {/* QUICK LINKS */}

                <div className="cci-contact__quick-links">

                  <Link
                    href="/colleges"
                    className="cci-contact__quick-card"
                  >

                    <div className="cci-contact__quick-icon">

                      <Building2 size={23} />

                    </div>

                    <div>

                      <h3>Find a college</h3>

                      <p>Explore institutions</p>

                    </div>

                    <ArrowUpRight size={18} />

                  </Link>

                  <Link
                    href="/courses"
                    className="cci-contact__quick-card"
                  >

                    <div className="cci-contact__quick-icon">

                      <GraduationCap size={23} />

                    </div>

                    <div>

                      <h3>Explore courses</h3>

                      <p>Discover your options</p>

                    </div>

                    <ArrowUpRight size={18} />

                  </Link>

                </div>

              </aside>

              {/* FORM */}

              <ContactForm />

            </div>

          </div>

        </section>

      </main>
    </>
  );
}