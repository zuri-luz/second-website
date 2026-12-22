(function(){
  const N = 100;
  const cv = document.getElementById('cv'), cx = cv.getContext('2d');
  const dim = document.getElementById('dim'), film = document.getElementById('film'), bar = document.getElementById('bar'), nav = document.getElementById('nav');
  const caps = [...document.querySelectorAll('[data-a]')];
  const set = () => (innerHeight > innerWidth * 1.05 ? 'm' : 'd');
  let kind = set(), imgs = [], cur = 0, target = 0, loaded = 0;

  function load(k){
    imgs = [];
    for(let i = 0; i < N; i++){
      const im = new Image();
      im.onload = () => { loaded++; const p = Math.round(loaded / N * 100);
        const el = document.getElementById('pct'); if(el) el.textContent = Math.min(p,100);
        if(loaded >= N) document.getElementById('loader').classList.add('done');
        if(i === Math.round(cur)) draw(); };
      im.src = `frames/${k}/${String(i).padStart(3,'0')}.jpg`;
      imgs.push(im);
    }
  }
  function size(){
    const d = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * d; cv.height = innerHeight * d; draw();
  }
  function draw(){
    let i = Math.round(cur), im = imgs[i];
    while(im && !im.complete && i > 0) im = imgs[--i];
    if(!im || !im.complete || !im.naturalWidth) return;
    const W = cv.width, H = cv.height, s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    cx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  }
  function progress(){
    const r = film.getBoundingClientRect(), span = r.height - innerHeight;
    return Math.max(0, Math.min(1, -r.top / span));
  }
  function capsUpdate(p){
    caps.forEach(c => {
      const a = +c.dataset.a, b = +c.dataset.b, f = .035;
      let o = Math.min(1, (p - a) / f + (a === 0 ? 1 : 0)) * Math.min(1, (b - p) / f);
      o = Math.max(0, Math.min(1, o));
      c.style.opacity = o;
      const base = c.classList.contains('hero-t') ? 'translateY(-50%) ' : (c.classList.contains('hint') ? 'translateX(-50%) ' : '');
      c.style.transform = base + `translateY(${(1 - o) * 24}px)`;
      c.style.pointerEvents = o > .5 ? 'auto' : 'none';
    });
  }
  function tick(){
    const p = progress();
    target = p * (N - 1);
    cur += (target - cur) * .16;
    if(Math.abs(target - cur) < .02) cur = target;
    draw(); capsUpdate(p);
    bar.style.width = (p * 100) + '%';
    dim.style.opacity = Math.max(0, 1 - p / .1);
    nav.classList.toggle('solid', scrollY > film.offsetHeight - innerHeight * 1.2);
    requestAnimationFrame(tick);
  }
  addEventListener('resize', () => { const k = set(); if(k !== kind){ kind = k; loaded = 0; load(k); } size(); });
  load(kind); size(); requestAnimationFrame(tick);
  setTimeout(() => document.getElementById('loader').classList.add('done'), 8000);

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .18});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  // languages
  const HY = {
    tag:'ԷՍՊՐԵՍՈ ԲԱՐ', n1:'Պատմություն', n2:'Մենյու', n3:'Այցելեք', sub:'էսպրեսո բար · Երևան', scroll:'Թերթեք',
    k1:'01 — Էսպրեսո', h1:'Քսանհինգ վայրկյան <em>համբերություն</em>', p1:'Թարմ աղացած հատիկներ, ինը բար ճնշում և կարամելի գույնի կրեմա։',
    k2:'02 — Կաթը', h2:'Մետաքս, <em>ոչ թե փրփուր</em>', p2:'Տաքացված մինչև 60°C, այնքան հարթ, որ կարելի է դրանով նկարել։',
    k3:'03 — Նկարը', h3:'Ամեն բաժակ ավարտվում է <em>սրտով</em>', p3:'Այսպես ենք շնորհակալություն հայտնում, որ մեզ հետ մի պահ կանգ եք առնում։',
    h4:'Դանդաղ սուրճ <em>արագ օրերի</em> համար', see:'Տեսնել մենյուն',
    e1:'Մեր պատմությունը', b1:'Փոքրիկ բար՝ <em>արևոտ</em> անունով', l1:'Արևը մեր անունն է և մեր տրամադրությունը։ Սուրճը բովում ենք փոքր խմբաքանակներով, ամեն շոթ պատրաստում ենք ձեռքով, իսկ մենյուն պահում ենք կարճ, որ ամեն բաժակ ստանա մեր ողջ ուշադրությունը։',
    f1:'էքստրակցիա', f2:'կաթ', f3:'ծագման երկիր',
    e2:'Մենյու', b2:'Կարճ մենյու, <em>երկար առավոտներ</em>', l2:'Գները՝ դրամով։ Վարսակի կաթը միշտ անվճար է։',
    c1:'Սուրճ', c2:'Սառը և այլն', c3:'Թխվածք', m1:'մեր սրտիկով', m2:'վանիլ, սերուցք, էսպրեսո', m3:'Հայկական սուրճ', m4:'պատրաստված ջեզվեում', m5:'Տաք շոկոլադ', m6:'Գաթա', m7:'Կրուասան',
    e3:'Այցելեք', b3:'Եկեք մեկ բաժակի համար, <em>մնացեք երկուսի։</em>', v1:'Որտեղ', v1t:'Կենտրոն, Երևան', v2:'Երբ', v2t:'Ամեն օր 08:00 – 22:00', v3:'Նոութբուքներ', v3t:'Բարի գալուստ մինչև 18:00',
    cc:'Դիզայն կոնցեպտ'
  };
  const EN = {};
  document.querySelectorAll('[data-i]').forEach(el => EN[el.dataset.i] = el.innerHTML);
  function lang(l){
    const T = l === 'hy' ? HY : EN;
    document.querySelectorAll('[data-i]').forEach(el => { const v = T[el.dataset.i]; if(v != null) el.innerHTML = v; });
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
    try { localStorage.setItem('arev-lang', l); } catch(e) {}
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => lang(b.dataset.l)));
  let saved = null; try { saved = localStorage.getItem('arev-lang'); } catch(e) {}
  if(saved === 'hy') lang('hy');
})();
