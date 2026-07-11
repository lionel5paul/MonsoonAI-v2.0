import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Real Gemini Safety Query endpoint
app.post("/api/gemini/query", async (req, res) => {
  try {
    const { prompt, language } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    let systemInstruction = "You are MonsoonAI, an intelligent emergency and safety companion assisting citizens during heavy rains and monsoons. Keep your answers clear, practical, reassuring, and direct. Use simple bullet points. Limit the response length to around 150-200 words.";
    
    if (language === "hi") {
      systemInstruction += " Respond entirely in simple Hindi language. Avoid complex Sanskritized words so that common people can easily understand.";
    } else if (language === "mr") {
      systemInstruction += " Respond entirely in Marathi language. Keep the words simple and understandable for regular citizens.";
    } else {
      systemInstruction += " Respond entirely in English. Keep instructions highly readable.";
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI response" });
  }
});

// Vite middleware for development / Static files for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
