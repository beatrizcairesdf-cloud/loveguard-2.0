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

## Application architecture
- Keep LoveGuard screens in feature modules with individual TanStack leaf routes and route-specific metadata; this shares the visual system without merging public URLs.
- Accounts use Lovable Cloud while deterministic safety tools remain simulated; distinguish real authentication from educational indicators.
- Keep app screens under the authenticated pathless layout without changing their public URLs; its client-only gate validates the user and redirects first-time accounts to the invitation.
- Persist only profile fields and invitation display state; guided journey answers and checklists remain in component session state to protect sensitive selections.
- Maintain one root session subscriber and clear query caches and analysis state on identity changes; this prevents protected data from surviving sign-out.
- Store only explicitly authorized, excerpt-redacted analysis indicators in the in-memory provider; this keeps raw messages and images private and makes session-only retention transparent.
- Use consent as an enforced argument to conversation analysis, not just a visual checkbox, so every caller must honor the privacy boundary.
- Profile check outcomes live in the pure module profile-check.ts and never query real links; why: the prototype must stay simulated and private.
