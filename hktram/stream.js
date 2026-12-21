import {sectors} from './sectors.js?v=3122-a29c0bc8'
import {night as first} from './night.js'
import {night as last} from './bay/night.js'
export const frame=()=>new Promise(ok=>requestAnimationFrame(ok))
export async function probes(T,zone){
 const res=await fetch('./'+zone+'-glass.bin')
 if(!res.ok)throw Error('Window reflections unavailable')
 const a=new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 let i=0
 return ()=>{
 const faces=[]
 for(let k=0;k<6;k++){
 let pixels=new Uint8Array(96*96*4)
 for(let j=0;j<pixels.length;j+=4){pixels[j]=a[i++];pixels[j+1]=a[i++];pixels[j+2]=a[i++];pixels[j+3]=255}
 faces.push(new T.DataTexture(pixels,96,96))
 }
 let t=new T.CubeTexture(faces);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.needsUpdate=true
 return t
 }
}
export function stream(T,r,site){
 const live=new Map(),pending=new Map(),worker=new Worker('./decode.js?v=3111r1')
 let west=false,origin=-4,queue=[],busy=false,firstLoad=true,evictions=0
 const required=(lo,hi,range)=>west?lo<origin+285&&hi>origin-range:lo<origin+range&&hi>origin-285
 worker.onmessage=({data})=>{const wait=pending.get(data.name);pending.delete(data.name);data.error?wait.reject(Error(data.name+' '+data.error)):wait.resolve(data)}
 worker.onerror=e=>window.rideError(e.message)
 const request=name=>new Promise((resolve,reject)=>{pending.set(name,{resolve,reject});worker.postMessage(name)})
 async function load([id,lo,hi]){
 const {items,geometry,bitmaps}=await request(id)
 const group=new T.Group(),textures={}
 let batch=0
 for(const [key,im] of Object.entries(bitmaps)){
 const tex=textures[key]=new T.Texture(im)
 if(key.endsWith('.webp'))tex.colorSpace=T.SRGBColorSpace
 tex.flipY=false;tex.anisotropy=4;tex.needsUpdate=true
 r.initTexture(tex)
 if(++batch>=(firstLoad?7:1)){await frame();batch=0}
 }
 let ptr=0
 for(const [bay,map,mask,n] of items){
 const g=new T.BufferGeometry(),data=new T.InterleavedBuffer(new Float32Array(geometry,ptr,n*8),8);ptr+=n*32
 g.setAttribute('position',new T.InterleavedBufferAttribute(data,3,0))
 g.setAttribute('normal',new T.InterleavedBufferAttribute(data,3,3))
 if(bay===3){
  g.setAttribute('color',new T.InterleavedBufferAttribute(data,3,3))
  g.setAttribute('uv',new T.InterleavedBufferAttribute(data,2,6))
  g.computeBoundingSphere()
  const m=new T.MeshBasicMaterial({map:textures[map],side:T.DoubleSide,vertexColors:true})
  m.color.setRGB(4,4,4)
  group.add(new T.Mesh(g,m))
  continue
 }
 if(bay===2){
  g.setAttribute('color',new T.InterleavedBufferAttribute(data,3,3))
  g.computeBoundingSphere()
  group.add(new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})))
  continue
 }
 if(map)g.setAttribute('uv',new T.InterleavedBufferAttribute(data,2,6))
 g.computeBoundingSphere()
 group.add(new T.Mesh(g,(bay?last:first)(T,textures[map]||null,textures[mask]||null)))
 }
 site.add(group);live.set(id,{group,textures,lo,hi});if(!required(lo,hi,430))retire(id,live.get(id))
 }
 function retire(id,{group,textures}){
 group.removeFromParent()
 for(const o of group.children){o.geometry.dispose();o.material.dispose()}
 for(const tex of Object.values(textures)){tex.dispose();tex.image.close()}
 live.delete(id);evictions++
 }
 async function pump(){
 if(busy)return
 busy=true
 try{
 while(queue.length){
 const sector=queue.shift()
 if(!live.has(sector[0])&&required(sector[1],sector[2],410)){
 await load(sector)
 if(firstLoad)window.stage('Street · '+live.size+' / '+(live.size+queue.length))
 await frame()
 }
 }
 }catch(e){window.rideError(e);throw e}finally{busy=false}
 }
 function seek(x,initial=false){
 origin=x
 for(const [id,s] of live)if(s.hi<x-(west?445:306)||s.lo>x+(west?306:445))retire(id,s)
 queue=sectors.filter(([id,lo,hi])=>!live.has(id)&&required(lo,hi,initial?285:405))
 if(west)queue.reverse()
 return pump()
 }
 return {async reset(x,w){firstLoad=true;west=w;await seek(x,true);while(busy)await frame();firstLoad=false},seek,
 ready:x=>sectors.every(([id,l,h])=>l>x+263||h<x-265||live.has(id)),
 stats:()=>({sectors:live.size,evictions,remaining:queue.length,gridX:origin,ids:Array.from(live.keys()).map(n=>parseInt(n)).sort((a,b)=>a-b).join(",")})}
}
