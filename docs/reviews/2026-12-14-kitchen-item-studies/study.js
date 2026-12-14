const params=new URLSearchParams(location.search)
const [mode,stage]=(/^[abc]-(rich|mvp)$/.test(params.get('view'))?params.get('view'):'a-rich').split('-')
const rich=stage==='rich', A=mode==='a', B=mode==='b', C=mode==='c'
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal')
const icon=(n,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`
const nameOf={a:'Working Index',b:'House Editions',c:'The Pass'}
document.title=`${nameOf[mode]} · ${rich?'Enriched':'MVP'} · Misebox`
const phone=params.has('phone'),embed=params.has('embed')
const link=(m=mode,s=stage,p=phone)=>`?view=${m}-${s}${p?'&phone':''}`
document.body.className=mode+' '+stage+(embed?' embed':'')
$('#bar').innerHTML=`<div class="lab"><b>MISEBOX <span>/</span> STUDIES</b><select aria-label="Concept" onchange="location.href=this.value">${Object.entries(nameOf).map(([m,n])=>`<option value="${link(m)}" ${m===mode?'selected':''}>${m.toUpperCase()} · ${n}</option>`).join('')}</select></div>
<div class="pair">${['rich','mvp'].map(s=>`<a href="${link(mode,s)}" class="${stage===s?'chosen':''}">${s==='rich'?'Enriched':'MVP'}</a>`).join('')}</div>
<div class="pair devices"><a aria-label="Desktop preview" class="${!phone?'chosen':''}" href="${link(mode,stage,false)}">${icon('monitor',15)}</a><a aria-label="Mobile preview" class="${phone?'chosen':''}" href="${link(mode,stage,true)}">${icon('smartphone',15)}</a></div>`
if(phone&&!embed){
app.className='phone'
app.innerHTML=`<iframe title="Mobile study" src="${link(mode,stage,false)}&embed"></iframe>`
}else start()
function start(){
const nav=['Overview','Identity & Brand','Team','Items','Menus','Bookings','Prep','Purchasing','Food Safety','Equipment','Finance','Reports']
const glyphs=['layout-dashboard','badge','users','list','book-open','calendar-days','chef-hat','package','shield-check','wrench','wallet','chart-no-axes-column']
const brand=`<div class="brand">${icon('chef-hat',28)}<strong>misebox</strong></div>`
const add=`<button class="primary" data-act="new">${icon('plus',18)} New Item</button>`
const search=`<label class="search">${icon('search',18)}<input id="q" type="search" aria-label="Search Items" placeholder="${C?'Find a dish':'Search Items'}" autocomplete="off"><kbd>/</kbd></label>`
const title=`<div class="title">${B?'<small>CASA LUNA &nbsp; / &nbsp; THE COLLECTION</small>':''}<h1>${A?'Kitchen Items':'Items'}${B?'<em>.</em>':''}</h1>${A?`<p>Casa Luna &nbsp; · &nbsp; ${dishes.length} Items</p>`:''}</div>`
const sort=`<button class="sort" aria-label="Change sort order" data-act="sort">${icon('arrow-down-up',16)}<span id="sortLabel">Sort</span></button>`
let query='',filter='All',availability='All',az=false,grid=false,stars=false,timer,focusId
const kinds=[...new Set(dishes.map(d=>C?d.station:d.cat))]
const countOff=()=>dishes.filter(d=>d.off).length
const tabs=()=>rich?`<div class="tabs">${['All',...kinds].map(k=>`<button data-filter="${k}" aria-pressed="${k===filter}">${k==='All'?C?'All stations':B?'All dishes':'All Items':k}${B?'':`<span>${dishes.filter(d=>k==='All'||(C?d.station:d.cat)===k).length}</span>`}</button>`).join('')}</div>`:''
const status=()=>`<select class="availability" aria-label="Filter availability" id="status">${['All','Available','Sold out'].map(v=>`<option ${availability===v?'selected':''} value="${v}">${v==='All'?'Availability':v}</option>`).join('')}</select>`
const views=`<div class="switch"><button data-act="list" aria-label="List view">${icon('rows-3',16)}</button><button data-act="grid" aria-label="Grid view">${icon('layout-grid',16)}</button></div>`
app.innerHTML=`<div class="shade" data-act="nav"></div><aside>${brand}<nav>${nav.map((n,i)=>`<button title="${n}" ${i===3?'aria-current="page" data-act="home"':'disabled'}>${icon(glyphs[i])}<span>${n}</span></button>`).join('')}</nav>
<footer><button disabled title="Settings">${icon('settings')}<span>Settings</span></button><div><i>CL</i><span>Casa Luna</span></div><div><i>DW</i><span>Daniel Watson</span></div></footer></aside>
<main><header><button class="hamb" aria-label="Open navigation" data-act="nav">${icon('menu')}</button><div class="crumb">${'Workspace'} ${icon('chevron-right',14)} <b>Items</b></div>${C?`<div class="time">${icon('clock-3',16)}<span>Casa Luna</span> <b id="clock"></b></div>`:`<div class="signature">${icon('chef-hat',17)} Casa Luna</div>`}</header>
<section><div class="heading">${title}${C?search:''}${add}</div>
${C&&rich?'<div id="summary"></div>':''}
<div class="tools">${C?'':search}${rich&&!C?status():''}${B&&rich?`<button data-act="stars" aria-label="Starred Items">${icon('star')}</button>`:''}${sort}${A?views:''}</div>
<div id="filters"></div><div id="results"></div></section></main>`
if(C){const clock=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});clock();setInterval(clock,10000)}
const photo=d=>rich&&d.image?`<div class="pic ${d.image.includes('study')?'full':'cut'}" data-dish="${d.i}"><img alt="" src="${d.image.includes('study')?'../../../projects/misebox/misebox-app/public/img/item':'photos'}/${d.image}.${d.image.includes('study')?'jpg':'webp'}"></div>`:''
const num=n=>String(n).padStart(2,'0')
const state=d=>`<button class="state ${d.off?'off':''}" data-toggle="${d.i}" aria-label="${d.name}, ${d.off?'sold out':'available'}. Change availability"><i></i>${d.off?'Sold out':'Available'}</button>`
const action=d=>`<button class="more" aria-label="Actions for ${d.name}" data-more="${d.i}">${icon('ellipsis')}</button>`
const text=d=>`<div class="copy"><h3>${d.name}</h3><p>${d.desc}</p></div>`
const row=d=>`<article class="row">${photo(d)}${text(d)}${rich?`<div class="meta">${C?d.cat:d.station}</div>${state(d)}${action(d)}`:''}<span class="arrow">${icon('chevron-right')}</span><button class="hit" aria-label="Select ${d.name}" data-pick="${d.i}"></button></article>`
const poster=d=>`<article class="tile color${d.i%6} ${rich&&d.image?'has':'bare'}">
<div class="top"><span>${B?`Nº ${num(d.i+1)}`:rich?d.cat:'Item '+num(d.i+1)}</span>${rich?`<button data-star="${d.i}" aria-pressed="${d.star}" aria-label="Star ${d.name}">${icon('star',17)}</button>`:icon('arrow-up-right',22)}</div>
${photo(d)}${text(d)}
${rich?`<div class="bottom">${state(d)}${B?`<span>${d.cat}</span>`:''}${action(d)}</div>`:''}
<button class="hit" aria-label="Select ${d.name}" data-pick="${d.i}"></button></article>`
function render(){
const list=dishes.filter(d=>(!stars||d.star)&&(filter==='All'||(C?d.station:d.cat)===filter)&&(availability==='All'||d.off===(availability==='Sold out'))&&(d.name+' '+d.desc).toLowerCase().includes(query.trim().toLowerCase()))
if(az||C&&!rich)list.sort((a,b)=>a.name.localeCompare(b.name))
$('#sortLabel').textContent=C&&!rich?(az?'Z–A':'A–Z'):az?'A–Z':'Sort'
$('[data-act=sort]').setAttribute('aria-pressed',az)
if(A){$('[data-act=grid]').setAttribute('aria-pressed',grid);$('[data-act=list]').setAttribute('aria-pressed',!grid)}
if(B&&rich)$('[data-act=stars]').setAttribute('aria-pressed',stars)
if(C&&rich)$('#summary').innerHTML=['All','Available','Sold out'].map((n,i)=>`<button data-status="${n}" aria-pressed="${n===availability}">${i?'<i></i>':''}${i?n:'All Items'} <b>${[dishes.length,dishes.length-countOff(),countOff()][i]}</b></button>`).join('')
$('#filters').innerHTML=tabs()
let content=''
if(!list.length)content=`<div class="empty"><h2>No matching Items</h2><button data-act="clear">Clear search${rich?' and filters':''}</button></div>`
else if(B||grid)content=`<div class="tiles">${list.map(poster).join('')}</div>`
else if(C){
const group=d=>rich&&!az?d.station:d.name[0].toUpperCase()
const groups=[...new Set(list.map(group))]
if(!rich||az)groups.sort();if(!rich&&az){groups.reverse();list.reverse()}
content=`<div class="stations">${groups.map(g=>{const items=list.filter(d=>group(d)===g);return `<div class="group"><h2>${g} <span>${items.length}</span></h2>${items.map(row).join('')}</div>`}).join('')}</div>`
}else content=`<div class="table">${rich?'<div class="columns"><span>Item</span><span>Station</span><span>Availability</span></div>':''}${list.map(row).join('')}</div>`
$('#results').innerHTML=`<div class="resultcount ${list.length===dishes.length?'total':''}" aria-live="polite">${list.length} ${list.length===1?'Item':'Items'}${list.length!==dishes.length?' found':''}</div>`+content
}
function say(msg,undo){
clearTimeout(timer)
const t=$('#toast')
t.innerHTML=msg+(undo?' <button id="undo">Undo</button>':'')
t.className='show'
if(undo)$('#undo').onclick=()=>{undo();render();t.className=''}
timer=setTimeout(()=>t.className='',4000)
}
function toggle(d){d.off=!d.off;render();say(d.name+(d.off?' · Sold out':' · Available'),()=>d.off=!d.off)}
function open(html){
modal.innerHTML=`<button class="close" aria-label="Close" data-act="close">${icon('x')}</button>`+html
modal.showModal()
}
function menu(d){
open(`<small>ITEM ACTIONS</small><h2>${d.name}</h2><p>${d.station} · ${d.cat} · ${d.menus} ${d.menus===1?'menu':'menus'}</p>
<button class="option" data-toggle="${d.i}">${icon('circle-check')} Mark ${d.off?'available':'sold out'}</button>
<button class="option" data-star="${d.i}">${icon('star')} ${d.star?'Remove star':'Star Item'}</button>`)
}
$('#q').oninput=e=>{query=e.target.value;render()}
if($('#status'))$('#status').onchange=e=>{availability=e.target.value;render()}
document.addEventListener('keydown',e=>{
if(modal.open)return
if(e.key==='/'&&document.activeElement!==$('#q')){e.preventDefault();$('#q').focus()}
if(e.key==='Escape'){app.classList.remove('nav');if(document.activeElement===$('#q')){$('#q').value=query='';render()}}
})
document.addEventListener('click',e=>{
const b=e.target.closest('button,[data-act]')
if(!b||b.disabled||b.type==='submit'&&b.form)return
const {act,filter:f,status,toggle:t,more,star,pick}=b.dataset
if(act==='close')return modal.close()
if(act==='nav')return app.classList.toggle('nav')
if(act==='new'){
open(`<small>CASA LUNA</small><h2>New Item</h2><form><label>Name<input required placeholder="Item name" autofocus></label><label>Description<textarea rows="3" placeholder="Describe the dish"></textarea></label><p>Design preview · No data will be saved.</p><button class="primary" type="submit">Preview Item</button></form>`)
modal.querySelector('form').onsubmit=ev=>{ev.preventDefault();const [name,desc]=modal.querySelectorAll('input,textarea');if(!name.value.trim())return name.focus();modal.innerHTML='<small>UNSAVED PREVIEW</small><h2></h2><p></p><button class="primary" data-act="close">Close preview</button>';modal.querySelector('h2').textContent=name.value;modal.querySelector('p').textContent=desc.value}
return
}
if(more!==undefined)return menu(dishes[more])
if(pick!==undefined)return say(dishes[pick].name+' · Detail outside this study')
if(modal.open)modal.close()
if(t!==undefined)return toggle(dishes[t])
if(star!==undefined){const d=dishes[star];d.star=!d.star;say(d.star?'Item starred':'Star removed')}
if(f){filter=f; const pos=$('.tabs').scrollLeft;render();$('.tabs').scrollLeft=pos;return}
if(status)availability=status
if(act==='sort')az=!az
if(act==='stars')stars=!stars
if(act==='list'||act==='grid')grid=act==='grid'
if(act==='clear'||act==='home'){filter=availability='All';stars=false;$('#q').value=query='';if($('#status'))$('#status').value='All';app.classList.remove('nav')}
if(b.id!=='undo')render()
})
render()
}
