const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2}), two=n=>fa(n).padStart(2,'۰')
const chapters=['توان فناوری دماوند','سپهر در گروه میدکو','با گرمای ما','با برق ما','همکاری و اجرا']
const starts=[1,6,10,15,19],group=n=>starts.filter(i=>i<=n).length-1
const links={'دماوند':'phdai.ir/','فراروم':'fararoom.com/','امیرکبیر':'meet.aut.ac.ir/','شرکت‌های میدکو':'www.midhco.ir/companies','سپهر':'www.midhco.ir/companies/شرکت-سپهر-بوتیای-ایرانیان','شرکت ملی گاز':'karvar.nigc.ir/','با گرمای ما':'bagarmayema.ir/','برقتو':'bargheto.com/'}
const glyph={
 cloud:'M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8Z',
 web:'M3 4h18v13H3zM8 21h8M12 17v4M3 8h18',
 net:'M9 2h6v5H9zM2 17h6v5H2zM16 17h6v5h-6zM12 7v5M5 17v-5h14v5',
 audio:'M2 10v4M6 6v12M10 2v20M14 8v8M18 5v14M22 10v4',
 chart:'M3 3v18h18M8 16v-5M13 16V4M18 16V8',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 plant:'M2 21V9l7 4V9l7 4 1-10h3l2 18ZM6 17h1m4 0h1m4 0h1',
 gas:'M12 2q6 5 3 10 4-1 4-4 6 13-7 14Q0 21 5 10q1 3 3 3 0-5 4-11Z',
 menu:'M3 5h18M3 12h18M3 19h18',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 print:'M6 8V2h12v6M6 17H2V8h20v9h-4M6 14h12v8H6z',
 mode:'M4 3h16v7H4zM4 14h16v7H4z',motion:'M4 6h7M2 12h9M6 18h5M14 5v14l8-7z'
}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${glyph[k]}"/></svg>`
const pic=(src,alt='',cls='')=>`<img src="assets/${src}" alt="${alt}" class="${cls}">`
const photo=s=>pic(s+'.jpg','','scene')
const jump=(n,t)=>`<button data-to="${n}">${t}</button>`
const item=([a,b,c],i)=>`<article><b>${a}</b><p>${b}</p>${c?'<small>'+c+'</small>':''}</article>`
const list=rows=>`<div class="list">${rows.map(item).join('')}</div>`
const brand=(img,txt)=>`<div class="brand">${pic(img)}<b>${txt}</b></div>`
const productBtns=()=>`<div class="products">${jump(16,icon('bolt')+'با برق ما')}${jump(11,icon('gas')+'با گرمای ما')}</div>`
function pyramid(rows){
 const parts=rows.map(([name,companies,scope,example],i)=>`<button aria-pressed="${i===4}" data-sector="${i}"><b>${name}</b><span>${companies.split('، ').join('<br>')}</span></button>`).join('')
 return `<div class="pyr">
 <div class="tiers">
 <div class="apex">${pic('midhco.png','میدکو')}<div><strong>میدکو</strong><br>شرکت مادر تخصصی توسعه معادن و صنایع معدنی خاورمیانه</div></div>
 <div class="mandate">سیاست‌گذاری و نظارت ‌ · ‌ مدیریت سرمایه‌گذاری ‌ · ‌ توسعه زنجیره ارزش و هم‌افزایی گروه</div>
 <div class="sectors">${parts}</div>
 <svg class="ties" viewBox="0 0 1000 50" preserveAspectRatio="none" aria-hidden="true">
 <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="#02876b" stroke="none"/></marker></defs>
 <path d="M100 0V26H900" />${[300,500,700,900].map(x=>`<path d="M${x} 26V6" marker-end="url(#arr)"/>`).join('')}</svg>
 <div class="base"><small>خط‌چین ‌ · ‌ همکاری پیشنهادی سپهر با صنایع گروه</small>${productBtns()}</div>
 </div>
 <aside>${pic('sepehr.webp','سپهر بوتیای ایرانیان')}<h3>نقش فرابخشی سپهر</h3>
 <b>بازوی تخصصی انرژی ‌ / ‌ پیشنهاد</b>
 <div id="sectorInfo" aria-live="polite"></div>
 <small>برای دیدن نمونه همکاری، یک حوزه را انتخاب کنید.</small></aside></div>`
}
function mock(g,rows){
 const title=g?'با گرمای ما':'با برق ما'
 const tabs=g?['پرونده مشترک','کنترل قرائت','گزارش مدیر']:['خرید برق','پرونده نیروگاه','پایش سبد']
 const signals=g?['مصرف دوره‌ای','قرائت نیازمند بازبینی','پرونده‌های بررسی‌شده']:['الگوی تقاضا','تولید نیروگاه','تولید سبد']
 const fields=g?['شناسه اشتراک','تصویر کنتور','دوره مصرف']:['شناسه نیروگاه','نوع قرارداد','دوره تولید']
 const data=g?[[35,45,55,69,78,92,70,64,48,40,29,22],[35,45,55,69,78,92,70,64,48,88,29,22],[12,19,20,30,36,40,49,55,62,71,79,95]]:[[28,36,28,52,58,80,69,72,91,73,54,39],[2,4,15,40,62,90,93,76,59,33,7,2],[6,10,32,44,68,77,89,86,74,46,22,3]]
 return `<div class="demo">${list(rows)}<div class="mock"><div class="mhead">${g?pic('gas.svg','با گرمای ما'):icon('bolt')}${title}<small>طرح مفهومی ‌ / ‌ داده فرضی</small></div>
 <div class="tabs">${tabs.map((t,i)=>`<button data-tab="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
 ${signals.map((s,i)=>`<div class="panel" ${i?'hidden':''}><b>${s}</b>
 <div class="bars">${data[i].map(h=>`<i style="height:${h}%"></i>`).join('')}</div>
 <div class="ticks">ابتدای دوره<span>پایان دوره</span></div><div class="check">${i?rows[i][0]:fields.join(' ‌ · ‌ ')} <span>${g?['ثبت اولیه','نیازمند اصلاح','آماده بررسی'][i]:['در انتظار پیشنهاد','بررسی مالک','تطبیق قرارداد'][i]}</span></div></div>`).join('')}</div></div>`
}
const ranges=[
 [['تعداد نیروگاه',1,200,40],['ظرفیت هر نیروگاه (کیلووات)',1,1000,20],['ضریب ظرفیت (درصد)',0,100,20]],
 [['خانوار دعوت‌شده',0,3000,2000],['مصرف ماهانه هر خانوار (متر مکعب)',0,1000,300],['مشارکت (درصد)',0,100,60],['صرفه‌جویی (درصد)',0,100,10]]
]
function sim(g,rows){
 return `<div class="sim"><div class="calc"><div class="controls"><b>سناریوی فرضی</b><button class="reset">بازنشانی ↺</button>
 ${ranges[+g].map(([label,min,max,v])=>`<label>${label}<output></output><input type="range" min="${min}" max="${max}" value="${v}" aria-label="${label}"></label>`).join('')}
 </div><div class="result" aria-live="polite"></div></div>${list(rows)}</div>`
}
function update(sec,g){
 const [n,c,r,s]=[...sec.querySelectorAll('input')].map(x=>{x.previousElementSibling.textContent=fa(+x.value);return +x.value})
 const count=g?Math.round(n*r/100):n,unit=g?c*s/100:n*c,total=g?count*unit:unit*8760*r/100
 const pct=g?(n*c?total*100/(n*c):0):100/n
 sec.querySelector('.result').innerHTML=`
 <small>${g?'صرفه‌جویی ماهانه ‌ / ‌ متر مکعب':'تولید سالانه ‌ / ‌ کیلووات‌ساعت'}</small><strong>${fa(total)}</strong>
 <div><b>${fa(count)}</b> ${g?'خانوار مشارکت‌کننده':'نیروگاه مشارکت‌کننده'}</div>
 <div><b>${fa(unit)}</b> ${g?'متر مکعب کاهش هر خانوار':'کیلووات ظرفیت تجمیعی'}</div>
 <div class="bar">${g?`<i style="width:${pct}%"></i>`:Array(n).fill('<i style="flex:1"></i>').join('')}</div>
 <small>${g?'سهم کاهش از مصرف دعوت‌شدگان':'سهم هر نیروگاه هم‌اندازه از سبد'} ‌ ${g&&(!n||!c)?'تعریف‌نشده':fa(pct)+'٪'}</small>
 <small class="formula">${g?'خانوار مشارکت‌کننده × مصرف ماهانه × نرخ کاهش':'ظرفیت کل × ضریب ظرفیت × ۸٬۷۶۰ ساعت'}</small>`
}
function path(rows,icons){
 return `<div class="path">${rows.map((r,i)=>`<div><span>${icons?icon(icons[i]):two(i+1)}</span>${item(r)}</div>`).join('')}</div>`
}
function view(n,r){
 switch(n){
 case 1:return photo('1509391366360-2e959784a276')+`<div class="partners">${r.map(item).join('')}</div><div class="start">${jump(2,'شروع ارائه ‌ ←')}${jump(6,'جایگاه سپهر')}${jump(20,'تصمیم‌های جلسه')}</div>`
 case 2:return photo('1558494949-ef010cbdcc31')+`<div class="years">${pic('phdailogo-mini.png','دماوند')}${item(r[0])}</div>`+list(r.slice(1))
 case 3:return `<div class="skills">${r.map((a,i)=>`<div>${icon(['web','net','audio','chip','chart','cloud'][i])}${item(a)}</div>`).join('')}</div>`
 case 4:return `<div class="case"><div>${pic('fararoom-logo-101.png','فراروم','farlogo')}${list(r)}</div><div class="gallery">${pic('webinar.jpg','وبینار فراروم')}${pic('meeting.jpg','جلسه مجازی فراروم')}<small>تصاویر معرفی فراروم ‌ · ‌ منبع، وب‌سایت محصول</small></div></div>`
 case 5:return `<div class="bridge"><div><b>تجربه دماوند</b><i></i><b>کاربرد پیشنهادی در سپهر</b></div>${r.map(([a,b],i)=>`<div><strong>${icon(['net','web','chart'][i])}${a}</strong><i>←</i><span>${b}</span></div>`).join('')}</div>`
 case 6:return pyramid(r)
 case 7:return `<div class="value">${item(r[0])}${item(r[1])}<div>${jump(16,item(r[2]))}${jump(11,item(r[3]))}</div>${item(r[4])}${item(r[5])}</div>`
 case 8:return photo('1473341304170-971dccb5ac1e')+path(r,['sun','bolt','chart','plant','chip'])
 case 9:return `<div class="strategy">${item(r[0])}<i>←</i>${item(r[1])}</div><div class="routes">${jump(11,item(r[2]))}${jump(16,item(r[3]))}</div>`
 case 10:return `<div class="matrix"><div><b>نمونه بازار</b><b>مسیر ورود</b><b>ارزش برای مشترک</b></div>${r.slice(0,3).map(([a,b,c])=>`<div><strong>${a}</strong><span>${b}</span><span>${c}</span></div>`).join('')}</div>`+item(r[3])
 case 11:case 16:return mock(n===11,r)
 case 12:return path(r)+`<div class="note">کاهش برآوردی = مصرف مبنای تعدیل‌شده − مصرف اندازه‌گیری‌شده در دوره مشابه</div>`
 case 13:return `<div class="pilot"><div>${item(r[0])}${item(r[1])}</div>${list(r.slice(2))}</div>`
 case 14:case 18:return sim(n===14,r)
 case 15:return `<div class="markets">${r.map((x,i)=>`<div>${icon(['plant','net','sun'][i])}${item(x)}</div>`).join('')}</div>`
 case 17:return path(r)+`<div class="note">پیش از اخذ پروانه فقط مسیر ثبت و پایش را با داده آزمایشی بسنجیم. شروع تجمیع و عرضه مشروط به احراز الزامات بازار است.</div>`
 case 19:return `<div class="collab"><div>${brand('sepehr.webp',r[0][0])}${item([r[0][1],r[0][2]])}</div><div>${brand('phdailogo-mini.png',r[1][0])}${item([r[1][1],r[1][2]])}</div></div><div class="contract">${item(r[2])}</div>${productBtns()}`
 case 20:return path(r.slice(0,5))+`<div class="decisions">${r.slice(5).map(item).join('')}</div>`
 }
}
slides.forEach(([title,lead,...lines],index)=>{
 const n=index+1,chapter=group(n),section=document.createElement('section')
 const [status,...refs]=lines.pop().slice(2).split(' | '), rows=lines.map(l=>l.split(' | '))
 section.id='s'+n
 section.className='c'+chapter+([5,6,10,13,15,19].includes(n)?' light':'')
 if(n===1)title=title.replace('با تکیه','<br>با تکیه')
 section.innerHTML=`<header><span>${n===1?'نشست مدیران گروه میدکو':two(chapter+1)+' ‌ / ‌ '+chapters[chapter]}</span><span>${n===1?'سپهر بوتیای ایرانیان ‌ × ‌ دماوند':two(n)+' ‌ از ‌ '+fa(slides.length)}</span></header>
 <h1>${title}</h1><p class="lead">${lead}</p>
 <div class="body">${view(n,rows)}</div>
 <div class="source">${status}${refs.map(k=>`<a target="_blank" rel="noopener" href="https://${links[k]}">${k} ↗</a>`).join('')}</div>`
 $('main').append(section)
 if(starts.includes(n))$('nav').insertAdjacentHTML('beforeend','<b>'+chapters[chapter]+'</b>')
 $('nav').insertAdjacentHTML('beforeend',jump(n,two(n)+' ‌ '+slides[index][0]))
 if(n===6){
  const buttons=all('[data-sector]')
  buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
   $('#sectorInfo').innerHTML='<b>'+rows[i][0]+'</b><p>'+rows[i][2]+'</p><strong>فرصت همکاری</strong><p>'+rows[i][3]+'</p>'
  })
  buttons[4].click()
 }
 if(n===11||n===16){
  const tabs=[...section.querySelectorAll('[data-tab]')]
  tabs.forEach((b,i)=>b.onclick=()=>{
   tabs.forEach(x=>x.setAttribute('aria-pressed',x===b))
   section.querySelectorAll('.panel').forEach((p,j)=>p.hidden=j!==i)
  })
 }
 if(n===14||n===18){
  section.oninput=()=>update(section,n===14)
  section.querySelector('.reset').onclick=()=>{
   section.querySelectorAll('input').forEach(x=>x.value=x.defaultValue)
   section.oninput()
  }
  section.oninput()
 }
})
const pages=all('section'),dialog=$('dialog')
let current=1,web=false,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function statusAt(n){
 current=n
 $('#num').textContent=two(n)+' / '+fa(pages.length)
 $('progress').value=n
 $('#prev').disabled=n===1
 $('#next').disabled=n===pages.length
 if(location.hash!=='#'+n)history.replaceState(null,'','#'+n)
}
function go(n){
 n=Math.min(pages.length,Math.max(1,n))
 const target=pages[n-1]
 pages.forEach(p=>p.classList.toggle('active',p===target))
 statusAt(n)
 if(web)target.scrollIntoView({block:'start'})
 else scrollTo(0,0)
}
document.onclick=e=>{
 const b=e.target.closest('[data-to]')
 if(b){dialog.close();go(+b.dataset.to)}
}
$('#menu').onclick=()=>{
 all('nav button').forEach((x,i)=>x.classList.toggle('here',i===current-1))
 dialog.showModal()
 $('.here').scrollIntoView({block:'center'})
}
$('#close').onclick=()=>dialog.close()
$('#prev').onclick=()=>go(current-1)
$('#next').onclick=()=>go(current+1)
function label(id,t){
 const el=$('#'+id)
 el.innerHTML=icon(id)+'<span>'+t+'</span>'
 el.title=t
 el.setAttribute('aria-label',t)
}
label('menu','فهرست')
label('mode','پیمایش')
label('full','تمام‌صفحه')
label('print','چاپ / PDF')
$('#mode').onclick=()=>{
 web=document.body.classList.toggle('web')
 label('mode',web?'ارائه':'پیمایش')
 go(current)
}
function setMotion(){
 document.body.classList.toggle('still',reduce)
 label('motion',reduce?'حرکت خاموش':'حرکت روشن')
}
$('#motion').onclick=()=>{reduce=!reduce;setMotion()}
$('#print').onclick=()=>window.print()
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('#full').hidden=true
document.onfullscreenchange=()=>label('full',document.fullscreenElement?'خروج':'تمام‌صفحه')
addEventListener('scroll',()=>{
 if(web){
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-1){statusAt(pages.length);return}
  const n=pages.filter(x=>x.getBoundingClientRect().top<Math.min(innerHeight*.48,pages[0].offsetHeight*.5)).length||1
  if(n!==current)statusAt(n)
 }
})
addEventListener('hashchange',()=>go(parseInt(location.hash.slice(1))||1))
document.onkeydown=e=>{
 if(dialog.open||e.target.matches('input')||e.ctrlKey||e.altKey)return
 const d={ArrowLeft:1,ArrowDown:1,PageDown:1,' ':1,ArrowRight:-1,ArrowUp:-1,PageUp:-1,Home:1-current,End:pages.length-current}[e.key]
 if(d!==undefined){e.preventDefault();go(current+d)}
}
setMotion()
go(parseInt(location.hash.slice(1))||1)
