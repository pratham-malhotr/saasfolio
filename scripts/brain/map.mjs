// Writes .brain/map.html: the whole project as a living 3D brain, in one file that works
// offline. On purpose it shows only parts and connections, with nothing written on it;
// names and details come from the questions in cli.mjs.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { OUTPUT } from "./graph.mjs";
import { DEPENDS, FLOW } from "./query.mjs";

// Region of the brain and colour for each area. x is left/right, y up, z front.
const REGIONS = {
  pages: [[.55, .45, .8], [.78, 1, .24]], interface: [[-.55, .45, .8], [.44, .89, .76]], api: [[.95, -.05, .25], [1, .62, .35]], server: [[-.95, -.05, .25], [1, .42, .51]],
  logic: [[.5, .95, -.1], [.49, .77, 1]], data: [[-.5, .95, -.1], [.72, .61, 1]], scripts: [[.6, .35, -.9], [.56, .66, .8]], setup: [[-.6, .35, -.9], [.95, .61, .83]],
  tests: [[0, .1, -1], [.42, .48, .62]], services: [[0, 0, .1], [1, 1, 1]], database: [[0, -.75, -.75], [1, .85, .3]], automation: [[0, -1.25, -.25], [.36, .88, 1]],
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
  const next = random(7), degree = nodes.map(node => node.d), home = nodes.map(node => REGIONS[AREAS[node.a]][0]);
  const spots = home.map(spot => spot.map(value => value * .7 + (next() - .5) * .6));
  const small = nodes.map(node => ["database", "automation"].includes(AREAS[node.a])), cell = .16, steps = 130;
  for (let step = 0; step < steps; step++) {
    const heat = 1 - step / steps, move = nodes.map(() => [0, 0, 0]), grid = new Map(), key = (x, y, z) => (x + 64) * 16384 + (y + 64) * 128 + z + 64;
    spots.forEach((spot, index) => { const place = key(...spot.map(value => Math.floor(value / cell))); (grid.get(place) || grid.set(place, []).get(place)).push(index); });
    spots.forEach((spot, a) => {
      const [cx, cy, cz] = spot.map(value => Math.floor(value / cell));
      for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) for (let dz = -1; dz < 2; dz++) for (const b of grid.get(key(cx + dx, cy + dy, cz + dz)) || []) {
        if (b === a) continue;
        const away = spot.map((value, axis) => value - spots[b][axis]), square = away[0] ** 2 + away[1] ** 2 + away[2] ** 2 + .0004;
        if (square < cell * cell) for (let axis = 0; axis < 3; axis++) move[a][axis] += away[axis] / square * .00045;
      }
    });
    for (const [a, b] of edges) { const pull = .042 / Math.sqrt(Math.max(1, Math.min(degree[a], degree[b]))); for (let axis = 0; axis < 3; axis++) { const gap = (spots[b][axis] - spots[a][axis]) * pull; move[a][axis] += gap; move[b][axis] -= gap; } }
    spots.forEach((spot, index) => {
      for (let axis = 0; axis < 3; axis++) spot[axis] += Math.max(-.09, Math.min(.09, move[index][axis] + (home[index][axis] * .8 - spot[axis]) * .055)) * (.25 + heat * .75);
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

/** Every part and connection. Edge kind: 1 the code runs through it, 2 a file contains it, 3 a file imports it. */
export function mapData(brain) {
  const kept = [...brain.nodes.values()], index = new Map(kept.map((node, position) => [node.id, position])), joined = new Map();
  for (const edge of brain.graph.edges) {
    const kind = FLOW.has(edge.kind) ? 1 : edge.kind === "contains" ? 2 : DEPENDS.has(edge.kind) ? 3 : 0, key = `${index.get(edge.from)},${index.get(edge.to)}`;
    if (kind) joined.set(key, Math.min(kind, joined.get(key) || 9));
  }
  const edges = [...joined].map(([key, kind]) => [...key.split(",").map(Number), kind]), degree = kept.map(() => 0);
  for (const [from, to] of edges) { degree[from]++; degree[to]++; }
  const nodes = kept.map((node, position) => ({ a: AREAS.indexOf(node.area), d: degree[position] }));
  return { nodes, edges, spots: layout(nodes, edges).map(spot => spot.map(value => Math.round(value * 1000) / 1000)) };
}

export function writeMap(brain) {
  const data = JSON.stringify({ ...mapData(brain), colors: AREAS.map(area => REGIONS[area][1]) }), file = path.join(OUTPUT, "map.html");
  writeFileSync(file, PAGE.replace("/*DATA*/null", () => data));
  return file;
}

const PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SaaSFolio brain</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#020303}canvas{position:fixed;inset:0;width:100%;height:100%;cursor:grab;touch-action:none;outline:none}canvas.drag{cursor:grabbing}canvas.hit{cursor:pointer}canvas:focus-visible{box-shadow:inset 0 0 0 2px #c6ff3d66}</style>
<canvas tabindex="0" role="img" aria-label="The project drawn as a brain. Drag or use the arrow keys to turn it, scroll or use plus and minus to zoom, click a point to follow its connections, Escape to clear."></canvas>
<script>
const D=/*DATA*/null,{nodes,edges,spots,colors}=D,N=nodes.length,E=edges.length,BEND=10,canvas=document.querySelector("canvas"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const gl=canvas.getContext("webgl",{antialias:true,alpha:false,preserveDrawingBuffer:false});
const out=nodes.map(()=>[]),into=nodes.map(()=>[]);edges.forEach((e,i)=>{out[e[0]].push(i);into[e[1]].push(i)});
// Connections curve inward, like nerve fibres through the middle.
const bend=edges.map(([a,b])=>{const p=spots[a],q=spots[b],far=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),k=1-Math.min(.62,far*.5);return[0,1,2].map(i=>(p[i]+q[i])/2*k)});
let turn=.65,tilt=.16,zoom=2.25,eye=2.25,spinning=!still,chosen=-1,hover=-1,W=1,H=1,view=new Float32Array(16),clock=0,last=0,idle=0,fallback=!gl;
const now=()=>clock;
const HEAD="precision highp float;uniform mat4 view;uniform float time,px,focus,eye,soft;";
const programs={};
function program(name,vertex,fragment){const p=gl.createProgram();for(const [type,code] of [[gl.VERTEX_SHADER,HEAD+vertex],[gl.FRAGMENT_SHADER,HEAD+fragment]]){const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));programs[name]={p,buffers:{},count:0}}
function buffer(name,attribute,data,size,dynamic){const P=programs[name],b=P.buffers[attribute]||(P.buffers[attribute]={id:gl.createBuffer(),size});gl.bindBuffer(gl.ARRAY_BUFFER,b.id);gl.bufferData(gl.ARRAY_BUFFER,data,dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW)}
const fired=new Float32Array(N).fill(-99),state=new Float32Array(N),edgeFired=new Float32Array(E).fill(-99),edgeState=new Float32Array(E),SEG=BEND*2;
const FOG="float fog(float w){return clamp(.7-(w-eye)*.62,.16,1.);}";
function setup(){
 program("line","attribute vec3 spot,color;attribute float along,fire,mark;varying vec4 c;"+FOG+"void main(){gl_Position=view*vec4(spot,1.);float t=time-fire-along*.3,wave=t>0.?exp(-t*2.2):0.;float base=mix(.17*soft,mark>0.?.42:.012,focus);vec3 tone=mark>1.5?vec3(.42,.78,1.):mark>.5?vec3(1.,.62,.3):color;c=vec4(tone,(base+wave*mix(.55,.9,focus))*fog(gl_Position.w)*(.55+.45*sin(along*3.1416)));}","varying vec4 c;void main(){gl_FragColor=vec4(c.rgb*c.a,1.);}");
 program("pulse","attribute vec3 from,middle,to,color;attribute float phase,speed,mark;varying vec4 c;"+FOG+"void main(){float t=fract(time*speed+phase),u=1.-t;vec3 p=u*u*from+2.*u*t*middle+t*t*to;gl_Position=view*vec4(p,1.);float show=mix(.75,mark>0.?1.:0.,focus);gl_PointSize=px*9./gl_Position.w*show;vec3 tone=mark>1.5?vec3(.6,.87,1.):mark>.5?vec3(1.,.78,.5):mix(color,vec3(1.),.35);c=vec4(tone,sin(t*3.1416)*show*fog(gl_Position.w));}","varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c.rgb*c.a*exp(-d*d*4.5)*step(d,1.),1.);}");
 program("node","attribute vec3 spot,color;attribute float size,fire,mark,seed;varying vec4 c;varying float hot;"+FOG+"void main(){gl_Position=view*vec4(spot,1.);float t=time-fire,wave=t>0.?exp(-t*1.7):0.;float breath=.86+.14*sin(time*1.3+seed*40.);float on=mix(1.,mark>0.?1.:.1,focus);hot=wave*on+(mark>2.5?1.:0.);gl_PointSize=px*size*mix(.72,1.,soft)*(1.+hot*.9)/gl_Position.w;vec3 tone=focus>.5&&mark>0.&&mark<2.5?mix(color,mark>1.5?vec3(.42,.78,1.):vec3(1.,.62,.3),.45):color;c=vec4(tone,on*breath*fog(gl_Position.w));}","varying vec4 c;varying float hot;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float core=smoothstep(.34,.2,d),halo=exp(-d*d*5.);gl_FragColor=vec4((mix(c.rgb,vec3(1.),.25+hot*.5)*core+c.rgb*halo*(.42*soft+hot*.9))*c.a,1.);}");
 const spot=new Float32Array(E*SEG*3),color=new Float32Array(E*SEG*3),along=new Float32Array(E*SEG);let k=0;
 edges.forEach(([a,b],e)=>{for(let s=0;s<BEND;s++)for(const t of [s/BEND,(s+1)/BEND]){for(let i=0;i<3;i++){const u=1-t;spot[k*3+i]=u*u*spots[a][i]+2*u*t*bend[e][i]+t*t*spots[b][i];color[k*3+i]=colors[nodes[a].a][i]*u+colors[nodes[b].a][i]*t}along[k++]=t}});
 buffer("line","spot",spot,3);buffer("line","color",color,3);buffer("line","along",along,1);programs.line.count=k;
 const flat=pick=>new Float32Array(edges.flatMap(pick));buffer("pulse","from",flat(e=>spots[e[0]]),3);buffer("pulse","middle",flat((e,i)=>bend[i]),3);buffer("pulse","to",flat(e=>spots[e[1]]),3);buffer("pulse","color",flat(e=>colors[nodes[e[0]].a]),3);buffer("pulse","phase",flat((e,i)=>i*.6180339%1),1);buffer("pulse","speed",flat((e,i)=>.09+(i*.754877%1)*.2),1);programs.pulse.count=E;
 buffer("node","spot",new Float32Array(spots.flat()),3);buffer("node","color",new Float32Array(nodes.flatMap(n=>colors[n.a])),3);buffer("node","size",new Float32Array(nodes.map(n=>13+Math.sqrt(n.d)*7)),1);buffer("node","seed",new Float32Array(nodes.map((n,i)=>i*.618%1)),1);programs.node.count=N;upload();
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(.008,.012,.012,1);
}
function upload(){if(fallback)return;const f=new Float32Array(E*SEG),m=new Float32Array(E*SEG);for(let e=0;e<E;e++)for(let s=0;s<SEG;s++){f[e*SEG+s]=edgeFired[e];m[e*SEG+s]=edgeState[e]}buffer("line","fire",f,1,true);buffer("line","mark",m,1,true);buffer("pulse","mark",edgeState,1,true);buffer("node","fire",fired,1,true);buffer("node","mark",state,1,true)}
// The same rules as the "impact" and "flow" questions: what a change reaches, and what a part needs.
function spread(start,up,limit){const far=new Map([[start,0]]),used=new Map(),q=[start],inside=out[start].filter(e=>edges[e][2]===2);for(const e of inside){far.set(edges[e][1],0);q.push(edges[e][1])}while(q.length){const n=q.shift(),d=far.get(n);if(d>=limit)continue;for(const e of (up?into:out)[n]){const kind=edges[e][2],o=edges[e][up?0:1];if(kind===2||kind===3&&(!up||n===start&&inside.length))continue;if(!used.has(e))used.set(e,d);if(!far.has(o)){far.set(o,d+1);q.push(o)}}}return{far,used}}
function choose(i){chosen=i;state.fill(0);edgeState.fill(0);fired.fill(-99);edgeFired.fill(-99);if(i>=0){const t=now()+.05,step=still?0:.34;for(const [up,mark] of [[false,2],[true,1]]){const s=spread(i,up,12);for(const [n,d] of s.far){state[n]=mark;fired[n]=t+d*step}for(const [e,d] of s.used){edgeState[e]=mark;edgeFired[e]=t+d*step}}state[i]=3;fired[i]=t}upload()}
// Left alone, the brain thinks: a signal starts somewhere busy and spreads a few steps.
function think(){const from=Array.from({length:12},()=>Math.random()*N|0).sort((a,b)=>nodes[b].d-nodes[a].d)[0],t=now();for(const up of [false,true]){const s=spread(from,up,3);for(const [n,d] of s.far)fired[n]=Math.max(fired[n],t+d*.38);for(const [e,d] of s.used)edgeFired[e]=Math.max(edgeFired[e],t+d*.38)}upload()}
function camera(){const f=2.1,a=W/H,near=.05,far=20,cy=Math.cos(turn),sy=Math.sin(turn),cx=Math.cos(tilt),sx=Math.sin(tilt),z=eye=zoom*Math.max(1,.82/a),fx=f/a,A=(far+near)/(near-far),B=2*far*near/(near-far),lift=.08;
 const r=[[cy,0,sy],[sx*sy,cx,-sx*cy],[-cx*sy,sx,cx*cy]];for(let c=0;c<3;c++){view[c*4]=fx*r[0][c];view[c*4+1]=f*r[1][c];view[c*4+2]=A*r[2][c];view[c*4+3]=-r[2][c]}const y=r[1][1]*lift,d=r[2][1]*lift-z;view[12]=0;view[13]=f*y;view[14]=A*d+B;view[15]=-d}
function project(p){const w=view[3]*p[0]+view[7]*p[1]+view[11]*p[2]+view[15];return[((view[0]*p[0]+view[4]*p[1]+view[8]*p[2]+view[12])/w+1)*W/2,(1-(view[1]*p[0]+view[5]*p[1]+view[9]*p[2]+view[13])/w)*H/2,w]}
function near(x,y){let best=-1,score=1;spots.forEach((s,i)=>{const p=project(s);if(p[2]<.1)return;const reach=Math.max(9,(13+Math.sqrt(nodes[i].d)*7)*H/900/p[2]*.42),d=Math.hypot(p[0]-x,p[1]-y)/reach;if(d<1){const v=d*.5+p[2]*.1;if(v<score){score=v;best=i}}});return best}
function pass(name,mode){const P=programs[name];gl.useProgram(P.p);gl.uniformMatrix4fv(gl.getUniformLocation(P.p,"view"),false,view);gl.uniform1f(gl.getUniformLocation(P.p,"time"),clock);gl.uniform1f(gl.getUniformLocation(P.p,"px"),canvas.height/900);gl.uniform1f(gl.getUniformLocation(P.p,"eye"),eye);gl.uniform1f(gl.getUniformLocation(P.p,"soft"),Math.max(.3,Math.min(1,Math.min(W,H*1.2)/900)));gl.uniform1f(gl.getUniformLocation(P.p,"focus"),chosen>=0?1:0);const on=[];for(const [attribute,b] of Object.entries(P.buffers)){const at=gl.getAttribLocation(P.p,attribute);if(at<0)continue;gl.bindBuffer(gl.ARRAY_BUFFER,b.id);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,b.size,gl.FLOAT,false,0,0);on.push(at)}gl.drawArrays(mode,0,P.count);for(const at of on)gl.disableVertexAttribArray(at)}
function plain(){const g=canvas.getContext("2d"),r=canvas.width/W;g.setTransform(r,0,0,r,0,0);g.fillStyle="#020303";g.fillRect(0,0,W,H);const p=spots.map(project);g.lineWidth=.5;edges.forEach(([a,b],e)=>{const m=edgeState[e];g.strokeStyle=chosen>=0?(m?m>1?"#6bc7ff70":"#ff9e4d70":"#ffffff05"):"#ffffff14";g.beginPath();g.moveTo(p[a][0],p[a][1]);g.lineTo(p[b][0],p[b][1]);g.stroke()});nodes.forEach((n,i)=>{g.globalAlpha=chosen<0||state[i]?1:.12;g.fillStyle="rgb("+colors[n.a].map(v=>v*255|0).join(",")+")";g.beginPath();g.arc(p[i][0],p[i][1],1+Math.sqrt(n.d)*.6,0,7);g.fill()});g.globalAlpha=1}
let drawn="";
function draw(time){const pause=Math.min(.05,(time-last)/1000);last=time;if(!document.hidden){if(!still)clock+=pause;else clock=9e2;if(spinning&&!drag&&chosen<0)turn+=pause*.11;idle+=pause;if(!still&&chosen<0&&idle>2.4){idle=0;think()}camera();if(fallback){const key=[turn,tilt,zoom,chosen,W,H].map(v=>+v.toFixed(3)).join();if(key!==drawn){drawn=key;plain()}}else{gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);pass("line",gl.LINES);if(!still)pass("pulse",gl.POINTS);pass("node",gl.POINTS)}}requestAnimationFrame(draw)}
function fit(){const r=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;canvas.width=W*r;canvas.height=H*r;drawn=""}
let drag=null,pinch=0;const fingers=new Map();
canvas.onpointerdown=e=>{fingers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,fingers.size>1];pinch=0};
canvas.onpointermove=e=>{if(!drag){const i=e.pointerType==="touch"?-1:near(e.clientX,e.clientY);if(i!==hover){hover=i;canvas.classList.toggle("hit",i>=0);if(i>=0&&chosen<0&&!still){fired[i]=now();for(const k of [...out[i],...into[i]]){edgeFired[k]=now();for(const n of edges[k].slice(0,2))if(n!==i)fired[n]=now()+.22}upload()}}return}fingers.set(e.pointerId,[e.clientX,e.clientY]);if(fingers.size>1){const [a,b]=[...fingers.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.max(.5,Math.min(7,zoom*pinch/d));pinch=d;drag[2]=true;return}const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(drag[2]||Math.abs(dx)+Math.abs(dy)>4){turn+=dx*.006;tilt=Math.max(-1.5,Math.min(1.5,tilt+dy*.006));drag=[e.clientX,e.clientY,true];canvas.classList.add("drag")}};
canvas.onpointerup=canvas.onpointercancel=e=>{fingers.delete(e.pointerId);if(drag&&!drag[2]&&e.type==="pointerup")choose(near(e.clientX,e.clientY));if(!fingers.size)drag=null;pinch=0;canvas.classList.remove("drag")};
canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(.5,Math.min(7,zoom*Math.exp(e.deltaY*.0012)))},{passive:false});
canvas.onkeydown=e=>{const k=e.key;if(k==="ArrowLeft")turn-=.12;else if(k==="ArrowRight")turn+=.12;else if(k==="ArrowUp")tilt=Math.max(-1.5,tilt-.1);else if(k==="ArrowDown")tilt=Math.min(1.5,tilt+.1);else if(k==="+"||k==="=")zoom=Math.max(.5,zoom*.88);else if(k==="-")zoom=Math.min(7,zoom*1.14);else if(k==="Escape")choose(-1);else if(k===" ")spinning=!spinning;else return;e.preventDefault()};
if(!fallback)try{setup()}catch(error){console.error(error);fallback=true;const copy=canvas.cloneNode();canvas.replaceWith(copy)}
addEventListener("resize",fit);fit();requestAnimationFrame(draw);
</script></html>`;
