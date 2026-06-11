
export const metadata = {
  title: 'NexusQuery – OpenRouter Workspaces',
  description: 'Perplexity-style research assistant with OpenRouter, Supabase, spaces, and projects.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
