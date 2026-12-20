// Local grids in metres. X follows the facade, D is positive towards the street.
// Structure from 15A/14B wall IDs, signs from the matching dated atlas. No reflected-photo planes.
export function repairHouses(T,site){
 const stone=0x827664,black=0x221d19,bronze=0x927457,steel=0x6f7072
 function shop(label,x,z,X,Z){
  const root=new T.Group();root.name=label;root.position.set(x,0,z);root.rotation.y=-Math.atan2(Z-z,X-x);site.add(root)
  const P=[],K=[],I=[],C=new T.Color(),unit=new T.BoxGeometry()
  function block(a,b,y,h,d,t,c,fade=.32,geo=unit){
   const n=geo.attributes.normal,v=geo.attributes.position,k=P.length/3
   C.set(c)
   for(let i=0;i<v.count;i++){
    let u=v.getX(i),w=v.getY(i),q=v.getZ(i)
    P.push((a+b)*.5+(b-a)*u,y+h*w,d+t*q)
    const f=(.73+.24*n.getY(i)+.197*n.getZ(i)+.08*n.getX(i))*(1+fade*w)
    K.push(C.r*f,C.g*f,C.b*f)
   }
   if(geo.index)for(const i of geo.index.array)I.push(i+k);else for(let i=0;i<v.count;i++)I.push(i+k)
  }
  function labelBoard(a,b,lo,hi,d,bg,ink,title,latin='',kind=''){
   const w=b-a,h=hi-lo,m=(a+b)*.5,y=(lo+hi)*.5
   block(a-.02,b+.02,y,h+.026,d-.078,.153,0x343232)
   block(a-.02,b+.02,lo-.041,.042,d-.079,.186,0x191817)
   const canvas=document.createElement('canvas')
   canvas.width=Math.max(200,Math.round(Math.min(1310,w*100)));canvas.height=Math.round(canvas.width*h/w)
   const g=canvas.getContext('2d'),W=canvas.width,H=canvas.height
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   const grd=g.createLinearGradient(0,0,0,H)
   grd.addColorStop(0,'#17131255');grd.addColorStop(.33,'#fff8cd10');grd.addColorStop(.88,'#02081216');grd.addColorStop(1,'#18080461')
   g.fillStyle=grd;g.fillRect(0,0,W,H)
   g.textBaseline='middle';g.textAlign='center'
   if(kind==='pharmacy'){
    for(let a of [.061,.939]){
     g.fillStyle='#b42622';g.fillRect(W*a-W*.043,H*.232,W*.086,H*.44)
     g.fillStyle='#efdcbc';g.fillRect(W*a-W*.034,H*.387,W*.068,H*.115);g.fillRect(W*a-W*.009,H*.28,W*.018,H*.329)
    }
   }
   g.fillStyle=ink;g.shadowColor=ink;g.shadowBlur=1.9
   g.font='bold '+Math.floor(H*(latin?.465:.58))+'px "PingFang HK",sans-serif'
   g.fillText(title,W*.5,H*(latin?.353:.52),W*(kind==='pharmacy'?.758:.896))
   if(latin){
    g.fillStyle=kind==='pharmacy'?'#212969':ink;g.shadowBlur=0
    g.font='bold '+Math.floor(H*.2)+'px Helvetica,sans-serif';g.fillText(latin,W*.5,H*.779,W*.815)
   }
   const tex=new T.CanvasTexture(canvas);tex.anisotropy=4;tex.colorSpace=T.SRGBColorSpace
   const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
   plane.position.set(m,y,d+.005);root.add(plane)
  }
  function compressor(a,b,y,d){
   block(a,b,y,.461,d,.256,0x756e65)
   block(a+.041,b-.043,y,.376,d+.134,.024,0x2c3131)
   for(let k=0;k<7;k++)block(a+.05,b-.05,y-.151+k*.052,.018,d+.16,.035,0x55544e)
   for(const m of [a+.095,b-.135])block(m,m+.039,y-.265,.042,d-.01,.432,0x454342)
  }
  function soffit(a,b,h,d,spacing,bulb){
   const n=Math.ceil((b-a)/spacing)
   block(a,b,h,.069,d*.5,d+.032,0x433930)
   for(let j=0;j<n;j++){
    const k=a+(b-a)*(j+.5)/n
    block(k-.213,k+.213,h-.049,.048,d*.68,.095,0x282727)
    block(k-.178,k+.178,h-.078,.022,d*.68,.068,bulb)
   }
  }
  function done(){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(P,3))
   g.setAttribute('color',new T.Float32BufferAttribute(K,3))
   g.setIndex(I)
   root.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true})))
  }
  return {root,block,labelBoard,compressor,soffit,done}
 }
 // 49E · Land parcel B366811557701063C0, x-axis from Canal Road corner toward Tin Lok.
 {
  const {block,labelBoard,soffit,compressor,done}=shop('418–430 Hennessy Road',1018.7885,-286.7302,987.6616,-276.0163)
  // Street photograph and ground mesh both locate the shop change at 22.92 and 27.74.
  labelBoard(22.924,27.731,2.181,3.647,.231,'#d7c7a8','#bd2019','民生中西大藥房','MAN SANG DISPENSARY','pharmacy')
  for(let x of [23.15,24.42,25.71,26.81])compressor(x,x+.812,3.958,.172)
  soffit(22.925,27.74,2.177,.39,1.151,0xfff1dc)
  for(let j=0;j<6;j++){
   const t=23.098+j*.746
   block(t,t+.042,1.115,1.91,.068,.109,steel)
   for(let k=0;k<5;k++){
    if(j===2||j===3)continue
    const h=.384+k*.313
    block(t+.04,t+.692,h,.037,.081,.196,0x868078)
    for(let r=0;r<5;r++){
     const a=t+.058+r*.126
     block(a,a+.105,h+.096,.142+((r+j)%3)*.021,.061,.079,[0xc7c0a1,0x985448,0x566b71,0xc39662,0xb0ac9e,0x68827c][(j*3+r+k*5)%6])
     block(a,a+.105,h+.146,.024,.106,.013,0xe1d4ad)
    }
   }
  }
  labelBoard(9.863,13.08,2.907,4.316,.203,'#a72223','#ece2b8','惠康','wellcome')
  block(9.842,13.11,2.522,.721,.069,.22,0x6f1a1e)
  block(9.993,12.963,1.159,1.973,.025,.058,0x4c2625)
  for(let i=0;i<18;i++)block(10.045,12.911,.271+i*.102,.023,.075,.022,0x89372c)
  for(let x of [10.031,12.908])block(x-.052,x+.052,1.151,1.988,.093,.118,0x625854)
  for(let x of [9.892,13.013,17.688,22.895,27.758]){
   block(x-.057,x+.058,1.192,2.064,.102,.207,0x393433)
   block(x-.028,x+.03,1.207,2.014,.211,.022,0x847061)
  }
  // Orange displays follow the existing fruit shop. No assumption about the owner's name.
  block(27.83,32.711,2.219,.152,.211,.351,0x251b22)
  const orb=new T.IcosahedronGeometry(.495,0)
  for(let i=0;i<5;i++){
   const a=27.939+i*.924
   block(a,a+.903,.51,.653,.118,.36,0x3e261c)
   for(let j=0;j<4;j++){
    const y=.817+j*.163
    block(a+.012,a+.883,y,.059,.31-j*.093,.203,0x875839)
    for(let k=0;k<7;k++){
     const X=a+.011+k*.123+((i+j)%2)*.026
     block(X,X+.126,y+.082,.119,.326-j*.096,.127,[0xc77f28,0xd89126,0x7b963f,0xb35327,0xe2af55,0x9d4b23][(j*5+k*3+i)%6],.12,orb)
    }
   }
  }
  done()
 }
 // North curb near Chiyu. Retain the existing bank room, architrave and doors.
 {
  const {block,soffit,labelBoard,compressor,done}=shop('319 Hennessy · corner service counters',741.436817,-219.260341,750.89592,-222.301695)
  labelBoard(.16,4.055,2.433,3.707,.25,'#c19538','#801519','肥仔記麵食')
  block(.21,4.038,2.329,.194,.142,.233,0x891716)
  block(4.098,6.409,2.943,1.382,.128,.233,0x582623)
  block(4.136,6.404,2.412,.11,.265,.081,0x372925)
  block(6.438,9.886,2.986,1.474,.092,.154,0x915520)
  for(let n=0;n<4;n++){
   const x=6.786+n*.764
   block(x-.046,x+.033,2.932,1.32,.181,.113,0x5c371f)
  }
  for(let i=0;i<4;i++)compressor(4.208+1.268*i,5.109+1.268*i,4.052,.194)
  soffit(.12,4.034,2.233,.52,1.262,0xffd3a8);soffit(6.45,9.864,2.21,.369,1.25,0xe6ccaa)
  done()
 }
 {
  const {block,labelBoard,soffit,done}=shop('323–331 Hennessy · Chiyu',750.758557,-222.715293,774.81,-230.4489)
  // Leave the script and roundel visible on the two separate measured fascia planes.
  // B364371552701063C0 lower sign is on the wall, upper band is on a 3.09 m projection.
  block(.48,12.73,3.941,.092,.105,.251,0x473738)
  block(.48,12.73,2.449,.066,.093,.223,0x392531)
  for(const x of [.504,12.677])block(x-.037,x+.037,3.189,1.411,.082,.226,0x483537)
  for(const [a,b] of [[.04,1.321],[6.267,6.979],[10.83,12.446]]){
   block(a,b,1.381,2.312,.059,.177,0x584e46)
   block(a,b,.293,.235,.141,.132,0x413531)
   for(let y of [.68,1.36,2.04])block(a,b,y,.015,.153,.019,0x423c39)
  }
  for(let a of [1.371,6.262,10.846,12.43]){
   block(a-.068,a+.073,1.316,2.327,.038,.127,steel)
   block(a-.055,a-.029,1.299,2.258,.122,.021,0x897d6e)
  }
  soffit(1.44,12.402,2.433,.343,2.718,0xc5b195)
  block(7.042,10.625,1.484,.096,-.057,.041,0x645557)
  for(let x of [8.692,8.882])block(x-.018,x+.018,1.109,.592,.076,.074,bronze)
  block(11.498,12.141,1.395,.952,.212,.098,0x3d3536)
  block(11.546,12.089,1.443,.764,.269,.035,0x9e907d)
  for(let j=0;j<6;j++)block(11.602,12.026,1.704-j*.089,.026,.297,.027,0x756958)
  labelBoard(14.532,18.413,2.452,3.913,.221,'#985429','#231d14','AUNEW · FOOD')
  done()
 }

}