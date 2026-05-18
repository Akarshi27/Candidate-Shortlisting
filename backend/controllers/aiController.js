const Candidate = require("../models/Candidate");

const getAIShortlist = require("../services/openrouterService");

const aiShortlist = async (req, res) => {
  try {
    const { requiredSkills, minExperience } = req.body;

    const candidates = await Candidate.find();

    const aiResponse = await getAIShortlist(
      `Required Skills: ${requiredSkills.join(", ")} | Minimum Experience: ${minExperience} years`,
      candidates
    );

    res.status(200).json({
      success: true,
      aiRecommendation: aiResponse,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  aiShortlist,
};