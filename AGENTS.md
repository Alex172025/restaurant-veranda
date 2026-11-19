<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All UI strings live in `src/i18n/translations.ts` (uk default, en typed as the same `Dictionary`); dishes, gallery, hours and contacts live in `src/data/site.ts` as `{ uk, en }` pairs — keeps every visible text translatable and editable in one place.
- Language is held in `LanguageProvider` and restored from localStorage after hydration — keeps SSR HTML identical to the first client render.
- The home page is one long scrolling page; section links use `scrollToSection` from `src/lib/scroll.ts` — the brief asks for a single page with smooth section navigation.
- Reservation validation rules live in `src/lib/reservation.ts` (zod, error codes translated in UI) with tests in `src/test/reservation.test.ts`; submission is demo-only until a booking backend is requested.
