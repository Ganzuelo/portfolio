const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const live = [];
if (!calm) {
  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.off = !entry.isIntersecting;
  }, {rootMargin: '80px'});

  for (const svg of document.querySelectorAll('svg.d')) {
    const el = svg.parentElement;
    svg.k = el.dataset.doodle;
    svg.p = [...svg.children];
    svg.g = svg.p.filter(p => p.hasAttribute('data-moving'))
      .map(p => [p, p.getAttribute('transform') || '']);
    svg.off = true;
    seen.observe(svg);
    live.push(svg);
    const hit = el.closest('a') || el;
    hit.addEventListener('pointerenter', () => svg.hot = true);
    hit.addEventListener('pointerleave', () => svg.hot = false);
  }

  // The first frame is already visible. Motion works even without the extra ink frames.
  fetch('/ink.json', {priority: 'low'})
    .then(response => response.json())
    .then(ink => {
      for (const svg of live) {
        svg.frames = svg.p.map((path, i) => [path.getAttribute('d'), ...ink[svg.k][i]]);
      }
    })
    .catch(() => {});
}

/* ---------- small acting moves ---------- */
const act={
 /* rings now and then, or whenever you point at it */
 phone:(t,h)=>{const r=h||t%6<.9;return`translate(0 ${r?-7:0}) rotate(${r?Math.sin(t*46)*4:0} 100 70)`},
 pad:(t,h)=>`translate(0 ${Math.sin(t*(h?14:2))*(h?3:1)})`,
 mail:(t,h)=>`translate(0 ${Math.sin(t*(h?9:1.8))*(h?5:2)})`,
 dino:(t,h)=>`rotate(${Math.sin(t*(h?14:2.2))*(h?9:4)} 36 54)`,
 window:(t,h)=>`translate(${Math.sin(t*(h?3:.9))*16-6} ${Math.cos(t*(h?2.3:.7))*12-10})`};
const thump=p=>p<0?0:p<.09?Math.sin(p/.09*Math.PI/2):Math.exp(-(p-.09)*9);
let boil=0,bf=0;
function frame(ms){
  const t=ms/1000,redraw=ms-boil>150;if(redraw){boil=ms;bf=(bf+1)%3}
  for(const s of live){if(s.off)continue;
    if(redraw && s.frames)s.p.forEach((p,i)=>p.setAttribute('d',s.frames[i][bf]));
    if(act[s.k]){const m=act[s.k](t,s.hot);for(const[p,o]of s.g)p.setAttribute('transform',m+' '+o)}
    if(s.k=='brain'){const q=t*(s.hot?1.7:.85)%1,b=thump(q)+.55*thump(q-.2);s.style.transform=`scale(${1+b*.085},${1+b*.055}) rotate(${Math.sin(t*.7)*1.5}deg)`}}
  if(map.length)pull();requestAnimationFrame(frame)}

/* ---------- the cable ---------- */
const $=q=>document.querySelector(q),cable=[...document.querySelectorAll('#cable path')],knots=[...document.querySelectorAll('.knot')];
let map=[],total=0,shown=0;
function route(){
  const at=el=>{const b=el.getBoundingClientRect();return{x:b.left+scrollX,y:b.top+scrollY,w:b.width,h:b.height}};
  const mon=at($('nav .monitor i')),work=at($('#work')),rack=at($('#hobbies i')),g=parseFloat(getComputedStyle($('#work')).paddingLeft)/2,small=innerWidth<=760;
  const sway=g*.42;
  /* leaves the monitor, hangs off the desk, then runs down the left side */
  let d,x,y;
  const to=(nx,ny)=>{const m=(y+ny)/2;d+=`C${x} ${m} ${nx} ${m} ${nx} ${ny}`;x=nx;y=ny};
  if(small){x=mon.x+mon.w*.3;y=mon.y+mon.h*.965;d=`M${x} ${y}C${x-40} ${y} 8 ${y-6} 8 ${y+34}`;x=8;y+=34;to(8,work.y-10)}
  else{const p=at($('nav .phone')),ex=(p.x+p.w+mon.x+mon.w*.28)/2;x=mon.x+mon.w*.29;y=mon.y+mon.h*.95;d=`M${x} ${y}C${x-20} ${y} ${ex} ${y-10} ${ex} ${y+30}`;x=ex;y+=30;to(ex,work.y-18)}
  const ks=knots.map(k=>{const b=at(k);return b.y+b.h/2});
  to(g,at($('#work h2')).y-4);to(g,ks[0]);
  ks.slice(1).forEach((k,i)=>{to(g+(i%2?sway:-sway),(y+k)/2);to(g,k)});
  document.querySelectorAll('article').forEach((a,i)=>{const b=at(a);to(g,b.y);to(g+(i%2?-sway:sway),b.y+b.h*.5)});
  const px=rack.x+rack.w*.28,py=rack.y+rack.h*.81;
  to(g*.8,py-rack.h*.9);d+=`C${g*.8} ${py+6} ${g} ${py} ${px} ${py}`;
  cable.forEach(p=>p.setAttribute('d',d));
  const p=cable[0];total=p.getTotalLength();map=[];
  // Interpolate between a few samples instead of measuring the SVG at every scroll position.
  const steps = 48;
  for (let i = 0, top = 0; i <= steps; i++) {
    top = Math.max(top, p.getPointAtLength(total * i / steps).y);
    map.push(top);
  }
  knots.forEach((k,i)=>k.y=ks[i]);
  if(calm){knots.forEach(k=>k.classList.add('lit'));cable.forEach(p=>p.style.strokeDasharray='none')}else paint()}
function paint(){cable.forEach(p=>p.style.strokeDasharray=`${shown} ${total+20}`)}
function pull(){
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4,y=scrollY+innerHeight*(1-.26*Math.min(1,scrollY/innerHeight));
  const i = map.findIndex(top => top > y);
  const step = total / (map.length - 1);
  const want = end || i < 0 ? total : i === 0 ? 0 :
    step * (i - 1 + (y - map[i - 1]) / (map[i] - map[i - 1]));
  if(Math.abs(want-shown)<.5)return;shown+=(want-shown)*.12;paint();
  const pos = Math.min(shown / step, map.length - 1);
  const lo = Math.floor(pos);
  const tip = map[lo] + (map[Math.ceil(pos)] - map[lo]) * (pos - lo);
  knots.forEach(k => k.classList.toggle('lit', tip >= k.y - 4));
}
new ResizeObserver(route).observe(document.body);
if(!calm)requestAnimationFrame(frame);
