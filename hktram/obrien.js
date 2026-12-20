import {signalHead} from './signal.js'
// Map © Lands Department HKSAR and OpenStreetMap contributors. See obrien.md.
// Ground and roof measurements from the O'Brien aerial survey in local [east,south] metres.
import {path} from './road.js'
const ob={"platformRoof":[[184.54,0.1],[184.74,-0.39],[185.14,-0.69],[203.37,-2.78],[203.97,-2.68],[204.37,-2.39],[204.37,-1.99],[203.97,-1.59],[203.57,-1.49],[185.34,0.8],[184.94,0.7],[184.54,0.4],[184.54,0.1]],"eastIsland":[[181.26,0.4],[181.46,-0.1],[181.95,-0.29],[187.03,-0.89],[198.99,-2.29],[204.27,-2.88],[210.74,-3.68],[211.34,-3.68],[211.54,-3.38],[211.64,-2.29],[211.34,-2.09],[202.97,-1.09],[190.02,0.4],[182.15,1.2],[181.56,1.1],[181.26,0.8],[181.26,0.4]],"westApron":[[222.9,2.39],[244.32,-0.1],[246.21,0.3],[244.91,1.2],[223.2,3.69],[222.9,2.39]],"leftBusShelters":[[[136.13,-3.18],[142.6,-3.88],[142.7,-3.18],[136.23,-2.48],[136.13,-3.18]],[[144.7,-4.87],[151.37,-5.57],[151.57,-4.08],[144.9,-3.38],[144.7,-4.87]]],"roofOffset":[[189.0,-1.87],[189.25,-2.33],[189.5,-2.58],[208.0,-2.53],[208.5,-2.36],[209.0,-2.03],[208.75,-1.63],[208.5,-1.28],[208.0,-1.23],[189.75,-1.08],[189.25,-1.22],[189.0,-1.57],[189.0,-1.87]],"eastOffset":[[185.75,-1.95],[186.0,-2.43],[186.5,-2.56],[191.5,-2.56],[203.5,-2.55],[208.75,-2.53],[215.5,-2.57],[216.0,-2.51],[216.25,-2.18],[216.0,-1.09],[215.75,-0.93],[207.25,-0.9],[194.25,-0.93],[186.5,-1.05],[185.75,-1.22],[185.5,-1.55],[185.75,-1.95]],"curb":[[83.0,-8.96],[91.5,-8.87],[97.0,-8.94],[104.0,-9.07],[109.75,-9.14],[115.25,-9.15],[121.25,-9.1],[127.0,-9.18],[132.5,-9.16],[136.5,-9.22],[140.5,-9.18],[147.5,-9.21],[152.5,-9.25],[156.5,-9.32],[157.5,-9.39],[158.25,-9.91],[159.5,-10.78],[161.0,-10.71],[161.25,-10.07],[168.0,-10.11],[176.75,-10.09],[184.5,-10.09],[193.25,-9.88],[202.5,-9.8],[208.5,-9.8],[216.0,-9.7],[221.5,-9.79],[228.25,-9.7],[232.25,-9.83],[234.75,-10.25],[236.0,-10.8],[236.75,-11.89],[237.75,-13.5],[238.0,-15.59],[237.75,-19.9],[237.75,-28.04],[237.75,-39.54],[237.75,-53.37]]}
export function buildObrien(T,site){
 const root=new T.Group();root.name='O’Brien Road / 43E · 56W';site.add(root)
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
 const badge=(west=false)=>tex(768,896,(g,w,h)=>{
  g.fillStyle='#f9f4de';g.fillRect(0,0,w,h)
  g.fillStyle='#0c6843';g.fillRect(0,319,w,577)
  g.textAlign='left';g.fillStyle='#222623';g.font='bold 106px "PingFang HK",sans-serif';g.fillText('柯布連道',47,141)
  g.font='bold 74px Helvetica';g.fillText('O’Brien Road',47,242)
  g.fillStyle='#f9f6df';g.font='bold 105px Helvetica';g.fillText(west?'56W':'43E',45,451)
  g.font='bold 54px "PingFang HK"';g.fillText(west?'西行':'東行',41,747);g.font='bold 51px Helvetica';g.fillText(west?'Westbound':'Eastbound',41,817)
  g.translate(238,0);g.beginPath();g.arc(271,608,226,0,Math.PI*2);g.fill()
  g.fillStyle='#0c6843';g.beginPath();g.roundRect(170,451,202,312,32);g.fill()
  g.fillRect(256,410,19,60);g.fillRect(215,406,105,14)
  g.fillRect(208,750,18,60);g.fillRect(317,750,18,60)
  g.fillStyle='#faf9eb'
  for(let y of [484,623])for(let x of [188,246,304])g.fillRect(x,y,50,69)
  g.beginPath();g.arc(271,729,16,0,Math.PI*2);g.fill()
 })
 const front=batch(new T.PlaneGeometry(),{map:badge()},false),back=batch(new T.PlaneGeometry(),{map:badge(true)},false)
 function placard(s,l,face=front){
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
   add(face,p.clone().addScaledVector(f,.033),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.781,.899,1,0xf2f1df)
   add(shadow,at(s+.23*k,l,2.93),flat,.74,.898,1,0x433f37)
  }
 }
 function roof(){
  const pts=outline(ob.platformRoof,ob.roofOffset,-1.205)
  let top=[],uv=[],idx=[],cols=[]
  const a=V(184.54,0,.1),v=V(19.83,0,-2.29).normalize(),w=V(-v.z,0,v.x)
  function vertex(x,h,z,b){
   const p=V(x,0,z).sub(a)
   top.push(x,h,z);uv.push(p.dot(v)/19.93,.5+p.dot(w)/1.48);cols.push(b,b,b)
  }
  const center=V(194.453,2.924,-1.087)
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
  box(at(198.95,-1.865,2.799),199,18.92,.09,1.136,0x7c7c72)
  for(let s of [189.95,208.04])placard(s,-1.873)
 }
 function pier(s){
  const l=-2.217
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
  box(at(s,-1.871,2.735),s,1.54,.076,1.134,0x4c4b4b)
  box(at(s,-2.315,1.53),s,.267,.96,.12,0x3d645c)
  for(let h of [1.1,1.92])box(at(s,-2.38,h),s,.259,.018,.027,0x48514c)
 }
 function outline(ring,offsets,limit){
  return ring.slice(0,-1).map(([x,z],i)=>{
   let [s,l]=offsets[i]
   if(l<limit)return [x,z]
   let a=at(s,0,0),b=at(s,-1,0),d=(x-a.x)*(b.x-a.x)+(z-a.z)*(b.z-a.z)
   const correction=Math.max(.0,-limit-d)
   return [x+(b.x-a.x)*correction,z+(b.z-a.z)*correction]
  })
 }
 function deck(pts,h){
  const p=pts.map(([x,z])=>new T.Vector2(x,z))
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[x,h,z]),3))
  g.setAttribute('uv',new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[(x-180)/31,(x*.11+z-19)*.46]),2))
  g.setIndex(T.ShapeUtils.triangulateShape(p,[]).flat())
  root.add(new T.Mesh(g,basic({color:0x999288,map:grime,side:T.DoubleSide})))
  for(let i=0;i<p.length;i++){
   const a=V(p[i].x,h*.5-.014,p[i].y),b=V(p[(i+1)%p.length].x,h*.5-.014,p[(i+1)%p.length].y)
   let d=b.clone().sub(a),l=d.length(),k=Math.ceil(l/.955)
   for(let j=0;j<k;j++){
    const center=a.clone().lerp(b,(j+.5)/k)
    add(cement,center,q.setFromAxisAngle(up,Math.atan2(-d.z,d.x)),l/k-.005,h+.047,.112,rand()<.36?0x978e7f:0xaaa697)
    add(shadow,V(center.x,.022,center.z),flat,l*2.01/k,1.11,1,0x302825)
   }
  }
 }
 function curb(s){
  let j=1
  while(j<ob.curb.length-1&&ob.curb[j][0]<s)j++
  const [a,b]=ob.curb[j-1],[c,d]=ob.curb[j]
  return b+(s-a)*(d-b)/(c-a)
 }
 const metal=0x484949
 function fence(a,b,offset,h,spacing=2.17){
  let count=Math.ceil((b-a)/spacing),d=(b-a)/count
  for(let j=0;j<=count;j++){
   let s=a+j*d,l=offset(s)
   vert(s,l,h,h+1.022,.031,metal)
   vert(s,l,h,h+.082,.054,0x393732)
   if(j===count)break
   for(let y of [.136,.99])rod(at(s,l,h+y),at(s+d,offset(s+d),h+y),.022,0x58595a)
   let n=Math.floor(d/.133)
   for(let k=1;k<n;k++){
    let u=s+k*d/n
    vert(u,offset(u),h+.139,h+.991,.011,0x414244)
   }
  }
 }
 deck(outline(ob.eastIsland,ob.eastOffset,-1.244),.196)
 roof()
 fence(186.76,215.5,()=>-2.483,.194,1.85)
 for(let i=0;i<6;i++)pier(190.35+3.449*i)
 for(let i=0;i<7;i++){
  let s=189.61+3.054*i
  vert(s,-1.873,2.672,2.773,.129,0x32302e)
  add(dome,at(s,-1.873,2.661),q.identity(),.096,.082,.096,0xffffdd)
  add(glow,at(s,-1.873,2.58),flat,.978,1.065,1,0xffe1a6)
  add(glow,at(s,-1.873,.212),flat,4.15,1.31,1,0xd9c1a4)
  add(shadow,at(s+.72,-2.275,.207),flat,1.129,.646,1,0x201b17)
 }
 // North curb, gaps at the bus bay, open keep-clear frontage and pedestrian crossing.
 for(let [a,b] of [[130,133.07],[161.75,167.23],[178.15,188.02],[188.81,206.48],[207.36,220.85],[230.42,234.52]]){
  fence(a,b,s=>curb(s)-.326,.147)
 }
 // Two narrow roof outlines at the mapped bus waiting area. Roof edges use
 // the measured plan directly. Details below are an interpretation.
 for(let [i,pts] of ob.leftBusShelters.entries()){
  const [A,B,C,D]=pts
  let a=V(A[0],2.742,A[1]),b=V(B[0],2.742,B[1]),c=V(C[0],2.742,C[1]),d=V(D[0],2.742,D[1])
  let direction=b.clone().sub(a),len=direction.length(),width=d.distanceTo(a),ang=Math.atan2(-direction.z,direction.x)
  const center=a.clone().lerp(c,.5)
  add(cement,center,q.setFromAxisAngle(up,ang),len,.145,width,0xa09687)
  for(let j=0;j<=3;j++){
   let p=a.clone().lerp(b,.041+j*.303),base=p.clone()
   base.y=.146
   rod(base,p,.043,0x6e7071)
   rod(p,d.clone().lerp(c,.041+j*.303),.044,0x7f7a6c)
   add(shadow,V(p.x,.154,p.z),flat,.66,.75,1,0x191a1d)
  }
  rod(d,c,.062,metal)
  for(let j=0;j<3;j++)rod(a.clone().setY(.37+j*.351),b.clone().setY(.37+j*.351),.021,metal)
 }
 // Crossing hardware. No platform or additional curb between the active tracks.
 const hoods=batch(new T.CylinderGeometry(.151,.148,.196,16,1,true,-2.18,4.36),{side:T.DoubleSide})
 const pedestrian=tex(128,256,g=>{
  g.fillStyle='#090d0f';g.fillRect(0,0,128,256)
  g.strokeStyle='#fa5d37';g.fillStyle='#ff4f32';g.lineWidth=10;g.lineCap='round';g.lineJoin='round'
  g.beginPath();g.arc(64,21,11,0,Math.PI*2);g.fill()
  g.beginPath();g.moveTo(44,65);g.lineTo(45,39);g.lineTo(81,39);g.lineTo(84,65);g.moveTo(55,40);g.lineTo(55,109);g.moveTo(72,40);g.lineTo(72,109);g.stroke()
  g.fillRect(53,36,21,41)
 })
 const ped=batch(new T.PlaneGeometry(),{map:pedestrian},false)
 function signals(s,l,forward,cross){
  let road=axis(s).multiplyScalar(forward),side=V(-road.z,0,road.x)
  const point=(y,v=0,u=0)=>at(s,l,y).addScaledVector(road,v).addScaledVector(side,u)
  footing(s,l,.147,.156)
  vert(s,l,.147,4.136,.057,0x656666)
  vert(s,l,.178,.997,.103,0x565759)
  vert(s,l,4.116,4.18,.062,0x3a3835)
  signalHead(T,root,point(3.305,.235),road)
  add(glow,point(2.994,.472),q.setFromAxisAngle(up,Math.atan2(road.x,road.z)),.56,.56,1,0x26986d)
  if(cross){
   let n=V(-axis(s).z,0,axis(s).x).multiplyScalar(-Math.sign(l))
   let p=point(2.305).addScaledVector(n,.199)
   box(p,s,.298,.612,.173,0x171b1e)
   for(let dy of [-.154,.154]){
    let c=p.clone().addScaledVector(V(0,dy,0),1)
    rod(c.clone().addScaledVector(n,.07),c.clone().addScaledVector(n,.101),.132,0x121515)
    add(hoods,c.clone().addScaledVector(n,.181),q.setFromUnitVectors(up,n),.87,.84,.87,0x1a1e20)
   }
   add(ped,p.clone().addScaledVector(n,.106),q.setFromAxisAngle(up,Math.atan2(n.x,n.z)),.245,.529,1,0xffffff)
   box(point(1.173),s,.148,.231,.237,0x383832)
   box(point(1.173),s,.16,.034,.251,0xfac245)
  }
 }
 signals(219.91,curb(219.91)-.482,-1,true)
 signals(232.07,curb(232.07)-.519,-1,false)
 signals(231.1,5.704,1,true)
 signals(219.95,5.49,1,false)
 for(const b of batches){
  if(!b.data.length)continue
  let im=new T.InstancedMesh(b.g,b.m,b.data.length)
  b.data.forEach(([mt,c],i)=>{im.setMatrixAt(i,mt);im.setColorAt(i,c)})
  root.add(im)
 }
 return root
}
