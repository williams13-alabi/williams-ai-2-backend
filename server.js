const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors({
  origin: "https://broad-dentist-tvla7.ship.place"
}));

app.use(express.json({ limit: "1mb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.json({
    status: "online",
    name: "WILLIAMS AI 2.0"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    const response = await openai.responses.create({
      model: "gpt-6.3-astra",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI request failed:", error.message);

    res.status(500).json({
      error: "WILLIAMS AI could not respond. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log("WILLIAMS AI 2.0 backend is running on port " + PORT);
});
