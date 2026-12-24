import Header from "@/components/layout/Header";
import CounsellingForm from "@/components/forms/CounsellingForm";

import { COLLEGES } from "@/data/colleges";

import {
  getPublicCourseCatalog,
} from "@/data/public-course-catalog";

export const metadata = {
  title: "Admission Counselling | Campus Call India",

  description:
    "Get personalized college and course admission guidance through Campus Call India.",
};

const PUBLIC_COLLEGES = COLLEGES
  .filter((college) => college.slug)
  .map((college) => ({
    id: String(college.id),
    name: college.name || college.shortName,
    slug: college.slug,
    city: college.city || "",
  }));

export default async function CounsellingPage({
  searchParams,
}) {
  const params = await searchParams;

  const courses = getPublicCourseCatalog().map(
    (course) => ({
      name: course.name,
      slug: course.slug,
    })
  );

  const initialCollege =
    typeof params?.college === "string" &&
    PUBLIC_COLLEGES.some(
      (college) => college.slug === params.college
    )
      ? params.college
      : "";

  const initialCourse =
    typeof params?.course === "string" &&
    courses.some(
      (course) => course.slug === params.course
    )
      ? params.course
      : "";

  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <CounsellingForm
          key={`${initialCollege}-${initialCourse}`}
          colleges={PUBLIC_COLLEGES}
          courses={courses}
          initialCollege={initialCollege}
          initialCourse={initialCourse}
        />
      </main>
    </>
  );
}