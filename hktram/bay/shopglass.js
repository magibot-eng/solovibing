// Build the reflection views with the site in grid coordinates before the car is added.
// The shaded point and reflected ray are transformed back to this frame every draw.
export function shopGlass(T,renderer,scene,world,probe){
 const site=world.children[0],glass=[],inv=new T.Matrix4()
 scene.updateMatrixWorld()
 site.traverse(o=>{
   if(!o.isMesh||!o.material?.userData?.storeGlass)return
   const bounds=new T.Box3().setFromObject(o),center=bounds.getCenter(new T.Vector3())
   o.visible=false
   glass.push([o,center])
 })
 if(!glass.length)return
 const sensors=[[1482,4,-362],[1440,4,-380],[1386,4,-403],[1333,3.65,-400],[1227,3.54,-385],[1163,3.8,-361],[1104,3.65,-337],[1052,3.66,-317],[1261,3.3,-387],[1296,3.35,-390]].map(([x,y,z])=>{   return {location:new T.Vector3(x,y,z),map:probe()}
 })

 const cell=(x,z,dx,dz,w,d,...ids)=>({
   origin:new T.Vector3(x,12,z),axis:new T.Vector3(dx,0,dz).normalize(),
   half:new T.Vector3(w,11.97,d),indices:ids
 })
 const local={
  bay:true,
  percival:cell(1216,-382.5,.926,-.377,33.5,15.55,4),
  chamfer:cell(1365,-390.5,.83,.56,34,25,2),
  hennessy:cell(1303,-394.3,.999,-.045,87,20.15,8,9)
 }
 // Fixed spatial intervals. A pane crossing a probe centre uses the same
 // local pair throughout, so no view-dependent reassignment is possible.
 const sections=[[4,8],[8,9],[9,3],[3,2]].map(indices=>({...local.hennessy,indices}))
 for(const [o,c] of glass){
   let chosen=localPane(T,o,c,local)
   if(chosen===local.hennessy)chosen=sections[c.x<1261?0:c.x<1296?1:c.x<1333?2:3]
   if(chosen){
    const m=o.material.clone()
    o.material=m;o.visible=true
    paneShader(T,m,o,chosen,sensors,inv)
    continue
   }
   const sample=sensors.slice(0,8).reduce((u,v)=>u.location.distanceTo(c)<v.location.distanceTo(c)?u:v)
   const m=o.material.clone()
   o.visible=true
   o.material=m
   m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{studioEnv:{value:sample.map},siteInverse:{value:inv},eyeGrid:{value:sample.location}})
    shader.vertexShader='varying vec3 localPoint;varying vec3 viewNormal;uniform mat4 siteInverse;\n'+shader.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     localPoint=(siteInverse*modelMatrix*vec4(transformed,1.)).xyz;
     viewNormal=normalize(mat3(siteInverse)*mat3(modelMatrix)*normal);
    `)
    shader.fragmentShader='uniform samplerCube studioEnv; uniform vec3 eyeGrid;uniform mat4 siteInverse;varying vec3 localPoint;varying vec3 viewNormal;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 viewer=(siteInverse*vec4(cameraPosition,1.)).xyz;
     vec3 sight=normalize(localPoint-viewer);
     vec3 outward=normalize(viewNormal);
     vec3 reflected=reflect(sight,outward);
     // Opposite buildings and fencing are approximately 20–25 m away.
     float across=reflected.z>=0.?1.:-1.;
     float span=22.;
     float reach=clamp(span/max(.25,across*reflected.z),7.,38.);
     if(abs(outward.x)>.71)reach=clamp((eyeGrid.z<0.?12.:7.)/max(.26,abs(reflected.x)),5.,29.);
     vec3 dir=localPoint+reflected*reach-eyeGrid;
     vec3 luminance=textureLod(studioEnv,dir,1.08).rgb;
     float grazing=pow(1.-abs(dot(sight,outward)),3.);
     float fresnel=.073+.365*grazing;
     outgoingLight=outgoingLight*.13+luminance*vec3(.95,1.07,1.13)*.92;
     diffuseColor.a=clamp(diffuseColor.a*.31+fresnel,.10,.49);
     #include <opaque_fragment>
    `)
   }
 }
 world.userData.glassMatrix=inv
}

// A fixed storefront-space proxy. Capture complete with all store glazing hidden.
// Box faces are estimates from the V2p frontage and opposite pavement anchors.
function localPane(T,o,c,local){
 const nh=o.parent?.name,plane=o.geometry.parameters
 if(!plane||o.geometry.type!=='PlaneGeometry')return
 const isNorth=nh==='Yee Wo Street · north'
 const isSouth=nh==='Hysan Place · The Goldmark'
 if(!local.bay){
  // Only street and side glazing of the restaurant. Upper storeys and the
  // continuation down Ship Street keep the original appearance.
  if(nh!=='Johnston Road · J Senses arcade'||c.y>3.23||c.x< -4.5||c.x>16)return
  return c.x<0?local.ship:local.five
 }
 if((!isNorth&&!isSouth)||c.z> -361||c.x<1192||c.x>1371)return
 if(isSouth&&c.x>1232&&c.x<1250)return // independent Lee Garden Road returns
 if(c.x<1224)return local.percival
 if(isSouth&&c.x>1358)return local.chamfer
 return local.hennessy
}

function paneShader(T,m,o,ctx,probes,inv){
 const basis=o.matrixWorld.clone()
 const normal=new T.Vector3(0,0,1).transformDirection(basis)
 const {width,height}=o.geometry.parameters
 const {origin,axis,half,indices}=ctx
 const a=probes[indices[0]],b=probes[indices[1]??indices[0]]
 const mix=indices.length===2 && indices[1]!==indices[0]
 // Alpha blending is handled by Three. Reflected radiance is scaled by
 // Fresnel once, irrespective of the small absorption term.
 m.customProgramCacheKey=()=>mix?'shop-local-2-v1':'shop-local-1-v1'
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{
   paneBasis:{value:basis},paneNormal:{value:normal},paneSize:{value:new T.Vector2(width,height)},
   siteInverse:{value:inv},proxyCentre:{value:origin},proxyAxis:{value:axis},proxyHalf:{value:half},
   mapLocal0:{value:a.map},capture0:{value:a.location}
  })
  if(mix)Object.assign(shader.uniforms,{mapLocal1:{value:b.map},capture1:{value:b.location}})
  shader.vertexShader='uniform mat4 paneBasis; varying vec3 paneSite; varying vec2 paneUV;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    paneSite=(paneBasis*vec4(transformed,1.)).xyz;
    paneUV=uv;
  `)
  shader.fragmentShader=`
   varying vec3 paneSite;
   varying vec2 paneUV;
   uniform mat4 siteInverse;
   uniform vec3 paneNormal,proxyCentre,proxyAxis,proxyHalf,capture0;
   uniform vec2 paneSize;
   uniform highp samplerCube mapLocal0;
   ${mix?'uniform highp samplerCube mapLocal1; uniform vec3 capture1;':''}
   `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    // Static, object-space variation. No screen noise or time-varying normal.
    vec3 viewer=(siteInverse*vec4(cameraPosition,1.)).xyz;
    vec3 viewOut=normalize(viewer-paneSite);
    vec3 N=dot(viewOut,paneNormal)<0.?-paneNormal:paneNormal;
    vec3 tangent=vec3(N.z,0.,-N.x);
    vec3 vertical=vec3(0.,1.,0.);
    vec2 coord=(paneUV-.5)*paneSize;
    vec2 mm=min(paneUV,1.-paneUV)*paneSize;
    float edge=1.-smoothstep(.003,.048,min(mm.x,mm.y));
    vec2 span=fwidth(coord);
    float footprint=max(span.x,span.y);
    float atten=1.-smoothstep(.011,.064,footprint);
    vec2 wave=sin(vec2(dot(coord,vec2(2.14,.83)),dot(coord,vec2(.44,3.07))));
    vec2 fine=sin(vec2(dot(coord,vec2(21.2,-6.57)),dot(coord,vec2(3.7,24.1))));
    vec2 slope=.00081*wave+.00038*atten*fine;
    N=normalize(N+slope.x*tangent+slope.y*vertical);
    vec3 refl=reflect(-viewOut,N);

    // Intersect the reflected direction with an oriented local street volume.
    // Receivers are inside, so the minimum forward exit includes the pavement.
    vec3 crossAxis=vec3(-proxyAxis.z,0.,proxyAxis.x);
    mat3 basisLocal=mat3(proxyAxis,vertical,crossAxis);
    vec3 start=clamp((paneSite-proxyCentre)*basisLocal,-proxyHalf+.005,proxyHalf-.005);
    vec3 ray=refl*basisLocal;
    vec3 exitT=(proxyHalf-sign(ray)*start)/max(abs(ray),vec3(.00001));
    float tExit=min(exitT.x,min(exitT.y,exitT.z));
    vec3 hit=paneSite+refl*tExit;
    // Explicit mip level is a roughness approximation, plus an anti-aliasing
    // floor on grazing or distant panes. Sampling is in the fixed map grid.
    float mu=clamp(dot(viewOut,N),0.,1.);
    float lod=1.21+.36*(1.-mu)+edge*.59+.14*wave.x+.47*smoothstep(.035,.21,footprint);
    vec3 radiance=textureLod(mapLocal0,hit-capture0,lod).rgb;
    ${mix?`
     float blend=smoothstep(capture0.x,capture1.x,paneSite.x);
     radiance=mix(radiance,textureLod(mapLocal1,hit-capture1,lod).rgb,blend);
    `:''}
    // IOR 1.52, two air-glass interfaces without resolving the second image.
    float F=.04258+.95742*pow(1.-mu,5.);
    float two=2.*F/(1.+F);
    float weight=.08167+.221*(1.-exp(-max(0.,two-.08167)/.221));
    float loss=.026+.022*(1.-mu)+.025*edge;
    float alpha=weight+loss;
    vec3 filteredLight=radiance/(1.+.15*max(0.,dot(radiance,vec3(.2126,.7152,.0722))-.8));
    outgoingLight=(filteredLight*weight*vec3(.98,1.,1.012)+vec3(.024,.042,.044)*loss)/alpha;
    diffuseColor.a=alpha;
    #include <opaque_fragment>
   `)
 }
}
