import Header from "@/components/layout/Header";

import CourseDirectory from "@/components/courses/CourseDirectory";

import {
  getPublicCourseCatalog,
} from "@/data/public-course-catalog";

export const metadata = {
  title: "Explore Courses | Campus Call India",

  description:
    "Discover undergraduate, postgraduate, diploma and professional programmes across colleges and universities in India.",
};

function getQueryValue(value) {
  return typeof value === "string"
    ? value.trim().slice(0, 150)
    : "";
}

export default async function CoursesPage({
  searchParams,
}) {
  const params = await searchParams;

  const initialSearch = getQueryValue(
    params?.search ||
      params?.q ||
      params?.query ||
      params?.stream
  );

  const courses = getPublicCourseCatalog();

  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <CourseDirectory
          key={initialSearch}
          courses={courses}
          initialSearch={initialSearch}
        />
      </main>
    </>
  );
}