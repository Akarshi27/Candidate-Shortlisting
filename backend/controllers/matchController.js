const Candidate = require("../models/Candidate");

const matchCandidates = require("../services/matchingService");

const shortlistCandidates = async (req, res) => {
  try {
    const { requiredSkills, minExperience } = req.body;

    const candidates = await Candidate.find();

    const matched = matchCandidates(candidates, {
      requiredSkills,
      minExperience,
    });

    res.status(200).json({
      success: true,
      matched,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  shortlistCandidates,
};