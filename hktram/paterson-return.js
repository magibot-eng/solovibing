// Paterson Street return of Hong Kong Mansion, B371491569901063C0.
// The four old triangles covered 37.255 m of frontage with cars baked across their lower edge.
export function returnShops(T,site){
 const X=1499.4428,Z=-380.89,U=1487.229-X,V=-416.0856-Z,L=Math.hypot(U,V)
 const root=new T.Group();root.name='Hong Kong Mansion · east return';root.position.set(X,0,Z);root.rotation.y=-Math.atan2(V,U);site.add(root)
 const P=[],C=[],idx=[],color=new T.Color(),cube=new T.BoxGeometry(),a=cube.attributes.position,N=cube.attributes.normal
 let seed=3293
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function b(x,y,d,w,h,t,col,f=1){
  const k=P.length/3;color.set(col)
  for(let j=0;j<a.count;j++){
    P.push(x+w*a.getX(j),y+h*a.getY(j),d+t*a.getZ(j))
    const brightness=(.73+.24*N.getZ(j)+.23*N.getY(j)+.13*N.getX(j)+.31*a.getY(j))*f
    C.push(color.r*brightness,color.g*brightness,color.b*brightness)
  }
  for(const i of cube.index.array)idx.push(k+i)
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(idx)
  root.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true})))
 }
 function print(x,y,d,w,h,draw){
  const c=document.createElement('canvas');c.width=800;c.height=Math.round(800*h/w)
  const g=c.getContext('2d');draw(g,c.width,c.height)
  const tex=new T.CanvasTexture(c);tex.anisotropy=4;tex.colorSpace=T.SRGBColorSpace
  const pane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));pane.position.set(x,y,d);root.add(pane)
 }
 const metal=0x665f58,soot=0x241f1d
 b(L*.5,4.743,-.193,L+.063,2.53,.364,0x504c44)
 b(L*.5,1.89,-2.443,L+.05,4.15,.203,0x241e1c)
 b(L*.5,.095,-1.13,L,.152,2.38,0x5d5650)
 // Screened services above the lintels and under the billboard
 for(let i=0;i<22;i++){
  const x=.831+i*1.656
  b(x,4.945,.042,1.655,1.976,.106,0x2a2927)
  b(x,5.003,.119,1.362,1.68,.13,0x1e1e1d)
  for(let j=0;j<8;j++)b(x,4.341+j*.176,.215,1.316,.04,.061,0x47413b)
  b(x-.769,4.99,.143,.05,2.012,.16,metal)
 }
 const palette=[0x7d2a22,0x8d6b2c,0x843433,0x25465f,0xdad4b5,0x4c632e,0x74655b]
 const frame=[0,3.19,7.14,10.5,14.93,19.73,23.98,28.67,31.37,34.49,L]
 const trims=[0x842428,0x926735,0x514034,0x713839,0x204865,0xe2d5b7,0x65743f,0x46392c,0x4b4943,0x676257]
 const panes=[]
 for(let j=0;j<frame.length-1;j++){
  const A=frame[j],B=frame[j+1],x=(A+B)/2,w=B-A
  const h=[2.69,2.77,2.876,2.862,2.84,2.76,2.777,2.655,3.907,3.266][j],d=[1.11,1.29,.92,1.87,1.68,1.49,2.207,1.03,.28,1.718][j]
  const tint=j>7?0x494441:j===4?0xa6c9d0:j===5?0xffefce:0xe3b87d
  // Sealed party walls, floor, returns, illuminated fascia projection.
  for(let X of [A+.044,B-.044]){
    b(X,1.91,-1.154,.111,3.9,2.59,0x65594d)
    b(X,h/2+.101,.063,.117,h,.117,metal)
    b(X-.037,h/2+.103,.13,.016,h,.019,0xa19781)
  }
  b(x,h,-1.01,w,.115,2.628,0x4c453a)
  b(x,(h+4.173)/2,.069,w-.037,4.173-h,.277,trims[j])
  b(x,h+.019,.221,w,.077,.14,0x27231e)
  b(x,h-.099,.113,w*.63,.028,.061,tint,.83)
  b(x,h*.54,-d,w,h,.126,j===1?0x765036:0x3b3633)
  b(x,.198,-.107,w,.117,.428,0x635649)
  if(j===8||j===9){
    if(j===8)for(let k=0;k<28;k++)b(x,.306+k*.127,-.056,w-.197,.096,.084,0x554e49)
    else{b(x,1.326,-.7,w-.282,2.365,.071,0x221d18);b(x,2.565,-.5,w*.57,.031,.143,0xd3be96)}
    continue
  }
  const n=Math.max(3,Math.round(w/1.06))
  for(let k=0;k<n;k++){
    const x=A+w*(k+.5)/n,ww=w/n
    b(x,h-.146,-.55,.32,.024,.154,tint,1.22)
    b(x-ww*.5,h*.5,-.097,.043,h,.068,j===1?0x786846:0x312f2d)
    if(k===Math.floor(n*.5)){
     for(let sign of [-1,1])b(x+sign*.074,1.05,-.044,.026,.63,.032,0x9d8d6f)
     b(x,1.238,-d+.133,ww-.15,1.944,.051,0x221f1e)
     b(x,.784,-d+.197,ww-.198,.057,.062,0x534539)
     continue
    }
    b(x,.533,-d+.376,ww-.06,.774,.687,j===3?0x694538:0x474037)
    b(x,.944,-d+.401,ww-.039,.079,.737,0x9a876e)
    const shelfCount=[3,2,2,3,2,4,2,3][j]
    for(let l=0;l<shelfCount;l++){
     let H=.986+l*.33
     b(x,H,-d+.265,ww-.091,.026,.405,metal)
     const count=Math.floor(ww/(j===5?.144:.23))
     for(let m=0;m<count;m++){
      const w=.72*(ww-.102)/count,z=-d+.28+rnd()*.083,h=.098+rnd()*.124
      const u=x+(ww-.12)*((m+.5)/count-.5)
      b(u,H+.022+h/2,z,w,h,.142,palette[Math.floor(rnd()*palette.length)])
      b(u,H+.094,z+.073,w*.62,.038,.012,0xd4c8ac)
     }
    }
  }
  panes.push([x,h/2+.084,w-.177,h-.24])
 }
 const paneMat=new T.MeshBasicMaterial({transparent:true,opacity:.104,depthWrite:false,color:0x617083})
 for(let [x,y,w,h] of panes){
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),paneMat);mesh.position.set(x,y,-.092);root.add(mesh)
 }
 // Retail signs visible in the measured atlas, with uncertain lettering omitted.
 print(21.846,3.438,.222,4.117,1.292,(g,w,h)=>{
  g.fillStyle='#cec9b3';g.fillRect(0,0,w,h)
  for(const [index,col] of ['#bb5a25','#8d2119','#145d39'].entries()){
   g.fillStyle=col;g.fillRect(0,h*(.165+.24*index),w,h*.184)
  }
  g.fillStyle='#ded8c8';g.fillRect(295,0,210,h)
  g.fillStyle='#b93822';g.textAlign='center';g.font='bold 187px Helvetica';g.fillText('7',400,175)
  g.fillStyle='#184d32';g.font='bold 36px Helvetica';g.fillText('ELEVEN',399,202)
 })
 b(23.02,4.998,.252,10.416,1.654,.482,0x456221)
 print(23.02,4.998,.498,10.362,1.597,(g,w,h)=>{
  g.fillStyle='#56742d';g.fillRect(0,0,w,h);g.fillStyle='#e2dcc9';g.font='bold 92px Helvetica';g.textAlign='center';g.fillText('Pricerite',400,91)
 })
 finish()
}
