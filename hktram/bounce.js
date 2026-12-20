// A low-resolution reflected view for the aggregate and rail highlights.
// The mesh is static in site coordinates. The reflected camera follows the listener.
import {Reflector} from './Reflector.js'
export function groundReflection(T,renderer,scene,camera,outside,car,panes){
 const proxy=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:512,textureHeight:320,multisample:0})
 proxy.rotation.x=-Math.PI*.5;proxy.position.y=-2.55;proxy.updateMatrixWorld()
 const target=proxy.getRenderTarget()
 target.texture.generateMipmaps=true
 target.texture.minFilter=T.LinearMipMapLinearFilter
 const road=outside.userData.road
 for(const g of outside.userData.streets){
 const uniforms=g.userData.sheen
 uniforms.reflection.value=target.texture
 uniforms.projected.value=proxy.material.uniforms.textureMatrix.value
 uniforms.weight.value=1
 }
 const original=scene.background,black=new T.Color(0x05070a)
 return ()=>{
  scene.updateMatrixWorld(true);camera.updateMatrixWorld()
  car.visible=false;panes.visible=false;outside.userData.streets.forEach(g=>g.visible=false)
  scene.background=black
  proxy.onBeforeRender(renderer,scene,camera)
  scene.background=original
  car.visible=true;panes.visible=true;outside.userData.streets.forEach(g=>g.visible=true)
 }
}
