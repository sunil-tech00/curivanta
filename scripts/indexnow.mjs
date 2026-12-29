// After a website push is live: tells Bing (and the other IndexNow search engines; Bing feeds ChatGPT search and
// Copilot) about every page in the live sitemap, so new and changed pages are crawled now instead of whenever.
// Run: node scripts/indexnow.mjs   (the key file public/dbf4c7bb7d4e92df0319a7ea0281f797.txt must already be live)
const KEY = "dbf4c7bb7d4e92df0319a7ea0281f797";
const HOST = "curivanta.com";
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const keyLive = (await fetch(`https://${HOST}/${KEY}.txt`)).ok;
if (!keyLive) { console.error("indexnow: the key file isn't live yet; push and wait for the deploy first"); process.exit(1); }
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }) });
console.log(`indexnow: ${urlList.length} pages sent, answer ${r.status}`);
