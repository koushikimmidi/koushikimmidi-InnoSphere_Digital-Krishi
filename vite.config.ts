import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { handleGeminiRequest, MAX_BODY_BYTES } from './server/geminiProxy'

// Serves POST /api/gemini during `npm run dev`, mirroring the Netlify Function,
// so the Gemini API key stays on the server and is never bundled into the client.
const geminiDevProxy = (apiKey: string | undefined): Plugin => ({
  name: 'gemini-dev-proxy',
  configureServer(server) {
    server.middlewares.use('/api/gemini', (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end();
        return;
      }
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > MAX_BODY_BYTES) req.destroy();
      });
      req.on('end', async () => {
        const result = await handleGeminiRequest(body, apiKey);
        res.statusCode = result.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(result.body));
      });
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load all env vars (not only VITE_-prefixed) for server-side use only.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), geminiDevProxy(env.API_KEY)],
  }
})
