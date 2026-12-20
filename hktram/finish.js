// Display pass. Sample the resolved depth buffer to soften narrow contact shadows.

export function finish(T,r,scene,camera,site){
 const target=new T.WebGLRenderTarget(1,1,{samples:2,depthTexture:new T.DepthTexture(1,1),type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const size=new T.Vector2(),screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const mat=new T.ShaderMaterial({
 uniforms:{unproject:{value:new T.Matrix4()},picture:{value:target.texture},depthMap:{value:target.depthTexture},size:{value:size},near:{value:camera.near},far:{value:camera.far}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;
 uniform sampler2D picture,depthMap;
 uniform float near,far;
 uniform vec2 size;
 uniform mat4 unproject;
 // Resolve the one-pixel coverage changes in the Paterson window reveals.
 // Operates before glow and exposure on the mapped terminal only.
 vec3 terminalCoverage(vec3 c){
  vec4 p=unproject*vec4(v*2.-1.,texture2D(depthMap,v).r*2.-1.,1.);
  vec3 g=p.xyz/p.w;
  if(g.x<1499.||g.x>1554.||g.z< -370.||g.z> -324.||g.y<.04||g.y>5.98)return c;
  vec2 offset=1./size;
  vec3 a=textureLod(picture,v-vec2(offset.x,0.),0.).rgb;
  vec3 b=textureLod(picture,v+vec2(offset.x,0.),0.).rgb;
  vec3 d=textureLod(picture,v-vec2(0.,offset.y),0.).rgb;
  vec3 e=textureLod(picture,v+vec2(0.,offset.y),0.).rgb;
  const vec3 lum=vec3(.238,.66,.102);
  vec3 l=sqrt(max(c,vec3(0.)));
  vec3 A=sqrt(max(a,vec3(0.))),B=sqrt(max(b,vec3(0.))),D=sqrt(max(d,vec3(0.))),E=sqrt(max(e,vec3(0.)));
  float dx=abs(dot((A+B)*.5-l,lum)),dy=abs(dot((D+E)*.5-l,lum));
  float strength=smoothstep(.024,.16,max(dx,dy));
  vec3 w=mix((D+E)*.5,(A+B)*.5,smoothstep(-.075,.075,dx-dy));
  // Downweight sub-pixel peaks without softening stable gradients and lettering.
  float area=smoothstep(1499.,1504.,g.x)*(1.-smoothstep(1550.,1554.,g.x))*(1.-smoothstep(3.0,5.8,g.y));
  vec3 aa=mix(l,w,area*strength*.43);
  return aa*aa;
 }
 float distanceAt(vec2 p){return near*far/(far-texture2D(depthMap,p).r*(far-near));}
 void main(){
 vec3 c=textureLod(picture,v,0.).rgb;
 c=terminalCoverage(c);
 vec3 source=c;
 float z=distanceAt(v);
 vec2 dir=vec2(1.,0.);
 float occ=0.;
 vec3 glow=vec3(0.);
 for(int i=0;i<16;i++){
   float t=(float(i)+.5)/16.;
   dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
   vec2 offset=dir*vec2(size.y/size.x,1.);
   float dz=(z-distanceAt(v+offset*t*min(.032,.055/z)))/min(.14,.06*z);
   occ+=smoothstep(.025,.22,dz)*(1.-smoothstep(.25,1.5,dz));
   vec3 s=textureLod(picture,v+offset*t*t*.046,2.2+t*2.).rgb;
   glow+=max(s-.31,0.);
 }
 c*=max(.48,1.-occ*.052);
 vec3 bleach=max(textureLod(picture,v,4.).rgb-.18,vec3(0.));
 vec3 local=textureLod(picture,v,5.).rgb;
 c+=glow*.032+bleach*.075;
 float Y=dot(c,vec3(.228,.678,.094));
 vec3 corrected=mix(vec3(Y),c,.935);
 float localLum=dot(local,vec3(.228,.678,.094));
 corrected*=mix(1.17,.92,smoothstep(.02,.55,localLum));
 vec3 shade=vec3(.925,.98,1.045);
 corrected*=mix(shade,vec3(1.035,1.,.948),smoothstep(.03,.25,Y));
 vec2 radius=(v-.5)*vec2(1.15,.9);
 corrected*=1.-.18*dot(radius,radius);
 c=max(corrected,vec3(0.));
 // Mild toe and highlight compression for the luminous shop signs.
 c=(c*(1.87*c+.286))/(c*(1.71*c+.484)+.267);
 // Same exposure. Compress only the highlight shoulder smoothly below display white.
 vec3 high=max(c-.81,0.);
 c=min(c,vec3(.81))+.184*(1.-exp(-high/.184));
 c=clamp(c+.0016,.0,1.);
 
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=.009*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5);
 }`
 })
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
 return ()=>{
  r.getDrawingBufferSize(size);target.setSize(size.x,size.y)
  r.setRenderTarget(target);r.render(scene,camera)
  mat.uniforms.unproject.value.copy(site.matrixWorld).invert().multiply(camera.matrixWorld).multiply(camera.projectionMatrixInverse)
  r.setRenderTarget(null);r.render(screen,ortho)
 }
}
