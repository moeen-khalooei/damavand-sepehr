const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2}), two=n=>fa(n).padStart(2,'۰')
const chapters=['توان فناوری دماوند','سپهر در گروه میدکو','با گرمای ما','با برق ما','تجمیع برق سبز','همکاری و اجرا']
const starts=[1,6,10,16,18,19],group=n=>starts.filter(i=>i<=n).length-1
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
const priorities=['با گرمای ما','با برق ما','تجمیع برق سبز']
function routes(r,limit=3) {
 return '<div class="routes">'+[11,16,18].slice(0,limit).map((n,i)=>jump(n,
  icon(['gas','bolt','sun'][i])+'<span><b>'+priorities[i]+'</b>'+(r?'<small>'+r[i][1]+'</small>':'')+'</span>')).join('')+'</div>'
}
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

function operating(rows) {
 const choices=rows.map(([name,detail],i)=>jump([11,16,18][i],
  `<span class="rank">${two(i+1)}</span>${icon(['gas','bolt','sun'][i])}<b>${name}</b><span class="service">${detail}</span>`)).join('')
 // The three lines terminate separately at the left edge of each business tier.
 return `<div class="ops">
  <div class="business">
   <div class="sponsor">${pic('midhco.png','')}<b>میدکو</b><span>راهبری گروه</span></div>
   <div class="owner"><b>سپهر بوتیای ایرانیان</b><span>راهبری کسب‌وکار، مدیریت محصول و توسعه بازار</span></div>
   <div class="priorities">${choices}</div>
   <div class="market"><b>بازار و ذی‌نفعان</b><div>${rows.map(([, ,market])=>'<span>'+market+'</span>').join('')}</div></div>
  </div>
  <svg class="techLinks" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
   ${[[181,406],[258,362],[314,330]].map(([y,x])=>`<path d="M243 ${y}H${x}"/><circle cx="243" cy="${y}" r="3"/><circle cx="${x}" cy="${y}" r="3"/>`).join('')}
  </svg>
  <aside class="techPartner">
   ${pic('phdailogo-mini.png','')}<h3>دماوند | شریک تخصصی فناوری و توسعه نرم‌افزار</h3>
   <p>خدمات قراردادی به هر سه مسیر سپهر</p>
   <ul><li>تحلیل، طراحی و توسعه</li><li>هوش مصنوعی و تحلیل داده</li><li>یکپارچه‌سازی و امنیت</li><li>استقرار و پشتیبانی مستمر</li></ul>
  </aside>
 </div>`
}
function valueMap(r){
 return `<div class="outcomes"><div class="chain">${item(r[0])}${item(r[1])}${routes()}${item(r[2])}</div>
 <div class="gain"><h3>ارزش اقتصادی مورد انتظار</h3>${r.slice(3).map((a,i)=>`<div>${icon(['chart','net','sun'][i])}${item(a)}</div>`).join('')}</div></div>`
}
function table(headers,rows,cls){
 return `<table class="${cls}"><thead><tr>${headers.map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead><tbody>${rows.map(([name,...values])=>`<tr><th scope="row">${name}</th>${values.map((v,j)=>`<td data-label="${headers[j+1]}">${v==='—'?'<span class="undisclosed">اطلاعات در منبع عمومی اعلام نشده</span>':v}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
const dashboards=[
 [
 ['درخواست تأمین','۲٫۴ مگاوات','اوج بار','خرداد','دوره تحویل','الگوی بار روزانه',[18,20,32,54,72,63,59,84,90,69,52,38],'پرونده مشتری','در انتظار پیشنهاد'],
 ['نیروگاه خورشیدی','۱۰۰ کیلووات','ظرفیت نامی','۴۱۰ کیلووات‌ساعت','تولید روز','تولید ساعتی',[0,2,11,37,66,87,95,84,59,27,4,0],'شماره کنتور و مدارک مالک','بررسی مدارک'],
 ['پایش عملیات','۸ قرارداد','در حال بررسی','۲ مغایرت','نیازمند بازبینی','تولید ثبت‌شده در دوره',[41,44,28,56,47,62,77,70,62,54,46,52],'گزارش قرارداد و تسویه','تطبیق با کنتور']
 ],[
 ['پرونده مصرف','۱٬۴۲۶','عدد کنتور','بهمن','دوره ثبت','مصرف ماهانه خانوار',[12,20,15,12,13,15,24,51,72,85,78,66],'تصویر کنتور و تاریخ ثبت','پیگیری اعتراض'],
 ['کنترل قرائت','۱٬۴۲۶','عدد ثبت‌شده','۱٬۴۶۲','عدد روی تصویر','مصرف و موارد نیازمند بررسی',[12,20,15,12,13,15,24,51,72,85,78,98],'مغایرت عدد با تصویر','درخواست اصلاح'],
 ['وضعیت پرونده‌ها','۱۲۰ مشترک','۱۰۰ پرونده معتبر','۲۰ پرونده','در انتظار بررسی','صرفه‌جویی تأییدشده در دوره‌ها',[23,28,36,49,46,61,52,68,73,81,79,91],'کاهش معتبر ‌ · ‌ ۲٬۴۰۰ متر مکعب','پاداش در صف پرداخت'],
 ['داشبورد ملی و استانی','۲٬۴۰۰ متر مکعب','جمع کاهش در بهمن','۳ استان','نمای مقایسه','حجم کاهش تأییدشده (متر مکعب)',[1080,820,500],'مقایسه دوره‌ای','گزارش بهمن']
 ]]
function dashboard(g,r){
 const tabs=r.map(([name,description],i)=>`<button aria-pressed="${!i}" data-tab="${i}"><b>${name}</b><small>${description}</small></button>`).join('')
 const panels=dashboards[+g].map(([name,a,b,c,d,chart,values,foot,flag],i)=>{
  const graph=i===3?`<div class="regions">${values.map((v,j)=>`<div>${['کرمان','تهران','یزد'][j]}<span><i style="width:${v/12}%"></i></span>${fa(v)}</div>`).join('')}</div>`:
   `<div class="bars">${values.map((v,j)=>`<i title="${fa(g?v:i===0?v*2.4/90:i===1?v*410/values.reduce((a,b)=>a+b,0):v*2)}" style="height:${v}%"></i>`).join('')}</div>`
  const quality=g&&i===1
  const evidence=quality?`<div class="quality"><b>مثال کنترل کیفیت</b><p>عدد ثبت‌شده ۳۶ واحد کمتر از عدد روی تصویر است. بازبین پیش از محاسبه صرفه‌جویی، اصلاح عدد یا ارسال عکس تازه را درخواست می‌کند.</p></div>`:
   `<div class="chartcap">${chart} <small>${i===3?'':g?'متر مکعب':i===0?'مگاوات':'کیلووات‌ساعت'}</small></div>${graph}${i===3?'':'<div class="axis"><span>شروع دوره</span><span>پایان دوره</span></div>'}`
  return `<div class="panel" ${i?'hidden':''}><div class="stats">${item([a,b])}${item([c,d])}</div>
   ${evidence}<div class="check">${foot}<span>${flag}</span></div></div>`
 }).join('')
 return `<div class="demo"><div class="tabs">${tabs}</div><div class="mock">
 <div class="mhead">${g?pic('gas.svg','با گرمای ما'):icon('bolt')}${g?'با گرمای ما':'با برق ما'}<small>نمونه فرضی</small></div>${panels}</div></div>`
}
const fields={
 invited:['دعوت‌شده (خانوار)',2000,3000],share:['مشارکت (%)',60,100],count:['پرونده مشارکت‌کننده',1200,3000],
 consumption:['مصرف ماهانه (متر مکعب)',300,5000],reduction:['کاهش مصرف (%)',10,100],acceptance:['سهم تأیید (%)',80,100],
 acquisition:['جذب هر مشترک',50000,100000000],operations:['عملیات سالانه هر پرونده',70000,100000000],
 reward:['مشوق هر متر مکعب',500,10000000],value:['ارزش هر متر مکعب',1000,10000000],
 plants:['نیروگاه',40,200],capacity:['کیلووات هر واحد',20,1000],factor:['ضریب ظرفیت (%)',20,100]
}
const field=k=>{
 const [label,v]=fields[k]
 return `<div class="parameter"><label for="gas-${k}">${label}</label><input id="gas-${k}" name="${k}" type="text" value="${fa(v)}" autocomplete="off" inputmode="decimal" required>${['share','reduction'].includes(k)?`<input type="range" data-rate="${k}" aria-label="${label}" min="0" max="100" value="${v}">`:''}</div>`
}
function gasCalc(){
 return `<div class="economic">
 <div class="assumptions"><div class="cap"><b>فرض‌های مصرف و مشارکت</b><button class="reset">بازنشانی ↺</button></div>
 <div class="numbers">${['invited','share','count','consumption','reduction','acceptance'].map(field).join('')}</div>
 <div class="cap"><b>مبالغ فرضی ‌ / ‌ تومان</b><button id="formulas">روش محاسبه ↗</button></div>
 <div class="numbers">${['acquisition','operations','reward','value'].map(field).join('')}</div></div>
 <div class="result" aria-live="polite"></div></div><small class="printMath">خالص سالانه = حجم معتبر × (ارزش واحد − مشوق) − هزینه جذب و عملیات همه پرونده‌ها ‌ · ‌ بازده = خالص ÷ کل هزینه × ۱۰۰</small>`
}
const methods=`<h2>روش محاسبه سناریوی یک‌ساله</h2>
<p>سقف خانوار دعوت‌شده در این مدل ۳٬۰۰۰ است. تعداد مشارکت‌کننده از ضرب تعداد دعوت‌ها در نرخ مشارکت و گرد کردن به نزدیک‌ترین نفر به دست می‌آید. با تغییر تعداد، نرخ از نو محاسبه می‌شود.</p>
<p>کاهش ماهانه = تعداد پرونده × مصرف ماهانه خانوار × درصد کاهش. برآورد سالانه = کاهش ماهانه × ۱۲. سهم تأیید فرضی، بخشی از حجم سالانه است که در مدل پذیرفته می‌شود.</p>
<p>هزینه پایه = تعداد پرونده × (جذب یک‌باره + عملیات سالانه هر پرونده). مشوق = حجم تأییدشده × مشوق هر متر مکعب. هزینه کل = هزینه پایه + مشوق.</p>
<p>منفعت ناخالص = حجم تأییدشده × ارزش فرضی هر متر مکعب برای مجری، پیش از کسر مشوق. خالص = منفعت ناخالص − هزینه کل. بازده = ۱۰۰ × خالص ÷ هزینه کل.</p>
<p>حجم سربه‌سر سالانه = هزینه پایه ÷ (ارزش واحد − مشوق واحد). با حاشیه غیرمثبت و هزینه پایه مثبت، هزینه‌ها پوشش داده نمی‌شوند. ارزش سربه‌سر واحد = هزینه کل ÷ حجم تأییدشده.</p>
<p>همه درصدها در محاسبات بر ۱۰۰ تقسیم می‌شوند. مبالغ به تومان‌اند. هزینه ثابت زیرساخت، مالیات، تنزیل، تغییرات فصلی و تعدیل اقلیمی در این مدل نیامده‌اند. اعداد پیش‌فرض نمونه‌اند و تعرفه رسمی یا عملکرد واقعی نیستند.</p>`
function solarCalc(r){
 return `<div class="aggregation"><div class="stages">${[0,4].map((x,i)=>`<div><b>${i?'پس از پروانه و احراز الزامات بازار':'آماده‌سازی با داده نمونه'}</b>${r.slice(x,x+4).map(([a,b],j)=>`<div><em>${two(x+j+1)}</em>${item([a,b])}</div>`).join('')}</div>`).join('')}</div>
 <div class="solar"><div class="cap"><b>سناریوی فرضی تولید</b><button class="reset">بازنشانی ↺</button></div>
 ${['plants','capacity','factor'].map(k=>{const [name,v,max]=fields[k];return `<label>${name}<output></output><input type="range" name="${k}" min="${k==='factor'?0:1}" max="${max}" value="${v}"></label>`}).join('')}
 <div class="result" aria-live="polite"></div></div></div>`
}
const metric=(k,v)=>`<div><span>${k}</span><b>${v}</b></div>`
function gasOutput(v,out){
 const {perHome,monthly,annual,accepted,cost,benefit,net,roi,threshold,price}=gasModel(v,v.count)
 const label=threshold===null?'بدون مشارکت':threshold===Infinity?'دست‌نیافتنی':fa(threshold)
 const fill=annual?100*accepted/annual:0
 out.innerHTML=`<div class="summary"><div>خالص سالانه (تومان)<strong dir="ltr">${fa(net)}</strong></div><div>بازده فرضی<strong dir="ltr">${roi===null?'تعریف‌نشده':fa(roi)+'٪'}</strong></div></div>
 <div class="linehead">کاهش مصرف ‌ / ‌ متر مکعب</div>
 ${metric('ماهانه برای هر خانوار ‌ / ‌ مجموع',fa(perHome)+' ‌ / ‌ '+fa(monthly))}
 ${metric('سالانه ‌ / ‌ تأییدشده فرضی',fa(annual)+' ‌ / ‌ '+fa(accepted))}
 <div class="bar"><i style="width:${fill}%"></i></div>
 ${metric('کل هزینه اجرا (تومان)',fa(cost))}
 ${metric('منفعت ناخالص (تومان)',fa(benefit))}
 ${metric('سربه‌سر سالانه (متر مکعب معتبر)',label)}
 ${metric('ارزش سربه‌سر (تومان بر متر مکعب)',price===null?'تعریف‌نشده':fa(price))}`
}
function bindCalc(sec,g){
 const inputs=[...sec.querySelectorAll('input[name]')],out=sec.querySelector('.result')
 const byName=Object.fromEntries(inputs.map(x=>[x.name,x]))
 function update(changed){
  if(!g){
   const [plants,capacity,factor]=inputs.map(i=>{i.previousElementSibling.textContent=fa(+i.value);return +i.value})
   const {total,annual}=solarModel({plants,capacity,factor})
   out.innerHTML=`${metric('ظرفیت سبد (کیلووات)',fa(total))}${metric('تولید سالانه (کیلووات‌ساعت)',fa(annual))}
   <div class="bar">${'<i></i>'.repeat(plants)}</div>
   <small>سهم هر واحد هم‌اندازه ‌ ${fa(100/plants)}٪</small><small>ظرفیت کل × ضریب ظرفیت × ۸٬۷۶۰ ساعت</small>`
   return
  }
  const raw=Object.fromEntries(inputs.map(i=>[i.name,parseNumber(i.value)]))
  const {invited,count,share}=byName
  const valid=(x,max)=>Number.isFinite(x)&&x>=0&&x<=max
  if(valid(raw.invited,3000)&&Number.isInteger(raw.invited)){
   if(changed===count && valid(raw.count,raw.invited)&&Number.isInteger(raw.count)){
    raw.share=raw.invited?raw.count*100/raw.invited:0
    share.value=fa(raw.share)
   }
   if((changed===share||changed===invited)&&valid(raw.share,100)){
    raw.count=Math.round(raw.invited*raw.share/100)
    count.value=fa(raw.count)
   }
  }
  let warning=''
  for(const i of inputs){
   const k=i.name,max=k==='count'?raw.invited:fields[k][2]
   const int=['invited','count'].includes(k)
   const ok=valid(raw[k],max)&&(!int||Number.isInteger(raw[k]))
   i.setAttribute('aria-invalid',String(!ok))
   if(!ok&&!warning)warning='«'+fields[k][0]+'» باید عدد'+(int?' صحیح':'')+' بین صفر و '+fa(max)+' باشد.'
  }
  for(const range of sec.querySelectorAll('[data-rate]')){
   const x=raw[range.dataset.rate]
   if(valid(x,100))range.value=x
  }
  if(warning){out.textContent=warning;return}
  gasOutput(raw,out)
 }
 sec.oninput=e=>{
  let target=e.target
  if(target.dataset.rate){
   const field=byName[target.dataset.rate]
   field.value=fa(+target.value)
   target=field
  }
  update(target)
 }
 sec.querySelector('.reset').onclick=()=>{
  inputs.forEach(x=>x.value=x.defaultValue)
  update()
 }
 update()
}
function parseNumber(text){
 const normalized=text.trim().replace(/[۰-۹]/g,x=>x.charCodeAt(0)-1776)
  .replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace('٫','.').replaceAll('٬',',')
 return /^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:[.][0-9]{1,6})?$/.test(normalized)?Number(normalized.replaceAll(',','')):NaN
}
function path(rows,icons){
 return `<div class="path">${rows.map((r,i)=>`<div><span>${icons?icon(icons[i]):two(i+1)}</span>${item(r)}</div>`).join('')}</div>`
}
function view(n,r){
 switch(n){
 case 1:return photo('1516937941344-00b4e0337589')+`${routes()}<div class="partners">${r.map(item).join('')}</div><div class="start">${jump(2,'شروع ارائه ‌ ←')}${jump(6,'جایگاه سپهر')}${jump(20,'تصمیم‌های جلسه')}</div>`
 case 2:return photo('1558494949-ef010cbdcc31')+`<div class="years">${pic('phdailogo-mini.png','دماوند')}${item(r[0])}</div>`+list(r.slice(1))
 case 3:return `<div class="skills">${r.map((a,i)=>`<div>${icon(['web','net','audio','chip','chart','cloud'][i])}${item(a)}</div>`).join('')}</div>`
 case 4:return `<div class="case"><div>${pic('fararoom-logo-101.png','فراروم','farlogo')}${list(r)}</div><div class="gallery">${pic('webinar.jpg','وبینار فراروم')}${pic('meeting.jpg','جلسه مجازی فراروم')}<small>تصاویر معرفی فراروم ‌ · ‌ منبع، وب‌سایت محصول</small></div></div>`
 case 5:return `<div class="bridge"><div><b>تجربه دماوند</b><i></i><b>کاربرد پیشنهادی در سپهر</b></div>${r.map(([a,b],i)=>`<div><strong>${icon(['net','web','chart'][i])}${a}</strong><i>←</i><span>${b}</span></div>`).join('')}</div>`
 case 6:return pyramid(r)
 case 7:return operating(r)
 case 8:return valueMap(r)
 case 9:return `<div class="strategy">${item(r[0])}<i>←</i>${item(r[1])}</div>${routes(r.slice(2))}`
 case 10:return table(['مرحله','مهان','آران گاز توس','دارین','با گرمای ما · پیشنهاد'],r,'comparison')
 case 11:case 16:return dashboard(n===11,r)+(n===16?'<div class="contrast">فرصت تمایز سپهر ‌ · ‌ پیگیری علت مغایرت هر صورت‌حساب تا قرارداد و قرائت همان کنتور</div>':'')
 case 12:return `<div class="process">${r.map((a,i)=>`<div><em>${two(i+1)}</em>${item(a)}</div>`).join('')}</div>
 <div class="note">کاهش برآوردی = مصرف مبنای تعدیل‌شده − مصرف واقعی در دوره مشابه</div>`
 case 13:return `<div class="pilot"><div><strong class="targetLabel">هدف برنامه</strong>${item(r[0])}<div class="funnel"></div>${item(r[1])}</div><div>${r.slice(2).map((a,i)=>`<div><em>${two(i+1)}</em>${item(a)}</div>`).join('')}${jump(14,'آزمون سناریوی اقتصادی ←')}</div></div>`
 case 14:return gasCalc()
 case 15:return `<div class="industry"><div>${r.map((a,i)=>`<div><em>${two(i+1)}</em>${item(a)}</div>`).join('')}</div>
  <figure>${pic('butia.png','فولادسازی بوتیا')}<figcaption>فولادسازی بوتیا ‌ · ‌ تصویر میدکو، برای معرفی صنعت</figcaption><div class="note">شاخص پیشنهادی ‌ / ‌ متر مکعب گاز به ازای هر تن محصول در شرایط مشابه</div></figure></div>`
 case 17:return `<div class="branch">
  <div class="hub">${icon('bolt')} با برق ما</div>
  <svg viewBox="0 0 1000 32" preserveAspectRatio="none" aria-hidden="true">
   <path d="M500 0V14H250V30M500 14H750V30"/><circle cx="250" cy="30" r="3"/><circle cx="750" cy="30" r="3"/>
  </svg>
  <div class="streams">
   ${jump(16,icon('plant')+item(['مشتری صنعتی','درخواست ← الگوی بار ← قرارداد تأمین ← تسویه']))}
   ${jump(16,icon('sun')+item(['مالک نیروگاه','احراز مالک ← ثبت ظرفیت ← پایش تولید ← گزارش']))}
  </div>
 </div>`+table(['دامنه','مسئولیت عملیاتی','مبنای حقوقی قابل بررسی'],r,'regulation')
 case 18:return solarCalc(r)
 case 19:return `<div class="collab"><div>${brand('sepehr.webp',r[0][0])}${item([r[0][1],r[0][2]])}</div><div>${brand('phdailogo-mini.png',r[1][0])}${item([r[1][1],r[1][2]])}</div></div><div class="contract">${item(r[2])}</div>${routes(null,2)}`
 case 20:return '<div class="milestones">'+r.slice(0,5).map(([a,b],i)=>'<div><em>'+two(i+1)+'</em>'+item([a,b])+'</div>').join('')+'</div>'+table(['تصمیم','مسئول','خروجی','موعد'],r.slice(5),'decisionTable')
 }
}
slides.forEach(([title,lead,...lines],index)=>{
 const n=index+1,chapter=group(n),section=document.createElement('section')
 const [status,...refs]=lines.pop().slice(2).split(' | '), rows=lines.map(l=>l.split(' | '))
 section.id='s'+n
 section.className='c'+chapter+([5,6,10,13,17,19].includes(n)?' light':'')
 if(n===1)title=title.replace('در گروه','<br>در گروه')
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
   section.querySelectorAll('.firms').forEach((node,j)=>node.classList.toggle('selected',j===i))
   $('#sectorInfo').innerHTML='<div><b>'+rows[i][0]+'</b><p>'+rows[i][2]+'</p></div><div><strong>نقش پیشنهادی سپهر</strong><p>'+rows[i][3]+'</p></div>'+jump(7,'هرم عملیاتی سپهر ←')
  })
  section.querySelectorAll('.firms').forEach((label,i)=>{
   label.onclick=()=>buttons[i].click()
  })
  buttons[4].click()
 }
 if(n===17){
  section.querySelectorAll('.streams button').forEach((button,i)=>{
   button.onclick=()=>document.querySelector('#s16 [data-tab="'+i+'"]').click()
  })
 }
 if(n===11||n===16){
  const tabs=[...section.querySelectorAll('[data-tab]')]
  tabs.forEach((b,i)=>b.onclick=()=>{
   tabs.forEach(x=>x.setAttribute('aria-pressed',x===b))
   section.querySelectorAll('.panel').forEach((p,j)=>p.hidden=j!==i)
  })
 }
 if(n===14||n===18)bindCalc(section,n===14)
})
const guide=$('#guide')
guide.insertAdjacentHTML('beforeend',methods)
$('#formulas').onclick=()=>guide.showModal()
$('#dismiss').onclick=()=>guide.close()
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
addEventListener('hashchange',()=>go(parseInt(location.hash.slice(1))||1))
document.onkeydown=e=>{
 if(dialog.open||guide.open||e.target.matches('input')||e.ctrlKey||e.altKey)return
 const d={ArrowLeft:1,ArrowDown:1,PageDown:1,' ':1,ArrowRight:-1,ArrowUp:-1,PageUp:-1,Home:1-current,End:pages.length-current}[e.key]
 if(d!==undefined){e.preventDefault();go(current+d)}
}
setMotion()
go(parseInt(location.hash.slice(1))||1)
