#!/usr/bin/env node
const BASE = "https://quickrouter.ai";
const [cmd = "help", arg = ""] = process.argv.slice(2);

async function main() {
  if (cmd === "list" || cmd === "search") {
    const res = await fetch(`${BASE}/showcase.md`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const lines = text.split("\n").filter((l) => l.startsWith("| ["));
    const q = arg.toLowerCase();
    const matched = q ? lines.filter((l) => l.toLowerCase().includes(q)) : lines;
    console.log(`Matched ${matched.length} multimodal recipes:\n`);
    for (const line of matched) console.log(line);
    return;
  }
  if (cmd === "get" && arg) {
    const slug = arg.replace(/\.md$/, "");
    const res = await fetch(`${BASE}/en/showcase/${encodeURIComponent(slug)}.md`);
    if (!res.ok) throw new Error(`Recipe '${slug}' not found (HTTP ${res.status})`);
    console.log(await res.text());
    return;
  }
  console.log("Usage:\n  node bin/cookbook.mjs list [keyword]\n  node bin/cookbook.mjs get <slug>");
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
