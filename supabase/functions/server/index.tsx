import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-8ad7d774/health", (c) => {
  return c.json({ status: "ok" });
});

// Get user profile
app.get("/make-server-8ad7d774/user/:username", async (c) => {
  const username = c.req.param("username");
  const data = await kv.get(`user:${username}`);
  return c.json({ user: data });
});

// Save user profile
app.post("/make-server-8ad7d774/user", async (c) => {
  const body = await c.req.json();
  await kv.set(`user:${body.username}`, body);
  return c.json({ success: true });
});

// Get user progress
app.get("/make-server-8ad7d774/progress/:username", async (c) => {
  const username = c.req.param("username");
  const data = await kv.get(`progress:${username}`);
  return c.json({ progress: data || {} });
});

// Save user progress
app.post("/make-server-8ad7d774/progress", async (c) => {
  const body = await c.req.json();
  await kv.set(`progress:${body.username}`, body.data);
  return c.json({ success: true });
});

// AI Chat endpoint (using Anthropic API)
app.post("/make-server-8ad7d774/chat", async (c) => {
  const { system, message } = await c.req.json();
  
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) {
    return c.json({ error: "API key not configured" }, 500);
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 700,
        system,
        messages: [{ role: "user", content: message }]
      })
    });

    const data = await response.json();
    return c.json({ reply: data.content?.[0]?.text || "Sorry, I couldn't generate a response." });
  } catch (error) {
    console.error("AI Chat error:", error);
    return c.json({ error: "Failed to get AI response" }, 500);
  }
});

Deno.serve(app.fetch);