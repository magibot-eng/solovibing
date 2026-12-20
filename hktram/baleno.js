import {shopGlass} from './east.js'
export function maskCornerShop(T,g,id){
 if(!id.startsWith('B36076153490')||g.index?.count!==2277)return
 const a=g.index.array,b=[]
 for(let i=0;i<a.length;i+=3)if(![703,704,715,716].includes(i/3))b.push(a[i],a[i+1],a[i+2])
 g.setIndex(b)
}
export function cornerShop(T,site){
 const room=new T.Group();room.name='Fleming / shop returns';site.add(room)
 const box=new T.BoxGeometry(),N=[],P=[],I=[],C=new T.Color(),glass=shopGlass(T)
 for(const [x,z,X,Z,style] of [[391.97,-48.61,398.57,-45.43,0],[391.35,-53.87,391.97,-48.61,1]]){
  const span=Math.hypot(X-x,Z-z),u=(X-x)/span,v=(Z-z)/span
  function B(a,h,d,w,y,l,col){
   C.set(col);let i=P.length/3
   const {position:p,normal:n}=box.attributes
   for(let j=0;j<p.count;j++){
    const A=a+p.getX(j)*w,D=d+p.getZ(j)*l
    P.push(x+u*A-v*D,h+p.getY(j)*y,z+v*A+u*D)
    const k=(.7+.22*n.getZ(j)+.14*n.getY(j))*(1+.6*p.getY(j))
    N.push(C.r*k,C.g*k,C.b*k)
   }
   for(let t of box.index.array)I.push(i+t)
  }
  const w=span*.5,depth=style?1.69:2.56
  B(w,.113,-depth/2,span,.137,depth,0x967e6b)
  B(w,2.31,-depth/2,span,.116,depth,0xdaa776)
  B(w,1.17,-depth,span,2.37,.112,0x786451)
  for(let r of [.041,span-.041])B(r,1.239,-depth/2,.102,2.39,depth+.21,0x4d4744)
  for(let j=0;j<5;j++){
   const q=(j+.5)*span/5
   B(q,2.192,-.52,.167,.044,.137,0xffdbab)
   B(q-span/10,1.23,.02,.046,2.283,.091,0x242228)
   B(q,1.67,-depth+.323,span/5,.035,.047,0x9a8c7d)
   for(let n=0;n<7;n++){
    const k=q+(n-3)*.136
    B(k,1.628,-depth+.29,.021,.138,.019,0xc2a07b)
    B(k,1.182,-depth+.29,.113,.762,.349,[0x956451,0x403d44,0xcca991,0x695552,0x3f5367][(j+n+style)%5])
   }
  }
  B(w,2.305,.061,span,.107,.086,0x494542)
  for(let k=0;k<(style?1:2);k++){
   let a=k?span-1.48:1.42
   B(a,.475,-.774,1.77,.626,.79,0x70513b)
   B(a,.804,-.774,1.83,.051,.881,0xbc976b)
   for(let i=0;i<4;i++)for(let j=0;j<4-(i%2);j++)B(a-.625+i*.405,.886+j*.086,-.745,.354,.075,.407,[0x432b22,0x756549,0x384556,0xa5987d][(i+k+j)%4])
  }
  const facade=new T.Mesh(new T.PlaneGeometry(span-.148,2.114),glass)
  facade.rotation.y=-Math.atan2(v,u);facade.position.set(x+u*w,1.21,z+v*w);room.add(facade)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('color',new T.Float32BufferAttribute(N,3));geo.setIndex(I);room.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true})))
}
