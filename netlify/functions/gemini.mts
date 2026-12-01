import { handleGeminiRequest } from "../../server/geminiProxy";

// Netlify Function: POST /api/gemini
// Set API_KEY in Netlify → Site configuration → Environment variables.
export default async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json", Allow: "POST" },
    });
  }
  const result = await handleGeminiRequest(await req.text(), process.env.API_KEY);
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
};

export const config = { path: "/api/gemini" };
