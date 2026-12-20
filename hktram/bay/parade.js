// Street-facing planes on the south side of Yee Wo Street.
// Dimensions from 11-SW-10D; the signage dates and limits are in parade.md.
import {shopGlass,shopFinish} from '../east.js'
const list=[
 ['B3714715645',1481.49,-350.15,1459.26,-357.82,5.11],
 ['B3712915648',1457.43,-357.92,1448.86,-360.78,5.14],
 ['B3711815658',1449,-361.09,1436.03,-365.57,3.02],
 ['B3709915657',1435.71,-365.86,1417.01,-371.97,6.53],
 ['B3707915676',1417.01,-371.97,1387.5,-382.2,6.53]
]
export function maskParade(T,g,id){
 if(id.startsWith('B3716415647')&&g.index?.count>1890){
  const a=g.index.array
  g.setIndex([...a.slice(0,3*627),...a.slice(3*629,3*630),...a.slice(3*631)])
 }
 const entry=list.find(([n])=>id.startsWith(n))
 if(!entry||!g.index)return
 const [name,X,Z,x,z,H]=entry,p=g.attributes.position,I=g.index.array,L=Math.hypot(x-X,z-Z),u=(x-X)/L,v=(z-Z)/L
 const keep=[]
 for(let i=0;i<I.length;i+=3){
  let k=[I[i],I[i+1],I[i+2]]
  const inBay=k.every(j=>{
   const dx=p.getX(j)-X,dz=p.getZ(j)-Z
   return dx*u+dz*v>-.68&&dx*u+dz*v<L+.98&&Math.abs(dz*u-dx*v)<(name==='B3707915676'?3.1:.24)&&p.getY(j)<H+.12
  })
  if(!inBay)keep.push(...k)
 }
 if(keep.length)g.setIndex(keep)
}
export function buildParade(T,site){
 const P=[],K=[],C=[],unit=new T.BoxGeometry(),dome=new T.SphereGeometry(.5,8,5),rgb=new T.Color()
 const group=new T.Group();group.name='Yee Wo south';site.add(group)
 let seed=1768,X,Z,u,v,w
 function r(){return (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296}
 function align(x,z,a,b){X=x;Z=z;w=Math.hypot(a-x,b-z);u=(a-x)/w;v=(b-z)/w}
 function box(x,y,z,width,height,depth,col,slope=.35,obj=unit){
  const p=obj.attributes.position,n=obj.attributes.normal,start=P.length/3
  rgb.set(col)
  for(let i=0;i<p.count;i++){
   const a=x+width*p.getX(i),b=z+depth*p.getZ(i)
   P.push(X+a*u-b*v,y+p.getY(i)*height,Z+a*v+b*u)
   const l=(.71+n.getZ(i)*.23+n.getY(i)*.17+n.getX(i)*.102)*(1+p.getY(i)*slope)
   C.push(rgb.r*l,rgb.g*l,rgb.b*l)
  }
  for(let ix of obj.index.array)K.push(start+ix)
 }
 function surface(width,height,fn,opts={}){
  const c=document.createElement('canvas');c.width=width;c.height=height
  const ctx=c.getContext('2d');fn(ctx,width,height)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  return new T.MeshBasicMaterial({map:tex,...opts})
 }
 const glass=shopGlass(T),lights=surface(160,160,c=>{
  const h=c.createRadialGradient(80,80,0,80,80,80)
  for(const [s,a] of [[0,1],[.23,.57],[.52,.163],[1,0]])h.addColorStop(s,'rgba(255,239,208,'+a+')')
  c.fillStyle=h;c.fillRect(0,0,160,160)
 },{transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.19})
 const shadow=lights.clone();shadow.color.set(0x080708);shadow.blending=T.NormalBlending;shadow.opacity=.93
 const trim=0x938a79,iron=0x323034,grey=0x565357,lamp=0xfff3d8
 function panel(x,y,z,l,h,m,flat=false){
  const o=new T.Mesh(new T.PlaneGeometry(l,h),m)
  o.position.set(X+x*u-z*v,y,Z+x*v+z*u)
  o.rotation.set(flat?-Math.PI/2:0,-Math.atan2(v,u),0,'YXZ');group.add(o)
 }
 function fascia(x,y,z,l,h,title,bg,fg,sub=''){
  const m=surface(1024,256,c=>{
   c.fillStyle=bg;c.fillRect(0,0,1024,256)
   c.fillStyle=fg;c.font='bold '+(sub?113:169)+'px Helvetica, PingFang HK';c.textAlign='center'
   c.shadowBlur=9;c.shadowColor=fg;c.fillText(title,512,sub?126:184,941)
   if(sub){c.font='bold 65px Helvetica';c.fillText(sub,512,213,940)}
   c.globalAlpha=.15;c.fillStyle='#000';for(let j=0;j<480;j++)c.fillRect(1024*r(),256*r(),1+r()*2,1)
  })
  box(x,y,z-.132,l+.057,h+.092,.238,iron)
  panel(x,y,z,l,h,m)
  if(fg[1]>'a')panel(x,y,z+.035,l*1.3,h*1.6,lights)
 }
 const gates=new Map()
 function grating(x,y,z,l,h,n){
  box(x,y,z,l,h,.082,0x2a2927)
  if(!gates.has(n)){
   const t=surface(256,n*9,(g,W,H)=>{
    g.fillStyle='#46433e';g.fillRect(0,0,W,H)
    for(let j=0;j<n;j++){
     let c=g.createLinearGradient(0,9*j,0,j*9+9)
     c.addColorStop(0,'#32312e');c.addColorStop(.2,'#6b675f');c.addColorStop(.48,'#756f63');c.addColorStop(.94,'#47443f')
     g.fillStyle=c;g.fillRect(0,j*9,W,9)
    }
    let edge=g.createLinearGradient(0,0,W,0)
    for(let [k,c] of [[0,'#1914197e'],[.073,'#231d1b08'],[.72,'#544c3e08'],[1,'#1912138d']])edge.addColorStop(k,c)
    g.fillStyle=edge;g.fillRect(0,0,W,H)
   })
   gates.set(n,t)
  }
  panel(x,y,z+.068,l-.018,h-.022,gates.get(n))
  box(x,y-h*.5+.063,z+.101,l-.024,.098,.087,0x484642)
  for(let k of [-1,1])box(x+k*(l*.5-.046),y,z+.107,.067,h,.109,0x4c4741)
 }

 function display(x,y,z,span,type){
  const col=[0xc9ad85,0x9b6852,0xab8864,0x9a9a96,0xd2bf9b][type]
  box(x,y,z,span,.057,.37,col)
  for(let a=x-span*.46;a<x+span*.43;a+=.17+r()*.22){
   let size=.11+r()*.24,color=[0xcdc3ab,0x8e543e,0x3a3f4b,0x174857,0xc2ab8c,0x94865c][r()*6|0]
   if(type===0){
    box(a,y+.051,z,.16,.047,.186,0x392f25)
    box(a,y+.102,z,.061,.105,.096,0xe2c282)
   }else if(type===1){
    box(a,y+.2,z,.124,.357,.02,color)
    box(a,y+.39,z,.131,.033,.088,0xa4a2a0)
   }else{
    box(a,y+size/2,z,.14,size,.127,color)
    box(a,y+size*.55,z+.066,.112,size*.427,.01,0xdbdac5)
   }
  }
 }
 function suite(lo,hi,H,kind,title,bg,fg){
  const x=(hi+lo)*.5,l=hi-lo,D=3.36+r()*1.13,bright=kind!==4,h=Math.min(H-1,3.66)
  box(x,.165,-D/2,l,.046,D+.32,0x938878)
  box(x,h+.038,-D/2,l,.102,D+.38,0x65584e)
  box(x,h/2,-D,l,h,.134,bright?0x918678:0x372d2b,.95)
  box(x,(H+h)/2,-.13,l,H-h,.313,bg)
  for(let a of [lo+.068,hi-.068]){
   box(a,H/2,-D/2,.12,H,D+.29,trim,.47)
   box(a,H/2,.08,.141,H,.228,iron)
   panel(a,.159,.13,1.78,2.42,shadow,true)
  }
  if(title)fascia(x,h+.475,.188,l-.071,.88,title,bg,fg)
  if(H>h+1.6)grating(x,h+(H-h+1)*.5,.091,l-.212,H-h-1.23,9)
  if(kind===4){
   grating(x,h*.5+.095,-.076,l-.26,h-.185,44)
   return
  }
  for(let k=0;k<3;k++){
   box(x,h-.054,-.67-k*.86,.69*l,.042,.084,k===1?0xffddab:lamp)
   if(k===0)panel(x,h-.085,-.032,l,.645,lights)
  }
  let panes=Math.max(2,Math.round(l/1.47))
  for(let j=1;j<panes;j++)box(lo+l*j/panes,h*.5+.094,.028,.052,h-.181,.098,iron)
  box(x,h-.36,.026,l,.046,.086,iron)
  panel(x,h*.5+.104,-.019,l-.18,h-.21,glass)
  if(kind===5||kind===6){
   // Banking hall with a deep vestibule, wayfinding bands and recessed cash machines.
   const isDBS=kind===5,tone=isDBS?0xaa3429:0x981d1b
   box(x,h*.5,-D+.05,l-.136,h,.077,0x332f30)
   for(let j=0;j<panes;j++){
    const a=lo+l*(j+.5)/panes
    if(j===panes-2||j===panes-3){
     box(a,1.64,-.61,l/panes-.04,2.876,.08,0x252327)
     box(a,1.754,-.544,l/panes-.115,2.365,.058,0x574e48)
     for(let k=0;k<2;k++)box(a,1.384+k*.067,-.488,l/panes,.036,.036,0xaa9e87)
     box(a+(j===panes-2?-.47:.47),1.537,-.421,.042,.698,.059,0xc3ba9c)
    }else{
     box(a,1.614,-1.153,l/panes-.02,2.845,.521,0x504b46)
     box(a,2.59,-.861,l/panes-.038,.258,.072,tone)
     box(a,1.45,-.86,1.128,1.79,.189,0x3e4045)
     box(a,1.58,-.742,.832,.531,.078,0x151a1c)
     box(a,1.579,-.698,.671,.379,.031,j%2?0x85989c:0x9caab7)
     box(a,1.111,-.653,.971,.096,.308,0x988b76)
     box(a,.91,-.741,.423,.072,.104,0x18181a)
     for(let k=0;k<4;k++)box(a-.173,1.686-.042*k,-.671,.236,.015,.016,0x343535)
    }
   }
   for(let j=0;j<13;j++)box(x,h-.363+j*.046,-.382,l-.112,.022,.11,0x746858)
   for(let j=0;j<panes;j++)box(lo+(j+.5)*l/panes,h-.143,-.021,.238,.027,.202,0xfff3c8)
   box(x,.252,.034,l,.145,.156,0x756c61)
   return
  }
  if(kind===1||kind===0){
   box(x,h*.55,-D+.08,l-.57,h*.78,.081,kind?0x657171:0x593926)
   for(let i=-1;i<=1;i++){
    box(x+l*.26*i,h*.62,-D+.16,.215*l,h*.5,.095,kind?0xcbd1d7:0xb49a6c)
    for(let k=0;k<3;k++)box(x+l*.26*i,h*.61-k*.093,-D+.21,.162*l,.041,.023,0x4e595c)
   }
  }
  let d=lo+.52,idx=0
  while(d<hi-1.21){
   const L=Math.min(hi-d-1.08,1.16+r()*.43),z=-.89-r()*.327
   if(L>.45){
    box(d+L/2,.594,z,L,.809,.62,kind===1?0xb2afa8:0x635447)
    box(d+L/2,.984,z,L+.049,.06,.68,0xc9b89e)
    display(d+L/2,1.026,z,L,kind)
    if(kind>1)for(let v=0;v<4;v++)display(d+L/2,.63+v*.48,-D+.49,L,kind)
    panel(d+L/2,.208,z,L+1.29,1.3,shadow,true)
   }
   d+=L+.18;idx++
  }
  for(let i of [-1,1])box(hi-.76+i*.076,1.375,.082,.035,.39,.04,0xbdb093)
  panel(x,.167,.33,l*1.45,4.88,lights,true)
 }
 // Keep the verified crease between Hang Seng, csl and the smaller retail units.
 align(...list[0].slice(1,5))
 box(w*.5,2.55,-.235,w,4.99,.409,0x231f21)
 fascia(w*.5,3.61,.195,w-.05,.893,'恒 生 銀 行     HANG SENG BANK','#426328','#eff7df')
 box(w*.5,4.126,.914,w,.17,2.07,0x7e7970)
 box(w*.5,4.135,1.975,w,.22,.085,0xccc8bc)
 for(let k=0;k<6;k++)box(w*.5,4.358+k*.151,.152,w,.061,.377,0x8f9592)
 for(let j=0;j<9;j++){
  const a=w*(j+.5)/9
  box(a-w/18,1.722,.135,.134,3.102,.262,0x483836)
  box(a,4.015,1.12,.304,.057,.123,lamp)
  if(j<2||j>6){
   grating(a,1.616,.022,w/9-.122,2.94,39)
   continue
  }
  box(a,1.564,.005,w/9-.05,2.816,.062,j===4?0x7b766c:0x4c4845)
  box(a,1.503,.057,w/9-.106,.563,.034,0xaba8a0)
  panel(a,1.649,.105,w/9-.102,2.937,glass)
  if(j===3||j===4)box(a+(j===3?1.07:-1.07),1.541,.201,.035,.653,.059,0xafa78d)
  panel(a,.159,.671,3.216,2.43,shadow,true)
 }
 align(...list[1].slice(1,5));suite(0,w,5.13,4,'csl.','#ad722b','#fffeec')
 align(...list[2].slice(1,5));suite(.01,4.83,3.01,2,'','#435047','#ffe4aa')
 suite(4.83,8.85,3.02,1,'','#574c43','#faf7e8')
 suite(8.85,w,3.01,0,'','#c6b399','#212024')
 align(...list[3].slice(1,5))
 suite(.02,1.71,6.52,3,'','#473934','#ede7cf')
 suite(1.71,8.79,6.52,5,'星 展 銀 行    DBS','#272224','#f9f1dc')
 suite(8.79,14.25,6.52,2,'位元堂','#563526','#fff1c5')
 // South frontage in HUIE 505 BARWOO's May 2024 tram view.
 suite(14.25,17.21,6.52,3,'1O1O','#f0bd1a','#12171a')
 function entry(a,b,height,title,sub){
  const x=(a+b)/2,l=b-a,trim=0xb7a898,stone=0x786e62
  box(x,(height+6.52)/2,-.18,l,6.52-height,.41,0x2b2524)
  box(x,1.875,-4.34,l,3.74,.16,0x4e3628)
  box(x,.475,-2.62,l,.13,3.49,stone)
  for(let sign of [-1,1]){
   box(x+sign*(l/2-.076),1.96,-2.01,.157,3.87,4.52,trim)
   box(x+sign*(l/2-.089),.376,.148,.197,.46,.25,stone)
   box(x+sign*(l/2-.154),1.701,-2.57,.085,1.864,2.562,0x41291b)
   for(let i=0;i<5;i++)for(let k=0;k<4;k++)
    box(x+sign*(l/2-.201),1.09+k*.421,-1.61-i*.472,.023,.372,.427,(i+k)%3?0x968676:0xb7b0a0)
  }
  for(let i=0;i<3;i++){
   box(x,.23+i*.124,-.035-i*.342,l-.278,.13,.343,stone)
   box(x,.285+i*.124,.133-i*.342,l-.297,.024,.023,0xc5b295)
  }
  box(x,height+.05,-2.02,l,.087,4.31,0x76695e)
  for(let i=0;i<3;i++)box(x,height-.027,-.44-i*1.53,l*.38,.089,.36,0xffdba4)
  box(x,1.79,-4.207,l*.585,1.83,.11,0x302821)
  for(let k=0;k<4;k++)box(x,1.17+k*.42,-4.138,l*.54,.329,.035,0x9d886d)
  if(title)fascia(x,height+.386,.268,l-.062,.93,title,'#bba58c','#4b3025',sub)
  panel(x,.158,.418,l*1.28,1.34,shadow,true)
 }
 // Narrow dark return beside the phone shop. The larger hall belongs farther west.
 const bay=(w+17.21)*.5,gap=w-17.21
 box(bay,4.78,-.236,gap,3.43,.394,0x29262b)
 box(bay,1.612,-2.116,gap,3.01,.095,0x201916)
 box(bay,.169,-1.06,gap,.05,2.26,0x615045)
 for(let k of [-1,1])box(bay+k*(gap/2-.087),1.58,-1.014,.174,2.89,2.203,0x5e4538)
 box(bay,2.817,.011,gap-.058,.607,.139,0x5d3826)
 for(let k=0;k<5;k++)box(bay-.63+k*.303,2.827,.095,.163,.086,.026,0xb89778)
 box(bay+.377,1.418,-1.991,.663,.885,.079,0x4d4741)
 box(bay+.377,1.417,-1.943,.56,.687,.042,0x716659)
 panel(bay,.163,.263,2.824,2.16,shadow,true)
 // Window air conditioners in two rows on open angle brackets.
 for(let a of [11.67,13.12,14.62,16.02,17.56,18.77]){
  const y=4.94+.06*Math.sin(a*4)
  box(a,5.406,.157,1.337,1.89,.391,0x17191a)
  for(let j=0;j<(a>17?2:1);j++){
   const b=y+.834*j
   box(a,b,.476,1.064,.71,.573,j?0x949289:0x827c70)
   box(a-.129,b,.781,.615,.614,.053,0x292a27)
   for(let k=0;k<13;k++)box(a-.129,b-.292+.049*k,.817,.62,.019,.01,0x7b766f)
   for(let k of [-1,1])box(a+k*.387,b-.388,.447,.037,.05,.825,0x29292b)
   box(a+.355,b+.184,.773,.168,.053,.047,0xb3b6ae)
  }
 }
 box(16.99,4.95,.918,.12,.106,1.385,iron)
 box(16.99,4.422,1.481,.194,1.212,1.193,iron)
 align(...list[4].slice(1,5))
 suite(0,3.74,6.53,2,'大 師 家','#e7dfd2','#375235')
 entry(3.74,6.598,2.94,'英 光 大 廈','YING KONG MANSION   2–6 YEE WO STREET')
 suite(6.598,9.81,6.53,4,'','#ded3c1','#3c5b39')
 suite(9.81,18.7,6.53,6,'','#b6261b','#ffffec')
 suite(18.7,23.5,6.53,0,'','#543832','#fce7cb')
 suite(23.5,26.63,6.53,3,'','#866752','#e3dbc3')
 suite(26.63,w,6.53,3,'','#503630','#fffded')
 box(w/2,5.42,.112,w,1.896,.173,0xedece7)
 box(w/2,6.46,1.411,w,.256,3.25,0x797472)
 for(let k=0;k<28;k++)box(k*1.08+.42,6.33,1.41,.037,.033,3.218,0x36312d)
 for(let k=0;k<3;k++){
  box(k*1.219+.491,6.111,2.83,.416,.372,.366,0x282726)
  box(k*1.219+.491,5.91,2.83,.359,.043,.294,0xffefcf)
 }
 fascia(15.49,5.43,.26,16.63,1.815,'BEA  東亞銀行','#b61918','#ffefea')
 // Paterson Street end of the south parade, including the Standard Chartered frontage.
 align(1495.35,-345.13,1481.51,-350.13)
 suite(0,w*.47,4.02,1,'渣打銀行','#15544f','#e9feef')
 suite(w*.47,w,4.02,4,'STANDARD CHARTERED','#126861','#e9feef')
 for(let i=0;i<12;i++){
  const x=.64+i*w/12
  box(x,6.83,-.054,w/12,5.86,.48,0x19293b,.55)
  box(x-.61,6.84,.256,.047,5.86,.052,0x627381)
  box(x,6.749,.217,w/12,.046,.124,0x313944)
 }
 fascia(w*.5,6.35,.37,w-.16,2.92,'Standard Chartered','#0b534c','#ecfdf9')
 align(1505.56,-341.56,1495.32,-345.18)
 suite(.02,w*.58,4.24,4,'','#594b32','#ebe2d1')
 suite(w*.58,w,4.24,3,'','#735434','#eddbba')
 // Bank lobby appointments. Two cashpoints, partition, fitted counter and queue rail.
 align(...list[0].slice(1,5))
 for(let j=0;j<2;j++){
  const x=10.28+j*1.356
  box(x,1.27,.111,1.31,2.244,.31,0x36383a)
  box(x,1.446,.279,1.066,.691,.053,0x88888a)
  box(x,1.513,.315,.513,.389,.019,0x69a9a1)
  box(x,.882,.36,1.114,.072,.25,0x686563)
  box(x,1.006,.349,.46,.063,.02,0x21201e)
  box(x,2.315,.257,1.279,.086,.123,0x038762)
 }
 box(16.45,1.46,.133,1.55,2.49,.17,0x243e40)
 for(let y=0;y<13;y++)box(16.45,.25+.188*y,.228,1.49,.013,.051,0xb1ada1)
 for(let i=0;i<9;i++){
  const x=1.33+i*2.42
  box(x,3.526,-.352,1.435,.064,.173,0xe3ebdd)
  if(i%2===1)panel(x,3.466,.326,3.38,1.046,lights)
 }
 for(let x of [2.98,4.15,5.32,6.49]){
  box(x,.213,.69,.296,.054,.296,iron)
  box(x,.634,.69,.054,.92,.054,trim)
  box(x,1.077,.69,.078,.108,.078,trim)
 }
 box(4.731,.98,.69,3.51,.066,.026,0x123932)
 for(let k=0;k<2;k++){
  let X=k?19.82:4.214
  box(X,1.732,.044,2.1,1.45,.076,0x2c5751)
  box(X,1.73,.089,2.024,1.379,.035,0xd3d0c8)
  for(let i=0;i<4;i++)box(X-.32,1.866-i*.165,.121,.817+r()*.338,.041,.018,0x295b52)
  box(X+.608,1.723,.12,.457,1.066,.019,k?0x80684f:0x586c5c)
 }
 // Recess and glass at the bank's upper edge align with the overhanging canopy.
 for(let j=0;j<15;j++){
  const x=.715+j*1.483
  box(x,5.195,1.28,.049,.045,2.801,0x77766c)
  box(x,5.398,.247,1.455,.338,.393,0x555754)
  if(j%3===0)box(x,5.074,1.742,.305,.029,.308,lamp)
 }
 // An oblique return at the southern corner of the mapped H030 crossing.
 align(1387.50,-382.20,1384.61,-378.04)
 box(w*.5,2.16,.012,w,4.253,.193,0x54483e)
 for(let x=.664;x<w-.48;x+=1.31){
  box(x,1.687,.106,1.166,2.937,.117,0x24252b)
  box(x,.72,.207,1.076,.773,.132,0x886343)
  for(let h of [1.16,1.82,2.42])display(x,h,.215,.981,2)
  panel(x,1.669,.389,1.17,2.85,glass)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(P,3));geometry.setAttribute('color',new T.Float32BufferAttribute(C,3));geometry.setIndex(K)
 group.add(new T.Mesh(geometry,shopFinish(new T.MeshBasicMaterial({vertexColors:true}),1456,2.75)))
}
