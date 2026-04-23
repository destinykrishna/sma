// Experiment 6: Structure-Based Social Media Analytics
// Community Detection & Influence Analysis

const fs = require("fs");
const posts = JSON.parse(fs.readFileSync("collected_data.json"));

// --- Build Author-Tag Graph ---
const graph = {};  // author -> Set of tags
posts.forEach(({ author, tags }) => {
  if (!graph[author]) graph[author] = new Set();
  tags.forEach(t => graph[author].add(t));
});

// --- Community Detection (shared tag overlap = same community) ---
const authors = Object.keys(graph);
const communities = {};
authors.forEach(a => {
  const key = [...graph[a]].sort().join("|");
  if (!communities[key]) communities[key] = [];
  communities[key].push(a);
});

console.log("=== Communities (authors sharing same tags) ===");
Object.entries(communities).slice(0, 5).forEach(([tags, members], i) =>
  console.log(`Community ${i+1}: [${tags}] → ${members.join(", ")}`)
);

// --- Influence Analysis (degree = number of unique tags used) ---
const influence = authors
  .map(a => ({ author: a, degree: graph[a].size }))
  .sort((a, b) => b.degree - a.degree);

console.log("\n=== Top Influencers (by tag diversity) ===");
influence.slice(0, 5).forEach((n, i) =>
  console.log(`  ${i+1}. ${n.author} — degree: ${n.degree}`)
);

// --- Co-authorship (authors sharing ≥2 tags) ---
console.log("\n=== Co-Author Connections (shared ≥2 tags) ===");
for (let i = 0; i < authors.length; i++) {
  for (let j = i+1; j < authors.length; j++) {
    const shared = [...graph[authors[i]]].filter(t => graph[authors[j]].has(t));
    if (shared.length >= 2)
      console.log(`  ${authors[i]} ↔ ${authors[j]}: [${shared.join(", ")}]`);
  }
}
