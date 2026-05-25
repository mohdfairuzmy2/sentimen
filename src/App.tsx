import { useMemo, useState } from "react";
import {
  dataAcquisitionSources,
  dataFreshness,
  earlyWarnings,
  governanceChecklist,
  issueSignals,
  may2026IssueBreakdown,
  may2026Samples,
  methodologyItems,
  pipelineSteps,
  sourceSignals,
  stateSentiments,
  timeline,
  type RiskLevel,
} from "./data";
import {
  publicArticleSamples2026,
  publicDaily2026,
  publicData2026Freshness,
} from "./publicData2026";
import "./App.css";

const regions = ["Semua", "Utara", "Tengah", "Selatan", "Pantai Timur", "Borneo"];
const sources = ["Semua", ...sourceSignals.map((source) => source.name)];

const numberFormatter = new Intl.NumberFormat("ms-MY", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const riskRank: Record<RiskLevel, number> = {
  Rendah: 1,
  Sederhana: 2,
  Tinggi: 3,
  Kritikal: 4,
};

function average(values: number[]) {
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
}

function riskClass(risk: RiskLevel) {
  return risk.toLowerCase();
}

function sentimentLabel(score: number) {
  if (score > 20) return "Positif";
  if (score < -20) return "Negatif";
  return "Neutral";
}

function formatMalaysiaDateTime(value: string) {
  return new Intl.DateTimeFormat("ms-MY", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kuala_Lumpur",
  }).format(new Date(value));
}

function formatMonthLabel(month: string) {
  return new Intl.DateTimeFormat("ms-MY", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00.000Z`));
}

type AiAnalysisItem = {
  title: string;
  level: RiskLevel;
  finding: string;
  recommendation: string;
};

function MetricCard({
  label,
  value,
  detail,
  tone = "blue",
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "blue" | "green" | "amber" | "red";
}) {
  return (
    <article className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

function RiskBadge({ level }: { level: RiskLevel }) {
  return <span className={`risk-badge ${riskClass(level)}`}>{level}</span>;
}

export default function App() {
  const [region, setRegion] = useState("Semua");
  const [source, setSource] = useState("Semua");
  const [publicMonth, setPublicMonth] = useState("Semua");
  const [publicDate, setPublicDate] = useState("Semua");

  const filteredStates = useMemo(() => {
    if (region === "Semua") return stateSentiments;
    return stateSentiments.filter((item) => item.region === region);
  }, [region]);

  const filteredSources = useMemo(() => {
    if (source === "Semua") return sourceSignals;
    return sourceSignals.filter((item) => item.name === source);
  }, [source]);

  const metrics = useMemo(() => {
    const nationalMood = average(filteredStates.map((item) => item.moodIndex));
    const negativeShare = average(filteredStates.map((item) => item.negativeShare));
    const highestWarning = earlyWarnings.reduce((current, warning) =>
      warning.confidence > current.confidence ? warning : current,
    );
    const botRisk = average(filteredSources.map((item) => item.botProbability));
    const criticalStates = filteredStates.filter((item) => riskRank[item.risk] >= 3).length;

    return { nationalMood, negativeShare, highestWarning, botRisk, criticalStates };
  }, [filteredStates, filteredSources]);

  const topIssues = useMemo(
    () => [...issueSignals].sort((a, b) => b.velocity - a.velocity),
    [],
  );

  const highestNegativeState = useMemo(
    () =>
      [...filteredStates].sort((a, b) => b.negativeShare - a.negativeShare)[0] ??
      stateSentiments[0],
    [filteredStates],
  );

  const totalVolume = filteredSources.reduce((total, item) => total + item.volume, 0);
  const may2026Summary = useMemo(() => {
    const totalSignals = may2026Samples.reduce((total, item) => total + item.totalSignals, 0);
    const averageMood = average(may2026Samples.map((item) => item.moodIndex));
    const averageNegative = average(may2026Samples.map((item) => item.negative));
    const highRiskDays = may2026Samples.filter((item) => riskRank[item.risk] >= 3);
    const peakSignalDay = [...may2026Samples].sort(
      (a, b) => b.totalSignals - a.totalSignals,
    )[0];
    const lowestMoodDay = [...may2026Samples].sort((a, b) => a.moodIndex - b.moodIndex)[0];

    return {
      totalSignals,
      averageMood,
      averageNegative,
      highRiskDays,
      peakSignalDay,
      lowestMoodDay,
    };
  }, []);
  const publicMonthOptions = useMemo(
    () => [...new Set(publicDaily2026.map((item) => item.date.slice(0, 7)))],
    [],
  );
  const publicDateOptions = useMemo(() => {
    if (publicMonth === "Semua") return publicDaily2026;
    return publicDaily2026.filter((item) => item.date.startsWith(publicMonth));
  }, [publicMonth]);
  const filteredPublicDaily = useMemo(() => {
    if (publicDate !== "Semua") {
      return publicDaily2026.filter((item) => item.date === publicDate);
    }

    if (publicMonth !== "Semua") {
      return publicDaily2026.filter((item) => item.date.startsWith(publicMonth));
    }

    return publicDaily2026;
  }, [publicDate, publicMonth]);
  const selectedPublicDay = filteredPublicDaily.length === 1 ? filteredPublicDaily[0] : null;
  const publicFilterLabel =
    publicDate !== "Semua"
      ? publicDate
      : publicMonth !== "Semua"
        ? formatMonthLabel(publicMonth)
        : publicData2026Freshness.range;
  const public2026Summary = useMemo(() => {
    const daysWithData = filteredPublicDaily.filter((item) => item.totalSignals > 0);
    const totalSignals = filteredPublicDaily.reduce((total, item) => total + item.totalSignals, 0);
    const averageMood = daysWithData.length
      ? average(daysWithData.map((item) => item.moodIndex))
      : 0;
    const averageNegative = daysWithData.length
      ? average(daysWithData.map((item) => item.negative))
      : 0;
    const peakDays = [...filteredPublicDaily]
      .filter((item) => item.totalSignals > 0)
      .sort((a, b) => b.totalSignals - a.totalSignals)
      .slice(0, 8);
    const highestRiskDays = filteredPublicDaily.filter((item) => riskRank[item.risk] >= 3);

    return { totalSignals, averageMood, averageNegative, peakDays, highestRiskDays, daysWithData };
  }, [filteredPublicDaily]);
  const filteredPublicIssues = useMemo(() => {
    const grouped = filteredPublicDaily.reduce<
      Record<string, { volume: number; negativeTotal: number; peakDate: string; peakVolume: number }>
    >((items, item) => {
      if (!items[item.topIssue]) {
        items[item.topIssue] = {
          volume: 0,
          negativeTotal: 0,
          peakDate: item.date,
          peakVolume: 0,
        };
      }

      items[item.topIssue].volume += item.totalSignals;
      items[item.topIssue].negativeTotal += item.negative * item.totalSignals;

      if (item.totalSignals > items[item.topIssue].peakVolume) {
        items[item.topIssue].peakDate = item.date;
        items[item.topIssue].peakVolume = item.totalSignals;
      }

      return items;
    }, {});

    return Object.entries(grouped)
      .map(([issue, item]) => ({
        issue,
        volume: item.volume,
        negativeShare: item.volume ? Math.round(item.negativeTotal / item.volume) : 0,
        peakDate: item.peakDate,
      }))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 6);
  }, [filteredPublicDaily]);
  const filteredArticleSamples = useMemo(() => {
    if (publicDate !== "Semua") {
      return publicArticleSamples2026.filter((article) => article.date === publicDate);
    }

    if (publicMonth !== "Semua") {
      return publicArticleSamples2026.filter((article) => article.date.startsWith(publicMonth));
    }

    return publicArticleSamples2026;
  }, [publicDate, publicMonth]);
  const aiAnalysis = useMemo<AiAnalysisItem[]>(() => {
    const topFilteredIssue = filteredPublicIssues[0];
    const selectedScope = selectedPublicDay
      ? `${selectedPublicDay.day} (${selectedPublicDay.date})`
      : publicFilterLabel;

    const moodLevel: RiskLevel =
      metrics.nationalMood < 50 ? "Tinggi" : metrics.nationalMood < 60 ? "Sederhana" : "Rendah";
    const publicLevel: RiskLevel =
      public2026Summary.averageNegative >= 45 || public2026Summary.highestRiskDays.length >= 3
        ? "Tinggi"
        : public2026Summary.averageNegative >= 30
          ? "Sederhana"
          : "Rendah";
    const botLevel: RiskLevel =
      metrics.botRisk >= 30 ? "Tinggi" : metrics.botRisk >= 15 ? "Sederhana" : "Rendah";

    return [
      {
        title: "Rumusan Mood Nasional",
        level: moodLevel,
        finding: `Mood nasional berada pada ${metrics.nationalMood}/100 dengan ${metrics.negativeShare}% sentimen negatif. Kawasan paling terkesan ialah ${highestNegativeState.state}.`,
        recommendation:
          moodLevel === "Tinggi"
            ? "Aktifkan komunikasi krisis dan tumpukan penerangan kepada negeri berisiko tinggi."
            : "Teruskan pemantauan harian dan gunakan isu utama sebagai input kepada pasukan komunikasi.",
      },
      {
        title: "Analisis Data Dipilih",
        level: publicLevel,
        finding: `Untuk ${selectedScope}, sistem membaca ${numberFormatter.format(public2026Summary.totalSignals)} rekod awam dengan purata negatif ${public2026Summary.averageNegative}%.`,
        recommendation:
          publicLevel === "Tinggi"
            ? "Semak naratif puncak, sahkan fakta dengan sumber rasmi, dan sediakan respons pantas."
            : "Gunakan dapatan ini sebagai pemantauan awal sebelum tindakan rasmi dibuat.",
      },
      {
        title: "Isu Paling Dominan",
        level: topFilteredIssue?.negativeShare && topFilteredIssue.negativeShare >= 40 ? "Tinggi" : "Sederhana",
        finding: topFilteredIssue
          ? `Isu dominan ialah "${topFilteredIssue.issue}" dengan ${numberFormatter.format(topFilteredIssue.volume)} rekod dan ${topFilteredIssue.negativeShare}% anggaran negatif.`
          : "Tiada isu dominan dikesan dalam pilihan data semasa.",
        recommendation: topFilteredIssue
          ? "Bandingkan isu ini dengan data rasmi dan lihat sama ada puncak perbualan berpunca daripada berita, krisis sebenar, atau salah maklumat."
          : "Pilih bulan atau tarikh lain untuk mendapatkan analisis isu yang lebih bermakna.",
      },
      {
        title: "Risiko Bot dan Koordinasi",
        level: botLevel,
        finding: `Risiko aktiviti bukan organik semasa dianggarkan ${metrics.botRisk}% berdasarkan saluran yang dipilih.`,
        recommendation:
          botLevel === "Tinggi"
            ? "Asingkan sentimen organik dan bukan organik sebelum membuat keputusan polisi atau komunikasi awam."
            : "Kekalkan pemantauan corak posting berulang, akaun baharu, dan lonjakan hashtag.",
      },
    ];
  }, [
    filteredPublicIssues,
    highestNegativeState.state,
    metrics.botRisk,
    metrics.nationalMood,
    metrics.negativeShare,
    public2026Summary.averageNegative,
    public2026Summary.highestRiskDays.length,
    public2026Summary.totalSignals,
    publicFilterLabel,
    selectedPublicDay,
  ]);

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">AI Safety & Governance Platform</p>
          <h1>MyAISafe Insight</h1>
          <p>
            Sistem risikan sentimen awam untuk mengesan mood rakyat, isu viral,
            maklumat palsu, operasi pengaruh, dan isyarat krisis awal secara
            bertanggungjawab.
          </p>
          <div className="hero-actions">
            <a href="#dashboard" className="primary-action">
              Lihat Dashboard
            </a>
            <a href="#methodology" className="secondary-action">
              Metodologi
            </a>
            <a href="#governance" className="secondary-action">
              Polisi Data
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Ringkasan amaran awal">
          <div>
            <span>Status nasional</span>
            <strong>Amaran awal aktif</strong>
          </div>
          <RiskBadge level={metrics.highestWarning.level} />
          <p>{metrics.highestWarning.description}</p>
          <div className="freshness-card">
            <span>Tarikh terkini data</span>
            <strong>{dataFreshness.lastUpdated}</strong>
            <small>{dataFreshness.status}</small>
          </div>
        </aside>
      </section>

      <nav className="main-menu" aria-label="Menu utama aplikasi">
        <a href="#dashboard">Dashboard Nasional</a>
        <a href="#ai-analysis">AI Analisis</a>
        <a href="#real-2026">Data Sebenar 2026</a>
        <a href="#may-2026">Data Mei 2026</a>
        <a href="#methodology">Metodologi</a>
        <a href="#data-sources">Sumber Data</a>
        <a href="#governance">Governance</a>
      </nav>

      <section className="controls" aria-label="Penapis dashboard">
        <label>
          Wilayah
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Sumber data
          <select value={source} onChange={(event) => setSource(event.target.value)}>
            {sources.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <div className="privacy-note">
          Paparan ini menggunakan data agregat dan simulasi. Reka bentuk produksi
          perlu mematuhi PDPA, audit model, dan semakan manusia. Julat sampel:
          {" "}
          {dataFreshness.sampleRange}.
        </div>
      </section>

      <section id="dashboard" className="metric-grid" aria-label="Metrik utama">
        <MetricCard
          label="AI National Mood Index"
          value={`${metrics.nationalMood}/100`}
          detail={`${metrics.criticalStates} negeri/wilayah memerlukan pemantauan rapat`}
          tone={metrics.nationalMood >= 65 ? "green" : metrics.nationalMood >= 50 ? "amber" : "red"}
        />
        <MetricCard
          label="Sentimen Negatif"
          value={`${metrics.negativeShare}%`}
          detail={`Kawasan paling terkesan: ${highestNegativeState.state}`}
          tone={metrics.negativeShare >= 45 ? "red" : metrics.negativeShare >= 30 ? "amber" : "green"}
        />
        <MetricCard
          label="Jumlah Isyarat"
          value={numberFormatter.format(totalVolume)}
          detail={`${filteredSources.length} saluran dipantau dalam penapis semasa`}
        />
        <MetricCard
          label="Risiko Bot / Koordinasi"
          value={`${metrics.botRisk}%`}
          detail="Anggaran aktiviti bukan organik merentas sumber awam"
          tone={metrics.botRisk >= 30 ? "red" : metrics.botRisk >= 15 ? "amber" : "green"}
        />
      </section>

      <section className="ai-analysis-section" id="ai-analysis">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">AI Analyst</p>
            <h2>Analisa automatik dan cadangan tindakan</h2>
          </div>
          <span>Rule-based AI demo</span>
        </div>

        <div className="ai-analysis-grid">
          {aiAnalysis.map((item) => (
            <article className="ai-analysis-card" key={item.title}>
              <div className="issue-header">
                <h3>{item.title}</h3>
                <RiskBadge level={item.level} />
              </div>
              <p>{item.finding}</p>
              <div className="recommendation">
                <strong>Cadangan AI</strong>
                <p>{item.recommendation}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="ai-disclaimer">
          Nota: modul ini ialah analisis AI berasaskan rules dan data dashboard.
          Versi produksi boleh disambung kepada LLM/API kerajaan dengan audit log,
          guardrails, dan semakan manusia.
        </p>
      </section>

      <section className="dashboard-grid">
        <article className="panel heatmap-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Heatmap Malaysia</p>
              <h2>Sentimen mengikut negeri</h2>
            </div>
            <span>{filteredStates.length} lokasi</span>
          </div>

          <div className="state-grid">
            {filteredStates.map((item) => (
              <button className={`state-tile ${riskClass(item.risk)}`} key={item.state}>
                <span>{item.state}</span>
                <strong>{item.moodIndex}</strong>
                <small>{item.topIssue}</small>
              </button>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Trend 7 Hari</p>
              <h2>Sentimen harian</h2>
            </div>
          </div>

          <div className="timeline-chart">
            {timeline.map((point) => (
              <div className="timeline-row" key={point.day}>
                <span>{point.day}</span>
                <div className="stacked-bar" aria-label={`Sentimen hari ${point.day}`}>
                  <i className="positive" style={{ width: `${point.positive}%` }} />
                  <i className="neutral" style={{ width: `${point.neutral}%` }} />
                  <i className="negative" style={{ width: `${point.negative}%` }} />
                </div>
                <strong>{point.negative}% negatif</strong>
              </div>
            ))}
          </div>

          <div className="legend">
            <span className="positive">Positif</span>
            <span className="neutral">Neutral</span>
            <span className="negative">Negatif</span>
          </div>
        </article>
      </section>

      <section className="real-data-section" id="real-2026">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Public-only Real Data</p>
            <h2>Data sebenar 2026 dari sumber awam</h2>
          </div>
          <span>{publicData2026Freshness.range}</span>
        </div>

        <div className="data-source-note">
          <strong>
            Sumber: {publicData2026Freshness.source} | Dikemaskini:{" "}
            {formatMalaysiaDateTime(publicData2026Freshness.lastFetched)}
          </strong>
          <p>
            Dataset ini menggunakan artikel/mentions awam yang berjaya dicapai tanpa
            token API. Media sosial penuh, YouTube comments, SISPAA, chatbot, dan
            aduan rasmi masih memerlukan akses sah atau eksport data dalaman.
          </p>
        </div>

        <div className="data-filter-panel" aria-label="Pilihan bulan dan tarikh data sebenar">
          <label>
            Pilih bulan
            <select
              value={publicMonth}
              onChange={(event) => {
                setPublicMonth(event.target.value);
                setPublicDate("Semua");
              }}
            >
              <option value="Semua">Semua bulan</option>
              {publicMonthOptions.map((month) => (
                <option value={month} key={month}>
                  {formatMonthLabel(month)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Pilih tarikh
            <select value={publicDate} onChange={(event) => setPublicDate(event.target.value)}>
              <option value="Semua">Semua tarikh</option>
              {publicDateOptions.map((item) => (
                <option value={item.date} key={item.date}>
                  {item.date} | {item.totalSignals} rekod
                </option>
              ))}
            </select>
          </label>

          <div className="selected-filter-note">
            <span>Paparan semasa</span>
            <strong>{publicFilterLabel}</strong>
            {selectedPublicDay ? (
              <small>
                Topik utama: {selectedPublicDay.topIssue} | Risiko: {selectedPublicDay.risk}
              </small>
            ) : (
              <small>{filteredPublicDaily.length} hari dalam pilihan ini</small>
            )}
          </div>
        </div>

        <div className="monthly-summary-grid">
          <MetricCard
            label="Rekod Awam"
            value={numberFormatter.format(public2026Summary.totalSignals)}
            detail={`${public2026Summary.daysWithData.length} hari mempunyai rekod awam`}
          />
          <MetricCard
            label="Mood Purata"
            value={`${public2026Summary.averageMood}/100`}
            detail="Dikira hanya pada hari yang mempunyai rekod GDELT"
            tone={public2026Summary.averageMood >= 60 ? "green" : "amber"}
          />
          <MetricCard
            label="Negatif Purata"
            value={`${public2026Summary.averageNegative}%`}
            detail="Anggaran heuristik berdasarkan tajuk artikel"
            tone={public2026Summary.averageNegative >= 40 ? "red" : "amber"}
          />
          <MetricCard
            label="Hari Risiko Tinggi"
            value={`${public2026Summary.highestRiskDays.length}`}
            detail="Berdasarkan volume awam dan share negatif"
            tone={public2026Summary.highestRiskDays.length > 0 ? "red" : "green"}
          />
        </div>

        <div className="monthly-layout">
          <article className="monthly-chart-card">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Jan hingga Mei 2026</p>
                <h3>Rekod harian sumber awam: {publicFilterLabel}</h3>
              </div>
            </div>

            <div className="year-chart" aria-label="Rekod harian data sebenar 2026">
              {filteredPublicDaily.map((item) => (
                <span
                  className={`year-dot ${riskClass(item.risk)}`}
                  key={item.date}
                  style={{ height: `${Math.max(4, item.totalSignals * 7)}px` }}
                  title={`${item.date}: ${item.totalSignals} rekod, mood ${item.moodIndex}`}
                />
              ))}
            </div>
          </article>

          <article className="monthly-table-card">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Hari Puncak</p>
                <h3>Volume public mentions tertinggi</h3>
              </div>
            </div>

            <div className="sample-day-list">
              {public2026Summary.peakDays.map((item) => (
                <article className="sample-day-card" key={item.date}>
                  <div>
                    <strong>{item.day}</strong>
                    <span>{item.topIssue}</span>
                  </div>
                  <dl>
                    <div>
                      <dt>Mood</dt>
                      <dd>{item.moodIndex}</dd>
                    </div>
                    <div>
                      <dt>Negatif</dt>
                      <dd>{item.negative}%</dd>
                    </div>
                    <div>
                      <dt>Rekod</dt>
                      <dd>{item.totalSignals}</dd>
                    </div>
                  </dl>
                </article>
              ))}
              {public2026Summary.peakDays.length === 0 ? (
                <p className="empty-state">Tiada rekod awam untuk pilihan ini.</p>
              ) : null}
            </div>
          </article>
        </div>

        <div className="issue-breakdown-grid">
          {filteredPublicIssues.map((item) => (
            <article className="issue-breakdown-card" key={item.issue}>
              <div>
                <span>Puncak: {item.peakDate}</span>
                <h3>{item.issue}</h3>
              </div>
              <p>Ringkasan berdasarkan hari yang sedang ditapis.</p>
              <dl>
                <div>
                  <dt>Rekod</dt>
                  <dd>{item.volume}</dd>
                </div>
                <div>
                  <dt>Negatif</dt>
                  <dd>{item.negativeShare}%</dd>
                </div>
              </dl>
            </article>
          ))}
          {filteredPublicIssues.length === 0 ? (
            <article className="issue-breakdown-card">
              <div>
                <span>Tiada rekod</span>
                <h3>Tiada isu untuk pilihan ini</h3>
              </div>
              <p>Pilih bulan atau tarikh lain untuk melihat data awam yang tersedia.</p>
            </article>
          ) : null}
        </div>

        <div className="article-sample-list">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Contoh Rekod</p>
              <h3>Artikel awam yang digunakan</h3>
            </div>
          </div>
          {filteredArticleSamples.slice(0, 6).map((article) => (
            <a href={article.url} className="article-sample-card" key={article.url} target="_blank">
              <span>{article.date} | {article.source}</span>
              <strong>{article.title}</strong>
              <small>{article.issue}</small>
            </a>
          ))}
          {filteredArticleSamples.length === 0 ? (
            <p className="empty-state">
              Tiada contoh artikel dalam subset terpilih. Ringkasan harian masih
              dipaparkan jika ada rekod agregat.
            </p>
          ) : null}
        </div>

        <ul className="real-data-limitations">
          {publicData2026Freshness.limitations.map((item) => (
            <li key={item}>{item}</li>
          ))}
          <li>
            GDELT memberi {publicData2026Freshness.fetchErrors.length} amaran
            rate-limit/timeout semasa fetch; dataset ini ialah rekod yang berjaya
            dicapai dalam run tersebut.
          </li>
        </ul>
      </section>

      <section className="monthly-section" id="may-2026">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Data Sampel</p>
            <h2>Sentimen rakyat bulan Mei 2026</h2>
          </div>
          <span>Dikemas kini {dataFreshness.lastUpdated}</span>
        </div>

        <div className="monthly-summary-grid">
          <MetricCard
            label="Jumlah Isyarat Mei"
            value={numberFormatter.format(may2026Summary.totalSignals)}
            detail="Jumlah post, komen, aduan, dan signal awam simulasi"
          />
          <MetricCard
            label="Mood Purata"
            value={`${may2026Summary.averageMood}/100`}
            detail={`Hari terendah: ${may2026Summary.lowestMoodDay.day}`}
            tone={may2026Summary.averageMood >= 60 ? "green" : "amber"}
          />
          <MetricCard
            label="Negatif Purata"
            value={`${may2026Summary.averageNegative}%`}
            detail={`Puncak volume: ${may2026Summary.peakSignalDay.day}`}
            tone={may2026Summary.averageNegative >= 40 ? "red" : "amber"}
          />
          <MetricCard
            label="Hari Risiko Tinggi"
            value={`${may2026Summary.highRiskDays.length}`}
            detail="Hari yang memerlukan pemantauan krisis lebih rapat"
            tone={may2026Summary.highRiskDays.length > 8 ? "red" : "amber"}
          />
        </div>

        <div className="monthly-layout">
          <article className="monthly-chart-card">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Trend Harian</p>
                <h3>Mood index dan volume isyarat</h3>
              </div>
            </div>

            <div className="month-chart" aria-label="Trend harian Mei 2026">
              {may2026Samples.map((item) => (
                <div className="month-day" key={item.date}>
                  <span
                    className={`month-bar ${riskClass(item.risk)}`}
                    style={{ height: `${Math.max(item.moodIndex, 28)}%` }}
                    title={`${item.day}: mood ${item.moodIndex}, ${item.totalSignals} isyarat`}
                  />
                  <small>{item.day.replace(" Mei", "")}</small>
                </div>
              ))}
            </div>

            <div className="month-legend">
              <span className="rendah">Rendah</span>
              <span className="sederhana">Sederhana</span>
              <span className="tinggi">Tinggi</span>
            </div>
          </article>

          <article className="monthly-table-card">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Hari Kritikal</p>
                <h3>Hari dengan risiko tertinggi</h3>
              </div>
            </div>

            <div className="sample-day-list">
              {may2026Summary.highRiskDays.slice(0, 8).map((item) => (
                <article className="sample-day-card" key={item.date}>
                  <div>
                    <strong>{item.day}</strong>
                    <span>{item.topIssue}</span>
                  </div>
                  <dl>
                    <div>
                      <dt>Mood</dt>
                      <dd>{item.moodIndex}</dd>
                    </div>
                    <div>
                      <dt>Negatif</dt>
                      <dd>{item.negative}%</dd>
                    </div>
                    <div>
                      <dt>Signal</dt>
                      <dd>{numberFormatter.format(item.totalSignals)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </article>
        </div>

        <div className="issue-breakdown-grid">
          {may2026IssueBreakdown.map((item) => (
            <article className="issue-breakdown-card" key={item.issue}>
              <div>
                <span>{item.peakDate}</span>
                <h3>{item.issue}</h3>
              </div>
              <p>{item.mainSources.join(", ")}</p>
              <dl>
                <div>
                  <dt>Volume</dt>
                  <dd>{numberFormatter.format(item.volume)}</dd>
                </div>
                <div>
                  <dt>Negatif</dt>
                  <dd>{item.negativeShare}%</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-grid">
        <article className="panel issue-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Isu Panas</p>
              <h2>Topik trending dan respons dicadangkan</h2>
            </div>
          </div>

          <div className="issue-list">
            {topIssues.map((issue) => (
              <article className="issue-card" key={issue.title}>
                <div className="issue-header">
                  <div>
                    <span>{issue.category}</span>
                    <h3>{issue.title}</h3>
                  </div>
                  <RiskBadge level={issue.risk} />
                </div>

                <p>{issue.summary}</p>
                <div className="signal-row">
                  <span>Sentimen: {sentimentLabel(issue.sentiment)}</span>
                  <span>Kelajuan viral: {issue.velocity}%</span>
                  <span>{issue.sources.join(", ")}</span>
                </div>
                <div className="recommendation">
                  <strong>Cadangan tindakan</strong>
                  <p>{issue.recommendedAction}</p>
                </div>
              </article>
            ))}
          </div>
        </article>

        <aside className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Early Warning</p>
              <h2>Amaran keutamaan</h2>
            </div>
          </div>

          <div className="warning-list">
            {earlyWarnings.map((warning) => (
              <article className="warning-card" key={warning.title}>
                <div className="issue-header">
                  <h3>{warning.title}</h3>
                  <RiskBadge level={warning.level} />
                </div>
                <p>{warning.description}</p>
                <div className="confidence">
                  <span>Keyakinan model</span>
                  <strong>{warning.confidence}%</strong>
                </div>
                <p className="action-text">{warning.action}</p>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="acquisition-section" id="data-sources">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Sumber Pengambilan Data</p>
            <h2>API, crawler, webhook, dan dataset yang boleh digunakan</h2>
          </div>
          <span>{dataAcquisitionSources.length} kategori sumber</span>
        </div>

        <div className="acquisition-grid">
          {dataAcquisitionSources.map((item) => (
            <article className="acquisition-card" key={item.name}>
              <div className="acquisition-card-header">
                <span>{item.method}</span>
                <h3>{item.name}</h3>
              </div>
              <p>{item.suitableFor}</p>
              <div className="example-list">
                {item.examples.map((example) => (
                  <span key={example}>{example}</span>
                ))}
              </div>
              <div className="compliance-note">
                <strong>Nota pematuhan</strong>
                <p>{item.complianceNote}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Sumber Data</p>
              <h2>Pemantauan saluran awam</h2>
            </div>
          </div>

          <div className="source-list">
            {filteredSources.map((item) => (
              <article className="source-card" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.examples.join(" | ")}</p>
                </div>
                <dl>
                  <div>
                    <dt>Volume</dt>
                    <dd>{numberFormatter.format(item.volume)}</dd>
                  </div>
                  <div>
                    <dt>Negatif</dt>
                    <dd>{item.negativeShare}%</dd>
                  </div>
                  <div>
                    <dt>Bot</dt>
                    <dd>{item.botProbability}%</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </article>

        <article className="panel" id="governance">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Governance by Design</p>
              <h2>Privasi, audit, dan kawalan risiko</h2>
            </div>
          </div>

          <ol className="pipeline-list">
            {pipelineSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <ul className="checklist">
            {governanceChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="methodology-section" id="methodology">
        <div className="panel-heading methodology-heading">
          <div>
            <p className="eyebrow">Menu Berasingan</p>
            <h2>Metodologi yang digunakan</h2>
          </div>
          <span>5 lapisan analisis</span>
        </div>

        <div className="methodology-grid">
          {methodologyItems.map((item) => (
            <article className="methodology-card" key={item.title}>
              <div className="methodology-card-header">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
              <ul>
                {item.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <div className="methodology-output">
                <strong>Output</strong>
                <span>{item.output}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="formula-panel">
          <div>
            <p className="eyebrow">Formula Indikatif</p>
            <h3>AI National Mood Index</h3>
          </div>
          <p>
            Mood Index = sentimen positif bersih + kestabilan trend - risiko
            misinformation - aktiviti bot - kelajuan krisis. Formula produksi
            perlu ditala semula melalui data sejarah, validasi pakar, dan audit
            bias secara berkala.
          </p>
        </div>
      </section>
    </main>
  );
}
