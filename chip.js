{
const c=document.querySelector('canvas').getContext('2d')
c.scale(2,2);c.translate(399,248);c.transform(1,.46,-1,.46,0,0)
let seed=89;function random(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,w,h,f,s){c.fillStyle=f;c.fillRect(x,y,w,h);if(s){c.strokeStyle=s;c.strokeRect(x,y,w,h)}}
function slab(r,z,h,f,s){for(let i=z-h;i<z;i++){let a=r+i;box(-a,-a,r*2,r*2,i%6===0?'#719d48':'#17241e')}box(-r-z,-r-z,2*r,2*r,f,s)}
for(let j=0;j<4;j++){c.rotate(Math.PI/2)
for(let i=-28;i<=28;i++){
let y=i*5,t=160+random()*140,k=(i>0?1:-1)*random()*85
c.beginPath();c.moveTo(90,y);c.lineTo(t,y);c.lineTo(t+Math.abs(k),y+k);c.lineTo(580,y+k)
c.lineWidth=random()*1.35+.4;c.strokeStyle=random()<.12?'#a5f854':'#375932';c.stroke()
box(t+Math.abs(k)-2,y+k-2,4,4,random()<.4?'#cbff82':'#54873a')
}}
c.lineWidth=1
slab(142,10,10,'#213024','#96e64e')
c.shadowColor='#8dff22';c.shadowBlur=34;slab(133,19,4,'#9fea43','#deff85');c.shadowBlur=0
slab(138,28,8,'#243a29','#c6f680')
for(let j=0;j<4;j++){c.save();c.translate(-28,-28);c.rotate(Math.PI/2*j)
for(let i=-130;i<132;i+=4){box(i,132,2,5,'#a7bc80');if(random()<.7)box(i,108,2,21,'#5a8140')}
for(let i=-118;i<120;i+=13)box(i,114,9,10,'#101810','#78906d')
c.restore()}
slab(105,38,8,'#839182','#d7eed0')
slab(100,44,6,'#162221','#b5dd90')
slab(92,48,4,'#152c21','#94bb66')
for(let a=0;a<8;a++)for(let b=0;b<8;b++){
let x=-137+a*22.5,y=-137+b*22.5
box(x,y,21,21,'#20351c','#608533')
for(let i=0;i<6;i++)for(let k=0;k<5;k++)box(x+1+i*3.25,y+1+k*4,2.5,3,random()<.34?'#8ab545':'#426322')
}
slab(49,51,3,'#101b16','#bdfe5c')
c.fillStyle='#cbff79';c.font='bold 34px Arial,sans-serif';c.textAlign='center';c.fillText('GPU',-51,-40)
}
