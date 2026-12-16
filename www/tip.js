(()=>{
 const button=document.querySelector('.tipFloat'), small=matchMedia('(max-width:760px)')
 let pointer=null,dragged=false
 const key=()=>small.matches?'tipPositionMobile':'tipPositionDesktop'
 const limits=()=>Math.max(0,innerHeight-(document.documentElement.classList.contains('installed')?document.querySelector('nav').offsetHeight:0)-button.offsetHeight-2*(small.matches?7:14))
 function position(y,save=false){
   const pad=small.matches?7:14,span=limits(),offset=Math.max(0,Math.min(span,y-pad))
   button.style.bottom='auto'
   button.style.top=pad+offset+'px'
   if(save&&small.matches)localStorage.setItem(key(),String(offset/(span||1)))
 }
 function restore(){
   button.style.removeProperty('top')
   button.style.removeProperty('bottom')
   if(small.matches&&(!document.documentElement.classList.contains('installed')||localStorage.getItem(key())!==null))position(7+Number(localStorage.getItem(key())??1)*limits())
 }
 button.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   dragged=false
   pointer={id:e.pointerId,y:e.clientY,top:button.getBoundingClientRect().top}
   button.setPointerCapture(e.pointerId)
 })
 button.addEventListener('pointermove',e=>{
   if(!pointer||pointer.id!==e.pointerId)return
   const dy=e.clientY-pointer.y
   if(!dragged&&Math.abs(dy)<6)return
   dragged=true
   button.classList.add('dragging')
   position(pointer.top+dy)
 })
 button.addEventListener('lostpointercapture',e=>{
   if(pointer?.id!==e.pointerId)return
   pointer=null
   button.classList.remove('dragging')
   if(dragged)position(button.getBoundingClientRect().top,true)
 })
 button.addEventListener('click',e=>{
   if(!dragged||e.detail===0)document.getElementById('tipCode').showModal()
   dragged=false
 })
 button.addEventListener('keydown',e=>{
   const y=button.getBoundingClientRect().top
   const keys={ArrowUp:y-30,ArrowDown:y+30,Home:0,End:innerHeight}
   if(Object.hasOwn(keys,e.key)){e.preventDefault();if(!small.matches&&e.key==="Home")restore();else{position(keys[e.key],true)}}
 })
 addEventListener('resize',restore)
 addEventListener('storage',e=>{if(e.key===key())restore()})
 restore()
})()
