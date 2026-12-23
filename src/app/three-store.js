// The online store taken apart like a PC, live in WebGL. Loaded only when the
// visitor gets near it. Same models as tools/render-layers (the still fallback).
import * as T from "three";
import { gsap } from "gsap";
import { RoundedBoxGeometry as RB } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const W=10,D=6.45;
const mats=new Map();
const M=(c,r=.5,m=0)=>{const k=c+r+"/"+m;if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}));return mats.get(k)};
// Solid parts are collected per material and merged, so a layer is a few draw calls.
const add=(s,g,m,x,y,z)=>{const n=g.index?g.toNonIndexed():g;n.deleteAttribute("uv");n.translate(x,y,z);const l=s.userData.parts;l.has(m)||l.set(m,[]);l.get(m).push(n)};
const box=(s,w,h,d,x,y,z,m,r=.04)=>add(s,r?new RB(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d),m,x,y+h/2,z);
const cyl=(s,r,h,x,y,z,m,n=32,flat)=>{const g=new T.CylinderGeometry(r,r,h,n);if(flat)g.rotateZ(Math.PI/2);add(s,g,m,x,flat?y:y+h/2,z)};
const tex=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const top=(s,w,d,x,y,z,t,o={})=>{const e=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,roughness:.55,transparent:true,...o}));e.rotation.x=-Math.PI/2;e.position.set(x,y,z);e.receiveShadow=true;s.add(e);return e};
const label=(s,txt,w,d,x,y,z,col="#fff",size=.62,sub)=>top(s,w,d,x,y,z,tex(512,Math.round(512*d/w),(c,a,b)=>{c.fillStyle=col;c.textAlign="center";c.textBaseline="middle";let k=b*size;c.font=`800 ${k}px Archivo`;const m=c.measureText(txt).width;if(m>a*.88){k*=a*.88/m;c.font=`800 ${k}px Archivo`}c.fillText(txt,a/2,sub?b*.42:b*.53);if(sub){c.font=`600 ${b*.12}px Archivo`;c.fillText(sub,a/2,b*.78)}}));
const load=u=>new T.TextureLoader().loadAsync(u).then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
const black=M("#101112",.42,.1),alu=M("#e2e5e8",.3,.95);
const ledA=new T.MeshBasicMaterial({color:"#ffffff"}),ledB=new T.MeshBasicMaterial({color:"#ff4a1f"});
const glowR=new T.MeshBasicMaterial({color:"#ff3d12",toneMapped:false}),glowW=new T.MeshBasicMaterial({color:"#eef2f7",toneMapped:false});
const lamps=new Set([ledA,ledB,glowR,glowW]);
const finish=s=>s.userData.parts.forEach((l,m)=>{const e=new T.Mesh(mergeGeometries(l),m);e.castShadow=!lamps.has(m);e.receiveShadow=true;s.add(e);l.forEach(x=>x.dispose())});
const led=(s,x,y,z,c)=>{const g=new T.SphereGeometry(.045,10,10);add(s,g,c?ledB:ledA,x,y,z)};
export function screen(s,t,edge){box(s,W,.2,D,0,0,0,edge,.09);const e=new T.Mesh(new T.PlaneGeometry(W-.24,D-.24),new T.MeshBasicMaterial({map:t,toneMapped:false}));e.rotation.x=-Math.PI/2;e.position.y=.206;s.add(e)}

// Matte black board, lit red circuits, red processor.
export function board(s){
  const U=160,INK="#15171a",HOT="#ff4a1f",ref=M("#2b2e33",.38,.3),edge=M("#26282c",.4,.5);
  const small=[["orders",-3.75,-2.1],["products",-3.75,-.75],["stores",-3.75,.6],["users",-3.75,1.95]];
  const ports=[["Telegram",0,2.72],["Meta",2.05,2.72],["TikTok",4,2.72]];
  const paint=lit=>tex(W*U,D*U,(c,w,h)=>{
    const X=x=>(x+W/2)*U,Y=z=>(z+D/2)*U;c.fillStyle=lit?"#000":INK;c.fillRect(0,0,w,h);c.lineCap=c.lineJoin="round";
    const tr=pts=>{c.strokeStyle=lit?HOT:"#e0360f";c.lineWidth=4.5;c.beginPath();pts.forEach(([x,z],i)=>i?c.lineTo(X(x),Y(z)):c.moveTo(X(x),Y(z)));c.stroke()};
    small.forEach(([,,z],k)=>{const up=k<2,far=k===1||k===2;for(let i=0;i<6;i++){const zs=.15+(k-1.5)*.62+(i-2.5)*.085,ze=z+(i-2.5)*.12,l=-1.78-(up?i:5-i)*.07-(far?.46:0);tr([[-1.55,zs],[l+.05,zs],[l,zs+(up?-.05:.05)],[l,ze+(up?.05:-.05)],[l-.05,ze],[-2.8,ze]])}});
    for(let i=0;i<9;i++){const o=i*.12;const l=1.08+i*.08,ze=-2.2+i*.105;tr([[.7,-.7+o],[l-.05,-.7+o],[l,-.75+o],[l,ze+.05],[l+.05,ze],[2.05,ze]])}
    ports.forEach(([,x],k)=>{for(let i=0;i<4;i++){const o=(i-1.5)*.13,xs=-.75+k*.62+o,z1=1.66+(k?3-i:i)*.07+(2-k)*.1;tr([[xs,1.4],[xs,z1],[x+o,z1],[x+o,2.45]])}});
    if(lit)return;
    let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
    for(let i=0;i<60;i++){c.fillStyle="#4a4d52";c.beginPath();c.arc(X(-4.7+rnd()*9.4),Y(-3+rnd()*6),4,0,7);c.fill()}
    for(let i=0;i<22;i++){const x=1.5+rnd()*3,z=-.5+rnd()*2.3;c.fillStyle="#9a9ea4";c.fillRect(X(x),Y(z),34,18);c.fillStyle="#2c2f33";c.fillRect(X(x)+8,Y(z)-1,18,20)}
    c.fillStyle="#d9dcdf";c.font="800 42px Archivo";c.fillText("Alger, DZ",X(-4.35),Y(-2.84));
    [[-4.72,-2.92],[4.75,-2.98],[-4.75,2.98],[4.75,2.98]].forEach(([x,z])=>{c.fillStyle="#c9cdd2";c.beginPath();c.arc(X(x),Y(z),22,0,7);c.fill();c.fillStyle="#000";c.beginPath();c.arc(X(x),Y(z),13,0,7);c.fill()});
  });
  box(s,W,.16,D,0,0,0,M("#d5d9de",.3,.6),.05);top(s,W-.06,D-.06,0,.163,0,paint(false),{roughness:.5,metalness:.1,emissive:"#fff",emissiveMap:paint(true),emissiveIntensity:.9});
  const y=.16,red=M("#e2330d",.32,.25);
  box(s,2.6,.1,2.6,-.35,y,.15,edge,.08);box(s,2.2,.3,2.2,-.35,y+.1,.15,red,.12);label(s,"API",2.1,2.1,-.35,y+.404,.15,"#fff",.5,"Node.js, Express");
  box(s,2.7,.32,1.5,3.35,y,-1.75,ref,.12);label(s,"MongoDB",2.5,1.2,3.35,y+.324,-1.75,"#fff",.5);box(s,2.3,.03,.05,3.35,y+.31,-1.17,glowR,0);
  small.forEach(([n,x,z])=>{box(s,1.74,.28,.86,x,y,z,ref,.1);label(s,n,1.66,.74,x,y+.284,z,"#fff",.6)});
  ports.forEach(([n,x])=>{box(s,1.62,.5,.8,x,y,2.74,M("#eceef0",.35,.15),.1);label(s,n,1.5,.6,x,y+.504,2.74,"#111",.6);box(s,1.16,.2,.05,x,y+.14,3.13,black,.02)});
  for(let i=0;i<5;i++)box(s,.42,.34,.42,-1.5+i*.54,y,-2.05,ref,.08);
  box(s,1.75,.5,1.15,3.6,y,.75,ref,.08);for(let i=0;i<7;i++)box(s,1.5,.02,.05,3.6,y+.5,.33+i*.14,edge,0);
  led(s,1.5,y+.05,-2.6);led(s,1.72,y+.05,-2.6,"b");
}

// White case, black mesh front with a light strip, black parts, two real fans.
export function server(s){
  const H=1.45,sh=M("#f3f4f6",.32,.08),inn=M("#1a1c1f",.6,.3),part=M("#24272b",.42,.45),deep=M("#101113",.5,.2);
  box(s,W,.1,D,0,0,0,sh,.04);box(s,W-.3,.03,D-.3,0,.1,0,inn,0);
  box(s,W,H,.14,0,0,-D/2+.07,sh,.05);box(s,.14,H,D,-W/2+.07,0,0,sh,.05);box(s,.14,H,D,W/2-.07,0,0,sh,.05);
  box(s,W,.14,1.5,0,H-.14,D/2-.75,sh,.05);box(s,W,.22,.2,0,0,D/2-.1,sh,.05);box(s,W-.2,H-.3,.2,0,.18,D/2-.16,deep,.03);
  const mesh=new T.Mesh(new T.PlaneGeometry(W-.36,H-.42),new T.MeshStandardMaterial({roughness:.45,metalness:.3,map:tex(1600,176,(c,w,h)=>{c.fillStyle="#2b2e33";c.fillRect(0,0,w,h);c.fillStyle="#050506";for(let r=0;r<11;r++)for(let i=0;i<88;i++){c.beginPath();c.arc(i*18.4+(r%2?9.2:0),r*16+8,6,0,7);c.fill()}})}));
  mesh.position.set(0,.75,D/2-.052);s.add(mesh);
  box(s,W-.7,.07,.05,0,.3,D/2-.04,glowR,.02);for(let i=0;i<4;i++)led(s,W/2-.55-i*.2,1.12,D/2-.03,i%2?"b":0);
  for(let i=0;i<6;i++){const x=-4+i*1.6;box(s,1.48,1.08,.62,x,.12,1.22,deep,.06);box(s,1.1,.025,.05,x,1.195,1.22,glowW,0)}
  const ram=x0=>{for(let i=0;i<4;i++){const x=x0+i*.29;box(s,.17,.78,2.3,x,.13,-.62,part,.04);box(s,.1,.05,2.1,x,.9,-.62,glowW,.02)}};
  ram(-4.42);ram(-.42);ram(3.5);
  s.userData.fans=[-2.0,2.0].map(x=>{
    const z=-.62;box(s,2.36,.72,2.36,x,.13,z,part,.12);
    add(s,new T.CylinderGeometry(1.06,1.06,.06,56),deep,x,.87,z);add(s,new T.TorusGeometry(1.08,.035,10,72).rotateX(Math.PI/2),glowR,x,.91,z);
    const f=new T.Group();f.userData.parts=new Map();
    for(let k=0;k<9;k++){const b=new T.BoxGeometry(.72,.025,.34);b.rotateX(.5);b.translate(.62,.1,0);b.rotateY(k*Math.PI*2/9);add(f,b,M("#4a4e55",.35,.4),0,0,0)}
    add(f,new T.CylinderGeometry(.28,.28,.22,32),M("#f3f4f6",.32,.08),0,.09,0);finish(f);f.position.set(x,.92,z);s.add(f);return f});
  [-3.95,-2.3].forEach(x=>{box(s,1.5,1.05,.95,x,.13,-2.6,part,.08);for(let k=0;k<6;k++)box(s,1.1,.015,.05,x,1.18,-2.88+k*.11,black,0)});
  box(s,3.6,.75,.95,.75,.13,-2.6,part,.1);box(s,2.6,.03,.05,.75,.875,-2.6,glowR,0);
  box(s,1.5,.4,.95,3.85,.13,-2.6,deep,.08);
  label(s,"dhiae.space",3.4,.8,-2.9,H+.005,D/2-.75,"#111",.72);
}

const rad=Math.PI/180,AZ=38*rad,EL=34*rad;
const REST=[0,1.56,2.45,2.86],GAP=2.5;
const right=new T.Vector3(Math.cos(AZ),0,Math.sin(AZ));

export const still=(build,...a)=>{const s=new T.Group();s.userData.parts=new Map();build(s,...a);finish(s);return s};
export{T,RoomEnvironment,load,M,alu};

export async function mount(host,{onPick}){
  const [shop,dash]=await Promise.all([load("/images/flat-shop.webp"),load("/images/flat-dash.webp"),document.fonts.load("800 50px Archivo")]);
  performance.mark("3d:start");
  const g=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});
  g.setPixelRatio(Math.min(devicePixelRatio,innerWidth>860?2:1.75));
  g.toneMapping=T.NeutralToneMapping;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();const pm=new T.PMREMGenerator(g);scene.environment=pm.fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.68;
  const sun=new T.DirectionalLight("#fff",2.6);sun.position.set(-7,24,4);sun.castShadow=true;sun.shadow.mapSize.setScalar(2048);
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:45});sun.shadow.radius=4;sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;scene.add(sun);
  const layers=[server,board,s=>screen(s,dash,alu),s=>screen(s,shop,M("#c69a4c",.3,.95))].map((build,i)=>{
    const holder=new T.Group(),spin=new T.Group();holder.add(spin);spin.userData.parts=new Map();build(spin);
    finish(spin);
    const h=[1.45,.85,.2,.2][i],hit=new T.Mesh(new T.BoxGeometry(W,h,D),new T.MeshBasicMaterial());hit.position.y=h/2;hit.visible=false;hit.userData.i=i;spin.add(hit);
    scene.add(holder);return{holder,spin,hit,lift:0};
  });
  performance.mark("3d:built");
  // an order travelling on the board: orders, API, then MongoDB and Telegram
  const dot=new T.MeshBasicMaterial({color:"#ffffff"}),dots=[0,1].map(()=>{const e=new T.Mesh(new T.SphereGeometry(.13,16,16),dot);e.visible=false;layers[1].spin.add(e);return e});
  const cam=new T.OrthographicCamera(-1,1,1,-1,.1,120);
  const st={open:0,out3:0,out2:0,out1:0,y:1.4,zoom:1,turn:-.22},rot={az:0,el:0};
  let last=0,slow=0,lite=false;let dirty=true,active=-1,over=-1,dead=false,seen=true;const touch=()=>{dirty=true};
  const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;g.setSize(w,h);cam.userData.a=w/h;touch()};
  const draw=()=>{
    if(!dirty||dead||!seen)return;dirty=false;
    const out=[0,st.out1,st.out2,st.out3];
    layers.forEach((l,i)=>{const o=out[i];l.holder.position.copy(right).multiplyScalar(o*17);l.holder.position.y=REST[i]+GAP*i*st.open+l.lift+o*2.5;l.spin.rotation.y=rot.az+st.turn+o*.5;l.holder.visible=o<.995});
    const a=cam.userData.a||1,hw=Math.max(6.45,7.9*a)/st.zoom,hh=hw/a;Object.assign(cam,{left:-hw,right:hw,top:hh,bottom:-hh});cam.updateProjectionMatrix();
    const e=EL+rot.el,R=45;cam.position.set(-Math.sin(AZ)*Math.cos(e)*R,st.y+Math.sin(e)*R,Math.cos(AZ)*Math.cos(e)*R);cam.lookAt(0,st.y,0);
    g.render(scene,cam);
    // weak graphics: after a run of slow frames, drop the shadows and the sharpness
    const now=performance.now(),gap=now-last;last=now;if(!lite&&gap<400){slow=gap>45?slow+1:Math.max(0,slow-1);if(slow>20){lite=true;sun.castShadow=false;g.setPixelRatio(1);size()}}
  };
  size();const ro=new ResizeObserver(size);ro.observe(host);gsap.ticker.add(draw);
  const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;seen?(touch(),active===1&&order.play(),active===0&&(blink.play(),fans.play())):(order.pause(),blink.pause(),fans.pause())});io.observe(host);

  const order=gsap.timeline({paused:true,repeat:-1,repeatDelay:.7,onUpdate:touch});
  const go=(d,p,q,t,at)=>order.set(d,{visible:true},at).fromTo(d.position,{x:p[0],y:p[1],z:p[2]},{x:q[0],y:q[1],z:q[2],duration:t,ease:"power1.inOut"},at);
  go(dots[0],[-2.9,.55,-2.1],[-1.35,.75,-.6],.6,0);go(dots[0],[.7,.75,-.4],[2.3,.6,-1.75],.6,.85);go(dots[1],[-.5,.75,1.2],[0,.8,2.5],.6,.85);order.set(dots.map(d=>d),{visible:false},1.5);
  const blink=gsap.timeline({paused:true,repeat:-1,onUpdate:touch}).to(ledA.color,{r:.12,g:.12,b:.12,duration:.12},.5).to(ledA.color,{r:ledA.color.r,g:ledA.color.g,b:ledA.color.b,duration:.12},.75).to(ledB.color,{r:.18,g:.03,b:.01,duration:.1},1.1).to(ledB.color,{r:ledB.color.r,g:ledB.color.g,b:ledB.color.b,duration:.1},1.25).to({},{duration:.4});
  const fans=gsap.to(layers[0].spin.userData.fans.map(f=>f.rotation),{y:-Math.PI*2,duration:.9,ease:"none",repeat:-1,paused:true,onUpdate:touch});

  const c=g.domElement;host.append(c);
  const ray=new T.Raycaster(),v=new T.Vector2();
  const at=e=>{const b=c.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(v,cam);const h=ray.intersectObjects(layers.filter(l=>l.holder.visible).map(l=>l.hit),false)[0];return h?h.object.userData.i:-1};
  const hover=i=>{if(i===over)return;over=i;c.style.cursor=i<0?"grab":"pointer";layers.forEach((l,k)=>gsap.to(l,{lift:k===i?.45:0,duration:.45,ease:"back.out(2)",overwrite:true,onUpdate:touch}))};
  let down=null;const goal={az:0,el:0};
  c.onpointerdown=e=>{down={x:e.clientX,y:e.clientY,az:goal.az,el:goal.el,moved:0};if(e.pointerType==="mouse")c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{
    if(!down){if(e.pointerType==="mouse")hover(at(e));return}
    const dx=e.clientX-down.x,dy=e.clientY-down.y;down.moved=Math.max(down.moved,Math.hypot(dx,dy));if(down.moved<5)return;
    c.style.cursor="grabbing";goal.az=down.az+dx*.0085;if(e.pointerType==="mouse")goal.el=gsap.utils.clamp(-.34,.62,down.el+dy*.004);
    gsap.to(rot,{...goal,duration:.7,ease:"power3.out",overwrite:true,onUpdate:touch});
  };
  c.onpointerup=e=>{const tap=down&&down.moved<5;down=null;c.style.cursor="grab";if(tap){const i=at(e);if(i>=0)onPick(3-i)}};
  c.onpointercancel=()=>{down=null};c.onpointerleave=()=>{if(!down)hover(-1)};
  await g.compileAsync(scene,cam);draw();
  gsap.ticker.lagSmoothing(0); // on slow graphics, stay in step with the scroll instead of playing in slow motion
  return{st,touch,
    focus(k){const n=3-k;if(n===active)return;active=n;
      const full=Math.PI*2;goal.az=Math.round(goal.az/full)*full;goal.el=0;if(!down)gsap.to(rot,{...goal,duration:.9,ease:"power2.inOut",overwrite:true,onUpdate:touch});
     n===1&&seen?order.restart():(order.pause(),dots.forEach(d=>d.visible=false));n===0&&seen?(blink.play(),fans.play()):(blink.pause(),fans.pause());touch()},
    destroy(){dead=true;gsap.ticker.lagSmoothing(500,33);gsap.killTweensOf([rot,...layers]);ro.disconnect();io.disconnect();gsap.ticker.remove(draw);order.kill();blink.kill();fans.kill();scene.traverse(o=>{o.geometry?.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose()}});pm.dispose();g.dispose();c.remove()}};
}
