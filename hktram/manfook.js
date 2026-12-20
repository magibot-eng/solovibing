import {shopGlass} from "./east.js"
// Local X follows the facade as seen from the street. Z points toward the viewer.
const data=[
// Lands GLTF world frame. Interventions stop before adjacent Tin Lok returns.
["B366811557701063C0",1018.7885,-286.7302,1013.119,-284.779,0,2.848,[[1.99,'red'],[3.28,'door'],[5.996,'cream']]],
["B366811557701063C0",1017.364,-264.116,1018.7885,-286.7302,0,2.848,[[5.65,'stall'],[8.38,'gate'],[11.21,'shut'],[15.005,'shut'],[17.62,'cream'],[19.17,'door'],[22.658,'red']]],
["B366811557701063C0",987.6616,-276.0163,986.641,-260.965,0,2.756,[[4.883,'meat'],[6.21,'gate'],[12.42,'shut'],[15.081,'gate']]],
["B366311555102063C0",978.465,-267.963,975.7729,-270.1091,0,2.556,[[3.442,'warm']]],
["B366311555102063C0",977.193,-250.765,978.465,-267.963,0,3.5,[[2.35,'gate'],[5.25,'panel'],[6.81,'door'],[8.78,'panel'],[12.07,'warm'],[17.24,'warm']]],
["B367091563501063C0",1030.191,-327.924,1037.255,-330.981,0,2.752,[[2.732,'screen'],[4.955,'door'],[7.694,'screen']]],
["B367481560701063C0",1064.821,-305.731,1064.007,-288.594,0,3.607,[[2.59,'gate'],[5.284,'shut'],[8.04,'panel'],[12.236,'shut'],[14.65,'door'],[17.146,'gate']]],
["B366831561701063C0",1000.079,-313.409,1006.543,-316.016,0,2.523,[[2.945,'roast'],[4.021,'door'],[6.965,'roast']]],
["B366691561201063C0",986.349,-307.794,1000.122,-313.357,4.637,2.71,[[10.689,'amber'],[12.066,'door'],[14.84,'amber']]]
]
const rows=data.map(([id,X,Z,x,z,start,h,parts])=>{
 const L=Math.hypot(x-X,z-Z),u=(x-X)/L,v=(z-Z)/L
 return {id,X,Z,u,v,start,h,parts}
})
// Keep the exact atlas above the lintel. Split only triangles coplanar with
// measured ground-storey openings. Retain the UVs on both sides of a cut.
export function maskManfook(T,g,id){
 const matches=rows.filter(r=>id?.startsWith(r.id))
 if(!matches.length||!g.index)return false
 let changed=false
 for(const r of matches){
  const {X,Z,u,v,start,h,parts}=r,hi=parts.at(-1)[0]
  const attr=Object.entries(g.attributes),pos=g.attributes.position,index=g.index.array
  const append=attr.map(()=>[]),keep=[]
  let added=0
  const vertex=j=>{
   const x=pos.getX(j)-X,z=pos.getZ(j)-Z
   return {j,s:x*u+z*v,y:pos.getY(j),d:z*u-x*v}
  }
  const values=p=>p.val||(p.val=attr.map(([,a])=>Array.from(a.array.subarray(p.j*a.itemSize,(p.j+1)*a.itemSize))))
  function push(p,inset){
   if(!inset&&p.j!=null)return p.j
   values(p).forEach((a,i)=>{
    if(attr[i][0]==='position')append[i].push(a[0]+v*inset,a[1],a[2]-u*inset)
    else append[i].push(...a)
   })
   return pos.count+added++
  }
  function split(poly,key,cut,sign){
   const inside=[],outside=[]
   for(let j=0;j<poly.length;j++){
    const p=poly[j],q=poly[(j+1)%poly.length],a=(p[key]-cut)*sign,b=(q[key]-cut)*sign
    if(a>=0)inside.push(p)
    if(a<=0)outside.push(p)
    if(a*b<0){
     const t=a/(a-b),w=values(q)
     const hit={s:p.s+(q.s-p.s)*t,y:p.y+(q.y-p.y)*t,val:values(p).map((row,i)=>row.map((x,k)=>x+(w[i][k]-x)*t))}
     inside.push(hit);outside.push(hit)
    }
   }
   return [inside,outside]
  }
  function draw(poly,inset=0){
   if(poly.length<3)return
   const ids=poly.map(o=>push(o,inset))
   for(let i=1;i<ids.length-1;i++)keep.push(ids[0],ids[i],ids[i+1])
  }
  let cutCount=0
  for(let i=0;i<index.length;i+=3){
   const t=[index[i],index[i+1],index[i+2]],p=t.map(vertex)
   if(p.some(a=>Math.abs(a.d)>.045)||p.every(a=>a.y>=h)||p.every(a=>a.s<=start)||p.every(a=>a.s>=hi)){
    keep.push(...t);continue
   }
   const [a,b,c]=p
   if(Math.abs((b.s-a.s)*(c.y-a.y)-(c.s-a.s)*(b.y-a.y))<1e-6){keep.push(...t);continue}
   let inner=p,out
   for(const [key,edge,sign] of [['s',start,1],['s',hi,-1],['y',h,-1]]){
    ;[inner,out]=split(inner,key,edge,sign);draw(out)
   }
   cutCount++
  }
  if(cutCount){
   for(let i=0;i<attr.length;i++){
    const [name,a]=attr[i],arr=new a.array.constructor(a.array.length+append[i].length)
    arr.set(a.array);arr.set(append[i],a.array.length)
    g.setAttribute(name,new T.BufferAttribute(arr,a.itemSize,a.normalized))
   }
   g.setIndex(keep);changed=true
  }
 }
 if(changed){g.computeBoundingBox();g.computeBoundingSphere()}
 return changed
}
export function buildManfook(T,site){
 const root=new T.Group();root.name='Hennessy Road · Canal Road West';site.add(root)
 const material=new T.MeshBasicMaterial({vertexColors:true}),glass=shopGlass(T)
 const cube=new T.BoxGeometry(),col=[]
 const p=cube.attributes.position,n=cube.attributes.normal
 for(let i=0;i<p.count;i++){
  const w=.66+.28*n.getZ(i)+.22*n.getY(i)+.06*n.getX(i)+.26*p.getY(i)
  col.push(w,w,w)
 }
 cube.setAttribute('color',new T.Float32BufferAttribute(col,3))
 let seed=73231
 const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
 const choose=a=>a[Math.floor(random()*a.length)]
 const black=0x100f12,dark=0x242326,ivory=0xa19587,marble=0x665d52,gold=0x917241,steel=0x62666a,oak=0x724429
 for(const {id,X,Z,u,v,start,h:ceiling,parts}of rows){
  const h=Math.min(ceiling,4.12)
  const group=new T.Group();group.name=id+' · ground';group.position.set(X,0,Z);group.rotation.y=-Math.atan2(v,u);root.add(group)
  const batch=[],panes=[]
  const box=(x,y,z,w,height,deep,color,angle=0)=>{
   if(w<=0||height<=0||deep<=0)return
   batch.push([x,y,z,w,height,deep,color,angle])
  }
  const man=id.startsWith('B36681')&&h>2.8
  const end=parts.at(-1)[0],manStart=end>10?15.005:0
  function label(x,y,z,w,H){
   const el=document.createElement('canvas');el.width=1280;el.height=400
   const g=el.getContext('2d')
   g.fillStyle='#151416';g.fillRect(0,0,1280,400)
   g.textAlign='center';g.textBaseline='middle'
   g.shadowColor='#ffe7a54d';g.shadowBlur=15
   g.font='bold 191px "PingFang HK",sans-serif';g.fillStyle='#f1e8bb'
   g.fillText('萬福珠寶',640,155,872)
   g.font='bold 73px Helvetica,sans-serif';g.fillStyle='#fff7d8'
   g.fillText('MANFOOK JEWELLERY',640,296,805)
   const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
   const o=new T.Mesh(new T.PlaneGeometry(w,H),new T.MeshBasicMaterial({map}))
   o.position.set(x,y,z);group.add(o)
  }
  if(man){
   const side=end>10,w=end-manStart,m=manStart+w/2
   // Fascia projects beyond both limits of the ground-floor glass.
   const d=side?.351:.367
   box(m,3.853,.143,w+.521,2.071,.392,black)
   label(m,3.853,d,w+.308,1.974)
   for(const y of [2.835,4.88])box(m,y,d,w+.522,.038,.074,0x494039)
   for(const s of [-1,1])box(m+s*(w/2+.205),3.85,d,.031,2.073,.044,0x443b36)
   if(side){
    box(end+.184,3.849,.152,.522,2.041,.38,0x171517)
    for(let j=0;j<5;j++){
     const x=1.502+j*3
     box(x,3.459,.043,2.992,1.238,.146,[0x833322,0x783225,0x3a3023,0x473d36,0x58201a][j])
     box(x,2.896,.12,2.994,.068,.21,0x493328)
     box(x,2.841,.151,2.297,.025,.043,0xddaa70)
    }
   }
   box(m,2.794,.105,w+.283,.045,.383,0x443b35)
   label(side?18.31:2.668,1.907,-.854,1.884,.664)
  }
  if(id.startsWith('B36748')){
   box(end/2,2.958,.05,end,.986,.21,0x5d4b31)
   box(end/2,2.576,.18,end,.049,.11,0xe4bf76)
   for(let j=0;j<11;j++)box((j+.5)*end/11,2.991,.166,.018,.903,.022,0x40382f)
   for(let j=0;j<17;j++){
    const m=(j+.5)*end/17
    box(m,4.824,.045,.99,2.414,.129,0x242931)
    box(m-.49,4.824,.122,.046,2.414,.094,0x454746)
   }
   box(end/2,3.576,.141,end,.187,.393,dark)
  }
  const pearl=0xffe6b4,red=0x932216
  let a=start
  for(const [b,t] of parts){
   const w=b-a,m=(a+b)/2,H=id.startsWith('B36748')?2.47:h
   const still=['shut','panel','gate'].includes(t)
   const shade=t==='warm'?0x58301c:t==='amber'?0x37271b:man?0x21191b:0x363131
   const rim=t==='warm'||t==='amber'?0x75603f:man?0x362620:0x454447
   const depth=still?.384:Math.min(1.55,w*.496)
   box(m,(H-.41)/2,-depth,w+.009,H+.509,.102,shade)
   box(m,.111,-depth/2,w,.166,depth+.133,0x574837)
   box(m,H-.04,-depth/2,w,.108,depth+.19,black)
   box(m,H-.079,.054,w,.11,.153,rim)
   for(let x of [a+.057,b-.057]){
    box(x,H/2,-depth/2,.121,H,depth+.134,rim)
    box(x,H/2,.091,.087,H,.072,shade)
    box(x,.243,.093,.139,.174,.11,dark)
    box(x+.026,H/2,.134,.012,H,.018,0x8f7c5b)
   }
   if(still){
    const c=t==='panel'?oak:t==='gate'?0x282426:0x433e3b
    box(m,H/2,-.205,w-.147,H,.106,c)
    if(t==='shut')for(let y=.236;y<H-.094;y+=.094)box(m,y,-.136,w-.195,.024,.036,0x353132)
    else for(let x=a+.18;x<b-.17;x+=t==='gate'?.132:.341)box(x,H/2,-.107,.039,H,.085,t==='gate'?steel:0x543426)
    box(m,H-.18,.012,w,.24,.259,shade)
    a=b;continue
   }
   const n=Math.max(1,Math.round(w/1.294)),inc=w/n
   for(let j=0;j<n;j++){
    const x=a+inc*(j+.5)
    panes.push([x,H*.5+.058,.048,inc-.028,H-.296])
    if(j)box(x-inc*.5,H*.5,.055,.035,H,.063,rim)
    box(x,H-.131,-.288,.121,.032,.12,pearl)
    if(t==='door')continue
    if(t==='screen'){
     box(x,.913,-.541,inc*.919,.902,.109,dark)
     box(x,.924,-.476,inc*.872,.813,.023,0x1c2941)
     for(let k=0;k<3;k++)box(x,.816+.148*k,-.456,inc*.681,.029,.02,0x495a72)
     continue
    }
    if(t==='meat'||t==='roast'||t==='stall'){
     box(x,.644,-.451,inc,.923,.671,0x512c22)
     box(x,1.13,-.431,inc,.078,.723,steel)
     box(x,2.095,-.29,inc,.036,.031,0xffce8a)
     for(let k=0;k<6;k++){
      const X=x+inc*(k-2.5)/6,r=.199+random()*.231
      box(X,1.181,-.366,inc*.143,.104,.301,choose([0xb75837,0xb64921,0xcd8750]))
      if(t!=='stall'){
       box(X,1.941,-.315,.012,.317,.019,steel)
       box(X,1.829-r/2,-.315,.129,r,.172,choose([0x83311d,0x8d411a,0xb45427]))
      }
     }
     continue
    }
    box(x,.604,-.441,inc,.848,.703,shade)
    box(x,1.047,-.441,inc,.055,.738,0xbd894c)
    box(x,.301,-.081,inc,.049,.031,rim)
    box(x,1.09,-.431,inc-.03,.039,.633,t==='red'?red:0xe7c498)
    box(x,H-.202,-.249,inc*.803,.039,.044,pearl)
    for(let k=0;k<4;k++){
     const X=x+(k-1.5)*inc*.222
     const y=1.159+(1.52-Math.abs(k-1.5))*.152
     box(X,(1.111+y)/2,-.452,inc*.214,y-1.1,.27,t==='red'?red:0x947957)
     const velvet=t==='red'?0xc53016:t==='cream'?0xe9d5b5:0x3b2218
     box(X,y+.128,-.475,.185,.256,.135,velvet)
     box(X,y+.272,-.475,.132,.069,.121,velvet)
     for(let l=-3;l<=3;l++)box(X+l*.021,y+.068+.019*l*l,-.395,.022,.039,.015,l===0?0xffeda5:0xefaa43)
     box(X,1.172,-.161,.111,.042,.039,pearl)
    }
   }
   if(t==='door'){
    box(m,H/2,.075,.052,H,.061,rim)
    for(let x of [m-.095,m+.095])box(x,1.245,.114,.029,.642,.03,0xc5a572)
   }
   for(let y of [.263,H-.393])box(m,y,.071,w,.046,.056,rim)
   a=b
  }
  if(batch.length){
   const mesh=new T.InstancedMesh(cube,material,batch.length),mat=new T.Matrix4(),color=new T.Color()
   batch.forEach(([x,y,z,w,h,d,c,angle],i)=>{
    mat.makeScale(w,h,d);mat.setPosition(x,y,z);mesh.setMatrixAt(i,mat);mesh.setColorAt(i,color.set(c))
   })
   group.add(mesh)
  }
  if(panes.length){
   const geometry=new T.BufferGeometry(),coords=[],uv=[],idx=[]
   for(const [x,y,z,w,h] of panes){
    const i=coords.length/3
    coords.push(x-w/2,y-h/2,z,x+w/2,y-h/2,z,x+w/2,y+h/2,z,x-w/2,y+h/2,z)
    uv.push(0,0,1,0,1,1,0,1);idx.push(i,i+1,i+2,i,i+2,i+3)
   }
   geometry.setAttribute('position',new T.Float32BufferAttribute(coords,3))
   geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   geometry.setIndex(idx);geometry.computeVertexNormals()
   group.add(new T.Mesh(geometry,glass))
  }
 }
}
