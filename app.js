(function(){
  const N = 99;
  const cv = document.getElementById('cv'), cx = cv.getContext('2d');
  const film = document.getElementById('film'), nav = document.getElementById('nav');
  const caps = [...document.querySelectorAll('[data-a]')], dots = [...document.querySelectorAll('#dots span')];
  const set = () => (innerHeight > innerWidth * 1.05 ? 'm' : 'd');
  let kind = set(), imgs = [], cur = 0, loaded = 0;

  function load(k){
    imgs = []; loaded = 0;
    for(let i = 0; i < N; i++){
      const im = new Image();
      im.onload = () => { loaded++; const el = document.getElementById('pct'); if(el) el.textContent = Math.round(loaded / N * 100);
        if(loaded >= N) document.getElementById('loader').classList.add('done'); };
      im.src = `frames/${k}/${String(i).padStart(3,'0')}.jpg`;
      imgs.push(im);
    }
  }
  function size(){ const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; }
  let last = -1;
  function draw(){
    let i = Math.round(cur), im = imgs[i];
    while(im && !(im.complete && im.naturalWidth) && i > 0) im = imgs[--i];
    if(!im || !im.naturalWidth || (i === last && !draw.force)) return;
    last = i; draw.force = false;
    const W = cv.width, H = cv.height, iw = im.naturalWidth, ih = im.naturalHeight;
    if(H / W > 1.3){ // phone: photo on top, text below
      let s = Math.max(W / iw, H * .74 / ih); const w = iw * s, h = ih * s;
      cx.fillStyle = '#f4eee8'; cx.fillRect(0, 0, W, H);
      cx.drawImage(im, (W - w) / 2, 0, w, h);
      const g = cx.createLinearGradient(0, h * .62, 0, h); g.addColorStop(0, 'rgba(244,238,232,0)'); g.addColorStop(1, '#f4eee8'); cx.fillStyle = g; cx.fillRect(0, h * .62 - 1, W, h * .38 + 2);
    } else {
      const s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s;
      cx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
    }
  }
  const progress = () => { const r = film.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))); };
  function tick(){
    const p = progress(), target = p * (N - 1);
    cur += (target - cur) * .14; if(Math.abs(target - cur) < .02) cur = target;
    draw();
    caps.forEach(c => {
      const a = +c.dataset.a, b = +c.dataset.b, f = .035, hint = c.classList.contains('hint');
      let o = Math.max(0, Math.min(1, Math.min(1, (p - a) / f + (a === 0 ? 1 : 0)) * Math.min(1, (b - p) / f)));
      c.style.opacity = o;
      const mob = innerWidth <= 760;
      const base = hint ? 'translateX(-50%) ' : (mob ? '' : 'translateY(-50%) ');
      c.style.transform = base + `translateY(${(1 - o) * 22}px)`;
      c.style.pointerEvents = o > .5 ? 'auto' : 'none';
    });
    const st = [0, .17, .44, .7, .92]; let k = 0; st.forEach((s, j) => { if(p >= s - .02) k = j; });
    dots.forEach((d, j) => d.classList.toggle('on', j === k));
    nav.classList.toggle('solid', scrollY > film.offsetHeight - innerHeight * 1.2);
    requestAnimationFrame(tick);
  }
  addEventListener('resize', () => { const k = set(); if(k !== kind){ kind = k; load(k); } size(); draw.force = true; });
  load(kind); size(); requestAnimationFrame(tick);
  setInterval(() => { draw.force = true; }, 400);
  setTimeout(() => document.getElementById('loader').classList.add('done'), 8000);

  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  const HY = {
    n1:'Արարողություն', n2:'Խանութ', n3:'Ծագում', n4:'Գնել', scroll:'Թերթեք',
    k0:'Արարողակարգային մատչա · Ուջի, Ճապոնիա', h0:'Մատչա՝ <em>ծաղկած։</em>', p0:'Ստվերում աճեցված, քարով աղացած և ձեռքով փաթեթավորված։',
    k1:'Տերևը', h1:'Ամեն ինչ սկսվում է <em>փոշուց։</em>', p1:'Տենչայի տերևները բերքահավաքից առաջ երեք շաբաթ մնում են ստվերում։ Այդտեղից է գալիս խոր կանաչ գույնը։',
    k2:'Տոպրակը', h2:'Փակված է, որ պահպանի <em>կարևորը։</em>', p2:'Լույսն ու օդը արագ խամրեցնում են մատչան։ Ներսից փայլաթիթեղով տոպրակը այն վառ է պահում մինչև վերջին գդալը։',
    k3:'Հյուսվածքը', h3:'Աղացած՝ գրեթե <em>անկշիռ։</em>', p3:'Գրանիտե քարերը դանդաղ են պտտվում՝ ժամում մոտ քառասուն գրամ, որ փոշին մնա սառը և մետաքսյա։',
    h4:'Ձեր ամենօրյա <em>արարողությունը</em>՝ վարդագույն։', b4:'Գնել մատչա',
    e1:'Արարողությունը', t1:'Երեք րոպե, <em>մեկ թաս։</em>',
    r1:'Մաղել', r1t:'Երկու բամբուկե գդալ՝ նուրբ մաղով։ Ոչ մի գնդիկ։',
    r2:'Հարել', r2t:'70 մլ ջուր՝ 80°C։ Արագ հարեք W ձևով, մինչև փրփուրը նրբանա։',
    r3:'Խմել', r3t:'Խմեք մաքուր, կամ լցրեք վարսակի կաթի վրա՝ վարդագույն-կանաչ լատտեի համար։',
    e2:'Խանութ', t2:'Ընտրեք ձեր <em>կանաչը։</em>',
    s1:'Արարողակարգային', s1t:'30 գ · մաքուր խմելու համար', s2:'Ամենօրյա լատտե', s2t:'100 գ · կաթի և սառույցի հետ', s3:'Արարողության հավաքածու', s3t:'մատչա, թաս և բամբուկե հարիչ',
    q:'Օրական մեկ թաս՝ դանդաղելու համար։',
    e3:'Ծագում', t3:'Ուջիից՝ <em>հոգատարությամբ։</em>', l3:'Աշխատում ենք Կիոտոյից հարավ գտնվող մեկ ընտանեկան ֆերմայի հետ։ Միայն առաջին բերքի տերևներ, աղացած պատվերով և մեկ ամսվա ընթացքում առաքված Երևան։',
    f1:'օր ստվերում', f2:'աղացած ժամում', f3:'ընտանեկան ֆերմա', cc:'Դիզայն կոնցեպտ'
  };
  const EN = {}; document.querySelectorAll('[data-i]').forEach(el => EN[el.dataset.i] = el.innerHTML);
  function lang(l){
    const T = l === 'hy' ? HY : EN;
    document.querySelectorAll('[data-i]').forEach(el => { const v = T[el.dataset.i]; if(v != null) el.innerHTML = v; });
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
    try { localStorage.setItem('hana-lang', l); } catch(e) {}
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => lang(b.dataset.l)));
  let saved = null; try { saved = localStorage.getItem('hana-lang'); } catch(e) {}
  if(saved === 'hy') lang('hy');
})();
