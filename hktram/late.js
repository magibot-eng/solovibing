import {carpentry} from './carpentry.js'
export function builds(T,site){
 const {axis,wall,box,pane,print,room,finish}=carpentry(T,site,'Johnston school and C.C. Wu frontage')
 const dark=0x28262a,steel=0x726659
 function frame(a,b,H,z,col,n){
  for(let i=0;i<=n;i++){
   const x=a+i*(b-a)/n
   box(x-.036,x+.039,.108,H,z-.074,z+.079,col)
  }
  for(let h of [.183,H-.093])box(a,b,h-.037,h+.046,z-.064,z+.085,col)
  pane(a,b,.22,H-.067,z+.027)
 }
 function sign(a,b,y,Y,z,bg,fg,s,size=.526,font='"PingFang HK",Helvetica'){
  box(a,b,y,Y,z-.118,z-.026,dark)
  print(a+.022,b-.022,y+.028,Y-.019,z,(c,W,H)=>{
    c.fillStyle=bg;c.fillRect(0,0,W,H)
    const v=c.createLinearGradient(0,0,0,H);v.addColorStop(0,'#110b097c');v.addColorStop(.39,'#edc28605');v.addColorStop(1,'#0b060751')
    c.fillStyle=v;c.fillRect(0,0,W,H)
    c.shadowColor='#1d140bac';c.shadowBlur=3;c.shadowOffsetY=2
    c.fillStyle=fg;c.font='600 '+H*size+'px '+font;c.fillText(s,W*.5,H*.531,W*.881)
  })
 }
 // 1103128679. Red brickwork with the green courtyard vestibule at U23.4.
 let w=axis([434.3256,-88.6667],[474.4506,-93.2917])
 const brick=(a,b,y,h)=>{
  for(let j=0,n=Math.ceil((b-a)/8);j<n;j++){
   let l=a+(b-a)*j/n,r=a+(b-a)*(j+1)/n
   print(l,r,y,h,.089,(g,W,H)=>{
    g.fillStyle='#86594c';g.fillRect(0,0,W,H)
    const dx=W/(r-l)*.236,dy=H/(h-y)*.087
    for(let i=0;i<H/dy;i++)for(let k=0;k<W/dx+1;k++){
     let c=(i*871+k*1421+Math.floor(a*873)+k*i*711)%19
     g.fillStyle='rgb('+(105+c)+','+(56+c*.56)+','+(41+c*.47)+')'
     g.fillRect((k-(i%2)/2)*dx,i*dy,dx-.693,dy-.632)
    }
    const shade=g.createLinearGradient(0,0,0,H)
    shade.addColorStop(0,'#0e131bb8');shade.addColorStop(.171,'#301f0e16');shade.addColorStop(.828,'#e8a65d0c');shade.addColorStop(1,'#170d0ad6')
    g.fillStyle=shade;g.fillRect(0,0,W,H)
   })
  }
 }
 brick(0,23.36,.044,4.79);brick(27.902,40.39,.04,4.79)
 box(0,40.39,4.643,4.849,.074,.434,0x544635)
 box(0,40.39,4.701,4.751,.427,.49,0x697343)
 box(23.251,28.121,.159,4.682,.073,.169,0x65722a)
 box(23.856,27.614,.133,3.23,.16,.183,0x1d231a)
 box(24.467,27.531,.194,2.861,.185,.211,0x443021)
 for(let x of [24.554,25.479,26.433]){
  wall(x,x+.864,.541,2.361,.234,0x503f26)
  wall(x+.031,x+.822,1.79,2.317,.24,0x807457)
  box(x,x+.034,.134,2.94,.24,.301,0x77694c)
 }
 frame(24.441,27.417,2.986,.317,0x222521,3)
 box(23.847,27.554,3.018,3.257,.184,.426,0x37391a)
 for(let x of [24.66,25.711,26.753])box(x-.226,x+.226,2.933,2.994,.227,.339,0xc8ab75)
 sign(23.492,27.971,3.311,4.542,.232,'#717a33','#221f16','學小立官道詩尼軒',.268)
 print(28.232,37.983,2.676,4.165,.233,(c,W,H)=>{
  c.fillStyle='#63372d';c.fillRect(0,0,W,H)
  for(let i=0;i<H;i+=10){
   c.fillStyle='#795248';c.fillRect(0,i,W,.8)
   for(let j=0;j<W;j+=26)c.fillRect(j+(i%20===0?0:13),i,.86,10)
  }
  c.textAlign='left';c.fillStyle='#262127';c.shadowColor='#120d0a';c.shadowBlur=3;c.shadowOffsetY=3
  c.font='italic 700 '+H*.299+'px Georgia'
  c.fillText('H E N N E S S Y   R O A D',W*.025,H*.289,W*.522)
  c.fillText('G O V E R N M E N T   P R I M A R Y   S C H O O L',W*.025,H*.683,W*.946)
 })
 for(let x of [4.842,8.985,13.032,17.174,20.886]){
  for(let k of [0,.71]){
    box(x+k,x+k+.493,1.916,4.457,.114,.178,0x7f6c51)
    wall(x+k+.045,x+k+.448,1.993,4.371,.184,0x434948)
    box(x+k,x+k+.486,3.031,3.138,.192,.218,0x9a8d77)
  }
 }
 for(let j=0;j<18;j++){
  const x=1.466+j*2.032
  if(x>22.85&&x<28.84)continue
  box(x,x+.931,.923,1.469,.086,.192,0x483b31)
  wall(x+.058,x+.872,.989,1.398,.211,[0x725948,0x8a6b61,0x787a63][j%3])
  for(let k=0;k<3;k++)box(x+.083+.239*k,x+.298+.239*k,1.034,1.345,.198,.223,[0x7e9198,0xb49772,0x7d716c,0x988b71][(k+j)%4])
 }
 box(38.413,40.218,.134,2.854,.12,.219,dark)
 for(let j=0;j<19;j++)box(38.49+j*.087,38.526+j*.087,.156,2.733,.221,.243,steel)
 box(38.228,40.394,2.765,2.926,.086,.63,0x8a7d70)
 // Arome: recessed bakery bay, original dark lettering band, metallic service doors.
 axis([677.3367,-167.7747],[666.9028,-164.5192])
 box(-.023,10.976,.06,4.283,-.034,.136,0x554e46)
 for(let h of [.298,1.392,2.638,3.731])box(.012,10.906,h,h+.026,.135,.15,0x332f29)
 for(let x of [.11,2.412,4.838,7.136,9.663])box(x,x+.019,.158,4.192,.138,.173,0x3a3531)
 box(.913,6.682,1.424,4.239,.149,.208,0x242123)
 sign(1.014,6.614,3.538,4.212,.312,'#1d1b1d','#dcd7c4','東 海 堂    a r o m e',.503)
 box(1.12,6.381,1.548,1.851,.217,.377,0x6c5849)
 for(let j=0;j<10;j++){
  const x=1.28+.487*j
  box(x,x+.438,1.886,2.067,.239,.379,[0xa78454,0x956437,0xbca078,0x84522d][(j*7)%4])
  box(x,x+.452,2.122,2.176,.228,.39,0x88745a)
  box(x+.046,x+.423,2.223,2.43,.261,.371,[0xc09c70,0xb3794b,0x71512d][j%3])
 }
 for(let j=0;j<4;j++){
  const x=1.399+j*1.276
  box(x,x+.594,3.309,3.362,.234,.405,0xc8ac76)
 }
 frame(.956,6.657,3.529,.445,0x342826,4)
 for(let x of [7.364,9.126]){
  box(x,x+1.282,.153,2.498,.169,.214,0x2b2a27)
  wall(x+.1,x+1.19,.252,2.336,.228,steel)
  box(x+.12,x+1.16,1.43,1.719,.224,.261,0x51392b)
  box(x+.257,x+.953,1.543,1.58,.264,.299,0xa59b80)
  box(x+.965,x+1.007,.922,1.311,.263,.312,0xb59363)
 }
 // Five-metre retractable awning outside Chung Pont. The original object is a closed blind.
 axis([657.1831,-161.485],[636.3319,-154.9811])
 box(.023,5.391,.113,2.574,.077,.194,0x34312e)
 for(let j=0;j<18;j++)box(.137,5.332,.204+j*.082,.258+j*.082,.193,.227,0x555b54)
 for(let i=0;i<3;i++){
  const a=.119+1.723*i
  for(let j=0;j<9;j++){
   const d=.093+j*.105,y=2.458-j*.109
   box(a,a+1.683,y,y+.122,d,d+.126,j%2?0x235246:0x294d42)
  }
  box(a,a+.059,1.474,2.531,.133,.201,steel)
  box(a,a+1.685,1.458,1.537,.967,1.089,0x366353)
 }
 box(.074,5.3,2.519,2.953,.091,.246,0x856e56)
 for(let k=0;k<7;k++)box(.186+k*.71,.828+k*.712,2.572,2.862,.228,.269,0x75644e)
 // Henning House. The source shows a continuous maroon return with a gold lattice,
 // pendant lights, a dark entrance and an adjacent food counter. Keep unconfirmed copy off the wall.
 axis([914.1313,-278.528],[931.60156,-285.57152])
 room(1.559,11.833,2.132,1.829,0x572424,0x653929,0x885b38)
 box(1.45,11.895,2.11,4.231,-.038,.29,0x4b1415)
 print(1.588,11.695,2.375,4.147,.319,(c,W,H)=>{
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2c100e');g.addColorStop(.44,'#822718');g.addColorStop(1,'#49110f');c.fillStyle=g;c.fillRect(0,0,W,H)
  c.strokeStyle='#401511';c.lineWidth=5
  for(let j=0;j<19;j++)for(let k=0;k<3;k++){
   let x=j*W/18+(k%2)*W/36,y=H*.5*k
   c.beginPath();for(let i=0;i<6;i++)c.lineTo(x+W*.031*Math.sin(i*Math.PI/3),y+H*.346*Math.cos(i*Math.PI/3));c.closePath();c.stroke()
  }
  c.beginPath();c.roundRect(.332*W,.201*H,.329*W,.61*H,H*.21);c.fillStyle='#311818';c.fill();c.strokeStyle='#9a6938';c.lineWidth=3;c.stroke()
  c.font='600 '+H*.409+'px "Songti TC",serif';c.fillStyle='#c39045';c.shadowOffsetY=3;c.shadowBlur=4;c.shadowColor='#3a1c09'
  c.fillText('軒 寧 樓',W*.496,H*.511,W*.28)
 })
 for(let i=0;i<7;i++){
  let x=2.071+1.474*i
  box(x-.051,x+.053,.17,2.077,-.235,.04,0x452218)
  box(x-.34,x+.34,1.775,1.94,-.511,-.247,0x722e1b)
  box(x-.211,x+.211,1.732,1.799,-.542,-.269,0xd49e50)
 }
 // Different period food illustrations and frames are set back behind the opening.
 print(1.684,11.638,.282,1.994,-1.597,(g,W,H)=>{
  g.fillStyle='#4c1716';g.fillRect(0,0,W,H)
  let seed=169;const r=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let j=0;j<6;j++){
   const x=W*(.083+j*.167),y=H*(.49+.217*Math.sin(j*2.3)),d=H*(.219+r()*.232)
   const h=g.createRadialGradient(x,y,0,x,y,d)
   h.addColorStop(0,'#985135');h.addColorStop(.8,'#71462c');h.addColorStop(.95,'#3b2113');h.addColorStop(1,'#9a5427')
   g.fillStyle=h;g.beginPath();g.arc(x,y,d,0,7);g.fill()
   for(let k=0;k<25;k++){
    let a=r()*6.283,t=d*.724*r()
    g.fillStyle=['#94421f','#bb741f','#d09a69','#775531','#642819','#664028'][(r()*6)|0]
    g.beginPath();g.ellipse(x+t*Math.cos(a),y+t*Math.sin(a),d*(.067+r()*.18),d*.077,a,0,7);g.fill()
   }
  }
 })
 box(1.701,3.632,.22,.891,-1.023,-.518,0x472418)
 box(1.656,3.68,.873,.932,-1.084,-.396,0x876047)
 for(let j=0;j<4;j++){
  let x=2.033+.446*j
  box(x,x+.173,.95,1.442,-.871,-.701,[0x462912,0x98652a,0x5c3220,0x80441e][j])
  box(x+.043,x+.142,1.151,1.317,-.688,-.644,0xbb875a)
 }
 frame(1.608,11.771,2.091,.04,0x493123,4)
 for(let k of [11.89,13.089,14.312]){
  box(k-.041,k+.04,.097,2.863,.021,.221,0x282421)
 }
 box(11.857,14.38,.151,2.88,.011,.074,0x282525)
 box(11.96,14.194,.174,.221,.073,.552,0x4f463f)
 box(11.958,14.18,.218,.335,.064,.397,0x746450)
 for(let k of [12.867,13.238])box(k-.025,k+.025,.97,1.671,.08,.239,0x937343)
 sign(14.659,19.633,2.529,3.89,.449,'#271d18','#c2a060','良記滷水大王',.371)
 box(14.53,18.637,.151,2.301,.016,.108,0x241f1b)
 box(14.694,18.502,.241,.938,.102,.382,0x61594c)
 box(14.632,18.523,.894,1.031,.118,.433,0x998e7d)
 for(let x=14.94;x<18.38;x+=.46){
  box(x-.014,x+.014,1.834,2.151,.173,.21,0x785e3f)
  box(x-.119,x+.119,1.36+.063*Math.sin(x*19),1.898,.162,.271,0x814019)
 }
 frame(14.564,18.661,2.197,.304,0x494136,3)
 // Johnston return near the junction. Closed shutters below two existing signs.
 function closedBay(x,z,X,Z,word,red){
  const span=axis([x,z],[X,Z])
  box(-.011,span+.011,.12,2.657,.009,.135,0x323238)
  const spacing=span/2
  for(let i=0;i<2;i++){
   let a=i*spacing
   print(a+.034,a+spacing-.034,.201,2.486,.16,(g,W,H)=>{
    const wash=g.createLinearGradient(0,0,W,H)
    wash.addColorStop(0,'#252427');wash.addColorStop(.65,'#353335');wash.addColorStop(1,'#272426')
    g.fillStyle=wash;g.fillRect(0,0,W,H)
    for(let j=0;j<36;j++){
     const y=H*j/36
     g.fillStyle='#232321';g.fillRect(0,y,W,1.4);g.fillStyle='#8e82734a';g.fillRect(0,y+1.6,W,1.63)
    }
   })
   box(a-.013,a+.058,.152,2.609,.087,.21,0x514c46)
   box(a+.036,a+spacing-.018,.19,.274,.125,.211,0x322f2e)
  }
  box(.01,span,.13,.242,.087,.218,0x413c38)
 // Transom divisions, security grille, rim and sign brackets from one continuous elevation.
 box(.006,span-.007,4.057,5.746,.016,.056,red?0x5b5551:0x3d3937)
 const posts=red?[.366,1.15,1.906,2.852,3.816,4.226]:[.137,.865,1.893,2.852,3.631,3.981]
 for(let j=1;j<posts.length;j++){
   const a=posts[j-1],b=posts[j]
   box(a+.027,b-.027,4.08,5.629,.058,.085,red?0x393a3b:0x232326)
   box(a-.021,a+.028,4.08,5.697,.058,.147,red?0x978b7b:0x4e4742)
   if(red)for(let q=1;q<4;q++){const x=a+(b-a)*q/4;box(x-.009,x+.009,4.083,5.19,.082,.117,0x776f64)}
 }
 box(posts[0],posts.at(-1),5.154,5.215,.071,.151,red?0x7c7466:0x453e39)
 box(.007,span-.003,4.006,4.061,.356,.524,red?0x807877:0x493d38)
 box(.007,span-.003,2.522,2.582,.356,.524,red?0x504b4a:0x443c36)
 if(!red)for(let x of [.22,span-.307]){
   box(x-.026,x+.026,3.934,4.196,.117,.707,0x3f3c36)
   box(x-.085,x+.085,3.833,3.964,.629,.776,0x272727)
   box(x-.073,x+.073,3.822,3.835,.638,.754,0x938374)
 }
  box(.003,span,2.531,4.067,-.049,.467,0x4c4546)
  print(.049,span-.045,2.578,4.019,.486,(g,W,H)=>{
   const weather=g.createLinearGradient(0,0,W*.3,H)
   weather.addColorStop(0,red?'#554d4b':'#726760');weather.addColorStop(.33,red?'#817b72':'#80776d');weather.addColorStop(.85,red?'#a69b8f':'#918477');weather.addColorStop(1,red?'#787067':'#827970')
   g.fillStyle=weather;g.fillRect(0,0,W,H)
   for(let i=0;i<1120;i++){g.fillStyle=i%2?'#9072531f':'#32201917';g.fillRect(.5*W*(1+Math.sin(i*129.8)),.5*H*(1+Math.sin(i*25.318)),i%3+.6,1)}
   if(!red)for(let i=1;i<4;i++){g.fillStyle='#39291e77';g.fillRect(i*W/4,0,1,H);g.fillStyle='#fff5d044';g.fillRect(i*W/4+1,0,1,H)}
   g.fillStyle=red?'#922d22':'#211c1a'
   g.font=red?'bold '+H*.362+'px Helvetica':'700 '+H*.596+'px "Songti TC",serif'
   g.fillText(word,W*(red?.621:.5),H*.52,W*(red?.688:.86))
   if(red){
    g.strokeStyle='#922d22';g.lineWidth=.051*H;g.beginPath();g.arc(W*.139,H*.507,H*.244,0,7);g.stroke()
    g.beginPath();g.moveTo(W*.088,H*.636);g.lineTo(W*.139,H*.293);g.lineTo(W*.19,H*.636);g.lineTo(W*.139,H*.583);g.closePath();g.moveTo(W*.139,H*.583);g.lineTo(W*.139,H*.293);g.stroke()
    g.fillRect(W*.281,H*.741,W*.651,H*.062)
   }
  })
 }
 closedBay(549.519,-109.3923,545.5854,-106.945,'永 華 公 司',false)
 closedBay(544.4838,-106.2614,540.769,-103.9528,'paperplanes',true)
 // Shared recessed entry between closed shops, covering an atlas reflection.
 axis([545.5854,-106.945],[544.4838,-106.2614])
 box(.004,1.291,.062,4.054,-.012,.026,0x262627)
 box(.058,1.245,.188,2.483,.029,.051,0x17191c)
 for(let j of [.051,.655,1.227])box(j,j+.032,.153,2.512,.033,.091,0x55514c)
 for(let y of [.155,2.465,3.826])box(.033,1.263,y,y+.057,.051,.101,0x514942)
 box(.546,.572,.972,1.413,.091,.122,0x8a7859)
 // Emperor Group Centre · maintain the original entrance cut and recessed side glass.
 function emperor(a,b,y,Y,D,scale=1){
  box(a,b,y,Y,D-.336,D-.021,0x251f20)
  print(a+.026,b-.023,y+.036,Y-.039,D,(g,W,H)=>{
   const bg=g.createLinearGradient(0,0,W,H)
   bg.addColorStop(0,'#211e1c');bg.addColorStop(.44,'#433937');bg.addColorStop(1,'#1e1d20')
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   for(let j=0;j<24;j++){
    g.strokeStyle=j%3?'#9386731a':'#a9967410';g.lineWidth=2+(j%4)*.87;g.beginPath()
    g.moveTo(j*W/23,-1);g.bezierCurveTo(j*W/23-54,H*.4,j*W/23,H*.7,j*W/23+37,H);g.stroke()
   }
   g.fillStyle='#f5e7ce';g.shadowColor='#ffdfb766';g.shadowBlur=5
   g.font='italic '+H*.681+'px "Snell Roundhand",serif';g.fillText('E',W*.22,H*.514,W*.094)
   g.font='400 '+H*.342+'px "Times New Roman",serif';g.fillText('MPEROR',W*.326,H*.524,W*.237)
   g.font='500 '+H*.386+'px "Songti TC",serif';g.fillText('英 皇 珠 寶',W*.721,H*.489,W*.317)
   for(let i=0;i<5;i++){
    const x=W*(.478+i*.013),h=H*(.386+.033*Math.abs(2-i))
    g.beginPath();g.arc(x,h,H*.033,0,7);g.fill()
    g.beginPath();g.moveTo(x,h);g.lineTo(W*(.486+.01*i),H*.616);g.lineTo(W*(.494+.01*i),H*.616);g.fill()
   }
   g.fillRect(W*.484,H*.631,W*.057,H*.049)
  })
 }
 axis([597.3501,-139.0583],[580.5782,-128.6481])
 emperor(.06,19.693,3.292,5.329,.667)
 for(let i of [1.39,2.368,3.522,8.963,10.16,11.582,16.962,18.1]){
   box(i-.139,i+.137,3.18,3.247,.176,.52,0xbaa278)
   box(i-.063,i+.062,1.137,1.344,.083,.177,0x8b573c)
 }
 const T1=axis([580.5782,-128.6481],[583.6118,-122.5602])
 emperor(.015,T1-.022,3.34,5.295,.321)
 box(-.045,T1+.034,.044,3.318,.049,.202,0x17151a)
 box(.518,4.791,1.011,2.06,.169,.266,0x57402c)
 wall(.575,4.731,1.059,2,.289,0x5e3523)
 for(let x of [.97,1.376,1.71,2.357,2.842,3.39,3.862,4.394]){
   let y=1.337+.097*Math.cos(x*12)
   box(x-.127,x+.135,1.065,y,.319,.409,0x9c6b4c)
   box(x-.095,x+.088,y,y+.239,.311,.386,0x813a20)
   box(x-.063,x+.059,y+.124,y+.153,.395,.415,0xd0a34e)
 }
 box(.55,4.74,1.934,1.996,.362,.474,0xe5b972)
 frame(.54,4.745,2.044,.489,0x6c5640,1)
 // Secondary lobby in the side return is visible through the corner.
 const door=axis([583.6118,-122.5602],[575.8071,-117.7165])
 box(0,door,.12,4.043,.013,.211,0x393332)
 for(let i=0;i<4;i++){
  const x=.317+i*2.146
  box(x,x+1.848,.36,3.29,.22,.252,i<2?0x534331:0x323032)
  for(let y of [.57,2.698,2.986])box(x+.072,x+1.771,y,y+.055,.254,.271,y>2?0x9d805b:0x6d573f)
  box(x+.729,x+.78,1.053,1.849,.276,.341,0x8d7553)
 }
 frame(.123,door-.016,3.394,.342,0x3b3633,4)
 sign(.199,door-.199,3.361,4.169,.406,'#312c29','#bea67d','英 皇 集 團 中 心  EMPEROR GROUP CENTRE',.36)


 // Lee Garden Road: two tapered refuge islands in 10D, white/blue face and amber rear from 2019–20 views.
 for(let i=0;i<2;i++){
   const d=i?17.988:12.42,l=i?1.055:1.158
   const x=1237.9194+.356*d-.934*l,z=-381.5262+.934*d+.356*l
   axis([x+.467,z-.178],[x-.467,z+.178])
   box(.304,.699,.158,.275,-.132,.149,0x242426)
   box(.372,.643,.245,.994,-.071,.087,0x9f6024)
   box(.396,.616,.312,.864,.087,.104,0xc57d21)
   box(.327,.681,.884,1.337,-.097,.113,0x33291e)
   print(.331,.675,.89,1.329,.129,(c,W,H)=>{
    c.fillStyle=i?'#bb7017':'#c8cdd2';c.fillRect(0,0,W,H)
    if(i)return
    c.fillStyle='#1c416f';c.beginPath();c.arc(W*.5,H*.444,W*.442,0,7);c.fill()
    c.strokeStyle='#e3e2d9';c.lineWidth=W*.092;c.beginPath();c.moveTo(.739*W,.279*H);c.lineTo(.288*W,.622*H)
    c.lineTo(.573*W,.622*H);c.moveTo(.288*W,.622*H);c.lineTo(.288*W,.418*H);c.stroke()
   })
 }


 // 303 Hennessy Road, B36348155070. Sign face follows the 0.365 m projection in atlas 606.
 axis([675.2905,-199.0182],[686.0034,-202.4636])
 box(1.106,10.304,2.329,4.056,.122,.403,0x362922)
 print(1.129,10.269,2.348,4.033,.429,(g,W,H)=>{
   let bg=g.createLinearGradient(0,0,0,H)
   bg.addColorStop(0,'#181514');bg.addColorStop(.63,'#3b2921');bg.addColorStop(1,'#251e17')
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   for(let i=0;i<94;i++){
     const x=W*i/94
     g.fillStyle='#160f09a1';g.fillRect(x,0,2.8,H)
     g.fillStyle='#b4906b33';g.fillRect(x+2.8,0,1.3,H)
   }
   g.strokeStyle='#967966';g.lineWidth=3.2
   g.beginPath()
   for(let j=0;j<=10;j++){
     const x=j*W*.1,y=H*(j%2?.31:.745)
     if(j===0)g.moveTo(x,y);else g.lineTo(x,y)
   }
   g.stroke()
   function letters(t,x,y,w,font){
    g.font=font;g.fillStyle='#131112';g.fillText(t,x+2,y+4,w)
    g.fillStyle='#cbd6d4';g.shadowColor='#879bb2';g.shadowBlur=8;g.fillText(t,x,y,w);g.shadowBlur=0
   }
   letters('維 港',W*.286,H*.494,W*.219,'bold '+H*.478+'px "Songti TC",serif')
   letters('Victory A Cafe',W*.626,H*.604,W*.397,'600 '+H*.261+'px Georgia,serif')
 })
 for(let [x,X]of [[0,1.128],[10.271,11.248]]){
  box(x,X,2.367,4.041,.137,.388,0x37312c)
  box(x+.034,X-.036,3.242,3.992,.381,.409,0x181817)
  for(let i=0;i<9;i++)box(x+.039,X-.042,3.277+i*.082,3.299+i*.082,.409,.436,0x444341)
 }
 for(let x of [2.519,5.358,8.912]){
   box(x-.12,x+.12,2.307,2.337,.181,.339,0xb0916c)
 }


 finish()
}
