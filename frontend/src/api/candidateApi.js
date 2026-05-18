import axios from "axios";

const API = "http://localhost:5000/api/candidates";

export const addCandidate = async (candidateData) => {
  const response = await axios.post(API, candidateData);

  return response.data;
};

export const getCandidates = async () => {
  const response = await axios.get(API);

  return response.data;
};