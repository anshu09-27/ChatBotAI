const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Controller: Summary
const summaryController = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Summarize this: ${text}` }],
    });

    res.status(200).json({ summary: completion.choices[0].message.content });
  } catch (err) {
    console.error("Summary Error:", err.message);
    res.status(500).json({ error: "Failed to generate summary" });
  }
};

// Controller: Paragraph
const paragraphController = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: `Write a detailed paragraph about: ${text}` },
      ],
    });

    res.status(200).json({ paragraph: completion.choices[0].message.content });
  } catch (err) {
    console.error("Paragraph Error:", err.message);
    res.status(500).json({ error: "Failed to generate paragraph" });
  }
};

// Controller: Chatbot
const chatbotController = async (req, res) => {
  try {
    const { text } = req.body;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Speak like Yoda from Star Wars." },
        { role: "user", content: text },
      ],
    });

    res.status(200).json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error("Chatbot Error:", err.message);
    res.status(500).json({ error: "Failed to get chatbot reply" });
  }
};

// Controller: JS Code Converter
const jsconverterController = async (req, res) => {
  try {
    const { text } = req.body;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: `Convert this to JavaScript:\n${text}` },
      ],
    });

    res.status(200).json({ code: completion.choices[0].message.content });
  } catch (err) {
    console.error("JS Converter Error:", err.message);
    res.status(500).json({ error: "Failed to convert code" });
  }
};

// Controller: Sci-Fi Image
const scifiImage = async (req, res) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (!prompt || prompt.trim().length === 0) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    // Generate image
    const result = await client.images.generate({
      model: "hazel-edit-3",
      prompt,
      size: "1024x1024", // change to 512x512 if needed
    });

    // Safely access image URL
    const imageUrl = result?.data?.[0]?.url;

    if (!imageUrl) {
      console.error("No image URL returned:", result);
      return res.status(500).json({
        error: "Image generation succeeded but no URL returned",
      });
    }

    res.status(200).json({ imageUrl });
  } catch (err) {
    // Full error logging for debugging
    console.error("Sci-Fi Image Error:", err.response?.data || err.message || err);

    res.status(500).json({
      error: err.response?.data?.error?.message || err.message || "Failed to generate image",
    });
  }
};




module.exports = {
  summaryController,
  paragraphController,
  chatbotController,
  jsconverterController,
  scifiImage, 
};
