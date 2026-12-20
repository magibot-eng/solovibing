import {west} from './bay/alignment.js'
import {path} from './bay/road.js'
export function middleGlass(T,r,scene,site,probe){
 const panes=[]
 scene.updateMatrixWorld(true)
 const inverse=site.userData.glassMatrix=new T.Matrix4()
 site.userData.middle.traverse(o=>{
  if(!o.isMesh||!o.material.userData.storeGlass)return
  if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals()
  o.visible=false
  panes.push([o,new T.Box3().setFromObject(o).getCenter(new T.Vector3())])
 })
 if(!panes.length)return
 const probes=[293,414,557,671,823,966].map(s=>{
  const [x,z]=path(s,-1,west)
  return [new T.Vector3(x,3.42,z),probe()]
 })
 for(let [o,p]of panes){
  const [origin,env]=probes.reduce((a,b)=>a[0].distanceToSquared(p)<b[0].distanceToSquared(p)?a:b)
  const m=o.material.clone();o.material=m;o.visible=true
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{studioMap:{value:env},stationMatrix:{value:inverse},probe:{value:origin}})
   shader.vertexShader='varying vec3 wPoint,wN; uniform mat4 stationMatrix;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    wPoint=(stationMatrix*modelMatrix*vec4(transformed,1.)).xyz;
    wN=normalize(mat3(stationMatrix)*mat3(modelMatrix)*normal);
   `)
   shader.fragmentShader='uniform samplerCube studioMap; uniform mat4 stationMatrix;uniform vec3 probe; varying vec3 wPoint,wN;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 obs=(stationMatrix*vec4(cameraPosition,1.)).xyz;
    vec3 eye=normalize(wPoint-obs),N=normalize(wN);
    float theta=abs(dot(eye,N));
    vec3 ray=reflect(eye,N);
    vec3 hit=wPoint+ray*clamp(22./max(.28,theta),12.,41.);
    vec3 radiance=textureLod(studioMap,hit-probe,1.31+.45*(1.-theta)).rgb;
    outgoingLight=radiance*vec3(.92,1.,1.043)+vec3(.018,.025,.035);
    diffuseColor.a=.123+.249*pow(1.-theta,3.);
    #include <opaque_fragment>`)
  }
 }
}
