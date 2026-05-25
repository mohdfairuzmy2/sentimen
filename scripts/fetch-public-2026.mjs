import { writeFile } from "node:fs/promises";

const START_DATE = "2026-01-01";
const END_DATE = "2026-05-25";
const OUTPUT_FILE = new URL("../src/publicData2026.ts", import.meta.url);

const topics = [
  {
    issue: "Harga barang dan kos sara hidup",
    query: '("harga barang" OR "kos sara hidup" OR "cost of living") (Malaysia OR Malaysian)',
  },
  {
    issue: "Subsidi bersasar",
    query: '("subsidi bersasar" OR subsidy OR subsidies) (Malaysia OR Malaysian)',
  },
  {
    issue: "Banjir dan bantuan bencana",
    query: "(banjir OR flood OR floods) (Malaysia OR Malaysian)",
  },
  {
    issue: "Deepfake dan maklumat palsu",
    query: '(deepfake OR "fake news" OR misinformation OR disinformation) (Malaysia OR Malaysian)',
  },
  {
    issue: "AI dan pekerjaan",
    query: '("artificial intelligence" OR AI OR kecerdasan) (Malaysia OR Malaysian)',
  },
  {
    issue: "Perkhidmatan awam digital",
    query: '("digital government" OR GovTech OR "public service" OR "perkhidmatan awam") (Malaysia OR Malaysian)',
  },
];

const positiveWords = [
  "baik",
  "berjaya",
  "puas",
  "positif",
  "meningkat",
  "bantu",
  "bantuan",
  "selamat",
  "pulih",
  "cekap",
  "mudah",
  "good",
  "improve",
  "improved",
  "success",
  "support",
  "relief",
  "safe",
  "growth",
];

const negativeWords = [
  "marah",
  "kritik",
  "gagal",
  "banjir",
  "krisis",
  "risiko",
  "palsu",
  "scam",
  "deepfake",
  "mahal",
  "naik",
  "bimbang",
  "takut",
  "buruk",
  "protest",
  "crisis",
  "risk",
  "fake",
  "fraud",
  "flood",
  "anger",
  "concern",
  "concerns",
  "expensive",
  "attack",
];

function toGdeltDate(date) {
  return date.toISOString().slice(0, 10).replaceAll("-", "") + "000000";
}

function addDays(date, days) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function getDateRange(start, end) {
  const dates = [];
  let cursor = new Date(`${start}T00:00:00.000Z`);
  const finalDate = new Date(`${end}T00:00:00.000Z`);

  while (cursor <= finalDate) {
    dates.push(formatDate(cursor));
    cursor = addDays(cursor, 1);
  }

  return dates;
}

function getWindows(start, end, windowSize = 14) {
  const windows = [];
  let cursor = new Date(`${start}T00:00:00.000Z`);
  const finalDate = new Date(`${end}T23:59:59.000Z`);

  while (cursor <= finalDate) {
    const windowEnd = addDays(cursor, windowSize - 1);
    const cappedEnd = windowEnd > finalDate ? finalDate : windowEnd;
    cappedEnd.setUTCHours(23, 59, 59, 0);
    windows.push([new Date(cursor), new Date(cappedEnd)]);
    cursor = addDays(cappedEnd, 1);
    cursor.setUTCHours(0, 0, 0, 0);
  }

  return windows;
}

function scoreSentiment(text) {
  const normalized = text.toLowerCase();
  const positive = positiveWords.filter((word) => normalized.includes(word)).length;
  const negative = negativeWords.filter((word) => normalized.includes(word)).length;

  if (positive > negative) return "positive";
  if (negative > positive) return "negative";
  return "neutral";
}

function riskFromSignals(totalSignals, negativeShare) {
  if (totalSignals >= 12 && negativeShare >= 45) return "Tinggi";
  if (totalSignals >= 6 && negativeShare >= 35) return "Sederhana";
  return "Rendah";
}

function moodIndex(positiveShare, negativeShare) {
  return Math.max(20, Math.min(85, Math.round(50 + positiveShare * 0.45 - negativeShare * 0.55)));
}

async function fetchGdelt(topic, startDate, endDate) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  const url = new URL("https://api.gdeltproject.org/api/v2/doc/doc");
  url.searchParams.set("query", topic.query);
  url.searchParams.set("mode", "artlist");
  url.searchParams.set("format", "json");
  url.searchParams.set("maxrecords", "250");
  url.searchParams.set("sort", "datedesc");
  url.searchParams.set("startdatetime", toGdeltDate(startDate));
  url.searchParams.set("enddatetime", toGdeltDate(endDate).replace("000000", "235959"));

  try {
    const response = await fetch(url, {
      headers: {
        "user-agent": "MyAISafe-Insight/0.1 public-data-demo",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`GDELT ${response.status} for ${topic.issue}`);
    }

    const payload = await response.json();
    return (payload.articles ?? []).map((article) => ({
      issue: topic.issue,
      title: article.title ?? "",
      url: article.url ?? "",
      sourceCountry: article.sourceCountry ?? "",
      source: article.domain ?? article.sourceCommonName ?? "Unknown",
      date: (article.seendate ?? "")
        .slice(0, 8)
        .replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3"),
      language: article.language ?? "",
    }));
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const windows = getWindows(START_DATE, END_DATE);
  const articleMap = new Map();
  const errors = [];

  for (const topic of topics) {
    for (const [start, end] of windows) {
      try {
        const articles = await fetchGdelt(topic, start, end);

        for (const article of articles) {
          if (!article.date || !article.title || !article.url) continue;
          articleMap.set(`${article.issue}:${article.url}`, article);
        }
      } catch (error) {
        errors.push(`${topic.issue}: ${error.message}`);
      }

      console.log(`${topic.issue}: ${formatDate(start)} to ${formatDate(end)} complete`);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  }

  const articles = [...articleMap.values()];
  const dates = getDateRange(START_DATE, END_DATE);
  const daily = dates.map((date) => {
    const records = articles.filter((article) => article.date === date);
    const countsByIssue = records.reduce((counts, article) => {
      counts[article.issue] = (counts[article.issue] ?? 0) + 1;
      return counts;
    }, {});
    const topIssue =
      Object.entries(countsByIssue).sort(([, a], [, b]) => b - a)[0]?.[0] ?? "Tiada data awam";
    const sentimentCounts = records.reduce(
      (counts, article) => {
        counts[scoreSentiment(article.title)] += 1;
        return counts;
      },
      { positive: 0, neutral: 0, negative: 0 },
    );
    const total = records.length;
    const positive = total ? Math.round((sentimentCounts.positive / total) * 100) : 0;
    const neutral = total ? Math.round((sentimentCounts.neutral / total) * 100) : 0;
    const negative = total ? Math.max(0, 100 - positive - neutral) : 0;

    return {
      date,
      day: new Intl.DateTimeFormat("ms-MY", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      }).format(new Date(`${date}T00:00:00.000Z`)),
      totalSignals: total,
      moodIndex: total ? moodIndex(positive, negative) : 50,
      positive,
      neutral,
      negative,
      topIssue,
      risk: riskFromSignals(total, negative),
    };
  });

  const issueBreakdown = topics.map((topic) => {
    const records = articles.filter((article) => article.issue === topic.issue);
    const peakDate =
      Object.entries(
        records.reduce((counts, article) => {
          counts[article.date] = (counts[article.date] ?? 0) + 1;
          return counts;
        }, {}),
      ).sort(([, a], [, b]) => b - a)[0]?.[0] ?? "-";
    const sourceCounts = Object.entries(
      records.reduce((counts, article) => {
        counts[article.source] = (counts[article.source] ?? 0) + 1;
        return counts;
      }, {}),
    )
      .sort(([, a], [, b]) => b - a)
      .slice(0, 4)
      .map(([source]) => source);
    const negativeCount = records.filter((article) => scoreSentiment(article.title) === "negative").length;

    return {
      issue: topic.issue,
      volume: records.length,
      negativeShare: records.length ? Math.round((negativeCount / records.length) * 100) : 0,
      peakDate,
      mainSources: sourceCounts.length ? sourceCounts : ["GDELT"],
    };
  });

  const sampleArticles = articles.slice(0, 12).map((article) => ({
    date: article.date,
    issue: article.issue,
    title: article.title,
    source: article.source,
    url: article.url,
  }));

  const file = `import type { IssueBreakdown, MonthlySamplePoint } from "./data";

export const publicData2026Freshness = {
  source: "GDELT 2.1 Document API",
  range: "${START_DATE} hingga ${END_DATE}",
  lastFetched: "${new Date().toISOString()}",
  recordCount: ${articles.length},
  limitations: [
    "Dataset ini menggunakan sumber awam GDELT/news sahaja.",
    "Media sosial seperti X, TikTok, Facebook, YouTube comments dan aduan rasmi memerlukan API token, eksport dalaman, atau kebenaran platform.",
    "Sentimen dikira dengan heuristik lexicon ringkas untuk demo, bukan model produksi.",
  ],
  fetchErrors: ${JSON.stringify(errors, null, 2)},
};

export const publicDaily2026: MonthlySamplePoint[] = ${JSON.stringify(daily, null, 2)};

export const publicIssueBreakdown2026: IssueBreakdown[] = ${JSON.stringify(issueBreakdown, null, 2)};

export const publicArticleSamples2026 = ${JSON.stringify(sampleArticles, null, 2)};
`;

  await writeFile(OUTPUT_FILE, file);
  console.log(`Fetched ${articles.length} public records from GDELT.`);
  if (errors.length) {
    console.log(`Completed with ${errors.length} fetch warnings.`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
