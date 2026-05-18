const mongoose = require("mongoose");

const shortlistSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
    },

    matchScore: Number,

    aiFeedback: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Shortlist", shortlistSchema);