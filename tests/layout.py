"""Verify 22 slides, then regenerate presentation.pdf. Set DECK_PASSWORD and optional SHOTS."""
import os
from pathlib import Path
import sys
from urllib.parse import urldefrag

from playwright.sync_api import sync_playwright

password = os.environ['DECK_PASSWORD']
url = urldefrag(sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8182/').url
shots = Path(os.environ['SHOTS']) if os.getenv('SHOTS') else None
if shots:
    shots.mkdir(parents=True, exist_ok=True)

viewports = [(1920, 1080), (1366, 768), (1280, 720), (1440, 864), (844, 390),
             (390, 844), (320, 640), (768, 1024), (1024, 768)]
size = 22

# Measure the five major regions in normal screen layout. Graphic layers, device
# mockups and SVG labels inside a region may legitimately overlap one another.
measure = """size => {
    const issues = []
    const desktop = innerWidth > innerHeight
    const footer = document.querySelector('footer').getBoundingClientRect()
    const selectors = ['header', 'h1', '.lead', '.body', '.source']
    const round = Math.round
    function inspect(slide, state) {
        const fail = (...why) => issues.push([slide.id, state, ...why])
        const box = slide.getBoundingClientRect()
        if (!box.width || !box.height) return fail('slide hidden')
        if (slide.scrollWidth > slide.clientWidth + 1 || slide.scrollHeight > slide.clientHeight + 1)
            fail('slide overflow', slide.scrollWidth - slide.clientWidth, slide.scrollHeight - slide.clientHeight)
        if (box.left < -1 || box.right > innerWidth + 1 || document.documentElement.scrollWidth > innerWidth + 1)
            fail('horizontal viewport overflow')
        if (desktop) {
            if (Math.abs(box.height - box.width * 9 / 16) > 1)
                fail('aspect ratio', round(box.width), round(box.height))
            if (box.top < -1 || box.bottom > (footer.height ? footer.top : innerHeight) + 1)
                fail('outside stage', round(box.top), round(box.bottom), round(footer.top))
        }
        const regions = []
        for (const name of selectors) {
            const node = slide.querySelector(':scope > ' + name)
            if (!node) continue
            const r = node.getBoundingClientRect()
            if (!r.width || !r.height) continue
            if (r.left < box.left - 1 || r.right > box.right + 1 ||
                r.top < box.top - 1 || r.bottom > box.bottom + 1)
                fail('outside slide', name)
            // The body may contain deliberately oversized decorative layers.
            if (name !== '.body' && (node.scrollWidth > node.clientWidth + 1 ||
                                      node.scrollHeight > node.clientHeight + 1))
                fail('region overflow', name, node.scrollWidth-node.clientWidth, node.scrollHeight-node.clientHeight)
            for (const [previous, other] of regions) {
                const dx = Math.min(r.right, other.right) - Math.max(r.left, other.left)
                const dy = Math.min(r.bottom, other.bottom) - Math.max(r.top, other.top)
                if (dx > 1 && dy > 1) fail('overlap', previous, name, round(dx), round(dy))
            }
            regions.push([name, r])
        }
        if (slide.dataset.slide === 'nww') {
            if (innerWidth === 768 && innerHeight === 1024 && box.bottom > footer.top + 1)
                fail('portrait tablet requires scrolling')
            for (const piece of slide.querySelectorAll('.waterMarks, .waterStage, .waterStats, .waterLinks')) {
                const r = piece.getBoundingClientRect()
                if (r.left < box.left - 1 || r.right > box.right + 1 || piece.scrollWidth > piece.clientWidth + 1)
                    fail('water slide overflow', piece.className)
            }
        }
        if (slide.dataset.slide === 'brands' && !desktop) {
            for (const voice of slide.querySelectorAll('.voice, .signature button')) {
                const v = voice.getBoundingClientRect()
                if (v.left < box.left || v.right > box.right || voice.scrollWidth > voice.clientWidth + 1)
                    fail('narrow screen overflow', voice.textContent.trim().slice(0,40))
            }
            if (innerWidth === 768 && innerHeight === 1024 && box.bottom > footer.top + 1)
                fail('portrait tablet requires scrolling')
        }
        if (slide.dataset.slide === 'brands' && desktop) {
            for (const voice of slide.querySelectorAll('.voice')) {
                const ref = voice.querySelector('use').getAttribute('href')
                const art = slide.querySelector(ref).getBoundingClientRect()
                const copy = voice.getBoundingClientRect()
                if (Math.abs((copy.top + copy.bottom - art.top - art.bottom) / 2) > box.height * .03)
                    fail('role and illustration misaligned', ref)
                if (copy.left < art.right && copy.right > art.left)
                    fail('role overlaps illustration', ref)
                for (const line of voice.querySelectorAll('h2, p')) {
                    const lines = line.offsetHeight / parseFloat(getComputedStyle(line).lineHeight)
                    if (Math.round(lines) !== (line.localName === 'h2' ? 1 : 2))
                        fail('unexpected wrapping', ref, line.localName, lines)
                }
            }
        }
        if (slide.dataset.slide === 'group' && slide.querySelector('.geometry').getBoundingClientRect().height) {
            const tier = slide.querySelector('.orgShape').getBoundingClientRect()
            for (const cell of slide.querySelectorAll('.firms span')) {
                const r = cell.getBoundingClientRect()
                if (r.height && (r.bottom > tier.top + tier.height*328/364 + 1 ||
                                 r.top < tier.top + tier.height*213/364 - 1))
                    fail('company outside base', cell.textContent)
            }
        }
    }
    for (let n=1; n<=size; n++) {
        go(n)
        const slide = document.getElementById('s' + n)
        inspect(slide, 'default')
        for (const type of ['tab', 'sector']) {
            const buttons = [...slide.querySelectorAll('[data-' + type + ']')]
            const original = buttons.find(b=>b.getAttribute('aria-pressed')==='true') || buttons[0]
            for (const button of buttons) {
                button.click()
                inspect(slide, type + '-' + button.dataset[type])
            }
            original?.click()
        }
    }
    return issues
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    response = page.goto(url + '#1', timeout=60000)
    assert response and response.ok
    page.wait_for_selector('#access-password')
    page.fill('#access-password', password)
    page.click('#access-submit')
    page.wait_for_selector('#access-gate', state='hidden', timeout=60000)
    page.wait_for_selector('#s1')
    assert page.locator('main section').count() == size
    page.evaluate("document.fonts.load('20px Vazirmatn')")
    page.evaluate('document.fonts.ready')
    page.wait_for_function('[...document.images].every(i=>i.complete)', timeout=60000)
    errors += page.evaluate('''()=>[...document.images].filter(i=>!i.naturalWidth)
                            .map(i=>'Image missing: '+i.alt+' '+i.src.slice(0,90))''')
    if not page.evaluate('document.dir==="rtl" && document.fonts.check("20px Vazirmatn")'):
        errors.append('RTL or Vazirmatn missing')

    for w, h in viewports:
        page.set_viewport_size(dict(width=w, height=h))
        issues = page.evaluate(measure, size)
        print(w, h, issues, flush=True)
        errors.extend([w, h, *issue] for issue in issues)
        if shots and w in (1920, 1366, 390):
            for n in range(1, size + 1):
                page.evaluate('n=>go(n)', n)
                options = {}
                if w == 390:
                    # In a stitched full-page capture only, place the fixed dock
                    # at the end of the document so it does not obscure the middle.
                    options = dict(full_page=True, style='body{position:relative;min-height:100vh}footer{position:absolute!important}')
                page.screenshot(path=shots / f'{w}-{n:02}.jpg', quality=87, animations='disabled', **options)

    # Keep the print proof available even when a geometry assertion needs attention.
    page.set_viewport_size(dict(width=1440, height=864))
    page.evaluate('go(1)')
    page.emulate_media(media='print')
    page.evaluate('document.fonts.ready')
    page.pdf(path='presentation.pdf', prefer_css_page_size=True, print_background=True)
    browser.close()
    assert not errors, errors
