import axios from "axios";

const API = "https://candidate-shortlisting-97z5.onrender.com/api/match";

export const matchCandidates = async (jobData) => {

  const response = await axios.post(API, jobData);

  return response.data;
};