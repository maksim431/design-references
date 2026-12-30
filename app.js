const $=s=>document.querySelector(s)
const board=$('main'), modal=$('dialog'), field=$('input')
const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const bookmark=icon('M5 3h14v18l-7-5-7 5Z')
$('#favorites').insertAdjacentHTML('afterbegin',bookmark)
$('#save').innerHTML=bookmark
for(let i=0;i<6;i++) $('#logo').innerHTML+='<path stroke="#ff562b" stroke-width="5" stroke-linecap="butt" transform="rotate('+i*30+' 20 20)" d="M20 1V39"/>'
let category='Все', favorites=false, current,index,columns
const saved=new Set(JSON.parse(localStorage.getItem('designRefs')||'[]'))
const video=file=>/\.(mp4|webm)$/i.test(file)
function media(item,i,preview=false){
 const file=item.files[i]
 const el=document.createElement(video(file)?'video':'img')
 el.src='media/'+file
 if(video(file)){
  el.playsInline=true
  el.controls=!preview
  el.loop=true
  if(item.poster) el.poster='media/'+item.poster
  if(preview) el.preload='metadata'
 }else el.alt=item.title
 return el
}
for(const name of ['Все',...new Set(library.map(x=>x.category))]){
 const btn=document.createElement('button')
 btn.textContent=name
 btn.onclick=()=>{category=name;render()}
 $('nav').append(btn)
}
function render(){
 columns=getComputedStyle(board).gridTemplateColumns.split(' ').length
 const stacks=Array.from({length:columns},()=>document.createElement('section'))
 board.replaceChildren(...stacks)
 for(const btn of $('nav').children)btn.setAttribute('aria-pressed',btn.textContent===category)
 $('#favorites').setAttribute('aria-pressed',favorites)
 const items=library.filter(x=>(category==='Все'||x.category===category)&&(!favorites||saved.has(x.source))&&(x.title+' '+x.category).toLowerCase().includes(field.value.trim().toLowerCase()))
 $('#empty').hidden=!!items.length
 $('#empty').textContent=favorites&&!saved.size?'Откройте карточку и нажмите на закладку, чтобы сохранить её.':'Ничего не найдено. Попробуйте другую категорию или запрос.'
 items.forEach((item,i)=>{
  const btn=document.createElement('button')
  btn.className='card'
  btn.setAttribute('aria-label',item.title)
  btn.append(media(item,0,true))
  const badge=item.files.length>1?icon('M8 3h13v13H8Z M3 8v13h13'):video(item.files[0])?icon('M6 3v18l14-9Z'):''
  if(badge)btn.insertAdjacentHTML('beforeend','<small>'+badge+(item.files.length>1?item.files.length:'')+'</small>')
  btn.onclick=()=>{
   current=item
   $('#title').textContent=item.title
   $('footer a').href=item.source
   $('#save').setAttribute('aria-pressed',saved.has(item.source))
   show(0)
   modal.showModal()
   $('#dismiss').focus()
  }
  stacks[i%columns].append(btn)
 })
}
function show(i){
 const n=current.files.length
 index=(i+n)%n
 $('#stage').replaceChildren(media(current,index))
 $('#prev').hidden=$('#next').hidden=n===1
 $('#position').textContent=n===1?current.category:(index+1)+' / '+n
}
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
modal.onkeydown=e=>{
 if(current.files.length>1&&e.target.tagName!=='VIDEO'){
  if(e.key==='ArrowRight')show(index+1)
  if(e.key==='ArrowLeft')show(index-1)
 }
}
let start
$('#stage').ontouchstart=e=>start=e.touches[0].clientX
$('#stage').ontouchend=e=>{
 const delta=start-e.changedTouches[0].clientX
 if(current.files.length>1&&Math.abs(delta)>50)show(index+Math.sign(delta))
}
$('#dismiss').onclick=()=>modal.close()
modal.onclose=()=>{$('#stage').replaceChildren();if(favorites)render()}
$('#save').onclick=()=>{
 const key=current.source
 if(saved.has(key))saved.delete(key)
 else saved.add(key)
 localStorage.setItem('designRefs',JSON.stringify([...saved]))
 $('#save').setAttribute('aria-pressed',saved.has(key))
}
$('#favorites').onclick=()=>{favorites=!favorites;render()}
field.oninput=render
window.onresize=()=>{if(getComputedStyle(board).gridTemplateColumns.split(' ').length!==columns)render()}
render()
