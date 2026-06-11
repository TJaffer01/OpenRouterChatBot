
"use client";

import { useState } from 'react';
import { useChat } from "@vercel/ai/react";

const MODELS = [
  { id: "openrouter/openai/gpt-4.1-mini", label: "GPT-4.1 mini", usage: "Fast, cheap" },
  { id: "openrouter/openai/gpt-4.1", label: "GPT-4.1", usage: "Balanced" },
  { id: "openrouter/anthropic/claude-3.7-sonnet", label: "Claude 3.7 Sonnet", usage: "Long context" },
];

export default function HomePage() {
  const [spaceId, setSpaceId] = useState("enterprise-ai");
  const [projectId, setProjectId] = useState("knowledge-assistant-mvp");
  const [model, setModel] = useState(MODELS[1]?.id ?? "openrouter/openai/gpt-4.1");

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
    body: { model, spaceId, projectId },
  });

  return (
    <main style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '280px 1fr',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
    }}>
      <aside style={{ padding: '1rem', borderRight: '1px solid #e5e5e5' }}>
        <h1 style={{ fontSize: '1.1rem', fontWeight: 600 }}>NexusQuery</h1>
        <p style={{ fontSize: '.8rem', color: '#666' }}>OpenRouter workspaces</p>

        <section style={{ marginTop: '1.25rem' }}>
          <h2 style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.08em', color: '#999' }}>Space</h2>
          <select
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
            style={{ marginTop: '.35rem', width: '100%', padding: '.5rem', borderRadius: '.5rem', border: '1px solid #ddd' }}
          >
            <option value="enterprise-ai">Enterprise AI</option>
            <option value="client-delivery">Client delivery</option>
            <option value="openrouter-lab">OpenRouter lab</option>
          </select>
        </section>

        <section style={{ marginTop: '1rem' }}>
          <h2 style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.08em', color: '#999' }}>Project</h2>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            style={{ marginTop: '.35rem', width: '100%', padding: '.5rem', borderRadius: '.5rem', border: '1px solid #ddd' }}
          >
            <option value="knowledge-assistant-mvp">Knowledge assistant MVP</option>
            <option value="copilot-rollout">Copilot rollout</option>
            <option value="agent-architecture">AI agent architecture</option>
          </select>
        </section>

        <section style={{ marginTop: '1rem' }}>
          <h2 style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.08em', color: '#999' }}>Model</h2>
          <div style={{ marginTop: '.35rem', display: 'grid', gap: '.4rem' }}>
            {MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModel(m.id)}
                style={{
                  textAlign: 'left',
                  padding: '.45rem .6rem',
                  borderRadius: '.6rem',
                  border: m.id === model ? '1px solid #16a34a' : '1px solid #ddd',
                  background: m.id === model ? '#ecfdf3' : '#fff',
                  fontSize: '.8rem',
                }}
              >
                <div style={{ fontWeight: 500 }}>{m.label}</div>
                <div style={{ fontSize: '.7rem', color: '#666' }}>{m.usage}</div>
              </button>
            ))}
          </div>
        </section>

        <section style={{ marginTop: '1rem', fontSize: '.7rem', color: '#777' }}>
          Requests are routed through /api/chat, which calls OpenRouter with your secret API key server-side.
        </section>
      </aside>

      <section style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <header style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #e5e5e5' }}>
          <div style={{ fontSize: '.8rem', color: '#666' }}>
            Space <strong>{spaceId}</strong> · Project <strong>{projectId}</strong> · Model <strong>{model}</strong>
          </div>
        </header>

        <div style={{ flex: 1, padding: '1rem 1.25rem', overflowY: 'auto', display: 'grid', gap: '.75rem' }}>
          {messages.map((m) => (
            <div
              key={m.id}
              style={{
                justifySelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '72ch',
                padding: '.6rem .75rem',
                borderRadius: '.75rem',
                background: m.role === 'user' ? '#eef2ff' : '#f9fafb',
                fontSize: '.9rem',
              }}
            >
              <div style={{ fontSize: '.7rem', textTransform: 'uppercase', letterSpacing: '.08em', color: '#999', marginBottom: '.2rem' }}>
                {m.role === 'user' ? 'You' : 'Assistant'}
              </div>
              <div>{m.content}</div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ padding: '1rem 1.25rem', borderTop: '1px solid #e5e5e5', display: 'grid', gap: '.5rem' }}
        >
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder="Ask anything – model and space are included in context"
            rows={3}
            style={{
              width: '100%',
              padding: '.6rem .7rem',
              borderRadius: '.75rem',
              border: '1px solid #d4d4d4',
              fontSize: '.9rem',
              resize: 'vertical',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '.75rem', color: '#666' }}>
            <div>
              Space and project IDs are sent to the API, so you can wire them to Supabase rows or project memory later.
            </div>
            <button
              type="submit"
              disabled={isLoading}
              style={{
                padding: '.5rem 1rem',
                borderRadius: '999px',
                border: 'none',
                background: '#111827',
                color: 'white',
                fontSize: '.8rem',
                fontWeight: 500,
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading ? 'Thinking…' : 'Send'}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
