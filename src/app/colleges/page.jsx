import Header from "@/components/layout/Header";
import CollegeGrid from "@/components/colleges/CollegeGrid";

import { COLLEGES } from "@/data/colleges";

export const metadata = {
  title: "Explore Colleges | Campus Call India",
  description:
    "Discover colleges and universities across India. Explore institutions by location and find your next academic destination.",
};

function getQueryValue(value) {
  return typeof value === "string"
    ? value.trim().slice(0, 150)
    : "";
}

// Only public information is sent to the browser.
const PUBLIC_COLLEGES = COLLEGES.map((college) => ({
  id: String(college.id),
  name: college.name || college.shortName,
  shortName: college.shortName || "",
  slug: college.slug || "",
  city: college.city || "",
  region: college.region || "",
}));

export default async function CollegesPage({
  searchParams,
}) {
  const params = await searchParams;

  const initialSearch = getQueryValue(
    params?.search || params?.q || params?.query
  );

  const initialLocation = getQueryValue(
    params?.city || params?.location
  );

  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <CollegeGrid
          key={`${initialSearch}-${initialLocation}`}
          colleges={PUBLIC_COLLEGES}
          initialSearch={initialSearch}
          initialLocation={initialLocation}
        />
      </main>
    </>
  );
}