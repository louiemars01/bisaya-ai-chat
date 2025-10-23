import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serve index.html from repo root

app.get("/", (_req,res)=>res.sendFile(join(__dirname,"index.html")));

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type":"application/json",
      "Authorization":`Bearer ${process.env.OPENAI_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [
        { role:"system", content:"You are Bisaya AI, a helpful Bisaya-English assistant." },
        { role:"user", content: message }
      ]
    })
  });const data = await r.json();
console.log("🔍 OpenAI reply:", data);
res.json(data);
});

app.listen(3000, ()=>console.log("✅ Server on :3000"));

