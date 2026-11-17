
import Groq from "groq-sdk";
import { withAIRetry } from "../utils/aiRetry.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const MODEL = "openai/gpt-oss-120b";

export const generateAIResponse = async (prompt, jsonMode = false) => {
  const result = await withAIRetry(() =>
    groq.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: "system",
          content: jsonMode
            ? "You are a resume analysis assistant. Return only valid JSON."
            : "You are a helpful AI assistant.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      ...(jsonMode
        ? { response_format: { type: "json_object" } }
        : {}),
    })
  );

  return result.choices[0]?.message?.content || "";
};

export const parseJsonFromText = (rawText, fallback = {}) => {
  if (!rawText || typeof rawText !== "string") return fallback;

  const trimmed = rawText.trim();

  const candidates = [trimmed];

  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);

  if (fencedMatch?.[1]) {
    candidates.push(fencedMatch[1].trim());
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");

  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(trimmed.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate);
    } catch {
      // Try the next candidate.
    }
  }

  return fallback;
};

export const analyzeResumeWithAI = async (resumeText) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("Groq API key is missing");
    }

    const prompt = `
Analyze the following resume and return ONLY a valid JSON object.

Use exactly this structure:

{
  "summary": "short professional summary",
  "strengths": ["point 1", "point 2"],
  "improvements": ["point 1", "point 2"],
  "missing_keywords": ["keyword 1", "keyword 2"],
  "ats_optimization": ["tip 1", "tip 2"]
}

Base your feedback only on the resume content.
Do not invent qualifications or experience.

Resume:
${resumeText}
`;

    const text = await generateAIResponse(prompt, true);

    console.log("Groq RAW Response:", text);

    const analysis = parseJsonFromText(text, null);

    if (
      !analysis ||
      typeof analysis.summary !== "string" ||
      !Array.isArray(analysis.strengths) ||
      !Array.isArray(analysis.improvements) ||
      !Array.isArray(analysis.missing_keywords) ||
      !Array.isArray(analysis.ats_optimization)
    ) {
      throw new Error("Groq returned an invalid resume analysis format");
    }

    return analysis;

  } catch (error) {
    console.error("Groq Error:", error.message);
    throw error;
  }
};
