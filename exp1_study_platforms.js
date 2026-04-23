// Experiment 1: Study Social Media Platforms & Analytics Tools

const platforms = {
  Facebook: { users: "3B+",   content: "Text, Images, Video",    tool: "Facebook Insights" },
  Twitter:  { users: "550M+", content: "Tweets, Hashtags",       tool: "Twitter Analytics" },
  YouTube:  { users: "2.7B+", content: "Video",                  tool: "YouTube Studio"    },
  LinkedIn: { users: "950M+", content: "Professional posts",     tool: "LinkedIn Analytics"},
};

const tools = {
  "Google Analytics": "Website traffic, social referrals, user behaviour",
  "Netlytic":         "Social network analysis, text & sentiment analysis",
  "Facebook Insights":"Post reach, engagement, page likes, demographics",
};

const metrics = {
  "Page Level":   ["Impressions", "Reach", "Engagement Rate"],
  "Post Level":   ["Likes", "Shares", "Comments", "CTR"],
  "Member Level": ["Follower Growth", "Profile Views", "Mentions"],
};

console.log("=== Social Media Platforms ===");
Object.entries(platforms).forEach(([p, v]) =>
  console.log(`${p}: Users=${v.users}, Tool=${v.tool}`)
);

console.log("\n=== Analytics Tools ===");
Object.entries(tools).forEach(([t, d]) => console.log(`${t}: ${d}`));

console.log("\n=== Engagement Metrics ===");
Object.entries(metrics).forEach(([level, m]) =>
  console.log(`${level}: ${m.join(", ")}`)
);

// Refs: https://marketingplatform.google.com/about/analytics/  |  https://netlytic.org/
