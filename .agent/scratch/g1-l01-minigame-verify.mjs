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
await send("Page.navigate", { url: "http://localhost:8102/group1/home/hsk1/l01/" });
await sleep(5000);
console.log("HUB:", await evalv(`document.body.innerText.includes('ศูนย์รวมมินิเกม')`));
await jsClick("ศูนย์รวมมินิเกม");
await sleep(2000);
console.log("GAME1_TITLE:", await evalv(`document.body.innerText.includes('เกม 1: เลือกพยางค์จากเสียง')`));
console.log("GAME2_TITLE:", await evalv(`document.body.innerText.includes('เกม 2: เติมพยัญชนะต้น')`));
console.log("GAME3_TITLE:", await evalv(`document.body.innerText.includes('เกม 3: จับคู่คำศัพท์กับรูปภาพ')`));
console.log("SCORE:", await evalv(`document.body.innerText.includes('คะแนนเกมรวม: 0 / 15')`));
console.log("Q1_BUTTONS:", await evalv(`document.querySelectorAll('section')[0].innerText`).then(s => s.includes('bā')&&s.includes('pá')));
console.log("IMG_EMOJI:", await evalv(`JSON.stringify([...document.querySelectorAll('section')][2] ? [...document.querySelectorAll('section')][2].innerText.split('\n').filter(l=>/^(茶|狗|猫|杯子|学生)$/.test(l)) : [])`));
await send("Page.close");
console.log("DONE");
