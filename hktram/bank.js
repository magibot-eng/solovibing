// East of Tai Yuen Street. Projected metres from the local HK1980 grid origin.
// See bank.md for the source geometry, observation dates and approximations.
import {shopGlass,shopFinish} from './east.js'
const definitions=[
 ['B35893152890',531,112,113,212.06,9.75,217.60,9.15,4.98],
 ['B35902152900',756,221,222,217.64,9.13,220.35,8.83,2.73],
 ['B35925152850',354,87,88,237.91,6.92,247.29,5.90,2.46]
]
export function maskBank(T,g,id){
 const def=definitions.find(d=>id?.startsWith(d[0]))
 if(!def||!g.index||def[1]!==g.index.count)return false
 const [,n,lo,hi,x,z,X,Z,h]=def,p=g.attributes.position,k=g.index,retain=[]
 for(let i=0;i<n;i++){
  let j=k.getX(i)
  if(i<3*lo||i>=3*(hi+1)){retain.push(j);continue}
  const t=(p.getX(j)-x)/(X-x)
  if(t<-.01||t>1.01||p.getY(j)>h||Math.abs(p.getZ(j)-z-t*(Z-z))>.04)return false
 }
 g.setIndex(retain);return true
}
export function buildBank(T,site){
 const group=new T.Group();site.add(group);group.name='Tai Yuen Street · 116–128 Johnston Road'
 let originX,originZ,U,V,L,seed=98271
 const pos=[],index=[],rgb=[],uv=[],color=new T.Color()
 const cube=new T.BoxGeometry(),cake=new T.CylinderGeometry(.5,.5,1,10),glass=shopGlass(T)
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function axis(x,z,X,Z){originX=x;originZ=z;L=Math.hypot(X-x,Z-z);U=(X-x)/L;V=(Z-z)/L}
 function b(x,y,z,w,h,d,c,gradient=0,g=cube){
  const start=pos.length/3,p=g.attributes.position,n=g.attributes.normal
  color.set(c)
  for(let i=0;i<p.count;i++){
   let X=x+w*p.getX(i),Y=y+h*p.getY(i),Z=z+d*p.getZ(i)
   pos.push(originX+X*U-Z*V,Y,originZ+X*V+Z*U)
   uv.push((X+Z*.64)*.333,(Y+Z*.4)*.333)
   let v=(1+gradient*p.getY(i))*(.8-.20*n.getZ(i)+.154*n.getY(i)-.132*n.getX(i))
   rgb.push(color.r*v,color.g*v,color.b*v)
  }
  for(let i of g.index.array)index.push(start+i)
 }
 const stone=0x8a8278,edge=0xb4aa95,metal=0x655f5e,ink=0x202123,lamp=0xffe2a2
 function mat(w,h,paint,opts={}){
  let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshBasicMaterial({map,...opts})
 }
 function plane(x,y,z,w,h,m,flat=false){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),m)
  o.position.set(originX+x*U-z*V,y,originZ+x*V+z*U)
  o.rotation.order='YXZ';o.rotation.y=(flat?0:Math.PI)-Math.atan2(V,U)
  if(flat)o.rotation.x=-Math.PI/2
  group.add(o)
 }
 const light=mat(96,96,c=>{
  const a=c.createRadialGradient(48,48,0,48,48,48)
  for(let [t,alpha] of [[0,.58],[.22,.29],[.61,.083],[1,0]])a.addColorStop(t,'rgba(255,193,105,'+alpha+')')
  c.fillStyle=a;c.fillRect(0,0,96,96)
 },{transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 light.opacity=.76
 const shadow=light.clone();shadow.color.setHex(0x201816);shadow.blending=T.NormalBlending
 const pink=light.clone();pink.color.setHex(0xe3243a);pink.opacity=.43
 function type(c,s,x,y,size,fg,max){
  c.font='bold '+size+'px "Helvetica Neue", "PingFang HK", sans-serif'
  c.textBaseline='middle';c.textAlign='center';c.fillStyle=fg;c.fillText(s,x,y,max)
 }
 function sign(x,y,z,w,h,bg,fg,s,sub=''){
  let W=Math.max(128,Math.min(1024,Math.round(w/h*144)))
  b(x,y,z,w+.04,h+.061,.155,ink)
  plane(x,y,z-.093,w,h,mat(W,144,(c,W)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,144)
   type(c,s,W*.5,sub?51:75,sub?63:99,fg,.924*W)
   if(sub)type(c,sub,W*.5,110,31,fg,W*.92)
  }))
 }
 function trim(x,y,z,w,h,t,c,depth=t){
  for(let s of [-1,1]){
   b(x+s*w/2,y,z,t,h+t,depth,c)
   b(x,y+s*h/2,z,w,t,depth,c)
  }
 }
 function windowBay(x,y,z,w,h,sun=false){
  let glaze=[0x354047,0x242d31,0x28343a,0x3f3734,0x20262b][rand()*5|0]
  b(x,y,z,w,h,.09,sun?0xaf835b:glaze,.31+rand()*.83)
  if(rand()>.55||sun){
   const n=rand()*11|0
   for(let i=0;i<n;i++)b(x,y+h*.438-i*.111,z-.048,w-.033,.054,.033,sun?0x8e6b52:0x535050)
   b(x-w*.312,y-h*.357,z-.051,w*.229,.156+rand()*.247,.044,sun?0x6f5746:0x252625)
  }
  trim(x,y,z-.063,w,h,.071,metal,.118)
  b(x,y+.224*h,z-.117,w,.042,.077,metal)
  for(let k of [-1,1])b(x+k*w*.237,y,z-.109,.047,h,.054,metal)
  b(x,y-h*.5,z-.124,w+.101,.089,.256,edge)
  if(sun)b(x,y+.306*h,z-.079,w*.534,.042,.03,0xf8e1b8)
 }
 function screen(x,y,z,w,h){
  b(x,y,z,w,h,.069,0x312c2c,-.78)
  for(let j=0;j<h;j+=.092)b(x,y-h*.5+j,z-.052,w,.027,.062,0x7b7470)
  trim(x,y,z-.109,w,h,.08,ink)
  for(let i of [.21,.63])b(x+w*(i-.5),y,z-.104,.098,h,.094,ink)
  for(let t=0;t<7;t++)b(x+w*.285,y+h*.449-.115*t,z-.098,w*(.21-.018*t),.023,.031,0x8c7969)
 }
 function shell(x,w,h,d,c){
  b(x,.145,d/2,w,.034,d,0x6a5b4c)
  b(x,h-.06,d/2,w,.107,d,c)
  b(x,h/2,d,w,h,.114,c,-.4)
  for(let s of [-1,1])b(x+s*(w/2-.053),h/2,d/2,.105,h,d,c,.76)
  plane(x,.163,-.23,w*1.8,4.896,light,true)
 }
 // No. 116. Shop behind the overhanging apartments, with one external pier.
 axis(212.06,9.75,217.60,9.15)
 shell(L/2,L,4.91,5.156,0xab8167)
 const yellow=mat(912,390,(c,w,h)=>{
  let grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#806217');grad.addColorStop(.46,'#d4a91c');grad.addColorStop(1,'#8e700a')
  c.fillStyle=grad;c.fillRect(0,0,w,h)
  c.shadowBlur=15;c.shadowColor='#ffffc1'
  type(c,'傳 烘',677,127,99,'#252326',289);type(c,'奇 焙',677,244,99,'#252326',289)
  type(c,'LEGEND  BAKEOLOGY',246,310,38,'#252326',438)
  for(let j=0;j<3;j++){
   c.beginPath();c.roundRect(147+j*24,198-j*60,191-48*j,61,27)
   c.strokeStyle=j===1?'#241e19':'#68eadd';c.lineWidth=13;c.stroke()
  }
 })
 b(2.77,3.681,-.152,5.549,2.205,.29,ink)
 plane(2.77,3.68,-.309,5.475,2.115,yellow)
 trim(2.77,3.68,-.315,5.48,2.135,.042,metal)
 for(let x of [.994,4.433]){
  b(x,.373,.614,1.718,.401,.906,ink)
  for(let j=0;j<3;j++){
   const y=.586+j*.337
   b(x,y,.594,1.665,.036,.766,0xb4bec0)
   b(x,y,.183,1.666,.033,.031,lamp)
   for(let k=0;k<6;k++){
    const X=x-.648+.257*k,H=.112+.115*rand()
    const size=.147+rand()*.088
    b(X,y+H/2+.022,.494,size,H,size,[0x58352a,0xddb783,0xc36b83,0xeadfc2][k%4],-.24,cake)
    b(X,y+H+.032,.494,size,.029,size,0xfbedcb,0,cake)
    b(X,y+H+.063,.492,.044,.057,.045,k%2?0xdf8a32:0xa33727)
   }
  }
  plane(x,1.121,.119,1.705,1.087,glass)
  trim(x,1.112,.109,1.73,1.092,.042,metal)
  b(x,1.684,.555,1.731,.038,.942,edge)
  for(let k=0;k<4;k++){
   b(x-.543+.361*k,1.883,.669,.266,.362,.076,k%2?0x472414:0x3a3736)
   b(x-.543+.361*k,1.935,.626,.216,.138,.019,k%2?0xc0955e:0x9f793e)
   b(x-.543+.361*k,1.803,.626,.19,.023,.019,0xd9c783)
  }
  plane(x,1.32,.08,2.09,1.68,light)
  plane(x,.181,.357,2.2,1.7,shadow,true)
 }
 for(let i=0;i<8;i++){
  const x=.341+i*.69
  b(x,2.532,.301,.096,.073,.126,lamp)
  b(x,2.569,3.048,.12,.097,2.381,lamp)
  b(x,1.793,4.814,.647,.864,.095,i%3===0?0xa05331:0x665044)
  b(x,.632,4.193,.684,1.238,.858,0x925935)
  for(let k=0;k<4;k++){
   b(x,.615+k*.316,3.746,.688,.062,.28,0x492719)
   for(let j=0;j<3;j++)b(x-.219+j*.22,.691+k*.316,3.69,.191,.097,.132,[0x78482a,0xd39049,0x8c5825,0xe6bb74][rand()*4|0],0,cake)
  }
  b(x,2.39,4.845,.437,.029,.123,lamp)
 }
 for(let x of [.078,1.926,3.479,5.426])b(x,1.313,.047,.068,2.535,.073,metal)
 plane(2.71,1.236,-.047,5.288,2.382,glass)
 b(1.793,.292,-.116,.279,.317,.323,0x95823b)
 b(1.793,.48,-.116,.166,.132,.303,0xb39039)
 for(let j=0;j<7;j++)b(2.777,.186,-.322-j*.381,5.467,.012,.015,0x534f47)
 for(let j=0;j<11;j++)b(.253+j*.499,.186,-1.494,.011,.012,2.93,0x534f47)
 b(2.753,.167,-1.494,5.542,.03,2.96,0x665c52)
 plane(2.77,.19,-1.619,7.613,4.921,light,true)
 plane(4.856,.193,-2.621,1.764,1.829,shadow,true)
 axis(211.73,6.81,217.3,6.2)
 for(let h of [6.673,9.754,12.836,15.918,18.783]){
  b(L/2,h,-.028,L,3.046,.059,0x706d69,-.21)
  windowBay(2.793,h,-.088,4.728,1.593,h===9.754)
  b(2.765,h-.936,-.178,5.541,.087,.433,0x605955)
  for(let x of [1.634,3.163,4.515]){
   b(x,h-.763,-.334,.612,.428,.499,0x767473)
   for(let j=-2;j<3;j++)b(x,h-.767+j*.069,-.596,.502,.036,.035,ink)
  }
 }
 b(5.214,2.48,-.062,.684,4.954,.169,stone,.34)
 b(2.735,4.939,-.136,5.53,.112,.361,edge)
 // The same overhang turns onto Tai Yuen Street, directly visible from 43E.
 axis(212.67,15.56,211.73,6.81)
 for(let h of [6.673,9.754,12.836,15.918,18.783]){
  b(4.372,h,-.033,8.761,3.068,.133,0x625e58,.23)
  for(let k of [1.79,6.17]){
   b(k,h-.641,-.396,.603,.354,.549,0x77746f)
   for(let j=-2;j<3;j++)b(k,h-.645+j*.055,-.677,.54,.026,.023,0x211f20)
  }
  for(let k=0;k<3;k++)windowBay(1.67+2.44*k,h,-.137,1.54,1.624,h===12.836&&k===1)
  b(4.361,h-1.344,-.169,8.71,.098,.318,0x605857)
 }
 b(.55,2.564,-.069,.081,4.91,.086,metal)
 for(let x of [1.015,6.263])b(x,11.911,-.208,.087,14.376,.097,0x564b42)
 b(3.066,2.47,-.027,6.162,4.843,.132,0x665d53,.08)
 for(let i=0;i<10;i++)b(3.076,.482+i*.45,-.11,6.11,.021,.075,0x443e38)
 for(let k=0;k<3;k++)windowBay(.878+k*2.055,2.32,-.16,1.791,2.506,false)
 // No. 120. Entrance recessed below the bilingual stone name plate.
 axis(217.64,9.13,232.33,7.52)
 shell(1.353,2.71,2.711,3.81,0x695545)
 b(1.352,1.357,1.449,2.418,2.62,.091,0x312e29,.73)
 for(let x of [.756,1.937]){
  trim(x,1.321,.717,1.149,2.345,.071,metal)
  b(x,2.27,.784,.885,.123,.052,0xffd89b)
  b(x,1.056,.64,.054,.65,.067,edge)
 }

 plane(1.331,1.438,.648,2.494,2.54,glass)
 sign(1.342,3.391,-.811,2.637,1.245,'#a39380','#302b23','宜 興 大 廈','CNT HOUSE')
 const bank=mat(1536,200,(c,w,h)=>{
  const gr=c.createLinearGradient(0,0,w,110)
  for(let i=0;i<=8;i++)gr.addColorStop(i/8,i%2?'#da2037':'#b11f34')
  c.fillStyle=gr;c.fillRect(0,0,w,h);c.shadowColor='#ffd3cb';c.shadowBlur=6
  type(c,'招 商 永 隆 銀 行',569,69,82,'#fff4eb',614)
  type(c,'C M B  W I N G  L U N G  B A N K',573,143,33,'#f5eae6',594)
  c.strokeStyle='#f7ecd9';c.lineWidth=5;c.beginPath();c.roundRect(958,35,526,133,26);c.stroke()
  type(c,'金葵花理財',1224,75,47,'#ffefe6',419)
  type(c,'SUNFLOWER',1226,131,34,'#f8e7dd',419)
  c.lineWidth=16;c.beginPath();c.arc(158,101,59,0,2*Math.PI);c.stroke()
  type(c,'M',158,105,95,'#f2f1df',87)
 })
 b(8.783,3.385,-.344,12.03,1.34,.163,0x751523)
 plane(8.78,3.38,-.448,11.953,1.294,bank)
 b(8.769,2.668,-.174,12.051,.174,.538,ink)
 plane(8.782,3.318,-.512,13.11,2.483,pink)
 for(let j=0;j<6;j++)b(3.2+2.166*j,3.374,-.456,.015,1.301,.011,0x921420)
 b(10,2.521,-.227,9.275,.205,.204,0x1f1b21)
 for(let j=0;j<68;j++)b(5.68+j*.128,2.522,-.34,.069,.036+rand()*.048,.017,j%7?0xac948a:0x775652)
 screen(10.225,1.375,-.098,8.908,2.407)
 b(4.24,1.346,-.089,3.016,2.507,.164,stone)
 b(4.24,1.453,-.206,2.296,1.248,.088,ink)
 b(4.24,1.453,-.26,2.151,1.146,.044,0x2267a7,.78)
 for(let j=0;j<9;j++)b(3.482+.079*j,1.18,-.294,.068,.1+rand()*.32,.041,0x507392)
 b(3.632,1.56,-.304,.279,.182,.062,0xbd413c)
 b(3.533,1.461,-.359,.147,.216,.058,0xe59863)
 for(let j=0;j<5;j++)b(4.415,1.743-j*.091,-.294,1.268-.091*j,.021,.016,0xd1e2e7)
 for(let x of [4.89,9.438,13.728])plane(x,.162,-.909,7.38,4.661,pink,true)
 // Six vertical runs of metal-framed windows on the tiled bank podium.
 b(7.379,10.238,-.018,14.77,12.403,.126,0x635e55)
 for(let s of [6.717,9.412,12.133,14.832])b(7.381,s,-.11,14.714,.048,.088,0x38393a)
 for(let j=0;j<6;j++){
  const x=1.253+2.452*j
  for(let i=0;i<4;i++){
   const y=5.394+2.692*i
   windowBay(x,y,-.153,1.847,1.783)
   if(i===1){
    const lines=[['公證','Notary'],['律師行','ytt.com.hk'],['鄧',''],['謝',''],['葉',''],['2/F','']][j]
    sign(x,y,-.237,1.768,1.721,'#0b482e','#c1ba91',...lines)
   }
   if(i===3&&j>=3)sign(x,y,-.242,1.759,1.706,'#a59984','#75342a',['財務','大眾','4/F'][j-3])
  }
  if(j<5)b(x+1.217,10.114,-.133,.673,11.84,.073,0x605e5d)
 }
 sign(7.272,15.676,-.137,7.663,1.381,'#797772','#2d2926','宜　興　大　廈','C N T  H O U S E')
 // Toi Shan Centre. First glazed entry, a shuttered bay and the deep shop
 // opening at the east end. The next building (CHI 138) is left untouched.
 axis(232.34,7.53,247.29,5.90)
 b(7.53,4.537,-1.632,15.049,.688,.19,0x98928a,-.23)
 for(let x=0;x<15;x+=.43)b(x,4.552,-1.732,.012,.625,.024,0x635b51)
 b(7.53,4.191,-.817,15.108,.086,1.762,0x665d52)
 for(let j=0;j<18;j++)b(.32+j*.835,4.105,-1.217,.264,.069,.224,lamp)
 b(1.415,1.749,-.074,2.762,3.247,.162,0x413229)
 sign(1.418,3.535,-.148,2.671,1.106,'#503f32','#c6a777','台 山 中 心','TOI SHAN CENTRE   128')
 b(1.372,1.439,-.229,1.951,2.707,.161,ink)
 for(let x of [.954,1.786]){b(x,1.434,-.329,.764,2.404,.101,0x524237,.958);trim(x,1.434,-.421,.797,2.438,.059,metal)}
 plane(1.414,1.414,-.449,1.856,2.64,glass)
 b(3.815,1.56,-.19,1.915,2.877,.39,0x64412a,-.8)
 for(let x of [3.27,4.413])b(x,1.349,-.428,.355,2.419,.112,0x7c211d)
 sign(3.83,3.133,-.456,1.992,.961,'#b55024','#ffecbb','吉野家','YOSHINOYA')
 screen(6.26,1.367,-.359,2.847,2.421)
 sign(6.217,3.124,-.473,2.78,.882,'#1f2020','#c0b891','先 達 數 碼','SINCE 1999')
 shell(10.329,9.327,2.468,3.821,0xb29470)
 for(let j=0;j<5;j++){
  const x=6.646+j*1.804
  b(x,2.324,1.482,.365,.083,2.845,lamp)
  b(x,1.244,2.663,1.609,2.068,.896,0x574d46)
  for(let k=0;k<5;k++){
   b(x,.329+k*.388,2.016,1.612,.054,.477,edge)
   for(let n=-4;n<=4;n++){
    let height=.106+rand()*.201
    b(x+n*.167,.373+k*.388+height*.5,1.996,.139,height,.149,[0x775951,0xe2c4a6,0xa6543d,0x677a81][rand()*4|0])
    b(x+n*.167,.422+k*.388,1.901,.123,.041,.045,0xb39c65)
   }
  }
 }
 for(let x of [5.826,8.131,10.482,12.665,14.917])b(x,1.294,.054,.113,2.495,.232,metal)
 sign(11.401,3.281,-.506,7.017,1.262,'#b09980','#8d241e','優一尚品   UNISO')
 for(let x of [2.148,6.72,11.633])plane(x,.173,-1.314,6.391,4.806,light,true)
 b(7.529,10.324,-.094,14.981,10.906,.216,0x777165,.185)
 for(let h of [6.669,10.151,13.641]){
  for(let [x,w] of [[1.544,1.337],[4.996,2.565],[9.016,2.55],[13.112,2.721]]){
   windowBay(x,h,-.263,w,2.174,rand()<.14)
   if(h<12)for(let j=0;j<4;j++)b(x,h+.954-j*.087,-.382,w,.021,.034,metal)
  }
 }
 for(let y of [5.128,8.374,11.85,15.392])b(7.503,y,-.21,14.984,.059,.16,0x655f55)
 const material=mat(384,384,c=>{
  c.fillStyle='#fffaf5';c.fillRect(0,0,384,384)
  for(let n=0;n<3400;n++){c.fillStyle='rgba(41,27,20,'+rand()*.1+')';c.fillRect(rand()*384,rand()*384,rand()*5,rand()*16)}
  c.fillStyle='#55453435'
  for(let i=0;i<384;i+=12){c.fillRect(i,0,1,384);c.fillRect(0,i,384,1)}
 },{vertexColors:true})
 material.map.wrapS=material.map.wrapT=T.RepeatWrapping
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index)
 group.add(new T.Mesh(geo,shopFinish(material,212.4,3.092)))
 return group
}
