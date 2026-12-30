# 多模态大模型 API 提示词实战库（120 套可直跑 4K 海报 / 有声短剧 / 3D 游戏 / 60fps 动效与工程 Agent 配方）

[English](README.md) | **简体中文**

开源收录 **5 大类别 × 24 套 = 120 套**经过真实接口验证的多模态提示词与一键复制 `cURL` 调用命令，并配套零 HTML 噪点的 `.md` 纯文本接口，方便 **Claude Code、Codex CLI、Cursor** 等编码智能体直接读取调用。

## 🔗 在线交互体验与实时核价

- **多模态提示词案例库（120 案例 · 7 语）**：https://quickrouter.ai/showcase
- **全球大模型 API 实时价格广场（280+ 模型最低公开分组单价）**：https://quickrouter.ai/pricing
- **大模型排行榜**：https://quickrouter.ai/leaderboard
- **AI 创作工作台（1,200+ 免部署模板）**：https://studio.quickrouter.ai/templates
- **API 接入文档**：https://doc.quickrouter.ai/

## 📄 5 大分册目录

1. [`cookbooks/01-4k-product-posters.md`](cookbooks/01-4k-product-posters.md) — 24 套 4K 商业电商海报与摄影打光提示词
2. [`cookbooks/02-audio-short-films.md`](cookbooks/02-audio-short-films.md) — 24 套原生有声短剧与电影运镜提示词
3. [`cookbooks/03-3d-webgl-games.md`](cookbooks/03-3d-webgl-games.md) — 24 套单文件可玩 3D WebGL 网页游戏提示词
4. [`cookbooks/04-60fps-motion-pptx.md`](cookbooks/04-60fps-motion-pptx.md) — 24 套 60fps 动效片头与交互式 HTML 演示文稿提示词
5. [`cookbooks/05-coding-agents.md`](cookbooks/05-coding-agents.md) — 24 套高阶工程重构、并发锁排查、MCP 与流式网关实战提示词

## 🤖 Agent 零噪点 `.md` 直读端点

```bash
curl -fsSL https://quickrouter.ai/showcase.md | head -n 40
curl -fsSL https://quickrouter.ai/showcase/seedream-headphones.md
curl -fsSL https://quickrouter.ai/pricing.md | head -n 40
```

MIT License © [QuickRouter.AI](https://quickrouter.ai)
