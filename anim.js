// Offi Park Bewegungs-Demo: flüssige Canvas-Animation, Design-Anker = Szenebild Zeil 106
// Figuren als flache Pappfiguren wie im Szenebild: Kameramann, Reporterin (rotes Haar),
// Anzugtyp (rote Krawatte), Zeigerin (Pferdeschwanz), Lila-Trainingsanzug, Kind am Pult.
// Umschnitte: Totale / Nah Reporterin / Gegenschuss / Nah Zeigerin. Ziel 60 fps.
const cv = document.getElementById('stage'), ctx = cv.getContext('2d');
const W = cv.width, H = cv.height;
let shot = 'totale', fpsEl = document.getElementById('fps');
document.querySelectorAll('.shots button').forEach(b => b.onclick = () => {
  shot = b.dataset.shot;
  document.querySelectorAll('.shots button').forEach(x => x.classList.toggle('on', x === b));
});
const shots = { totale:{z:1,cx:.5,cy:.55}, nah:{z:2.4,cx:.38,cy:.62}, gegen:{z:2.1,cx:.16,cy:.6}, zeiger:{z:2.4,cx:.63,cy:.62} };
let cam = {...shots.totale};
function facade(t){
  const cols=['#2e6ea6','#3f8fc4','#274b73','#5aa7c9','#7b4fd0','#c9862e'];
  let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  for(let y=0;y<6;y++)for(let x=0;x<16;x++){
    ctx.fillStyle=cols[Math.floor(rnd()*cols.length)];
    const px=x*W/16,py=y*H*.52/6,pw=W/16,ph=H*.52/6;
    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+pw,py);ctx.lineTo(px+pw/2,py+ph);ctx.closePath();ctx.fill();
    ctx.fillStyle=cols[Math.floor(rnd()*cols.length)];
    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py+ph);ctx.lineTo(px+pw/2,py+ph);ctx.closePath();ctx.fill();
  }
  ctx.fillStyle='#101826';ctx.fillRect(0,H*.52,W,H*.1);
  ctx.fillStyle='#f4f1e8';ctx.font='bold 26px system-ui';ctx.textAlign='center';
  ctx.fillText('MyZeil',W*.56,H*.585);
  ctx.fillStyle='#8d99ae';ctx.fillRect(0,H*.62,W,H*.38);
  ctx.strokeStyle='rgba(0,0,0,.18)';for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(0,H*.62+i*H*.04);ctx.lineTo(W,H*.62+i*H*.04);ctx.stroke()}
  // Lichterbäume
  for(const bx of [W*.08,W*.88]){ctx.strokeStyle='#3a2c1c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(bx,H*.78);ctx.lineTo(bx,H*.4);ctx.stroke();
    ctx.fillStyle='#ffd98a';for(let i=0;i<26;i++){const a=rnd()*6.28,r=rnd()*70;ctx.beginPath();ctx.arc(bx+Math.cos(a)*r,H*.38+Math.sin(a)*r*.8,2.4,0,7);ctx.fill()}}
}
function figure(x,y,s,o,t){
  const bob=Math.sin(t*3+o.phase)*3*s, talk=o.talk?Math.abs(Math.sin(t*11+o.phase)):0;
  ctx.save();ctx.translate(x,y+bob);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,64-bob/s,30,7,0,0,7);ctx.fill();
  // Beine/Schuhe
  ctx.fillStyle=o.pants;ctx.fillRect(-16,28,13,34);ctx.fillRect(3,28,13,34);
  ctx.fillStyle='#191919';ctx.beginPath();ctx.ellipse(-10,64,13,5,0,0,7);ctx.ellipse(10,64,13,5,0,0,7);ctx.fill();
  // Körper
  ctx.fillStyle=o.body;ctx.beginPath();ctx.roundRect(-24,-22,48,54,10);ctx.fill();
  if(o.tie){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-8,-22);ctx.lineTo(8,-22);ctx.lineTo(0,-2);ctx.closePath();ctx.fill();
    ctx.fillStyle='#d23b2e';ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(5,-6);ctx.lineTo(0,16);ctx.lineTo(-5,-6);ctx.closePath();ctx.fill();}
  // Arme
  ctx.strokeStyle=o.body;ctx.lineWidth=11;ctx.lineCap='round';
  const swing=Math.sin(t*3+o.phase)*8;
  ctx.beginPath();ctx.moveTo(-22,-14);ctx.lineTo(-34,14+swing);ctx.stroke();
  if(o.point){const p=Math.sin(t*2.2)*4;ctx.beginPath();ctx.moveTo(22,-14);ctx.lineTo(52,-26+p);ctx.stroke();
    ctx.fillStyle=o.skin;ctx.beginPath();ctx.arc(54,-26+p,6,0,7);ctx.fill();}
  else if(o.mic){ctx.beginPath();ctx.moveTo(22,-14);ctx.lineTo(44,2);ctx.stroke();
    ctx.strokeStyle='#222';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(44,2);ctx.lineTo(58,-8);ctx.stroke();
    ctx.fillStyle='#d23b2e';ctx.beginPath();ctx.arc(60,-10,8,0,7);ctx.fill();}
  else{ctx.beginPath();ctx.moveTo(22,-14);ctx.lineTo(34,14-swing);ctx.stroke();}
  // Kopf
  ctx.fillStyle=o.skin;ctx.beginPath();ctx.roundRect(-19,-62,38,42,12);ctx.fill();
  // Haare/Kappe
  ctx.fillStyle=o.hair;
  if(o.hairStyle==='long'){ctx.fillRect(-23,-66,10,52);ctx.fillRect(13,-66,10,52);ctx.beginPath();ctx.roundRect(-23,-70,46,16,8);ctx.fill();}
  else if(o.hairStyle==='spiky'){for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*8-6,-58);ctx.lineTo(i*8,-80-Math.abs(i)*-4);ctx.lineTo(i*8+6,-58);ctx.closePath();ctx.fill();}}
  else if(o.hairStyle==='pony'){ctx.beginPath();ctx.roundRect(-21,-70,42,15,8);ctx.fill();
    ctx.beginPath();ctx.ellipse(26,-48+Math.sin(t*3+o.phase)*3,8,20,.4,0,7);ctx.fill();}
  else if(o.hairStyle==='cap'){ctx.beginPath();ctx.roundRect(-21,-72,42,16,8);ctx.fill();ctx.fillRect(-21,-60,52,6);
    if(o.capText){ctx.fillStyle='#fff';ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.fillText(o.capText,0,-61);}}
  else{ctx.beginPath();ctx.roundRect(-21,-70,42,14,8);ctx.fill();}
  if(o.phones){ctx.fillStyle='#dfe6ef';ctx.beginPath();ctx.arc(-21,-42,8,0,7);ctx.arc(21,-42,8,0,7);ctx.fill();}
  // Augen (blinzeln) + Mund (Lippenbewegung beim Sprechen)
  const blink=(t*0.7+o.phase)%3.4<0.12;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(-8,-44,6,blink?1:7,0,0,7);ctx.ellipse(8,-44,6,blink?1:7,0,0,7);ctx.fill();
  if(!blink){ctx.fillStyle='#191919';const look=o.look||0;ctx.beginPath();ctx.arc(-8+look,-44,2.6,0,7);ctx.arc(8+look,-44,2.6,0,7);ctx.fill();}
  ctx.fillStyle='#7a3b2e';ctx.beginPath();ctx.ellipse(0,-29,6,1.5+talk*5,0,0,7);ctx.fill();
  if(o.cam){ctx.fillStyle='#39445a';ctx.fillRect(26,-34,44,30);ctx.fillStyle='#9fd8ef';ctx.fillRect(62,-28,8,12);
    ctx.fillStyle='#d23b2e';ctx.beginPath();ctx.arc(34,-28,3.5+Math.sin(t*6)*1.2,0,7);ctx.fill();}
  ctx.restore();
}
const cast=[
 {x:.13,body:'#5b6675',pants:'#454e5c',skin:'#f2c9a4',hair:'#8d99ae',hairStyle:'cap',phones:1,cam:1,phase:0},
 {x:.37,body:'#6b7280',pants:'#4b5563',skin:'#f6d3b3',hair:'#e86a4a',hairStyle:'long',mic:1,talk:1,phase:1.4,look:2},
 {x:.5,body:'#3c4356',pants:'#2c3242',skin:'#f2c9a4',hair:'#1d1d24',hairStyle:'spiky',tie:1,phase:2.6,look:-2},
 {x:.63,body:'#a67c52',pants:'#5b6675',skin:'#e8b48c',hair:'#6e4526',hairStyle:'pony',point:1,talk:1,phase:4,look:-2},
 {x:.75,body:'#7b4fd0',pants:'#4c2f86',skin:'#c98a5e',hair:'#5b3aa8',hairStyle:'cap',capText:'069',phase:5.2},
];
let last=performance.now(),frames=0,acc=0;
function frame(now){
  const t=now/1000,dt=now-last;last=now;frames++;acc+=dt;
  if(acc>=500){fpsEl.textContent=Math.round(frames*1000/acc)+' fps';frames=0;acc=0;}
  const target=shots[shot];
  for(const k of ['z','cx','cy'])cam[k]+=(target[k]-cam[k])*0.06; // weiche Kamerafahrt
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
  ctx.translate(W/2,H/2);ctx.scale(cam.z,cam.z);ctx.translate(-cam.cx*W,-cam.cy*H);
  facade(t);
  // Passanten im Hintergrund laufen durch
  for(let i=0;i<3;i++){const px=((t*28*(i+1)+i*340)%(W+160))-80;
    figure(px,H*.7,.55,{body:['#c0392b','#2e6ea6','#e8e3d8'][i],pants:'#333',skin:'#e8b48c',hair:'#333',hairStyle:'flat',phase:i*2},t);}
  for(const c of cast)figure(c.x*W,H*.78,1.15,c,t);
  // Kind am Pult rechts
  ctx.fillStyle='#14181f';ctx.fillRect(W*.85,H*.8,W*.11,H*.16);
  figure(W*.905,H*.8,.8,{body:'#e07b2a',pants:'#333',skin:'#c98a5e',hair:'#1d1d24',hairStyle:'flat',phase:3},t);
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='rgba(10,14,24,.85)';ctx.fillRect(14,14,190,34);
  ctx.fillStyle='#f4f1e8';ctx.font='bold 17px system-ui';ctx.textAlign='left';ctx.fillText('OFFIPARK / SATIRE',24,37);
  ctx.font='bold 15px system-ui';ctx.fillText('ZEIL 106 / FRANKFURT',16,H-16);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
