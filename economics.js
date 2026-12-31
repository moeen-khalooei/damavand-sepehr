// Inputs in m³, kW, tomans and percentages. Do not round intermediate money values.
function gasModel({invited, share, consumption, reduction, acceptance, acquisition, operations, reward, value}, exactCount) {
 const count = exactCount ?? Math.round(invited * share / 100)
 const perHome = consumption * reduction / 100
 const monthly = count * perHome
 const annual = monthly * 12
 const accepted = annual * acceptance / 100
 const base = count * (acquisition + operations)
 const incentives = reward * accepted
 const cost = base + incentives
 const benefit = value * accepted
 const net = benefit - cost
 const margin = value - reward
 return {count, perHome, monthly, annual, accepted, base, incentives, cost, benefit, net,
   roi:cost ? net * 100 / cost : null,
   // Minimum approved annual volume for the same cohort to cover all costs.
   threshold:!count ? null : !base ? 0 : margin>0 ? base / margin : Infinity,
   price:accepted ? cost / accepted : null}
}
function solarModel({plants,capacity,factor}) {
 const total=plants*capacity
 return {total,annual:total*8760*factor/100}
}
