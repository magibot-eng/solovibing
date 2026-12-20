// Wall 183. Local distances increase east, leftwards from the tram.
export function buildJohnston(T,site){
 const root=new T.Group();site.add(root)
 root.position.set(253.5747,0,5.1946);root.rotation.y=Math.atan2(.12113,.99264)
 root.name='Johnston · CHI Residences · street level'
 const branch=new T.Group();site.add(branch);branch.position.set(451.9096,0,-47.8356);branch.rotation.y=Math.atan2(.53684,.84368);branch.name='Chinachem Johnston Plaza · shop 2';let current=root
 const boxMesh=new T.BoxGeometry(),materials=new Map(),m=new T.Matrix4()
 function block(x,y,d,w,h,depth,color){
 if(!materials.has(color))materials.set(color,[])
 materials.get(color).push([x,y,-d,w,h,depth])
 }
 function panel(x,y,d,w,h,n,paint){
 const c=document.createElement('canvas');c.width=n;c.height=Math.round(n*h/w)
 const g=c.getContext('2d');g.scale(c.width/w,c.height/h);paint(g,w,h)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,alphaTest:.35}))
 p.position.set(x,y,-d);p.rotation.y=Math.PI;current.add(p)
 }
 function text(g,s,x,y,h,w,color='#fff8db',font='Helvetica'){
 g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font='bold '+(h*100)+'px "'+font+'", "PingFang HK", sans-serif'
 g.save();g.translate(x,y);g.scale(.01,.01);g.fillText(s,0,0,w*100);g.restore()
 }
 const brick=0x814431,black=0x211d1c
 for(let [x,w] of [[13.92,.62],[19.72,.46]]){
  block(x,1.47,.05,w,2.7,.16,0x51372d)
  for(let j=0;j<29;j++)for(let a=0;a<3;a++)block(x-w*.5+(a+.5)*w/3,.24+j*.088,.14,w/3-.009,.078,.036,[brick,0x79422e,0x6d3b2e][(j*73+a*29)%3])
 }
 block(16.79,4.037,.172,6.39,1.986,.425,black)
 panel(16.79,4.105,.39,6.32,1.267,1536,(g,w,h)=>{
 let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#821812');gr.addColorStop(.64,'#cf3526');gr.addColorStop(1,'#9e2413')
 g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#ffb335';g.fillRect(0,h-.093,w,.093)
 g.fillRect(2.33,0,1.32,h);g.fillStyle='#cd3422';g.fillRect(2.398,0,1.19,.914)
 text(g,'SUKIYA',1.22,.44,.39,1.91)
 text(g,'すき家',3,.37,.37,1.07,'#fff8eb','Hiragino Mincho ProN')
 text(g,'SUKIYA',3,.715,.108,.79)
 text(g,'牛丼・咖喱',4.9,.43,.33,2.14)
 })
 block(16.06,3.207,.473,1.41,.196,.64,0x9b2019)
 panel(16.06,3.207,.80,1.37,.182,384,(g,w,h)=>text(g,'SUKIYA',w*.5,h*.52,.122,.61))
 block(14.38,1.667,.157,.935,1.49,.109,black)
 panel(14.38,1.667,.217,.81,1.36,288,(g,w,h)=>{
 g.fillStyle='#dec79e';g.fillRect(0,0,w,h);g.fillStyle='#b5261b';g.fillRect(0,0,w,.16)
 for(let i=0;i<10;i++){const x=.203+(i%2)*.408,y=.283+Math.floor(i/2)*.228
 for(const [r,col] of [[.136,'#532520'],[.122,'#f5e7cf'],[.102,'#a55e28']]){
 g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,r*.66,0,0,7);g.fill()}
 g.fillStyle=i%2?'#639048':'#ca3221';g.fillRect(x+.024,y-.037,.053,.042)
 }
 })
 for(let j=0;j<6;j++)block(17.39+j*.354,.59,.025,.025,.85,.031,black)
 // East end of the same measured wall. Level break, metal transom and recessed branch.
 block(30.23,3.532,.061,9.33,.102,.15,0x4a4944)
 for(let i=0;i<7;i++){
 block(16.76,1.064+i*.18,-.188,1.02,.055,.08,0x56372d)
 block(17.74+i*.274,1.335,-.14,.18,.236,.103,0xaa884b)
 }
 for(let j=0;j<3;j++){
 block(17.85+j*.625,1.844,-.072,.512,.648,.015,0xede1bd)
 block(17.85+j*.625,2.041,-.054,.49,.149,.012,0x932823)
 }
 for(let [x,w] of [[25.8,.18],[28.06,.11],[30.47,.108],[32.72,.11],[34.8,.16]]){
 block(x,1.82,.036,w,3.365,.139,0x899089)
 block(x-.031,1.81,.111,.023,3.316,.016,0xc8d0bd)
 }
 for(let j=0;j<13;j++){
 const x=28.395+j*.292,h=.393+j*.188
 block(x,h,-.663,.3,.202,.82,0x9d9586)
 block(x,h+.104,-.662,.301,.022,.825,0xb6ac9a)
 if(j%3===0)block(x,h+.517,-.252,.028,.946,.028,0xbdb5ac)
 }
 for(let y of [.237,.829,1.366]){
 let rail=new T.Mesh(new T.CylinderGeometry(.022,.022,4.344,9),new T.MeshBasicMaterial({color:0x938674}))
 rail.position.set(30.147,y+1.137,.238);rail.rotation.z=-1;root.add(rail)
 }
 block(32.715,2.732,-.66,1.411,.22,.82,0x8c857c)
 for(let i=0;i<12;i++)block(32.23+i*.151,1.43,-.42,.034,2.42,.103,0x887e6c)
 for(let i=0;i<7;i++)block(27.34+i*.884,3.113,-.423,.408,.062,.069,0xdfcfaf)
 for(let i=0;i<3;i++)block(33.675+i*.371,1.37,.018,.287,.102,.018,0x629852)
 function finish(){
 for(const [color,list] of materials){
 const mesh=new T.InstancedMesh(boxMesh,new T.MeshBasicMaterial({color}),list.length)
 list.forEach(([x,y,z,w,h,d],i)=>mesh.setMatrixAt(i,m.makeScale(w,h,d).setPosition(x,y,z)))
 current.add(mesh)
 }
 materials.clear()
 }
 finish()
 current=branch
 // Wall 633. The source face extends across the two main entrance bays.
 block(5.694,3.477,.046,11.37,.664,.124,0x201f21)
 panel(4.377,3.511,.116,4.461,.567,812,(g,w,h)=>{
  g.shadowColor='#ecca8d';g.shadowBlur=4
  text(g,'McDonald’s',w*.5,h*.524,.487,3.857,'#efdfc7')
 })
 for(let n=0;n<8;n++)block(10.69,3.216+.068*n,.12,1.25,.028,.057,0x363334)
 for(let n=0;n<4;n++){
  const x=3.472+n*.707
  block(x,1.047,-.602,.531,.832,.371,0x4b3731)
  block(x,1.452,-.602,.64,.042,.416,0x928677)
  block(x,1.637,-.54,.323,.205,.089,0x211f24)
  block(x,1.64,-.492,.257,.137,.014,0x676965)
 }

 const ink=0x27231f
 block(5.71,3.069,.081,11.41,.163,.217,0xb7b1a0)
 block(2.31,2.954,.109,4.25,.148,.237,0xe1cd9d)
 for(const a of [.09,2.19,4.34,6.69,8.44,10.03,11.31])block(a,1.562,.024,.079,2.82,.159,ink)
 for(let i=0;i<21;i++)block(6.9+i*.057,1.54,-.175,.039,2.72,.15,0xc9a23a)
 block(2.814,1.38,-.28,1.003,2.43,.235,0xd5d0c7)
 for(let j=0;j<3;j++)block(2.81,.942+j*.57,-.145,.956,.014,.044,0x71695e)
 block(1.172,1.42,.071,.694,1.315,.15,ink)
 panel(1.172,1.42,.149,.62,1.229,224,(g,w,h)=>{
 g.fillStyle='#cd4a2b';g.fillRect(0,0,w,h)
 for(let j=0;j<5;j++){g.fillStyle=j%2?'#f7b652':'#f0da9b';g.beginPath();g.ellipse(.307,.166+j*.203,.185,.086,0,0,7);g.fill()}
 })
 for(let i=0;i<4;i++){
 block(5.12+i*.385,1.253,.034,.022,.853,.048,0xb5aa8b)
 block(7.77+i*.86,.773,-.53,.8,.08,.56,0x846044)
 block(7.77+i*.86,.476,-.53,.073,.572,.12,ink)
 }
 block(9.62,.93,.122,3.39,.048,.085,0x959293)
 for(let j=0;j<5;j++)block(8.04+j*.801,.549,.123,.026,.784,.055,0x86817b)
 finish()
}
