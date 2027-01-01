// Public NWW aggregates only. The portable presentation uses the dated snapshot.
const waterSlide=(()=>{
 const site='https://moeen-khalooei.github.io/nww-website/'
 const endpoint='https://nww-public-metrics.khalooei-nww.workers.dev/v1/metrics'
 const who='https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/dwq-expression-of-interest-2027.pdf'
 const snapshot={"version":1,"updated":"2027-01-01T14:21:32Z","messages":{"count":1408805},"report":{"start":"2026-12-19","end":"2026-12-25","groups":509,"companies":35},"current":{"overall":84.06}}
 const number=new Intl.NumberFormat('fa-IR',{maximumFractionDigits:2})
 const day=new Intl.DateTimeFormat('fa-IR',{dateStyle:'medium',timeZone:'Asia/Tehran'})
 const stamp=new Intl.DateTimeFormat('fa-IR',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Tehran'})
 const link=(url,text)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${text} ↗</a>`
 let model=snapshot, notes
 const validDate=d=>typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d))
 const positive=n=>Number.isSafeInteger(n)&&n>0
 function validate(data){
  const {version,updated,messages,report,current}=data
  if(version!==1 || typeof updated!=='string' || !Number.isFinite(Date.parse(updated))
    || Date.parse(updated)<Date.parse(model.updated) || Date.parse(updated)>Date.now()+300000
    || !positive(messages?.count) || !positive(report?.companies) || !positive(report.groups)
    || report.companies>report.groups || !validDate(report.start) || !validDate(report.end)
    || Date.parse(report.end)-Date.parse(report.start)!==6*86400000
    || Date.parse(report.end)>Date.parse(updated) || !Number.isFinite(current?.overall)
    || current.overall<0 || current.overall>100) return null
  return {version,updated,messages:{count:messages.count},
   report:{start:report.start,end:report.end,companies:report.companies,groups:report.groups},
   current:{overall:current.overall}}
 }
 const monitor=pic=>`<div class="waterMonitor">
  <div class="waterScreen">
   <div class="waterBar"><b>ستاد ملی آبفا</b><span>ماکاپ داشبورد</span></div>
   <div class="waterDash">
    <div class="waterMap">
     ${pic('nww/iran.svg','نقشهٔ ایران')}
     <svg viewBox="0 0 100 93" aria-hidden="true">
      <path d="M13 18Q25 12 41 30T80 36M48 69Q51 49 41 30T20 42M41 30Q77 48 78 79M41 30Q26 51 35 59"/>
      <g fill="#036289" stroke="#fff"><circle cx="41" cy="30" r="4"/><circle cx="13" cy="18" r="2"/><circle cx="80" cy="36" r="2"/><circle cx="48" cy="69" r="2"/><circle cx="20" cy="42" r="2"/><circle cx="78" cy="79" r="2"/><circle cx="35" cy="59" r="2"/></g>
     </svg>
    </div>
    <div class="waterGauge"><div><svg viewBox="0 0 112 74" aria-hidden="true"><path d="M8 62a48 48 0 0 1 96 0"/><path class="waterRate" pathLength="100" d="M8 62a48 48 0 0 1 96 0"/></svg><b data-water="rate"></b></div><span>برآورد تداوم عملکرد</span></div>
   </div>
  </div>
  <div class="waterStand"></div>
 </div>${pic('nww/hq.svg','ستاد ملی شبکه آبفا','waterHQ')}`
 function render(rows,pic){
  notes=rows.slice(3)
  const images=[
   `${pic('nww/village.svg','روستا، آبداران و تأسیسات آب','waterVillage')}<span class="waterReport"><svg viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1C9 5 2 11 2 15a8 8 0 0 0 16 0c0-4-7-10-8-14Z"/><path d="m6 15 3 3 5-6" fill="none" stroke="white" stroke-width="2"/></svg>گزارش کلرسنجی</span>`,
   monitor(pic),
   `<div class="waterGlobe">${pic('nww/globe.svg','مسیر پیشنهادی از ایران به اوگاندا در شرق آفریقا')}<span class="waterOrigin">ایران</span><span class="waterTarget">اوگاندا <b>۲۰۲۷</b><small>بازرسی بهداشتی</small></span></div>`
  ]
  const scenes=rows.slice(0,3).map(([title,copy],i)=>`<button type="button" class="waterStage" data-stage="${i}" aria-haspopup="dialog" aria-label="جزئیات ${title}">
   <span class="waterArt">${images[i]}</span>
   <span class="waterCaption"><strong>${title}</strong><i aria-hidden="true">+</i></span>
   <span class="waterText">${copy}</span>
  </button>`).join('')
  return `<div class="waterMarks">${pic('nww/ministry.svg','وزارت نیرو')}${pic('nww/nww.webp','شرکت مهندسی آب و فاضلاب کشور')}${pic('phdailogo-mini.png','پیشتازان عرصه پردازش هوشمند دماوند')}</div>
  <div class="waterJourney">
   <svg class="waterFlow" viewBox="0 0 1200 210" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1010 124C927 124 901 49 829 78S773 120 698 112"/>
    <path d="M1010 124C927 124 901 49 829 78S773 120 698 112" class="waterPulse"/>
    <path class="waterProposed" d="M500 94C433 94 412 148 360 148S295 114 230 114"/>
   </svg>
   ${pic('nww/robot.svg','دستیار هوشمند پردازش پیام','waterBot')}
   ${scenes}
  </div>
  <div class="waterStats">
   <div><b>۳۸٬۰۰۰<span>+</span></b><small>روستا در شبکهٔ تأمین آب روستایی</small></div>
   <div><b data-water="messages"></b><small>پیام ثبت‌شدهٔ همکاران</small></div>
   <div><b data-water="groups"></b><small>گروه گزارش‌دهی هفتگی</small></div>
   <div><b data-water="companies"></b><small>شرکت آبفا در گزارش هفتگی</small></div>
  </div>
  <div class="waterLinks"><span class="waterStamp" data-water="updated"></span>
   ${link(endpoint,'داده‌های عمومی')}${link(site+'fa/','مشاهده سامانه ملی')}${link(site+'en/capabilities/','نسخه بین‌المللی')}
  </div>`
 }
 function paint(slide,online){
  const {updated,messages,report,current}=model
  const values={messages:number.format(messages.count),groups:number.format(report.groups),
   companies:number.format(report.companies),rate:number.format(current.overall)+'٪',
   updated:(online?'آخرین به‌روزرسانی':'نسخهٔ ذخیره‌شده')+' · '+stamp.format(new Date(updated))+' تهران'}
  for(const [key,value] of Object.entries(values))slide.querySelector('[data-water="'+key+'"]').textContent=value
  slide.querySelector('.waterRate').setAttribute('stroke-dasharray',current.overall+' 100')
  slide.querySelector('.waterStamp').title='گزارش هفتگی از '+day.format(new Date(report.start))+' تا '+day.format(new Date(report.end))
 }
 function openNote(i,detail,pic){
  const [title,...lines]=notes[i]
  const {report}=model
  const foot=[
   link(site+'fa/#architecture','معماری و حریم داده'),
   link(site+'fa/#evidence','گزارش‌های عمومی')+' ‌ · ‌ '+link(endpoint,'داده‌های تجمیعی'),
   link(site+'en/capabilities/','معرفی بین‌المللی')+' ‌ · ‌ '+link(who,'فراخوان WHO، صفحهٔ ۲')
  ]
  const visual=[
   `<div class="waterZoom">${pic('nww/village.svg','پایش میدانی در روستا')}</div>`,
   `<figure>${pic('nww/public.png','تصویر واقعی از نمای عمومی سامانه ملی')}<figcaption>تصویر درگاه عمومی در ۱۱ دی ۱۴۰۵. آمار تصویر مربوط به زمان ثبت آن است.</figcaption></figure>`,
   `<div class="waterRoute">${pic('nww/iran.svg','مرزهای ایران')}<span>ایران</span><i></i>${pic('nww/uganda.svg','مرزهای اوگاندا')}<span>اوگاندا، ۲۰۲۷</span></div>`
  ]
  const dates=i===1?`<p>دورهٔ گزارش هفتگی از ${day.format(new Date(report.start))} تا ${day.format(new Date(report.end))} است. درصد روی نمایشگر برآورد دورهٔ جاری است. خطوط روی نقشه شماتیک‌اند و محل فعالیت شرکت‌ها را مشخص نمی‌کنند.</p>`:''
  detail.innerHTML=`<article class="waterDetail"><h2>${title}</h2>${i===2?visual[i]:''}
   <ul>${lines.map(line=>'<li>'+line+'</li>').join('')}</ul>${dates}
   <p>${foot[i]}</p>${i===2?'':visual[i]}</article>`
 }
 function mount(slide,guide,detail,pic){
  for(const button of slide.querySelectorAll('[data-stage]'))button.onclick=()=>{
   openNote(Number(button.dataset.stage),detail,pic)
   guide.showModal()
   guide.scrollTop=0
  }
  paint(slide,false)
  const hosted=typeof embedded==='undefined' && location.origin===new URL(site).origin
  let checked=0
  async function refresh(){
   if(!hosted || !navigator.onLine || Date.now()-checked<300000)return
   checked=Date.now()
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000)
   try{
    const response=await fetch(endpoint,{signal:controller.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error'})
    if(!response.ok)return
    const next=validate(await response.json())
    if(next){model=next;paint(slide,true)}
   }catch{ /* Keep the last complete, dated set of public figures. */ }
   finally{clearTimeout(timer)}
  }
  refresh()
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
   const visible=entry.isIntersecting && entry.intersectionRatio>=.1
   slide.classList.toggle('in-view',visible)
   if(visible)refresh()
  },{threshold:.1}).observe(slide)
 }
 return {render,mount}
})()
