const aiRankingService = (candidates) => {
  return candidates.sort((a, b) => b.matchScore - a.matchScore);
};

module.exports = aiRankingService;