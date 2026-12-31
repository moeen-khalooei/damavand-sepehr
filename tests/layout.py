"""Run against a local server and create the print edition after verifying the layouts."""
from playwright.sync_api import sync_playwright
import sys

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    response=page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8182/')
    assert response.ok
    page.evaluate('document.fonts.ready')
    for w,h in [(1920,1080),(1440,864),(1280,720),(1024,768),(390,844),(320,600),(768,1024),(844,390)]:
        page.set_viewport_size(dict(width=w,height=h))
        issues=page.evaluate('''()=>{
        const issues=[]
        function measure(n,key) {
            const s=pages[n-1], box=s.getBoundingClientRect()
            const source=s.querySelector('.source').getBoundingClientRect()
            const body=s.querySelector('.body').getBoundingClientRect()
            const rect=q=>s.querySelector(q).getBoundingClientRect()
            if(n===7) {
                const layers=['.sponsor','.owner','.priorities button:first-child','.priorities button:nth-child(2)','.priorities button:last-child','.market'].map(rect)
                if(layers.some((r,i)=>i && r.top<layers[i-1].bottom-1))
                    issues.push([n,'overlapping layers'])
                if(rect('.techPartner').right>rect('.business').left+1)
                    issues.push([n,'partner overlaps pyramid'])
                if(layers[2].height<=layers[3].height || layers[3].height<=layers[4].height)
                    issues.push([n,'lost priority order'])
            }
            if(n===6 && rect('.geometry').height){
                const tier=rect('.orgShape')
                for(const cell of s.querySelectorAll('.firms span')){
                    const r=cell.getBoundingClientRect()
                    if(r.bottom>tier.top+tier.height*328/364+1 || r.top<tier.top+tier.height*213/364-1)
                        issues.push([n,key,'company outside base',cell.textContent])
                }
            }
            if(s.scrollWidth>s.clientWidth+1 || s.scrollHeight>s.clientHeight+1 ||
               source.bottom>box.bottom+1 || box.width>innerWidth+1 ||
               document.documentElement.scrollWidth>innerWidth+1 ||
               (source.height && source.top<body.bottom-1) ||
               (innerWidth>950 && box.height>innerHeight-53))
                issues.push([n,key,s.scrollWidth,s.scrollHeight,s.clientWidth,s.clientHeight])
        }
        for(let n=1;n<=20;n++){
            go(n)
            measure(n,'default')
            const btns=[...pages[n-1].querySelectorAll('[data-tab],[data-sector]')]
            const old=btns.find(x=>x.getAttribute('aria-pressed')==='true')
            btns.forEach((btn,j)=>{btn.click();measure(n,j)})
            old?.click()
        }
        return issues
        }''')
        print(w,h,issues,flush=True)
        errors+=issues
    assert not errors,errors
    page.set_viewport_size(dict(width=1440,height=864))
    page.evaluate('go(1)')
    page.pdf(path='presentation.pdf',prefer_css_page_size=True,print_background=True)
