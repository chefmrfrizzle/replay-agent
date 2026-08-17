# Vercel deployment

The public demo is a standard Next.js application and does not require production secrets.

1. Push `replay-public` to a public GitHub repository.
2. In Vercel, import that repository.
3. Use the Next.js preset.
4. No database or API key is required for synthetic mode.
5. Deploy.
6. Open all five routes: `/`, `/run`, `/memory`, `/why`, `/benchmark`.
7. Confirm the page visibly states that the demo is synthetic.

Do not add private Polygres or model credentials to the public demo merely to make the prototype look more "live." Live agent execution belongs behind the private service boundary.
