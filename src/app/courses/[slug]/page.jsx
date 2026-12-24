import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";

import CourseProfile from "@/components/courses/CourseProfile";

import {
  getPublicCourseCatalog,
} from "@/data/public-course-catalog";

function findCourse(slug) {
  return getPublicCourseCatalog().find(
    (course) => course.slug === slug
  );
}

/* ==============================
   STATIC COURSE ROUTES
============================== */

export function generateStaticParams() {
  return getPublicCourseCatalog().map(
    (course) => ({
      slug: course.slug,
    })
  );
}

/* ==============================
   DYNAMIC SEO
============================== */

export async function generateMetadata({
  params,
}) {
  const { slug } = await params;

  const course = findCourse(slug);

  if (!course) {
    return {
      title: "Course Not Found | Campus Call India",
    };
  }

  return {
    title: `${course.name} Courses & Colleges | Campus Call India`,

    description: `Explore ${course.name} programmes, available colleges, specializations and course durations through Campus Call India.`,
  };
}

/* ==============================
   MAIN PAGE
============================== */

export default async function CourseDetailsPage({
  params,
}) {
  const { slug } = await params;

  const course = findCourse(slug);

  if (!course) {
    notFound();
  }

  const publicCourse = {
    slug: course.slug,
    name: course.name,
    category: course.category,
    image: course.image,
    level: course.level,
    collegeCount: course.collegeCount,
    programmeCount: course.programmeCount,

    programmes: course.programmes.map(
      (programme) => ({
        collegeId: programme.collegeId,
        collegeName: programme.collegeName,
        collegeSlug: programme.collegeSlug,
        city: programme.city,
        region: programme.region,
        name: programme.name,
        duration: programme.duration,
      })
    ),
  };

  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <CourseProfile course={publicCourse} />
      </main>
    </>
  );
}