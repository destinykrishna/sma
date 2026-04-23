// Experiment 8: Creative Content Generation for Social Media Promotion

const fs = require("fs");

const posts = JSON.parse(fs.readFileSync("collected_data.json"));
const tags  = posts.flatMap(p => p.tags);
const freq  = tags.reduce((a,t)=>(a[t]=(a[t]||0)+1,a),{});
const topTags = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([t])=>t);

const emojis    = { love:"❤️", humor:"😂", life:"✨", books:"📚", truth:"💡", default:"🔥" };
const cta       = ["🔁 Share this!", "💬 Comment below!", "👍 Like if you agree!", "📌 Save for later!"];
const formats   = ["Story", "Reel", "Carousel Post", "Poll", "Infographic"];

function createPost(tag) {
  const emoji  = emojis[tag] || emojis.default;
  const sample = posts.find(p => p.tags.includes(tag));
  const quote  = sample ? sample.text.slice(0, 100) : `Explore more about #${tag}`;
  const ctaMsg = cta[Math.floor(Math.random() * cta.length)];
  const fmt    = formats[Math.floor(Math.random() * formats.length)];
  return `\n📣 [${fmt}] ${emoji}\n"${quote}..."\n#${tag} ${topTags.map(t=>`#${t}`).join(" ")}\n${ctaMsg}`;
}

console.log("=== 🎨 Creative Social Media Content ===");
topTags.forEach(tag => console.log(createPost(tag)));

// Save as content plan
const plan = topTags.map(tag => ({ tag, content: createPost(tag) }));
fs.writeFileSync("content_plan.json", JSON.stringify(plan, null, 2));
console.log("\nContent plan saved to content_plan.json");
