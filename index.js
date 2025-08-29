import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Set model Gemini
const GEMINI_MODEL = "gemini-1.5-flash";

app.use(express.json());

// 👉 Fungsi untuk ambil teks dari response Gemini
function extractText(resp) {
  return resp.response?.candidates?.[0]?.content?.parts?.[0]?.text || "No text generated";
}

app.post('/generate-text', async (req, res) => {
  try {
    const { prompt } = req.body;

    const resp = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        { role: "user", parts: [{ text: prompt }] }
      ]
    });

    const text = extractText(resp);

    res.json({ result: text });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Run server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));
