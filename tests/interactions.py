from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':1366,'height':768})
 t.set_default_timeout(20000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 response=t.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8182/',timeout=60000)
 print(response.status,t.title(),flush=True)
 t.evaluate('document.fonts.ready')
 assert t.locator('section').count()==20
 assert t.evaluate('document.dir==="rtl"&&document.fonts.check("20px Vazirmatn")&&[...document.images].every(i=>i.naturalWidth)')
 def check(n):
  assert t.evaluate('[current,location.hash,document.querySelector("progress").value]')==[n,'#'+str(n),n],n
 for k,n in [('Space',2),('ArrowLeft',3),('ArrowRight',2),('ArrowUp',1),('ArrowDown',2),('PageDown',3),('PageUp',2),('End',20),('Home',1)]:
  t.keyboard.press(k);check(n)
 t.click('#motion')
 t.click('#next');check(2);t.click('#prev');check(1)
 t.click('#menu');t.click('#close')
 for n in range(1,21):
  t.click('#menu');t.click(f'nav [data-to="{n}"]');check(n)
 for bt in t.locator('main [data-to]').all():
  n=bt.evaluate('x=>Number(x.closest("section").id.slice(1))')
  t.evaluate(f'go({n})');bt.click();check(int(bt.get_attribute('data-to')))
 print('navigation OK',flush=True)
 t.evaluate('go(6)')
 for i in range(5):
  t.click(f'[data-sector="{i}"]')
  assert t.inner_text('#sectorInfo b')==t.get_attribute(f'[data-sector="{i}"]','aria-label')
  assert t.locator('.firms.selected').count()==1
  assert t.inner_text('.firms.selected b')==t.inner_text('#sectorInfo b')
 assert t.locator('.techLinks path').count()==3
 assert t.locator('#s10 .undisclosed').count()==12
 assert set(t.locator('#s10 .undisclosed').all_text_contents())=={'اطلاعات در منبع عمومی اعلام نشده'}
 assert t.locator('#s20 .decisionTable tbody tr').count()==5
 for i in range(2):
  t.evaluate('go(17)')
  t.locator('.streams button').nth(i).click()
  check(16)
  assert t.locator('#s16 .panel').nth(i).is_visible()
 t.evaluate('go(11)')
 t.click('.active [data-tab="1"]')
 assert '۳۶ واحد' in t.inner_text('.active .quality')
 assert t.inner_text('.active .mhead small')=='نمونه فرضی'
 for n in [11,16]:
  t.evaluate(f'go({n})')
  for i in ([1,2,3,0] if n==11 else [1,2,0]):
   t.click(f'.active [data-tab="{i}"]')
   assert t.locator('.active .panel').nth(i).is_visible()
 t.evaluate('go(14)')
 def edit(name,v):t.fill('#gas-'+name,str(v))
 def result():return t.inner_text('.active .result')
 for label in ['۳۶٬۰۰۰','۴۳۲٬۰۰۰','۳۴۵٬۶۰۰','۳۱۶٬۸۰۰٬۰۰۰','۳۴۵٬۶۰۰٬۰۰۰','۲۸٬۸۰۰٬۰۰۰','۹٫۰۹٪','۲۸۸٬۰۰۰','۹۱۶٫۶۷']:assert label in result(),result()
 edit('count','۱٬۵۰۰')
 assert t.input_value('#gas-share')=='۷۵'
 edit('share','۲۵٫۵')
 assert t.input_value('#gas-count')=='۵۱۰'
 t.click('#formulas')
 assert t.locator('#guide').is_visible()
 t.click('#dismiss')
 edit('share',110);assert 'باید' in result()
 t.click('.active .reset')
 edit('count',2100);assert 'باید' in result()
 edit('count',1);edit('consumption',100);edit('acceptance',100)
 edit('reduction',10);edit('value',1500)
 assert '۰٪' in result() and '۱۲۰' in result() and t.inner_text('.summary div:first-child strong')=='۰',result()
 edit('value',500);assert 'دست‌نیافتنی' in result()
 edit('acceptance',0);assert 'تعریف‌نشده' in result() and '۱۰۰٪' in result()
 edit('invited',0);assert 'بدون مشارکت' in result() and 'تعریف‌نشده' in result()
 t.click('.active .reset')
 t.locator('[data-rate=share]').press('Home');assert t.input_value('#gas-count')=='۰'
 t.locator('[data-rate=share]').press('End');assert t.input_value('#gas-count')=='۲٬۰۰۰'
 t.click('.active .reset')
 t.evaluate('go(18)')
 for values,expected in [([40,20,20],1401600),([5,43,17],320178),([200,1000,100],1752000000),([1,1,0],0)]:
  t.evaluate('v=>document.querySelectorAll(".active input").forEach((x,i)=>{x.value=v[i];x.dispatchEvent(new Event("input",{bubbles:true}))})',values)
  assert t.locator('.active .result b').nth(1).inner_text()==t.evaluate(f'fa({expected})')
 t.click('.active .reset')
 t.click('#mode');assert t.locator('section:visible').count()==20
 t.click('#mode');check(18)
 t.click('#full');t.wait_for_function('!!document.fullscreenElement');t.click('#full')
 t.evaluate("window.print=()=>window.printCalled=true");t.click('#print');assert t.evaluate('printCalled')
 print('controls and calculations OK',flush=True)
 t.set_viewport_size({'width':390,'height':844})
 t.click('#menu');t.click('nav [data-to="6"]');check(6)
 t.click('[data-sector="1"]')
 t.click('#s6 [data-to="7"]');check(7)
 t.click('#s7 [data-to="16"]');check(16)
 t.click('.active [data-tab="1"]')
 t.click('#mode');assert t.locator('section:visible').count()==20
 print('mobile OK, errors',errors)
 assert t.evaluate('[...document.querySelectorAll("a")].every(a=>a.href.startsWith("https://")&&!a.href.includes("undefined"))')
 assert not errors
