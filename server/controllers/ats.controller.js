
import { extractTextFromPDF } from "../utils/pdfParser.js";
import { analyzeATS } from "../services/ats.service.js";

export const analyzeATSResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume PDF is required",
      });
    }

    const resumeText = await extractTextFromPDF(req.file.buffer);

    const jobDescription = req.body.jobDescription || "";

    const atsResult = analyzeATS(resumeText, jobDescription);

    return res.status(200).json({
      success: true,
      message: "ATS analysis completed successfully",
      data: atsResult,
    });
  } catch (error) {
    console.error("ATS analysis error:", error);

    return res.status(500).json({
      success: false,
      message: "ATS analysis failed",
    });
  }
};
