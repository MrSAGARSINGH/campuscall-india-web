"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ChevronRight,
  ArrowRight,
  Headset,
  GraduationCap,
  Building2,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

import {
  validateCounsellingInput,
} from "@/validators/counselling.validator";

import "./CounsellingForm.scss";

const SERVICES = [
  {
    icon: Building2,
    title: "College selection",
    description:
      "Explore institutions that match your goals.",
  },
  {
    icon: GraduationCap,
    title: "Course guidance",
    description:
      "Discover suitable academic programmes.",
  },
  {
    icon: BookOpen,
    title: "Admission assistance",
    description:
      "Understand eligibility and application requirements.",
  },
];

function getInitialForm(
  initialCollege,
  initialCourse
) {
  return {
    fullName: "",
    phone: "",
    email: "",
    collegeSlug: initialCollege,
    courseSlug: initialCourse,
    message: "",
    consent: false,
  };
}

export default function CounsellingForm({
  colleges = [],
  courses = [],
  initialCollege = "",
  initialCourse = "",
}) {
  const requestRef = useRef(null);

  const [form, setForm] = useState(() =>
    getInitialForm(
      initialCollege,
      initialCourse
    )
  );

  const [errors, setErrors] =
    useState({});

  const [status, setStatus] =
    useState("idle");

  const [feedback, setFeedback] =
    useState("");

  const [imageFailed, setImageFailed] =
    useState(false);

  const isSubmitting =
    status === "submitting";

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (requestRef.current) return;

    const validation =
      validateCounsellingInput(form, {
        collegeSlugs: colleges.map(
          (college) => college.slug
        ),

        courseSlugs: courses.map(
          (course) => course.slug
        ),
      });

    setErrors(validation.errors);

    if (!validation.valid) {
      setStatus("error");

      setFeedback(
        "Please check the highlighted fields."
      );

      return;
    }

    const controller = new AbortController();

    requestRef.current = controller;

    setStatus("submitting");
    setFeedback("");

    const timeout = window.setTimeout(
      () => controller.abort(),
      15000
    );

    try {
      const response = await fetch(
        "/api/counselling",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(
            validation.data
          ),

          signal: controller.signal,
        }
      );

      const result = await response
        .json()
        .catch(() => null);

      if (
        !response.ok ||
        result?.success !== true
      ) {
        if (response.status === 429) {
          throw new Error(
            "Too many requests. Please try again later."
          );
        }

        if (
          response.status === 404 ||
          response.status === 405 ||
          response.status === 503
        ) {
          throw new Error(
            "The enquiry service is currently unavailable. Please try again later."
          );
        }

        throw new Error(
          "Unable to submit your enquiry. Please try again."
        );
      }

      setStatus("success");

      setFeedback(
        "Your counselling enquiry has been submitted successfully."
      );

      setForm(
        getInitialForm(
          initialCollege,
          initialCourse
        )
      );

      setErrors({});
    } catch (error) {
      setStatus("error");

      setFeedback(
        error.name === "AbortError"
          ? "The request timed out. Please try again."
          : error.message ||
              "Something went wrong. Please try again."
      );
    } finally {
      window.clearTimeout(timeout);

      requestRef.current = null;
    }
  }

  return (
    <section className="cci-counselling">

      <div className="cci-counselling__container">

        {/* BREADCRUMB */}

        <nav
          className="cci-counselling__breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>

          <ChevronRight size={14} />

          <span>Counselling</span>
        </nav>

        <div className="cci-counselling__layout">

          {/* LEFT INFORMATION PANEL */}

          <div className="cci-counselling__intro">

            <div className="cci-counselling__heading">
              <h1>
                Your future deserves
                <span> the right guidance.</span>
              </h1>

              <p>
                Find the right college, explore
                academic opportunities and receive
                personalized admission guidance.
              </p>
            </div>

            {/* STUDENT PHOTO */}

            <div className="cci-counselling__photo">

              {!imageFailed ? (
                <Image
                  src="/images/banners/hero-banner.webp"
                  alt=""
                  fill
                  sizes="(max-width: 700px) 100vw, 45vw"
                  priority
                  onError={() =>
                    setImageFailed(true)
                  }
                />
              ) : (
                <div className="cci-counselling__photo-fallback">
                  <Headset
                    size={65}
                    strokeWidth={1.3}
                  />
                </div>
              )}

              <div className="cci-counselling__photo-overlay" />

              <span>
                Campus Call India
              </span>

            </div>

            {/* GUIDANCE SERVICES */}

            <div className="cci-counselling__services">

              {SERVICES.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="cci-counselling__service"
                  >
                    <span>
                      <Icon size={21} />
                    </span>

                    <div>
                      <h3>
                        {service.title}
                      </h3>

                      <p>
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>

          {/* RIGHT FORM PANEL */}

          <div className="cci-counselling__form-card">

            <div className="cci-counselling__form-heading">

              <span className="cci-counselling__form-icon">
                <Headset size={26} />
              </span>

              <h2>Request Counselling</h2>

              <p>
                Tell us a little about yourself
                and your academic interests.
              </p>

            </div>

            {feedback && (
              <div
                className={`cci-counselling__feedback ${
                  status === "success"
                    ? "is-success"
                    : "is-error"
                }`}
                role={
                  status === "success"
                    ? "status"
                    : "alert"
                }
              >
                {status === "success" ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}

                <span>{feedback}</span>
              </div>
            )}

            <form
              className="cci-counselling__form"
              onSubmit={handleSubmit}
              aria-busy={isSubmitting}
              noValidate
            >

              <fieldset disabled={isSubmitting}>

                <div className="cci-counselling__fields">

                  {/* FULL NAME */}

                  <div className="cci-counselling__field">
                    <label htmlFor="fullName">
                      Full Name <span>*</span>
                    </label>

                    <input
                      id="fullName"
                      autoComplete="name"
                      type="text"
                      value={form.fullName}
                      maxLength={80}
                      placeholder="Enter your full name"
                      aria-invalid={
                        Boolean(errors.fullName)
                      }
                      required
                      onChange={(event) =>
                        updateField(
                          "fullName",
                          event.target.value
                        )
                      }
                    />

                    {errors.fullName && (
                      <small className="cci-counselling__error">
                        {errors.fullName}
                      </small>
                    )}
                  </div>

                  {/* PHONE */}

                  <div className="cci-counselling__field">
                    <label htmlFor="phone">
                      Mobile Number <span>*</span>
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91 Mobile number"
                      maxLength={18}
                      value={form.phone}
                      aria-invalid={
                        Boolean(errors.phone)
                      }
                      required
                      onChange={(event) =>
                        updateField(
                          "phone",
                          event.target.value
                        )
                      }
                    />

                    {errors.phone && (
                      <small className="cci-counselling__error">
                        {errors.phone}
                      </small>
                    )}
                  </div>

                  {/* EMAIL */}

                  <div className="cci-counselling__field cci-counselling__field--full">
                    <label htmlFor="email">
                      Email Address
                      <small>Optional</small>
                    </label>

                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="Enter your email address"
                      value={form.email}
                      aria-invalid={
                        Boolean(errors.email)
                      }
                      onChange={(event) =>
                        updateField(
                          "email",
                          event.target.value
                        )
                      }
                    />

                    {errors.email && (
                      <small className="cci-counselling__error">
                        {errors.email}
                      </small>
                    )}
                  </div>

                  {/* COLLEGE */}

                  <div className="cci-counselling__field">
                    <label htmlFor="collegeSlug">
                      Preferred College
                    </label>

                    <select
                      id="collegeSlug"
                      value={form.collegeSlug}
                      aria-invalid={
                        Boolean(errors.collegeSlug)
                      }
                      onChange={(event) =>
                        updateField(
                          "collegeSlug",
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        Not decided yet
                      </option>

                      {colleges.map((college) => (
                        <option
                          key={college.id}
                          value={college.slug}
                        >
                          {college.name}

                          {college.city
                            ? ` — ${college.city}`
                            : ""}
                        </option>
                      ))}
                    </select>

                    {errors.collegeSlug && (
                      <small className="cci-counselling__error">
                        {errors.collegeSlug}
                      </small>
                    )}
                  </div>

                  {/* COURSE */}

                  <div className="cci-counselling__field">
                    <label htmlFor="courseSlug">
                      Interested Course
                    </label>

                    <select
                      id="courseSlug"
                      value={form.courseSlug}
                      aria-invalid={
                        Boolean(errors.courseSlug)
                      }
                      onChange={(event) =>
                        updateField(
                          "courseSlug",
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        Select a course
                      </option>

                      {courses.map((course) => (
                        <option
                          key={course.slug}
                          value={course.slug}
                        >
                          {course.name}
                        </option>
                      ))}
                    </select>

                    {errors.courseSlug && (
                      <small className="cci-counselling__error">
                        {errors.courseSlug}
                      </small>
                    )}
                  </div>

                  {/* MESSAGE */}

                  <div className="cci-counselling__field cci-counselling__field--full">
                    <label htmlFor="message">
                      Your Question
                      <small>Optional</small>
                    </label>

                    <textarea
                      id="message"
                      rows={4}
                      maxLength={500}
                      placeholder="What would you like guidance about?"
                      value={form.message}
                      aria-invalid={
                        Boolean(errors.message)
                      }
                      onChange={(event) =>
                        updateField(
                          "message",
                          event.target.value
                        )
                      }
                    />

                    <small className="cci-counselling__characters">
                      {form.message.length}/500
                    </small>

                    {errors.message && (
                      <small className="cci-counselling__error">
                        {errors.message}
                      </small>
                    )}
                  </div>

                </div>

                {/* CONTACT CONSENT */}

                <label className="cci-counselling__consent">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    aria-invalid={
                      Boolean(errors.consent)
                    }
                    required
                    onChange={(event) =>
                      updateField(
                        "consent",
                        event.target.checked
                      )
                    }
                  />

                  <span>
                    I agree to be contacted by
                    Campus Call India regarding
                    this admission enquiry.
                  </span>
                </label>

                {errors.consent && (
                  <small className="cci-counselling__error">
                    {errors.consent}
                  </small>
                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="cci-counselling__submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="is-spinning"
                        size={20}
                      />

                      Submitting...
                    </>
                  ) : (
                    <>
                      Request Counselling

                      <ArrowRight size={20} />
                    </>
                  )}
                </button>

              </fieldset>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}