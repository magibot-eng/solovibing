// Frontage coordinates are measured in local metres from the left jamb.
// Each material group shares one indexed triangle buffer. Vertices carry static local light.
export function carpentry(T,site,name,charted=false){
 const g=new T.Group();site.add(g);g.name=name
 const pack=[0,1].map(()=>({p:[],c:[],i:[]})),rgb=new T.Color()
 let X,Z,U,V,L
 function axis(A,B){X=A[0];Z=A[1];L=Math.hypot(B[0]-X,B[1]-Z);U=(B[0]-X)/L;V=(B[1]-Z)/L;return L}
 const at=(s,y,d)=>[X+U*s-V*d,y,Z+V*s+U*d]
 function quad(a,b,c,d,col,h=[.54,.63,1.05,.96],kind=0){
   if(charted&&!kind)return;const sh=pack[kind],start=sh.p.length/3
   rgb.set(col)
   for(let [j,pt]of [a,b,c,d].entries()){
    sh.p.push(...at(...pt));const f=h[j];sh.c.push(rgb.r*f,rgb.g*f,rgb.b*f)
   }
   sh.i.push(start,start+1,start+2,start,start+2,start+3)
 }
 function wall(a,b,y,H,z,col,shade){quad([a,y,z],[b,y,z],[b,H,z],[a,H,z],col,shade)}
 function box(a,b,y,H,z,D,col,h){
   wall(a,b,y,H,D,col,h)
   for(let s of [a,b])quad([s,y,z],[s,y,D],[s,H,D],[s,H,z],col,[.2,.48,.76,.45])
   for(let t of [y,H])quad([a,t,z],[b,t,z],[b,t,D],[a,t,D],col,t===H?[.56,.58,1.12,1.08]:[.38,.36,.5,.52])
 }
 function room(a,b,H,D,back,floor,ceiling){
   wall(a-.015,b+.015,-.08,H+.093,-D,back,[.21,.28,1,.76])
   box(a,b,.078,.17,-D,.046,floor)
   box(a,b,H-.064,H+.046,-D,.082,ceiling)
   for(let q of [a,b])box(q-.044,q+.044,.001,H,-D,.058,back)
 }
 function pane(a,b,h,H,d=.035,tint=0x638b8e){
   quad([a,h,d],[b,h,d],[b,H,d],[a,H,d],tint,[.46,.64,.91,1.16],1)
 }
 function print(a,b,y,Y,d,draw){
   const w=b-a,h=Y-y,canvas=document.createElement('canvas')
   const W=canvas.width=Math.min(1120,Math.max(132,Math.round(w*115))),H=canvas.height=Math.ceil(h*W/w)
   const c=canvas.getContext('2d');c.textBaseline='middle';c.textAlign='center'
   draw(c,W,H)
   const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
   o.position.set(...at((a+b)/2,(y+Y)/2,d));o.rotation.y=-Math.atan2(V,U);g.add(o)
 }
 function finish(){
  for(let [j,b] of pack.entries()){
   if(!b.p.length)continue
   let geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.Float32BufferAttribute(b.p,3));geometry.setAttribute('color',new T.Float32BufferAttribute(b.c,3));geometry.setIndex(b.i)
   const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:j===1,depthWrite:j===0,opacity:j===1?.207:1})
   mat.forceSinglePass=true;g.add(new T.Mesh(geometry,mat))
  }
 }
 return {axis,wall,box,pane,print,room,finish}
}
