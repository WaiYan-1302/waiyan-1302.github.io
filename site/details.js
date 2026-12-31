const projects=[
 {name:'BCI Virtual Lab',icon:'ui/scope.png',info:destinations.workshop.entries[2][1],image:'ui/eeg.png',tags:'Python  /  MNE  /  Colab'},
 {name:'Lingoloop',icon:'ui/book.png',info:destinations.workshop.entries[1][1],tags:'Vocabulary  /  Web app'},
 {name:'OYM Hub',icon:'ui/tent.png',info:destinations.workshop.entries[0][1],tags:'Camp coordination',github:'https://github.com/WaiYan-1302/OYM-Hub'},
 {name:'On Your Code',icon:'ui/console.png',info:'A programming puzzle adventure. Arrange commands to guide Kaira through an underground world.',tags:'Unity  /  Pixel art'},
 {name:'PyawLite',icon:'ui/voice.png',info:'A communication app with Burmese text-to-speech and large illustrated controls.',tags:'Accessibility  /  Speech'},
 {name:'Blue Hour',icon:'assets/skiff.png',info:'Explore my portfolio by paper boat. Meet the guitarist and visit three islands.',tags:'JavaScript  /  Pixelorama',demo:'home',github:'https://github.com/WaiYan-1302/waiyan-1302.github.io'}
]
const $=s=>detail.querySelector(s)
let pageId='',index=0,opened=false,closing=false,drag=null,blockClick=false
const key=(a,t,label)=>'<button class="key" data-act="'+a+'" aria-label="'+label+'">'+t+'</button>'
const exitKey='<button class="key exit" data-act="close" aria-label="Close"></button>'
const arrows=()=>'<nav>'+key('prev','◀','Previous')+'<span id="count" aria-live="polite"></span>'+key('next','▶','Next')+'</nav>'
function showPanel(id,push=true){
 pageId=id;index=id==='campus'?1:0;opened=false;closing=false
 detail.className=id
 if(id==='workshop'){
 detail.innerHTML=exitKey+'<section class="lcd"><header><h1 id="heading">Projects</h1><span class="led">BLUE HOUR</span></header><div id="rail">'+projects.map((p,i)=>'<button class="project" data-i="'+i+'"><img draggable="false" alt="" src="'+p.icon+'"><strong>'+p.name+'</strong><small>View details</small></button>').join('')+'</div><section id="projectDetail" hidden><img alt=""><div><h2></h2><p></p><small></small></div></section>'+arrows()+'</section><footer><span id="help">Swipe or use the arrows</span>'+key('back','‹ Projects','Back to projects')+key('demo','▶ Demo','Demo')+key('github','GitHub','GitHub')+'</footer>'
 }else if(id==='campus'){
 detail.innerHTML=exitKey+'<section class="spread"><div class="sheet"><h1 id="heading">Education</h1>'+['MEXT Scholarship','Kyushu University','Research interests'].map((n,i)=>'<button class="entry" data-i="'+i+'">'+n+'<small>'+['2024','Undergraduate','Biosignal processing'][i]+'</small></button>').join('')+'</div><div class="rings"><i></i><i></i><i></i><i></i></div><div class="sheet"><h2></h2><img class="picture" alt=""><p></p></div></section>'
 }else{
 detail.innerHTML=exitKey+'<header><h1 id="heading">Social Work</h1><select aria-label="Organisation">'+destinations.camp.entries.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select></header><div class="post"><img class="picture" alt=""><article><img class="stamp" alt="" src="ui/stamp.png"><h2></h2><strong></strong><p></p></article></div>'+arrows()
 $('select').onchange=e=>selectItem(+e.target.value)
 }
 renderPanel()
 if(!detail.open)detail.showModal()
 if(push)history.pushState({blue:id},'','#'+id)
 focusMain()
}
function focusMain(){
 const node=(!opened&&$('.project.current'))||$('.entry.current')||$('select')||$('[data-act=back]')
 node?.focus({preventScroll:true})
}
function renderPanel(){
 if($('#count'))$('#count').textContent=String(index+1).padStart(2,'0')+' / 0'+(pageId==='camp'?3:projects.length)
 if(pageId==='workshop'){
 const p=projects[index],n=projects.length
 detail.classList.toggle('reading',opened)
 $('#rail').hidden=opened;$('#projectDetail').hidden=!opened
 detail.querySelectorAll('.project').forEach((b,i)=>{
 const d=(i-index+n+n/2)%n-n/2
 b.style.setProperty('--step',d)
 b.classList.toggle('current',d===0);b.classList.toggle('far',Math.abs(d)>1)
 b.tabIndex=d===0?0:-1;b.inert=Math.abs(d)>1;b.setAttribute('aria-hidden',Math.abs(d)>1?'true':'false')
 b.setAttribute('aria-label',d===0?'View '+projects[i].name:'Select '+projects[i].name)
 })
 $('#help').hidden=opened;$('[data-act=back]').hidden=!opened
 for(let a of ['demo','github'])$('[data-act='+a+']').disabled=!opened||!p[a]
 $('#projectDetail img').src=p.image||p.icon
 $('#projectDetail h2').textContent=p.name;$('#projectDetail p').textContent=p.info;$('#projectDetail small').textContent=p.tags
 }else if(pageId==='campus'){
 detail.querySelectorAll('.entry').forEach((b,i)=>{b.classList.toggle('current',i===index);b.setAttribute('aria-pressed',i===index)})
 $('h2').textContent=destinations.campus.entries[index][0]
 $('.picture').src=['assets/skiff.png','ui/campus.png','ui/eeg.png'][index]
 $('p').textContent=destinations.campus.entries[index][1]
 }else{
 $('select').value=index
 $('h2').textContent=destinations.camp.entries[index][0]
 $('article strong').textContent=['Vice President','Counselor & IT','Student activities'][index]
 $('article p').textContent=destinations.camp.entries[index][1]
 $('.picture').src=['ui/festival.png','assets/camp.png','ui/campus.png'][index]
 }
}
function selectItem(i){
 let n=pageId==='workshop'?projects.length:3
 index=(i+n)%n;opened=false;renderPanel()
 if(pageId==='workshop')focusMain()
 if(!reduced.matches&&pageId!=='workshop')$('.picture').animate([{opacity:.45,transform:'translateX(10px)'},{opacity:1,transform:'none'}],{duration:245})
}
function dismiss(home=false){
 if(closing)return;closing=true
 detail.classList.add('closing')
 setTimeout(()=>{detail.close();closing=false;if(home)goMap(false)},reduced.matches?0:200)
}
function leave(home=false){
 if(history.state?.blue)history.back()
 if(home)dismiss(true)
 else if(!history.state?.blue)dismiss()
}
window.addEventListener('popstate',e=>{
 if(e.state?.blue&&away)showPanel(e.state.blue,false)
 else if(detail.open&&!closing)dismiss()
})
detail.oncancel=e=>{e.preventDefault();if(opened)selectItem(index);else leave()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&away&&!detail.open){goMap(false);boat.focus()}
 if(!detail.open||e.target.tagName==='SELECT')return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
 e.preventDefault();selectItem(index+(e.key==='ArrowRight'?1:-1))
 }
})
detail.onclick=e=>{
 if(blockClick||closing)return
 let b=e.target.closest('button');if(!b)return
 const action=b.dataset.act,i=Number(b.dataset.i)
 if(!reduced.matches)b.animate([{translate:'0 0'},{translate:'0 3px',filter:'brightness(.86)',offset:.34},{translate:'0 0'}],{duration:155})
 if(action==='close')leave()
 else if(action==='back')selectItem(index)
 else if(action==='next'||action==='prev')selectItem(index+(action==='next'?1:-1))
 else if(action==='demo'||action==='github'){
 let link=projects[index][action]
 if(opened&&link==='home')leave(true)
 else if(opened&&link&&/^https:\/\//.test(link))window.open(link,'_blank','noopener,noreferrer')
 }else if(i===index&&pageId==='workshop'){
 opened=true;renderPanel();$('[data-act=back]').focus()
 }else if(Number.isInteger(i))selectItem(i)
}
detail.onpointerdown=e=>{
 blockClick=false
 const zone=e.target.closest('#rail,.post')
 if(!zone||!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,zone}
}
detail.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let dx=e.clientX-drag.x
 if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(e.clientY-drag.y)){
 drag.zone.setPointerCapture(e.pointerId)
 drag.zone.style.setProperty('--pull',Math.max(-120,Math.min(120,dx*.55))+'px')
 drag.zone.classList.add('moving')
 }
}
detail.onpointerup=detail.onpointercancel=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const {x,y,zone}=drag;drag=null
 let dx=e.clientX-x
 blockClick=zone.classList.contains('moving')
 zone.classList.remove('moving');zone.style.removeProperty('--pull')
 if(e.type==='pointerup'&&Math.abs(dx)>32&&Math.abs(dx)>Math.abs(e.clientY-y))selectItem(index+(dx<0?1:-1))
 setTimeout(()=>blockClick=false,50)
}
