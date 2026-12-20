// Wan Chai A3, registered to Lands Department B359011536201063C0.
// Source and spatial tolerances in obrien.md. The remainder of the station is retained.
export function maskMTR(T,g,id){
 if(!id?.startsWith('B3590115362')||!g.index)return false
 const p=g.attributes.position,a=g.index.array,keep=[]
 for(let i=0;i<a.length;i+=3){
  const tri=[a[i],a[i+1],a[i+2]]
  if(tri.every(k=>Math.abs(p.getZ(k)+24.66+.11772*(p.getX(k)-221.82))<.036&&p.getY(k)<3.86)&&tri.some(k=>p.getY(k)<.13))continue
  keep.push(...tri)
 }
 if(a.length-keep.length!==6)return false
 g.setIndex(keep)
 return true
}
export function buildMTR(T,site){
 const root=new T.Group();root.name='灣仔站 · A3'
 root.position.set(221.82,0,-24.66);root.rotation.y=Math.atan2(.99,8.41);site.add(root)
 const m=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0)
 const V=(...v)=>new T.Vector3(...v),sets=[]
 function tex(w,h,draw){
  let e=document.createElement('canvas');e.width=w;e.height=h;draw(e.getContext('2d'),w,h)
  let map=new T.CanvasTexture(e);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map
 }
 function batch(g,opt={},shade=true){
  if(shade){
   let a=[],p=g.attributes.position,n=g.attributes.normal
   for(let i=0;i<p.count;i++){
    const v=.797+n.getY(i)*.22+n.getZ(i)*.149+n.getX(i)*.075-p.getY(i)*.251
    a.push(v,v*.992,v*.971)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(a,3));opt.vertexColors=true
  }
  const b={g,mat:new T.MeshBasicMaterial(opt),items:[]};sets.push(b);return b
 }
 const block=batch(new T.BoxGeometry()),pole=batch(new T.CylinderGeometry(1,1,1,10)),lamp=batch(new T.SphereGeometry(1,12,7),{},false)
 const light=batch(new T.PlaneGeometry(),{map:tex(128,128,g=>{
  const f=g.createRadialGradient(64,64,0,64,64,64)
  for(let [k,v] of [[0,1],[.13,.67],[.42,.19],[1,0]])f.addColorStop(k,'rgba(255,255,255,'+v+')')
  g.fillStyle=f;g.fillRect(0,0,128,128)
 }),transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide},false)
 const tile=batch(new T.BoxGeometry(),{map:tex(512,512,g=>{
  g.fillStyle='#79736d';g.fillRect(0,0,512,512)
  for(let i=0;i<32;i++)for(let j=0;j<16;j++){
   let v=223+Math.floor(16*Math.sin(i*86.77+j*74.398))
   g.fillStyle='rgb('+v+','+(v-6)+','+(v-14)+')';g.fillRect(j*32,i*16,31,15)
  }
 })})
 const metal=batch(new T.BoxGeometry(),{map:tex(1024,128,g=>{
  let f=g.createLinearGradient(0,0,1024,9)
  for(let [p,c] of [[0,'#807e7a'],[.135,'#ada19d'],[.24,'#676275'],[.36,'#c0c6c2'],[.49,'#776d63'],[.52,'#ead4a8'],[.63,'#7f878e'],[.71,'#b4dcf3'],[.87,'#766c6a'],[1,'#c4c2b7']])f.addColorStop(p,c)
  g.fillStyle=f;g.fillRect(0,0,1024,128)
  for(let j=0;j<60;j++){g.fillStyle='#181e2012';g.fillRect(0,(j*13.18)%128,1024,.9)}
 })})
 const steel=0x999595,iron=0x353332,granite=0xc2b8ad
 function add(g,p,rotation,scale,c){g.items.push([m.compose(p,rotation,scale).clone(),new T.Color(c)])}
 function B(x,y,z,w,h,d,c,g=block){add(g,V(x,y,z),q.identity(),V(w,h,d),c)}
 function R(x,y,z,X,Y,Z,r,c){
  let a=V(x,y,z),b=V(X,Y,Z),v=b.clone().sub(a),h=v.length()
  add(pole,a.lerp(b,.5),q.setFromUnitVectors(up,v.normalize()),V(r,h,r),c)
 }
 function plate(x,y,z,w,h,draw,angle=0){
  const W=1024,H=Math.round(W*h/w)
  let g=batch(new T.PlaneGeometry(),{map:tex(W,H,draw),alphaTest:.23},false)
  add(g,V(x,y,z),q.setFromAxisAngle(up,angle),V(w,h,1),0xffffff)
 }
 function roundel(g,x,y,r){
  g.save();g.translate(x,y);g.scale(r,r)
  // MTR 2024 plate. Outer 467 by 393, vertical bar 42, central gap 35.
  g.fillStyle='#bf1936';g.beginPath();g.ellipse(0,0,1,.842,0,0,2*Math.PI);g.fill()
  g.fillStyle='#fffdf3'
  for(const sign of [1,-1]){
   g.save();g.scale(1,sign);g.beginPath()
   g.moveTo(-.504,-.526)
   g.bezierCurveTo(-.48,-.251,-.269,-.064,0,-.064)
   g.bezierCurveTo(.269,-.064,.48,-.251,.504,-.526)
   g.lineTo(.323,-.526)
   g.bezierCurveTo(.304,-.355,.166,-.228,0,-.228)
   g.bezierCurveTo(-.166,-.228,-.304,-.355,-.323,-.526)
   g.closePath();g.fill();g.restore()
  }
  g.fillRect(-.09,-.562,.18,1.124);g.restore()
 }
 // Structural portal, overhang and encased stair landing.
 for(let x of [.132,8.327]){
  B(x,1.074,.446,.328,1.89,1.167,0x89827c,tile)
  B(x,1.907,-2.419,.317,3.799,5.022,0xbdb6aa,tile)
  B(x,1.918,1.053,.347,.062,.045,steel)
  B(x,1.153,1.054,.349,.046,.042,iron)
  B(x,3.228,-.312,.413,1.011,.733,0xaaa090,tile)
 }
 B(4.22,3.613,-4.576,8.15,.224,9.453,0xf5dbae)
 B(4.23,3.768,.131,8.286,.744,.288,0xd9d3cb,metal)
 B(4.23,3.731,.303,8.254,.432,.049,0x121424)
 B(4.23,3.472,.306,8.29,.056,.041,steel,metal)
 B(4.23,4.113,.299,8.29,.048,.047,0xd4d1cf,metal)
 plate(4.22,3.731,.333,4.186,.416,(g,w,h)=>{
  g.fillStyle='#0b1425';g.fillRect(0,0,w,h)
  roundel(g,101,h*.5,42)
  g.fillStyle='#f1f8ff';g.shadowColor='#9cbfff';g.shadowBlur=9;g.font='bold 74px "PingFang HK"';g.fillText('灣仔站',167,77)
  g.font='bold 52px Helvetica';g.fillText('Wan Chai Station',408,76)
 })
 for(let x of [-.235]){
  B(x,3.667,-.108,.688,.656,.217,0x817f76,metal)
  B(x,3.667,.003,.633,.601,.017,0xb9b5a4,metal)
  plate(x,3.667,.017,.571,.576,(g,w,h)=>roundel(g,w*.5,h*.5,480))
 }
 B(.453,2.256,.169,.291,.412,.079,0x16304d)
 plate(.453,2.256,.214,.268,.385,(g,w,h)=>{
  g.fillStyle='#102749';g.fillRect(0,0,w,h);g.fillStyle='#ebf4ff';g.font='bold 687px Helvetica';g.fillText('A3',34,984)
 })
 // Steps have a dark nosing, brass warning strip and raised tactile landing.
 for(let j=0;j<3;j++){
  let z=.866-j*.318,h=.291+j*.151
  B(4.228,(h+.13)/2,z,7.812,h-.13,.333,granite)
  B(4.228,h-.021,z+.163,7.815,.04,.027,iron)
  B(4.228,h+.003,z+.128,7.811,.011,.026,0xd7bb5a)
 }
 B(4.218,.538,-1.671,7.885,.119,3.575,0xd8c9b2)
 for(let j=0;j<11;j++)B(4.219,.603,-.326-j*.302,7.852,.011,.021,0x756e64)
 B(4.219,.612,-.183,7.871,.019,.38,0x998f78,tile)
 for(let x of [.406,4.392,8.002]){
  for(let z of [.785,-.904])R(x,z>0?.252:.57,z,x,z>0?1.146:1.49,z,.026,steel)
  R(x,1.144,.806,x,1.503,-.18,.033,0xbebdbb)
  R(x,1.501,-.178,x,1.5,-1.013,.033,0xc3c3bc)
  R(x,1.466,-3.12,x,.294,-5.354,.041,steel)
 }
 B(4.21,2.069,-7.064,8.378,3.99,.111,0xd2c490,tile)
 B(4.21,2.437,-6.86,8.376,.21,.367,0x908d86,metal)
 B(4.21,2.891,-6.854,8.423,.679,.392,0xdfd3b4)
 B(4.21,1.702,-6.678,8.1,3.7,1,0xd8a76b,light)
 for(let x of [4.89,6.29,7.85]){
  B(x,1.129,-4.408,.313,1.153,2.075,0x969c57,tile)
  B(x,1.345,-4.006,.219,.864,.887,0xa39781,metal)
  B(x,1.709,-4.07,.084,.163,.813,0x4a4439)
  B(x,.683,-3.34,.334,.156,.228,0x7d7866,metal)
  for(let j=0;j<11;j++){
   let a=j*.157
   R(x,1.531+.299*Math.sin(a),-3.434+.299*Math.cos(a),x,1.531+.299*Math.sin(a+.157),-3.434+.299*Math.cos(a+.157),.057,iron)
  }
  R(x,1.531,-3.135,x,.673,-3.135,.057,iron)
  R(x,1.83,-3.435,x,1.83,-4.327,.069,iron);R(x,1.83,-4.327,x,.313,-6.663,.069,iron)
 }
 for(let x of [5.595,7.067]){
  for(let j=0;j<11;j++){
   B(x,.587-.089*j,-3.53-.233*j,1.068,.109,.232,0x403e3b)
   B(x,.644-.089*j,-3.414-.233*j,1.068,.012,.017,0xaba481)
  }
 }
 for(let j=0;j<13;j++){
  B(2.39,.547-j*.112,-4.06-j*.213,4.19,.132,.216,0x736d67)
  B(2.39,.606-j*.112,-3.961-j*.213,4.195,.012,.021,0xb3a588)
 }
 B(6.18,2.972,-2.015,1.03,.196,.127,0x332f35)
 B(6.18,2.97,-1.944,.952,.135,.025,0x3b4a55)
 for(let x of [1.78,4.18,6.73]){
  for(let j=0;j<4;j++){
   B(x,3.476,-.821-j*1.76,.177,.037,1.37,0xffffe9)
   B(x,3.459,-.421-j*1.76,.152,.043,.15,0xfffbdc,lamp)
   B(x,3.336,-.339-j*1.76,1.6,1.2,1,0xffcc82,light)
  }
 }
 B(4.18,3.294,-2.037,8.136,.181,.313,0xcfc1a5,metal)
 for(let x of [2.34,5.484,6.891]){
  B(x,2.962,-2.041,.421,.411,.158,0x12131b)
  B(x,3.202,-2.011,.067,.111,.07,iron)
  plate(x,2.964,-1.948,.382,.384,(g,w,h)=>{
   g.fillStyle=x<4?'#f5f8da':'#ef132a';g.font='bold 700px Helvetica';g.textAlign='center';g.fillText(x<4?'↓':'×',w/2,h*.717)
  })
 }
 B(.656,3.227,.19,.184,.215,.184,0x555455,lamp)
 B(.656,3.302,.19,.204,.16,.204,0xb9b8ae,lamp)
 for(let x of [-.024,8.489]){
  B(x,1.83,-4.171,.038,3.41,8.37,0x828386,tile)
  B(x,.359,-4.171,.061,.368,8.37,0x484545)
  for(let j=0;j<5;j++)B(x,1.907,-1.07-j*1.64,.128,3.56,.095,0x817a69)
  for(let j=0;j<3;j++)B(x,3.12,-1.12-j*2.859,.166,.157,.543,0xffedb2)
 }
 for(let x of [1.86,5.155])add(light,V(x,.169,1.199),q.setFromAxisAngle(V(1,0,0),-Math.PI/2),V(7.24,5.88,1),0xf7c983)
 for(let g of sets){
  let o=new T.InstancedMesh(g.g,g.mat,g.items.length)
  g.items.forEach(([matrix,color],i)=>{o.setMatrixAt(i,matrix);o.setColorAt(i,color)})
  root.add(o)
 }
 return root
}
