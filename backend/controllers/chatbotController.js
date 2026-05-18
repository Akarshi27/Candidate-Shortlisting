const axios = require("axios");

const chatbotReply = async (req, res) => {

  try {

    const userMessage = req.body.message;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: userMessage,
          },
        ],
      },

      {
        headers: {
          Authorization:
            `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      reply:
        response.data.choices[0].message.content,
    });

  } catch (error) {

    console.log(
      error.response?.data || error.message
    );

    res.status(500).json({
      reply: "AI Error",
    });
  }
};

module.exports = {
  chatbotReply,
};