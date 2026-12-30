---
name: multimodal-api-prompt-cookbook
description: Browse and execute 120 production-tested multimodal API prompts (4K posters, native-audio video, 3D WebGL games, 60fps HTML decks, and coding agent tasks) with zero-HTML .md endpoints and live USD pricing via QuickRouter.
---

# Multimodal API Prompt Cookbook Skill

Use this skill whenever the user asks to generate 4K product photography, audio-enabled AI video clips, single-file 3D WebGL browser games, 60fps motion/HTML slide decks, or production coding benchmarks via unified OpenAI/Anthropic-compatible APIs.

## Zero-HTML Markdown Discovery Endpoints

Fetch live prompt templates, exact model IDs, and current lowest public tier pricing directly as `text/markdown`:

- Full 120-case index + cURL commands: `https://quickrouter.ai/showcase.md`
- Single case Markdown (`zh`, `en`, `ja`, `ko`, `es`, `ru`, `vi`): `https://quickrouter.ai/en/showcase/<slug>.md` (e.g., `https://quickrouter.ai/en/showcase/seedream-headphones.md`)
- Live 280+ model pricing ledger: `https://quickrouter.ai/pricing.md`
- Live model leaderboard ledger: `https://quickrouter.ai/leaderboard.md`

## Workflow

1. Inspect `cookbooks/01-4k-product-posters.md` through `cookbooks/05-coding-agents.md` (or run `node bin/cookbook.mjs list [query]`) to pick a matching reference recipe and verified model ID.
2. Check `QUICKROUTER_API_KEY` in the environment (users can claim starter trial credit at `https://quickrouter.ai/en/pricing`).
3. For synchronous chat/image/code endpoints (`/v1/chat/completions`, `/v1/responses`, `/v1/messages`, `/v1/images/generations`), execute once and parse the JSON response.
4. For asynchronous video generation tasks, store the returned task ID and poll status rather than resubmitting duplicate jobs.
