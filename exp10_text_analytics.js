// Experiment 10: Social Media Text Analytics for Product/Service Improvement
// Analyze customer reviews/comments using NLP
// npm install natural

const natural   = require("natural");
const fs        = require("fs");

const posts     = JSON.parse(fs.readFileSync("collected_data.json"));
const tokenizer = new natural.WordTokenizer();
const stemmer   = natural.PorterStemmer;
const Analyzer  = natural.SentimentAnalyzer;
const analyzer  = new Analyzer("English", stemmer, "afinn");
const TfIdf     = natural.TfIdf;

// --- Sentiment Breakdown ---
let pos = 0, neg = 0, neu = 0;
const results = posts.map(p => {
  const tokens = tokenizer.tokenize(p.text);
  const score  = analyzer.getSentiment(tokens);
  const label  = score > 0 ? (pos++, "Positive") : score < 0 ? (neg++, "Negative") : (neu++, "Neutral");
  return { ...p, score, label };
});

console.log("=== Review Sentiment Summary ===");
console.log(`Positive: ${pos} | Negative: ${neg} | Neutral: ${neu}`);

// --- Key Complaint Terms (from Negative reviews) ---
const negTexts = results.filter(r => r.label === "Negative").map(r => r.text);
const tfidf    = new TfIdf();
negTexts.forEach(t => tfidf.addDocument(t));

console.log("\n=== Top Complaint Keywords ===");
if (negTexts.length > 0) {
  tfidf.listTerms(0).slice(0, 8).forEach(t =>
    console.log(`  "${t.term}" — score: ${t.tfidf.toFixed(3)}`)
  );
} else {
  console.log("  No negative reviews found.");
}

// --- Improvement Suggestions ---
console.log("\n=== Product Improvement Suggestions ===");
const suggestions = {
  Positive: "Highlight these features in marketing campaigns.",
  Negative: "Investigate and resolve these recurring complaints.",
  Neutral:  "Engage these users with targeted content to boost loyalty.",
};
Object.entries(suggestions).forEach(([s, tip]) =>
  console.log(`  [${s}] → ${tip}`)
);

// --- Save Report ---
fs.writeFileSync("review_analysis.json", JSON.stringify(
  { summary: { pos, neg, neu }, results: results.map(({text,author,label,score})=>({text,author,label,score})) },
  null, 2
));
console.log("\nReport saved to review_analysis.json");
