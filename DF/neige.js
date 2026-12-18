const $=id=>document.getElementById(id);
const globe=$('globe'), shake=$('shake'), wish=$('wish'), sky=$('sky'),snow=$('snow'),sound=$('sound'),motion=$('motion'),hint=$('hint');
const s=sky.getContext('2d'),g=snow.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let drawRoom,drag=0,spinTime=-1e5,lastRender=-100;
try{drawRoom=workshop()}catch(err){console.error(err);showBackup()}
const rand=(a,b)=>a+(b-a)*Math.random(),tau=2*Math.PI;
let W,H,stars=[],state='ready',start=-1e5,last=0,ac,enabled=false;
function size(){
 const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;
 sky.width=Math.round(W*d);sky.height=Math.round(H*d);s.setTransform(d,0,0,d,0,0);
 stars=Array.from({length:Math.min(460,Math.round(W*H/7700)+28)},(_,i)=>({x:rand(0,W),y:rand(0,H),r:i%16===0?rand(3,8):rand(.8,2.4),p:rand(0,tau),speed:rand(2,15),gold:i%3===0,flare:i%8===0}));
}
size();addEventListener('resize',size);
snow.width=snow.height=1100;g.scale(1.1,1.1);
function dot(ctx,x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
function glow(c,x,y,r,color){let grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r)}
function sparkle(c,x,y,z){c.beginPath();c.moveTo(x,y-z);c.quadraticCurveTo(x,y,x+z*.75,y);c.quadraticCurveTo(x,y,x,y+z);c.quadraticCurveTo(x,y,x-z*.75,y);c.quadraticCurveTo(x,y,x,y-z);c.fill()}
const flakes=Array.from({length:820},(_,i)=>{
 const a=rand(0,tau),r=440*Math.sqrt(Math.random());
 return {x:r*Math.cos(a),y:r*Math.sin(a),z:rand(.16,1),p:rand(0,tau),k:rand(.4,1.5),vx:0,vy:0}
});
const trail=Array.from({length:145},()=>({a:rand(0,tau),speed:rand(.15,.83),r:rand(.5,2.4),t:rand(0,.5)}));
function frame(t){
 const dt=Math.min(.05,(t-last)/1000);last=t;
 const age=(t-start)*.001,storm=reduced?0:Math.exp(-age*.64),time=t*.001;
 s.clearRect(0,0,W,H);
 for(let a of stars){
  if(!reduced){a.y+=dt*a.speed;a.x+=dt*3*Math.sin(a.p+time*.4);if(a.y>H+8)a.y=-7}
  s.globalAlpha=.35+.20*Math.sin(a.p+(reduced?0:time)*1.3);
  if(a.y<105&&a.x<295)continue;if(state==='open'&&(W<820||a.x>W*.5))s.globalAlpha*=.14;const c=a.gold?'#a861ff':a.flare?'#6d65ae':'#ffffff';s.fillStyle=c;
  if(a.flare){sparkle(s,a.x,a.y,5+a.r*1.75);glow(s,a.x,a.y,10,c+'60')}
  else if(a.r>2)glow(s,a.x,a.y,a.r*2,c+'84');else dot(s,a.x,a.y,a.r);
 }
 if(age<3.6&&!reduced){
 const v=Math.min(W,H);
 for(let a of trail){
  const u=(age-a.t)/3;if(u<0||u>1)continue;
  const r=v*(.15+a.speed*(1-(1-u)**4)),x=W/2+r*Math.cos(a.a),y=H*.49+r*Math.sin(a.a)+100*u*u;
  s.globalAlpha=(1-u)**2;s.fillStyle=a.a>4?'#902eff':a.a>2?'#049799':'#6053b5';sparkle(s,x,y,a.r*3);glow(s,x,y,a.r*6,'#872aff52')
 }}
 s.globalAlpha=1;
 g.clearRect(0,0,1000,1000);g.save();g.translate(500,470);g.beginPath();g.arc(0,0,442,0,tau);g.clip();g.beginPath();g.rect(-450,-450,900,740);g.clip();
 
 for(let i=0;i<flakes.length;i++){
 const f=flakes[i];if(i>112&&storm<.012)break;
 const z=f.z;
 if(!reduced){
 const damper=Math.exp(-dt*2.35);
 f.vx*=damper;f.vy*=damper;
 const dx=f.vx+11*Math.sin(time*f.k+f.p)+Math.sin(time*1.6)*9+storm*(f.y*1.9+160*Math.sin(f.p+age*4));
 const dy=f.vy+z*48+13+storm*(-f.x*1.8+155*Math.cos(f.p+age*5));
 f.x+=dx*dt;f.y+=dy*dt;
 if(f.y>305||Math.hypot(f.x,f.y)>444){
  if(storm>.17){const m=432/Math.hypot(f.x,f.y);f.x*=m;f.y=Math.min(284,f.y*m);f.vx*=-.42;f.vy*=-.38}
  else {f.x=rand(-420,420);f.y=-Math.sqrt(440**2-f.x**2);f.vx=f.vy=0}
 }}
 g.globalAlpha=(.42+z*.54)*(i>112?Math.min(1,storm*3.4):1);
 g.fillStyle=i%13===0?'#b17cf5':'#ffffff';dot(g,f.x,f.y,1+z*z*4.6);
 }
 g.restore();
 if(drawRoom&&t-lastRender>31){
 const u=Math.min(1,Math.max(0,(t-spinTime)/2250));
 const spin=reduced?0:tau*(u<.5?4*u**3:1-(-2*u+2)**3/2);
 drawRoom(reduced?0:time,spin,drag,Math.min(storm*3,1));lastRender=t
 }
 if(!reduced)requestAnimationFrame(frame);
}
requestAnimationFrame(frame);if(reduced)addEventListener('resize',()=>requestAnimationFrame(frame));
function chime(){
 if(!enabled||!ac)return;
 ac.resume().catch(()=>{});
 [880,1320,1760,2212,2653].forEach((freq,i)=>{
 const osc=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+i*.055;
 osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.046/(i+1),t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+2.6);
 osc.connect(gain);gain.connect(ac.destination);osc.start(t);osc.stop(t+2.7)
 })
}
sound.onclick=()=>{
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();enabled=!enabled;
 sound.setAttribute('aria-pressed',String(enabled));sound.title=enabled?'Couper le son':'Activer le son';sound.setAttribute('aria-label',sound.title);
 if(enabled)chime();else ac.suspend()}catch{sound.hidden=true}
};
function launch(){
 if(state==='busy')return;
 start=performance.now();spinTime=start;chime();
 for(const f of flakes){f.vx=rand(-670,670);f.vy=rand(-910,460)}
 if(state==='open')return;
 state='busy';document.body.classList.add('busy');shake.disabled=true;motion.disabled=true;
 setTimeout(()=>{
 wish.hidden=false;document.body.classList.add('open');state='open';
 globe.setAttribute('aria-label','Faire retomber la neige');wish.querySelector('h2').focus({preventScroll:true})
 },reduced?60:1650)
}
shake.onclick=globe.onclick=launch;
let touch, moved=false;
globe.onpointerdown=e=>{moved=false;touch=[e.clientX,e.clientY,drag];globe.setPointerCapture(e.pointerId)};
globe.onpointermove=e=>{if(touch&&Math.hypot(e.clientX-touch[0],e.clientY-touch[1])>8){moved=true;drag=touch[2]+(e.clientX-touch[0])*.012;if(reduced)requestAnimationFrame(frame)}};
globe.onlostpointercapture=()=>touch=null;
globe.onclick=e=>{if(!moved||e.detail===0)launch();moved=false};
$('again').onclick=()=>{
 state='ready';start=spinTime=-1e5;drag=0;wish.hidden=true;document.body.classList.remove('busy','open');
 globe.setAttribute('aria-label','Secouer la boule à neige de la Digital Factory');shake.disabled=motion.disabled=false;shake.focus({preventScroll:true})
};
let prev,peak=-1000;
function detect(e){
 const a=e.accelerationIncludingGravity;
 if(!a||a.x==null)return;
 const t=performance.now();
 if(prev&&state==='ready'&&t-prev.t<220&&Math.hypot(a.x-prev.x,a.y-prev.y,a.z-prev.z)>10){
 if(t-peak>45&&t-peak<650){peak=-1000;launch()}else if(t-peak>650)peak=t
 }prev={x:a.x,y:a.y,z:a.z,t}
}
if('DeviceMotionEvent' in window&&navigator.maxTouchPoints>0&&!reduced){
 if(typeof DeviceMotionEvent.requestPermission==='function'){
 motion.hidden=false;
 motion.onclick=async()=>{
 let granted=false;
 try{granted=await DeviceMotionEvent.requestPermission()==='granted'}catch{}
 motion.hidden=true;
 if(granted){addEventListener('devicemotion',detect);hint.textContent='Secouez doucement votre téléphone.'}
 else hint.textContent='Touchez la boule pour découvrir les vœux.'
 }
 }else{
 addEventListener('devicemotion',detect);
 const signal=e=>{if(e.accelerationIncludingGravity?.x!=null){hint.textContent='Ou secouez doucement votre téléphone.';removeEventListener('devicemotion',signal)}};
 addEventListener('devicemotion',signal)
 }
}

function mauve(r,g,b){
  if (r<=g+9||b<=g+5||b>r+(r-g)*.47) return [r,g,b];
  const d=r-g;
  const intensity=Math.min(1,Math.max(0,(b-g)/d*3-.35));
  const color=[g+d*.606,g+d*.217,g+d*1.126];
  return color.map((v,i)=>Math.min(255,Math.round(v*intensity+[r,g,b][i]*(1-intensity))));
}
function showBackup(){
 const backup=document.querySelector('.backup'), img=backup.querySelector('img');
 const apply=()=>{
   const canvas=document.createElement('canvas');
   canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
   const c=canvas.getContext('2d');
   c.drawImage(img,0,0);
   const frame=c.getImageData(0,0,canvas.width,canvas.height),p=frame.data;
   for(let i=0;i<p.length;i+=4){
     if(p[i]>p[i+1]+9 && p[i+2]>p[i+1]+5) p.set(mauve(p[i],p[i+1],p[i+2]),i)
   }
   c.putImageData(frame,0,0);img.src=canvas.toDataURL();
 };
 if(img.complete&&img.naturalWidth)apply();else img.addEventListener('load',apply,{once:true});
 backup.hidden=false
}
