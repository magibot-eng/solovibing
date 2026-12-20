// Registered to the south side of Hennessy Road. See hysan.md.
import {shopGlass} from '../east.js'
export function maskHysan(T,g,id){
 if(id?.startsWith('B368871565301')&&g.index?.count===844*3){
  // Only the five coplanar frontage triangles west of the ICBC jamb.
  const p=g.attributes.position,idx=g.index.array,keep=[]
  for(let i=0;i<idx.length;i+=3){
   const sel=[idx[i],idx[i+1],idx[i+2]]
   if(i>=788*3&&i<=792*3&&sel.every(j=>p.getX(j)>=1202.33&&p.getX(j)<1215.31&&p.getY(j)<7.78))continue
   keep.push(...sel)
  }
  if(idx.length-keep.length===15){g.setIndex(keep);return true}
  return false
 }
 const hp=id?.startsWith('B369791565202'),gm=id?.startsWith('B370271567801')
 if(!g.index||!hp&&!gm)return false
 const p=g.attributes.position,a=g.index.array,out=[]
 for(let i=0;i<a.length;i+=3){
  let tri=[a[i],a[i+1],a[i+2]]
  let cut=tri.every(k=>{
   const x=p.getX(k),y=p.getY(k),z=p.getZ(k),d=-z-379.8+(1330-x)*.044
   return hp?(x>1253.9&&x<1323.16&&y<(x>1318.69?11.76:5.99)&&d> -4.86&&d<.318):
    x>1334.16&&x<1359.35&&y<4.36&&d>-2.65&&d<1.53
  })
  if(!cut)out.push(...tri)
 }
 if(out.length<a.length){g.setIndex(out);return true}
 return false
}
export function buildHysan(T,site){
 const group=new T.Group();group.name='Hysan Place · The Goldmark';site.add(group)
 const V=(...p)=>new T.Vector3(...p),C=new T.Color(),up=V(0,1,0),q=new T.Quaternion()
 let seed=502,rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 let x0,z0,u,v,ang
 const steel=0x6e6e73,coal=0x222128,brass=0x926d4e,ivory=0xffe7bb
 function axis(x,z,X,Z){let n=Math.hypot(X-x,Z-z);x0=x;z0=z;u=(X-x)/n;v=(Z-z)/n;ang=Math.atan2(-v,u)}
 const point=(x,y,z)=>V(x0+u*x-v*z,y,z0+v*x+u*z)
 const basic=o=>new T.MeshBasicMaterial(o)
 const sets=[]
 function batch(g,opt={},shade=true){
  if(shade){
   let p=g.attributes.position,n=g.attributes.normal,c=[]
   for(let j=0;j<p.count;j++){
    let k=.67+.236*n.getY(j)+.133*n.getX(j)+.157*n.getZ(j)-.262*p.getY(j)
    c.push(k,k*.998,k*.983)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));opt.vertexColors=true
  }
  let b={g,mat:basic(opt),items:[]};sets.push(b);return b
 }
 const cube=batch(new T.BoxGeometry()),tube=batch(new T.CylinderGeometry(1,1,1,16)),ball=batch(new T.SphereGeometry(1,10,6),{},false)
 const M=new T.Matrix4()
 function B(x,y,z,w,h,d,col,g=cube,rx=0,ry=0){
  const m=M.compose(point(x,y,z),q.setFromEuler(new T.Euler(rx,ang+ry,0,'YXZ')),V(w,h,d))
  if((g===cube||g===mineral||g===brushed)&&y<6.56)return
  g.items.push([m.clone(),new T.Color(col)])
 }
 function tex(w,h,fn){
  const el=document.createElement('canvas');el.width=w;el.height=h;fn(el.getContext('2d'),w,h)
  let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
 }
 function P(x,y,z,w,h,m,rot=0){
  let o=new T.Mesh(new T.PlaneGeometry(w,h),m.isTexture?basic({map:m}):m)
  o.position.copy(point(x,y,z));o.rotation.y=ang+rot;group.add(o)
 }
 const glass=shopGlass(T)
 const halo=tex(128,128,g=>{
  let h=g.createRadialGradient(64,64,0,64,64,64)
  for(let [a,b] of [[0,1],[.16,.592],[.4,.243],[.78,.039],[1,0]])h.addColorStop(a,'rgba(255,255,255,'+b+')')
  g.fillStyle=h;g.fillRect(0,0,128,128)
 })
 const glow=batch(new T.PlaneGeometry(),{map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide},false)
 const shade=batch(new T.PlaneGeometry(),{map:halo,transparent:true,depthWrite:false,side:T.DoubleSide},false)
 const mineral=batch(new T.BoxGeometry(),{map:tex(384,384,(g,w,h)=>{
  g.fillStyle='#efeeeb';g.fillRect(0,0,w,h)
  for(let i=0;i<4800;i++){
   g.fillStyle='rgba(48,34,22,'+rand()*.096+')';g.fillRect(w*rand(),h*rand(),1+rand()*6,1+rand()*3)
  }
  for(let i=0;i<87;i++){g.fillStyle='#685a4d13';g.fillRect(rand()*w,0,rand()*3,h*rand()*.39)}
 })})
 const brushed=batch(new T.BoxGeometry(),{map:tex(512,64,(g,w,h)=>{
  let a=g.createLinearGradient(0,0,w,0)
  for(let [k,c] of [[0,'#aeb4bd'],[.26,'#fbf4ea'],[.43,'#818288'],[.65,'#e5e3d8'],[.88,'#9da1ac'],[1,'#d7d6d1']])a.addColorStop(k,c)
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let i=0;i<50;i++){g.fillStyle='#55545919';g.fillRect(0,rand()*h,w,.72)}
 })})
 function pool(x,z,w,d,c){B(x,.164,z,w,d,1,c,glow,-Math.PI/2)}
 function shadow(x,z,w,d){B(x,.161,z,w,d,1,0x110d1b,shade,-Math.PI/2)}
 function light(x,y,z,col=ivory,r=.047){B(x,y,z,r,r*.67,r,col,ball);B(x,y,z+.03,r*12,r*12,1,col,glow)}
 function label(x,y,z,w,h,bg,fg,word,font='Helvetica',weight=.6){
  let H=Math.max(48,Math.round(1024*h/w))
  P(x,y,z,w,h,tex(1024,H,(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='bold '+weight*H+'px '+font
   g.shadowColor=fg;g.shadowBlur=H*.045;g.fillText(word,W/2,H*.515,W*.927)
  }))
 }
 function room(l,r,base,cap,depth,c){
  const m=(l+r)*.5,w=r-l,h=cap-base
  B(m,(base+cap)/2,-depth,w+.11,h+.19,.087,c,mineral)
  B(m,base,-depth/2,w,.079,depth+.113,0x988b80,mineral)
  B(m,cap,-depth/2,w,.092,depth+.223,0x9e9085)
  for(let x of [l,r]){
   B(x,(base+cap)/2,-depth/2,.125,h,depth+.124,c,mineral)
   B(x,(base+cap)/2,.058,.102,h,.114,steel,brushed)
  }
  for(let y of [base+.063,cap-.073])B(m,y,.034,w,.147,.112,coal)
  shadow(m,.14,w+1,.91)
 }
 function lights(l,r,y,z,interval){
  for(let x=l;x<r;x+=interval)light(x,y,z)
 }
 function retail(x,z,h,n=9){
  for(let j=0;j<3;j++){
   const y=h+.37*j
   B(x,y,z,1.596,.038,.381,0xe7ccac)
   B(x,y-.019,z+.191,1.55,.019,.018,0xffedc6)
   for(let i=0;i<n;i++){
    let X=x+.162*(i-(n-1)/2),H=.118+rand()*.17
    B(X,y+.026+H*.5,z+.03,.12,H,.132,[0xebe3c9,0xa88469,0xefecef,0x503b48,0x99969e][Math.floor(rand()*5)])
    B(X,y+.055+H*.51,z+.1,.077,.026,.009,0x493835)
   }
  }
 }
 // Hysan frontage on the measured −379.47 to −376.41 chord. X grows west.
 axis(1323.09,-379.47,1254.01,-376.41)
 room(0,69.15,.18,5.872,4.869,0x4d4841)
 function portal(a,b,c){
  let m=(a+b)*.5,w=b-a
  room(a,b,.612,5.391,4.54,0x957455)
  for(let i=0;i<4;i++){
   B(m,.192+i*.113,-.213-i*.269,w,.138,.299,0x89817b,mineral)
   B(m,.25+i*.113,-.073-i*.269,w,.015,.029,0xd8c9ad)
  }
  for(let j=0;j<12;j++){
   const X=a+.6+(b-a-1.2)*j/11
   B(X,3.674,-1.06,.094,.053,.098,0xffebc0)
   if(j%2===0)light(X,3.646,-1.08,0xffdbad,.075)
   B(X,3.665,-2.433,.081,.042,.081,0xf1cb95)
  }
  for(let z of [-.53,-1.77,-3.52])lights(a+.43,b,5.317,z,1.5)
  for(let x=a+.24;x<b;x+=1.21)B(x,2.339,-2.5,.048,3.52,.061,0x969083,brushed)
  for(let x of [a+.99,b-1.04]){
   retail(x,-3.945,1.184)
   B(x,2.677,-4.321,1.679,.82,.05,0xf0d5aa)
   B(x,2.527,-4.204,3.34,3.013,1,0xffce86,glow)
  }
  B(m,4.55,-2.531,w,1.2,.065,0x4a413b,brushed)
  P(m,2.366,-2.457,w-.196,3.427,glass)
  B(m,2.602,-4.132,1.638,4,.056,0x573831)
  for(let x=a+2.47;x<b-1.7;x+=1.647){
   B(x,1.082,-3.38,1.24,.857,.415,0x816044,brushed)
   B(x,1.53,-3.38,1.32,.044,.505,0xfcd79c)
   retail(x,-3.84,1.94,7)
   B(x,2.683,-3.647,1.197,.628,.064,x<m?0xbe8973:0x988069)
   light(x,3.522,-3.133,0xffeac0,.089)
  }
  for(let k of [-1,1]){
   B(m+k*.71,2.354,-2.406,.052,3.395,.081,0xccc5bb,brushed)
   B(m+k*.46,1.938,-2.255,.038,.82,.057,brass)
  }
  for(let j=0;j<5;j++)B(m,.684,-1.303-j*.264,w-.243,.021,.017,0x5f5246)
  P(m,2.919,-4.076,1.566,3.018,glass)
  B(m,5.645,0,w+.26,.679,.196,0x858789,brushed)
  for(let x of [a+.16,b-.16])B(x,2.722,-.336,.319,5.456,.842,c,brushed)
  pool(m,1.08,w+1.6,4.72,0x945f3a)
 }
 portal(0,10.984,0x5f554e);portal(39.85,52.58,0x5d6063)
 // DFS entry, red band with orange roundels and recessed light-box glazing.
 B(5.02,4.245,.058,10.074,1.106,.224,0x2a2d31,brushed)
 B(5.02,5.003,.104,10.084,.032,.341,0xb6afb1)
 B(6.30,1.916,-.709,1.424,3.72,.984,0x765e54,mineral)
 const disc=batch(new T.CylinderGeometry(1,1,1,44),{},false)
 B(6.30,2.50,-.174,.551,.079,.551,0x992313,disc,Math.PI/2)
 P(6.30,2.50,.018,1.107,1.107,basic({map:tex(256,256,g=>{
  g.fillStyle='#c43c18';g.beginPath();g.arc(128,128,127,0,6.284);g.fill()
  g.fillStyle='#fff4d1';g.font='italic 91px Georgia';g.textAlign='center';g.fillText('DFS',128,157)
 }),alphaTest:.46}))
 for(let k of [0,1]){
  let l=k?30.618:10.994,r=k?39.861:30.618,m=(l+r)*.5
  room(l,r,.296,3.875,1.835,0xb0aca1)
  const wall=tex(512,512,(g,w,h)=>{
   let a=g.createLinearGradient(0,0,0,h)
   for(let [k,c] of [[0,'#847e75'],[.25,'#d7dcda'],[.68,'#c7ced1'],[1,'#fff8eb']])a.addColorStop(k,c)
   g.fillStyle=a;g.fillRect(0,0,w,h)
   for(let i=0;i<6;i++){g.fillStyle='#5a575954';g.fillRect(0,85*i,w,2)}
  })
  const boxMat=basic({map:wall,color:0xbfcad3})
  let slots=k?7:15,W=(r-l)/slots
  for(let i=0;i<slots;i++){
   let x=l+W*(i+.5)
   P(x,2.076,-1.701,W-.019,3.445,boxMat)
   B(x-W*.5,2.073,.123,.061,3.554,.085,0x737274,brushed)
   B(x,3.611,-.19,W-.033,.073,.174,0xffefd2)
   B(x,.596,-.771,W-.055,.32,.832,0xe6dcd0)
   const bay=k?15+i:i
   const amber=bay%4===0
   if([1,2,5,6,13,14,17,18].includes(bay)){
    // The 2024 window shows paired vertical illuminated product boards.
    const colour=bay<7?'#f3c9cd':bay<15?'#ddb6d3':'#b1c6ce'
    const art=tex(384,640,(ctx,w,h)=>{
     const grad=ctx.createLinearGradient(0,0,w,h)
     grad.addColorStop(0,'#f6f3e7');grad.addColorStop(.45,colour);grad.addColorStop(1,'#bd8a84')
     ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
     // Original display artwork within the existing paired light-box silhouettes.
     ctx.save();ctx.translate(w*.5,h*.5)
     ctx.rotate([0,.25,-.18,0,0,-.41,.33,0,0,0,0,0,0,.21,-.22,0,0,-.13,.2][bay])
     if(bay===1||bay===2||bay===17){
      const ring=ctx.createLinearGradient(-141,-185,120,122)
      for(let [k,t] of [[0,'#6a4442'],[.3,'#c39275'],[.48,'#fff6df'],[.7,'#ae7065'],[1,'#f5ce9e']])ring.addColorStop(k,t)
      ctx.strokeStyle=ring
      for(let j=0;j<(bay===1?2:4);j++){
       ctx.lineWidth=bay===1?21-j*12:14-j*2
       ctx.beginPath();ctx.ellipse(0,0,110+j*13,174+j*9,j*.16,0,Math.PI*2);ctx.stroke()
      }
      ctx.fillStyle='#fff4ea'
      for(let j=0;j<41;j++){let r=6.28*j/41;ctx.beginPath();ctx.arc(Math.cos(r)*110,174*Math.sin(r),4.3,0,6.29);ctx.fill()}
     }else if(bay===5||bay===6||bay===18){
      const g=ctx.createLinearGradient(-137,0,137,0)
      for(let [k,t]of [[0,'#64343f'],[.25,'#af6e84'],[.7,'#d7abbe'],[.79,'#fff2f2'],[1,'#7b5158']])g.addColorStop(k,t)
      ctx.fillStyle=g
      ctx.beginPath();ctx.roundRect(-110,-107,220,264,32);ctx.fill()
      ctx.fillRect(-59,-205,118,104)
      ctx.fillStyle='#faebe1';ctx.fillRect(-73,-58,146,147)
      ctx.fillStyle='#b38872';for(let j=0;j<4;j++)ctx.fillRect(-46+j*5,-21+j*14,92-j*10,3)
     }else{
      for(let j=0;j<29;j++){
       ctx.rotate(.243);ctx.fillStyle=j%2?'#81365142':'#ffe6e47d'
       ctx.beginPath();ctx.ellipse(0,106-j*3,27,109-j*2,.2,0,Math.PI*2);ctx.fill()
      }
     }
     ctx.restore()
     ctx.fillStyle='#fff8ef';ctx.fillRect(119,581,146,6);ctx.fillRect(149,594,86,3)
    })
    B(x,2.026,-1.376,W-.029,2.331,.096,0x796067)
    P(x,2.026,-1.319,W-.05,2.313,art)
    B(x,1.971,-1.056,W,1.64,1,0x895231,glow)
   }else if([3,9,11,16,21].includes(bay)){
    for(let j=0;j<3;j++){
     const X=x+(j-1)*.327,h=.861+.184*((j+bay)%3)
     B(X,h-.123,-.63,.297,h-.741,.384,amber?0xd2c8a3:0xb9a9af)
     B(X,h+.09,-.63,.212,.257,.211,0x926454,tube)
     B(X,h+.235,-.63,.165,.043,.164,ivory,tube)
    }
   }else if(bay===7||bay===19)retail(x,-.77,.775,5)
   for(let z of [-.299,-1.122])B(x,3.692,z,.128,.085,.14,0xffedbf,tube)
   B(x,3.304,-1.288,W-.08,.041,.058,0x6f655d)
   if(bay%2===0)B(x,.738,-.589,W-.32,.04,.572,0xeee0ca)
  }
  B(m,3.394,.114,r-l,.043,.075,steel)
  P(m,2.089,.155,r-l,3.491,glass)
 }
 B(25.423,4.857,.04,28.9,2.038,.342,0xc02713)
 for(let j=0;j<16;j++)B(11.858+j*1.807,4.845,.223,.892,.046,.897,j%3?0xf46227:0xef4f1a,disc,Math.PI/2)
 B(25.421,5.875,.213,28.912,.061,.21,0x302b2e)
 for(let x=11.11;x<39.9;x+=2.33){B(x,4.86,.261,.024,2.025,.041,0x9b3c30);light(x,5.964,.335,0xf9cc98,.024)}
 for(let x=12.1;x<39.5;x+=4.66)pool(x,1.28,7.61,5.976,0x62433a)
 // URBANHOOD panel observed in the May 2024 upper-deck view.
 const urban=tex(1024,1024,(g,w,h)=>{
  let a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#461d49');a.addColorStop(.68,'#ad2055');a.addColorStop(1,'#531836')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  g.save();g.translate(67,-77);g.transform(1,.14,.091,1,0,0)
  for(let j=0;j<13;j++)for(let k=0;k<6;k++){
   g.fillStyle=['#17294989','#39204a99','#16336f84','#30284b98'][Math.floor(rand()*4)]
   g.fillRect(89*j,184*k,71,168)
  }
  g.restore()
  g.textAlign='center';g.fillStyle='#fff1df';g.font='55px Georgia';g.fillText('Hysan',512,327)
  g.font='22px Helvetica';g.fillText('P L A C E',512,359)
  g.font='900 116px Helvetica';g.fillText('URBANHOOD',512,476,928)
  g.font='bold 34px Helvetica';g.fillText('CONNECTED TO ALL EXPERIENCES',512,527)
  g.font='39px Helvetica';g.fillText('@Hysan Place B1/F & B2/F',512,603)
  for(let y=0;y<h;y+=4){g.fillStyle='#08081829';g.fillRect(0,y,w,1)}
 })
 P(16.871,11.857,.099,11.749,11.813,urban)
 for(let i=0;i<=8;i++)B(10.997+i*1.47,11.845,.124,.028,11.842,.038,0x6b3348)
 B(5.37,8.716,.084,10.64,5.637,.111,0x3e454b)
 for(let i=0;i<7;i++){
  let x=.773+i*1.505
  B(x,8.628,.145,1.464,5.26,.051,i%2?0x515355:0x404146,brushed)
  B(x,8.45,.164,1.445,.042,.036,0x9d988e)
 }
 for(let x=0;x<10.74;x+=1.519)B(x,8.761,.183,.062,5.604,.106,0x55595b)
 for(let y of [5.965,7.378,8.753,10.082,11.58])B(5.37,y,.182,10.693,.077,.119,steel)
 // Triangular polished panels behind the entrance lettering, photo 268.
 const facetPoints=[],facetColors=[]
 for(let col=0;col<7;col++)for(let row=0;row<3;row++){
  const x=.095+1.51*col,y=5.47+1.573*row
  const q=[[x,y],[x+1.493,y],[x+1.493,y+1.548],[x,y+1.548]]
  for(let f=0;f<4;f++){
   const tone=new T.Color([0x343b40,0x645f57,0x575962,0x484648][(f+row%2*2)%4]).multiplyScalar(.87+.25*Math.sin(col*3.75+row))
   for(const [a,b,c] of [[...q[f],.218],[...q[(f+1)%4],.218],[x+.745,y+.778,.244]]){
    facetPoints.push(...point(a,b,c).toArray())
    facetColors.push(tone.r,tone.g,tone.b)
   }
  }
 }
 const facetGeo=new T.BufferGeometry()
 facetGeo.setAttribute('position',new T.Float32BufferAttribute(facetPoints,3))
 facetGeo.setAttribute('color',new T.Float32BufferAttribute(facetColors,3))
 group.add(new T.Mesh(facetGeo,basic({vertexColors:true})))
 P(5.38,8.721,.251,10.725,5.582,glass)
 const raised=tex(768,384,g=>{
  g.textAlign='center'
  for(let k=5;k>=0;k--){
   g.fillStyle=k?'#33343b':'#f2ede2';g.font='145px Georgia';g.fillText('Hysan',315+k,197+k,586)
   g.font='bold 76px Georgia';g.fillText('P L A C E',445+k,290+k)
  }
 })
 P(7.39,6.23,.336,3.57,1.785,basic({map:raised,alphaTest:.45}))
 // West watch storefront and its stepped entrance.
 room(52.51,69.177,.227,5.391,2.29,0x47352c)
 for(let j=0;j<7;j++){
  const x=53.7+j*2.372
  B(x,2.637,-.271,2.241,4.958,.211,0x35261e,mineral)
  B(x-1.138,2.727,.031,.267,5.383,.151,0xccad89,brushed)
  // Replacement details now live in lee-display.js
 }
 P(60.79,2.842,.297,16.48,5.136,glass)
 // Recessed vertical joint between Hysan Place and Goldmark, bounded by
 // the two setbacks and the original changing wall angles.
 axis(1334.5,-380.29,1327.28,-379.72)
 B(3.46,4.73,-1.57,7.34,9.65,.211,0x303238,brushed)
 for(let i=0;i<5;i++){
  let x=.68+i*1.335
  B(x,1.832,-1.419,1.29,3.57,.056,i===0?0x63584d:0x38383a)
  B(x,2.077,-1.379,.947,2.657,.05,i===0?0xbd9f71:0x13191e)
  B(x-.642,2.113,-1.218,.059,4.03,.123,steel,brushed)
  B(x,3.425,-1.213,.673,.047,.169,0xe2be88)
  B(x,2.49,-1.175,2.06,2.28,1,0x553e28,glow)
 }
 B(3.41,4.225,-.883,7.462,.744,1.738,0x545159,brushed)
 for(let j=0;j<39;j++)B(3.272,4.76+j*.127,-.928,6.721,.083,.297,0x484647,brushed)
 label(1.628,3.891,-.008,3.688,.584,'#242426','#ddd6c9','THE GOLDMARK','Georgia',.511)
 for(let i=0;i<4;i++)light(.82+i*1.606,3.789,-.486,ivory,.049)
 pool(3.039,.164,6.23,2.91,0x553e29)
 // Goldmark: paired large windows, leasing board, dentil row and shuttered colonnade.
 axis(1359.09,-381.35,1334.50,-380.29)
 const shutter=basic({map:tex(512,512,(g,w,h)=>{
  let a=g.createLinearGradient(0,0,0,h)
  a.addColorStop(0,'#322c31');a.addColorStop(.48,'#7c7069');a.addColorStop(1,'#38363a')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let i=0;i<52;i++){g.fillStyle='#1a171c88';g.fillRect(0,i*10,w,2);g.fillStyle='#f1eacc2e';g.fillRect(0,i*10+2,w,2)}
 })})
 B(12.44,2.786,-3.494,25.06,5.57,.236,coal)
 B(12.39,4.085,-.59,25.27,.96,2.47,steel,brushed)
 const goldColumns=[.136,5.154,9.77,18.25,24.45]
 for(let j=0;j<goldColumns.length-1;j++){
  let a=goldColumns[j],b=goldColumns[j+1],x=(a+b)*.5
  room(a,b,.188,3.329,2.91,0x574e4d)
  for(let u of j?[b]:[a,b]){
   B(u,1.881,.015,.754,3.373,.749,0xc2a893,tube)
   B(u,.533,.039,1.064,.831,1.048,0xb9a797,mineral)
   B(u,.977,.019,.818,.092,.818,0xbda890,tube)
  }
  if(j>1){
   const yogurt=j===2
   x=yogurt?14.43:20.754
   for(const [lo,hi] of [[a+.39,x-1.708],[x+1.708,b-.39]]){
    if(hi<=lo)continue
    P((lo+hi)*.5,1.811,-.416,hi-lo,3.25,shutter)
    B((lo+hi)*.5,.208,-.312,hi-lo,.134,.221,steel)
   }
   for(let k of [-1,1])B(x+1.71*k,1.79,-.287,.066,3.27,.184,0xbca997,brushed)
   B(x,3.31,.157,3.52,.506,.244,coal)
   label(x,3.318,.286,3.407,.49,yogurt?'#3c3028':'#807b72','#fff9e4',yogurt?'MORE YOGURT':'BELIEVE','Helvetica',.571)
   for(let z of [-.648,-1.941])lights(a+.79,b-.5,3.24,z,.957)
   if(yogurt){
    B(x,2.142,-2.798,3.801,1.186,.035,0x877646)
    for(let k=-1;k<2;k++){B(x+k*1.131,2.19,-2.689,1.027,.684,.063,0x9baea6);B(x+k*1.131,2.156,-2.644,.614,.093,.031,ivory)}
    B(x,.728,-1.457,3.614,1.135,.885,0xd8c488)
    B(x,1.324,-1.446,3.362,.059,.954,0xefdfc0)
    for(let k=0;k<13;k++)B(x-1.421+k*.221,1.429,-1.289,.067,.152,.057,k%2?0xefdfbe:0xa56c48,tube)
    light(x,.944,-.958,0xffde79,.089)
    label(x,.846,-.981,2.032,.48,'#af894d','#fff7bc','MORE YOGURT','Helvetica',.412)
   }else{
    for(let k of [-1,1]){
     B(x+k*.81,2.159,-1.45,1.443,.047,.077,0xbcaf97)
     for(let j=0;j<8;j++){
      let xx=x+k*.81-.59+.166*j
      const colour=[0xceb89e,0x706675,0xcaa0a6,0x494048,0xd7c8af][(j+(k+1)*2)%5]
      B(xx,1.626,-1.449,.127,.906,.435,colour,mineral)
      B(xx,2.095,-1.447,.032,.154,.027,ivory)
     }
    }
    P(x,1.583,-.174,3.416,2.58,glass)
   }
   pool(x,1.81,6.595,6.82,yogurt?0xb88531:0x6b5955)
  }else{
   P(x,1.794,-.416,b-a-.4,3.18,shutter)
   B(x,.209,-.34,4.132,.115,.242,steel)
   B(x,3.129,-.207,4.342,.351,.316,coal)
  }
  shadow(x,.502,5.361,1.04)
 }
 B(12.159,6.177,-.022,25.189,3.319,.222,0x9e8882,mineral)
 for(let j=0;j<3;j++)B(6.221,4.946+j*1.146,.114,13.409,1.111,.078,j===1?0xadaeb5:0xbb9794,mineral)
 for(let j=0;j<4;j++){
  B(14.644+j*2.823,6.61,.119,1.737,2.026,.152,0x161921)
  B(14.644+j*2.823,5.189,.135,1.986,.749,.153,0x989896)
  B(13.51+j*2.823,6.142,.202,.047,3.197,.05,steel)
 }
 const lease=tex(1024,1536,(g,w,h)=>{
  let a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#627a3e');a.addColorStop(.478,'#bec68b');a.addColorStop(1,'#d0aa89')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  g.textAlign='center';g.fillStyle='#713e2c';g.font='bold 258px "Songti TC"'
  for(let [j,t] of [...'黃金廣場'].entries())g.fillText(t,512,325+296*j)
  g.font='bold 92px Georgia';g.fillText('THE GOLDMARK',512,1423,904)
 })
 const rent=tex(1024,1536,(g,w,h)=>{
  let a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#485e36');a.addColorStop(.75,'#c7cb92');a.addColorStop(1,'#b68968')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  g.textAlign='center';g.fillStyle='#f5df95';g.font='bold 117px "Songti TC"';g.fillText('黃 金 廣 場',512,189)
  g.font='bold 65px Georgia';g.fillText('THE GOLDMARK',512,290)
  g.fillStyle='#a76039';g.font='bold 690px "Songti TC"';g.fillText('租',512,981)
  g.font='bold 126px Georgia';g.fillText('FOR LEASE',512,1266,934)
 })
 for(let j=0;j<5;j++){
  let x=2.4+4.901*j
  B(x,11.299,.104,4.907,7.108,.327,0x57545a,brushed)
  B(x,11.297,.288,4.786,6.962,.089,0x968e88,mineral)
  if(j===0||j===4)P(x,11.3,.365,4.769,6.933,j===0?rent:lease)
  B(x,9.326,.385,5.792,7.69,1,0x6e593e,glow)
 }
 for(let j=0;j<20;j++){
  let x=.41+j*1.231
  B(x,7.913,.844,.064,.085,1.235,steel,brushed)
  B(x,8.128,1.409,.297,.336,.212,0x474847,cube,-.46)
  light(x,8.19,1.301,0xffe4b1,.068)
  B(x,8.609,.428,2.151,3.436,1,0x715839,glow)
 }
 for(let y=15.114;y<27;y+=3.08){
  B(12.81,y,-.036,21.252,.062,.116,0x92979c)
  for(let i=0;i<8;i++)B(3.031+i*2.758,y+1.515,-.018,.058,3.095,.162,0xa9a6a7)
 }
 // Small service hydrant and patterned recessed cladding at the shop edge.
 B(7.933,.519,2.086,.162,.711,.153,0xa73220,tube)
 B(7.933,.94,2.086,.197,.151,.179,0x9f2e20,ball)
 B(7.933,.837,2.086,.552,.149,.144,0xa0311f)
 for(let h of [.211,.359,.727,.853])B(7.933,h,2.086,.197,.043,.198,h===.359?0xb5a698:0x6f241c,tube)
 for(let x of [7.653,8.213])B(x,.843,2.087,.045,.199,.197,0x7f271b)
 shadow(7.933,2.086,1.62,1.212)
 // Projected lane arrow and post in the same 2024 photograph.
 for(let x of [15.17,15.584]){
   B(x,1.728,1.937,.044,3.17,.044,0x878782,tube)
   B(x,.234,1.937,.119,.178,.119,0x454448,tube)
   shadow(x,1.937,.68,.43)
 }
 const arrowBoard=tex(256,428,g=>{
  g.fillStyle='#d9d8ce';g.fillRect(0,0,256,428)
  g.fillStyle='#124782';g.fillRect(7,7,242,414)
  g.fillStyle='#f9f8e8';g.fillRect(119,130,18,164)
  g.beginPath();g.moveTo(128,46);g.lineTo(180,159);g.lineTo(128,141);g.lineTo(76,159);g.closePath();g.fill()
  for(let i=0;i<7;i++)g.fillRect(21,47+i*51,8,23)
 })
 B(15.378,2.852,1.948,.773,1.238,.078,0x8a8985)
 P(15.378,2.852,1.992,.741,1.211,arrowBoard)
 // Chamfer and storefront on the Jardine’s side.
 axis(1369.17,-371.65,1360.15,-378.28)
 B(5.51,7.407,.024,11.15,14.801,.159,0x5e5050,mineral)
 B(5.64,11.299,.175,10.68,7.233,.181,0x352e31)
 P(3.22,11.33,.292,3.771,6.982,lease)
 for(let k=0;k<18;k++)B(5.33+k*.322,11.348,.217,.049,6.935,.139,0x62515b)
 for(let j=0;j<10;j++)light(j+1,14.66,.407,ivory,.071)
 for(let i=0;i<4;i++){
  B(1.43+i*2.68,1.71,.121,2.519,2.884,.035,0x584c47)
  P(1.43+i*2.68,1.73,.235,2.552,2.923,glass)
 }
 // Curved return of the office tower.
 axis(1360.15,-378.28,1359.09,-381.35)
 B(1.61,7.615,0,3.293,14.424,.156,0x81777b,mineral)
 P(1.612,11.306,.114,3.187,6.961,lease)
 for(let i=0;i<8;i++){
  B(.239+i*.407,23.168,.09,.398,16.104,.202,0x234158,brushed)
  B(.071+i*.407,23.168,.206,.034,16.151,.071,steel)
 }
 // Easternmost return of the bank at Lee Garden Road. Keep the photographed bank name.
 axis(1232.67,-373.56,1215.21,-366.49)
 for(let x of [1.46,4.862,8.14,12.13,16.43])shadow(x,.329,3.77,1.047)
 // 488 Hennessy Road. Shop divisions mapped from 11-SW-10D atlas 0.
 // The lowest breakpoint follows the beveled wall between y=0 and y=3.41.
 axis(1215.21,-366.49,1202.40,-361.48)
 {
  const span=13.756
  const panelWidth=[0,2.466,7.174,10.824,13.756]
  const onyx=0x1e1d1d,nickel=0xb5afa4
  B(span/2,5.516,-.064,span+.057,4.428,.346,0x292729,mineral)
  for(let k=0;k<17;k++){
   B(.411+k*.807,6.525,.127,.795,2.127,.078,0x383839,brushed)
   B(.018+k*.807,6.524,.175,.028,2.128,.026,0x19191c)
  }
  B(span/2,4.387,.161,span+.015,1.962,.215,0xcac3ac,mineral)
  B(span/2,5.452,.198,span+.024,.113,.396,0x9e8c71,brushed)
  B(span/2,3.412,.193,span+.024,.112,.247,0x695b43,brushed)
  for(let j=1;j<=12;j++)B(j*span/13,4.425,.273,.011,1.826,.008,0x837861)
  const text=tex(3072,384,(g,w,h)=>{
   g.textBaseline='middle';g.textAlign='center'
   function raised(str,x,y,size,font,color,limit){
    g.font=font.replace('@',size);g.fillStyle='#493922';g.shadowColor='#251b13';g.shadowBlur=10
    g.fillText(str,x+5,y+7,limit);g.shadowBlur=0;g.fillStyle=color;g.fillText(str,x,y,limit)
   }
   const a=g.createLinearGradient(0,101,0,254)
   a.addColorStop(0,'#e6be6c');a.addColorStop(.39,'#fff2b6');a.addColorStop(.65,'#8f6329');a.addColorStop(1,'#e1b45a')
   raised('Oriental',433,202,127,'italic @px "Snell Roundhand",Georgia',a,407)
   ;[...'東方表行'].forEach((c,i)=>raised(c,838+i*247,201,150,'bold @px "Songti TC",serif',a,191))
   raised('Oriental Watch Company',2227,214,76,'bold @px Georgia','#c6ae6f',992)
  })
  P(span/2,4.358,.289,span-.144,1.706,basic({map:text,alphaTest:.32}))
  for(let i=0;i<9;i++){
   const x=.716+i*1.504
   B(x,5.311,.39,.169,.065,.151,0x624d2f,brushed)
   B(x,4.558,.307,2.34,2.1,1,0x59421f,glow)
  }
  const labels=[
   ['TUDOR','#19161b','#fff6da','Georgia',.423],
   ['IWC','#51453a','#fff8de','Georgia',.532],
   ['Grand Seiko','#0e2135','#f7f2eb','Georgia',.358],
   ['PIAGET','#433729','#ffeccc','Georgia',.473]
  ]
  function dial(dark){
   return basic({map:tex(256,256,g=>{
    g.translate(128,128)
    g.fillStyle=dark?'#292a30':'#fff6df';g.beginPath();g.arc(0,0,127,0,Math.PI*2);g.fill()
    g.strokeStyle=dark?'#e1cf94':'#353644';g.lineWidth=6
    for(let i=0;i<12;i++){
     g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,-108);g.lineTo(0,-94);g.stroke()
    }
    g.lineWidth=9;g.beginPath();g.moveTo(-62,-39);g.lineTo(0,0);g.lineTo(67,-58);g.stroke()
    g.fillStyle='#bd4833';g.fillRect(-2,0,4,87)
   }),alphaTest:.43})
  }
  const faces=[dial(true),dial(false)]
  function watch(X,Y,Z,size,tone){
   const c=tone?0xc69a5b:0xc3c2b9
   B(X,Y,Z,.6*size,2.346*size,.156*size,tone?0x70401e:0x535259,brushed)
   for(let j=0;j<6;j++)B(X,Y+(j<3?-1:1)*(.65+.19*(j%3))*size,Z+.081*size,.611*size,.035*size,.033*size,c)
   B(X,Y,Z+.129*size,.62*size,.177*size,.617*size,c,tube,Math.PI/2)
   B(X+.621*size,Y,Z+.192*size,.147*size,.135*size,.142*size,c)
   P(X,Y,Z+.227*size,1.049*size,1.049*size,faces[tone])
  }
  function casework(x,w,style){
   const bright=style>1
   B(x,.617,-.689,w,.902,.987,bright?0x876848:0x3a302c,mineral)
   B(x,1.088,-.681,w+.017,.081,1.03,nickel,brushed)
   B(x,1.141,-.689,w-.066,.042,.949,bright?0xffecbc:0xc8b391)
   B(x,1.551,-.188,w,.033,.032,0xcdbf9e,brushed)
   for(let j=0;j<2;j++){
    const n=Math.max(2,Math.floor(w/.288))
    for(let i=0;i<n;i++){
     const X=x+(i-(n-1)*.5)*(w-.16)/n,H=1.193+.17*j,Z=-.425-j*.36
     B(X,H,Z,.177,.053,.199,bright?0xede0cb:0x201f21)
     B(X,H+.109,Z,.114,.168,.119,bright?0xc1a87d:0x66574e)
     watch(X,H+.135,Z+.07,.082,(i+j+style)%2)
    }
   }
   B(x,1.27,-.122,w,1.06,1,0x886332,glow)
   for(let i of [-1,1]){
    B(x+i*(w/2-.031),1.345,-.181,.024,.422,.029,nickel)
    light(x+i*w*.288,2.479,-.652,ivory,.036)
   }
  }
  for(let j=0;j<4;j++){
   const a=panelWidth[j],b=panelWidth[j+1],w=b-a,x=(a+b)*.5
   const [name,bg,fg,font,size]=labels[j],depth=[1.31,2.79,2.08,1.794][j]
   room(a,b,.184,2.691,depth,[0x252327,0x39281d,0x817868,0xb19366][j])
   B(x,3.008,.061,w,.728,.233,0x252124)
   label(x,3.012,.189,w-.037,.653,bg,fg,name,font,size)
   if(!j){
    for(let k of [-1,1])B(x+k*.856,3.006,.212,.141,.171,.032,0xba1325)
    B(x,2.693,.188,w,.027,.046,0x9c2727)
    B(x,1.783,-1.204,1.052,.081,.028,0xb71b24)
    casework(x,w-.227,j)
   }
   if(j===1){
    label(x,2.813,.204,1.475,.081,bg,fg,'S C H A F F H A U S E N',font,.661)
    for(let u of [-1,1]){
     B(x+u*1.694,1.392,-.763,1.05,2.524,1.416,0x433d36,mineral)
     B(x+u*1.694,1.435,-.037,.924,2.238,.056,u>0?0xc5c3bf:0x596771)
     watch(x+u*1.694,1.47,.017,.514,u>0?0:1)
     B(x+u*1.694,1.899,.156,.981,1.441,1,0x86623e,glow)
    }
    casework(x-.639,1.084,j)
    B(x+.706,.256,-.64,.915,.104,1.282,0x938473)
    B(x,1.63,-2.71,2.274,1.875,.082,0x211c1b)
    label(x,1.978,-2.656,1.378,.498,'#241d1c','#e5dfcf','IWC',font,.532)
    for(let i=-1;i<=1;i++)B(x+i*.762,.962,-2.461,.554,.112,.433,0xb08a5f)
   }
   if(j===2){
    label(x,3.193,.202,.685,.169,bg,fg,'GS',font,.794)
    casework(x-.477,w-.977,j)
    B(x+1.348,1.49,-.52,.805,2.323,.863,0x97886c,mineral)
    B(x+1.348,1.501,-.062,.729,2.158,.023,0x384858)
    watch(x+1.348,1.513,-.043,.433,1)
    for(let h=0;h<5;h++)B(x-.53,1.387+h*.231,-1.976,2.361,.087,.087,0x9b9074)
   }
   if(j===3){
    for(let u of [-1,1]){
     let X=x+u*.569
     B(X,1.441,-.554,1.021,2.243,.201,0x99744a,brushed)
     B(X,1.611,-.437,.897,1.591,.034,0x252125)
     B(X,1.313,-.334,.658,.091,.228,0xeecf9e)
     watch(X,1.686,-.361,.28,u>0?1:0)
     light(X,2.345,-.313,ivory,.052)
    }
   }
   for(let i=0;i<4;i++)light(a+(i+.5)*w/4,2.615,-.154,ivory,.033)
   for(let k=1;k<3;k++)B(a+w*k/3,1.44,.117,.023,2.449,.051,0x776c63,brushed)
   P(x,1.407,.162,w-.136,2.36,glass)
   pool(x,.984,w+1.39,3.538,j<2?0x654928:0x71573e)
   shadow(x,.178,w,.698)
  }
 }
 // Side-street wall returns. The axes are plan breaks from the Lands mesh.
 // Keep entrances and recesses behind the pavement, reserving the kerbs for the road layer.
 function returnWall(a,b,n,style,levels=2){
  axis(...a,...b)
  const len=Math.hypot(a[0]-b[0],a[1]-b[1]),step=len/n
  const palette=[0x585352,0x615855,0x55565c,0x797371,0x79645c]
  B(len*.5,2.171,.044,len,4.312,.167,0x443d3d,mineral)
  for(let i=0;i<n;i++){
   const x=(i+.5)*step,open=i%3!==1
   B(x,1.678,.163,step-.198,3.09,.13,open?0x352c28:0x534e4c)
   if(open){
    B(x,1.823,.249,step-.476,2.477,.043,style===1?0x57483e:0x343337)
    B(x,2.684,.283,step-.491,.539,.072,style===1?0xbda98c:0x635952)
    for(let k of [-.27,0,.27]){
     const X=x+k*step
     B(X,1.35,.307,step*.216,.966,.042,i%2?0x6c685e:0x917863)
     B(X,1.528,.348,step*.127,.143,.057,0xafa084)
     B(X+.117*step,1.619,.431,.046,2.831,.081,0x626270,brushed)
    }
    P(x,1.582,.476,step-.35,2.778,glass)
   }else P(x,1.68,.235,step-.19,2.994,shutter)
   B(x,3.584,.262,step-.038,.659,.405,palette[(i*3+style)%5],brushed)
   B(x,3.919,.461,step,.103,.718,0x453e40)
   B(x,3.264,.459,step*.682,.043,.068,open?0xffe9bf:0x88785e)
   B(x-step*.5,1.713,.372,.221,3.398,.441,0x8b8079,mineral)
   if(open){
    light(x,3.826,.713,0xffd8a1,.05)
    pool(x,.926,step*1.4,3.58,0x935d37)
   }
   shadow(x,.501,step*1.33,1.617)
   for(let j=0;j<levels;j++){
    const y=5.613+j*3.173,lit=rand()>.72
    B(x,y,.079,step,3.175,.155,palette[style],mineral)
    B(x,y+.01,.16,step-.52,2.082,.114,lit?0xb79061:0x212932)
    for(let f of [-1,0,1])B(x+f*(step-.51)*.311,y,.278,.051,2.116,.061,steel)
    B(x,y+.446,.27,step-.492,.074,.082,0x675f58)
    B(x,y-1.073,.203,step-.308,.105,.345,0x868581)
    if(style===0&&rand()<.62){
     B(x+.381,y-.92,.38,.722,.544,.522,0x887e74)
     for(let k=0;k<9;k++)B(x+.164+k*.052,y-.902,.657,.032,.382,.045,0x363536)
    }
   }
  }
 }
 // Lee Garden Road. Two narrow blocks are registered to the same angled street.
 returnWall([1249.17,-333.62],[1242.02,-351.19],5,0,4)
 returnWall([1256.21,-315.89],[1249.05,-333.50],5,0,4)
 // The old atlas contained figures on this bank corner. Enclose the return in stone.
 axis(1236.63,-363.82,1232.67,-373.56)
 // Jardine’s Bazaar and Jardine’s Crescent branch around the HSBC corner.
 // Storefront faces northeast. Local direction is reversed below.
 returnWall([1398.88,-354.04],[1377.91,-368.31],7,1,4)
 B(22.711,4.33,.44,5.39,1.019,.243,0x312d2e)
 label(22.712,4.323,.577,4.96,.859,'#312d2e','#efe8d6','HSBC    滙豐','Helvetica',.724)
 for(let j of [0,1,2]){
  let x=19.826+j*1.136
  B(x,1.169,.586,.906,1.89,.374,0x434343)
  B(x,1.784,.795,.872,.37,.049,0xaf2826)
  B(x,1.283,.819,.498,.409,.044,0x789aaf)
  B(x,.935,.859,.547,.046,.154,steel)
 }
 returnWall([1377.91,-368.31],[1358.69,-340.05],8,2,4)
 // The diagonally sliced side facing the Jardine’s Bazaar bank.

 returnWall([1385.93,-377.62],[1412.72,-359.61],7,2,3)
 returnWall([1387.49,-382.15],[1385.93,-377.62],1,4,1)
 // Additional joint details at the Goldmark entry.
 axis(1334.5,-380.29,1327.28,-379.72)
 for(let j=0;j<4;j++){
  const x=.736+1.439*j
  B(x,1.84,.153,1.41,3.65,.095,0x24262b)
  B(x,1.862,.237,1.266,2.91,.085,0x433529)
  B(x,2.866,.292,.954,.279,.026,0xd5b58d)
  B(x,1.811,.384,.04,3.039,.036,0xb5aca0)
  P(x,1.822,.431,1.312,3.121,glass)
  B(x,2.488,.477,1.64,3.698,1,0x704420,glow)
 }
 // Recessed side bay on the Goldmark chamfer. Anonymous artwork follows
 // the lit white band in photo 875 rather than assigning a current tenant.
 axis(1366.48,-374.29,1360.18,-378.51)
 B(3.811,1.549,.021,7.633,3.057,.128,0x312e2b)
 B(3.811,3.017,.237,7.617,.746,.406,0xbcb2a7,brushed)
 const band=tex(1024,138,(g,w,h)=>{
  g.fillStyle='#e2e9df';g.fillRect(0,0,w,h)
  for(let i=0;i<5;i++){
   g.fillStyle=['#709799','#789bb0','#b2ac77'][i%3];g.beginPath();g.arc(114+192*i,69,35,0,6.283);g.fill()
   g.fillStyle='#d9e7dc';g.fillRect(88+192*i,61,49,12)
  }
  g.fillStyle='#819a94';g.fillRect(0,126,1024,12)
 })
 P(3.811,3.033,.456,7.431,.656,band)
 for(let i=0;i<6;i++){
  let x=.625+i*1.276
  B(x,1.436,.122,1.218,2.371,.071,i<2?0x53696a:0x7c6e56)
  for(let j=0;j<4;j++){
   B(x,.656+j*.429,.223,1.2,.056,.178,0xceb997)
   for(let k=0;k<7;k++)B(x-.51+k*.166,.822+j*.429,.203,.132,.233,.097,[0xa59868,0xb1c0b4,0x80745a,0x664c49][Math.floor(rand()*4)])
  }
  B(x-.623,1.483,.349,.057,2.447,.063,steel,brushed)
  B(x,2.562,.329,.994,.051,.079,0xfff7e8)
  light(x,2.577,.39,0xfff0cc,.054)
  P(x,1.39,.36,1.157,2.478,glass)
 }
 pool(3.715,1.17,8.361,4.877,0x806949)
 axis(1368.28,-375.09,1361.6,-379.49)
 B(3.983,5.758,.13,8.26,4.733,.281,0x9b8780,mineral)
 B(3.983,5.782,.327,7.967,.986,.156,0x828084,brushed)
 B(4,11.213,.116,8.123,6.922,.17,0x453d42,mineral)
 P(5.841,11.23,.234,3.76,6.835,lease)
 for(let i=0;i<10;i++){
  B(.23+i*.817,7.803,.633,.043,.062,1.02,steel)
  B(.23+i*.817,8.1,1.094,.231,.288,.157,0x544f51,cube,-.34)
  light(.23+i*.817,8.12,1,0xf8dcad,.063)
  B(.23+i*.817,8.866,.297,1.694,3.541,1,0x53392c,glow)
 }
 // Return over the junction, with stepped polished stone and glazing.
 axis(1368.27,-375.1,1369.16,-371.65)
 B(1.74,6.258,.026,3.62,12.43,.122,0x484449,brushed)
 for(let j=0;j<7;j++)B(.218+j*.493,1.72,.119,.427,2.829,.119,0x625c5a)
 for(let b of sets){
  const o=new T.InstancedMesh(b.g,b.mat,b.items.length)
  b.items.forEach(([m,color],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,color)})
  group.add(o)
 }
 return group
}
