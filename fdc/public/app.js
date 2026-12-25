(() => {
  const all = s => document.querySelectorAll(s), one = s => document.querySelector(s);
  const menu = one('.menu'), nav = one('#nav');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));

  // Flip cards: mouse par hover (CSS), phone par tap
  all('.flip').forEach(c => c.addEventListener('click', e => {
    if (e.target.closest('a') || matchMedia('(hover:hover)').matches) return;
    const open = !c.classList.contains('open');
    all('.flip').forEach(x => x.classList.remove('open'));
    c.classList.toggle('open', open);
  }));

  // Cart: browser mein save, order WhatsApp par jaata hai
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('fdc-cart')) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem('fdc-cart', JSON.stringify(cart)); } catch (e) {} };
  const list = one('#list');
  const row = name => {
    const li = document.createElement('li');
    li.innerHTML = '<span></span><div class="qty"><button type="button" data-d="-1" aria-label="Remove one">−</button><output></output><button type="button" data-d="1" aria-label="Add one">+</button></div>';
    li.firstChild.textContent = name; li.lastChild.dataset.item = name;
    return li;
  };
  const paint = () => {
    if (list) { list.replaceChildren(...Object.keys(cart).map(row)); one('#empty').hidden = list.children.length > 0; }
    all('.qty').forEach(q => q.querySelector('output').textContent = cart[q.dataset.item] || 0);
    const n = Object.values(cart).reduce((a, b) => a + b, 0);
    all('.count').forEach(c => { c.textContent = n; c.classList.toggle('zero', !n); });
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    const k = b.parentElement.dataset.item, n = (cart[k] || 0) + Number(b.dataset.d);
    if (n > 0) cart[k] = n; else delete cart[k];
    save(); paint();
  });
  const form = one('#order');
  if (form) {
    const t = new Date();
    form.date.min = new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const items = Object.entries(cart).map(([k, v], i) => `${i + 1}. ${k} x ${v}`).join('\n');
      const text = `*New pickup order*\nName: ${d.name}\nMobile: ${d.phone}\nAddress: ${d.address}\nPickup: ${d.date}, ${d.slot}\n\nItems:\n${items || 'To be counted at pickup'}${d.msg ? '\n\nMessage: ' + d.msg : ''}`;
      const a = Object.assign(document.createElement('a'), { href: 'https://wa.me/918810402870?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener' });
      document.body.append(a); a.click(); a.remove();
    });
  }
  paint();

  const ask = one('#ask');
  if (ask) ask.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(ask));
    const text = `*New enquiry*\nName: ${d.name}\nMobile: ${d.phone}\nService: ${d.service}\nMessage: ${d.msg}`;
    const a = Object.assign(document.createElement('a'), { href: 'https://wa.me/918810402870?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener' });
    document.body.append(a); a.click(); a.remove();
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  all('.sheet h2:not(.plain), footer h2').forEach(h => {
    h.innerHTML = h.textContent.split(' ').map((w, i) => `<span class="w"><span style="--d:${i * 110}ms">${w}</span></span>`).join(' ');
    io.observe(h.parentElement);
  });
  all('.item').forEach(t => io.observe(t));

  // Scroll par har section ke elements upar aate hain
  const rv = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
    const el = e.target, wait = Math.min(i, 5) * 110;
    el.style.setProperty('--w', wait + 'ms');
    el.classList.add('rv-in');
    rv.unobserve(el);
    setTimeout(() => el.classList.remove('rv', 'rv-in'), wait + 900);
  }), { threshold: .08 });
  all('main .sheet:not(#how) :is(h2.plain, p, .flip, .line>li, .post, .faqs details, .pick li, .view, .acts, .extra h3, .cols li, .mini, .detail>img, .back-l, #order>*, .ccard, .box, .cta), #how :is(h2, p.how-sub), .steps li, footer :is(.btn, .flinks, .nums, .mark, .tiles)').forEach(el => {
    if (el.parentElement.closest('.rv, .flip, .item, .line>li, .flowx, .check')) return;
    el.classList.add('rv');
    rv.observe(el);
  });
  const go = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('go'); go.unobserve(e.target); }
  }), { threshold: .2 });
  all('.flowx, .check').forEach(el => go.observe(el));
  const bar = document.body.appendChild(document.createElement('div'));
  bar.className = 'bar';
  addEventListener('scroll', () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`, { passive: true });

  const bubbles = one('.bubbles');
  for (let i = 0; bubbles && i < 16; i++) {
    const b = bubbles.appendChild(document.createElement('i')), d = 10 + Math.random() * 34;
    b.style.cssText = `left:${Math.random() * 100}%;width:${d}px;height:${d}px;animation-duration:${8 + Math.random() * 9}s;animation-delay:${-Math.random() * 12}s`;
  }
  const hero = one('.hero');
  if (!hero) return;
  const fade = all('.copy,aside,.strip'), word = one('.fresh'), art = one('.art');
  addEventListener('scroll', () => {
    const p = Math.min(scrollY / hero.offsetHeight, 1);
    fade.forEach(e => { e.style.animation = 'none'; e.style.opacity = Math.max(1 - p * 2, 0); });
    word.style.translate = `0 ${-p * 30}%`;
    art.style.translate = `0 ${-p * 15}%`;
  }, { passive: true });
  if (location.hash) return;
  const timer = setTimeout(() => { if (scrollY < 10) one('#services').scrollIntoView({ behavior: 'smooth' }); }, 7000);
  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(t => addEventListener(t, () => clearTimeout(timer), { once: true, passive: true }));
})();
