const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    requiredSkills: [String],

    preferredSkills: [String],

    minExperience: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Job", jobSchema);