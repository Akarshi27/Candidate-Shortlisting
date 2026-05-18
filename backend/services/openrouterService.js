const axios = require("axios");

const getAIShortlist = async (jobDescription, candidates) => {
  const prompt = `
Job Requirements:
${jobDescription}

Candidates:
${JSON.stringify(candidates, null, 2)}

Rank candidates and explain why they are suitable.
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

module.exports = getAIShortlist;