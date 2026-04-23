// Experiment 7: Real-Time Dashboard & Reporting Tool
// npm install express

const express = require("express");
const fs      = require("fs");
const app     = express();

function getStats() {
  const posts   = JSON.parse(fs.readFileSync("collected_data.json"));
  const tags    = posts.flatMap(p => p.tags);
  const authors = posts.map(p => p.author);
  const freq    = arr => arr.reduce((a,v)=>(a[v]=(a[v]||0)+1,a),{});
  const top     = (obj,n) => Object.entries(freq(obj)).sort((a,b)=>b[1]-a[1]).slice(0,n);
  return {
    totalPosts:    posts.length,
    uniqueAuthors: new Set(authors).size,
    topTags:       top(tags, 5),
    topAuthors:    top(authors, 5),
    latest:        posts.slice(-3).map(p => ({ author: p.author, text: p.text.slice(0,80) })),
  };
}

app.get("/", (req, res) => {
  const s = getStats();
  res.send(`<!DOCTYPE html><html><head><title>SMA Dashboard</title>
  <style>body{font-family:sans-serif;padding:20px;background:#111;color:#eee}
  h1{color:#0cf}table{width:100%;border-collapse:collapse}
  td,th{border:1px solid #333;padding:8px}th{background:#222}</style></head>
  <body><h1>📊 Social Media Analytics Dashboard</h1>
  <p>Total Posts: <b>${s.totalPosts}</b> | Unique Authors: <b>${s.uniqueAuthors}</b></p>
  <h2>Top Tags</h2><table><tr><th>Tag</th><th>Count</th></tr>
  ${s.topTags.map(([t,c])=>`<tr><td>#${t}</td><td>${c}</td></tr>`).join("")}
  </table><h2>Top Authors</h2><table><tr><th>Author</th><th>Posts</th></tr>
  ${s.topAuthors.map(([a,c])=>`<tr><td>${a}</td><td>${c}</td></tr>`).join("")}
  </table><h2>Latest Posts</h2>
  ${s.latest.map(p=>`<p><b>${p.author}</b>: ${p.text}...</p>`).join("")}
  </body></html>`);
});

app.get("/api/stats", (req, res) => res.json(getStats()));

app.listen(3000, () => console.log("Dashboard running at http://localhost:3000"));
