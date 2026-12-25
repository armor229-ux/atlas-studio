import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { createHash } from "node:crypto";
const root = process.cwd(), enc = join(root, "assets-encoded");
function walk(d){ return readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):[join(d,e.name)]); }
const hashes = new Map(readFileSync(join(enc,"MANIFEST.sha256"),"utf8").trim().split("\n").map(l=>[l.slice(66),l.slice(0,64)]));
for (const file of walk(enc).filter(f=>f.endsWith(".b64"))) {
  const rel = relative(enc,file).slice(0,-4);
  const data = Buffer.from(readFileSync(file,"utf8"),"base64");
  const hash = createHash("sha256").update(data).digest("hex");
  if (hashes.get(rel) !== hash) throw new Error(`Asset hash mismatch: ${rel}`);
  mkdirSync(dirname(join(root,rel)),{recursive:true});
  writeFileSync(join(root,rel),data);
}
console.log(`Decoded and verified ${hashes.size} binary assets.`);
