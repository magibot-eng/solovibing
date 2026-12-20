import {loadFinish} from './micro.js'
import {east as railE,west as railW} from './railfit.js'
import {applySurface} from './surface.js'
import {beyond} from './sunset.js'
import {corridor} from './approach.js'
const profiles=[[[0,-2.494,3.931,3.978,0],[2,-3.507,5.656,3.986,0.008],[4,-4.52,7.38,3.995,0.017],[6,-5.531,9.105,4.003,0.025],[8,-6.543,10.831,4.011,0.033],[10,-7.555,12.556,4.02,0.042],[12,-8.566,14.281,4.028,0.05],[14,-9.578,16.006,4.037,0.059],[16,-10.59,17.732,4.045,0.067],[18,-11.601,19.457,4.054,0.076],[20,-12.613,21.182,4.062,0.084],[22,-13.625,22.908,4.071,0.093],[24,-14.636,24.633,4.079,0.101],[26,-15.648,26.358,4.088,0.11],[28,-16.66,28.083,4.096,0.118],[30,-17.671,29.809,4.105,0.127],[32,-18.683,31.534,4.113,0.135],[34,-19.695,33.259,4.121,0.143],[36,-20.706,34.984,4.13,0.152],[38,-21.718,36.71,4.138,0.16],[40,-22.73,38.435,4.141,0.163],[42,-23.741,40.16,4.133,0.155],[44,-24.753,41.885,4.128,0.15],[46,-25.765,43.611,4.126,0.148],[48,-26.776,45.336,4.154,0.176],[50,-27.788,47.061,4.188,0.21],[52,-28.795,48.789,4.222,0.244],[54,-29.799,50.519,4.241,0.263],[56,-30.803,52.249,4.255,0.277],[58,-31.807,53.979,4.261,0.283],[60,-32.81,55.708,4.265,0.287],[62,-33.814,57.438,4.27,0.292],[64,-34.818,59.168,4.276,0.298],[66,-35.822,60.898,4.286,0.308],[68,-36.826,62.628,4.316,0.338],[70,-37.83,64.358,4.368,0.39],[72,-38.834,66.087,4.467,0.489],[74,-39.837,67.817,4.551,0.573],[76,-40.841,69.547,4.619,0.641],[78,-41.845,71.277,4.645,0.667],[80,-42.849,73.006,4.671,0.693],[82,-43.856,74.735,4.697,0.719],[84,-44.862,76.463,4.724,0.746],[86,-45.868,78.192,4.756,0.778],[88,-46.874,79.92,4.795,0.817],[90,-47.88,81.649,4.833,0.855],[92,-48.886,83.377,4.875,0.897],[94,-49.893,85.106,4.931,0.953],[96,-50.899,86.834,5.001,1.023],[98,-51.905,88.563,5.072,1.094],[100,-52.911,90.291,5.142,1.164],[102,-53.918,92.019,5.212,1.234],[103.92,-54.884,93.679,5.28,1.302]],[[0,45.995,20.598,4.045,0],[2,46.207,22.585,4.055,0.01],[4,46.123,24.584,4.064,0.019],[6,45.582,26.507,4.074,0.029],[8,44.658,28.272,4.082,0.037],[10,43.663,30.007,4.091,0.046],[12,42.669,31.742,4.099,0.054],[14,41.674,33.477,4.108,0.063],[16,40.679,35.212,4.116,0.071],[18,39.684,36.947,4.124,0.079],[20,38.69,38.682,4.133,0.088],[22,37.695,40.417,4.141,0.096],[24,36.7,42.152,4.15,0.105],[26,35.705,43.887,4.158,0.113],[28,34.71,45.622,4.167,0.122],[30,33.716,47.357,4.175,0.13],[32,32.721,49.092,4.184,0.139],[34,31.71,50.818,4.196,0.151],[36,30.694,52.541,4.209,0.164],[38,29.678,54.263,4.222,0.177],[40,28.661,55.986,4.235,0.19],[42,27.645,57.708,4.246,0.201],[44,26.629,59.431,4.255,0.21],[46,25.612,61.153,4.262,0.217],[48,24.596,62.876,4.267,0.222],[50,23.58,64.599,4.271,0.226],[52,22.563,66.321,4.276,0.231],[54,21.547,68.044,4.281,0.236],[56,20.531,69.766,4.285,0.24],[58,19.515,71.489,4.29,0.245],[60,18.498,73.211,4.294,0.249],[62,17.482,74.934,4.298,0.253],[64,16.466,76.656,4.303,0.258],[66,15.449,78.379,4.307,0.262],[68,14.433,80.101,4.312,0.267],[70,13.417,81.824,4.316,0.271],[72,12.4,83.546,4.321,0.276],[74,11.384,85.269,4.325,0.28],[76,10.368,86.991,4.329,0.284],[78,9.352,88.714,4.361,0.316],[80,8.335,90.437,4.413,0.368],[82,7.313,92.156,4.466,0.421],[84,6.291,93.875,4.558,0.513],[86,5.268,95.594,4.679,0.634],[88,4.246,97.312,4.801,0.756],[90,3.224,99.031,4.92,0.875],[92,2.201,100.75,5.01,0.965],[94,1.179,102.469,5.099,1.054],[96,0.156,104.188,5.162,1.117],[98,-0.866,105.907,5.223,1.178],[100,-1.888,107.626,5.285,1.24],[102,-2.911,109.345,5.323,1.278],[104,-3.933,111.064,5.344,1.299],[106,-4.956,112.783,5.365,1.32],[108,-5.978,114.502,5.386,1.341],[110,-7.016,116.211,5.413,1.368],[112,-8.061,117.916,5.439,1.394],[114,-9.107,119.621,5.465,1.42],[116,-10.153,121.326,5.491,1.446],[117.76,-11.073,122.826,5.513,1.468]],[[0,79.212,17.698,4.043,0],[2,79.439,19.685,4.051,0.008],[4,79.666,21.672,4.058,0.015],[6,79.791,23.665,4.065,0.022],[8,79.767,25.664,4.072,0.029],[10,79.741,27.664,4.079,0.036],[12,79.692,29.659,4.086,0.043],[14,78.874,31.484,4.092,0.049],[16,78.056,33.309,4.099,0.056],[18,77.237,35.134,4.107,0.064],[20,76.419,36.959,4.116,0.073],[22,75.6,38.783,4.124,0.081],[24,74.781,40.608,4.133,0.09],[26,73.963,42.433,4.142,0.099],[28,73.144,44.258,4.151,0.108],[30,72.326,46.082,4.16,0.117],[32,71.507,47.907,4.169,0.126],[34,70.688,49.732,4.178,0.135],[36,69.87,51.557,4.187,0.144],[38,69.051,53.382,4.195,0.152],[40,68.232,55.206,4.204,0.161],[42,67.414,57.031,4.213,0.17],[44,66.595,58.856,4.223,0.18],[46,65.777,60.681,4.234,0.191],[48,64.958,62.506,4.245,0.202],[50,64.139,64.33,4.256,0.213],[52,63.321,66.155,4.263,0.22],[54,62.502,67.98,4.269,0.226],[56,61.683,69.805,4.274,0.231],[58,60.865,71.629,4.279,0.236],[60,60.046,73.454,4.283,0.24],[62,59.228,75.279,4.288,0.245],[64,58.409,77.104,4.293,0.25],[66,57.59,78.929,4.298,0.255],[68,56.772,80.753,4.302,0.259],[70,55.953,82.578,4.307,0.264],[72,55.134,84.403,4.311,0.268],[74,54.316,86.228,4.316,0.273],[76,53.497,88.053,4.321,0.278],[78,52.679,89.877,4.325,0.282],[80,51.848,91.697,4.33,0.287],[82,50.99,93.503,4.334,0.291],[84,50.132,95.31,4.339,0.296],[86,49.274,97.116,4.343,0.3],[88,48.415,98.923,4.348,0.305],[90,47.557,100.729,4.352,0.309],[92,46.699,102.536,4.352,0.309],[94,45.841,104.342,4.347,0.304],[96,44.983,106.149,4.349,0.306],[98,44.125,107.955,4.351,0.308],[100,43.266,109.762,4.376,0.333],[102,42.408,111.569,4.402,0.359],[104,41.55,113.375,4.48,0.437],[106,40.692,115.182,4.606,0.563],[108,39.834,116.988,4.737,0.694],[110,38.976,118.795,4.867,0.824],[112,38.117,120.601,5.015,0.972],[114,37.259,122.408,5.171,1.128],[116,36.401,124.214,5.335,1.292],[117.187,35.892,125.286,5.423,1.38]]]
// Blend the nearest measured southern side-road profiles beyond their mouths.
function grade(x,z){
 if(z<16||x>140||x< -106)return 0
 let result=0,weight=0
 for(const p of profiles){
  let d=1e7,h=0
  for(let j=0;j<p.length-1;j++){
   const a=p[j],b=p[j+1],u=b[1]-a[1],v=b[2]-a[2],ax=x-a[1],az=z-a[2]
   const t=Math.max(0,Math.min(1,(u*ax+v*az)/(u*u+v*v))),r=(ax-u*t)**2+(az-v*t)**2
   if(r<d){d=r;h=a[4]+(b[4]-a[4])*t}
  }
  if(d<400){let k=(1-d/400)**2/(d+1);result+=k*h;weight+=k}
 }
 return result/(weight+.00001)*Math.max(0,Math.min(1,(z-24)/15))
}
import {curb,paving,survey} from './sidewalk.js'
import {east,west} from './bay/alignment.js'
export const LENGTH=87.439578765
export function path(s,l=0,line=east){
 const n=(185+s)*4,i=Math.floor(n),u=n-i,[x,z]=line[i],[X,Z]=line[i+1],dx=line[i+2][0]-line[i-1][0],dz=line[i+2][1]-line[i-1][1],f=l/Math.hypot(dx,dz)
 return [x+(X-x)*u-dz*f,z+(Z-z)*u+dx*f]
}
export const westStart=101.425057467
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
 const sources=[[-136,-6.45],[-119,6.29],[-94,-8.54],[-75,7.66],[-56,-9.59],[-42,7.91],[-29,-9.68],[-3.4,9.53],[11,-10.2],[24,8.1],[55.36,9.29],[60,-9.95],[78,5.85],[100,-10.25],[128,7.91],[144,-9.75],[163,8.64],[173,-10.62],[175.73,8.03],[198,-10.65],[204,8.19],[219,-10.21],[233,5.39],[250,-9.81],[269,7.4]]
 const fixtures=sources.map(([s,l])=>{let [x,z]=path(s,l-2.2*Math.sign(l));return new T.Vector3(x,8,z)})
 // Use lights in the same metre grid as the road. View-dependent glints follow the eye.
 const field=new T.TextureLoader().loadAsync("./irradiance.png")
 const lampMap=new T.TextureLoader().loadAsync("./middleLight.png")
 let middleMap
 let irradiance
 const groundShade=shader=>{
   Object.assign(shader.uniforms,sheen);shader.uniforms.field={value:irradiance}
   shader.uniforms.middleMap={value:middleMap};shader.uniforms.stlamps={value:fixtures}
   shader.vertexShader='varying vec4 groundUV;uniform mat4 projected;varying vec3 refPos;varying vec3 roadView;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    groundUV=projected*modelMatrix*vec4(position,1.);refPos=position;roadView=transpose(mat3(modelMatrix))*(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);`)
   shader.fragmentShader='uniform sampler2D middleMap,field,reflection,mineral,pebbles,wear;uniform float weight;varying vec4 groundUV;uniform vec3 stlamps[25];varying vec3 refPos;varying vec3 roadView;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec3 v=normalize(roadView);
     vec3 p=refPos;
     vec3 c=diffuseColor.rgb;
     float gran=texture2D(map,vMapUv*3.74).r;
     float stain=texture2D(map,vMapUv*.24).b;
     vec3 light=vec3(.28,.325,.44);
     vec3 spark=vec3(0.);
     for(int k=0;k<25;k++){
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
     light+=vec3(.45,.65,.76)*(1.-smoothstep(198.,280.,p.x))*smoothstep(50.,70.,p.x)*(1.-smoothstep(-4.,14.,p.z+.11*p.x));
     vec2 q=(p.xz+vec2(48.,40.))*14./vec2(3584.,1280.);
     vec4 local=texture2D(field,q);
     if(any(greaterThan(q,vec2(.999)))||any(lessThan(q,vec2(.001))))local=vec4(0.,0.,0.,1.);
     light+=local.rgb*local.rgb*5.9;
     vec4 mid=texture2D(middleMap,(p.xz-vec2(224.,-323.))/vec2(768.,392.));
     float f=smoothstep(236.,279.,p.x)*(1.-smoothstep(920.,953.,p.x));
     light+=mid.rgb*mid.rgb*3.3*f;
     local.a*=mix(1.,mid.a,f);
     if(distance(p.xz,vec2(707.2841,-202.0572))<127.){
 float fall0=distance(p.xz,vec2(693.4883,-225.8446))/4.100;light+=vec3(1.91,1.23,.56)*exp(-fall0*fall0);
 float fall1=distance(p.xz,vec2(698.8823,-247.1748))/4.100;light+=vec3(1.91,1.23,.56)*exp(-fall1*fall1);
 float fall2=distance(p.xz,vec2(679.7279,-270.2005))/4.100;light+=vec3(1.91,1.23,.56)*exp(-fall2*fall2);
 float fall3=distance(p.xz,vec2(689.9076,-287.0634))/4.100;light+=vec3(1.91,1.23,.56)*exp(-fall3*fall3);
 float fall4=distance(p.xz,vec2(671.8349,-294.6424))/4.100;light+=vec3(1.91,1.23,.56)*exp(-fall4*fall4);
 float fall5=distance(p.xz,vec2(688.7535,-231.7688))/2.210;light+=vec3(.21,.34,.45)*exp(-fall5*fall5);
 float fall6=distance(p.xz,vec2(708.1475,-238.1478))/2.090;light+=vec3(.69,.45,.22)*exp(-fall6*fall6);
}
if(p.x>503.&&p.x<598.&&p.z< -116.&&p.z> -226.){
float sj0=distance(p.xz,vec2(581.793,-147.639)); light+=vec3(1.79,1.13,.56)*exp(-sj0*sj0*.032);
float sj1=distance(p.xz,vec2(522.283,-163.105)); light+=vec3(1.79,1.13,.56)*exp(-sj1*sj1*.032);
float sj2=distance(p.xz,vec2(565.370,-167.373)); light+=vec3(1.79,1.13,.56)*exp(-sj2*sj2*.032);
float sj3=distance(p.xz,vec2(571.817,-146.698)); light+=vec3(1.79,1.13,.56)*exp(-sj3*sj3*.032);
float sj4=distance(p.xz,vec2(552.357,-129.124)); light+=vec3(1.79,1.13,.56)*exp(-sj4*sj4*.032);
float sj5=distance(p.xz,vec2(572.644,-182.667)); light+=vec3(1.79,1.13,.56)*exp(-sj5*sj5*.032);
float sj6=distance(p.xz,vec2(584.439,-211.331)); light+=vec3(1.79,1.13,.56)*exp(-sj6*sj6*.032);
}
if(p.x>143.&&p.x<203.&&p.z>13.&&p.z<110.){
float ground0=distance(p.xz,vec2(173.585,35.416));light+=vec3(1.0,.656,.318)*1.470*exp(-ground0*ground0*.057);
float ground1=distance(p.xz,vec2(169.066,59.267));light+=vec3(1.0,.656,.318)*2.540*exp(-ground1*ground1*.057);
float ground2=distance(p.xz,vec2(178.949,86.767));light+=vec3(1.0,.656,.318)*2.350*exp(-ground2*ground2*.057);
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
 function bar(s,l,a,b,w,col){beam(path(s-w/2,l),path(s+w/2,l),(a+b)/2,b-a,w,col)}
 function line(a,b,l,y,h,w,col){beam(path(a,l),path(b,l),y,h,w,col)}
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
     light=energy*min(1.,14./d)*smoothstep(2.,6.,d);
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
  let [x,z]=path(s,l)
  bulbs.push([x,h,z,w*1.65,col])
 }
 function pool(s,l,y,w,len,col){
  quad(glow,[[s-len,l-w],[s+len,l-w],[s+len,l+w],[s-len,l+w]].map(([a,b])=>top(path(a,b),y)),col)
 }
 // Main road and inlaid right-of-way. Both rails follow separate mapped centrelines.
 for(let i=-200;i<953;i+=4)for(let z=-492;z<177;z+=8)quad(asphalt,[[i,-.02,z],[Math.min(953,i+4),-.02,z],[Math.min(953,i+4),-.02,z+8],[i,-.02,z+8]],0x595963)
 for(const tr of [railE,railW]){
  strip(-175,1020,-1.113,1.113,0,0x999387,asphalt,tr)
  for(let l of [-.5335,.5335]){
   for(let [w,h,c] of [[.171,.004,0x28252a],[.105,.007,0x736d65],[.063,.01,0xc0bcb2],[.024,.012,0x625958]])strip(-175,1020,l-w/2,l+w/2,h,c,solid,tr)
  }
  for(let s=-172;s<1020;s+=4.85)strip(s,s+.019,-1.1,1.1,.003,0x484143,solid,tr)
 }
 // Narrow contact wire above the rail pair.
 for(const tr of [railE,railW])for(let s=-172;s<1020;s+=4)beam(path(s,0,tr),path(s+4,0,tr),5.62,.023,.024,0x141619)
 const curbL=s=>s<29?-6.45:s<66?-8:-8.65
 const curbR=s=>s<48?6.78:6.55
 const metal=0x73767a
 group.userData.brick=brick
 for(const t of paving)sidewalk(t,250,true,0xc4bec6)
 // The perimeter is clockwise in the projected x,z plane.
 function lateral(a,b,x){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=x/Math.hypot(dx,dz)
  return [a[0]+l*dz,a[1]-l*dx]
 }
 for(let i=0;i<curb.length-1;i++){
  const a=curb[i],b=curb[i+1],shift=(p,t)=>lateral(p,[p[0]+b[0]-a[0],p[1]+b[1]-a[1]],t)
  if(!outline(curb,i,250,true))continue
  if(i%9===3){
   beam(shift(a,.32),shift(b,.32),.011,.012,.298,0x14171c)
   for(let k=0;k<10;k++){
    const p=[a[0]+(b[0]-a[0])*(k+.5)*.1,a[1]+(b[1]-a[1])*(k+.5)*.1]
    beam(shift(p,.2),shift(p,.44),.02,.006,.036,0x515055)
   }
  }
 }
 // West access channel beside the public service building. LandsD B357281532801063C0
 // has a 5.5 m inset opening with a sill 4 m above datum. Preserve its existing texture.
 function bollard(x,z){
  beam([x-.065,z],[x+.065,z],.58,.86,.13,0x302d29)
  for(let h of [.32,.6,.88])beam([x-.068,z],[x+.068,z],h,.126,.135,0xc1933c)
 }
 for(let k=0;k<2;k++){
  let a=[44.39+5.52*k,-16.4+k*.4]
  beam(a,[a[0]+.089,a[1]],2.02,4,.073,0x55504a)
  bollard(a[0],a[1]+.3)
 }
 for(let i=0;i<62;i++){
  beam([44.5,-16.54],[49.95,-16.15],.18+i*.061,.022,.049,0x353333)
 }
 beam([44.4,-16.31],[49.91,-15.91],4.07,.32,.29,0x393736)
 beam([44.41,-16.33],[49.9,-15.93],4.27,.082,.43,0x766d61)
 for(let n=0;n<2;n++){
  const x=45.6+n*2.55,z=-16+n*.21
  beam([x-.4,z],[x+.4,z+.061],3.919,.08,.096,0xf9eacb)
  quad(glow,[[x-2,z-1],[x+2,z-1],[x+2,z+5],[x-2,z+5]].map(k=>top(k,.165)),0x8c7453)
  quad(glow,[[x-1,3,z+.1],[x+1,3,z+.24],[x+1,4.8,z+.24],[x-1,4.8,z+.1]],0x836a46)
 }
 // Narrow railings around the kerb return and pedestrian approach visible in the rooftop view.
 for(const [p,q] of [[[33.8,-5.8],[34.46,-2.44]],[[34.46,-2.44],[33.57,-.97]],[[33.57,-.97],[31.9,.09]],[[31.9,.09],[29.4,.98]],[[25.3,.64],[22.53,-.01]],[[44.28,6.29],[43.26,1.65]],[[43.26,1.65],[42.59,-1.01]]]){
   const len=Math.hypot(q[0]-p[0],q[1]-p[1])
   for(let y of [.26,1.14])beam(p,q,y,.053,.049,0x52545a)
   for(let j=0;j<len;j+=.136){
    let u=j/len,x=p[0]+u*(q[0]-p[0]),z=p[1]+u*(q[1]-p[1])
    beam([x-.012,z],[x+.012,z],.691,1.08,.024,0x53565b)
   }
 }
 const dirt=glow.clone();dirt.blending=T.NormalBlending;dirt.opacity=.91
 function shadow(p,r,h=.151){
   const [x,z]=p
   quad(dirt,[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]].map(q=>top(q,h)),0x080809)
 }
 for(let p of [[45.69,.17],[45.69,5.92],[45.72,6.5],[48.42,6.21],[52.54,.09],[45.69,1.95],[49.96,-15.68],[44.41,-15.92]])shadow(p,1.42)

 // Mid-block sightlines on the actual adjoining streets.
 const sideRoads=[[[40.8,-51.6],[45.1,-102.1],true],[[47.1,-114],[51.9,-169],true],[[51.9,-177],[56.5,-217],true],[[36.6,2.4],[40.8,-51.6],true],[[45.3,26.85],[-11.07,122.83]],[[79.7,22.9],[77.4,34.7]],[[77.4,34.7],[35.89,125.29]],[[111.4,19.9],[112.8,32.5]],[[-4,7],[-54.88,93.68]]]
 for(let [p,q,wide] of sideRoads){
  const len=Math.hypot(q[0]-p[0],q[1]-p[1])
  const at=(a,x=0)=>lateral([p[0]+(q[0]-p[0])*a/len,p[1]+(q[1]-p[1])*a/len],[p[0]+(q[0]-p[0])*(a+1)/len,p[1]+(q[1]-p[1])*(a+1)/len],x)
  for(let i=1.12;i<len;i+=3.58){
   const u=at(i),v=at(i+.016)
   beam(at(i,wide?4.2:2.14),at(i,wide?-4.2:-2.14),-.011,.004,.018,0x211f1e)
   if(i>13&&rand()>.49){
     let o=at(i,1.64),e=at(i+.39,1.64)
     beam(o,e,.003,.012,.26,0x171b1c)
     for(let r=0;r<6;r++)beam(at(i+r*.065,1.55),at(i+r*.065,1.735),.013,.003,.017,0x5c5e62)
   }
  }
  if(wide){
   for(let a=1;a<len;a+=4)beam(at(a),at(a+1.65),.005,.006,.095,0xb6ad96)
   if(p[1]>0)for(let a of [1.24])for(let x=-4;x<4;x+=.87)beam(at(a,x),at(a,x+.45),.007,.011,.28,0xc89b3a)
  }
  if(!wide&&p[0]>73&&p[0]<82&&p[1]>30){
   for(let j=1;j<24;j+=3)beam(at(j),at(j+1.55),.012,.007,.084,0xb8b3a9)
  }
  for(let j=5.4;j<len;j+=13.8+rand()*5.4){
   let side=(j>19&&rand()>.54)?-1:1,a=at(j,side*(wide?4.6:2.55)),b=at(j,side*(wide?2.34:.7))
   beam(a,[a[0]+.087,a[1]],3.32,6.38,.091,metal)
   beam([a[0]-.117,a[1]],[a[0]+.19,a[1]],.219,.143,.3,0x454542)
   beam([a[0]-.074,a[1]],[a[0]+.154,a[1]],.701,1.009,.209,0x59565a)
   shadow(a,1.7)
   shadow(a,.54)
   beam(a,[a[0]+.114,a[1]],.66,1.15,.193,0x4c5056)
   beam(a,b,6.48,.096,.109,metal)
   beam(b,[b[0]+.32,b[1]],6.37,.081,.58,0xffdfb2)
   const [x,z]=b
   bulbs.push([x+.16,6.29+grade(x,z),z,3.58,0xc4a475])
   quad(glow,[[j-9,-6],[j+9,-6],[j+9,6],[j-9,6]].map(([x,y])=>top(at(x,y),.036)),0x956d48)
   for(let k of [-1,1])quad(glow,[[j-6,3*k],[j+6,3*k],[j+6,7*k],[j-6,7*k]].map(([x,y])=>top(at(x,y),.157)),0x967657)
  }
 }
 function noEntry(x,z){
  const m=paint(256,256,c=>{
   c.fillStyle='#fff';c.beginPath();c.arc(128,128,127,0,Math.PI*2);c.fill()
   c.fillStyle='#c7201e';c.beginPath();c.arc(128,128,120,0,Math.PI*2);c.fill()
   c.fillStyle='#faf5da';c.fillRect(36,106,184,44)
  })
  beam([x,z],[x+.045,z],1.346,2.50,.052,0xadaba5)
  quad(m,[[x+.36,1.91,z-.06],[x-.36,1.91,z-.06],[x-.36,2.64,z-.06],[x+.36,2.64,z-.06]],0xffffff)
 }
 noEntry(41.46,22.12);noEntry(52.06,24.14)
 // Paired controls projected to the pavement in Tram 174 frames 024–026.
 function streetLabel(x,z,h,w,ht,msg,sub,bg,fg){
  let m=paint(768,236,c=>{
   c.fillStyle=bg;c.fillRect(0,0,768,236);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(6,6,756,224)
   c.fillStyle=fg;c.textAlign='center';c.font='bold 84px Helvetica';c.fillText(msg,384,97,701)
   c.font='bold 101px PingFang HK';c.fillText(sub,384,207,717)
  })
  quad(m,[[x+w*.5,h-ht*.5,z-.04],[x-w*.5,h-ht*.5,z+.04],[x-w*.5,h+ht*.5,z+.04],[x+w*.5,h+ht*.5,z-.04]],0xe5e3d8)
 }
 let X=51.76,Z=23.47
 beam([X,Z],[X+.046,Z],1.06,1.93,.049,0x95969b)
 streetLabel(X,Z-.051,1.923,1.39,.391,'Johnston Road','莊士敦道','#eae8dd','#222728')
 X=57.43;Z=22.96
 for(let [y,h,w,d,c] of [[.533,.758,.67,.61,0x64625e],[1.235,.72,.586,.491,0x414345],[1.624,.165,.671,.62,0x22273b],[1.765,.148,.599,.56,0x282d44]]){
  beam([X-w*.5,Z],[X+w*.5,Z],y,h,d,c)
 }
 streetLabel(X,Z-.326,1.229,.516,.33,'Wi-Fi','免費','#101523','#efd296')
 for(let k=0;k<9;k++)beam([X-.241,Z-.248],[X+.241,Z-.248],.906+k*.021,.008,.016,0x23231e)
 X=50.51;Z=23.87
 beam([X-.312,Z],[X+.312,Z],.62,.944,.53,0x828684)
 beam([X-.325,Z],[X+.325,Z],1.099,.044,.56,0xb0aca0)
 for(let i=0;i<7;i++)beam([X-.28,Z-.272],[X+.28,Z-.272],.388+i*.039,.019,.024,0x454749)
 for(let [x,z] of [[52.16,25.51],[57.43,22.96],[50.51,23.87]]){
  let m=glow.clone();m.blending=T.NormalBlending;m.opacity=.71
  quad(m,[[x-1,z-1],[x+1,z-1],[x+1,z+1],[x-1,z+1]].map(p=>top(p,.155)),0x100e09)
 }
 function fence(a,b,l){
  for(let j=a;j<b;j+=2.3){
   let e=Math.min(j+2.3,b);bar(j,l,.15,1.22,.064,metal)
   for(let y of [.32,1.16])line(j,e,l,y,.046,.048,metal)
   for(let i=j+.12;i<e;i+=.138)bar(i,l,.32,1.17,.025,0x59595e)
  }
 }
 for(let [a,b,l] of [[6,15,-10.35],[16,25,-11.12],[7,16,7.67],[17,21,8.11],[32,43,5.75],[56,60,-9.9],[65,99.48,-10.2],[65,77,5.65],[89,101,5.97]])fence(a,b,l)
 // Digitised from 11-SW-14B aerial terrain, retaining the bend and the notch in the box.
 function triangle(ring,col,width){
   const [a,b,c]=ring,x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
   let u=c[0]-x,v=c[1]-z
   const length=Math.hypot(u,v),half=Math.hypot(a[0]-b[0],a[1]-b[1])*.5
   u/=length;v/=length
   const tri=[[x-v*half,z+u*half],[x+v*half,z-u*half],c]
   const shrink=width/(half*length/(half+Math.hypot(half,length)))
   const center=[x+u*width/shrink,z+v*width/shrink]
   for(let i=0;i<3;i++){
    const A=tri[i],B=tri[(i+1)%3],inner=p=>p.map((q,j)=>q+(center[j]-q)*shrink)
    quad(solid,[A,B,inner(B),inner(A)].map(p=>top(p,.023)),col)
   }
 }
 function roadPaint(points,col,width,lateralOffset=0,dash=0){
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],len=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(!len||Math.min(a[0],b[0])>=250)continue
   const sample=(t)=>[a[0]+(b[0]-a[0])*t/len+(b[1]-a[1])*lateralOffset/len,a[1]+(b[1]-a[1])*t/len-(b[0]-a[0])*lateralOffset/len]
   if(!dash)beam(sample(-.015),sample(len+.015),.017,.003,width,col)
   else for(let j=0;j<len-.12;j+=dash)beam(sample(j),sample(Math.min(j+.52*dash,len)),.017,.003,width,col)
  }
 }
 function paintJoin(points,side,zEnd,width){
  const seq=points.filter(p=>p[0]<250).concat([[250,-zEnd]])
  function edge(i,j){
   if(i===seq.length-1)return [250,-zEnd+side*.145+j*.053]
   let [x,z]=seq[i],a=seq[Math.max(0,i-1)],b=seq[i+1],dx=b[0]-a[0],dz=b[1]-a[1]
   const d=(side*.145+j*width*.5)/Math.hypot(dx,dz)
   return [x-dz*d,z+dx*d]
  }
  for(let i=1;i<seq.length;i++)quad(solid,[edge(i-1,-1),edge(i,-1),edge(i,1),edge(i-1,1)].map(p=>top(p,.019)),0xa39f95)
 }
 const white=0xbeb9a8
 roadPaint(survey.yellowBox,0xd6aa50,.127)
 for(let h of survey.hatch)roadPaint(h,0xd6aa50,.121)
 for(let k of [-.14,.14]){roadPaint(survey.centerWhite.slice(9,56),white,.077,k);roadPaint(corridor.centerWhite,white,.077,k);paintJoin(corridor.centerWhiteEast,Math.sign(k),4.453,.077)}
 for(let pair of [survey.doubleWhite[0].slice(4),survey.doubleWhite[1]]){
  for(let u of [-.095,.095])roadPaint(pair,white,.086,u,u<0?1.82:0)
 }
 for(let pair of survey.dashedGiveWay)roadPaint(pair,white,.123,0,.78)
 for(let ring of survey.giveWayTriangle)triangle(ring,white,.135)
 for(let [p,q] of [...survey.paintArrows.slice(1,3),...corridor.paintArrows.slice(1)]){
  const m=paint(256,512,c=>{
   c.fillStyle='#ede7d6';c.beginPath();c.moveTo(103,506);c.lineTo(103,199);c.lineTo(23,241);c.lineTo(128,4);c.lineTo(233,241);c.lineTo(153,199);c.lineTo(153,506);c.fill()
  })
  quad(m,[lateral(p,q,.58),lateral(p,q,-.58),lateral(q,p,.58),lateral(q,p,-.58)].map(k=>top(k,.022)),0xc6c2bf)
 }
 for(let [s,l,r] of [[28.6,-10,5.1],[62.5,-9.21,5.0]]){
  for(let t of [-1.74,1.74])for(let x=l;x<r-.45;x+=.91)strip(s+t-.073,s+t+.073,x,x+.388,.018,0xafa684)
 }
 const lane=paint(512,2560,c=>{
   c.fillStyle='#e8e4d8';c.textAlign='center'
   c.font='bold 248px Helvetica';c.fillText('TRAM',256,248,425);c.fillText('LANE',256,566,425)
   c.font='bold 442px PingFang HK';[...'電車綫'].forEach((a,i)=>c.fillText(a,256,1190+i*610,446))
 })
 quad(lane,[[47.7,-.545],[47.7,.62],[60.3,.62],[60.3,-.545]].map(([s,l])=>top(path(s,l),.021)),0xccc8bc)
 // Warning paint seen across the individual side-road mouths on the Tram 174 pass.
 const lettering=paint(768,236,c=>{
  c.fillStyle='#e2ded1';c.font='bold 91px Helvetica';c.textAlign='center';c.fillText('LOOK LEFT',384,206,715)
  c.font='bold 94px "PingFang HK", "Noto Sans CJK TC", sans-serif';c.fillText('望左',389,101);c.fillRect(131,54,127,13);c.beginPath();c.moveTo(84,61);c.lineTo(152,17);c.lineTo(152,105);c.fill()
 })
 const other=paint(768,236,c=>{
  c.fillStyle='#e2ded1';c.font='bold 91px Helvetica';c.textAlign='center';c.fillText('LOOK RIGHT',384,206,715)
  c.font='bold 94px "PingFang HK", "Noto Sans CJK TC", sans-serif';c.fillText('望右',389,101);c.fillRect(510,54,127,13);c.beginPath();c.moveTo(684,61);c.lineTo(616,17);c.lineTo(616,105);c.fill()
 })
 // WARNINGS. Seat each text block on the local normal to the actual curb.
 for(const [x,z,U,V] of [[-6.18,10,-.51,.86],[45.87,24.45,-.081,.997],[79.83,21.67,.047,.999]]){
  const len=Math.hypot(U,V),u=U/len,v=V/len
  for(let d of [-1,1]){
   let span=Infinity
   for(let i=1;i<curb.length;i++){
    const [a,b]=curb[i-1],[c,e]=curb[i]
    if(Math.hypot(c-a,e-b)>1.6)continue
    const da=(a-x)*u+(b-z)*v,db=(c-x)*u+(e-z)*v
    if(da*db>0||Math.abs(db-da)<1e-5)continue
    const value=d*((a-x-(c-a)*da/(db-da))*v-(b-z-(e-b)*da/(db-da))*u)
    if(value>0)span=Math.min(span,value)
   }
   if(span>5||span<1.6)continue
   const pos=(r,k)=>[x+d*(r*u+k*v),.027,z+d*(r*v-k*u)]
   const a=span-.626
   quad(d<0?other:lettering,[pos(.965,a),pos(-.965,a),pos(-.965,a-.536),pos(.965,a-.536)],0xdddac9)
  }
 }
 for(let [x,z] of [[-7.69,7.13],[42.41,22.75],[49.95,22.92],[83.44,20.13],[76.5,20.78]]){
  for(let k=0;k<4;k++)beam([x+k*.217,z],[x+k*.217+.199,z+.02],.15,.013,.569,0xcaa865)
 }
 // Give-way triangle at Swatow Street, 2021 frame 029.
 triangle([[77.96,23.29],[79.04,23.24],[78.60,26.19]],0xcbc4b5,.094)
 for(let z=25.55;z<29;z+=2)beam([79.66,z],[79.66,z+1.17],.012,.008,.08,0xada799)
 // Fenwick and Gresson are outside the playable approaches but visible to the west.
 for(let pts of [beyond.centerWhite,[...beyond.centerWhiteEast.slice(0,-2),survey.centerWhite[9]]])for(let off of [-.12,.12])roadPaint(pts,white,.096,off)
 for(let pts of [beyond.doubleWhite[0],[...beyond.doubleWhite[1].slice(0,-2),survey.doubleWhite[0][4]]])for(let off of [-.105,.105])roadPaint(pts,white,.091,off,off<0?1.85:0)
 for(let pts of beyond.parking)roadPaint(pts,white,.091)
 for(let pts of beyond.dashedGiveWay)roadPaint(pts,white,.109,0,.78)
 for(let pts of beyond.giveWayTriangle)triangle(pts,white,.098)
 for(let pts of beyond.crossingYellow)roadPaint(pts,0xd9a744,.408)
 for(let pts of beyond.crossingStops)roadPaint(pts,white,.248)
 for(let off of [-.5335,.5335]){
  const a=beyond.tramCrossoverObserved
  for(let i=0;i<a.length-1;i++){
   let b=a[i],c=a[i+1],l=Math.hypot(b[0]-c[0],b[1]-c[1])
   const translate=k=>[k[0]-(c[1]-b[1])*off/l,k[1]+(c[0]-b[0])*off/l]
   beam(translate(b),translate(c),.011,.008,.175,0x242224)
   beam(translate(b),translate(c),.018,.009,.073,0xb1b1aa)
  }
 }
 for(let [a,b,l] of [[-147,-136,-6.8],[-106,-82,-7.14],[-66,-16,-9.48],[-38,-9,7.91],[-88,-64,7.85]])fence(a,b,l)
 line(-159.7,-132.4,-2,.118,.242,1.36,0x83817b)
 line(-158.4,-134.3,-1.84,2.82,.187,1.34,0x9d9b96)
 for(let s=-157.8;s< -134;s+=3.34){
  bar(s,-2.43,.17,2.81,.131,0x373639)
  line(s-.36,s+.37,-1.92,2.706,.031,.136,0xfffccd)
  pool(s,-1.92,.261,1.65,2.91,0x93a7ae)
 }
 fence(-159,-133,-2.57)
 line(-126.5,-113.77,5.69,.093,.215,2.06,0x9b9a90)
 for(let [s,l] of [[-135,-2],[-115,5.2]]){
  const eastbound=s===-135
  let label=paint(320,384,c=>{
   c.fillStyle='#fff6df';c.fillRect(0,0,320,384);c.fillStyle='#211e1a';c.font='bold 50px Helvetica';c.fillText(eastbound?'分域街':'機利臣街',20,66,284)
   c.font='bold 33px Helvetica';c.fillText(eastbound?'Fenwick Street':'Gresson Street',20,114,284)
   c.fillStyle='#146540';c.fillRect(0,139,320,245);c.fillStyle='#fffbe4';c.font='bold 79px Helvetica';c.fillText(eastbound?'39E':'60W',22,248)
  })
  bar(s,l,eastbound?2.82:.13,eastbound?3.79:2.76,.05,0x555654)
  let h=eastbound?3.1:2.2
  quad(label,[[l+.37,h],[l-.37,h],[l-.37,h+.86],[l+.37,h+.86]].map(([x,y])=>top(path(s+.05,x),y)),0xe6e1da)
 }
 // O'Brien approach. Graphic outlines from the same 10 cm LandsD texture as the first box.
 roadPaint(corridor.yellowBox,0xe4b449,.132)
 for(let pair of corridor.hatch)roadPaint(pair,0xdfb956,.124)
 for(let pair of corridor.dashedGiveWay.slice(2))roadPaint(pair,white,.119,0,.832)
 for(let q of corridor.giveWayTriangle.slice(1))triangle(q,white,.108)
 for(let p of corridor.doubleWhite)for(let off of [-.118,.118])p===corridor.doubleWhite.at(-1)?paintJoin(p,Math.sign(off),7.705,.092):roadPaint(p,white,.092,off)
 for(let p of corridor.whiteGuide)roadPaint(p,white,.103)
 for(let p of corridor.dashedWhite)roadPaint(p,white,.102,0,2.8)
 for(let p of corridor.busStopDashes)roadPaint(p,0xdab050,.122,0,1.85)
 for(let p of corridor.crossingYellow)roadPaint(p,0xe0b34b,.482)
 for(let p of corridor.crossingStops)roadPaint(p,0xeee5dc,.258)
 for(let q of [corridor.tramOnlyBounds,corridor.tramOnlyEast]){
   quad(lane,[q[0],q[3],q[2],q[1]].map(p=>top(p,.024)),0xc3bdb2)
 }
 const stopText=paint(440,1850,c=>{
   c.fillStyle='#dfdcd1';c.textAlign='center';c.font='bold 285px Helvetica';c.fillText('TRAM',220,277,399);c.fillText('STOP',220,606,399)
   c.font='bold 309px PingFang HK';[...'電車站'].forEach((l,i)=>c.fillText(l,220,1014+i*356,360))
 })
 for(let q of [corridor.swatowTramStop,corridor.tramStopWest]){
  const mid=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)
  quad(stopText,[mid(q[1],q[2],.78),mid(q[1],q[2],.22),mid(q[0],q[3],.22),mid(q[0],q[3],.78)].map(p=>top(p,.021)),0xc3bdb2)
 }
 const bus=paint(440,1430,c=>{
  c.fillStyle='#dcc578';c.textAlign='center';c.font='bold 271px Helvetica';c.fillText('BUS',220,253,404);c.fillText('STOP',220,529,407)
  c.font='bold 245px PingFang HK';[...'巴士站'].forEach((l,i)=>c.fillText(l,220,819+i*283,389))
 })
 for(let s of [137,148])quad(bus,[[s,-8.67],[s,-7.1],[s+6.8,-7.1],[s+6.8,-8.67]].map(([s,l])=>top(path(s,l),.021)),0xc8b783)
 const clear=paint(438,1640,c=>{
  c.fillStyle='#ebdece';c.textAlign='center';c.font='bold 267px Helvetica';c.fillText('KEEP',219,286,409);c.fillText('CLEAR',219,561,409)
  c.font='bold 252px PingFang HK';[...'切勿停車'].forEach((l,i)=>c.fillText(l,219,842+i*259,406))
 })
 quad(clear,[[168,-8.91],[168,-7.04],[177,-7.04],[177,-8.91]].map(([s,l])=>top(path(s,l),.021)),0x9d967e)
 // Lighting positions are inferred from the published views.
 for(let [s,l] of sources){
  const t=Math.sign(l),p=l-2.2*t
  bar(s,l,.14,8.28,.11,metal);
  shadow(path(s,l),1.3);shadow(path(s,l),.54)
  bar(s,l,.16,.257,s===11?.291:.35,0x373635)
  bar(s,l,.917,.962,.24,0x817c75)
  bar(s,l,.14,.9,.21,0x545257)
  beam(path(s,l),path(s,p),8.21,.085,.085,metal)
  beam(path(s,p-.44),path(s,p+.44),8.11,.18,.28,0x737271)
  beam(path(s,p-.38),path(s,p+.38),8.005,.06,.25,0xffebbc)
  bulb(s,p,7.97,2.54+.46*Math.sin(s*.7),s%3===1?0xdeaa77:0xf3b964);pool(s,p,.035,8,14,0x714827)
 }
 luminaires()
 for(let [m,d] of batches){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('color',new T.Float32BufferAttribute(d.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(d.u,2));g.setIndex(d.i)
  group.add(new T.Mesh(g,m))
 }
 return Promise.all([field,materials,lampMap]).then(([tex,mat,mid])=>{mid.flipY=false;middleMap=mid;tex.flipY=false;tex.anisotropy=4;irradiance=tex})
}
