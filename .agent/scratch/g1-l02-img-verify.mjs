const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const res = await fetch("http://127.0.0.1:9222/json/new?" + encodeURIComponent("about:blank"), { method: "PUT" });
const t = await res.json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id = 0; const pending = new Map();
const send = (m, p = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
await new Promise((r) => (ws.onopen = r));
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
};
await send("Page.enable"); await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
const evalv = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true })).result.value;
const jsClick = async (txt) => {
  const r = await evalv(`(() => { const h=[...document.querySelectorAll('h2,h3')].find(x=>x.innerText.includes(${JSON.stringify(txt)})); if(h){ const c=h.closest('[class*=cursor-pointer]')||h.parentElement.parentElement; c.click(); return true; } const bs=[...document.querySelectorAll('button')]; const b=bs.find(x=>x.innerText.includes(${JSON.stringify(txt)})); if(b){ b.click(); return true; } return false; })()`);
  return r;
};
await send("Page.navigate", { url: "http://localhost:8102/group1/home/hsk1/l02/" });
await sleep(5000);
await jsClick("แบบฝึกหัดทบทวน");
await sleep(1800);
await jsClick("Part 3");
await sleep(1800);
console.log("IMGS:", await evalv(`JSON.stringify([...document.querySelectorAll('img')].filter(i=>i.src.includes('l02_p3')).map(i=>({src:i.src.split('/').pop(),ok:i.complete&&i.naturalWidth>0,w:i.naturalWidth})))`));