// Scenario tools only. No annualisation of gas readings or commercial calculations.
;(() => {
  'use strict'
  const fa = new Intl.NumberFormat('fa-IR', {maximumFractionDigits: 6}).format
  const digits = s => String(s).trim()
    .replace(/[۰-۹]/g, digit => digit.charCodeAt(0) - 1776)
    .replace(/[٠-٩]/g, digit => digit.charCodeAt(0) - 1632)

  // Reject incomplete or malformed values instead of silently treating them as zero.
  // At most 3 decimal places in the sample data. Bounds are for the UI, not permits.
  function number(input) {
    const text = digits(input).replace(/٫/g, '.').replace(/٬/g, ',')
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,3})?$/.test(text)) return NaN
    const value = Number(text.replace(/,/g, ''))
    return value <= 1e9 ? value : NaN
  }

  // All records refer to the same evaluation period. The baseline is provided
  // externally after any weather adjustment. Unknown conditions block the record.
  function gasPeriod(rows, {days, season, unit}) {
    const duration = number(days)
    const ids = rows.map(r => digits(r.id).replace(/^0+(?=\d)/, ''))
    const results = rows.map((r, i) => {
      if (unit !== 'm3') return {error:'واحد حجم نامعتبر'}
      if (!['peak','offpeak'].includes(season)) return {error:'نوع دوره نامشخص'}
      if (!Number.isInteger(duration) || duration < 1) return {error:'طول دوره نامعتبر'}
      if (!/^[1-9]\d*$/.test(ids[i])) return {error:'شناسه نامعتبر'}
      if (ids.indexOf(ids[i]) !== ids.lastIndexOf(ids[i])) return {error:'اشتراک تکراری'}
      if (number(r.days) !== duration) return {error:'دوره‌ها هم‌اندازه نیستند'}
      if (r.adjusted !== 'yes') return {error:'نیاز به تعدیل مبنا'}
      const base = number(r.base), actual = number(r.actual)
      if (!Number.isFinite(base)) return {error:'مبنای نامعتبر یا ناقص'}
      if (!Number.isFinite(actual)) return {error:'مصرف نامعتبر یا ناقص'}
      return {delta:Math.round((base - actual) * 1000) / 1000}
    })
    const valid = results.filter(r => !r.error)
    const sum = sign => Math.round(1000 * valid.reduce((s, r) => s + Math.max(0, r.delta * sign), 0)) / 1000
    return {results, count:valid.length, season,
      decrease:valid.length ? sum(1) : null, increase:valid.length ? sum(-1) : null}
  }

  // Model a single common interval. Do not mix metered and estimated energy.
  function powerPeriod(rows, {hours, mode, unit}) {
    const duration = number(hours)
    const results = rows.map(r => {
      if (!r.include) return {excluded:true}
      if (unit !== 'kW') return {error:'واحد ظرفیت نامعتبر'}
      if (!Number.isInteger(duration) || duration < 1 || duration > 8784)
        return {error:'دوره از ۱ تا ۸٬۷۸۴ ساعت'}
      const capacity = number(r.capacity)
      if (!(capacity > 0)) return {error:'ظرفیت باید مثبت باشد'}
      if (mode === 'meter') {
        const reading = number(r.reading)
        if (number(r.hours) !== duration || r.energyUnit !== 'kWh')
          return {error:'دوره یا واحد نامعتبر'}
        if (!Number.isFinite(reading)) return {error:'قرائت ناقص یا نامعتبر'}
        return {capacity, energy:reading}
      }
      if (mode !== 'factor') return {error:'روش نامشخص'}
      const factor = number(r.factor)
      if (!(factor >= 0 && factor <= 100)) return {error:'ضریب بین ۰ تا ۱۰۰ درصد'}
      return {capacity, energy:capacity * factor * duration / 100}
    })
    const chosen = results.filter(r => !r.excluded)
    // Withhold totals for incomplete selections, rather than showing partial sums.
    const ready = chosen.length > 0 && chosen.every(r => !r.error)
    const sum = key => ready ? chosen.reduce((s, r) => s + r[key], 0) : null
    return {results, count:chosen.length, capacity:sum('capacity'), energy:sum('energy')}
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {number, gasPeriod, powerPeriod}
    return
  }

  const css = `
    .model-tool{--tone:#77eac4;--pale:#c1d6e3;container-type:inline-size;direction:rtl;color:#f7fbff;font:16px/1.65 Vazirmatn,sans-serif}
    .model-power{--tone:#80dfff}
    .model-tool h3{color:var(--tone);font-size:1.4em;line-height:1.5;margin:.15em 0}
    .model-tool p{font-size:.91em;color:var(--pale);margin:.35em 0}
    .model-tool .model-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.5em}
    .model-tool .model-head button{width:auto;font:inherit;font-size:.9em;color:var(--tone);border:1px solid #ffffff54;border-radius:.45em;padding:.32em .8em}
    .model-setup,.model-stats{display:flex;align-items:center;gap:1.25em;background:#ffffff0d;border-radius:.65em;padding:.8em 1em;margin:.9em 0}
    .model-tool [hidden]{display:none!important}
    .model-setup label{display:flex;align-items:center;gap:.6em}
    .model-tool label{font-size:.9em;font-weight:500;min-width:0;color:var(--pale)}
    .model-tool input[type=text],.model-tool select{
      width:100%;max-width:100%;font:500 16px/1.65 Vazirmatn,sans-serif;background:#0c253a;color:white;
      border:1px solid #527085;border-radius:.38em;padding:.32em;text-align:center;min-height:2.55em;min-width:0
    }
    .model-tool input[type=text]{direction:ltr}
    .model-tool input[type=checkbox]{accent-color:var(--tone);width:1.15em;height:1.15em;margin:0;vertical-align:middle}
    .model-tool .model-setup input{width:6em}
    .model-tool .model-setup select{width:auto}
    .model-tool :is(input,select):focus-visible{outline:2px solid var(--tone);outline-offset:2px}
    .model-tool .model-row{display:grid;grid-template-columns:.85fr .85fr .9fr .9fr 1.25fr 1.35fr;align-items:end;gap:.7em;padding:.65em 0;border-bottom:1px solid #ffffff24}
    .model-power .model-row{grid-template-columns:1fr 1.25fr 1.25fr 1.5fr}
    .model-tool .model-row label>span{display:block;margin-bottom:.15em}
    .model-tool .model-row:not(:first-child) label>span{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
    .model-tool .model-toggle{font:inherit;cursor:pointer;color:white;display:flex;align-items:center;gap:.4em;min-height:2.55em}
    .model-tool .model-row [data-status]{min-height:2.55em;display:flex;align-items:center;justify-content:center;text-align:center;color:var(--tone);font-size:.97em;font-weight:700;background:transparent;overflow-wrap:anywhere}
    .model-tool .model-row .model-warn{color:#ffbf89}
    .model-tool .model-stats{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:.5em}
    .model-stats b{display:block;color:var(--tone);font-size:1.55em;line-height:1.4;overflow-wrap:anywhere}
    .model-stats span{font-size:.88em}
    .model-tool .model-bars{display:flex;gap:.25em;height:.65em;border-radius:.28em;overflow:hidden}
    .model-bars i{background:var(--tone);border-radius:.25em}
    .model-bars i:nth-child(2){background:#87a5ff}
    .model-bars i:nth-child(3){background:#60d7ac}
    .model-toggle:has(input:checked){color:var(--tone)}
    .model-row:nth-child(2) .model-toggle:has(input:checked){color:#a7bdff}
    .model-row:nth-child(3) .model-toggle:has(input:checked){color:#60d7ac}
    @container (width < 735px){
      .model-tool .model-row{grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;padding:1em 0;gap:.5em}
      .model-tool .model-row:not(:first-child) label>span{position:static;clip-path:none;width:auto;height:auto;overflow:visible}
      .model-setup{display:grid;gap:.65em}
      .model-setup label{justify-content:space-between;flex-wrap:wrap}
      .model-tool .model-stats{grid-template-columns:1fr;text-align:right}
      .model-stats span{display:flex;justify-content:space-between;align-items:center;gap:.55em}
      .model-stats b{font-size:1.2em}
      .model-tool h3{font-size:1.15em}
    }
    @container (width < 320px){
      .model-tool .model-row{grid-template-columns:1fr}
      .model-stats span{display:block}
    }
  `
  const field = (label, key, value) => `<label><span>${label}</span>
    <input type="text" inputmode="decimal" autocomplete="off" maxlength="18" data-key="${key}" value="${fa(value)}"></label>`
  const choice = (label, key, options) => `<label><span>${label}</span><select data-key="${key}">
    ${options.map(([id, text]) => `<option value="${id}">${text}</option>`).join('')}</select></label>`
  const stat = (label, value) => `<span>${label}<b>${value == null ? '—' : fa(value)}</b></span>`
  const values = node => Object.fromEntries(Array.from(node.querySelectorAll('[data-key]'),
    e => [e.dataset.key, e.type === 'checkbox' ? e.checked : e.value]))
  const gasRows = () => [[240,205],[180,180],[150,161]].map(([base,actual],i) => `
    <div class="model-row" role="group" aria-label="پرونده ${fa(i+1)}">
      ${field('شناسه فرضی','id',101+i)}
      ${field('روزهای قرائت','days',30)}
      ${field('مبنای تعدیل‌شده','base',base)}
      ${field('مصرف دوره','actual',actual)}
      ${choice('تعدیل دمایی','adjusted',[['yes','اعمال شده'],['no','نیاز به بررسی']])}
      <div data-status></div>
    </div>`).join('')
  const powerRows = () => [[20,18,2600],[50,20,7150],[80,17,9820]].map(([capacity,factor,reading],i) => `
    <div class="model-row" role="group" aria-label="نیروگاه ${fa(i+1)}">
      <label class="model-toggle"><input type="checkbox" checked data-key="include">نیروگاه ${fa(i+1)}</label>
      ${field('ظرفیت نامی (کیلووات)','capacity',capacity)}
      ${field('ضریب ظرفیت (درصد)','factor',factor)}
      ${field('انرژی دوره (کیلووات‌ساعت)','reading',reading)}
      <div data-status></div>
    </div>`).join('')

  function renderModel(kind, element) {
    const gas = kind === 'gas'
    element.innerHTML = `<style>${css}</style>
      <div class="model-tool model-${gas?'gas':'power'}" lang="fa">
        <div class="model-head">
          <h3>${gas?'برآورد سناریوی فرضی کاهش مصرف':'مدیریت سبد فرضی نیروگاه‌ها'}</h3>
          <button type="button" data-model-reset>بازنشانی نمونه</button>
        </div>
        <p>${gas?'برای یک دوره مشترک، مصرف هر اشتراک را از مبنای تعدیل‌شده همان اشتراک کم می‌کنیم. همه حجم‌ها بر حسب مترمکعب‌اند.':
          'سناریوی فرضی برای یک بازه مشترک. با انتخاب نیروگاه‌ها، ظرفیت و تولید سبد را مقایسه کنید. این داده‌ها پیش‌بینی عملکرد سپهر نیستند.'}</p>
        <div class="model-setup">${gas?
          choice('دوره ارزیابی','season',[['peak','اوج مصرف'],['offpeak','غیر اوج مصرف']])+field('طول دوره مبنا (روز)','days',30):
          choice('روش محاسبه','mode',[['factor','برآورد مهندسی'],['meter','قرائت فرضی کنتور']])+field('ساعت‌های دوره','hours',720)}
        </div>
        <div class="model-rows">${gas?gasRows():powerRows()}</div>
        <div class="model-stats" role="status"></div>
        <div class="model-note"></div>
      </div>`
    const root = element.querySelector('.model-tool')
    const rows = [...root.querySelectorAll('.model-row')]
    const setup = root.querySelector('.model-setup')
    const stats = root.querySelector('.model-stats')
    const note = root.querySelector('.model-note')
    const status = (i, text, warn) => {
      const cell = rows[i].querySelector('[data-status]')
      cell.textContent = text
      cell.classList.toggle('model-warn', Boolean(warn))
    }

    function updateGas() {
      const {results, count, decrease, increase, season} = gasPeriod(rows.map(values), {...values(setup), unit:'m3'})
      results.forEach(({error,delta},i) => status(i, error ||
        (delta === 0 ? 'بدون تغییر' : fa(Math.abs(delta))+(delta > 0 ? ' کاهش' : ' افزایش')), error || delta < 0))
      stats.innerHTML = stat('پرونده قابل مقایسه',count)+stat('مجموع کاهش (مترمکعب)',decrease)+stat('مجموع افزایش (مترمکعب)',increase)
      note.innerHTML = `<p>داده‌ها را برای دوره ${season==='peak'?'اوج':'غیر اوج'} مصرف وارد کنید. پرونده‌های ناقص، تکراری یا با طول دوره متفاوت در جمع وارد نمی‌شوند. افزایش و کاهش جدا گزارش می‌شوند.</p>
        <p>مبنای تعدیل‌شده را باید از روش معتبر قرارداد به دست آورد. تأیید صرفه‌جویی، صدور گواهی و تعیین مشوق به بررسی مرجع ذی‌صلاح و قرارداد نیاز دارد.</p>`
    }
    function updatePower() {
      const config = values(setup)
      const meter = config.mode === 'meter'
      setup.querySelector('[data-key=hours]').closest('label').hidden = meter
      // The sample meter register covers a fixed common 720-hour interval.
      if (meter) config.hours = 720
      const records = rows.map(row => {
        const r = values(row)
        for (const input of row.querySelectorAll('input[type=text]')) {
          const key = input.dataset.key
          const hidden = meter ? key === 'factor' : key === 'reading'
          input.closest('label').hidden = hidden
          input.disabled = hidden || !r.include
        }
        return {...r, hours:720, energyUnit:'kWh'}
      })
      const {results, count, capacity, energy} = powerPeriod(records, {...config, unit:'kW'})
      results.forEach(({error, excluded, energy},i) => status(i, error ||
        (excluded ? 'خارج از سبد' : fa(energy)+' کیلووات‌ساعت'), error))
      stats.innerHTML = stat('نیروگاه منتخب',count)+stat('ظرفیت نامی (کیلووات)',capacity)+
        stat((meter?'قرائت':'برآورد')+' کل (کیلووات‌ساعت)',energy)
      note.innerHTML = (capacity ? `<div class="model-bars" aria-hidden="true">${results.map(({capacity:kw}) =>
          `<i style="flex:${kw||0}" ${kw?'':'hidden'}></i>`).join('')}</div><p>سهم از ظرفیت نامی سبد &nbsp; ${results.map((r,i) =>
            r.capacity ? `نیروگاه ${fa(i+1)}، ${fa(Math.round(r.capacity / capacity * 1000)/10)}٪` : '').filter(Boolean).join(' &nbsp; · &nbsp; ')}</p>` :
            `<p>${count?'برای محاسبه کل سبد، ورودی‌های مشخص‌شده را اصلاح کنید.':'دست‌کم یک نیروگاه انتخاب کنید.'}</p>`)+
        `<p>${meter?'انرژی هر کنتور در همان دوره فرضی ۷۲۰ ساعته فقط یک بار در جمع منظور می‌شود.':
          'برای هر نیروگاه، ظرفیت نامی را در ضریب ظرفیت به صورت اعشاری و ساعت‌های دوره ضرب می‌کنیم. ضریب واقعی به اقلیم، تجهیزات و دوره بستگی دارد.'}</p>
        <p>پذیرش نیروگاه، حجم مجاز عرضه، معامله و تسویه هر یک به مجوزها و تأیید اطلاعات در بازار نیاز دارند.</p>`
    }
    const update = gas ? updateGas : updatePower
    root.addEventListener('input', update)
    root.querySelector('[data-model-reset]').onclick = () => {
      renderModel(kind, element)
      element.querySelector('[data-model-reset]').focus()
    }
    update()
  }
  window.renderModel = renderModel
})()
