// Lands Department 11-SW-10D, 15B. See patersonEnd.md
import {shopGlass} from './east.js'
const walls={"79":["B371641564701",1481.4887,-350.0934,0.94128,0.33764,14.736],"111":["B371901570101",1515.7817,-369.4704,-0.31673,-0.94851,20.846],"113":["B371641564701",1495.3606,-345.1174,-0.32193,0.94676,3.576],"115":["B371761564201",1495.2993,-345.1794,-0.32704,0.94501,17.881],"117":["B371761564201",1495.2993,-345.1794,0.94315,0.33236,10.886],"123":["B371761564201",1499.6254,-324.776,0.33368,-0.94269,17.806],"124":["B371931563701",1499.601,-324.7077,0.33367,-0.94269,17.878],"126":["B371931563701",1505.5664,-341.5612,0.94549,0.32566,24.296],"127":["B371901570101",1517.5317,-370.0544,-0.31691,-0.94846,2.579],"128":["B371901570101",1518.5512,-371.4596,-0.87,-0.49305,2.111],"129":["B371901570101",1517.5317,-370.0544,-0.94858,0.31654,1.845],"132":["B371901570101",1521.7231,-372.6003,-0.94101,0.33839,3.371],"135":["B371901570101",1527.5122,-374.4167,-0.94103,0.33833,6.062],"136":["B372161566601",1528.5454,-371.9216,-0.94976,0.31297,7.816],"137":["B372161566601",1549.7133,-358.9157,-0.94362,-0.33104,30.476],"159":["B371931563701",1522.7612,-316.7009,0.3226,-0.94653,17.906],"160":["B372121562801",1528.5979,-333.5801,-0.32251,0.94657,17.898],"161":["B372121562801",1528.5979,-333.5801,0.94518,0.32656,11.063],"175":["B372161566601",1556.5776,-361.1638,-0.32028,-0.94732,16.916],"181":["B372121562801",1533.1098,-313.0798,0.33202,-0.94327,17.903],"182":["B372161566601",1556.5776,-361.1638,-0.95033,0.31123,7.223],"183":["B372211562201",1537.2446,-321.5153,-0.32542,0.94557,5.123],"185":["B372211562201",1537.56,-321.404,0.33207,-0.94325,3.706],"186":["B372211562201",1538.7908,-324.9,0.96367,0.26708,8.322],"192":["B372511566801",1586.7221,-371.7604,-0.94739,0.32008,31.95],"194":["B372211562201",1546.81,-322.6774,-0.33762,0.94128,13.372],"199":["B372721558802",1564.7426,-316.6237,0.89047,-0.45505,5.412],"200":["B372721558802",1561.0825,-305.1472,0.30456,-0.95249,9.863],"212":["B372721558802",1571.6958,-318.8425,0.94623,0.32349,36.485],"213":["B373051565102",1582.5972,-346.1116,0.34444,-0.93881,13.603],"214":["B373051565102",1636.31,-327.6393,-0.94564,-0.32521,56.8]}
const bays={
79:[[0,3.89,2.46,'display',0x342c2a],[3.89,7.12,2.46,'lobby',0x413e39],[7.12,9.63,2.46,'entry',0x624d36],[9.63,14.74,2.46,'wear',0x242528]],
111:[[0,3.6,2.32,'cosmetics',0x3a3237],[3.6,9.6,2.29,'drug',0x443f35],[9.6,13.36,2.37,'cosmetics',0x615738],[13.36,18.85,2.32,'lobby',0x2c3134],[18.85,20.84,2.25,'entry',0x554126]],
117:[[0,1.72,2.66,'display',0x3c4e54],[1.72,8.65,2.61,'electronics',0x193745],[8.65,10.89,2.57,'entry',0x41362b]],
126:[[.03,4.92,2.55,'bakery',0x705034],[4.92,7.89,2.70,'quick',0x44322a],[7.89,11.47,2.55,'entry',0x2c2929],[11.47,18.58,2.59,'phones',0x8b2824],[18.58,24.30,2.78,'electronics',0x124773]],
137:[[0,6.72,2.33,'books',0x352e29],[6.72,10.91,2.34,'tea',0x636522],[10.91,15.2,2.39,'pharmacy',0x3c6239],[15.2,19.7,2.37,'electronics',0xa65f26],[19.7,24.54,2.36,'entry',0x7c2422],[24.54,30.46,2.34,'bank',0x71221f]],
161:[[0,4.38,2.98,'grill',0x792d1f],[4.38,7.82,2.98,'quick',0x45271f]],
182:[[0,2.44,2.51,'drug',0x6f3628],[2.44,7.21,2.48,'lobby',0x53504d]],
186:[[0,1.52,2.58,'entry',0x6f2724],[1.52,7.14,2.58,'hardware',0x8e2723],[7.14,8.32,2.59,'pier',0x702124]],
192:[[0,4.52,1.84,'sealed',0x363434],[4.52,9.93,1.84,'display',0x525534],[9.93,15.22,2.48,'cafe',0x815837],[15.22,21.56,2.34,'pastry',0x553221],[29.13,31.95,2.08,'entry',0x302724]],
194:[[0,3.94,2.6,'hardware',0x6d2623],[3.94,6.86,2.51,'entry',0x665246],[6.86,10.22,2.4,'pharmacy',0x734728],[10.22,13.36,2.48,'gems',0x502e25]],
200:[[.02,5.84,2.35,'booths',0x312722]],
213:[[0,6.53,2.87,'pastry',0x38332e],[6.53,13.6,2.93,'cosmetics',0x405734]],
199:[[0,5.41,1.74,'pier',0x90755e]],
212:[[0,6.6,1.62,'pier',0x967855],[6.6,9.2,2.65,'pier',0x524335],[9.2,13.43,2.39,'lobby',0x352c27],[13.43,17.27,2.98,'pier',0x5b493b],[17.27,21.68,3.11,'sealed',0x554e49],[21.68,26.63,3.11,'display',0x454343],[26.63,28.1,3.11,'sealed',0x504a49],[28.1,36.46,2.51,'lobby',0x493629]],
214:[[39.1,48.16,2.54,'booths',0x512225]]
}
// Matching openings cut by the B 3.0.0 geometry export, in original visit order.
const ready=new Set(["79", "117", "111", "126", "161", "182", "137", "192", "186", "194", "199", "200", "212", "213", "214"])
export function maskPatersonEnd(T,g,id){
 if(!g.index||!id)return false
 const selected=Object.keys(walls).filter(k=>id.startsWith(walls[k][0])&&bays[k]?.length)
 if(!selected.length)return false
 const A=g.attributes,pos=A.position,I=g.index.array,attributes=Object.entries(A),keep=[]
 const extras=Object.fromEntries(attributes.map(([n])=>[n,[]]))
 let count=pos.count
 function split(a,b,t){
  const j=count++
  for(const [n,attr]of attributes){
   const X=extras[n],m=attr.itemSize
   for(let i=0;i<m;i++){
    const u=a<pos.count?attr.array[a*m+i]:X[(a-pos.count)*m+i],v=b<pos.count?attr.array[b*m+i]:X[(b-pos.count)*m+i]
    X.push(u+t*(v-u))
   }
  }
  return j
 }
 function cut(poly,dim,lim){
  const low=[],high=[]
  let a=poly.at(-1)
  for(const b of poly){
   if((a[dim]<lim)!==(b[dim]<lim)){
    const t=(lim-a[dim])/(b[dim]-a[dim])
    const p=t<1e-6?a:t>.999999?b:[split(a[0],b[0],t),a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]
    low.push(p);high.push(p)
   }
   ;(b[dim]<lim?low:high).push(b);a=b
  }
  return [low,high]
 }
 function save(poly){
  for(let i=1;i+1<poly.length;i++){
   const [a,b,c]=[poly[0],poly[i],poly[i+1]]
   if(Math.abs((b[1]-a[1])*(c[2]-a[2])-(c[1]-a[1])*(b[2]-a[2]))>1e-8)keep.push(a[0],b[0],c[0])
  }
 }
 let touched=false
 for(let i=0;i<I.length;i+=3){
  const tri=[I[i],I[i+1],I[i+2]]
  let changed=false
  for(const k of selected){
   const [,x,z,u,v,len]=walls[k]
   if(!tri.every(j=>Math.abs((pos.getX(j)-x)*v-(pos.getZ(j)-z)*u)<.067))continue
   const list=tri.map(j=>[j,(pos.getX(j)-x)*u+(pos.getZ(j)-z)*v,pos.getY(j)])
   let rest=list
   if(Math.max(...list.map(q=>q[1]))<.01||Math.min(...list.map(q=>q[1]))>len-.01||Math.min(...list.map(q=>q[2]))>3.7)continue
   for(let [a,b,h]of bays[k]){
    if(!rest.length)break
    if(a<.03)a=-.013;if(b>len-.035)b=len+.013
    const [before,right]=cut(rest,1,a);save(before)
    const [inside,after]=cut(right,1,b);rest=after
    if(!inside.length)continue
    const [bottom,top]=cut(inside,2,h);save(top)
    if(bottom.length>=3){touched=true;ready.add(k)}
   }
   save(rest);changed=true;break
  }
  if(!changed)keep.push(...tri)
 }
 if(!touched)return false
 for(const [n,attr]of attributes){
  const arr=new attr.array.constructor(attr.array.length+extras[n].length)
  arr.set(attr.array);arr.set(extras[n],attr.array.length)
  g.setAttribute(n,new T.BufferAttribute(arr,attr.itemSize,attr.normalized))
 }
 g.setIndex(keep);return true
}
export function buildPatersonEnd(T,site){
 const group=new T.Group();group.name='Paterson • Yee Wo at 53E';site.add(group)
 const solid=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const pane=shopGlass(T),map=document.createElement('canvas');map.width=map.height=128
 const ctx=map.getContext('2d'),grad=ctx.createRadialGradient(64,64,1,64,64,64)
 for(const [x,a] of [[0,.88],[.3,.54],[.62,.21],[1,0]])grad.addColorStop(x,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const fall=new T.MeshBasicMaterial({vertexColors:true,map:new T.CanvasTexture(map),depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true})
 const parts=new Map(),cache=new Map()
 let seed=9321
 function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 function pick(a){return a[Math.floor(rnd()*a.length)]}
 for(const k of ready){
  const [,x,z,u,v,len]=walls[k]
  function vertex(b,X,Y,D,color,f,a,t){
   b.p.push(x+u*X+v*D,Y,z+v*X-u*D)
   if(!cache.has(color))cache.set(color,new T.Color(color))
   const c=cache.get(color);b.c.push(c.r*f,c.g*f,c.b*f);b.uv.push(a,t)
  }
  let custom=false
  function rect(p,q,r,s,col,f,kind=0){
   if(custom)return
   const id=Math.floor(x/76)*3+kind
   if(!parts.has(id))parts.set(id,{p:[],c:[],uv:[],i:[],m:[solid,pane,fall][kind]})
   const b=parts.get(id),i=b.p.length/3
   vertex(b,...p,col,f[0],0,0);vertex(b,...q,col,f[1],1,0);vertex(b,...r,col,f[2],1,1);vertex(b,...s,col,f[3],0,1)
   b.i.push(i,i+1,i+2,i,i+2,i+3)
  }
  function front(a,b,l,h,d,c,F=1,kind=0){
   rect([a,l,d],[b,l,d],[b,h,d],[a,h,d],c,[F*.78,F*.84,F,F*.985],kind)
  }
  function side(a,l,h,d,D,c,F=1){
   rect([a,l,d],[a,l,D],[a,h,D],[a,h,d],c,[F*.23,F*.52,F,F*.52])
  }
  function slab(a,b,l,d,D,c,F=1,kind=0){
   rect([a,l,d],[b,l,d],[b,l,D],[a,l,D],c,[F*.6,F*.67,F,F],kind)
  }
  function box(a,b,l,h,d,D,c,F=1){
   front(a,b,l,h,D,c,F);side(a,l,h,d,D,c,F*.86);side(b,l,h,d,D,c,F*.8)
   slab(a,b,h,d,D,c,F*1.21);slab(a,b,l,d,D,c,F*.42)
  }
  // Original fascia graphics remain mapped. Narrow physical returns catch the shop light.
  function sill(a,b,h,c,d=.116){
   if(k==='126'||k==='137'||k==='161')return
   box(a,b,h,h+.034,.001,d,0x262426)
   front(a+.062,b-.062,h+.011,h+.024,d+.004,c,.64)
   for(const x of [a,b-.022])box(x,x+.022,h,h+.69,.004,d,0x393534)
  }
  if(k==='126'){
   sill(0,4.93,2.61,0xe4c992);sill(5,7.89,2.73,0xe5b130)
   sill(11.49,18.54,2.64,0xdc4939);sill(18.65,24.19,2.84,0x609fca)
   // Narrow blue kiosk in front of the red unit on the government model.
   box(14.36,16.27,.153,.255,.044,.907,0x35363c)
   for(const x of [14.42,16.12])box(x,x+.078,.23,2.52,.63,.764,0x4c627b)
   box(14.39,16.28,2.45,2.62,.207,.827,0x354c74)
   box(14.51,16.17,.27,2.42,.58,.689,0x253346)
   front(14.61,16.03,.48,2.19,.711,0x111a23)
   for(let i=0;i<3;i++)front(14.82,15.81,.87+i*.092,.882+i*.092,.713,0x9d7743)
  }
  if(k==='161'){
   sill(.07,7.8,3.03,0xeead63)
   box(5.82,6.92,.18,2.65,.042,.264,0x604332)
   front(5.9,6.84,.37,2.56,.272,0xbd8a46)
   for(let i=0;i<4;i++){
    front(6.01,6.36,.59+i*.457,.886+i*.457,.276,0x753821)
    for(let j=0;j<3;j++)front(6.41,6.76,.63+i*.457+j*.085,.657+i*.457+j*.085,.276,0xefdca4)
   }
   for(let j=0;j<24;j++)front(7.89,10.93,.264+j*.086,.278+j*.086,.017,0x33343b)
  }
  if(k==='117')sill(.07,8.6,2.68,0x5caac2)
  if(k==='137'){
   sill(.03,6.64,2.4,0xbba176);sill(6.76,10.83,2.39,0x9e9741)
   sill(10.97,15.17,2.44,0x80a479);sill(15.27,19.61,2.48,0xc2924b)
   sill(19.78,24.45,2.48,0x9e4133);sill(24.58,30.36,2.39,0xbc5855)
  }
  if(k==='111')sill(0,20.33,2.44,0xa79a51,.206)
  if(!bays[k]?.length)continue
  for(const [left,right,H,type,col]of bays[k]){
   custom=false
   const a=Math.max(0,left),b=Math.min(right,len),w=b-a,m=(a+b)*.5
   const shut=type==='sealed',closed=type==='pier',bank=['atm','bank','phones','optical','electronics','pharmacy'].includes(type)
   const retail=['gems','gold','optical','pastry','bakery','tea','display'].includes(type),food=['quick','booths','grill','roast','noodle','cafe'].includes(type)
   const dark=type==='entry'
   const lamps=k==='126'?0xa59780:bank?0xd9e6ed:type==='gold'?0xffdfa0:food?0xf4ce88:0xdab986
   const bright=bank?.82:retail?.89:food?.71:dark?.34:.56
   const depth=closed||shut?.14:Math.min(2.45,w*.59+.25,.63+1.95*rnd()),d=-depth
   const frame=k==='126'?0x57544e:bank?0x808486:retail?0x947756:0x3b3834
   const back=bank?0x95a0a2:food?pick([0x865737,0x966244,0x93523a]):dark?0x433936:pick([0x856f5a,0x706457,0x987954])
   // Floor, ceiling, returns and door thresholds
   front(a-.01,b+.01,.002,H+.02,d-.011,back,bright*.54)
   side(a,.004,H+.018,d-.03,.014,col,1.24);side(b,.004,H+.018,d-.03,.014,col,1.06)
   slab(a,b,H,d-.03,.15,back,bright*.71);slab(a,b,.163,d-.03,.014,0x756557,bright)
   box(a,b,.015,.188,-.12,.037,0x434041)
   box(a,b,H-.056,H+.017,-.12,.126,0x242122)
   for(const j of [a,b-.105])box(j,j+.105,.168,H,-.18,.071,col)
   if(closed||shut){
    front(a+.067,b-.067,.16,H-.048,-.077,col)
    if(shut){
     for(let y=.25;y<H-.06;y+=.095)front(a+.08,b-.08,y,y+.017,-.07,0x292726)
     for(let x=a+2.14;x<b-.22;x+=2.14)box(x,x+.064,.17,H,-.079,.003,0x4c4642)
     box(a+.09,b-.09,.17,.252,-.08,.003,0x302d2b)
    }else for(let y=.67;y<H;y+=.57)front(a+.07,b-.07,y,y+.007,-.06,0x161517)
    continue
   }
   const n=Math.max(1,Math.round((w-.2)/(retail?1.25:1.67)))
   for(let j=0;j<n;j++){
    const x=a+.1+(w-.2)*(j+.5)/n
    const spread=Math.min(.42,(w-.2)/n*.39)
    box(x-spread,x+spread,H-.078,H-.041,d*.65,d*.65+.093,lamps,bright*1.35)
    slab(x-spread*2,x+spread*2,.169,d,.02,lamps,bright*.28,2)
    if(j>0){
     const t=a+.1+(w-.2)*j/n
     box(t-.022,t+.022,.173,H-.053,-.19,-.048,frame)
    }
   }
   if(!dark){
    front(a+.102,b-.102,.21,H-.09,-.039,0xffffff,1,1)
    box(a+.09,b-.09,.17,.27,-.13,-.017,col)
    if(w>2.5)box(a+.11,b-.11,H-.39,H-.351,-.15,-.036,frame)
   }
   if(!dark&&w>2.28){
    const h=Math.min(.395,w/8)
    for(const t of [m-.082,m+.082])box(t-.019,t+.019,.87,1.43,-.047,.024,frame,k==='126'?.91:1.45)
    if(w>4&&k!=='126')front(m-h,m+h,1.33,1.375,-.029,0xb9ae92,.73)
   }
   const spill=Math.min(1.85,w*.47)
   if(!dark)slab(a-.22,b+.22,.161,-spill,spill+.38,lamps,bright*.21,2)
   if(dark){
    front(a+.12,b-.12,.21,H-.07,d+.004,0x211e20)
    for(let j=0;j<3;j++)box(a+.114,b-.114,.18+j*.105,.276+j*.105,d+.03,-.16-j*.116,0x63564a,.58)
    for(let j=0;j<2;j++)front(m-.013+j*.22,m+.013+j*.22,.44,H-.13,d+.03,frame)
    front(a+.15,a+.27,.89,1.4,d+.052,0x7d786d)
    continue
   }
   
   custom=k==='126'&&(type==='phones'||type==='electronics')
   if(type==='books'){
    // Staggered bookcases behind Commercial Press' glass. Paper tops and spines sit at different depths.
    for(let j=0;j<5;j++){
     const P=a+.18+(w-.36)*j/5,Q=P+(w-.36)/5
     box(P,P+.038,.19,H-.18,d,d+.41,0x503224)
     for(let y=.34;y<H-.36;y+=.415){
      box(P,Q,y,y+.035,d,d+.417,0x875538)
      for(let x=P+.049;x<Q-.09;){
       const span=.039+rnd()*.072,h=.18+rnd()*.156
       const C=pick([0x7d604a,0xa34436,0x8f8564,0x506571,0x67827a,0xc2a578])
       front(x,x+span-.009,y+.038,y+h,d+.342+rnd()*.025,C)
       x+=span
      }
     }
    }
    for(let j=0;j<3;j++){
     const P=a+.21+(w-.41)*j/3,Q=P+(w-.47)/3
     if(j===1)continue
     box(P,Q,.18,.68,-.82,-.32,0x53352a)
     box(P-.04,Q+.04,.68,.73,-.87,-.287,0xad8457)
     for(let i=0;i<7;i++){
      const L=P+i*(Q-P)/7
      box(L,L+.19,.73,.79+rnd()*.16,-.69,-.37,pick([0xc1a376,0x3c494d,0x6d463b,0x695635]))
     }
    }
    continue
   }
   if(type==='lobby'){
    front(a+.14,b-.14,.22,H-.12,d+.01,0x332d27)
    for(let j=0;j<n;j++){
     const x=a+(j+.5)*w/n
     front(x-.23,x+.23,.29,H-.25,d+.027,0x564536)
     front(x-.012,x+.012,.28,H-.18,d+.039,0x261e1b)
     box(x-.25,x+.25,H-.18,H-.142,d,d+.063,lamps,.54)
    }
    for(let j of [-1,1]){
     const x=m+.127*j
     box(x-.014,x+.014,.61,1.85,-.09,.023,0x88735c)
    }
    continue
   }
   if(type==='electronics'){
    for(let j=0;j<n;j++){
     const x=a+w*(j+.5)/n,span=(w/n)*.435
     for(let y of [1.04,1.61]){
      box(x-span,x+span,y,y+.49,d,d+.159,0x151819)
      front(x-span+.054,x+span-.054,y+.043,y+.444,d+.17,pick([0x1e374a,0x2a5d76,0x305372,0x424750,0x1d232e]))
      front(x-span+.104,x-.068,y+.103,y+.146,d+.178,0x748c9a)
     }
    }
    for(let j=0;j<2;j++){
     const x=m+(j-.5)*w*.492
     box(x-w*.114,x+w*.114,.21,.91,d*.58,-.39,col)
     box(x-w*.124,x+w*.124,.91,.984,d*.61,-.33,0xb5afa2)
     for(let l=0;l<4;l++){
      const y=x+w*(l-1.5)*.051
      box(y-.065,y+.065,.985,1.143,-.6,-.54,0x1b2229)
      front(y-.054,y+.054,1.014,1.131,-.533,pick([0x94704d,0x47779a,0x457483]))
     }
    }
    continue
   }
   if(type==='bank'||type==='atm'){
    const count=type==='atm'?1:Math.floor(w/2.5)
    for(let i=0;i<count;i++){
     const x=a+w*(i+.5)/count
     box(x-.48,x+.48,.19,1.93,d,d+.31,0xabb1ac,.78)
     front(x-.39,x+.39,.74,1.71,d+.32,0x313638)
     front(x-.27,x+.27,1.12,1.53,d+.326,0x6a9f9b)
     for(let j=0;j<4;j++)front(x-.22,x+.13,1.18+j*.07,1.202+j*.07,d+.334,0xb4d7d4)
     box(x-.31,x+.31,.99,1.063,d+.32,d+.52,0x777e80)
     front(x-.42,x+.42,1.77,1.87,d+.33,col)
    }
    continue
   }
   if(retail||type==='phones'){
    const top=type==='optical'?.814:.97
    for(let j=0;j<n;j++){
     let l=a+.14+(w-.28)*j/n,r=l+(w-.28)/n-.053
     const pall=bank?0xccdadb:type==='gold'?0x771d1b:type==='pastry'?0xede2c2:0x584539
     box(l,r,.19,top-.2,d*.68,-.312,col,.84)
     box(l,r,top-.21,top-.16,d*.71,-.27,frame)
     front(l,r,top-.14,top+.26,-.24,0xffffff,1,1)
     box(l,r,top+.26,top+.293,d*.61,-.235,lamps,.84)
     for(let i=0;i<4;i++){
      const x=l+(i+.5)*(r-l)/4
      const height=.095+rnd()*.12
      box(x-.071,x+.071,top-.15,top-.15+height,-.48,-.34,pall)
      front(x-.045,x+.045,top-.136,top-.16+height,-.335,bank?0x51819c:type==='pastry'?0xd99f64:0xc29344)
     }
    }
    if(type==='optical'){
     for(let y=.62;y<1.99;y+=.19){
      box(a+.17,b-.17,y,y+.026,d,d+.16,0xa9b7ac)
      for(let x=a+.28;x<b-.21;x+=.228)front(x-.075,x+.075,y+.035,y+.075,d+.13,0x353131)
     }
    }else{
     for(let j=0;j<n;j++){
      const x=a+w*(j+.5)/n
      front(x-.36,x+.36,1.13,Math.min(H-.14,2.04),d+.014,lamps,bright*.68)
      front(x-.3,x+.3,1.18,Math.min(H-.23,1.98),d+.02,col)
      front(x-.19,x+.19,1.26,1.7,d+.027,frame)
     }
    }
    continue
   }
   if(food){
    const serve=type!=='booths'&&type!=='cafe'
    if(serve){
     const end=b-Math.min(w*.31,1.03)
     box(a+.15,end,.17,.95,d*.74,-.36,col)
     box(a+.13,end+.04,.95,1.018,d*.81,-.31,0x9b886c)
     const count=Math.max(1,Math.floor((end-a)/.74))
     for(let j=0;j<count;j++){
      const L=a+.18+j*(end-a-.16)/count,R=L+(end-a-.16)/count-.043
      const y=H-.68
      front(L,R,y,y+.45,d+.016,pick([0xc19c61,0xc3ac87,0x904124,0x6e4e35]),1.24)
      front(L+.038,L+(R-L)*.46,y+.075,y+.377,d+.025,pick([0x6a2312,0x96441f,0xbe732f]))
      for(let r=0;r<5;r++)front((L+R)/2,R-.03,y+.064+.07*r,y+.089+.07*r,d+.035,0xe2c795)
      if(j%2===0)box(L+.036,L+.286,1.02,1.26,-.56,-.4,0x29292b)
     }
     if(type==='roast')for(let x=a+.31;x<b-.17;x+=.28){
      const y=1.32+rnd()*.26
      front(x-.012,x+.012,y,2.14,-.28,0xb88d58)
      box(x-.097,x+.087,y-.22,y+.082,-.37,-.23,pick([0x8d3d16,0xbb7026,0x9b4e22]))
     }
    }else{
     for(let i=0;i<n;i++){
      const x=a+w*(i+.5)/n
      box(x-.41,x+.41,.83,.91,d+.32,-.34,0xad7750)
      box(x-.045,x+.045,.2,.83,d*.48,d*.48+.1,0x362d2c)
      box(x-.42,x+.42,.27,1.17,d+.075,d+.21,col)
      box(x-.08,x+.08,.91,1.04,-.61,-.47,0xccc3a0)
      front(x-.013,x+.013,1.96,H,-.51,0x282322)
      box(x-.13,x+.13,1.86,2,-.57,-.38,lamps,.95)
     }
    }
    continue
   }
   if(type==='wear'){
    box(a+.19,b-.19,1.85,1.891,d*.69,d*.69+.068,0x947c5a)
    for(let x=a+.31;x<b-.21;x+=.18){
     const l=.58+rnd()*.42
     box(x-.067,x+.067,l,1.76,d*.69-.04,d*.69+.32,pick([0x514038,0x2d343c,0x812f29,0x7d7e7a,0xb69e91,0x384447]))
     front(x-.009,x+.009,1.74,1.87,d*.69+.09,0xb7b0a0)
    }
    continue
   }
   for(let y=.29;y<H-.43;y+=type==='hardware'?.431:.358){
    box(a+.13,b-.13,y,y+.05,d,d+.35,0x73726c)
    for(let x=a+.22;x<b-.26;){
     const w=.098+rnd()*.205,h=.11+rnd()*.17,C=pick([0x972d23,0xa87b29,0xd4b693,0x37526c,0x618155,0x573a2a])
     box(x,x+w,y+.052,y+.05+h,d+.09,d+.317,C)
     front(x+.012,x+w-.01,y+.087,y+.129,d+.324,0xc2b389)
     x+=w+.027
    }
   }
  }
 }
 for(const {m,p,c,i,uv} of parts.values()){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(i)
  group.add(new T.Mesh(g,m))
 }
 return group
}
