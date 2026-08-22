import { type PortfolioDataProps } from "./types/configDataTypes";

// Buyer-facing portfolio copy + values — the facts you're expected to make your own: identity,
// biography, the experience/stat numbers, the home intro, and the contact prompt. Presentational
// labels (SYS_SPECS captions, "Role:" / "Yrs:", scoreboard colours) stay in their components; this
// file holds only what a buyer edits. The voice is first-person singular throughout (one developer's
// portfolio) — keep it consistent if you rewrite.
const portfolioData = {
  profile: {
    tagline: "Developer Profile",
    heading: "Full-Stack Developer",
    role: "CSE · Data Science",
    years: "2023–2027",
    bio: [
      "I'm Akash Singh, a Computer Science and Engineering student specializing in Data Science at Ajay Kumar Garg Engineering College. I build full-stack web applications with the MERN stack and enjoy solving problems with clean, maintainable code.",
      "My experience spans React interfaces, RESTful APIs, database schemas, JWT authentication, and collaborative Agile delivery. I'm currently looking for software development opportunities where I can contribute and keep growing.",
    ],
    shortBio:
      "Computer Science and Engineering student building practical full-stack products with JavaScript, React, Node.js, and MongoDB.",
    meta: {
      location: "India",
      role: "Full-Stack Web Developer",
      favorite: "Data Science",
    },
    skills: [
      { label: "Frontend", pct: 85 },
      { label: "Backend", pct: 80 },
    ],
  },

  stats: {
    home: ["CGPA: 7.4", "Projects: 02", "Stack: MERN"],
    profile: ["CSE · DS", "Grad: 2027", "CGPA: 7.4", "Projects: 02"],
  },

  home: {
    tagline: "Akash Singh",
    heading: "Full-Stack Developer",
    intro:
      "Computer Science and Engineering student building reliable web applications, APIs, and data-driven experiences with the MERN stack.",
  },

  contact: {
    prompt: "I am open to software development internships and entry-level opportunities. Let's connect.",
  },
} satisfies PortfolioDataProps;

export default portfolioData;
