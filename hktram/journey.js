import {buildStreet as buildWan} from './street.js'
import {shopGlass as glassWan} from './shopglass.js'
import {buildMiddle} from './middle.js'
import {middleGlass} from './middleGlass.js'
import {lines} from './route.js'
import {stream,frame,probes} from './stream.js?v=3122-a29c0bc8'
export async function network(T,scene,r,selected){
 const wan=new T.Scene(),bay=new T.Scene(),world=new T.Group(),site=new T.Group()
 world.add(site);scene.add(world)
 let initial=selected(),x=lines[+initial].pose(lines[+initial].origin)[0],b=null,bayTask=null,display=[],invs=[site]
 const blocks=stream(T,r,site)
 function index(group){
 group.updateWorldMatrix(true,true)
 group.traverse(o=>{
 if(!o.isMesh||!o.visible||!o.frustumCulled)return
 const box=new T.Box3().setFromObject(o)
 if(!box.isEmpty())display.push([o,box.min.x-274,box.max.x+274])
 })
 }
 window.stage('Preparing the street…')
 const glass=probes(T,'wan'),mid=probes(T,'middle'),street=blocks.reset(x,initial).catch(window.rideError)
 await buildWan(T,wan)
 const w=wan.children[0],surface=w.userData.road
 glassWan(T,r,wan,w,await glass)
 site.add(w);invs.push(w)
 world.userData.road=surface;world.userData.streets=[surface]
 await frame()
 await buildMiddle(T,site,surface)
 middleGlass(T,r,scene,site,await mid)
 index(w);index(site.userData.middle)
 await street
 async function addBay(){
 const [mod,g,probe]=await Promise.all([import('./bay/street.js'),import('./bay/shopglass.js'),probes(T,'bay')])
 await mod.buildStreet(T,bay)
 const region=bay.children[0]
 g.shopGlass(T,r,bay,region,probe)
 index(region)
 const road=region.userData.road
 for(const key of ['reflection','projected','weight'])road.userData.sheen[key].value=surface.userData.sheen[key].value
 world.userData.streets.push(road);site.add(region);invs.push(region);b=region
 }
 let prev=x
 async function reset(reverse){
  const route=lines[+reverse]
  x=prev=route.pose(route.origin)[0]
  if(reverse&&!bayTask)bayTask=addBay().catch(window.rideError)
  await Promise.all([blocks.reset(x,reverse),reverse?bayTask:null])
 }
 if(initial){bayTask=addBay();await bayTask}
 function line(d,reverse=initial){
 const route=lines[+reverse],s=route.origin+route.sign*d
 const [u,z,angle]=route.pose(s);x=u
 if(x>365&&!bayTask)bayTask=addBay().catch(window.rideError)
 if(Math.abs(x-prev)>3){prev=x;blocks.seek(x).catch(window.rideError)}
 world.rotation.y=angle;world.position.set(0,-2.55,4.4)
 site.position.set(-x,0,-z)
 for(const [o,lo,hi] of display)o.visible=x>lo&&x<hi
 world.updateMatrixWorld(true)
 for(const region of invs)region.userData.glassMatrix?.copy(site.matrixWorld).invert()
 world.userData.station=s
 }
 return {line,world,reset,initial,stats:blocks.stats,ready:()=>blocks.ready(x)&&(x<625||!!b)}
}
