const annualWealth=[27,56,38,47,118,206,211,770,987,1540]
const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),dlg=$('dialog'),input=$('input'),paths=['M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 21Q8 19 3 20ZM12 6V21','M8 5H21M8 12H21M8 19H21M3 5H4M3 12H4M3 19H4','M9 18C9 15 5 15 5 9A7 7 0 0 1 19 9C19 15 15 15 15 18ZM10 21H14','M3 12A9 9 0 1 0 12 3Q6 3 3 8M3 3V8H8M12 7V12L16 15','M5 3H20V21H5ZM3 7H7M3 12H7M3 17H7M11 8H16M11 12H15','M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21','M5 3H19V21L12 16L5 21Z']
const icon=(i,f=false)=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="'+(f?'#91cc37':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'
$('#search').innerHTML=icon(5)+'搜索';$('#saved').innerHTML=icon(6)+'我的收藏';$('.start').insertAdjacentHTML('afterbegin',icon(0))
const labels=['全书总结','逐章精读','管理与战略','发展历程','读书笔记','人生曲线'],num=i=>String(i).padStart(2,'0'),ref=i=>'<button class="green" onclick="go(1,'+i+')">'+icon(0)+' 第 '+num(i)+' 章 · '+chapters[i][1]+'</button>',pages=i=>chapters[i][0]+'–'+(i===0?14:i===11?144:i===23?259:chapters[i+1][0]-1)
let marks=JSON.parse(localStorage.wittMarks||'[]'),last=0
function go(t,i=last){dlg.close();let h='#'+t+'-'+i;if(location.hash===h)render();else location.hash=h}
onhashchange=()=>render()
function render(first=false){
document.querySelectorAll('dialog[open]').forEach(d=>d.close())
let [t,i]=location.hash.slice(1).split('-').map(Number);if(!labels[t])t=0;if(!chapters[i])i=0;last=i
$('nav div').innerHTML=[0,1,5,2,3,4].map(j=>'<button class="'+(j===t?'active':'')+'" onclick="go('+j+')">'+(j===5?'<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M2 19L9 10L14 14L22 4"/></svg>':icon(j))+labels[j]+'</button>').join('')
let body='',side='<div class="book"><img src="book.jpg" alt="英文原版封面"><div><b>The Thinking Machine</b>Stephen Witt<br>Viking · 2025<br>两部 · 共 23 章</div></div><hr>'
if(t===5){body=lifePage();side='<b>人生阶段</b>'+[0,3,4,7,11,14].map(j=>'<button onclick="lifeJump('+j+')">'+life[j][0]+' · '+life[j][3]+'</button>').join('')}else if(t===0){
body='<h2>全书总结</h2><p class="lead">玩家打游戏的显卡，为什么成了训练人工智能的关键工具？斯蒂芬·维特用三十年的创业史，追踪一群工程师如何把处理像素的机器变成训练神经网络的基础设施。</p>'+overview.map(([a,b,c],j)=>'<section id="a'+j+'"><h3>'+a+'</h3><p>'+b+'</p><p>'+c+'</p></section>').join('')+'<button class="start" onclick="go(1,0)">阅读引言</button>'
side+='<b>本页目录</b>'+overview.map(([a],j)=>'<button onclick="jump('+j+')"><em>'+num(j+1)+'</em>'+a+'</button>').join('')
}else if(t===1){

side='<b>章节目录</b>'+chapters.map((x,j)=>(j===1||j===12?'<hr><div class="muted">第'+(j===1?'一':'二')+'部</div>':'')+'<button class="'+(i===j?'on':'')+'" onclick="go(1,'+j+')"><em>'+(j?num(j):'序')+'</em>'+x[1]+'</button>').join('')
body=chapters.map(([p,a,b,c,d],i)=>'<section class="reading" id="ch'+i+'"><div class="row"><span class="label">'+(i?'第 '+num(i)+' 章':'引言')+'　PDF '+pages(i)+' 页</span><button class="mark" onclick="mark('+i+')"></button></div><h2>'+a+' <span class="muted">'+titles[i]+'</span></h2><h3>'+b+'</h3><p>'+c+'</p><h3>精读解析</h3><p>'+d+'</p></section>').join('')+'<button class="start" onclick="go(4)">整理读书笔记</button>'
}else if(t===2||t===3){
body='<h2>'+labels[t]+'</h2>'+(t===2?strategy.map(([a,b,c,k],j)=>'<div id="a'+j+'" class="block"><span class="label">'+(j<3?'管理哲学':'商业战略')+'</span><h3>'+a+'</h3><p>'+b+'</p><p class="note">'+c+'</p>'+ref(k)+'</div>'):timeline.map(([a,b,c,k],j)=>'<div class="time" id="a'+j+'"><strong class="green">'+a+'</strong><h3>'+b+'</h3><p>'+c+'</p>'+ref(k)+'</div>')).join('')
side+='<b>快速定位</b>'+(t===2?strategy:timeline).map((x,j)=>'<button onclick="jump('+j+')">'+x[0]+'</button>').join('')
}else{
body='<h2>读书笔记</h2><div id="clips"></div><h3>阅读复盘</h3><p class="lead">复盘英伟达的三次选择，先问一个问题。每次转向之后，客户少做了什么工作？</p>'+[['放弃曲面路线','游戏开发者可以继续沿用已有工具。判断技术路线时，先把客户需要重做的工作列出来。',4],['留下 CUDA','科学家不用再把数学问题扮成图形问题。看一项平台投资有没有希望，可以观察陌生用户能否独立做出新东西。',9],['收购 Mellanox','客户可以把更多集群通信问题交给同一家供应商。衡量性能时，从单卡每秒计算量换到整项任务耗时。',16],['留给自己的反问','我会用什么证据区分值得坚持的 CUDA 和应该放弃的 NV1？如果由我主持评审，谁能安全地提出相反意见？',23]].map(([a,b,k])=>'<div class="block"><h3>'+a+'</h3><p>'+b+'</p>'+ref(k)+'</div>').join('')+'<h3>我的摘记</h3><textarea placeholder="写下你的判断、证据或疑问…" aria-label="我的摘记" oninput="localStorage.wittText=this.value"></textarea><div class="muted">摘记和收藏仅保存在当前应用或浏览器中。</div>'
side+='<b>离线复习</b><p class="muted">导出全书总结、逐章解析、管理与战略、时间线、复盘和个人摘记。</p><button class="green" onclick="downloadNotes()">下载 Markdown 笔记</button>'
}
main.innerHTML='<article>'+body+'</article><aside class="'+(t===1?'chapter':'')+'">'+side+'</aside>'
if(t===1){
 chapters.forEach((_,j)=>paint(j))
 centerChapter()
 $('#ch'+i).scrollIntoView()
}
if(t===4)$('article textarea').value=localStorage.wittText||''
if(t!==1&&(!first||location.hash))scrollTo(0,Math.round(document.querySelector(".hero").getBoundingClientRect().bottom+scrollY-(document.documentElement.classList.contains("installed")?readingOffset():0)))
let active=$('.active');nav.scrollLeft=active.offsetLeft-nav.clientWidth/2+active.clientWidth/2
if(t===5)pickYear(2024)
bindNotes(t)
}
function jump(j){scrollBy(0,$('#a'+j).getBoundingClientRect().top-readingOffset()-22)}
function paint(i){let f=marks.includes(i);$('#ch'+i+' .mark').innerHTML=icon(6,f)+(f?'已收藏':'收藏')}
function mark(i){marks=marks.includes(i)?marks.filter(x=>x!==i):marks.concat(i);localStorage.wittMarks=JSON.stringify(marks);paint(i)}
function pop(f,contents=false){$('dialog h2').textContent=f?'我的收藏':'搜索精读';input.hidden=!!f||contents;input.value='';input.oninput=()=>{$('#results').innerHTML=chapters.map((x,i)=>(f?marks.includes(i):[titles[i],...x].join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))?'<button class="hit" onclick="go(1,'+i+')"><em>'+(i?num(i):'序')+'</em>'+x[1]+' · '+x[2]+'</button>':'').join('')||(f?'还没有收藏。打开任一章节，点击「收藏」即可。':'没有匹配的章节，请尝试其他关键词。')};input.oninput();dlg.showModal();dlg.scrollTop=0;if(!f&&!contents)input.focus()}
function downloadNotes(){let md=['# 思维机器｜Stephen Witt · Viking 2025','## 全书总结',...overview.map(x=>'### '+x.join('\n\n')),'## 逐章精读',...chapters.map(([p,a,b,c,d],i)=>'### '+num(i)+' '+a+' / '+titles[i]+' · PDF '+pages(i)+(marks.includes(i)?' ★':'')+'\n\n'+b+'\n\n'+c+'\n\n精读解析　'+d),'## 人生曲线',...life.map(([y,o,r,t,d])=>'### '+y+' 年 · 约 '+(y-1963)+' 岁 · '+o+' · '+r+'\n\n'+t+'\n\n'+d),'## 个人净资产估值（福布斯全球富豪榜，2025 年起为书外补充）',...annualWealth.map((v,i)=>(2017+i)+' 年 · '+v+' 亿美元'),'数据汇总 https://www.networthplanet.com/jensen-huang-net-worth/','## 管理与战略',...strategy.map(([a,b,c,k])=>'### '+a+'（第 '+k+' 章）\n\n'+b+'\n\n'+c),'## 发展历程',...timeline.map(([a,b,c,k])=>'### '+a+' '+b+'（第 '+k+' 章）\n\n'+c),'## 阅读复盘',$('article').innerText.split('阅读复盘').pop().split('我的摘记')[0],...exportClips(),'## 我的摘记',localStorage.wittText||''].join('\n\n');if(window.webkit?.messageHandlers?.saveMarkdown){window.webkit.messageHandlers.saveMarkdown.postMessage(md);return}if(window.ReaderAndroid){window.ReaderAndroid.exportNotes(md);return}let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown'}));a.download='思维机器精读.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function readingOffset(){return document.documentElement.classList.contains('installed')?document.querySelector('header').offsetHeight:nav.offsetHeight}
render(true)

function centerChapter(){
 const a=$('aside'), current=$('.on')
 a.scrollTop=current.offsetTop-a.clientHeight/2
}
addEventListener('scroll',()=>{
 if(!$('.reading'))return
 const all=[...document.querySelectorAll('.reading')]
 let n=all.findLastIndex(el=>el.getBoundingClientRect().top<=readingOffset()+60)
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)n=all.length-1
 if(n<0||last===n)return
 last=n
 $('.on').classList.remove('on')
 document.querySelectorAll('.chapter button')[n].classList.add('on')
 centerChapter()
 history.replaceState(null,'','#1-'+n)
},{passive:true})
function lifePage(){
 const rows=['成长与求学','AMD','LSI Logic','英伟达 · 图形','英伟达 · CUDA','英伟达 · 系统']
 return '<h2>黄仁勋的人生曲线</h2><p class="lead">从绘制电路到规划数据中心，他负责的问题一步步扩大。三十岁前在 LSI Logic 认识的两位客户，后来成了他的创业伙伴。</p><p class="muted">横轴按关键年份等距排列，年份间隔不等。点击年份或数据点，对照职业经历与个人净资产。年龄按年份估算。</p>'+combinedChart(rows)+life.map(([year,org,role,title,desc,k],j)=>'<section class="career" id="life'+j+'"><div><strong>'+year+' 年</strong><br>约 '+(year-1963)+' 岁</div><div><h3>'+title+'</h3><div class="green">'+org+'　·　'+role+'</div><p>'+desc+'</p>'+ref(k)+'</div></section>').join('')
}
function lifeJump(j){
 $('#life'+j).scrollIntoView({block:'start'})
 $('#life'+j).animate([{background:'#e7f9cc'},{background:'white'}],{duration:1300})
}

function combinedChart(rows){
 const years=[...new Set([...life.map(r=>r[0]),...annualWealth.map((_,i)=>2017+i)])].sort((a,b)=>a-b)
 const x=y=>128+years.indexOf(y)*38
 const cy=n=>294-n*51,wy=v=>294-v*255/1600
 let path='M128 294'
 for(let j=1;j<life.length;j++){
  const [y,,,,,,stage]=life[j],prev=life[j-1][6]
  path+=' H'+(x(y)-19)+' Q'+x(y)+' '+cy(prev)+' '+x(y)+' '+cy(stage)
 }
 const grid=rows.map((label,i)=>'<text x="106" y="'+(cy(i)+5)+'" text-anchor="end">'+label+'</text><path d="M116 '+cy(i)+'H1054" stroke="#35483f" stroke-dasharray="3 5"/>').join('')
 const ticks=[0,400,800,1200,1600].map(v=>'<text x="1064" y="'+(wy(v)+5)+'" fill="#ffcd86">'+v+'</text>').join('')
 const points=annualWealth.map((v,i)=>x(2017+i)+','+wy(v)).join(' ')
 const dots=life.map(([y,,,,,,stage])=>'<circle cx="'+x(y)+'" cy="'+cy(stage)+'" r="5" fill="#b0f75a" stroke="#182a1b" stroke-width="2"/>').join('')
 const money=annualWealth.map((v,i)=>'<rect x="'+(x(2017+i)-4)+'" y="'+(wy(v)-4)+'" width="8" height="8" fill="#ffbd61"/><text x="'+x(2017+i)+'" y="'+(wy(v)+(i===9?22:-13))+'" text-anchor="middle" fill="#ffd49c">'+v+'</text>').join('')
 const buttons=years.map(y=>'<button data-year="'+y+'" style="left:'+x(y)+'px" onclick="pickYear('+y+')" aria-label="查看 '+y+' 年"><span>'+y+'</span></button>').join('')
 return '<div class="wealth"><div class="legend"><span>● 人生曲线 · 左轴</span><span>■ 个人净资产 · 右轴（亿美元）</span></div><div class="plot"><div><svg viewBox="0 0 1110 360" aria-hidden="true">'+grid+ticks+'<path d="'+path+'" stroke="#b0f75a" stroke-width="3" fill="none"/>'+dots+'<polyline fill="none" stroke="#ffbd61" stroke-width="3" points="'+points+'"/>'+money+'</svg>'+buttons+'</div></div><div id="yearDetail" aria-live="polite"></div><div class="muted">职业经历截至 2024 年。财富数据为《福布斯》全球富豪榜年度估值，2017 年前缺少同口径数据，2025、2026 年为书外补充。</div><div class="sources">数据来源　<a target="_blank" rel="noopener" href="https://www.networthplanet.com/jensen-huang-net-worth/">历年榜单记录汇总</a> · <a target="_blank" rel="noopener" href="https://www.forbes.com/sites/chasewithorn/2024/04/02/forbes-worlds-billionaires-list-2024-the-top-200/">福布斯 2024</a> · <a target="_blank" rel="noopener" href="https://www.forbes.com/sites/chasewithorn/2026/03/10/forbes-worlds-billionaires-list-2026-the-top-200/">福布斯 2026</a></div></div>'
}
function pickYear(year){
 const i=year-2017,v=annualWealth[i],prev=annualWealth[i-1],diff=v-prev
 const dates=['3 月','3 月','3 月','4 月','4 月','3 月 11 日','3 月 10 日','3 月 8 日','3 月 7 日','3 月 1 日']
 const j=life.findLastIndex(r=>r[0]<=year),[event,org,role,title]=life[j]
 const btn=$('[data-year="'+year+'"]'),sc=$('.plot')
 sc.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 sc.scrollLeft=btn.offsetLeft-sc.clientWidth/2
 const trend=prev?(diff>0?'+':'')+(diff/prev*100).toFixed(1)+'% · 较上年'+(diff>0?'增加':'减少')+Math.abs(diff)+' 亿美元':v?'首个估值年份':'缺少同口径估值'
 const career=year>2024?'书外补充':event===year?title:'英伟达 · 数据中心与 AI 系统'
 $('#yearDetail').innerHTML='<div><strong>'+year+' 年 '+(dates[i]||'')+' · 约 '+(year-1963)+' 岁</strong><br>'+career+'</div><div><strong>'+(v?v.toLocaleString('en-US')+' 亿美元':'暂无数据')+'</strong><br>'+trend+'</div><button class="green" onclick="lifeJump('+j+')">查看 '+event+' 年经历</button>'
}
if(document.documentElement.classList.contains('installed')){
 const home=$('.top strong')
 home.tabIndex=0;home.setAttribute('role','button');home.setAttribute('aria-label','返回首页')
 home.onclick=()=>{if(location.hash)history.pushState(null,'',location.pathname);render(true);scrollTo(0,0)}
 home.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')home.click()}
}
if(document.documentElement.classList.contains('installed')){
 const menu=document.createElement('button'),support=document.createElement('button')
 menu.textContent='目录';support.textContent='打赏'
 menu.onclick=()=>{
  pop(0,true)
  input.blur()
  input.hidden=true
  $('dialog h2').textContent='章节目录'
 }
 support.onclick=()=>$('#tipCode').showModal()
 $('.top div').prepend(menu)
 $('.top div').append(support)
 const adaptReading=()=>{
   const reading=scrollY>Math.min(innerHeight*.15,110)||location.hash.startsWith('#1-')
   $('.tipFloat').hidden=reading
   support.hidden=!reading
 }
 addEventListener('scroll',adaptReading,{passive:true})
 addEventListener('hashchange',adaptReading)
 adaptReading()
}
