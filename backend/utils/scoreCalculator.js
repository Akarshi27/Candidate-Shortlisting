const scoreCalculator = (skillScore, experienceScore) => {
  return (skillScore * 0.8 + experienceScore * 0.2) * 100;
};

module.exports = scoreCalculator;