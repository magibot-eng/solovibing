import {maskSouthMiddle} from './southMiddle.js'
import {maskTin} from './tin.js'
import {maskNorth} from './north.js'
import {remove} from './upgrade.js'
import {loadModel} from "./assets.js"
import {installBounce} from './bounced.js'
import {field} from './diner.js'
import {volume} from './volume.js'
import {bake} from './eastVolume.js'
import {buildWalls} from './walls.js'
import {maskWestFront,buildWestFront} from './westFront.js'
import {buildBank,maskBank} from './bank.js'
import {buildNorthEast,maskNorthEast} from './northeast.js'
import {buildMTR,maskMTR} from './mtr.js'
import {buildStadium,stadiumCut} from './stadium.js'
import {buildObrien} from './obrien.js'
import {buildHorizon,maskHorizon} from './horizonShop.js'
import {maskLuard,buildLuard} from './luard.js'
import {buildShip} from './ship.js'
import {buildCorner,maskCorner} from './newcorner.js'
import {openPortal,buildTrust} from './trust.js'
import {buildEast,maskEast} from './east.js'
import {buildFixtures} from './fixtures.js'
import {maskFive,buildFive} from './five.js'
import {night} from './night.js'
import {GLTFLoader} from './gltf.js'
import {mergeGeometries} from './utils.js'
import {buildRoad,course} from './road.js'
import {buildPark} from './park.js'
import {buildPawn} from './pawn.js'
export async function buildStreet(T,scene){
 const world=new T.Group(),site=new T.Group()
 scene.add(world);world.add(site)
 const ground=buildRoad(T,site);await yieldBuild();buildObrien(T,site);await yieldBuild();buildFixtures(T,site);await yieldBuild();buildPawn(T,site);await yieldBuild();buildPark(T,site);await yieldBuild();buildFive(T,site);await yieldBuild();buildEast(T,site);await yieldBuild();buildTrust(T,site);await yieldBuild();buildShip(T,site);await yieldBuild();buildLuard(T,site);await yieldBuild();buildHorizon(T,site);await yieldBuild();buildStadium(T,site);await yieldBuild();buildMTR(T,site);await yieldBuild();buildNorthEast(T,site);await yieldBuild();buildBank(T,site);await yieldBuild();buildWestFront(T,site);await yieldBuild();buildWalls(T,site);await yieldBuild();buildCorner(T,site)
 await ground
 await volume(T,site,bake)
 await installBounce(T,site,field)
 return (d,reverse=false)=>{
  let [x,z,angle]=course(d,reverse)
  world.rotation.y=angle;world.position.set(0,-2.55,4.4)
  site.position.set(-x,0,-z)
 }
}

async function yieldBuild(){await new Promise(f=>requestAnimationFrame(f))}