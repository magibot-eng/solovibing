// Vehicle face follows TPDM v4 §2.3.1. Optical diameter 200 mm. Supports and spacing are fitted estimates.
import {mergeGeometries} from './utils.js'
let library
function make(T){
 const groups=[[],[],[]],v=(...a)=>new T.Vector3(...a)
 const put=(g,x,y,z,col,k=0)=>{
 const c=new T.Color(col),a=g.attributes.position,C=new Float32Array(a.count*3)
 for(let i=0;i<a.count;i++)c.toArray(C,3*i)
 g.setAttribute('color',new T.BufferAttribute(C,3));g.translate(x,y,z)
 groups[k].push(g.index?g.toNonIndexed():g)
 }
 const rounded=(w,h,r,z,d,col)=>{
 const s=new T.Shape(),x=w/2,y=h/2
 s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r)
 s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r)
 s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y)
 put(new T.ExtrudeGeometry(s,{depth:d,bevelThickness:.004,bevelSize:.004,bevelSegments:1,curveSegments:3}),0,0,z,col)
 }
 rounded(.299,.94,.048,-.094,.166,0x232629)
 rounded(.317,.961,.039,.063,.02,0x14171a)
 for(let s of [-1,1]){
 put(new T.CylinderGeometry(.021,.021,.215,10).rotateX(Math.PI/2),0,s*.455,-.142,0x414649)
 put(new T.CylinderGeometry(.067,.067,.056,12),0,s*.455,-.235,0x363c40)
 put(new T.BoxGeometry(.032,.142,.021),.155,s*.296,.052,0x3e4040)
 }
 for(let j=0;j<3;j++){
 const y=(j-1)*.311
 put(new T.CylinderGeometry(.123,.128,.032,24).rotateX(Math.PI/2),0,y,.101,0x101315)
 put(new T.TorusGeometry(.109,.009,5,24),0,y,.12,0x46484a)
 // Open underneath, with tapered lower cheeks and extended crown.
 const hood=new T.CylinderGeometry(.129,.125,.242,20,1,true,-2.055,4.11).rotateX(-Math.PI/2)
 const pos=hood.attributes.position
 for(let i=0;i<pos.count;i++)if(pos.getZ(i)>0)pos.setZ(i,pos.getZ(i)-.129*(.131-pos.getY(i))/.204)
 hood.computeVertexNormals();put(hood,0,y,.234,0x171a1d)
 if(j===0){
 put(new T.CircleGeometry(.1,28),0,y,.124,0xffffff,2)
 }else{
 put(new T.SphereGeometry(.1,20,9,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.22),0,y,.115,j===2?0x421a16:0x412e17,1)
 }
 }
 const c=document.createElement('canvas');c.width=c.height=128
 const g=c.getContext('2d'),grad=g.createRadialGradient(64,65,9,64,65,65)
 grad.addColorStop(0,'#66ffca');grad.addColorStop(.84,'#14d894');grad.addColorStop(1,'#098160')
 g.fillStyle=grad;g.fillRect(0,0,128,128)
 g.fillStyle='#cefde1'
 for(let y=0;y<130;y+=8)for(let x=y%16?4:0;x<130;x+=8){g.beginPath();g.arc(x,y,2.4,0,6.284);g.fill()}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const mats=[new T.MeshStandardMaterial({roughness:.74,metalness:.19,side:T.DoubleSide,vertexColors:true}),new T.MeshStandardMaterial({roughness:.28,metalness:0,vertexColors:true}),new T.MeshBasicMaterial({map:tex,color:new T.Color(1.12,1.27,1.1)})]
 return groups.map((pieces,i)=>[mergeGeometries(pieces),mats[i]])
}
const batches=new WeakMap()
export function signalHead(T,parent,center,forward){
 library??=make(T)
 if(!batches.has(parent))batches.set(parent,new Map())
 const key=Math.floor(center.x/94),byGrid=batches.get(parent)
 if(!byGrid.has(key))byGrid.set(key,library.map(([geometry,material])=>{
 const instances=new T.InstancedMesh(geometry,material,32);instances.count=0;instances.name='Road signals';parent.add(instances);return instances
 }))
 const mat=new T.Matrix4().makeRotationY(Math.atan2(forward.x,forward.z)).setPosition(center)
 for(const mesh of byGrid.get(key)){
 if(mesh.count>=32)throw Error('Signal batch overflow')
 mesh.setMatrixAt(mesh.count++,mat)
 }
}
