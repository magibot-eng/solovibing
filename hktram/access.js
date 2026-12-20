// Yee Wo circular bridge, south-west straight access. Three tread planes
// read from I372111561703063C0. Coordinates are the original glTF after HK1980 conversion.
export function finishAccess(T,site){
 const flights=[
 [[1532.568,.377,-338.299],[1531.955,.377,-336.559],[1536.374,2.887,-337.008],[1535.784,2.887,-335.263],15],
 [[1537.526,2.887,-336.618],[1536.915,2.887,-334.881],[1540.842,5.072,-335.492],[1540.251,5.072,-333.752],13],
 [[1542.099,5.072,-335.065],[1541.51,5.072,-333.326],[1545.409,7.16,-333.942],[1544.821,7.16,-332.206],12]]
 const root=new T.Group();root.name='Yee Wo · south-west stair';site.add(root)
 const set=[0,1].map(()=>({points:[],col:[],uv:[],i:[]}))
 const rgb=new T.Color(),up=new T.Vector3(0,1,0),vec=a=>new T.Vector3(...a)
 function quad(bucket,p,q,r,s,col,shade,u,v){
 const b=set[bucket],j=b.points.length/3
 b.points.push(...p,...q,...r,...s)
 rgb.set(col)
 for(const f of shade)b.col.push(rgb.r*f,rgb.g*f,rgb.b*f)
 b.uv.push(0,0,u,0,u,v,0,v);b.i.push(j,j+1,j+2,j,j+2,j+3)
 }
 const mounts=[]
 let seed=13
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<flights.length;i++){
 const [a,b,c,d,N]=flights[i],A=vec(a),B=vec(b),C=vec(c),D=vec(d)
 const axis=C.clone().sub(A).setY(0),run=axis.length(),rise=C.y-A.y
 axis.normalize()
 const start=A.clone().lerp(B,.5),end=C.clone().lerp(D,.5)
 const point=(s,k,h)=>A.clone().lerp(C,s/run).lerp(B.clone().lerp(D,s/run),k).setY(A.y+h)
 function row(s0,s1,h0,h1,l,r,col,f,metal=0){
 const width=A.distanceTo(B)*(r-l)
 quad(metal,point(s0,l,h0),point(s1,l,h1),point(s1,r,h1),point(s0,r,h0),col,
 [f*.98,f,f*.987,f*.96],Math.hypot(s1-s0,h1-h0)*2.2,width*2.2)
 }
 for(let n=0;n<N;n++){
 const s=n*run/N,t=(n+1)*run/N,h=(n+1)*rise/N+.014
 const f=(.87+.085*rand())*(1-.13*i)*(1-.12*Math.abs(2*n/N-1))
 // Closed riser over the inclined survey surface, recessed joint, narrow anti-slip insert.
 row(s,s,h-.015,h-rise/N-.022,0,1,0x827b73,.61*f)
 row(s-.008,s+.002,h,h-.021,0,1,0xbbb3a1,.89*f)
 row(s-.008,t,h,h,0,1,0x9b9990,f)
 row(s+.009,s+.036,h+.002,h+.002,.026,.974,0x44423b,f)
 row(s+.037,s+.043,h+.003,h+.003,.026,.974,0xc6b79a,.89*f)
 for(const side of [0,.943])row(s+.004,t-.004,h+.002,h+.002,side,side+.057,0x72685b,.82*f)
 const split=.49+.019*(i%2)
 row(s+.045,t,h+.001,h+.001,split,split+.005,0x665e53,.75*f)
 }
 // I372111561703063C0. Fill the vertical gap between the mapped toe and the project footway.
 if(i===0){
  row(.001,.001,.002,-.242,-.148,1.15,0x797367,.776)
  row(-.312,.001,.004,.004,-.152,1.155,0x8d8377,.83)
  row(-.313,-.313,.004,-.239,-.152,1.155,0x726654,.715)
  for(let k of [-.148,1.15]){
   const sign=k<0?-1:1,t=k+sign*.016
   const under=x=>Math.max(0,(x-.577)*.623)
   const upper=x=>.236+x*.6875
   quad(0,point(-.32,t,-.25),point(.68,t,-.25),point(.68,t,.071),point(-.32,t,.004),0x756958,[.36,.29,.72,.81],2.26,1.04)
   const knots=[.003,.579,1.625,2.697,3.842,4.022,5.217]
   for(let j=0;j<knots.length-1;j++){
    let a=knots[j],b=knots[j+1]
    const edge=x=>x<4.02?upper(x):2.999
    const low=x=>x<3.842?under(x):2.05
    quad(0,point(a,t,low(a)),point(b,t,low(b)),point(b,t,edge(b)),point(a,t,edge(a)),0x968675,[.62,.54,.98,.94],(b-a)*1.63,1.51)
    const front=t+sign*.005
    quad(0,point(a,front,edge(a)-.094),point(b,front,edge(b)-.094),point(b,front,edge(b)-.015),point(a,front,edge(a)-.015),0xb6a58c,[.78,.65,.91,.92],2.1,.54)
    if(j>0){
     quad(0,point(a,front,low(a)),point(a+.013,front,low(a+.013)),point(a+.013,front,edge(a+.013)),point(a,front,edge(a)),0x514339,[.54,.55,.62,.73],.1,.66)
    }
   }
   quad(0,point(.014,t,-.016),point(.014,t,.211),point(.583,t,.612),point(.583,t,-.015),0x887969,[.72,.86,.88,.67],.89,.98)
  }
 }

 // Landing seam pattern and wear, flush to the mapped limits.
 if(i<2){
 const landing=end.distanceTo(vec(flights[i+1][0]).lerp(vec(flights[i+1][1]),.5))
 for(let k=0;k<3;k++)for(let l=0;l<4;l++)row(run+landing*k/3,run+landing*(k+1)/3-.009,.017+rise,.017+rise,l*.25,l*.25+.246,0xa49c90,.83+.09*rand())
 }
 // Rail sockets sit on top of the existing side cheeks. Keep original handrails.
 for(let j=0;j<=3;j++)for(const side of [-.066,1.066]){
 const u=(j+.13)/3.26
 mounts.push(point(u*run,side,u*rise+.206))
 }
 }
 const tex=document.createElement('canvas');tex.width=tex.height=192
 const g=tex.getContext('2d')
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
 const l=Math.floor(241-rand()*22-(rand()<.026?56:0))
 g.fillStyle='rgb('+l+','+l+','+l+')';g.fillRect(x,y,1,1)
 }
 const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 const b=set[0],geo=new T.BufferGeometry()
 for(const [name,data,n]of [['position',b.points,3],['color',b.col,3],['uv',b.uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(data,n))
 geo.setIndex(b.i);geo.computeVertexNormals()
 root.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,map,side:T.DoubleSide,roughness:.893,metalness:0})))
 const feet=new T.InstancedMesh(new T.CylinderGeometry(.052,.067,.055,12),new T.MeshStandardMaterial({color:0x304d44,roughness:.58,metalness:.51}),mounts.length)
 mounts.forEach((p,i)=>feet.setMatrixAt(i,new T.Matrix4().makeTranslation(p.x,p.y,p.z)))
 root.add(feet)
}
