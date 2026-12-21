import {ridePanel} from './panel.js?v=3120&check=7d98f15'
import {horizon} from './horizon.js'
import {furnishings} from './furniture.js'
import {network} from './journey.js?v=3122-a29c0bc8'
import {lines} from './route.js'
import {groundReflection} from './bounce.js'
import {westStart} from './bay/road.js'
import {westMotion,westDuration} from './bay/motion.js'
import {motion,duration} from './motion.js'
import * as T from './three.module.min.js'
import {buildCabin} from './vintage.js'
import {startAudio,prepareAudio} from './audio.js'
const scene=new T.Scene(), camera=new T.PerspectiveCamera(60,1,.035,252), r=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
scene.background=new T.Color(0x181f2b)
scene.fog=new T.FogExp2(0x181f2b,.0095)
const sun=new T.DirectionalLight(0xffe6d6,.66)
sun.position.set(-3,6,-2)
scene.add(sun,new T.HemisphereLight(0xe6f0ff,0xa2a9b3,1.36))
const canvas=r.domElement,btn=document.querySelector('main button'),info=document.querySelector('aside'),help=info.textContent
document.body.append(canvas)
// Choose once at boarding so rotating the screen never changes seats.
const seated=matchMedia('(pointer: coarse)').matches
const seat={x:-.686,z:.47,h:1.226,pitch:-.067}
// The pixel-ratio change briefly resizes the intrinsic canvas. Keep that
// from enlarging the mobile layout viewport or displacing the menu.
if(seated){
 canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%'
 info.style.maxWidth='calc(100vw - 86px)'
}
function size(){
 const w=seated?document.documentElement.clientWidth:innerWidth
 const h=seated?document.documentElement.clientHeight:innerHeight
 camera.aspect=w/h
 camera.fov=Math.max(55,Math.min(75,2*Math.atan(1.02/camera.aspect)*180/Math.PI))
 if(seated){
   // Relax the portrait crop, then limit stretching at either end of the frame.
   const a=camera.aspect, lens=Math.min(1.22,1.34/a,Math.max(.54,.595/a))
   camera.fov=2*Math.atan(lens)*180/Math.PI
 }
 camera.updateProjectionMatrix()
 r.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(1350000/(w*h))))
 r.setSize(w,h,!seated)
}
size();addEventListener('resize',size)
const net=await network(T,scene,r,()=>document.querySelector("input[value=west]").checked)
const {line:street,world:outside}=net
window.stage('Lighting the cabin…');await new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)))
r.info.autoReset=false
import {Reflector} from './Reflector.js'

street(0,net.initial);const car=buildCabin(T,scene)
const env=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
const cube=new T.CubeCamera(.03,36,env)
cube.position.set(0,1.3,4.44)
await new Promise(f=>requestAnimationFrame(f));cube.update(r,scene)
scene.environment=env.texture;horizon(T,outside)
scene.environmentIntensity=.56
const panes=new T.Group()
scene.add(panes)
for(const [x,z,angle,w] of [[-1.01,4.4,Math.PI/2,8.8],[1.01,4.4,-Math.PI/2,8.8],[0,0,0,2],[0,8.8,Math.PI,2]]){
 const glass=new Reflector(new T.PlaneGeometry(w,.93),{textureWidth:576,textureHeight:360,multisample:2})
 glass.rotation.y=angle;glass.position.set(x,1.145,z)
 glass.material.transparent=true;glass.material.depthWrite=false;glass.material.blending=T.AdditiveBlending
 // In pane coordinates so marks remain still as the observer moves.
 const gm=glass.material
 gm.vertexShader='varying vec2 paneMetres;\n'+gm.vertexShader.replace('vUv = textureMatrix','paneMetres=position.xy;vUv = textureMatrix')
 gm.fragmentShader='varying vec2 paneMetres;\n'+gm.fragmentShader.replace('gl_FragColor = vec4( base.rgb, 0.046 );',`
   vec2 p=paneMetres-vec2(.321,-.236);
   float contact=1.-smoothstep(.001,.014,dot(p*vec2(1.,.81),p*vec2(1.,.81)));
   float wipe=1.-smoothstep(.002,.017,dot(p+vec2(.078,-.152),p+vec2(.078,-.152)));
   float ridges=.5+.5*cos(476.*length(p*vec2(1.,.79)+vec2(.019,.012)));
   float mark=contact*(.42+.58*ridges)+wipe*.33;
   gl_FragColor=vec4(base.rgb+vec3(.034,.033,.031)*mark,.046+mark*.014);
 `)
 gm.fragmentShader=gm.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
   vec2 at=vUv.xy/vUv.w;
   vec2 texel=1./vec2(textureSize(tDiffuse,0));
   vec2 offset=.43*texel;
   vec4 base=.25*(texture2D(tDiffuse,at+offset)+texture2D(tDiffuse,at-offset)+
     texture2D(tDiffuse,at+vec2(offset.x,-offset.y))+texture2D(tDiffuse,at-vec2(offset.x,-offset.y)));
   vec2 edge=min(at,1.-at)/texel;
   base.rgb*=smoothstep(0.,1.5,min(edge.x,edge.y));
 `).replace('.046+mark*.014','.039+mark*.011')
 const reflect=glass.onBeforeRender
 glass.onBeforeRender=function(...args){
  panes.visible=false;outside.visible=false
  reflect.apply(this,args)
  panes.visible=true;outside.visible=true
 }
 panes.add(glass)
}
import {finish} from './finish.js'
let bounce=groundReflection(T,r,scene,camera,outside,car,panes)
const draw=finish(T,r,scene,camera,outside.children[0])
const lampStations=[[[-136.0, -1], [-119.0, 1], [-94.0, -1], [-75.0, 1], [-56.0, -1], [-42.0, 1], [-29.0, -1], [-3.5, 1], [11.0, -1], [24.0, 1], [55.25, 1], [60.0, -1], [78.0, 1], [100.0, -1], [128.0, 1], [144.0, -1], [163.0, 1], [173.0, -1], [175.75, 1], [198.0, -1], [204.0, 1], [219.0, -1], [233.0, 1], [250.0, -1], [269.0, 1], [1082.5, 1], [1133.5, -1], [1150.25, 1], [1168.5, -1], [1191.5, 1], [1215.5, -1], [1236.5, 1], [1259.5, -1], [1348.25, -1], [1386.25, -1], [1422.25, -1], [1460.75, -1], [1490.25, -1], [1511.25, 1], [1526.25, -1], [1544.25, 1], [1553.25, -1], [1573.25, 1], [1586.25, -1], [1615.25, 1], [1635.5, -1], [263.0, 1], [282.5, -1], [301.0, 1], [318.75, -1], [335.25, 1], [351.5, -1], [368.25, 1], [385.75, -1], [403.75, 1], [422.75, -1], [442.0, 1], [460.5, -1], [478.0, 1], [511.0, 1], [527.5, -1], [545.25, 1], [564.0, -1], [583.5, 1], [621.25, 1], [655.75, 1], [672.0, -1], [688.75, 1], [706.5, -1], [725.5, 1], [747.0, -1], [764.25, 1], [782.5, -1], [799.5, 1], [816.25, -1], [832.75, 1], [849.5, -1], [867.25, 1], [886.5, -1], [907.75, 1], [924.75, -1], [943.0, 1], [960.25, -1], [976.75, 1], [993.0, -1], [1010.0, 1]], [[-136.0, -1], [-119.0, 1], [-94.0, -1], [-75.0, 1], [-56.0, -1], [-42.0, 1], [-29.0, -1], [-3.25, 1], [11.5, -1], [24.75, 1], [57.0, 1], [62.25, -1], [80.0, 1], [102.0, -1], [129.75, 1], [145.75, -1], [164.75, 1], [174.75, -1], [177.5, 1], [199.75, -1], [205.75, 1], [221.0, -1], [234.75, 1], [251.75, -1], [271.0, 1], [1085.0, 1], [1136.0, -1], [1153.0, 1], [1171.0, -1], [1194.0, 1], [1218.0, -1], [1239.0, 1], [1262.0, -1], [1350.0, -1], [1388.0, -1], [1424.0, -1], [1462.0, -1], [1491.0, -1], [1512.0, 1], [1527.0, -1], [1545.0, 1], [1554.0, -1], [1574.0, 1], [1587.0, -1], [1616.0, 1], [1636.0, -1], [265.0, 1], [284.25, -1], [303.0, 1], [320.5, -1], [337.25, 1], [353.5, -1], [370.0, 1], [387.75, -1], [406.5, 1], [425.75, -1], [445.0, 1], [463.75, -1], [481.0, 1], [514.0, 1], [530.75, -1], [548.5, 1], [567.25, -1], [586.5, 1], [624.25, 1], [658.75, 1], [674.5, -1], [691.25, 1], [709.0, -1], [728.0, 1], [749.25, -1], [766.5, 1], [785.0, -1], [801.75, 1], [818.75, -1], [835.0, 1], [852.0, -1], [869.75, 1], [888.75, -1], [910.0, 1], [927.25, -1], [945.5, 1], [962.75, -1], [979.25, 1], [995.5, -1], [1012.5, 1]]]
const counter=new T.Color(0xffbf82)
const spill=new T.PointLight(0x97cdff,2.5,4.5,1.5)
scene.add(spill)
let x=0,z=.94,yaw=0,pitch=-.14,d=0,t=0,step=0,walking=0,vx=0,vz=0,active=false,audio,muted=false,timeout,drag=false
const keys=new Set(),clamp=T.MathUtils.clamp
function hint(s=help){clearTimeout(timeout);info.textContent=s;info.style.opacity=1;timeout=setTimeout(()=>info.style.opacity=0,4400)}
const menu=document.querySelector('main'),directions=[...document.querySelectorAll('input[name=direction]')]
let west=net.initial,arrived=false
canvas.tabIndex=0
canvas.setAttribute('aria-label',seated?'Upper deck · swipe left or right to turn':'Upper deck · drag to look around')
const fingers=new Map()
let glide=0
function stopInput(){
 keys.clear();vx=vz=walking=glide=0;drag=false
 for(const id of fingers.keys())if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
 fingers.clear()
}
function silence(){audio?.setMuted(document.hidden||waiting||muted)}
function endSession(){
 active=false;waiting=false;stopInput();audio?.dispose();audio=null
 clearTimeout(timeout);info.style.opacity=0;menu.hidden=false
}
const controls=ridePanel({seated,canvas,stopInput,leave:returnToBoarding,
 reverse:()=>{endSession();window.tramReverse(west)},
 adjust:(value,mute)=>{muted=mute;audio?.setLevel(value);silence()}
})
muted=controls.muted
let epoch=0,boardNext=0,notice='',nextCue=0
const localNames=['盧押道','柯布連道','菲林明道','杜老誌道','堅拿道西','波斯富街','百德新街','百德新街','堅拿道西','杜老誌道','巴路士街','柯布連道','汕頭街']
const chinese=Object.fromEntries([...lines[0].calls.slice(1),...lines[1].calls].map((r,i)=>[r.id,localNames[i]]))
const stationName=stop=>stop.id+' · '+stop.name+'  '+chinese[stop.id]
function cues(state){
 if(state.arrived)return
 const call=state.stop||state.next
 const label=state.arrived?'Arrived':state.stop?'At':'Next'
 const message=label+'  '+stationName(call)
 if(notice!==message || (state.next&&!state.stop&&nextCue===0&&state.next.d-d<42)){
  notice=message
  nextCue=state.stop?0:state.next.d-d<42?1:0
  hint(message+(state.arrived?'　·　R routes':state.stop?'　·　Continuing shortly':''))
 }
}
async function choose(){
 const id=++epoch
 boardNext=0
 btn.disabled=true
 const target=directions[1].checked
 window.labels()
 const change=id>1||target!==west||t>0
 if(change){
   canvas.style.opacity='.43'
   window.stage(target?'Preparing Paterson Street…':'Preparing Ship Street…')
   await net.reset(target)
   if(id!==epoch||window.failed)return
 }
 west=target
 notice='';nextCue=0
 x=seated?seat.x:0;z=seated?seat.z:.94;yaw=0;pitch=seated?seat.pitch:-.14;d=0;t=0;step=0;walking=0;vx=0;vz=0;drag=false;arrived=false
 render()
 await new Promise(resolve=>requestAnimationFrame(resolve))
 if(id===epoch){
   canvas.style.opacity='1'
   if(window.failed)return;clearTimeout(window.loadTimer);btn.textContent='Board tram';btn.disabled=false;if(!directions.includes(document.activeElement))btn.focus({preventScroll:true})
   if(window.tramAutoBoard&&!document.hidden)btn.click()
   else if(boardNext===id&&!document.hidden&&document.hasFocus())btn.click()
 }
}
window.tramChooseRoute=choose
directions.forEach(el=>el.onchange=()=>{if(!active)choose()})
function returnToBoarding(){
 controls.dismiss();endSession()
 window.showTramLanding()
}
btn.onclick=()=>{
 if(window.failed){location.reload();return}
 if(active||btn.disabled||west!==directions[1].checked)return
 window.tramAutoBoard=false
 menu.hidden=true
 hint(west?'Departing Paterson Street 48W · Next 50W Canal Road West':seated?'Ship Street · Next 41E Luard Road':'Ship Street · Next 41E Luard Road　·　H controls')
 movementReported=false
 last=performance.now();active=true;controls.openRide()
 try{audio=startAudio(west,muted,controls.level)}catch(e){hint('Sound unavailable · H controls')}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopInput();silence()})
addEventListener('keydown',e=>{
 if(window.failed)return
 if(!active){
  if(document.body.classList.contains('tram-landing-visible'))return
  if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('a'))return
  if(e.code==='KeyR'&&!btn.disabled){choose();return}
  if(e.key==='Escape'){boardNext=0;return}
  if(e.key==='Enter'){
   e.preventDefault()
   if(btn.disabled){boardNext=epoch;return}
   btn.click()
  }

  return
 }
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(controls.keydown(e))return
 if(e.code.startsWith('Arrow'))e.preventDefault()
 keys.add(e.code)
 if(e.repeat)return
 if(e.code==='KeyN'){const u=lines[+west].state(t);hint((u.stop?'At ':'Next ')+stationName(u.stop||u.next))}
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',stopInput)
// A second contact cancels the gesture, even if it lands on the menu.
if(seated)addEventListener('pointerdown',e=>{
 if(!e.isPrimary||fingers.size)stopInput()
},true)
canvas.onpointerdown=e=>{
 if(seated&&!e.isPrimary)return
 if(!active||arrived||controls.open||e.button!==0)return
 canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,[e.clientX,e.clientY]);drag=true
}
function release(e){
 fingers.delete(e.pointerId);drag=fingers.size>0;glide=0
}
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=release
canvas.onpointermove=e=>{
 if(!active||arrived||controls.open||!drag)return
 const from=fingers.get(e.pointerId)
 if(!from)return
 const dx=e.clientX-from[0],dy=e.clientY-from[1]
 fingers.set(e.pointerId,[e.clientX,e.clientY])
 if(seated){
   yaw-=dx*Math.PI/(1.65*canvas.clientWidth)
   return
 }
 if(fingers.size>1){glide=clamp(glide+dy*.006,-.28,.28);return}
 const speed=e.pointerType==='touch'?.005:.003
 yaw-=dx*speed;pitch=clamp(pitch-dy*speed,-1.45,1.45)
}
const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
const middleLights=furnishings.filter(a=>a[0]==="lamp").map(a=>[a[1],Math.sign(a[2])])
function render(h=seated?seat.h:1.38,f=camera.fov){
 // The stationary vehicle settles. Keep controls, walking, audio and dwell time live.
 const vibration=T.MathUtils.smoothstep(lines[+west].state(t).speed,0,1.05)
 camera.position.set(x+vibration*.006*Math.sin(t*2.2)+walking*.009*Math.sin(step),h+vibration*.002*Math.sin(t*7)+walking*.012*Math.cos(step*2),z)
 camera.rotation.set(pitch,yaw,vibration*.0018*Math.sin(t*2.1),'YXZ')
 if(f!==camera.fov){camera.fov=f;camera.updateProjectionMatrix()}
 r.info.reset();street(d,west)

 const eyeD=west?westStart-d+4:d-4
 const near=lampStations[+west].reduce((a,b)=>Math.abs(a[0]-eyeD)<=Math.abs(b[0]-eyeD)?a:b)
 const lamp=west?near[0]-westStart+d:d-near[0]
 spill.distance=west?6.3:4.5;spill.position.set(near[1]*(west?-3.74:1.52),west?2.54:1.88,lamp)
 spill.color.set(near[1]>0?0xffbd86:0xc0eaff)
 spill.intensity=(west?2.8:3.2)*Math.max(0,1-Math.pow((lamp-4.4)/8,2))
 // Position of the existing spill light follows the closest street practical.
 // Measured fronts on the southern verge only. Direction changes swap car sides.
 const s=outside.userData.station
 const weight=(c,w)=>1-T.MathUtils.smoothstep(Math.abs(s-c),w,w+3)
 const shop=Math.max(weight(west?277:275,3.1),weight(west?468:466,4.3))
 if(shop>0){
   spill.position.x=T.MathUtils.lerp(spill.position.x,west?-2.51:2.51,shop)
   spill.position.y=T.MathUtils.lerp(spill.position.y,1.28,shop)
   spill.position.z=T.MathUtils.lerp(spill.position.z,4.31,shop)
   spill.color.lerp(counter,shop);spill.intensity=T.MathUtils.lerp(spill.intensity,1.62,shop)
 }
 bounce();draw()
}
function advance(dt){
 yaw+=axis('ArrowLeft','ArrowRight')*dt*1.25
 if(!seated){
 pitch=clamp(pitch+axis('ArrowUp','ArrowDown')*dt,-1.45,1.45)
 const a=axis('KeyD','KeyA'),b=axis('KeyS','KeyW'),k=1.12/Math.max(1,Math.hypot(a,b)),u=1-Math.exp(-dt*15)
 vx+=((a*Math.cos(yaw)+b*Math.sin(yaw))*k-vx)*u
 vz+=((b*Math.cos(yaw)-a*Math.sin(yaw))*k-vz)*u
 const X=clamp(x+vx*dt,-.205,.205),Z=clamp(z+vz*dt+glide*(1-Math.exp(-dt*17)),.30,8.42);glide*=Math.exp(-dt*17)
 const move=Math.hypot(x-X,z-Z)
 walking+=(Math.min(1,move/Math.max(.001,dt))-walking)*u
 step+=move*5;x=X;z=Z
 }
 t+=dt
 const state=lines[+west].state(t)
 d=state.d
 if(!movementReported && state.speed>0.12){
  movementReported=true
  window.soloMetrics?.('ride_start',west?'west':'east')
 }
 audio?.update(d,z,state.speed,x,yaw,state.bend)
 if(t>4)cues(state)
 if(state.arrived&&!arrived){
  clearTimeout(timeout);info.style.opacity=0
  controls.finish(west,state.stop)
  window.soloMetrics?.('ride_complete',west?'west':'east')
 }
 arrived=state.arrived
}
let waiting=false, movementReported=false
window.tramDiagnostics=()=>({direction:west?'west':'east',axis:outside.userData.station,seated,eyeX:x,eyeHeight:camera.position.y,pitch,fov:camera.fov,yaw,eyeZ:z,heading:outside.rotation.y,distance:d,time:t,phase:waiting?'buffering':!active?'boarding':arrived?'arrived':'riding',textures:r.info.memory.textures,geometry:r.info.memory.geometries,calls:r.info.render.calls,triangles:r.info.render.triangles,...net.stats()})
addEventListener('ridefailed',()=>{controls.dismiss();stopInput();active=false;audio?.dispose();audio=null;info.style.opacity=0})
let last=performance.now()
function loop(now){
 const dt=clamp((now-last)/1000,0,.1);last=now
 if(active&&!document.hidden&&!window.failed){
 if(!net.ready()){if(!waiting){waiting=true;audio?.setMuted(true);hint('Loading street ahead…')} }
 else {if(waiting){waiting=false;silence();notice='';info.style.opacity=0}advance(dt);render()}
 }
 requestAnimationFrame(loop)
}
window.stage('Opening the view…');await new Promise(f=>requestAnimationFrame(f));prepareAudio();await new Promise(f=>requestAnimationFrame(f));render()
await new Promise(resolve=>requestAnimationFrame(()=>{render();requestAnimationFrame(resolve)}))
if(r.getContext().isContextLost())throw Error("Graphics context lost")
await choose()
requestAnimationFrame(loop)
addEventListener('resize',()=>render())