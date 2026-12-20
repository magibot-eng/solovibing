import {finishMap} from './micro.js'
// Heritage interpretation. Measurements are estimates in metres, from aisle centre.
export function buildCabin(T,scene){
 const root=new T.Group(); root.name='Heritage · Upper saloon'; scene.add(root)
 const buckets=new Map(), up=new T.Vector3(0,1,0),v=(...p)=>new T.Vector3(...p)
 let seed=527
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function tex(w,h,paint){
  if(typeof document==='undefined')return null
  const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4;return m
 }
 function mat(name,color,roughness=.5,metalness=0,map=null){
  let m=new T.MeshStandardMaterial({color,roughness,metalness,map,vertexColors:true});m.name=name;return m
 }
 function lit(name,color,map=null){const m=new T.MeshBasicMaterial({color,map,vertexColors:true});m.name=name;return m}
 const cream=mat('Ivory enamel',0xffe9b9,.44),teal=mat('Turquoise enamel',0x008672,.26),green=mat('Bottle green',0x005747,.28),black=mat('Graphite',0x191b19,.52),bronze=mat('Aged brass',0xae8153,.34,.77),lamp=lit('Milk glass',0xffdfac);lamp.color.multiplyScalar(1.64)
 const iron=mat('Brushed steel',0xb0afaa,.325,.735),post=mat('Aged ivory',0xffdc94,.31)
 // Tiled long-grain stock. A circular noise index keeps both ends of
 // the plank continuous, even across the broad front sash.
 const fibres=Float32Array.from({length:1024},()=>rand()-.5)
 let polish
 const grain=tex(2048,512,(g,w,h)=>{
  const image=g.createImageData(w,h),data=image.data
  const noise=(x,n)=>{
   const k=Math.floor(x),f=x-k
   return fibres[k&(n-1)]*(1-f)+fibres[(k+1)&(n-1)]*f
  }
  for(let x=0;x<w;x++){
   const u=x/w*Math.PI*2,drift=4*Math.sin(u)+1.7*Math.cos(u*3)+.4*Math.sin(11*u)
   const swell=16*Math.exp(-Math.pow((x-828)/182,2))
   for(let y=0;y<h;y++){
    let t=y+drift+2.2*Math.sin(y*.049087385+u*2)+swell*Math.sin(y*.073631078)
    let n=noise(t*.0625,32)*18+noise(t*.25,128)*24+noise(t*2,1024)*27
    let pore=Math.pow(Math.max(0,Math.sin(t*1.030835+noise(t*.0625,32)*4)),10)
    let wisp=noise(u*10.185916+t*.08,64)
    let light=rand()*12-6+n-20*pore+wisp*13
    let i=(y*w+x)*4
    data[i]=151+light;data[i+1]=96+light*.82;data[i+2]=65+light*.57;data[i+3]=255
   }
  }
  g.putImageData(image,0,0)
  polish=tex(w,h,(r)=>{
   r.fillStyle='#929292';r.fillRect(0,0,w,h)
   for(let i=0;i<2000;i++){
    const x=rand()*(w-236),y=rand()*h
    r.fillStyle=rand()<.64?'#ffffff11':'#12121218'
    r.fillRect(x,y,rand()*235,rand()*8)
   }
   for(let i=0;i<3400;i++){
    const x=rand()*(w-64),y=rand()*h
    const scratch=rand()<.16,dx=rand()*(scratch?52:17),dy=(rand()-.5)*(scratch?7:1.2)
    for(let c of [g,r]){
     c.strokeStyle=c===r?'#ffffffbb':scratch?'#f8d7ac64':'#320f0560'
     c.lineWidth=.42+rand()*.86;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke()
    }
   }
  })
  polish.colorSpace=T.NoColorSpace
 })
 const wood=mat('Varnished teak',0xc6bfb7,.55,0,grain)
 const dark=mat('Mahogany joinery',0xa09188,.68,0,grain)
 for(const m of [wood,dark]){
  m.roughnessMap=polish
  // Existing plank UV and lacquer wear map, in metres. No new texture allocation.
  m.bumpMap=grain;m.bumpScale=.00077
  m.roughness=m===wood?.644:.74
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 timber;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n timber=position;')
   shader.fragmentShader='varying vec3 timber;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float varnish=texture2D(roughnessMap,vRoughnessMapUv).g;
   float useWear=1.-smoothstep(.022,.092,abs(timber.y-.79));
   roughnessFactor=clamp(roughnessFactor+.61*(varnish-.565)-.069*useWear,.218,.655);
   if(timber.y < .47 && timber.y > .37){
     float x=abs(timber.x);
     float foot=length(vec2(x-.487,mod(timber.z-.44,2.64)-1.32));
     float contact=smoothstep(.018,.078,foot);
     float join=abs(mod(timber.z-.125+.8555,1.711)-.8555);
     float board=floor((timber.z-.125)/1.711);
     float tone=fract(sin(board*5.39+floor((x-.488)/.052)*3.71)*731.35);
     float burnish=1.-smoothstep(.46,.55,x);
     diffuseColor.rgb*=mix(.82,1.17,tone)*mix(.37,1.,smoothstep(.0008,.004,join))*mix(.24,1.,contact);
     diffuseColor.rgb*=mix(1.,.56,smoothstep(.79,.924,x));
     diffuseColor.rgb+=vec3(.036,.022,.01)*burnish*contact;
     roughnessFactor=clamp(roughnessFactor+.1*(tone-.62)-.038*burnish+.14*(1.-contact),.19,.58);
   }`)
  }
 }
 const patina=tex(256,256,(g,w,h)=>{
   g.fillStyle='#ecebe5';g.fillRect(0,0,w,h)
   for(let i=0;i<3200;i++){
    g.fillStyle=rand()<.57?'#40444524':'#ffffff46'
    g.fillRect(rand()*w,rand()*h,rand()*45,.35+rand()*.83)
   }
 })
 iron.map=bronze.map=patina
 iron.roughness=.29;bronze.roughness=.34
 const floor=mat('Speckled non-slip deck',0xffffff,.6,0,tex(512,512,(g,w,h)=>{
  g.fillStyle='#343336';g.fillRect(0,0,w,h)
  for(let i=0;i<58000;i++){g.fillStyle=rand()<.5?'#c5ba9f55':'#1c212180';g.fillRect(rand()*w,rand()*h,rand()*2,1)}
 }))
 // Brushed enamel and aggregate deck. World scale here is the local coach frame.
 floor.bumpMap=floor.map;floor.bumpScale=.00032
 for(const finish of [teal,green,floor]){
  finish.onBeforeCompile=shader=>{
   shader.uniforms.coachField={value:finishMap()}
   shader.uniforms.deckMat={value:finish===floor?1:0}
   shader.vertexShader='varying vec3 enamelP,enamelN;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n enamelP=position;enamelN=normal;')
   shader.fragmentShader='uniform sampler2D coachField;uniform float deckMat;varying vec3 enamelP,enamelN;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    vec3 q=enamelP;
    vec3 e=abs(enamelN);
    vec2 uvFinish=deckMat>.5||e.y>.7?q.xz:vec2(e.x>e.z?q.z:q.x,q.y);
    vec3 fine=texture2D(coachField,uvFinish*1.316).rgb-.5;
    vec3 broad=texture2D(coachField,uvFinish*vec2(.407,.694)+.7).rgb-.5;
    if(deckMat>.5){
      float path=1.-smoothstep(.06,.397,abs(q.x+.04*sin(q.z*1.142)));
      float edge=smoothstep(.29,.61,abs(q.x));
      diffuseColor.rgb*=clamp(.909+.157*path+.391*fine.r+.206*fine.g+.23*broad.g-.095*edge,.697,1.28);
      roughnessFactor=clamp(.73-.155*path+.19*fine.b+.111*broad.g,.449,.895);
    }else{
      float foot=(1.-smoothstep(.068,.324,q.y))*smoothstep(.411,.531,abs(q.x));
      float hand=1.-smoothstep(.011,.166,abs(q.y-.79));
      float touch=max(hand,foot);
      diffuseColor.rgb*=1.+clamp(.083*broad.g+.071*fine.g+.168*foot*broad.r+.101*foot*fine.r,-.083,.073);
      roughnessFactor=clamp(roughnessFactor+.021+.104*fine.b+.114*broad.g+.047*foot-.037*hand,.205,.459);
    }
   `)
  }
 }
 // Bake contact shading into static batches. Keep roundovers smooth.
 function put(m,g,x,y,z,rot=0,f=1){
  if(g.index)g=g.toNonIndexed()
  if(typeof rot==='number')g.rotateX(rot);else g.applyQuaternion(rot)
  g.translate(x,y,z)
  if(!buckets.has(m))buckets.set(m,{position:[],normal:[],uv:[],color:[]})
  let b=buckets.get(m)
  for(let k of ['position','normal','uv'])for(let n of g.attributes[k].array)b[k].push(n)
  let p=g.attributes.position,n=g.attributes.normal
  for(let i=0;i<p.count;i++){
   const a=p.getX(i),h=p.getY(i),d=p.getZ(i)
   let l=f
   if(!m.isMeshBasicMaterial){
    l*=.58+.42*Math.min(1,Math.max(0,h+.1)*1.75)
    if(h<.45&&Math.abs(a)>.25&&m!==floor)l*=.69
    if(m===post)l*=.56+.44*Math.min(1,(h-.41)*6,(1.85-h)*8)
    if(m===bronze||m===iron)l*=.85+.2*Math.abs(n.getZ(i))+.06*Math.cos(d*4)
    if(m===floor){
     const edge=Math.max(0,.508-Math.abs(a))
     l*=(.16+.84*(1-Math.exp(-edge*12)))*(.48+.52*Math.min(1,Math.min(d,8.8-d)*5))
     for(let hz of [1.7,6.1]){
      const border=Math.max(Math.abs(d-hz)-.424,Math.abs(Math.abs(a)-.209)-.201)
      if(border>=0)l*=1-.33*Math.exp(-border*36)
     }
     l*=.7+.3*Math.sin(d*1.07)**2
    }
    if(m===teal&&h<.4)l*=.52+.4*Math.sin(h*8)
    if(m===cream&&h>1.77)l*=.82
    if((m===wood||m===dark)&&n.getY(i)>.4)l*=1.09
   }
   b.color.push(l,l,l)
  }
 }
 function box(m,x,y,z,w,h,l,rot=0,r=0,f=1){
  let g=new T.BoxGeometry(w,h,l,m===floor?24:r?4:1,r?4:1,m===floor?Math.ceil(l*12):r?4:1)
  if(r){
   const p=g.attributes.position,n=g.attributes.normal
   for(let i=0;i<p.count;i++){
    const s=v().fromBufferAttribute(p,i),c=v(Math.sign(s.x)*(w/2-r),Math.sign(s.y)*(h/2-r),Math.sign(s.z)*(l/2-r))
    if(Math.abs(s.x)<w*.49)c.x=s.x
    if(Math.abs(s.y)<h*.49)c.y=s.y
    if(Math.abs(s.z)<l*.49)c.z=s.z
    const a=s.sub(c).normalize();n.setXYZ(i,...a);p.setXYZ(i,...c.addScaledVector(a,r))
   }
  }
  if(m===wood||m===dark){
   const p=g.attributes.position,uv=g.attributes.uv,offset=rand()*4
   const scale=(.37+.11*rand())*(rand()<.5?1:-1),tint=.85+.29*rand()
   f*=tint
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
    const u=l>=Math.max(w,h)?c:w>=h?a:b
    const t=l>=Math.max(w,h)?a+b:w>=h?b+c:a+c
    uv.setXY(i,u*scale+offset,t*1.86+offset)
   }
  }
  if(m===floor){
   const p=g.attributes.position,uv=g.attributes.uv
   for(let i=0;i<p.count;i++)uv.setXY(i,(x+p.getX(i))*1.6,(z+p.getZ(i))*1.6)
  }
  put(m,g,x,y,z,rot,f)
 }
 function rod(m,a,b,r=.016){
  let A=v(...a),B=v(...b),c=A.clone().lerp(B,.5),axis=B.sub(A)
  put(m,new T.CylinderGeometry(r,r,axis.length(),r<.01?8:16),...c,new T.Quaternion().setFromUnitVectors(up,axis.normalize()))
 }
 function curve(m,pts,r){put(m,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>v(...p))),24,r,10),0,0,0)}
 function sign(x,y,z,w,h,bg,fg,lines,rear=false){
  let map=tex(512,Math.round(512*h/w),(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='bold '+H/lines.length*.78+'px Arial, sans-serif'
   lines.forEach((s,i)=>g.fillText(s,W/2,H*(i+.52)/lines.length,W*.92))
  })
  let geo=new T.PlaneGeometry(w,h);if(rear)geo.rotateY(Math.PI)
  put(lit(lines[0],0xffffff,map),geo,x,y,z)
 }
 // Saloon floor, flush hatches and recessed pulls.
 box(floor,-.317,-.05,4.4,1.376,.1,8.8)
 box(floor,.686,-.05,3.615,.638,.1,7.23)
 for(const z of [1.7,6.1])for(let side of [-1,1]){
  const x=side*.209
  box(black,x,.001,z,.401,.003,.848)
  box(iron,x,.003,z,.392,.002,.839)
  box(black,x,.004,z,.357,.002,.804)
  box(floor,x,.005,z,.344,.002,.791)
  box(iron,x,.007,z+.286,.089,.004,.048,0,.003)
  box(black,x,.009,z+.286,.058,.002,.027)
  rod(iron,[x-.028,.011,z+.286],[x+.028,.011,z+.286],.004)
  for(let s of [-1,1])for(let u of [-1,1])rod(bronze,[x+u*.126,.005,z+s*.372],[x+u*.126,.008,z+s*.372],.005)
 }
 // Ribs slope down to the cant rails.
 box(cream,0,1.881,4.4,2.08,.062,8.8)
 const roll=t=>new T.Quaternion().setFromAxisAngle(v(0,0,1),t)
 for(let j=0;j<=30;j++){
  let z=j*8.8/30
  box(dark,0,1.83,z,1.49,.057,.068,0,.005)
  for(let s of [-1,1]){
   box(dark,.868*s,1.787,z,.304,.057,.068,roll(-s*.31),.005)
   if(j%3===0){
    box(green,s*.847,1.637,z,.413,.035,.032,roll(-s*.954),.005)
    box(green,s*.723,1.798,z,.124,.018,.036)
    box(green,s*.963,1.48,z,.018,.155,.036)
    for(let h of [1.445,1.505])rod(bronze,[s*.94,h,z],[s*.958,h,z],.007)
   }
  }
 }
 for(const s of [-1,1]){
  box(cream,s*.881,1.814,4.4,.318,.032,8.8,roll(-s*.31))
  box(dark,s*.993,1.752,4.4,.099,.093,8.8)
  box(teal,s*.998,.394,4.4,.065,.788,8.8)
  box(dark,s*.985,.788,4.4,.094,.049,8.8,0,.008)
  box(dark,s*1.002,1.514,4.4,.061,.056,8.8)
  for(let i=0;i<=10;i++){
   let z=.88*i
   box(dark,s*.996,1.268,z,.069,.966,.065,0,.006,.89+rand()*.28)
   if(i===10)break
   let a=z+.44
   box(wood,s*.985,.91,a,.044,.055,.823,0,.005)
   box(dark,s*.982,.858,a,.037,.107,.026)
   box(dark,s*.995,1.55,a,.053,.042,.81,0,.005)
   box(dark,s*.995,1.692,a,.053,.045,.81)
   for(let u of [-1,1]){
    box(dark,s*.995,1.622,a+u*.386,.053,.126,.04)
    box(bronze,s*.965,1.535,a+u*.315,.012,.059,.054,0,.003)
    rod(bronze,[s*.955,1.536,a+u*.315-.033],[s*.955,1.536,a+u*.315+.033],.005)
    box(dark,s*.948,.914,a+u*.299,.043,.026,.136,0,.006)
   }
  }
  // Side settees with continuous painted lockers and coved noses.
  const end=s>0?7.177:8.725, start=.08,len=end-start,mid=start+len*.5
  box(teal,s*.746,.195,mid,.448,.39,len,0,.01)
  box(green,s*.518,.037,mid,.022,.074,len)
  box(dark,s*.726,.381,mid,.494,.031,len,0,.008)
  for(let j=0;j<9;j++){
   const x=s*(.514+j*.052),height=.412+.008*Math.cos(.35+j*.71)
   box(wood,x,height,mid,.051,.043,len,0,.007,.74+rand()*.31)
  }
  box(wood,s*.492,.41,mid,.052,.056,len,0,.019)
  box(teal,s*.947,.598,mid,.061,.362,len,0,.009)
  for(let i=0;i<=5;i++){
   let z=.125+i*1.711
   if(z>end)break
   box(green,s*.521,.2,z,.022,.349,.014)
   box(dark,s*.726,.428,z,.468,.002,.003)
   for(let j=0;j<9;j++){
    const x=s*(.514+j*.052),h=.434+.008*Math.cos(.35+j*.71)
    rod(bronze,[x,h-.005,z],[x,h,z],.004)
   }
  }
  rod(iron,[s*.487,1.736,.06],[s*.487,1.736,8.74],.013)
  for(let z of [1.76,4.4,7.04]){
   rod(post,[s*.487,.41,z],[s*.487,1.822,z],.017)
   for(let [h,r,t] of [[.45,.033,.014],[.472,.022,.031],[1.734,.022,.048],[1.804,.036,.014]])rod(bronze,[s*.487,h-t/2,z],[s*.487,h+t/2,z],r)
  }
  for(let z of [.29,2.933,5.867,8.51])rod(iron,[s*.487,1.72,z],[s*.487,1.83,z],.01)
 }
 // Three pairs of amber, shallow opal domes and enamelled mounting rings.
 for(let z of [1.32,4.254,7.187]){
  for(let s of [-1,1]){
   let x=s*.601
   rod(green,[x,1.821,z],[x,1.851,z],.118)
   rod(bronze,[x,1.81,z],[x,1.822,z],.1)
   put(lamp,new T.SphereGeometry(.093,24,12).scale(1,.59,1),x,1.815,z)
   put(bronze,new T.TorusGeometry(.09,.004,6,30),x,1.802,z,Math.PI/2)
  }
  let l=new T.PointLight(0xffd197,1.68,3.52,1.81)
  l.position.set(0,1.678,z);root.add(l)
 }
 // Asymmetric end joinery. The end opposite the front view has a raised solid return.
 for(let z of [0,8.8]){
  let s=z?-1:1, inside=z+s*.057
  box(green,0,.411,z,2.06,.822,.078)
  box(dark,0,.823,z,2.035,.052,.109,0,.008)
  box(green,0,1.707,z,2.078,.298,.097)
  box(dark,0,1.552,z,2.04,.055,.098)
  for(let x of [-.97,-.474,.332,.967])box(dark,x,1.193,z,.061,.742,.089,0,.006)
  box(wood,-.07,1.101,z,.78,.053,.054,0,.004)
  box(dark,-.068,.966,z,.031,.26,.041)
  rod(bronze,[-.474,1.013,inside],[.332,1.013,inside],.012)
  if(z){
   box(green,.646,1.189,z,.593,.743,.067)
   sign(.641,1.284,inside,.379,.174,'#d7caa5','#3a2a1d',['小 心 梯 級','MIND THE STEP'],true)
  }
  sign(-.703,1.67,inside,.316,.114,'#dfd3b7','#662518',['請 勿 吸 煙','NO SMOKING'],!!z)
  sign(.663,1.675,inside,.322,.111,'#decead','#512510',['切 勿 探 頭','KEEP HEAD INSIDE'],!!z)
  for(let u of [-1,1])box(green,u*.391,.425,inside,.028,.758,.021)
  box(teal,-.043,.4,inside,.611,.598,.014)
 }
 // Guarded stair, no through route.
 sign(.641,1.109,8.74,.405,.102,'#f5c849','#291e12',['請緊握扶手','HOLD THE HANDRAIL'],true)
 for(let x of [.45,.938]){
  rod(iron,[x,1.012,7.32],[x,-.427,8.667],.019)
  rod(iron,[x,.82,7.32],[x,1.012,7.32],.015)
  rod(iron,[x,-.8,8.667],[x,-.427,8.667],.015)
 }
 box(green,.397,.432,8.0,.056,.864,1.536)
 box(green,.684,.432,7.225,.625,.864,.051)
 box(dark,.396,.872,8,.081,.047,1.54,0,.013)
 box(dark,.684,.872,7.225,.625,.047,.073,0,.013)
 for(let z of [7.235,8.67])rod(green,[.39,0,z],[.39,1.04,z],.022)
 rod(iron,[.39,1.043,7.226],[.39,1.043,8.76],.021)
 rod(iron,[.39,1.043,7.226],[.966,1.043,7.226],.021)
 for(let j=0;j<8;j++)box(floor,.7,-.105-j*.18,7.343+j*.18,.623,.186,.19)
 box(green,1,-.78,8,.074,1.66,1.59)
 box(green,.396,-.78,8,.074,1.66,1.59)
 box(green,.678,-.78,8.78,.643,1.7,.072)
 for(let [m,b] of buckets){
  const g=new T.BufferGeometry()
  for(let k in b)g.setAttribute(k,new T.Float32BufferAttribute(b[k],k==='uv'?2:3))
  const mesh=new T.Mesh(g,m);mesh.name=m.name;root.add(mesh)
 }
 return root
}
