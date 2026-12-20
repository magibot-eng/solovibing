self.onmessage=async({data:name})=>{
 try{
 const res=await fetch('./sectors/'+name,{signal:AbortSignal.timeout(18000)})
 if(!res.ok)throw Error(res.status)
 const buf=await res.arrayBuffer(),n=new DataView(buf).getUint32(0,true)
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
