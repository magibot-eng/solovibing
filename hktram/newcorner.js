import {shopGlass,shopFinish} from './east.js'
// Swatow Street at The Johnston. See corner.md for dates and measured bounds.
export function maskCorner(T,g,id){
 if(!id?.startsWith('B357641526002')||!g.index)return false
 const p=g.attributes.position,V=g.index,keep=[]
 for(let i=0;i<V.count;i+=3){
  const tri=[V.getX(i),V.getX(i+1),V.getX(i+2)]
  const omit=tri.every(j=>{
   const x=p.getX(j)-84.42,z=p.getZ(j)-23.93
   const U=x*.9942-z*.1074,D=x*.1074+z*.9942
   return U>=-.13&&U<=9.28&&p.getY(j)<=5.41&&((D<.66&&D>-.39)||(D<3.63&&U<.21))
  })
  if(!omit)keep.push(...tri)
 }
 if(keep.length<V.count){g.setIndex(keep);return true}
 return false
}
export function buildCorner(T,site){
 const corner=new T.Group();corner.name='The Johnston · Swatow Street'
 site.add(corner)
 const P=[],C=[],I=[],uv=[],rgb=new T.Color(),cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,10),bulb=new T.SphereGeometry(.5,8,6)
 let a,b,U,V
 function basis(x,z,u,v){a=x;b=z;U=u;V=v}
 function B(x,y,z,w,h,d,c,f=0,geo=cube){
  const start=P.length/3,{position:p,normal:n}=geo.attributes
  rgb.set(c)
  for(let j=0;j<p.count;j++){
   const X=x+w*p.getX(j),Y=y+h*p.getY(j),Z=z+d*p.getZ(j)
   P.push(a+U*X-V*Z,Y,b+V*X+U*Z)
   let shade=(.82-.18*n.getZ(j)+.16*n.getY(j)-.075*n.getX(j))*(1+f*p.getY(j))
   C.push(rgb.r*shade,rgb.g*shade,rgb.b*shade)
   uv.push((X+Z*.68)*.5,(Y-Z*.5)*.5)
  }
  for(let j of geo.index.array)I.push(j+start)
 }
 const tin=0x85817b,stone=0x948678,edge=0xb5a595,wood=0x472d24,dark=0x19181a,iron=0x323034,amb=0xffdb93,light=0xffefc3
 const rod=(x,y,z,r,h,c)=>B(x,y,z,r,h,r,c,0,cylinder)
 function frame(x,y,z,w,h,t,c,d=t){
  for(let k of [-1,1]){
   B(x+k*w/2,y,z,t,h+t,d,c)
   B(x,y+k*h/2,z,w,t,d,c)
  }
 }
 function mat(w,h,fn,opts={}){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
  fn(canvas.getContext('2d'),w,h)
  let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshBasicMaterial({map,...opts})
 }
 function panel(x,y,z,w,h,m,angle=0,flat=false){
  const p=new T.Mesh(new T.PlaneGeometry(w,h),m)
  p.position.set(a+x*U-z*V,y,b+x*V+z*U)
  p.rotation.order='YXZ';p.rotation.y=(flat?0:Math.PI)-Math.atan2(V,U)+angle
  if(flat)p.rotation.x=-Math.PI/2
  corner.add(p)
 }
 const shine=mat(128,128,c=>{
  let g=c.createRadialGradient(64,64,0,64,64,64)
  for(let [r,o] of [[0,.46],[.24,.24],[.7,.042],[1,0]])g.addColorStop(r,'rgba(255,174,88,'+o+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 },{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 shine.opacity=.58
 const shade=shine.clone();shade.opacity=1;shade.blending=T.NormalBlending;shade.color.set(0x050506)
 const glass=shopGlass(T)
 const text=(c,str,x,y,font,color,max)=>{c.textAlign='center';c.textBaseline='middle';c.font=font;c.fillStyle=color;c.fillText(str,x,y,max)}
 const darkplate='#413638'
 const arches=mat(512,256,(c,w,h)=>{
  c.fillStyle=darkplate;c.fillRect(0,0,w,h)
  c.strokeStyle='#ffca2c';c.shadowBlur=12;c.shadowColor='#e28531';c.lineWidth=24
  for(let x of [204,308]){c.beginPath();c.ellipse(x,223,51,182,0,Math.PI,2*Math.PI);c.stroke()}
 })
 const pizza=mat(1024,256,(c,w,h)=>{
  c.fillStyle=darkplate;c.fillRect(0,0,w,h);c.fillStyle='#c92119';c.beginPath();c.arc(233,129,91,0,2*Math.PI);c.fill()
  c.beginPath();c.moveTo(156,149);for(let [x,y] of [[187,123],[202,88],[254,88],[280,118],[311,134],[226,141]])c.lineTo(x,y)
  c.fillStyle='#fff4d9';c.fill()
  c.shadowColor='#ffcca0';c.shadowBlur=8;text(c,'Pizza Hut',593,138,'italic bold 133px Georgia','#fff6df',495)
 })
 const hotel=mat(768,192,(c,w,h)=>{
  c.fillStyle='#382c2b';c.fillRect(0,0,w,h)
  text(c,'the  J O H N S T O N',384,98,'62px Georgia','#f5ddbf',682)
 })
 // A framed directory, two smaller counter cards and several different
 // food photographs approximated with procedural, seeded print textures.
 function artwork(style){
  return mat(384,556,(c,w,h)=>{
   let seed=style*3687+971
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   function oval(x,y,a,b,col){
    c.beginPath();c.ellipse(x,y,a,b,0,0,2*Math.PI);c.fillStyle=col;c.fill()
   }
   const base=c.createLinearGradient(0,0,236,540)
   base.addColorStop(0,['#312524','#8e372b','#282322','#53211a','#43362b','#782f27','#312e27','#c69e66'][style])
   base.addColorStop(1,'#1b1819');c.fillStyle=base;c.fillRect(0,0,w,h)
   function dish(x,y,r){
    c.save();c.translate(x,y);c.rotate(rand()-.5);c.scale(1,.75)
    oval(8,15,r+11,r+11,'#191115');oval(0,0,r+6,r+6,'#efcb98')
    oval(0,0,r,r,'#a75a27');oval(0,0,r*.92,r*.92,'#e6b05e')
    for(let i=0;i<1350;i++){
     const a=rand()*6.283,d=r*Math.sqrt(rand())
     oval(Math.cos(a)*d,Math.sin(a)*d,rand()*.078*r,rand()*.061*r,['#ffcb7b88','#7a361866','#b54a2388','#f7d495aa'][i%4])
    }
    for(let i=0;i<66;i++){
     const a=rand()*6.283,d=r*.824*Math.sqrt(rand())
     const s=(rand()+.25)*r*.076
     oval(Math.cos(a)*d,Math.sin(a)*d,s,s*.84,['#9a2d1a','#692d17','#4d5328','#e5c084'][i%4])
    }
    c.restore()
   }
   function rows(y,n){
    for(let j=0;j<n;j++)for(let k=0;k<2;k++){
     c.fillStyle=j%3?'#d5bd8c':'#f9e1bc';c.fillRect(26+173*k,y+j*13,60+rand()*56,j%3?3:6)
     c.fillRect(151+173*k,y+j*13,17,5)
    }
   }
   if(style===7){
    for(let k=0;k<3;k++){
     const y=119+k*157,x=93+(k%2)*193
     oval(x,y+32,69,20,'#39251b');oval(x,y+20,66,15,'#b66a2c')
     for(let j=0;j<5;j++)oval(x+rand()*8,y+14-j*8,58+rand()*12,8,['#77321a','#ffa634','#5a281b','#737934','#7f3016'][j])
     oval(x,y-26,62,19,'#e6983e')
     for(let i=0;i<50;i++)oval(x-42+84*rand(),y-39+17*rand(),2,1,'#ffe9b2')
     for(let j=0;j<7;j++){c.fillStyle='#f2d59d';c.fillRect(k%2?31:199,y-25+j*10,73+rand()*67,3)}
    }
   }else{
    text(c,'Pizza Hut',192,49,'bold italic 44px Georgia','#fff1d4',276)
    if(style===0||style===3){dish(100,161,63);dish(279,165,68);rows(249,19)}
    if(style===1||style===4){dish(213,260,201);rows(438,6)}
    if(style===2||style===5){rows(101,8);dish(58,339,151);dish(279,421,109)}
    if(style===6){dish(182,153,94);rows(253,8);dish(189,513,150)}
   }
   const px=c.getImageData(0,0,w,h)
   for(let i=0;i<px.data.length;i+=4){let d=rand()*31-16;for(let j=0;j<3;j++)px.data[i+j]+=d}
   c.putImageData(px,0,0)
  })
 }
 const menu=artwork(6),burgers=artwork(7)
 const plank=mat(256,256,(c,w,h)=>{
  c.fillStyle='#f6f3ef';c.fillRect(0,0,w,h)
  for(let n=0;n<750;n++){c.fillStyle='rgba(60,38,29,.045)';c.fillRect((n*111.93)%256,(n*n*.397)%256,1+n%7,n%19)}
 },{vertexColors:true})
 plank.map.wrapS=plank.map.wrapT=T.RepeatWrapping
 basis(84.42,23.93,.9942,-.1074)
 // First floor over the corner and dark upper window framing.
 B(4.47,5.53,.0,9.01,.293,.428,stone)
 for(let y of [5.48,5.63,7.73,7.92,8.51])B(4.47,y,-.19,9.04,.054,.144,edge)
 for(let [x,w] of [[3.08,4.67],[7.65,2.71]]){
  B(x,6.683,-.07,w,1.92,.146,0x392926,.65)
  frame(x,6.67,-.245,w,1.968,.104,stone,.32)
  for(let j=-2;j<=2;j++){
   B(x+j*w*.171,6.839,-.202,.027,1.222,.026,0x3f2a26)
   B(x+j*w*.17,7.405,-.214,.619,.019,.027,0x936a44)
   B(x+j*w*.17,6.316,-.231,.566,.04,.021,0xab7851)
  }
  B(x,6.86,-.167,w-.091,1.335,.038,0x6f4837,1.28)
  for(let k=-1;k<=1;k++){
   B(x+k*w*.267,6.449,-.212,.47,.694,.047,0x34221e,-.51)
   B(x+k*w*.267,7.482,-.194,.025,.338,.026,wood)
   B(x+k*w*.267,7.298,-.222,.123,.063,.051,amb)
   if(x<6)B(x+k*w*.267,6.67,-.254,.034,1.88,.04,0x302329)
  }
  B(x,7.572,-.237,w-.14,.095,.074,0x302526)
  B(x,7.511,-.237,w-.19,.015,.078,0xc3966b)
  for(let n=0;n<3;n++)B(x,6.14+n*.084,-.241,w-.078,.021,.025,0x382626)
  panel(x,6.694,-.278,w-.05,1.876,glass)
 }
 for(let [x,w] of [[3.06,4.61],[7.609,2.72]]){
  B(x,6.007,-.233,w,.336,.084,0x574031)
  B(x,5.853,-.283,w,.074,.176,edge)
  for(let k=-2;k<=2;k++){
   B(x+k*w*.19,6.164,-.241,.247,.226,.062,0x40362b)
   for(let n=0;n<4;n++)B(x+k*w*.19+.031*n,6.273+n*.041,-.247,.109,.07,.092,0x33402a,0,bulb)
  }
 }
 for(let x of [.322,5.816])B(x,6.62,-.16,.793,2.418,.206,stone,.33)
 // Two measured fascia plates at y 3.98–5.35.
 for(let [x,w,m] of [[3.042,4.595,pizza],[7.604,3.101,arches]]){
  B(x,4.644,-.119,w,1.316,.294,wood)
  frame(x,4.647,-.283,w,1.336,.069,edge)
  panel(x,4.647,-.296,w-.073,1.272,m)
  panel(x,4.63,-.326,w,.69,shine)
 }
 B(4.49,3.786,.015,9,.427,.319,stone)
 B(4.49,3.929,-.175,9,.072,.093,edge)
 B(4.49,8.078,-.112,9,.276,.211,stone)
 for(let [x,w] of [[.344,.689],[5.732,.796],[8.871,.188]]){
  B(x,2.06,.012,w,3.86,.363,stone,.31)
  for(let j=0;j<7;j++)B(x,.591+j*.492,-.181,w,.017,.031,0x655748)
  B(x,.261,0,w+.055,.242,.438,0x645b54)
  panel(x,.16,-.066,1.92,1.406,shade,0,true)
 }
 // Projecting McCafe flag and a second blade mounted at the corner.
 for(let [x,flag] of [[6.08,arches],[.354,hotel]]){
   for(let y of [5.807,7.862])B(x,y,-.564,.046,.049,1.183,iron)
   B(x,6.834,-.775,.051,1.993,.698,wood)
   for(let k of [-1,1])panel(x+k*.032,6.911,-.768,.683,.451,flag,-k*Math.PI/2)
 }
 // Ground floor glass, door returns and room behind the entrance.
 B(3.046,.145,2.617,6.073,.052,5.47,0x685042)
 B(3.046,3.58,2.631,6.073,.103,5.47,0x6c4c39)
 for(let k=0;k<21;k++){
  B(.145+k*.273,.173,2.61,.008,.004,5.11,0x392620)
  if(k%3===0)B(3.035,.174,k*.276,6.056,.003,.01,0x291d1b)
 }
 B(3.035,1.913,5.271,6.069,3.51,.162,0x865539,.61)
 B(5.704,1.885,2.593,.41,3.43,5.199,0x875941,.46)
 for(let x of [.718,1.956,3.038,4.114,5.303]){
  B(x,1.881,.042,.086,3.394,.179,iron)
  B(x,1.881,-.052,.017,3.394,.018,tin)
 }
 for(let h of [.203,3.023,3.533])B(3.013,h,.036,4.657,.109,.223,iron)
 for(let i=0;i<9;i++)B(.944+.513*i,3.275,.047,.027,.431,.064,iron)
 panel(3.035,1.794,.101,4.621,3.209,glass)
 for(let k of [-1,1]){
  B(3.037+k*1.07,1.587,.426,.084,2.813,.773,wood)
  frame(3.037+k*.541,1.605,.756,1.064,2.829,.072,iron)
  rod(3.037+k*.102,1.338,.66,.023,.615,tin)
  for(let h of [1.043,1.625])B(3.037+k*.102,h,.703,.042,.044,.126,tin)
  const standX=3.037+k*1.69, standY=k<0?1.046:1.284, width=k<0?.831:.706
  B(standX,.245,.298,width+.098,.127,.422,iron)
  B(standX,.576,.344,.093,.793,.135,iron)
  B(standX,standY,.263,width+.046,1.226,.126,iron)
  frame(standX,standY,.188,width,1.197,.032,tin)
  panel(standX,standY,.172,width-.037,1.15,artwork(k<0?1:2))
  panel(standX,.189,.376,1.34,.632,shade,0,true)
 }
 for(let i=0;i<4;i++){
  let x=1.011+i*1.15
  B(x,2.231,5.132,.998,.834,.081,iron)
  panel(x,2.244,5.078,.891,.73,artwork(i+3))
  rod(x,3.057,2.701,.016,.983,iron)
  B(x,2.561,2.7,.441,.154,.441,0xb24428,0,cylinder)
  B(x,2.459,2.7,.386,.025,.386,light,0,cylinder)
  B(x,1.125,4.486,1.139,.122,.751,0x986447)
  B(x,.634,4.486,1.107,.921,.663,0x692a24)
 }
 for(let j=0;j<2;j++){
  const X=1.488+j*2.903
  panel(X,.179,2.182,2.331,1.739,shade,0,true)
  B(X,1.065,2.182,1.044,.087,.8,0xda8a4e)
  B(X,.682,2.182,.136,.812,.14,iron)
  B(X,.274,2.182,.574,.074,.578,dark)
  for(let k of [-1,1]){
   B(X+k*.651,.491,2.182,.283,.576,.699,0x863222)
   B(X+k*.787,1.071,2.182,.138,.631,.713,0x783629,.43)
  }
  B(X,1.224,2.112,.131,.232,.092,0xefe1b9)
  B(X,1.22,2.059,.10,.154,.016,0x932520)
 }
 panel(3.019,.156,-.137,7.1,4.32,shine,0,true)
 panel(3.019,2.486,2.377,4.6,2.21,shine)
 // Stair entrance to the basement. Recessed directory and promotional stands.
 B(7.443,.15,.966,2.64,.07,2.32,0x635347)
 for(let x of [6.153,8.829]){
  B(x,1.86,1.736,.116,3.43,3.825,0x53423a,.4)
  B(x,1.243,1.171,.177,.061,2.495,tin)
 }
 B(7.483,3.517,1.722,2.742,.13,3.742,wood)
 for(let j=0;j<2;j++){
  B(6.311+j*2.26,1.86,1.614,.233,3.315,3.27,0x755745,-.36)
  B(6.43+j*2.012,1.135,.886,.062,.072,1.795,tin)
  B(6.47+j*1.949,2.62,.365,.085,1.685,.33,0x372522)
 }
 for(let m=0;m<9;m++){
  B(7.51,.19,.11+m*.201,2.181,.007,.018,0x382725)
  B(8.51,.191,.184+m*.189,.166,.008,.021,0xb69146)
 }
 B(7.483,1.805,3.613,2.761,3.667,.17,0x4c3227,.93)
 for(let x of [6.749,7.49,8.237]){
  B(x,3.422,.525,.238,.039,.246,light)
  B(x,2.15,3.487,.689,1.22,.072,0x6f211c)
  for(let j=0;j<9;j++)B(x,2.393-j*.073,3.439,.514,.019,.033,0xfcd795)
  B(x,2.498,3.438,.422,.105,.028,amb)
 }
 for(let k=0;k<4;k++)B(7.478,.197-k*.021,1.874+k*.333,2.613,.11,.331,0x615d5a)
 B(8.19,1.237,.805,.986,1.851,.092,iron)
 B(8.19,.263,.813,1.071,.167,.498,dark)
 frame(8.19,1.237,.743,.93,1.765,.027,wood)
 panel(8.19,.192,.666,1.641,.889,shade,0,true)
 panel(8.19,1.237,.735,.898,1.739,burgers)
 panel(7.482,.169,-.651,4.768,4.571,shine,0,true)
 panel(7.482,2.76,.33,2.636,1.622,shine)
 // Side return looks west down Swatow Street.
 basis(84.42,23.93,-.1074,-.9942)
 B(-1.784,1.871,.076,3.587,3.49,.19,0x604033)
 B(-1.821,2.154,-.096,3.625,3.772,.136,stone)
 B(-1.67,1.901,-.194,2.032,3.417,.083,iron)
 panel(-1.67,1.872,-.241,1.712,2.848,menu)
 frame(-1.67,1.889,-.253,1.994,3.361,.066,edge)
 B(-1.789,4.579,-.197,3.695,1.436,.31,stone)
 panel(-1.706,4.624,-.357,2.74,1.211,pizza)
 B(-1.59,6.646,-.177,3.244,1.832,.107,0x594032,.76)
 frame(-1.59,6.641,-.258,3.141,1.879,.083,edge)
 B(-.48,6.64,-.231,.055,1.882,.031,iron)
 for(let h of [3.62,5.411,7.723])B(-1.764,h,-.214,3.704,.162,.269,stone)
 // Projecting building roundel hangs from a short bracket above the return.
 B(.095,5.429,.115,.13,.123,1.558,0x42372b)
 rod(.091,5.271,-.504,.044,.341,tin)
 const disk=mat(256,256,c=>{
  c.fillStyle='#443f3e';c.beginPath();c.arc(128,128,125,0,Math.PI*2);c.fill();c.lineWidth=5;c.strokeStyle='#b7a690';c.stroke()
  text(c,'the',128,99,'italic 22px Georgia','#f1dec8',60)
  text(c,'JOHNSTON',128,131,'bold 31px Georgia','#f1dec8',209)
 },{alphaTest:.5})
 panel(.084,4.68,-.508,1.127,1.127,disk,-1.571)
 panel(.084,4.68,-.499,1.127,1.127,disk,1.571)
 // Lobby on Swatow Street, continuing around the kink in the podium.
 basis(84.99,29.1,.40265,-.9153)
 B(-2.41,4.2,-.161,5.147,.974,.49,0x392b2b)
 panel(-2.41,4.21,-.414,4.983,.901,hotel)
 B(-2.43,1.832,-.078,4.912,3.41,.167,0x705442,-.52)
 for(let k=0;k<4;k++){
  let x=-.891-k*1.096
  frame(x,1.716,-.198,.955,2.893,.091,iron,.204)
  B(x,1.654,-.17,.864,2.714,.019,0x362d28,.46)
  B(x,2.82,-.204,.881,.153,.049,amb)
  B(x,1.229,-.221,.94,.069,.065,wood)
  rod(x+.245,1.551,-.283,.021,.698,tin)
  panel(x,2.26,-.356,.897,2.325,shine)
 }
 panel(-2.483,.161,-.865,7.2,3.06,shine,0,true)
 // Poles and bilingual blades, approximate positions fitted in frame 029.
 basis(0,0,.9942,-.1074)
 function post(x,z,h){rod(x,h/2+.107,z,.031,h,0x79767a);rod(x,.34,z,.061,.408,0x45494e)}
 function streetSign(en,zh,range){
  return mat(768,160,c=>{
   c.fillStyle='#c5c0b6';c.beginPath();c.moveTo(0,80);c.lineTo(46,3);c.lineTo(722,3);c.lineTo(768,80);c.lineTo(722,157);c.lineTo(46,157);c.closePath();c.fill();c.lineWidth=8;c.strokeStyle='#1b1c1f';c.stroke()
   text(c,en,384,46,'bold 56px Helvetica','#191b20',643)
   text(c,zh,384,119,'bold 56px "PingFang HK"','#191b20',336)
   text(c,range,612,118,'bold 37px Helvetica','#191b20',136)
  },{alphaTest:.46})
 }
 // Local coordinates for free-standing street furniture use x,z ground metres.
 basis(0,0,1,0)
 post(85.248,19.758,2.706)
 panel(85.248,2.591,19.707,2.06,.447,streetSign('Johnston Road','莊士敦道','68–60'),.108)
 post(83.28,21.556,3.241)
 const restriction=mat(256,256,c=>{
  c.fillStyle='#b82e22';c.beginPath();c.arc(128,128,126,0,2*Math.PI);c.fill()
  c.fillStyle='#b4b0a8';c.beginPath();c.arc(128,128,105,0,2*Math.PI);c.fill()
 },{alphaTest:.45})
 panel(83.28,3.004,21.485,.727,.727,restriction)
 panel(83.28,2.445,21.485,.761,.271,mat(512,200,c=>{
  c.fillStyle='#b9b4a9';c.fillRect(0,0,512,200)
  text(c,'Length over',132,53,'bold 45px Helvetica','#201b19',254)
  text(c,'長 度 超 過',132,129,'bold 47px Helvetica','#201b19',243)
  text(c,'10 m',392,95,'bold 83px Helvetica','#201b19',221)
 }))
 panel(83.28,1.921,21.48,.621,.618,mat(256,256,c=>{
  c.fillStyle='#e9e5d4';c.fillRect(0,0,256,256);c.fillStyle='#1c487c';c.fillRect(7,7,242,242)
  c.fillStyle='#eeeada';c.fillRect(114,71,29,144);c.fillRect(59,35,139,51)
  c.fillStyle='#ba3324';c.fillRect(64,40,129,41)
 }))
 post(83.608,24.814,2.78)
 panel(83.55,2.707,24.814,1.716,.39,streetSign('Swatow Street','汕頭街',''),Math.PI/2)
 const hazard=mat(256,241,c=>{
  c.beginPath();c.moveTo(128,10);c.lineTo(245,221);c.lineTo(11,221);c.closePath();c.fillStyle='#eee8df';c.fill();c.strokeStyle='#a3271a';c.lineWidth=18;c.lineJoin='round';c.stroke()
  c.fillStyle='#1b1919';c.fillRect(74,130,107,43);c.fillRect(112,112,31,22)
  for(let j of [97,157]){c.beginPath();c.arc(j,179,11,0,Math.PI*2);c.fill()}
 },{alphaTest:.5})
 for(let [x,z] of [[82.134,27.902],[76.705,27.061]]){
  post(x,z,2.799)
  panel(x,2.741,z-.05,.75,.704,hazard)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('color',new T.Float32BufferAttribute(C,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(I)
 corner.add(new T.Mesh(geo,shopFinish(plank,85.43,1.15)))
 return corner
}
