// ================================================================
// app.js: what the page DOES.
// It reads the lists in data.js and turns them into cards,
// filters, the profile pop-up and the join form.
// ================================================================
{
  // ---------- small helpers ----------
  const $ = (sel) => document.querySelector(sel);

  // Make text safe to put inside HTML (stops someone typing <script> into a bio).
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // 1500 -> "GH₵ 1,500"
  const cedi = (n) => 'GH₵ ' + Number(n).toLocaleString('en');

  // 233000000101 -> "+233 00 000 0101"
  const prettyPhone = (p) => `+${p.slice(0, 3)} ${p.slice(3, 5)} ${p.slice(5, 8)} ${p.slice(8)}`;

  // A WhatsApp link that opens a chat with a message already typed.
  const waLink = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  // Turns a name into a number, so each creative always gets the same artwork colours.
  const hash = (s) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

  // ---------- placeholder artwork ----------
  // Real sites show uploaded photos. Until creatives send theirs, we draw
  // simple pictures in code: a landscape for photographers, a film frame
  // for videographers, and a poster for designers.
  const PALETTES = [
    ['#ffcf6b', '#ff7a3d', '#3d1d0c', '#fff1b8'],
    ['#8fd8ea', '#2b7fb4', '#0d3a4e', '#fff4b5'],
    ['#ffd98a', '#d9822b', '#55290f', '#ffffff'],
    ['#ffb0a0', '#cf3557', '#3a0f1e', '#ffe3a6'],
    ['#a6e3bd', '#2e9a69', '#0e3a2a', '#fff2c4'],
    ['#ffe08a', '#f6b800', '#17120a', '#c4231b'],
  ];

  function art(c, n = 0) {
    const p = PALETTES[(hash(c.id) + n) % PALETTES.length];
    const g = `g${hash(c.id)}-${n}`;
    const shift = n * 60;
    let body;

    if (c.field === 'Photography') {
      body = `<rect width="400" height="300" fill="url(#${g})"/>
        <circle cx="${110 + shift}" cy="${115 + n * 10}" r="44" fill="${p[3]}"/>
        <path d="M0 205 C90 160 170 200 250 172 S360 145 400 165 V300 H0Z" fill="${p[2]}" opacity=".5"/>
        <path d="M0 245 C110 205 230 252 400 212 V300 H0Z" fill="${p[2]}"/>
        <path d="M${260 - shift / 2} 245 v-38 m0 0 l-14 22 m14 -22 l14 22" stroke="${p[2]}" stroke-width="5" fill="none"/>`;
    } else if (c.field === 'Videography') {
      const holes = Array.from({ length: 10 }, (_, i) =>
        `<rect x="${i * 41 + 8}" y="9" width="22" height="14" rx="3"/><rect x="${i * 41 + 8}" y="277" width="22" height="14" rx="3"/>`).join('');
      body = `<rect width="400" height="300" fill="url(#${g})"/>
        <path d="M0 230 C120 ${185 + n * 15} 260 245 400 200 V300 H0Z" fill="${p[2]}" opacity=".75"/>
        <rect width="400" height="32" fill="#111"/><rect y="268" width="400" height="32" fill="#111"/>
        <g fill="#fff" opacity=".85">${holes}</g>
        <circle cx="${200 + (n - 1) * 70}" cy="150" r="38" fill="rgb(0 0 0 / .45)"/>
        <path d="M${189 + (n - 1) * 70} 130 l32 20 l-32 20z" fill="#fff"/>`;
    } else {
      body = `<rect width="400" height="300" fill="${p[3]}"/>
        <circle cx="${270 - shift}" cy="120" r="${95 - n * 15}" fill="${p[1]}"/>
        <rect x="${40 + shift / 2}" y="150" width="170" height="110" fill="${p[2]}" transform="rotate(-8 120 200)"/>
        <rect x="40" y="40" width="${120 + n * 30}" height="14" rx="7" fill="${p[2]}"/>
        <rect x="40" y="64" width="80" height="10" rx="5" fill="${p[2]}" opacity=".6"/>
        <g transform="translate(0 280)"><rect width="400" height="20" fill="#17120a"/>
        <rect x="40" width="40" height="20" fill="#f6b800"/><rect x="120" width="40" height="20" fill="#0b6b4c"/>
        <rect x="200" width="40" height="20" fill="#c4231b"/><rect x="280" width="40" height="20" fill="#f6b800"/></g>`;
    }

    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(c.field)} sample by ${esc(c.name)}">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs>${body}</svg>`;
  }

  // ---------- filter state ----------
  // Everything the visitor has chosen lives in one object.
  const DEFAULTS = { q: '', field: 'All', area: 'All', budget: 0, available: false, verified: false, sort: 'recommended' };
  const state = { ...DEFAULTS };

  function matches(c) {
    if (state.field !== 'All' && c.field !== state.field) return false;
    if (state.area !== 'All' && c.area !== state.area) return false;
    if (state.budget && c.from > state.budget) return false;
    if (state.available && !c.available) return false;
    if (state.verified && !c.verified) return false;
    if (state.q) {
      const text = [c.name, c.field, c.area, c.bio, ...c.specialties].join(' ').toLowerCase();
      return state.q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.includes(w));
    }
    return true;
  }

  // Recommended = verified and available creatives first.
  const score = (c) => (c.verified ? 2 : 0) + (c.available ? 1 : 0);
  const SORTS = {
    recommended: (a, b) => score(b) - score(a),
    low: (a, b) => a.from - b.from,
    high: (a, b) => b.from - a.from,
  };

  // ---------- building the cards ----------
  const firstName = (c) => c.name.split(' ')[0];
  const hello = (c) => `Hello ${firstName(c)}, I found you on ${SITE.name}. I'd like to ask about your ${c.field.toLowerCase()} services.`;

  const badges = (c) =>
    (c.verified ? '<span class="badge ok">Verified</span>' : '') +
    (c.available ? '<span class="badge free">Available this week</span>' : '<span class="badge busy">Booked this week</span>');

  function card(c) {
    return `<article class="card creative">
      <button class="thumb" data-open="${esc(c.id)}" aria-label="See ${esc(c.name)}'s work">${art(c)}</button>
      <div class="body">
        <h3><button data-open="${esc(c.id)}">${esc(c.name)}</button></h3>
        <p class="meta">${esc(c.field)} · ${esc(c.specialties.join(', '))} · ${esc(c.area)}</p>
        <p class="price">From ${cedi(c.from)} <small>${esc(c.unit)}</small></p>
        <div class="tags">${badges(c)}</div>
        <div class="actions">
          <button class="btn ghost" data-open="${esc(c.id)}">View work</button>
          <a class="btn wa" href="${waLink(c.whatsapp, hello(c))}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const list = CREATIVES.filter(matches).sort(SORTS[state.sort]);
    $('#grid').innerHTML = list.map(card).join('');
    $('#empty').hidden = list.length > 0;
    const kind = state.field === 'All' ? '' : state.field.toLowerCase() + ' ';
    const where = state.area === 'All' ? 'Accra' : state.area;
    $('#count').textContent = `${list.length} ${kind}${list.length === 1 ? 'creative' : 'creatives'} in ${where}`;
    document.querySelectorAll('#hero-chips button').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.field === state.field)));
  }

  // ---------- filling the dropdowns from data.js ----------
  const options = (list, allLabel) =>
    (allLabel ? `<option value="All">${allLabel}</option>` : '') +
    list.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');

  $('#f-field').innerHTML = options(FIELDS, 'All fields');
  $('#f-area').innerHTML = options(AREAS, 'All areas');
  $('#j-field').innerHTML = options(FIELDS);
  $('#j-area').innerHTML = options(AREAS);
  $('#hero-chips').innerHTML = ['All', ...FIELDS]
    .map((f) => `<button type="button" data-field="${esc(f)}">${f === 'All' ? 'Everyone' : esc(f)}</button>`).join('');

  // Three featured creatives (one per field) for the hero picture.
  $('#hero-art').innerHTML = FIELDS
    .map((f) => CREATIVES.find((c) => c.field === f && c.verified))
    .filter(Boolean)
    .map((c) => `<figure>${art(c, 1)}<figcaption><b>${esc(c.name)}</b><span>${esc(c.field)}</span></figcaption></figure>`)
    .join('');

  // ---------- reacting to the visitor ----------
  function syncControls() {
    $('#q').value = state.q;
    $('#f-field').value = state.field;
    $('#f-area').value = state.area;
    $('#f-budget').value = String(state.budget);
    $('#f-sort').value = state.sort;
    $('#f-available').checked = state.available;
    $('#f-verified').checked = state.verified;
  }

  $('#search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.q = $('#q').value.trim();
    render();
    $('#browse').scrollIntoView();
  });
  $('#q').addEventListener('input', () => { state.q = $('#q').value.trim(); render(); });

  $('#hero-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state.field = b.dataset.field;
    syncControls();
    render();
  });

  $('#f-field').addEventListener('change', (e) => { state.field = e.target.value; render(); });
  $('#f-area').addEventListener('change', (e) => { state.area = e.target.value; render(); });
  $('#f-budget').addEventListener('change', (e) => { state.budget = Number(e.target.value); render(); });
  $('#f-sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#f-available').addEventListener('change', (e) => { state.available = e.target.checked; render(); });
  $('#f-verified').addEventListener('change', (e) => { state.verified = e.target.checked; render(); });
  $('#f-reset').addEventListener('click', () => { Object.assign(state, DEFAULTS); syncControls(); render(); });

  // ---------- the profile pop-up ----------
  // Each profile has its own link, e.g. page#p-ama-owusu,
  // so it can be shared on WhatsApp or Instagram.
  const dlg = $('#profile');

  function openProfile(id) {
    const c = CREATIVES.find((x) => x.id === id);
    if (!c) return;
    const socials = [
      c.instagram && `<a class="btn ghost" href="https://instagram.com/${encodeURIComponent(c.instagram)}" target="_blank" rel="noopener">Instagram</a>`,
      c.tiktok && `<a class="btn ghost" href="https://www.tiktok.com/@${encodeURIComponent(c.tiktok)}" target="_blank" rel="noopener">TikTok</a>`,
    ].filter(Boolean).join('');

    dlg.innerHTML = `
      <div class="p-head">
        <div>
          <h2 id="p-name">${esc(c.name)}</h2>
          <p class="meta">${esc(c.field)} in ${esc(c.area)} · ${esc(c.years)} years' experience</p>
        </div>
        <button class="close" id="p-close" aria-label="Close">×</button>
      </div>
      <div class="gallery-wrap">
        <div class="gallery" id="p-gallery" tabindex="0" aria-label="Portfolio">${[0, 1, 2].map((n) => art(c, n)).join('')}</div>
        <div class="gallery-nav">
          <button type="button" id="p-prev" aria-label="Previous picture">‹</button>
          <button type="button" id="p-next" aria-label="Next picture">›</button>
        </div>
      </div>
      <div class="p-body">
        <div class="tags">${badges(c)}${c.specialties.map((s) => `<span class="badge">${esc(s)}</span>`).join('')}</div>
        <p>${esc(c.bio)}</p>
        <div>
          <h3>Services and prices</h3>
          <ul class="services">${c.services.map(([name, price]) =>
            `<li><span>${esc(name)}</span><span></span><b>${cedi(price)}</b></li>`).join('')}</ul>
        </div>
        <div class="p-contact">
          <a class="btn wa" href="${waLink(c.whatsapp, hello(c))}" target="_blank" rel="noopener">Chat on WhatsApp</a>
          ${socials}
          <button class="btn ghost" type="button" id="p-share">Copy profile link</button>
        </div>
        <p class="phone">WhatsApp: ${esc(prettyPhone(c.whatsapp))}</p>
      </div>`;

    const gal = $('#p-gallery');
    const step = (dir) => gal.scrollBy({ left: dir * gal.clientWidth, behavior: 'smooth' });
    $('#p-prev').addEventListener('click', () => step(-1));
    $('#p-next').addEventListener('click', () => step(1));
    gal.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    $('#p-close').addEventListener('click', () => dlg.close());
    $('#p-share').addEventListener('click', async (e) => {
      const url = location.href.split('#')[0] + '#p-' + c.id;
      try { await navigator.clipboard.writeText(url); e.target.textContent = 'Link copied'; }
      catch { e.target.textContent = url; }
    });

    if (location.hash !== '#p-' + c.id) location.hash = 'p-' + c.id;
    if (!dlg.open) dlg.showModal();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open]');
    if (t) openProfile(t.dataset.open);
  });
  // Clicking the dark area outside the pop-up closes it.
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    if (location.hash.startsWith('#p-')) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch { location.hash = ''; }
    }
  });

  function fromHash() {
    const h = location.hash;
    if (h.startsWith('#p-')) openProfile(h.slice(3));
    else if (dlg.open) dlg.close();
  }
  window.addEventListener('hashchange', fromHash);

  // ---------- join form ----------
  // Version 1 has no server, so the form writes a WhatsApp message
  // for the creative to send to you. You then add them to data.js by hand.
  $('#join-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => $(id).value.trim();
    const msg = [
      `New listing for ${SITE.name}`,
      `Name: ${v('#j-name')}`,
      `Field: ${v('#j-field')}`,
      `Area: ${v('#j-area')}`,
      `Starting price: ${cedi(v('#j-price') || 0)}`,
      `WhatsApp: ${v('#j-phone')}`,
      `Instagram/TikTok: ${v('#j-social') || 'none'}`,
      `About: ${v('#j-bio') || 'none'}`,
      'I agree to be listed publicly.',
    ].join('\n');
    $('#join-message').textContent = msg;
    $('#join-wa').href = waLink(SITE.adminWhatsApp, msg);
    $('#join-result').hidden = false;
    $('#join-result').scrollIntoView({ block: 'nearest' });
  });

  $('#join-copy').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText($('#join-message').textContent); e.target.textContent = 'Copied'; }
    catch { e.target.textContent = 'Select the text above to copy'; }
  });

  // ---------- start ----------
  syncControls();
  render();
  fromHash();
}
