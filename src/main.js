import { Actor } from "apify";
import { searchEdgar } from "./edgar.js";

await Actor.init();
const input = (await Actor.getInput()) || {};
const records = await searchEdgar(input);
console.log(`Fetched ${records.length} SEC EDGAR filings.`);

for (let i = 0; i < records.length; i += 25) {
  const batch = records.slice(i, i + 25);
  const res = await Actor.pushData(batch, "filing-record");
  if (res?.eventChargeLimitReached) break;
}
await Actor.exit();
