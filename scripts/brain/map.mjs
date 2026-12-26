// Writes .brain/map.html: the whole project as a living network, in one file that works offline.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { OUTPUT } from "./graph.mjs";
import { affected, needed } from "./query.mjs";

const AREAS = [["pages", "Pages", "#c6ff3d"], ["interface", "Interface", "#6fe3c1"], ["api", "API", "#ff9f5a"], ["server", "Server", "#ff6b81"], ["logic", "Logic", "#7cc4ff"], ["data", "Data", "#b79cff"], ["database", "Database", "#ffd84d"], ["services", "Outside services", "#ffffff"], ["automation", "Automation", "#5de0ff"], ["scripts", "Scripts", "#8f9bb3"], ["setup", "Settings", "#f29bd4"], ["tests", "Tests", "#5c6478"]];

/** Files and everything outside the code, with functions folded into their file. */
export function mapData(brain) {
  const home = id => { const node = brain.nodes.get(id); return ["function", "component", "value", "class"].includes(node.type) ? node.file : id; };
  const kept = [...brain.nodes.values()].filter(node => home(node.id) === node.id && node.type !== "command"), index = new Map(kept.map((node, position) => [node.id, position]));
  const joined = new Map();
  for (const edge of brain.graph.edges) {
    const from = index.get(home(edge.from)), to = index.get(home(edge.to));
    if (from === undefined || to === undefined || from === to || edge.kind === "contains" || edge.kind === "imports types") continue;
    joined.set(`${from},${to}`, (joined.get(`${from},${to}`) || new Set()).add(edge.kind));
  }
  const edges = [...joined].map(([key, kinds]) => [...key.split(",").map(Number), [...kinds].join(", ")]), degree = kept.map(() => 0);
  for (const [from, to] of edges) { degree[from]++; degree[to]++; }
  const nodes = kept.map((node, position) => ({ n: node.type === "file" ? node.file : node.name, t: node.type, a: AREAS.findIndex(area => area[0] === node.area), d: degree[position], c: brain.out(node.id).filter(edge => edge.kind === "contains").length }));
  // Followed function by function, so sharing a file with something is not counted as a connection.
  const places = (ids, self) => [...new Set([...ids].map(id => index.get(home(id))).filter(position => position !== undefined && position !== self))];
  const up = kept.map((node, self) => places(affected(brain, [node.id]).keys(), self)), down = kept.map((node, self) => places(needed(brain, [node.id]), self));
  return { nodes, edges, up, down, spots: layout(nodes, edges) };
}

// Each area is a region of the brain; connections pull related parts together. Same input, same picture.
function layout(nodes, edges) {
  const center = nodes.map(node => { const angle = node.a / AREAS.length * Math.PI * 2 - Math.PI / 2; return [Math.cos(angle) * 760, Math.sin(angle) * 520]; });
  const spots = nodes.map((_, index) => { const angle = index * 2.39996, radius = 9 * Math.sqrt(index % 200); return [center[index][0] + Math.cos(angle) * radius, center[index][1] + Math.sin(angle) * radius]; });
  for (let step = 0; step < 220; step++) {
    const heat = 1 - step / 220, move = nodes.map(() => [0, 0]);
    for (let a = 0; a < nodes.length; a++) for (let b = a + 1; b < nodes.length; b++) {
      const dx = spots[a][0] - spots[b][0], dy = spots[a][1] - spots[b][1], square = dx * dx + dy * dy + 1;
      if (square > 40000) continue;
      const push = 420 / square; move[a][0] += dx * push; move[a][1] += dy * push; move[b][0] -= dx * push; move[b][1] -= dy * push;
    }
    for (const [a, b] of edges) { const dx = spots[b][0] - spots[a][0], dy = spots[b][1] - spots[a][1], pull = .02 / Math.sqrt(Math.max(1, Math.min(nodes[a].d, nodes[b].d))); move[a][0] += dx * pull; move[a][1] += dy * pull; move[b][0] -= dx * pull; move[b][1] -= dy * pull; }
    for (let index = 0; index < nodes.length; index++) for (const axis of [0, 1]) spots[index][axis] += Math.max(-24, Math.min(24, move[index][axis] + (center[index][axis] - spots[index][axis]) * .03)) * heat;
  }
  return spots.map(([x, y]) => [Math.round(x), Math.round(y)]);
}

export function writeMap(brain) {
  const data = JSON.stringify({ ...mapData(brain), areas: AREAS, built: brain.graph.builtAt }).replaceAll("<", "\\u003c"), file = path.join(OUTPUT, "map.html");
  writeFileSync(file, PAGE.replace("/*DATA*/null", () => data));
  return file;
}

const PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SaaSFolio code brain</title>
<style>
:root{color-scheme:dark;--ink:#eef1ea;--soft:#a5ab9f;--line:#23281f;--panel:#0c0f0bf2;--lime:#c6ff3d}
*{box-sizing:border-box}body{margin:0;height:100dvh;overflow:hidden;background:radial-gradient(ellipse at 45% 45%,#10160c,#050604 70%);color:var(--ink);font:14px/1.5 ui-sans-serif,system-ui,sans-serif}
canvas{position:fixed;inset:0;cursor:grab;touch-action:none}canvas.drag{cursor:grabbing}
aside{position:fixed;top:16px;left:16px;bottom:16px;width:330px;display:flex;flex-direction:column;gap:14px;padding:18px;overflow:auto;border:1px solid var(--line);border-radius:14px;background:var(--panel)}
h1{margin:0;font-size:19px;letter-spacing:-.02em}h2{margin:0;font-size:13px;overflow-wrap:anywhere}p{margin:0;color:var(--soft)}
input[type=search]{width:100%;padding:10px 12px;border:1px solid #3a4233;border-radius:9px;background:#050604;color:var(--ink);font:inherit}
:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
button{font:inherit;color:inherit;cursor:pointer}.areas{display:flex;flex-wrap:wrap;gap:6px}.areas button{display:flex;align-items:center;gap:7px;padding:4px 10px;border:1px solid var(--line);border-radius:99px;background:none}.areas button[aria-pressed=false]{opacity:.38}.dot{width:9px;height:9px;border-radius:50%}
ul{margin:4px 0 0;padding:0;list-style:none}li button{width:100%;padding:4px 6px;border:0;border-radius:6px;background:none;text-align:left;overflow-wrap:anywhere;font-size:13px}li button:hover{background:#1b2116}small{color:var(--soft)}
.up{color:#ffb27a}.down{color:#8fd2ff}#clear{align-self:start;padding:6px 12px;border:1px solid #3a4233;border-radius:8px;background:none}
@media(max-width:700px){aside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:46dvh}}
</style><canvas id="view" aria-label="Network of the project's parts. Use the search box to explore it by keyboard."></canvas>
<aside><div><h1>SaaSFolio code brain</h1><p id="facts"></p></div><input id="search" type="search" placeholder="Find a page, file, table…" aria-label="Find a part"><div class="areas" id="areas" role="group" aria-label="Show or hide areas"></div><div id="detail" aria-live="polite"></div></aside>
<script>
const D=/*DATA*/null,{nodes,edges,spots,areas}=D,$=id=>document.getElementById(id),canvas=$("view"),g=canvas.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const shown=areas.map(a=>a[0]!=="tests"),out=nodes.map(()=>[]),into=nodes.map(()=>[]);edges.forEach((e,i)=>{out[e[0]].push(i);into[e[1]].push(i)});
let scale=.5,ox=0,oy=0,W=0,H=0,chosen=-1,hover=-1,up=new Set,down=new Set,live=[],dirty=true;
const size=n=>2.6+Math.sqrt(n.d)*1.15,visible=i=>shown[nodes[i].a],at=i=>[spots[i][0]*scale+ox,spots[i][1]*scale+oy];
function fit(){const side=innerWidth>700?346:0,down=innerWidth>700?0:innerHeight*.46;W=innerWidth;H=innerHeight;const r=devicePixelRatio||1;canvas.width=W*r;canvas.height=H*r;canvas.style.width=W+"px";canvas.style.height=H+"px";g.setTransform(r,0,0,r,0,0);const xs=spots.map(s=>s[0]),ys=spots.map(s=>s[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);scale=Math.min((W-side-60)/(b-a),(H-down-60)/(d-c));ox=side+(W-side-(a+b)*scale)/2;oy=(H-down-(c+d)*scale)/2;dirty=true}
function choose(i,move){chosen=i;up=new Set(i<0?[]:D.up[i].filter(visible));down=new Set(i<0?[]:D.down[i].filter(visible));live=edges.map((e,k)=>k).filter(k=>{const [a,b]=edges[k];if(!visible(a)||!visible(b))return false;return i<0?k%7===0:(a===i||down.has(a))&&down.has(b)||(b===i||up.has(b))&&up.has(a)});if(i>=0&&move){ox+=W*.6-at(i)[0];oy+=H*(W>700?.5:.27)-at(i)[1]}detail();dirty=true}
function row(i,cls,kind){const li=document.createElement("li"),b=document.createElement("button");b.textContent=nodes[i].n;b.className=cls||"";if(kind){const s=document.createElement("small");s.textContent=" "+kind;b.append(s)}b.onclick=()=>choose(i,true);li.append(b);return li}
function block(title,items){const f=document.createDocumentFragment();if(!items.length)return f;const h=document.createElement("h2"),u=document.createElement("ul");h.textContent=title;u.append(...items);f.append(h,u);return f}
function detail(){const box=$("detail");box.replaceChildren();if(chosen<0){const p=document.createElement("p");p.textContent="Click any point to see what it needs and what would be affected if it changed.";box.append(p);return}const n=nodes[chosen],h=document.createElement("h2"),p=document.createElement("p"),c=document.createElement("button");h.textContent=n.n;h.style.color=areas[n.a][2];p.textContent=areas[n.a][1]+" · "+n.t+(n.c?" · "+n.c+" parts inside":"")+" · a change here can affect "+up.size+" other files, pages or jobs";c.id="clear";c.textContent="Show everything";c.onclick=()=>choose(-1);box.append(h,p,c,block("Used by",into[chosen].filter(e=>visible(edges[e][0])).map(e=>row(edges[e][0],"up",edges[e][2]))),block("Depends on",out[chosen].filter(e=>visible(edges[e][1])).map(e=>row(edges[e][1],"down",edges[e][2]))))}
function draw(time){if(dirty||!still){g.clearRect(0,0,W,H);const focus=chosen>=0;g.lineWidth=.6;{g.strokeStyle=focus?"#ffffff08":"#ffffff12";g.beginPath();for(const [a,b] of edges)if(visible(a)&&visible(b)){const p=at(a),q=at(b);g.moveTo(...p);g.lineTo(...q)}g.stroke()}
if(focus){g.lineWidth=1.1;for(const k of live){const [a,b]=edges[k],p=at(a),q=at(b);g.strokeStyle=b===chosen||up.has(b)?"#ffb27a66":"#8fd2ff66";g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}}
if(!still){const some=live.length>420?live.filter((_,i)=>i%Math.ceil(live.length/420)===0):live;for(const k of some){const [a,b]=edges[k],t=(time/2600+k*.618)%1,p=at(a),q=at(b);g.globalAlpha=Math.sin(t*Math.PI)*(focus?.95:.55);g.fillStyle=areas[nodes[a].a][2];g.beginPath();g.arc(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,focus?2:1.3,0,7);g.fill()}g.globalAlpha=1}
nodes.forEach((n,i)=>{if(!visible(i))return;const lit=!focus||i===chosen||up.has(i)||down.has(i),[x,y]=at(i),r=size(n)*Math.max(.6,Math.min(2,scale*1.5));g.globalAlpha=lit?1:.13;g.fillStyle=areas[n.a][2];g.beginPath();g.arc(x,y,r,0,7);g.fill();if(i===chosen||i===hover){g.lineWidth=2;g.strokeStyle="#fff";g.beginPath();g.arc(x,y,r+4,0,7);g.stroke()}});g.globalAlpha=1;g.font="12px ui-sans-serif,system-ui";g.textAlign="center";
const names=nodes.map((n,i)=>i).filter(i=>visible(i)&&(i===chosen||i===hover||(focus?(up.has(i)||down.has(i))&&live.length<60:0)||nodes[i].d>=34&&!focus||scale>1.3&&nodes[i].d>5&&!focus));const used=[];for(const i of names.sort((a,b)=>(b===hover)-(a===hover)||(b===chosen)-(a===chosen)||nodes[b].d-nodes[a].d)){const [x,y]=at(i),s=nodes[i].n.split("/").slice(-2).join("/"),w=g.measureText(s).width/2+4,top=y-size(nodes[i])-20;if(used.some(u=>Math.abs(u[0]-x)<u[2]+w&&Math.abs(u[1]-top)<17))continue;used.push([x,top,w]);g.fillStyle="#050604cc";g.fillRect(x-w,top,w*2,16);g.fillStyle="#eef1ea";g.fillText(s,x,top+12)}
if(!focus)areas.forEach((a,k)=>{if(!shown[k])return;const own=nodes.map((n,i)=>i).filter(i=>nodes[i].a===k);if(!own.length)return;const x=own.reduce((s,i)=>s+at(i)[0],0)/own.length,y=Math.min(...own.map(i=>at(i)[1]))-26;g.font="600 13px ui-sans-serif,system-ui";g.fillStyle=a[2];g.fillText(a[1],x,Math.max(16,y))});dirty=false}requestAnimationFrame(draw)}
const near=(x,y)=>{let best=-1,d=196;nodes.forEach((n,i)=>{if(!visible(i))return;const p=at(i),q=(p[0]-x)**2+(p[1]-y)**2;if(q<d){d=q;best=i}});return best};
let drag=null;canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,false];canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(drag){const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(drag[2]||Math.abs(dx)+Math.abs(dy)>4){ox+=dx;oy+=dy;drag=[e.clientX,e.clientY,true];canvas.classList.add("drag");dirty=true}}else{const h=near(e.clientX,e.clientY);if(h!==hover){hover=h;dirty=true}}};canvas.onpointerup=e=>{if(drag&&!drag[2])choose(near(e.clientX,e.clientY));drag=null;canvas.classList.remove("drag")};
canvas.addEventListener("wheel",e=>{e.preventDefault();const f=Math.exp(-e.deltaY*.0014),s=Math.max(.15,Math.min(5,scale*f));ox=e.clientX-(e.clientX-ox)*s/scale;oy=e.clientY-(e.clientY-oy)*s/scale;scale=s;dirty=true},{passive:false});
$("search").oninput=e=>{const q=e.target.value.trim().toLowerCase(),box=$("detail");if(q.length<2)return detail();const hits=nodes.map((n,i)=>i).filter(i=>nodes[i].n.toLowerCase().includes(q)).sort((a,b)=>nodes[b].d-nodes[a].d).slice(0,25);box.replaceChildren(hits.length?block(hits.length+" found",hits.map(i=>row(i))):Object.assign(document.createElement("p"),{textContent:"Nothing found."}))};
areas.forEach((a,k)=>{const b=document.createElement("button"),d=document.createElement("span");d.className="dot";d.style.background=a[2];b.append(d,a[1]);b.setAttribute("aria-pressed",shown[k]);b.onclick=()=>{shown[k]=!shown[k];b.setAttribute("aria-pressed",shown[k]);choose(chosen>=0&&visible(chosen)?chosen:-1)};$("areas").append(b)});
$("facts").textContent=nodes.length+" parts and "+edges.length+" connections, mapped "+new Date(D.built).toLocaleString();addEventListener("resize",fit);fit();choose(-1);requestAnimationFrame(draw);
</script></html>`;
