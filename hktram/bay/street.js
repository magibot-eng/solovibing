import {finishMap} from '../micro.js'
import {leeDisplay} from '../lee-display.js'
import {stepDetails} from '../percival.js'
import {fitTerminal} from '../term.js'
import {returnShops} from '../paterson-return.js'
import {finishAccess} from '../access.js'
import {maskPatersonEnd,buildPatersonEnd} from '../patersonEnd.js'
import {maskManfook,buildManfook} from '../manfook.js'
import {maskSouthMiddle} from '../southMiddle.js'
import {maskTin} from '../tin.js'
import {maskNorth} from '../north.js'
import {remove} from '../upgrade.js'
import {loadModel} from "../assets.js"
import {installBounce} from '../bounced.js'
import {field} from '../bay.js'
import {volume as canalShade} from './shade.js'
import {bake as canalBake} from './canalVolume.js'
import * as South from './south.js'
import * as North from './north.js'
import {buildCanalStop,correctCanalPiers} from './canalStop.js'
import {volume} from '../volume.js'
import {bake} from '../westVolume.js'
import {buildHysan,maskHysan} from './hysan.js'
import {buildParade,maskParade} from './parade.js'
import {buildStops} from './stops.js'
import {GLTFLoader} from '../gltf.js'
import {mergeGeometries} from '../utils.js'
import {night} from './night.js'
import {buildRoad,course} from './road.js'
import {buildPatersonShops,maskPaterson} from './shops.js'
export async function buildStreet(T,scene){
 const world=new T.Group(),site=new T.Group()
 scene.add(world);world.add(site)
 const ground=buildRoad(T,site)
 const [ring,bridge,background]=await Promise.all(['bridge','westBridge','viaduct'].map(name=>loadModel(name)))
 await ground
 const blank=[]
 const overpass=new T.MeshBasicMaterial({side:T.DoubleSide})
 overpass.onBeforeCompile=s=>{
  s.uniforms.mixStone={value:finishMap()}
  s.vertexShader='varying vec3 deckP,deckN;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n deckP=position;deckN=normal;')
  s.fragmentShader='uniform sampler2D mixStone; varying vec3 deckP,deckN;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec3 n=normalize(deckN);vec3 p=deckP;
    float transverse=dot(p.xz-vec2(1037.01,-310.89),vec2(.922,-.387));
    float row=dot(p.xz-vec2(1037.01,-310.89),vec2(.387,.922));
    float girder=abs(fract(transverse/2.37+.17)-.5);
    float soffit=smoothstep(.48,.94,abs(n.y))*step(p.y,7.7);
    float contact=.57+.43*smoothstep(.02,2.17,p.y);
    float wash=pow(.5+.5*cos(1.17*transverse+.3),3.)*(.58+.42*sin(.38*row));
    float seam=1.-smoothstep(.018,.047,abs(fract(p.y/1.54)-.5));
    vec2 blockUV=abs(n.y)>.66?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);
    vec3 grainMap=texture2D(mixStone,blockUV*.65).rgb;
    float grain=grainMap.r;
    float drain=texture2D(mixStone,blockUV*vec2(.353,.061)).g-.5;
    float water=.842+.21*(grainMap.g-.5)+.22*drain;
    float bulbLine=pow(max(0.,cos((row-6.68)*.449)),3.);
    float beams=mix(.37,1.,smoothstep(.105,.158,girder));
    vec3 col=vec3(.128,.128,.139)*(.91+.19*grain)*water*(1.-.33*seam);
    col+=vec3(1.,.667,.366)*(.056+.114*wash+.076*bulbLine);
    col*=.736+.26*clamp(abs(n.z)+.54*n.x,0.,1.);
    col*=mix(1.,beams,soffit)*contact;
    col*=mix(.77,1.,smoothstep(4.,6.43,p.y));
    // Southern underside: floor-side grime, cable troughs and less regular concrete.
    vec2 ap=p.xz-vec2(1051.314,-308.989);
    float along=dot(ap,vec2(-.099451,.995042));
    float across=dot(ap,vec2(-.995042,-.099451));
    float section=smoothstep(4.,11.,along)*(1.-smoothstep(112.,148.,along));
    vec2 footprint=vec2(across*.246+p.x*.163,along*.191+p.y*.5);
    float mineral=.77+.12*sin(footprint.x*5.76+sin(footprint.y*.35))+.06*sin(footprint.y*5.11+sin(footprint.x*4.28));
    float nearFoot=mix(.35,1.,smoothstep(.1,1.36,p.y));
    vec3 under=col*mineral*nearFoot*vec3(.66,.69,.77);
    float irregular=sin(floor(along/7.)*36.213+floor(across*.22)*81.987);
    under+=vec3(.075,.037,.014)*(.58+.42*irregular)*smoothstep(2.8,5.29,p.y);
    col=mix(col,under,section);
    diffuseColor.rgb=col;
  `)
 }
 const deck=[]
 for(const o of background.scene.children){
  if(!o.isMesh)continue
  if(remove.has(o.name))continue
  const geo=o.geometry.toNonIndexed()
  if(o.name.startsWith('I3650115721')){correctCanalPiers(geo);deck.push(geo)}
  else blank.push(geo)
 }
 if(deck.length)site.add(new T.Mesh(mergeGeometries(deck),overpass))
 for(let {scene:b} of [ring,bridge]){
  b.traverse(o=>{if(!o.isMesh)return
   const a=o.material
   if(b===bridge.scene && a.transparent){
    const m=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.236,depthWrite:false,color:0x254253})
    m.forceSinglePass=true
    o.material=m
    return
   }
   o.material=new T.MeshBasicMaterial({map:a.map||null,color:a.map?0xa7a5a3:0x6c6965,side:T.DoubleSide,alphaTest:a.transparent?.44:0})
  })
  site.add(b)
 }
 await new Promise(f=>requestAnimationFrame(f));buildPatersonShops(T,site);
 await new Promise(f=>requestAnimationFrame(f));buildStops(T,site);
 await new Promise(f=>requestAnimationFrame(f));buildParade(T,site);
 await new Promise(f=>requestAnimationFrame(f));buildHysan(T,site)
 await new Promise(f=>requestAnimationFrame(f));North.buildCanalNorth(T,site)
 await new Promise(f=>requestAnimationFrame(f));South.buildCanalSouth(T,site)
 await new Promise(f=>requestAnimationFrame(f));buildManfook(T,site)
 await new Promise(f=>requestAnimationFrame(f));buildPatersonEnd(T,site);returnShops(T,site);fitTerminal(T,site)
 await new Promise(f=>requestAnimationFrame(f));buildCanalStop(T,site,{tinLok:true})
 await Promise.all([volume(T,site,bake),canalShade(T,site,canalBake)])
 await installBounce(T,site,field);finishAccess(T,site);stepDetails(T,site);leeDisplay(T,site);
 return d=>{
  const [x,z,angle]=course(d,true)
  world.rotation.y=angle;world.position.set(0,-2.55,4.4)
  site.position.set(-x,0,-z)
 }
}
