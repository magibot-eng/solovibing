// Fitted from the Lands Department 15A street atlas, not a tenancy survey.
// Local X follows the street face from a to b. D is positive out of the facade.
export function rejoin(T,site){
 const root=new T.Group();site.add(root);root.name='Johnston rejoin · opposite curb'
 const cube=new T.BoxGeometry(),batch=new Map(),M=new T.Matrix4(),white=0xc5c3ae
 let origin,angle
 function basis(x,z,X,Z){
 origin=new T.Vector3(x,0,z);angle=Math.atan2(z-Z,X-x)
 }
 const xyz=(x,y,d)=>new T.Vector3(x,y,d).applyAxisAngle(new T.Vector3(0,1,0),angle).add(origin)
 function block(x,y,d,w,h,deep,col){
 if(!batch.has(col))batch.set(col,[])
 const m=new T.Matrix4().makeRotationY(angle);m.scale(new T.Vector3(w,h,deep));m.setPosition(xyz(x,y,d))
 batch.get(col).push(m)
 }
 function frontage(lo,hi,h,n,type){
 const w=hi-lo,m=(lo+hi)/2,gap=w/n
 const frame=type===1?0x564236:0x575550
 block(m,h/2,.041,w,h,.073,type===1?0x39261b:0x192329)
 block(m,.157,.236,w,.108,.414,0x746d63)
 block(m,h,.247,w,.118,.488,0x504943)
 block(m,h-.14,.097,w,.172,.118,0x4c4437)
 for(let i=0;i<=n;i++){
 const x=lo+gap*i
 block(x,h/2,.274,.085,h,.226,frame)
 block(x-.029,h/2,.395,.011,h,.028,0x827768)
 if(i===n)break
 const centre=x+gap*.5
 block(centre,h-.084,.293,.415,.035,.078,type===1?0xffcb84:0xdddbb6)
 block(centre,.406,.139,gap-.122,.319,.096,0x34322d)
 if(type===1){
 for(let s=0;s<3;s++){
 block(centre,.569+s*.388,.135,gap-.11,.053,.125,0x835133)
 for(let k=1;k<5;k++)block(x+gap*k*.2,.683+s*.388,.134,.133,.106+k*.008,.08,[0xa98653,0xcda569,0x835837][(s+k)%3])
 }
 }else if(i===1||i===n-2){
 block(centre,1.15,.128,gap*.61,1.85,.081,0x565650)
 block(centre,1.39,.18,gap*.49,.49,.049,0x172e36)
 block(centre,1.41,.206,gap*.39,.299,.013,0x79919a)
 block(centre,.92,.212,gap*.51,.035,.119,0x9b9b91)
 }else{
 block(centre,1.04,.121,gap-.16,.054,.061,0x6a655e)
 block(centre,.858,.096,gap-.169,.321,.031,0x44403d)
 }
 block(centre,2.138,.319,gap,.035,.063,0x645a52)
 if(i===Math.floor(n*.5))for(let side of [-1,1])block(centre+.078*side,1.29,.358,.022,.684,.037,0xc1b699)
 }
 for(const x of [lo,hi])block(x,h*.5,.222,.126,h,.391,0x756b5d)
 const glass=new T.Mesh(new T.PlaneGeometry(w-.13,h-.25),new T.MeshBasicMaterial({color:0x647680,transparent:true,opacity:.093,depthWrite:false}))
 glass.position.copy(xyz(m,h*.5+.09,.281));glass.rotation.y=angle;root.add(glass)
 }
 function fascia(x,y,w,h,bg,fg,text){
 const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*h/w)
 const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)
 g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(c.height*.56)+'px Helvetica, "PingFang HK"';g.fillStyle=fg;g.fillText(text,320,c.height*.51,571)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
 obj.position.copy(xyz(x,y,.426));obj.rotation.y=angle;root.add(obj)
 block(x,y,.208,w+.054,h+.048,.406,0x49433a)
 }
 basis(533.5405,-168.3112,554.3452,-170.6764)
 frontage(.155,13.106,2.592,8,0);frontage(15.236,19.36,2.579,3,1)
 fascia(9.82,3.51,10.658,1.656,'#791719','#e1caba','BEA 東亞銀行')
 fascia(17.448,3.264,4.576,1.164,'#36221c','#dfcfad','Panash')
 basis(554.315,-170.759,559.062,-171.136)
 frontage(.05,1.912,2.743,1,0);frontage(2.071,4.666,2.645,2,1)
 basis(559.383,-171.032,570.184,-172.266)
 frontage(.128,4.68,2.44,3,0);frontage(5.528,9.236,2.44,3,0)
 fascia(5.363,2.882,10.572,.834,'#bdb6a7','#332c2b','創興銀行 Chong Hing Bank')
 basis(570.184,-172.266,568.324,-188.165)
 frontage(0,2.24,2.464,2,0);frontage(2.406,9.394,3.035,5,0);frontage(9.47,15.81,2.394,4,1)
 for(const [color,entries] of batch){
 const m=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color}),entries.length)
 entries.forEach((v,i)=>m.setMatrixAt(i,v));root.add(m)
 }
}
