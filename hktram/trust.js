// 68 Johnston Road, internal axis +X toward Amoy, +Z into the property.
import {mergeGeometries} from './utils.js'
export function openPortal(g,id){
 if(!id.startsWith('B357301527002')||!g.index)return
 const p=g.attributes.position,ix=g.index.array,keep=[]
 for(let i=0;i<ix.length;i+=3){
  const t=[ix[i],ix[i+1],ix[i+2]]
  // Preserve the measured door jambs and remove only the inset back face.
  if(t.every(k=>Math.abs((p.getX(k)-59.13)*.258+(p.getZ(k)-27.47))<.065&&p.getY(k)<2.55))continue
  keep.push(...t)
 }
 g.setIndex(keep)
}
export function buildTrust(T,site){
 const a=new T.Group();a.name='68 Johnston Road';site.add(a)
 const batches=new Map(),q=new T.Matrix4(),unit=new T.BoxGeometry()
 const base=new T.MeshBasicMaterial({vertexColors:true}),bronze=0xbe8546,edge=0xebc178,steel=0x40464c
 let X,Z,ux,uz
 function axis(x,z,x2,z2){
  X=x;Z=z;let l=Math.hypot(x2-x,z2-z);ux=(x2-x)/l;uz=(z2-z)/l
  return l
 }
 function basis(x,y,z){
  return q.makeRotationY(-Math.atan2(uz,ux)).setPosition(X+x*ux-z*uz,y,Z+z*ux+x*uz)
 }
 function box(x,y,z,w,h,d,col,m=base){
  let g=unit.clone().applyMatrix4(basis(x,y,z).scale(new T.Vector3(w,h,d)))
  let rgb=new T.Color(col),n=unit.attributes.normal,out=[]
  for(let i=0;i<n.count;i++){
   let f=.79+.14*n.getY(i)-.17*n.getZ(i)-.13*n.getX(i)
   out.push(rgb.r*f,rgb.g*f,rgb.b*f)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(out,3))
  if(!batches.has(m))batches.set(m,[])
  batches.get(m).push(g)
 }
 function label(x,y,z,w,h,words,bg,fg){
  let c=document.createElement('canvas');c.width=1024;c.height=256
  const ctx=c.getContext('2d')
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,1024,256)}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fg;ctx.font='bold 174px Helvetica'
  ctx.fillText(words,512,132,970)
  let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}))
  m.applyMatrix4(basis(x,y,z));m.rotateY(Math.PI);a.add(m)
 }
 // Fins follow the actual glazed planes. The lobby and thresholds are based on the 2026 entrance view.
 let w=axis(59.03,27.11,62.36,26.23)
 for(let k of [-1,1]){
  let x=w*(1+k)/2
  box(x,1.32,.18,.088,2.49,.48,bronze)
  box(x,.23,.01,.117,.28,.22,0x61482c)
  box(x-k*.055,1.31,-.068,.022,2.27,.03,edge)
  box(x-k*.048,1.43,.94,.085,2.73,1.43,0x826344)
  box(x-k*.062,1.46,2.94,.112,2.68,3.04,0xaca18e)
  for(let j=0;j<24;j++)box(x-k*.13,1.54,1.56+j*.099,.044,2.46,.016,0x5f5643)
  box(x-k*.19,1.05,2.14,.05,.063,3.67,0xcba470)
  for(let j=0;j<5;j++)box(x-k*.158,.83,.48+j*.72,.074,.47,.041,0x604221)
  for(let j=0;j<3;j++)box(x+k*(.19+.32*j),1.65,-.069,.021,3.14,.08,steel)
 }
 box(w/2,2.452,-.049,w+.16,.24,.174,bronze)
 box(w/2,2.319,-.115,w-.09,.016,.033,0xffe2a7)
 label(.79,2.454,-.146,1.48,.146,'莊士敦道 68 JOHNSTON ROAD',null,'#261b13')
 box(w/2,1.55,4.3,w+.2,3.21,.13,0x514936)
 box(w/2,2.57,2.1,w,.12,4.19,0x8c6a45)
 for(let j=0;j<4;j++){
  box(w/2,2.49,.68+1.01*j,w-.18,.033,.038,0xffe6b7)
  box(.52+j*.77,1.5,4.2,.75,2.35,.11,j%2?0x9a8566:0x605947)
 }
 for(let i=0;i<19;i++){
  box(w/2,.17,.22*i,w-.07,.057,.218,0xc0ad86)
  box(w/2,.207,.22*i,w-.07,.018,.015,0x685a41)
 }
 for(let k=0;k<72;k++)box(-1.57+k*.094,3.845,-.096,.021,2.49,.068,k%3===0?0x39363b:0x272731)
 box(w/2,3.12,-.131,4,.34,.061,0x161522)
 label(w/2,3.12,-.169,3.81,.286,'BOWTIE LIFE INSURANCE TOWER',null,'#ffe8c7')
 label(w/2,3.52,-.184,3.04,.45,'保泰人壽大廈',null,'#deccb3')
 const gl=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.22,depthWrite:false})
 gl.userData.storeGlass=true
 for(let [x,z,x1,z1,count] of [[50.55,26.84,66.25,25.2,9],[44.54,37.45,50.55,26.84,6],[66.25,25.2,68.56,26.37,2],[68.56,26.37,75.36,29.84,4]]){
  const width=axis(x,z,x1,z1),dx=width/count
  for(let i=0;i<=count;i++){
   const u=i*dx
   box(u,11.12,-.09,.091,11.06,.241,steel)
   box(u-.042,11.12,-.223,.01,11.06,.017,0xa0abb1)
   if(i===count)continue
   for(let h of [5.66,9.29,12.97,16.59]){
    box(u+dx/2,h,-.083,dx,.104,.21,0x252a35)
    box(u+dx/2,h+.074,-.152,dx,.024,.079,0x869399)
    if(h>16)continue
    box(u+dx/2,h+.58,-.044,dx-.07,.71,.052,0x323543)
    for(let k=0;k<19;k++)box(u+dx*(k+.5)/19,h+.59,-.081,.018,.71,.023,0x666470)
    box(u+dx/2,h+2.26,-.068,dx-.099,2.58,.032,0x4b7491,gl)
    box(u+dx/2,h+1.73,-.094,dx,.04,.048,0x36383f)
   }
  }
 }
 // Main gridded overhang and edge downlights.
 w=axis(50.55,26.84,66.25,25.2)
 for(let k=0;k<51;k++)box((k+.5)*w/51,5.552,.61,.034,.06,1.28,0x494541)
 for(let k=0;k<9;k++)box((k+.5)*w/9,5.499,.32,.23,.028,.093,0xffedc1)
 for(const [m,list] of batches)a.add(new T.Mesh(mergeGeometries(list),m))
}
