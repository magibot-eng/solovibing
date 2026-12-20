const skin=document.createElement('style');skin.textContent="canvas{touch-action:none;outline:none}\n#upper-deck{--ink:#052d22;--gold:#ffb449;--ivory:#fff1cc;--rule:#c8a56866;font:20px/1.15 Ticket,\"PingFang HK\",sans-serif;color:var(--ivory);-webkit-user-select:none;user-select:none}\n#upper-deck [hidden],#upper-deck[hidden]{display:none!important}\n#upper-deck button{cursor:pointer;position:relative;border:1px solid transparent;border-radius:2px;background:transparent;color:inherit;font:inherit;padding:0;min-height:42px;touch-action:manipulation}\n#upper-deck :is(button,input):focus-visible{outline:2px solid #ffd483;outline-offset:2px}\n#upper-deck button:hover{background-color:#a9c28c1f;color:#ffcf79}\n#upper-deck button:active{background-color:#c4e2ab30}\n#route-tools{position:fixed;z-index:8;top:max(15px,env(safe-area-inset-top));right:max(17px,env(safe-area-inset-right))}\n#upper-deck .plate,#upper-deck #tools-key{background:linear-gradient(158deg,#0b372cf3,#041c16fa);border:1px solid #d3b474ad;box-shadow:inset 0 0 0 3px #061e17ae,inset 0 0 0 4px #5f936069,0 5px 22px #030d0947;border-radius:3px}\n#upper-deck #tools-key{display:flex;margin-left:auto;width:45px;height:44px;align-items:center;justify-content:center;gap:5px;flex-direction:column;background:linear-gradient(#0a3026d9,#041d18df)}\n#tools-key i{display:block;width:19px;height:2px;background:currentColor}\n#upper-deck #tools-key[aria-expanded=true],#upper-deck #tools-key:hover{color:var(--gold);border-color:var(--gold)}\n#tools-key[aria-expanded=true] i:first-child{transform:translateY(7px) rotate(45deg)}\n#tools-key[aria-expanded=true] i:nth-child(2){opacity:0}\n#tools-key[aria-expanded=true] i:last-child{transform:translateY(-7px) rotate(-45deg)}\n#tools-list{position:absolute;top:calc(100% + 7px);right:0;padding:8px 13px;width:min(270px,calc(100vw - 28px));max-height:calc(100dvh - 90px);overflow:auto;overscroll-behavior:contain;animation:tram-slide .16s ease-out}\n#upper-deck .row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;min-height:44px;padding:3px 7px}\n#upper-deck small{font:500 13px/1.2 \"PingFang HK\",sans-serif;color:#e0d2ae;letter-spacing:.07em}\n#map-keys b{width:8px;height:8px;margin:-3px 5px 0 auto;border:solid var(--gold);border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}\n#map-keys[aria-expanded=true] b{transform:rotate(225deg);margin-top:3px}\n#key-guide{padding:0 7px 12px}\n#key-guide>div{display:flex;justify-content:space-between;align-items:center;font-size:17px;min-height:27px}\n#key-guide kbd{font:17px Ticket,sans-serif;color:#ffcb7a}\n#key-guide .touch-guide{display:none}\n#sound-row{border-block:1px solid var(--rule);margin-block:2px;padding:0 0 6px}\n#sound-row .row{min-height:34px;padding-top:9px}\n#percent{margin-left:auto;font-variant-numeric:tabular-nums;font-size:17px;color:#ffcb7a}\n.mixer{display:flex;gap:12px;align-items:center;padding-inline:7px 3px}\n#upper-deck #loudness{position:static;appearance:none;opacity:1;flex:1 1 auto;margin:0;min-width:0;width:100%;height:42px;accent-color:var(--gold);cursor:pointer;background:linear-gradient(to right,var(--gold) var(--level),#cfc49a59 var(--level)) center/100% 3px no-repeat;touch-action:pan-y}\n#loudness::-webkit-slider-thumb{appearance:none;border:2px solid #143625;background:var(--ivory);box-shadow:0 0 0 1px var(--gold);width:15px;height:17px;border-radius:2px}\n#upper-deck #hush{font-size:17px;min-width:60px;color:var(--gold)}\n#upper-deck #arrival{position:fixed;z-index:6;bottom:max(4.4vh,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(406px,calc(100% - 28px));padding:21px 24px 18px;text-align:center;animation:tram-arrive .22s ease-out}\n.end-title{display:flex;justify-content:center;gap:15px;align-items:center}\n#arrive-title{font:normal clamp(25px,6vw,31px)/1.08 Ticket,sans-serif;margin:0;color:var(--ivory)}\n.end-title span{font:600 clamp(15px,3.9vw,18px)/1.1 \"PingFang HK\",sans-serif;letter-spacing:.07em;color:#f2d099}\n#arrive-station{display:flex;align-items:center;justify-content:center;gap:9px;margin:10px auto 16px;font-size:17px}\n#arrive-station b{color:var(--gold);font:normal 20px Blind,Ticket,sans-serif}\n#arrive-station span{font-size:16px}\n#next-ride{display:flex;align-items:stretch;gap:9px}\n#upper-deck #other-way{flex:1 1 auto;color:#142b1f;background:var(--gold);font-size:20px}\n#upper-deck #other-way:hover{background:#ffd585}\n#other-way span{font:18px system-ui;margin-inline:3px}\n#upper-deck #next-ride .leave{padding:1px 14px;border-color:var(--rule);font-size:18px}\n@keyframes tram-slide{from{opacity:0;transform:translateY(-5px)}}\n@keyframes tram-arrive{from{opacity:0;transform:translate(-50%,8px)}}\n@media(pointer:coarse){#key-guide .touch-guide{display:block;font-size:16px;padding-top:5px;line-height:1.25;color:#ffca77}}\n@media(max-width:520px){#route-tools{right:max(10px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top))}#upper-deck #arrival{padding:17px 14px 14px;bottom:max(17px,env(safe-area-inset-bottom))}#upper-deck #other-way{font-size:18px}#upper-deck #next-ride .leave{padding:1px 8px;font-size:17px}.end-title{gap:11px}#other-way span{margin:0;font-size:15px}}\n@media(max-width:1030px){body>aside{max-width:calc(100vw - 87px);font-size:12px;border-radius:4px;left:12px}}\n@media(prefers-reduced-motion:reduce){#tools-list,#upper-deck #arrival{animation:none}}\n\n\n#route-tools:has(#tools-key[aria-expanded=true]) + #arrival{visibility:hidden}\n@media(pointer:coarse) and (max-width:900px){\n #key-guide>div:not(.touch-guide){display:none}\n #key-guide .touch-guide{font-size:17px;line-height:1.29;padding:5px 0 3px;color:#f6daa8}\n #tools-list{width:min(243px,calc(100vw - 24px))}\n}\n@media(max-height:445px){\n #route-tools{top:7px;right:9px}\n #tools-list{top:47px;max-height:calc(100dvh - 61px);padding-block:4px}\n #upper-deck .row{min-height:39px}\n #key-guide{padding-bottom:3px}\n #key-guide>div{min-height:21px}\n #sound-row{padding:0}\n #upper-deck #arrival{bottom:10px;padding:14px 16px}\n #arrive-station{margin:6px auto 12px}\n}\n";document.head.append(skin)
// The panel belongs to the ride. No UI or sound is created until a direction is chosen.
export function ridePanel({canvas,stopInput,leave,reverse,adjust}){
 const ui=document.createElement('div')
 ui.id='upper-deck'
 ui.hidden=true
 ui.innerHTML=`<div id="route-tools">
  <button type="button" id="tools-key" aria-label="Ride menu" title="Ride menu" aria-expanded="false" aria-controls="tools-list"><i></i><i></i><i></i></button>
  <div id="tools-list" class="plate" hidden>
   <button type="button" id="map-keys" class="row" aria-controls="key-guide" aria-expanded="false">Controls <small lang="zh-Hant">操作</small><b aria-hidden="true"></b></button>
   <div id="key-guide" hidden>
     <div><span>Walk the aisle</span><kbd>W A S D</kbd></div>
     <div><span>Look around</span><kbd>Drag / arrows</kbd></div>
     <div><span>Next stop</span><kbd>N</kbd></div>
     <div><span>Mute sound</span><kbd>M</kbd></div>
     <div><span>Main menu</span><kbd>R</kbd></div>
     <div class="touch-guide">Swipe to look. Use two fingers to walk along the aisle.</div>
   </div>
   <div id="sound-row">
    <div class="row">Sound <small lang="zh-Hant">聲音</small><output for="loudness" id="percent"></output></div>
    <div class="mixer"><input id="loudness" aria-label="Volume" type="range" min="0" max="100" step="1" value="100"><button type="button" id="hush">Mute</button></div>
   </div>
   <button type="button" class="row leave">Exit to main menu <small lang="zh-Hant">主選單</small></button>
  </div>
 </div>
 <section id="arrival" class="plate" role="dialog" aria-labelledby="arrive-title" aria-describedby="arrive-station" hidden>
   <div class="end-title"><h2 id="arrive-title">Ride complete</h2><span lang="zh-Hant">抵達終點</span></div>
   <div id="arrive-station"><b></b><span></span></div>
   <div id="next-ride"><button id="other-way" type="button"></button><button type="button" class="leave">Main menu</button></div>
 </section>`
 document.body.append(ui)
 const find=s=>ui.querySelector(s)
 const button=find('#tools-key'),box=find('#tools-list'),controls=find('#map-keys'),guide=find('#key-guide')
 const arrival=find('#arrival'),opposite=find('#other-way'),volume=find('#loudness'),mute=find('#hush')
 const key='hkTram.sound.v1'
 let level=100,muted=false,focusTarget=canvas,lock=false
 try{
  const state=JSON.parse(localStorage.getItem(key))
  if(Number.isInteger(state?.volume)&&state.volume>=0&&state.volume<=100)level=state.volume
  muted=state?.muted===true
 }catch{}
 const focus=el=>el.focus({preventScroll:true})
 function values(save=false){
  volume.value=level;volume.style.setProperty('--level',level+'%')
  find('#percent').textContent=level+'%'
  mute.textContent=muted||!level?'Unmute':'Mute'
  mute.setAttribute('aria-pressed',String(muted||!level))
  mute.setAttribute('aria-label',muted||!level?'Unmute sound':'Mute sound')
  if(save){
   try{localStorage.setItem(key,JSON.stringify({volume:level,muted}))}catch{}
   adjust(level/100,muted)
  }
 }
 values()
 function toggleSound(){
  if(!level){level=60;muted=false}else muted=!muted
  values(true)
 }
 volume.oninput=()=>{level=Number(volume.value);if(level)muted=false;values(true)}
 mute.onclick=toggleSound
 function revealGuide(open){
  controls.setAttribute('aria-expanded',String(open))
  guide.hidden=!open
 }
 controls.onclick=()=>revealGuide(guide.hidden)
 function show(open,returnFocus=true,help=false){
  if(open){
   stopInput()
   if(document.pointerLockElement===canvas)document.exitPointerLock()
   focusTarget=arrival.hidden?button:opposite
  }
  box.hidden=!open;button.setAttribute('aria-expanded',String(open))
  button.setAttribute('aria-label',open?'Close ride menu':'Ride menu')
  revealGuide(help&&open)
  if(open){box.scrollTop=0;focus(controls)}
  else if(returnFocus)focus(focusTarget)
 }
 button.addEventListener('click',()=>show(box.hidden))
 document.addEventListener('pointerdown',event=>{
  if(!ui.hidden&&!box.hidden&&!find('#route-tools').contains(event.target)){
   if(event.target===canvas){event.stopPropagation();event.preventDefault()}
   show(false,true)
  }
 },true)
 ui.addEventListener('focusout',event=>{
  if(event.relatedTarget&&!ui.hidden&&!box.hidden&&!find('#route-tools').contains(event.relatedTarget))show(false,false)
 })
 function dismiss(){
  show(false,false);ui.hidden=true;arrival.hidden=true
  opposite.disabled=false
 }
 const exit=()=>{if(lock)return;lock=true;dismiss();leave()}
 ui.querySelectorAll('.leave').forEach(el=>el.onclick=exit)
 opposite.onclick=()=>{
  if(lock||arrival.hidden)return
  lock=true;opposite.disabled=true;dismiss();reverse()
 }
 function openRide(){
  lock=false;ui.hidden=false;arrival.hidden=true;show(false,false)
  focus(canvas)
 }
 function finish(west,call){
  if(!arrival.hidden||ui.hidden)return
  stopInput()
  find('#arrive-station b').textContent=call.id
  find('#arrive-station span').textContent=call.name+'　'+(west?'汕頭街':'百德新街')
  opposite.innerHTML=west?'Ride eastbound <span aria-hidden="true">→</span>':'<span aria-hidden="true">←</span> Ride westbound'
  arrival.hidden=false
  if(box.hidden)focus(opposite)
  else focusTarget=opposite
 }
 function keydown(e){
  if(ui.hidden)return false
  if(!box.hidden){
   if(e.key==='Escape'){e.preventDefault();show(false)}
   if(e.key==='Tab'){
    const fields=[button,controls,volume,mute,find('#tools-list .leave')]
    if(e.shiftKey&&document.activeElement===button){e.preventDefault();focus(fields.at(-1))}
    if(!e.shiftKey&&document.activeElement===fields.at(-1)){e.preventDefault();focus(button)}
   }
   if((e.code==='Space'||e.code==='Enter')&&e.repeat)e.preventDefault()
   return true
  }
  if(e.code==='KeyH'){if(!e.repeat)show(true,true,true);return true}
  if(e.key==='Escape'){e.preventDefault();if(!e.repeat)show(true);return true}
  if(e.code==='KeyR'){if(!e.repeat)exit();return true}
  if(e.code==='KeyM'){if(!e.repeat)toggleSound();return true}
  if(e.code==='Tab'&&document.activeElement===canvas){e.preventDefault();focus(button);return true}
  if(!arrival.hidden)return true
  return false
 }
 return {openRide,dismiss,finish,keydown,get open(){return !box.hidden},get muted(){return muted},get level(){return level/100}}
}
