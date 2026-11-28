(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],C=CONFIG,sleep=ms=>new Promise(r=>setTimeout(r,ms)),rnd=(a,b)=>a+Math.random()*(b-a);
const go=id=>{$$('.scene').forEach(s=>s.classList.toggle('on',s.id===id));const e=$('#'+id);if(e)e.scrollTop=0};
// ---------- file helpers: ekstensi dicari otomatis
const EX={img:['jpg','jpeg','png','webp','JPG','JPEG','PNG','svg'],aud:['mp3','m4a','wav','ogg','MP3'],vid:['mp4','webm','mov','MP4']};
const cands=(p,k)=>p?(/\.[A-Za-z0-9]{2,4}$/.test(p)?[p]:EX[k].map(e=>p+'.'+e)):[];
const RES={};
function resolveImg(p){if(!p)return Promise.resolve(null);if(RES[p]!==undefined)return Promise.resolve(RES[p]);const c=cands(p,'img');return new Promise(res=>{let i=0;const t=()=>{if(i>=c.length){RES[p]=null;res(null);return}const im=new Image();im.onload=()=>{RES[p]=c[i];res(c[i])};im.onerror=()=>{i++;t()};im.src=c[i]};t()})}
const nameOf=p=>p.split('/').pop(),dirOf=p=>p.replace(/\/[^/]*$/,'');
function mkImg(p,fb){const im=new Image();im.alt='';resolveImg(p).then(u=>{if(u)im.src=u;else{const d=document.createElement('div');d.className='ph';d.textContent=fb||('Taruh '+nameOf(p)+'.jpg di '+dirOf(p));im.replaceWith(d)}});return im}
// ---------- efek
function burst(x,y,n,o={}){const{chars=['✦'],colors=['#E9C88A'],dist=[60,160],size=[10,22],dur=[900,1500]}=o;for(let i=0;i<n;i++){const s=document.createElement('span'),a=rnd(0,6.283),d=rnd(...dist);
 if(o.imgs){const im=new Image();im.src=o.imgs[i%o.imgs.length];im.style.cssText=`width:${rnd(...size)}px;display:block;filter:drop-shadow(0 3px 8px #0009)`;im.onerror=()=>{s.textContent='😊';s.style.fontSize='34px'};s.append(im);s.style.cssText=`left:${x}px;top:${y}px`}else{s.textContent=chars[i%chars.length];s.style.cssText=`left:${x}px;top:${y}px;font-size:${rnd(...size)}px;color:${colors[i%colors.length]}`}
 $('#fx').append(s);s.animate([{transform:'translate(-50%,-50%) scale(.3) rotate(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+30}px)) scale(1) rotate(${rnd(-360,360)}deg)`,opacity:0}],{duration:rnd(...dur),easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>s.remove()}}
function dot(x,y){const s=document.createElement('span'),z=rnd(2,6),c=['#fff','#E9C88A','#A9C9F5','#F4C7D7'][Math.floor(rnd(0,4))];s.style.cssText=`left:${x}px;top:${y}px;width:${z}px;height:${z}px;border-radius:50%;background:${c};box-shadow:0 0 ${z*3}px ${z}px ${c}99`;$('#fx').append(s);s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${rnd(-40,10)}px),calc(-50% + ${rnd(10,60)}px)) scale(0)`,opacity:0}],{duration:rnd(700,1300),easing:'ease-out'}).onfinish=()=>s.remove()}
const trail=el=>setInterval(()=>{const r=el.getBoundingClientRect();if(r.right<0||r.left>innerWidth)return;for(let k=0;k<2;k++)dot(r.left+r.width*rnd(.08,.2),r.top+r.height*(.5+rnd(-.14,.14)))},45);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;setTimeout(()=>t.classList.add('show'),+t.dataset.d||0);io.unobserve(t)}}),{threshold:.15});
const rv=(el,d)=>{el.classList.add('rv');el.dataset.d=d;io.observe(el)};
const corner=p=>`<svg class="cn ${p}" viewBox="0 0 56 56"><path d="M4 52V16Q4 4 16 4H52" fill="none" stroke="#E9C88A" stroke-width="2.4" stroke-linecap="round"/><path d="M11 52V20Q11 11 20 11H52" fill="none" stroke="#E9C88A" stroke-width="1" opacity=".55"/><path d="M24 24Q34 28 40 40" stroke="#E9C88A" fill="none" stroke-width="1.2"/><ellipse cx="35" cy="35" rx="5" ry="2.2" fill="#4C9A7D" transform="rotate(45 35 35)"/><g transform="translate(17 17)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-6.5" rx="3.6" ry="6" fill="#F4C7D7" stroke="#E9C88A" stroke-width=".6" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#E9C88A"/></g></svg>`;
const addCorners=el=>el.insertAdjacentHTML('afterbegin',['tl','tr','bl','br'].map(corner).join(''));
// ---------- merpati origami
const dove=()=>`<svg class="dove" viewBox="0 -20 220 160"><g class="tl"><polygon points="12,96 74,68 86,100" fill="#e6ecf9"/><polygon points="12,96 86,100 48,108" fill="#c8d4ec"/></g><g class="wing wb"><polygon points="118,64 142,6 40,-8" fill="#c6d3ee"/><polygon points="118,64 40,-8 84,70" fill="#b3c4e4"/><polygon points="118,64 142,6 162,48" fill="#d2dcf2"/><path d="M118 64L40 -8" stroke="#8fa3cc" stroke-opacity=".5" stroke-width=".8"/></g><g class="bd"><polygon points="74,68 122,54 112,96 86,100" fill="#fff"/><polygon points="122,54 152,50 146,86 112,96" fill="#eef2fb"/><polygon points="86,100 112,96 146,86 120,110" fill="#c5d2ea"/><g class="hd"><polygon points="152,50 170,42 168,70 146,86" fill="#e3eaf7"/><polygon points="170,42 188,52 168,70" fill="#fff"/><polygon points="188,52 206,63 184,64" fill="#E9C88A"/><polygon points="168,70 188,52 184,64" fill="#d3ddf0"/><circle cx="177" cy="55" r="2" fill="#101A35"/></g></g><g class="wing"><polygon points="114,68 134,12 30,-2" fill="#fff"/><polygon points="114,68 30,-2 78,72" fill="#e0e8f8"/><polygon points="114,68 134,12 156,52" fill="#f4f7fc"/><path d="M114 68L30 -2M114 68L134 12" stroke="#8fa3cc" stroke-opacity=".5" stroke-width=".8"/></g></svg>`;
function pathKF(P,N,o){const bz=t=>{const u=1-t;return[u*u*u*P[0][0]+3*u*u*t*P[1][0]+3*u*t*t*P[2][0]+t*t*t*P[3][0],u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1]]},kf=[];
 for(let i=0;i<=N;i++){const t=i/N,[x,y]=bz(t),[x2,y2]=bz(Math.min(1,t+.012)),env=Math.min(t/.05,1)*Math.min((1-t)/.1,1),ang=Math.max(-o.rot,Math.min(o.rot,Math.atan2(y2-y,x2-x)*57.296))*(t>.9?(1-t)/.1:1);
  kf.push({transform:`translate(${x}px,${y+Math.sin(t*6.283*o.f)*o.a*env}px) rotate(${ang+Math.cos(t*6.283*o.f)*o.r*env+(o.roll?Math.sin(t*6.283)*o.roll:0)}deg)`,offset:t})}return kf}
// ---------- audio
const au=new Audio();au.loop=!!C.loop;au.preload='metadata';let cur=-1,ac=[],ai=0,want=false,resume=false;
const tmf=t=>isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
const msg=t=>$('#amsg').textContent=t;
const IC={play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',re:'<svg viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>'};
function sync(){const pl=!au.paused&&!au.ended;document.body.classList.toggle('playing',pl);$('#radio').classList.toggle('playing',pl);$$('[data-act=toggle]').forEach(b=>b.innerHTML=pl?IC.pause:IC.play);$$('[data-act=restart]').forEach(b=>b.innerHTML=IC.re);$$('.pbar').forEach(p=>p.value=au.duration?au.currentTime/au.duration*1000:0);$$('.tcur').forEach(e=>e.textContent=tmf(au.currentTime));$$('.tdur').forEach(e=>e.textContent=tmf(au.duration));$$('.vol').forEach(v=>v.value=au.volume);$('#knob').style.transform=`rotate(${au.volume*270-135}deg)`;$$('.ptitle').forEach(e=>e.textContent=cur<0?'—':C.music[cur].title);$$('.part').forEach(e=>e.textContent=cur<0?'':C.music[cur].artist);$$('.mc').forEach((m,i)=>{m.classList.toggle('sel',i===cur);$('em',m).textContent=i===cur?(pl?'♪ memutar':'dipilih'):'pilih'})}
['play','pause','ended','timeupdate','loadedmetadata','volumechange'].forEach(e=>au.addEventListener(e,sync));
au.addEventListener('error',()=>{if(cur<0)return;if(ai<ac.length-1){ai++;au.src=ac[ai];au.load();if(want)au.play().catch(()=>{})}else msg('File lagu belum ditemukan: '+C.music[cur].src+'.mp3')});
function startPlay(){if(cur<0){msg('Pilih salah satu lagu dulu ♡');return}msg('');want=true;$('#go2').disabled=false;au.play().catch(()=>{})}
const act={toggle(){if(!au.paused&&!au.ended){want=false;au.pause()}else startPlay()},restart(){if(cur<0){msg('Pilih salah satu lagu dulu ♡');return}au.currentTime=0;startPlay()}};
$$('[data-act]').forEach(b=>b.onclick=()=>act[b.dataset.act]());
$$('.pbar').forEach(p=>p.oninput=()=>{if(au.duration)au.currentTime=p.value/1000*au.duration});
$$('.vol').forEach(v=>v.oninput=()=>au.volume=+v.value);
$('#eq').innerHTML='<i></i>'.repeat(12);$$('#eq i').forEach((e,i)=>e.style.animationDelay=(-i*.11)+'s');
C.music.forEach((m,i)=>{const d=document.createElement('div');d.className='mc';d.innerHTML='<div class="cv"></div><div><b></b><small></small></div><em>pilih</em>';$('.cv',d).append(mkImg(m.cover,'♪'));$('b',d).textContent=m.title;$('small',d).textContent=m.artist;
 d.onclick=()=>{au.pause();want=false;cur=i;ac=cands(m.src,'aud');ai=0;au.src=ac[0];au.load();msg('');$('#mcv').replaceChildren(mkImg(m.cover,'♪'));sync()};$('#cards').append(d)});
// ---------- transisi
async function curtain(fn){const c=$('#cu');c.style.transition='transform 1.1s cubic-bezier(.7,0,.3,1)';c.style.transform='translateY(0)';await sleep(1150);fn();await sleep(300);burst(innerWidth/2,innerHeight*.6,14,{chars:['✦'],dist:[80,260]});c.style.transition='transform 1.9s cubic-bezier(.6,0,.2,1)';c.style.transform='translateY(-105%)';await sleep(2000);c.style.transition='none';c.style.transform='translateY(100%)'}
async function split(fn){const a=$('#sa'),b=$('#sb');[a,b].forEach(e=>e.style.transition='transform 1s cubic-bezier(.7,0,.3,1)');a.style.transform=b.style.transform='translateY(0)';await sleep(1050);fn();await sleep(250);[a,b].forEach(e=>e.style.transition='transform 1.9s cubic-bezier(.65,0,.2,1)');a.style.transform='perspective(800px) translateY(-101%) rotateX(25deg)';b.style.transform='perspective(800px) translateY(101%) rotateX(-25deg)';await sleep(2000);[a,b].forEach(e=>e.style.transition='none');a.style.transform='translateY(-101%)';b.style.transform='translateY(101%)'}
// ---------- scene 1
async function load(){const list=[C.mainPhoto,...C.memories.map(m=>m.image),...C.music.map(m=>m.cover),...(C.burstStickers||[])];let d=0;const set=()=>{const p=Math.round(d/list.length*100);$('#lbf').style.width=p+'%';$('#lp').textContent=p+'%'};set();await Promise.all([...list.map(p=>resolveImg(p).then(()=>{d++;set()})),sleep(1300)]);await sleep(300);await $('#load').animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.12)'}],{duration:800,fill:'forwards'}).finished;go('s2')}
// ---------- scene 2 -> 3
$('#go2').onclick=async()=>{await $('#s2').animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.7)'}],{duration:700,fill:'forwards'}).finished;$('#mini').hidden=false;scene3()};
async function scene3(){go('s3');const W=innerWidth,H=innerHeight,w=Math.min(250,W*.4),h=w*.727,dv=$('#dv1'),he=$('#heart');dv.style.width=w+'px';dv.innerHTML=dove();
 const hs=Math.min(190,W*.28),hx=W*.64,hy=H*.42;he.style.cssText=`width:${hs}px;left:${hx}px;top:${hy}px`;he.classList.remove('beat');he.getAnimations().forEach(a=>a.cancel());
 const tx=hx-hs*.42-w*.93,ty=hy-h*.5+hs*.04;
 const kf=pathKF([[-w-60,H*.72],[W*.16,H*.02],[W*.34,H*.8],[tx,ty]],90,{rot:30,f:5,a:16,r:8});
 const a=dv.animate(kf,{duration:6200,easing:'linear',fill:'forwards'});const tr=trail(dv);
 await sleep(4700);
 const hp=he.animate([{transform:'translate(-50%,-50%) scale(0) rotate(-25deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.3) rotate(6deg)',opacity:1,offset:.6},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1}],{duration:420,easing:'ease-out',fill:'forwards'});
 burst(hx,hy,14,{chars:['✦'],colors:['#E9C88A','#fff'],dist:[40,120],size:[10,20]});await hp.finished;he.classList.add('beat');
 await a.finished;clearInterval(tr);he.classList.remove('beat');
 $('#s3').animate([{transform:'translate(0,0)'},{transform:'translate(-8px,4px)'},{transform:'translate(7px,-5px)'},{transform:'translate(-4px,2px)'},{transform:'translate(0,0)'}],{duration:320});
 he.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(-50%,-50%) scale(1.35)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(2.4)',opacity:0}],{duration:700,fill:'forwards'});
 dv.animate([{transform:`translate(${tx}px,${ty}px) rotate(0deg)`,opacity:1},{transform:`translate(${tx-110}px,${ty-50}px) rotate(-26deg)`,opacity:1,offset:.3},{transform:`translate(${tx-250}px,${ty+300}px) rotate(-80deg)`,opacity:0}],{duration:1600,easing:'ease-in',fill:'forwards'});
 if(C.burstStickers&&C.burstStickers.length)burst(hx,hy,24,{imgs:C.burstStickers,dist:[90,340],size:[44,96],dur:[1400,2400]});else burst(hx,hy,34,{chars:['😊'],dist:[90,340],size:[18,42],dur:[1300,2300]});
 burst(hx,hy,40,{chars:['✦','♥','·'],colors:['#E9C88A','#D94F72','#A9C9F5'],dist:[60,300],size:[8,20]});
 await sleep(2800);scene4()}
// ---------- scene 4
async function scene4(){go('s4');$('#nm').textContent=C.recipientName;$('#dt').textContent=C.birthdayDate;const mf=$('#mf');if(!$('.cn',mf))addCorners(mf);$('#mp').replaceChildren(mkImg(C.mainPhoto));const ck=$('#cake');ck.classList.add('go');
 [-44,0,44].forEach((x,i)=>{const c=document.createElement('div');c.className='cd';c.style.cssText=`left:calc(50% + ${x}px);animation-delay:${3.4+i*.5}s`;c.innerHTML='<span class="fm"></span>';ck.append(c)});
 await sleep(5400);$$('.cd',ck).forEach(c=>c.classList.add('on'));const r=ck.getBoundingClientRect();for(let i=0;i<4;i++){burst(r.left+r.width/2,r.top+r.height*.4,5,{chars:['✦','·'],colors:['#E9C88A','#fff'],dist:[40,110],size:[8,16]});await sleep(300)}
 const sh=id=>{const e=$(id);e.hidden=false;void e.offsetWidth;e.classList.add('show')};
 sh('#hb');await sleep(1300);sh('#nm');await sleep(1200);sh('#dt');await sleep(1500);sh('#mf');await sleep(1500);sh('#go4')}
$('#go4').onclick=()=>curtain(()=>{buildStory();go('story')});
// ---------- lightbox foto
let busy=false,lbCard=null;const VAR=['pol','cls','rnd','gld','flr','tape'];
async function openLB(i,card,v){if(busy)return;busy=true;lbCard=card;const m=C.memories[i],lx=$('#lx'),f=$('#lxf'),cv=$('#lxc'),cap=$('#lxcap'),fg=$('#lxg'),bg=$('#lxbg'),ph=$('#lxph');
 [lx,f,cv,cap,fg,bg].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));f.className='lxf '+v;if(!$('.cn',f))addCorners(f);cap.textContent=m.caption;cap.style.opacity=0;cv.style.clipPath='inset(0)';$('#story').style.overflow='hidden';
 const u=await resolveImg(m.image);if(u){fg.style.backgroundImage=bg.style.backgroundImage=`url("${u}")`;ph.style.display='none'}else{fg.style.backgroundImage=bg.style.backgroundImage='none';ph.style.display='flex';ph.textContent='Taruh '+nameOf(m.image)+'.jpg di '+dirOf(m.image)}
 lx.style.display='flex';lx.animate([{opacity:0},{opacity:1}],{duration:350});
 const fr=f.getBoundingClientRect(),r=card.getBoundingClientRect();
 await f.animate([{transform:`translate(${r.left+r.width/2-fr.left-fr.width/2}px,${r.top+r.height/2-fr.top-fr.height/2}px) scale(${r.width/fr.width},${r.height/fr.height})`,opacity:.5},{transform:'none',opacity:1}],{duration:800,easing:'cubic-bezier(.2,.9,.3,1)'}).finished;
 cv.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:1100,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});
 fg.animate([{transform:'scale(1.35)',opacity:.3},{transform:'scale(1)',opacity:1}],{duration:1500,delay:150,easing:'ease-out',fill:'both'});
 const c=f.getBoundingClientRect();burst(c.left+c.width/2,c.top+c.height*.45,16,{chars:['✦','♡'],colors:['#E9C88A','#F4C7D7','#fff'],dist:[80,220]});
 await sleep(900);cap.style.opacity=1;cap.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:700});busy=false}
async function closeLB(){const lx=$('#lx');if(busy||lx.style.display!=='flex')return;busy=true;const f=$('#lxf'),cv=$('#lxc'),cap=$('#lxcap');
 cap.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'});
 cv.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:800,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});await sleep(850);
 const fr=f.getBoundingClientRect(),r=lbCard.getBoundingClientRect();
 await f.animate([{transform:'none',opacity:1},{transform:`translate(${r.left+r.width/2-fr.left-fr.width/2}px,${r.top+r.height/2-fr.top-fr.height/2}px) scale(${r.width/fr.width},${r.height/fr.height})`,opacity:.3}],{duration:650,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).finished;
 await lx.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).finished;lx.style.display='none';[lx,f].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));$('#story').style.overflow='';busy=false}
$('#lxb').onclick=closeLB;$('#lxx').onclick=closeLB;addEventListener('keydown',e=>{if(e.key==='Escape')closeLB()});
// ---------- story
let built=false,nf=0;
function buildStory(){if(built)return;built=true;$('#gt').textContent=C.greetingTitle;C.greeting.forEach((t,i)=>{const p=document.createElement('p');p.textContent=t;$('#gb').append(p);rv(p,i*900+600)});
 const al=$('#album');C.memories.forEach((m,i)=>{const v=VAR[i%6],d=document.createElement('div');d.className='mem '+v;d.innerHTML='<div class="fa"><b>♡</b><span>Tekan untuk membuka kenangan</span></div>';d.onclick=()=>openLB(i,d,v);al.append(d)});
 const FL=[{x:80,y:90,r:[{a:[0,72,144,216,288],rx:14,ry:17,d:11,f:'#D94F72'},{a:[36,108,180,252,324],rx:11,ry:13,d:6,f:'#E8708F'},{a:[0],rx:6,ry:7,d:1,f:'#B83A5C'}]},
 {x:118,y:62,r:[{a:[-24,24],rx:11,ry:26,d:17,f:'#F4A9C0'},{a:[0],rx:12,ry:28,d:18,f:'#E48AA6'}]},
 {x:155,y:98,c:'#E9C88A',cr:7,r:[{a:[0,30,60,90,120,150,180,210,240,270,300,330],rx:5,ry:16,d:16,f:'#fff'}]},
 {x:192,y:64,c:'#D94F72',r:[{a:[0,72,144,216,288],rx:11,ry:15,d:13,f:'#F8D3DF'}]},
 {x:228,y:94,r:[{a:[0,45,90,135,180,225,270,315],rx:15,ry:17,d:12,f:'#F4C7D7'},{a:[22,67,112,157,202,247,292,337],rx:12,ry:14,d:8,f:'#F0A6BD'},{a:[0,60,120,180,240,300],rx:9,ry:10,d:4,f:'#FFF6ED'}]}];
 const fw=(f,i)=>{const sx=150+(f.x-150)*.35,my=(f.y+300)/2,pet=f.r.map(r=>r.a.map(a=>`<g transform="rotate(${a})"><ellipse class="petal" cx="0" cy="${-r.d}" rx="${r.rx}" ry="${r.ry}" fill="${r.f}" stroke="#0002" stroke-width=".6"/></g>`).join('')).join('');return `<g class="fw" data-i="${i}"><g class="stem"><path d="M${f.x} ${f.y} Q${f.x} ${my} ${sx} 300" stroke="#4f8a5b" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${(f.x+sx)/2+12}" cy="${my+10}" rx="14" ry="6" fill="#5fa06c" transform="rotate(-30 ${(f.x+sx)/2+12} ${my+10})"/><g transform="translate(${f.x} ${f.y}) scale(.8)"><circle r="30" fill="transparent"/>${pet}${f.c?`<circle r="${f.cr||5}" fill="${f.c}"/>`:''}</g></g></g>`};
 $('#jar').innerHTML=`<defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#A9C9F5" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient></defs><ellipse cx="150" cy="330" rx="100" ry="8" fill="#000" opacity=".3"/>${FL.map(fw).join('')}<path d="M85 160Q60 175 60 215L60 305Q60 325 85 325L215 325Q240 325 240 305L240 215Q240 175 215 160Z" fill="url(#gl)" stroke="#ffffffaa" stroke-width="2.5"/><rect x="88" y="148" width="124" height="14" rx="6" fill="#E9C88A" opacity=".85"/><path d="M76 200Q72 250 76 300" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 $$('.fw',$('#jar')).forEach(g=>g.onclick=()=>{if(g.classList.contains('open'))return;g.classList.add('open','pop');setTimeout(()=>g.classList.remove('pop'),700);const r=g.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.25,16,{chars:['✦','❀','·'],colors:['#F4C7D7','#E9C88A','#fff'],dist:[30,110],size:[8,18]});$('#fl').textContent=C.flowerLines[+g.dataset.i]||'';if(++nf===5)setTimeout(()=>{const f=$('#fdone');f.textContent=C.flowersDone;f.classList.add('show');const b=$('#go8');b.hidden=false;void b.offsetWidth;b.classList.add('show')},900)})}
// ---------- scene 9
$('#go8').onclick=async()=>{go('s9');const s=$('#s9');s.innerHTML='<div class="dvw" id="dv2"></div>';const W=innerWidth,H=innerHeight,w=Math.min(250,W*.42),d=$('#dv2');d.style.width=w+'px';d.innerHTML=dove();
 const a=d.animate(pathKF([[-w-60,H*.9],[W*.25,H*1.05],[W*.5,-H*.08],[W+w+60,H*.06]],110,{rot:38,f:4,a:14,r:10,roll:16}),{duration:7000,easing:'linear',fill:'forwards'});const tr=trail(d);
 await a.finished;clearInterval(tr);await sleep(300);s.innerHTML='';go('s10');vframe($('#vf1'),C.videos.first,C.videoTitle,C.videoCaption,C.videos.posterFirst)};
function vframe(host,src,title,cap,poster,alt){host.innerHTML=`<div class="vwrap"><h3 class="grad"></h3><div class="orn"></div><div class="vbox"><video controls playsinline preload="metadata"></video><div class="vmsg"></div></div><p class="vcap"></p></div>`;const w=$('.vwrap',host);addCorners(w);const v=$('video',host),m=$('.vmsg',host);$('h3',host).textContent=title;$('.vcap',host).textContent=cap;
 if(poster)mkPoster(v,poster);const list=[...cands(src,'vid'),...cands(alt,'vid')];let i=0;
 v.onerror=()=>{i++;if(i<list.length){v.src=list[i];return}m.style.display='flex';m.textContent='Video belum dimasukkan. Taruh file di '+dirOf(src)+'/'+nameOf(src)+'.mp4'+(alt?' (atau '+nameOf(alt)+'.mp4)':'');host.dispatchEvent(new Event('vfail'))};v.src=list[0];
 v.addEventListener('play',()=>{if(!au.paused){au.pause();resume=true}});['pause','ended'].forEach(e=>v.addEventListener(e,()=>{if(resume){resume=false;au.play().catch(()=>{})}}));return v}
function mkPoster(v,p){resolveImg(p).then(u=>{if(u)v.poster=u})}
// ---------- scene 11/12
$('#go10').onclick=()=>split(()=>{$$('video').forEach(v=>v.pause());scene12();go('s12')});
let b12=false;function scene12(){if(b12)return;b12=true;$('#ft').textContent=C.finalTitle;$('#fs').textContent=C.finalSubtitle;rv($('#fs'),400);
 for(let i=0;i<14;i++){const h=document.createElement('span');h.textContent='♥';h.style.cssText=`left:${rnd(2,96)}%;font-size:${rnd(14,38)}px;animation-duration:${rnd(9,18)}s;animation-delay:-${rnd(0,14)}s`;$('#hearts').append(h)}
 C.finalMessage.forEach((t,i)=>{const p=document.createElement('p');p.textContent=t;$('#fm').append(p);rv(p,i*350)});
 const host=$('#vf2'),v=vframe(host,C.videos.final,C.videoTitle,C.videoCaption,C.videos.posterFinal,C.videos.first);
 let done=false;const fin=()=>{if(done)return;done=true;const c=$('#cl');c.textContent=C.closing;c.classList.add('show');c.scrollIntoView({behavior:'smooth',block:'center'});const iv=setInterval(()=>{const s=document.createElement('span');s.textContent=['❀','✿','♡'][Math.floor(rnd(0,3))];s.style.cssText=`left:${rnd(0,innerWidth)}px;top:-20px;font-size:${rnd(14,26)}px;color:#F4C7D7`;$('#fx').append(s);s.animate([{transform:'translateY(0) rotate(0)',opacity:.9},{transform:`translateY(${innerHeight+40}px) translateX(${rnd(-80,80)}px) rotate(${rnd(90,360)}deg)`,opacity:.3}],{duration:rnd(6000,10000),easing:'linear'}).onfinish=()=>s.remove()},500);setTimeout(()=>clearInterval(iv),30000)};
 v.addEventListener('ended',fin);host.addEventListener('vfail',()=>setTimeout(fin,1500))}
sync();load();
})();
