const axios = require("axios");

const generateInterviewQuestions = async (skills) => {
  const prompt = `
Generate 5 interview questions for these skills:
${skills.join(", ")}
`;

  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",

    {
      model: "deepseek/deepseek-chat-v3-0324:free",

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    },

    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
};

module.exports = generateInterviewQuestions;