import { enrichedDistros } from "../src/data/rawDistros.ts";
import { downloadMap } from "../src/data/constants.ts";
import { writeFile } from "node:fs/promises";
const results = [];
const queue = enrichedDistros.map(d => ({name:d.distro,url:downloadMap[d.distro] || ""}));
await Promise.all(Array.from({length:8},async () => {
  while (queue.length) {
    const item = queue.shift();
    try {
      if (!item.url) throw new Error("URL absente");
      const response = await fetch(item.url,{signal:AbortSignal.timeout(10000),redirect:"follow",headers:{"user-agent":"DistroSentinel-LinkAudit/1.0"}});
      await response.body?.cancel();
      results.push({...item,status:response.status,finalUrl:response.url,ok:response.ok});
    } catch (error) {
      results.push({...item,status:null,ok:false,error:String(error.cause?.code || error.name || "Error")});
    }
  }
}));
results.sort((a,b)=>a.name.localeCompare(b.name));
const summary={checkedAt:new Date().toISOString(),total:results.length,ok:results.filter(x=>x.ok).length,unconfirmed:results.filter(x=>!x.ok).length,results};
await writeFile("catalogue-link-audit.json",JSON.stringify(summary,null,2)+"\n");
console.log(JSON.stringify({total:summary.total,ok:summary.ok,unconfirmed:summary.unconfirmed}));
for(const result of results) if(!result.ok) console.log(result.name,result.status ?? result.error,result.url);
