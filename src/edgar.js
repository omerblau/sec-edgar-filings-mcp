export function normalizeEdgarHit(hit = {}) {
  const src = hit._source || {};
  const adsh = src.adsh || "";
  const cikRaw = Array.isArray(src.ciks) && src.ciks[0] ? String(src.ciks[0]).replace(/^0+/, "") : "";
  const adshNoDash = adsh.replace(/-/g, "");
  const secUrl = cikRaw && adshNoDash
    ? `https://www.sec.gov/Archives/edgar/data/${cikRaw}/${adshNoDash}/${adsh}-index.htm`
    : "";
  return {
    id: hit._id || adsh,
    adsh,
    form: src.form || "",
    fileDate: src.file_date || "",
    displayNames: Array.isArray(src.display_names) ? src.display_names : [],
    ciks: Array.isArray(src.ciks) ? src.ciks : [],
    sics: Array.isArray(src.sics) ? src.sics : [],
    secUrl
  };
}

export async function searchEdgar(input = {}) {
  const query = String(input.query ?? "artificial intelligence").trim();
  const forms = Array.isArray(input.forms) && input.forms.length > 0 ? input.forms : ["D"];
  const maxResults = Math.max(1, Math.min(Number(input.maxResults) || 20, 100));

  const params = new URLSearchParams({
    q: query,
    forms: forms.join(",")
  });
  const res = await fetch(`https://efts.sec.gov/LATEST/search-index?${params.toString()}`, {
    headers: {
      "User-Agent": "AgentDataLabs omerblau@gmail.com",
      Accept: "application/json"
    }
  });
  if (!res.ok) throw new Error(`SEC EDGAR HTTP ${res.status}`);
  const data = await res.json();
  return (data.hits?.hits || []).map(normalizeEdgarHit).slice(0, maxResults);
}
