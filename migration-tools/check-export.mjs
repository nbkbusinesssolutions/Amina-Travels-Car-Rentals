// Read-only snapshot fingerprint check; no rate amounts or file contents printed.
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const expected={"package.json":"0497f607","src/components/ameena/home-sections.tsx":"e624b282","src/components/ameena/journey-dock.tsx":"235fe6b6","src/lib/enquiry-context.tsx":"c532d4cd","src/data/ameena-fleet.ts":"059f38e8","src/routes/fleet.tsx":"67c82a4a","src/styles.css":"ad37bcd9","vite.config.ts":"3d8a3597","AGENTS.md":"bf3ede5d"};
function hash(s){let h=2166136261;s=s.replace(/\r\n/g,"\n");for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h.toString(16).padStart(8,"0")}
let mismatches=0;
for(const [p,h] of Object.entries(expected)){const f=path.join(root,p);if(!fs.existsSync(f)){console.log('MISSING',p);mismatches++;continue}const same=hash(fs.readFileSync(f,'utf8'))===h;console.log(same?'MATCH':'DIFF',p);if(!same)mismatches++}
const f=path.join(root,'src/data/ameena-fleet.ts');let bad=false;
if(fs.existsSync(f)){const s=fs.readFileSync(f,'utf8');const ids=[...s.matchAll(/item\("([^"]+)"/g)].map(x=>x[1]);const rates=/₹\s*\d|\b(?:price|unit)\??\s*:/.test(s);console.log('Catalogue IDs:',ids.length,'unique:',new Set(ids).size,'rate-like field or value:',rates?'DETECTED':'not detected');bad=rates||ids.length!==35||new Set(ids).size!==35;}else bad=true;
console.log('Mismatched or missing fingerprints:',mismatches);
console.log('This is a snapshot check only, not a security or build test. DIFF can reflect intentional edits or export normalization; verify before proceeding.');
if(bad||mismatches)process.exitCode=1;
