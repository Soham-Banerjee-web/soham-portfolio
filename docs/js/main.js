import {projects} from './content.js'
const $=q=>document.querySelector(q)
for(const svg of document.querySelectorAll('.lines')){
 for(let i=0;i<38;i++){
 const path=document.createElementNS(svg.namespaceURI,'path')
 path.setAttribute('d',`M0 ${360+i*2} C180 ${365-i*7},270 ${135+i*10},470 ${200+i*5} S700 ${-40+i*9},900 ${55+i*6}`)
 svg.append(path)
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const layers=[...document.querySelectorAll('[data-speed]')].map(el=>({el,section:el.closest('section'),k:+el.dataset.speed}))
let pending=false,travel
function measure(){
 for(const l of layers){
  const r=l.section.getBoundingClientRect()
  l.top=r.top+scrollY;l.height=r.height
 }
 schedule()
}
function render(){
 pending=false
 const y=scrollY,h=innerHeight
 for(const {el,top,height,k,section} of layers){
  if(top>y+h+150||top+height<y-150)continue
  const d=section.id==='home'?y:y+h/2-top-height/2
  const offset=reduced.matches?0:Math.min(height*.65,Math.max(-height*.65,d))*k
  el.style.transform='translate3d(0,'+offset+'px,0)'
 }
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',measure)
new ResizeObserver(measure).observe(document.body)
reduced.addEventListener('change',measure)
measure()
function cancelTravel(){cancelAnimationFrame(travel)}
for(const event of ['wheel','touchstart','pointerdown','keydown'])addEventListener(event,cancelTravel,{passive:true})
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return
 const target=document.querySelector(link.hash)
 if(!target)return
 e.preventDefault()
 cancelTravel()
 const start=scrollY,t0=performance.now()
 const end=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,start+target.getBoundingClientRect().top-$('header').offsetHeight))
 const duration=reduced.matches?0:Math.min(1250,430+Math.sqrt(Math.abs(end-start))*12)
 if(location.hash!==link.hash)history.pushState(null,'',link.hash)
 function move(t){
  const p=duration?Math.min(1,Math.max(0,(t-t0)/duration)):1
  scrollTo(0,start+(end-start)*p*p*(3-2*p))
  if(p<1)travel=requestAnimationFrame(move)
  else {target.tabIndex=-1;target.focus({preventScroll:true})}
 }
 travel=requestAnimationFrame(move)
})
const dialog=$('dialog')
document.querySelectorAll('[data-project]').forEach(btn=>btn.onclick=()=>{
 const {label,name,paragraphs,links=[]}=projects[btn.dataset.project]
 $('article').innerHTML=`<div class="eyebrow">${label}</div><h2 id="projectName">${name}</h2>`+paragraphs.map(p=>'<p>'+p+'</p>').join('')+links.map(([title,url])=>`<a class="text-link" href="${url}" target="_blank" rel="noopener">${title}</a>`).join(' ')
 dialog.showModal();dialog.scrollTop=0
})
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('soham@fluidein.com');$('#copied').textContent='Copied'}catch{$('#copied').textContent='Select the address to copy'}setTimeout(()=>$('#copied').textContent='',3000)}

// Projected wave spectrum on the original portrait.
const ctx=$('.portrait canvas').getContext('2d')
let seed=287
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
// Bake the stipple once instead of filtering the moving layer on every scroll.
const halo=$('.sun').getContext('2d')
const dots=halo.createImageData(850,850)
for(let n=0;n<850*850;n++){
 const r=Math.hypot(n%850-425,Math.floor(n/850)-425)
 const opacity=Math.max(0,Math.min(1,(381-r)/132+(rand()-.5)*1.5))
 dots.data.set([17,21,27,opacity*246],4*n)
}
halo.putImageData(dots,0,0)
// Keep the right eye and cheek free of the projection.
ctx.save()
ctx.translate(-102,0)
const wave=y=>586+15*Math.sin((y-115)*.009)+9*Math.sin(y*.044)+5*Math.sin(y*.097)+3*Math.cos(y*.19)+.022*(y-225)
ctx.save()
ctx.beginPath()
ctx.moveTo(400,0)
for(let y=0;y<480;y++)ctx.lineTo(wave(y),y)
ctx.lineTo(400,480)
ctx.clip()
const veil=ctx.createLinearGradient(400,0,590,0)
for(const [p,a] of [[0,0],[.32,.36],[.61,.52],[.82,.6],[1,.64]])veil.addColorStop(p,'rgba(4,6,10,'+a+')')
ctx.fillStyle=veil
ctx.fillRect(400,0,200,480)
for(let i=0;i<8800;i++){
 const x=410+rand()*185
 ctx.fillStyle='rgba(0,0,0,'+(.27*rand())+')'
 ctx.fillRect(x,rand()*463,rand()*3,2)
}
ctx.restore()
for(let i=7;i>=0;i--){
 ctx.strokeStyle=i===0?'#fff2b6':i===1?'#f4b24d':'rgba(183,199,209,'+(.56-i*.055)+')'
 ctx.shadowColor='#ff9b0b'
 ctx.shadowBlur=i===0?13:i===1?7:0
 ctx.lineWidth=i===0?3.6:i===1?2:1.2
 ctx.beginPath()
 for(let y=36;y<465;y++)ctx.lineTo(wave(y)-i*(5+Math.sin(y*.04)*1.7)+rand()*2,y)
 ctx.stroke()
 if(!i)ctx.stroke()
}
ctx.shadowBlur=0
for(let i=0;i<950;i++){
 const y=36+rand()*429
 ctx.fillStyle='rgba(255,211,116,'+rand()+')'
 ctx.fillRect(wave(y)+(rand()-.5)*rand()*41,y,2,rand()*3)
}
const fade=ctx.createLinearGradient(0,0,0,480)
for(const [p,a] of [[0,0],[.21,1],[.79,1],[1,0]])fade.addColorStop(p,'rgba(0,0,0,'+a+')')
ctx.globalCompositeOperation='destination-in'
ctx.fillStyle=fade
ctx.fillRect(0,0,1095,600)
ctx.restore()
const glitch=$('#mountains .projection')
// One composited layer for the fragmented edges.
const hiker=$('#mountains .figure img')
hiker.decode().then(()=>{
 const strip=document.createElement('canvas')
 strip.width=800;strip.height=640
 const g=strip.getContext('2d')
 g.filter='url(#trek-orange)'
 g.drawImage(hiker,100,0,600,1066)
 g.filter='none'
 const still=document.createElement('canvas')
 still.width=800;still.height=640
 const ink=still.getContext('2d')
 for(let i=0;i<46;i++){
  const y=rand()*586,h=rand()**3*42+2,x=(rand()-.5)*240
  ink.drawImage(strip,0,y,800,h,x,y,800,h)
 }
 glitch.append(still)
})
new IntersectionObserver(([entry])=>entry.target.classList.toggle('playing',entry.isIntersecting)).observe($('.print'))

// Three readable positions, with one card passing behind the shoulder per turn.
const orbit=$('.orbit'),cards=[...orbit.querySelectorAll('a')]
let position=0,elapsed=0,previous=0,raf=0,visible=false
let drag=null,snap=null,blockClick=false
const mouse=matchMedia('(hover:hover)')
function paint(){
 const turn=Math.floor(position)
 const f=position-turn
 cards.forEach((card,i)=>{
  const slot=((i-turn)%3+3)%3-1
  const a=(slot*60-f*(slot===-1?240:60))*Math.PI/180
  const depth=Math.cos(a),x=Math.sin(a),back=depth<0
  const scale=.77+.23*depth
  const y=depth*77-54-x*9+(reduced.matches?0:4*Math.sin(elapsed*.0017+i))
  card.style.transform='translate3d('+x*125+'%,'+y+'%,0) perspective(650px) rotateY('+(-x*32)+'deg) rotateZ('+(x*6-3)+'deg) scale('+scale+')'
  card.style.zIndex=back?'1':depth>.72?'5':'4'
  card.style.pointerEvents=back?'none':'auto'
 })
}
function drawOrbit(now){
 const dt=previous?Math.max(0,now-previous):0
 previous=now
 if(!drag){
  if(snap){
   const f=reduced.matches?1:Math.min(1,Math.max(0,(now-snap.start)/snap.duration))
   position=snap.from+(snap.to-snap.from)*(1-(1-f)**3)
   if(f===1){position=snap.to;snap=null;elapsed=0}
  }else if(!reduced.matches&&!orbit.matches(':has(a:focus-visible)')&&!(mouse.matches&&orbit.matches(':hover'))){
   elapsed+=dt
   if(elapsed>3750){
    const f=Math.min(1,(elapsed-3750)/2450)
    position=Math.floor(position)+f*f*(3-2*f)
    if(f===1)elapsed=0
   }
  }
 }
 paint()
 if(visible&&(!reduced.matches||snap))raf=requestAnimationFrame(drawOrbit)
}
function syncOrbit(){cancelAnimationFrame(raf);previous=0;drawOrbit(performance.now())}
function settle(to){
 snap={from:position,to,start:performance.now(),duration:220+150*Math.abs(to-position)}
 syncOrbit()
}
orbit.addEventListener('dragstart',e=>e.preventDefault())
orbit.addEventListener('pointerdown',e=>{
 const card=e.target.closest('a')
 if(!card||!e.isPrimary||e.button!==0)return
 blockClick=false
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,initial:position,width:orbit.clientWidth/3,moved:false}
 snap=null
 card.setPointerCapture(e.pointerId)
})
orbit.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x
 if(!drag.moved){
  if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
  drag.moved=true
  orbit.classList.add('dragging')
 }
 position=drag.initial-dx/drag.width
 paint()
})
function release(e){
 if(!drag||drag.id!==e.pointerId)return
 const delta=position-drag.initial
 blockClick=drag.moved
 let target=Math.round(position)
 if(drag.moved&&Math.abs(delta)>.24&&target===Math.round(drag.initial))target+=Math.sign(delta)
 drag=null
 orbit.classList.remove('dragging')
 settle(target)
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])orbit.addEventListener(type,release)
orbit.addEventListener('click',e=>{
 if(blockClick&&e.detail){e.preventDefault();e.stopPropagation();blockClick=false}
},true)
orbit.addEventListener('focusin',e=>{
 if(!drag&&e.target.matches(':focus-visible'))settle(Math.round(position))
})
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncOrbit()}).observe(orbit)
reduced.addEventListener('change',()=>settle(Math.round(position)))
syncOrbit()
