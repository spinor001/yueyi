const clipBar=document.createElement('div'),editor=document.createElement('dialog')
clipBar.id='clipBar'
clipBar.hidden=true
clipBar.innerHTML='<button>划线</button><button>写笔记</button>'
editor.id='editor'
editor.innerHTML='<h2>写笔记</h2><div class="muted"></div><blockquote></blockquote><textarea placeholder="这段话让你想到什么？" aria-label="笔记内容"></textarea><div class="row"><button class="cancel">取消</button><button class="start">保存笔记</button></div>'
document.body.append(clipBar,editor)
const draft=editor.querySelector('textarea')
let view,segments=[],pending,editing,returnTo,clips=JSON.parse(localStorage.wittClips||'[]')
function bindNotes(t){
 view=t;clipBar.hidden=true;pending=null
 const walker=document.createTreeWalker($('article'),NodeFilter.SHOW_TEXT)
 segments=[]
 while(walker.nextNode()){
  const n=walker.currentNode
  if(!n.parentElement.closest('button,textarea,#clips,.plot,.wealth')&&n.data.trim())segments.push(n)
 }
 if(t===4)listClips()
 else $('aside').insertAdjacentHTML('beforeend','<hr><div class="muted">选中正文即可划线或写笔记。</div><button class="green" onclick="go(4)">我的划线与笔记</button>')
 highlightClips()
 if(returnTo){
  const c=returnTo;returnTo=null
  const r=clipRange(c)
  if(r)scrollBy(0,r.getBoundingClientRect().top-innerHeight*.35)
 }
}
function clipRange(c){
 if(c.view!==view||!segments[c.a]||!segments[c.b])return
 const r=new Range()
 try{r.setStart(segments[c.a],c.start);r.setEnd(segments[c.b],c.end)}catch{return}
 return excerpt(r)===c.quote?r:null
}
function highlightClips(){
 if(!CSS.highlights)return
 CSS.highlights.set('clipped',new Highlight(...clips.map(clipRange).filter(Boolean)))
}
function selectionBar(){
 clipBar.hidden=true
 const sel=getSelection()
 if(editor.open||!sel.rangeCount||sel.isCollapsed)return
 const r=sel.getRangeAt(0)
 if(!$('article')?.contains(r.commonAncestorContainer))return
 let a=segments.findIndex(n=>r.intersectsNode(n)),b=segments.findLastIndex(n=>r.intersectsNode(n))
 if(a<0)return
 const first=segments[a],end=segments[b]
 const start=r.startContainer===first?r.startOffset:0,stop=r.endContainer===end?r.endOffset:end.length
 const trimmed=new Range();trimmed.setStart(first,start);trimmed.setEnd(end,stop)
 const quote=excerpt(trimmed)
 if(!quote)return
 const group=first.parentElement.closest('.reading,.block,.time,section')
 const chapter=group?.classList.contains('reading')?Number(group.id.slice(2)):0
 const source=labels[view]+(group?' · '+(chapter?'第 '+chapter+' 章 ':'')+group.querySelector('h2,h3').innerText:'')
 pending={view,a,b,start,end:stop,quote,chapter,source}
 const bounds=trimmed.getClientRects()
 const box=sel.focusNode===r.startContainer&&sel.focusOffset===r.startOffset?bounds[0]:bounds[bounds.length-1]
 if(!box||box.bottom<65||box.top>innerHeight)return
 clipBar.hidden=false
 clipBar.style.left=Math.max(8,Math.min(innerWidth-clipBar.offsetWidth-8,(box.left+box.right-clipBar.offsetWidth)/2))+'px'
 clipBar.style.top=(box.top>130?box.top-55:box.bottom+10)+'px'
}
document.addEventListener('selectionchange',selectionBar)
addEventListener('scroll',()=>{if(!getSelection().isCollapsed)selectionBar()},{passive:true})
clipBar.onmousedown=e=>e.preventDefault()
clipBar.onpointerdown=e=>e.preventDefault()
clipBar.firstChild.onclick=()=>saveClip(pending)
clipBar.lastChild.onclick=()=>openClip(pending)
function openClip(c){
 editing=c;clipBar.hidden=true
 editor.querySelector('h2').textContent=c.id?'编辑笔记':'写笔记'
 editor.querySelector('.muted').textContent=c.source
 editor.querySelector('blockquote').textContent=c.quote
 draft.value=c.note||''
 editor.showModal();draft.focus()
}
editor.querySelector('.cancel').onclick=()=>editor.close()
editor.querySelector('.start').onclick=()=>saveClip({...editing,note:draft.value.trim()})
function saveClip(c){
 const previous=clips.find(x=>x.view===c.view&&x.a===c.a&&x.start===c.start&&x.b===c.b&&x.end===c.end)
 const entry={id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),...previous,...c}
 persist([entry,...clips.filter(x=>x.id!==entry.id)])
 editor.close();clipBar.hidden=true;getSelection().removeAllRanges()
}
function persist(next){
 localStorage.wittClips=JSON.stringify(next);clips=next
 highlightClips()
 if(view===4)listClips()
}
function listClips(){
 const list=$('#clips')
 list.innerHTML='<strong>我的划线与笔记（'+clips.length+'）</strong><p class="muted">选中正文，点击「划线」保存摘录，或点击「写笔记」记录想法。仅保存在当前设备的应用或浏览器中。</p>'
 for(const c of clips){
  const item=document.createElement('div')
  item.className='clip'
  item.innerHTML='<div class="muted"></div><blockquote></blockquote><p></p><div class="tools"><button class="green">回到原文</button><button>编辑</button><button>删除</button></div>'
  item.firstChild.textContent=c.source
  item.querySelector('blockquote').textContent=c.quote
  item.querySelector('p').textContent=c.note||''
  const [back,edit,remove]=item.querySelectorAll('button')
  back.onclick=()=>{returnTo=c;go(c.view,c.chapter)}
  edit.onclick=()=>openClip(c)
  remove.onclick=()=>{if(confirm('删除这条划线及笔记？'))persist(clips.filter(x=>x.id!==c.id))}
  list.append(item)
 }
}
function exportClips(){
 return ['## 我的划线与笔记',...clips.map(c=>'### '+c.source+'\n\n> '+c.quote.replaceAll('\n','\n> ')+'\n\n'+(c.note||''))]
}
document.addEventListener('click',e=>{
 if(!e.target.closest('article')||!getSelection().isCollapsed)return
 for(const c of clips){
 const r=clipRange(c)
 if(r&&Array.from(r.getClientRects()).some(b=>e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)){openClip(c);break}
 }
})

function excerpt(trimmed){
 const copy=trimmed.cloneContents()
 copy.querySelectorAll('button,#clips,textarea,.plot,.wealth').forEach(el=>el.remove())
 copy.querySelectorAll('h2,h3,p,section').forEach(el=>el.append('\n'))
 return copy.textContent.trim()
}
