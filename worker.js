const FACT_FILES = {
  general: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/general.json",
  breeds: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/breeds.json",
  famous: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/famous.json",
  racing: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/racing.json",
  health: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/health.json",
  history: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/history.json",
  funny: "https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/funny.json"
};

const RARITY_LABELS = {
  common: "🐴 COMMON",
  uncommon: "🐎 UNCOMMON",
  rare: "⭐ RARE",
  epic: "💎 EPIC",
  legendary: "👑 LEGENDARY"
};

const RANDOM_CATEGORY_WEIGHTS = [
  ["general", 40],
  ["breeds", 18],
  ["health", 12],
  ["racing", 10],
  ["history", 8],
  ["funny", 8],
  ["famous", 4]
];

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function pickWeighted(weightedItems) {
  const total = weightedItems.reduce((sum, item) => sum + item[1], 0);
  let roll = Math.random() * total;
  for (const [item, weight] of weightedItems) {
    roll -= weight;
    if (roll <= 0) return item;
  }
  return weightedItems[0][0];
}

async function loadFacts(category) {
  const response = await fetch(FACT_FILES[category], {
    cf: { cacheTtl: 60, cacheEverything: true }
  });
  if (!response.ok) throw new Error(`Could not load ${category}`);
  return await response.json();
}

function formatFact(fact, options = {}) {
  const showId = options.showId === true;
  const rarity = RARITY_LABELS[fact.rarity] || "🐴 HORSE FACT";
  const idPart = showId ? ` [${fact.id}]` : "";
  return `${rarity}${idPart}: ${fact.text}`;
}

export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const path = url.pathname.replace(/^\//, "").toLowerCase() || "random";
      const showId = url.searchParams.get("id") === "true";

      if (path === "help") {
        return new Response("Horse fact API endpoints: /random, /general, /breeds, /famous, /racing, /health, /history, /funny, /legendary, /epic, /rare, /docs", { headers: { "content-type": "text/plain;charset=UTF-8" } });
      }

      if (path === "random") {
        const category = pickWeighted(RANDOM_CATEGORY_WEIGHTS);
        const facts = await loadFacts(category);
        return new Response(formatFact(pickRandom(facts), { showId }), { headers: { "content-type": "text/plain;charset=UTF-8", "cache-control": "no-store" } });
      }

      if (["legendary", "epic", "rare", "uncommon", "common"].includes(path)) {
        const all = [];
        for (const category of Object.keys(FACT_FILES)) {
          const facts = await loadFacts(category);
          all.push(...facts.filter(f => f.rarity === path));
        }
        if (!all.length) return new Response(`No ${path} facts found.`, { status: 404 });
        return new Response(formatFact(pickRandom(all), { showId }), { headers: { "content-type": "text/plain;charset=UTF-8", "cache-control": "no-store" } });
      }

      if (path === "docs" || path === "blackbeauty") {
        const facts = await loadFacts("famous");
        const docsFacts = facts.filter(f => f.text.toLowerCase().includes("docs keepin time") || f.text.toLowerCase().includes("black beauty"));
        return new Response(formatFact(pickRandom(docsFacts.length ? docsFacts : facts), { showId }), { headers: { "content-type": "text/plain;charset=UTF-8", "cache-control": "no-store" } });
      }

      if (FACT_FILES[path]) {
        const facts = await loadFacts(path);
        return new Response(formatFact(pickRandom(facts), { showId }), { headers: { "content-type": "text/plain;charset=UTF-8", "cache-control": "no-store" } });
      }

      return new Response("🐴 Unknown category. Try /random, /breeds, /famous, /racing, /health, /history, /funny, /legendary, or /docs", { status: 404, headers: { "content-type": "text/plain;charset=UTF-8" } });
    } catch (error) {
      return new Response("🐴 The horse fact stable is temporarily closed. Try again in a moment!", { status: 500, headers: { "content-type": "text/plain;charset=UTF-8" } });
    }
  }
};
