
import { NextRequest } from "next/server";
import { streamText } from "@vercel/ai";
import { openrouter } from "@ai-sdk/openrouter";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { messages, model, spaceId, projectId } = body;

  const openrouterApiKey = process.env.OPENROUTER_API_KEY;
  if (!openrouterApiKey) {
    return new Response("Missing OPENROUTER_API_KEY", { status: 500 });
  }

  const result = await streamText({
    model: openrouter({ apiKey: openrouterApiKey })(model ?? "openrouter/openai/gpt-4.1"),
    messages,
    headers: {
      "HTTP-Referer": process.env.OPENROUTER_SITE_URL ?? "http://localhost:3000",
      "X-Title": "NexusQuery OpenRouter Workspaces",
    },
    // Space and project IDs are available here; later you can log to Supabase.
    // You could call a Supabase client to persist the message with space/project.
  });

  return result.toAIStreamResponse();
}
