
const SECTION_ALIASES = {
  summary: [
    "professional summary",
    "executive summary",
    "career summary",
    "career objective",
    "summary",
    "profile",
    "objective"
  ],
  experience: [
    "professional experience",
    "work experience",
    "employment history",
    "work history",
    "internships",
    "experience"
  ],
  projects: [
    "personal projects",
    "academic projects",
    "project experience",
    "projects"
  ],
  skills: [
    "technical skills",
    "technical expertise",
    "technical competencies",
    "core competencies",
    "tech stack",
    "skills"
  ],
  education: [
    "academic background",
    "educational background",
    "qualifications",
    "education"
  ]
};

const SKILLS = [
  { name: "FastAPI", aliases: ["fastapi", "fast api"], weight: 2 },
  { name: "Python", aliases: ["python"], weight: 3 },
  { name: "Node.js", aliases: ["node.js", "node js", "nodejs"], weight: 3 },
  { name: "Java", aliases: ["java"], weight: 3 },
  { name: "Express.js", aliases: ["express.js", "express js"], weight: 1 },
  { name: "Flask", aliases: ["flask"], weight: 1 },
  { name: "REST API", aliases: ["rest api", "rest apis", "restful api", "restful apis"], weight: 3 },
  { name: "API development", aliases: ["api development"], weight: 2 },
  { name: "Third-party API integration", aliases: ["third-party api", "third party api", "external api integration", "third-party apis"], weight: 1 },
  { name: "SQL", aliases: ["sql"], weight: 3 },
  { name: "MySQL", aliases: ["mysql"], weight: 2 },
  { name: "PostgreSQL", aliases: ["postgresql", "postgres"], weight: 2 },
  { name: "MongoDB", aliases: ["mongodb", "mongo db"], weight: 1 },
  { name: "Relational database", aliases: ["relational database", "relational databases"], weight: 2 },
  { name: "SQL queries", aliases: ["sql queries", "sql query"], weight: 2 },
  { name: "CRUD", aliases: ["crud", "crud operations"], weight: 1 },
  { name: "HTTP", aliases: ["http"], weight: 1 },
  { name: "HTTP methods", aliases: ["http methods", "http method"], weight: 2 },
  { name: "JSON", aliases: ["json"], weight: 1 },
  { name: "Request validation", aliases: ["request validation", "input validation"], weight: 2 },
  { name: "Error handling", aliases: ["error handling", "exception handling"], weight: 2 },
  { name: "Debugging", aliases: ["debugging", "debugged", "troubleshooting"], weight: 1 },
  { name: "Testing", aliases: ["testing", "test cases", "automated testing"], weight: 1 },
  { name: "Unit testing", aliases: ["unit testing", "unit tests"], weight: 1 },
  { name: "Integration testing", aliases: ["integration testing", "integration tests"], weight: 1 },
  { name: "API documentation", aliases: ["api documentation", "api docs"], weight: 1 },
  { name: "Authentication", aliases: ["authentication"], weight: 1 },
  { name: "Authorization", aliases: ["authorization", "authorisation"], weight: 1 },
  { name: "JWT", aliases: ["jwt", "json web token", "json web tokens"], weight: 1 },
  { name: "Git", aliases: ["git"], weight: 2 },
  { name: "GitHub", aliases: ["github"], weight: 2 },
  { name: "Version control", aliases: ["version control"], weight: 1 },
  { name: "Branching and pull requests", aliases: ["branching", "pull requests", "pull request"], weight: 1 },
  { name: "AWS", aliases: ["aws", "amazon web services"], weight: 1 },
  { name: "AWS S3", aliases: ["aws s3", "amazon s3"], weight: 1 },
  { name: "EC2", aliases: ["ec2", "amazon ec2"], weight: 1 },
  { name: "Deployment", aliases: ["deployment", "deployed", "deploying"], weight: 1 },
  { name: "Problem solving", aliases: ["problem solving", "problem-solving"], weight: 1 },
  { name: "Fintech", aliases: ["fintech", "financial technology", "vehicle finance", "lending"], weight: 0.5 }
];

const normalize = text =>
  String(text || "")
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

const escapeRegex = text =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const containsPhrase = (text, phrase) => {
  const source = normalize(text);
  const target = normalize(phrase);
  const escaped = escapeRegex(target).replace(/\s+/g, "\\s+");

  return new RegExp(`(^|[^a-z0-9+#])${escaped}(?=$|[^a-z0-9+#])`, "i")
    .test(source);
};

const extractSkills = text => {
  return SKILLS
    .filter(skill =>
      skill.aliases.some(alias => containsPhrase(text, alias))
    )
    .map(skill => skill.name);
};

const prepareText = text =>
  String(text || "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .trim();

const extractSections = resumeText => {
  const text = prepareText(resumeText);
  const lines = text.split("\n").map(line => line.trim());

  const result = {
    summary: "",
    experience: "",
    projects: "",
    skills: "",
    education: ""
  };

  let currentSection = null;

  for (const line of lines) {
    if (!line) continue;

    const normalizedLine = normalize(line)
      .replace(/[:|•\-]+$/, "")
      .trim();

    let matchedSection = null;

    for (const [section, aliases] of Object.entries(SECTION_ALIASES)) {
      if (aliases.some(alias => normalizedLine === alias)) {
        matchedSection = section;
        break;
      }
    }

    if (matchedSection) {
      currentSection = matchedSection;
      continue;
    }

    if (currentSection) {
      result[currentSection] += line + "\n";
    }
  }

  return result;
};

const detectSections = resumeText => {
  const extracted = extractSections(resumeText);
  const detected = {};

  for (const section of Object.keys(SECTION_ALIASES)) {
    detected[section] = Boolean(extracted[section].trim());
  }

  return detected;
};

const getSectionFeedback = (sections, detected) => {
  const feedback = {
    summary: [],
    experience: [],
    projects: [],
    skills: [],
    education: []
  };

  // SUMMARY
  if (!detected.summary) {
    feedback.summary.push(
      "Add a professional summary highlighting your backend experience, programming languages, API development and database knowledge."
    );
  } else {
    const summarySkills = extractSkills(sections.summary);

    if (
      !summarySkills.includes("Node.js") &&
      !summarySkills.includes("Python") &&
      !summarySkills.includes("Java")
    ) {
      feedback.summary.push(
        "Mention your backend programming languages and relevant technical strengths in your summary."
      );
    } else {
      feedback.summary.push(
        "Your summary includes relevant technical information. Highlight your backend contributions and measurable impact."
      );
    }
  }

  // EXPERIENCE
  if (!detected.experience) {
    feedback.experience.push(
      "Add your internships or professional experience with responsibilities, technologies and measurable achievements."
    );
  } else {
    const skills = extractSkills(sections.experience);

    if (!skills.includes("REST API")) {
      feedback.experience.push(
        "Describe REST API endpoints, HTTP methods and request-response handling if applicable."
      );
    }

    if (
      !skills.includes("SQL") &&
      !skills.includes("MySQL") &&
      !skills.includes("PostgreSQL")
    ) {
      feedback.experience.push(
        "Mention your database work, SQL queries and database integration where relevant."
      );
    }

    if (!skills.includes("Error handling")) {
      feedback.experience.push(
        "Include examples of backend debugging, error handling or troubleshooting if applicable."
      );
    }

    if (!skills.includes("Third-party API integration")) {
      feedback.experience.push(
        "Describe external API integrations if you have implemented them."
      );
    }

    if (feedback.experience.length === 0) {
      feedback.experience.push(
        "Relevant backend experience was detected. Add specific technical contributions and measurable outcomes."
      );
    }
  }

  // PROJECTS
  if (!detected.projects) {
    feedback.projects.push(
      "Add personal or academic projects demonstrating backend development and database interaction."
    );
  } else {
    const skills = extractSkills(sections.projects);

    const languages = ["Python", "Node.js", "Java", "FastAPI", "Flask"];
    const databases = ["SQL", "MySQL", "PostgreSQL", "MongoDB"];

    const foundLanguages = languages.filter(skill => skills.includes(skill));
    const foundDatabases = databases.filter(skill => skills.includes(skill));

    if (foundLanguages.length) {
      feedback.projects.push(
        `Backend technologies detected: ${foundLanguages.join(", ")}. Explain what you personally implemented using them.`
      );
    } else {
      feedback.projects.push(
        "Mention the backend language or framework used in each project."
      );
    }

    if (foundDatabases.length) {
      feedback.projects.push(
        `Database technologies detected: ${foundDatabases.join(", ")}. Explain your database design, queries and data operations.`
      );
    } else {
      feedback.projects.push(
        "Describe how your projects store, retrieve and manage data."
      );
    }

    if (!skills.includes("REST API")) {
      feedback.projects.push(
        "Describe REST APIs, endpoints and HTTP methods if your projects use them."
      );
    }

    if (
      !skills.includes("Authentication") &&
      !skills.includes("JWT")
    ) {
      feedback.projects.push(
        "Mention authentication and authorization implementation if applicable."
      );
    }

    if (!skills.includes("Request validation")) {
      feedback.projects.push(
        "Describe input or request validation if implemented."
      );
    }

    if (!skills.includes("Error handling")) {
      feedback.projects.push(
        "Explain how your project handles invalid requests and backend errors."
      );
    }

    if (
      !skills.includes("Testing") &&
      !skills.includes("Unit testing") &&
      !skills.includes("Integration testing")
    ) {
      feedback.projects.push(
        "Include testing details if you have written unit or integration tests."
      );
    }
  }

  // SKILLS
  if (!detected.skills) {
    feedback.skills.push(
      "Add a dedicated technical skills section covering languages, backend frameworks, databases, APIs and tools."
    );
  } else {
    const skills = extractSkills(sections.skills);

    if (
      !skills.includes("Python") &&
      !skills.includes("Node.js") &&
      !skills.includes("Java")
    ) {
      feedback.skills.push(
        "List the backend programming languages you can genuinely work with."
      );
    }

    if (
      !skills.includes("SQL") &&
      !skills.includes("MySQL") &&
      !skills.includes("PostgreSQL")
    ) {
      feedback.skills.push(
        "Include SQL and the relational databases you have used."
      );
    }

    if (!skills.includes("Git") && !skills.includes("GitHub")) {
      feedback.skills.push(
        "Include Git and GitHub if you have used them."
      );
    }

    if (!skills.includes("FastAPI")) {
      feedback.skills.push(
        "FastAPI is preferred for the target role. Your Node.js or Java background can still be relevant; consider learning Python and FastAPI."
      );
    }

    if (feedback.skills.length === 0) {
      feedback.skills.push(
        "Your skills section contains relevant technologies. Group languages, frameworks, databases and tools clearly."
      );
    }
  }

  // EDUCATION
  if (!detected.education) {
    feedback.education.push(
      "Add your degree, institution and graduation year."
    );
  } else {
    feedback.education.push(
      "Your education section is present. Keep your degree, institution, graduation year and relevant coursework clearly formatted."
    );
  }

  return feedback;
};

export const analyzeATS = (resumeText, jobDescription = "") => {
  if (!resumeText || !String(resumeText).trim()) {
    throw new Error("Resume text is empty.");
  }

  const text = String(resumeText);
  const sections = extractSections(text);
  const detectedSections = detectSections(text);

  const wordCount = text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const contactChecks = {
    email: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text),
    phone: /(?:\+\s?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d[\d\s().-]{6,}\d/.test(text),
    linkedin: /linkedin\.com/i.test(text),
    measurableResults: /\b\d+(?:\.\d+)?\s?(%|percent|users|clients|projects|years|months|records|customers|requests|hours|seconds)\b/i.test(text)
  };

  const sectionCount = Object.values(detectedSections)
    .filter(Boolean).length;

  const sectionScore = (sectionCount / 5) * 40;

  const contactScore = (
    Number(contactChecks.email) +
    Number(contactChecks.phone) +
    Number(contactChecks.linkedin)
  ) / 3 * 30;

  const qualityScore = (
    Number(contactChecks.measurableResults) +
    Number(wordCount >= 30)
  ) / 2 * 30;

  const atsScore = Math.min(
    100,
    Math.round(sectionScore + contactScore + qualityScore)
  );

  const formattingIssues = [];

  if (!detectedSections.summary) {
    formattingIssues.push("Consider adding a professional or executive summary.");
  }

  if (!detectedSections.experience) {
    formattingIssues.push("Experience section was not clearly identified.");
  }

  if (!detectedSections.projects) {
    formattingIssues.push("Consider adding a projects section.");
  }

  if (!detectedSections.skills) {
    formattingIssues.push("Technical skills section was not clearly identified.");
  }

  if (!detectedSections.education) {
    formattingIssues.push("Education section was not clearly identified.");
  }

  if (!contactChecks.email) {
    formattingIssues.push("Email address was not detected.");
  }

  if (!contactChecks.phone) {
    formattingIssues.push("Phone number was not detected.");
  }

  if (!contactChecks.linkedin) {
    formattingIssues.push("LinkedIn profile was not detected.");
  }

  if (wordCount < 100) {
    formattingIssues.push("Very little text was extracted. Check whether the PDF is scanned or image-based.");
  }

  // JOB MATCH
  const hasJobDescription = Boolean(String(jobDescription).trim());

  let matchedKeywords = [];
  let missingKeywords = [];
  let matchPercentage = null;

  if (hasJobDescription) {
    const jdSkills = extractSkills(jobDescription);
    const resumeSkills = extractSkills(text);

    const resumeSkillSet = new Set(resumeSkills);

    // Node.js, Python and Java are accepted language alternatives.
    const languageOptions = ["Python", "Node.js", "Java"];
    const languageMatches = languageOptions.filter(
      skill => resumeSkillSet.has(skill)
    );

    const languageRequired = jdSkills.some(
      skill => languageOptions.includes(skill)
    );

    matchedKeywords = jdSkills.filter(skill =>
      resumeSkillSet.has(skill)
    );

    missingKeywords = jdSkills.filter(skill => {
      if (resumeSkillSet.has(skill)) return false;

      if (
        languageOptions.includes(skill) &&
        languageMatches.length > 0
      ) {
        return false;
      }

      return true;
    });

    let totalWeight = 0;
    let achievedWeight = 0;

    if (languageRequired) {
      totalWeight += 3;

      if (languageMatches.length > 0) {
        achievedWeight += 3;
      }
    }

    for (const skill of jdSkills) {
      if (languageOptions.includes(skill)) continue;

      const skillInfo = SKILLS.find(
        item => item.name === skill
      );

      const weight = skillInfo?.weight || 1;

      totalWeight += weight;

      if (resumeSkillSet.has(skill)) {
        achievedWeight += weight;
      }
    }

    matchPercentage = totalWeight > 0
      ? Math.round((achievedWeight / totalWeight) * 100)
      : 0;
  }

  const sectionFeedback = getSectionFeedback(
    sections,
    detectedSections
  );

  const recommendations = [];

  const addRecommendation = recommendation => {
    if (!recommendations.includes(recommendation)) {
      recommendations.push(recommendation);
    }
  };

  formattingIssues.forEach(addRecommendation);

  if (!contactChecks.measurableResults) {
    addRecommendation(
      "Add measurable achievements and quantify your impact wherever possible."
    );
  }

  if (hasJobDescription && missingKeywords.length) {
    addRecommendation(
      "Review missing job-related skills and include them only when they accurately reflect your knowledge or practical experience."
    );
  }

  if (hasJobDescription && matchedKeywords.length) {
    addRecommendation(
      "Your resume contains relevant job-description keywords. Support them with concrete examples in your experience and project descriptions."
    );
  }

  Object.values(sectionFeedback)
    .flat()
    .forEach(addRecommendation);

  return {
    atsScore,

    scoreBreakdown: {
      sections: Math.round(sectionScore),
      contact: Math.round(contactScore),
      quality: Math.round(qualityScore)
    },

    detectedSections,
    contactChecks,
    formattingIssues,
    sectionFeedback,

    jobMatch: hasJobDescription
      ? {
          matchPercentage,
          matchedKeywords,
          missingKeywords
        }
      : null,

    extractedWordCount: wordCount,
    recommendations
  };
};
