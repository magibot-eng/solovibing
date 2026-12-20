// Landmarks on the south side of Johnston Road. Local x east, z south.
// Alignment, reference dates and exclusions are recorded in horizonShop.md.
import {shopGlass,shopFinish} from './east.js'
export function maskHorizon(T,g,id){
 if(!id?.startsWith('B35827152810')||!g.index)return false
 const p=g.attributes.position,k=g.index,out=[]
 // Replace exactly the three triangles directly behind Maple's display.
 for(let i=0;i<k.count;i+=3){
  const tri=[k.getX(i),k.getX(i+1),k.getX(i+2)]
  const face=tri.every(v=>p.getX(v)>=141.48&&p.getX(v)<=157.45&&p.getY(v)<2.8&&
    Math.abs(p.getZ(v)-17.84+(p.getX(v)-141.5)*.11495)<.06)
  if(!face)out.push(...tri)
 }
 if(k.count-out.length!==9)return false
 g.setIndex(out)
 return true
}
export function buildHorizon(T,site){
 const group=new T.Group();group.name='Lee Tung Avenue to Tai Yuen Street';site.add(group)
 const pos=[],idx=[],col=[],rgb=new T.Color(),cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(.5,0)
 let seed=997,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let ox,oz,u,v,L
 function axis(x,z,X,Z){ox=x;oz=z;L=Math.hypot(X-x,Z-z);u=(X-x)/L;v=(Z-z)/L}
 function B(x,y,z,w,h,d,c,fade=0,geo=cube){
  const p=geo.attributes.position,n=geo.attributes.normal,t=pos.length/3
  rgb.set(c)
  for(let i=0;i<p.count;i++){
   const X=x+p.getX(i)*w,Z=z+p.getZ(i)*d
   pos.push(ox+X*u-Z*v,y+p.getY(i)*h,oz+X*v+Z*u)
   const a=(.81+.15*n.getY(i)-.19*n.getZ(i)+.17*n.getX(i))*(1+fade*p.getY(i))
   col.push(rgb.r*a,rgb.g*a,rgb.b*a)
  }
  if(geo.index)for(let k of geo.index.array)idx.push(k+t)
  else for(let k=0;k<p.count;k++)idx.push(k+t)
 }
 const steel=0x64636a,frame=0x27262c,pearl=0xb6afa4,lamp=0xffe3b6,ink=0x171b20
 const glass=shopGlass(T)
 const pebble=new T.DodecahedronGeometry(.5)
 const speckled=texture(384,384,c=>{
  c.fillStyle='#fff9f4';c.fillRect(0,0,384,384)
  for(let j=0;j<5200;j++){
   c.fillStyle='rgba(50,39,31,'+rand()*.112+')'
   c.fillRect(rand()*384,rand()*384,1+rand()**3*7,rand()**4*19)
  }
 },{vertexColors:true})
 speckled.map.wrapS=speckled.map.wrapT=T.RepeatWrapping
 function face(x,y,z,w,h,m,ground=false){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),m)
  o.position.set(ox+x*u-z*v,y,oz+x*v+z*u)
  o.rotation.order='YXZ';o.rotation.y=(ground?0:Math.PI)-Math.atan2(v,u)
  if(ground)o.rotation.x=-Math.PI/2
  group.add(o)
 }
 function texture(w,h,paint,opts={}){
  const c=document.createElement('canvas');c.width=w;c.height=h
  paint(c.getContext('2d'),w,h)
  let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return new T.MeshBasicMaterial({map:t,...opts})
 }
 const halo=texture(128,128,c=>{
  let g=c.createRadialGradient(64,64,1,64,64,64)
  for(let [a,b] of [[0,.48],[.24,.22],[.77,.031],[1,0]])g.addColorStop(a,'rgba(255,191,105,'+b+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 },{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const soot=halo.clone();soot.color.setHex(0x0d0c12);soot.blending=T.NormalBlending;soot.opacity=.92
 function trim(x,y,z,w,h,t,c,d=t){
  for(let k of [-1,1]){B(x,y+k*h/2,z,w+t,t,d,c);B(x+k*w/2,y,z,t,h,d,c)}
 }
 function board(x,y,z,w,h,s,bg,fg,font='bold 107px Helvetica'){
  B(x,y,z,w+.077,h+.093,.182,frame)
  const m=texture(640,144,(c,w,h)=>{
   c.fillStyle=bg;c.fillRect(0,0,w,h)
   c.font=font;c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
   c.shadowColor=fg;c.shadowBlur=3;c.fillText(s,320,77,592)
  })
  face(x,y,z-.108,w,h,m)
 }
 function pane(x,y,z,w,h,c,ac=false){
  B(x,y,z,w,.99*h,.124,c,.67)
  trim(x,y,z-.091,w,h,.055,steel)
  B(x,y+.248*h,z-.096,w,.039,.05,steel)
  for(let d of [-.183,.183])B(x+w*d,y,z-.096,.031,h,.055,steel)
  B(x,y-.51*h,z-.118,w+.15,.088,.21,0xa09891)
  if(ac){
   B(x+w*.214,y-.5*h,z-.317,.672,.391,.621,0x777275)
   for(let i=0;i<5;i++)B(x+w*.214,y-.5*h-.122+i*.061,z-.631,.573,.031,.035,0x27262b)
  }
 }
 function shutter(x,y,z,w,h){
  B(x,y,z,w,h,.11,0x45454c,-.75)
  for(let j=-h*.5;j<h*.5;j+=.109)B(x,y+j,z-.062,w,.021,.049,0x636367)
  trim(x,y,z-.085,w,h,.065,frame)
 }
 function foliage(x,z,h,r){
  for(let n=0;n<46;n++){
   let a=rand()*6.283,b=rand()**.45*r
   B(x+Math.sin(a)*b,h+.53*(r-b)+rand()*.36,z+Math.cos(a)*b,.673,.689,.613,[0x2c3c22,0x525934,0x4d5739,0x344a31][n%4],.9,ball)
  }
 }
 // B357981516602063C0. Side of the stepped portal photographed in frame 034.
 axis(118.9,26.84,117.46,40.14)
 for(let j=0;j<4;j++){
  let a=1.88+j*3.19
  B(a,7.81,-.087,.52,14.41,.406,0x9d9585,-.54)
  for(let h of [7.61,11.62]){
   pane(a+1.51,h,-.088,2.14,3.21,0x4d4033)
   B(a+1.51,h-1.579,-.216,2.086,.066,.069,lamp)
   face(a+1.51,h-1.181,-.301,2.54,2.086,halo)
  }
  B(a,5.1,-.287,.403,.107,.12,lamp)
 }
 axis(118.9,26.84,131.84,25.46)
 for(let x of [3.85,6.51,9.17]){
  pane(x,8.146,2.904,2.108,3.67,0x886342)
  pane(x,12.047,2.904,2.108,3.19,0x5b493e)
  B(x,6.29,2.71,2.241,.049,.043,lamp)
 }
 for(let x of [2.42,5.13,7.88,10.589]){
   B(x,10.406,2.717,.195,9.454,.393,0x9b8872,.456)
   B(x,10.424,2.521,.069,9.448,.041,0xdab992,.753)
 }
 for(let h of [6.304,10.039,13.991])B(6.5,h,2.685,8.13,.087,.211,0xcead83)
 // Low planting strip in the pedestrian entry. No additional shop identity is inferred.
 B(6.509,5.875,2.711,8.376,.249,.583,pearl)
 // Planted edge and photographed double-happiness installation.
 B(12.54,.424,-2.26,2.814,.55,3.19,0x595245,.55)
 foliage(12.42,-2.141,1.024,1.22)
 for(let j of [0,1]){
  let x=11.836+j*1.008
  B(x,2.513,-1.327,.177,4.286,.177,0x382e29)
  for(let n=0;n<42;n++){
   let a=rand()*6.283,r=rand()*1.216
   B(x+Math.cos(a)*r,4.299+rand()*1.955,-1.327+Math.sin(a)*r,.741,.784,.664,[0x203223,0x484d29,0x2d3924][n%3],.64,ball)
  }
 }
 B(14.98,.276,-3.23,3.531,.269,1.44,0x755441)
 const red=0xaf201c
 for(let x of [14.18,15.78]){
  for(let y of [1.675,2.98])B(x,y,-3.285,1.58,.174,.651,red)
  for(let y of [.947,2.348])trim(x,y,-3.285,1.102,.398,.184,red,.651)
  for(let y of [1.41,2.692])B(x,y,-3.285,1.31,.176,.646,red)
  B(x,2.926,-3.285,.172,.776,.647,red)
  for(let s of [-1,1])B(x+s*.317,1.914,-3.285,.183,.368,.649,red)
 }
 face(14.76,.164,-3.4,5.721,3.97,halo,true)
 // Retaining planter leading into the pedestrian street on the west wall of Chiu Hin Mansion.
 axis(141.5,17.84,143.04,29.91)
 B(6.12,3.221,.054,12.069,6.127,.42,0x595b5a,.664)
 B(6.12,6.291,.017,12.073,.109,.216,0x877c6f)
 for(let h=0;h<6;h++){
  let j=1.086+1.91*h
  B(j,1.661,.116,.067,3.211,.069,0x5b554f)
  foliage(j,.137,6.397,.491)
 }
 for(let x of [2.15,8.794]){
  B(x,1.636,.422,.162,3.091,.152,0x372d29)
  for(let n=0;n<36;n++){
   let a=rand()*6.283,r=.87*rand()
   B(x+Math.cos(a)*r,2.95+rand()*1.73,.422+Math.sin(a)*r,.79,.815,.794,[0x273525,0x4e4d28,0x37482b][n%3],.58,ball)
  }
 }
 B(6.12,.383,.639,11.637,.611,1.25,0x726961,.42)
 for(let j=0;j<8;j++)foliage(1.06+1.427*j,.669,.877,.627)
 for(let x of [1.851,6.121,10.46]){
  B(x,.706,1.247,.145,.085,.15,lamp)
  face(x,1.31,1.36,3.11,2.891,halo)
 }
 // B358271528101063C0, 94–102 Johnston Road. The lower curtain wall was offset behind a long fascia.
 axis(141.5,17.84,157.42,16.01)
 B(8,.147,2.318,16.09,.045,4.79,0x9b7858)
 B(8,2.601,2.244,16.087,.069,4.936,0xcaaf8c)
 B(8,1.413,4.693,16.05,2.63,.162,0xa58671,.595)
 for(let x of [.082,15.948])B(x,1.394,2.3,.175,2.616,4.726,0xb69574,.63)
 // Background rails alternate with low tables. Tapered shoulder profile and fold ridges share the parent batch.
 const cloth=new T.BoxGeometry(1,1,1,1,5,4)
 const pv=cloth.attributes.position
 for(let k=0;k<pv.count;k++){
   let y=pv.getY(k),z=pv.getZ(k),x=pv.getX(k)
   pv.setXYZ(k,x*(.75+.27*Math.cos(z*19)+.18*Math.sin(11*y+z*7)),y-.031*Math.sin(z*9),z*(y>.45?.21:y>.24?.942:1-.24*Math.cos(4*y)))
 }
 cloth.computeVertexNormals()
 const dyes=[0x873e32,0xdabf93,0x162234,0x967569,0x524333,0x5d4834,0x848378,0x93544b,0x363a46]
 for(let j=0;j<8;j++){
  let x=1.01+j*1.97,z=1.77+(j%3)*.622
  B(x,2.527,1.151,.306,.041,.172,lamp)
  B(x,2.516,3.426,.246,.047,.196,lamp)
  const count=[7,4,9,0,7,3,0,6][j]
  if(count){
   B(x,1.974,z,1.685,.032,.035,steel)
   for(let k of [-1,1])B(x+k*.79,1.078,z,.039,1.819,.042,steel)
  }else{
   B(x,.562,1.35,1.568,.1,.806,0x87553c)
   for(let q of [-.617,.617])B(x+q,.359,1.35,.058,.395,.566,0x59453a)
   for(let t=0;t<3;t++)for(let m=0;m<4-t%2;m++)B(x+.477*(t-1),.651+m*.083,1.36,.408,.078,.542,dyes[(t+j+m)%9],.43)
  }
  for(let k=0;k<10;k++){
   const noise=rand(),choice=rand()
   if(k>=count)continue
   const step=(k+.5)/count-.5,X=x+step*1.367,H=.72+.47*noise+.158*Math.sin(j*1.54)
   B(X,1.912,z,.021,.149,.038,steel)
   B(X,1.851-H*.5,z,.089+choice*.071,H,.526,dyes[(j*2+Math.floor(k*.55))%9],.53,cloth)
   if(count<6)B(X-.016,1.588,z-.197,.036,.069,.085,0xb6a998)
  }
  face(x,.177,z,2.559,1.583,soot,true)
  if(j%3!==1)face(x,2.187,.411,1.492,1.326,halo)
  B(x,1.934,4.021,1.849,.054,.561,steel)
  for(let q=0;q<6;q++){
   const h=.783+.351*Math.cos(q*1.611+j*.875)
   B(x-.735+q*.293,1.837-h*.5,4.09,.199,h,.497,dyes[(q+j)%9],.61,cloth)
  }
 }

 for(let x of [0,1.977,4.331,6.568,8.804,10.976,13.367,16.029])B(x,1.361,-.089,.079,2.611,.111,steel)
 for(let x of [5.145,11.347]){
  B(x,1.427,-.162,.866,2.656,.267,pearl)
  for(let j=0;j<15;j++)B(x,.34+j*.155,-.302,.682,.157,.031,j%2?0x43572b:0x586133)
 }
 face(8,1.354,-.043,15.884,2.343,glass)
 B(8,.208,-.145,16.1,.115,.265,ink)
 B(8,3.557,-.678,16.085,1.566,1.729,0x676971,.16)
 const brand=texture(428,187,(c,w,h)=>{
   c.fillStyle='#797879';c.fillRect(0,0,w,h)
   c.fillStyle='#ca2243';c.shadowBlur=5;c.shadowOffsetY=4;c.shadowColor='#351523';c.font='bold 142px Helvetica';c.textAlign='center';c.fillText('maple',214,131,409)
 })
 face(8.238,3.529,-1.562,2.482,1.085,brand)
 for(let i=1;i<10;i++)B(i*1.593,3.563,-1.548,.012,1.484,.018,0x585457)
 B(8,4.303,-1.536,16.036,.061,.128,0x666364)
 for(let j=0;j<19;j++)B(.419+j*.846,2.718,-.82,.206,.03,.168,lamp)
 for(let x of [2.66,7.91,13.421])face(x,.158,-.751,8.95,4.714,halo,true)
 B(3.213,5.612,.129,6.522,1.68,.53,0x787575,-.3)
 for(let i=0;i<24;i++)B(.08+i*.271,6.58,-.096,.029,.59,.05,0x5e5952)
 B(3.15,6.906,-.097,6.482,.047,.051,0x696763)
 // Side-wall green smear in the capture is a planted strip seen end-on.
 B(.11,3.462,-.677,.18,1.74,1.788,0x706967)
 // Two projecting window bands and a service recess, measured on the GLB.
 for(let [x,z,X,Z] of [[146.56,15.14,151.57,14.56],[154.20,14.26,159.25,13.68]]){
  axis(x,z,X,Z)
  B(L/2,13.944,-.023,L,18.782,.082,0x585867,-.27)
  for(let j=0;j<6;j++){
   let h=7.461+j*2.951
   for(let t of [1.368,3.81]){
    pane(t,h,-.14,1.862,1.472,j===0&&x<150?0x173535:rand()<.132?0xc5a177:0x23313b,t>3&&j%3===2)
   }
   B(.192,h,-.114,.049,2.969,.081,0x666466)
  }
  B(L/2,4.656,-.176,L,.189,.334,steel)
  B(L/2,22.99,-.046,L,.139,.118,0x4f535d)
 }
 // West elevations seen end-on from 41E. Planes from B358271528101063C0.
 // The narrow atlas strips show paired service bays, a recessed flank
 // and repeated small condensers. Exterior fittings are estimates.
 function serviceUnit(x,y,z,width){
  B(x,y,z,width,.462,.463,0x75746f,-.27)
  B(x,y,z-.237,width-.072,.367,.022,0x252932)
  for(let j=-2;j<3;j++)B(x,y+j*.062,z-.262,width-.105,.024,.027,0x7b7771)
  for(let k of [-1,1]){
   B(x+k*width*.39,y-.258,z,.056,.054,.594,0x3a3a3d)
   B(x+k*width*.39,y-.392,z+.162,.053,.349,.072,0x3d4146)
  }
 }
 function upperService(A,Z,X,Q,N,darkReturn){
  axis(A,Z,X,Q)
  const base=darkReturn?7.98:6.871, top=darkReturn?52.26:61.82
  B(L*.5,(base+top)*.5,-.038,L+.037,top-base,.113,darkReturn?0x36373e:0x56555d,.18)
  if(!darkReturn){
   // Lower service return and sill behind Maple's projecting canopy.
   B(L*.5,5.711,-.062,L+.027,2.348,.134,0x56555d,.411)
   B(L*.5,4.662,-.131,L+.075,.176,.347,0x41404c)
   B(L*.5,6.785,-.143,L+.052,.139,.219,0x646164)
   for(let t of [.152,L*.429,L-.163])B(t,5.766,-.151,.071,2.25,.112,0x3f4146)
  }
  for(let [x,r] of [[.164,.069],[L-.174,.052],[L*.429,.042]]){
   B(x,(base+top)*.5,-.169,r,top-base,r,0x43424a,-.21)
  }
  for(let i=0;i<N;i++){
   const h=8.094+i*2.956,lit=i===3||i===8||i===14
   if(h<base+.31)continue
   B(L*.5,h-.978,-.112,L,.07,.078,darkReturn?0x313139:0x67616a)
   for(let [x,width] of [[L*.238,1.207],[L*.634,.716]]){
    const low=darkReturn?0x212632:0x293039
    B(x,h,-.169,width,1.352,.107,lit&&x>L*.4?0x896749:low,.62)
    trim(x,h,-.247,width,1.352,.056,0x68646b,.071)
    B(x,h+.287,-.283,width,.043,.067,0x757075)
    B(x-.079,h,-.256,.039,1.333,.059,0x666368)
    B(x,h-.707,-.236,width+.17,.092,.311,0x756e6c)
    if(i%3===0){
     for(let k=0;k<4;k++)B(x,h+.534-k*.082,-.242,width-.109,.042,.021,0x5e5754)
    }
   }
   if(i<10||i%2===0)serviceUnit(L*.634,h-.449,-.505,.722)
   if(!darkReturn&&i%3!==1)serviceUnit(L*.238,h-.445,-.492,.739)
   for(let x of [.174,L-.178,L*.429])B(x,h-.899,-.164,.136,.072,.179,0x635954)
  }
 }
 axis(141.50,17.84,146.81,17.27)
 B(L*.5,4.647,-.061,L+.034,.352,.294,0x514f51)
 B(L*.5,4.784,-.152,L+.066,.103,.284,0x74706e)
 B(5.126,5.783,-.018,.433,2.206,.199,0x747074)
 for(let i=0;i<5;i++)B(.584+i*1.04,4.459,-.203,.157,.103,.526,0x4c4541)
 upperService(147.25,21.07,146.56,15.14,19,false)
 upperService(150.005,26.69,149.505,22.19,16,true)
 axis(151.74,16.01,154.37,15.71)
 for(let j=0;j<18;j++){
  const h=7.46+j*2.951
  pane(1.24,h,-.13,2.04,1.48,0x181d23,j<6)
  B(1.235,h-.852,-.58,2.62,.132,1.152,0x433b44)
  for(let d of [.39,.65])B(1.235,h-.887+d,-1.138,2.598,.046,.06,0x49444e)
 }
 // Retain the measured stepped silhouette above the first six modelled floors.
 for(let [x,z,X,Z] of [[146.56,15.14,151.57,14.56],[154.20,14.26,159.25,13.68]]){
  axis(x,z,X,Z)
  B(L*.5,42.414,-.023,L,38.714,.068,0x51515a,.22)
  for(let j=6;j<19;j++){
   for(let t of [1.368,3.81])pane(t,7.461+j*2.951,-.127,1.862,1.472,j%7===1&&t>2?0x977756:0x222731)
  }
 }
 // The deep return around Spring Garden Lane is partly shuttered in 040.
 axis(159.62,16.95,163.84,20.08)
 shutter(2.5,1.32,-.163,4.512,2.313)
 B(2.5,3.274,-.082,4.66,1.53,.211,0x5d5a54,-.6)
 for(let j=0;j<4;j++)B(.783+j*1.072,4.094,-.137,.211,.044,.301,lamp)
 face(2.612,.162,-.537,6.715,3.531,halo,true)
 // 041: three commercial bays between Spring Garden Lane and the KFC.
 for(let [which,x,z,X,Z] of [[0,171.59,11.86,176.72,11.21],[1,176.73,11.23,182.42,10.58],[2,182.36,10.22,187.71,9.53]]){
  axis(x,z,X,Z)
  const mid=L/2,masonry=[0x7c6557,0x565257,0x88757a][which]
  if(which===0)B(mid,4.057,-.106,L,.198,.441,steel)
  B(mid,3.901,.78,L,.168,1.931,frame)
  B(mid,3.753,.591,L-.12,.041,.089,0xecd4a3)
  for(let h of [6.931,10.293,13.475]){
   const trims=which===0?0x736251:which===1?0x43474b:0x754456
   let high=h>11
   for(let n=0;n<5;n++)B(mid,h-1.555+n*.052,-.311,L,.025,.081,trims)
   for(let k of [0,L])B(k,h,-.207,.158,3.201,.231,trims)
   if(high)B(mid,h+1.48,-.183,L+.14,.253,.46,0x555456)
   B(mid,h,-.041,L-.041,3.211,.141,masonry,.32)
   const count=which===0?4:which===1?2:3
   const room=rand()<.39
   let pitch=L/count
   for(let j=0;j<count;j++){
    const u=(j+.5)*pitch
    B(u,h,-.161,pitch-.058,2.625,.167,room?0x765139:0x242837,1.26)
    if(room&&j%2===0)B(u,h+.802,-.249,pitch*.609,.031,.039,0xe2cca4)
    if(!room&&j===0||high&&which===2){
     for(let k=0;k<15;k++)B(u,h+1.217-k*.14,-.263,pitch-.08,.065,.046,high?0x57555a:0x35333a)
    }
    B(u,h-.849,-.26,pitch-.111,.517,.066,room?0x433631:0x191d21,-.58)
    B(u,h-.597,-.286,pitch-.152,.044,.061,steel)
    for(let k=-1;k<2;k++){
     let Y=rand()*.493
     B(u+k*.261,h-.548+Y/2,-.277,.183,Y+.026,.061,k===1?0x453a31:0x302f2e)
    }
    trim(u,h,-.285,pitch-.117,2.65,.062,steel)
    B(u,h+.915,-.266,pitch-.117,.043,.079,steel)
    if(j===0){
     B(u,h-.989,-.331,.569,.329,.201,0x85817b)
     for(let n=0;n<4;n++)B(u,h-1.082+n*.067,-.441,.489,.03,.03,0x303132)
    }
   }
   B(mid,h-1.473,-.285,L,.107,.357,0x262832)
   face(mid,h,-.332,L-.194,2.643,glass)
   if(which===2){for(let j of [0,L])B(j,h,-.236,.126,3.311,.187,0x803340)}
  }
  if(which===0){
   board(mid,4.723,-.223,4.905,.926,'So.g  Hair','#231d20','#efdbad','italic 99px Georgia')
   B(.115,2.151,.041,.229,4.305,.418,masonry)
   shutter(1.241,1.461,1.385,2.076,2.506)
   board(1.252,3.187,1.252,2.051,.65,'留 香 葉','#261f1c','#bda969')
   board(3.769,3.149,1.156,2.589,.679,'CENTURY','#211e21','#f3eedb')
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const a=2.611+i*.512,b=.451+j*.45
    B(a,b,1.291,.471,.404,.115,j%2?0x948574:0xbdac94)
    B(a,b+.055,1.221,.341,.158,.026,i%2?0x6a5045:0x41434b)
   }
  }else if(which===1){
   // December 2021 frame 041. The two entrances share the depth under the canopy.
   gantry(mid,L,true)
  }else{
   gantry(mid,L,false)
  }
  function gantry(x,w,market){
   const inset=market?.96:.41, back=2.49, height=market?2.692:3.13
   const pillar=market?.356:.502
   B(x,1.991,2.546,w-.015,4.018,.089,market?0x322622:0x36252c,.41)
   B(x,.171,1.19,w,.063,2.733,0x8a7762)
   B(x,height,1.21,w,.145,2.751,0xa38d7d)
   for(let j of [pillar/2,w-pillar/2]){
    B(j,1.997,1.19,pillar,3.878,2.679,market?0x989088:0x987978)
    B(j,.392,-.17,pillar+.021,.414,.073,0x4f4647)
    B(j,1.747,-.195,pillar*.89,2.21,.043,0x857978)
   }
   B(x,4.219,.745,w-.027,.771,1.813,0x3e3736)
   const bh=market?1.199:1.103
   const heightBoard=market?4.261:3.764
   for(let d of market?[heightBoard,3.093]:[heightBoard]){
    const out=d===heightBoard?-.369:.728
    const h=d===heightBoard?bh:.858
    const size=d===heightBoard?w-.137:w-2*pillar
    B(x,d,out+.238,size+.03,h+.05,.423,0x64585a)
    const label=texture(896,Math.round(896*h/size),(c,W,H)=>{
      const m=c.createLinearGradient(0,0,.17*W,H)
      m.addColorStop(0,market?'#8fabb9':'#89797b')
      m.addColorStop(.62,market?'#7290a5':'#b4a3a2')
      m.addColorStop(1,market?'#536679':'#88777a')
      c.fillStyle=m;c.fillRect(0,0,W,H)
      c.textAlign='center';c.textBaseline='middle'
      c.fillStyle=market?'#c32635':'#35202e';c.shadowBlur=5;c.shadowColor='#301e1eaa';c.shadowOffsetY=4
      if(market){
        c.font='700 '+H*.46+'px "PingFang HK"';c.fillText('優品',W*.394,H*.526,W*.256)
        c.font='bold '+H*.684+'px Helvetica';c.fillText('360',W*.615,H*.56,W*.258)
        c.beginPath();c.arc(W*.764,H*.341,H*.052,0,7);c.strokeStyle='#b72225';c.lineWidth=4;c.stroke()
      }else{
        c.font='italic '+H*.912+'px Georgia';c.fillText('SaSa',W*.5,H*.56,W*.667)
      }
    })
    face(x,d,out,size,h,label)
   }
   if(!market)board(x,3.126,-.031,2.11,.381,'SaSa','#352430','#ed8193','italic bold 118px Georgia')
   for(let a=0;a<5;a++){
    const u=pillar+.38+(w-2*pillar-.76)*a/4
    B(u,height-.09,.49,.244,.033,.201,lamp)
    if(a%2===0)face(u,1.66,2.382,2.19,2.47,halo)
   }
   // Printed category labels and the small packages share a single mipmapped atlas.
   const goods=texture(768,384,(c,W,H)=>{
    c.fillStyle='#37272a';c.fillRect(0,0,W,H)
    let n=market?91:634
    const rnd=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
    const colors=market?['#a04c29','#604931','#dca948','#77312a','#ceb998','#b28447','#6b7237']:['#c18d78','#eda39d','#aa605e','#997688','#ceb9ad','#a98457','#96484b']
    for(let j=0;j<5;j++){
      let z=j*76+66
      for(let l=0;l<W;){
       const w=market?15+19*rnd():9+17*rnd(),h=25+34*rnd()
       c.fillStyle=colors[Math.floor(rnd()*7)]
       for(let i=0;i<2+3*rnd();i++,l+=w+3){
         c.fillRect(l,z-h,w,h)
         c.fillStyle='#e4cfaaa8';c.fillRect(l+2,z-h+5,w-4,7)
         c.fillStyle='#45261e7d';c.fillRect(l+3,z-h+16,w*.57,4)
         c.fillStyle=colors[(n>>>7)%7]
       }
      }
      c.fillStyle='#958272';c.fillRect(0,z,W,7)
      c.fillStyle='#d5b085';c.fillRect(0,z,W,2)
    }
   })
   face(x,1.448,2.361,w-2*pillar,2.242,goods)
   for(let side of [-1,1]){
    const l=x+side*(x-pillar-.561)
    const z=inset+.453+(side===1?.23:0)
    B(l,.572,z,1.06,.782,.566,market?0x534135:0x906964,.4)
    for(let j=0;j<(market?4:3);j++){
      let y=.881+.327*j
      B(l,y,z,1.056,.042,.547,j===1?0x9d7453:0xdbc29a)
      for(let i=0;i<6;i++)B(l+(i-2.52)*.165,y+.13,z-.114,.135,.19+.045*Math.cos(i+j*29),.189,[0xa47a47,0x9c5347,0xcf9963,0x82514a,0xcaac95][(i+j+4)%5])
    }
    B(l,1.455,inset-.158,.032,2.5,.051,frame)
    face(l,1.442,inset-.193,1.082,2.383,glass)
   }
   face(x,.212,.348,4.089,2.968,halo,true)
  }

  face(mid,.161,.42,6.1,4.45,halo,true)
 }
 // 044 and 045. Retain the source billboard. Recess shop glazing below the canopy.
 axis(187.78,10.01,203.17,8.73)
 B(7.765,4.414,.24,15.47,.242,1.306,steel)
 for(let y of [4.31,4.551,4.719])B(7.75,y,-.466,15.443,.046,.088,pearl)
 for(let x=.381;x<15.3;x+=1.02)B(x,4.225,.176,.237,.057,.261,lamp)
 for(let x of [.127,14.963])B(x,2.184,.163,.352,4.356,.419,0x756c67)
 B(7.65,7.121,2.635,14.279,3.107,.151,0x201e21,.87)
 for(let x=.75;x<15;x+=1.38){
  B(x,6.862,2.326,.062,2.563,.103,steel)
  B(x+.413,7.72,2.507,.626,.042,.066,0xdeae6e)
  B(x+.391,6.327,2.456,.811,.079,.147,0x836346)
  B(x+.57,6.143,2.402,.254,.417,.066,0x59392b)
 }
 face(7.65,6.816,2.273,14.263,2.455,glass)
 for(let x=.12;x<15.5;x+=2.991){
  B(x,8.693,2.312,.061,7.228,.134,frame)
  B(x,15.693,2.186,.076,.321,.714,frame)
  B(x,15.533,1.908,.532,.149,.207,steel)
 }
 for(let h of [8.57,15.57])B(7.65,h,2.293,14.814,.172,.439,steel)
 B(11.62,12.086,2.368,6.72,6.737,.176,0x832925,.28)
 board(11.62,12.538,2.206,5.417,2.039,'KFC','#9e302a','#fff1cf','italic bold 127px Georgia')
 board(11.62,10.793,2.206,5.417,1.357,'ALWAYS ORIGINAL','#9e302a','#421d1b')
 for(let x of [.1,15.102])B(x,6.455,1.64,.168,3.522,1.847,steel)
 B(7.497,5.565,2.261,14.623,.124,.08,steel)
 B(7.479,7.968,2.225,14.695,.43,.089,0x842223)
 // Tai Yuen Street. The December 2021 photo shows the pre-rebrand HK fascia.
 function disc(g,x,y,s){
  g.save();g.translate(x,y);g.scale(s,s)
  g.fillStyle='#eeeeea';g.fillRect(-.515,-.515,1.03,1.03)
  g.fillStyle='#bd112e';g.fillRect(-.477,-.477,.954,.954)
  g.fillStyle='#fff9ef';g.beginPath();g.arc(0,0,.402,0,Math.PI*2);g.fill()
  g.strokeStyle='#bd112e';g.lineWidth=.178;g.lineCap='round'
  g.beginPath();g.moveTo(-.112,-.215);g.lineTo(-.112,.378);g.moveTo(.208,-.231);g.lineTo(-.07,.033);g.lineTo(.239,.367);g.stroke()
  g.restore()
 }
 B(4,3.328,1.366,6.831,1.075,.182,frame)
 const ck=texture(1320,192,(g,w,h)=>{
  let grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#908780');grad.addColorStop(.72,'#c5b4a6');grad.addColorStop(1,'#aa9e99')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  g.strokeStyle='#817975';for(let x of [229,1077])g.strokeRect(x,0,.8,h)
  disc(g,346,95,136)
  g.font='bold 129px "Trebuchet MS",Helvetica,sans-serif';g.textBaseline='middle'
  g.lineWidth=8;g.strokeStyle='#ffdfd9';g.shadowColor='#65252b';g.shadowBlur=8
  g.strokeText('Circle K',452,105);g.fillStyle='#b50e2b';g.fillText('Circle K',452,105)
 })
 face(4,3.328,1.258,6.754,.982,ck)
 const flag=texture(208,272,(g,w,h)=>{
  g.fillStyle='#e8e6d9';g.fillRect(0,0,w,h);disc(g,104,104,185)
  g.fillStyle='#162334';g.font='bold 32px "PingFang HK"';g.textAlign='center';g.fillText('24小時',104,245)
 })
 B(7.235,3.264,.927,.106,.938,.716,steel)
 for(const side of [-1,1]){
  const a=new T.Mesh(new T.PlaneGeometry(.689,.901),flag)
  const X=7.235+side*.055
  a.position.set(ox+X*u-.927*v,3.264,oz+X*v+.927*u)
  a.rotation.y=side*Math.PI/2-Math.atan2(v,u);group.add(a)
 }

 board(12.226,3.181,1.163,4.687,.738,'SKECHERS','#201e20','#efdbb7','italic bold 108px Helvetica')
 shutter(8.683,1.397,1.777,2.168,2.442)
 shutter(12.393,1.361,1.439,4.614,2.239)
 B(3.837,1.441,1.822,6.912,2.591,.163,0x564638,.491)
 for(let j=0;j<5;j++){
  const x=1.077+j*1.342
  for(let h of [.446,.829,1.212,1.595,1.978]){
   B(x,h,1.601,1.341,.08,.251,pearl)
   for(let m=-3;m<=3;m++)B(x+m*.168,h+.163,1.594,.145,.234,.146,[0x874530,0xae8957,0x8d8b6a,0x476b72][rand()*4|0])
  }
 }
 face(3.837,1.441,1.337,6.61,2.44,glass)
 for(let x of [1.288,3.973,6.58])B(x,1.462,1.282,.057,2.495,.072,steel)
 for(let x of [3.87,11.695])face(x,.161,-.027,10,4.589,halo,true)
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx)
 const uv=[]
 for(let i=0;i<pos.length;i+=3)uv.push((pos[i]+pos[i+2]*.72)*.32,(pos[i+1]+pos[i+2]*.33)*.32)
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 group.add(new T.Mesh(geo,shopFinish(speckled,141.5,1.986)))
 // Hong Chiang Building. Surveyed wall endpoints, original fascia bounds y 2.45–4.25.
 const fs=new T.Group();site.add(fs);fs.name='147 Johnston · Furniture Station'
 fs.position.set(287.365,3.35,-22.175);fs.rotation.y=Math.atan2(.55,4.87)
 const sign=texture(1090,400,(g,w,h)=>{
 const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#101525');a.addColorStop(.5,'#20263a');a.addColorStop(1,'#131928')
 g.fillStyle=a;g.fillRect(0,0,w,h)
 g.lineJoin='round';g.lineCap='round'
 g.lineWidth=17;g.strokeStyle='#d74b65'
 g.beginPath();g.moveTo(53,180);g.lineTo(154,74);g.lineTo(255,180);g.moveTo(77,158);g.lineTo(77,271);g.lineTo(229,271);g.lineTo(229,158);g.stroke()
 g.lineWidth=12;g.beginPath();g.moveTo(106,208);g.lineTo(106,238);g.lineTo(202,238);g.lineTo(202,208);g.moveTo(120,206);g.lineTo(185,206);g.stroke()
 g.fillStyle='#ede8dc';g.font='600 138px "PingFang HK", sans-serif'
 g.textAlign='center';g.shadowColor='#b7d2ec';g.shadowBlur=3
 for(let i=0;i<3;i++)g.fillText('傢居站'[i],380+i*181,201)
 g.font='bold 59px Helvetica';g.fillText('Furniture Station',562,300)
 g.strokeStyle='#e4e5dc';g.lineWidth=29;g.lineCap='square';g.beginPath()
 g.moveTo(945,304);g.lineTo(945,87);g.moveTo(871,161);g.lineTo(945,85);g.lineTo(1019,161);g.stroke()
 })
 const body=new T.Mesh(new T.BoxGeometry(4.934,1.851,.151),new T.MeshStandardMaterial({color:0x252534,roughness:.47,metalness:.36}))
 body.position.z=.074;fs.add(body)
 const art=new T.Mesh(new T.PlaneGeometry(4.898,1.798),sign);art.position.z=.153;fs.add(art)
 // Glint-free slats on the closed entrance directly below the board.
 const fsShutter=new T.Mesh(new T.BoxGeometry(4.827,2.31,.062),new T.MeshStandardMaterial({color:0x34333a,roughness:.65,metalness:.48}))
 fsShutter.position.set(0,-2.036,.039);fs.add(fsShutter)
 // Analytic anti-aliasing on the closely spaced shutter seams, without extra draw calls.
 fsShutter.material.onBeforeCompile=s=>{
   s.vertexShader='varying float shutterH;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n shutterH=position.y;')
   s.fragmentShader='varying float shutterH;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float fold=shutterH*12.34568;
     float visibility=1.-smoothstep(.14,.57,fwidth(fold));
     diffuseColor.rgb*=1.+.104*visibility*cos(fold*6.2831853);
   `)
 }



 return group
}
