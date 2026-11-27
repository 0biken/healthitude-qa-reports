const t=require('fs').readFileSync(process.argv[2],'utf8');const m=t.match(/"\[.*\]"/s);const r=JSON.parse(JSON.parse(m[0]));
require('fs').writeFileSync(process.argv[2].replace('.json','.clean.json'),JSON.stringify(r,null,1));
for(const x of r)console.log(x.id.padEnd(7),x.result.padEnd(5),x.note);
