function getText(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

export function validateCounsellingInput(
  input = {},
  options = {}
) {
  const errors = {};

  const fullName = getText(input.fullName);
  const email = getText(input.email);
  const phoneInput = getText(input.phone);
  const collegeSlug = getText(input.collegeSlug);
  const courseSlug = getText(input.courseSlug);
  const message = getText(input.message);

  const phone = phoneInput.replace(
    /[\s()-]/g,
    ""
  );

  if (
    fullName.length < 2 ||
    fullName.length > 80
  ) {
    errors.fullName =
      "Enter a valid name between 2 and 80 characters.";
  }

  if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(phone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number.";
  }

  if (
    email &&
    (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    )
  ) {
    errors.email =
      "Enter a valid email address.";
  }

  if (collegeSlug) {
    if (
      Array.isArray(options.collegeSlugs) &&
      !options.collegeSlugs.includes(collegeSlug)
    ) {
      errors.collegeSlug =
        "Select a valid college.";
    }
  }

  if (courseSlug) {
    if (
      Array.isArray(options.courseSlugs) &&
      !options.courseSlugs.includes(courseSlug)
    ) {
      errors.courseSlug =
        "Select a valid course.";
    }
  }

  if (message.length > 500) {
    errors.message =
      "Message cannot exceed 500 characters.";
  }

  if (input.consent !== true) {
    errors.consent =
      "Please agree to be contacted about your enquiry.";
  }

  return {
    valid: Object.keys(errors).length === 0,

    errors,

    data: {
      fullName,
      phone: `+91${phone.slice(-10)}`,
      email: email || null,
      collegeSlug: collegeSlug || null,
      courseSlug: courseSlug || null,
      message: message || null,
      consent: input.consent === true,
    },
  };
}