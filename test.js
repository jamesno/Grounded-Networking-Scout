// Public export checks. The private source files are intentionally absent.
const assert = require('node:assert/strict')
const fs = require('node:fs')
function snapshot(file) {
  const raw = fs.readFileSync(file, 'utf8')
  assert.doesNotMatch(raw, /[\w.+-]+@[\w.-]+\.[a-z]+|\bGPA\b|\d{3}[-. ]\d{3}[-. ]\d{4}/i)
  return JSON.parse(raw.slice(raw.indexOf('=')+1).trim().replace(/;$/, ''))
}
const {picks} = snapshot('plan-data.js')
const baseline = snapshot('before-data.js')
assert.equal(baseline.picks.length, 5)
assert.equal(picks.length, 6)
assert.equal(new Set(picks.map(p=>p.event)).size, 5)
const ids = new Map()
for (const p of [...baseline.picks,...picks]) assert(!p.who?.name)
for (const p of picks) {
  assert(p.checks.length && p.checks.every(c=>c.ok))
  assert(p.evidence.length && p.who.title)
  for(const e of p.evidence){
    assert(e.quote && e.theySaid && e.line && e.file && e.evidence)
    const source = [e.file,e.line,e.quote]
    if(ids.has(e.evidence)) assert.deepEqual(ids.get(e.evidence),source)
    ids.set(e.evidence,source)
  }
}
function valid(p) {
  const claim = p.opener.split('. ')[0].replace(/^I /,'').toLowerCase()
  const proof = p.evidence.map(e=>e.quote).join(' ')
  const numbers = s=>s.match(/\d+(?:[.,]\d+)*%?/g)||[]
  return p.opener.endsWith('?') && proof.toLowerCase().includes(claim)
    && numbers(p.opener).every(n=>numbers(proof).includes(n))
    && p.evidence.every(e=>JSON.stringify(ids.get(e.evidence))===JSON.stringify([e.file,e.line,e.quote]))
    && picks.some(saved=>saved.event===p.event && saved.name===p.name &&
      saved.evidence.some(e=>e.theySaid===p.evidence[0].theySaid))
}
assert(picks.every(valid))
for(const mutate of [
  p=>p.evidence[0].quote+=' with invented results',
  p=>p.evidence[0].evidence='wrong-source',
  p=>p.evidence[0].theySaid=picks[1].evidence[0].theySaid,
  p=>p.opener=p.opener.replace('?', ' by 35%?'),
  p=>p.event='unknown-event'
]){
  const copy=structuredClone(picks[0])
  mutate(copy)
  assert(!valid(copy))
}
console.log('Six published picks passed. Five altered copies rejected.')
