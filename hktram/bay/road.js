import {loadFinish} from '../micro.js'
import {east as railE,west as railW} from '../railfit.js'
import {signalHead} from '../signal.js'
import {applySurface} from '../surface.js'
import {slabs,kerb,map} from './pavement.js'
import {terrain} from './alignment.js'
function grade(){return 0}
import {east,west} from './alignment.js'
export const LENGTH=91.0
export function path(s,l=0,line=east){
 const n=(185+s)*4,i=Math.floor(n),u=n-i,[x,z]=line[i],[X,Z]=line[i+1],dx=line[i+2][0]-line[i-1][0],dz=line[i+2][1]-line[i-1][1],f=l/Math.hypot(dx,dz)
 return [x+(X-x)*u-dz*f,z+(Z-z)*u+dx*f]
}
export const westStart=1574.0
export function course(s,reverse=false){
 if(reverse){
  // Both paths are stored in increasing easting. Reverse travel on the second track.
  const [u,v]=path(westStart-s+7.1,0,west),[x,z]=path(westStart-s+1.7,0,west)
  return [(u+x)/2,(v+z)/2,Math.atan2(z-v,x-u)+Math.PI/2]
 }
 const [u,v]=path(s-7.1),[x,z]=path(s-1.7)
 return [(u+x)/2,(v+z)/2,Math.atan2(z-v,x-u)+Math.PI/2]
}
export function buildRoad(T,world){
 const group=new T.Group();world.add(group);world.parent.userData.road=group
 const sheen=group.userData.sheen={reflection:{value:null},projected:{value:new T.Matrix4()},weight:{value:0}}
 const maps=['./asphalt_diff.jpg','./asphalt_nor_gl.jpg','./asphalt_arm.jpg']
 const materials=Promise.all([...maps.map(url=>new T.TextureLoader().loadAsync(url)),loadFinish(T)]).then(arr=>{
   for(const t of arr){t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping}
   ;['mineral','pebbles','wear'].forEach((n,i)=>sheen[n]={value:arr[i]})
 })
 const solid=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 let seed=1067
 function rand(){return (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296}
 function paint(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
  let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;tex.wrapS=tex.wrapT=T.RepeatWrapping
  return new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,vertexColors:true,alphaTest:.2})
 }
 const asphalt=paint(1024,1024,(c,w,h)=>{
  c.fillStyle='#9a9caa';c.fillRect(0,0,w,h)
  for(let i=0;i<2600;i++){
   c.fillStyle=rand()<.6?'#18152114':'#ccc9ab10';c.fillRect(rand()*w,rand()*h,rand()*94,rand()*39)
  }
  let image=c.getImageData(0,0,w,h),data=image.data
  for(let i=0;i<data.length;i+=4){let n=(rand()-.53)*86;for(let j=0;j<3;j++)data[i+j]+=n}
  c.putImageData(image,0,0)
 })
 const brick=paint(512,512,(c,w,h)=>{
  c.fillStyle='#39353a';c.fillRect(0,0,w,h)
  for(let j=0;j<24;j++)for(let i=-1;i<12;i++){
   const a=rand()*32;c.fillStyle='rgb('+(105+a)+','+(69+a)+','+(64+a)+')';c.fillRect((i+j%2/2)*w/12+1,j*h/24+1,w/12-1.6,h/24-1.7)
  }
 })
 const glow=paint(128,128,c=>{
  let g=c.createRadialGradient(64,64,0,64,64,64)
  for(let [n,a] of [[0,1],[.05,.63],[.2,.26],[.5,.075],[1,0]])g.addColorStop(n,'rgba(255,255,255,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 glow.alphaTest=0;glow.transparent=true;glow.blending=T.AdditiveBlending;glow.depthWrite=false
 const sources=[[1136, -13.46], [1153, 12.59], [1171, -12.98], [1194, 12.37], [1218, -12.89], [1239, 12.33], [1262, -12.43], [1350, -11], [1388, -11], [1424, -11], [1462, -12.5], [1491, -12.3], [1512, 10.41], [1527, -12.1], [1545, 10.4], [1554, -12.2], [1574, 10.57], [1587, -12.22], [1616, 8.5], [1636, -12.2]]
 const fixtures=sources.map(([s,l])=>{let [x,z]=path(s,l-2.2*Math.sign(l),west);return new T.Vector3(x,8,z)})
 // Use lights in the same metre grid as the road. View-dependent glints follow the eye.
 const field=new T.TextureLoader().loadAsync("./bay-irradiance.png")
 let irradiance
 const groundShade=shader=>{
   Object.assign(shader.uniforms,sheen);shader.uniforms.field={value:irradiance}
   shader.uniforms.stlamps={value:fixtures}
   shader.vertexShader='varying vec4 groundUV;uniform mat4 projected;varying vec3 refPos;varying vec3 roadView;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    groundUV=projected*modelMatrix*vec4(position,1.);refPos=position;roadView=transpose(mat3(modelMatrix))*(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);`)
   shader.fragmentShader='uniform sampler2D field,reflection,mineral,pebbles,wear;uniform float weight;varying vec4 groundUV;uniform vec3 stlamps[20];varying vec3 refPos;varying vec3 roadView;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec3 v=normalize(roadView);
     vec3 p=refPos;
     vec3 c=diffuseColor.rgb;
     float gran=texture2D(map,vMapUv*3.74).r;
     float stain=texture2D(map,vMapUv*.24).b;
     vec3 light=vec3(.28,.325,.44);
     vec3 spark=vec3(0.);
     for(int k=0;k<20;k++){
       vec3 a=stlamps[k]-p;
       float ds=dot(a.xz,a.xz);
       if(ds<1050.){
         float cone=1./(1.+ds*.036);
         vec3 golden=vec3(1.,.705,.383);
         light+=cone*golden*1.36;
         vec3 ray=normalize(a);
         float alignment=max(0.,dot(normalize(v+ray),normalize(vec3((gran-.29)*.12,1.,(stain-.3)*.09))));
         spark+=golden*(.018*pow(alignment,40.)+.062*pow(alignment,245.))*cone;
       }
     }
     float shop=exp(-.028*pow(max(0.,(p.z-.32*p.x-12.)),2.))*smoothstep(2.,8.,p.z-.29*p.x)*(1.-smoothstep(30.,48.,p.x));
     light+=vec3(1.,.58,.3)*shop*(.64+.26*cos(p.x*1.41));
     light+=vec3(.21,.20,.225)*(.84+.22*sin(p.x*.6+p.z*.21));
     vec2 q=(p.xz-vec2(940.,-462.))/vec2(650.,230.);
     vec4 local=texture2D(field,q);
     if(any(greaterThan(q,vec2(.999)))||any(lessThan(q,vec2(.001))))local=vec4(0.,0.,0.,1.);
     light+=local.rgb*local.rgb*5.9;
     if(distance(p.xz,vec2(1237.9194,-381.5262))<127.){
 float fall0=distance(p.xz,vec2(1255.1678,-341.5799))/4.100;light+=vec3(1.91,1.23,.56)*exp(-fall0*fall0);

 float fall2=distance(p.xz,vec2(1253.3726,-367.4039))/2.230;light+=vec3(.75,.51,.3)*exp(-fall2*fall2);
 float fall3=distance(p.xz,vec2(1238.7119,-361.9551))/2.570;light+=vec3(.83,.38,.17)*exp(-fall3*fall3);
}
if(p.x>1011.&&p.x<1075.&&p.z> -307.&&p.z< -180.){
float ground0=distance(p.xz,vec2(1047.826,-283.469));light+=vec3(1.0,.656,.318)*2.260*exp(-ground0*ground0*.057);
float ground1=distance(p.xz,vec2(1047.273,-268.761));light+=vec3(1.0,.656,.318)*2.320*exp(-ground1*ground1*.057);
float ground2=distance(p.xz,vec2(1043.076,-226.579));light+=vec3(1.0,.656,.318)*1.680*exp(-ground2*ground2*.057);
float ground3=distance(p.xz,vec2(1051.493,-292.666));light+=vec3(1.0,.656,.318)*1.640*exp(-ground3*ground3*.057);
float ground4=distance(p.xz,vec2(1035.634,-290.182));light+=vec3(1.0,.656,.318)*2.100*exp(-ground4*ground4*.057);
float ground5=distance(p.xz,vec2(1029.236,-272.000));light+=vec3(1.0,.656,.318)*1.930*exp(-ground5*ground5*.057);
float ground6=distance(p.xz,vec2(1043.805,-251.843));light+=vec3(1.0,.656,.318)*1.760*exp(-ground6*ground6*.057);
float ground7=distance(p.xz,vec2(1033.779,-251.785));light+=vec3(1.0,.656,.318)*1.950*exp(-ground7*ground7*.057);
}
float dust=.68+.6*stain+.39*gran;
     vec2 aggregate=mat2(.918,.396,-.396,.918)*p.xz*.167;
     vec3 rock=texture2D(mineral,aggregate).rgb;
     vec3 surface=texture2D(wear,aggregate).rgb;
     vec2 normalXY=(texture2D(pebbles,aggregate).rg-.5);
     float gravel=mix(1.,clamp(dot(rock,vec3(.86,1.28,.68)),.26,1.92),.69);
     float visibility=weight*(1.-smoothstep(.12,.18,p.y));
     float smoothness=1.-surface.g;
     float fresnel=pow(1.-clamp(v.y,0.,1.),3.);
     vec2 reflectedUv=groundUV.xy/max(.0001,groundUV.w);
     vec2 distortion=(normalXY+vec2(stain-.28,gran-.26)*.21)*vec2(.06,.145);
     vec3 radiance=textureLod(reflection,clamp(reflectedUv+distortion,vec2(.003),vec2(.997)),2.85+surface.g).rgb;
     float grit=gravel*(.86+.18*surface.r);
     vec3 bounce=max(radiance-vec3(.012),vec3(0.))*visibility*(.032+.32*fresnel)*(.45+smoothness*2.);
     diffuseColor.rgb=(c*light*dust*mix(1.,grit,.77)+spark*(.52+1.9*gran)*grit+bounce)*local.a;
    `)
   applySurface(T,shader)
   const f=group.userData.pathField
   shader.uniforms.footMap={value:f.lm}
   shader.uniforms.footArea={value:f.area}
   shader.uniforms.footUV={value:f.uv}
   shader.fragmentShader='uniform sampler2D footMap;uniform vec4 footArea,footUV;\n'+shader.fragmentShader.replace('vec3 gsDiff = gsBase*gsIrr',`
      vec2 uvFoot=(p.xz-footArea.xy)/footArea.zw;
      vec2 uvEdge=min(uvFoot,1.-uvFoot);
      float underEye=smoothstep(0.,.042,min(uvEdge.x,uvEdge.y))*gsPaver;
      if(underEye>0.){
       vec4 energy=texture2D(footMap,footUV.xy+uvFoot*footUV.zw);
       vec3 reflected=4.*energy.rgb*energy.rgb;
       vec3 shopEstimate=local.rgb*local.rgb*5.9;
       gsIrr=mix(gsIrr,max(vec3(.055),(gsIrr-shopEstimate)*(.39+.45*energy.a)+reflected*.946),underEye);
      }
      vec3 gsDiff = gsBase*gsIrr`)

 }
 asphalt.onBeforeCompile=groundShade
 brick.onBeforeCompile=groundShade
 solid.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 pointOnStreet;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pointOnStreet=position;')
   sh.uniforms.paintNoise={value:asphalt.map}
   sh.fragmentShader='uniform sampler2D paintNoise;varying vec3 pointOnStreet;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 contact=pointOnStreet;
   float fine=texture2D(paintNoise,contact.xz*.82+contact.y*.17).g;
   float stain=texture2D(paintNoise,contact.xz*.096+vec2(contact.y*.36,0.)).b;
   float glowband=.91+.18*sin(contact.x*.38+contact.z*.21);
   diffuseColor.rgb*=mix(.75,.58+.51*stain+.47*fine,smoothstep(.0,.4,contact.y));
   if(contact.y<.045) diffuseColor.rgb*=glowband*(.48+.93*stain+.67*fine);

   float tyMix=1.;
   float tyHeight=contact.y;
   // Only railheads/grooves within the narrow height band. All street paint remains separate.
   if(tyHeight>.0028&&tyHeight<.0162){
    float polish=smoothstep(.0071,.00995,tyHeight);
    float grain=clamp((fine-.28)*.83+(stain-.3)*.47,-.14,.145);
    diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.79,.786,.798),vec3(1.085,1.103,1.123),polish)+grain,tyMix);
   }
   if(tyHeight>.053&&tyHeight<.161){
    diffuseColor.rgb*=1.+tyMix*clamp(.54*(fine-.316)+.86*(stain-.29),-.185,.146);
   }
  `)
 }
 const batches=new Map(),rgb=new T.Color()
 function quad(m,pts,col,uv=null,shade=1){
  if(!batches.has(m))batches.set(m,{p:[],c:[],u:[],i:[]})
  const {p,c,u,i}=batches.get(m),k=p.length/3;rgb.set(col).multiplyScalar(shade)
  for(let j=0;j<4;j++){
   let [x,y,z]=pts[j]
   p.push(x,y+grade(x,z),z);c.push(rgb.r,rgb.g,rgb.b)
   if(uv)u.push(...uv[j]);else if(m===brick||m===asphalt){let f=m===brick?.37:.11;u.push((x-.11*z)*f,(z+.11*x)*f)}
   else u.push(+(j===1||j===2),+(j>=2))
  }
  i.push(k,k+1,k+2,k,k+2,k+3)
 }
 function warp([x,z]){
  const t=Math.max(0,Math.min(1,(972-x)/19))
  if(x>945&&z< -279)return [x,z-1.266*t]
  return [x,z]
 }
 function sidewalk(points,cut,wan,col){
  const a=points.map(warp),inside=p=>wan?p[0]<=cut:p[0]>=cut
  const result=[]
  for(let i=0;i<3;i++){
   let p=a[i],q=a[(i+1)%3]
   if(inside(p))result.push(p)
   if(inside(p)!==inside(q))result.push([cut,p[1]+(q[1]-p[1])*(cut-p[0])/(q[0]-p[0])])
  }
  if(result.length>=3)quad(brick,[result[0],result[1],result[2],result[3]||result[2]].map(p=>top(p,.152)),col)
 }
 function outline(arr,i,cut,wan){
   const legal=p=>p&&p[0]!==900
   if(!legal(arr[i])||!legal(arr[i+1]))return false
   let a=warp(arr[i]),b=warp(arr[i+1]),base=a,end=b
   if(wan?Math.min(a[0],b[0])>=cut:Math.max(a[0],b[0])<=cut)return false
   const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<.001||len>1.9)return false
   const normal=(p,q)=>{if(!p||!q)return null
    const d=Math.hypot(q[0]-p[0],q[1]-p[1])
    return d>.002&&d<1.9?[(q[1]-p[1])/d,(p[0]-q[0])/d]:null}
   const n=normal(a,b);if(!n)return false
   function miter(j,point){
    const r=legal(arr[j-1])?normal(warp(arr[j-1]),point):null
    const s=legal(arr[j+1])?normal(point,warp(arr[j+1])):null
    if(!r||!s)return n
    const f=1/Math.max(.84,1+r[0]*s[0]+r[1]*s[1])
    return [(r[0]+s[0])*f,(r[1]+s[1])*f]
   }
   const na=miter(i,a),nb=miter(i+1,b)
   if((a[0]-cut)*(b[0]-cut)<0){
    const c=[cut,a[1]+(b[1]-a[1])*(cut-a[0])/(b[0]-a[0])]
    if(wan?a[0]>cut:a[0]<cut)a=c;else b=c
   }
   beam(a,b,.066,.181,.189,rand()<.42?0x898377:0x78766f)
   const pos=(p,v,d)=>[p[0]+d*v[0],.016,p[1]+d*v[1]]
   for(const t of [.212,.409])quad(solid,[pos(a,na,t-.045),pos(b,nb,t-.045),pos(b,nb,t+.045),pos(a,na,t+.045)],0xc59e44)
   return base===a&&end===b
 }


 function top(p,y){return [p[0],y,p[1]]}
 function strip(a,b,l,r,y,col,m=solid,line=east){
  const n=Math.ceil((b-a)*1.55)
  for(let i=0;i<n;i++){
   let s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n
   quad(m,[top(path(s,l,line),y),top(path(t,l,line),y),top(path(t,r,line),y),top(path(s,r,line),y)],col)
  }
 }
 function beam(a,b,y,h,w,col,m=solid){
  let [x,z]=a,[X,Z]=b,f=w*.5/Math.hypot(X-x,Z-z),dx=(Z-z)*f,dz=(x-X)*f
  const q=[[x+dx,z+dz],[X+dx,Z+dz],[X-dx,Z-dz],[x-dx,z-dz]]
  quad(m,q.map(p=>top(p,y+h/2)),col)
  for(let i=0;i<4;i++){
   let u=q[i],v=q[(i+1)%4]
   quad(m,[top(u,y-h/2),top(v,y-h/2),top(v,y+h/2),top(u,y+h/2)],col,null,i%2?.42:.68)
  }
 }
 function bar(s,l,a,b,w,col){beam(path(s-w/2,l,west),path(s+w/2,l,west),(a+b)/2,b-a,w,col)}
 function line(a,b,l,y,h,w,col){beam(path(a,l,west),path(b,l,west),y,h,w,col)}
 // Photometric falloff in screen-facing planes avoids edge-on flare changes.
 const bulbs=[]
 function luminaires(){
  let n=bulbs.length
  const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
  g.setAttribute('source',new T.InstancedBufferAttribute(new Float32Array(bulbs.flatMap(v=>v.slice(0,4))),4))
  g.setAttribute('energy',new T.InstancedBufferAttribute(new Float32Array(bulbs.flatMap(v=>new T.Color(v[4]).toArray())),3))
  g.instanceCount=n
  const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`attribute vec4 source; attribute vec3 energy; varying vec2 rel; varying vec3 light;
    void main(){
     vec4 c=modelViewMatrix*vec4(source.xyz,1.);
     float d=max(-c.z,.01);
     vec2 spread=vec2(1.26,.94)*source.w;
     c.xy+=position.xy*spread*clamp(d*.034+.46,.59,2.05);
     rel=position.xy*2.;
     light=energy*min(1.,mix(14.,85.,smoothstep(75.,152.,d))/d)*smoothstep(2.,6.,d);
     gl_Position=projectionMatrix*c;
    }`,
   fragmentShader:`varying vec2 rel; varying vec3 light;
    void main(){
     float r=length(rel);
     float a=atan(rel.y,rel.x);
     float spike=pow(abs(cos(4.*a+.43)),90.)*.118*exp(-r*6.);
     float smear=exp(-abs(rel.y)*72.-abs(rel.x)*4.)*.14;
     vec3 colour=light*(.58*exp(-r*16.)+.082*exp(-r*4.)+spike+smear);
     gl_FragColor=vec4(colour,1.-smoothstep(.56,1.,r));
    }`
  })
  const flares=new T.Mesh(g,mat);flares.frustumCulled=false;group.add(flares)
 }
 function bulb(s,l,h,w,col){
  let [x,z]=path(s,l,west)
  bulbs.push([x,h,z,w*1.65,col])
 }
 function pool(s,l,y,w,len,col){
  quad(glow,[[s-len,l-w],[s+len,l-w],[s+len,l+w],[s-len,l+w]].map(([a,b])=>top(path(a,b,west),y)),col)
 }
 for(let x=953;x<1780;x+=34)quad(asphalt,[[x,-.019,-740],[x+34,-.019,-740],[x+34,-.019,-10],[x,-.019,-10]],0x535256)
 for(let tr of [railE,railW]){
  strip(1020,1728,-1.113,1.113,0,0x999387,asphalt,tr)
  for(let l of [-.5335,.5335])for(let [w,h,col] of [[.178,.003,0x23252a],[.113,.007,0x635d5a],[.063,.012,0xb9b9ac],[.026,.016,0x575454]])strip(1020,1728,l-w/2,l+w/2,h,col,solid,tr)
  for(let s=-172+246*4.85;s<1723;s+=4.85)strip(s,s+.016,-1.1,1.1,.002,0x5c5856,solid,tr)
  for(let s=1020;s<1727;s+=4)beam(path(s,0,tr),path(s+4,0,tr),5.62,.022,.024,0x18191c)
 }
 function marking(a,b,width,col,shift=0){
  let dx=b[0]-a[0],dz=b[1]-a[1],k=shift/Math.hypot(dx,dz)
  beam([a[0]+k*dz,a[1]-k*dx],[b[0]+k*dz,b[1]-k*dx],.019,.003,width,col)
 }
 for(const t of slabs)sidewalk(t,953,false,0xca998b)
 // East Point Road pedestrian branch (OSM 1000250737, 728378269).
 const branch=[[1392.73,-450.067],[1394.606,-444.873],[1404.13,-419.549],[1408.181,-408.498]]
 for(let i=1;i<branch.length;i++){
   const a=branch[i-1],b=branch[i],d=Math.hypot(b[0]-a[0],b[1]-a[1])
   const edge=(p,w)=>[p[0]+w*(b[1]-a[1])/d,.148,p[1]-w*(b[0]-a[0])/d]
   quad(brick,[edge(a,6),edge(b,6),edge(b,-6),edge(a,-6)],0xad8981)
   for(let k of [-1,1])beam([edge(a,3.7*k)[0],edge(a,3.7*k)[2]],[edge(b,3.7*k)[0],edge(b,3.7*k)[2]],.153,.007,.122,0x555756)
 }
 for(const [x,z] of [[1404,-416],[1398,-431],[1394,-444]]){
  quad(glow,[[x-8,z-9],[x+8,z-9],[x+8,z+9],[x-8,z+9]].map(q=>top(q,.164)),0x867660)
 }
 for(let k=0;k<kerb.length-1;k++){
  let a=kerb[k],b=kerb[k+1]
  if(!outline(kerb,k,953,false))continue
  if(k%9===2)marking(a,b,.24,0x272929,.52)
 }
 function trace(a,col,width=.11,offset=0,dash=0){
  for(let i=1;i<a.length;i++){
   const p=a[i-1],q=a[i],n=Math.hypot(p[0]-q[0],p[1]-q[1])
   if(n<.003)continue
   if(!dash)marking(p,q,width,col,offset)
   else{
    let sample=j=>[p[0]+j*(q[0]-p[0])/n,p[1]+j*(q[1]-p[1])/n]
    for(let j=0;j<n-.15;j+=dash)marking(sample(j),sample(Math.min(j+dash*.52,n)),width,col,offset)
   }
  }
 }
 // The Percival grid runs across both tracks, beyond the covered footbridge.
 for(const [p,q,r,t] of [...map.boxPercival,map.canalBox]){
  const w=Math.hypot(q[0]-p[0],q[1]-p[1]),h=Math.hypot(t[0]-p[0],t[1]-p[1])
  const at=(u,v)=>p.map((x,i)=>(x*(1-u/w)+q[i]*u/w)*(1-v/h)+(t[i]*(1-u/w)+r[i]*u/w)*v/h)
  for(let a=-w+1.2;a<h;a+=3.12){
   const lo=Math.max(0,-a),hi=Math.min(w,h-a)
   for(let flip of [false,true])marking(at(flip?w-lo:lo,a+lo),at(flip?w-hi:hi,a+hi),.139,0xe3bd45)
  }
 }
 for(let q of [...map.hatchJardines,...map.hatchLee,map.boxLeeGarden,map.boxJardines,...map.boxPercival,...map.hatchQueue])trace(q,0xd8b645)
 // Transport Department RM1001 lines 55820 + 55740, 55830 + 56015 and 56016 + 55823.
 for(let q of [[[1227.664, -393.158], [1239.227, -394.107], [1251.284, -394.51]], [[1251.403, -391.742], [1341.098, -395.589], [1376.716, -397.098]], [[1404.448, -392.85], [1443.746, -379.142], [1495.302, -361.546]]])for(let k of [-.098,.098])trace(q,0xded9c8,.085,k)
 for(let q of map.guideDashes.slice(0,2))trace(q,0xb9b39c,.099,0,3.6)
 for(let q of map.whiteGuide)trace(q,0xe4decd)
 for(let q of map.giveWay)trace(q,0xe6ddc9,.115,0,.84)
 trace(map.giveWayTriangle,0xe5dcc5)
 for(let q of map.stopLine)trace(q,0xe7e4dc,.256)
 // Keep the railing on the physical island rather than the old route offset.
 const separation=[[1224.6389,-383.5945,1224.4253,-384.1559,1224.8525,-383.033],[1225.0978,-383.7792,1224.8856,-384.3412,1225.31,-383.2172],[1225.5563,-383.9638,1225.3457,-384.5265,1225.7669,-383.4012],[1226.0145,-384.1483,1225.8056,-384.7116,1226.2235,-383.585],[1226.4728,-384.3331,1226.2654,-384.8974,1226.6802,-383.7689],[1226.9304,-384.5196,1226.7261,-385.0807,1227.1348,-383.9584],[1227.3884,-384.7031,1227.1849,-385.2679,1227.5919,-384.1384],[1227.8517,-384.8736,1227.6502,-385.4384,1228.0532,-384.3089],[1228.3135,-385.0478,1228.1152,-385.6094,1228.5118,-384.4863],[1228.7784,-385.2115,1228.5804,-385.7783,1228.9763,-384.6446],[1229.2428,-385.376,1229.0472,-385.9429,1229.4384,-384.8091],[1229.7095,-385.5333,1229.5159,-386.1011,1229.903,-384.9654],[1230.1822,-385.6729,1229.9882,-386.2489,1230.3762,-385.0969],[1230.6454,-385.8295,1230.4575,-386.3977,1230.8333,-385.2613],[1231.1113,-385.9751,1230.9275,-386.5421,1231.2951,-385.4081],[1231.5772,-386.1101,1231.3974,-386.6789,1231.757,-385.5413],[1232.0398,-386.2414,1231.8661,-386.8094,1232.2136,-385.6733],[1232.5013,-386.3682,1232.3331,-386.9395,1232.6695,-385.7969],[1232.9616,-386.4862,1232.8012,-387.0564,1233.122,-385.9161],[1233.4212,-386.5973,1233.2684,-387.1689,1233.574,-386.0256],[1233.879,-386.7087,1233.7339,-387.283,1234.0242,-386.1344],[1234.3363,-386.8208,1234.1991,-387.3968,1234.4735,-386.2447],[1234.7963,-386.9208,1234.6672,-387.4978,1234.9254,-386.3438],[1235.2583,-387.0134,1235.1369,-387.5922,1235.3797,-386.4345],[1235.7203,-387.1076,1235.6077,-387.6827,1235.833,-386.5325],[1236.1853,-387.1995,1236.0794,-387.7765,1236.2912,-386.6224],[1236.6517,-387.2806,1236.5529,-387.8587,1236.7505,-386.7026],[1237.1182,-387.361,1237.0268,-387.938,1237.2096,-386.7841],[1237.5864,-387.4318,1237.5019,-388.0102,1237.6708,-386.8534],[1238.0538,-387.5068,1237.977,-388.0819,1238.1306,-386.9317],[1238.5271,-387.5686,1238.4564,-388.1443,1238.5978,-386.9929],[1239.0004,-387.6304,1238.9357,-388.2068,1239.0651,-387.0539],[1239.4755,-387.6885,1239.417,-388.2618,1239.534,-387.1152],[1239.9515,-387.7436,1239.899,-388.3142,1240.004,-387.1729],[1240.4304,-387.7944,1240.383,-388.3655,1240.4779,-387.2234],[1240.911,-387.8362,1240.8684,-388.4075,1240.9536,-387.2648],[1241.396,-387.8776,1241.3571,-388.4485,1241.4349,-387.3067],[1241.8833,-387.9108,1241.8478,-388.479,1241.9189,-387.3426],[1242.3735,-387.9384,1242.3407,-388.5034,1242.4063,-387.3735],[1242.8626,-387.97,1242.8325,-388.5343,1242.8926,-387.4058],[1243.3556,-387.9914,1243.3274,-388.5551,1243.3838,-387.4277],[1243.8495,-388.0122,1243.8229,-388.5759,1243.8762,-387.4484],[1244.3447,-388.033,1244.3193,-388.5968,1244.3701,-387.4692],[1244.8428,-388.0539,1244.8178,-388.6177,1244.8677,-387.4901],[1245.3409,-388.0748,1245.3164,-388.6387,1245.3654,-387.511],[1245.8397,-388.0958,1245.8155,-388.6597,1245.864,-387.532],[1246.3396,-388.1168,1246.3153,-388.6807,1246.3638,-387.553],[1246.8392,-388.1378,1246.8149,-388.7017,1246.8635,-387.574],[1247.3394,-388.1589,1247.3151,-388.7227,1247.3638,-387.595],[1247.8391,-388.1799,1247.8148,-388.7437,1247.8635,-387.616],[1248.3389,-388.2009,1248.3145,-388.7647,1248.3633,-387.6371],[1248.8382,-388.2219,1248.8139,-388.7857,1248.8624,-387.658],[1249.3388,-388.2429,1249.3144,-388.8067,1249.3633,-387.6791],[1249.8381,-388.2639,1249.8137,-388.8277,1249.8625,-387.7001],[1250.3378,-388.2849,1250.3134,-388.8487,1250.3621,-387.7211],[1250.8375,-388.3059,1250.8131,-388.8697,1250.8619,-387.7421],[1251.3378,-388.327,1251.3133,-388.8908,1251.3622,-387.7632],[1251.8366,-388.3479,1251.8123,-388.9117,1251.8608,-387.7841],[1252.3367,-388.369,1252.3123,-388.9328,1252.3611,-387.8052],[1252.8369,-388.39,1252.8124,-388.9538,1252.8614,-387.8262],[1253.3357,-388.411,1253.3115,-388.9748,1253.36,-387.8472],[1253.8364,-388.432,1253.8119,-388.9958,1253.8609,-387.8682],[1254.3352,-388.453,1254.3109,-389.0168,1254.3594,-387.8892],[1254.8358,-388.474,1254.8113,-389.0378,1254.8602,-387.9102],[1255.3349,-388.495,1255.3106,-389.0588,1255.3593,-387.9312],[1255.8348,-388.516,1255.8104,-389.0798,1255.8591,-387.9522],[1256.3344,-388.537,1256.31,-389.1008,1256.3588,-387.9732],[1256.8342,-388.558,1256.8099,-389.1218,1256.8586,-387.9943],[1257.3344,-388.5791,1257.3099,-389.1428,1257.3589,-388.0153],[1257.8332,-388.6,1257.8089,-389.1638,1257.8574,-388.0363],[1258.3333,-388.6211,1258.3089,-389.1848,1258.3577,-388.0573],[1258.8334,-388.6421,1258.809,-389.2058,1258.8579,-388.0783],[1259.3327,-388.6631,1259.3083,-389.2268,1259.357,-388.0993],[1259.8324,-388.6841,1259.808,-389.2478,1259.8568,-388.1203],[1260.3321,-388.7051,1260.3078,-389.2688,1260.3565,-388.1413],[1260.8317,-388.7261,1260.8074,-389.2898,1260.8561,-388.1623],[1261.3314,-388.7471,1261.307,-389.3108,1261.3557,-388.1834],[1261.8311,-388.7681,1261.8067,-389.3318,1261.8555,-388.2044],[1262.3308,-388.7891,1262.3065,-389.3528,1262.3552,-388.2254],[1262.8309,-388.8101,1262.8065,-389.3739,1262.8554,-388.2464],[1263.3301,-388.8311,1263.3057,-389.3948,1263.3545,-388.2674],[1263.8293,-388.8521,1263.805,-389.4158,1263.8535,-388.2884],[1264.33,-388.8732,1264.3055,-389.4369,1264.3544,-388.3094],[1264.829,-388.8941,1264.8046,-389.4578,1264.8533,-388.3304],[1265.3288,-388.9151,1265.3044,-389.4789,1265.3531,-388.3514],[1265.8284,-388.9361,1265.804,-389.4999,1265.8528,-388.3724],[1266.328,-388.9572,1266.3037,-389.5209,1266.3524,-388.3935],[1266.8278,-388.9782,1266.8034,-389.5419,1266.8522,-388.4145],[1267.3274,-388.9992,1267.303,-389.5629,1267.3517,-388.4355],[1267.8275,-389.0202,1267.803,-389.5839,1267.8519,-388.4565],[1268.3266,-389.0412,1268.3023,-389.6049,1268.351,-388.4775],[1268.8257,-389.0622,1268.8014,-389.6258,1268.8499,-388.4985],[1269.3259,-389.0832,1269.3015,-389.6469,1269.3503,-388.5195],[1269.8261,-389.1042,1269.8016,-389.6679,1269.8505,-388.5405],[1270.3246,-389.1252,1270.3004,-389.6888,1270.3489,-388.5615],[1270.8252,-389.1462,1270.8007,-389.7099,1270.8497,-388.5825],[1271.3242,-389.1672,1271.2998,-389.7309,1271.3486,-388.6035],[1271.8239,-389.1882,1271.7996,-389.7519,1271.8483,-388.6245],[1272.3234,-389.2092,1272.2991,-389.7729,1272.3478,-388.6455],[1272.8232,-389.2302,1272.7988,-389.7939,1272.8475,-388.6666],[1273.3227,-389.2512,1273.2984,-389.8149,1273.3471,-388.6876],[1273.8222,-389.2722,1273.7979,-389.8359,1273.8466,-388.7086],[1274.3218,-389.2932,1274.2975,-389.8569,1274.3462,-388.7296],[1274.8214,-389.3142,1274.7971,-389.8779,1274.8458,-388.7506],[1275.321,-389.3352,1275.2966,-389.8989,1275.3454,-388.7716],[1275.8207,-389.3562,1275.7963,-389.9199,1275.845,-388.7926],[1276.3205,-389.3772,1276.296,-389.9409,1276.3449,-388.8136],[1276.8192,-389.3982,1276.7949,-389.9618,1276.8435,-388.8346],[1277.3191,-389.4192,1277.2948,-389.9828,1277.3435,-388.8556],[1277.8188,-389.4402,1277.7944,-390.0038,1277.8431,-388.8766],[1278.3188,-389.4612,1278.2943,-390.0249,1278.3433,-388.8976],[1278.8178,-389.4822,1278.7934,-390.0458,1278.8421,-388.9186],[1279.3169,-389.5032,1279.2927,-390.0668,1279.3412,-388.9396],[1279.8174,-389.5242,1279.7929,-390.0878,1279.8419,-388.9606],[1280.3158,-389.5452,1280.2915,-390.1088,1280.34,-388.9816],[1280.8159,-389.5662,1280.7915,-390.1298,1280.8403,-389.0026],[1281.3155,-389.5872,1281.2911,-390.1508,1281.3399,-389.0236],[1281.8147,-389.6082,1281.7904,-390.1718,1281.8391,-389.0446],[1282.3149,-389.6292,1282.2904,-390.1928,1282.3394,-389.0657],[1282.8133,-389.6502,1282.789,-390.2138,1282.8376,-389.0866],[1283.3138,-389.6712,1283.2893,-390.2348,1283.3382,-389.1077],[1283.8128,-389.6922,1283.7885,-390.2558,1283.8372,-389.1286],[1284.3124,-389.7132,1284.288,-390.2768,1284.3367,-389.1496],[1284.8118,-389.7342,1284.7874,-390.2978,1284.8361,-389.1706],[1285.3113,-389.7552,1285.2869,-390.3188,1285.3357,-389.1916],[1285.8106,-389.7762,1285.7862,-390.3398,1285.8349,-389.2126],[1286.31,-389.7972,1286.2856,-390.3608,1286.3344,-389.2336],[1286.8092,-389.8182,1286.7849,-390.3817,1286.8335,-389.2546],[1287.3088,-389.8392,1287.2845,-390.4027,1287.3332,-389.2756],[1287.809,-389.8602,1287.7845,-390.4238,1287.8335,-389.2967],[1288.3073,-389.8812,1288.283,-390.4447,1288.3316,-389.3176],[1288.8072,-389.9022,1288.7828,-390.4657,1288.8315,-389.3386],[1289.3073,-389.9232,1289.2828,-390.4867,1289.3318,-389.3597],[1289.8055,-389.9441,1289.7812,-390.5077,1289.8298,-389.3806],[1290.3053,-389.9652,1290.2809,-390.5287,1290.3297,-389.4016],[1290.8055,-389.9862,1290.781,-390.5497,1290.83,-389.4227],[1291.3038,-390.0071,1291.2795,-390.5707,1291.328,-389.4436],[1291.8036,-390.0281,1291.7793,-390.5917,1291.828,-389.4646],[1292.3029,-390.0491,1292.2785,-390.6127,1292.3273,-389.4856],[1292.8024,-390.0701,1292.778,-390.6336,1292.8268,-389.5066],[1293.3018,-390.0911,1293.2775,-390.6546,1293.3262,-389.5276],[1293.8011,-390.1121,1293.7768,-390.6756,1293.8255,-389.5486],[1294.3004,-390.1331,1294.276,-390.6966,1294.3247,-389.5696],[1294.7999,-390.1541,1294.7755,-390.7176,1294.8243,-389.5906],[1295.2986,-390.1751,1295.2743,-390.7386,1295.3228,-389.6116],[1295.799,-390.1961,1295.7745,-390.7596,1295.8235,-389.6326],[1296.2977,-390.2171,1296.2733,-390.7806,1296.322,-389.6536],[1296.7971,-390.2381,1296.7727,-390.8016,1296.8215,-389.6746],[1297.296,-390.2591,1297.2718,-390.8225,1297.3203,-389.6956],[1297.7961,-390.2801,1297.7717,-390.8435,1297.8206,-389.7166],[1298.2944,-390.301,1298.2702,-390.8645,1298.3187,-389.7375],[1298.7949,-390.3221,1298.7704,-390.8855,1298.8194,-389.7586],[1299.2932,-390.343,1299.269,-390.9065,1299.3175,-389.7795],[1299.7933,-390.364,1299.7688,-390.9275,1299.8178,-389.8006],[1300.2916,-390.385,1300.2673,-390.9484,1300.3158,-389.8215],[1300.7915,-390.406,1300.7671,-390.9695,1300.8159,-389.8425],[1301.2907,-390.427,1301.2663,-390.9904,1301.315,-389.8635],[1301.79,-390.448,1301.7656,-391.0114,1301.8144,-389.8845],[1302.2886,-390.4689,1302.2644,-391.0324,1302.3129,-389.9055],[1302.7891,-390.49,1302.7647,-391.0534,1302.8136,-389.9265],[1303.2878,-390.5109,1303.2634,-391.0744,1303.3121,-389.9475],[1303.7863,-390.5319,1303.7621,-391.0953,1303.8106,-389.9685],[1304.2868,-390.5529,1304.2623,-391.1164,1304.3113,-389.9895],[1304.785,-390.5739,1304.7607,-391.1373,1304.8093,-390.0105],[1305.2844,-390.5949,1305.2601,-391.1583,1305.3088,-390.0315],[1305.784,-390.6159,1305.7596,-391.1793,1305.8083,-390.0525],[1306.283,-390.6369,1306.2586,-391.2003,1306.3074,-390.0734],[1306.7816,-390.6578,1306.7573,-391.2212,1306.8059,-390.0944],[1307.2821,-390.6789,1307.2576,-391.2423,1307.3065,-390.1155],[1307.7807,-390.6998,1307.7563,-391.2632,1307.8051,-390.1364],[1308.2793,-390.7208,1308.255,-391.2842,1308.3035,-390.1574],[1308.779,-390.7418,1308.7546,-391.3052,1308.8034,-390.1784],[1309.2786,-390.7628,1309.2542,-391.3262,1309.3031,-390.1994],[1309.7769,-390.7837,1309.7526,-391.3471,1309.8012,-390.2203],[1310.2759,-390.8047,1310.2516,-391.3681,1310.3001,-390.2413],[1310.7764,-390.8258,1310.7519,-391.3891,1310.8009,-390.2624],[1311.2742,-390.8467,1311.2499,-391.4101,1311.2984,-390.2833],[1311.7747,-390.8677,1311.7502,-391.4311,1311.7992,-390.3044],[1312.2725,-390.8887,1312.2482,-391.452,1312.2967,-390.3253],[1312.7728,-390.9097,1312.7484,-391.4731,1312.7973,-390.3463],[1313.2708,-390.9306,1313.2465,-391.494,1313.295,-390.3673],[1313.7707,-390.9516,1313.7464,-391.515,1313.7951,-390.3883],[1314.2694,-390.9726,1314.245,-391.536,1314.2938,-390.4093],[1314.7682,-390.9936,1314.744,-391.5569,1314.7925,-390.4302],[1315.2684,-391.0146,1315.2439,-391.578,1315.2929,-390.4513],[1315.7666,-391.0356,1315.7423,-391.5989,1315.7909,-390.4722],[1316.266,-391.0565,1316.2416,-391.6199,1316.2904,-390.4932],[1316.7653,-391.0775,1316.7409,-391.6409,1316.7897,-390.5142],[1317.2638,-391.0985,1317.2395,-391.6618,1317.2881,-390.5352],[1317.7638,-391.1195,1317.7393,-391.6828,1317.7883,-390.5562],[1318.2625,-391.1405,1318.2381,-391.7038,1318.2869,-390.5771],[1318.761,-391.1614,1318.7367,-391.7248,1318.7853,-390.5981],[1319.2607,-391.1824,1319.2364,-391.7458,1319.2851,-390.6191],[1319.7597,-391.2034,1319.7354,-391.7667,1319.7841,-390.6401],[1320.2589,-391.2244,1320.2345,-391.7877,1320.2833,-390.6611],[1320.7573,-391.2454,1320.733,-391.8087,1320.7815,-390.682],[1321.2569,-391.2664,1321.2325,-391.8297,1321.2813,-390.7031],[1321.7567,-391.2874,1321.7322,-391.8507,1321.7812,-390.7241],[1322.2544,-391.3083,1322.2301,-391.8716,1322.2786,-390.745],[1322.7541,-391.3293,1322.7297,-391.8926,1322.7785,-390.766],[1323.2527,-391.3503,1323.2284,-391.9136,1323.277,-390.787],[1323.7528,-391.3713,1323.7284,-391.9346,1323.7773,-390.808],[1324.2506,-391.3922,1324.2264,-391.9555,1324.2749,-390.8289],[1324.7504,-391.4132,1324.726,-391.9765,1324.7748,-390.8499],[1325.2493,-391.4342,1325.2249,-391.9975,1325.2737,-390.8709],[1325.7487,-391.4552,1325.7243,-392.0185,1325.7731,-390.8919],[1326.2468,-391.4761,1326.2225,-392.0394,1326.2711,-390.9129],[1326.7465,-391.4971,1326.7221,-392.0604,1326.7709,-390.9339],[1327.2457,-391.5181,1327.2213,-392.0814,1327.27,-390.9549],[1327.7446,-391.5391,1327.7202,-392.1024,1327.7689,-390.9758],[1328.2435,-391.5601,1328.2191,-392.1233,1328.2679,-390.9968],[1328.7428,-391.5811,1328.7184,-392.1443,1328.7671,-391.0178],[1329.2411,-391.602,1329.2169,-392.1653,1329.2654,-391.0388],[1329.7407,-391.623,1329.7163,-392.1863,1329.7651,-391.0598],[1330.2398,-391.644,1330.2154,-392.2073,1330.2642,-391.0808],[1330.738,-391.665,1330.7137,-392.2282,1330.7623,-391.1017],[1331.2377,-391.686,1331.2134,-392.2492,1331.2621,-391.1227],[1331.7368,-391.7069,1331.7124,-392.2702,1331.7611,-391.1437],[1332.2364,-391.7279,1332.2119,-392.2912,1332.2609,-391.1647],[1332.7343,-391.7493,1332.71,-392.313,1332.7585,-391.1856],[1333.2336,-391.7726,1333.2092,-392.3371,1333.2581,-391.208],[1333.7325,-391.7966,1333.708,-392.3613,1333.7569,-391.2319],[1334.2318,-391.8207,1334.2073,-392.3854,1334.2562,-391.2559],[1334.7299,-391.8446,1334.7055,-392.4096,1334.7542,-391.2797],[1335.2292,-391.8687,1335.2048,-392.4337,1335.2537,-391.3037],[1335.7284,-391.8928,1335.704,-392.4579,1335.7529,-391.3276],[1336.227,-391.9168,1336.2025,-392.482,1336.2515,-391.3516],[1336.7255,-391.9408,1336.7011,-392.5061,1336.7498,-391.3755],[1337.2248,-391.9648,1337.2003,-392.5303,1337.2493,-391.3994],[1337.7245,-391.9889,1337.6999,-392.5544,1337.7491,-391.4234],[1338.2222,-392.0129,1338.1979,-392.5785,1338.2466,-391.4472],[1338.7215,-392.0369,1338.6971,-392.6027,1338.746,-391.4712],[1339.2205,-392.061,1339.196,-392.6268,1339.245,-391.4951],[1339.7194,-392.085,1339.6949,-392.651,1339.7439,-391.519],[1340.2183,-392.109,1340.1938,-392.6751,1340.2428,-391.543],[1340.7166,-392.133,1340.6922,-392.6992,1340.741,-391.5669],[1341.2163,-392.1571,1341.1918,-392.7234,1341.2408,-391.5908],[1341.7146,-392.1811,1341.6902,-392.7475,1341.739,-391.6147],[1342.2146,-392.2052,1342.19,-392.7717,1342.2392,-391.6387],[1342.7125,-392.2292,1342.6881,-392.7958,1342.7369,-391.6626],[1343.2118,-392.2532,1343.1872,-392.82,1343.2363,-391.6865],[1343.7109,-392.2773,1343.6864,-392.8441,1343.7355,-391.7105],[1344.2095,-392.3013,1344.185,-392.8682,1344.2341,-391.7344],[1344.7088,-392.3254,1344.6843,-392.8924,1344.7334,-391.7583],[1345.2077,-392.3494,1345.1831,-392.9165,1345.2322,-391.7822],[1345.7061,-392.3734,1345.6817,-392.9407,1345.7305,-391.8061],[1346.2061,-392.3975,1346.1814,-392.9648,1346.2307,-391.8301],[1346.704,-392.4215,1346.6795,-392.9889,1346.7284,-391.854],[1347.203,-392.4455,1347.1786,-393.0131,1347.2275,-391.8779],[1347.7031,-392.4696,1347.6785,-393.0373,1347.7278,-391.9019],[1348.201,-392.4936,1348.1765,-393.0614,1348.2254,-391.9258],[1348.7011,-392.5177,1348.6764,-393.0856,1348.7258,-391.9498],[1349.1994,-392.5417,1349.1748,-393.1097,1349.224,-391.9737],[1349.6985,-392.5657,1349.6739,-393.1338,1349.7231,-391.9976],[1350.197,-392.5897,1350.1725,-393.158,1350.2215,-392.0215],[1350.6965,-392.6138,1350.6719,-393.1821,1350.7211,-392.0455],[1351.1955,-392.6378,1351.171,-393.2063,1351.2201,-392.0694],[1351.6948,-392.6619,1351.6702,-393.2304,1351.7194,-392.0933],[1352.1937,-392.6859,1352.169,-393.2546,1352.2183,-392.1173],[1352.6927,-392.71,1352.6681,-393.2787,1352.7173,-392.1412],[1353.1914,-392.734,1353.1669,-393.3029,1353.2159,-392.1651],[1353.6909,-392.758,1353.6663,-393.327,1353.7155,-392.1891],[1354.1901,-392.7821,1354.1654,-393.3512,1354.2147,-392.213],[1354.6891,-392.8061,1354.6645,-393.3753,1354.7137,-392.2369],[1355.1883,-392.8302,1355.1637,-393.3995,1355.2129,-392.2609],[1355.6872,-392.8542,1355.6626,-393.4236,1355.7119,-392.2848],[1356.1865,-392.8783,1356.1619,-393.4478,1356.2111,-392.3087],[1356.6857,-392.9023,1356.6611,-393.4719,1356.7103,-392.3327],[1357.1848,-392.9263,1357.1601,-393.4961,1357.2094,-392.3566]]
 for(let j=1;j<separation.length;j++){
  const a=separation[j-1],b=separation[j]
  const v=(p,i,h)=>[p[i],h,p[i+1]]
  quad(solid,[v(a,2,.119),v(b,2,.119),v(b,4,.119),v(a,4,.119)],0x555454)
  for(let i of [2,4])quad(solid,[v(a,i,.119),v(b,i,.119),v(b,i,-.023),v(a,i,-.023)],0x676660)
  for(let h of [.259,1.085])beam(a,b,h,.041,.043,0x686665)
  for(let k=0;k<4;k++){
   const f=k*.25,x=a[0]+f*(b[0]-a[0]),z=a[1]+f*(b[1]-a[1])
   const post=(j%4===0&&k===0)
   beam([x-.012,z],[x+.012,z],post?.61:.669,post?.973:.837,post?.055:.024,0x545354)
  }
 }
 for(let [a,b,l] of [[1618,1644,-5.39]]){
  for(let j=a;j<b;j+=1.92){
   let t=Math.min(b,j+1.92)
   if(t<=j)continue
   bar(j,l,.008,1.115,.058,0x595b61)
   for(let h of [.26,1.085])line(j,t,l,h,.041,.043,0x646260)
   for(let k=j+.13;k<t;k+=.136)bar(k,l,.26,1.085,.022,0x47444b)
  }
 }
 const arrow=paint(320,512,c=>{
   c.fillStyle='#fff';c.beginPath();c.moveTo(134,509);c.lineTo(134,152);c.lineTo(59,206);c.lineTo(161,10);c.lineTo(262,206);c.lineTo(186,152);c.lineTo(186,509);c.fill()
 })
 for(const [a,b] of [...map.paintArrows,...terrain.arrows]){
  let dx=b[0]-a[0],dz=b[1]-a[1],r=.63/Math.hypot(dx,dz)
  const offset=(p,k)=>[p[0]+k*dz*r,.026,p[1]-k*dx*r]
  quad(arrow,[offset(a,1),offset(a,-1),offset(b,-1),offset(b,1)],0xc5bbac)
 }
 for(let pair of terrain.zebraPaterson)marking(...pair,.45,0xdcb251)
 // The SOGO crossing stays clear of centre paint.
 for(let pair of terrain.whiteLanes)marking(...pair,.106,0xdad1c3)
 for(let pair of terrain.stopLines)marking(...pair,.263,0xdad1c3)
 const label=paint(512,1700,c=>{
  c.textAlign='center';c.fillStyle='#f9f6ec';c.font='bold 285px Helvetica';c.fillText('BUS',256,288,471);c.fillText('STOP',256,614,471)
  c.font='bold 316px PingFang HK';[...'巴士站'].forEach((l,i)=>c.fillText(l,256,996+i*347,415))
 })
 for(let [a,b,l,dir] of [[1020.29,1036,-10.72,1],[1020.29,1038,10.23,-1],[1156,1222,-10.13,1],[1175,1220,9.696,-1],[1376,1449,-8.36,1],[1369,1394,10.32,-1],[1506,1583,8.28,-1],[1517,1575,-10.32,1],[1620,1633,-10.32,1]]){
  for(let s=a;s<b-6;s+=7.34)quad(label,[[s,l-.831],[s,l+.831],[s+6.67,l+.831],[s+6.67,l-.831]].map(([u,v])=>top(path(u,v,west),.02)),0xa9a597,dir>0?null:[[1,1],[0,1],[0,0],[1,0]])
  for(let s=a;s<b;s+=1.68)strip(s,s+.87,l+1.31*dir,l+1.423*dir,.01,0xb1a997,solid,west)
 }
 // Transverse support anchors from ray hits against the final facades at 5.8 m.
 const narrowPlates=[1139, 1161, 1186, 1209, 1229.22, 1255, 1344.22, 1554, 1577, 1600]
 for(const [s,left,right,opposite] of [[1139, 15.1617, -15.07918, -2.47347], [1161, 14.79537, -16.27355, -2.59028], [1186, 11.80869, -15.95666, -2.67275], [1209, 12.17754, -15.91327, -2.68684], [1229.22, 14.09656, -13.43549, -2.63932], [1255, 17.97144, -16.42019, -2.48749], [1282.82, 14.45279, -4.38041, -2.55282], [1301, 14.49751, -13.92924, -2.52725], [1316, 14.42592, -14.56227, -2.57618], [1344.22, 14.50273, -17.17849, -2.51094], [1370, 15.0843, -11.97861, -2.25949], [1393.05, 15.24389, -14.53446, -2.03807], [1416, 16.9747, -13.94851, -1.92809], [1439, 14.8208, -14.17389, -2.03071], [1456, 19.82551, -14.65087, -2.30481], [1484.62, 13.89175, -21.51126, -2.68717], [1508, 14.30352, -34.88258, -2.59724], [1529.49, 14.10424, -17.78248, -2.52814], [1554, 14.64668, -16.07288, -2.58845], [1577, 14.07389, -16.11422, -2.68014], [1600, 14.34731, -23.91977, -2.69299], [1623, 14.42731, -16.38935, -2.71625], [1646, 10.974, -20.09507, -2.87745], [1676.78, 11.37192, -16.03114, -2.7507], [1692, 14.17335, -14.15088, -2.41414]]){
  const small=narrowPlates.includes(s),mid=s===1393.05
  const plateHeight=small?.106:mid?.186:.243,plateWidth=small?.116:mid?.156:.198
  let a=path(s,left,west),b=path(s,right,west)
  beam(a,b,5.8,.026,.023,0x202427)
  for(let point of [a,b]){
    const [X,Z]=path(s,0,west)
    const len=Math.hypot(X-point[0],Z-point[1])
    const inside=u=>[point[0]+u*(X-point[0])/len,point[1]+u*(Z-point[1])/len]
    beam(inside(.01),inside(.32),5.80,plateHeight,plateWidth,0x4a4642)
    beam(inside(.31),inside(.514),5.80,.081,.074,0x171719)
    for(let k of [.48,.61,.74])beam(inside(k),inside(k+.052),5.8,.105,.095,0x353333)
  }
  for(const [guess,tr] of [[0,railW],[opposite,railE]]){
   const A=path(s,0,west),Q=path(s,1,west),nx=Q[0]-A[0],nz=Q[1]-A[1]
   let k=guess,near=1e6
   for(let j=s-8;j<s+8;j+=.10){
    const p=path(j,0,tr),dx=p[0]-A[0],dz=p[1]-A[1],e=Math.abs(dx*nz-dz*nx)
    if(e<near){near=e;k=dx*nx+dz*nz}
   }
   bar(s,k,5.595,5.863,.044,0x251f1b)
   line(s-.2,s+.2,k,5.72,.05,.073,0x291b19)
   beam(path(s-1.35,k,west),path(s,k+.995,west),5.71,.017,.018,0x302c2a)
  }
 }
 // The four corner signals and foreground poles are estimated from 10D and the bridge views.
 for(const [s,l] of [[1276.58,-13.63],[1261.81,-12.4],[1280,12.25]]){
  const pos=(u,h)=>{const [x,z]=path(u,l,west);return new T.Vector3(x,h,z)}
  const forward=pos(s+.12,0).sub(pos(s-.12,0)).normalize()
  for(let [a,b,radius,col] of [[.14,4.26,.055,0x6b6b67],[.15,.96,.093,0x414341]]){
    let pole=new T.Mesh(new T.CylinderGeometry(radius,radius,b-a,12),new T.MeshStandardMaterial({color:col,roughness:.68,metalness:.35}))
    pole.position.copy(pos(s,(a+b)*.5));world.add(pole)
  }
  signalHead(T,world,pos(s,3.303).addScaledVector(forward,.235),forward)
  bulb(s+.418,l,2.992,.68,0x5bddb3)
 }
 for(let [s,l] of [[1085,12.93],...sources]){
  let t=Math.sign(l),k=l-t*2.2
  bar(s,l,.112,8.07,.117,0x66635d);bar(s,l,.026,1.32,.19,0x434242)
  bar(s,l,.142,.233,.354,0x4f5050);bar(s,l,.209,.39,.264,0x353436)
  bar(s,l,.374,.412,.301,0x5d5c5c)
  beam(path(s,l,west),path(s,k,west),8.034,.075,.081,0x646368)
  beam(path(s,k-.399,west),path(s,k+.399,west),7.98,.163,.29,0xffdda5)
  pool(s,k,.037,8,13,0x76572b);bulb(s,k,7.871,2.88,0xffd37b)
 }
 // TD signal points with footprint inside the modeled pavement. Preserve the old road-facing indication.
 const poleBody=new T.MeshStandardMaterial({color:0x6c7070,metalness:.41,roughness:.59})
 for(const [s,x,z] of [[1103.44,1029.436,-322.910],[1248.45,1161.305,-375.273],[1269.08,1171.647,-382.720],[1262.2,1186.636,-357.486]]){
   const foot=new T.Vector3(x,0,z),[a,b]=path(s+.1,0,west),[c,d]=path(s-.1,0,west),axis=new T.Vector3(a-c,0,b-d).normalize()
   for(const [r,y,h] of [[.053,.136,4.269],[.091,.154,.875]]){
    const mast=new T.Mesh(new T.CylinderGeometry(r,r,h-y,12),poleBody)
    mast.position.copy(foot).setY(.5*(h+y));world.add(mast)
   }
   signalHead(T,world,foot.clone().setY(3.315).addScaledVector(axis,.235),axis)
 }
 for(const offset of [-.144,.144]){
  for(let [u,v,l]of [[1019.7,1089,-4.89],[1018.96,1082,2.02]])strip(u,v,l+offset-.052,l+offset+.052,.019,0xb7b5a3,solid,west)
 }
 for(let [l,v]of [[-8.55,1089],[5.65,1082]])for(let s=1020.5;s<v;s+=6.15)strip(s,s+1.6,l-.053,l+.053,.019,0xbbb4a4,solid,west)
 // Canalside junctions and curb lane markings, in metres along the westbound main line.
 const gates=[ [1094.5,1100.9,-11.81,.2,13],[1251.5,1257.31,-11.4,.53,12],[1251.5,1257.31,4.42,10.44,6],[1266.3,1272.8,10.47,17.34,7] ]
 for(const [a,b,l,h,n] of gates)for(let i=0;i<n;i++){
  const u=l+(i+.5)*(h-l)/n
  marking(path(a,u,west),path(b,u,west),.42,0xe1b73a)
 }
 trace(map.canalBox,0xd3a439,.118)
 function lane(a,b,l,step,len,width=.112,col=0xc5c1b5){
  for(let s=a;s<b;s+=step)strip(s,Math.min(s+len,b),l-width/2,l+width/2,.021,col,solid,west)
 }
 for(let l of [-4.11,-4.301]){
  lane(1139,1239,l,121,121,.082)
  lane(1261,1277,l,23,23,.082)
 }
 lane(1136.67,1239,-7.47,3.1,1.563)
 lane(1148.12,1239,7.6,121,121,.104)
 lane(1152.4,1238,5.463,3.6,1.41,.083,0x9b9b96)
 for(let l of [-1.321,-1.128])lane(1136.4,1238.9,l,105,105,.087,0xaaa48e)
 const crossMark=(s,u,v,thickness)=>marking(path(s,u,west),path(s,v,west),thickness,0xd1cab2)
 crossMark(1249.82,-12,-.1,.242);crossMark(1259.38,2.13,11.77,.27)
 crossMark(1101.94,-1.5,11.33,.223)
 for(let i=0;i<9;i++)crossMark(1240.24+i*1.038,2.079,2.816,.108)
 
 for(const [s,l,dir] of [[1245,-5.918,1],[1244,-8.314,1],[1244.62,5.56,-1],[1244.37,9.47,-1],[1133,5.66,-1],[1132,9.57,-1],[1074,-6.084,1],[1074,-9.62,1]]){
  quad(arrow,[[s-dir*1.67,l-.578],[s-dir*1.67,l+.578],[s+dir*1.67,l+.578],[s+dir*1.67,l-.578]].map(([a,b])=>top(path(a,b,west),.026)),0xd1cbbc)
 }
 // Heavy deck and rail shadows are estimated from the model footprint.
 const black=glow.clone();black.blending=T.NormalBlending;black.opacity=.80
 const shadowAt=(s,l,w,h)=>quad(black,[[s-h,l-w],[s+h,l-w],[s+h,l+w],[s-h,l+w]].map(q=>top(path(q[0],q[1],west),.166)),0x0c090a)
 for(const [a,b,l] of [[1161,1170,12.48],[1206,1212,11.894],[1215,1226,12.01],[1232,1241,12.23],[1251,1260,12.22],[1226,1248,-12.64],[1259,1262,-12.62]]){
  for(let s=a;s<b;s+=1.837){
   const t=Math.min(b,s+1.837)
   bar(s,l,.147,1.227,.063,0x646463)
   for(let h of [.268,.849,1.186])line(s,t,l,h,.031,.038,0x878580)
   for(let x=s+.14;x<t;x+=.154)bar(x,l,.266,1.185,.015,0x66635b)
   shadowAt(s,l,.55,1.5)
  }
  bar(b,l,.146,1.22,.066,0x6f6b69)
 }
 for(let [s,l] of [[1104.2,-7.46],[1110.26,-8.46],[1118,-8.785],[1123,-6.75],[1116,6.81],[1106,7.51],[1113,1.54]]){
  const y=5.856
  beam(path(s-.73,l,west),path(s+.73,l,west),y+.111,.183,.388,0x3c3935)
  beam(path(s-.665,l,west),path(s+.665,l,west),y,.068,.298,0xffdda4)
  bar(s,l,y+.095,6.858,.056,0x393632)
  bulb(s,l,y-.07,2.51,0xffcc8d)
  pool(s,l,.042,6.5,7.8,0x88542d)
 }
 // H030. Interpolate bars across two separate mapped carriageway polygons.
 for(const [first,second,n] of [
  [[[1389.517,-407.035],[1408.263,-403.172]],[[1379.48,-394.622],[1397.278,-391.522]],15],
  [[[1378.604,-393.437],[1396.68,-390.891]],[[1374.162,-387.468],[1392.661,-386.539]],6]
 ]){
  for(let i=0;i<n;i++){
   const mix=(q,r,t)=>q.map((x,j)=>x+(r[j]-x)*t)
   let endpoints=first.map((q,k)=>mix(q,second[k],(i+.5)/n))
   marking(...endpoints,.426,0xf4be43)
  }
 }
 // Standing and boarding markings visible in the 2024 side views.
 for(const [s,l] of [[1504,10.78],[1515.18,10.82],[1399.3,12.58]]){
   for(const k of [-.66,.66])line(s-1.06,s+1.06,l+k,.165,.005,.054,0xd8b345)
   for(const k of [-1,1])beam(path(s+k,l-.66,west),path(s+k,l+.66,west),.165,.005,.054,0xd8b345)
   for(let i=0;i<6;i++)line(s+1+i*.74,s+1.37+i*.74,l-.66,.165,.005,.056,0xd8b345)
 }
 // Bus-bay and pedestrian-edge railing. Do not obstruct boarding positions or crossings.
 const rails=[
 [1535,1545,10.41],[1555,1560,10.44],[1579,1586,10.41],
 [1510,1517,-11.99],[1531,1544,-11.98],[1567,1587,-11.96],
 [1368,1391,-10.47],[1424,1438,-10.25],[1544,1552,-11.92]
 ]
 for(let [start,stop,l] of rails){
  for(let s=start;s<stop;s+=1.86){
   const b=Math.min(stop,s+1.85)
   for(const h of [.25,1.19])line(s,b,l,h,.049,.047,0x494d51)
   bar(s,l,.152,1.227,.071,0x454748)
   for(let a=s+.105;a<b;a+=.106)bar(a,l,.26,1.16,.021,0x484849)
  }
 }
 // East Point / SOGO, TD points 1105905 and 1105756. Leave the other corners unchanged.
 {
  const base=new T.Vector3(1386.441648,0,-408.371678)
  const [a,b]=path(1475.15,0,west),[c,d]=path(1474.85,0,west)
  const axis=new T.Vector3(a-c,0,b-d).normalize()
  for(const [r,lo,hi,mat] of [[.057,.145,4.281,poleBody],[.095,.156,.872,poleBody],[.14,.152,.221,poleBody],[.079,4.252,4.296,poleBody]]){
   const post=new T.Mesh(new T.CylinderGeometry(r,r,hi-lo,16),mat)
   post.position.copy(base).setY((lo+hi)*.5);world.add(post)
  }
  signalHead(T,world,base.clone().setY(3.321).addScaledVector(axis,.235),axis)
  // Perpendicular two-aspect pedestrian head, as seen on the May 2026 East Point photograph.
  const crossing=new T.Group();crossing.name='East Point · crossing head'
  crossing.position.copy(base).setY(3.219)
  crossing.rotation.y=Math.atan2(-axis.z,axis.x)
  world.add(crossing)
  const shell=new T.MeshStandardMaterial({color:0x202225,roughness:.77,side:T.DoubleSide})
  const mount=(geometry,mat,x,y,z)=>{
   const part=new T.Mesh(geometry,mat);part.position.set(x,y,z);crossing.add(part)
  }
  const rect=new T.Shape()
  rect.moveTo(-.132,-.35);rect.lineTo(.132,-.35);rect.quadraticCurveTo(.166,-.35,.166,-.309)
  rect.lineTo(.166,.309);rect.quadraticCurveTo(.166,.35,.132,.35);rect.lineTo(-.132,.35)
  rect.quadraticCurveTo(-.166,.35,-.166,.309);rect.lineTo(-.166,-.309);rect.quadraticCurveTo(-.166,-.35,-.132,-.35)
  mount(new T.ExtrudeGeometry(rect,{depth:.154,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:3}),shell,0,0,.206)
  for(const s of [-1,1]){
   mount(new T.CylinderGeometry(.021,.022,.28,10).rotateX(Math.PI/2),poleBody,0,.333*s,.151)
   const y=.162*s
   mount(new T.CylinderGeometry(.132,.135,.031,24).rotateX(Math.PI/2),shell,0,y,.378)
   mount(new T.CylinderGeometry(.137,.134,.153,20,1,true,-1.83,3.66).rotateX(-Math.PI/2),shell,0,y,.458)
   const face=paint(128,128,g=>{
    const stop=s>0
    g.fillStyle=stop?'#4b1916':'#122824';g.fillRect(0,0,128,128)
    g.fillStyle=g.strokeStyle=stop?'#ff6352':'#1d4037'
    g.lineWidth=stop?10:12;g.lineCap='round';g.lineJoin='round'
    g.beginPath();g.arc(stop?64:68,23,10,0,Math.PI*2);g.fill()
    g.beginPath()
    if(stop){
     g.fillRect(52,37,24,31)
     g.moveTo(43,65);g.lineTo(43,43);g.lineTo(52,39);g.lineTo(76,39);g.lineTo(85,43);g.lineTo(85,65)
     for(const x of [56,72]){g.moveTo(x,65);g.lineTo(x,103)}
    }else{
     g.moveTo(65,43);g.lineTo(60,69);g.moveTo(40,64);g.lineTo(64,43);g.lineTo(85,62)
     g.moveTo(41,99);g.lineTo(60,69);g.lineTo(84,99)
    }
    g.stroke()
   })
   face.vertexColors=false
   face.vertexColors=false
   face.vertexColors=false
   mount(new T.CircleGeometry(.116,24),face,0,y,.397)
  }
 }
 for(const [s,l] of [[1592,-12.1],[1612,8.6],[1489,8.6]]){
  bar(s,l,.15,4.533,.094,0x646468)
  bar(s,l,.15,.94,.158,0x424548)
  bar(s,l,2.79,4.325,.42,0x1e2021)
  for(let i=0;i<3;i++)bar(s+.243,l,2.97+i*.432,3.216+i*.432,.211,i===0?0x9ae8c2:0x352322)
  bulb(s+.32,l,3.07,.98,0x62ffc1)
 }
 luminaires()
 for(let [m,d] of batches){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('color',new T.Float32BufferAttribute(d.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(d.u,2));g.setIndex(d.i)
  group.add(new T.Mesh(g,m))
 }
 return Promise.all([field,materials]).then(([tex])=>{tex.flipY=false;tex.anisotropy=4;irradiance=tex})
}
