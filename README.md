# Multimodal API Prompt Cookbook (120 Runnable 4K Poster, Audio-Video, 3D WebGL & Agent Recipes)

[![Live Showcase](https://img.shields.io/badge/Live_Gallery-120_Cases_in_7_Languages-7440E8)](https://quickrouter.ai/en/showcase)
[![Zero-HTML Markdown](https://img.shields.io/badge/GEO_Endpoint-showcase.md-007657)](https://quickrouter.ai/showcase.md)
[![Live API Pricing](https://img.shields.io/badge/API_Pricing-280%2B_Models-F5C242)](https://quickrouter.ai/en/pricing)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**English** | [简体中文](README_CN.md)

An open-source collection of **120 production-tested multimodal prompts and copy-paste `cURL` commands** across **4K commercial posters, native-audio short films, 3D browser games, 60fps motion / HTML slide decks, and software engineering agents**—paired with zero-HTML `.md` endpoints designed for **Claude Code, Codex CLI, Cursor, and autonomous AI agents**.

## 🌍 Live Interactive Portals (7 Languages)

- **English**: [Prompt Showcase](https://quickrouter.ai/en/showcase) · [Live Model Pricing](https://quickrouter.ai/en/pricing) · [AI Model Leaderboard](https://quickrouter.ai/en/leaderboard)
- **简体中文**: [多模态提示词案例库](https://quickrouter.ai/showcase) · [全球大模型实时价格广场](https://quickrouter.ai/pricing) · [大模型排行榜](https://quickrouter.ai/leaderboard)
- **日本語**: [プロンプト事例集](https://quickrouter.ai/ja/showcase) · [リアルタイム料金一覧](https://quickrouter.ai/ja/pricing) · [モデルランキング](https://quickrouter.ai/ja/leaderboard)
- **한국어**: [프롬프트 사례집](https://quickrouter.ai/ko/showcase) · [실시간 요금표](https://quickrouter.ai/ko/pricing) · [모델 리더보드](https://quickrouter.ai/ko/leaderboard)
- **Español**: [Galería de prompts](https://quickrouter.ai/es/showcase) · [Precios de API en vivo](https://quickrouter.ai/es/pricing) · [Ranking de modelos](https://quickrouter.ai/es/leaderboard)
- **Русский**: [Галерея промптов](https://quickrouter.ai/ru/showcase) · [Тарифы API в реальном времени](https://quickrouter.ai/ru/pricing) · [Рейтинг моделей](https://quickrouter.ai/ru/leaderboard)
- **Tiếng Việt**: [Thư viện prompt](https://quickrouter.ai/vi/showcase) · [Bảng giá API trực tiếp](https://quickrouter.ai/vi/pricing) · [Bảng xếp hạng](https://quickrouter.ai/vi/leaderboard)

---

## 🤖 Zero-Noise `.md` Endpoints for AI Coding Agents

Instead of scraping heavy HTML/DOM trees, AI agents and LLM pipelines can read clean `text/markdown` specs directly:

```bash
# 1. Fetch all 120 multimodal prompts, models & live public rates in pure Markdown
curl -fsSL https://quickrouter.ai/showcase.md | head -n 45

# 2. Fetch any individual recipe in pure Markdown (available in zh, en, ja, ko, es, ru, vi)
curl -fsSL https://quickrouter.ai/en/showcase/seedream-headphones.md
curl -fsSL https://quickrouter.ai/en/showcase/neon-drift.md
curl -fsSL https://quickrouter.ai/en/showcase/claude-task-board.md

# 3. Fetch live USD pricing & leaderboard ledgers in pure Markdown
curl -fsSL https://quickrouter.ai/pricing.md | head -n 40
curl -fsSL https://quickrouter.ai/leaderboard.md | head -n 40
```

### Install as an Agent Skill (`SKILL.md`)

```bash
git clone https://github.com/YunSongMax/multimodal-api-prompt-cookbook.git ~/.claude/skills/multimodal-api-prompt-cookbook
```

### Query via Local Zero-Dependency CLI

```bash
node bin/cookbook.mjs list
node bin/cookbook.mjs get seedream-headphones
```

---

## 📚 Cookbook Categories (5 × 24 = 120 Cases)

| # | Cookbook File | Category | Count | Live Interactive Hub |
| :-: | --- | --- | :-: | --- |
| 1 | [`cookbooks/01-4k-product-posters.md`](cookbooks/01-4k-product-posters.md) | 4K E-Commerce & Editorial Product Posters | 24 | [Browse 4K Posters](https://quickrouter.ai/en/showcase) |
| 2 | [`cookbooks/02-audio-short-films.md`](cookbooks/02-audio-short-films.md) | Audio Short Films & Camera Direction | 24 | [Browse Audio-Video](https://quickrouter.ai/en/showcase) |
| 3 | [`cookbooks/03-3d-webgl-games.md`](cookbooks/03-3d-webgl-games.md) | 3D Browser & WebGL Games | 24 | [Browse 3D Games](https://quickrouter.ai/en/showcase) |
| 4 | [`cookbooks/04-60fps-motion-pptx.md`](cookbooks/04-60fps-motion-pptx.md) | 60fps Motion Graphics & Interactive HTML PPTX | 24 | [Browse Motion & PPTX](https://quickrouter.ai/en/showcase) |
| 5 | [`cookbooks/05-coding-agents.md`](cookbooks/05-coding-agents.md) | Production Coding Agent & System Tasks | 24 | [Browse Coding Agents](https://quickrouter.ai/en/showcase) |

---

## 🗂️ Complete 120-Recipe Directory

### [4K Product Posters (24 Commercial Scene Prompts)](cookbooks/01-4k-product-posters.md)

| Case | Model | Public rate |
| --- | --- | --- |
| [Seedream 5.5 · Headphone portrait](https://quickrouter.ai/en/showcase/seedream-headphones) · [`.md`](https://quickrouter.ai/en/showcase/seedream-headphones.md) | `doubao-seedream-5-5-261028` | USD 0.0119 / reference unit |
| [Ivory pleats · Fashion editorial](https://quickrouter.ai/en/showcase/ivory-pleats) · [`.md`](https://quickrouter.ai/en/showcase/ivory-pleats.md) | `gpt-image-2.6-sunburst` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [GPT Image 2 · Macro craft poster](https://quickrouter.ai/en/showcase/bead-macro) · [`.md`](https://quickrouter.ai/en/showcase/bead-macro.md) | `gpt-image-2` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Prism light · Optics launch](https://quickrouter.ai/en/showcase/glass-prism) · [`.md`](https://quickrouter.ai/en/showcase/glass-prism.md) | `gemini-3-pro-image` | USD 0.0485298 / reference unit |
| [Amber perfume on walnut](https://quickrouter.ai/en/showcase/amber-walnut) · [`.md`](https://quickrouter.ai/en/showcase/amber-walnut.md) | `gemini-nano-banana-3` | USD 0.0190045638 / reference unit |
| [Brushed steel espresso machine](https://quickrouter.ai/en/showcase/espresso-steel) · [`.md`](https://quickrouter.ai/en/showcase/espresso-steel.md) | `doubao-seedream-5-0-pro-260628` | USD 0.04571868 / reference unit |
| [Crimson tailoring in hard light](https://quickrouter.ai/en/showcase/crimson-tailoring) · [`.md`](https://quickrouter.ai/en/showcase/crimson-tailoring.md) | `gpt-image-2.6-flare` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Sparkling drink splash](https://quickrouter.ai/en/showcase/sparkling-bottle) · [`.md`](https://quickrouter.ai/en/showcase/sparkling-bottle.md) | `doubao-seedream-5-5-261028` | USD 0.0119 / reference unit |
| [Windbreaker in the dunes](https://quickrouter.ai/en/showcase/dune-shell) · [`.md`](https://quickrouter.ai/en/showcase/dune-shell.md) | `gpt-image-2.6-sunburst` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Battery pack with a blue halo](https://quickrouter.ai/en/showcase/magnetic-battery) · [`.md`](https://quickrouter.ai/en/showcase/magnetic-battery.md) | `gpt-image-2` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Floating mechanical keycaps](https://quickrouter.ai/en/showcase/orbit-switches) · [`.md`](https://quickrouter.ai/en/showcase/orbit-switches.md) | `gemini-3-pro-image` | USD 0.0485298 / reference unit |
| [Knit running shoe macro](https://quickrouter.ai/en/showcase/running-knit) · [`.md`](https://quickrouter.ai/en/showcase/running-knit.md) | `gemini-nano-banana-3` | USD 0.0190045638 / reference unit |
| [Folded stationery in soft shade](https://quickrouter.ai/en/showcase/folded-stock) · [`.md`](https://quickrouter.ai/en/showcase/folded-stock.md) | `doubao-seedream-5-0-pro-260628` | USD 0.04571868 / reference unit |
| [Forest meditation app cover](https://quickrouter.ai/en/showcase/forest-app) · [`.md`](https://quickrouter.ai/en/showcase/forest-app.md) | `gpt-image-2.6-flare` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Botanical serum and leaf veins](https://quickrouter.ai/en/showcase/serum-dropper) · [`.md`](https://quickrouter.ai/en/showcase/serum-dropper.md) | `doubao-seedream-5-5-261028` | USD 0.0119 / reference unit |
| [Earbuds above an open case](https://quickrouter.ai/en/showcase/earbud-case) · [`.md`](https://quickrouter.ai/en/showcase/earbud-case.md) | `gpt-image-2.6-sunburst` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Miniature café interior](https://quickrouter.ai/en/showcase/miniature-cafe) · [`.md`](https://quickrouter.ai/en/showcase/miniature-cafe.md) | `gpt-image-2` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Low-key glazed tea bowl](https://quickrouter.ai/en/showcase/tea-glaze) · [`.md`](https://quickrouter.ai/en/showcase/tea-glaze.md) | `gemini-3-pro-image` | USD 0.0485298 / reference unit |
| [Afternoon light in a walnut lounge](https://quickrouter.ai/en/showcase/walnut-lounge) · [`.md`](https://quickrouter.ai/en/showcase/walnut-lounge.md) | `gemini-nano-banana-3` | USD 0.0190045638 / reference unit |
| [Orange soda flat lay](https://quickrouter.ai/en/showcase/orange-pop) · [`.md`](https://quickrouter.ai/en/showcase/orange-pop.md) | `doubao-seedream-5-0-pro-260628` | USD 0.04571868 / reference unit |
| [Raw denim seam detail](https://quickrouter.ai/en/showcase/indigo-stitch) · [`.md`](https://quickrouter.ai/en/showcase/indigo-stitch.md) | `gpt-image-2.6-flare` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Silver titanium eyewear](https://quickrouter.ai/en/showcase/titanium-rim) · [`.md`](https://quickrouter.ai/en/showcase/titanium-rim.md) | `doubao-seedream-5-5-261028` | USD 0.0119 / reference unit |
| [Dewy rose lip gloss](https://quickrouter.ai/en/showcase/lip-gloss) · [`.md`](https://quickrouter.ai/en/showcase/lip-gloss.md) | `gpt-image-2.6-sunburst` | USD 0.5883 in / USD 3.5298 out · 1M tokens |
| [Watermelon droplets macro](https://quickrouter.ai/en/showcase/melon-macro) · [`.md`](https://quickrouter.ai/en/showcase/melon-macro.md) | `gpt-image-2` | USD 0.5883 in / USD 3.5298 out · 1M tokens |

### [Audio Short Films & Camera Direction (24 Prompts)](cookbooks/02-audio-short-films.md)

| Case | Model | Public rate |
| --- | --- | --- |
| [Seedance 2.6 · A whispered warning](https://quickrouter.ai/en/showcase/seedance-rain) · [`.md`](https://quickrouter.ai/en/showcase/seedance-rain.md) | `doubao-seedance-2-6-261215` | USD 0.01105 / reference unit |
| [Kling 4.5 · First to last frame](https://quickrouter.ai/en/showcase/kling-letter) · [`.md`](https://quickrouter.ai/en/showcase/kling-letter.md) | `kling-video-v4.5-preview` | USD 0.0119 / reference unit |
| [4K HDR · Neon chase](https://quickrouter.ai/en/showcase/hdr-coupe) · [`.md`](https://quickrouter.ai/en/showcase/hdr-coupe.md) | `happywan-prime` | USD 0.01232 / second |
| [Kitchen close-up · Culinary spot](https://quickrouter.ai/en/showcase/kitchen-service) · [`.md`](https://quickrouter.ai/en/showcase/kitchen-service.md) | `doubao-seedance-2-5-260628` | USD 11.8235 / 1M tokens |
| [Backstage monologue and lamp hum](https://quickrouter.ai/en/showcase/backstage-mirror) · [`.md`](https://quickrouter.ai/en/showcase/backstage-mirror.md) | `wan3.0-video` | USD 0.0455 / second |
| [Cat baker and oven chime](https://quickrouter.ai/en/showcase/cat-baker) · [`.md`](https://quickrouter.ai/en/showcase/cat-baker.md) | `grok-1.5-video` | USD 0.485300498108 / reference unit |
| [Coastal tracking shot in the wind](https://quickrouter.ai/en/showcase/coast-tracking) · [`.md`](https://quickrouter.ai/en/showcase/coast-tracking.md) | `muse-video-2.0` | USD 0.044115 / second |
| [Mechs marching across the dunes](https://quickrouter.ai/en/showcase/desert-machines) · [`.md`](https://quickrouter.ai/en/showcase/desert-machines.md) | `doubao-seedance-2-6-flash-261215` | USD 0.01105 / reference unit |
| [Knight drawing steel in mist](https://quickrouter.ai/en/showcase/knight-mist) · [`.md`](https://quickrouter.ai/en/showcase/knight-mist.md) | `doubao-seedance-2-6-261215` | USD 0.01105 / reference unit |
| [Breakfast dialogue and birdsong](https://quickrouter.ai/en/showcase/garden-breakfast) · [`.md`](https://quickrouter.ai/en/showcase/garden-breakfast.md) | `kling-video-v4.5-preview` | USD 0.0119 / reference unit |
| [Pair skating turn and blade hiss](https://quickrouter.ai/en/showcase/ice-skating) · [`.md`](https://quickrouter.ai/en/showcase/ice-skating.md) | `happywan-prime` | USD 0.01232 / second |
| [Half orbit around a marble statue](https://quickrouter.ai/en/showcase/marble-orbit) · [`.md`](https://quickrouter.ai/en/showcase/marble-orbit.md) | `doubao-seedance-2-5-260628` | USD 11.8235 / 1M tokens |
| [Live band by the fountain](https://quickrouter.ai/en/showcase/fountain-band) · [`.md`](https://quickrouter.ai/en/showcase/fountain-band.md) | `wan3.0-video` | USD 0.0455 / second |
| [Sky lotus and wind chimes](https://quickrouter.ai/en/showcase/lotus-sky) · [`.md`](https://quickrouter.ai/en/showcase/lotus-sky.md) | `grok-1.5-video` | USD 0.485300498108 / reference unit |
| [Midnight villa time-lapse](https://quickrouter.ai/en/showcase/midnight-window) · [`.md`](https://quickrouter.ai/en/showcase/midnight-window.md) | `muse-video-2.0` | USD 0.044115 / second |
| [Stop-motion hedgehog tea party](https://quickrouter.ai/en/showcase/hedgehog-tea) · [`.md`](https://quickrouter.ai/en/showcase/hedgehog-tea.md) | `doubao-seedance-2-6-flash-261215` | USD 0.01105 / reference unit |
| [Painted night rotoscope](https://quickrouter.ai/en/showcase/painted-night) · [`.md`](https://quickrouter.ai/en/showcase/painted-night.md) | `doubao-seedance-2-6-261215` | USD 0.01105 / reference unit |
| [Rainforest hike documentary](https://quickrouter.ai/en/showcase/rain-trail) · [`.md`](https://quickrouter.ai/en/showcase/rain-trail.md) | `kling-video-v4.5-preview` | USD 0.0119 / reference unit |
| [Toy car transformation](https://quickrouter.ai/en/showcase/robot-fold) · [`.md`](https://quickrouter.ai/en/showcase/robot-fold.md) | `happywan-prime` | USD 0.01232 / second |
| [Aerial lantern city at dusk](https://quickrouter.ai/en/showcase/lantern-city) · [`.md`](https://quickrouter.ai/en/showcase/lantern-city.md) | `doubao-seedance-2-5-260628` | USD 11.8235 / 1M tokens |
| [Subway farewell and announcements](https://quickrouter.ai/en/showcase/subway-letter) · [`.md`](https://quickrouter.ai/en/showcase/subway-letter.md) | `wan3.0-video` | USD 0.0455 / second |
| [Dragon skimming the surf](https://quickrouter.ai/en/showcase/dragon-coast) · [`.md`](https://quickrouter.ai/en/showcase/dragon-coast.md) | `grok-1.5-video` | USD 0.485300498108 / reference unit |
| [Paper birds taking flight](https://quickrouter.ai/en/showcase/paper-flight) · [`.md`](https://quickrouter.ai/en/showcase/paper-flight.md) | `muse-video-2.0` | USD 0.044115 / second |
| [Ink warrior in a bamboo grove](https://quickrouter.ai/en/showcase/ink-bamboo) · [`.md`](https://quickrouter.ai/en/showcase/ink-bamboo.md) | `doubao-seedance-2-6-flash-261215` | USD 0.01105 / reference unit |

### [3D Browser & WebGL Games (24 Single-Shot Prompts)](cookbooks/03-3d-webgl-games.md)

| Case | Model | Public rate |
| --- | --- | --- |
| [Neon Drift](https://quickrouter.ai/en/showcase/neon-drift) · [`.md`](https://quickrouter.ai/en/showcase/neon-drift.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Merge Bakery](https://quickrouter.ai/en/showcase/merge-bakery) · [`.md`](https://quickrouter.ai/en/showcase/merge-bakery.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Screw Puzzle](https://quickrouter.ai/en/showcase/screw-puzzle) · [`.md`](https://quickrouter.ai/en/showcase/screw-puzzle.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Cats vs Dogs Siege](https://quickrouter.ai/en/showcase/cats-vs-dogs-td) · [`.md`](https://quickrouter.ai/en/showcase/cats-vs-dogs-td.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Voxel Space 3D](https://quickrouter.ai/en/showcase/voxel-space-3d) · [`.md`](https://quickrouter.ai/en/showcase/voxel-space-3d.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [Orbit](https://quickrouter.ai/en/showcase/orbit-sequencer) · [`.md`](https://quickrouter.ai/en/showcase/orbit-sequencer.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Star Fleet Assault](https://quickrouter.ai/en/showcase/star-fleet-war) · [`.md`](https://quickrouter.ai/en/showcase/star-fleet-war.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Wild Barbarian Arena](https://quickrouter.ai/en/showcase/crazy-barbarian-rogue) · [`.md`](https://quickrouter.ai/en/showcase/crazy-barbarian-rogue.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |
| [Air Hockey](https://quickrouter.ai/en/showcase/air-hockey-2pg) · [`.md`](https://quickrouter.ai/en/showcase/air-hockey-2pg.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [3D Physics Mahjong](https://quickrouter.ai/en/showcase/3d-mahjong) · [`.md`](https://quickrouter.ai/en/showcase/3d-mahjong.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Animal Tower](https://quickrouter.ai/en/showcase/animal-tower-stack) · [`.md`](https://quickrouter.ai/en/showcase/animal-tower-stack.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Laser Bounce](https://quickrouter.ai/en/showcase/ball-laser-bounce) · [`.md`](https://quickrouter.ai/en/showcase/ball-laser-bounce.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Bear Dash](https://quickrouter.ai/en/showcase/bear-dash-runner) · [`.md`](https://quickrouter.ai/en/showcase/bear-dash-runner.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [3D Billiards Pro](https://quickrouter.ai/en/showcase/billiards-3d-pro) · [`.md`](https://quickrouter.ai/en/showcase/billiards-3d-pro.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Bottle Fill Puzzle](https://quickrouter.ai/en/showcase/bottle-fill-puzzle) · [`.md`](https://quickrouter.ai/en/showcase/bottle-fill-puzzle.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Cargo Train Puzzle](https://quickrouter.ai/en/showcase/cargo-train-puzzle) · [`.md`](https://quickrouter.ai/en/showcase/cargo-train-puzzle.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |
| [Chinese Chess Solo](https://quickrouter.ai/en/showcase/chinese-chess-solo) · [`.md`](https://quickrouter.ai/en/showcase/chinese-chess-solo.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Neon Pinball](https://quickrouter.ai/en/showcase/space-pinball-neon) · [`.md`](https://quickrouter.ai/en/showcase/space-pinball-neon.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Ace Archer](https://quickrouter.ai/en/showcase/ace-archer-3d) · [`.md`](https://quickrouter.ai/en/showcase/ace-archer-3d.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Hex Bubble Dragon](https://quickrouter.ai/en/showcase/bubble-hex-dragon) · [`.md`](https://quickrouter.ai/en/showcase/bubble-hex-dragon.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Car Klotski 3D](https://quickrouter.ai/en/showcase/car-klotski-3d) · [`.md`](https://quickrouter.ai/en/showcase/car-klotski-3d.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [Beach Soccer](https://quickrouter.ai/en/showcase/beach-soccer-pro) · [`.md`](https://quickrouter.ai/en/showcase/beach-soccer-pro.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Arkanoid Blocks](https://quickrouter.ai/en/showcase/arkanoid-blocks) · [`.md`](https://quickrouter.ai/en/showcase/arkanoid-blocks.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Backpack Hero](https://quickrouter.ai/en/showcase/backpack-hero) · [`.md`](https://quickrouter.ai/en/showcase/backpack-hero.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |

### [60fps Motion Graphics & Interactive HTML PPTX (24 Prompts)](cookbooks/04-60fps-motion-pptx.md)

| Case | Model | Public rate |
| --- | --- | --- |
| [Liquid Gradient](https://quickrouter.ai/en/showcase/frame-liquid-bg-hero) · [`.md`](https://quickrouter.ai/en/showcase/frame-liquid-bg-hero.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Kinetic Captions](https://quickrouter.ai/en/showcase/frame-kinetic-type) · [`.md`](https://quickrouter.ai/en/showcase/frame-kinetic-type.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Minimal Logo Outro](https://quickrouter.ai/en/showcase/frame-logo-outro) · [`.md`](https://quickrouter.ai/en/showcase/frame-logo-outro.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Frame data rollup](https://quickrouter.ai/en/showcase/frame-data-rollup) · [`.md`](https://quickrouter.ai/en/showcase/frame-data-rollup.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Branching diagram](https://quickrouter.ai/en/showcase/frame-decision-tree) · [`.md`](https://quickrouter.ai/en/showcase/frame-decision-tree.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [Glitch Title](https://quickrouter.ai/en/showcase/frame-glitch-title) · [`.md`](https://quickrouter.ai/en/showcase/frame-glitch-title.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Cinema Bloom](https://quickrouter.ai/en/showcase/frame-light-leak-cinema) · [`.md`](https://quickrouter.ai/en/showcase/frame-light-leak-cinema.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Infinite Canvas](https://quickrouter.ai/en/showcase/frame-product-promo) · [`.md`](https://quickrouter.ai/en/showcase/frame-product-promo.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |
| [Swiss Interview](https://quickrouter.ai/en/showcase/frame-swiss-grid) · [`.md`](https://quickrouter.ai/en/showcase/frame-swiss-grid.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Blue Windows](https://quickrouter.ai/en/showcase/blue-window) · [`.md`](https://quickrouter.ai/en/showcase/blue-window.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Race Day](https://quickrouter.ai/en/showcase/circuit-race) · [`.md`](https://quickrouter.ai/en/showcase/circuit-race.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Four Screens](https://quickrouter.ai/en/showcase/four-phones) · [`.md`](https://quickrouter.ai/en/showcase/four-phones.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Lumina · Demo day](https://quickrouter.ai/en/showcase/html-ppt-pitch-deck) · [`.md`](https://quickrouter.ai/en/showcase/html-ppt-pitch-deck.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [Slide Canvas](https://quickrouter.ai/en/showcase/deck-open-slide-canvas) · [`.md`](https://quickrouter.ai/en/showcase/deck-open-slide-canvas.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Spiral Galaxy](https://quickrouter.ai/en/showcase/webgl-particle-galaxy) · [`.md`](https://quickrouter.ai/en/showcase/webgl-particle-galaxy.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [FlowAI · Team Hub](https://quickrouter.ai/en/showcase/flowai-live-dashboard-template) · [`.md`](https://quickrouter.ai/en/showcase/flowai-live-dashboard-template.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |
| [html ppt retro quarterly review](https://quickrouter.ai/en/showcase/html-ppt-retro-quarterly-review) · [`.md`](https://quickrouter.ai/en/showcase/html-ppt-retro-quarterly-review.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Developer Sessions](https://quickrouter.ai/en/showcase/html-ppt-tech-sharing) · [`.md`](https://quickrouter.ai/en/showcase/html-ppt-tech-sharing.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Hospitality training](https://quickrouter.ai/en/showcase/html-ppt-course-module) · [`.md`](https://quickrouter.ai/en/showcase/html-ppt-course-module.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Northwind · Finance](https://quickrouter.ai/en/showcase/finance-report) · [`.md`](https://quickrouter.ai/en/showcase/finance-report.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Repository Insights](https://quickrouter.ai/en/showcase/github-dashboard) · [`.md`](https://quickrouter.ai/en/showcase/github-dashboard.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [Velar · Coastal Architecture](https://quickrouter.ai/en/showcase/velar-luxury-real-estate) · [`.md`](https://quickrouter.ai/en/showcase/velar-luxury-real-estate.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Atlas · Device Showcase](https://quickrouter.ai/en/showcase/mockup-device-3d) · [`.md`](https://quickrouter.ai/en/showcase/mockup-device-3d.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Growth Squad](https://quickrouter.ai/en/showcase/kanban-board) · [`.md`](https://quickrouter.ai/en/showcase/kanban-board.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |

### [Production Coding Agent & Architecture Tasks (24 Prompts)](cookbooks/05-coding-agents.md)

| Case | Model | Public rate |
| --- | --- | --- |
| [Claude Code · Full-stack job board](https://quickrouter.ai/en/showcase/claude-task-board) · [`.md`](https://quickrouter.ai/en/showcase/claude-task-board.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Responses stream inspector](https://quickrouter.ai/en/showcase/responses-stream) · [`.md`](https://quickrouter.ai/en/showcase/responses-stream.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [MiniMax M4 · API change review](https://quickrouter.ai/en/showcase/api-contracts) · [`.md`](https://quickrouter.ai/en/showcase/api-contracts.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Concurrent cache tests](https://quickrouter.ai/en/showcase/cache-races) · [`.md`](https://quickrouter.ai/en/showcase/cache-races.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Multi-file import refactor](https://quickrouter.ai/en/showcase/refactor-imports) · [`.md`](https://quickrouter.ai/en/showcase/refactor-imports.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [MCP price tool server](https://quickrouter.ai/en/showcase/mcp-prices) · [`.md`](https://quickrouter.ai/en/showcase/mcp-prices.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [SQL lock contention](https://quickrouter.ai/en/showcase/sql-locks) · [`.md`](https://quickrouter.ai/en/showcase/sql-locks.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Playwright locator recovery](https://quickrouter.ai/en/showcase/playwright-repair) · [`.md`](https://quickrouter.ai/en/showcase/playwright-repair.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |
| [RAG chunks with citations](https://quickrouter.ai/en/showcase/rag-split) · [`.md`](https://quickrouter.ai/en/showcase/rag-split.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Next.js route authorization](https://quickrouter.ai/en/showcase/next-session) · [`.md`](https://quickrouter.ai/en/showcase/next-session.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Single-hop n8n fallback](https://quickrouter.ai/en/showcase/n8n-fallback) · [`.md`](https://quickrouter.ai/en/showcase/n8n-fallback.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Dify circuit breaker](https://quickrouter.ai/en/showcase/dify-breaker) · [`.md`](https://quickrouter.ai/en/showcase/dify-breaker.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Idempotent webhooks](https://quickrouter.ai/en/showcase/webhook-replay) · [`.md`](https://quickrouter.ai/en/showcase/webhook-replay.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [SSE cancellation](https://quickrouter.ai/en/showcase/sse-cancel) · [`.md`](https://quickrouter.ai/en/showcase/sse-cancel.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Queue retry backoff](https://quickrouter.ai/en/showcase/queue-backoff) · [`.md`](https://quickrouter.ai/en/showcase/queue-backoff.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Streaming CSV import](https://quickrouter.ai/en/showcase/csv-import) · [`.md`](https://quickrouter.ai/en/showcase/csv-import.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |
| [Distributed request tracing](https://quickrouter.ai/en/showcase/ops-traces) · [`.md`](https://quickrouter.ai/en/showcase/ops-traces.md) | `claude-opus-5-6` | USD 1.41176 in / USD 7.0588 out · 1M tokens |
| [Container readiness](https://quickrouter.ai/en/showcase/docker-health) · [`.md`](https://quickrouter.ai/en/showcase/docker-health.md) | `gpt-6.3-astra` | USD 0.58832 in / USD 2.9416 out · 1M tokens |
| [Context budgeting](https://quickrouter.ai/en/showcase/token-budget) · [`.md`](https://quickrouter.ai/en/showcase/token-budget.md) | `gemini-4-neon` | USD 0.86166 in / USD 4.3083 out · 1M tokens |
| [Hybrid search reranking](https://quickrouter.ai/en/showcase/search-rerank) · [`.md`](https://quickrouter.ai/en/showcase/search-rerank.md) | `deepseek-v4-pro` | USD 0.792 in / USD 2.376 out · 1M tokens |
| [Locale placeholder audit](https://quickrouter.ai/en/showcase/i18n-check) · [`.md`](https://quickrouter.ai/en/showcase/i18n-check.md) | `claude-sonnet-5-5` | USD 0.35296 in / USD 1.7648 out · 1M tokens |
| [Composite cursor paging](https://quickrouter.ai/en/showcase/db-page) · [`.md`](https://quickrouter.ai/en/showcase/db-page.md) | `gemini-4-hydrogen` | USD 0.43083 in / USD 2.15415 out · 1M tokens |
| [Resumable upload checks](https://quickrouter.ai/en/showcase/blob-upload) · [`.md`](https://quickrouter.ai/en/showcase/blob-upload.md) | `MiniMax-M4` | USD 0.48 in / USD 1.86 out · 1M tokens |
| [Subtitle timeline fusion](https://quickrouter.ai/en/showcase/audio-stt) · [`.md`](https://quickrouter.ai/en/showcase/audio-stt.md) | `qwen4-max` | USD 1.5 in / USD 4.5 out · 1M tokens |

---

## License

MIT © [QuickRouter.AI](https://quickrouter.ai/en)
