const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=k=>`<svg class="sticker" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#cal-${k}"/></svg>`;
const M=[{n:'شوربة عدس',e:'soup',k:266,p:14,c:38,f:6},{n:'سلطة حمص وفيتا',e:'plate',k:382,p:15,c:30,f:22},{n:'شكشوكة',e:'egg',k:320,p:18,c:14,f:21},{n:'فلافل',e:'falafel',k:333,p:13,c:32,f:18},{n:'كباب',e:'kebab',k:450,p:35,c:4,f:32}];
const G={k:2000,p:120,c:220,f:65},DN=['أحد','إثن','ثلا','أرب','خمي','جمع','سبت'];
const logs=Array.from({length:7},()=>[]),wat=Array(7).fill(0);let cur=6,consumed=false,activeTab="today";
const T=new Date(),dt=i=>{const d=new Date(T);d.setDate(T.getDate()-(6-i));return d};
$('#days').innerHTML=[0,1,2,3,4,5,6].map(i=>`<button data-i="${i}" class="${i==6?'on':''}">${DN[dt(i).getDay()]}<b>${dt(i).getDate()}</b></button>`).join('');
$('#chips').innerHTML=M.map((m,i)=>`<button class="chip" data-m="${i}">${ic(m.e)} ${m.n}</button>`).join('');
const sum=(a,k)=>a.reduce((s,m)=>s+m[k],0);
function render(){const L=logs[cur],k=sum(L,'k'),r=G.k-k;
$('#rem').textContent=consumed?k:Math.abs(r);$('#remt').textContent=consumed?'السعرات المتناولة':r<0?'سعرة فوق الهدف':'السعرات المتبقية';
$('#fg').style.strokeDashoffset=201*(1-Math.min(k/G.k,1));$('#pc').textContent=Math.round(k/G.k*100)+'%';
[['p','mp','bp'],['c','mc','bc'],['f','mf','bf']].forEach(([x,a,b])=>{const v=sum(L,x);$('#'+a).textContent=v+'غ';$('#'+b).style.width=Math.min(v/G[x]*100,100)+'%'});
$('#wv').textContent=wat[cur]*250+' مل';
$('#ml').innerHTML=L.length?L.map((m,i)=>`<li data-r="${i}">${ic(m.e)} ${m.n}<span>${m.k} سعرة</span></li>`).join(''):'<div class="empty">اضغط + أو اختر وجبة للتجربة</div>';
let s=0;for(let i=6;i>=0;i--){if(logs[i].length)s++;else break}
$('#stk').textContent=$('#stk0').textContent=s;const total=logs.reduce((n,l)=>n+l.length,0);$('#bd').textContent=[3,10,50,100,365,1000].filter(d=>s>=d).length+[5,50,500].filter(d=>total>=d).length+[1,3,10].filter(d=>wat.filter(v=>v>0).length>=d).length;
$('#bars').innerHTML=logs.map(l=>`<i data-empty="${!l.length}" title="${l.length?sum(l,'k')+' سعرة':'لا بيانات'}" style="height:${Math.max(4,Math.min(sum(l,'k')/G.k*100,100))}%"></i>`).join('')}
function add(i){logs[cur].push(M[i]);render()}
$('#chips').onclick=e=>{const b=e.target.closest('[data-m]');if(b){go('today');add(+b.dataset.m)}};
$('#ml').onclick=e=>{const b=e.target.closest('[data-r]');if(b&&confirm('حذف الوجبة من التجربة؟')){logs[cur].splice(+b.dataset.r,1);render()}};
$('#days').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;cur=+b.dataset.i;$$('#days button').forEach(x=>x.classList.toggle('on',x==b));render()};
$('#wp').onclick=()=>{wat[cur]++;render()};$('#wm').onclick=()=>{wat[cur]=Math.max(0,wat[cur]-1);render()};
const sheetDefault=$('#sheet-content').innerHTML;
function closeSheet(){ $('#sheet').classList.remove('on');$('#sheet').setAttribute('aria-hidden','true');$('#fab').classList.remove('x');$('#fab').setAttribute('aria-expanded','false'); }
function openSheet(){ $('#sheet-content').innerHTML=sheetDefault;$('#sheet').classList.add('on');$('#sheet').setAttribute('aria-hidden','false');$('#fab').classList.add('x');$('#fab').setAttribute('aria-expanded','true'); }
function go(n){activeTab=n;$$('.sc').forEach(s=>s.classList.toggle('on',s.dataset.s===n));$$('#tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.t===n);b.setAttribute('aria-pressed',String(b.dataset.t===n))});closeSheet();}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)go(b.dataset.t)};
$('#fab').onclick=()=>$('#sheet').classList.contains('on')?closeSheet():openSheet();
function method(i){const a=A[i];if(!a)return;$('#sheet-content').innerHTML=`<div class="sheet-info"><h3>${ic(a[0])} ${a[1]}</h3><p>${a[2]}</p><p>اختر وجبة توضيحية لتجربة التسجيل. البحث والكاميرا الحقيقيان داخل التطبيق.</p></div>${M.map((m,j)=>`<button class="demo-meal" data-meal="${j}">${ic(m.e)}${m.n}</button>`).join('')}<button class="sheet-back" data-back>رجوع إلى طرق الإضافة</button>`;}
$('#sheet').onclick=e=>{const b=e.target.closest('[data-a]'),m=e.target.closest('[data-meal]');if(b)method(+b.dataset.a);else if(m){go('today');add(+m.dataset.meal)}else if(e.target.closest('[data-back]'))openSheet();else if(e.target.id==='sheet')closeSheet()};
$$('[data-open]').forEach(b=>b.onclick=()=>{openSheet();method(+b.dataset.open)});
const energy=$('.card.en');energy.onclick=()=>{consumed=!consumed;render()};energy.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();energy.click()}};
$('#reset-demo').onclick=()=>{logs.forEach(l=>l.length=0);wat.fill(0);cur=6;consumed=false;$$('#days button').forEach(b=>b.classList.toggle('on',+b.dataset.i===6));$('#h').value=175;$('#w2').value=75;bmi();go('today');render()};
const order=['acc','body','prog','today'];let gesture=null,suppress=0;
const phone=$('.phone');phone.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||e.target.closest('button,input,.sheet'))return;gesture={x:e.clientX,y:e.clientY,id:e.pointerId}});
phone.addEventListener('pointercancel',()=>gesture=null);phone.addEventListener('pointerup',e=>{if(!gesture||e.pointerId!==gesture.id)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){const i=order.indexOf(activeTab);go(order[Math.max(0,Math.min(3,i+(dx>0?-1:1)))]);suppress=Date.now()+350}});
phone.addEventListener('click',e=>{if(Date.now()<suppress){e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$$('[data-tour]').forEach(b=>b.onclick=()=>{go(b.dataset.tour);$('.demo-stage').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})});
const W={7:[78,77.9,78.1,77.7,77.8,77.6,77.5],30:[79,78.9,78.7,78.5,78.8,78.2,78,77.8,77.6,77.5],90:[82,81.8,81.1,80.8,80.1,79.8,79.2,79,78.5,78.2,77.8,77.5]};
function chart(p){const d=W[p],mn=Math.min(...d),mx=Math.max(...d),pt=d.map((v,i)=>[5+i/(d.length-1)*220,8+(mx-v)/(mx-mn||1)*60]);
const l=pt.map(q=>q.join(',')).join(' ');$('#ch').innerHTML=`<polygon points="${l} 225,80 5,80" fill="#e9ece7"/><polyline points="${l}" fill="none" stroke="#668e77" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${pt.at(-1)[0]}" cy="${pt.at(-1)[1]}" r="4" fill="#211f26"/>`;$('#wl').textContent='· أدنى '+mn+' · أعلى '+mx+' كغم'}
$('#seg').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;$$('#seg button').forEach(x=>x.classList.toggle('on',x==b));chart(b.dataset.p)};chart(7);
function bmi(){const h=+$('#h').value,w=+$('#w2').value,b=w/((h/100)**2);$('#hv').textContent=h;$('#wv2').textContent=w;$('#bmi').textContent=b.toFixed(1);
$('#bl').textContent=b<18.5?'نقص وزن':b<25?'وزن صحي':b<30?'زيادة وزن':'سمنة';$('#bm').style.insetInlineStart=Math.min(Math.max((b-15)/25,0),1)*96+'%';
$('#fg2').style.transform=`scaleX(${Math.max(.7,Math.min(1.5,.7+(b-15)/25*.75)).toFixed(2)})`}
$('#h').oninput=$('#w2').oninput=bmi;bmi();
const A=[['kitchen','مطبخي','أضف المكونات اللي عندك مع كمياتها، وCal يقترح عليك وجبات قابلة للحساب.','var(--pe)'],['plate','منيو الأكلات','أصناف مصوّرة ومتنوعة. فلتر حسب المطبخ (عراقي، مصري، شامي، خليجي…) أو نوع الأكل.','var(--li)'],['camera','تصوير الوجبة','صوّر الطبق، أو امسح الباركود أو الملصق الغذائي، ويطلع لك تقدير تعدّله بنفسك.','#dfe9e2'],['book','المكتبة الغذائية','ابحث بالاسم أو الباركود، وسجّل 12 مغذيًا: سعرات، بروتين، ألياف، صوديوم، حديد وغيرها.','var(--ro)'],['bookmark','وصفاتي','احفظ وصفاتك وأعد تسجيلها بضغطة بدون ما تكتب المكونات من جديد.','var(--pe)']];
$('#wl2').innerHTML=A.map((a,i)=>`<button class="way" data-w="${i}"><span>${ic(a[0])}</span>${a[1]}</button>`).join('');
function way(i){const a=A[i];$$('.way').forEach((b,j)=>b.classList.toggle('on',i==j));$('#show').style.background=a[3];$('#show').innerHTML=`<div class="big">${ic(a[0])}</div><h3>${a[1]}</h3><p>${a[2]}</p>`}
$('#wl2').onclick=e=>{const b=e.target.closest('[data-w]');if(b)way(+b.dataset.w)};way(0);
const SD=[0,3,10,50,100,365,1000];
$('#medals').innerHTML=SD.slice(1).map(d=>`<div class="md" data-d="${d}"><div>${ic('badge')}<b>${d}</b>يوم</div></div>`).join('');
$('#sl').oninput=e=>{const d=SD[+e.target.value];$('#sv').textContent=d+' يوم';$$('.md').forEach(m=>m.classList.toggle('on',d>=+m.dataset.d))};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});document.documentElement.classList.add('motion-ready');$$('.rv').forEach(x=>io.observe(x));}
render();
