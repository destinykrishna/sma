// Experiment 3: Data Cleaning and Storage (MongoDB)
// npm install mongodb

const { MongoClient } = require("mongodb");
const fs = require("fs");

const URI = "mongodb://localhost:27017";

function clean(text) {
  return text.replace(/[^\w\s]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

async function run() {
  const posts = JSON.parse(fs.readFileSync("collected_data.json"));

  const cleaned = posts
    .filter(p => p.text.length >= 10)
    .map(p => ({
      text:   clean(p.text),
      author: p.author.trim().toLowerCase(),
      tags:   p.tags.map(t => t.toLowerCase()),
    }));

  console.log(`Original: ${posts.length} | Cleaned: ${cleaned.length}`);

  const client = new MongoClient(URI);
  await client.connect();
  const col = client.db("social_media_db").collection("posts");
  await col.drop().catch(() => {});
  await col.insertMany(cleaned);
  console.log(`Inserted ${await col.countDocuments()} docs into MongoDB`);

  const sample = await col.find({ tags: "love" }, { projection: { _id:0, author:1, text:1 } }).limit(2).toArray();
  console.log("Sample (tag=love):", sample);

  await client.close();
}

run();
