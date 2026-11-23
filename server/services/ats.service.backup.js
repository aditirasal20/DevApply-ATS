
const STOP_WORDS = new Set([
  "the", "and", "for", "with", "you", "your", "our",
  "are", "was", "were", "this", "that", "from", "have",
  "has", "will", "can", "all", "not", "but", "into",
  "about", "their", "they", "who", "what", "when",
  "where", "how", "why", "job", "role", "work",
  "experience", "years", "ability", "skills",
  "required", "preferred", "candidate", "using",
  "use", "including", "strong", "good", "knowledge",
  "looking", "motivated", "join", "contribute",
  "team", "apply", "applicant", "responsibilities",
  "overview", "opportunity", "company", "candidates",
  "should", "learn", "want", "also", "basic",
  "working", "familiarity", "understanding"
]);

const normalizeText = (text = "") =>
  text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const tokenize = (text = "") =>
  normalizeText(text)
    .split(/\s+/)
    .map(word => word.replace(/^[.-]+|[.-]+$/g, ""))
    .filter(
      word =>
        word.length > 1 &&
        !STOP_WORDS.has(word) &&
        !/^\d+$/.test(word)
    );

// Technical skills and their alternative forms.
const TECHNICAL_SKILL_GROUPS = [
  { name: "JavaScript", variants: ["javascript"] },
  { name: "TypeScript", variants: ["typescript"] },
  { name: "Python", variants: ["python"] },
  { name: "Java", variants: ["java"] },
  { name: "C++", variants: ["c++"] },
  { name: "C#", variants: ["c#"] },
  { name: "PHP", variants: ["php"] },
  { name: "Ruby", variants: ["ruby"] },
  { name: "Go", variants: ["golang", "go"] },

  { name: "Node.js", variants: ["node.js", "node js"] },
  { name: "Express.js", variants: ["express.js", "express js"] },
  { name: "FastAPI", variants: ["fastapi"] },
  { name: "Flask", variants: ["flask"] },
  { name: "Django", variants: ["django"] },
  { name: "Spring Boot", variants: ["spring boot"] },
  { name: "ASP.NET", variants: ["asp.net"] },

  { name: "REST API", variants: ["rest api", "rest apis", "restful api", "restful apis"] },
  { name: "API development", variants: ["api development"] },
  { name: "API integration", variants: ["api integration"] },
  { name: "Third-party API", variants: ["third-party api", "third party api", "third-party apis", "third party apis"] },
  { name: "API documentation", variants: ["api documentation"] },
  { name: "API endpoints", variants: ["api endpoints"] },
  { name: "WebSockets", variants: ["websockets", "web sockets"] },

  { name: "SQL", variants: ["sql"] },
  { name: "MySQL", variants: ["mysql"] },
  { name: "PostgreSQL", variants: ["postgresql", "postgres"] },
  { name: "MongoDB", variants: ["mongodb", "mongo db"] },
  { name: "SQLite", variants: ["sqlite"] },
  { name: "Redis", variants: ["redis"] },
  { name: "Database design", variants: ["database design"] },
  { name: "Relational database", variants: ["relational database", "relational databases"] },
  { name: "SQL queries", variants: ["sql queries", "sql query"] },
  { name: "Database management", variants: ["database management"] },
  { name: "CRUD operations", variants: ["crud", "crud operations"] },

  { name: "Firebase", variants: ["firebase"] },
  { name: "AWS", variants: ["aws", "amazon web services"] },
  { name: "AWS S3", variants: ["aws s3", "amazon s3"] },
  { name: "EC2", variants: ["ec2", "amazon ec2"] },
  { name: "Cloud storage", variants: ["cloud storage"] },
  { name: "Docker", variants: ["docker"] },
  { name: "Kubernetes", variants: ["kubernetes"] },

  { name: "Git", variants: ["git"] },
  { name: "GitHub", variants: ["github"] },
  { name: "GitLab", variants: ["gitlab"] },
  { name: "Version control", variants: ["version control"] },
  { name: "Branching", variants: ["branching"] },
  { name: "Pull requests", variants: ["pull requests", "pull request"] },

  { name: "Unit testing", variants: ["unit testing"] },
  { name: "Integration testing", variants: ["integration testing"] },
  { name: "Automated testing", variants: ["automated testing"] },
  { name: "Debugging", variants: ["debugging"] },
  { name: "Error handling", variants: ["error handling"] },
  { name: "Request validation", variants: ["request validation"] },
  { name: "Data validation", variants: ["data validation"] },

  { name: "Authentication", variants: ["authentication"] },
  { name: "Authorization", variants: ["authorization"] },
  { name: "JWT", variants: ["jwt", "json web token", "json web tokens"] },
  { name: "OAuth", variants: ["oauth", "oauth 2.0"] },

  { name: "HTTP methods", variants: ["http methods", "http method"] },
  { name: "HTTP", variants: ["http"] },
  { name: "JSON", variants: ["json"] },
  { name: "CI/CD", variants: ["ci/cd", "ci cd"] },
  { name: "Deployment", variants: ["deployment", "deployments"] },
  { name: "Code review", variants: ["code review", "code reviews"] }
];

const normalizeKeyword = keyword =>
  normalizeText(keyword).replace(/\s+/g, " ").trim();

const escapeRegex = text =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const containsPhrase = (text, phrase) => {
  const normalizedPhrase = normalizeKeyword(phrase);

  const pattern = new RegExp(
    `(^|\\s)${escapeRegex(normalizedPhrase).replace(/\s+/g, "\\s+")}(?=\\s|$)`,
    "i"
  );

  return pattern.test(text);
};

// Extract unique technical skills.
const extractTechnicalKeywords = text => {
  const normalizedText = normalizeText(text);

  const matchedGroups = TECHNICAL_SKILL_GROUPS.filter(group =>
    group.variants.some(variant =>
      containsPhrase(normalizedText, variant)
    )
  );

  const matchedNames = new Set(
    matchedGroups.map(group => group.name)
  );

  // Avoid counting generic terms when a more specific phrase exists.
  const redundantKeywords = {
    SQL: ["SQL queries"],
    HTTP: ["HTTP methods"]
  };

  return [...matchedNames].filter(keyword => {
    const moreSpecificMatches = redundantKeywords[keyword] || [];

    return !moreSpecificMatches.some(specific =>
      matchedNames.has(specific)
    );
  });
};

// Analyze individual resume sections.
// These are heuristic checks, not semantic AI evaluation.
const analyzeResumeSections = (resumeText, sections) => {
  const normalizedText = normalizeText(resumeText);

  const feedback = {
    summary: [],
    experience: [],
    projects: [],
    skills: [],
    education: []
  };

  // Summary feedback
  if (!sections.summary) {
    feedback.summary.push(
      "Add a professional summary highlighting your technical background and career goals."
    );
  } else {
    feedback.summary.push(
      "Professional summary detected. Ensure it highlights skills relevant to your target role."
    );
  }

  // Experience feedback
  if (!sections.experience) {
    feedback.experience.push(
      "Add an experience section with your responsibilities and achievements."
    );
  } else {
    const hasMetrics =
      /\b\d+(?:\.\d+)?\s*(%|percent|users|clients|projects|years|months|records|customers)\b/i.test(resumeText);

    const hasActionVerbs =
      /\b(developed|built|implemented|optimized|designed|created|improved|managed|integrated|delivered|automated)\b/i.test(normalizedText);

    if (!hasMetrics) {
      feedback.experience.push(
        "Add measurable results to your experience wherever possible."
      );
    }

    if (!hasActionVerbs) {
      feedback.experience.push(
        "Use action verbs such as developed, implemented, optimized and integrated to describe your work."
      );
    }

    if (feedback.experience.length === 0) {
      feedback.experience.push(
        "Experience section detected. Keep responsibilities specific and highlight measurable achievements."
      );
    }
  }

  // Projects feedback
  if (!sections.projects) {
    feedback.projects.push(
      "Add relevant academic or personal projects demonstrating your technical abilities."
    );
  } else {
    const hasProjectTechnology =
      /\b(technologies|tech stack|built using|developed using|tools used|using)\b/i.test(normalizedText);

    const hasProjectAction =
      /\b(deployed|implemented|developed|built|integrated|created)\b/i.test(normalizedText);

    if (!hasProjectTechnology) {
      feedback.projects.push(
        "Mention the technologies and tools used in your projects."
      );
    }

    if (!hasProjectAction) {
      feedback.projects.push(
        "Explain what you implemented or built in your projects."
      );
    }

    if (feedback.projects.length === 0) {
      feedback.projects.push(
        "Projects section detected. Highlight the problem solved, technologies used and outcome."
      );
    }
  }

  // Skills feedback
  if (!sections.skills) {
    feedback.skills.push(
      "Add a dedicated technical skills section."
    );
  } else {
    feedback.skills.push(
      "Technical skills section detected. Prioritize skills relevant to the target job."
    );
  }

  // Education feedback
  if (!sections.education) {
    feedback.education.push(
      "Add your degree, institution and graduation details."
    );
  } else {
    feedback.education.push(
      "Education section detected. Ensure your degree and institution details are clear."
    );
  }

  return feedback;
};

export const analyzeATS = (resumeText, jobDescription = "") => {
  if (!resumeText || !resumeText.trim()) {
    throw new Error("Resume text is empty.");
  }

  const text = normalizeText(resumeText);
  const words = tokenize(resumeText);
  const uniqueWords = new Set(words);

  // 1. Detect resume sections
  const sections = {
    summary: /\b(summary|profile|objective|professional summary|career objective)\b/i.test(text),

    experience: /\b(experience|employment|work history|professional experience|internship)\b/i.test(text),

    education: /\b(education|academic background|qualifications)\b/i.test(text),

    skills: /\b(skills|technical skills|competencies|technologies|tech stack)\b/i.test(text),

    projects: /\b(projects|personal projects|academic projects|project experience)\b/i.test(text)
  };

  const sectionCount = Object.values(sections).filter(Boolean).length;

  // 2. Contact information checks
  const checks = {
    email: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(resumeText),

    phone: /\+?\d[\d\s().-]{7,}\d/.test(resumeText),

    linkedin: /linkedin\.com/i.test(resumeText),

    measurableResults:
      /\b\d+(?:\.\d+)?\s*(%|percent|users|clients|projects|years|months|records|customers)\b/i.test(resumeText)
  };

  // 3. Formatting and readability checks
  const formattingIssues = [];

  if (!sections.summary) {
    formattingIssues.push(
      "Consider adding a professional summary or career objective."
    );
  }

  if (!sections.experience) {
    formattingIssues.push(
      "Work experience section was not clearly identified."
    );
  }

  if (!sections.education) {
    formattingIssues.push(
      "Education section was not clearly identified."
    );
  }

  if (!sections.skills) {
    formattingIssues.push(
      "Skills section was not clearly identified."
    );
  }

  if (!sections.projects) {
    formattingIssues.push(
      "Consider including a projects section, especially for technical roles."
    );
  }

  if (!checks.email) {
    formattingIssues.push("Email address was not detected.");
  }

  if (!checks.phone) {
    formattingIssues.push("Phone number was not detected.");
  }

  if (!checks.linkedin) {
    formattingIssues.push("LinkedIn profile was not detected.");
  }

  if (resumeText.length < 500) {
    formattingIssues.push(
      "Very little text was extracted. Check whether the PDF is scanned or image-based."
    );
  }

  if (resumeText.length > 20000) {
    formattingIssues.push(
      "Resume contains a large amount of text. Consider making it more concise."
    );
  }

  // 4. Calculate ATS readiness score
  const sectionScore = (sectionCount / 5) * 40;

  const contactScore =
    (
      Number(checks.email) +
      Number(checks.phone) +
      Number(checks.linkedin)
    ) / 3 * 30;

  const qualityScore =
    (
      Number(checks.measurableResults) +
      Number(uniqueWords.size >= 30)
    ) / 2 * 30;

  const atsScore = Math.min(
    100,
    Math.round(sectionScore + contactScore + qualityScore)
  );

  // 5. Compare relevant technical keywords
  let matchedKeywords = [];
  let missingKeywords = [];
  let matchPercentage = null;

  if (jobDescription.trim()) {
    const jobKeywords = extractTechnicalKeywords(jobDescription);
    const resumeKeywords = new Set(
      extractTechnicalKeywords(resumeText)
    );

    matchedKeywords = jobKeywords.filter(keyword =>
      resumeKeywords.has(keyword)
    );

    missingKeywords = jobKeywords.filter(keyword =>
      !resumeKeywords.has(keyword)
    );

    matchPercentage = jobKeywords.length
      ? Math.round(
          (matchedKeywords.length / jobKeywords.length) * 100
        )
      : 0;
  }

  // 6. Generate section-wise feedback
  const sectionFeedback = analyzeResumeSections(
    resumeText,
    sections
  );

  // 7. Generate recommendations
  const recommendations = [...formattingIssues];

  if (!checks.measurableResults) {
    recommendations.push(
      "Add measurable achievements and quantify your professional impact."
    );
  }

  if (missingKeywords.length > 0) {
    recommendations.push(
      "Review the missing technical keywords and include them only where they accurately reflect your experience."
    );
  }

  if (matchedKeywords.length > 0) {
    recommendations.push(
      "Your resume contains relevant technical keywords. Make sure they appear naturally in your experience and project sections."
    );
  }

  if (
    jobDescription.trim() &&
    extractTechnicalKeywords(jobDescription).length === 0
  ) {
    recommendations.push(
      "No supported technical keywords were detected in the job description. The job-match score may not be meaningful."
    );
  }

  // Add section-specific suggestions to recommendations.
  Object.values(sectionFeedback).forEach(items => {
    items.forEach(item => {
      if (
        !recommendations.includes(item) &&
        !item.startsWith("Professional summary detected") &&
        !item.startsWith("Technical skills section detected") &&
        !item.startsWith("Education section detected") &&
        !item.startsWith("Experience section detected") &&
        !item.startsWith("Projects section detected")
      ) {
        recommendations.push(item);
      }
    });
  });

  // 8. Return ATS analysis
  return {
    atsScore,

    scoreBreakdown: {
      sections: Math.round(sectionScore),
      contact: Math.round(contactScore),
      quality: Math.round(qualityScore)
    },

    detectedSections: sections,

    contactChecks: checks,

    formattingIssues,

    sectionFeedback,

    jobMatch: jobDescription.trim()
      ? {
          matchPercentage,
          matchedKeywords,
          missingKeywords
        }
      : null,

    extractedWordCount: words.length,

    recommendations
  };
};
