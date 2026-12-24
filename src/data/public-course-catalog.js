import { COLLEGES } from "./colleges";
import { getCollegeProgrammes } from "./college-programmes";

const COURSE_GROUPS = [
  {
    slug: "integrated",
    name: "Integrated Degrees",
    category: "Dual Degree Programmes",
    level: "Integrated",
    image: "engineering.jpg",
    match: /^integrated\b/,
  },
  {
    slug: "ba-llb",
    name: "BA LLB",
    category: "Law & Legal Studies",
    level: "UG",
    image: "law.jpg",
    match: /^ba\s*llb\b/,
  },
  {
    slug: "bba-llb",
    name: "BBA LLB",
    category: "Business & Law",
    level: "UG",
    image: "law.jpg",
    match: /^bba\s*llb\b/,
  },
  {
    slug: "b-tech",
    name: "B.Tech",
    category: "Engineering & Technology",
    level: "UG",
    image: "engineering.jpg",
    match: /^btech\b/,
  },
  {
    slug: "mba",
    name: "MBA",
    category: "Business & Management",
    level: "PG",
    image: "management.jpg",
    match: /^(?:twinning\s+)?mba\b/,
  },
  {
    slug: "bca",
    name: "BCA",
    category: "Computer Applications",
    level: "UG",
    image: "computer-applications.jpg",
    match: /^bca\b/,
  },
  {
    slug: "bba",
    name: "BBA",
    category: "Business Administration",
    level: "UG",
    image: "management.jpg",
    match: /^bba\b/,
  },
  {
    slug: "b-com",
    name: "B.Com",
    category: "Commerce & Finance",
    level: "UG",
    image: "commerce.jpg",
    match: /^bcom\b/,
  },
  {
    slug: "b-pharm",
    name: "B.Pharm",
    category: "Pharmaceutical Sciences",
    level: "UG",
    image: "pharmacy.jpg",
    match: /^bpharm\b/,
  },
  {
    slug: "b-des",
    name: "B.Des",
    category: "Design & Innovation",
    level: "UG",
    image: "design.jpg",
    match: /^bdes\b/,
  },
  {
    slug: "b-sc",
    name: "B.Sc",
    category: "Science & Research",
    level: "UG",
    image: "science.jpg",
    match: /^bsc\b/,
  },
  {
    slug: "b-arch",
    name: "B.Arch",
    category: "Architecture",
    level: "UG",
    image: "design.jpg",
    match: /^barch\b/,
  },
  {
    slug: "m-tech",
    name: "M.Tech",
    category: "Advanced Engineering",
    level: "PG",
    image: "engineering.jpg",
    match: /^mtech\b/,
  },
  {
    slug: "mca",
    name: "MCA",
    category: "Computer Applications",
    level: "PG",
    image: "computer-applications.jpg",
    match: /^mca\b/,
  },
  {
    slug: "m-sc",
    name: "M.Sc",
    category: "Advanced Sciences",
    level: "PG",
    image: "science.jpg",
    match: /^msc\b/,
  },
  {
    slug: "m-pharm",
    name: "M.Pharm",
    category: "Pharmaceutical Sciences",
    level: "PG",
    image: "pharmacy.jpg",
    match: /^mpharm\b/,
  },
  {
    slug: "pgdm",
    name: "PGDM",
    category: "Management Studies",
    level: "PG",
    image: "management.jpg",
    match: /^pgdm\b/,
  },
  {
    slug: "llb",
    name: "LLB",
    category: "Legal Studies",
    level: "UG",
    image: "law.jpg",
    match: /^llb\b/,
  },
  {
    slug: "llm",
    name: "LLM",
    category: "Advanced Legal Studies",
    level: "PG",
    image: "law.jpg",
    match: /^llm\b/,
  },
  {
    slug: "ba",
    name: "BA",
    category: "Arts & Humanities",
    level: "UG",
    image: "law.jpg",
    match: /^ba\b/,
  },
  {
    slug: "ma",
    name: "MA",
    category: "Arts & Humanities",
    level: "PG",
    image: "science.jpg",
    match: /^ma\b/,
  },
  {
    slug: "d-pharm",
    name: "D.Pharm",
    category: "Diploma in Pharmacy",
    level: "Diploma",
    image: "pharmacy.jpg",
    match: /^dpharm\b/,
  },
  {
    slug: "diploma",
    name: "Diploma",
    category: "Technical & Professional Studies",
    level: "Diploma",
    image: "engineering.jpg",
    match: /^diploma\b/,
  },
];

const OTHER_GROUP = {
  slug: "other-programmes",
  name: "Other Programmes",
  category: "Additional Academic Programmes",
  level: "Other",
  image: "science.jpg",
};

function normalizeProgramme(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getPublicCourseCatalog() {
  const groups = [
    ...COURSE_GROUPS,
    OTHER_GROUP,
  ];

  const catalog = new Map(
    groups.map(({ match, ...group }) => [
      group.slug,
      {
        ...group,
        image: `/images/streams/${group.image}`,
        programmes: [],
      },
    ])
  );

  for (const college of COLLEGES) {
    const programmes =
      getCollegeProgrammes(college.id);

    for (const programme of programmes) {
      const name =
        normalizeProgramme(programme.name);

      const group =
        COURSE_GROUPS.find((item) =>
          item.match.test(name)
        ) || OTHER_GROUP;

      catalog.get(group.slug).programmes.push({
        collegeId: String(college.id),

        collegeName:
          college.name || college.shortName,

        collegeSlug: college.slug || "",

        city: college.city || "",

        region: college.region || "",

        name: programme.name,

        duration: programme.duration || null,
      });
    }
  }

  return Array.from(catalog.values())
    .filter(
      (course) => course.programmes.length > 0
    )
    .map((course) => ({
      ...course,

      collegeCount: new Set(
        course.programmes.map(
          (programme) => programme.collegeId
        )
      ).size,

      programmeCount: course.programmes.length,
    }));
}