// 11-SW-10D Lands Department survey. © Government of the Hong Kong SAR.
// Track © OpenStreetMap contributors, ODbL. See stops.md. X east, Z south.
import {path} from './road.js'
import {west} from './alignment.js'
const survey={"trackIsland51E":[[1191.685,-378.612],[1211.48,-386.682],[1223.276,-391.53],[1225.94,-392.704],[1227.022,-392.762],[1227.54,-392.516],[1227.927,-391.38],[1227.456,-391.166],[1226.68,-390.897],[1217.245,-387.293],[1206.412,-382.743],[1193.163,-377.317],[1192.331,-376.986],[1191.685,-378.612]],"roof51E":[[1211.591,-385.643],[1211.636,-386.313],[1226.138,-392.138],[1226.957,-391.999],[1227.218,-391.243],[1226.781,-390.932],[1212.492,-385.318],[1211.936,-385.083],[1211.591,-385.643]],"busSheltersSouth":[[[1313.291,-384.709],[1323.414,-385.172],[1323.477,-383.673],[1313.458,-383.315],[1313.291,-384.709]]],"busSheltersNorth":[[[1311.427,-406.243],[1325.217,-406.865],[1325.469,-405.674],[1311.486,-405.044],[1311.427,-406.243]],[[1335.094,-407.328],[1345.697,-407.631],[1345.636,-406.029],[1335.147,-405.729],[1335.094,-407.328]]],"roof48W":[[1495.108,-358.317],[1495.288,-358.228],[1495.439,-358.095],[1495.55,-357.927],[1495.615,-357.736],[1495.627,-357.535],[1495.588,-357.339],[1495.499,-357.159],[1495.365,-357.008],[1495.198,-356.897],[1495.007,-356.832],[1494.806,-356.82],[1494.61,-356.86],[1472.701,-364.42],[1472.523,-364.51],[1472.372,-364.644],[1472.262,-364.812],[1472.198,-365.003],[1472.186,-365.204],[1472.227,-365.4],[1472.317,-365.58],[1472.451,-365.73],[1472.619,-365.84],[1472.81,-365.904],[1473.011,-365.915],[1473.207,-365.875],[1495.108,-358.317]],"island48W":[[1495.258,-358.477],[1495.488,-358.363],[1495.679,-358.194],[1495.821,-357.981],[1495.903,-357.738],[1495.919,-357.483],[1495.869,-357.232],[1495.754,-357.003],[1495.585,-356.811],[1495.372,-356.669],[1495.13,-356.588],[1494.875,-356.571],[1494.623,-356.622],[1472.545,-364.242],[1472.316,-364.356],[1472.124,-364.527],[1471.984,-364.741],[1471.903,-364.983],[1471.888,-365.239],[1471.94,-365.489],[1472.055,-365.718],[1472.225,-365.909],[1472.439,-366.05],[1472.682,-366.13],[1472.937,-366.145],[1473.188,-366.093],[1495.258,-358.477]],"roof53E":[[1543.884,-348.52],[1544.05,-348.436],[1544.187,-348.311],[1544.288,-348.156],[1544.345,-347.979],[1544.355,-347.794],[1544.315,-347.613],[1544.231,-347.448],[1544.107,-347.31],[1543.951,-347.21],[1543.774,-347.153],[1543.59,-347.143],[1543.408,-347.183],[1521.684,-354.807],[1521.517,-354.889],[1521.377,-355.012],[1521.274,-355.167],[1521.214,-355.343],[1521.202,-355.528],[1521.239,-355.709],[1521.321,-355.876],[1521.444,-356.015],[1521.598,-356.117],[1521.775,-356.176],[1521.961,-356.187],[1522.143,-356.151],[1543.884,-348.52]],"island53E":[[1547.313,-347.531],[1547.534,-347.418],[1547.719,-347.251],[1547.854,-347.043],[1547.929,-346.807],[1547.941,-346.559],[1547.889,-346.317],[1547.776,-346.096],[1547.61,-345.912],[1547.402,-345.777],[1547.165,-345.701],[1546.917,-345.689],[1546.675,-345.741],[1521.448,-354.613],[1521.224,-354.723],[1521.038,-354.887],[1520.9,-355.094],[1520.82,-355.329],[1520.804,-355.577],[1520.853,-355.82],[1520.963,-356.043],[1521.127,-356.229],[1521.334,-356.366],[1521.57,-356.445],[1521.818,-356.461],[1522.063,-356.411],[1547.313,-347.531]]}
export function buildStops(T,site){
 const root=new T.Group();root.name='Paterson Street · Percival Street';site.add(root)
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
  g.font='bold 74px Helvetica';g.fillText(name,X,242)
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
   if(!signs.has(key))signs.set(key,batch(new T.PlaneGeometry(),{map:badge(num,num==='51E'?'波斯富街':'百德新街',num==='51E'?'Percival Street':'Paterson Street',num==='48W',reverse)},false))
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
   add(marker(num,k===(num==='48W'?-1:1)),p.clone().addScaledVector(f,.033),q.setFromAxisAngle(up,Math.atan2(f.x,f.z)),.781,.899,1,0xf2f1df)
   add(shadow,at(s+.095*k,l,2.93),flat,.35,.76,1,0x433f37)
  }
 }
 function face(shape,y,material,color,scale=1){
  const v=shape.map(([x,z])=>new T.Vector2(x,z))
  const g=new T.BufferGeometry(),P=[],U=[]
  const x0=v[0].x,z0=v[0].y
  const angle=axis(x0<1300?1309:1580)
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
  if(num==='53E'){
   // The original projection intersected the eastbound line. Preserve the measured length and width.
   const v=axis(1628)
   pts=pts.map(([x,z])=>[x+.93*v.z,z-.93*v.x])
  }
  const top=base+thick,mid=base+thick*.5
  grime.wrapS=grime.wrapT=T.RepeatWrapping
  face(pts,top,grime,roof?(num==='48W'?0x9d9688:0xece7dc):0xb2ab9e,roof?23:6.5)
  if(roof)face(pts,base,null,0x6f6d67)
  for(let i=0;i<pts.length;i++){
   let [x,z]=pts[i],[X,Z]=pts[(i+1)%pts.length],a=V(x,mid,z),b=V(X,mid,Z)
   let length=a.distanceTo(b),count=roof?Math.ceil(length/3.2):Math.ceil(length/.83)
   for(let j=0;j<count;j++){
    let u=a.clone().lerp(b,j/count),v=a.clone().lerp(b,(j+1)/count)
    between(u,v,roof?.028:.078,thick,roof?(num==='48W'?0xb7aa91:0xb4b3ae):rand()<.45?0x958d85:0xa8a092,cement)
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
  const L=l+d*.425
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
 function stop(num,start,end,l,d,count){
  const b=num==='51E',w=num==='48W'
  plate(survey[b?'trackIsland51E':'island'+num],false,-.023,.232,num)
  plate(survey['roof'+num],true,2.748,.176,num)
  const a=start+1.38,c=end-1.38,gap=(c-a)/(count-1)
  for(let j=0;j<count;j++)posts(a+j*gap,l,d)
  for(let j=0;j<count-1;j++){
   const s=a+(j+.5)*gap
   vert(s,l,2.688,2.76,.126,0x413b35)
   add(dome,at(s,l,2.675),q.identity(),.121,.061,.121,0xffefd6)
   add(glow,at(s,l,2.574),flat,1.23,1.14,1,0xe7ce93)
   add(glow,at(s,l,.227),flat,2.76,1.25,1,0xc7ae83)
   add(shadow,at(a+j*gap,l+d*.4,.221),flat,1.47,1.08,1,0x191618)
   if(j===1||j===count-3){
    const L=l+d*.495
    box(at(s,L,1.438),s,gap-.189,2.305,.094,0x272324)
    const dir=axis(s)
    for(let face of [-1,1]){
     add(poster[j===1?0:1],at(s,L+face*.061,1.438),q.setFromAxisAngle(up,Math.atan2(-dir.z,dir.x)+(face<0?Math.PI:0)),gap-.269,2.181,1,0xc0b9b3)
    }
    for(let k of [-1,1])box(at(s+k*(gap*.5-.103),L,1.437),s,.045,2.299,.153,0x433e3b)
   }
  }
  const fenceL=l+d*(b?.723:.813)
  rail(b?1298.03:start+.527,w?1590.28:b?1316.27:1643.22,fenceL)
  for(let s of [start+1.02,end-1.052])placard(s,l,num)
  const u=w?end-1.39:start+1.39
  box(at(u,l+d*.334,1.58),u,.068,.932,.31,0x355144)
  for(let j=0;j<8;j++)box(at(u,l+d*.174,1.86-.064*j),u,.047,.024,.022,0xb4b0a2)
 }
 stop('48W',1566.5,1591.2,2.58,1,7)
 stop('53E',1616,1640.4,-5.10,-1,7)
 stop('51E',1300.7,1317,-4.716,-1,5)
 // Long narrow waiting shelters on the approach to the Percival footbridge.
 for(let [groups,north] of [[survey.busSheltersNorth,true]]){
  for(const pts of groups){
   const [a,b,c,d]=pts.slice(0,4).map(([x,z])=>V(x,2.795,z))
   const U=north?a:d,V1=north?b:c,A=north?d:a,B=north?c:b
   const n=Math.ceil(a.distanceTo(b)/3.4)
   plate(pts,true,2.716,.158,'bus')
   for(let j=0;j<=n;j++){
    const t=.034+.932*j/n,p=U.clone().lerp(V1,t),e=A.clone().lerp(B,t)
    rod(p.clone().setY(.137),p,.052,0x6f706c)
    rod(p.clone().setY(.139),p.clone().setY(.311),.085,grey)
    rod(p,e,.055,0x545657)
    if(j<n){
     let lamp=p.clone().lerp(e,.53).setY(2.671)
     add(dome,lamp,q.identity(),.117,.042,.116,0xffefc9)
     add(glow,lamp.clone().setY(.164),flat,3.62,1.64,1,0xb19e74)
    }
   }
   for(let h of [.391,.746,1.071])rod(U.clone().lerp(V1,.034).setY(h),U.clone().lerp(V1,.966).setY(h),.019,0x515258,cable)
  }
 }
 // Single observed timetable case on a cylindrical pole, photo 146, 4 May 2024.
 {
  const s=1504.38,l=10.51
  footing(s,l,.145,.096)
  vert(s,l,.146,2.89,.029,0x848783)
  for(const h of [.997,1.872])vert(s,l,h-.022,h+.022,.048,0x555858)
  const panel112=batch(new T.PlaneGeometry(),{map:tex(224,792,g=>{
   g.fillStyle='#d16b26';g.fillRect(0,0,224,792)
   g.fillStyle='#9e2327';g.fillRect(16,17,192,144)
   g.fillStyle='#fff3df';g.textAlign='center';g.font='bold 99px Helvetica';g.fillText('112',112,128)
   g.fillRect(16,161,192,38);g.fillStyle='#214883';g.fillRect(16,200,192,550)
   g.fillStyle='#a7b9c9'
   for(let j=0;j<20;j++){
    const y=226+24*j
    g.fillRect(32,y,17,5);g.fillRect(64,y,77+(j%4)*12,4)
    if(j%3===0)g.fillRect(174,y,22,4)
   }
   g.fillStyle='#efdbac';g.fillRect(16,756,192,18)
  })},false)
  box(at(s,l,1.451),s,.268,.966,.119,0xa55827)
  const a=axis(s)
  for(const k of [-1,1])add(panel112,at(s,l+.061*k,1.451),q.setFromAxisAngle(up,Math.atan2(-a.z,a.x)+(k<0?Math.PI:0)),.259,.941,1,0xffffff)
 }
 for(let b of batches){
  if(!b.data.length)continue
  let o=new T.InstancedMesh(b.g,b.m,b.data.length)
  b.data.forEach(([M,color],i)=>{o.setMatrixAt(i,M);o.setColorAt(i,color)})
  root.add(o)
 }
 return root
}
