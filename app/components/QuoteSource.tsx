"use client";

const key = "wb_entry_v1";
export function rememberEntry() {
  try {
    if (sessionStorage.getItem(key)) return;
    const query = new URLSearchParams(location.search);
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    const paid = ["gclid","gbraid","wbraid"].some(k => query.has(k));
    const tags = ["source","medium","campaign","term","content"].map(k => query.get("utm_" + k) || "");
    if (paid) { tags[0] ||= "google"; tags[1] ||= "cpc"; }
    if (!tags[0] && ref !== location.hostname) tags[0] = ref;
    const entry = [location.pathname, ...tags.map(t => /^[a-z0-9_. +~-]{1,80}$/i.test(t) ? t : "")];
    sessionStorage.setItem(key, JSON.stringify(entry));
  } catch { /* A quote must work without storage. */ }
}
export function entryForQuote(form: FormData) {
  if (!form.has("shareSource")) return;
  try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch { return; }
}
export function SourceChoice() {
  return <label className="full dualOemFull wbConsent" style={{display:"block",fontSize:13,fontWeight:400,gridColumn:"1 / -1"}}>
    <input type="checkbox" name="shareSource" /> Include my landing page and campaign details with this inquiry (optional). <a href="/privacy/" target="_blank" rel="noreferrer">Privacy</a>
  </label>;
}
