import axios from "axios";

const API = "http://localhost:5000/api/match";

export const matchCandidates = async (jobData) => {

  const response = await axios.post(API, jobData);

  return response.data;
};