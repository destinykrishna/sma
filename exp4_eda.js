// Experiment 4: Exploratory Data Analysis (EDA) of Social Media Data

const fs = require("fs");

const posts   = JSON.parse(fs.readFileSync("collected_data.json"));
const texts   = posts.map(p => p.text);
const tags    = posts.flatMap(p => p.tags);
const authors = posts.map(p => p.author);

const freq = arr => arr.reduce((acc, v) => (acc[v] = (acc[v]||0)+1, acc), {});
const top  = (obj, n) => Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0,n);

console.log("=== EDA Summary ===");
console.log(`Total Posts    : ${posts.length}`);
console.log(`Unique Authors : ${new Set(authors).size}`);
console.log(`Unique Tags    : ${new Set(tags).size}`);
const avgLen = texts.reduce((s,t) => s + t.split(" ").length, 0) / texts.length;
console.log(`Avg Post Length: ${avgLen.toFixed(1)} words`);

console.log("\nTop 5 Tags:");
top(freq(tags), 5).forEach(([t,c]) => console.log(`  ${t}: ${c}`));

console.log("\nTop 5 Authors:");
top(freq(authors), 5).forEach(([a,c]) => console.log(`  ${a}: ${c}`));

const stopWords = new Set(["that","this","with","from","have","been","they","their","what","will"]);
const words = texts.join(" ").toLowerCase().match(/\b[a-z]{4,}\b/g)
              .filter(w => !stopWords.has(w));
console.log("\nTop 10 Words:");
top(freq(words), 10).forEach(([w,c]) => console.log(`  ${w}: ${c}`));
