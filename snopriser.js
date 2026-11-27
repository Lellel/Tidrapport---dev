// 💰 Snöpriser (Listor/Projekt/Avräkning UE, Daniel 2026-11-19) – samma ruta på tre ställen:
//  • 💰 Ekonomi: standardpriset per område × typ, pris in (vi betalar UE) och pris ut (kunden betalar)
//  • UE-kortet: eget pris in + jour (klumpsumma) – tomt = standardpriset gäller
//  • Kundkortet: eget pris ut – tomt = standardpriset gäller
// Kräver sno.js (snoApi). Servern: getSnowPrices / saveSnowPrices i Kod.gs.
(function () {
  let prices = null, types = [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => v === '' || v == null ? '' : Number(v).toLocaleString('sv-SE');

  async function load(force) {
    if (prices && !force) return prices;
    const res = await snoApi({ action: 'getSnowPrices' });
    if (res.status !== 'success') throw new Error(res.message || 'Kunde inte hämta priserna.');
    prices = res.prices; types = res.types;
    return prices;
  }

  function input(typ, f, value, placeholder) {
    return `<input class="sp-in" type="number" inputmode="decimal" step="any" min="0" data-typ="${esc(typ)}" data-f="${f}" value="${esc(value)}" placeholder="${esc(placeholder || '')}">`;
  }

  // Standard per område: en tabell per område med In och Ut
  function standardHtml() {
    if (!prices) return '<div class="sp-hint">Hämtar priser…</div>';
    const areas = Object.keys(prices.standard).sort((a, b) => a.localeCompare(b, 'sv'));
    return areas.map(a => {
      const own = prices.standard[a] || {};
      return `<div class="sp-box" data-level="standard" data-ref="${esc(a)}"><b>📍 ${esc(a)}</b>
        <table class="sp-t"><tr><th></th><th>In – vi betalar</th><th>Ut – kunden betalar</th></tr>
        ${types.filter(t => !t.only).map(t => `<tr><td>${esc(t.name)}</td>
          <td>${input(t.id, 'in', (own[t.id] || {}).in, t.inUnit)}<span class="sp-u">${esc(t.inUnit)}</span></td>
          <td>${input(t.id, 'ut', (own[t.id] || {}).ut, t.outUnit)}<span class="sp-u">${esc(t.outUnit)}</span></td></tr>`).join('')}
        </table><button class="lpv-btn small" onclick="lpvSnoPris.save(this)">💾 Spara ${esc(a)}</button></div>`;
    }).join('') + `<div class="sp-box"><input id="sp-new-area" placeholder="Nytt område, t.ex. Katrineholm"> <button class="lpv-btn small" onclick="lpvSnoPris.addArea()">＋ Lägg till område</button></div>`;
  }

  // Eget pris på ett kort. level "ue" → pris in (+ jour), level "kund" → pris ut.
  function cardHtml(level, ref) {
    if (!prices) return '<div class="sp-hint">Hämtar priser…</div>';
    const f = level === 'kund' ? 'ut' : 'in';
    const own = (prices[level] || {})[ref] || {};
    const std = typ => Object.keys(prices.standard).map(a => { const v = ((prices.standard[a] || {})[typ] || {})[f]; return v === '' || v == null ? '' : a + ' ' + fmt(v); }).filter(Boolean).join(' · ');
    return `<div class="sp-box" data-level="${level}" data-ref="${esc(ref)}">
      <table class="sp-t">${types.filter(t => !t.only || t.only === level).map(t => {
        const unit = f === 'in' ? t.inUnit : t.outUnit, s = t.only ? '' : std(t.id);
        return `<tr><td>${esc(t.name)}<div class="sp-hint">${s ? 'Standard: ' + esc(s) + ' ' + esc(unit) : t.only ? 'Hela säsongen, en rad på avräkningen' : 'Inget standardpris'}</div></td>
          <td>${input(t.id, f, (own[t.id] || {})[f], s ? 'standard' : unit)}<span class="sp-u">${esc(unit)}</span></td></tr>`;
      }).join('')}</table>
      <div class="sp-hint">Tomt = standardpriset gäller.</div>
      <button class="lpv-btn small" onclick="lpvSnoPris.save(this)">💾 Spara priserna</button></div>`;
  }

  async function save(btn) {
    const box = btn.closest('.sp-box'), out = {};
    box.querySelectorAll('.sp-in').forEach(i => { (out[i.dataset.typ] = out[i.dataset.typ] || {})[i.dataset.f] = i.value.trim(); });
    const res = await snoApi({ action: 'saveSnowPrices', level: box.dataset.level, ref: box.dataset.ref, prices: out });
    if (res.status !== 'success') { alert('❌ ' + (res.message || 'Kunde inte spara.')); return; }
    prices = res.prices;
    const label = btn.textContent; btn.textContent = '✅ Sparat'; setTimeout(() => { btn.textContent = label; }, 1500);
  }

  function addArea() {
    const el = document.getElementById('sp-new-area'), name = el ? el.value.trim() : '';
    if (!name || !prices) return;
    prices.standard[name] = prices.standard[name] || {};
    if (window.lpvSnoPris.onChange) window.lpvSnoPris.onChange();
  }

  // Sidans egna stil räcker inte överallt – en liten gemensam (bara tema-färger)
  const css = `.sp-box{margin:8px 0;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
    .sp-t{width:100%;border-collapse:collapse}.sp-t th{text-align:left;font-size:12px;color:var(--t-muted);font-weight:600;padding:4px}
    .sp-t td{padding:4px;vertical-align:top;border-bottom:1px solid var(--t-line)}.sp-in{width:96px;padding:6px 8px;font-size:15px}
    .sp-u{font-size:12px;color:var(--t-muted);margin-left:4px}.sp-hint{font-size:12px;color:var(--t-muted)}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  window.lpvSnoPris = { load, standardHtml, cardHtml, save, addArea, onChange: null };
})();
