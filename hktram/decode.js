async function fetchSector(name){
 const retryStatus=new Set([408,425,429,500,502,503,504])
 const timeout=[12000,9000,9000],delays=[400,1000]
 for(let i=0;i<timeout.length;i++){
  try{
   const res=await fetch('./sectors/'+name,{signal:AbortSignal.timeout(timeout[i])})
   if(!res.ok){const error=Error(res.status);error.httpStatus=res.status;throw error}
   return await res.arrayBuffer()
  }catch(error){
   if(i===timeout.length-1||(error.httpStatus&&!retryStatus.has(error.httpStatus)))throw error
   await new Promise(resolve=>setTimeout(resolve,delays[i]+Math.floor(Math.random()*120)))
  }
 }
}
self.onmessage=async({data:name})=>{
 try{
 const buf=await fetchSector(name),n=new DataView(buf).getUint32(0,true)
 const [items,size,images]=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n)))
 let at=n+4
 const verts=new Response(new Blob([new Uint8Array(buf,at,size)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 at+=size
 const bitmaps={}
 for(const [file,len] of images){
 bitmaps[file]=await createImageBitmap(new Blob([new Uint8Array(buf,at,len)],{type:file.endsWith('.png')?'image/png':'image/webp'}),{colorSpaceConversion:'none'})
 at+=len
 }
 const geometry=await verts
 postMessage({name,items,geometry,bitmaps},[geometry,...Object.values(bitmaps)])
 }catch(e){postMessage({name,error:String(e)})}
}
