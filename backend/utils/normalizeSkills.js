const normalizeSkills = (skills) => {
  return skills.map((skill) => skill.toLowerCase().trim());
};

module.exports = normalizeSkills;