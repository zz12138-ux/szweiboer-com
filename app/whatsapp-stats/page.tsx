"use client";

import { FormEvent, useState } from "react";
import "./stats.css";

type TrafficRow = { sourceType: string; sourceLabel: string; visits: number; visitors: number; whatsappClicks: number };
type LandingRow = { landingPath: string; visits: number; visitors: number; whatsappClicks: number };

type Stats = {
  totals: { today?: number; last7Days?: number; last30Days?: number; allTime?: number };
  quality: { uniqueVisitors7Days?: number; effectiveClicks7Days?: number; uniqueVisitorsAllTime?: number; effectiveClicksAllTime?: number };
  byProduct: Array<{ productCode: string; clicks: number; uniqueVisitors: number; effectiveClicks: number }>;
  byEvent: Array<{ eventKey: string; pagePath: string; clicks: number }>;
  byDate: Array<{ date: string; clicks: number; uniqueVisitors: number; effectiveClicks: number }>;
  forms?: { available: boolean; received30Days: number; bySource: Array<{ sourceLabel: string; received: number }> };
  traffic?: {
    available: boolean;
    totals: { visits30Days: number; visitors30Days: number; aiVisits30Days: number; whatsappClicks30Days: number };
    bySource: TrafficRow[];
    byLandingPage: LandingRow[];
    byDate: Array<{ date: string; visits: number; visitors: number; aiVisits: number }>;
  };
};


const conversion = (clicks: number, visits: number) => visits > 0 ? `${((clicks / visits) * 100).toFixed(1)}%` : "—";

const labels: Record<string, string> = {
  "AI - ChatGPT": "ChatGPT", "AI - Perplexity": "Perplexity", "AI - Gemini": "Gemini",
  "AI - Claude": "Claude", "AI - Copilot": "Copilot", "Direct / unknown": "直接访问／无来源信息",
  "Unattributed forms": "表单来源未提供", "Unmatched WhatsApp": "WhatsApp 来源未匹配",
};

function sourceRows(stats: Stats) {
  const sources = new Map<string, { visits: number; clicks: number; forms: number }>();
  const row = (label: string) => {
    const value = sources.get(label) ?? { visits: 0, clicks: 0, forms: 0 };
    sources.set(label, value);
    return value;
  };
  for (const item of stats.traffic?.bySource ?? []) {
    const source = row(item.sourceLabel);
    source.visits += item.visits;
    source.clicks += item.whatsappClicks;
  }
  for (const item of stats.forms?.bySource ?? []) row(item.sourceLabel).forms += item.received;
  if (stats.traffic?.available) {
    const missing = (stats.totals.last30Days ?? 0) - stats.traffic.totals.whatsappClicks30Days;
    if (missing > 0) row("Unmatched WhatsApp").clicks = missing;
  }
  return [...sources].sort((a, b) => b[1].visits - a[1].visits || b[1].clicks - a[1].clicks || b[1].forms - a[1].forms);
}

export default function WhatsAppStatsPage() {
  const [key, setKey] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const breakdown = stats ? sourceRows(stats) : [];

  async function load(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/stats", { headers: { "x-stats-key": key } });
      if (!response.ok) throw new Error("Invalid password or unavailable statistics.");
      setStats((await response.json()) as Stats);
    } catch (err) {
      setStats(null);
      setError(err instanceof Error ? err.message : "Unable to load statistics.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="statsPage">
    <section className="statsShell">
      <p className="statsEyebrow">WEIBOER · PRIVATE ANALYTICS</p>
      <h1>独立站来源与询盘看板</h1>
      <p className="statsIntro">查看最近 30 天访客从哪里来、哪些渠道带来联系动作和网站表单。WhatsApp 对话是否实际收到，由跟进人确认。</p>
      {!stats && <form className="statsLogin" onSubmit={load}><label htmlFor="stats-key">看板密码</label><input id="stats-key" type="password" value={key} onChange={(event) => setKey(event.target.value)} autoComplete="current-password" required /><button type="submit" disabled={loading}>{loading ? "正在加载…" : "查看数据"}</button>{error && <p className="statsError">{error}</p>}</form>}
      {stats && <>
        <div className="statsCards trafficCards" aria-label="最近 30 天汇总">
          <div><span>进入次数</span><strong>{stats.traffic?.available ? stats.traffic.totals.visits30Days : "—"}</strong></div>
          <div><span>WhatsApp 点击</span><strong>{stats.totals.last30Days ?? 0}</strong></div>
          <div><span>已收到表单</span><strong>{stats.forms?.available ? stats.forms.received30Days : "—"}</strong></div>
          <div><span>AI 来源访问</span><strong>{stats.traffic?.available ? stats.traffic.totals.aiVisits30Days : "—"}</strong></div>
        </div>
        <section className="statsPanel">
          <h2>来源明细 · 最近 30 天</h2>
          <p className="statsNote">进入按匿名会话统计。WhatsApp 为按钮点击次数。已收到表单为成功存入网站后台的记录，只有访客选择分享来源且有来源记录时才归因。</p>
          {breakdown.length ? <table><thead><tr><th scope="col">来源</th><th scope="col">进入</th><th scope="col">WhatsApp 点击</th><th scope="col">已收到表单</th></tr></thead>
            <tbody>{breakdown.map(([label, row]) => <tr key={label}><th scope="row">{labels[label] ?? label}</th><td>{stats.traffic?.available ? row.visits : "—"}</td><td>{stats.traffic?.available ? row.clicks : "—"}</td><td>{stats.forms?.available ? row.forms : "—"}</td></tr>)}</tbody>
          </table> : <p className="statsEmpty">暂时没有可显示的来源记录。</p>}
          <details className="statsNote"><summary>推广链接怎么写</summary><p>在对应产品页链接后加 UTM 来源。例如 LinkedIn 发 FD16 的产品内容，可使用 <a href="/laptops/dual-screen/wb-lt-09/?utm_source=linkedin&utm_medium=social&utm_campaign=fd16">FD16 的 LinkedIn 推广链接</a>。更换平台时也更换 utm_source。</p></details>
          {!stats.forms?.available && <p className="statsEmpty">表单汇总暂时不可用。</p>}
        </section>
        {stats.traffic?.available ? <>
          <section className="statsPanel"><h2>Landing pages</h2>{stats.traffic.byLandingPage.length ? <table><thead><tr><th>Landing page</th><th>Visits</th><th>Visitors</th><th>WhatsApp</th><th>Conversion</th></tr></thead><tbody>{stats.traffic.byLandingPage.map((row) => <tr key={row.landingPath}><td>{row.landingPath}</td><td>{row.visits}</td><td>{row.visitors}</td><td>{row.whatsappClicks}</td><td>{conversion(row.whatsappClicks, row.visits)}</td></tr>)}</tbody></table> : <p className="statsEmpty">No landing-page sessions recorded yet.</p>}</section>
        </> : <section className="statsPanel statsUnavailable"><h2>Traffic-source reporting is not enabled yet.</h2><p>The dashboard will keep showing existing WhatsApp data. Apply the included D1 migration to begin collecting new anonymous visit-source data; historical visits cannot be reconstructed.</p></section>}
        <section className="statsPanel"><h2>Clicks by date · last 30 days</h2>{stats.byDate.length ? <table><thead><tr><th>Date</th><th>Raw clicks</th><th>Visitors</th><th>Effective clicks</th></tr></thead><tbody>{stats.byDate.map((row) => <tr key={row.date}><td>{row.date}</td><td>{row.clicks}</td><td>{row.uniqueVisitors}</td><td>{row.effectiveClicks}</td></tr>)}</tbody></table> : <p className="statsEmpty">No clicks recorded in the last 30 days.</p>}</section>
        <section className="statsPanel"><h2>Clicks by product</h2>{stats.byProduct.length ? <table><thead><tr><th>Product</th><th>Raw clicks</th><th>Visitors</th><th>Effective clicks</th></tr></thead><tbody>{stats.byProduct.map((row) => <tr key={row.productCode}><td>{row.productCode}</td><td>{row.clicks}</td><td>{row.uniqueVisitors}</td><td>{row.effectiveClicks}</td></tr>)}</tbody></table> : <p className="statsEmpty">No clicks recorded yet.</p>}</section>
        <section className="statsPanel"><h2>Clicks by entry point</h2>{stats.byEvent.length ? <table><thead><tr><th>Entry point</th><th>Page</th><th>Clicks</th></tr></thead><tbody>{stats.byEvent.map((row) => <tr key={`${row.eventKey}-${row.pagePath}`}><td>{row.eventKey}</td><td>{row.pagePath}</td><td>{row.clicks}</td></tr>)}</tbody></table> : <p className="statsEmpty">No clicks recorded yet.</p>}</section>
        <button className="statsRefresh" type="button" onClick={() => load({ preventDefault() {} } as FormEvent)}>Refresh</button>
      </>}
    </section>
  </main>;
}
