import { writeFileSync } from "node:fs";
const user = "sudenurSekerci";
const token = process.env.GITHUB_TOKEN;
const h = { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
const get = async (u) => (await fetch(`https://api.github.com${u}`, { headers: h })).json();
const u = await get(`/users/${user}`);
const c = await get(`/search/commits?q=author:${user}&per_page=1`);
const demos = 2; // live demos: BioSync, HobbyBuddy.AI
const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n));
const items = [[u.public_repos ?? "–", "REPOS"], [demos, "LIVE DEMOS"], [c.total_count != null ? fmt(c.total_count) : "–", "COMMITS"]];
import { readFileSync } from "node:fs";
let svg = readFileSync("assets/panel.svg", "utf8");
const set = (id, v) => { svg = svg.replace(new RegExp(`(<text id="n-${id}"[^>]*>)[^<]*(</text>)`), `$1${v}$2`); };
set("repos", items[0][0]); set("demos", items[1][0]); set("commits", items[2][0]);
writeFileSync("assets/panel.svg", svg);
console.log(items);
