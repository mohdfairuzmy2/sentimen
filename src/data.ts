export type RiskLevel = "Rendah" | "Sederhana" | "Tinggi" | "Kritikal";

export type StateSentiment = {
  state: string;
  region: "Utara" | "Tengah" | "Selatan" | "Pantai Timur" | "Borneo";
  moodIndex: number;
  negativeShare: number;
  topIssue: string;
  emotion: string;
  risk: RiskLevel;
};

export type IssueSignal = {
  title: string;
  category: string;
  sentiment: number;
  velocity: number;
  risk: RiskLevel;
  sources: string[];
  summary: string;
  recommendedAction: string;
};

export type TimelinePoint = {
  day: string;
  positive: number;
  neutral: number;
  negative: number;
};

export type SourceSignal = {
  name: string;
  volume: number;
  negativeShare: number;
  botProbability: number;
  examples: string[];
};

export type EarlyWarning = {
  title: string;
  level: RiskLevel;
  confidence: number;
  description: string;
  action: string;
};

export type MethodologyItem = {
  title: string;
  subtitle: string;
  steps: string[];
  output: string;
};

export type DataAcquisitionSource = {
  name: string;
  method: "API" | "RSS" | "Crawler" | "Webhook" | "Integrasi Dalaman" | "Dataset";
  examples: string[];
  suitableFor: string;
  complianceNote: string;
};

export type MonthlySamplePoint = {
  date: string;
  day: string;
  totalSignals: number;
  moodIndex: number;
  positive: number;
  neutral: number;
  negative: number;
  topIssue: string;
  risk: RiskLevel;
};

export type IssueBreakdown = {
  issue: string;
  volume: number;
  negativeShare: number;
  peakDate: string;
  mainSources: string[];
};

export const dataFreshness = {
  lastUpdated: "25 Mei 2026, 2:40 PM MYT",
  sampleRange: "1-31 Mei 2026",
  status: "Data sampel simulasi untuk tujuan demonstrasi",
};

export const stateSentiments: StateSentiment[] = [
  {
    state: "Perlis",
    region: "Utara",
    moodIndex: 67,
    negativeShare: 24,
    topIssue: "Kos sara hidup",
    emotion: "Bimbang",
    risk: "Sederhana",
  },
  {
    state: "Kedah",
    region: "Utara",
    moodIndex: 58,
    negativeShare: 36,
    topIssue: "Harga barang",
    emotion: "Kecewa",
    risk: "Sederhana",
  },
  {
    state: "Pulau Pinang",
    region: "Utara",
    moodIndex: 72,
    negativeShare: 18,
    topIssue: "Pengangkutan",
    emotion: "Optimis",
    risk: "Rendah",
  },
  {
    state: "Perak",
    region: "Utara",
    moodIndex: 61,
    negativeShare: 31,
    topIssue: "Banjir kilat",
    emotion: "Risau",
    risk: "Sederhana",
  },
  {
    state: "Selangor",
    region: "Tengah",
    moodIndex: 49,
    negativeShare: 47,
    topIssue: "Subsidi bersasar",
    emotion: "Marah",
    risk: "Tinggi",
  },
  {
    state: "Kuala Lumpur",
    region: "Tengah",
    moodIndex: 46,
    negativeShare: 52,
    topIssue: "Harga sewa",
    emotion: "Terdesak",
    risk: "Tinggi",
  },
  {
    state: "Putrajaya",
    region: "Tengah",
    moodIndex: 69,
    negativeShare: 22,
    topIssue: "Perkhidmatan awam digital",
    emotion: "Puas hati",
    risk: "Rendah",
  },
  {
    state: "Negeri Sembilan",
    region: "Selatan",
    moodIndex: 63,
    negativeShare: 29,
    topIssue: "Bekalan air",
    emotion: "Letih",
    risk: "Sederhana",
  },
  {
    state: "Melaka",
    region: "Selatan",
    moodIndex: 71,
    negativeShare: 20,
    topIssue: "Pelancongan",
    emotion: "Positif",
    risk: "Rendah",
  },
  {
    state: "Johor",
    region: "Selatan",
    moodIndex: 57,
    negativeShare: 38,
    topIssue: "Kesesakan CIQ",
    emotion: "Geram",
    risk: "Sederhana",
  },
  {
    state: "Kelantan",
    region: "Pantai Timur",
    moodIndex: 44,
    negativeShare: 55,
    topIssue: "Banjir dan bantuan",
    emotion: "Takut",
    risk: "Tinggi",
  },
  {
    state: "Terengganu",
    region: "Pantai Timur",
    moodIndex: 52,
    negativeShare: 42,
    topIssue: "Peluang pekerjaan",
    emotion: "Kecewa",
    risk: "Sederhana",
  },
  {
    state: "Pahang",
    region: "Pantai Timur",
    moodIndex: 55,
    negativeShare: 39,
    topIssue: "Banjir",
    emotion: "Bimbang",
    risk: "Sederhana",
  },
  {
    state: "Sabah",
    region: "Borneo",
    moodIndex: 41,
    negativeShare: 59,
    topIssue: "Infrastruktur asas",
    emotion: "Marah",
    risk: "Tinggi",
  },
  {
    state: "Sarawak",
    region: "Borneo",
    moodIndex: 60,
    negativeShare: 33,
    topIssue: "Kesalinghubungan internet",
    emotion: "Berharap",
    risk: "Sederhana",
  },
  {
    state: "Labuan",
    region: "Borneo",
    moodIndex: 64,
    negativeShare: 27,
    topIssue: "Ekonomi tempatan",
    emotion: "Neutral",
    risk: "Rendah",
  },
];

export const issueSignals: IssueSignal[] = [
  {
    title: "Naratif harga barang meningkat mendadak",
    category: "Ekonomi",
    sentiment: -68,
    velocity: 84,
    risk: "Tinggi",
    sources: ["TikTok", "X/Twitter", "Facebook"],
    summary:
      "Perbualan negatif meningkat sejak 12 jam lepas, dipacu oleh video pendek dan tangkap layar harga runcit.",
    recommendedAction:
      "Terbitkan penjelasan harga, salurkan data rasmi, dan aktifkan respons komuniti negeri terkesan.",
  },
  {
    title: "Kekeliruan subsidi bersasar",
    category: "Polisi awam",
    sentiment: -54,
    velocity: 72,
    risk: "Tinggi",
    sources: ["Facebook", "Portal berita", "WhatsApp chatbot"],
    summary:
      "Soalan berulang tentang kelayakan bantuan menunjukkan mesej polisi belum cukup jelas untuk kelompok B40 dan M40.",
    recommendedAction:
      "Sediakan FAQ berbahasa mudah dan peta perjalanan pengguna untuk semakan kelayakan.",
  },
  {
    title: "Amaran banjir disebar bersama maklumat tidak sahih",
    category: "Keselamatan awam",
    sentiment: -47,
    velocity: 66,
    risk: "Sederhana",
    sources: ["Telegram", "WhatsApp", "YouTube comments"],
    summary:
      "Beberapa hantaran menggabungkan amaran rasmi dengan lokasi palsu, menyebabkan keresahan setempat.",
    recommendedAction:
      "Padankan hantaran viral dengan data agensi bencana dan tandakan maklumat meragukan untuk semakan pantas.",
  },
  {
    title: "Kepuasan terhadap perkhidmatan digital kerajaan",
    category: "GovTech",
    sentiment: 42,
    velocity: 38,
    risk: "Rendah",
    sources: ["SISPAA", "Portal rasmi", "X/Twitter"],
    summary:
      "Maklum balas positif tertumpu kepada proses permohonan yang lebih cepat dan status kes yang mudah disemak.",
    recommendedAction:
      "Kekalkan pemantauan pengalaman pengguna dan angkat contoh baik sebagai naratif kepercayaan awam.",
  },
];

export const timeline: TimelinePoint[] = [
  { day: "Isn", positive: 31, neutral: 39, negative: 30 },
  { day: "Sel", positive: 29, neutral: 37, negative: 34 },
  { day: "Rab", positive: 26, neutral: 34, negative: 40 },
  { day: "Kha", positive: 24, neutral: 31, negative: 45 },
  { day: "Jum", positive: 27, neutral: 32, negative: 41 },
  { day: "Sab", positive: 30, neutral: 35, negative: 35 },
  { day: "Aha", positive: 34, neutral: 36, negative: 30 },
];

export const sourceSignals: SourceSignal[] = [
  {
    name: "TikTok",
    volume: 128400,
    negativeShare: 49,
    botProbability: 18,
    examples: ["slang video pendek", "komen emosi tinggi", "duet isu harga"],
  },
  {
    name: "Facebook",
    volume: 98300,
    negativeShare: 44,
    botProbability: 12,
    examples: ["komuniti negeri", "komen artikel berita", "aduan tempatan"],
  },
  {
    name: "X/Twitter",
    volume: 76400,
    negativeShare: 52,
    botProbability: 31,
    examples: ["hashtag pantas", "thread polisi", "retweet terselaras"],
  },
  {
    name: "SISPAA dan chatbot",
    volume: 18200,
    negativeShare: 37,
    botProbability: 4,
    examples: ["aduan rasmi", "maklum balas rakyat", "isu perkhidmatan"],
  },
];

export const dataAcquisitionSources: DataAcquisitionSource[] = [
  {
    name: "Media Sosial Awam",
    method: "API",
    examples: [
      "X API untuk carian hashtag dan public post",
      "YouTube Data API untuk komen video awam",
      "Meta Graph API untuk Facebook Page dan Instagram Business yang dibenarkan",
      "TikTok Research API atau integrasi rasmi jika layak",
    ],
    suitableFor: "Trend viral, hashtag, reaksi awam, naratif pantas, dan pengesanan bot awal.",
    complianceNote:
      "Utamakan API rasmi dan ikut terma platform. Elakkan mengambil kandungan private account, private group, atau data peribadi tanpa asas sah.",
  },
  {
    name: "Portal Berita dan Artikel Viral",
    method: "RSS",
    examples: [
      "RSS portal berita tempatan",
      "Sitemap berita awam",
      "Google Fact Check Tools API untuk semakan dakwaan",
      "GDELT 2.1 Events dan Mentions dataset",
    ],
    suitableFor: "Kesan isu nasional, tajuk viral, framing media, dan kaitan sentimen dengan berita semasa.",
    complianceNote:
      "Gunakan RSS, sitemap, atau dataset terbuka. Jika crawler digunakan, patuhi robots.txt, kadar akses, dan hak cipta kandungan.",
  },
  {
    name: "Aduan Rasmi dan Saluran Kerajaan",
    method: "Integrasi Dalaman",
    examples: [
      "SISPAA",
      "e-mel rasmi agensi",
      "borang maklum balas laman kementerian",
      "rekod pusat panggilan yang telah dianonimkan",
    ],
    suitableFor: "Isu sebenar rakyat, lokasi aduan, masa tindak balas, dan kualiti perkhidmatan awam.",
    complianceNote:
      "Wajib anonymization, role-based access, audit log, retention policy, dan paparan agregat sahaja.",
  },
  {
    name: "Chatbot dan WhatsApp Rasmi",
    method: "Webhook",
    examples: [
      "WhatsApp Business Platform webhook",
      "Telegram bot rasmi agensi",
      "chatbot laman web kerajaan",
      "SMS gateway untuk aduan ringkas",
    ],
    suitableFor: "Maklum balas real-time, soalan polisi, aduan lokasi, dan triage krisis setempat.",
    complianceNote:
      "Beritahu pengguna tentang tujuan pemprosesan data dan asingkan mesej peribadi daripada analisis awam.",
  },
  {
    name: "Forum dan Komuniti Awam",
    method: "Crawler",
    examples: [
      "Reddit API untuk subreddit awam",
      "forum awam seperti Lowyat jika dibenarkan",
      "Telegram public channel yang sah dipantau",
      "komen awam pada portal komuniti",
    ],
    suitableFor: "Perbualan mendalam, slang tempatan, isu niche, scam, dan naratif komuniti.",
    complianceNote:
      "Crawler hanya untuk laman awam yang membenarkan akses. Hadkan kadar crawl, simpan petikan minimum, dan jangan doxx individu.",
  },
  {
    name: "Data Konteks dan Rujukan Rasmi",
    method: "Dataset",
    examples: [
      "data.gov.my",
      "OpenDOSM",
      "data banjir dan cuaca agensi berkaitan",
      "data harga runcit dan bekalan asas",
    ],
    suitableFor: "Sahkan sama ada sentimen negatif berkait dengan data sebenar seperti harga, banjir, trafik, atau bekalan.",
    complianceNote:
      "Gunakan sebagai konteks dan ground truth. Nyatakan sumber data serta masa kemas kini untuk elak tafsiran mengelirukan.",
  },
];

export const earlyWarnings: EarlyWarning[] = [
  {
    title: "Risiko krisis naratif harga barang",
    level: "Tinggi",
    confidence: 87,
    description:
      "Sentimen negatif, kelajuan sebaran, dan pertindihan bot meningkat serentak di kawasan bandar.",
    action:
      "Aktifkan pasukan komunikasi krisis, semak naratif palsu, dan siarkan data harga rasmi dalam format mudah kongsi.",
  },
  {
    title: "Kemungkinan operasi pengaruh terselaras",
    level: "Sederhana",
    confidence: 74,
    description:
      "Corak akaun baharu, masa hantaran serupa, dan frasa berulang dikesan pada beberapa hashtag polisi.",
    action:
      "Hantar kluster akaun untuk semakan keselamatan digital dan asingkan skor sentimen organik daripada bukan organik.",
  },
  {
    title: "Keperluan respons banjir setempat",
    level: "Sederhana",
    confidence: 69,
    description:
      "Aduan lokasi dan emosi takut meningkat di Pantai Timur, tetapi data rasmi masih bercampur dengan khabar angin.",
    action:
      "Gabungkan data agensi bencana, lokasi aduan, dan laporan lapangan sebelum mengeluarkan amaran awam.",
  },
];

export const governanceChecklist = [
  "Anonimkan identiti individu sebelum analisis atau paparan dashboard.",
  "Paparkan hanya data agregat bagi negeri, topik, dan sumber.",
  "Bezakan sentimen organik dengan aktiviti bot atau koordinasi tidak sahih.",
  "Sediakan log audit untuk model, keputusan amaran, dan tindakan pegawai.",
  "Gunakan semakan manusia untuk label berisiko tinggi seperti hasutan atau kebencian.",
];

export const pipelineSteps = [
  "Ingest data awam dan aduan rasmi",
  "Bersihkan PII dan normalisasi bahasa rojak",
  "Klasifikasi sentimen, emosi, topik, bot, dan maklumat palsu",
  "Gabungkan skor risiko mengikut lokasi dan masa",
  "Hantar amaran awal dan cadangan respons kepada agensi",
];

export const methodologyItems: MethodologyItem[] = [
  {
    title: "1. Pengumpulan Data Awam",
    subtitle: "Data ingestion beretika daripada sumber awam dan saluran aduan rasmi.",
    steps: [
      "Ambil data agregat daripada API rasmi, portal berita, media sosial awam, chatbot, dan SISPAA.",
      "Simpan metadata minimum seperti masa, sumber, lokasi umum, topik, dan pautan rujukan.",
      "Tolak kandungan peribadi, private group, atau data yang tiada asas pemprosesan yang sah.",
    ],
    output: "Dataset agregat yang sedia untuk pembersihan dan analisis.",
  },
  {
    title: "2. Pembersihan dan Anonimisasi",
    subtitle: "Perlindungan PII sebelum data masuk ke model analitik.",
    steps: [
      "Buang nama individu, nombor telefon, emel, nombor kad pengenalan, alamat penuh, dan pengecam unik.",
      "Normalisasi bahasa rojak BM-English-Manglish, emoji, singkatan, hashtag, dan slang tempatan.",
      "Nyahduplikasi hantaran viral supaya satu naratif tidak dikira berkali-kali secara berlebihan.",
    ],
    output: "Teks bersih, anonim, dan sesuai untuk NLP Malaysia.",
  },
  {
    title: "3. Analisis NLP dan Isyarat AI Safety",
    subtitle: "Model menilai sentimen, emosi, topik, risiko bot, dan maklumat meragukan.",
    steps: [
      "Gunakan model BM/IndoBERT, Malaya, atau LLM tempatan untuk sentimen positif, neutral, negatif.",
      "Klasifikasi emosi seperti marah, takut, kecewa, yakin, puas hati, dan bimbang.",
      "Gabungkan pengesanan misinformation, bot pattern, coordinated posting, dan hate or scam signal.",
    ],
    output: "Skor sentimen, emosi, topik, sumber risiko, dan keyakinan model.",
  },
  {
    title: "4. Skor Risiko dan Amaran Awal",
    subtitle: "Isyarat digabungkan menjadi indeks nasional, negeri, dan isu.",
    steps: [
      "Kira AI National Mood Index daripada sentimen, volume, kelajuan viral, dan keparahan isu.",
      "Naikkan tahap risiko jika sentimen negatif meningkat cepat bersama bot atau misinformation.",
      "Hasilkan amaran Rendah, Sederhana, Tinggi, atau Kritikal mengikut confidence dan impak awam.",
    ],
    output: "Early warning, heatmap negeri, trend mingguan, dan cadangan tindakan.",
  },
  {
    title: "5. Validasi Manusia dan Audit Governance",
    subtitle: "Keputusan berisiko tinggi perlu disemak pegawai sebelum tindakan rasmi.",
    steps: [
      "Human-in-the-loop menyemak label sensitif seperti hasutan, kebencian, deepfake, atau social unrest.",
      "Rekod audit menyimpan versi model, data input agregat, skor, dan sebab amaran dikeluarkan.",
      "Pantau bias model terhadap negeri, dialek, komuniti, umur, dan kelompok sosioekonomi.",
    ],
    output: "Keputusan boleh diaudit, boleh dijelaskan, dan mematuhi prinsip PDPA.",
  },
];

export const may2026Samples: MonthlySamplePoint[] = [
  {
    date: "2026-05-01",
    day: "1 Mei",
    totalSignals: 18400,
    moodIndex: 66,
    positive: 36,
    neutral: 38,
    negative: 26,
    topIssue: "Hari Pekerja dan gaji",
    risk: "Rendah",
  },
  {
    date: "2026-05-02",
    day: "2 Mei",
    totalSignals: 16200,
    moodIndex: 68,
    positive: 38,
    neutral: 37,
    negative: 25,
    topIssue: "Cuti umum",
    risk: "Rendah",
  },
  {
    date: "2026-05-03",
    day: "3 Mei",
    totalSignals: 15100,
    moodIndex: 64,
    positive: 33,
    neutral: 40,
    negative: 27,
    topIssue: "Kesesakan jalan",
    risk: "Rendah",
  },
  {
    date: "2026-05-04",
    day: "4 Mei",
    totalSignals: 21300,
    moodIndex: 60,
    positive: 30,
    neutral: 39,
    negative: 31,
    topIssue: "Harga barang",
    risk: "Sederhana",
  },
  {
    date: "2026-05-05",
    day: "5 Mei",
    totalSignals: 24800,
    moodIndex: 57,
    positive: 28,
    neutral: 37,
    negative: 35,
    topIssue: "Subsidi bersasar",
    risk: "Sederhana",
  },
  {
    date: "2026-05-06",
    day: "6 Mei",
    totalSignals: 27600,
    moodIndex: 54,
    positive: 26,
    neutral: 36,
    negative: 38,
    topIssue: "Subsidi bersasar",
    risk: "Sederhana",
  },
  {
    date: "2026-05-07",
    day: "7 Mei",
    totalSignals: 32100,
    moodIndex: 49,
    positive: 23,
    neutral: 34,
    negative: 43,
    topIssue: "Harga barang",
    risk: "Tinggi",
  },
  {
    date: "2026-05-08",
    day: "8 Mei",
    totalSignals: 35800,
    moodIndex: 46,
    positive: 22,
    neutral: 32,
    negative: 46,
    topIssue: "Harga barang",
    risk: "Tinggi",
  },
  {
    date: "2026-05-09",
    day: "9 Mei",
    totalSignals: 29700,
    moodIndex: 51,
    positive: 25,
    neutral: 35,
    negative: 40,
    topIssue: "Kos sara hidup",
    risk: "Sederhana",
  },
  {
    date: "2026-05-10",
    day: "10 Mei",
    totalSignals: 22400,
    moodIndex: 58,
    positive: 29,
    neutral: 39,
    negative: 32,
    topIssue: "Bantuan rakyat",
    risk: "Sederhana",
  },
  {
    date: "2026-05-11",
    day: "11 Mei",
    totalSignals: 24100,
    moodIndex: 61,
    positive: 31,
    neutral: 39,
    negative: 30,
    topIssue: "Perkhidmatan digital",
    risk: "Rendah",
  },
  {
    date: "2026-05-12",
    day: "12 Mei",
    totalSignals: 26300,
    moodIndex: 56,
    positive: 27,
    neutral: 37,
    negative: 36,
    topIssue: "Bekalan air",
    risk: "Sederhana",
  },
  {
    date: "2026-05-13",
    day: "13 Mei",
    totalSignals: 30200,
    moodIndex: 52,
    positive: 25,
    neutral: 35,
    negative: 40,
    topIssue: "Bekalan air",
    risk: "Sederhana",
  },
  {
    date: "2026-05-14",
    day: "14 Mei",
    totalSignals: 33600,
    moodIndex: 48,
    positive: 22,
    neutral: 34,
    negative: 44,
    topIssue: "Banjir kilat",
    risk: "Tinggi",
  },
  {
    date: "2026-05-15",
    day: "15 Mei",
    totalSignals: 38400,
    moodIndex: 44,
    positive: 20,
    neutral: 32,
    negative: 48,
    topIssue: "Banjir kilat",
    risk: "Tinggi",
  },
  {
    date: "2026-05-16",
    day: "16 Mei",
    totalSignals: 34200,
    moodIndex: 47,
    positive: 21,
    neutral: 34,
    negative: 45,
    topIssue: "Bantuan banjir",
    risk: "Tinggi",
  },
  {
    date: "2026-05-17",
    day: "17 Mei",
    totalSignals: 28900,
    moodIndex: 53,
    positive: 26,
    neutral: 36,
    negative: 38,
    topIssue: "Bantuan banjir",
    risk: "Sederhana",
  },
  {
    date: "2026-05-18",
    day: "18 Mei",
    totalSignals: 26800,
    moodIndex: 59,
    positive: 30,
    neutral: 38,
    negative: 32,
    topIssue: "Pemulihan pasca banjir",
    risk: "Sederhana",
  },
  {
    date: "2026-05-19",
    day: "19 Mei",
    totalSignals: 25400,
    moodIndex: 62,
    positive: 32,
    neutral: 39,
    negative: 29,
    topIssue: "Perkhidmatan awam digital",
    risk: "Rendah",
  },
  {
    date: "2026-05-20",
    day: "20 Mei",
    totalSignals: 28100,
    moodIndex: 57,
    positive: 28,
    neutral: 37,
    negative: 35,
    topIssue: "AI dan pekerjaan",
    risk: "Sederhana",
  },
  {
    date: "2026-05-21",
    day: "21 Mei",
    totalSignals: 31800,
    moodIndex: 52,
    positive: 25,
    neutral: 35,
    negative: 40,
    topIssue: "AI dan pekerjaan",
    risk: "Sederhana",
  },
  {
    date: "2026-05-22",
    day: "22 Mei",
    totalSignals: 37100,
    moodIndex: 45,
    positive: 21,
    neutral: 31,
    negative: 48,
    topIssue: "Deepfake politik",
    risk: "Tinggi",
  },
  {
    date: "2026-05-23",
    day: "23 Mei",
    totalSignals: 42600,
    moodIndex: 39,
    positive: 18,
    neutral: 29,
    negative: 53,
    topIssue: "Deepfake politik",
    risk: "Tinggi",
  },
  {
    date: "2026-05-24",
    day: "24 Mei",
    totalSignals: 39800,
    moodIndex: 42,
    positive: 19,
    neutral: 31,
    negative: 50,
    topIssue: "Maklumat palsu",
    risk: "Tinggi",
  },
  {
    date: "2026-05-25",
    day: "25 Mei",
    totalSignals: 36200,
    moodIndex: 49,
    positive: 23,
    neutral: 34,
    negative: 43,
    topIssue: "Maklumat palsu",
    risk: "Tinggi",
  },
  {
    date: "2026-05-26",
    day: "26 Mei",
    totalSignals: 30700,
    moodIndex: 55,
    positive: 27,
    neutral: 37,
    negative: 36,
    topIssue: "Penjelasan agensi",
    risk: "Sederhana",
  },
  {
    date: "2026-05-27",
    day: "27 Mei",
    totalSignals: 28400,
    moodIndex: 60,
    positive: 30,
    neutral: 39,
    negative: 31,
    topIssue: "Penjelasan agensi",
    risk: "Sederhana",
  },
  {
    date: "2026-05-28",
    day: "28 Mei",
    totalSignals: 25900,
    moodIndex: 63,
    positive: 33,
    neutral: 38,
    negative: 29,
    topIssue: "Kempen literasi digital",
    risk: "Rendah",
  },
  {
    date: "2026-05-29",
    day: "29 Mei",
    totalSignals: 27300,
    moodIndex: 61,
    positive: 31,
    neutral: 39,
    negative: 30,
    topIssue: "Harga barang",
    risk: "Rendah",
  },
  {
    date: "2026-05-30",
    day: "30 Mei",
    totalSignals: 23600,
    moodIndex: 65,
    positive: 35,
    neutral: 38,
    negative: 27,
    topIssue: "Program komuniti",
    risk: "Rendah",
  },
  {
    date: "2026-05-31",
    day: "31 Mei",
    totalSignals: 21900,
    moodIndex: 67,
    positive: 37,
    neutral: 37,
    negative: 26,
    topIssue: "Program komuniti",
    risk: "Rendah",
  },
];

export const may2026IssueBreakdown: IssueBreakdown[] = [
  {
    issue: "Harga barang dan kos sara hidup",
    volume: 186400,
    negativeShare: 44,
    peakDate: "8 Mei 2026",
    mainSources: ["TikTok", "Facebook", "X/Twitter"],
  },
  {
    issue: "Banjir kilat dan bantuan setempat",
    volume: 164100,
    negativeShare: 46,
    peakDate: "15 Mei 2026",
    mainSources: ["Facebook", "Telegram", "SISPAA"],
  },
  {
    issue: "Deepfake politik dan maklumat palsu",
    volume: 158900,
    negativeShare: 50,
    peakDate: "23 Mei 2026",
    mainSources: ["X/Twitter", "TikTok", "YouTube comments"],
  },
  {
    issue: "Subsidi bersasar",
    volume: 109700,
    negativeShare: 38,
    peakDate: "6 Mei 2026",
    mainSources: ["Facebook", "Portal berita", "WhatsApp chatbot"],
  },
  {
    issue: "Perkhidmatan digital kerajaan",
    volume: 74200,
    negativeShare: 27,
    peakDate: "19 Mei 2026",
    mainSources: ["SISPAA", "Portal rasmi", "X/Twitter"],
  },
];
