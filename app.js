const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2}), two=n=>fa(n).padStart(2,'۰')
const company='شرکت دانش‌بنیان پیشتازان عرصه پردازش هوشمند دماوند'
const chapters={opening:'معرفی شرکت',group:'سپهر در گروه میدکو',comparison:'بازار و برندها',gas:'با گرمای ما',power:'با برق ما',partnership:'همکاری و اجرا'}
const order=new Map(slides.map(([key],i)=>[key,i+1]))
const links={'EVB Energy Ltd · CC BY-SA 3.0':'creativecommons.org/licenses/by-sa/3.0/','دماوند':'phdai.ir/','فراروم':'fararoom.ir/','امیرکبیر':'meet.aut.ac.ir/','شرکت‌های میدکو':'www.midhco.ir/companies','سپهر':'www.midhco.ir/companies/شرکت-سپهر-بوتیای-ایرانیان','بازارگاه':'karvar.nigc.ir/','آیین‌نامه کارور':'nezamat.ir/آیین-نامه-نحوه-فعالیت-شركت-هاى-كارور-گا/','با گرمای ما':'bagarmayema.ir/','با برق ما':'babarghema.ir/','برقتو':'bargheto.com/','مهان انرژی':'mahaaneco.ir/','انرژین':'energyn.app/','رسمش':'app.rasmesh.com/','راهنمای معامله':'www.shana.ir/news/643650/','دستورالعمل ساتبا':'barghnews.com/files/fa/news/1404/9/18/177658_491.pdf','گزارش ضوابط':'barghnews.com/fa/news/67084/','وزارت نفت':'www.shana.ir/news/2555965/','آیین‌نامه ماده ۴۳':'nezamat.ir/آییننامه-اجرایی-بند-ب-ماده-43-قانون-بر/','ماده ۱۶':'nezamat.ir/post-43612/','برنامه هفتم':'nezamat.ir/قانون-برنامه-هفتم-پیشرفت-جمهوری-اسلام/'}
const outside=(k,t=k+' ↗')=>'<a target="_blank" rel="noopener noreferrer" href="https://'+links[k]+'">'+t+'</a>'
const glyph={
 home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 meter:'M7 6V3H4m13 3V3h3M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM7 10h10v4H7zM10 17h4',
 solar:'M5 10h14l3 9H2zM9 10l-1 9m7-9 1 9M4 14h16m-8 5v3m-4 0h8M9 7a3 3 0 0 1 6 0m-3-5V1M5 6h1m12 0h1M7 2l1 1m8 0 1-1',
 grid:'M12 2 6 22M12 2l6 20M7 6h10M4 11h16M4 11v3m16-3v3M9 11l7 6-9 4m8-10-7 6 9 4',
 synergy:'M9 5a3 3 0 1 0 6 0 3 3 0 0 0-6 0M2 18a3 3 0 1 0 6 0 3 3 0 0 0-6 0m14 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0M12 8v5l-5 3m5-3 5 3M4 12a8 8 0 0 1 3-6m10 0a8 8 0 0 1 3 6M10 21h4',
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
const pic=(src,alt='',cls='')=>`<img src="${typeof embedded==='undefined'?'assets/'+src:embedded[src]}" alt="${alt}" class="${cls}">`
const jump=(key,t)=>`<button data-to="${order.get(key)}">${t}</button>`
const item=([a,b])=>`<article><b>${a}</b><p>${b}</p></article>`
const bullets=a=>'<ul>'+a.map(s=>'<li>'+s+'</li>').join('')+'</ul>'
const mark=i=>pic('market/'+['warm.svg','power.svg'][i],['با گرمای ما','با برق ما'][i],'mark')
const detailBtn=(key,txt)=>`<button class="action" data-detail="${key}">${txt} ‌ ＋</button>`
const modelBtn=(key,txt)=>`<button class="action" data-model="${key}">${txt} ‌ ←</button>`
// Coordinates share a 1200 × 364 viewBox across the three tiers.
// Lines identify group membership. Dotted arrows represent proposed services.
function pyramid(rows) {
 const sectors=['معدن','فولاد','مس','زیرساخت','انرژی']
 const centers=[848,724,600,476,352]
 const anchors=[955,774,594,416,241]
 const buttons=rows.map(([name],i)=>
  `<button data-sector="${i}" aria-pressed="${i===4}" aria-controls="sectorInfo" title="${name}" aria-label="${name}" style="--x:${centers[i]/12}%">
   ${icon(['chart','plant','chip','net','bolt'][i])}<b>${sectors[i]}</b></button>`).join('')
 const labels=rows.map(([name,firms],i)=>
  `<div class="firms"><b>${name}</b><div>${i===4?pic('sepehr.webp',''):''}${firms.split('، ').map(f=>'<span>'+f+'</span>').join('')}</div></div>`).join('')
 const cascade=centers.map((x,i)=>`
  <path d="M${x} 116v9 M${x} 190v10H${anchors[i]}v13"/>
  <circle cx="${anchors[i]}" cy="213" r="3.3"/>`).join('')
 const links=anchors.slice(0,4).map(x=>
  `<path d="M${x} 352V336"/><path class="tip" d="M${x} 330l-5 8h10Z"/>`).join('')
 return `<div class="holding">
  <div class="orgShape">
   <svg class="geometry" viewBox="0 0 1200 364" preserveAspectRatio="none" aria-hidden="true">
    <defs>
     <linearGradient id="midNight"><stop stop-color="#1c4566"/><stop offset="1" stop-color="#081d35"/></linearGradient>
     <linearGradient id="midGlass" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e0edf4"/></linearGradient>
     <linearGradient id="midEnergy"><stop stop-color="#008c6c"/><stop offset="1" stop-color="#005643"/></linearGradient>
    </defs>
    <path fill="url(#midNight)" d="M600 0L807 102H393Z"/>
    <path fill="#fff" opacity=".05" d="M600 0L393 102H525Z"/>
    <path fill="#071b32" d="M393 102H807L796 108H404Z"/>
    <g class="membership"><path d="M600 108v8H352 M600 116H848"/>${cascade}</g>
    <path fill="#214b69" d="M347 125H853L985 190H215Z"/>
    <path fill="url(#midEnergy)" d="M347 125H422L405 190H215Z"/>
    <path stroke="#f4fbff" stroke-width="3" d="M422 125L405 190M540 125L535 190M660 125L665 190M778 125L795 190"/>
    <path fill="url(#midGlass)" stroke="#bfd2dc" d="M172 213H1028L1198 328H2Z"/>
    <path fill="url(#midEnergy)" d="M172 213H333L295 328H2Z"/>
    <path stroke="#b2cbd9" stroke-width="1.4" d="M508 222L492 320M678 222L690 320M870 222L900 320"/>
    <path fill="#afc7d4" d="M2 328H1198L1185 333H15Z"/>
    <path fill="#004938" d="M2 328H295L292 333H15Z"/>
    <g class="proposed"><path d="M${anchors[4]} 333V352H${anchors[0]}"/>${links}</g>
   </svg>
   <div class="apex">${pic('midhco.png','')}<strong>میدکو</strong></div>
   <div class="orgCaption"><b>شرکت مادر تخصصی توسعه معادن<br> و صنایع معدنی خاورمیانه</b><p>سیاست‌گذاری، راهبری و نظارت بر گروه</p></div>
   <div class="key"><span>عضویت در گروه، به تفکیک حوزه</span><span>همکاری پیشنهادی سپهر با صنایع</span></div>
   <div class="sectorBand" aria-label="انتخاب حوزه فعالیت">${buttons}</div>
   <div class="companyBand">${labels}</div>
  </div>
  <div id="sectorInfo" aria-live="polite"></div>
 </div>`
}


// Small isometric drawings share a ground plane and are independent of the logos.
const box=(x,y,w,h,d,c)=>`<g transform="translate(${x} ${y})"><path fill="${c}" d="M0 0l${w} ${w/2}v${h}L0 ${h}Z"/><path fill="#34617f" d="M${w} ${w/2}l${d} ${-d/2}v${h}l${-d} ${d/2}Z"/><path fill="#ecfaff" d="M0 0l${d} ${-d/2} ${w} ${w/2} ${-d} ${d/2}Z"/></g>`
function art(kind){
 const sunPanels=Array.from({length:3},(_,j)=>`<g transform="translate(${30+j*24} ${57-j*12})"><path d="M0 23l58 29v7L0 30Z" fill="#577b99"/><g transform="matrix(1 .5 .5 -1 0 23)" stroke="#a4e6ff" stroke-width="1"><rect width="58" height="22" fill="#1b64a9"/><path d="M0 11h58M14 0v22M29 0v22M44 0v22"/></g></g>`).join('')
 const body={
  home:box(43,59,39,30,36,'#ebf6fb')+'<path d="M37 59l22-26 44 22-18 28Z" fill="#ef8741"/><path d="M59 33l21-6 44 22-21 6Z" fill="#ffc97c"/><path d="M85 83l18-28 21-6-3 6-36 28" fill="#568ba7"/><path d="M48 71l11 5v10l-11-5zm16 8 11 5v19l-11-5z" fill="#407998"/>'+box(97,82,11,10,9,'#fbd79d'),
  factory:box(57,50,38,28,37,'#78a6c5')+box(90,12,9,48,8,'#ec9b58')+box(75,19,9,43,8,'#ec9b58')+box(31,70,46,20,37,'#aed3e7')+'<path d="M35 76l39 19v6L35 82Z" fill="#31658a"/>',
  panels:sunPanels,
  server:[0,1,2].map(i=>box(42,81-i*21,38,14,38,i===2?'#64e4c2':'#76b1e2')+`<path fill="#174b64" d="M46 ${87-i*21}l28 14v4l-28-14Z"/>`).join(''),
  file:box(47,38,55,51,10,'#fbfefd')+'<path d="M55 54l37 18m-37-7 24 12m-24-2 17 8" stroke="#5a8cad" stroke-width="4"/><circle cx="94" cy="100" r="14" fill="#008d76"/><path d="M88 100l5 5 8-11" stroke="#fff" stroke-width="3"/>',
  savings:[12,25,46,65].map((v,i)=>box(39+i*17,74+i*8.5-v,12,v,13,i===3?'#feb869':'#44cfb0')).join(''),
  exchange:box(33,79,44,8,44,'#69bba8')+[0,1,2,3].map(i=>box(39+i*11,43+i*5.5,6,36,7,'#acd8f0')).join('')+box(32,34,46,9,43,'#95c5ec')+'<path d="M32 34l22-12 24 35Z" fill="#5596cc"/>'
 }
 return `<svg class="iso" viewBox="0 0 160 146" aria-hidden="true"><path fill="#30546a" d="M9 96l71 36 71-36v7l-71 36-71-36Z"/><path fill="#c4e0ed" d="M9 96l71-36 71 36-71 36Z"/>${body[kind]}</svg>`
}
const flowLine='<svg class="fork" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0V17H250V37M500 17H750V37"/><circle cx="250" cy="36" r="4"/><circle cx="750" cy="36" r="4"/></svg>'
function mapView(r,business){
 return `<div class="tree ${business?'eco':''}"><div class="hub">${business?pic('sepehr.webp','')+ 'سپهر بوتیای ایرانیان':art('server')+'زیرساخت فناوری'}</div>${flowLine}
 <div class="arms">${r.map(([name,...a],i)=>`<div>${jump(i?'power':'gas',mark(i)+name+' ‌ ←')}<small>${business?['اولویت نخست','اولویت دوم'][i]:['عملیات مشترکان','عملیات بازار'][i]}</small>${bullets(a)}</div>`).join('')}</div>
 ${business?`<div class="provider">${pic('phdailogo-mini.png','')}<b>${company}</b><span>خدمات تخصصی فناوری، توسعه نرم‌افزار و زیرساخت دیجیتال</span></div>`:''}</div>`
}
function layers(r){
 return '<div class="stack">'+r.map(([name,desc],i)=>`<div><em>${two(6-i)}</em><strong>${name}</strong><p>${desc}</p><svg viewBox="0 0 300 119" style="z-index:${7-i}" aria-hidden="true"><path fill="#144171" d="M7 53l143 50 143-50v13l-143 50L7 66Z"/><path fill="#ffffff35" d="M7 53l143 50v13L7 66Z"/><path fill="${['#f7b542','#6dddc8','#53b2e1','#448edf','#3570c3','#255598'][i]}" d="M7 53L150 3l143 50-143 50Z"/><path d="M28 53l122-42 122 42-122 42Z" stroke="#ffffff80"/><path d="M145 27l-74 26 74 26 74-26Z" fill="#ffffff20"/></svg></div>`).join('')+'</div>'
}
const phone=(src,alt)=>`<div class="phone">${pic(src,alt)}</div>`
function records(r){
 return `<div class="case"><div><div class="identity">${pic('far.png','فراروم')} فراروم <i></i>${pic('univ.png','دانشگاه صنعتی امیرکبیر')}</div>
 ${r.slice(0,3).map(item).join('')}</div>
 <div class="devices"><div class="laptop">${pic('webinar.jpg','نمای عمومی وبینار در فراروم')}</div><div class="tablet">${pic('meeting.jpg','نمای عمومی جلسه در فراروم')}</div>${phone('aut.jpg','درگاه عمومی فراروم امیرکبیر')}</div></div>
 <div class="letters">${r.slice(3).map(([a,b,c])=>`<div><small>${c}</small>${item([a,b])}</div>`).join('')}</div>`
}
function values(r){
 return '<div class="values">'+r.map(([name,...a],i)=>`<div><div class="examples">${pic(i?'1509391366360-2e959784a276.jpg':'butia.png',i?'نیروگاه خورشیدی':'فولادسازی بوتیا')}${pic(i?'digital.jpg':'gas.jpg',i?'کنتور دیجیتال برق':'کنتور گاز خانگی')}<div class="bill"><b>قبض ${i?'برق':'گاز'}</b>نمونه<i></i>دوره مصرف<i></i></div></div><b>${mark(i)}${name}</b><ol>${a.map(x=>'<li>'+x+'</li>').join('')}</ol></div>`).join('')+'</div>'
}
function gallery(r){
 return '<div class="showcase">'+r.map(([name,desc,sub],i)=>{
  const id=['warm','mahaan','energy','rasmesh'][i]
  const frame=phone('market/'+id+(i===3?'.webp':'.jpg'),'صفحه نخست '+name)
  const mark=pic('market/'+id+(i===3?'.png':'.svg'),'','mark')
  return `<div>${outside(name,frame)}<div><b>${mark}${outside(name)}</b><p>${desc}</p>${i===0||i===3?'<small>'+sub+'</small>':''}</div></div>`
 }).join('')+'</div>'
}
// Equal-size illustrations for the participants. These paths are separate from the two brand assets.
const participants=[
 ['meter',484,75,`
  <path d="M22 30V13M57 30V13" stroke="#91cad5" stroke-width="9"/>
  <path d="M14 14h16m19 0h16" stroke="#ffac46" stroke-width="6"/>
  <rect x="13" y="24" width="56" height="46" rx="10" fill="#227988"/>
  <rect x="10" y="21" width="56" height="46" rx="10" fill="url(#porcelain)"/>
  <rect x="17" y="29" width="42" height="15" rx="3" fill="#092739"/>
  <path d="M24 33v7m9-7v7m9-7v7" stroke="#88fff0" stroke-width="4"/>
  <path d="M52 33v7" stroke="#ffa638" stroke-width="4"/>
  <circle cx="38" cy="55" r="7" fill="#129285"/>
  <path d="M38 59q-6-2 0-9 6 7 0 9" fill="#fff"/> `],
 ['solar',116,75,`
  <circle cx="55" cy="22" r="10" fill="#ffb143"/>
  <path d="M55 5V2m19 20h-3M39 22h-3M43 10l-2-2m26 2 2-2" stroke="#ffbd59" stroke-width="3"/>
  <path d="M35 55v11l17 6v-8l-11-4V45" fill="#568b9e"/>
  <path d="M29 70l12-6 13 5-12 6z" fill="#b0dade"/>
  <path d="M6 48v5l45 17 22-25v-6Z" fill="#186879"/>
  <path d="M6 48 27 23l46 16-22 26Z" fill="#197b99" stroke="#c1fbff" stroke-width="2.6"/>
  <path d="M28 56l22-25M17 52l21-25M40 60l21-25M17 36l45 16" stroke="#83e9e9" stroke-width="2.1"/>`],
 ['market',55,225,`
  <title>کنتور دیجیتال برق</title>
  <path d="M23 66v9m11-9v9m11-9v9m11-9v9" stroke="#ffb24c" stroke-width="5"/>
  <rect x="14" y="7" width="56" height="64" rx="8" fill="#287999"/>
  <rect x="10" y="4" width="56" height="64" rx="8" fill="url(#porcelain)"/>
  <rect x="16" y="11" width="44" height="21" rx="4" fill="#092739"/>
  <path d="M23 16v11m6-7-6 4m2-1 4 4m3-11 3 11 3-7 3 7 3-11m4 0v11m0-4q1-4 4-3t2 7" stroke="#91ffdf" stroke-width="2.4"/>
  <circle cx="25" cy="45" r="10" fill="#154665"/>
  <path d="M27 37 19 47h5l-1 6 8-10h-5Z" fill="url(#amberFacet)"/>
  <circle cx="44" cy="41" r="3" fill="#00a393"/>
  <circle cx="55" cy="41" r="3" fill="#ff982e"/>
  <path d="M42 50h15" stroke="#538ca0" stroke-width="3"/>
  <path d="M10 58h56v3q0 7-8 7H18q-8 0-8-7Z" fill="#458ca8"/>`],
 ['home',545,225,`
  <path d="M10 31v27l31 14V45L26 21Z" fill="url(#porcelain)"/>
  <path d="M41 45v27l28-14V32Z" fill="#16998f"/>
  <path d="M4 35 23 9l21 39-4 3-17-30L10 38Z" fill="#ffab42"/>
  <path d="m23 9 30-7 22 32-31 14Z" fill="#29c9b3"/>
  <path d="m44 48 31-14v5L40 55v-4Z" fill="#077f84"/>
  <path d="m16 44 9 4v17l-9-4Z" fill="#135570"/>
  <path d="m47 54 7-3v9l-7 3zm12-5 6-3v9l-6 3z" fill="#ffe5a2"/>
  <circle cx="24" cy="36" r="4" fill="#137889"/>`],
 ['factory',484,375,`
  <path d="M49 10h10l2 42H47Zm14 9h8l3 34H61Z" fill="#87c7ce"/>
  <path d="M49 9h10v8H49zm14 9h8v7h-8z" fill="#ffac42"/>
  <path d="M8 31 22 25l12 14-7 5 15-12 17 10 14 8-29 22L8 58Z" fill="#54bfb7"/>
  <path d="M8 31 26 44V33l18 13v26L8 58Z" fill="url(#porcelain)"/>
  <path d="M44 46 72 34v26L44 72Z" fill="#228f92"/>
  <path d="M26 33l27-11 19 12-28 12Z" fill="#95dfe0"/>
  <path d="M14 45v8m9-5v8m9-5v8" stroke="#195873" stroke-width="5"/>
  <path d="m51 65 13-6V46l-13 6Z" fill="#ffd28a"/>`],
 ['network',116,375,`
  <path d="M39 6 20 73m21-67 19 67M25 21h30M16 38h48M30 38l24 22-31 11m27-33L26 60l31 11" stroke="#bef6fb" stroke-width="3.3"/>
  <path d="M25 21v7m30-7v7M16 38v8m48-8v8" stroke="#ffb247" stroke-width="4"/>
  <path d="M6 28q8 6 19 0m30 0q11 6 19 0M3 46q6 5 13 0m48 0q7 5 13 0" stroke="#53e5cf" stroke-width="2.5"/>`]
]

// All six vertices lie on the same ellipse. No ownership arrows or ranked levels.
function brandPhilosophy(rows){
 const actor=(i,role)=>`<g transform="translate(${role[1]-40} ${role[2]-40})">
   <g class="participant" style="--step:${i}" id="actor-${role[0]}">${role[3]}</g></g>`
 const caption=([title,action],i)=>{
  const [kind]=participants[i]
  const split=title.indexOf(' ')
  return `<li class="voice voice-${kind}" style="--step:${i}">
    <svg viewBox="0 0 80 80" aria-hidden="true"><use href="#actor-${kind}"/></svg>
    <div><h2><span>${title.slice(0,split)}</span>${title.slice(split)}</h2><p>${action}</p></div>
   </li>`
 }
 const brand=([name,line],i)=>`<div class="${i?'electric':'warmth'}">
   ${jump(i?'power':'gas',mark(i)+'<span><b>'+name+'</b><small>'+line+'</small></span>')}
   </div>`
 return `<div class="philosophy">
  <svg class="collective" viewBox="0 0 600 450" role="img" aria-label="ما؛ شش نقش هم‌سطح در شبکه برق و گاز">
   <defs>
    <linearGradient id="porcelain" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#9de4e4"/></linearGradient>
    <linearGradient id="amberFacet" x2="0" y2="1"><stop stop-color="#ffdc84"/><stop offset="1" stop-color="#ff922d"/></linearGradient>
    <linearGradient id="pearl" x1=".2" y1=".1" x2=".64" y2=".98"><stop stop-color="#ffffff"/><stop offset=".62" stop-color="#f0fffd"/><stop offset="1" stop-color="#89eee1"/></linearGradient>
    <linearGradient id="filament" gradientUnits="userSpaceOnUse" x1="45" x2="555"><stop stop-color="#ffa44d"/><stop offset=".45" stop-color="#f9d79c"/><stop offset="1" stop-color="#3de1c6"/></linearGradient>
    <path id="maScript" fill-rule="evenodd" d="M198 159 238 138Q242 137 242 145V232Q242 260 263 260C298 260 301 190 356 190 392 190 407 222 407 253 407 286 389 305 360 305 336 305 320 295 304 282 292 297 277 304 254 304 219 304 198 281 198 242Z M331 252C338 238 346 229 356 229 367 229 373 240 373 251 373 265 355 269 331 252Z"/>
   </defs>
   <g class="threads">
    <g stroke="url(#filament)" stroke-width="1.65" opacity=".69">
     <path pathLength="1" d="M116 75C204 14 396 14 484 75Q606 225 484 375C387 450 213 450 116 375Q-6 225 116 75Z"/>
     <path pathLength="1" d="M55 225C162 225 173 110 300 110S438 225 545 225"/>
     <path pathLength="1" d="M55 225C162 225 173 340 300 340S438 225 545 225"/>
     <path pathLength="1" d="M116 75C265 82 355 370 484 375M484 75C335 82 245 370 116 375" opacity=".66"/>
    </g>
    <g stroke="#82ded7" stroke-width="1.1" opacity=".31">
     <path pathLength="1" d="M116 75Q214 225 116 375M484 75Q386 225 484 375"/>
     <path pathLength="1" d="M116 75Q300 175 484 75M116 375Q300 275 484 375"/>
     <path pathLength="1" d="M55 225C195 225 245 275 484 75M545 225C405 225 355 275 116 75M55 225C195 225 245 175 484 375M545 225C405 225 355 175 116 375"/>
    </g>
   </g>
   <g class="spark" fill="url(#amberFacet)">
    <circle cx="300" cy="30" r="4"/><circle cx="300" cy="431" r="4"/>
    <circle cx="165" cy="225" r="5"/><circle cx="435" cy="225" r="5"/>
   </g>
   <g class="lettering">
    <use href="#maScript" y="6" fill="#096a71"/>
    <use href="#maScript" fill="url(#pearl)"/>
   </g>
   ${participants.map((role,i)=>actor(i,role)).join('')}
  </svg>
  <ul class="voices">${rows.slice(0,6).map(caption).join('')}</ul>
 </div>
 <div class="signature">${rows.slice(6).map(brand).join('')}</div>`
}

function dashboard(r,gas){
 const panels=gas?[
 ['اطلاعات اشتراک','پرونده خانگی','تصویر کنتور','دریافت شد','قرائت برای بررسی کارشناس ارسال شد.'],
 ['عدد ثبت‌شده','۱٬۴۲۶','عدد روی تصویر','۱٬۴۶۲','قرائت‌ها ۳۶ واحد اختلاف دارند. کارشناس پیش از تأیید، اصلاح عدد یا تصویر را درخواست می‌کند.'],
 ['محاسبه کاهش','در انتظار تأیید','وضعیت تسویه','باز','ثبت مستندات پیش از ارجاع به مرجع صحه‌گذاری'],
 ['ثبت‌نام','۸۰ پرونده','قرائت معتبر','۵۶ مورد','مقایسه پرونده‌های معتبر در واحدهای سازمانی']
 ]:[
 ['قدرت قراردادی','۲۰۰ کیلووات','پرونده خرید','در حال بررسی','الگوی بار مصرف‌کننده در دوره نمونه'],
 ['ظرفیت نامی','۵۰ کیلووات','داده کنتور','دریافت شد','نمای تولید در بازه‌های زمانی نمونه'],
 ['تعهدات','۲ پرونده','نیازمند بررسی','۱ مغایرت','مقایسه داده کنتور، گزارش خرید و سهم تسویه']
 ]
 return `<div class="demo"><div class="tabs">${r.map((a,i)=>`<button data-tab="${i}" aria-pressed="${!i}">${item(a)}</button>`).join('')}</div><div class="display">
 <div class="monitor"><div class="screenTop">${mark(+!gas)} ${gas?'با گرمای ما':'با برق ما'}<small>نمونه فرضی</small></div>
 ${panels.map(([k,v,key,val,desc],i)=>`<div class="panel" ${i?'hidden':''}><b>${r[i][0]}</b><div class="metrics"><div>${k}<strong>${v}</strong></div><div>${key}<strong>${val}</strong></div></div>
 <p>${desc}</p>${gas&&i===1?'<span class="warn">بازگشت برای اصلاح و بررسی مجدد</span>':'<div class="spark" aria-hidden="true">'+[[19,30,44,39,51,74,67,82,71,95],[9,21,38,59,89,95,83,50,26,10],[23,45,20,56,66,42,63,47,38,25],[25,49,75,35,60,91,23,80,67,48]][i].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div>'}</div>`).join('')}</div>
 ${gas?phone('market/warm.jpg','صفحه آغاز با گرمای ما'):`<div class="powerSlip">${pic('digital.jpg','کنتور دیجیتال')}<b>قبض برق</b><small>نمونه فرضی</small></div>`}
 </div></div>`
}
function cycle(r){
 return '<div class="cycle">'+r.map((a,i)=>`<div><em>${two(i+1)}</em>${item(a)}</div>${i===3?'<div class="decision"><strong>تطبیق قرائت</strong><span>مغایرت ← اصلاح و بازگشت به مرحله ۳</span><b>تأیید کارشناس ← مرحله ۵</b></div>':''}`).join('')+'</div><div class="tri"><b>برآورد سامانه</b>←<b>مقدار تأییدشده</b>←<b>گواهی صادرشده</b></div>'
}
const chain=(r,kinds)=>'<div class="chain">'+r.map((a,i)=>'<div>'+(kinds?art(kinds[i]):'<em>'+two(i+1)+'</em>')+item(a)+'</div>').join('')+'</div>'
function docket(r){
 return '<div class="streams">'+r.slice(0,2).map(([name,...a],i)=>jump('power',icon(i?'sun':'plant')+'<b>'+name+' ‌ ←</b>'+bullets(a))).join('')+'</div>'+flowLine+'<div class="bus">زیرساخت مشترک ‌ ‌ / ‌ ‌ داده، قرارداد، گزارش و عملیات</div><div class="scope">'+r.slice(2).map(item).join('')+'</div>'
}
function portfolio(r){
 return '<div class="vpp"><div><div class="farms">'+art('panels').repeat(3)+'</div>'+item(r[0])+'</div><div>'+art('server')+item(r[1])+'</div><div>'+art('exchange')+item(r[2])+'</div></div><div class="license">'+item(r[3])+modelBtn('power','مدیریت سبد فرضی نیروگاه‌ها')+'</div>'
}


const details={
 law:['شرایط تأمین برق در بازار',[
  'ماده ۲ آیین‌نامه اجرایی بند «ب» ماده ۴۳ برنامه هفتم، مصوب ۱۴۰۵/۰۲/۰۶، قدرت قراردادی را مبنای شمول قرار داده است. فاصله‌های زمانی از ابلاغ محاسبه می‌شوند.',
  'تا سقف مصرف مجاز ماهانه، مسیر تابلوی اول مطرح است. برای مازاد، ضوابط تابلوهای آزاد و سبز و گواهی‌های مجاز تجدیدپذیر و صرفه‌جویی را بررسی کنید. برای مشترکان بالای یک مگاوات حکم ویژه بازار مشتقه را هم کنترل کنید.',
  'ماده ۱۶ قانون جهش تولید دانش‌بنیان برای صنایع با قدرت مصرف بیش از یک مگاوات تکلیف مجزای برق تجدیدپذیر دارد. درصد، هزینه، استثناها و سازوکار اجرای هر پرونده باید با آخرین ابلاغیه تطبیق داده شود.'
 ]],
 baseline:['دامنه خط مبنا و حدود محاسبه',[
  'در آیین‌نامه کاروران گاز، برای مسکن میانگین مصرف سه سال منتهی به قرارداد با تعدیل دمایی مطرح است. در بخش‌های تولیدی، صنعتی و کشاورزی، میانگین سه‌ساله به ازای واحد مشخص تولید ملاک است.',
  'در بند «پ» ماده ۴۶ برنامه هفتم، مقایسه با دوره مشابه سال قبل در دامنه دیگری مطرح است. این دو روش با یکدیگر ترکیب نمی‌شوند.',
  'ضرایب دمایی، حداقل کاهش قابل قبول، شیوه برخورد با افزایش مصرف و اعتبار دوره به دستورالعمل و قرارداد نیاز دارند. در ابزار آموزشی، مبنای تعدیل‌شده از بیرون وارد می‌شود. پیش‌صدور با تضمین و استثناهای دوره نخست خارج از این سناریو هستند.'
 ]],
 requirements:['پیش‌نیازهای تحویل محیط آزمایشی',[
  'سپهر و دفتر تحول دیجیتال، نماینده، مدیر هر محصول و کارشناسان را معرفی و محدوده خدمات، پرونده مجوزها و دسترسی‌ها را مشخص کنند.',
  'ساختار شرکت‌ها و واحدها، قالب مصوب فهرست کارکنان گروه هدف، مجوز استفاده و ضوابط محرمانگی مشخص شود. آزمون اولیه با داده ساختگی انجام شود.',
  'دماوند با هماهنگی طرفین الزامات امنیت و زیرساخت، محیط استقرار، اقلام هویت بصری و معیار پذیرش را ثبت کند.',
  'پس از تحویل پیش‌نیازها زمان‌بندی آغاز می‌شود. برای هر مورد ناقص، مسئول رفع، اثر آن بر زمان شروع و وضعیت دسترسی در گزارش آمادگی درج شود.'
 ]],
 license:['مسیر تکمیل مجوز تجمیع‌کنندگی',[
  'نسخه جاری دستورالعمل، صلاحیت حقوقی، فنی و مالی، تضامین و شرایط پروانه را از ساتبا استعلام کنید. سقف قابل پذیرش باید از پروانه همان متقاضی استخراج شود.',
  'وضعیت اتصال و کنتور، مجاز بودن نیروگاه، قرارداد با مالک و امکان دسترسی قابل اتکا به داده تولید بررسی شود. تأیید سکوی نرم‌افزاری و رویه مغایرت لازم است.',
  'مشاهده قرارداد، تولید، فروش، قیمت و تسویه برای مالک پیش‌بینی شود. انرژی ثبت‌شده لزوماً برابر انرژی پذیرفته‌شده، عرضه‌شده، معامله‌شده یا تسویه‌شده نیست. استفاده از گواهی تجدیدپذیر تابع ضوابط مستقل است.'
 ]]
}
function view(key,r){
 switch(key){
 case 'opening':return `<div class="coverImage">${pic('1516937941344-00b4e0337589.jpg','مجتمع صنعتی')}</div>
 <div class="coverMarks">${pic('midhco.png','میدکو')}${pic('sepehr.webp','سپهر بوتیای ایرانیان')}${pic('phdailogo-mini.png','دماوند')}</div><b>برندهای پیشنهادی</b><div class="routes">${r.map((a,i)=>jump(i?'power':'gas',mark(i)+item(a))).join('')}</div><div class="start">${jump('company','شروع ارائه ‌ ←')}${jump('group','جایگاه سپهر')}${jump('launch','برنامه ۴۸ ساعته')}</div>`
 case 'company':return '<div class="capabilities">'+r.slice(0,6).map((a,i)=>'<div>'+icon(['web','audio','cloud','net','chip','chart'][i])+item(a)+'</div>').join('')+'</div><div class="products">'+r.slice(6).map(item).join('')+'</div>'
 case 'layers':return layers(r)
 case 'fararoom':return records(r)
 case 'transfer':case 'ecosystem':return mapView(r,key==='ecosystem')
 case 'group':return pyramid(r)
 case 'value':return values(r)
 case 'markets':return '<div class="marketPath">'+r.slice(0,2).map(([a,b,c])=>item([a,b])+'<strong>'+c+'</strong>').join('')+'</div><div class="law"><div><b>الزام تأمین از بورس انرژی یا خرده‌فروش مجاز</b><p>ماده ۲ آیین‌نامه بند «ب» ماده ۴۳ ‌ · ‌ مصوب ۱۴۰۵/۰۲/۰۶</p></div>'+r.slice(2).map(item).join('')+'</div><div class="note">تکلیف برق تجدیدپذیر ماده ۱۶ برای صنایع با قدرت مصرف بیش از یک مگاوات جداگانه بررسی می‌شود.'+detailBtn('law','دامنه و سقف مصرف')+'</div>'
 case 'comparison':return gallery(r)
 case 'brands':return brandPhilosophy(r)
 case 'gas':case 'power':return dashboard(r,key==='gas')
 case 'process':return cycle(r)
 case 'pilot':return '<div class="pilot"><div><small>هدف پیشنهادی پایلوت</small>'+r.slice(0,2).map(item).join('')+'</div><div>'+r.slice(2).map(item).join('')+'</div></div>'
 case 'measurement':return chain(r)+'<div class="note"><b>مبنای خانگی کاروری</b>میانگین سه سال منتهی به قرارداد با تعدیل دمایی'+detailBtn('baseline','روش سنجش')+'</div><div class="training">'+modelBtn('gas','برآورد سناریوی فرضی کاهش مصرف')+'<span>اختلاف حجم در یک دوره، بدون محاسبه مبلغ یا گواهی</span></div>'
 case 'industry':return chain(r,['home','savings','file','exchange','factory'])+'<div class="note"><b>از گواهی تا تحویل گاز</b><span>حقوق گواهی، دوره اوج یا غیراوج و شرایط تحویل باید احراز شوند. گواهی به‌تنهایی جریان فیزیکی گاز یا معافیت از محدودیت شبکه را تضمین نمی‌کند.</span></div>'
 case 'services':return docket(r)
 case 'portfolio':return portfolio(r)+'<div class="note">ارزیابی صلاحیت، تضامین، پروانه ساتبا و پذیرش هر نیروگاه باید جداگانه بررسی شوند.'+detailBtn('license','کنترل الزامات')+'</div>'
 case 'partnership':return '<div class="parties">'+r.slice(0,2).map(([a,b,...other],i)=>'<div><b>'+pic(i?'phdailogo-mini.png':'sepehr.webp','')+a+'</b><strong>'+b+'</strong>'+bullets(other)+'</div>').join('')+'</div><div class="contract">'+item(r[2])+'</div>'
 case 'launch':return '<div class="timeline">'+r.slice(0,3).map(([t,a,b])=>'<div><strong>'+t+'</strong>'+item([a,b])+'</div>').join('')+'</div><div class="note"><b>درخواست جلسه</b>تأیید شروع مشروط، معرفی نمایندگان و تعیین گروه آزمایشی'+detailBtn('requirements','پیش‌نیازها')+'</div><div class="closing">'+r[3][0]+'</div>'
 }
}
let chapter=''
slides.forEach(([key,title,lead,...lines],index)=>{
 const n=index+1, section=document.createElement('section')
 const [status,...refs]=lines.pop().slice(2).split(' | '), rows=lines.map(l=>l.split(' | '))
 if(chapters[key]){
  chapter=chapters[key]
  $('nav').insertAdjacentHTML('beforeend','<b>'+chapter+'</b>')
 }
 section.id='s'+n
 section.dataset.slide=key
 const tone=['intro','sepehr','heat','heat','blue','sepehr'][Object.values(chapters).indexOf(chapter)]
 section.className=tone+(['transfer','group','value','comparison','pilot','services','partnership'].includes(key)?' light':'')
 const closing=key==='brands'?'<strong>'+status+'</strong>':status
 section.innerHTML=`<header><span>${n===1?'جلسه با دفتر تحول دیجیتال گروه میدکو':chapter}</span><span>${n===1?company:two(n)+' ‌ از ‌ '+fa(slides.length)}</span></header>
 <h1>${title}</h1><p class="lead">${lead}</p><div class="body">${view(key,rows)}</div>
 <div class="source">${closing}${key==='fararoom'&&typeof embedded!=='undefined'?'<button id="localProof">انتخاب فایل گواهی‌ها از دستگاه</button>':''}${refs.map(k=>outside(k)).join('')}</div>`
 $('main').append(section)
 $('nav').insertAdjacentHTML('beforeend',jump(key,two(n)+' ‌ '+title))
 if(key==='brands' && 'IntersectionObserver' in window){
  // Scrolling sets the page counter without changing .active.
  new IntersectionObserver(([entry])=>{
   section.classList.toggle('in-view',entry.intersectionRatio>=.18)
  },{threshold:.18}).observe(section.querySelector('.collective'))
 }
 if(key==='group'){
  const buttons=all('[data-sector]')
  buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
   section.querySelectorAll('.firms').forEach((node,j)=>node.classList.toggle('selected',j===i))
   $('#sectorInfo').innerHTML='<div><b>'+rows[i][0]+'</b><p>'+rows[i][2]+'</p></div><div><strong>نقش پیشنهادی سپهر</strong><p>'+rows[i][3]+'</p></div>'+jump('ecosystem','معماری کسب‌وکار ←')
  })
  section.querySelectorAll('.firms').forEach((label,i)=>label.onclick=()=>buttons[i].click())
  buttons[4].click()
 }
 if(key==='services')section.querySelectorAll('.streams button').forEach((button,i)=>{
   button.onclick=()=>document.querySelector('[data-slide=power] [data-tab="'+i+'"]').click()
 })
 const tabs=[...section.querySelectorAll('[data-tab]')]
 tabs.forEach((b,i)=>b.onclick=()=>{
  tabs.forEach(x=>x.setAttribute('aria-pressed',x===b))
  section.querySelectorAll('.panel').forEach((p,j)=>p.hidden=j!==i)
 })
})
const guide=$('#guide'), detail=$('#detail')
$('#dismiss').onclick=()=>guide.close()
all('[data-detail],[data-model]').forEach(b=>b.onclick=()=>{
 if(b.dataset.model)renderModel(b.dataset.model,detail)
 else{
  const [title,points]=details[b.dataset.detail]
  detail.innerHTML='<h2>'+title+'</h2>'+bullets(points)
 }
 guide.showModal()
 guide.scrollTop=0
})
if($('#localProof'))$('#localProof').onclick=()=>{
 const input=document.createElement('input')
 input.type='file'
 input.accept='application/pdf'
 input.onchange=()=>{
  const file=input.files[0]
  if(!file||file.type!=='application/pdf')return
  const url=URL.createObjectURL(file)
  detail.innerHTML='<a style="color:#94e6df" href="'+url+'" target="_blank" rel="noopener">نمایش PDF در برگه جدا ↗</a><iframe title="گواهی‌های محلی" src="'+url+'"></iframe>'
  guide.showModal()
  guide.addEventListener('close',()=>{detail.replaceChildren();URL.revokeObjectURL(url)},{once:true})
 }
 input.click()
}
$('progress').max=slides.length
const resolveRoute=()=>order.get(location.hash.slice(1))||parseInt(location.hash.slice(1))||1

const pages=all('section'),dialog=$('#toc')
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
addEventListener('hashchange',()=>go(resolveRoute()))
document.onkeydown=e=>{
 if(dialog.open||guide.open||e.target.matches('input')||e.ctrlKey||e.altKey)return
 const d={ArrowLeft:1,ArrowDown:1,PageDown:1,' ':1,ArrowRight:-1,ArrowUp:-1,PageUp:-1,Home:1-current,End:pages.length-current}[e.key]
 if(d!==undefined){e.preventDefault();go(current+d)}
}
setMotion()
go(resolveRoute())
