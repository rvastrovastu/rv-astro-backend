const OpenAI = require("openai");
const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

exports.aiReading = async (req, res) => {
  const { question, kundali } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a Vedic astrologer." },
        { role: "user", content: question + "\nKundali:" + JSON.stringify(kundali) }
      ]
    });

    res.json({ answer: response.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "AI failed" });
  }
};