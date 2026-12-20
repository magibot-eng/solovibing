// I368531563503063A0, local metres. North stair of the covered crossing at Percival Street.
// Measured glass chords in westBridge.glb. Panel, handrail and riser spacing estimated from the street.
export function stepDetails(T,site){
 const rows=[
 [[1193.063,7.04,-377.497],[1192.482,7.04,-378.842]],
 [[1195.748,5.504,-378.579],[1195.207,5.504,-379.966]],
 [[1196.941,5.504,-379.057],[1196.415,5.504,-380.462]],
 [[1199.997,3.679,-380.286],[1199.435,3.679,-381.704]],
 [[1201.207,3.679,-380.774],[1200.637,3.679,-382.202]],
 [[1204.396,1.922,-382.055],[1203.817,1.922,-383.508]],
 [[1205.414,1.922,-382.467],[1204.832,1.922,-383.928]],
 [[1208.653,.274,-383.767],[1208.043,.277,-385.247]]].map(q=>q.map(a=>new T.Vector3(...a)))
 const P=[],K=[],I=[],C=new T.Color(),v=new T.Vector3(),n=new T.Vector3(),unit=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,8)
 const axis=new T.Vector3(0,1,0),q=new T.Quaternion(),point=(a,y=0)=>a.clone().addScaledVector(axis,y)
 function beam(a,b,w,d,color,profile=unit){
  const j=P.length/3,m=a.clone().lerp(b,.5),delta=b.clone().sub(a),h=delta.length()
  if(h<.001)return
  q.setFromUnitVectors(axis,delta.normalize());C.set(color)
  for(let k=0;k<profile.attributes.position.count;k++){
   v.fromBufferAttribute(profile.attributes.position,k).multiply(new T.Vector3(w,h,d)).applyQuaternion(q).add(m)
   n.fromBufferAttribute(profile.attributes.normal,k).applyQuaternion(q)
   const light=.66+.31*n.y+.17*n.z+.07*n.x+.073*Math.cos(1.87*v.x-1.42*v.z)
   P.push(...v.toArray());K.push(C.r*light,C.g*light,C.b*light)
  }
  for(let t of profile.index.array)I.push(j+t)
 }
 function plate(A,B,D,E,color){
  const i=P.length/3;C.set(color)
  for(let p of [A,B,D,E]){P.push(p.x,p.y,p.z);K.push(C.r,C.g,C.b)}
  I.push(i,i+1,i+2,i,i+2,i+3)
 }
 for(let j=0;j<7;j++){
  const [a,b]=rows[j],[c,d]=rows[j+1],flight=j%2===0
  if(flight){
   let N=[9,0,11,0,10,0,10][j]
   for(let k=0;k<N;k++){
    const L=point(a.clone().lerp(c,k/N),.024),R=point(b.clone().lerp(d,k/N),.024),u=point(a.clone().lerp(c,(k+1)/N),.024),w=point(b.clone().lerp(d,(k+1)/N),.024)
    const A=u.clone().setY(L.y),B=w.clone().setY(R.y)
    plate(L,R,B,A,k%3?0x66615c:0x605d5b);plate(A,B,w,u,0x36373c)
    beam(A,B,.027,.032,0xb6a88a)
   }
  }
  for(let t of [0,1]){
   const A=rows[j][t],B=rows[j+1][t]
   const inner=p=>p.clone().lerp(t===0?rows[j][1]:rows[j][0],.076)
   const M=inner(A),N=B.clone().lerp(rows[j+1][1-t],.076)
   for(let y of [.24,1.882])beam(point(A,y),point(B,y),.074,.074,0x234862)
   for(let y of [.687,.957]){
    beam(point(M,y),point(N,y),.049,.049,0xb3aca0,round)
   }
   for(let z=0;z<(flight?3:1);z++){
    const f=z/(flight?3:1),p=A.clone().lerp(B,f),r=M.clone().lerp(N,f)
    beam(point(p,-.17),point(p,1.912),.073,.073,0x252f36)
    beam(point(p,.94),point(r,.94),.037,.037,0x959189)
    for(let y of [.342,1.723])beam(point(p,y),point(p,y+.094),.092,.092,0x596371)
   }
   beam(point(A,-.083),point(B,-.083),.125,.125,0x2c5370)
   if(!t&&flight)beam(point(a.clone().lerp(b,.5),1.836),point(c.clone().lerp(d,.5),1.836),.055,.055,0xded6b6)
  }
 }
 for(const [a,b] of [[[1182.969,7.04,-386.975],[1195.622,7.04,-358.62]],[[1187.282,7.04,-388.717],[1191.864,7.04,-378.596]],[[1192.457,7.04,-377.26],[1199.977,7.04,-360.339]]]){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),N=Math.round(A.distanceTo(B)/1.54)
  for(let k=0;k<=N;k++){
   let p=A.clone().lerp(B,k/N);beam(p,point(p,1.92),.071,.071,0x222f37)
   if(k<N)beam(point(p,k%2?.076:1.93),point(A.clone().lerp(B,(k+1)/N),k%2?1.93:.076),.105,.111,0x296389)
  }
  for(let y of [.48,.958,1.119])beam(point(A,y),point(B,y),.041,.041,0xa3a19a,round)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I)
 const stair=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 stair.name='Percival Street · north access and span';site.add(stair)
}
