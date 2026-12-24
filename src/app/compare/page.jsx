import Header from "@/components/layout/Header";

import CollegeComparison from "@/components/colleges/CollegeComparison";

import { COLLEGES } from "@/data/colleges";

import {
  getCollegeProgrammes,
} from "@/data/college-programmes";

export const metadata = {
  title: "Compare Colleges | Campus Call India",

  description:
    "Compare colleges across India based on their locations and listed academic programmes. Find the institution that fits your academic goals.",
};

/* Only public information */

const PUBLIC_COLLEGES = COLLEGES.map(
  (college) => ({
    id: String(college.id),

    name:
      college.name ||
      college.shortName,

    slug: college.slug || "",

    city: college.city || "",

    region: college.region || "",

    programmes: getCollegeProgrammes(
      college.id
    ),
  })
);

function getRequestedColleges(params) {
  const values = [
    params?.college,
    params?.colleges,
  ].flat();

  return Array.from(
    new Set(
      values
        .filter(
          (value) =>
            typeof value === "string"
        )
        .flatMap((value) =>
          value.slice(0, 500).split(",")
        )
        .map((value) => value.trim())
        .filter(Boolean)
    )
  ).slice(0, 3);
}

export default async function ComparePage({
  searchParams,
}) {
  const params = await searchParams;

  const initialSlugs =
    getRequestedColleges(params);

  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <CollegeComparison
          key={initialSlugs.join("|")}
          colleges={PUBLIC_COLLEGES}
          initialSlugs={initialSlugs}
        />
      </main>
    </>
  );
}