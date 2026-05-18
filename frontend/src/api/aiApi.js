import axios from "axios";

const API = "http://localhost:5000/api/ai/shortlist";

export const getAIShortlist = async (jobData) => {

  const response = await axios.post(API, jobData);

  return response.data;
};