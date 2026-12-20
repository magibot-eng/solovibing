// Far shell is oriented in the Hong Kong grid. Ignore world and camera translations.
export function horizon(T,world){
 const g=new T.SphereGeometry(1,36,18)
 const m=new T.ShaderMaterial({
 depthWrite:false,depthTest:true,side:T.BackSide,
 uniforms:{horizon:{value:new T.Color(0x181f2b)},veil:{value:new T.Color(0x253343)},upper:{value:new T.Color(0x0a121d)}},
 vertexShader:`varying vec3 skyDirection;
 void main(){
  skyDirection=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*mat3(modelMatrix)*position,1.);
  gl_Position=p.xyww;
 }`,
 fragmentShader:`uniform vec3 horizon,veil,upper;
 varying vec3 skyDirection;
 void main(){
  vec3 ray=normalize(skyDirection);
  float height=ray.y;
  float mist=sin(dot(ray,vec3(5.,7.,3.)))*.52+sin(dot(ray,vec3(-3.,8.,9.)))*.31;
  vec3 base=mix(horizon,veil,smoothstep(.005,.115,height)*(.88+.085*mist));
  gl_FragColor=vec4(mix(base,upper,smoothstep(.105,.57,height+.008*mist)),1.);
  #include <colorspace_fragment>
 }`
 })
 const sky=new T.Mesh(g,m);sky.frustumCulled=false;sky.name='Harbour humidity';sky.renderOrder=300
 world.add(sky)
}
