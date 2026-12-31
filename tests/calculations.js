// Run with node tests/calculations.js. No browser, DOM or external package is used.
'use strict'
const assert = require('node:assert/strict')
const {number, gasPeriod, powerPeriod} = require('../economics.js')

assert.equal(number('۱٬۲۰۰٫۵'), 1200.5)
assert.equal(number('١٢.٥'), 12.5)
assert.ok(['', null, undefined, -1, '۱۲,۳۴', '۳۵ تومان', '۳۵ ریال', 'NaN', 'Infinity', '1e5', '0.0001']
  .every(x => Number.isNaN(number(x))))

const gas = {season:'peak', days:30, unit:'m3'}
const home = {id:101, base:240, actual:205, adjusted:'yes', days:30}
const homes = [home, {...home, id:102, base:180, actual:180}, {...home, id:103, base:150, actual:161}]
const trial = gasPeriod(homes, gas)
assert.deepEqual(trial, {results:[{delta:35},{delta:0},{delta:-11}], count:3,
  season:'peak', decrease:35, increase:11})
// No offsetting across subscriptions, no annualisation or conversion to certificates.
assert.deepEqual(gasPeriod(homes,{...gas,season:'offpeak'}), {...trial,season:'offpeak'})
assert.equal(gasPeriod([{...home,actual:'۲۳۹٫۹'}],gas).decrease,0.1)
assert.equal(gasPeriod([{...home,actual:241}],gas).decrease,0)
assert.equal(gasPeriod([{...home,base:0,actual:0}],gas).increase,0)
for (const bad of [{days:31},{adjusted:'no'},{base:''},{base:null},{actual:-20},{actual:''},{id:'b'}]) {
  const result = gasPeriod([{...home,...bad}],gas)
  assert.ok(result.results[0].error)
  assert.equal(result.count,0)
  assert.equal(result.decrease,null)
  assert.equal(result.increase,null)
}
for (const invalid of [{unit:'kWh'},{unit:'litre'},{days:0},{season:''}]) {
  assert.equal(gasPeriod(homes,{...gas,...invalid}).count,0)
}
// Do not silently retain either duplicated record, including after digit normalization.
const duplicate = gasPeriod([...homes,{...home, id:'۰۱۰۱'}],gas)
assert.equal(duplicate.count,2)
assert.equal(duplicate.decrease,0)
assert.equal(duplicate.increase,11)
// Currency, prices and proposed validation or bonus rates are outside the tool.
for (const currency of ['تومان', 'ریال', null]) {
  const monetary = {currency, value:5000, acceptance:90, reward:900, confirmed:12}
  assert.deepEqual(gasPeriod(homes.map(r=>({...r,...monetary})),{...gas,...monetary}),trial)
}
console.log('Gas: reduction, equality, increase, missing baseline, period, temperature, duplicates, units, peak classes and commercial exclusions passed.')

const power = {hours:720, mode:'factor', unit:'kW'}
const plant = {capacity:20, factor:18, include:true, hours:720, reading:2600, energyUnit:'kWh'}
const plants = [plant, {...plant, capacity:50, factor:20, reading:7150},
  {...plant, capacity:80, factor:17, reading:9820}]
const mixed = powerPeriod(plants, power)
assert.equal(mixed.count,3)
assert.equal(mixed.capacity,150)
// Full-load hours equivalent, computed independently by hand for each plant.
assert.deepEqual(mixed.results.map(r=>r.energy),[2592,7200,9792])
assert.equal(mixed.energy,19584)
const reference = powerPeriod(Array.from({length:40},()=>({...plant,factor:20})), {...power,hours:8760})
assert.equal(reference.capacity,800)
assert.equal(reference.energy,1401600)
const selected = powerPeriod([{...plant,include:false}, ...plants.slice(1)],power)
assert.equal(selected.capacity,130)
assert.equal(selected.count,2)
assert.equal(selected.energy,16992)
assert.equal(powerPeriod([{...plant,include:false}],power).energy,null)
assert.equal(powerPeriod([{...plant,factor:0}],power).energy,0)
assert.equal(powerPeriod([{...plant,factor:100}],{...power,hours:8784}).energy,175680)
assert.equal(powerPeriod([{...plant,capacity:'۵٫۵',factor:'۱۲٫۵'}],power).energy,495)
const meter = {...power,mode:'meter'}
assert.equal(powerPeriod(plants,meter).energy,19570)
assert.equal(powerPeriod(plants.map(p=>({...p,factor:0})),meter).energy,19570)
for (const invalid of [{hours:0},{hours:8760.5},{unit:'MW'},{mode:'unknown'}])
  assert.equal(powerPeriod(plants,{...power,...invalid}).energy,null)
for (const bad of [{factor:-1},{factor:100.1},{factor:''},{capacity:0},{capacity:'NaN'}])
  assert.equal(powerPeriod([...plants, {...plant,...bad}],power).energy,null)
for (const bad of [{hours:719},{energyUnit:'MWh'},{reading:null},{reading:-5}])
  assert.equal(powerPeriod([...plants, {...plant,...bad}],meter).energy,null)
assert.deepEqual(Object.keys(mixed).sort(),['capacity','count','energy','results'])
console.log('Power: selection, heterogeneous factors, units, common period, metering and missing-data checks passed. Reference: 800 kW and 1,401,600 kWh.')
