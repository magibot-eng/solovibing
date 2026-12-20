// Canal Road West · registration and evidence in canalStop.md.
// Map © Lands Department HK SAR. Tram alignment © OpenStreetMap contributors (ODbL).
import {path} from './road.js'
import {west,east} from './alignment.js'
// North pier centred between the two mapped road margins of iB1000 RMU 1910287693.
// Estimate from the original projected centre onto the mapped island bisector.
// Supply only the world-space position buffer of I365011572107063C0.
// Shift both rings and shared underside seams together, retaining octagonal dimensions.
const correctedPiers=new WeakSet()
export function correctCanalPiers(geo){
 if(correctedPiers.has(geo))return 0
 const p=geo.attributes.position
 let changed=0
 for(const [x,z,dx,dz] of [[1048.403,-313.555,.055714,.139269],[1040.589,-316.546,-.216369,-.525929]]){
  for(let i=0;i<p.count;i++){
   const a=p.getX(i),b=p.getZ(i)
   if(p.getY(i)>6.53||Math.abs(a-x)>.83||Math.abs(b-z)>.83||Math.hypot(a-x,b-z)>.83)continue
   p.setXYZ(i,a+dx,p.getY(i),b+dz);changed++
  }
 }
 if(changed){
  correctedPiers.add(geo);p.needsUpdate=true;geo.computeBoundingBox();geo.computeBoundingSphere()
  if(!geo.index)geo.computeVertexNormals()
 }
 return changed
}
export const canalArrival=1112.2375
export function buildCanalStop(T,site,{tinLok=false}={}){
 const root=new T.Group();root.name='Canal Road West · 堅拿道西';site.add(root)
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
  g.font='bold 74px Helvetica';g.fillText(name,X,242,684)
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
 const signs=new Map()
 function marker(num,reverse){
   const key=num+reverse
   if(!signs.has(key))signs.set(key,batch(new T.PlaneGeometry(),{map:badge(num,'堅拿道西','Canal Road West',num==='50W',reverse)},false))
   return signs.get(key)
 }
 function placard(s,l,num){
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
   add(marker(num,k===(num==='50W'?-1:1)),p.clone().addScaledVector(f,.033),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.781,.899,1,0xf2f1df)
   add(shadow,at(s+.23*k,l,2.93),flat,1.24,1.52,1,0x433f37)
  }
 }
 function face(shape,y,material,color,scale=1){
  const v=shape.map(([x,z])=>new T.Vector2(x,z))
  const g=new T.BufferGeometry(),P=[],U=[]
  const x0=v[0].x,z0=v[0].y
  const angle=axis(x0<1010?1062:1119)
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
  const pts=points.slice(0,-1)
  const top=base+thick,mid=base+thick*.5
  grime.wrapS=grime.wrapT=T.RepeatWrapping
  face(pts,top,grime,roof?(num==='50W'?0x9d9688:0xece7dc):0xb2ab9e,roof?23:6.5)
  if(roof)face(pts,base,null,0x6f6d67)
  for(let i=0;i<pts.length;i++){
   let [x,z]=pts[i],[X,Z]=pts[(i+1)%pts.length],a=V(x,mid,z),b=V(X,mid,Z)
   let length=a.distanceTo(b),count=roof?Math.ceil(length/3.2):Math.ceil(length/.83)
   for(let j=0;j<count;j++){
    let u=a.clone().lerp(b,j/count),v=a.clone().lerp(b,(j+1)/count)
    between(u,v,roof?.028:.078,thick,roof?(num==='50W'?0xb7aa91:0xb4b3ae):rand()<.45?0x958d85:0xa8a092,cement)
    if(!roof&&length>1)add(shadow,u.clone().setY(.024),flat,2,1.5,1,0x28252a)
   }
   if(roof){
    rod(a.clone().setY(top+.017),b.clone().setY(top+.017),.024,0xc9c8c0,cable)
    rod(a.clone().setY(base),b.clone().setY(base),.018,0x414342,cable)
   }
  }
 }
 const grey=0x494446
 function posts(s,l,d){
  const L=l+d*.255
  footing(s,L,.209,.171)
  box(at(s,L,1.269),s,.235,2.134,.224,grey)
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
 // The transport point lies beside the west end of the shelter, not the centre of the island.
 function capsule(start,end,offset,radius){
  const out=[]
  for(let k=0;k<=10;k++){
   const a=-Math.PI/2+Math.PI*k/10
   out.push(path(end-radius+radius*Math.cos(a),offset+radius*Math.sin(a),west))
  }
  for(let k=0;k<=10;k++){
   const a=Math.PI/2+Math.PI*k/10
   out.push(path(start+radius+radius*Math.cos(a),offset+radius*Math.sin(a),west))
  }
  if(start>1100){
   // Follow the real flyover column position; trim only the north lip of each surface.
   const rr=.866
   const cutoff=Math.acos((offset-radius-1.872)/rr)
   for(let k=0;k<=18;k++){
    let a=-cutoff+2*cutoff*k/18
    out.push(path(1122.318+Math.sin(a)*rr,1.872+Math.cos(a)*rr,west))
   }
  }
  out.push(out[0]);return out
 }
 const timetable=batch(new T.PlaneGeometry(),{map:tex(256,512,(g,w,h)=>{
  g.fillStyle='#145440';g.fillRect(0,0,w,h)
  g.fillStyle='#e3deb8';g.fillRect(14,61,228,436)
  g.fillStyle='#f2eed8';g.font='bold 28px Helvetica';g.fillText('50W',23,39)
  for(let x of [30,139]){
   g.fillStyle='#34615c';g.fillRect(x,77,89,13);g.fillRect(x,112,3,316)
   for(let j=0;j<15;j++){
    g.fillStyle='#35605d';g.fillRect(x+11,112+j*21,50+rand()*24,4)
    g.fillStyle='#b13e2e';g.fillRect(x-2,110+j*21,8,8)
   }
  }
  g.fillStyle='#aa4429';g.fillRect(32,448,189,9)
  g.fillStyle='#655342';g.fillRect(32,469,127,6)
 }),side:T.DoubleSide},false)
 function island(number,a,b,deckStart,deckEnd,l,d){
  const near=number==='50W',radius=near?1.067:.916
  plate(capsule(deckStart,deckEnd,l,radius),false,-.024,.233,number)
  plate(capsule(a,b,l,near?.777:.689),true,2.748,.176,number)
  const first=a+1.192,last=b-1.23,count=near?5:6
  const supports=near?[first,1116.16,1120.25,1124.31,last]:Array.from({length:count},(_,i)=>first+(last-first)*i/(count-1))
  for(let i=0;i<count;i++){
   const s=supports[i]
   posts(s,l,d)
   add(shadow,at(s,l+d*.25,.221),flat,2.35,1.412,1,0x2d2120)
   if(near&&(i===0||i===count-1)){
    const L=l+d*.255
    box(at(s,L,1.58),s,.318,.968,.458,0x265348)
    for(let k of [-1,1])box(at(s+k*.162,L,1.61),s,.024,.997,.435,0x26312e)
    const f=axis(s)
    add(timetable,at(s,L-.238,1.587),q.setFromAxisAngle(up,Math.atan2(f.z,-f.x)),.345,.886,1,0xffffff)
    for(let h of [1.075,2.099])box(at(s,L,h),s,.349,.04,.462,0x333231)
   }
   if(i<count-1){
    const t=(s+supports[i+1])*.5+(near&&i===2?-1.02:0)
    vert(t,l,2.672,2.765,.127,0x383635)
    add(dome,at(t,l,2.665),q.identity(),.104,.069,.104,0xffe5b7)
    add(glow,at(t,l,2.582),flat,1.4,1.4,1,0xffcb83)
    add(glow,at(t,l,.231),flat,4.46,1.678,1,near?0xc7a574:0xb49f85)
   }
  }
  placard(first,l,number);placard(last,l,number)
  const L=l+d*(radius-.104)
  if(near){
   // The thin red/orange waiting barrier and concrete sockets visible from tram 92.
   const n=Math.ceil((deckEnd-deckStart-2.32)/2.32)
   for(let k=0;k<=n;k++){
    const s=deckStart+1.16+(deckEnd-deckStart-2.32)*k/n
    vert(s,L,.186,1.24,.026,0x555157)
    vert(s,L,.205,.368,.041,0x302d2c)
    if(k<n){
     const next=deckStart+1.16+(deckEnd-deckStart-2.32)*(k+1)/n
     for(let h of [.563,1.148])between(at(s,L,h),at(next,L,h),.029,.043,0xb34222)
    }
   }
  }else rail(deckStart+1.02,deckEnd-1.05,L)
 }
 island('50W',1111.045,1128.885,1105.72,1130.74,2.664,1)
 island('49E',1051.91,1071.67,1049.85,1075.23,-4.716,-1)
 // OSM 251814949. The chainage is measured against the westbound centreline.
 for(let j=0;j<14;j++){
  const s=1100.71+j*1.872,l=-4.3-j*.022
  if(Math.abs(s-1106.153)<.933||Math.abs(s-1116.169)<.933)continue
  vert(s,l,-.01,1.056,.035,0x545255)
  if(j<13&&Math.abs(s+.936-1106.153)>1.78&&Math.abs(s+.936-1116.169)>1.78){
   for(let h of [.158,1.03])rod(at(s,l,h),at(s+1.872,l-.022,h),.023,0x4c4842,cable)
   for(let k=1;k<14;k++)rod(at(s+k*.134,l-k*.00157,.16),at(s+k*.134,l-k*.00157,1.015),.012,0x403f3c,cable)
  }
 }
 // Paired lift gate at the emergency crossover. The gate is outside the running rails.
 for(let sign of [-1,1]){
  const s=1133.191+sign*1.79
  box(at(s,2.911,.544),s,.194,1.134,.189,0x464340)
  box(at(s,2.911,.068),s,.326,.153,.324,0x474441)
  for(let k=0;k<6;k++){
   const t=s-sign*(k+.5)*.294
   box(at(t,2.911,1.013),s,.295,.106,.058,k%2?0x99342a:0xddd5bd)
  }
  box(at(s,2.911,1.024),s,.21,.262,.19,0x60605e)
 }
 // Paired 1,067 mm turnout rails. Their grooves sit under the road markings and
 // the railheads remain above them to keep the crossing surfaces continuous.
 function turnout(lines){
  const pos=[],colors=[],ix=[],c=new T.Color()
  for(const [idx,line] of lines.entries()){
   const pairs=line.map(([x,z],i)=>{
    const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)]
    const len=Math.hypot(b[0]-a[0],b[1]-a[1])
    return [x,z,(a[1]-b[1])/len,(b[0]-a[0])/len]
   })
   function ribbon(centre,width,h,col){
    c.set(col)
    let base=pos.length/3
    for(let i=0;i<pairs.length;i++){
     const [x,z,dx,dz]=pairs[i]
     for(let f of [centre-width/2,centre+width/2]){
      pos.push(x+dx*f,h+idx*.00041,z+dz*f)
      colors.push(c.r,c.g,c.b)
     }
     let j=base+i*2
     if(i>0)ix.push(j-2,j-1,j,j,j-1,j+1)
    }
   }
   for(const k of [-.5335,.5335]){
    ribbon(k,.178,.0041,0x202329)
    ribbon(k,.102,.008,0x67625f)
    ribbon(k,.064,.013,0xb0aca4)
    ribbon(k,.023,.0169,0x575653)
   }
   for(let k=0;k<pairs.length-1;k+=6){
    let [x,z]=pairs[k],[X,Z]=pairs[Math.min(k+6,pairs.length-1)]
    rod(V(x,5.62,z),V(X,5.62,Z),.013,0x1b1d21,cable)
   }
  }
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ix)
  root.add(new T.Mesh(g,basic({vertexColors:true,side:T.DoubleSide})))
 }
 turnout(percival)
 if(tinLok)turnout(tinLokLane)
 for(let b of batches){
  if(!b.data.length)continue
  let mesh=new T.InstancedMesh(b.g,b.m,b.data.length)
  b.data.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  root.add(mesh)
 }
 return root
}

const percival=[[[1206.538,-378.402],[1206.19,-378.248],[1205.847,-378.083],[1205.51,-377.905],[1205.178,-377.718],[1204.85,-377.521],[1204.528,-377.316],[1204.211,-377.103],[1203.898,-376.884],[1203.589,-376.659],[1203.285,-376.429],[1202.985,-376.194],[1202.689,-375.954],[1202.398,-375.709],[1202.111,-375.459],[1201.829,-375.203],[1201.551,-374.943],[1201.278,-374.677],[1201.009,-374.407],[1200.746,-374.131],[1200.488,-373.85],[1200.236,-373.564],[1199.99,-373.274],[1199.75,-372.978],[1199.518,-372.677],[1199.292,-372.371],[1199.071,-372.061],[1198.854,-371.749],[1198.639,-371.434],[1198.424,-371.118],[1198.209,-370.802],[1197.994,-370.484],[1197.781,-370.165],[1197.572,-369.844],[1197.368,-369.52],[1197.171,-369.193],[1196.981,-368.863],[1196.8,-368.528],[1196.63,-368.189],[1196.473,-367.845],[1196.328,-367.496],[1196.198,-367.141],[1196.08,-366.781],[1195.975,-366.416],[1195.881,-366.048],[1195.796,-365.676],[1195.72,-365.301],[1195.652,-364.924],[1195.59,-364.545],[1195.533,-364.165],[1195.481,-363.784],[1195.433,-363.403],[1195.387,-363.023],[1195.344,-362.642],[1195.305,-362.262],[1195.271,-361.883],[1195.242,-361.503],[1195.218,-361.123],[1195.201,-360.744],[1195.19,-360.364],[1195.186,-359.984],[1195.191,-359.605],[1195.203,-359.225],[1195.221,-358.845],[1195.241,-358.465],[1195.26,-358.084],[1195.275,-357.703],[1195.293,-357.323],[1195.325,-356.945],[1195.377,-356.569],[1195.445,-356.196],[1195.527,-355.825],[1195.619,-355.455],[1195.718,-355.086],[1195.822,-354.718],[1195.928,-354.35],[1196.032,-353.982],[1196.131,-353.613],[1196.223,-353.243]],[[1163.326,-364.005],[1163.685,-364.138],[1164.048,-364.263],[1164.413,-364.379],[1164.78,-364.488],[1165.15,-364.591],[1165.521,-364.689],[1165.893,-364.783],[1166.267,-364.874],[1166.64,-364.963],[1167.014,-365.052],[1167.387,-365.14],[1167.761,-365.227],[1168.134,-365.314],[1168.508,-365.399],[1168.882,-365.481],[1169.257,-365.56],[1169.633,-365.636],[1170.01,-365.708],[1170.388,-365.775],[1170.767,-365.837],[1171.147,-365.895],[1171.527,-365.947],[1171.908,-365.994],[1172.289,-366.034],[1172.671,-366.069],[1173.054,-366.097],[1173.437,-366.118],[1173.82,-366.133],[1174.203,-366.141],[1174.586,-366.146],[1174.97,-366.149],[1175.353,-366.151],[1175.736,-366.154],[1176.12,-366.159],[1176.503,-366.165],[1176.886,-366.168],[1177.27,-366.167],[1177.653,-366.16],[1178.037,-366.145],[1178.42,-366.122],[1178.802,-366.09],[1179.184,-366.05],[1179.564,-366.001],[1179.943,-365.942],[1180.32,-365.874],[1180.696,-365.797],[1181.069,-365.711],[1181.442,-365.618],[1181.812,-365.518],[1182.181,-365.411],[1182.548,-365.297],[1182.914,-365.178],[1183.277,-365.053],[1183.64,-364.924],[1184.0,-364.79],[1184.358,-364.652],[1184.714,-364.507],[1185.067,-364.358],[1185.418,-364.201],[1185.765,-364.039],[1186.108,-363.87],[1186.448,-363.693],[1186.784,-363.509],[1187.116,-363.318],[1187.444,-363.121],[1187.769,-362.917],[1188.091,-362.708],[1188.41,-362.494],[1188.726,-362.276],[1189.039,-362.054],[1189.351,-361.828],[1189.66,-361.599],[1189.967,-361.367],[1190.27,-361.131],[1190.568,-360.89],[1190.862,-360.643],[1191.149,-360.39],[1191.43,-360.13],[1191.702,-359.861],[1191.967,-359.584],[1192.225,-359.301],[1192.476,-359.011],[1192.722,-358.717],[1192.964,-358.418],[1193.203,-358.117],[1193.438,-357.813],[1193.672,-357.509],[1193.904,-357.204],[1194.134,-356.897],[1194.359,-356.587],[1194.579,-356.272],[1194.793,-355.953],[1194.998,-355.629],[1195.193,-355.299],[1195.378,-354.964],[1195.554,-354.623],[1195.723,-354.279],[1195.889,-353.934],[1196.055,-353.588],[1196.223,-353.243]],[[1196.223,-353.243],[1196.365,-352.889],[1196.507,-352.535],[1196.649,-352.181],[1196.79,-351.827],[1196.932,-351.473],[1197.074,-351.119],[1197.216,-350.765],[1197.358,-350.411],[1197.5,-350.057],[1197.643,-349.703],[1197.785,-349.349],[1197.927,-348.995],[1198.069,-348.641],[1198.212,-348.287],[1198.354,-347.933],[1198.496,-347.579],[1198.639,-347.225],[1198.781,-346.872],[1198.924,-346.518],[1199.066,-346.164],[1199.209,-345.81],[1199.351,-345.456],[1199.494,-345.103],[1199.637,-344.749],[1199.779,-344.395],[1199.922,-344.041],[1200.065,-343.688],[1200.207,-343.334],[1200.35,-342.98],[1200.492,-342.626],[1200.635,-342.273],[1200.778,-341.919],[1200.92,-341.565],[1201.063,-341.211],[1201.206,-340.858],[1201.348,-340.504],[1201.491,-340.15],[1201.634,-339.796],[1201.777,-339.443],[1201.919,-339.089],[1202.062,-338.735],[1202.205,-338.381],[1202.347,-338.028],[1202.49,-337.674],[1202.633,-337.32],[1202.775,-336.966],[1202.918,-336.613],[1203.061,-336.259],[1203.203,-335.905],[1203.346,-335.552],[1203.489,-335.198],[1203.632,-334.844],[1203.774,-334.49],[1203.917,-334.137],[1204.06,-333.783],[1204.202,-333.429],[1204.345,-333.075],[1204.488,-332.722],[1204.63,-332.368],[1204.773,-332.014],[1204.915,-331.66],[1205.058,-331.306],[1205.201,-330.953],[1205.343,-330.599],[1205.486,-330.245],[1205.628,-329.891],[1205.771,-329.538],[1205.914,-329.184],[1206.056,-328.83],[1206.199,-328.476],[1206.341,-328.122],[1206.484,-327.769],[1206.626,-327.415],[1206.769,-327.061],[1206.911,-326.707],[1207.054,-326.353],[1207.196,-326.0],[1207.339,-325.646],[1207.481,-325.292],[1207.624,-324.938],[1207.766,-324.584],[1207.908,-324.23],[1208.051,-323.876],[1208.193,-323.523],[1208.336,-323.169],[1208.478,-322.815],[1208.62,-322.461],[1208.763,-322.107],[1208.905,-321.753],[1209.047,-321.399],[1209.19,-321.045],[1209.332,-320.692],[1209.474,-320.338],[1209.617,-319.984],[1209.759,-319.63],[1209.901,-319.276],[1210.043,-318.922],[1210.186,-318.568],[1210.328,-318.214],[1210.47,-317.86],[1210.612,-317.506],[1210.755,-317.152],[1210.897,-316.799],[1211.039,-316.445],[1211.181,-316.091],[1211.323,-315.737],[1211.466,-315.383],[1211.608,-315.029],[1211.75,-314.675],[1211.892,-314.321],[1212.034,-313.967],[1212.176,-313.613],[1212.318,-313.259],[1212.46,-312.905],[1212.603,-312.551],[1212.745,-312.197],[1212.887,-311.843],[1213.029,-311.489],[1213.171,-311.135],[1213.313,-310.781],[1213.455,-310.427],[1213.597,-310.073],[1213.739,-309.719]]]

const tinLokLane=[[[872.004,-223.719],[871.853,-224.068],[871.7,-224.416],[871.534,-224.759],[871.353,-225.093],[871.158,-225.42],[870.952,-225.74],[870.74,-226.056],[870.522,-226.368],[870.299,-226.676],[870.07,-226.98],[869.835,-227.279],[869.595,-227.575],[869.35,-227.865],[869.099,-228.151],[868.844,-228.433],[868.584,-228.712],[868.322,-228.988],[868.056,-229.261],[867.788,-229.531],[867.515,-229.797],[867.238,-230.059],[866.956,-230.316],[866.67,-230.566],[866.378,-230.81],[866.08,-231.046],[865.777,-231.275],[865.467,-231.496],[865.153,-231.71],[864.833,-231.917],[864.509,-232.118],[864.182,-232.313],[863.851,-232.502],[863.517,-232.686],[863.18,-232.865],[862.841,-233.039],[862.499,-233.209],[862.155,-233.373],[861.809,-233.532],[861.461,-233.686],[861.11,-233.835],[860.757,-233.978],[860.402,-234.115],[860.045,-234.247],[859.686,-234.373],[859.325,-234.494],[858.962,-234.608],[858.597,-234.717],[858.231,-234.819],[857.863,-234.917],[857.493,-235.009],[857.123,-235.096],[856.751,-235.178],[856.378,-235.255],[856.004,-235.327],[855.629,-235.395],[855.253,-235.458],[854.877,-235.517],[854.5,-235.573],[854.123,-235.624],[853.745,-235.67],[853.367,-235.714],[852.989,-235.753],[852.61,-235.788],[852.23,-235.819],[851.851,-235.847],[851.471,-235.872],[851.091,-235.892],[850.71,-235.909],[850.33,-235.923],[849.949,-235.933],[849.569,-235.939],[849.188,-235.941],[848.807,-235.938],[848.427,-235.93],[848.047,-235.915],[847.667,-235.894],[847.287,-235.867],[846.908,-235.832],[846.529,-235.789],[846.151,-235.74],[845.774,-235.684],[845.398,-235.62],[845.023,-235.55],[844.65,-235.473],[844.278,-235.389],[843.907,-235.299],[843.538,-235.203],[843.172,-235.1],[842.807,-234.991]],[[872.004,-223.719],[871.907,-224.087],[871.809,-224.455],[871.71,-224.823],[871.612,-225.19],[871.515,-225.558],[871.42,-225.927],[871.328,-226.296],[871.241,-226.667],[871.159,-227.039],[871.081,-227.412],[871.01,-227.786],[870.944,-228.161],[870.885,-228.537],[870.831,-228.914],[870.785,-229.292],[870.745,-229.67],[870.711,-230.049],[870.683,-230.429],[870.66,-230.809],[870.643,-231.19],[870.63,-231.571],[870.622,-231.952],[870.618,-232.333],[870.618,-232.714],[870.621,-233.096],[870.629,-233.477],[870.639,-233.858],[870.654,-234.238],[870.674,-234.619],[870.699,-234.998],[870.73,-235.378],[870.766,-235.757],[870.81,-236.135],[870.86,-236.512],[870.917,-236.888],[870.98,-237.264],[871.051,-237.638],[871.128,-238.011],[871.211,-238.383],[871.302,-238.753],[871.4,-239.121],[871.505,-239.488],[871.618,-239.851],[871.74,-240.212],[871.87,-240.57],[872.008,-240.924],[872.155,-241.276],[872.309,-241.624],[872.47,-241.969],[872.638,-242.311],[872.813,-242.65],[872.994,-242.985],[873.183,-243.316],[873.379,-243.642],[873.582,-243.964],[873.793,-244.28],[874.01,-244.592],[874.234,-244.9],[874.463,-245.204],[874.696,-245.506],[874.932,-245.806],[875.172,-246.105],[875.416,-246.4],[875.665,-246.689],[875.92,-246.973],[876.183,-247.248],[876.454,-247.514],[876.735,-247.769],[877.026,-248.012],[877.325,-248.244],[877.632,-248.469],[877.943,-248.689],[878.257,-248.906],[878.572,-249.125],[878.885,-249.346],[879.199,-249.568],[879.514,-249.786],[879.832,-249.998],[880.156,-250.199],[880.486,-250.387],[880.826,-250.556],[881.175,-250.705]],[[872.004,-223.719],[872.113,-223.353],[872.224,-222.987],[872.338,-222.622],[872.453,-222.258],[872.571,-221.895],[872.689,-221.531],[872.808,-221.168],[872.927,-220.805],[873.046,-220.442],[873.165,-220.079],[873.283,-219.715],[873.401,-219.352],[873.519,-218.988],[873.637,-218.625],[873.754,-218.261],[873.872,-217.898],[873.99,-217.534],[874.108,-217.171],[874.227,-216.808],[874.345,-216.445],[874.465,-216.082],[874.585,-215.719],[874.706,-215.357],[874.827,-214.994],[874.95,-214.632],[875.073,-214.271],[875.196,-213.909],[875.321,-213.548],[875.445,-213.187],[875.57,-212.825],[875.696,-212.464],[875.821,-212.104],[875.947,-211.743],[876.073,-211.382],[876.199,-211.021],[876.325,-210.661],[876.451,-210.3],[876.577,-209.939],[876.703,-209.578],[876.829,-209.217],[876.954,-208.856],[877.079,-208.495],[877.203,-208.134],[877.327,-207.772],[877.451,-207.411],[877.573,-207.049],[877.696,-206.687],[877.817,-206.325],[877.938,-205.962],[878.057,-205.599],[878.176,-205.236],[878.294,-204.873],[878.41,-204.509],[878.526,-204.145],[878.64,-203.78],[878.754,-203.415],[878.866,-203.05],[878.976,-202.684],[879.085,-202.318],[879.193,-201.951],[879.3,-201.584],[879.405,-201.217],[879.508,-200.849],[879.61,-200.481],[879.711,-200.112],[879.81,-199.743],[879.909,-199.374],[880.006,-199.005],[880.103,-198.635],[880.2,-198.265],[880.296,-197.895],[880.391,-197.525],[880.487,-197.155],[880.582,-196.785],[880.678,-196.415],[880.774,-196.046],[880.87,-195.676],[880.967,-195.306],[881.065,-194.937],[881.164,-194.568],[881.263,-194.199],[881.364,-193.83],[881.466,-193.462],[881.57,-193.094],[881.674,-192.727],[881.779,-192.36],[881.886,-191.992],[881.993,-191.626],[882.101,-191.259],[882.21,-190.893],[882.32,-190.527],[882.43,-190.161],[882.541,-189.796],[882.653,-189.43],[882.765,-189.065],[882.878,-188.7],[882.991,-188.335],[883.105,-187.97],[883.219,-187.605],[883.333,-187.24],[883.448,-186.876],[883.563,-186.511],[883.678,-186.147],[883.793,-185.783],[883.909,-185.419],[884.025,-185.055],[884.141,-184.69],[884.257,-184.327],[884.374,-183.963],[884.491,-183.599],[884.608,-183.235],[884.725,-182.871],[884.842,-182.508],[884.959,-182.144],[885.077,-181.78],[885.194,-181.417],[885.312,-181.053],[885.43,-180.69],[885.548,-180.326],[885.666,-179.963],[885.784,-179.6],[885.902,-179.236],[886.02,-178.873]]]
