const WHATSAPP = '910000000000'; // your WhatsApp number: country code + number, digits only
const $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('header'), burger = document.querySelector('.burger');
const menu = open => {
  header.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  burger.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
};
burger.onclick = () => menu(!header.classList.contains('open'));
$$('header nav a, .talk').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
addEventListener('scroll', () => {
  document.querySelector('.bar').style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%';
  let id = 'home';
  $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) id = s.id; });
  $$('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + id));
}, { passive: true });
const cycle = (items, cls, ms) => { let i = 0; if (!calm) setInterval(() => { items[i].classList.remove(cls); i = (i + 1) % items.length; items[i].classList.add(cls); }, ms); };
const shots = $$('.slides img'), count = document.querySelector('.count');
let n = 0;
if (!calm) setInterval(() => {
  shots[n].classList.remove('on'); n = (n + 1) % shots.length; shots[n].classList.add('on');
  count.textContent = `0${n + 1} / 0${shots.length}`;
}, 5000);
cycle($$('.deck blockquote'), 'lit', 1500);
$$('.bento article').forEach(p => {
  p.onmousemove = e => {
    if (calm) return;
    const r = p.getBoundingClientRect();
    p.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - .5) * 8}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 8}deg)`;
  };
  p.onmouseleave = () => p.style.transform = '';
});
$$('.card').forEach(c => c.onmousemove = e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px');
});
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('in');
    const n = +e.target.dataset.n; if (!n) return;
    let v = 0; const t = setInterval(() => { v = Math.min(n, v + Math.ceil(n / 40)); e.target.textContent = v + '+'; if (v === n) clearInterval(t); }, 30);
  }), { threshold: .1 });
  $$('.rv,[data-n]').forEach(el => io.observe(el));
}
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `New enquiry\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email') || '-'}\nProject: ${d.get('type')}\nMessage: ${d.get('message') || '-'}`;
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
});

// different scroll animation per block, with a small stagger
[['.collage', 'left'], ['form', 'right'], ['.contact h2', 'left'], ['.card', 'flip'], ['.why li', 'zoom'], ['.about li', 'right']]
  .forEach(([sel, type]) => $$(sel).forEach((el, i) => {
    el.classList.add(type);
    el.style.transitionDelay = i * 90 + 'ms';
    el.addEventListener('transitionend', e => { if (e.target === el) el.style.transitionDelay = ''; });
  }));
$$('.deck blockquote').forEach(el => el.classList.add('rv', 'flip'));
if (document.documentElement.classList.contains('js')) {
  const more = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); more.unobserve(e.target); }
  }), { threshold: .1 });
  $$('.deck blockquote').forEach(el => more.observe(el));
}
