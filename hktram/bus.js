// Existing roadside posts on the measured W axis. Common Citybus profile after Oct 2026 CNT Tower.
export function busFlag(T,parent,s,l,at,stop){
 const [zh,en,lines]=stop
 const root=new T.Group(),f=at(s+.2,l,0).sub(at(s-.2,l,0))
 root.name=en;root.position.copy(at(s,l,0));root.rotation.y=Math.atan2(-f.z,f.x);parent.add(root)
 const box=new T.BoxGeometry(),C=new T.Color(),points=[],normals=[],cols=[],ids=[]
 function add(x,y,z,w,h,d,col,cyl=false){
  const g=cyl?new T.CylinderGeometry(.5,.5,1,14):box
  const a=g.attributes.position,n=g.attributes.normal,k=points.length/3;C.set(col)
  for(let i=0;i<a.count;i++){
   points.push(x+w*a.getX(i),y+h*a.getY(i),z+d*a.getZ(i))
   normals.push(n.getX(i),n.getY(i),n.getZ(i));cols.push(C.r,C.g,C.b)
  }
  for(const i of g.index.array)ids.push(k+i)
 }
 const steel=0x858481
 add(0,3.152,0,.091,.074,.091,0x444d54,true)
 for(let y of [1.016,1.908,2.451,2.812]){
 add(0,y,0,.105,.048,.105,steel,true)
 add(.086,y,0,.162,.041,.053,0x505a61)
 add(.055,y,.042,.027,.024,.019,0x36393e)
 }
 add(.356,2.662,0,.546,.649,.039,0xd6a61a)
 add(0,1.307,0,.391,1.089,.143,0x1c5189)
 add(0,1.309,0,.342,1.018,.153,0xdbd8bf)
 add(.169,2.018,0,.51,.232,.052,0xe3ba36)
 add(0,.708,0,.119,.049,.119,0x414853,true)
 const g=new T.BufferGeometry()
 for(const [key,list]of [['position',points],['normal',normals],['color',cols]])g.setAttribute(key,new T.Float32BufferAttribute(list,3))
 g.setIndex(ids)
 root.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.51,metalness:.24})))
 const c=document.createElement('canvas');c.width=512;c.height=1024
 const a=c.getContext('2d');a.fillStyle='#ffdb33';a.fillRect(0,0,512,1024);a.textAlign='center'
 function label(t,x,y,size,w,col){a.font='bold '+size+'px Helvetica,"PingFang HK",sans-serif';a.fillStyle=col;a.fillText(t,x,y,w)}
 label('城巴 Citybus',271,47,34,238,'#2d5079')
 label(zh,256,114,62,473,'#253858');label(en,256,168,53,479,'#254471')
 for(let i=0;i<lines.length;i++){
 const x=16+i%3*157,y=187+Math.floor(i/3)*102,n=lines[i]
 a.fillStyle=n.startsWith('N')?'#14213d':Number(n)>600?'#a22724':'#215fa4';a.fillRect(x,y,152,98)
 label(n,x+76,y+81,92,145,n.startsWith('N')?'#f9d840':'#fffbe5')
 }
 a.fillStyle='#e0dcc8';a.fillRect(0,610,512,414)
 for(let j=0;j<2;j++){
 const x=j*256
 a.fillStyle='#22518a';a.fillRect(x,610,5,414)
 a.fillStyle='#fcda3b';a.fillRect(x+6,615,243,51);label(lines[j]||'',x+124,657,42,226,'#213873')
 for(let i=0;i<30;i++){a.fillStyle=i%6?'#847c6c':'#365b7b';a.fillRect(x+24,680+i*11,139+i%4*19,i%6?2:5)}
 }
 const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 const mat=new T.MeshBasicMaterial({map:texture,color:0xbec4cf})
 for(const [x,y,z,w,h,top,btm] of [[.356,2.662,.021,.538,.644,0,610],[0,1.309,.079,.335,1.012,610,1024],[.169,2.018,.028,.502,.223,614,670]]){
 for(let side of [-1,1]){
 const geo=new T.PlaneGeometry(w,h),uv=geo.attributes.uv
 for(let k=0;k<4;k++)uv.setY(k,1-(uv.getY(k)?top:btm)/1024)
 const obj=new T.Mesh(geo,mat);obj.position.set(x,y,side*z);if(side===-1)obj.rotation.y=Math.PI;root.add(obj)
 }}
}
