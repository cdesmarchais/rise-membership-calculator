// Serves the calculator's prices from the Google Sheet the Rise Product Hub writes to.
// The hub's "Push prices to calculator" button puts the price JSON in cell A1 of the sheet.
// If the sheet can't be read, this returns an error and the calculator falls back to prices.json.
const SHEET_ID = "15C_Lppm6MZu-s67K0yIhz-8pVcaEaFNvWFFFRX7qqUw";

function firstCell(csv) {
  const s = csv.trim();
  if (!s.startsWith('"')) return s.split(/,|\n/)[0];
  let out = "", i = 1;
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '"') { if (s[i + 1] === '"') { out += '"'; i++; } else break; }
    else out += c;
  }
  return out;
}

export default async () => {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&range=A1`;
    const r = await fetch(url, { redirect: "follow" });
    if (!r.ok) throw new Error("sheet " + r.status);
    const data = JSON.parse(firstCell(await r.text()));
    if (!data || !Array.isArray(data.meds) || !data.meds.length || !data.tiers || !data.alc) throw new Error("bad data");
    return new Response(JSON.stringify(data), {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=0, s-maxage=30" }
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e.message || e) }), {
      status: 502, headers: { "content-type": "application/json", "cache-control": "no-store" }
    });
  }
};

export const config = { path: "/api/prices" };
