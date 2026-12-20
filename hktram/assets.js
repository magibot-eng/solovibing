import {GLTFLoader} from './gltf.js'
export async function loadModel(name){
 const loader=new GLTFLoader()
 if(name!=='city'&&name!=='context')return loader.loadAsync('./'+name+'.glb')
 const pieces=await Promise.all([0,1].map(async k=>{
  const response=await fetch('./'+name+'.'+k+'.bin')
  if(!response.ok)throw Error(name+' part '+k+' unavailable')
  return new Uint8Array(await response.arrayBuffer())
 }))
 const bytes=new Uint8Array(pieces[0].length+pieces[1].length)
 bytes.set(pieces[0]);bytes.set(pieces[1],pieces[0].length)
 return loader.parseAsync(bytes.buffer,'./')
}
