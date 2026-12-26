const test=require("node:test"),assert=require("node:assert"),fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"..","public","index.html"),"utf8");
test("progress exact",()=>{const m=html.match(/function progress\(c\)\{[^}]+\}/);assert.ok(m);
 const progress=eval("("+m[0].replace("function progress","function")+")");
 assert.strictEqual(progress({collected:38750000,target:40000000}),96.875);
 assert.strictEqual(progress({collected:61300000,target:85000000}),61300000/85000000*100);
 assert.strictEqual(progress({collected:999,target:100}),100);});
test("bank debit pattern present",()=>{for(const k of ["chainlybank_state","donasi_qris","pinHash","chainlypay_state_v1","chainlysso.session.v1","chainlyverify_status_v1"])assert.ok(html.includes(k),k);});
