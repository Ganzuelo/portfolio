/* ---------- doodles ---------- */
/* The brain, the dino and the shaky pen come from zpln.io, so the two sites look drawn by the same hand. */
const cir=(x,y,r)=>`M${x-r} ${y}A${r} ${r} 0 1 1 ${x+r} ${y}A${r} ${r} 0 1 1 ${x-r} ${y}Z`;
const box=(x,y,w,h,r=8)=>`M${x+r} ${y}L${x+w-r} ${y}Q${x+w} ${y} ${x+w} ${y+r}L${x+w} ${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}L${x+r} ${y+h}Q${x} ${y+h} ${x} ${y+h-r}L${x} ${y+r}Q${x} ${y} ${x+r} ${y}Z`;
const cloud=(p,k=.58)=>'M'+p[0]+p.map((a,i)=>{const b=p[(i+1)%p.length],r=Math.hypot(a[0]-b[0],a[1]-b[1])*k;return`A${r} ${r} 0 0 1 ${b}`}).join('')+'Z';
const dino='M59.2 26.4Q62.2 25.5 65.1 25.8Q68.0 26.1 71.0 27.2Q73.9 28.3 76.8 30.6Q79.6 32.9 81.4 35.7Q83.2 38.4 84.2 41.4Q85.2 44.3 85.8 47.2Q86.3 50.2 86.3 53.0Q86.3 55.8 86.1 58.7Q86.0 61.7 85.5 64.6Q85.0 67.5 84.5 70.5Q84.0 73.5 83.5 76.4Q82.9 79.3 82.3 82.2Q81.8 85.2 81.6 88.1Q81.3 91.0 81.7 94.0Q82.0 97.0 84.0 99.4Q85.9 101.9 88.9 101.8Q91.9 101.7 94.8 100.5Q97.7 99.3 100.6 98.2Q103.6 97.1 106.4 96.4Q109.2 95.6 112.1 95.5Q115.0 95.3 118.0 95.4Q121.0 95.5 123.9 96.1Q126.8 96.8 129.8 97.6Q132.7 98.4 135.6 99.9Q138.6 101.3 141.5 103.5Q144.5 105.7 147.1 108.5Q149.8 111.2 151.8 113.8Q153.8 116.5 155.9 119.2Q158.0 122.0 160.6 124.7Q163.2 127.4 166.2 129.0Q169.1 130.6 171.9 130.2Q174.7 129.9 177.0 127.6Q179.2 125.2 178.5 122.3Q177.8 119.4 176.4 116.4Q175.0 113.4 177.5 111.8Q180.0 110.2 183.0 111.4Q185.9 112.5 188.1 115.4Q190.3 118.3 191.3 121.2Q192.2 124.1 192.0 127.0Q191.9 130.0 190.7 132.9Q189.5 135.8 187.4 138.5Q185.3 141.2 182.4 143.5Q179.4 145.8 176.6 147.3Q173.8 148.7 170.9 149.6Q168.0 150.4 165.0 150.8Q162.1 151.3 160.9 153.4Q159.7 155.4 160.5 158.4Q161.2 161.4 161.8 164.3Q162.4 167.2 161.4 170.0Q160.3 172.8 157.4 173.8Q154.6 174.7 151.6 174.4Q148.6 174.1 146.1 172.4Q143.5 170.6 143.6 167.6Q143.7 164.7 143.7 161.8Q143.6 158.8 142.1 156.2Q140.6 153.6 138.6 155.4Q136.5 157.1 136.0 160.1Q135.5 163.1 135.4 166.0Q135.2 168.9 133.0 170.7Q130.7 172.6 127.8 172.6Q124.9 172.6 122.4 170.9Q119.9 169.2 120.2 166.2Q120.5 163.3 120.5 160.4Q120.4 157.5 118.5 155.2Q116.5 153.0 113.9 154.5Q111.3 156.0 110.6 159.0Q109.8 161.9 109.8 164.8Q109.8 167.8 108.5 170.3Q107.2 172.9 104.3 173.6Q101.4 174.4 98.4 174.0Q95.4 173.7 93.4 171.7Q91.3 169.8 91.8 166.8Q92.3 163.8 92.5 160.9Q92.6 158.0 91.1 155.3Q89.6 152.5 87.2 153.4Q84.8 154.3 84.3 157.3Q83.8 160.3 83.3 163.2Q82.8 166.1 81.4 168.9Q80.0 171.7 77.1 172.4Q74.2 173.0 71.4 172.7Q68.6 172.4 66.4 170.2Q64.2 168.1 64.7 165.1Q65.2 162.2 66.0 159.2Q66.9 156.3 67.6 153.4Q68.3 150.4 68.3 147.5Q68.2 144.6 67.0 141.6Q65.8 138.6 63.7 135.7Q61.7 132.8 60.1 130.0Q58.5 127.2 57.4 124.2Q56.2 121.3 55.6 118.4Q55.0 115.5 54.7 112.5Q54.3 109.5 54.5 106.7Q54.7 103.9 55.0 101.0Q55.3 98.1 56.0 95.1Q56.6 92.2 57.4 89.2Q58.1 86.3 59.0 83.4Q59.8 80.4 60.5 77.5Q61.2 74.6 61.6 71.6Q62.1 68.6 61.2 65.8Q60.4 63.0 57.5 63.0Q54.6 63.0 51.6 63.2Q48.7 63.4 45.8 62.6Q42.8 61.8 40.2 59.8Q37.5 57.9 36.6 55.1Q35.6 52.4 35.8 49.5Q36.0 46.6 37.6 43.8Q39.3 41.0 42.2 39.1Q45.0 37.2 47.7 34.4Q50.4 31.7 53.3 29.5Q56.2 27.3 59.2 26.4Z';
const cereb='M288 226C306 208 344 208 350 230C352 256 322 274 298 266C280 260 276 240 288 226Z';
const hemi=cloud([[72,216],[46,184],[44,144],[64,102],[100,68],[146,44],[198,34],[248,42],[294,62],[328,96],[350,136],[350,178],[328,212],[286,226],[240,240],[190,252],[140,247],[100,234]],.56);
const base='M52 98L148 98L178 174Q182 190 168 190L32 190Q18 190 22 174Z';
const handset='M24 88C10 56 40 38 100 38C160 38 190 56 176 88C171 100 140 102 137 86C136 74 126 72 100 72C74 72 64 74 63 86C60 102 29 100 24 88Z';
const pad='M52 84C70 78 84 88 100 88C116 88 130 78 148 84C176 92 190 150 184 176C180 194 160 192 148 176C136 160 124 154 100 154C76 154 64 160 52 176C40 192 20 194 16 176C10 150 24 92 52 84Z';
const arrow='M118 112L118 160L130 149L138 166L147 162L139 145L155 144Z';
/* each: [path, class, group]. f = fill, k = solid ink, a = the part that moves */
const D={
phone:[[base,'f'],[handset,'f','a'],[base],[cir(100,144,33)],[cir(89,139,2.8),'k'],[cir(111,139,2.8),'k'],['M89 152C94 160 106 160 111 152'],[handset,'','a'],['M12 30L22 40M188 30L178 40M100 12L100 24','','a']],
monitor:[[box(12,8,276,188,20),'f'],['M122 196L178 196L186 226L114 226Z','f'],[box(12,8,276,188,20)],[box(32,28,236,140,12),'s'],[box(32,28,236,140,12)],['M122 196L114 226M178 196L186 226'],[box(84,226,132,20,8),'f'],[box(84,226,132,20,8)],[cir(252,182,4),'k'],['M44 182L84 182']],
pad:[[pad,'f'],[pad],['M56 104L56 130M43 117L69 117'],[cir(143,106,5),'k','a'],[cir(156,119,5),'','a'],[cir(130,119,5),'','a'],[cir(143,132,5),'','a'],[cir(90,112,2.8),'k'],[cir(110,112,2.8),'k'],['M90 125C95 132 105 132 110 125']],
mail:[['M22 62L178 62L178 160L22 160Z','f'],['M22 62L178 62L178 160L22 160Z'],['M22 62L100 122L178 62','','a'],[cir(84,136,2.8),'k'],[cir(116,136,2.8),'k'],['M91 143C95 149 105 149 109 143']],
rack:[[box(30,8,140,176,10),'f'],[box(30,8,140,176,10)],['M30 52L170 52M30 96L170 96M30 140L170 140M46 184L46 194M154 184L154 194'],[cir(146,30,5),'on'],[cir(130,30,5),'on'],['M46 24L92 24M46 36L92 36'],[cir(88,70,3),'k'],[cir(112,70,3),'k'],['M88 80C94 87 106 87 112 80'],[cir(146,118,5),'on'],[cir(130,118,5),'on'],['M46 112L92 112M46 124L92 124'],[box(44,152,24,20,3)],[box(78,152,24,20,3)],[box(112,152,24,20,3)]],
window:[[box(14,28,172,132,12),'f'],[arrow,'s','a'],[box(14,28,172,132,12)],['M14 56L186 56'],[cir(32,42,4),'k'],[cir(48,42,4),'k'],[cir(64,42,4),'k'],[cir(64,92,3),'k'],[cir(92,92,3),'k'],['M64 106C70 114 86 114 92 106'],[arrow,'','a']],
dino:[[dino,'f'],['M6 56L36 52L42 94L11 99Z','f','a'],[dino],[cir(53,42,2.8),'k'],['M6 56L36 52L42 94L11 99Z','','a'],['M13 65L18 64L19 69L14 70ZM25 66L33 65M15 78L20 77L21 82L16 83ZM27 79L35 78','','a']],
brain:[['M240 236C240 270 252 296 262 320L292 314C280 290 278 262 282 236Z','f'],[cereb,'f'],[hemi,'f'],['M240 240C240 270 252 296 262 320M292 314C284 298 280 284 279 262'],[cereb],['M292 236C310 226 332 228 346 238M288 248C308 240 328 244 342 252'],[hemi],
 ['M94 206C130 174 170 190 205 168S262 160 276 134'],['M206 44C190 70 222 85 205 108S190 135 205 160'],['M150 52C165 76 135 90 150 110S125 140 140 168'],['M106 74C118 98 95 108 108 128S88 150 100 174'],['M62 130C82 126 88 145 76 160'],['M250 50C240 75 268 82 255 105S285 120 300 106'],['M302 74C288 90 302 100 320 100'],['M340 140C315 133 305 150 288 150S262 172 284 188'],['M332 182C312 172 300 192 286 206'],['M118 224C150 203 175 222 205 205S245 200 256 184'],['M172 238C195 223 215 234 236 220'],['M225 122C240 128 232 144 248 142'],['M168 122C182 128 172 144 184 150']]
};
const BOX={brain:'0 0 400 330',monitor:'0 0 300 250',mail:'0 -30 200 200'};
const NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scratch=document.body.appendChild(document.createElementNS(NS,'svg'));scratch.style.cssText='position:absolute;width:0;height:0';
const pen=scratch.appendChild(document.createElementNS(NS,'path'));
/* redraw each line three times with a slightly shaky hand */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const shaky=d=>[0,1,2].map(()=>d.split(/(?=M)/).map(s=>{
  pen.setAttribute('d',s);const L=pen.getTotalLength(),n=Math.max(12,Math.round(L/5)),z=/Z/.test(s),a=rnd()*9,b=rnd()*9,A=L<30?.5:1.15;
  let o='';for(let i=0;i<=n;i++){const l=L*i/n,q=pen.getPointAtLength(l),e=z?i/n*Math.PI*2*Math.max(1,Math.round(L/69))*11:l;
    o+=(i?'L':'M')+(q.x+A*Math.sin(e/11+a)).toFixed(1)+' '+(q.y+A*Math.cos(e/(z?11:9)+b)).toFixed(1)}
  return o+(z?'Z':'')}).join(''));
const INK={};for(const k in D)INK[k]=D[k].map(([d,c='',g=''])=>({v:shaky(d),c,g}));
const live=[],seen=new IntersectionObserver(es=>es.forEach(e=>e.target.s.off=!e.isIntersecting),{rootMargin:'80px'});
document.querySelectorAll('[data-doodle]').forEach((el,n)=>{
  const k=el.dataset.doodle,s=document.createElementNS(NS,'svg');s.setAttribute('class','d');s.setAttribute('viewBox',BOX[k]||'0 0 200 200');s.setAttribute('aria-hidden','true');
  s.k=k;s.g=[];s.p=INK[k].map(o=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',o.v[0]);p.setAttribute('class',o.c);
    /* colour sits a little off the line, like a cheap print */
    const off=o.c=='f'?'translate(5 4)':'';if(off)p.setAttribute('transform',off);
    if(o.g)s.g.push([p,off]);s.append(p);return p});
  el.prepend(s);el.s=s;live.push(s);seen.observe(el);
  const hit=el.closest('a')||el;hit.addEventListener('pointerenter',()=>s.hot=1);hit.addEventListener('pointerleave',()=>s.hot=0);
  if(!calm)s.p.forEach((p,i)=>{if(p.getAttribute('class'))return;p.setAttribute('pathLength',1);
    p.animate([{strokeDasharray:'0 2',opacity:0},{opacity:1,offset:.02},{strokeDasharray:'1 2',opacity:1}],{duration:900,delay:n*70+i*30,easing:'cubic-bezier(.6,0,.2,1)',fill:'backwards'}).onfinish=()=>p.removeAttribute('pathLength')})});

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
    if(redraw)s.p.forEach((p,i)=>p.setAttribute('d',INK[s.k][i].v[bf]));
    if(act[s.k]){const m=act[s.k](t,s.hot);for(const[p,o]of s.g)p.setAttribute('transform',m+' '+o)}
    if(s.k=='brain'){const q=t*(s.hot?1.7:.85)%1,b=thump(q)+.55*thump(q-.2);s.style.transform=`scale(${1+b*.085},${1+b*.055}) rotate(${Math.sin(t*.7)*1.5}deg)`}}
  pull();requestAnimationFrame(frame)}

/* ---------- the cable ---------- */
const $=q=>document.querySelector(q),cable=[...document.querySelectorAll('#cable path')],knots=[...document.querySelectorAll('.knot')];
let map=[],total=0,shown=0;
function route(){
  const at=el=>{const b=el.getBoundingClientRect();return{x:b.left+scrollX,y:b.top+scrollY,w:b.width,h:b.height}};
  const mon=at($('nav .monitor i')),work=at($('#work')),rack=at($('#hobbies i')),g=parseFloat(getComputedStyle($('#work')).paddingLeft)/2,small=innerWidth<=760;
  const sway=g*.42,pts=[];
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
  for(let i=0,top=0;i<=300;i++){const l=total*i/300;top=Math.max(top,p.getPointAtLength(l).y);map.push([top,l])}
  knots.forEach((k,i)=>k.y=ks[i]);
  if(calm){knots.forEach(k=>k.classList.add('lit'));cable.forEach(p=>p.style.strokeDasharray='none')}else paint()}
function paint(){cable.forEach(p=>p.style.strokeDasharray=`${shown} ${total+20}`)}
function pull(){
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4,y=scrollY+innerHeight*(1-.26*Math.min(1,scrollY/innerHeight));
  let i=map.findIndex(m=>m[0]>y);const want=end||i<0?total:map[i][1];
  if(Math.abs(want-shown)<.5)return;shown+=(want-shown)*.12;paint();
  const tip=map[Math.min(300,Math.round(shown/total*300))][0];knots.forEach(k=>k.classList.toggle('lit',tip>=k.y-4))}
new ResizeObserver(route).observe(document.body);document.fonts?.ready.then(route);
if(!calm)requestAnimationFrame(frame);
