async function decode(s){
 const raw=Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
// Tangent normals, height and roughness. A one metre repeat, decorrelated by a second sample.
function finishMap(T){
 const S=512, h=new Float32Array(S*S),data=new Uint8Array(S*S*4)
 let a=41244
 const noise=()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296)-.5
 for(let k=0;k<S*S;k++)h[k]=noise()*.48
 for(let step of [2,4,16,64,128]){
  const n=S/step,s=Float32Array.from({length:n*n},noise)
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
   const i=Math.floor(x/step),j=Math.floor(y/step),u=x/step-i,v=y/step-j
   const l=j*n,r=(j+1)%n*n,b=(i+1)%n
   h[y*S+x]+=((s[l+i]*(1-u)+s[l+b]*u)*(1-v)+(s[r+i]*(1-u)+s[r+b]*u)*v)*.29
  }
 }
 const at=(x,y)=>h[((y+S)%S)*S+(x+S)%S]
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  const i=4*(x+y*S)
  data[i]=128+76*(at(x+1,y)-at(x-1,y))
  data[i+1]=128+76*(at(x,y+1)-at(x,y-1))
  data[i+2]=128+108*at(x,y)
  data[i+3]=128+90*at(x,y)+28*noise()
 }
 const tex=new T.DataTexture(data,S,S)
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.generateMipmaps=true
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;tex.needsUpdate=true
 return tex
}
export async function installBounce(T,site,field){
 const [m,p]=await Promise.all([decode(field.mesh),decode(field.pixels)])
 const data=new Float32Array(m),count=data.length/20
 const uv=[],uv1=[],P=[],N=[],props=[],lamp=[],index=[],C=[]
 for(let f=0;f<count;f++){
  if(field.w===2048 && field.h===1888 &&
    ((f>=7128&&f<7146)||(f>=7170&&f<7188)||(f>=7200&&f<7218)||(f>=7230&&f<7248)||(f>=7272&&f<7290)||
     (f>=8226&&f<8406)||(f>=13440&&f<13500))) continue
  const i=f*20,a=new T.Vector3().fromArray(data,i),u=new T.Vector3().fromArray(data,i+3),v=new T.Vector3().fromArray(data,i+6)
  const n=new T.Vector3().crossVectors(u,v).normalize(),k=P.length/3
  for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
   const pt=a.clone().addScaledVector(u,x).addScaledVector(v,y)
   P.push(pt.x,pt.y,pt.z);N.push(n.x,n.y,n.z)
   uv.push(x*u.length(),y*v.length())
   uv1.push((data[i+13]+.5+x*(data[i+15]-1))/field.w,(data[i+14]+.5+y*(data[i+16]-1))/field.h)
   C.push(data[i+9],data[i+10],data[i+11])
   props.push(data[i+12],.87+.13*Math.sin(f*.037))
   lamp.push(data[i+17],data[i+18],data[i+19])
  }
  index.push(k,k+1,k+2,k,k+2,k+3)
 }
 const geo=new T.BufferGeometry()
 for(let [key,values,size]of [['position',P,3],['normal',N,3],['color',C,3],['uv',uv,2],['uv1',uv1,2],['finishParams',props,2],['fixture',lamp,3]])geo.setAttribute(key,new T.Float32BufferAttribute(values,size))
 geo.setIndex(index)
 const lm=new T.DataTexture(new Uint8Array(p),field.w,field.h)
 lm.magFilter=lm.minFilter=T.LinearFilter;lm.needsUpdate=true
 const rect=field.sidewalk
 site.parent.userData.road.userData.pathField={lm,area:new T.Vector4(rect[0],rect[2],rect[3],rect[8]),uv:new T.Vector4((rect[13]+.5)/field.w,(rect[14]+.5)/field.h,(rect[15]-1)/field.w,(rect[16]-1)/field.h)}
 const finish=finishMap(T)
 const mat=new T.MeshBasicMaterial({vertexColors:true})
 mat.defines={USE_UV1:1}
 mat.onBeforeCompile=sh=>{
  sh.uniforms.radianceMap={value:lm};sh.uniforms.finishMap={value:finish}
  const shared='varying vec3 gridPoint,vLightDir,eyeVec,nEye; varying vec2 lightUv,grainUv,finishInfo;\n'
  sh.vertexShader=shared+'attribute vec2 finishParams; attribute vec3 fixture;\n'+sh.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   gridPoint=position;eyeVec=-mvPosition.xyz;nEye=normalMatrix*normal;
   lightUv=uv1;grainUv=uv;finishInfo=finishParams;
   vLightDir=mat3(modelViewMatrix)*(fixture-position);
  `)
  sh.fragmentShader=shared+'uniform sampler2D radianceMap,finishMap;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec4 baked=texture2D(radianceMap,lightUv);
   vec3 lux=4.*baked.rgb*baked.rgb;
   float cls=finishInfo.x;
   float metal=step(1.5,cls)*(1.-step(2.5,cls));
   float mineral=step(.5,cls)*(1.-step(1.5,cls));
   vec2 st=grainUv+vec2(finishInfo.y*2.,finishInfo.y*.71);
   vec4 micro=texture2D(finishMap,st);
   vec4 mottled=texture2D(finishMap,vec2(.71*st.x-.43*st.y,.43*st.x+.71*st.y)*.52);
   vec3 norm=normalize(nEye);
   vec3 T1=dFdx(-eyeVec),T2=dFdy(-eyeVec);
   vec2 du=dFdx(st),dv=dFdy(st);
   vec3 tx=normalize(T1*dv.y-T2*du.y+vec3(1.e-12)),ty=normalize(T2*du.x-T1*dv.x+vec3(1.e-12));
   vec2 normalXY=(micro.xy-.502)*(.096+mineral*.27+metal*.027)+(mottled.xy-.502)*.078;
   normalXY.x*=1.-.73*metal;
   vec3 n=normalize(norm+tx*normalXY.x+ty*normalXY.y);
   vec3 V=normalize(eyeVec),L=normalize(vLightDir+vec3(1.e-5)),H=normalize(V+L);
   float rough=clamp(.526+.245*mineral-.168*metal+.23*(micro.w-.5)+.122*(mottled.z-.5),.265,.92);
   float a2=pow(rough,4.),NoL=max(.0,dot(n,L)),NoV=max(.001,dot(n,V)),NoH=max(.0,dot(n,H)),VoH=max(.0,dot(V,H));
   float shape=NoH*NoH*(a2-1.)+1.;
   float D=a2/(3.14159*shape*shape);
   float k=(rough+1.)*(rough+1.)*.125;
   float G=(NoV/(NoV*(1.-k)+k))*(NoL/(NoL*(1.-k)+k));
   vec3 base=diffuseColor.rgb;
   vec3 F0=mix(vec3(.037),mix(vec3(.075),base,.61),metal*.65);
   vec3 F=F0+(1.-F0)*pow(1.-VoH,5.);
   vec3 spec=min(vec3(.37),F*D*G/(4.*NoV+.005))*min(lux,vec3(1.8))*baked.a;
   float fleck=1.+(.11+.25*mineral)*(micro.z-.5)+(.1+.22*mineral)*(mottled.z-.5);
   outgoingLight=base*fleck*lux*1.34+spec;
   if(cls>2.5)outgoingLight=base*1.88;
   #include <opaque_fragment>
  `)
 }
 const mesh=new T.Mesh(geo,mat)
 mesh.name='Local fixture lighting';site.add(mesh)
}
