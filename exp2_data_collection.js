// Experiment 2: Data Collection – Scraping, Crawling, Parsing
// npm install axios cheerio

const axios   = require("axios");
const cheerio = require("cheerio");
const fs      = require("fs");

async function scrape() {
  const { data } = await axios.get("https://quotes.toscrape.com/");
  const $     = cheerio.load(data);
  const posts = [];

  $(".quote").each((_, el) => {
    posts.push({
      text:   $(el).find(".text").text().trim(),
      author: $(el).find(".author").text().trim(),
      tags:   $(el).find(".tag").map((_, t) => $(t).text()).get(),
    });
  });

  console.log(`Scraped ${posts.length} posts\n`);
  posts.slice(0, 3).forEach(p =>
    console.log(`Author: ${p.author}\nText: ${p.text.slice(0,80)}...\nTags: ${p.tags}\n`)
  );

  fs.writeFileSync("collected_data.json", JSON.stringify(posts, null, 2));

  const csv = ["text,author,tags", ...posts.map(p =>
    `"${p.text}","${p.author}","${p.tags.join("|")}"`
  )].join("\n");
  fs.writeFileSync("collected_data.csv", csv);

  console.log("Saved: collected_data.json & collected_data.csv");
}

scrape();
