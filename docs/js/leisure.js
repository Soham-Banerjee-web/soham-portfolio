const W=1440,H=810,white='#eeefef',ink='#131413',a='#ff8027'
let g,ridge,hiker,art,bike,bg
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function txt(s,x,y,f,c,spacing=0){g.fillStyle=c;g.font=f;g.letterSpacing=spacing+'px';g.fillText(s,x,y);g.letterSpacing='0px'}
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t))
const revealSeconds=2.8
let eyeProgress=0
function trek(t,clock,dt,rectOnScreen){
 // Wait until the whole panorama is visible, even when jumping to the section.
 const eyeY=rectOnScreen.top+rectOnScreen.height*(255-19*t)/810
 const radius=rectOnScreen.height*82/810
 if(quiet.matches)eyeProgress=1
 else if(eyeY+radius<0 || eyeY-radius>innerHeight)eyeProgress=0
 else if(eyeY+radius<=innerHeight && eyeY-radius>=0)
  eyeProgress=clamp(eyeProgress+dt/revealSeconds)
 rect(0,0,W,H,'#101112')
 g.globalAlpha=.66;g.drawImage(ridge,-80-50*t,-28,1620,912);g.globalAlpha=1
 let bg=g.createLinearGradient(0,0,1040,0);bg.addColorStop(0,'#0a0b0dfc');bg.addColorStop(.5,'#0b0c0fda');bg.addColorStop(1,'#09090b00');rect(0,0,W,H,bg)
 let z=1.55+.21*t,x=1035-415*z-18*t,y=275-126*z-19*t
 g.drawImage(hiker,x,y,hiker.width*z,hiker.height*z)
 let reveal=ease(eyeProgress),fade=ease((t-.86)/.14),w=153+194*reveal-60*fade,h=41+27*reveal,mid=1028-15*t,cy=255-19*t
 g.save();g.translate(mid,cy);g.rotate(-.033)
 function pano(dx=0){g.drawImage(art,-351-82*t+6*Math.sin(clock)+dx,-116,786,262)}
 g.beginPath();g.rect(-w,-h,w*2,h*2);g.clip();pano();g.restore()
 for(let j=0;j<94;j++){
 let u=Math.sin(j*235.12)*.5+.5,v=(Math.sin(j*98.23)+1)*.5,m=j%2?-1:1
 let dy=(u-.5)*h*2.5,dx=m*(Math.abs(dy)>h?v*w:w-60+v*124)+10*Math.sin(j+t*9+clock)
 let width=(10+52*u)*(.7+.3*Math.sin(t*12+j)),height=2+9*v*v
 g.save();g.translate(mid,cy);g.rotate(-.033);g.beginPath();g.rect(dx-width/2,dy,width,height);g.clip()
 if(j%7===0)rect(-550,-200,1100,400,j%14?a:'#ddd');else pano(80*Math.cos(t*3+j))
 g.restore()
 }
 }
function ride(t,clock){
 let q=ease(t),x=1165-q*95,y=727+9*q,z=549+104*q
 g.drawImage(bg,-300+280*t,-35*t)
 g.save();g.translate(0,786);g.rotate(-.078)
 rect(-20,0,1550,190,'#19191c')
 for(let j=0;j<90;j++)rect((j*139+t*1250+clock*190)%1750-300,2+j*1.5,260,1,j%3?'#66666650':'#aaaaaa70')
 for(let j=0;j<9;j++)rect((j*270+t*3120+clock*270)%2160-300,61,263,17,j%2?'#be5323':'#ddd')
 g.restore()
 g.beginPath();g.moveTo(637,59);g.lineTo(1252,59);g.arcTo(1372,59,1372,190,115);g.lineTo(1372,758);g.strokeStyle=white;g.lineWidth=47;g.stroke()
 txt('DUKE',666,66,'bold 19px mono',ink,4)
 for(let j=0;j<8;j++){g.save();g.translate(1075+17*j,52);g.transform(1,0,-.62,1,0,0);rect(0,0,6,14,j<=t*8?'#ed5017':'#b7b8bc');g.restore()}
 g.save();g.translate(1365,192);g.rotate(Math.PI/2);txt('KTM   /   DUKE',0,0,'17px mono',ink,3);g.restore()
 for(let j=0;j<50;j++)rect(1363,475+j*5,18,2,j<50*t?'#e45319':ink)
 rect(86,729,410,2,'#ffffff60');rect(86,727,410*t,6,'#ff681c')
 for(let j=0;j<=20;j++)rect(86+j*20.5,723,1,14,'#eee')
 for(let j=0;j<220;j++){
 let p=(j*.618+t*2.7+clock*.75)%1,b=(j*13.719)%1
 let X=x-z*.24+p*520,Y=y-p*b*237-14
 g.globalAlpha=(1-p)*.92;rect(X,Y,1+4*b,1+b,j%9?'#ddd':a)
 }
 g.globalAlpha=1
 g.save();g.translate(x-115,y-3);g.rotate(-.078);g.scale(1,.085)
 let shadow=g.createRadialGradient(0,0,25,0,0,365);shadow.addColorStop(0,'black');shadow.addColorStop(1,'#00000000');rect(-400,-400,800,800,shadow);g.restore()
 g.save();g.translate(x,y);g.rotate(.07*Math.sin(t*4));let w=z*bike.width/bike.height;g.drawImage(bike,-w*.5,-z,w,z);g.restore()
}
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
const small=matchMedia('(max-width: 900px)')
const load=async name=>{
 const img=new Image()
 img.src=new URL('../assets/'+name+'.webp',import.meta.url)
 await img.decode()
 return img
}
const scenes=[...document.querySelectorAll('canvas.motion')]
const active=new Set()
let handle=0,last=-100,clock=0
function request(){if(!handle && active.size && !document.hidden)handle=requestAnimationFrame(frame)}
function frame(now){
 handle=0
 if(!quiet.matches && now-last<32){request();return}
 const dt=Math.min(.05,(now-last)/1000)
 clock+=dt
 last=now
 for(const c of active){
  const r=c.getBoundingClientRect(),mobile=small.matches
  const t=quiet.matches?.55:clamp((innerHeight-r.top)/(innerHeight+r.height))
  const scale=Math.min(devicePixelRatio,1.6,1920/r.width)
  const width=Math.round(r.width*scale),height=Math.round(r.height*scale)
  if(!width||!height)continue
  if(c.width!==width||c.height!==height){c.width=width;c.height=height}
  g=c.getContext('2d',{alpha:false})
  const hiking=c===scenes[0]
  const view=mobile?810:Math.min(1440,810*r.width/r.height)
  const left=mobile?630:1440-view
  g.setTransform(width/view,0,0,height/810,-left*width/view,0)
  if(hiking)trek(t,clock,dt,r)
  else ride(t,clock)
 }
 if(!quiet.matches)request()
}
const visible=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)active.add(e.target)
  else {
   active.delete(e.target)
   if(e.target===scenes[0])eyeProgress=0
  }
 }
 request()
})
const preload=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  const c=e.target
  preload.unobserve(c)
  const hiking=c===scenes[0]
  Promise.all((hiking?['ridge','trekker','summit']:['duke','track']).map(load)).then(images=>{
   if(hiking){
    ;[ridge,hiker,art]=images
    const mono=document.createElement('canvas')
    mono.width=ridge.width;mono.height=ridge.height
    const ctx=mono.getContext('2d')
    ctx.filter='grayscale(1) contrast(1.06)'
    ctx.drawImage(ridge,0,0);ridge=mono
   }else [bike,bg]=images
   visible.observe(c)
  }).catch(()=>c.style.visibility='hidden')
 }
},{rootMargin:'1000px'})
scenes.forEach(c=>preload.observe(c))
quiet.addEventListener('change',request)
addEventListener('resize',request)
document.addEventListener('visibilitychange',request)
