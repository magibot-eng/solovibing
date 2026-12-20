import {builds} from './late.js'
import {plaza} from './ty.js'
import {shutters} from './fit-shop.js'
import {coffee} from './cafe.js'
import {details} from './district75.js'
import {east as railE,west as railW} from './railfit.js'
import {district} from './district.js'
import {hotel} from './hotel.js'
import {repairHouses} from './facades.js'
import {rejoin} from './rejoin.js'
import {buildJohnston} from './johnston.js'
import {maskCrowd,buildCrowd} from './crowd.js'
import {maskCornerShop,cornerShop} from './baleno.js'
import {buildServices} from './utilities.js'
import {buildSouthMiddle,maskSouthMiddle} from './southMiddle.js'
import {buildTin,maskTin} from './tin.js'
import {buildNorth,maskNorth} from './north.js'
import {remove,names} from './upgrade.js'
import {maskBank} from './bank.js'
import {maskMTR} from './mtr.js'
import {ties} from './ties.js'
import {GLTFLoader} from './gltf.js'
import {mergeGeometries} from './utils.js'
import {night} from './bay/night.js'
import {east,west} from './bay/alignment.js'
import {path} from './bay/road.js'
import {buildMiddleRoad} from './middleRoad.js'
import {buildMiddleStops} from './middleStops.js'
export async function buildMiddle(T,site,road){
 const middle=new T.Group();site.userData.middle=middle;middle.name='Johnston to Hennessy';site.add(middle)
 buildMiddleRoad(T,road,road.userData.brick)
 await new Promise(f=>requestAnimationFrame(f));buildNorth(T,middle)
 await new Promise(f=>requestAnimationFrame(f));buildTin(T,middle)
 await new Promise(f=>requestAnimationFrame(f));buildSouthMiddle(T,middle);buildJohnston(T,middle);repairHouses(T,middle);hotel(T,middle);district(T,middle);builds(T,middle);coffee(T,middle);shutters(T,middle);plaza(T,middle);details(T,middle);rejoin(T,middle)
 await new Promise(f=>requestAnimationFrame(f));buildMiddleStops(T,middle)
 await new Promise(f=>requestAnimationFrame(f));buildCrowd(T,middle)
 cornerShop(T,middle)
 await new Promise(f=>requestAnimationFrame(f));buildServices(T,middle)
 // Transverse spans and contact dropper hardware in the intervening streets.
 const cylinder=new T.CylinderGeometry(1,1,1,8),m=new T.MeshBasicMaterial(),list=[]
 const up=new T.Vector3(0,1,0),q=new T.Quaternion()
 const v=(s,l,y,line=west)=>{const [x,z]=path(s,l,line);return new T.Vector3(x,y,z)}
 function rod(a,b,r,col){
  const diff=b.clone().sub(a),len=diff.length()
  if(len<.001)return
  q.setFromUnitVectors(up,diff.normalize())
  list.push([new T.Matrix4().compose(a.clone().lerp(b,.5),q,new T.Vector3(r,len,r)),new T.Color(col)])
 }
 function span(a,b){
  rod(a,b,.013,0x282423)
  const AB=b.clone().sub(a)
  for(const tr of [railW,railE]){
   let best=Infinity,point=null
   const near=path(sHint,0,tr)
   for(let s=sHint-16;s<sHint+16;s+=.075){
    const p=v(s,0,5.84,tr),d=p.clone().sub(a).cross(AB).lengthSq()
    if(d<best){best=d;point=p}
   }
   const onWire=a.clone().addScaledVector(AB,point.clone().sub(a).dot(AB)/AB.lengthSq())
   rod(onWire,point.clone().setY(5.603),.017,0x38332e)
   rod(point.clone().setY(5.693),point.clone().setY(5.742),.044,0x292523)
  }
 }
 let sHint
 for(const [s,left,right] of ties){
  sHint=s
  const a=v(s,right,5.84),b=v(s,left,5.84)
  span(a,b)
  for(const [u,other]of [[a,b],[b,a]]){
   const dir=other.clone().sub(u).normalize()
   const at=d=>u.clone().addScaledVector(dir,d)
   rod(at(-.111),at(.18),.058,0x534c42)
   rod(at(.18),at(.61),.026,0x363235)
   for(let j=0;j<3;j++)rod(at(.224+j*.1),at(.273+j*.1),.046,0x443731)
  }
 }
 // Triangulated pull-offs at the Tin Lok junction, on the adjacent lamp masts.
 for(const [p,q]of [[[910.052,12.373],[927.254,-12.96]],[[945.599,12.134],[962.852,-13.58]]]){
   sHint=(p[0]+q[0])*.5;span(v(...p,5.84),v(...q,5.84))
 }
 const poles=new T.InstancedMesh(cylinder,m,list.length)
 list.forEach(([mat,color],i)=>{poles.setMatrixAt(i,mat);poles.setColorAt(i,color)})
 poles.name="traction";middle.add(poles)
}
