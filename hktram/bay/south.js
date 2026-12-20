// Hennessy Road. Coordinates use the mapped station to keep eroded shop lines and setback changes.
import {west} from './alignment.js'
import {path} from './road.js'
import {shopGlass,shopFinish} from '../east.js'
const limits=[
 ['B36858156490',1249.62,1266.07,17.94,7.51],
 ['B36810156300',1192,1219.38,14,5.16],
 ['B36797156210',1187.38,1192.1,14.1,3.25],
 ['B36792156210',1182.61,1187.41,14.27,3.21],
 ['B36789156180',1178.42,1182.62,14.25,3.08],
 ['B36779156110',1164.87,1178.45,14.71,5.465],
 ['B36761156100',1147.87,1164.95,14.72,4.43],
 ['B36748156070',1134.48,1147.96,15,4.25]
]
export function maskCanalSouth(T,g,id){
 const f=limits.find(a=>id.startsWith(a[0]));if(!f||!g.index)return
 const [,a,b,l,h]=f,A=path(a,0,west),B=path(b,0,west)
 const dist=Math.hypot(B[0]-A[0],B[1]-A[1]),u=(B[0]-A[0])/dist,v=(B[1]-A[1])/dist
 const attr=g.getAttribute('position'),i=g.index.array,k=[]
 for(let j=0;j<i.length;j+=3){
  const t=[i[j],i[j+1],i[j+2]]
  let front=t.every(n=>{
   const x=attr.getX(n)-A[0],z=attr.getZ(n)-A[1],b=x*u+z*v,w=z*u-x*v
   return b>-.38&&b<dist+.38&&w>l-1.76&&w<l+2.79&&attr.getY(n)<h+.31
  })
  if(!front)k.push(...t)
 }
 if(k.length&&k.length<i.length)g.setIndex(k)
}
export function buildCanalSouth(T,site){
 const root=new T.Group();root.name='Hennessy Road · Canal east approach';site.add(root)
 let seed=5441
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const geom=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,10),C=new T.Color(),P=[],I=[],K=[]
 const glass=shopGlass(T),gold=0xdcb269,steel=0x595553,ink=0x221f24,ivory=0xe7dcc6,bulb=0xffedc2
 const v=(s,l,y)=>{const p=path(s,l,west);return new T.Vector3(p[0],y,p[1])}
 const vec=s=>v(s+.1,0,0).sub(v(s-.1,0,0)).normalize()
 function B(s,y,l,w,h,d,col,m=.45,g=geom){
  const a=P.length/3,p=g.attributes.position,n=g.attributes.normal
  C.set(col)
  const loc=v(s,l,0),u=vec(s)
  for(let j=0;j<p.count;j++){
   const x=w*p.getX(j),z=d*p.getZ(j),H=p.getY(j)
   P.push(loc.x+x*u.x-z*u.z,y+h*H,loc.z+x*u.z+z*u.x)
   const f=(.731+.143*n.getY(j)+.124*n.getX(j)-.196*n.getZ(j))*(1+m*H)
   K.push(C.r*f,C.g*f,C.b*f)
  }
  for(let j of g.index.array)I.push(a+j)
 }
 function surface(w,h,fn,opt={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshBasicMaterial({map,...opt})
 }
 function panel(s,y,l,w,h,mat,flat=false,side=0){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),mat),u=vec(s)
  o.position.copy(v(s,l,y))
  o.rotation.set(flat?-Math.PI/2:0,-Math.atan2(u.z,u.x)+(flat?0:Math.PI)+side,0,'YXZ')
  root.add(o)
 }
 const spill=surface(96,96,c=>{
  const g=c.createRadialGradient(48,48,0,48,48,48)
  for(let [p,a] of [[0,1],[.26,.59],[.6,.13],[1,0]])g.addColorStop(p,'rgba(255,220,168,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,96,96)
 },{transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.24})
 const ao=spill.clone();ao.blending=T.NormalBlending;ao.opacity=.90;ao.color.setHex(0x090810)
 function sign(s,y,l,w,h,bg,fg,title,sub='',size=.57){
  B(s,y,l+.084,w+.036,h+.054,.15,steel)
  const tex=surface(Math.min(1536,Math.max(384,Math.round(160*w/h))),160,(c,W,H)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   const shine=c.createLinearGradient(0,0,0,H)
   shine.addColorStop(0,'#00000042');shine.addColorStop(.31,'#ffffff0a');shine.addColorStop(1,'#00000029')
   c.fillStyle=shine;c.fillRect(0,0,W,H)
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
   c.shadowColor=fg;c.shadowBlur=3
   c.font='bold '+Math.floor(sub?64:H*size)+'px "PingFang HK", Helvetica';c.fillText(title,W/2,sub?52:84,W*.904)
   if(sub){c.font='bold 31px Helvetica';c.fillText(sub,W/2,120,W*.84)}
  })
  panel(s,y,l<0?l+.22:l,w,h,tex,false,l<0?Math.PI:0)
 }
 function shutter(s,y,l,w,h){
  B(s,y,l,w,h,.08,0x332f30)
  const m=Math.ceil(h/.079)
  for(let k=0;k<m;k++)B(s,y-h*.5+(k+.5)*h/m,l-.082,w,.041,.079,0x817971,1.12)
  for(let i of [-1,1])B(s+i*(w/2-.02),y,l-.14,.072,h,.136,0x514e4e)
 }
 function sofa(s,l,tint,y=.21){
  B(s,y+.115,l,2.26,.236,.877,0x493d36)
  B(s,y+.479,l+.329,2.26,.737,.25,tint)
  for(let k of [-1,1]){
   B(s+k*.533,y+.319,l-.067,1.043,.202,.696,tint,.65)
   B(s+k*.534,y+.637,l+.177,1.042,.507,.214,tint)
   B(s+k*1.085,y+.349,l,.184,.553,.96,tint)
   B(s+k*.99,y+.075,l-.358,.071,.15,.086,steel)
  }
 }
 function display(s,l,a,n=7){
  for(let j=0;j<4;j++){
   const y=.45+j*.473
   B(s,y,l,a,.061,.435,0x967354)
   B(s,y-.043,l-.178,a,.026,.076,bulb)
   for(let i=0;i<n;i++){
    if(random()<.128)continue
    const h=.162+random()*.231,x=s+(i-(n-1)/2)*a/n
    B(x,y+.036+h/2,l,a/n*.67,h,.234,[0x47322c,0xc2b1a1,0xb34d36,0x896b58,0x455249,0xe5ae68][Math.floor(random()*6)])
    B(x,y+.043+h*.65,l-.126,a/n*.516,.059,.012,ivory)
   }
  }
 }
 // 4 May 2024 reference plate 624. The foil emblem, ivory panel and red surround
 // have separate depths. Existing doorway and structural jamb positions are retained.
 function streetFront(x,r,h,l,w,bank){
  const width=w-.154,height=h-r-.076,y=(h+r)/2
  B(x,y,l-.119,width,height,.213,bank?0x6b1323:0x8f806f)
  const face=surface(bank?1024:768,294,(g,W,H)=>{
   g.scale(W/1000,H/300)
   g.fillStyle=bank?'#83112b':'#c5b7a6';g.fillRect(0,0,1000,300)
   if(bank){
    g.shadowBlur=9;g.shadowOffsetY=4;g.shadowColor='#210f0e94'
    g.fillStyle='#e0d5bc';g.beginPath();g.roundRect(77,10,843,280,139);g.fill()
    g.shadowBlur=3;g.shadowOffsetY=2
    g.save();g.translate(202,61);g.scale(.88,1)
    for(let n=0;n<2;n++){
     g.fillStyle='#ac2026';g.strokeStyle='#63534e';g.lineWidth=4
     g.beginPath();g.roundRect(0,102*n,181,73,35);g.fill();g.stroke()
    }
    g.strokeStyle='#ded0ac';g.lineCap='butt';g.lineWidth=19;g.beginPath();g.moveTo(90,21);g.lineTo(90,93)
    g.lineTo(38,156);g.moveTo(90,93);g.lineTo(143,156);g.stroke()
    g.restore()
    g.fillStyle='#2c2221';g.textAlign='center';g.textBaseline='middle'
    g.font='700 91px "Songti TC",serif';g.fillText('大 新 銀 行',584,107,414)
    g.font='bold 71px "Times New Roman",serif';g.fillText('Dᴀʜ Sɪɴɢ Bᴀɴᴋ',587,201,414)
   }else{
    g.textBaseline='alphabetic'
    g.fillStyle='#524b46';g.font='152px "Helvetica Neue",sans-serif';g.fillText('my',265,196,182)
    g.fillStyle='#a45021';g.fillText('ıcon',452,196,304)
    g.beginPath();g.ellipse(471,65,17,20,0,0,Math.PI*2);g.fill()
    g.fillStyle='#493f38';g.font='600 46px Helvetica,sans-serif';g.fillText('S P A C E',475,245,272)
   }
   const light=g.createLinearGradient(0,0,0,300)
   for(let [t,c]of [[0,'#2d1b176a'],[.24,'#fff7d30d'],[.8,'#67401b11'],[1,'#291e214d']])light.addColorStop(t,c)
   g.fillStyle=light;g.fillRect(0,0,1000,300)
  })
  panel(x,y,l-.239,width-.024,height-.023,face)
  for(let H of [r-.033,h-.074])B(x,H,l-.145,w,.074,.391,0x433933)
  if(!bank){
   for(let q of [-1,0,1]){
    B(x+1.434*q,h-.112,l-.431,.211,.209,.413,0x252526)
    B(x+1.434*q,h-.218,l-.404,.147,.021,.178,0xbba680)
   }
   shutter(x+.86,1.725,l+.313,2.612,2.973)
   B(x-.832,1.692,l+.31,.651,2.98,.17,0x7d7166)
   B(x-.853,1.731,l+.187,.492,1.287,.12,0x242830)
   B(x-.853,1.068,l+.119,.441,.054,.136,0xa19680)
   for(let j=0;j<4;j++)B(x-1.65,.236+.147*j,l+.3+j*.3,.894,.156,.318,0x63594f)
   B(x-1.665,1.74,l+1.781,.902,2.69,.133,0x17191b)
   B(x-1.23,1.731,l+.923,.092,2.98,1.66,0x393132)
  }else{
   // Clear entry through the middle into a lit, timber-lined lobby.
   for(let i=0;i<2;i++){
    const q=x+(i?1:-1)*2.325
    B(q,1.599,l+.61,1.318,2.86,.209,0x936e4b)
    B(q,1.767,l+.49,1.23,1.842,.044,i?0xb28a68:0xc2a389)
    B(q,2.719,l+.428,1.156,.061,.174,0xf6deac)
    for(let k=0;k<6;k++)B(q,1.973-k*.128,l+.448,1.02-(k%3)*.189,.049,.018,k<2?0x942c21:0x947963)
    B(q,1.219,l+.438,.842,.194,.022,0xa25c41)
    for(let k of [-1,1])B(q+.643*k,1.65,l+.453,.056,2.71,.132,0x725743)
   }
   for(let j=0;j<16;j++)B(x-.084,.412+j*.166,l+1.916,1.41,.089,.103,j%2?0x875835:0x765033)
   B(x,3.034,l+.501,w-.36,.113,.674,0x9b805f)
   for(let j of [-1,1])B(x+1.019*j,1.663,l+.102,.063,2.92,.138,0xb09875)
  }
 }

 function bay(a,b,l,h,title,bg,fg,kind){
  const x=(a+b)/2,w=b-a,r=Math.min(3.26,h-.781),depth=Math.min(5.07,w*.35+2.7)
  B(x,.176,l+depth*.5,w,.051,depth+.034,0x887668)
  B(x,r-.033,l+depth*.5,w,.079,depth+.1,0x857e6f)
  B(x,(r+h)/2,l+.12,w,h-r,.236,bg)
  B(x,r*.5,l+depth,w,r,.28,kind==='bank'?0xb5a38d:0x584638,1.09)
  for(const k of [a+.049,b-.049]){
   B(k,h/2,l+depth*.5,.12,h,depth+.29,0x75675a)
   B(k,h/2,l-.069,.134,h,.194,0x393637)
   panel(k,.165,l-.08,1.65,2.643,ao,true)
  }
  if(a===1212.62||a===1208.08){streetFront(x,r,h,l,w,kind==="bank");if(kind==="shut")return}
  else if(title)sign(x,(r+h)/2,l-.203,w-.177,h-r-.08,bg,fg,title)
  if(kind==='shut'){shutter(x,.095+r/2,l+.23,w-.149,r-.194);return}
  for(let t=a+.58;t<b-.18;t+=1.234){
   B(t,r-.113,l+.41,.154,.057,.152,bulb)
   B(t,r-.099,l+2.326,.103,.069,1.411,bulb)
  }
  panel(x,.167,l-.507,w*1.48,4.763,spill,true)
  if(kind==='entry'&&a===1169.378){
   B(x,1.623,l+1.432,w-.174,2.95,.084,0x473f39)
   B(x,1.683,l+.41,w-.317,1.165,.145,0x836f58)
   for(let i=0;i<6;i++)B(x,1.251+i*.171,l+.327,w*.56,.063,.013,0xc2b699)
   for(let i of [-1,1])B(x+i*.151,1.52,l-.14,.037,.772,.054,0xcfb094)
   panel(x,1.636,l-.07,w-.202,2.927,glass)
   return
  }
  if(kind==='entry'&&a===1206.01){shutter(x,1.671,l+.331,w-.119,3.04);return}
  if(kind==='entry'){
   for(let n=0;n<5;n++)B(x,.227+n*.159,l+n*.335+.139,w-.21,.161,.349,0x817160)
   for(let k of [-1,1]){
    B(x+k*(w/2-.147),1.376,l+1.945,.062,1.518,1.928,0x342a20)
    for(let j=0;j<7;j++)B(x+k*(w/2-.184),1.834-j*.152,l+1.96,.031,.097,1.616,0xab9c7c)
   }
   B(x,1.779,l+depth-.19,w-.52,2,.09,0x261f1c)
   return
  }
  const count=Math.max(2,Math.ceil(w/1.78))
  for(let i=0;i<count;i++){
   B(a+i*w/count+.063,r/2+.064,l-.013,.044,r-.07,.085,steel)
   B(a+(i+.5)*w/count,.261,l-.012,w/count-.043,.134,.046,steel)
  }
  for(let k of [-1,1])B(x+.151*k,1.388,l-.085,.028,.708,.036,0xbeb5aa)
  panel(x,r*.5+.083,l-.055,w-.122,r-.16,glass)
  if(kind==='dental'){
   B(x,1.741,l+.21,w-.141,2.94,.15,0x384345)
   B(x+.751,1.598,l+.088,1.365,2.763,.077,0x4e5c59)
   B(x+.251,1.481,l+.035,.061,.695,.034,steel)
   B(x-.867,1.578,l+.041,.802,1.132,.069,0xdcd8c8)
   for(let i=0;i<8;i++)B(x-.867,1.982-.107*i,l-.004,.546,.044,.016,0x567373)
   for(let i of [-1,1])B(x+i*(w*.5-.291),1.76,l-.081,.092,3.21,.103,0xdabb89)
  }else if(kind==='sofa'){
   for(let k=0;k<3;k++){
    sofa(a+1.669+k*2.841,l+.998,[0xc1a591,0x986648,0x766e65][k])
    sofa(a+1.443+k*2.89,l+3.252,[0xe3d8c3,0xac9391,0xb49f8f][k],.372)
   }
   for(let i=0;i<5;i++){
    B(a+.85+i*1.64,2.309,l+depth-.189,1.521,.803,.046,0xa08469)
    B(a+.85+i*1.64,2.309,l+depth-.214,1.41,.681,.027,[0xc1b292,0x876967,0x414850][i%3])
   }
  }else if(kind==='bank'){
   for(let j=0;j<3;j++){
    B(a+1.102+j*1.49,1.606,l+3.021,1.334,2.78,.63,0x8b7863)
    B(a+1.102+j*1.49,1.523,l+2.65,.75,.513,.168,0x485857)
    B(a+1.102+j*1.49,1.522,l+2.548,.55,.32,.044,0xa6bed0)
    B(a+1.102+j*1.49,1.119,l+2.534,.937,.089,.335,0xd2c3aa)
   }
   B(x,1.58,l+.127,w-.28,.21,.033,0xc6bfa7)
  }else if(kind==='gold'){
   B(x,.719,l+.861,w-.334,.937,1.013,0x5d4630)
   B(x,1.211,l+.796,w-.32,.06,1.14,bulb)
   for(let i=0;i<9;i++){
    const u=a+.432+i*(w-.864)/8
    B(u,1.425,l+.651,.227,.318,.152,0x602c21)
    for(let j=-3;j<=3;j++)B(u+j*.026,1.437+j*j*.012,l+.565,.032,.023,.016,gold)
   }
   B(x,1.87,l+depth-.164,w-.411,1.926,.087,0x746041)
   B(x,r-.29,l+.638,w-.311,.056,.221,bulb)
  }else{
   display(x,l+depth-.441,w-.317,Math.max(4,Math.floor(w*2.64)))
   if(w>2.9)display(a+w*.322,l+1.019,w*.489,Math.floor(w*1.326))
   else B(x,.609,l+1.034,w-.412,.844,.584,0x756758)
  }
 }
 bay(1192.02,1202.32,14.025,5.15,'','#28221f','#f2ddba','sofa')
 bay(1202.32,1206.01,13.989,5.15,'','#312b25','#d4c9b3','entry')
 bay(1206.01,1208.08,13.96,5.15,'','#443a31','#dbd2cb','entry')
 bay(1208.08,1212.62,13.913,5.15,'myicon  SPACE','#dccdbb','#342f29','shut')
 bay(1212.62,1219.29,13.846,5.15,'大 新 銀 行   DAH SING BANK','#9c2330','#fff2d8','bank')
 bay(1187.38,1192.035,14.089,3.14,'FLY ON JEWELLERY','#dcc99f','#392b1d','gold')
 bay(1182.62,1187.38,14.27,3.18,'','#563623','#f6e7a3','shut')
 bay(1178.39,1182.62,14.24,3.117,"Nature’s Village",'#61584a','#e5ffc3','goods')
 bay(1174.315,1178.39,14.69,4.531,'','#b8b0a2','#29476d','goods')
 bay(1169.378,1174.315,14.691,4.538,'','#60544b','#ffffff','entry')
 bay(1164.92,1169.378,14.648,4.562,'潮林園燒味大王','#983524','#ffcf62','goods')
 bay(1161.262,1164.92,14.635,4.418,'','#b89057','#fbd48c','gold')
 bay(1157.18,1161.262,14.4,4.22,'正勛牙科中心','#2a2624','#f0ebdc','dental')
 bay(1153.224,1157.18,14.55,4.174,'','#88786a','#fee5ae','entry')
 bay(1150.99,1153.224,14.736,4.408,'','#827144','#f2ebdb','goods')
 bay(1147.92,1150.99,14.776,4.408,'','#8e2120','#eee4c9','goods')
 bay(1142.28,1147.92,14.884,4.22,'','#91714d','#d3c49a','goods')
 bay(1138.591,1142.28,14.988,4.22,'','#29242a','#e9d5b2','goods')
 bay(1134.59,1138.591,15.076,4.22,'','#902024','#faf2c7','shut')
 // 619 · bilingual lockup and the adjacent dark-stone stair portal. Same setback, lower lintel.
 {
 B(1197.184,3.86,13.972,10.151,1.947,.292,0x302925)
 B(1197.184,2.843,13.853,10.162,.097,.347,0x211f1d)
 const board=surface(1440,262,(g,w,h)=>{
  g.fillStyle='#332e2c';g.fillRect(0,0,w,h)
  g.fillStyle='#992110';g.beginPath();g.roundRect(83,75,127,109,14);g.fill()
  g.strokeStyle='#f0d6b5';g.lineJoin='round';g.lineWidth=7;g.beginPath();g.moveTo(170,106)
  g.lineTo(170,92);g.lineTo(115,92);g.lineTo(111,144);g.lineTo(184,144);g.lineTo(183,124);g.lineTo(142,124);g.moveTo(102,164);g.lineTo(190,164);g.stroke()
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eadabd';g.shadowColor='#f4d9af38';g.shadowBlur=8
  g.font='100px "PingFang HK"';g.fillText('茲 曼 尼',433,133,354)
  g.font='600 117px "Times New Roman",serif';g.fillText('GIORMANI',989,131,696)
  const l=g.createLinearGradient(0,0,0,h)
  l.addColorStop(0,'#15120ed1');l.addColorStop(.36,'#fff2c708');l.addColorStop(1,'#0907044d')
  g.fillStyle=l;g.fillRect(0,0,w,h)
 })
 panel(1197.194,3.802,13.784,10.086,1.857,board)
 for(let i=0;i<5;i++){
  let x=1193.125+1.966*i
  B(x,4.767,13.634,.356,.092,.212,0x352e29)
  B(x,4.714,13.632,.274,.034,.173,0xd9bd87)
 }
 const portal=surface(614,214,(g,w,h)=>{
  g.fillStyle='#37302b';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b9ada1'
  g.font='500 34px Helvetica';g.fillText('CAMERON  COMMERCIAL  CENTRE',w/2,90,495)
  g.font='600 37px "PingFang HK"';g.fillText('金  聯  商  業  中  心',w/2,141,438)
 })
 panel(1204.187,3.78,13.718,3.58,1.68,portal)
 for(let i=0;i<3;i++){
  let x=1193.871+i*3.061
  B(x,1.206,14.336,.079,1.976,.058,0x775a3d)
  B(x,1.817,14.27,.671,.942,.071,0xa7967f)
  B(x,2.038,14.218,.551,.119,.044,0x866862)
  for(let j=0;j<5;j++)B(x+.033,1.844-j*.084,14.219,.404-(j%3)*.033,.027,.038,0x67594e)
 }
 B(1205.142,1.292,14.508,.057,1.155,.055,0xc1a066)
 B(1206.174,3.679,13.432,.168,2.097,.932,0x3d3732)
 B(1206.177,3.69,12.932,.221,1.779,.13,0xa69376)
 }

 // 620 · 4 May 2024. The construction screen and woven catch platform are temporary.
 {
 sign(1141.022,3.035,14.667,3.827,1.013,'#28201b','#c49e66','忠 記 粥 品','',.618)
 sign(1137.667,3.03,14.629,2.661,1.02,'#8e281c','#e7cba8','中國找換','',.484)
 B(1141.05,3.941,14.617,13.011,.745,.288,0x9c978a)
 sign(1140.232,3.969,14.446,3.181,.53,'#8b867f','#2b2520','人 和 悅 大 廈','',.454)
 const wood=0x997442
 function pole(a,b,d,c){
  const A=v(a[0],a[2],a[1]),D=v(b[0],b[2],b[1]).sub(A)
  const Q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),D.clone().normalize())
  const p=tube.attributes.position,n=tube.attributes.normal,k=P.length/3,N=new T.Vector3()
  const size=D.length();C.set(c)
  for(let i=0;i<p.count;i++){
   N.set(p.getX(i)*d,p.getY(i)*size,p.getZ(i)*d).applyQuaternion(Q).add(A).addScaledVector(D,.5)
   P.push(N.x,N.y,N.z)
   N.fromBufferAttribute(n,i).applyQuaternion(Q)
   let f=.74+.24*N.y-.17*N.z
   K.push(C.r*f,C.g*f,C.b*f)
  }
  for(let index of tube.index.array)I.push(k+index)
 }
 for(let i=0;i<12;i++){
  const x=1134.63+i*1.12
  pole([x,4.47,14.468],[x+.18*Math.sin(i),11.31,14.513],.072,wood)
  pole([x,4.477,14.276],[x-.03,6.842,12.703],.069,wood)
  if(i%2===1)pole([x,6.12,14.316],[x+1.111,8.37,14.389],.053,0x977f55)
  if(i===0||i===11)pole([x,.142,14.252],[x+.021,4.691,14.31],.114,0x836542)
  if(i!==11){
   for(let j=0;j<4;j++){
    let L=14.359-j*.465,l=L-.472,h=5.142+j*.453
    const q=[v(x,L,h),v(x+1.13,L,h+.057*Math.sin(i)),v(x+1.13,l,h+.477),v(x,l,h+.452)]
    const k=P.length/3
    for(let a of q){P.push(a.x,a.y,a.z);K.push(.007,.055+.008*Math.cos(i),.029)}
    I.push(k,k+2,k+1,k,k+3,k+2,k,k+1,k+2,k,k+2,k+3)
   }
  }
 }
 for(let j=0;j<7;j++)pole([1134.556,5.357+j*.249,14.087-j*.236],[1147.152,5.379+j*.249,14.086-j*.236],.054,0x987448)
 for(let y of [4.571,6.817,7.596,8.646,10.04])pole([1134.591,y,14.281],[1147.109,y+.03,14.284],.072,0x896f4a)
 for(let i=0;i<6;i++){
  let x=1134.57+i*2.312
  B(x,7.516,14.683,2.381,3.592,.118,i%2?0x1d5043:0x1e463b)
 }
 B(1140.63,4.771,14.416,11.824,1.106,.061,0x392b47)
 for(let i=0;i<11;i++)B(1135.42+i,4.693,14.351,.759,.066,.043,0xb79456)
 }


 // Cameron Commercial Centre. Curtain wall module width from the registered upper bays.
 for(let i=0;i<12;i++){
  const x=1193.22+i*2.257
  for(let j=0;j<4;j++){
   B(x,7.69+j*3.015,13.974,2.259,2.935,.098,[0x223538,0x1c2d33,0x314346,0x434841][(7*i+3*j)%4],-.467)
   for(let k=0;k<3;k++)B(x-.764+k*.766,7.69+j*3.015,13.896,.034,2.917,.034,0x414a49)
   if([4,9,13,19,21,29,35].includes(i+12*j)){
    B(x,7.444+j*3.015,13.881,2.141,1.728,.036,0x968369,1.432)
    for(let k=0;k<11;k++)B(x,6.689+j*3.015+k*.151,13.852,2.138,.051,.034,0x766658)
   }
   B(x,6.194+j*3.015,13.876,2.259,.188,.183,0x85867f)
  }
  B(x-1.113,12.248,13.83,.141,12.355,.167,0x9a948d)
 }
 panel(1205.527,12.24,13.719,27.066,12.337,glass)
 for(let x of [1183.077,1184.319,1185.607,1186.764]){
  B(x,3.327,14.227,.044,6.49,.041,0xb49b70)
  for(let i=0;i<12;i++)B(x+.536,.62+i*.53,14.153,1.144,.027,.035,0xaa8c61)
 }
 B(1171.666,4.99,14.81,13.457,.948,.472,0x89847b,.62)
 for(let j=0;j<8;j++)B(1165.79+j*1.68,4.99,14.372,.086,.965,.534,0x4b4848)
 for(let j=0;j<5;j++){
  const x=1166.076+j*2.733
  B(x,4.937,14.433,.927,.741,.477,j%2?0xb3a697:0x7a7167)
  B(x-.109,4.938,14.179,.601,.596,.035,0x252525)
  for(let k=-5;k<=5;k++)B(x-.109,4.936+k*.051,14.145,.572,.014,.022,0x666564)
 }
 // Framing and paving around the flyover-facing four recessed folding gates.
 for(const [low,high] of [[1133.19,1136.70],[1137.62,1141.00],[1141.93,1145.30],[1146.26,1149.76]]){
  const m=(low+high)/2,w=high-low
  B(m,.171,-16.68,w,.043,1.581,0x716562)
  for(let j=0;j<10;j++){
   const x=low+(j+.5)*w/10
   B(x,1.84,-17.196,w/10-.007,3.408,.168,j%2?0x761721:0x8b222a)
   B(x-w/20,1.84,-17.073,.024,3.36,.056,0x431315)
   for(let h of [.481,2.466,3.151])B(x-w/20,h,-17.034,.037,.082,.052,0x312220)
  }
  sign(m,1.394,-17.002,w-.124,.638,'#851c23','#ebd8c6','摺 閘   保 持 暢 通','FOLDING GATE   KEEP CLEAR')
  B(m,3.503,-16.673,1.21,.036,.09,bulb)
  panel(m,.19,-16.245,w+1.98,2.28,ao,true)
  for(let i=0;i<7;i++)B(low+.264+.472*i,.194,-16.436,.2,.01,.921,0xb0873c)
 }
 sign(1141.628,4.195,-15.731,16.689,1.132,'#c7b7a2','#322423','灣  仔  消  防  局       WAN CHAI FIRE STATION','',.359)
 for(let j=0;j<3;j++){
  let y=7.646+j*3.163
  B(1141.81,y,-15.82,16.659,2.978,.304,0xbbb2a3,.33)
  B(1141.81,y+1.42,-15.597,16.656,.194,.621,0x833e39,.22)
  for(let i=0;i<8;i++){
   const x=1134.572+i*2.085
   B(x,y,-15.62,1.57,1.868,.118,0x494a43)
   for(let k of [-1,1]){
    B(x+k*.369,y,-15.545,.668,1.74,.044,(i+j*5)%9===3?0xb7a577:0x384044,.763)
    B(x+k*.369,y+.27,-15.492,.674,.038,.051,0x877d6c)
   }
   if(i>0&&i<7&&j===1){
    B(x,y+.868,-15.374,.796,.605,.642,0x98948b)
    B(x,y+.868,-15.031,.598,.476,.038,0x4e504e)
    for(let a=-3;a<=3;a++)B(x,y+.868+a*.057,-14.999,.544,.018,.027,0x7f776f)
   }
  }
 }
 B(1141.698,5.947,-14.937,16.848,.065,.076,0x999692)
 B(1141.698,5.212,-14.946,16.848,.067,.081,0x605a55)
 for(let s=1133.333;s<1150.06;s+=.155)B(s,5.591,-14.93,.019,.79,.024,0x726e6a)
 B(1131.23,2.31,-15.762,.065,4.28,.063,0x734238)
 B(1130.648,2.022,-15.756,.905,.58,.207,0x8d715d)
 B(1130.648,2.024,-15.628,.791,.455,.061,0x7a8b90)
 // Survey wall B36858156490. W1249.62–1266.07 lies directly across Tang Lung from the green scaffold.
 // Dec 2021 onboard photo SS2_010 shows a continuous pale ground wall, irregular old paper,
 // a broad dark recessed cornice and a return of three pale blade frames. No text is inferred.
 {
 let salt=345791
 const rnd=()=>((salt=Math.imul(salt,1664525)+1013904223>>>0)/4294967296)
 const worn=surface(1536,432,(g,w,h)=>{
   const dirt=g.createLinearGradient(0,0,0,h)
   dirt.addColorStop(0,'#443d34');dirt.addColorStop(.22,'#9c927b');dirt.addColorStop(.78,'#918774');dirt.addColorStop(1,'#35302b')
   g.fillStyle=dirt;g.fillRect(0,0,w,h)
   for(let i=0;i<840;i++){
    const x=rnd()*w,y=rnd()*h
    g.fillStyle=rnd()>.51?'rgba(59,43,25,.08)':'rgba(240,230,190,.07)';g.fillRect(x,y,2+23*rnd(),.5+36*rnd())
   }
   function tear(x,y,W,H,tint,alpha){
    g.globalAlpha=alpha;g.fillStyle=tint;g.beginPath()
    g.moveTo(x,y+H);g.lineTo(x+W,y+H-rnd()*7)
    for(let i=8;i>=0;i--)g.lineTo(x+W*i/8,y+rnd()*H*.37)
    g.closePath();g.fill();g.globalAlpha=1
   }
   const old=['#ddd3ae','#e6dac3','#ad9b7f','#b6ad96','#b29e62','#464336']
   for(let i=0;i<770;i++){
     const x=rnd()*w,y=54+rnd()**1.83*289
     if(x>910&&x<1190&&y>117)continue
     tear(x,y,8+rnd()*72,5+rnd()*33,old[Math.floor(rnd()*6)],.15+.41*rnd())
   }
   for(let x of [35,323,655,821,1079,1283,1430])for(let a=0;a<3;a++)
     tear(x+rnd()*49,115+rnd()*126,28+rnd()*110,42+rnd()*63,old[~~(rnd()*6)],.46)
   for(let k=0;k<165;k++){
     const x=rnd()*w;g.fillStyle='rgba(37,29,21,.11)';g.fillRect(x,1,.5+2*rnd(),15+222*rnd())
   }
   for(let x=88;x<w;x+=93){
     g.fillStyle='#221b164d';g.fillRect(x,0,2,h)
     g.fillStyle='#c7baa330';g.fillRect(x+2,0,2,h)
   }
   g.fillStyle='#282527';g.fillRect(0,357,w,75)
   for(let x=0;x<w;x+=41){
     g.fillStyle='#716d65';g.fillRect(x,361,39,19);g.fillRect(x-20,382,39,19)
   }
   for(let i=0;i<6400;i++){g.fillStyle=rnd()<.63?'#16120d28':'#fffdf122';g.fillRect(w*rnd(),h*rnd(),rnd()*6,1+rnd()*2)}
 })
 worn.color.setHex(0xada093)
 const left=1249.65,right=1266.02,mid=(left+right)/2
 B(mid,3.843,18.005,right-left,7.49,.211,0x5e5043)
 panel(mid,2.176,17.871,right-left,4.042,worn)
 B(mid,.243,17.795,right-left,.187,.158,0x625a50)
 // Set off the dark head casing and the existing soffit, with a drip edge and shadow line.
 B(mid,4.359,17.518,right-left,.253,.87,0x3b3734)
 B(mid,4.489,17.081,right-left,.048,.045,0x8e8371)
 B(mid,4.607,17.562,right-left,.189,.844,0x221c16)
 B(mid,5.62,17.632,right-left,1.895,.344,0x343131)
 B(mid,6.671,17.622,right-left,.183,.612,0x57473e)
 for(let j=0;j<16;j++){
   const cx=left+.491+1.02*j
   B(cx,5.58,17.423,.842,1.692,.057,j%2===0?0x373432:0x2d2c2b)
   B(cx+.453,5.592,17.374,.04,1.846,.058,0x1c1a1c)
 }
 for(let j=0;j<6;j++){
   const s=1250.945+j*2.713
   B(s,4.192,17.671,2.67,.112,.487,0x484039)
   B(s+1.306,2.203,17.789,.058,3.981,.108,0x413a32)
   B(s+1.289,2.21,17.731,.023,3.907,.016,0x786e5f)
   if(j%2===0){
    B(s,4.124,17.503,1.304,.071,.113,0x4b453a)
    B(s,4.084,17.494,1.222,.024,.088,0xdfcfaa)
    panel(s,3.367,17.79,3.465,1.88,spill)
   }
 }
 for(const x of [1254.632,1260.833]){
   B(x,2.1,17.666,.37,3.973,.329,0x7c776e)
   B(x,.476,17.589,.431,.613,.396,0x554c45)
   B(x,1.555,17.485,.255,2.016,.049,0x743c34)
 }
 // Three shallow, staggered directory frames. Mounted to the cross-street return.
 for(let j=0;j<3;j++){
   const z=18.784+j*1.695
   B(1249.766,5.34,z,.372,1.909,1.628,0x25201b)
   B(1249.532,5.34,z,.105,1.776,1.489,0x939287)
   for(let h of [4.603,6.077])B(1249.937,h,z,.96,.062,.059,0x48443e)
 }
 for(let s=1249.85;s<1264.6;s+=1.45){
   B(s,.569,16.925,.046,.834,.045,0x766f60)
   for(let h of [.435,.951])B(s+.712,h,16.925,1.44,.036,.037,0x8d8370)
   for(let k=1;k<11;k++)B(s+k*.133,.684,16.925,.015,.509,.016,0x756d61)
 }
 }

 // Temporary hoarding in images 615 and 621. Scaffolding at the mouth of Tang Lung Street.
 const rust=0x8c412e
 const mesh=surface(256,384,(c,w,h)=>{
  c.fillStyle='#124733';c.fillRect(0,0,w,h)
  for(let i=0;i<w;i++){
   c.fillStyle='rgba(1,16,18,'+(.21+.126*Math.sin(.243*i)+.072*Math.cos(i*.71))+')'
   c.fillRect(i,0,1,h)
  }
  for(let j=0;j<h;j+=4){c.fillStyle='#73ae9a34';c.fillRect(0,j,w,1)}
  for(let i=0;i<500;i++){c.fillStyle='#9bbc9c24';c.fillRect(random()*w,random()*h,random()*3,random()*20)}
 })
 B(1230.526,15.87,29.603,21.992,21.39,29.754,0x113828)
 for(let i=0;i<12;i++){
  const x=1220.439+i*1.832
  panel(x,15.499,14.51,1.848,22.292,mesh)
  B(x-.89,15.499,14.49,.044,22.292,.057,0x153123)
 }
 for(let i=0;i<14;i++)panel(1241.568,15.492,15.57+i*2.098,2.137,22.28,mesh,false,-Math.PI/2)
 for(let h of [8.62,18.3]){
  B(1230.48,h,13.87,22.26,.106,2.235,0x60554b)
  B(1242.36,h,29.162,1.899,.106,32.91,0x60554b)
  for(let i=0;i<42;i++)B(1219.734+i*.519,h-.071,13.87,.039,.077,2.535,0x372e26)
  for(let i=0;i<20;i++)B(1220.115+i*1.093,h+.461,12.778,.045,.986,.044,0x595044)
  B(1230.48,h+.856,12.778,22,.049,.04,0x595044)
 }
 for(let s=1219.89;s<1240;s+=3.39){
  B(s,.544,12.716,2.764,.773,.421,0x85837d,.72)
  B(s,.93,12.716,2.781,.042,.436,0xb0a998)
  B(s,.353,12.476,2.761,.163,.055,0x656059)
 }
 for(let i=0;i<11;i++){
  const s=1219.654+i*2.087
  B(s,2.352,12.575,.191,4.561,.19,rust)
  B(s,2.35,12.54,.24,4.602,.056,0x955542)
  B(s,.826,12.55,.264,1.382,.225,0x887f70)
  B(s,3.496,13.711,.108,.194,2.531,rust)
  B(s,3.319,13.732,.733,.064,.123,bulb)
  panel(s,.161,12.69,2.091,2.03,ao,true)
 }
 B(1230.32,1.886,14.803,21.734,3.466,.153,0x827d76)
 for(let i=0;i<139;i++)B(1219.583+i*.154,1.866,14.713,.043,3.399,.066,0xb4ada5)
 for(let y of [2.684,3.042,3.463,3.893,4.281]){
  B(1230.206,y,12.714,21.493,.263,.338,0x59332a)
  B(1230.206,y+.114,12.568,21.493,.046,.371,rust)
 }
 for(let s=1220.2;s<1240.8;s+=2.73){
  B(s,1.116,14.627,1.822,.366,.061,0x524d47)
  for(let i=0;i<13;i++)B(s-.839+i*.132,1.114,14.586,.036,.344,.024,0x696562)
 }
 for(let j=0;j<8;j++)B(1219.94+j*2.842,3.327,14.095,1.411,.043,.125,bulb)
 for(let i=0;i<11;i++){
  let l=14.047+i*2.396
  B(1241.53,2.611,l,.17,5.054,.173,rust)
  B(1240.094,1.89,l,.132,3.52,2.397,0x8e8578)
 }
 B(1241.35,4.402,25.47,.324,1.619,25.973,rust)
 // The measured frontage and eye ray in reference 615 place the cloth at station 1227.16.
 // Its four corners are within three centimetres vertically in the fitted view.
 {
 const pts=[],uv=[],indices=[],cs=[]
 const width=7.490,height=2.381
 const cloth=surface(1024,326,(g,w,h)=>{
   const a=g.createLinearGradient(0,0,w,h)
   a.addColorStop(0,'#1b94bb');a.addColorStop(.5,'#22547d');a.addColorStop(1,'#232847')
   g.fillStyle=a;g.fillRect(0,0,w,h)
   g.strokeStyle='#8cced84a';g.lineWidth=3
   for(let j=0;j<8;j++){
    g.beginPath();g.moveTo(0,114+j*19);g.bezierCurveTo(172,290,620,419-j*6,1024,180+j*4);g.stroke()
   }
   g.fillStyle='#e0e1d7';g.textAlign='center';g.textBaseline='middle'
   g.font='700 54px Helvetica';g.fillText('WIN LEE',343,128,276)
   g.font='500 26px Helvetica';g.fillText('ENGINEERING',343,172,254)
   g.font='600 50px "PingFang HK"';g.fillText('永利',744,133)
   g.font='500 24px "PingFang HK"';g.fillText('建築工程',744,178)
   for(let j=0;j<36;j++){
    g.strokeStyle=j%2?'#c6edf01b':'#03133625';g.lineWidth=1+(j%4)
    g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(64,99,300+7*j,120+j*4);g.stroke()
   }
   for(let j=0;j<13;j++){g.fillStyle='#4e5c5b';g.fillRect(14+j*81,6,7,8);g.fillRect(14+j*81,313,7,8)}
 },{vertexColors:true,side:T.DoubleSide})
 for(let j=0;j<15;j++)for(let k=0;k<=47;k++){
  const a=k/47,b=j/14,fold=Math.sin(22*a+3*b)*.041+Math.cos(61*a-7*b)*.022
  const sag=Math.sin(a*Math.PI)*(.118-.063*b)
  const h=6.925-height*b-sag-.038*a
  const d=13.971-(.12*Math.sin(b*Math.PI)+fold)*Math.sin(a*Math.PI)
  const q=v(1230.91-a*width,d,h),i=pts.length/3
  pts.push(q.x,q.y,q.z);uv.push(a,1-b)
  const f=.783+.123*Math.cos(a*28+b*2)+.07*Math.cos(a*59-b*3)
  cs.push(f,f,f)
  if(k>0&&j>0)indices.push(i-49,i-48,i-1,i-48,i,i-1)
 }
 const gm=new T.BufferGeometry()
 for(const [key,data,n]of [['position',pts,3],['uv',uv,2],['color',cs,3]])gm.setAttribute(key,new T.Float32BufferAttribute(data,n))
 gm.setIndex(indices);root.add(new T.Mesh(gm,cloth))
 for(let j=0;j<12;j++)B(1223.46+j*.67,6.989,14.038,.024,.34,.044,0x292420)
 for(const t of [1223.367,1230.933])B(t,5.712,14.11,.046,2.626,.051,0x44392f)
 B(1221.998,5.068,13.971,2.412,1.14,.059,0xada993)
 for(let i=0;i<7;i++)B(1222.117,5.437-i*.114,13.908,i?1.648:1.903,.026,.022,0x817764)
 for(let i=0;i<59;i++){
  const t=1219.757+i*.359
  B(t,7.76+.206*Math.sin(i),14.389-.091*Math.cos(i),.138,.729+.081*(i%4),.055,i%2?0x123e2b:0x174032)
 }
 }


 // The street elevation stays on the surveyed limits. H-columns from 615 and 621 have feet,
 // inset webs, splice plates and tie bars. No projected signage across the carriageway.
 {
 const seedColor=[0x713827,0x8f4933,0x87412d,0x743b28]
 for(let i=0;i<11;i++){
  const a=1219.654+i*2.087
  B(a,2.354,12.491,.04,4.595,.117,0x4f281d)
  B(a,2.354,12.432,.243,4.581,.039,seedColor[i%4])
  B(a,.282,12.52,.318,.264,.398,0x59483c)
  for(let h of [.375,1.421,3.51,4.631]){
   B(a,h,12.404,.235,.155,.018,0x733626)
   for(const dx of [-.068,.068])B(a+dx,h,12.389,.029,.032,.019,0x9a6650)
  }
  if(i===10)break
  for(const y of [3.49,4.24]){
   B(a+1.023,y,12.691,1.842,.195,.289,0x613124)
   B(a+1.023,y+.113,12.497,1.872,.058,.213,0x98442a)
  }
  B(a+1.048,1.403,14.524,1.891,.092,.06,0x49433e)
  B(a+1.031,2.95,14.504,.369,.174,.062,0x7a3325)
  if(i%4===0){
   B(a+.981,.933,14.451,1.522,1.509,.136,0x514b46)
   for(let j=0;j<9;j++)B(a+.26+j*.181,.996,14.361,.033,1.292,.049,0x837768)
  }
 }
 B(1237.857,5.552,12.581,5.129,.756,.39,0x603025)
 B(1237.857,5.94,12.538,5.138,.063,.645,0x96442c)
 for(let j=0;j<4;j++)B(1235.398+j*1.619,5.506,12.381,.043,.773,.181,0x6f3530)
 }

 // Rolled-up shop canopies, service shutters and concrete soffits.
 for(let [s,l,span,h]of [[1205.657,13.714,27.264,5.005],[1156.457,14.017,17.057,4.283],[1171.667,14.114,13.468,4.444]]){
  B(s,h,l,span,.119,1.624,0x73665e)
  for(let k=-span/2+.6;k<span/2;k+=1.12){
   B(s+k,h-.089,l,.052,.091,1.608,0x534638)
   B(s+k,h-.135,l-.256,.313,.034,.084,0xffdc9e)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I)
 root.add(new T.Mesh(g,shopFinish(new T.MeshBasicMaterial({vertexColors:true}),1183.812,2.73)))
}
