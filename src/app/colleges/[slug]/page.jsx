import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import CollegeProfile from "@/components/colleges/CollegeProfile";

import { COLLEGES } from "@/data/colleges";

import {
  getCollegeProgrammes,
} from "@/data/college-programmes";

function findCollege(slug) {
  return COLLEGES.find(
    (college) => college.slug === slug
  );
}

/* Generate all college pages */

export function generateStaticParams() {
  const slugs = new Set(
    COLLEGES
      .map((college) => college.slug)
      .filter(Boolean)
  );

  return Array.from(slugs).map((slug) => ({
    slug,
  }));
}

/* Dynamic SEO */

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const college = findCollege(slug);

  if (!college) {
    return {
      title: "College Not Found | Campus Call India",
    };
  }

  const name =
    college.name || college.shortName;

  const location = [
    college.city,
    college.region,
  ]
    .filter(Boolean)
    .join(", ");

  return {
    title: `${name} | Campus Call India`,

    description: `Explore ${name}${
      location ? ` in ${location}` : ""
    }, discover programmes and receive admission guidance through Campus Call India.`,
  };
}

/* Main page */

export default async function CollegeDetailsPage({
  params,
}) {
  const { slug } = await params;

  const college = findCollege(slug);

  if (!college) {
    notFound();
  }

  // Only public data is passed to the client.
  const publicCollege = {
    id: String(college.id),
    name: college.name || college.shortName,
    shortName: college.shortName || "",
    slug: college.slug,
    city: college.city || "",
    region: college.region || "",
    programmes: getCollegeProgrammes(college.id),
  };

  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <CollegeProfile college={publicCollege} />
      </main>
    </>
  );
}