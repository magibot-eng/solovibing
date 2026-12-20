// Stored as a compressed 3D RG grid. The two fields estimate proximity occlusion and local fixture spill.
export async function volume(T,site,bake){
 const {width,height,depth,x,west,data}=bake
 const encoded=Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),c=>c.charCodeAt(0))
 const stream=new Blob([encoded]).stream().pipeThrough(new DecompressionStream('gzip'))
 const map=new T.Data3DTexture(new Uint8Array(await new Response(stream).arrayBuffer()),width,depth,height)
 map.format=T.RGFormat;map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true
 site.updateMatrixWorld(true)
 const materials=new Set()
 for(const g of site.children){
  if(!g.isGroup||!g.name||!/Yee Wo|Hysan|Johnston Road|Amoy Street|Boston|Ship Street|和昌|Tung Hing|Tai Yuen/.test(g.name))continue
  g.traverse(o=>{
   if(!o.isMesh||o.material.transparent||!o.material.vertexColors||materials.has(o.material))return
   const m=o.material,localBasis=o.matrixWorld.clone()
   materials.add(m)
   const before=m.onBeforeCompile,tag=m.customProgramCacheKey()
   m.customProgramCacheKey=()=>tag+'-local-light'+(west?1:0)
   m.onBeforeCompile=function(s,r){
    before.call(this,s,r)
    s.uniforms.localBasis={value:localBasis}
    s.uniforms.lightField={value:map}
    s.vertexShader='uniform mat4 localBasis; varying vec3 windowPoint;\n'+s.vertexShader.replace('#include <project_vertex>',`
     vec4 loc=vec4(transformed,1.);
     #ifdef USE_INSTANCING
      loc=instanceMatrix*loc;
     #endif
     windowPoint=(localBasis*loc).xyz;
     #include <project_vertex>`)
    s.fragmentShader='varying vec3 windowPoint; uniform highp sampler3D lightField;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 nLocal=normalize(cross(dFdx(windowPoint),dFdy(windowPoint))+vec3(1.e-10));
     vec3 wp=windowPoint+nLocal*.063;
     float middle=${west?'-395.+max(0.,wp.x-1390.)*.33+max(0.,1260.-wp.x)*.32':'min(wp.x*.41,16.)'};
     vec3 cell=vec3((wp.x-(${x}.))*6./${width}.,.5+(wp.z-middle)*6./${depth}.,wp.y*6./${height}.);
     vec2 volume=texture(lightField,cell).rg*(255./127.);
     float edgeDistance=min(min(cell.x,1.-cell.x)*${width}.,min(min(cell.y,1.-cell.y)*${depth}.,(1.-cell.z)*${height}.));
     float ambient=.30+.8*volume.x;
     float lum=dot(outgoingLight,vec3(.25,.63,.12));
     float selfLit=smoothstep(.48,.79,lum);
     float power=1.-exp(-3.6*volume.y*volume.y);
     vec3 radiance=vec3(.53,.549,.61)+power*vec3(1.54,1.338,1.05);
     float grain=fract(sin(dot(floor(wp*148.),vec3(.053,.113,.071)))*415.791);
     vec3 shaded=outgoingLight*mix(ambient*radiance*(1.+(.072*grain-.036)*(1.-smoothstep(.003,.012,length(fwidth(wp))))),vec3(1.19,1.145,1.08),selfLit);
     shaded+=power*ambient*(.002+.012*pow(abs(nLocal.y),4.))*vec3(1.,.79,.48);
     outgoingLight=mix(outgoingLight,shaded,smoothstep(0.,5.,edgeDistance)*(1.-smoothstep(2.9,6.97,wp.y)));
     #include <opaque_fragment>`)
   }
  })
 }
}
