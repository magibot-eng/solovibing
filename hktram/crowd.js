import {shopGlass} from "./east.js"
// Lands Department HK1980 ground-storey planes, local bay cuts in metres.
const data=[["B362781547901063C0", 592.8803, -174.8786, 603.0268, -176.112, 0.23, 2.16, [[1.18, "w"], [4.99, "j"]]], ["B362781547901063C0", 592.8803, -174.8786, 603.0268, -176.112, 5.095, 2.13, [[5.95, "w"], [10.2, "j"]]], ["B362781547901063C0", 603.0268, -176.112, 607.5776, -177.6569, 0.01, 2.01, [[1.16, "d"]]], ["B362971548301063C0", 607.562, -177.6882, 636.5542, -186.8952, 2.74, 2.39, [[3.79, "j"], [4.01, "w"], [7.55, "m"]]], ["B362971548301063C0", 607.562, -177.6882, 636.5542, -186.8952, 12.38, 2.4, [[14.14, "d"], [15.99, "l"]]], ["B362971548301063C0", 607.562, -177.6882, 636.5542, -186.8952, 20.87, 2.405, [[21.25, "w"], [23.55, "c"], [25.13, "l"]]], ["B363161549001063C0", 636.4956, -186.8757, 641.0112, -188.1296, 2.88, 2.12, [[4.675, "j"]]]]
const rows=data.map(([id,X,Z,x,z,start,h,parts])=>{
 const L=Math.hypot(x-X,z-Z),u=(x-X)/L,v=(z-Z)/L
 return {id,X,Z,u,v,start,h,parts}
})
// Keep the exact atlas above the lintel. Split only triangles coplanar with
// measured ground-storey openings. Retain the UVs on both sides of a cut.
export function maskCrowd(T,g,id){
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
   // Retain clean photographic interiors, now behind the jambs.
   let lo=start
   for(const [end,type] of parts){
    if(type==='g')draw(split(split(inner,'s',lo,1)[0],'s',end,-1)[0],.68)
    lo=end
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
export function buildCrowd(T,site){
 const root=new T.Group();root.name='Hennessy Road · north retail row';site.add(root)
 const material=new T.MeshBasicMaterial({vertexColors:true}),glass=shopGlass(T)
 const cube=new T.BoxGeometry(),col=[]
 const p=cube.attributes.position,n=cube.attributes.normal
 for(let i=0;i<p.count;i++){
  const w=.66+.28*n.getZ(i)+.22*n.getY(i)+.06*n.getX(i)+.26*p.getY(i)
  col.push(w,w,w)
 }
 cube.setAttribute('color',new T.Float32BufferAttribute(col,3))
 let seed=92910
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
  let a=start
  for(const [b,t]of parts){
   const w=b-a,m=(a+b)/2,H=h-.17
   const panel=t==='w'||t==='x',closed=t==='s'||t==='d',tall=H>3.6
   const depth=panel?.17:closed?.34:t==='g'?.74:t==='l'?1.85:1.23
   const tone=choose([0xf3cb94,0xcddbe5,0xd9d6c8,0xffdea6])
   const finish=id.startsWith('B36278')?0x70645d:choose([marble,steel,0x52443c,0x444047,0x392f2e])
   const rim=t==='c'||t==='l'?gold:t==='b'?steel:dark
   const shade=choose([0x1e1d20,0x2e2928,0x201e1e,0x24262c])
   box(m,(h-1)/2,-depth-.055,w+.012,h+1.04,.09,shade)
   box(m,.093,-depth*.5,w,.15,depth+.09,marble)
   box(m,h-.022,-depth*.5,w,.067,depth+.15,dark)
   box(m,h-.042,.052,w,.095,.156,rim)
   box(m,h-.108,.036,w,.024,.104,black)
   for(const x of [a+.046,b-.046]){
    box(x,(h-.64)*.5,-depth*.5,.097,h+.64,depth+.09,finish)
    box(x,.237,.038,.1,.145,.04,dark)
    box(x,H*.5+.16,.049,.022,H,.02,rim)
   }
   if(ceiling>h){
    const top=(ceiling+h)*.5
    box(m,top,-.084,w+.011,ceiling-h+.058,.139,0x232020)
    const N=Math.ceil(w/.244)
    for(let j=0;j<N;j++)box(a+w*(j+.5)/N,top,.01,.072,ceiling-h,.138,0x555354)
    box(m,h+.053,.028,w,.129,.24,steel)
    box(m,ceiling-.043,.027,w,.094,.19,0x282829)
   }
   if(panel){
    const N=Math.ceil(w/1.26)
    for(let j=0;j<N;j++){
     const x=a+w*(j+.5)/N
     if(t==='w'){
      for(let i=0;i<4;i++)box(x,.14+H*(i+.5)/4,-.044,w/N-.018,H/4-.013,.08,finish)
     }else{
      for(let y=.24;y<h-.13;y+=.14)box(x,y,-.055,w/N-.015,.079,.125,steel)
     }
    }
   }else if(closed){
    const roller=choose([0x524c47,0x434143,0x504945,0x434749,0x353339])
    const N=Math.ceil(w/4.4)
    for(let j=0;j<N;j++){
     const width=w/N,x=a+width*(j+.5)
     box(x,h*.5,-.266,width-.085,h,.08,roller)
     if(t==='s'){
      for(let y=.28;y<h-.12;y+=.099)box(x,y,-.213,width-.137,.025,.039,0x282628)
      box(x,.225,-.183,width-.07,.124,.081,dark)
      box(x,.245,-.131,.119,.082,.02,steel)
      box(x,h-.19,-.09,width-.1,.22,.19,finish)
     }else{
      box(x,1.51,-.2,width*.46,.62,.049,black)
      box(x+.28,1.03,-.147,.04,.29,.071,steel)
     }
     if(j)box(x-width*.5,h*.5,-.11,.09,h,.24,dark)
    }
   }else{
    const N=Math.max(1,Math.round(w/1.16)),span=(w-.18)/N
    const front=t==='l'?-.38:-.145
    if(t!=='h')panes.push([m,H*.5+.147,front,w-.18,H-.04])
    for(let j=0;j<=N;j++){
     const x=a+.09+j*span
     box(x,h*.5,front+.022,.043,h,.071,rim)
     if(j===Math.ceil(N/2)&&t!=='h'){
      for(const dx of [-.09,.09])box(x+dx,1.08,front+.095,.026,.53,.029,steel)
     }
    }
    box(m,.22,front,w,.126,.09,rim)
    if(t!=='h'&&t!=='g'){
     box(m,h-.115,-.53,w*.81,.049,.105,tone)
     box(m,h-.139,-.52,w*.74,.023,.142,0xe6d2a5)
    }
    if(t==='m'){
     for(const X of [a+.79,b-.79]){
      box(X,1.32,-1.142,1.09,1.57,.065,0x252326)
      box(X,1.45,-1.087,.96,1.14,.054,0x5a6063)
      box(X,2.05,-1.04,.89,.037,.054,0xcde3e8)
      box(X,.84,-.994,1.08,.087,.3,oak)
      box(X,.244,-.66,.41,.042,.39,steel)
      box(X,.427,-.66,.08,.36,.08,steel)
      box(X,.63,-.66,.54,.15,.52,black)
      box(X,.878,-.455,.549,.51,.127,0x28262b)
      for(const dx of [-.259,.259])box(X+dx,.779,-.67,.047,.079,.389,0x39373a)
     }
    }else if(t==='b'||t==='l'){
     const N=Math.max(2,Math.ceil(w/1.4))
     for(let j=0;j<N;j++){
      const x=a+(j+.5)*w/N
      box(x,h*.5,-depth+.07,w/N-.032,h,.118,j%2?0x4d4037:0x51473d)
      if(t==='l'){
       box(x-w/N*.33,h*.5,-depth+.19,.034,H*.87,.046,tone)
       box(x,1.15,-.85,.075,1.84,.092,rim)
      }else{
       box(x,.74,-.72,.76,1.09,.43,steel)
       box(x,1.28,-.61,.63,.56,.18,0x303136)
       box(x,1.34,-.507,.328,.206,.031,0x86adbd)
       box(x,1.02,-.48,.47,.07,.21,black)
      }
     }
    }else if(t==='h'){
     for(let j=0;j<N;j++){
      const x=a+.09+span*(j+.5)
      box(x,h*.5,-.21,span-.01,h,.08,id.startsWith('B36599')?0x552420:0x233949)
      box(x,h*.54,-.159,span*.67,h*.56,.015,0x736353)
      box(x,h*.54,-.147,span*.61,h*.52,.013,0x372727)
      for(let i=0;i<7;i++)box(x,h*.67-.044*i,-.131,span*(.26+.18*random()),.017,.009,ivory)
     }
    }else if(t!=='g'){
     const food=t==='c'||t==='a',opt=t==='o',lamp=food?0xffc27b:tone
     const colors=food?[0x974826,0x99682f,0xb17a42,0x71412b,0x8c2921]:[0x863638,0x526469,0x997947,0x393445,0xa19587,0x534540]
     const bays=Math.max(1,Math.floor(w/1.42))
     for(let j=0;j<bays;j++){
      const W=(w-.29)/bays,x=a+.145+(j+.5)*W
      if(j===0&&bays>2){
       box(x,1.13,-.98,W-.04,1.93,.16,black)
       box(x,1.56,-.864,W*.55,.67,.05,0x826447)
       for(let i=0;i<6;i++)box(x,1.76-i*.069,-.832,W*.39,.018,.01,0xcbb491)
       continue
      }
      box(x,H*.5,-1.13,W-.012,H,.09,food?0x4a2e1e:0x383735)
      const levels=food?2:5
      for(let i=0;i<levels;i++){
       const y=.74+i*(H-.96)/levels
       box(x,y,-.955,W-.046,.037,.314,food?oak:steel)
       if(i===levels-1||opt)box(x,y-.025,-.846,W-.14,.019,.044,lamp)
       const items=Math.max(2,Math.round(W/(opt?.27:food?.32:.158)))
       for(let r=0;r<items;r++){
        const X=x-W/2+(r+.5)*W/items,hg=(opt?.05:food?.105:.14)*(.66+random()*.61)
        box(X,y+.023+hg/2,-.937+random()*.069,W/items*.71,hg,.121,choose(colors))
       }
      }
      if(food){
       box(x,.586,-.53,W-.04,.826,.36,oak)
       box(x,1.01,-.53,W,.066,.406,marble)
       for(let j=0;j<4;j++)box(x+W*(j-1.5)/4,1.117,-.53,W*.17,.114,.16,choose(colors))
      }
     }
    }
   }
   if(!closed&&!panel&&t!=='h'){
    box(m,h+.024,.134,w,.076,.324,finish)
    box(m,h-.019,.246,w*.82,.015,.073,t==='g'?0x9a8a72:0xc0a778)
   }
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
