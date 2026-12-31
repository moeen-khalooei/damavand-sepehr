const $=q=>document.querySelector(q),fmt=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2})
const chapters=['فناوری دماوند','راهبرد سپهر','با گرمای ما','با برق ما','اجرا و همکاری']
const starts=[3,8,13,19,26], group=n=>starts.slice(1).filter(x=>n>=x).length
const photos={1:'1509391366360-2e959784a276',3:'1464822759023-fed622ff2c3b',5:'1558494949-ef010cbdcc31',8:'1473341304170-971dccb5ac1e',10:'1516937941344-00b4e0337589',14:'1516937941344-00b4e0337589',20:'1509391366360-2e959784a276',29:'1451187580459-43490279c0fa'}
const logos={3:'phdailogo-mini.png',5:'fararoom-logo-101.png',8:'sepehr.webp',14:'gas.svg'}
const row=(s,i)=>{let [a,b]=s.split(' | ');return '<article><em>'+fmt(i+1)+'</em><div><strong>'+a+'</strong> '+(b||'')+'</div></article>'}
const jump=(n,t)=>'<button data-to="'+n+'"><em>'+fmt(n)+'</em>'+t+'</button>'
function sim(g){
 let labels=g?['خانوار دعوت‌شده','مصرف ماهانه هر خانوار (متر مکعب)','مشارکت (%)','کاهش مصرف (%)']:['تعداد نیروگاه','ظرفیت هر واحد (کیلووات)','ضریب ظرفیت (%)']
 let limits=g?[[0,3000,2000],[0,1000,300],[0,100,60],[0,100,10]]:[[1,200,40],[1,1000,20],[0,100,20]]
 return '<div class="sim"><div>'+labels.map((l,i)=>'<label>'+l+'<b></b><input type="range" min="'+limits[i][0]+'" max="'+limits[i][1]+'" value="'+limits[i][2]+'"></label>').join('')+'</div><div class="result" aria-live="polite"></div></div>'
}
function update(el,g){
 let [n,c,r,s]=[...el.querySelectorAll('input')].map(x=>{x.previousElementSibling.textContent=fmt(+x.value);return +x.value})
 let active=g?Math.round(n*r/100):n,unit=g?c*s/100:n*c,total=g?active*unit:unit*r*87.6
 let data=g?[[active,'خانوار مشارکت‌کننده'],[unit,'متر مکعب کاهش هر خانوار'],[total,'متر مکعب صرفه‌جویی ماهانه']]:[[n,'نیروگاه مشارکت‌کننده'],[unit,'کیلووات ظرفیت تجمیعی'],[total,'کیلووات‌ساعت تولید سالانه']]
 el.querySelector('.result').innerHTML=data.map(([v,k])=>'<div><b>'+fmt(v)+'</b> '+k+'</div>').join('')+(g?'<small>سهم کاهش از مصرف کل خانوارهای دعوت‌شده ‌ '+fmt(n*c?100*total/(n*c):0)+'٪</small><div class="bar"><i style="width:'+(n*c?100*total/(n*c):0)+'%"></i></div>':'<small>ترکیب ظرفیت سبد ‌ • ‌ سهم هر واحد '+fmt(100/n)+'٪</small><div class="bar">'+Array(n).fill('<i style="flex:1"></i>').join('')+'</div>')
}
slides.forEach(([title,lead,...list],i)=>{
 let n=i+1,src=list.pop().slice(2),sec=document.createElement('section')
 sec.id='s'+n
 sec.className='c'+group(n)+(photos[n]?' photo':'')+([6,9,15,23,28].includes(n)?' flow':'')+([4,11,13,16,19,25,26].includes(n)?' columns':'')
 let body=list.map(row).join('')
 if(n===1)body='<p>'+list[0]+'</p>'+jump(2,'شروع ارائه ‌ ←')
 if(n===2)body=list.map((x,j)=>jump(starts[j],x)).join('')
 if(n===12)body=list.map((x,j)=>jump(j?19:13,x.replace(' | ',' ‌ / ‌ '))).join('')
 if(n===22)body='<div class="chain">'+list.map((x,j)=>'<div><em>'+fmt(j+1)+'</em>'+x+'</div>').join('')+'</div>'
 if(n===27)body='<div class="org"><div>'+row(list[0],0)+row(list[1],1)+'</div><aside>↓ ‌ مالکیت سپهر ‌ ‌ + ‌ ‌ خدمات قراردادی دماوند ‌ ↓</aside><div>'+row(list[2],2)+row(list[3],3)+'</div></div>'
 if(n===18||n===24)body=sim(n===18)+'<small>'+list[0]+'</small>'
 sec.innerHTML=(photos[n]?'<img class="scene" alt="" src="assets/'+photos[n]+'.jpg">':'')+'<div class="inner"><div class="tag">'+(logos[n]?'<img alt="" src="assets/'+logos[n]+'">':'')+(n===1?'گروه میدکو ‌ / ‌ نشست مدیران':chapters[group(n)]+' ‌ / ‌ '+fmt(n))+'</div><h1>'+title+'</h1><p>'+lead+'</p><div class="body">'+body+'</div></div><div class="source">'+src.replace(/([a-z.]+\.(?:ir|com))/g,'<a target="_blank" rel="noopener" href="https://$1/">$1</a>')+'</div>'
 $('main').append(sec)
 $('nav').insertAdjacentHTML('beforeend',jump(n,title))
 if(sec.querySelector('input')){sec.oninput=()=>update(sec,n===18);sec.oninput()}
})
const pages=[...document.querySelectorAll('section')],dialog=$('dialog')
let current=1,web=false,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function statusAt(n){
 current=n
 $('#num').textContent=fmt(n)+' از '+fmt(pages.length)
 $('#chapter').textContent=chapters[group(n)]
 $('progress').value=n
 $('#prev').disabled=n===1;$('#next').disabled=n===pages.length
 history.replaceState(null,'','#'+n)
}
function go(n){
 n=Math.min(pages.length,Math.max(1,n))
 let old=pages[current-1],target=pages[n-1]
 if(!web&&!reduce&&old!==target&&old.classList.contains('active')&&document.startViewTransition){document.startViewTransition(()=>showPage(n));return}
 showPage(n)
}
function showPage(n){
 pages.forEach((p,i)=>p.classList.toggle('active',i===n-1))
 statusAt(n)
 if(web)pages[n-1].scrollIntoView({block:'start'})
 else scrollTo(0,0)
}
document.onclick=e=>{let b=e.target.closest('[data-to]');if(b){dialog.close();go(+b.dataset.to)}}
$('#menu').onclick=()=>{$('nav').querySelectorAll('button').forEach((x,i)=>x.classList.toggle('here',i===current-1));dialog.showModal();$('.here').scrollIntoView({block:'center'})}
$('#close').onclick=()=>dialog.close()
$('#prev').onclick=()=>go(current-1)
$('#next').onclick=()=>go(current+1)
$('#mode').onclick=()=>{web=document.body.classList.toggle('web');$('#mode').textContent=web?'ارائه':'پیمایش';showPage(current)}
function setMotion(){document.body.classList.toggle('still',reduce);$('#motion').textContent=reduce?'حرکت خاموش':'حرکت روشن'}
$('#motion').onclick=()=>{reduce=!reduce;setMotion()}
$('#print').onclick=()=>window.print()
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('#full').hidden=true
document.onfullscreenchange=()=>$('#full').textContent=document.fullscreenElement?'خروج':'تمام‌صفحه'
addEventListener('scroll',()=>{if(web){let n=pages.filter(x=>x.getBoundingClientRect().top<=innerHeight*.5).length||1;if(n!==current)statusAt(n)}})
document.onkeydown=e=>{
 if(dialog.open||e.target.matches('input')||e.ctrlKey||e.altKey)return
 let d={ArrowLeft:1,ArrowDown:1,PageDown:1,' ':1,ArrowRight:-1,ArrowUp:-1,PageUp:-1,Home:1-current,End:pages.length-current}[e.key]
 if(d!==undefined){e.preventDefault();go(current+d)}
}
setMotion();go(parseInt(location.hash.slice(1))||1)
