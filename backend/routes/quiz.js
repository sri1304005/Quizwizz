const express = require("express");
const router = express.Router();
const axios = require("axios");
require("dotenv").config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

router.post("/generate", async (req, res) => {
  const { topic, numQuestions, difficulty } = req.body;

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ success: false, message: "Gemini API key not configured." });
  }

  const prompt = `
Generate ${numQuestions} ${difficulty} level multiple-choice quiz questions on the topic "${topic}". 
Each question should be clear and concise.

Format:
1. Question?
  a) Option 1
  b) Option 2
  c) Option 3
  d) Option 4
Answer: b)
`;

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent",
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": GEMINI_API_KEY
        }
      }
    );

    const rawText = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    if (!rawText) {
      return res.status(500).json({ success: false, message: "Empty response from Gemini." });
    }

    const questions = rawText.split("\n").filter(line => line.trim() !== "");

    res.json({ success: true, questions });
  } catch (err) {
    console.error("Gemini API error:", err.response?.data || err.message);
    res.status(500).json({ success: false, message: "Failed to fetch quiz from Gemini." });
  }
});

module.exports = router;
