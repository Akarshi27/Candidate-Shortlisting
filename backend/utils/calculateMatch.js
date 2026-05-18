const calculateMatch = (matched, total) => {
  return ((matched / total) * 100).toFixed(2);
};

module.exports = calculateMatch;