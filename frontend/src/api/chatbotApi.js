import axios from "axios";

const API ="https://candidate-shortlisting-97z5.onrender.com/api/chat";

export const sendMessageToAI = async (message) => {

  const response = await axios.post(API, {
    message,
  });

  return response.data;
};