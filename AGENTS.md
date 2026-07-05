# AGENTS.md

Project-specific operating guide for Codex and Claude Code.

## Scope

This repository contains workshop instructions, prompts, checks, and lightweight preview assets for a Claude Code x Illustrator x After Effects MCP workflow.

## Safety Rules

- Never store Illustrator MCP authentication keys, Claude MCP tokens, Adobe credentials, private keys, or machine-local absolute paths in tracked files.
- Do not paste a copied `claude mcp add ...` command into `README.md`, `AGENTS.md`, workshop docs, shell scripts, or prompt files when it contains a token.
- If a project-scoped MCP configuration is needed, commit only a `.template` file and require users to create their own local `.mcp.json`.
- Treat Adobe application state as external mutable state. Before changing an Illustrator document or After Effects project, inspect and report the current state, then wait for explicit human approval when the change writes files or modifies the open document.
- Write generated Illustrator exports only under `assets/exported/` unless the user explicitly approves another path.
- Write rendered videos only under `dist/video/` unless the user explicitly approves another path.
- Keep large binaries out of Git by default: `.aep`, `.aepx`, `.mov`, `.mp4`, `.webm`, caches, vendor checkouts, and generated render folders.

## Documentation

- AI-facing instructions such as this file stay in English.
- Human-facing workshop docs should be written in Japanese.
- Prefer linking to primary source material in `docs/references/source-links.md` instead of copying external documentation.
- Keep `docs/workshop/00-plan.md` as the original execution plan snapshot. Add operational updates to the focused workshop docs instead of editing the snapshot for routine progress notes.

## Implementation

- This project is based on `bun-ts-template`. Keep Bun, TypeScript, Biome, cspell, lefthook, and mise conventions aligned with the copied template unless the project need is explicit.
- Add repeatable checks as package scripts or scripts under `scripts/`; avoid ad hoc one-off instructions when they become part of the workshop.
- Shell scripts must use `set -euo pipefail`, quote variables, and avoid printing secrets.
- Web preview code should be static and dependency-free unless a real need appears.

## Verification

- Before claiming repository setup is complete, run `bun install`, `bun run check`, `bunx tsc --noEmit`, and the relevant workshop script checks.
- If Adobe apps or MCP endpoints are not available in the current environment, report that as an environment blocker instead of claiming the integration was verified.
