/**
 * Abha Dhandre — Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Core facts below are populated directly from Abha_Dhandre_Resume_Updated.pdf.
 * Any optional fields not included in the résumé (project repo links, live
 * demos, screenshots, or additional project slots) are clearly marked as
 * sample placeholders so you can replace them with your own details.
 */

window.PORTFOLIO_DATA = {
  owner: {
    name: "Abha Dhandre",
    degreeHeadline:
      "Computer Science & Business Systems | Full-Stack • Web Development • Data & AI Fundamentals",
    location: "Nagpur, Maharashtra",
    email: "dhandreabha1@gmail.com",
    phone: "+91-8379095404",
    github: "https://github.com/gloomingtwilight",
    linkedin: "https://www.linkedin.com/in/abha-dhandre-195b49316/",
    resumeFile: "./Abha_Dhandre_Resume_Updated.pdf",
    resumeDownloadName: "Abha_Dhandre_Resume_Updated.pdf",
  },

  education: {
    degree: "B.Tech / B.E. — Computer Science & Business Systems",
    institution: "St. Vincent Pallotti College of Engineering & Technology, Nagpur",
    cgpa: "8.6 / 10",
    standing: "Third-year undergraduate",
  },

  profileSummary:
    "Third-year Computer Science & Business Systems undergraduate with hands-on experience in full-stack web and mobile development, practical problem-solving, and building prototypes for real-world challenges. Strong hackathon track record with multiple wins and experience working across civic technology, healthcare, aviation, and environmental applications. Comfortable with modern web technologies and currently building foundational skills in data analytics, AI/ML, and cloud technologies. Looking for an internship or entry-level role where I can contribute to product development, learn quickly, and turn ideas into usable solutions.",

  experience: [
    {
      role: "Full-Stack Development Intern",
      organization: "Incubin Foundation, Nagpur",
      period: "Jul 2026 – Sep 2026",
      summary:
        "Developed a full-stack web application using React and Node.js to streamline program outreach and user engagement for the Incubin Centre.",
      tags: ["React", "Node.js", "Full-Stack Web"],
      isSample: false,
    },
  ],

  projects: [
    {
      id: "janvaani",
      title: "Janvaani — Civic Issue Reporting Platform",
      category: "Civic Technology",
      badge: "Engineering Day Winner",
      summary:
        "Built a civic issue reporting and management application designed to help citizens report local problems and support structured issue handling.",
      tags: ["Civic Tech", "Full-Stack", "Hackathon Winner"],
      repoUrl: "", // [Sample / Replace] Add your GitHub repository URL
      demoUrl: "", // [Sample / Replace] Add your live demo URL
      // screenshotNote:
        // "[Sample slot — Replace with a project screenshot, tech stack list, or architecture notes]",
      // isSample: false,
    },
    {
      id: "rakshavan",
      title: "Rakshavan — Wildlife Conflict Resolution",
      category: "Environmental Application",
      badge: "Winner, BIT × Tadoba Hackathon",
      summary:
        "Developed a technology-driven prototype concept focused on improving response and coordination for human–wildlife conflict situations.",
      tags: ["Environmental Tech", "Prototyping", "Hackathon Winner"],
      repoUrl: "", // [Sample / Replace] Add your GitHub repository URL
      demoUrl: "", // [Sample / Replace] Add your live demo URL
      // screenshotNote:
        // "[Sample slot — Replace with prototype screens, workflow diagram, or repo link]",
      // isSample: false,
    },
    // {
    //   id: "sample-project-3",
    //   title: "[Sample Project — Replace with Healthcare / Aviation / TECHELONS Build]",
    //   category: "Sample Template",
    //   badge: "Sample Slot • Replace Me",
    //   summary:
    //     "[Sample placeholder: Replace with one of your projects from TECHELONS 2026, HackGenX, Wildhack 2026, or your healthcare/aviation coursework. Keep only verified stack details and outcomes.]",
    //   tags: ["[Replace Tag 1]", "[Replace Tag 2]", "[Replace Tag 3]"],
    //   repoUrl: "",
    //   demoUrl: "",
    //   screenshotNote:
    //     "[Sample slot — Edit js/portfolio-data.js to customize or remove this placeholder card]",
    //   isSample: true,
    // },
  ],

  achievements: [
    { title: "Winner — TECHELONS 2026 Hackathon", tier: "winner" },
    { title: "Winner — BIT × Tadoba Hackathon", tier: "winner" },
    { title: "Winner — Engineering Day Hackathon", tier: "winner" },
    { title: "2nd Runner-Up — HackGenX 24-Hour Hackathon", tier: "runner" },
    { title: "2nd Runner-Up — Wildhack Hackathon 2026", tier: "runner" },
    { title: "Organiser — Hackronyx Hackathon", tier: "leadership" },
  ],

  skills: [
    {
      group: "Languages",
      items: ["C", "C++", "Python", "SQL"],
    },
    {
      group: "Web & App",
      items: [
        "React",
        "React Native",
        "Node.js",
        "Express.js",
        "HTML",
        "CSS",
        "REST APIs",
        "Firebase",
      ],
    },
    {
      group: "AI / Data / Cloud",
      items: [
        "AI/ML fundamentals",
        "Basic LLM/API integration",
        "Data analytics",
        "Docker",
        "GitHub Actions",
        "Cloud fundamentals",
      ],
    },
    {
      group: "Core",
      items: [
        "Problem Solving",
        "Full-Stack Development",
        "Prototyping",
        "Presentation",
      ],
    },
  ],

  activities: [
    "VVM Volunteer — supported school examination and practical guidance activities.",
    "Hackronyx Media & Coverage Team / hackathon organising involvement.",
    "Participated in student-led technical communities and technology initiatives.",
  ],

  languages: ["English", "Hindi", "Marathi"],
};
