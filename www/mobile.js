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
