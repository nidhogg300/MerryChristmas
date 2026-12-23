document.querySelectorAll('[data-texto]').forEach(el=>el.textContent=textos[el.dataset.texto])
const $=s=>document.querySelector(s), audio=$('audio'), letter=$('article'), pages=[...document.querySelectorAll('section')]
let interacted=false
function play(){audio.play().catch(()=>{})}
$('#sound').onclick=()=>{interacted=true; audio.paused?play():audio.pause()}
for(const event of ['playing','pause'])audio.addEventListener(event,()=>{
 $('#sound').classList.toggle('active',!audio.paused)
 $('#sound').ariaLabel=audio.paused?'Activar música':'Pausar música'
})
function show(n){
 pages.forEach((p,i)=>p.hidden=i!==n)
 letter.scrollTop=0
 $('#closeLetter').focus({preventScroll:true})
}
$('#openLetter').onclick=()=>{
 if(!interacted)play()
 document.body.classList.add('reading')
 $('main').inert=true
 letter.hidden=false
 show(0)
}
$('#closeLetter').onclick=()=>{
 document.body.classList.remove('reading')
 letter.hidden=true
 $('main').inert=false
 $('#openLetter').focus()
}
onkeydown=e=>{if(e.key==='Escape'&&!letter.hidden)$('#closeLetter').click()}
document.querySelectorAll('.next').forEach((el,i)=>el.onclick=()=>show((i+1)%3))
document.querySelectorAll('#wishes button').forEach((el,i)=>el.onclick=()=>{
 el.classList.add('lit')
 $('#wish').textContent=textos['deseo'+(i+1)]
})
function tick(){
 let d=Math.floor((Date.parse(textos.fechaContador)-Date.now())/1000)
 $('#timer').innerHTML=d<0?(d>-86400?textos.hoy:textos.despues):[86400,3600,60,1].map((v,i)=>'<div>'+String(Math.floor(d/v)%[1e7,24,60,60][i]).padStart(2,'0')+'<sub>'+['días','horas','min','seg'][i]+'</sub></div>').join('')
}
tick();setInterval(tick,1000)
const c=$('canvas'),ctx=c.getContext('2d'),rand=Math.random,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let flakes=Array.from({length:155},()=>[rand(),rand(),rand(),rand()*7]),burst=[]
function size(){c.width=innerWidth;c.height=innerHeight}
size();onresize=size
addEventListener('pointerdown',e=>{if(!reduce)for(let i=0;i<16;i++)burst.push([e.clientX,e.clientY,rand()*5-2.5,-rand()*4,1])})
function draw(t){
 ctx.clearRect(0,0,c.width,c.height)
 for(let a of flakes){
 a[1]=(a[1]+.00035+a[2]*.00095)%1
 ctx.globalAlpha=.15+.55*a[2];ctx.fillStyle='#fff6e9';ctx.beginPath();ctx.arc(a[0]*c.width+12*Math.sin(a[3]+t*.0006),a[1]*c.height,.45+a[2]**3*1.75,0,7);ctx.fill()
 }
 for(let a of burst){ctx.globalAlpha=a[4];ctx.fillStyle='#f47484';ctx.font='15px serif';ctx.fillText('♥',a[0]+=a[2],a[1]+=a[3]);a[4]-=.02}
 burst=burst.filter(a=>a[4]>0)
 if(!reduce)requestAnimationFrame(draw)
}
draw(0)
