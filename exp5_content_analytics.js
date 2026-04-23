// Experiment 5: Content-Based Social Media Analytics
// Topic, Trend, Sentiment/Opinion Analysis
// npm install natural

const natural = require("natural");
const fs      = require("fs");

const posts = JSON.parse(fs.readFileSync("collected_data.json"));
const texts = posts.map(p => p.text);

// --- Sentiment Analysis ---
const Analyzer = natural.SentimentAnalyzer;
const stemmer  = natural.PorterStemmer;
const analyzer = new Analyzer("English", stemmer, "afinn");
const tokenizer = new natural.WordTokenizer();

console.log("=== Sentiment Analysis (first 5 posts) ===");
texts.slice(0, 5).forEach((text, i) => {
  const tokens = tokenizer.tokenize(text);
  const score  = analyzer.getSentiment(tokens);
  const label  = score > 0 ? "Positive" : score < 0 ? "Negative" : "Neutral";
  console.log(`Post ${i+1}: [${label}] score=${score.toFixed(2)} | ${text.slice(0,60)}...`);
});

// --- Topic / Keyword Extraction (TF-IDF) ---
const TfIdf = natural.TfIdf;
const tfidf = new TfIdf();
texts.forEach(t => tfidf.addDocument(t));

console.log("\n=== Top Topics (TF-IDF, doc 0) ===");
tfidf.listTerms(0).slice(0, 5).forEach(t =>
  console.log(`  ${t.term}: ${t.tfidf.toFixed(3)}`)
);

// --- Trend Detection (most used tags) ---
const tags  = posts.flatMap(p => p.tags);
const freq  = tags.reduce((a,t)=>(a[t]=(a[t]||0)+1,a),{});
const trends = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,5);
console.log("\n=== Trending Topics (by tag frequency) ===");
trends.forEach(([tag,cnt]) => console.log(`  #${tag}: ${cnt}`));
