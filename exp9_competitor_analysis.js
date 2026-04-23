// Experiment 9: Competitor Analysis using Social Media Data

const fs = require("fs");
const posts = JSON.parse(fs.readFileSync("collected_data.json"));

// Simulate two "brands" by splitting authors into two groups
const authors  = [...new Set(posts.map(p => p.author))];
const half     = Math.ceil(authors.length / 2);
const brandA   = new Set(authors.slice(0, half));
const brandB   = new Set(authors.slice(half));

function analyze(brandSet, name) {
  const bp   = posts.filter(p => brandSet.has(p.author));
  const tags  = bp.flatMap(p => p.tags);
  const freq  = tags.reduce((a,t)=>(a[t]=(a[t]||0)+1,a),{});
  const topTag= Object.entries(freq).sort((a,b)=>b[1]-a[1])[0];
  const avgWords = (bp.reduce((s,p)=>s+p.text.split(" ").length,0)/bp.length||0).toFixed(1);
  return { name, posts: bp.length, uniqueTags: new Set(tags).size, topTag, avgWords };
}

const a = analyze(brandA, "Brand A");
const b = analyze(brandB, "Brand B");

console.log("=== Competitor Analysis ===\n");
[a, b].forEach(r => {
  console.log(`📌 ${r.name}`);
  console.log(`   Posts: ${r.posts} | Unique Tags: ${r.uniqueTags}`);
  console.log(`   Avg Post Length: ${r.avgWords} words`);
  console.log(`   Top Tag: #${r.topTag?.[0]} (${r.topTag?.[1]} uses)\n`);
});

console.log("=== Winner ===");
const winner = a.posts >= b.posts ? a.name : b.name;
console.log(`${winner} has more engagement (more posts).`);

const tagWinner = a.uniqueTags >= b.uniqueTags ? a.name : b.name;
console.log(`${tagWinner} has broader topic coverage (more unique tags).`);
