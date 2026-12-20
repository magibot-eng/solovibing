// Hennessy Road, north pavement. Local U increases east, D points toward the rails.
// [source id prefix, first point, last point, street face D, height of replaceable wall]
import {shopGlass} from '../east.js'
const fronts=[
 ['B36754156470',1069.67,-340.96,1090.72,-349.33,0,2.31],
 ['B36770156510',1090.60,-349.58,1099.88,-353.31,0,2.30],
 ['B36787156580',1099.89,-353.34,1117.04,-360.03,0,2.31],
 ['B36805156650',1117.215,-359.787,1134.355,-366.632,0,6.11],
 ['B36817156710',1134.47,-367.08,1151.37,-373.88,0,2.41],
 ['B36838156780',1151.34,-373.96,1169.25,-381.17,0,2.90]
]
export function maskCanalNorth(T,g,id){
 const k=fronts.findIndex(a=>id?.startsWith(a[0]))
 if(k<0||!g.index||g.index.count!==[3615,1452,6342,2064,4695,2175][k])return false
 const [,x,z,X,Z,,ceil]=fronts[k],w=Math.hypot(X-x,Z-z),u=(X-x)/w,v=(Z-z)/w
 const p=g.attributes.position,I=g.index.array,keep=[]
 for(let i=0;i<I.length;i+=3){
  const t=[I[i],I[i+1],I[i+2]]
  const inside=t.every(j=>{
   const dx=p.getX(j)-x,dz=p.getZ(j)-z
   const a=dx*u+dz*v,d=dz*u-dx*v,y=p.getY(j)
   if(a<-.115||a>w+.12||d< -2.33||d>1.2)return false
   // OCBC billboard includes a photographic group. Replace with a building treatment.
   if(k===0&&a>11.75)return y<9.16
   if(k===2&&a<9.15)return y<5.46
   return y<ceil+.064
  })
  if(inside){
   const dot=(j)=>u*(p.getX(j)-x)+v*(p.getZ(j)-z)
   const us=t.map(dot),ys=t.map(j=>p.getY(j))
   if(Math.max(...us)-Math.min(...us)>.055&&Math.max(...ys)-Math.min(...ys)>.06)continue
  }
  keep.push(...t)
 }
 if(!keep.length||keep.length===I.length)return false
 g.setIndex(keep);return true
}
export function buildCanalNorth(T,site){
 const group=new T.Group();group.name='Hennessy Road · north · 1152–1260';site.add(group)
 let X,Z,u,v,L,seed=95302
 function axes(k){
  const [,x,z,xx,zz]=fronts[k];X=x;Z=z;L=Math.hypot(xx-x,zz-z);u=(xx-x)/L;v=(zz-z)/L
 }
 function rand(){return (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296}
 const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(.5,9,7),tube=new T.CylinderGeometry(.5,.5,1,12)
 const V=[],I=[],C=[],rgb=new T.Color()
 const glass=shopGlass(T),steel=0x777476,ivory=0xb8aea0,ebony=0x252630,black=0x111519,brass=0xb4905c,warm=0xffebc8,white=0xeaf7ff,slate=0x3b3b42
 function box(a,b,d,w,h,depth,color,fall=.22,mesh=cube){
  const offset=V.length/3,p=mesh.attributes.position,n=mesh.attributes.normal
  rgb.set(color)
  for(let i=0;i<p.count;i++){
   const x=a+w*p.getX(i),z=d+depth*p.getZ(i)
   V.push(X+u*x-v*z,b+h*p.getY(i),Z+v*x+u*z)
   const m=(.69+.31*n.getZ(i)+.22*n.getY(i)+.057*n.getX(i))*(1+p.getY(i)*fall)
   C.push(rgb.r*m,rgb.g*m,rgb.b*m)
  }
  for(let j of mesh.index.array)I.push(offset+j)
 }
 function texture(w,h,paint,opts={}){
  const c=document.createElement('canvas');c.width=w;c.height=h
  paint(c.getContext('2d'),w,h)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8
  return new T.MeshBasicMaterial({map:m,...opts})
 }
 function plane(a,b,d,w,h,m,flat=false){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),m)
  o.position.set(X+u*a-v*d,b,Z+v*a+u*d)
  o.rotation.set(flat?-Math.PI/2:0,-Math.atan2(v,u),0,'YXZ')
  group.add(o)
 }
 const pool=texture(128,128,c=>{
  const r=c.createRadialGradient(64,64,0,64,64,64)
  for(const [p,g] of [[0,1],[.25,.62],[.54,.21],[1,0]])r.addColorStop(p,'rgba(255,255,255,'+g+')')
  c.fillStyle=r;c.fillRect(0,0,128,128)
 },{transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.24})
 const lit=(color,opacity)=>{const m=pool.clone();m.color.set(color);m.opacity=opacity;return m}
 const amber=lit(0xffcb8e,.19),cool=lit(0xc7eeff,.123),honey=lit(0xffd594,.24)
 const shade=lit(0x090b0c,.81);shade.blending=T.NormalBlending
 function light(a,b,d,w,h,m=amber){plane(a,b,d,w,h,m)}
 function fascia(a,b,d,w,h,label,bg,fg,caption='',font='Helvetica'){
  const m=texture(1024,256,(c,W,H)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   const g=c.createLinearGradient(0,0,0,H)
   for(let [y,k] of [[0,.43],[.07,.08],[.57,.01],[.94,.16],[1,.52]])g.addColorStop(y,'rgba(6,7,12,'+k+')')
   c.fillStyle=g;c.fillRect(0,0,W,H)
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.shadowColor=fg;c.shadowBlur=6
   c.font='bold '+(caption?124:154)+'px '+font+', "PingFang HK"';c.fillText(label,W/2,caption?96:132,934)
   if(caption){c.font='bold 51px Helvetica, "PingFang HK"';c.fillText(caption,W/2,201,915)}
   c.shadowBlur=0;c.globalAlpha=.15;c.fillStyle='#141219'
   for(let k=0;k<670;k++)c.fillRect(rand()*W,rand()*H,rand()*2,rand()*3)
  })
  box(a,b,d-.077,w+.075,h+.073,.14,ebony)
  plane(a,b,d,w,h,m)
 }
 function trim(x,y,z,w,h,t,c){
  for(const side of [-1,1]){
   box(x+side*w/2,y,z,t,h,t,c)
   box(x,y+side*h/2,z,w+t,t,t,c)
  }
 }
 function canopy(a,b,y,d,depth,count,finish,lightColor=warm){
  let x=(a+b)/2,w=b-a
  box(x,y,d+depth/2,w,.078,depth,finish)
  box(x,y-.042,d+depth-.028,w,.087,.063,steel)
  for(let i=0;i<count;i++){
   let p=a+(i+.5)*w/count
   box(p,y-.063,d+.59*depth,.19,.055,.19,ebony,.1,tube)
   box(p,y-.096,d+.59*depth,.138,.028,.138,lightColor,0,tube)
   plane(p,.17,d+.66*depth,2.93,3.94,lightColor===warm?amber:cool,true)
   if(i>0)box(p-w/(count*2),y-.045,d+depth/2,.024,.021,depth,slate)
  }
 }
 function cavity(a,b,h,d,deep,wall,floor,tint=warm){
  const x=(a+b)*.5,w=b-a
  box(x,h/2,d-deep,w,h,.074,wall,.82)
  box(x,.119,d-deep/2,w,.069,deep+.095,floor,-.3)
  box(x,h-.04,d-deep/2,w,.109,deep+.075,wall,-.58)
  for(const p of [a,b])box(p,h/2,d-deep/2,.098,h,deep+.12,wall,-.43)
  box(x,.151,d+.025,w,.048,.19,steel)
  box(x,h+.025,d,w,.138,.2,ebony)
  plane(x,.161,d+.122,w*1.21,.89,shade,true)
  for(let j=0;j<Math.ceil(w/2.12);j++){
   const a1=a+(j+.5)*w/Math.ceil(w/2.12)
   for(let z of [.26,.76])box(a1,h-.124,d-deep*z,Math.min(1.43,w*.52),.048,.149,tint,0)
   light(a1,h-.205,d-.15,2.18,.823,tint===warm?amber:cool)
  }
 }
 function glazing(a,b,h,d,n,color=ebony){
  const x=(a+b)/2,w=b-a
  plane(x,h/2+.087,d,w-.056,h-.19,glass)
  trim(x,h/2+.076,d+.048,w-.039,h-.136,.061,color)
  for(let i=1;i<n;i++)box(a+w*i/n,h/2,d+.019,.046,h,.055,color)
  for(let p of [x-.123,x+.123])box(p,1.139,d+.091,.032,.546,.033,steel,.22,tube)
  box(x,.316,d+.027,w-.054,.035,.046,color)
 }
 const shutters=texture(128,768,(c,w,h)=>{
  c.fillStyle='#272729';c.fillRect(0,0,w,h)
  for(let i=0;i<h;i+=15){
   const g=c.createLinearGradient(0,i,0,i+15)
   for(const [p,k] of [[0,'#252329'],[.14,'#6b6460'],[.83,'#47464b'],[1,'#1b1b22']])g.addColorStop(p,k)
   c.fillStyle=g;c.fillRect(0,i,w,15)
  }
  c.fillStyle='#1d191966';for(let j=0;j<65;j++)c.fillRect(rand()*w,rand()*h,1,rand()*20)
 })
 function closed(a,b,h,d){
  const w=b-a,x=(a+b)/2
  box(x,h*.5,d-.23,w,h,.19,ebony)
  plane(x,h*.5+.076,d-.113,w-.03,h-.151,shutters)
  trim(x,h*.5+.076,d,w,h-.151,.094,slate)
  box(x,.184,d,w,.148,.131,ebony)
  plane(x,.165,d,w*1.28,1.51,shade,true)
 }
 function bank(a,b,d,h,color){
  const w=b-a,x=(a+b)*.5
  cavity(a,b,h,d,2.58,0x474648,0x837d76,white)
  const m=Math.max(1,Math.floor(w/3.56))
  for(let i=0;i<m;i++){
   let p=a+.95+i*1.24
   box(p,1.09,d-1.725,1.048,1.94,.614,0xa09e99)
   box(p,1.4,d-1.407,.806,.741,.142,slate)
   box(p,1.46,d-1.331,.58,.458,.024,0x8cc6e6,-.38)
   box(p,1.056,d-1.218,.684,.047,.346,0x29292a)
   box(p,.843,d-1.392,.451,.071,.062,0x121213)
   box(p,h-.338,d-1.261,1.07,.218,.088,color)
   for(let j=0;j<3;j++)box(p,1.511-j*.063,d-1.314,.347,.015,.013,white)
  }
  box(b-.711,1.133,d-.95,.916,1.965,.082,0xede8db,-.64)
  box(b-.711,1.691,d-.897,.763,.452,.041,color)
  for(let j=0;j<6;j++)box(b-.813,1.285-j*.08,d-.902,.524-.025*j,.021,.027,0x77777a)
  // Ceiling grid, shutters, notices and security gate behind cash machines.
  const start=a+m*1.24+.6,span=b-start
  box(start+span*.5,h*.553,d-2.083,span-.08,h*.858,.106,0x262931,.65)
  for(let j=0;j<16;j++)box(start+span*.5,.43+j*.102,d-2.008,span-.15,.035,.065,0x777676)
  for(let j=start+.21;j<b-.21;j+=1.03){
   box(j,h*.54,d-1.92,.051,h*.85,.073,steel)
   box(j,h*.47,d-1.92,.29,.176,.047,0xaea699)
  }
  for(let j=a+.43;j<b-.3;j+=.726)box(j,h-.128,d-1.25,.021,.034,2.404,slate)
  box(x,h-.11,d-.068,w-.108,.174,.088,slate)
  for(let i=0;i<w*2-2;i++)box(a+.537+i*.5,.758,d-.12,.18,.057,.012,0xb0aba2)
  glazing(a+.057,b-.057,h,d-.14,Math.max(2,Math.floor(w/1.36)),steel)
  box(x,1.09,d-.11,w,.045,.046,0xb4c3c4)
  plane(x,.165,d+.47,w*1.05,3.37,cool,true)
 }
 function jewel(a,b,h,d,watch=false){
  const w=b-a,x=(a+b)/2,deep=2.63
  cavity(a,b,h,d,deep,watch?0x413e3c:0x66322c,0x806e61)
  const n=Math.max(2,Math.floor(w/1.89))
  for(let i=0;i<n;i++){
   const p=a+(i+.5)*w/n,width=w/n-.12
   const velvet=watch?0x242328:i%2?0x72302d:0x492a24
   box(p,h*.56,d-2.449,width,1.475,.138,velvet)
   trim(p,h*.56,d-2.368,width-.041,1.448,.041,brass)
   for(let j=0;j<3;j++){
    box(p,.735+j*.398,d-2.179,width-.132,.046,.387,brass)
    for(let t=-2;t<=2;t++){
      const xx=p+t*(width-.17)/5
      box(xx,.921+j*.398,d-2.174,(width-.32)/5,.216,.157,t%2?0x856141:0x492d23,.39)
      box(xx,.94+j*.398,d-2.06,.101,.124,.064,0xeabb70,.55,orb)
     }
   }
   if(n>2&&i===Math.floor(n/2))continue
   box(p,.535,d-.593,width,.798,.736,velvet)
   box(p,.917,d-.594,width,.053,.762,0xfadc9a)
   for(let j=0;j<4;j++){
    let xx=p+width*((j+.5)/4-.5)
    if(watch){
     box(xx,1.057,d-.47,.113,.189,.088,ivory)
     box(xx,1.109,d-.409,.128,.128,.062,brass,.05,orb)
     box(xx,1.109,d-.381,.093,.093,.012,0x262329,.13,orb)
    }else{
     box(xx,1.096,d-.559,.218,.327,.169,ivory,.5,orb)
     box(xx,1.144,d-.492,.176,.093,.071,0xfeb343,.34,orb)
    }
   }
   box(p,1.315,d-.595,width,.033,.717,brass)
   for(let u of [-1,1])box(p+u*width*.36,1.068,d-.187,.176,.078,.023,ivory)
   box(p,.594,d-.19,width-.128,.046,.025,brass)
   trim(p,1.122,d-.225,width,.427,.03,brass)
   for(let j=0;j<3;j++)box(p+(j-1)*width*.32,h-.24,d-.48,.078,.082,.078,0xffebb4,.15,orb)
   light(p,1.14,d-.20,width*1.35,1.1,honey)
  }
  glazing(a+.035,b-.035,h,d-.044,n+1,brass)
  plane(x,.173,d+.83,w+1.9,3.31,honey,true)
 }
 // Cantilevered restaurant windows, low seating and suspended shades.
 function dining(a,b,h,d,col){
  let x=(a+b)/2,w=b-a
  cavity(a,b,h,d,3.08,0x593b31,0x43362e)
  for(let i=0;i<Math.floor(w/2);i++){
   const p=a+w*(i+.5)/Math.floor(w/2)
   box(p,.538,d-1.05,.118,.81,.118,slate)
   box(p,.966,d-1.08,1.136,.096,.769,0xb37e50)
   for(let side of [-1,1]){
    const xx=p+side*.717
    box(xx,.571,d-1.12,.414,.128,.508,col)
    box(xx,.839,d-1.36,.422,.581,.085,col)
    for(let u of [-1,1])box(xx+u*.143,.343,d-1.119,.056,.437,.066,trimCol)
    box(p+side*.261,1.05,d-1.123,.222,.11,.222,ivory,.3,orb)
   }
   box(p,h-.302,d-1.44,.018,.51,.018,black)
   box(p,h-.549,d-1.44,.367,.173,.367,col,.1,tube)
   box(p,h-.641,d-1.44,.25,.079,.25,warm,0,orb)
   light(p,h-.688,d-1.41,.92,.83,honey)
  }
  glazing(a+.046,b-.046,h,d-.032,Math.round(w/1.68))
 }
 const trimCol=0x302d28
 // 1152–1175: two broad tenancies with a narrow entrance between them.
 axes(0)
 dining(.57,9.28,2.242,-.073,0x8c1b23)
 box(5.67,1.22,.026,.732,2.43,.434,0x701824)
 fascia(4.94,2.554,.408,8.93,.625,'譚 仔 三 哥    TAMJAI','#7e1822','#fce9dc')
 for(let i=0;i<3;i++)box(1.26+2.98*i,1.205,.009,1.081,.369,.018,0x812633)
 closed(9.91,11.03,2.219,-.115)
 bank(11.92,22.56,-.048,2.33,0xc83222)
 fascia(17.24,3.036,.292,10.704,1.265,'OCBC         華僑銀行','#bf2a16','#fff2e5')
 // The reference ad carries photographed people. Use plain illuminated cladding above the branch.
 box(17.231,6.397,.12,10.694,5.456,.176,0x938b83,-.91)
 for(let i=0;i<4;i++)box(13.22+i*2.66,6.397,.22,.023,5.39,.043,0x66615e)
 for(let i=0;i<6;i++){
  const x=12.9+i*1.742
  box(x,8.85,.40,.204,.122,.46,slate)
  light(x,8.43,.271,2.411,2.477,cool)
 }
 axes(1)
 bank(.38,3.59,-.06,2.14,0xa73122)
 fascia(1.93,2.858,.405,3.93,1.259,'大眾銀行（香港）','#e6ded2','#922d2e','PUBLIC BANK')
 closed(3.91,5.48,2.293,-.103)
 closed(5.84,9.66,2.054,-.301)
 canopy(.15,L-.15,4.955,0,2.89,4,0x625d56,white)
 // 1185–1203: twin-level cream shop, stairs and Fubon branch.
 axes(2)
 dining(.05,8.83,2.34,0,0x705341)
 box(4.407,3.824,-.073,8.83,3.056,.21,0xb69d82)
 for(let a of [1.919,6.822]){
  box(a,4.02,.054,3.055,1.42,.126,0x40393a)
  trim(a,4.02,.15,3.062,1.418,.054,steel)
  for(let j=0;j<3;j++)box(a+(j-1)*.864,4.319,.137,.51,.047,.045,0xebc391)
  plane(a,4.026,.193,3,1.38,glass)
 }
 box(4.489,1.32,.042,1.501,2.566,.166,0xa2927f)
 closed(8.88,10.83,2.352,-.21)
 bank(11.18,18.323,.36,2.221,0x2063a0)
 fascia(14.585,2.807,.912,7.44,1.137,'富邦銀行   FubonBank','#135e9e','#eafaff')
 box(14.616,4.204,.684,7.44,1.549,.236,0x788b98,.48)
 for(let i=0;i<6;i++)box(11.591+i*1.22,4.21,.819,1.18,1.441,.026,0x708495,.7)
 // 1203–1222: jewellery, secured shutter, convenience store, building recess.
 axes(3)
 jewel(.031,4.166,2.39,0)
 fascia(2.116,3.746,.109,4.128,2.576,'珠 寶 金 行','#584637','#ecc995')
 closed(4.24,9.351,2.692,-.116)
 box(6.81,3.703,.019,5.2,2.091,.19,0x754331)
 closed(15.003,L,2.39,-.14)
 cavity(9.425,14.951,2.38,0,3.498,0x87969a,0x858582,white)
 const drinks=texture(768,512,(c,W,H)=>{
   c.fillStyle='#132020';c.fillRect(0,0,W,H)
   for(let y=0;y<6;y++){
    for(let x=0;x<26;x++){
     const tone=['#8c3430','#eeb23c','#efdcc2','#7eae55','#365277','#ba6d39'][Math.floor(rand()*6)]
     c.fillStyle=tone;c.fillRect(2+x*29,18+y*84,25,59)
     c.fillStyle='#f2efe5';c.fillRect(3+x*29,33+y*84,22,10)
     c.fillStyle='#324043';c.fillRect(7+x*29,12+y*84,14,7)
    }
    c.fillStyle='#7a929b';c.fillRect(0,78+y*84,W,6)
   }
 })
 plane(12.157,1.202,-3.408,5.33,2.06,drinks)
 for(let i=0;i<4;i++){
  box(10.116+i*1.353,1.05,-1.961,1.255,1.824,.19,steel)
  plane(10.116+i*1.353,1.106,-1.85,1.209,1.671,drinks)
  box(10.116+i*1.353,2.227,-.32,.954,.046,.173,white,0)
 }
 glazing(9.46,14.91,2.392,-.048,5)
 box(12.16,3.05,-.041,5.632,1.293,.262,0xfbf5eb)
 for(let [y,c]of [[3.51,0xe2692a],[3.08,0x287252],[2.76,0xb83f2c]])box(12.162,y,.105,5.609,.157,.036,c)
 const seven=texture(256,256,(c,w,h)=>{
  c.fillStyle='#eee8db';c.fillRect(0,0,w,h)
  c.fillStyle='#c04521';c.font='900 251px Helvetica';c.fillText('7',57,221,143)
  c.fillStyle='#e68b26';c.fillRect(69,49,120,20)
  c.fillStyle='#efe8dd';c.fillRect(20,119,216,42)
  c.fillStyle='#024d39';c.font='900 39px Helvetica';c.fillText('ELEVEN',52,154,152)
 })
 box(12.161,3.08,.17,1.34,1.294,.113,slate)
 plane(12.161,3.08,.238,1.248,1.237,seven)
 for(let i=0;i<3;i++){
  box(10.934+i*1.183,.489,-.73,.844,.65,.642,0x795647)
  box(10.934+i*1.183,.815,-.732,.862,.047,.68,0xcba379)
  for(let j=0;j<4;j++)box(10.642+i*1.183+j*.184,.958,-.723,.144,.226,.155,[0x925128,0x7b3731,0x484d39,0x9a8e76][j])
 }
 // Small, partially screened utility shutter beside the convenience store.
 box(6.867,3.187,.179,3.144,.575,.118,0x4c3934)
 for(let x=5.58;x<8.32;x+=.69)box(x,3.185,.257,.527,.33,.008,0xd3c6ac)
 for(let x of [4.42,9.15])box(x,2.706,.226,.088,5.41,.113,steel)
 for(let y of [2.804,4.556])box(6.811,y,.239,4.869,.055,.065,steel)
 for(let x=5.53;x<8.58;x+=1.34)box(x,1.409,-.063,.038,2.42,.094,0x3c4142)
 box(7.142,1.285,-.048,.169,.198,.091,slate)
 
 box(9.469,4.913,-.301,L,2.414,.245,0x615448)
 for(let x=4.31;x<L;x+=1.995)box(x,4.975,.016,.053,2.327,.074,slate)
 box(16.711,3.078,.029,3.56,1.694,.159,0x312f30)
 for(let x of [.08,4.2,9.38,14.98,L-.07])box(x,3.05,.042,.149,6.09,.211,steel)
 canopy(0,L,6.038,0,2.514,8,0x817970)
 // 1222–1240: stairs, watch displays, jewellery and a slatted restaurant sign.
 axes(4)
 closed(.03,2.873,2.36,-.83)
 cavity(3.004,6.56,2.211,.023,2.865,0x70635a,0x706359)
 for(let i=0;i<9;i++){
  box(4.81,.191+i*.149,-.38-i*.267,2.76,.173,.281,0x887e6f)
  box(4.81,.273+i*.149,-.26-i*.267,2.76,.022,.04,0xc6bca0)
 }
 jewel(6.69,17.406,2.108,.32)
 fascia(12.021,2.594,.524,10.68,.794,'六福珠寶   LUKFOOK JEWELLERY','#452a27','#f5cf97')
 fascia(3.288,2.717,.463,6.36,.619,'24/7   FITNESS','#366564','#e3f1e9')
 closed(17.43,L-.01,2.195,-.024)
 canopy(.07,L-.11,3.024,.409,2.376,9,0x74695c)
 // Restore the elevated sign in the photographed fascia plane.
 for(let x=1.237;x<18.703;x+=.142)box(x,4.76,2.82,.082,1.872,.046,0x725240)
 fascia(7.482,4.729,2.956,8.72,1.61,'粵 翠 苑 酒 家','#68402d','#71af66')
 fascia(12.161,3.537,2.919,11.747,.634,'六福珠寶  LUKFOOK JEWELLERY','#606975','#f4f1dc')
 // 1240–1260: restaurant, narrow lobby, apparel and watch dealer.
 axes(5)
 dining(.087,4.709,2.497,-.122,0x523128)
 closed(5.09,6.295,2.706,-.246)
 box(10.257,1.392,-.041,.807,2.796,.163,0x514948)
 for(let j=0;j<5;j++)box(9.97+j*.143,1.424,.054,.03,2.644,.051,0x736350)
 cavity(6.32,8.337,2.746,.045,2.441,0x554d45,0x625f55)
 box(7.348,1.239,-1.985,1.679,2.284,.146,0x37383e)
 box(7.346,1.409,-1.883,.031,2.2,.074,brass)
 for(let x of [6.399,8.248])box(x,1.41,-.038,.12,2.785,.16,brass)
 box(7.348,2.688,-.91,1.24,.083,.15,warm)
 box(7.348,2.311,-1.798,.419,.123,.063,ivory)
 for(let i=0;i<4;i++)box(7.348,.173+.092*i,-.19-.246*i,1.94,.109,.246,0x686056)
 glazing(6.559,8.201,2.601,-1.34,2,steel)
 closed(8.599,9.925,2.784,-.382)
 cavity(10.683,17.444,2.461,-.119,2.43,0x443528,0x8f755d)
 for(let j=0;j<7;j++){
  let x=11.293+j*.882
  box(x,1.223,-1.756,.606,1.258,.286,[0xadb5b5,0x714534,0x4f4840,0xc4a99c][j%4],.66)
  box(x,1.845,-1.771,.674,.204,.352,ivory,.43,orb)
  box(x,2.189,-.874,.172,.08,.172,warm,0,tube)
 }
 glazing(10.7,17.395,2.496,-.2,5)
 jewel(15.004,19.291,2.488,.057,true)
 fascia(12.966,3.089,.214,4.236,1.175,'TIMELY','#211e22','#fff5dd','FASHION')
 fascia(17.146,3.079,.199,4.081,1.19,'TUDOR','#120e10','#fff2e6','♦')
 canopy(.06,L-.02,3.734,.078,2.435,8,0x706e69)
 // The photographed side walls end in dark party-wall reveals.
 for(let k=0;k<6;k++){
  axes(k)
  const top=[9.11,2.31,5.42,6.11,2.42,2.91][k]
  box(L/2,top*.5,-3.61,L,top,.12,0x16181a)
  for(let x of [.026,L-.026])box(x,top/2,-1.72,.079,top,3.56,0x383435)
 }
 // Batch repeated ambient planes while keeping individual reflective window coordinates.
 const shared=new Map()
 for(const o of [...group.children]){
  if(o.material===glass)continue
  if(!shared.has(o.material))shared.set(o.material,[])
  shared.get(o.material).push(o)
 }
 for(const [material,parts] of shared){
  if(parts.length<2)continue
  const geom=new T.BufferGeometry(),points=[],uv=[],indices=[]
  for(const o of parts){
   o.updateMatrix();const old=o.geometry.applyMatrix4(o.matrix),offset=points.length/3
   points.push(...old.attributes.position.array);uv.push(...old.attributes.uv.array)
   for(const n of old.index.array)indices.push(offset+n)
   group.remove(o);old.dispose()
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(indices)
  group.add(new T.Mesh(geom,material))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I)
 group.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true})))
 return group
}
