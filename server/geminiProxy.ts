import { GoogleGenAI } from "@google/genai";

// Server-side Gemini proxy shared by the Netlify Function (production)
// and the Vite dev-server middleware (local development).
// The API key is read from the server environment and never sent to the browser.

const ALLOWED_MODELS = new Set(["gemini-2.5-flash"]);
export const MAX_BODY_BYTES = 5.5 * 1024 * 1024; // stay under Netlify's 6 MB request limit

export interface ProxyResult {
  status: number;
  body: { text?: string; error?: string };
}

export async function handleGeminiRequest(rawBody: string, apiKey: string | undefined): Promise<ProxyResult> {
  if (!apiKey) {
    return { status: 500, body: { error: "Server is missing the API_KEY environment variable." } };
  }
  if (rawBody.length > MAX_BODY_BYTES) {
    return { status: 413, body: { error: "Request too large." } };
  }

  let payload: { model?: unknown; contents?: unknown; config?: Record<string, unknown> };
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return { status: 400, body: { error: "Invalid JSON." } };
  }

  const { model, contents, config } = payload;
  if (typeof model !== "string" || !ALLOWED_MODELS.has(model)) {
    return { status: 400, body: { error: "Model not allowed." } };
  }
  if (contents === undefined || contents === null) {
    return { status: 400, body: { error: "Missing contents." } };
  }

  // Only forward the generation options the app actually uses.
  const safeConfig: Record<string, unknown> = {};
  if (config && typeof config === "object") {
    for (const key of ["systemInstruction", "responseMimeType"] as const) {
      if (config[key] !== undefined) safeConfig[key] = config[key];
    }
  }

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey.replace(/^["']|["']$/g, "").trim() });
    const response = await ai.models.generateContent({
      model,
      contents: contents as never,
      config: safeConfig,
    });
    return { status: 200, body: { text: response.text ?? "" } };
  } catch (err) {
    console.error("Gemini proxy error:", err);
    return { status: 502, body: { error: "Upstream AI request failed." } };
  }
}
