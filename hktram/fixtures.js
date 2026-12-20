// Johnston Road. Source and confidence notes in fixtures.md. Map © HK Government and OSM contributors.
import {path} from './road.js'
import {west} from './alignment.js'
import {survey} from './sidewalk.js'
export function buildFixtures(T,site){
 const root=new T.Group();root.name='Luard Road / 41E';site.add(root)
 const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),q=new T.Quaternion(),m=new T.Matrix4()
 const at=(s,l,h)=>{let [x,z]=path(s,l);return V(x,h,z)}
 const axis=s=>at(s+.1,0,0).sub(at(s-.1,0,0)).normalize()
 const batches=[],basic=o=>new T.MeshBasicMaterial(o)
 let seed=6109
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function tex(w,h,paint){
  let e=document.createElement('canvas');e.width=w;e.height=h;paint(e.getContext('2d'),w,h)
  let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
 }
 function batch(g,opts={},shade=true){
  if(shade){
   let a=[],n=g.attributes.normal,p=g.attributes.position
   for(let i=0;i<n.count;i++){
    let k=Math.min(1.21,Math.max(.23,.67+n.getY(i)*.41+n.getX(i)*.16+p.getY(i)*.14))
    a.push(k*.99,k,k*1.03)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(a,3));opts.vertexColors=true
  }
  const b={g,m:basic(opts),data:[]};batches.push(b);return b
 }
 const cube=batch(new T.BoxGeometry()),cis=batch(new T.CylinderGeometry(1,1,1,12)),cable=batch(new T.CylinderGeometry(1,1,1,6)),dome=batch(new T.SphereGeometry(1,12,8),{},false)
 const halo=tex(128,128,g=>{let h=g.createRadialGradient(64,64,0,64,64,64);for(let [k,v] of [[0,1],[.12,.58],[.41,.22],[1,0]])h.addColorStop(k,'rgba(255,255,255,'+v+')');g.fillStyle=h;g.fillRect(0,0,128,128)})
 const glow=batch(new T.PlaneGeometry(),{map:halo,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false},false)
 const shadow=batch(new T.PlaneGeometry(),{map:halo,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false},false)
 const flat=new T.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2)
 function add(b,p,rot,w,h,d,color){b.data.push([m.compose(p,rot,V(w,h,d)).clone(),new T.Color(color)])}
 function box(p,s,w,h,d,color,b=cube){let v=axis(s);add(b,p,q.setFromAxisAngle(up,Math.atan2(-v.z,v.x)),w,h,d,color)}
 function rod(a,b,r,c,g=cis){let v=b.clone().sub(a),l=v.length();if(l<.0001)return;add(g,a.clone().lerp(b,.5),q.setFromUnitVectors(up,v.normalize()),r,l,r,c)}
 function vert(s,l,h,H,r,c){rod(at(s,l,h),at(s,l,H),r,c)}
 function footing(s,l,h,size=.11){
  add(shadow,at(s,l,h+.009),flat,size*7,size*7,1,0x100d0b)
  box(at(s,l,h+.021),s,size*2.1,.044,size*2,0x4b4943)
  vert(s,l,h+.027,h+.11,size*.75,0x565554)
  for(let u of [-1,1])for(let v of [-1,1])vert(s+size*.77*u,l+v*size*.72,h+.035,h+.069,.016,0x827b70)
 }
 const grime=tex(1024,256,(g,w,h)=>{
  const rim=g.createLinearGradient(0,0,0,h)
  for(let [u,c] of [[0,'#807869'],[.066,'#b0aba1'],[.26,'#cac7bd'],[.7,'#c0bdb3'],[.94,'#aaaba4'],[1,'#898479']])rim.addColorStop(u,c)
  g.fillStyle=rim;g.fillRect(0,0,w,h)
  for(let i=0;i<18;i++){
   let x=38+i*57
   g.fillStyle='#726e6244';g.fillRect(x,0,1,h)
   g.fillStyle='#fff9df5a';g.fillRect(x+1,0,1,h)
   for(let r of [17,239]){
    g.fillStyle='#544c43a0';g.fillRect(x+1,r,1.25,3)
   }
  }
  for(let i=0;i<150;i++){
   const x=rand()*w,y=rand()<.5?rand()*35:h-rand()*35,l=rand()*28+5
   const dust=g.createRadialGradient(x,y,0,x,y,l)
   dust.addColorStop(0,'#55372124');dust.addColorStop(1,'#63453400')
   g.fillStyle=dust;g.fillRect(x-l,y-l,l*2,l*2)
  }
  for(let j=0;j<6800;j++){
   g.fillStyle='rgba(31,26,18,'+rand()*.075+')';g.fillRect(rand()*w,rand()*h,1+9*rand(),1+3*rand())
  }
  for(let j=0;j<600;j++){
   g.fillStyle='rgba(60,57,45,'+rand()*.1+')';g.fillRect(rand()*w,rand()*h,1+rand()*9,rand()*h*.46)
  }
 })
 const cement=batch(new T.BoxGeometry(),{map:grime})
 const sign=tex(768,896,(g,w,h)=>{
  g.fillStyle='#f9f4de';g.fillRect(0,0,w,h)
  g.fillStyle='#0c6843';g.fillRect(0,319,w,577)
  g.textAlign='left';g.fillStyle='#222623';g.font='bold 106px "PingFang HK",sans-serif';g.fillText('盧押道',47,141)
  g.font='bold 74px Helvetica';g.fillText('Luard Road',47,242)
  g.fillStyle='#f9f6df';g.font='bold 105px Helvetica';g.fillText('41E',45,451)
  g.font='bold 54px "PingFang HK"';g.fillText('東行',41,747);g.font='bold 51px Helvetica';g.fillText('Eastbound',41,817)
  g.translate(238,0);g.beginPath();g.arc(271,608,226,0,Math.PI*2);g.fill()
  g.fillStyle='#0c6843';g.beginPath();g.roundRect(170,451,202,312,32);g.fill()
  g.fillRect(256,410,19,60);g.fillRect(215,406,105,14)
  g.fillRect(208,750,18,60);g.fillRect(317,750,18,60)
  g.fillStyle='#faf9eb'
  for(let y of [484,623])for(let x of [188,246,304])g.fillRect(x,y,50,69)
  g.beginPath();g.arc(271,729,16,0,Math.PI*2);g.fill()
 })
 const front=batch(new T.PlaneGeometry(),{map:sign},false)
 function placard(s,l){
  const p=at(s,l,3.55),v=axis(s)
  for(let k of [-1,1])footing(s,l+k*.25,2.923,.078)
  for(let k of [-1,1])vert(s,l+k*.25,2.94,3.27,.027,0x292928)
  box(p,s,.064,.938,.824,0x24241e)
  for(const d of [-1,1]){
   box(at(s,l+.4*d,3.55),s,.079,.942,.021,0x171718)
   box(at(s,l,3.55+.462*d),s,.079,.018,.82,0x383838)
  }
  for(let i of [-1,1]){
   const l0=l+.25*i
   add(shadow,at(s+.11,l0+.015,2.935),flat,.91,.36,1,0x28221a)
  }
  for(let k of [-1,1]){
   const f=v.clone().multiplyScalar(k)
   add(front,p.clone().addScaledVector(f,.033),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.781,.899,1,0xf2f1df)
   add(shadow,at(s+.23*k,l,2.93),flat,.74,.898,1,0x433f37)
  }
 }
 function roof(){
  const pts=survey.platformRoof.slice(0,-1)
  let top=[],uv=[],idx=[],cols=[]
  const a=V(66.2,0,13.45),v=V(24.2,0,-2.8).normalize(),w=V(-v.z,0,v.x)
  function vertex(x,h,z,b){
   const p=V(x,0,z).sub(a)
   top.push(x,h,z);uv.push(p.dot(v)/24.4,.5+p.dot(w)/1.48);cols.push(b,b,b)
  }
  const center=V(78.3,2.924,12.05)
  vertex(center.x,2.924,center.z,1)
  for(let i=0;i<pts.length;i++){
   let [x,z]=pts[i],[X,Z]=pts[(i+1)%pts.length]
   vertex(x,2.924,z,.74)
   idx.push(0,i+1,(i+1)%pts.length+1)
   let a=V(x,2.835,z),b=V(X,2.835,Z),d=b.clone().sub(a)
   add(cement,a.clone().lerp(b,.5),q.setFromAxisAngle(up,Math.atan2(-d.z,d.x)),d.length()+.016,.175,.029,0xbfc0ba)
   for(let [y,r,c] of [[2.915,.016,0xe0dbca],[2.762,.016,0x615f59]]){
    rod(V(x,y,z),V(X,y,Z),r,c,cable)
   }
   for(let j=0;j<d.length()*.92;j++){
    let p=a.clone().lerp(b,rand());p.y=2.87
    rod(p,p.clone().add(V(0,-rand()*.094,0)),.014,0x8b8173,cable)
   }
  }
  const geo=new T.BufferGeometry()
  for(let [key,data,n] of [['position',top,3],['uv',uv,2],['color',cols,3]])geo.setAttribute(key,new T.Float32BufferAttribute(data,n))
  geo.setIndex(idx)
  root.add(new T.Mesh(geo,basic({map:grime,vertexColors:true,side:T.DoubleSide})))
  box(at(82,-1.78,2.799),82,23.59,.09,1.168,0x7c7c72)
  for(let s of [70.68,93.26])placard(s,-1.78)
 }
 function pier(s){
  const l=-2.16
  footing(s,l,.195,.18)
  box(at(s,l,1.238),s,.197,2.04,.213,0x48494b)
  box(at(s,l,.353),s,.253,.265,.253,0x383a3b)
  for(let u of [-1,1]){
   for(let j=0;j<10;j++){
    let y=(j+.5)/10,width=.10+.59*(1-Math.sqrt(1-y*y))
    box(at(s+u*width*.5,l,2.19+y*.568),s,width+.004,.059,.21,0x535456)
    let z=.09+.68*(1-Math.sqrt(1-y*y))
    if(u>0)box(at(s,l+z*.5,2.19+y*.56),s,.184,.057,z,0x505253)
   }
  }
  box(at(s,-1.78,2.735),s,1.54,.076,1.17,0x4c4b4b)
  box(at(s,-2.315,1.53),s,.267,.96,.12,0x3d645c)
  for(let h of [1.1,1.92])box(at(s,-2.38,h),s,.259,.018,.027,0x48514c)
 }
 function island(a,b,l,d,width){
  box(at((a+b)/2,l,.084),(a+b)/2,b-a,.22,width,0x9e988e,cement)
  for(let u=a+.6;u<b;u+=1.24)add(shadow,at(u,l,.012),flat,4,2.41,1,0x0b0b0a)
  for(let s=a;s<b;s+=.85){
   let e=Math.min(s+.843,b),u=(s+e)/2
   box(at(u,l-d*(width*.5-.084),.105),u,e-s,.21,.175,rand()>.5?0xc3baab:0x9a9486,cement)
  }
  for(let s=a+.09;s<b-.14;s+=1.74){
   let e=Math.min(s+1.74,b-.08),L=l+d*(width*.5-.052)
   vert(s,L,.191,1.266,.033,0x34373a)
   vert(s,L,.194,.282,.059,0x45484d)
   for(let h of [.32,1.218])rod(at(s,L,h),at(e,L,h),.024,0x424549)
   for(let k=s+.115;k<e-.05;k+=.113)vert(k,L,.32,1.22,.011,0x3e4146)
   if(e>=b-.081)vert(e,L,.191,1.26,.033,0x34373a)
  }
 }
 // Roof and boarding marker are separate. Platform extends back to the refuge seen in the rooftop view.
 island(66.16,94.42,-1.93,-1,1.39)
 roof()
 for(let j=0;j<7;j++)pier(71.64+j*3.458)
 for(let j=0;j<8;j++){
  let s=70.02+j*3.407
  vert(s,-1.784,2.675,2.76,.124,0x35332c)
  add(dome,at(s,-1.784,2.676),q.identity(),.101,.081,.101,0xfff4cf)
  add(glow,at(s,-1.784,2.59),flat,1.19,1.22,1,0xffd491)
  add(glow,at(s,-1.784,.219),flat,3.15,1.37,1,0xd9be8e)
  add(shadow,at(s+1.62,-2.16,.208),flat,1.51,.96,1,0x161514)
 }
 // From two elevated views of the 41E marker. The railing ends before the fan-shaped tree.
 const restriction=batch(new T.PlaneGeometry(),{map:tex(384,512,(g,w,h)=>{
   g.beginPath();g.arc(192,175,169,0,Math.PI*2);g.fillStyle='#f0eee8';g.fill()
   g.lineWidth=32;g.strokeStyle='#962c26';g.stroke()
   g.beginPath();g.arc(190,122,23,0,Math.PI*2);g.fillStyle='#261f1d';g.fill()
   g.beginPath();g.moveTo(192,156);g.lineTo(175,226);g.lineTo(144,258);g.moveTo(175,226);g.lineTo(226,274);g.moveTo(155,184);g.lineTo(196,164);g.lineTo(228,204)
   g.lineWidth=21;g.strokeStyle='#292322';g.stroke()
   g.strokeStyle='#982e23';g.lineWidth=29;g.beginPath();g.moveTo(75,294);g.lineTo(308,53);g.stroke()
   g.fillStyle='#e7dfd6';g.fillRect(2,374,380,130)
   g.font='bold 80px Arial';g.fillStyle='#262321';g.textAlign='center';g.fillText('10 m',192,463)
 }),alphaTest:.5},false)
 footing(105.9,-10.15,.148,.075)
 vert(105.9,-10.15,.19,2.94,.031,0x676565)
 const pSign=at(105.9,-10.15,2.53)
 add(restriction,pSign.clone().add(V(-.042,0,.027)),q.setFromAxisAngle(up,-1.02),.61,.817,1,0xf7f3e6)
 const end=at(99.48,-10.2,1.16)
 for(let u of [99.48,99.72])vert(u,-10.2,.147,1.16,.027,0x676565)
 rod(end,at(99.72,-10.2,1.16),.026,0x676565)
 // The 58W platform node indicates no canopy and the aerial view has no corresponding roof.
 island(90.5,102.2,4.61,1,1.22)
 // West-facing plate location estimated against the curb and two dated side photographs.
 const westSign=tex(768,784,g=>{
  g.fillStyle='#f2efdf';g.fillRect(0,0,768,784);g.fillStyle='#212623';g.textAlign='right'
  g.font='bold 108px "PingFang HK"';g.fillText('汕頭街',710,121)
  g.font='bold 76px Helvetica';g.fillText('Swatow Street',710,221)
  g.fillStyle='#0d6040';g.fillRect(0,265,768,519);g.fillStyle='#f8f6e8';g.font='bold 111px Helvetica';g.fillText('58W',710,407)
  g.font='bold 48px "PingFang HK"';g.fillText('西行',709,650)
  g.font='bold 45px Helvetica';g.fillText('Westbound',709,714)
  g.beginPath();g.arc(264,533,210,0,Math.PI*2);g.fill()
  g.fillStyle='#0d6040';g.beginPath();g.roundRect(171,388,185,273,21);g.fill()
  g.fillRect(256,351,16,61);g.fillRect(222,351,90,13)
  for(let x of [199,308])g.fillRect(x,648,18,52)
  g.fillStyle='#f8f6e8'
  for(let y of [419,531])for(let x of [185,240,295])g.fillRect(x,y,46,67)
  g.beginPath();g.arc(262,635,16,0,6.29);g.fill()
 })
 const wb=batch(new T.PlaneGeometry(),{map:westSign},false)
 const sWest=91.26,lWest=4.976
 footing(sWest,lWest,.194,.092)
 vert(sWest,lWest,.194,.64,.035,0xebe7d6);vert(sWest,lWest,.63,3.11,.033,0x171b1c)
 box(at(sWest,lWest+.276,2.767),sWest,.058,.67,.674,0x1c2421)
 const schedule=batch(new T.PlaneGeometry(),{map:tex(128,256,g=>{
  g.fillStyle='#154e3a';g.fillRect(0,0,128,256);g.fillStyle='#d6cdb0';g.fillRect(18,51,92,171)
  for(let j=0;j<15;j++){g.fillStyle=j%5?'#47574f':'#0c432d';g.fillRect(23,57+j*11,j%2?74:81,j%5?4:7)}
 })},false)
 for(let k of [-1,1]){
  let p=axis(sWest).multiplyScalar(k)
  add(wb,at(sWest,lWest+.276,2.767).addScaledVector(p,.037),q.setFromAxisAngle(up,Math.atan2(p.x,p.z)),.633,.639,1,0xeae6d4)
  add(schedule,at(sWest,lWest,1.27).addScaledVector(p,.052),q.setFromAxisAngle(up,Math.atan2(p.x,p.z)),.277,.621,1,0xcccabf)
 }
 box(at(sWest,lWest,1.27),sWest,.092,.672,.309,0x172f27)
 // Refuge at the crossing. Keep the tram corridor clear.
 const keep=batch(new T.PlaneGeometry(),{map:tex(256,256,g=>{
  g.fillStyle='#f1f5f6';g.beginPath();g.arc(128,128,127,0,6.29);g.fill()
  g.fillStyle='#2052a0';g.beginPath();g.arc(128,128,117,0,6.29);g.fill()
  g.lineJoin='miter';g.lineWidth=28;g.strokeStyle='white';g.beginPath();g.moveTo(187,65);g.lineTo(69,182);g.moveTo(69,93);g.lineTo(69,182);g.lineTo(155,182);g.stroke()
 }),alphaTest:.45},false)
 for(let s of [31.91,59.66]){
  let l=-2.36
  box(at(s,l,.066),s,2.6,.166,1.17,0xada494,cement)
  for(let v of [-1,1])vert(s+v*1.28,l,-.02,.151,.582,0x8b867c)
  box(at(s,l,.56),s,.32,.88,.387,0xffac23)
  add(shadow,at(s,l,.159),flat,1.6,1.05,1,0x131412)
  box(at(s,l,.236),s,.36,.186,.409,0x282526)
  box(at(s,l,1.017),s,.339,.29,.396,0xf5edd6)
  let f=axis(s).negate()
  add(keep,at(s-.173,l,1.025),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.253,.253,1,0xffffff)
 }
 const give=batch(new T.PlaneGeometry(),{map:tex(512,512,g=>{
  function triangle(c,r){
   g.fillStyle=c;g.beginPath();g.moveTo(256-r,176-r*.567);g.lineTo(256+r,176-r*.567);g.lineTo(256,176+r*1.156);g.fill()
  }
  triangle('#ab3327',251);triangle('#efebe2',204)
  g.fillStyle='#272628';g.textAlign='center';g.font='bold 60px Helvetica';g.fillText('GIVE',256,127);g.fillText('WAY',256,186);g.font='bold 66px "PingFang HK"';g.fillText('讓',256,258)
 }),alphaTest:.42},false)
 const giveBack=batch(new T.PlaneGeometry(),{map:tex(256,256,g=>{
  g.fillStyle='#858781';g.beginPath();g.moveTo(3,15);g.lineTo(253,15);g.lineTo(128,232);g.fill()
  g.fillStyle='#424749';g.fillRect(54,56,148,9);g.fillRect(100,154,56,7)
 }),alphaTest:.42},false)
 let gs=46.08,gl=7.85
 footing(gs,gl,.147);vert(gs,gl,.19,2.96,.042,0x9b9c97)
 add(give,at(gs,gl+.045,2.702),q.identity(),.771,.771,1,0xffffff)
 add(giveBack,at(gs,gl+.033,2.702),q.setFromAxisAngle(up,Math.PI),.771,.771,1,0xffffff)
 // Each span bears on two side supports and meets both actual contact wires.
 const steel=0x555551,iron=0x242526
 function support(s,l){
  if(s===-11 && l>0){
   // The 48–50 upper floor projects beyond the shop line. Anchor to its spandrel.
   box(at(s,8.012,7.32),s,.238,.224,.063,0x413934)
   for(let a of [-1,1])for(let b of [-1,1]){
    const h=7.32+b*.076
    rod(at(s+a*.076,7.99,h),at(s+a*.076,7.953,h),.016,0x8d8371)
   }
   const eye=at(s,7.756,7.26)
   for(let a of [-1,1])rod(at(s+a*.082,7.982,7.32),eye,.019,0x322c27)
   return eye
  }
  let h=6.59
  const lamp=[[11,-10.2],[24,8.1],[55.36,9.29],[60,-9.95],[78,5.85],[100,-10.25],[198,-10.65]].some(a=>s===a[0]&&l===a[1])
  footing(s,l,.147,.167)
  if(!lamp){
   vert(s,l,.154,1.34,.111,0x4d4c49)
   vert(s,l,1.32,6.87,.072,0x777876)
   vert(s,l,6.87,6.93,.086,0x6a6d6d)
  }
  for(let y of [.307,1.272,6.39,6.64])vert(s,l,y,y+.054,y>3?.098:.12,steel)
  return at(s,l,h)
 }
 function wire(a,b){
  rod(a,b,.011,iron,cable)
  let from=(k)=>a.clone().lerp(b,k)
  let f=1/a.distanceTo(b)
  rod(from(.45*f),from(.97*f),.023,0x655847,cable)
  for(let k of [.4,.49,.61,.77,.89,.97])rod(from(k*f),from((k+.04)*f),.059,0x4b4136,cable)
  rod(from(1.42*f),from(1.71*f),.034,0x524a43,cable)
 }
 // Use existing lighting columns where possible. The extra bridle over the bend
 // terminates on the same poles as its neighbours, leaving the intersection clear.
 footing(55.36,9.29,.147,.167)
 const leftMast=at(24,-11.66,6.43),rightMast=at(55.36,9.29,6.43)
 const bend=at(40,0,5.795),across=at(40,2.71,5.795)
 wire(leftMast,bend);wire(rightMast,across);rod(bend,across,.011,iron,cable)
 for(let t of [0,2.71]){
  vert(40,t,5.65,5.81,.036,iron)
  vert(40,t,5.752,5.808,.092,0x49463e)
  for(let d of [-1,1])rod(at(40,t,5.783),at(40+d*.31,t,5.666),.016,iron,cable)
 }

 for(let [s,L,R] of [[-58,-9,8.6],[-32,-8.7,8.5],[-11,-10.6,7.756],[11,-10.2,7.77],[24,-11.66,8.1],[60,-9.95,5.77],[78,-10.46,5.85],[100,-10.25,6.12],[126,-9.9,8.12],[151,-9.92,7.74],[178,-10.68,8.48],[198,-10.65,8.48],[217,-10.54,5.27],[232,-10.45,5.63],[250,-9.8,7.13],[270,-10.3,7.8]]){
  let p=at(s,0,5.798),l=0,min=Infinity
  for(let k=s-5;k<s+5;k+=.025){
   const [x,z]=path(k,0,west),d=Math.hypot(x-p.x,z-p.z)
   if(d<min){l=k;min=d}
  }
  let [x,z]=path(l,0,west),b=V(x,5.798,z)
  let left=support(s,L),right=support(s,R)
  wire(left,p);wire(right,b);rod(p,b,.012,iron,cable)
  for(let [o,t] of [[p,s],[b,l]]){
   let a=axis(t)
   rod(o,o.clone().add(V(0,-.141,0)),.035,steel)
   rod(o.clone().add(V(0,.014,0)),o.clone().add(V(0,.057,0)),.092,iron)
   rod(o.clone().add(V(0,-.027,0)),o.clone().add(V(0,-.046,0)),.075,0x534633)
   for(let d of [-1,1]){
    let end=o.clone().addScaledVector(a,d*.305);end.y=5.666
    rod(o,end,.018,iron,cable)
    rod(end,end.clone().addScaledVector(a,-d*.135),.026,0x43372b,cable)
   }
  }
 }
 for(let b of batches){
  if(!b.data.length)continue
  let mesh=new T.InstancedMesh(b.g,b.m,b.data.length)
  b.data.forEach(([matrix,c],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,c)})
  root.add(mesh)
 }
 return root
}
