// Map © Lands Department HK SAR and OpenStreetMap contributors (ODbL).
// All geometry below runs in W station metres, positive l to the south.
// The exported operating positions use the stop's own track instead.
import {east,west} from './bay/alignment.js'
import {path} from './bay/road.js'
export const stopNose=Object.freeze({'41E':87.439578765,'43E':207.9997,'45E':453.6771,'47E':737.3526,'49E':1059.9316,'51E':1306.5662,'53E':1638.842,'48W':1574,'50W':1112.2375,'52W':720.6269,'54W':522.9212,'56W':237.0909,'58W':93.102})
const fleming=[[421.849, -45.723], [442.719, -58.778], [443.378, -58.623], [443.956, -58.324], [444.141, -57.738], [444.059, -57.095], [423.168, -43.896], [419.767, -41.781], [418.963, -42.933], [418.149, -44.106], [421.849, -45.723]]
export function buildMiddleStops(T,site){
 const root=new T.Group();root.name='Wan Chai · 45E 47E 52W 54W 56W';site.add(root)
 const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),q=new T.Quaternion(),m=new T.Matrix4()
 const at=(s,l,h)=>{let [x,z]=path(s,l,west);return V(x,h,z)}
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
 const badge=(num,title,name,wb,rev)=>tex(768,896,(g,w,h)=>{
  g.fillStyle='#f9f4de';g.fillRect(0,0,w,h)
  g.fillStyle='#0c6843';g.fillRect(0,319,w,577)
  g.textAlign=rev?'right':'left';let X=rev?721:47;g.fillStyle='#222623';g.font='bold 106px "PingFang HK",sans-serif';g.fillText(title,X,141)
  g.font='bold 74px Helvetica';g.fillText(name,X,242,671)
  g.fillStyle='#f9f6df';g.font='bold 105px Helvetica';g.fillText(num,X,451)
  g.font='bold 54px "PingFang HK"';g.fillText(wb?'西行':'東行',X,747);g.font='bold 51px Helvetica';g.fillText(wb?'Westbound':'Eastbound',X,817)
  g.translate(rev?-8:238,0);g.beginPath();g.arc(271,608,226,0,Math.PI*2);g.fill()
  g.fillStyle='#0c6843';g.beginPath();g.roundRect(170,451,202,312,32);g.fill()
  g.fillRect(256,410,19,60);g.fillRect(215,406,105,14)
  g.fillRect(208,750,18,60);g.fillRect(317,750,18,60)
  g.fillStyle='#faf9eb'
  for(let y of [484,623])for(let x of [188,246,304])g.fillRect(x,y,50,69)
  g.beginPath();g.arc(271,729,16,0,Math.PI*2);g.fill()
 })
 const names={'45E':['菲林明道','Fleming Road'],'47E':['杜老誌道','Tonnochy Road'],'52W':['杜老誌道','Tonnochy Road'],'54W':['巴路士街','Burrows Street'],'56W':['柯布連道','O’Brien Road']}
 const signs=new Map()
 function marker(num,reverse){
   const key=num+reverse
   if(!signs.has(key))signs.set(key,batch(new T.PlaneGeometry(),{map:badge(num,...names[num],num.endsWith('W'),reverse)},false))
   return signs.get(key)
 }
 function placard(s,l,num){
  const p=at(s,l,3.55),v=axis(s)
  for(let k of [-1,1])footing(s,l+k*.25,2.924,.059)
  for(let k of [-1,1])vert(s,l+k*.25,2.948,3.097,.033,0x292928)
  box(p,s,.064,.938,.824,0x24241e)
  for(const d of [-1,1]){
   box(at(s,l+.4*d,3.55),s,.079,.942,.021,0x171718)
   box(at(s,l,3.55+.462*d),s,.079,.018,.82,0x383838)
  }
  for(let i of [-1,1]){
   const l0=l+.25*i
   add(shadow,at(s+.048,l0+.015,2.935),flat,.26,.235,1,0x28221a)
  }
  for(let k of [-1,1]){
   const f=v.clone().multiplyScalar(k)
   add(marker(num,k===(num.endsWith('W')?-1:1)),p.clone().addScaledVector(f,.033),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.781,.899,1,0xf2f1df)
   add(shadow,at(s+.095*k,l,2.93),flat,.35,.76,1,0x433f37)
  }
 }
 function face(shape,y,material,color,scale=1){
  const v=shape.map(([x,z])=>new T.Vector2(x,z))
  const g=new T.BufferGeometry(),P=[],U=[]
  const x0=v[0].x,z0=v[0].y
  const angle=axis(x0<480?447:729)
  for(let [x,z] of shape){
   P.push(x,y,z)
   U.push(((x-x0)*angle.x+(z-z0)*angle.z)/scale,((z-z0)*angle.x-(x-x0)*angle.z)/1.55)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(P,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(U,2))
  g.setIndex(T.ShapeUtils.triangulateShape(v,[]).flat())
  root.add(new T.Mesh(g,basic({map:material,color,side:T.DoubleSide})))
 }
 function between(a,b,w,h,c,g=cube){
  const v=b.clone().sub(a),l=v.length()
  if(l<.001)return
  add(g,a.clone().lerp(b,.5),q.setFromAxisAngle(up,Math.atan2(-v.z,v.x)),l+.004,h,w,c)
 }
 function plate(points,roof,base,thick,num){
  let pts=points.slice(0,-1)
  const top=base+thick,mid=base+thick*.5
  grime.wrapS=grime.wrapT=T.RepeatWrapping
  face(pts,top,grime,roof?(num.endsWith('W')?0x9d9688:0xece7dc):0xb2ab9e,roof?23:6.5)
  if(roof)face(pts,base,null,0x6f6d67)
  for(let i=0;i<pts.length;i++){
   let [x,z]=pts[i],[X,Z]=pts[(i+1)%pts.length],a=V(x,mid,z),b=V(X,mid,Z)
   let length=a.distanceTo(b),count=roof?Math.ceil(length/3.2):Math.ceil(length/.83)
   for(let j=0;j<count;j++){
    let u=a.clone().lerp(b,j/count),v=a.clone().lerp(b,(j+1)/count)
    between(u,v,roof?.028:.078,thick,roof?(num.endsWith('W')?0xb7aa91:0xb4b3ae):rand()<.45?0x958d85:0xa8a092,cement)
    if(!roof&&length>1)add(shadow,u.clone().setY(.024),flat,2,1.5,1,0x28252a)
   }
   if(roof){
    rod(a.clone().setY(top+.017),b.clone().setY(top+.017),.024,0xc9c8c0,cable)
    rod(a.clone().setY(base),b.clone().setY(base),.018,0x414342,cable)
   }
  }
 }
 const grey=0x45494a
 function posts(s,l,d){
  const L=l+d*.316
  footing(s,L,.209,.171)
  box(at(s,L,1.269),s,.19,2.134,.16,grey)
  box(at(s,L,.296),s,.246,.157,.21,0x202124)
  for(let i=0;i<8;i++){
   const t=(i+.5)/8,w=.169+1.117*(1-Math.sqrt(1-t*t)),h=2.149+.559*t
   box(at(s,L,h),s,w,.074,.161,0x3b3f3e)
   box(at(s,L-(w-.169)*.395*d,h),s,.179,.074,.161+(w-.169)*.793,grey)
  }
  box(at(s,l,2.716),s,1.32,.083,1.092,0x666961)
  for(let u of [-.25,.25])vert(s+u,L,2.678,2.735,.021,0x373932)
 }
 function rail(start,end,l){
  const n=Math.ceil((end-start)/1.97),h=(end-start)/n
  for(let j=0;j<=n;j++){
   const s=start+j*h
   vert(s,l,.18,1.246,.031,0x3c3834)
   vert(s,l,.187,.296,.061,0x282421)
   if(j===n)continue
   for(let y of [.304,1.215])rod(at(s,l,y),at(s+h,l,y),.022,0x48443e,cable)
   const m=Math.floor(h/.124)
   for(let k=1;k<m;k++)rod(at(s+k*h/m,l,.305),at(s+k*h/m,l,1.215),.011,0x3d3936,cable)
  }
 }
 // The dated shelter panels read as broad wine/ivory bands and dark graphics.
 // Paint abstract floral artwork locally without claiming a present advertiser.
 const poster=[0,1].map(k=>batch(new T.PlaneGeometry(),{map:tex(768,512,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,w,h)
  a.addColorStop(0,k?'#343540':'#a55150');a.addColorStop(1,k?'#221a25':'#6c2c2d')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  if(!k){g.fillStyle='#cbb6a4';g.fillRect(0,87,w,87);g.fillRect(0,302,w,115)}
  for(let i=0;i<31;i++){
   let u=i*.743,t=31+3.8*i
   g.save();g.translate(k?179:424,k?327:228);g.rotate(u);g.strokeStyle=k?'#e9d0a579':'#fff2da4e';g.lineWidth=2.5
   g.beginPath();g.ellipse(t*.66,0,t*.84,t*.291,u*.078,0,6.283);g.stroke();g.restore()
  }
  g.fillStyle='#efe0c9';g.font='italic 42px Georgia';g.textAlign='center';g.fillText('Hong Kong',k?498:391,k?211:235)
  g.font='23px "Songti TC"';g.fillText('香   港',k?498:391,k?246:267)
  for(let j=0;j<11;j++){g.fillStyle=j%2?'#ffffff06':'#120c1116';g.fillRect(j*70,0,2,512)}
 })},false))
 function capsule(start,end,l,r){
  const ring=[]
  for(const [base,offset] of [[end-r,0],[start+r,Math.PI]]){
   for(let j=0;j<=12;j++){
    const a=offset+Math.PI*(j/12-.5)
    ring.push(path(base+r*Math.cos(a),l+r*Math.sin(a),west))
   }
  }
  ring.push(ring[0]);return ring
 }
 const timecard=batch(new T.PlaneGeometry(),{map:tex(192,384,(c,w,h)=>{
  c.fillStyle='#19534a';c.fillRect(0,0,w,h)
  c.fillStyle='#ebe5ca';c.fillRect(9,45,w-18,h-54)
  c.fillStyle='#fff1d2';c.font='bold 20px "PingFang HK"';c.fillText('香港電車',17,31)
  for(let k=0;k<15;k++){
   c.fillStyle=k%4?'#56483b':'#24654d';c.fillRect(28,67+k*19,88+rand()*40,6)
   c.fillStyle='#813426';c.fillRect(156,67+k*19,13,6)
  }
 }),side:T.DoubleSide},false)
 function card(s,l,side,h){
  const v=axis(s)
  box(at(s,l,h),s,.414,.904,.106,0x193d36)
  for(let k of [-1,1])box(at(s,l,h+.427*k),s,.435,.042,.136,0x26312e)
  add(timecard,at(s,l+.058*side,h),q.setFromAxisAngle(up,Math.atan2(-v.z,v.x)+(side>0?0:Math.PI)),.378,.818,1,0xe6dec9)
 }
 function stop(num,deckA,deckB,a,b,l,r,w,d,n){
  plate(num==='45E'?fleming:capsule(deckA,deckB,l,r),false,-.021,.23,num)
  plate(capsule(a,b,l,w),true,2.748,.176,num)
  const s0=a+1.174,last=b-1.16,pitch=(last-s0)/(n-1)
  const back=l+d*(r-.105)
  rail(deckA+1.008,deckB-1.072,back)
  for(let i=0;i<n;i++){
   let p=s0+i*pitch
   posts(p,l,d)
   add(shadow,at(p,l+.296*d,.218),flat,1.393,.831,1,0x2a1f18)
   if(i===0||i===n-1){
    placard(p,l,num)
    card(p,l+d*.182,-d,1.63)
   }
   if(i===n-1)continue
   const s=p+pitch*.5
   vert(s,l,2.663,2.748,.118,0x443e38)
   add(dome,at(s,l,2.657),q.identity(),.107,.067,.103,0xffeccf)
   add(glow,at(s,l,2.569),flat,1.19,1.14,1,0xf6d6a4)
   add(glow,at(s,l,.224),flat,3.899,1.418,1,0xd2ba93)
   if(i===2||i===3||num==='45E'&&i===1){
    const L=l+d*.419
    box(at(s,L,1.493),s,pitch-.237,2.156,.111,0x252321)
    for(let k of [-1,1]){
     const v=axis(s)
     add(poster[(i+Number(num==='45E'))%2],at(s,L+k*.067,1.493),q.setFromAxisAngle(up,Math.atan2(-v.z,v.x)+(k<0?Math.PI:0)),pitch-.309,2.08,1,0xbcbab6)
    }
   }
  }
 }
 stop('45E',433.92,463.08,436.32,460.64,-5.293,1.05,.738,-1,7)
 stop('47E',715.06,743.03,717.72,737.29,-4.766,.881,.712,-1,6)
 stop('52W',713.89,744.91,714.23,735.47,2.513,.925,.72,1,6)
 // 54W and 56W have a painted waiting lane and freestanding marker.
 // Existing pavement is retained behind the curb at both locations.
 function curbStop(num,a,b,l,outside,s,pl,opening){
  const half=(outside-l)*.5
  const ring=[path(a+.62,l,west),path(b-.62,l,west),path(b,l+.19,west),path(b,outside,west),path(a,outside,west),path(a,l+.19,west),path(a+.62,l,west)]
  plate(ring,false,-.02,.206,num)
  const L=l+half*.352
  footing(s,pl,.186,.12)
  vert(s,pl,.187,.593,.048,0xdddacc)
  vert(s,pl,.576,3.312,.043,0x232323)
  for(let h of [.579,2.428,3.247])vert(s,pl,h,h+.086,.049,0xe3ded5)
  card(s,pl-.076,-1,1.358)
  let pos=at(s,pl+.367,2.884)
  box(pos,s,.066,.748,.739,0x1f2322)
  for(let h of [2.65,3.139])rod(at(s,pl,h),at(s,pl+.281,h),.025,0x454a43)
  for(let k of [-1,1]){
   const f=axis(s).multiplyScalar(k)
   add(marker(num,k<0),pos.clone().addScaledVector(f,.034),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.681,.699,1,0xf4efe0)
  }
  if(opening>a+2)rail(a+.82,opening-.34,L)
  rail(opening+2.49,b-.64,L)
  if(num==='56W'){
   vert(b-1.33,outside-.36,.19,1.061,.252,0xc54c18)
   vert(b-1.33,outside-.36,1.05,1.19,.232,0x22191b)
   add(dome,at(b-1.33,outside-.36,1.215),q.identity(),.262,.117,.262,0xd5581b)
  }
 }
 curbStop('54W',516.94,542.31,2.169,5.007,522.9212,3.241,521.732)
 curbStop('56W',228.58,250.08,2.251,3.994,237.0909,3.009,235.879)
 for(let b of batches){
  if(!b.data.length)continue
  const mesh=new T.InstancedMesh(b.g,b.m,b.data.length)
  b.data.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  root.add(mesh)
 }
 return root
}
