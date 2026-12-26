// Writes .brain/map.html: the whole project as a living 3D brain, in one file that works
// offline. Nothing is written on it until you point at a part, which shows its name.
// Clicking a part flies inside: its connections open as 3D layers around it.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { OUTPUT } from "./graph.mjs";
import { CONTENT, DEPENDS, FLOW } from "./query.mjs";

// Region of the brain and colour for each area. x is left/right, y up, z front.
const REGIONS = {
  pages: [[.55, .45, .8], [.78, 1, .24]], interface: [[-.55, .45, .8], [.44, .89, .76]], api: [[.95, -.05, .25], [1, .62, .35]], server: [[-.95, -.05, .25], [1, .42, .51]],
  logic: [[.5, .95, -.1], [.49, .77, 1]], data: [[-.5, .95, -.1], [.72, .61, 1]], scripts: [[.6, .35, -.9], [.56, .66, .8]], setup: [[-.6, .35, -.9], [.95, .61, .83]],
  tests: [[0, .1, -1], [.42, .48, .62]], services: [[0, 0, .1], [1, 1, 1]], database: [[0, -.75, -.75], [1, .85, .3]], automation: [[0, -1.25, -.25], [.36, .88, 1]], brands: [[0, .8, .4], [1, .93, .62]],
};
const AREAS = Object.keys(REGIONS);

// Deterministic, so the same project always gives the same brain.
const random = seed => () => { seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/** Distance from the centre to the folded surface in one direction: two halves, a groove between them, a flat base. */
function surface(x, y, z) {
  const length = Math.hypot(x, y, z) || 1; x /= length; y /= length; z /= length;
  const shell = 1 / Math.sqrt((x / .8) ** 2 + (y / (y < 0 ? .52 : .74)) ** 2 + (z / 1.02) ** 2);
  const groove = 1 - .24 * Math.exp(-((x / .1) ** 2)) * Math.max(0, .35 + y);
  const folds = 1 + .035 * Math.sin(13 * z + 5 * Math.sin(6 * y)) * Math.cos(11 * x + 4 * z);
  return shell * groove * folds;
}

function layout(nodes, edges) {
  const next = random(7), degree = nodes.map(node => node.d), home = nodes.map(node => node.h || REGIONS[AREAS[node.a]][0]);
  const spots = home.map(spot => spot.map(value => value * .7 + (next() - .5) * .6));
  const small = nodes.map(node => ["database", "automation"].includes(AREAS[node.a])), cell = Math.max(.035, Math.min(.16, .16 * Math.sqrt(1800 / nodes.length))), steps = nodes.length > 6000 ? 70 : 130;
  for (let step = 0; step < steps; step++) {
    const heat = 1 - step / steps, move = nodes.map(() => [0, 0, 0]), grid = new Map(), key = (x, y, z) => (x + 64) * 16384 + (y + 64) * 128 + z + 64;
    spots.forEach((spot, index) => { const place = key(...spot.map(value => Math.floor(value / cell))); (grid.get(place) || grid.set(place, []).get(place)).push(index); });
    spots.forEach((spot, a) => {
      const [cx, cy, cz] = spot.map(value => Math.floor(value / cell));
      for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) for (let dz = -1; dz < 2; dz++) for (const b of grid.get(key(cx + dx, cy + dy, cz + dz)) || []) {
        if (b === a) continue;
        const away = spot.map((value, axis) => value - spots[b][axis]), square = away[0] ** 2 + away[1] ** 2 + away[2] ** 2 + .0004;
        if (square < cell * cell) for (let axis = 0; axis < 3; axis++) move[a][axis] += away[axis] / square * .00045 * (cell / .16) ** 2;
      }
    });
    for (const [a, b] of edges) { const pull = .042 / Math.sqrt(Math.max(1, Math.min(degree[a], degree[b]))); for (let axis = 0; axis < 3; axis++) { const gap = (spots[b][axis] - spots[a][axis]) * pull; move[a][axis] += gap; move[b][axis] -= gap; } }
    spots.forEach((spot, index) => {
      for (let axis = 0; axis < 3; axis++) spot[axis] += Math.max(-.09, Math.min(.09, move[index][axis] + (home[index][axis] * .8 - spot[axis]) * (nodes[index].h ? .02 : .055))) * (.25 + heat * .75);
      if (small[index]) return shapeSmall(spot, AREAS[nodes[index].a]);
      // Busy parts sit deep inside, quiet ones on the folded surface.
      const reach = surface(...spot), length = Math.hypot(...spot) || .01, deep = Math.max(.42, 1 - Math.log2(1 + degree[index]) * .085), wanted = reach * deep;
      const fit = (length + (wanted - length) * .35) / length; for (let axis = 0; axis < 3; axis++) spot[axis] *= Math.min(fit, reach / length);
    });
  }
  return spots;
}
/** The cerebellum (database) and brain stem (automation) hang below and behind. */
function shapeSmall(spot, area) {
  const [center, size] = area === "database" ? [[0, -.5, -.6], [.44, .25, .32]] : [[0, -.72, -.22], [.15, .34, .15]];
  const offset = spot.map((value, axis) => (value - center[axis]) / size[axis]), length = Math.hypot(...offset);
  if (length > 1) for (let axis = 0; axis < 3; axis++) spot[axis] = center[axis] + offset[axis] / length * size[axis];
}

/** Brands gather by category in patches all over the surface, so the brain fills out as they are added. */
const patch = (group, groups) => { const place = groups.indexOf(group), height = .95 - 1.05 * (place + .5) / groups.length, ring = Math.sqrt(1 - height * height), angle = place * 2.39996; return [Math.cos(angle) * ring, height, Math.sin(angle) * ring]; };

/** Every part and connection. Edge kind: 1 the code runs through it, 2 a file contains it, 3 a file imports it, 4 content. */
export function mapData(brain) {
  const kept = [...brain.nodes.values()], index = new Map(kept.map((node, position) => [node.id, position])), joined = new Map();
  for (const edge of brain.graph.edges) {
    const kind = FLOW.has(edge.kind) ? 1 : edge.kind === "contains" ? 2 : DEPENDS.has(edge.kind) ? 3 : CONTENT.has(edge.kind) ? 4 : 0, key = `${index.get(edge.from)},${index.get(edge.to)}`;
    if (kind) joined.set(key, Math.min(kind, joined.get(key) || 9));
  }
  const edges = [...joined].map(([key, kind]) => [...key.split(",").map(Number), kind]), degree = kept.map(() => 0);
  for (const [from, to] of edges) { degree[from]++; degree[to]++; }
  const groups = [...new Set(kept.map(node => node.group).filter(Boolean))].sort();
  const nodes = kept.map((node, position) => ({ ...(node.type === "brand" || node.type === "category" ? { h: patch(node.group || node.id.slice(9), groups), g: groups.indexOf(node.group || node.id.slice(9)) } : {}), a: AREAS.indexOf(node.area), d: degree[position], n: node.type === "file" ? node.name : node.name.replace(/^npm run /, ""), k: node.type, f: node.type === "file" ? node.file.replace(/\/?[^/]+$/, "") : node.file || "" }));
  // One soft colour per brand category.
  const tints = groups.map((_, place) => [0, 1, 2].map(axis => Math.round((.72 + .28 * Math.cos(Math.PI * 2 * (place / groups.length - axis / 3))) * 100) / 100));
  return { nodes, edges, tints, spots: layout(nodes, edges).map(spot => spot.map(value => Math.round(value * 1000) / 1000)) };
}

export function writeMap(brain) {
  const data = JSON.stringify({ ...mapData(brain), colors: AREAS.map(area => REGIONS[area][1]) }).replaceAll("<", "\\u003c"), file = path.join(OUTPUT, "map.html");
  writeFileSync(file, PAGE.replace("/*DATA*/null", () => data));
  return file;
}

const PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SaaSFolio brain</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#020303}canvas{position:fixed;inset:0;width:100%;height:100%;cursor:grab;touch-action:none;outline:none}canvas.hit{cursor:pointer}canvas.drag{cursor:grabbing}canvas:focus-visible{box-shadow:inset 0 0 0 2px #c6ff3d66}
#name{position:fixed;left:0;top:0;max-width:min(340px,80vw);padding:7px 12px 8px;border-radius:9px;background:#0a0e0ce6;color:#f2f5ee;font:600 15px/1.3 ui-sans-serif,system-ui,sans-serif;overflow-wrap:anywhere;pointer-events:none;opacity:0;transition:opacity .12s}#name.on{opacity:1}#name span{display:block;color:#a9b2a6;font-size:12px;font-weight:400}</style>
<canvas tabindex="0" role="application" aria-label="The project drawn as a brain. Arrow keys turn it, plus and minus zoom, N and P move between parts and read their names, Enter goes inside a part, Escape goes back."></canvas><div id="name" role="status"></div>
<script>
const D=/*DATA*/null,{nodes,edges,spots,colors,tints}=D,N=nodes.length,E=edges.length,BEND=10,SEG=BEND*2,canvas=document.querySelector("canvas"),label=document.querySelector("#name"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const gl=location.hash==="#plain"?null:canvas.getContext("webgl",{antialias:true,alpha:false}),out=nodes.map(()=>[]),into=nodes.map(()=>[]);edges.forEach((e,i)=>{out[e[0]].push(i);into[e[1]].push(i)});
const tone=i=>nodes[i].g>=0?tints[nodes[i].g]:colors[nodes[i].a],crowd=Math.min(1,(5200/E)**.55),small=Math.min(1,(2600/N)**.3);
// Hundreds of lines meeting in one place would burn out, so each of them is fainter.
const share=edges.map(([a,b])=>Math.min(1,5.5/Math.sqrt(Math.max(nodes[a].d,nodes[b].d)))),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2,limit=(v,a,b)=>Math.max(a,Math.min(b,v)),HOME=[0,-.08,0],FAR=2.25,NEAR=2.05;
// Connections curve inward, like nerve fibres through the middle.
const bend=edges.map(([a,b])=>{const p=spots[a],q=spots[b],far=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),k=1-Math.min(.62,far*.5);return[0,1,2].map(i=>(p[i]+q[i])/2*k)});
let turn=.65,tilt=.16,zoom=FAR,eye=FAR,spinning=!still,hover=-1,W=1,H=1,clock=0,last=0,idle=0,fallback=!gl,target=[...HOME],veil=1,flight=null,inside=null,held=null;
const view=new Float32Array(16),trail=[];
const HEAD="precision highp float;uniform mat4 view;uniform float time,px,focus,eye,soft,veil;",FOG="float fog(float w){return clamp(.7-(w-eye)*.62,.16,1.);}";
const LINE=["attribute vec3 spot,color;attribute float along,fire,mark,thin;varying vec4 c;"+FOG+"void main(){gl_Position=view*vec4(spot,1.);float t=time-fire-along*.3,wave=t>0.?exp(-t*2.2):0.;float base=mix(.17*soft,.62,focus)*thin;vec3 tone=mark>1.5?vec3(.42,.78,1.):mark>.5?vec3(1.,.62,.3):color;c=vec4(tone,(base+wave*mix(.55,.8,focus)*max(thin,.45))*fog(gl_Position.w)*(.55+.45*sin(along*3.1416))*veil);}","varying vec4 c;void main(){gl_FragColor=vec4(c.rgb*c.a,1.);}"];
const PULSE=["attribute vec3 from,middle,to,color;attribute float phase,speed,mark;varying vec4 c;"+FOG+"void main(){float t=fract(time*speed+phase),u=1.-t;vec3 p=u*u*from+2.*u*t*middle+t*t*to;gl_Position=view*vec4(p,1.);float show=mix(.75,1.,focus)*min(1.,veil*1.4);gl_PointSize=px*mix(9.,7.,focus)/gl_Position.w*show;vec3 tone=mark>1.5?vec3(.6,.87,1.):mark>.5?vec3(1.,.78,.5):mix(color,vec3(1.),.35);c=vec4(tone,sin(t*3.1416)*show*fog(gl_Position.w));}","varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c.rgb*c.a*exp(-d*d*4.5)*step(d,1.),1.);}"];
const NODE=["attribute vec3 spot,color;attribute float size,fire,mark,seed;varying vec4 c;varying float hot;"+FOG+"void main(){gl_Position=view*vec4(spot,1.);float t=time-fire,wave=t>0.?exp(-t*1.7):0.;float breath=.86+.14*sin(time*1.3+seed*40.);hot=wave+(mark>2.5?1.:0.);gl_PointSize=px*size*mix(.72,1.,soft)*(1.+hot*.9)/gl_Position.w;vec3 tone=mark>.5&&mark<2.5?mix(color,mark>1.5?vec3(.42,.78,1.):vec3(1.,.62,.3),.35):color;c=vec4(tone,breath*fog(gl_Position.w)*veil);}","varying vec4 c;varying float hot;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float core=smoothstep(.34,.2,d),halo=exp(-d*d*5.);gl_FragColor=vec4((mix(c.rgb,vec3(1.),.25+hot*.5)*core+c.rgb*halo*(.34*soft+hot*.9))*c.a,1.);}"];
const drawings={};
function drawing(name,[vertex,fragment]){const p=gl.createProgram();for(const [type,code] of [[gl.VERTEX_SHADER,HEAD+vertex],[gl.FRAGMENT_SHADER,HEAD+fragment]]){const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));drawings[name]={p,buffers:{},count:0,places:{}}}
function fill(name,attribute,data,size){const P=drawings[name],b=P.buffers[attribute]||(P.buffers[attribute]={id:gl.createBuffer(),size});gl.bindBuffer(gl.ARRAY_BUFFER,b.id);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW)}
const floats=(list,pick)=>new Float32Array(list.flatMap(pick)),weight=i=>13+Math.min(11,Math.sqrt(nodes[i].d))*7;
/** Fill the line, signal and point drawings of one scene from where its parts are now. */
function geometry(suffix,ids,list,place,middle,mark){const main=list.filter(mark.signal);
 const spot=new Float32Array(list.length*SEG*3),color=new Float32Array(list.length*SEG*3),along=new Float32Array(list.length*SEG);let k=0;
 list.forEach(e=>{const [a,b]=edges[e],p=place(a),q=place(b),m=middle(e),x=tone(a),y=tone(b);for(let s=0;s<BEND;s++)for(const t of [s/BEND,(s+1)/BEND]){const u=1-t;for(let i=0;i<3;i++){spot[k*3+i]=u*u*p[i]+2*u*t*m[i]+t*t*q[i];color[k*3+i]=x[i]*u+y[i]*t}along[k++]=t}});
 fill("line"+suffix,"spot",spot,3);fill("line"+suffix,"color",color,3);fill("line"+suffix,"along",along,1);drawings["line"+suffix].count=k;
 fill("pulse"+suffix,"from",floats(main,e=>place(edges[e][0])),3);fill("pulse"+suffix,"middle",floats(main,middle),3);fill("pulse"+suffix,"to",floats(main,e=>place(edges[e][1])),3);fill("pulse"+suffix,"color",floats(main,e=>tone(edges[e][0])),3);fill("pulse"+suffix,"phase",floats(main,e=>[e*.6180339%1]),1);fill("pulse"+suffix,"speed",floats(main,e=>[(suffix?.22:.09)+(e*.754877%1)*.2]),1);fill("pulse"+suffix,"mark",floats(main,e=>[mark.edge(e)]),1);drawings["pulse"+suffix].count=main.length;
 fill("node"+suffix,"spot",floats(ids,place),3);fill("node"+suffix,"color",floats(ids,i=>tone(i)),3);fill("node"+suffix,"size",floats(ids,i=>[weight(i)*mark.size(i)]),1);fill("node"+suffix,"seed",floats(ids,i=>[i*.618%1]),1);fill("node"+suffix,"mark",floats(ids,i=>[mark.node(i)]),1);drawings["node"+suffix].count=ids.length;
 fill("line"+suffix,"mark",floats(list,e=>Array(SEG).fill(mark.edge(e))),1);fill("line"+suffix,"thin",floats(list,e=>Array(SEG).fill(mark.thin(e))),1)}
const fired=new Float32Array(N).fill(-99),edgeFired=new Float32Array(E).fill(-99),all=nodes.map((n,i)=>i),every=edges.map((e,i)=>i);
function glow(suffix,ids,list){if(fallback)return;const f=new Float32Array(list.length*SEG);list.forEach((e,i)=>f.fill(edgeFired[e],i*SEG,(i+1)*SEG));fill("line"+suffix,"fire",f,1);fill("node"+suffix,"fire",floats(ids,i=>[fired[i]]),1)}
const shine=()=>inside?glow("Near",inside.ids,inside.edges):glow("",all,every);
function setup(){for(const suffix of ["","Near"]){drawing("line"+suffix,LINE);drawing("pulse"+suffix,PULSE);drawing("node"+suffix,NODE)}geometry("",all,every,i=>spots[i],e=>bend[e],{node:()=>0,edge:()=>0,size:()=>small,thin:e=>share[e]*crowd,signal:e=>share[e]>.45&&e%Math.ceil(E/9000)===0});glow("",all,every);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(.008,.012,.012,1)}

/** The layers around one part: what uses it opens upward in orange, what it needs downward in blue. */
function layers(center){
 const layer=new Map([[center,0]]),mark=new Map([[center,3]]),parent=new Map(),used=new Map(),room=[0,64,72,48];let edge=[center];
 for(let level=1;level<4;level++){const found=new Map();for(const n of edge){const side=mark.get(n);for(const [list,up] of [[into[n],true],[out[n],false]])for(const e of list){const o=edges[e][up?0:1],kind=edges[e][2],way=kind===2||kind===4?.4:up?1:2;if(level>1&&side!==.4&&way!==.4&&way!==side)continue;if(level>1&&way===.4&&!up)continue;if(!layer.has(o)&&!found.has(o))found.set(o,[n,way===.4&&side<3?side:way])}}
  edge=[...found.keys()].sort((a,b)=>nodes[b].d-nodes[a].d||a-b).slice(0,room[level]);for(const n of edge){layer.set(n,level);parent.set(n,found.get(n)[0]);mark.set(n,found.get(n)[1])}}
 const ids=[...layer.keys()],inLayer=new Set(ids),list=[...new Set(ids.flatMap(n=>out[n]))].filter(e=>inLayer.has(edges[e][1]));
 // Spread each layer over its own sphere, close to the part it hangs from.
 const reach=[0,.36,.64,.9],at=new Map([[center,[0,0,0]]]),turnOf=k=>{const y=1-2*(k+.5)/64,r=Math.sqrt(1-y*y),a=k*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]};
 ids.forEach((n,k)=>{if(n===center)return;const d=turnOf(k*7%64),p=at.get(parent.get(n)),side=mark.get(n)===1?.55:mark.get(n)===2?-.55:0,far=Math.hypot(...p)||1;at.set(n,[0,1,2].map(i=>d[i]*(layer.get(n)>1?.35:.8)+(layer.get(n)>1?p[i]/far:0)+(i===1&&layer.get(n)===1?side:0)))});
 for(let step=0;step<70;step++){const push=new Map(ids.map(n=>[n,[0,0,0]]));for(let i=1;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=ids[i],b=ids[j];if(layer.get(a)!==layer.get(b))continue;const p=at.get(a),q=at.get(b),d=[0,1,2].map(k=>p[k]-q[k]),s=d[0]**2+d[1]**2+d[2]**2+.002;if(s>.5)continue;for(let k=0;k<3;k++){const v=d[k]/s*.006;push.get(a)[k]+=v;push.get(b)[k]-=v}}for(const n of ids){if(n===center)continue;const p=at.get(n).map((v,k)=>v+push.get(n)[k]),l=Math.hypot(...p)||1;at.set(n,p.map(v=>v/l))}}
 for(const n of ids)at.set(n,at.get(n).map(v=>v*reach[layer.get(n)]));
 return{center,ids,edges:list,layer,mark,at,parent}}
const placeNow=i=>inside?.now.get(i)||spots[i];
function dive(i,remember=true){
 if(i<0)return;const L=layers(i),origin=[...placeNow(i)],before=new Map(L.ids.map(n=>[n,inside&&!inside.now.has(n)?[...origin]:[...placeNow(n)]]));
 if(remember&&inside)trail.push(inside.center);
 L.start=before;L.goal=new Map(L.ids.map(n=>[n,L.at.get(n).map((v,k)=>v+origin[k])]));L.now=new Map(before);
 const depth=[1.7,1.25,.95,.8],stem=new Set(L.edges.filter(e=>{const [a,b]=edges[e];return L.parent.get(a)===b||L.parent.get(b)===a}));L.marks={size:n=>depth[L.layer.get(n)],thin:e=>stem.has(e)?1:.13,signal:e=>stem.has(e),node:n=>L.mark.get(n),edge:e=>{const [a,b,kind]=edges[e];if(kind===2||kind===4)return .4;const far=L.layer.get(a)>=L.layer.get(b)?a:b,m=L.mark.get(far);return m===3||m===.4?(edges[e][0]===i?2:1):m}};
 inside=L;hover=-1;held=null;const t=clock+.35;for(const n of L.ids)fired[n]=t+L.layer.get(n)*.3;for(const e of L.edges)edgeFired[e]=t+Math.min(L.layer.get(edges[e][0]),L.layer.get(edges[e][1]))*.3;
 fly(origin,NEAR,.0);shape();shine()}
function back(){if(!inside)return;if(trail.length){dive(trail.pop(),false);return}const L=inside;L.leaving=true;L.start=new Map(L.now);L.goal=new Map(L.ids.map(n=>[n,spots[n]]));fly(HOME,FAR,1)}
function fly(to,distance,light){flight={t:0,from:[...target],to:[...to],zoom,distance,veil,light};if(still)step(9)}
function shape(){if(fallback||!inside)return;const L=inside,c=L.now.get(L.center);geometry("Near",L.ids,L.edges,n=>L.now.get(n),e=>{const p=L.now.get(edges[e][0]),q=L.now.get(edges[e][1]);return[0,1,2].map(i=>(p[i]+q[i])/2*.82+c[i]*.18)},L.marks)}
function step(pause){if(!flight)return;flight.t=Math.min(1,flight.t+pause/1.15);const t=ease(flight.t);target=flight.to.map((v,i)=>mix(flight.from[i],v,t));zoom=mix(flight.zoom,flight.distance,t);veil=mix(flight.veil,flight.light,Math.min(1,flight.t*1.6));if(inside){for(const n of inside.ids){const a=inside.start.get(n),b=inside.goal.get(n);inside.now.set(n,a.map((v,i)=>mix(v,b[i],t)))}shape()}if(flight.t===1){const left=inside?.leaving;flight=null;if(left){inside=null;fired.fill(-99);edgeFired.fill(-99);shine()}}}
// Left alone, the brain thinks: a signal starts somewhere busy and spreads a few steps.
function think(){const start=Array.from({length:12},()=>Math.random()*N|0).sort((a,b)=>nodes[b].d-nodes[a].d)[0],far=new Map([[start,0]]),q=[start],t=clock;while(q.length){const n=q.shift(),d=far.get(n);fired[n]=t+d*.38;if(d<3)for(const e of [...out[n],...into[n]]){edgeFired[e]=t+d*.38;for(const o of edges[e].slice(0,2))if(!far.has(o)&&far.size<260){far.set(o,d+1);q.push(o)}}}shine()}
function camera(){const f=2.1,a=W/H,close=.02,deep=20,cy=Math.cos(turn),sy=Math.sin(turn),cx=Math.cos(tilt),sx=Math.sin(tilt),fx=f/a,A=(deep+close)/(close-deep),B=2*deep*close/(close-deep);eye=zoom*Math.max(1,(1.06-.24*Math.min(1,veil))/a);
 const r=[[cy,0,sy],[sx*sy,cx,-sx*cy],[-cx*sy,sx,cx*cy]],o=r.map(row=>-(row[0]*target[0]+row[1]*target[1]+row[2]*target[2]));for(let c=0;c<3;c++){view[c*4]=fx*r[0][c];view[c*4+1]=f*r[1][c];view[c*4+2]=A*r[2][c];view[c*4+3]=-r[2][c]}const z=o[2]-eye;view[12]=fx*o[0];view[13]=f*o[1];view[14]=A*z+B;view[15]=-z}
function project(p){const w=view[3]*p[0]+view[7]*p[1]+view[11]*p[2]+view[15];return[((view[0]*p[0]+view[4]*p[1]+view[8]*p[2]+view[12])/w+1)*W/2,(1-(view[1]*p[0]+view[5]*p[1]+view[9]*p[2]+view[13])/w)*H/2,w]}
function near(x,y){let best=-1,score=1;for(const i of inside?inside.ids:all){const p=project(placeNow(i));if(p[2]<.05)continue;const d=Math.hypot(p[0]-x,p[1]-y)/Math.max(inside?13:9,weight(i)*(inside?inside.marks.size(i):1)*H/900/p[2]*.42);if(d<1){const v=d*.5+p[2]*.1;if(v<score){score=v;best=i}}}return best}
function pass(name,mode,focus,light){const P=drawings[name];if(!P.count||light<.004)return;gl.useProgram(P.p);const set=(key,value)=>gl.uniform1f(P.places[key]||(P.places[key]=gl.getUniformLocation(P.p,key)),value);gl.uniformMatrix4fv(P.places.view||(P.places.view=gl.getUniformLocation(P.p,"view")),false,view);set("time",clock);set("px",canvas.height/900);set("eye",eye);set("soft",Math.max(.3,Math.min(1,Math.min(W,H*1.2)/900))*(focus?1:Math.max(.45,small**2)));set("focus",focus);set("veil",light);const on=[];for(const [attribute,b] of Object.entries(P.buffers)){const at=gl.getAttribLocation(P.p,attribute);if(at<0)continue;gl.bindBuffer(gl.ARRAY_BUFFER,b.id);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,b.size,gl.FLOAT,false,0,0);on.push(at)}gl.drawArrays(mode,0,P.count);for(const at of on)gl.disableVertexAttribArray(at)}
function plain(){const g=canvas.getContext("2d"),r=canvas.width/W,ids=inside?inside.ids:all,p=new Map(ids.map(i=>[i,project(placeNow(i))]));g.setTransform(r,0,0,r,0,0);g.fillStyle="#020303";g.fillRect(0,0,W,H);g.lineWidth=inside?1:.5;for(const e of inside?inside.edges:every){const m=inside?inside.marks.edge(e):0,a=p.get(edges[e][0]),b=p.get(edges[e][1]);g.strokeStyle=m>1.5?"#6bc7ff80":m>.5?"#ff9e4d80":"#ffffff18";g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}for(const i of ids){const q=p.get(i);g.fillStyle="rgb("+tone(i).map(v=>v*255|0).join(",")+")";g.beginPath();g.arc(q[0],q[1],1.5+Math.sqrt(nodes[i].d)*.6,0,7);g.fill()}}
let shownName=-1;
function name(){const i=hover;if(i!==shownName){shownName=i;label.classList.toggle("on",i>=0);if(i>=0){const n=nodes[i],small=document.createElement("span");small.textContent=n.k+(n.f?" · "+n.f:"");label.replaceChildren(n.n,small)}}if(i<0)return;const p=project(placeNow(i)),w=label.offsetWidth,h=label.offsetHeight,gap=16;label.style.transform="translate("+Math.round(limit(p[0]+gap+w>W-8?p[0]-gap-w:p[0]+gap,8,Math.max(8,W-w-8)))+"px,"+Math.round(limit(p[1]-h/2,8,Math.max(8,H-h-8)))+"px)"}
function point(i,spark=true){if(i===hover)return;hover=i;canvas.classList.toggle("hit",i>=0);held=i>=0&&!inside?clock+1.3:null;if(i<0||still||!spark)return;fired[i]=clock;for(const e of [...out[i],...into[i]]){edgeFired[e]=clock;for(const n of edges[e].slice(0,2))if(n!==i)fired[n]=Math.max(fired[n],clock+.22)}shine()}
let drawn="";
function draw(time){const pause=Math.min(.05,(time-last)/1000);last=time;if(!document.hidden){clock+=pause;step(pause);if(spinning&&!drag&&hover<0&&!flight)turn+=pause*(inside?.06:.11);idle=inside||hover>=0?0:idle+pause;if(hover>=0&&!still&&!flight&&clock-fired[hover]>1){const i=hover;hover=-1;const wait=held;point(i);held=wait}if(!still&&idle>2.4){idle=0;think()}if(held&&clock>held&&hover>=0&&!inside&&!drag&&!flight){held=null;dive(hover)}camera();if(fallback){const key=[turn,tilt,zoom,...target,W,H,inside?.center??-1,flight?.t??1].map(v=>+v.toFixed(3)).join();if(key!==drawn){drawn=key;plain()}}else{gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);const whole=Math.max(veil,inside?.035:0);pass("line",gl.LINES,0,whole);if(!still)pass("pulse",gl.POINTS,0,veil);pass("node",gl.POINTS,0,whole);if(inside){const light=inside.leaving?1-veil:1;pass("lineNear",gl.LINES,1,light);if(!still)pass("pulseNear",gl.POINTS,1,light);pass("nodeNear",gl.POINTS,1,light)}}name()}requestAnimationFrame(draw)}
function fit(){const r=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;canvas.width=W*r;canvas.height=H*r;drawn=""}
let drag=null,pinch=0;const fingers=new Map(),closer=v=>{zoom=limit(zoom*v,.12,7);if(flight)flight.distance=limit(flight.distance*v,.12,7)};
function listen(){
canvas.onpointerdown=e=>{fingers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,fingers.size>1];pinch=0};
canvas.onpointermove=e=>{if(!drag){if(e.pointerType!=="touch"&&!flight)point(near(e.clientX,e.clientY));return}fingers.set(e.pointerId,[e.clientX,e.clientY]);if(fingers.size>1){const [a,b]=[...fingers.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)closer(pinch/d);pinch=d;drag[2]=true;return}const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(drag[2]||Math.abs(dx)+Math.abs(dy)>4){held=null;turn+=dx*.006;tilt=limit(tilt+dy*.006,-1.5,1.5);drag=[e.clientX,e.clientY,true];canvas.classList.add("drag")}};
canvas.onpointerup=canvas.onpointercancel=e=>{fingers.delete(e.pointerId);if(drag&&!drag[2]&&e.type==="pointerup"){const i=near(e.clientX,e.clientY);if(i<0){point(-1);back()}else if(!inside||i!==inside.center)dive(i);if(e.pointerType==="touch"&&i>=0)hover=i}if(!fingers.size)drag=null;pinch=0;canvas.classList.remove("drag")};
canvas.onpointerleave=()=>{if(!drag)point(-1)};
canvas.addEventListener("wheel",e=>{e.preventDefault();closer(Math.exp(e.deltaY*.0012))},{passive:false});
canvas.onkeydown=e=>{const k=e.key,ids=inside?inside.ids:[...all].sort((a,b)=>nodes[b].d-nodes[a].d);if(k==="ArrowLeft")turn-=.12;else if(k==="ArrowRight")turn+=.12;else if(k==="ArrowUp")tilt=Math.max(-1.5,tilt-.1);else if(k==="ArrowDown")tilt=Math.min(1.5,tilt+.1);else if(k==="+"||k==="=")closer(.88);else if(k==="-")closer(1.14);else if(k==="n"||k==="p"){point(ids[(ids.indexOf(hover)+(k==="n"?1:ids.length-1)+(hover<0&&k==="p"?1:0))%ids.length]);held=null}else if(k==="Enter"&&hover>=0)dive(hover);else if(k==="Escape"||k==="Backspace"){point(-1);back()}else if(k===" ")spinning=!spinning;else return;e.preventDefault()}}
if(!fallback)try{setup()}catch(error){console.error(error);location.hash="plain";location.reload()}
listen();addEventListener("resize",fit);fit();requestAnimationFrame(draw);
</script></html>`;
