(()=>{
 const native=!!window.ReaderAndroid || !!window.webkit?.messageHandlers?.saveMarkdown
 const installed=native||window.navigator.standalone||matchMedia('(display-mode: standalone)').matches
 if(installed)document.documentElement.classList.add('installed')
 const install=document.getElementById('install'),setup=document.getElementById('setup'),status=document.getElementById('offline'),direct=document.getElementById('directInstall')
 let request
 install.onclick=()=>setup.showModal()
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();request=event;direct.hidden=false
 })
 direct.onclick=async()=>{
  if(!request)return
  await request.prompt();request=null;direct.hidden=true
 }
 window.addEventListener('appinstalled',()=>{setup.close();install.hidden=true})
 if(native)return
 if(!('serviceWorker' in navigator)){status.textContent='此浏览器暂不支持离线缓存。';return}
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  status.textContent='离线内容已就绪。笔记保存在当前设备，跨设备阅读前可导出备份。'
 }).catch(()=>{status.textContent='离线内容未就绪，请联网后重新打开。'})
})()

;(async function countVisit(){
 const label=document.getElementById('visits')
 if(!label || location.hostname!=='yueji.spinor4d.com'){
  if(label)label.hidden=true
  return
 }
 const key='reader:lastTotal'
 const number=new Intl.NumberFormat('zh-CN')
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),8000)
 try{
  const response=await fetch('https://cdn.busuanzi.cc/api.php',{
   method:'POST',credentials:'omit',referrerPolicy:'origin',cache:'no-store',
   body:JSON.stringify({url:location.origin+'/',referrer:''}),signal:controller.signal
  })
  if(!response.ok)throw new Error()
  const total=Number((await response.json()).busuanzi_site_pv)
  if(!Number.isSafeInteger(total)||total<1)throw new Error()
  label.querySelector('b').textContent=number.format(total)
  try{localStorage.setItem(key,String(total))}catch{}
 }catch{
  let last
  try{last=Number(localStorage.getItem(key))}catch{}
  label.textContent=Number.isSafeInteger(last)&&last>0?'上次统计 '+number.format(last)+' 次':'访问统计暂不可用'
 }finally{clearTimeout(timeout)}
})()
