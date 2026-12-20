import {carpentry} from './carpentry.js'
export function shutters(T,site){
 const {axis,wall,box,pane,print,finish}=carpentry(T,site,'Fascia and shutter finishes')
 axis([471.1674,-60.0895],[451.9096,-47.8356])
 print(.81,4.959,2.636,3.676,.331,(g,W,H)=>{
  g.fillStyle='#35261f';g.fillRect(0,0,W,H)
  g.font='italic bold '+H*.736+'px Helvetica';g.shadowColor='#070607';g.shadowOffsetY=5;g.fillStyle='#aca18a';g.fillText('FITTER.',W*.5,H*.502,W*.873)
 })
 box(.531,5.135,1.881,2.617,.211,.317,0x423928)
 print(.564,5.105,1.938,2.601,.342,(c,W,H)=>{
  let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#465327');g.addColorStop(1,'#979640')
  c.fillStyle=g;c.fillRect(0,0,W,H);c.font='bold '+H*.712+'px "PingFang HK"';c.fillStyle='#c6ccb1'
  c.fillText('清 貨 大 減 價',W*.52,H*.534,W*.918)
 })
 axis([712.226,-228.8054],[717.394,-212.4974])
 print(11.925,16.979,.162,.27,.087,(c,W,H)=>{
  c.fillStyle='#a79b8d';c.fillRect(0,0,W,H)
  for(let i=0;i<10;i++){c.fillStyle='#3c3934';c.fillRect(i*W/10,0,2,H)}
 })
 finish()
}
