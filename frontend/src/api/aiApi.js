import axios from "axios";

const API = "https://candidate-shortlisting-97z5.onrender.com/api/ai/shortlist";

export const getAIShortlist = async (jobData) => {

  const response = await axios.post(API, jobData);

  return response.data;
};