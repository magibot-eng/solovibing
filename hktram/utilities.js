import {busFlag} from './bus.js'
import {signalHead} from './signal.js'
import {furnishings} from './furniture.js'
import {path} from './bay/road.js'
import {west} from './bay/alignment.js'
export function buildServices(T,scene){
 const group=new T.Group();group.name="services";scene.add(group)
 const mat=new T.MeshBasicMaterial({vertexColors:true})
 let geo=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,10),C=new T.Color(),P=[],I=[],K=[]
 const at=(s,l,h)=>{const [x,z]=path(s,l,west);return new T.Vector3(x,h,z)}
 function unit(s,l,y,w,h,d,col,g=geo){
  const p=g.attributes.position,n=g.attributes.normal,index=P.length/3
  const a=at(s,l,0),v=at(s+.2,0,0).sub(at(s-.2,0,0)).normalize()
  C.set(col)
  for(let i=0;i<p.count;i++){
   const X=w*p.getX(i),Z=d*p.getZ(i)
   P.push(a.x+X*v.x-Z*v.z,y+h*p.getY(i),a.z+X*v.z+Z*v.x)
   const e=.61+.21*n.getY(i)+.16*n.getX(i)+.24*p.getY(i)
   K.push(C.r*e,C.g*e,C.b*e)
  }
  for(let j of g.index.array)I.push(index+j)
 }
 const halo=document.createElement('canvas');halo.width=halo.height=128
 const c=halo.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64)
 for(let [k,v]of [[0,1],[.055,.82],[.17,.23],[.45,.047],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+v+')')
 c.fillStyle=g;c.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(halo)
 const glows=[],shadows=[]
 for(const [x,z,dx,dz]of [[568.83,-169.82,-1,.105],[568.03,-154.81,-1,.105],[569.06,-145.,1,-.12],[579.83,-143.98,1,-.12],[574.54,-176.04,-.131,-1],[585.97,-177.26,.123,1],[590.13,-172.58,.99,-.118]]){
  const pole=new T.Mesh(new T.CylinderGeometry(.047,.086,3.996,10),new T.MeshBasicMaterial({color:0x585854}))
  pole.position.set(x,2.147,z);group.add(pole)
  const normal=new T.Vector3(dx,0,dz).normalize()
  signalHead(T,group,new T.Vector3(x,3.344,z).addScaledVector(normal,.247),normal)
 }
 for(let [kind,s,l]of furnishings){
  if(kind==='signal'&&s===617&&l<0){
    // TD signal 556.57 / -168.19 is on the far curb. No pole on the unmodelled median.
    const foot=new T.Vector3(556.57,0,-168.19),normal=new T.Vector3(-.994,0,.112)
    for(const [a,b,r]of [[.153,4.16,.054],[.153,.74,.109]]){
      let pole=new T.Mesh(new T.CylinderGeometry(r,r,b-a,14),new T.MeshStandardMaterial({color:0x747779,metalness:.38,roughness:.56}))
      pole.position.copy(foot).setY((a+b)*.5);group.add(pole)
    }
    signalHead(T,group,foot.clone().setY(3.312).addScaledVector(normal,.235),normal)
    continue
  }
  const k=Math.sign(l),offset=l-2.22*k
  const h=kind==='lamp'?8.16:kind==='bus'?3.158:4.426
  unit(s,l,(h+.134)/2,kind==='lamp'?.127:.079,h-.134,kind==='lamp'?.127:.079,0x767573,tube)
  unit(s,l,.323,.193,.38,.193,0x363838,tube)
  unit(s,l,.178,.32,.049,.32,0x43433d)
  shadows.push(at(s,l,.164))
  if(kind==='bus'&&s===803.458){
   busFlag(T,group,s,l,at,['北海中心','CNT Tower',['11','25','25A','37A','75','90','97','679','690','N90','N619']])
   continue
  }
  if(kind==='lamp'){
   unit(s,l,1.026,.184,1.2,.184,0x464845,tube)
   unit(s,(l+offset)*.5,h,.067,.085,2.33,0x999184)
   unit(s,offset,h-.049,.353,.18,1.04,0x55534e)
   unit(s,offset,h-.148,.313,.054,.894,0xffeabe)
   glows.push([at(s,offset,h-.18),s%2<1?0xffcd87:0xffdfa9,3.8])
  }else if(kind==='signal'){
   const f=at(s+.25,l,0).sub(at(s-.25,l,0)).normalize()
   for(const sign of [1,-1]){
    const normal=f.clone().multiplyScalar(sign)
    signalHead(T,group,at(s,l,3.48).addScaledVector(normal,.235),normal)
    glows.push([at(s,l,3.169).addScaledVector(normal,.41),0x46dfae,.52])
   }
  }
 }
 const buffer=new T.BufferGeometry()
 buffer.setAttribute('position',new T.Float32BufferAttribute(P,3));buffer.setAttribute('color',new T.Float32BufferAttribute(K,3));buffer.setIndex(I)
 group.add(new T.Mesh(buffer,mat))
 const shadow=new T.InstancedMesh(new T.PlaneGeometry(1.4,1.35),new T.MeshBasicMaterial({map:tex,color:0x070404,transparent:true,opacity:.9,depthWrite:false}),shadows.length)
 shadows.forEach((v,i)=>shadow.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI/2).setPosition(v)))
 group.add(shadow)
 const m=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 m.setAttribute('lamp',new T.InstancedBufferAttribute(new Float32Array(glows.flatMap(([v,c,w])=>[...v.toArray(),w])),4))
 m.setAttribute('tone',new T.InstancedBufferAttribute(new Float32Array(glows.flatMap(([v,c,w])=>new T.Color(c).toArray())),3))
 m.instanceCount=glows.length
 const flare=new T.Mesh(m,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,
 vertexShader:`attribute vec4 lamp;attribute vec3 tone;varying vec3 tint;varying vec2 v;void main(){
 vec4 p=modelViewMatrix*vec4(lamp.xyz,1.);float d=max(-p.z,.001);
 tint=tone*smoothstep(1.,4.,d)*(1.-smoothstep(80.,320.,d))*min(1.,24./d);
 v=position.xy*2.;p.xy+=position.xy*lamp.w*clamp(d*.036+.52,.5,2.8);gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec3 tint;varying vec2 v;void main(){float r=length(v);gl_FragColor=vec4(tint*(.86*exp(-r*12.)+.107*exp(-r*3.81)+.14*exp(-abs(v.y)*94.-abs(v.x)*4.)),1.-smoothstep(.72,1.,r));}`}))
 flare.frustumCulled=false;group.add(flare)
}
