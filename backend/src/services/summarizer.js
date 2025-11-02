import fetch from "node-fetch";

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";
const API_KEY = process.env.GEMINI_API_KEY;

export async function summarizeWithGemini({ sourceType, source }) {
  if (!API_KEY) throw new Error("GEMINI_API_KEY missing in .env");

  const system = "You are a helpful assistant that writes concise, faithful summaries.";
  const prompt =
    sourceType === "url"
      ? `Summarize the content from this URL in 4-6 bullet points. If you cannot fetch, ask the user to paste text. URL: ${source}`
      : `Summarize this text in 3-5 sentences, highlighting key ideas:\n${source}`;

  const body = { contents: [{ role: "user", parts: [{ text: `${system}\n\n${prompt}` }] }] };

  const resp = await fetch(`${GEMINI_URL}?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Gemini API failed: ${err}`);
  }

  const data = await resp.json();
  const summary = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No summary returned by Gemini.";
  return summary.trim();
}
