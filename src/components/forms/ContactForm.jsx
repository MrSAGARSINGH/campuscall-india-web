"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowRight,
  LoaderCircle,
  CircleCheck,
  AlertCircle,
} from "lucide-react";

import "./ContactForm.scss";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
};

const SUBJECTS = [
  "General enquiry",
  "College information",
  "Course information",
  "Admission assistance",
  "Business enquiry",
  "Other",
];

function validateForm(form) {
  const errors = {};

  const fullName = form.fullName.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  const phone = form.phone
    .trim()
    .replace(/[\s()-]/g, "")
    .replace(/^(\+91|91)(?=[6-9]\d{9}$)/, "");

  if (
    fullName.length < 2 ||
    fullName.length > 80
  ) {
    errors.fullName =
      "Please enter a valid full name.";
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email =
      "Please enter a valid email address.";
  }

  if (
    phone &&
    !/^[6-9]\d{9}$/.test(phone)
  ) {
    errors.phone =
      "Please enter a valid Indian mobile number.";
  }

  if (!SUBJECTS.includes(form.subject)) {
    errors.subject =
      "Please choose an enquiry type.";
  }

  if (
    message.length < 10 ||
    message.length > 1000
  ) {
    errors.message =
      "Please enter between 10 and 1000 characters.";
  }

  if (!form.consent) {
    errors.consent =
      "Please confirm that we may contact you.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      type: "contact",
      fullName,
      email,
      phone: phone ? `+91${phone}` : null,
      subject: form.subject,
      message,
      consent: form.consent === true,
    },
  };
}

export default function ContactForm() {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
  });

  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);

  const [feedback, setFeedback] = useState(null);

  const requestRef = useRef(null);

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  function handleChange(event) {
    const { name, value, checked, type } =
      event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox" ? checked : value,
    }));

    setErrors((previous) => {
      if (!previous[name]) return previous;

      const next = { ...previous };

      delete next[name];

      return next;
    });

    setFeedback(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (requestRef.current) return;

    setFeedback(null);

    const validation = validateForm(form);

    setErrors(validation.errors);

    if (!validation.valid) {
      const firstInvalid =
        Object.keys(validation.errors)[0];

      event.currentTarget.elements
        .namedItem(firstInvalid)
        ?.focus();

      return;
    }

    const controller = new AbortController();

    requestRef.current = controller;

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 15000);

    setLoading(true);

    try {
      const response = await fetch(
        "/api/enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(validation.data),
          signal: controller.signal,
        }
      );

      const result = await response
        .json()
        .catch(() => null);

      if (
        response.ok &&
        result?.success === true
      ) {
        setFeedback({
          type: "success",
          message:
            "Your enquiry has been submitted successfully.",
        });

        setErrors({});
        setForm({ ...INITIAL_FORM });

        return;
      }

      if (response.status === 429) {
        throw new Error(
          "Too many requests. Please try again later."
        );
      }

      throw new Error(
        "We couldn't submit your enquiry. Please try again later."
      );

    } catch (error) {

      setFeedback({
        type: "error",
        message:
          error.name === "AbortError"
            ? "The request timed out. Please try again."
            : error.message ||
              "Something went wrong. Please try again.",
      });

    } finally {

      window.clearTimeout(timeout);

      requestRef.current = null;

      setLoading(false);

    }
  }

  return (
    <section
      className="cci-contact-form"
      aria-labelledby="contact-form-heading"
    >

      <div className="cci-contact-form__heading">

        <h2 id="contact-form-heading">
          Send us a message
        </h2>

        <p>
          Tell us how we can help you.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={loading}
      >

        <fieldset
          className="cci-contact-form__fieldset"
          disabled={loading}
        >

          <div className="cci-contact-form__grid">

            {/* NAME */}

            <div className="cci-contact-form__field">

              <label htmlFor="contact-name">
                Full name <span>*</span>
              </label>

              <input
                id="contact-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                maxLength={80}
                value={form.fullName}
                onChange={handleChange}
                required
                aria-invalid={!!errors.fullName}
                aria-describedby={
                  errors.fullName
                    ? "contact-name-error"
                    : undefined
                }
              />

              {errors.fullName && (
                <small id="contact-name-error">
                  {errors.fullName}
                </small>
              )}

            </div>

            {/* EMAIL */}

            <div className="cci-contact-form__field">

              <label htmlFor="contact-email">
                Email address <span>*</span>
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                maxLength={254}
                value={form.email}
                onChange={handleChange}
                required
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email
                    ? "contact-email-error"
                    : undefined
                }
              />

              {errors.email && (
                <small id="contact-email-error">
                  {errors.email}
                </small>
              )}

            </div>

            {/* PHONE */}

            <div className="cci-contact-form__field">

              <label htmlFor="contact-phone">
                Mobile number
              </label>

              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter mobile number"
                maxLength={18}
                value={form.phone}
                onChange={handleChange}
                aria-invalid={!!errors.phone}
                aria-describedby={
                  errors.phone
                    ? "contact-phone-error"
                    : undefined
                }
              />

              {errors.phone && (
                <small id="contact-phone-error">
                  {errors.phone}
                </small>
              )}

            </div>

            {/* SUBJECT */}

            <div className="cci-contact-form__field">

              <label htmlFor="contact-subject">
                Enquiry type <span>*</span>
              </label>

              <select
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                aria-invalid={!!errors.subject}
                aria-describedby={
                  errors.subject
                    ? "contact-subject-error"
                    : undefined
                }
              >

                <option value="">
                  Select enquiry type
                </option>

                {SUBJECTS.map((subject) => (
                  <option
                    key={subject}
                    value={subject}
                  >
                    {subject}
                  </option>
                ))}

              </select>

              {errors.subject && (
                <small id="contact-subject-error">
                  {errors.subject}
                </small>
              )}

            </div>

            {/* MESSAGE */}

            <div className="cci-contact-form__field cci-contact-form__field--full">

              <label htmlFor="contact-message">
                Your message <span>*</span>
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="How can we help you?"
                rows={5}
                maxLength={1000}
                required
                value={form.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message
                    ? "contact-message-error contact-message-count"
                    : "contact-message-count"
                }
              />

              <span
                id="contact-message-count"
                className="cci-contact-form__count"
              >
                {form.message.length}/1000
              </span>

              {errors.message && (
                <small id="contact-message-error">
                  {errors.message}
                </small>
              )}

            </div>

          </div>

          {/* CONSENT */}

          <div className="cci-contact-form__consent">

            <label>

              <input
                type="checkbox"
                name="consent"
                required
                checked={form.consent}
                onChange={handleChange}
                aria-invalid={!!errors.consent}
                aria-describedby={
                  errors.consent
                    ? "contact-consent-error"
                    : undefined
                }
              />

              <span>
                I agree to be contacted by Campus
                Call India regarding my enquiry.
              </span>

            </label>

            {errors.consent && (
              <small id="contact-consent-error">
                {errors.consent}
              </small>
            )}

          </div>

          {/* FEEDBACK */}

          {feedback && (

            <div
              className={`cci-contact-form__feedback cci-contact-form__feedback--${feedback.type}`}
              role={
                feedback.type === "error"
                  ? "alert"
                  : "status"
              }
            >

              {feedback.type === "success" ? (
                <CircleCheck size={20} />
              ) : (
                <AlertCircle size={20} />
              )}

              <span>{feedback.message}</span>

            </div>

          )}

          {/* SUBMIT */}

          <button
            type="submit"
            className="cci-contact-form__submit"
            disabled={loading}
          >

            {loading ? (
              <>
                <LoaderCircle
                  className="cci-contact-form__spinner"
                  size={19}
                />

                Sending enquiry...
              </>
            ) : (
              <>
                Send Message

                <ArrowRight size={19} />
              </>
            )}

          </button>

        </fieldset>

      </form>

    </section>
  );
}