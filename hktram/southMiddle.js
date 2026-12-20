// Lower wall replacement. Lands Department 11-SW-14B / 15A. See southMiddle.md
import {shopGlass} from './east.js'
const walls={"183":["B359511528902",253.5747,5.1946,0.99264,-0.12113,34.938],"349":["B359811529501",298.3003,-1.5514,0.9941,-0.10844,9.042],"364":["B359901530001",307.312,-1.6071,0.99297,-0.11837,17.201],"425":["B359901530001",325.1333,-3.7321,0.99297,-0.11836,8.098],"459":["B360201530301",338.7924,-6.8327,0.99415,-0.10804,8.786],"482":["B360381530501",347.5483,-7.7848,0.99739,-0.07226,33.842],"562":["B360691529301",386.0776,6.7122,0.56476,-0.82525,4.371],"568":["B360711529701",389.1001,2.2991,0.56483,-0.82521,3.802],"575":["B360741530101",391.2485,-0.8464,0.56396,-0.8258,4.655],"587":["B360831531001",394.5092,-5.651,0.55144,-0.83421,4.987],"590":["B360831531001",397.2592,-9.8112,0.74973,-0.66174,2.013],"593":["B360831531001",398.7684,-11.1432,0.99117,-0.1326,14.023],"609":["B361101530502",414.0258,-13.3864,0.99471,-0.10268,12.776],"624":["B361101530502",426.8543,-13.5312,0.99471,-0.1027,5.573],"633":["B361101530502",432.2775,-15.2691,0.99471,-0.10272,11.98],"675":["B361271533301",440.3335,-40.4059,0.84052,-0.54178,13.759],"713":["B361441534502",451.9096,-47.8356,0.84368,-0.53684,22.826],"743":["B361571536101",472.8256,-60.9167,0.82748,-0.5615,8.459],"752":["B361571536101",479.8256,-65.6667,0.8779,-0.47885,4.699],"760":["B361741537201",483.8256,-67.9167,0.84836,-0.52941,28.805],"813":["B362001538002",508.2646,-83.1389,0.85612,-0.51677,19.128],"926":["B362151539801",534.2622,-95.8337,0.14265,-0.98977,4.45],"930":["B362151539801",534.8969,-100.238,0.84507,-0.53466,6.846],"949":["B362281540001",540.769,-103.9528,0.84935,-0.52783,4.374],"968":["B362281540001",545.5854,-106.945,0.84909,-0.52825,4.633],"988":["B362431541101",549.562,-109.2926,0.84659,-0.53225,15.838],"1014":["B362431541101",562.9702,-117.7223,0.41187,0.91124,19.153],"1028":["B362751540202",581.0083,-103.654,-0.41459,-0.91001,16.046],"1035":["B362751540202",575.8071,-117.7165,0.84967,-0.52732,9.186],"1041":["B362751540202",580.5782,-128.6481,0.84964,-0.52737,19.74],"1064":["B362751540202",597.3501,-139.0583,0.94942,0.31402,3.981],"1066":["B362751540202",601.1294,-137.8083,0.42276,0.90624,11.661],"1081":["B362971544701",616.3833,-130.5827,-0.42599,-0.90473,17.514],"1083":["B362971544701",608.9223,-146.4284,0.95435,-0.29869,18.701],"1140":["B363211545401",636.3319,-154.9811,0.95464,-0.29777,21.842],"1189":["B363381546101",659.4517,-162.1963,0.9545,-0.29822,6.267],"1215":["B363571546601",666.9028,-164.5192,0.95461,-0.29785,10.93],"1239":["B363571546601",678.2389,-164.8786,0.95456,-0.29803,8.336],"1263":["B363571546601",685.2929,-170.2578,0.95459,-0.29791,11.131],"1282":["B363811547301",695.8383,-174.1657,0.95455,-0.29806,9.934]}
// Metric local distance from west jamb, cut height above the project datum, use, joinery colour.
// Gaps are deliberate. In particular, legible shutters remain on their measured wall.
const bays={
183:[[.08,6,2.91,'wear',0x554744],[6,8.4,2.51,'entry',0x292726],[13.62,19.96,3.04,'noodle',0x813827],[20.02,23.16,3.17,'entry',0x353d41],[23.16,25.72,3.55,'atm',0x526347],[25.72,34.9,3.54,'bank',0x889382]],
349:[],364:[[.01,17.14,2.91,'sealed',0x554f48]],425:[[0,8.1,2.89,'bank',0x932f27]],
459:[[0,4.33,2.35,'cafe',0x694422],[4.33,8.78,2.35,'phones',0x134884]],
482:[],562:[[.15,4.43,2.71,'gems',0x684934]],568:[[0,3.45,2.61,'grocery',0x413c34]],575:[],
587:[[0,4.93,2.46,'roast',0x712c26]],590:[[0,2,2.43,'market',0x674734]],
593:[[0,5.15,2.48,'wear',0x333536],[5.15,9.84,2.45,'entry',0x2a3837],[9.84,11.03,2.4,'market',0x664638]],
609:[[0,2.04,3.1,'entry',0x352a27],[2.04,9.24,3.04,'booths',0x722826],[9.24,12.74,3.02,'entry',0x362820]],
624:[[0,5.5,3.1,'entry',0x242324]],633:[[0,2.23,3.03,'quick',0x883a2c],[2.23,9.53,3.03,'grill',0x385d2d],[9.53,11.9,3,'quick',0x613129]],
675:[],713:[[0,2.2,2.87,'entry',0x45362a],[2.2,8.4,2.87,'quick',0x523c2a],[8.4,11.42,2.87,'booths',0xa96c14]],
743:[],752:[[0,2.85,2.16,'sealed',0x575456]],
760:[[0,7.17,2.51,'noodle',0x273234],[7.17,8.67,2.51,'entry',0x181a1c],[8.67,14.32,2.51,'cafe',0x272d31],[14.32,21.21,2.75,'market',0x694426],[21.21,24.12,2.6,'grocery',0x29454e],[26.1,28.42,2.6,'entry',0x34363b]],
813:[[0,4.59,3.1,'gems',0x362d28],[12.8,19.05,3.06,'pastry',0x403b3b]],
926:[],930:[[2.35,6.71,2.57,'wear',0x694933]],949:[],968:[],
988:[[.01,4.79,2.42,'sealed',0x504239],[4.79,8.18,2.42,'entry',0x47453d],[8.18,15.7,2.42,'sealed',0x575044]],
1014:[[.08,7.83,2.92,'grocery',0x55764c],[7.83,9.02,3.6,'pier',0x554331],[9.02,14.6,2.87,'entry',0x654536]],
1028:[[.02,1.41,3.12,'entry',0x887760],[1.41,6.56,3.11,'bank',0x976c58]],
1066:[[.06,2.13,3.22,'entry',0x282423],[2.13,4.11,3.22,'gold',0x472827],[4.11,6.57,3.22,'gems',0x542525],[6.57,8.29,3.22,'gold',0x382f29]],
1081:[[2.96,6.27,2.66,'display',0x1d352f]],
1041:[[0,1.38,3.28,'pier',0x252224],[1.38,5.48,3.28,'gems',0x382d29],[5.48,8.31,3.28,'pier',0x302727],[8.31,12.97,3.28,'gold',0x483b33],[12.97,16.1,3.28,'entry',0x30292c],[16.1,18.4,3.28,'gold',0x403734],[18.4,19.66,3.28,'pier',0x332e2f]],
1064:[[.04,3.97,2.9,'entry',0x403a36]],
1083:[[0,4.32,2.31,'optical',0x144347],[4.32,9.14,2.43,'tea',0x312825],[9.14,14.26,2.48,'bakery',0x992322],[14.26,18.6,2.32,'optical',0x3e4342]],
1140:[[1.16,4.87,2.47,'entry',0x7d7367],[7.09,9.74,2.47,'display',0x473b35],[10.88,14.16,2.49,'entry',0x342a28]],
1189:[[.15,6.29,2.38,'hardware',0x4a4339]],1215:[],1239:[],1263:[],
1282:[[.12,1.68,2.45,'entry',0x3b3534],[1.68,3.21,2.45,'pier',0x871c1a],[3.21,5.46,2.45,'quick',0x871b1a],[5.46,7.78,2.45,'grill',0x871b1a],[7.78,9.83,2.45,'booths',0x901f22]]
}
// Matching openings cut by the B 3.0.0 geometry export, in original visit order.
const ready=new Set(["425", "364", "459", "562", "568", "183", "752", "760", "813", "930", "988", "1014", "1028", "1041", "1064", "1066", "1083", "1081", "587", "590", "593", "633", "609", "624", "713", "1140", "1189", "1282"])
export function maskSouthMiddle(T,g,id){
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
export function buildSouthMiddle(T,site){
 const group=new T.Group();group.name='Johnston south and Hennessy windows';site.add(group)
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
  let refitted=false
  function rect(p,q,r,s,col,f,kind=0){
   if(refitted)return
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
  if(k==='988'){
   for(const a of [.29,2.39,5.76,8.31,10.8,13.18,15.27]){
    box(a,a+.059,.153,3.87,.227,.286,0x9b784b)
    for(let y of [.82,1.77,2.42])box(a-.012,a+.072,y,y+.071,.215,.307,0x382e23)
   }
   for(const y of [.84,1.79,2.45])box(.07,len-.12,y,y+.052,.188,.245,0x916f45)
  }
  if(!bays[k]?.length)continue
  for(const [left,right,H,type,col]of bays[k]){
   refitted=k==='760'&&left>=14.32
   const a=Math.max(0,left),b=Math.min(right,len),w=b-a,m=(a+b)*.5
   const shut=type==='sealed',closed=type==='pier',bank=['atm','bank','phones','optical'].includes(type)
   const retail=['gems','gold','optical','pastry','bakery','tea','display'].includes(type),food=['quick','booths','grill','roast','noodle','cafe'].includes(type)
   const dark=type==='entry'
   const lamps=bank?0xd9e6ed:type==='gold'?0xffdfa0:food?0xf4ce88:0xdab986
   const bright=bank?.89:retail?.97:food?.73:dark?.34:.62
   const depth=closed||shut?.14:Math.min(2.45,w*.59+.25,.63+1.95*rnd()),d=-depth
   const frame=bank?0x808486:retail?0x947756:0x3b3834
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
    for(const t of [m-.072,m+.072])box(t-.014,t+.014,.87,1.43,-.047,.024,frame,1.45)
    if(w>4)front(m-h,m+h,1.33,1.375,-.029,0xb9ae92,.73)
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
   if(type==='bank'||type==='atm'){
    if(k==='183'&&type==='bank'){front(a+.17,b-.15,.194,H-.21,d+.026,0x685f53,.786);continue}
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
   if(k==='813'&&(type==='pastry'||type==='gems')){
    // Consume the previous sequence to preserve every later bay.
    for(let i=0;i<4*n;i++)rnd()
    if(type==='pastry'){
     const L=a+.263,R=b-.259
     box(L,R,.205,.673,-.948,-.374,0x473427)
     box(L-.058,R+.057,.644,.707,-1.046,-.315,0xbda488)
     const cake=(x,h,z,r,c)=>{
      for(let i=0;i<12;i++){
       const pt=(k,y,w)=>[x+w*Math.cos(k*Math.PI/6),y,z+w*Math.sin(k*Math.PI/6)]
       rect(pt(i,h,r),pt(i+1,h,r),pt(i+1,h+.106,r),pt(i,h+.106,r),c,[.61,.57,.93,1.01])
       rect(pt(i,h+.107,r),pt(i+1,h+.107,r),pt(i+1,h+.107,0),pt(i,h+.107,0),0xe1c998,[.77,.83,.97,.96])
      }
      for(let i=0;i<3;i++){
       const dx=x+.054*Math.sin(i*2.1),dz=z+.054*Math.cos(i*2.1)
       box(dx-.023,dx+.023,h+.108,h+.144,dz-.024,dz+.024,0x9c3025)
      }
     }
     for(let j=0;j<3;j++){
      const h=.707+j*.304
      box(L,R,h,h+.026,-1.02,-.314,0x988775)
      box(L,R,h+.024,h+.045,-.325,-.319,0xf6dab2)
      for(let i=0;i<10;i++){
       const x=L+(R-L)*(i+.5)/10
       if((i+3*j)%8===1)continue
       if((i+j)%4===0||j===2)cake(x,h+.056,-.662,.147,[0x663933,0xd7ba93,0x76503c][i%3])
       else{
        for(let t=0;t<3;t++){
         const X=x+(t-1)*.113
         box(X-.049,X+.049,h+.053,h+.153,-.738,-.511,[0x8f5732,0xc4926b,0xb58846,0x74452a][(i+j+t)%4])
         box(X-.049,X+.049,h+.15,h+.167,-.739,-.511,0xebcf9e)
        }
       }
       box(x-.048,x+.047,h+.049,h+.108,-.425,-.411,0xcbbca3)
      }
     }
     for(let x of [L,(L+R)*.5,R])box(x-.017,x+.017,.7,1.679,-.373,-.312,0x574941)
     for(let j=0;j<3;j++){
      const y=1.849+j*.36
      box(L,R,y,y+.041,d+.03,d+.408,0x82664d)
      for(let i=0;i<15;i++){
       let xx=L+.102+i*.36
       if((j*7+i)%6===0)continue
       box(xx,xx+.292,y+.042,y+.302,d+.083,d+.36,[0xa07a57,0x624841,0x98644d,0x977659][(i>>2)+j&3])
       front(xx+.107,xx+.183,y+.065,y+.27,d+.367,0xc3a271)
      }
     }
    }else{
     // The 208 Johnston lobby is a narrow, lightly furnished return.
     front(a+.071,b-.071,.213,H-.116,d+.017,0x242021)
     for(let i=0;i<18;i++){
      const q=a+.18+i*.231
      box(q,q+.058,.21,H-.167,d+.029,d+.142,0x765139)
     }
     for(let x of [a+.633,b-.684]){
      box(x-.406,x+.406,.212,1.202,-1.022,-.511,0x493528)
      box(x-.46,x+.46,1.187,1.231,-1.066,-.456,0xc29d6a)
      for(let k=0;k<6;k++){
       const X=x-.204+.08*k
       box(X-.018,X+.018,1.24,1.37+.076*k,-.823,-.687,0x957352)
      }
     }
     slab(a+.803,b-.805,.172,-1.938,-.158,0x483632)
     for(let X of [m-.732,m+.732])box(X-.021,X+.021,.19,H-.085,-.413,-.347,0xa38a64)
    }
    continue
   }

   if(k==='813'&&(type==='pastry'||type==='gems')){
    // Consume the previous sequence to preserve every later bay.
    for(let i=0;i<4*n;i++)rnd()
    if(type==='pastry'){
     const L=a+.263,R=b-.259
     box(L,R,.205,.673,-.948,-.374,0x473427)
     box(L-.058,R+.057,.644,.707,-1.046,-.315,0xbda488)
     const cake=(x,h,z,r,c)=>{
      for(let i=0;i<12;i++){
       const pt=(k,y,w)=>[x+w*Math.cos(k*Math.PI/6),y,z+w*Math.sin(k*Math.PI/6)]
       rect(pt(i,h,r),pt(i+1,h,r),pt(i+1,h+.106,r),pt(i,h+.106,r),c,[.61,.57,.93,1.01])
       rect(pt(i,h+.107,r),pt(i+1,h+.107,r),pt(i+1,h+.107,0),pt(i,h+.107,0),0xe1c998,[.77,.83,.97,.96])
      }
      for(let i=0;i<3;i++){
       const dx=x+.054*Math.sin(i*2.1),dz=z+.054*Math.cos(i*2.1)
       box(dx-.023,dx+.023,h+.108,h+.144,dz-.024,dz+.024,0x9c3025)
      }
     }
     for(let j=0;j<3;j++){
      const h=.707+j*.304
      box(L,R,h,h+.026,-1.02,-.314,0x988775)
      box(L,R,h+.024,h+.045,-.325,-.319,0xf6dab2)
      for(let i=0;i<10;i++){
       const x=L+(R-L)*(i+.5)/10
       if((i+3*j)%8===1)continue
       if((i+j)%4===0||j===2)cake(x,h+.056,-.662,.147,[0x663933,0xd7ba93,0x76503c][i%3])
       else{
        for(let t=0;t<3;t++){
         const X=x+(t-1)*.113
         box(X-.049,X+.049,h+.053,h+.153,-.738,-.511,[0x8f5732,0xc4926b,0xb58846,0x74452a][(i+j+t)%4])
         box(X-.049,X+.049,h+.15,h+.167,-.739,-.511,0xebcf9e)
        }
       }
       box(x-.048,x+.047,h+.049,h+.108,-.425,-.411,0xcbbca3)
      }
     }
     for(let x of [L,(L+R)*.5,R])box(x-.017,x+.017,.7,1.679,-.373,-.312,0x574941)
     for(let j=0;j<3;j++){
      const y=1.849+j*.36
      box(L,R,y,y+.041,d+.03,d+.408,0x82664d)
      for(let i=0;i<15;i++){
       let xx=L+.102+i*.36
       if((j*7+i)%6===0)continue
       box(xx,xx+.292,y+.042,y+.302,d+.083,d+.36,[0xa07a57,0x624841,0x98644d,0x977659][(i>>2)+j&3])
       front(xx+.107,xx+.183,y+.065,y+.27,d+.367,0xc3a271)
      }
     }
    }else{
     // The 208 Johnston lobby is a narrow, lightly furnished return.
     front(a+.071,b-.071,.213,H-.116,d+.017,0x242021)
     for(let i=0;i<18;i++){
      const q=a+.18+i*.231
      box(q,q+.058,.21,H-.167,d+.029,d+.142,0x765139)
     }
     for(let x of [a+.633,b-.684]){
      box(x-.406,x+.406,.212,1.202,-1.022,-.511,0x493528)
      box(x-.46,x+.46,1.187,1.231,-1.066,-.456,0xc29d6a)
      for(let k=0;k<6;k++){
       const X=x-.204+.08*k
       box(X-.018,X+.018,1.24,1.37+.076*k,-.823,-.687,0x957352)
      }
     }
     for(let i=0;i<3;i++){
      const D=-.343-.36*i,x=a+.421+.344*i
      rect([x,2.829,D],[x+.038,2.829,D],[x+.529,2.243,D],[x+.482,2.243,D],0xebcc91,[.88,.84,.74,.63])
      rect([x+.482,2.243,D],[x+.529,2.243,D],[x+.344,1.88,D],[x+.306,1.88,D],0xc4a577,[.74,.77,.57,.62])
     }
     slab(a+.803,b-.805,.172,-1.938,-.158,0x483632)
     for(let X of [m-.732,m+.732])box(X-.021,X+.021,.19,H-.085,-.413,-.347,0xa38a64)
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
