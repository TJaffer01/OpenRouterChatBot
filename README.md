
# NexusQuery – Next.js + OpenRouter + Supabase skeleton

This is a minimal working scaffold for a Perplexity-style research assistant:

- Next.js App Router front end
- OpenRouter streaming chat via the Vercel AI SDK
- Model picker on the client
- Space and project selection (wired through to the API body)
- Supabase-ready env variables for when you add auth and persistence

## Quickstart

1. Install dependencies:

```bash
npm install
# or
pnpm install
```

2. Configure env vars:

- Copy `.env.example` to `.env.local`.
- Fill in `OPENROUTER_API_KEY` from the OpenRouter dashboard.
- (Optional for now) Add Supabase URL and anon key.

3. Run the dev server:

```bash
npm run dev
```

4. Open `http://localhost:3000` and start chatting.

Space, project, and model are all included in the `/api/chat` payload, ready to be connected to Supabase tables:

- `spaces` – definitions and defaults
- `projects` – grouping across spaces
- `threads` – chat history per project

From here you can:

- Add Supabase auth and row-level security
- Persist messages and metadata
- Attach files and retrieval later
- Build admin views for model usage and routing
