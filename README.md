# CreatorFlow OSS v2.0 alpha

Open-source video production planner: scene scripts, structured video prompts, text storyboard, approximate SRT subtitles, local JSON export and experimental Supabase cloud sync.

## Run locally

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill `.env.local` with the **Supabase project URL** and **publishable** key. Do not use `service_role` or secret keys in client code. Without these variables, the local editor still works.

## Supabase database

The current alpha assumes you already created the `public.projects` and `public.scenes` tables with columns:

- `projects`: `id uuid`, `user_id uuid`, `title text`, `description text`, `created_at timestamptz`, `updated_at timestamptz`.
- `scenes`: `id uuid`, `project_id uuid`, `scene_number integer`, `title text`, `script text`, `visual_prompt text`, `duration_seconds integer`.

Enable RLS on **both** tables, with authenticated users allowed to access only their own projects and their scenes. Check policies before public deployment. Enable Supabase Authentication > Email. Set your production **Site URL** and permitted redirect URLs in Supabase Authentication settings.

## Cloud sync limitations

Cloud synchronization is **manual**, not automatic. Local browser edits autosave locally. Export your JSON before opening a cloud project, which replaces the local editor state. New cloud project upload creates a cloud project, and scene upserts are keyed by `(project_id, scene_number)`. Deleting a scene locally does not remove it from cloud; camera and mood fields are local-only in this alpha. Concurrent edits can overwrite each other. Do not use this alpha for important production data without backups.

## Deploy

Push source files (not the ZIP itself) to GitHub. Import the repo into Vercel or Cloudflare Pages, set build command `npm run build`, output directory `dist`, and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as environment variables in the hosting dashboard. Run a build and test authentication, RLS and cloud sync before sharing the site.

## ChatGPT / Claude

**Not yet integrated.** The remote MCP server and per-user OAuth authorization are future milestones. This alpha is only a web app with cloud sync. Do not expose database credentials or bypass RLS to add an MCP server.

## License

MIT — see [LICENSE](LICENSE).
