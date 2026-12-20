import {shopGlass} from "./east.js"
// Local X follows the facade as seen from the street. Z points toward the viewer.
const data=[
["B364071551801063C0",717.394,-212.4974,741.2378,-219.8561,0,3.9,[[5.0,"c"],[14.55,"l"],[15.9,"w"],[24.9535,"c"]]],
["B364071551801063C0",712.226,-228.8054,717.394,-212.4974,0,2.9,[[5.3,"b"],[6.75,"w"],[11.3,"l"],[17.1073,"c"]]],
["B364221547702063C0",752.9214,-191.8444,726.4214,-183.3268,4.8,2.62,[[6.2,"w"],[12.7,"g"],[14.5,"w"],[18.4,"g"],[19.4,"w"],[23.9,"g"]]],
["B364221547702063C0",726.4214,-183.3268,733.436,-161.8425,0,3.94,[[5.1,"w"],[9.8,"x"],[14.4,"w"],[16.5,"d"],[22.6004,"x"]]],
["B364231552301063C0",741.4368171575928,-219.2603412112751,750.8959204693649,-222.30169595552326,0.1,2.24,[[2.6,"j"],[4.7,"d"],[6.45,"l"],[9.936,"c"]]],
["B364371552701063C0",750.7585568141651,-222.7152931871981,774.81,-230.4489,1.4,2.42,[[6.25,"b"],[7.0,"w"],[10.8,"b"],[12.5,"w"],[14.46,"l"],[18.48,"c"],[19.96,"j"],[25.2642,"j"]]],
["B364561554101063C0",774.2036,-232.2487,783.5883,-235.2663,3.14,2.78,[[7.53,"c"]]],
["B364591548802063C0",796.9126,-205.3776,755.5991,-192.403,0.1,2.19,[[1.15,"w"],[7.46,"l"],[8.7,"d"],[10.6,"w"],[16.45,"j"],[22.02,"j"],[28.52,"c"]]],
["B364591548802063C0",796.9126,-205.3776,755.5991,-192.403,28.52,4.746,[[35.94,"s"]]],
["B364591548802063C0",796.9126,-205.3776,755.5991,-192.403,35.94,2.54,[[37.5,"w"],[41.2,"l"],[43.303,"w"]]],
["B364671553701063C0",784.7046,-231.7516,794.0941500139289,-234.71336003019098,0.97,2.41,[[3.72,"g"],[5.4,"d"],[9.8456,"g"]]],
["B364761554001063C0",794.118566860624,-234.70944413240886,803.7114,-237.736,0.38,2.31,[[4.2,"g"],[5.6,"l"],[9.45,"g"]]],
["B364791550401063C0",811.004,-209.716,796.9639,-205.297,0.02,2.98,[[5.63,"c"],[7.64,"j"],[10.23,"j"],[14.7191,"s"]]],
["B364911554501063C0",803.7024,-237.7507,823.0122,-243.8415,0,2.2,[[4.25,"j"],[4.67,"w"],[7.86,"g"],[8.24,"w"],[9.58,"d"],[13.61,"o"],[14.28,"w"],[19.7,"s"],[20.2476,"j"]]],
["B365031555502063C0",822.9878,-243.8503,832.5947,-246.9587,1.03,2.17,[[2.72,"l"],[3.25,"w"],[4.23,"d"],[9.02,"g"]]],
["B365091549902063C0",841.4819,-219.4196,814.2641,-211.153,0,2.62,[[3.99,"c"],[7.48,"j"],[14.21,"j"],[16.82,"d"],[19.56,"l"],[23.91,"j"],[28.4455,"o"]]],
["B365191555301063C0",832.4501731561644,-246.91406442339448,842.3364,-250.0846,0.18,2.04,[[1.15,"w"],[4.43,"j"],[5.82,"l"],[6.21,"w"],[9.85,"j"]]],
["B365231556001063C0",842.1859787534968,-250.038609176334,851.8833,-253.1472,0.18,1.99,[[1.0,"w"],[4.39,"l"],[5.73,"d"],[10.1834,"j"]]],
["B365261551801063C0",851.2783665364849,-222.32227174715496,841.476,-219.195,0.06,2.51,[[6.66,"c"],[10.2891,"j"]]],
["B365311555601063C0",851.7699536664063,-253.07496556280518,861.3567225446047,-256.14675382198163,0.17,1.96,[[3.82,"c"],[4.24,"w"],[5.84,"d"],[7.13,"w"]]],
["B365311555601063C0",851.7699536664063,-253.07496556280518,861.3567225446047,-256.14675382198163,8.79,1.98,[[10.0669,"w"]]],
["B365341552101063C0",856.5415,-223.9723,851.2466,-222.3327,0,2.24,[[5.5429,"h"]]],
["B365341552101063C0",859.585,-222.3708,856.5415,-223.9723,0,1.99,[[0.51,"w"],[2.86,"l"],[3.4391,"w"]]],
["B365341552101063C0",862.793,-213.4895,859.585,-222.3708,1.54,1.98,[[3.17,"d"],[4.45,"w"],[9.4429,"b"]]],
["B365421556701063C0",861.2006,-257.5417,870.5132,-261.1042,3.61,2.21,[[6.1,"g"],[9.91,"g"]]],
["B365421556701063C0",870.5132,-261.1042,864.2632,-277.9167,0.08,2.42,[[2.33,"g"],[9.83,"g"]]],
["B365751558102063C0",892.0669,-269.6462,905.8149,-275.1891,0.01,2.38,[[6.28,"j"]]],
["B365751558102063C0",892.0669,-269.6462,905.8149,-275.1891,10.88,2.46,[[14.8233,"j"]]],
["B365751558102063C0",887.6264,-280.6589,892.0669,-269.6462,3.88,2.26,[[5.3,"w"],[7.13,"g"],[8.17,"w"],[11.8742,"g"]]],
["B365801553701063C0",920.4428,-248.0612,880.2348,-232.1042,0.1,2.96,[[5.24,"s"],[9.7,"s"],[15.62,"s"],[20.42,"s"],[27.93,"l"],[34.71,"s"],[38.61,"s"],[42.37,"s"]]],
["B365801553701063C0",880.2348,-232.1042,886.0698,-214.9831,0,2.97,[[4.87,"s"],[9.12,"s"]]],
["B365801553701063C0",880.2348,-232.1042,886.0698,-214.9831,9.12,6.54,[[13.43,"s"],[18.0881,"l"]]],
["B365991558201063C0",914.1313,-278.528,931.6015638699924,-285.571518424884,1.56,2.08,[[11.81,"h"]]],
["B366311555102063C0",975.7729,-270.1091,924.559,-249.7966,0.04,3.31,[[5.88,"c"],[9.73,"x"],[15.5,"l"],[19.24,"s"],[20.14,"d"],[25.07,"s"],[33.42,"l"],[41.56,"s"],[47.93,"s"],[54.82,"s"]]],
["B366311555102063C0",930.9243,-232.571,924.559,-249.7966,1.95,3.43,[[4.6,"w"],[6.61,"d"],[10.69,"x"],[14.54,"w"],[18.3641,"x"]]],
["B366811557701063C0",1018.7885,-286.7302,987.6616,-276.0163,6.12,2.16,[[9.84,"c"],[13.1,"d"],[17.76,"j"],[22.92,"j"],[27.74,"j"],[32.9192,"a"]]]
]
const rows=data.map(([id,X,Z,x,z,start,h,parts])=>{
 const L=Math.hypot(x-X,z-Z),u=(x-X)/L,v=(z-Z)/L
 return {id,X,Z,u,v,start,h,parts}
})
// Keep the exact atlas above the lintel. Split only triangles coplanar with
// measured ground-storey openings. Retain the UVs on both sides of a cut.
export function maskTin(T,g,id){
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
export function buildTin(T,site){
 const root=new T.Group();root.name='Hennessy Road · Tin Lok Lane';site.add(root)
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
   if(id.startsWith('B36509')&&((a>=3.989&&a<16.81)||a>=19.55))return
   if(w<=0||height<=0||deep<=0)return
   batch.push([x,y,z,w,height,deep,color,angle])
  }
  let a=start
  for(const [b,t]of parts){
   const w=b-a,m=(a+b)/2,H=h-.17
   const panel=t==='w'||t==='x',closed=t==='s'||t==='d',tall=H>3.6
   const depth=panel?.17:closed?.34:t==='g'?.74:t==='l'?1.85:1.23
   const tone=choose([0xf3cb94,0xcddbe5,0xd9d6c8,0xffdea6])
   const finish=id.startsWith('B36580')?0x661715:choose([marble,steel,0x52443c,0x444047,0x392f2e])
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
    for(let j=0;j<N;j++)box(a+w*(j+.5)/N,top,.01,.072,ceiling-h,.138,id.startsWith('B36580')?0x6a2327:0x555354)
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
    const N=Math.max(1,Math.round(w/1.34)),span=(w-.18)/N
    const front=t==='l'?-.38:-.145
    if(t!=='h'&&!(id.startsWith('B36509')&&((a>=3.989&&a<16.81)||a>=19.55)))panes.push([m,H*.5+.147,front,w-.18,H-.04])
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
    if(t==='b'||t==='l'){
     const N=Math.max(2,Math.ceil(w/1.4))
     for(let j=0;j<N;j++){
      const x=a+(j+.5)*w/N
      box(x,h*.5,-depth+.07,w/N-.032,h,.118,j%2?0x4d4037:0x51473d)
      if(t==='l'){
       box(x-w/N*.33,h*.5,-depth+.19,.034,H*.87,.046,tone)
       box(x,1.15,-.85,.075,1.84,.092,rim)
      }else{
       if(id.startsWith('B364371')){
        // Two left-hand terminals and one set back against the right reveal.
        if((a<3 && (j===1||j===2)) || (a>6 && j===N-1)){
         const k=x+.13,D=a>6?-.845:-.49
         box(k,.566,D,.751,.789,.457,0x504853)
         box(k,1.073,D+.037,.704,.382,.316,0x87807c)
         box(k,1.376,D-.07,.724,.535,.198,0x3d383d)
         box(k,1.348,D+.042,.545,.352,.056,0x625f5f)
         box(k,1.36,D+.078,.414,.243,.029,0x697e81)
         box(k,1.102,D+.212,.746,.073,.219,0x807872)
         box(k,.807,D+.237,.357,.059,.042,0x18181c)
         box(k,.689,D+.244,.424,.016,.049,0x8f887e)
         box(k+.275,1.344,D+.047,.021,.116,.052,0xab8551)
        }
        if(a>6){
         box(x,1.32,-depth+.16,w/N-.061,1.842,.066,0x37332e)
         box(x,1.958,-depth+.21,w/N-.159,.109,.052,0x81694c)
        }
       }else{
       box(x,.74,-.72,.76,1.09,.43,steel)
       box(x,1.28,-.61,.63,.56,.18,0x303136)
       box(x,1.34,-.507,.328,.206,.031,0x86adbd)
       box(x,1.02,-.48,.47,.07,.21,black)
       }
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
      const levels=food?2:opt?5:4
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
  if(id.startsWith('B36407')||id.startsWith('B36599'))continue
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
