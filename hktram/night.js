import {finishMap} from './micro.js'
// Original textures stay intact. Relight the site with stationary, local-space lighting.
export function night(T,map,mask=null){
 const mat=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{
  s.uniforms.lightZones={value:mask};s.uniforms.surfaceField={value:finishMap()}
  s.vertexShader='varying vec3 sitePos;varying vec3 siteNormal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n sitePos=position;siteNormal=normal;')
  s.fragmentShader=`
  varying vec3 sitePos,siteNormal;uniform sampler2D lightZones,surfaceField;
  float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
  float panel(vec2 uv,vec2 bounds){
   vec2 d=abs(uv-.5)-bounds;
   vec2 w=max(fwidth(uv),vec2(.004));
   vec2 k=1.-smoothstep(-w,w,d);
   return k.x*k.y;
  }
  `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec3 p=sitePos;
   vec3 nn=normalize(siteNormal);
   vec3 n=abs(nn);
   float level=p.y;
   float h=level/3.12;
   float u=n.x>n.z?p.z:p.x;
   float setback=n.x>n.z?p.x:p.z;
   float flank=sin(setback*.21);
   vec2 uv=vec2(u/(1.85+flank*.26),h);
   vec2 f=fract(uv);
   float r=hash(floor(uv)+floor(setback*.07)),suite=hash(floor(uv*vec2(.25,1.)));
   vec3 lamp=mix(vec3(.52,.73,1.),vec3(1.,.65,.36),smoothstep(.28,.77,suite));
   float wall=1.-smoothstep(.25,.8,n.y);
   float night=smoothstep(.66,.7,r*.5+suite*.5)*wall;
   float band=smoothstep(4.5,7.,level);
   float taper=1.-smoothstep(0.,14.,level);
   float pool=.56+.44*sin(u*.6+p.z*.13);
   float shop=.4+.6*smoothstep(-.4,.9,cos((u+.9)*1.68));
   vec3 spill=vec3(.83,.52,.26)*(.05+.85*pool)*taper+vec3(.23,.45,.52)*.4*shop*taper;
   vec3 blue=vec3(.13,.164,.225)*(.66+.35*n.z);
   vec3 c=diffuseColor.rgb;
   #ifdef USE_MAP
    float lum=dot(c,vec3(.3,.56,.14));
    float signLight=smoothstep(.4,.86,lum)*(1.-smoothstep(4.7,7.7,level));
    float occlusion=.55+.45*smoothstep(.1,1.4,level);
    vec3 reflected=mix(blue,blue+spill,occlusion)*c;
    vec3 spec=vec3(.98,.81,.61)*signLight*(.31+shop*.71);
    float windowPane=(smoothstep(.04,.18,lum)-smoothstep(.18,.38,lum))*smoothstep(.1,.4,f.y)*(1.-smoothstep(.79,.89,f.y));
    float zone=texture2D(lightZones,vMapUv).r;
    vec3 shade=mix(vec3(1.,.68,.42),vec3(.68,.87,1.),smoothstep(.44,.6,zone));
    vec3 rooms=shade*zone*smoothstep(14.,17.,level)*wall*(.53+lum*1.7);
    reflected+=c*vec3(.165,.153,.121)*smoothstep(3.,12.,level)*(.47+.38*cos(p.x*.28+p.z*.19));
    reflected+=vec3(.08,.09,.11)*c*(.42+.27*flank)*smoothstep(10.,40.,level);
    float reduction=smoothstep(14.,17.,-p.x)*(1.-smoothstep(37.,49.,-p.x))*smoothstep(-25.,-15.,p.z)*(1.-smoothstep(3.,7.,level));
    diffuseColor.rgb=(reflected+spec+rooms+vec3(.003,.005,.008))*mix(1.,.46,reduction);
   #else
    float edge=panel(f,vec2(.42,.324));
    float inner=panel(f,vec2(.382,.282));
    float mullion=panel(f,vec2(.018,.282));
    float pane=max(0.,inner-mullion);
    float topstrip=smoothstep(.84,.9,f.y)*(1.-smoothstep(.94,.99,f.y));
    vec3 concrete=mix(vec3(.13,.125,.13),vec3(.32,.32,.3),flank*.5+.5);
    vec3 surface=concrete*(1.-.44*edge-.43*pane+.19*topstrip);
    float curtain=smoothstep(.25,.29,r-f.x*.25);
    vec3 room=night*lamp*pane*(.19+.44*curtain)*(.4+.5*f.y)*(.66+.57*hash(floor(uv)));
    diffuseColor.rgb=(blue+spill*.47)*mix(concrete,surface,wall*band)+room*band+vec3(.004,.006,.009);
   #endif

   // A low-contrast material signal restricted to broad opaque upper planes.
   // Keep signs, luminous rooms, windows, the old grading and the silhouette.
   vec2 finishUV=vec2(u,p.y);
   vec2 foot=abs(fwidth(finishUV));
   float surfaceHold=1.-smoothstep(.08,.26,max(foot.x,foot.y));
   float receive=smoothstep(5.85,7.41,p.y)*wall;
   #ifdef USE_MAP
    float chrom=max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b);
    receive*=smoothstep(.093,.29,lum)*(1.-smoothstep(.66,.88,lum))*(1.-smoothstep(.07,.23,chrom))*(1.-clamp(zone,0.,1.));
   #else
    receive=(1.-pane)*(.36+.64*receive)*wall;
   #endif
   vec2 fDx=dFdx(finishUV),fDy=dFdy(finishUV);
   if(receive*surfaceHold>.002){
    vec3 pat=textureGrad(surfaceField,finishUV*.514,fDx*.514,fDy*.514).rgb-.5;
    vec2 stretch=vec2(.424,.093);
    float deposit=textureGrad(surfaceField,finishUV*stretch+.11,fDx*stretch,fDy*stretch).g-.5;
    float pale=textureGrad(surfaceField,finishUV*.074+.357,fDx*.074,fDy*.074).g-.5;
    float tone=clamp(.43*pat.r+.187*pat.g+.17*deposit+.23*pale,-.16,.18);
    diffuseColor.rgb*=1.+tone*receive*surfaceHold;
   }
  `)
 }
 return mat
}
