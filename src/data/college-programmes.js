const PROGRAMMES_BY_COLLEGE = {
  1: [
    ["B.Pharm", "4 Years"],
    ["D.Pharm", "2 Years"],
    ["B.Sc Agriculture (Hons.)", "4 Years"],
    ["B.Arch", "5 Years"],
    ["M.Sc Agronomy", "2 Years"],
  ],

  2: [
    ["B.Tech Computer Science & Engineering", "4 Years"],
    ["B.Tech Mechanical Engineering", "4 Years"],
    ["B.Tech Electrical Engineering", "4 Years"],
    ["B.Tech Civil Engineering", "4 Years"],
    ["Integrated B.Tech + M.Tech CSE", "5 Years"],
  ],

  3: [
    ["B.Tech CSE – AI & Data Science", "4 Years"],
    ["BBA General / Fintech / Hons.", "3 Years"],
    ["B.Des Product Design", "4 Years"],
    ["B.Des Interaction Design", "4 Years"],
  ],

  4: [
    ["B.Tech Computer Science & Engineering", "4 Years"],
    ["B.Tech CSE – Artificial Intelligence", "4 Years"],
    ["B.Tech CSE – AI & Machine Learning", "4 Years"],
    ["B.Tech CSE – Full Stack Web Development", "4 Years"],
  ],

  5: [
    ["MBA"],
    ["BBA International"],
    ["BBA (Hons.)"],
    ["B.Com (Hons.)"],
  ],

  6: [
    ["PGDM – Management", "2 Years"],
  ],

  7: [
    ["B.Tech Computer Science"],
    ["B.Tech Biomedical Engineering"],
    ["B.Tech Biotechnology"],
    ["B.Tech Electronics & Communication"],
    ["B.Tech Civil Engineering"],
  ],

  8: [
    ["B.Tech AI & Machine Learning", "4 Years"],
    ["B.Tech Blockchain & Cyber Security", "4 Years"],
    ["BCA – Computer Applications", "3 Years"],
    ["M.Tech Computer Science", "2 Years"],
  ],

  9: [
    ["Diploma Computer Science & Engineering"],
    ["Diploma AI & Machine Learning"],
    ["Diploma Electronics & Communication"],
    ["Diploma Electrical Engineering"],
    ["Diploma Civil Engineering"],
  ],

  10: [
    ["B.Sc Medical", "8 Semesters"],
    ["B.Sc Biotechnology", "8 Semesters"],
    ["B.Sc Microbiology", "8 Semesters"],
    ["B.Sc Chemistry", "8 Semesters"],
    ["B.Arch", "10 Semesters"],
  ],

  11: [
    ["B.Tech Civil Engineering", "4 Years"],
    ["B.Tech Computer Science & Engineering", "4 Years"],
    ["B.Tech CSE – AI & ML", "4 Years"],
    ["B.Tech Mechanical Engineering", "4 Years"],
  ],

  12: [
    ["B.Tech CSE – AI & ML", "4 Years"],
    ["B.Tech CSE – Cyber Security", "4 Years"],
    ["B.Tech CSE – Data Science", "4 Years"],
    ["M.Tech Computer Science", "2 Years"],
  ],

  13: [
    ["BBA (Hons.)"],
    ["BBA Management Technology"],
    ["BBA Accounting & Finance"],
  ],

  14: [
    ["BCA (Hons.)", "4 Years"],
    ["BCA Artificial Intelligence"],
    ["Integrated BCA + MCA"],
    ["MCA Artificial Intelligence"],
    ["MCA"],
  ],

  15: [
    ["BBA (Hons.)"],
    ["B.Tech Computer Science & Engineering"],
    ["B.Tech Artificial Intelligence"],
  ],

  16: [],

  17: [
    ["B.Tech Computer Science & Engineering", "4 Years"],
    ["B.Tech CSE – AI & ML", "4 Years"],
    ["B.Tech CSE – Data Science", "4 Years"],
    ["B.Tech Mechanical Engineering", "4 Years"],
  ],

  18: [
    ["B.Tech"],
    ["MBA"],
    ["BBA"],
    ["BCA"],
    ["B.Sc"],
  ],

  19: [
    ["B.Pharm", "4 Years"],
    ["D.Pharm", "2 Years"],
    ["M.Pharm", "2 Years"],
    ["B.Tech Computer Science & Engineering", "4 Years"],
  ],

  20: [
    ["BA – AI and Law", "6 Semesters"],
  ],

  21: [
    ["B.Tech Computer Science & Engineering", "4 Years"],
    ["B.Tech CSE – AI & ML", "4 Years"],
    ["Integrated B.Tech + M.Tech", "5 Years"],
    ["M.Tech Computer Science", "2 Years"],
  ],

  22: [
    ["B.Tech CSE – AI & ML", "4 Years"],
    ["B.Tech CSE – Cyber Security", "4 Years"],
    ["B.Tech AI & Data Science", "4 Years"],
    ["B.Tech Aerospace Engineering", "4 Years"],
    ["B.Tech Mechanical Engineering", "4 Years"],
  ],

  23: [
    ["B.Tech"],
    ["MBA"],
    ["BBA"],
    ["BCA"],
    ["M.Tech"],
  ],

  24: [
    ["B.Tech"],
    ["BBA"],
    ["M.Tech"],
    ["M.Sc"],
  ],

  25: [
    ["Diploma in Engineering", "3 Years"],
    ["Diploma in Design", "3 Years"],
    ["Diploma in Architecture", "3 Years"],
    ["Diploma in Hotel Management", "3 Years"],
  ],

  26: [
    ["Diploma Civil Engineering", "3 Years"],
    ["Diploma Computer Engineering", "3 Years"],
    ["Diploma Electrical Engineering", "3 Years"],
    ["Diploma Information Technology", "3 Years"],
  ],

  27: [
    ["B.Tech Computer Engineering", "4 Years"],
    ["B.Tech Computer Science & Engineering", "4 Years"],
    ["B.Tech CSE – Artificial Intelligence", "4 Years"],
    ["B.Tech CSE – Cyber Security", "4 Years"],
  ],

  28: [
    ["B.Tech Civil Engineering", "4 Years"],
    ["B.Tech Mechanical Engineering"],
    ["B.Tech Computer Engineering"],
    ["B.Tech Information Technology"],
  ],

  29: [
    ["BA LLB"],
    ["LLB"],
    ["LLM"],
    ["BBA LLB"],
    ["MA Industrial Psychology"],
  ],

  30: [
    ["MBA PGP", "2 Years"],
    ["PGDM", "2 Years"],
    ["Twinning MBA Programme", "2 Years"],
  ],

  31: [
    ["B.Des", "4 Years"],
    ["BBA Business Analytics, Finance & Marketing", "3 Years"],
    ["BBA Business Psychology", "3 Years"],
    ["B.Sc Finance (Hons.)", "3 Years"],
    ["B.Tech CS / AI / ML", "4 Years"],
  ],

  32: [],

  33: [],

  34: [
    ["B.Com + ACCA – DU SOL pathway", "3 Years"],
    ["BBA + CFA – DU SOL pathway", "3 Years"],
    ["BBA + CMA – Poornima pathway", "3 Years"],
    ["MBA International Finance – VGU pathway", "2 Years"],
  ],
};

export function getCollegeProgrammes(collegeId) {
  return (
    PROGRAMMES_BY_COLLEGE[String(collegeId)] || []
  ).map(([name, duration]) => ({
    name,
    duration: duration || null,
  }));
}