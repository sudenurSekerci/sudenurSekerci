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
const F = `font-family="'Segoe UI',-apple-system,Helvetica,Arial,sans-serif"`;
const text = items.map(([n, l], i) => { const x = 138 + i * 277; return `<text x="${x}" y="58" text-anchor="middle" font-size="38" font-weight="700" fill="#a78bfa" ${F}>${n}</text><text x="${x}" y="80" text-anchor="middle" font-size="11" letter-spacing="2" fill="#7b8197" ${F}>${l}</text>`; }).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="830" height="100" viewBox="0 0 830 100"><defs><clipPath id="c"><rect width="830" height="100" rx="18"/></clipPath><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter></defs><style>@keyframes d1{0%{transform:translate(0,0) scale(1)}25%{transform:translate(70px,-16px) scale(1.18)}50%{transform:translate(130px,8px) scale(.88)}75%{transform:translate(50px,20px) scale(1.1)}100%{transform:translate(0,0) scale(1)}}.d1{transform-box:fill-box;transform-origin:center;animation:d1 24s ease-in-out infinite}</style><rect width="830" height="100" rx="18" fill="#0b0d14"/><g clip-path="url(#c)"><ellipse class="d1" cx="415" cy="100" rx="200" ry="40" fill="#4338ca" opacity=".4" filter="url(#b)"/>${text}</g><rect x=".5" y=".5" width="829" height="99" rx="18" fill="none" stroke="#1b2030"/></svg>`;
writeFileSync("assets/stats.svg", svg);
console.log(items);
