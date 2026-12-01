# CLAUDE.md

Claude Code entry point. Shared instructions live in `AGENTS.md` (also read natively by Codex and OpenCode). **Edit `AGENTS.md`, not this file.**

@AGENTS.md
@docs/WORK_FLOW.md

## Claude Code specifics

- Galaxy Click = MCP server `galaxy-click` (`mcp__galaxy-click__*`). If the tools are deferred, load them with ToolSearch before Step 1.
- `docs/WORK_FLOW.md` ("No code before approval" ground rule) overrides auto mode, skills, and plugins that push to start coding right away.
- Project skills in `.claude/skills/`: `penulis-artikel-seo` (Indonesian SEO copy), `audit-seo-gsc` (post-launch Search Console audit). Design work uses the `hallmark` user skill (AGENTS.md section 6).
