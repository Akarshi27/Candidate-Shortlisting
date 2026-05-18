const matchCandidates = (candidates, job) => {
  return candidates
    .map((candidate) => {
      const matchedSkills = candidate.skills.filter((skill) =>
        job.requiredSkills.includes(skill)
      );

      const skillScore =
        matchedSkills.length / job.requiredSkills.length;

      const experienceScore =
        candidate.experience >= job.minExperience ? 1 : 0;

      const finalScore =
        (skillScore * 0.8 + experienceScore * 0.2) * 100;

      return {
        ...candidate._doc,

        matchedSkills,

        matchScore: finalScore.toFixed(2),
      };
    })

    .sort((a, b) => b.matchScore - a.matchScore);
};

module.exports = matchCandidates;