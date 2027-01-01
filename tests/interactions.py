"""Run with DECK_PASSWORD set. Pass a live URL or a standalone HTML file as argv[1]."""
import os
from pathlib import Path
import sys
from urllib.parse import unquote, urldefrag, urlparse

from playwright.sync_api import sync_playwright

password = os.environ['DECK_PASSWORD']
url = urldefrag(sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8182/').url
offline = urlparse(url).scheme in ('', 'file')
size = 22
persian_digits = str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹')

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    t = b.new_page(viewport={'width': 1366, 'height': 768}, offline=offline)
    t.set_default_timeout(20000)
    errors = []
    t.on('pageerror', lambda e: errors.append(str(e)))
    t.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    if offline:
        # Serve only the standalone document on a secure test origin for Web Crypto.
        # Offline mode prevents missing assets from being fetched from the network.
        path = Path(unquote(urlparse(url).path))
        url = 'https://offline.invalid/deck.html'
        t.route(url, lambda route: route.fulfill(path=path, content_type='text/html; charset=utf-8'))
    response = t.goto(url + '#5', timeout=60000)
    assert response and response.ok
    print(response.status, t.title(), flush=True)
    t.wait_for_selector('#access-password')

    def locked():
        assert t.locator('#access-gate').is_visible()
        assert t.locator('main').is_hidden() and t.locator('main > *').count() == 0
        assert t.locator('footer').is_hidden()
        assert t.evaluate('location.hash') == '#5'

    def check(n):
        state = t.evaluate('''[current, location.hash, document.querySelector("progress").value,
                         document.querySelector("progress").max]''')
        assert state == [n, '#' + str(n), n, size], (n, state)
        assert t.locator(f'#s{n}').is_visible()
        assert t.locator('#num').text_content() == f'{n:02} / {size}'.translate(persian_digits)

    locked()
    t.fill('#access-password', 'invalid-test-password')
    t.click('#access-submit')
    t.wait_for_function("document.querySelector('#access-status').textContent.trim().length > 0")
    locked()
    t.fill('#access-password', password)
    t.click('#access-submit')
    t.wait_for_selector('#access-gate', state='hidden', timeout=60000)
    t.wait_for_selector('#s5.active[data-slide="nww"]')
    t.evaluate('document.fonts.ready')
    t.wait_for_function('[...document.images].every(i=>i.complete)', timeout=60000)
    assert t.locator('main section').count() == size
    assert t.locator('#toc nav [data-to]').count() == size
    assert t.evaluate('document.dir==="rtl" && document.fonts.check("20px Vazirmatn")')
    assert t.evaluate('[...document.images].every(i=>i.naturalWidth>0)')
    check(5)
    keys = t.locator('main > section').evaluate_all('nodes=>nodes.map(el=>el.dataset.slide)')
    assert keys[3:6] == ['fararoom', 'nww', 'transfer']
    numbers = {key: n for n, key in enumerate(keys, 1)}
    assert len(numbers) == size
    nww = t.locator('[data-slide="nww"]')
    assert nww.locator('h1').inner_text() == 'فناوری در مقیاس ملی، با چشم‌انداز جهانی'
    for route in ['fa/', 'en/capabilities/']:
        href = 'https://moeen-khalooei.github.io/nww-website/' + route
        assert nww.locator(f'a[href="{href}"]').count() >= 1, href
    assert nww.locator('[data-stage]').count() == 3
    assert nww.locator('.waterStats b').count() == 4
    for target in ['messages', 'groups', 'companies', 'rate', 'updated']:
        assert nww.locator(f'[data-water="{target}"]').inner_text().strip()
    if offline:
        assert 'ذخیره‌شده' in nww.locator('.waterStamp').inner_text()
    for i, marker in enumerate(['کلرسنجی', 'بازاعتبارسنجی', 'تأیید نشده است']):
        nww.locator('[data-stage]').nth(i).click()
        t.wait_for_selector('#guide[open] .waterDetail')
        assert marker in t.inner_text('#guide')
        t.wait_for_function("[...document.querySelectorAll('.waterDetail img')].every(i=>i.complete && i.naturalWidth)")
        t.keyboard.press('Escape')
        check(5)
    print('Gate, wrong password, correct password and direct link OK', flush=True)

    for key, n in [('Home', 1), ('Space', 2), ('ArrowLeft', 3), ('ArrowRight', 2),
                   ('ArrowUp', 1), ('ArrowDown', 2), ('PageDown', 3), ('PageUp', 2),
                   ('End', size), ('Home', 1)]:
        t.keyboard.press(key)
        check(n)
    initial_motion = t.get_attribute('#motion', 'aria-label')
    t.click('#motion')
    assert t.get_attribute('#motion', 'aria-label') != initial_motion
    t.click('#next')
    check(2)
    t.click('#prev')
    check(1)
    t.click('#menu')
    assert t.locator('#toc').is_visible()
    t.click('#close')
    assert t.locator('#toc').is_hidden()

    def menu(n):
        t.click('#menu')
        t.click(f'#toc nav [data-to="{n}"]')
        check(n)

    for n in range(1, size + 1):
        menu(n)
        number = f'{n:02}'.translate(persian_digits)
        label = t.locator(f'#toc nav [data-to="{n}"]').text_content()
        assert label.startswith(number) and t.locator(f'#s{n} h1').text_content() in label
        if n != 1:
            counter = t.locator(f'#s{n} header span').last.text_content()
            assert counter.replace('‌', '').split() == [number, 'از', str(size).translate(persian_digits)]
    for button in t.locator('main [data-to]').all():
        n = button.evaluate('x=>Number(x.closest("section").id.slice(1))')
        t.evaluate('n=>go(n)', n)
        target = int(button.get_attribute('data-to'))
        assert 1 <= target <= size
        button.click()
        check(target)
    market = t.locator('[data-slide="comparison"] .showcase')
    assert market.locator('a[href="https://app.rasmesh.com/"]').count() == 2
    brands = t.locator('[data-slide="brands"]')
    assert brands.locator('header span').first.text_content() == 'فلسفه مشترک دو برند'
    assert brands.locator('h1').inner_text() == '«ما» یعنی همه ما'
    assert brands.locator('.lead').text_content() == 'هر یک با نقشی متفاوت، در زنجیره ارزش انرژی'
    assert brands.locator('.source').text_content() == 'نقش‌های متفاوت، مسئولیت مشترک، ارزش‌آفرینی جمعی'
    assert 'NEXUS' not in brands.text_content()
    assert brands.locator('.collective .participant').count() == 6
    assert brands.locator('.voice').count() == 6
    for voice in brands.locator('.voice').all():
        assert voice.locator('h2').text_content().startswith('ما، ')
        assert voice.locator('p').text_content().startswith('با ')
        assert brands.locator(voice.locator('use').get_attribute('href')).count() == 1
    assert brands.locator('.signature img.mark').count() == 2
    for branch, product in [('warmth', 'gas'), ('electric', 'power')]:
        assert brands.locator(f'.{branch} button').get_attribute('data-to') == str(
            t.evaluate('key=>order.get(key)', product))
    print('Keyboard, menu and all slide links OK', flush=True)

    group = numbers['group']
    ecosystem = numbers['ecosystem']
    gas = numbers['gas']
    power = numbers['power']
    gas_model = numbers['measurement']
    power_model = numbers['portfolio']
    t.evaluate('n=>go(n)', group)
    for i in range(5):
        sector = f'#s{group} [data-sector="{i}"]'
        t.click(sector)
        assert t.inner_text('#sectorInfo b') == t.get_attribute(sector, 'aria-label')
        assert t.locator(f'#s{group} .firms.selected').count() == 1
        assert t.inner_text(f'#s{group} .firms.selected b') == t.inner_text('#sectorInfo b')
    for i in range(2):
        t.evaluate('n=>go(n)', numbers['services'])
        t.locator('[data-slide="services"] .streams button').nth(i).click()
        check(power)
        assert t.locator(f'#s{power} .panel').nth(i).is_visible()
    for n in (gas, power):
        t.evaluate('n=>go(n)', n)
        count = t.locator(f'#s{n} [data-tab]').count()
        assert count >= 2 and count == t.locator(f'#s{n} .panel').count()
        for i in [*range(1, count), 0]:
            t.click(f'#s{n} [data-tab="{i}"]')
            assert t.locator(f'#s{n} .panel').nth(i).is_visible()
            assert t.locator(f'#s{n} .panel:visible').count() == 1
    print('Sectors, customer routes and product panels OK', flush=True)

    def open_model(n, kind):
        t.evaluate('n=>go(n)', n)
        t.click(f'#s{n} [data-model="{kind}"]')
        assert t.locator(f'#guide .model-{kind}').is_visible()
        check(n)

    def stats():
        return t.locator('#guide .model-stats b').all_text_contents()

    def field(key, i=0):
        return t.locator(f'#guide .model-row [data-key="{key}"]').nth(i)

    def dismiss(n):
        t.click('#dismiss')
        assert t.locator('#guide').is_hidden()
        check(n)

    open_model(gas_model, 'gas')
    assert stats() == ['۳', '۳۵', '۱۱']
    field('actual').fill('۲۳۵')
    assert stats() == ['۳', '۵', '۱۱']
    field('actual').press('Home')
    check(gas_model)
    field('id').fill('۱۰۲')
    assert stats() == ['۱', '۰', '۱۱']
    field('adjusted', 2).select_option('no')
    assert stats() == ['۰', '—', '—']
    t.click('#guide [data-model-reset]')
    field('base').fill('')
    assert stats() == ['۲', '۰', '۱۱']
    t.click('#guide [data-model-reset]')
    assert stats() == ['۳', '۳۵', '۱۱']
    dismiss(gas_model)

    open_model(power_model, 'power')
    assert stats() == ['۳', '۱۵۰', '۱۹٬۵۸۴']
    field('include').uncheck()
    assert stats() == ['۲', '۱۳۰', '۱۶٬۹۹۲']
    t.select_option('#guide [data-key=mode]', 'meter')
    assert stats() == ['۲', '۱۳۰', '۱۶٬۹۷۰']
    field('reading', 1).fill('۱۰۰۰')
    assert stats() == ['۲', '۱۳۰', '۱۰٬۸۲۰']
    t.click('#guide [data-model-reset]')
    field('factor').fill('101')
    assert stats() == ['۳', '—', '—']
    t.click('#guide [data-model-reset]')
    assert stats() == ['۳', '۱۵۰', '۱۹٬۵۸۴']
    dismiss(power_model)

    t.click('#mode')
    assert t.locator('main section:visible').count() == size
    t.click('#mode')
    check(power_model)
    t.click('#full')
    t.wait_for_function('!!document.fullscreenElement')
    t.click('#full')
    t.wait_for_function('!document.fullscreenElement')
    t.evaluate('window.print=()=>window.printCalled=true')
    t.click('#print')
    assert t.evaluate('window.printCalled')
    print('Models, scrolling, fullscreen and print control OK', flush=True)

    t.set_viewport_size({'width': 390, 'height': 844})
    menu(group)
    t.click(f'#s{group} [data-sector="1"]')
    t.click(f'#s{group} [data-to="{ecosystem}"]')
    check(ecosystem)
    for n in (gas, power):
        if n == power:
            menu(ecosystem)
        t.click(f'#s{ecosystem} [data-to="{n}"]')
        check(n)
        t.click(f'#s{n} [data-tab="1"]')
        assert t.locator(f'#s{n} .panel').nth(1).is_visible()
    for n, kind in [(gas_model, 'gas'), (power_model, 'power')]:
        open_model(n, kind)
        assert t.evaluate('document.querySelector("#guide").scrollWidth <= document.querySelector("#guide").clientWidth + 1')
        dismiss(n)
    t.click('#mode')
    assert t.locator('main section:visible').count() == size
    bad_links = t.evaluate('''offline=>[...document.querySelectorAll("a[href]")].filter(a=>{
        const ref=a.getAttribute("href")
        if (!ref || a.href.includes("undefined")) return true
        if (ref.startsWith("#")) return !document.getElementById(ref.slice(1))
        return !["https:",location.protocol].includes(a.protocol) && !(offline && a.protocol==="file:")
    }).map(a=>a.getAttribute("href"))''', offline)
    assert not bad_links, bad_links
    assert not errors, errors
    print('Mobile controls, link formats and console OK', flush=True)
    b.close()
