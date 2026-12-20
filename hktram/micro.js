// Linear data texture, 2.56 m reference field. R aggregate, G mineral mottling, B roughness.
let promise,field
export function loadFinish(T) {
 if(!promise)promise=new T.TextureLoader().loadAsync('./mineral.webp').then(map=>{
  map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;map.colorSpace=T.NoColorSpace
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter
  field=map;return map
 })
 return promise
}
export function finishMap(){return field}

