{
const META=[
[1,'課程總覽與臨床自然語言處理',1],
[2,'嵌入、Transformer 與 BERT',1],
[3,'文字生成、思維鏈與擴散模型',1],
[4,'代理人、工具使用與 AI 科學家',1],
[5,'醫學影像 I：CNN 與 U-Net',1],
[6,'醫學影像 II：視覺基礎模型與泛化',1],
[7,'可解釋性、Shapley 值與公平性',1],
[8,'網路醫學與圖神經網路',1],
[9,'知識圖譜與圖 Transformer',1],
[10,'小分子設計、結合預測與擾動圖譜',1],
[11,'影像－文字多模態與 CLIP',1],
[12,'法規、法律責任與資料隱私',1],
[13,'疾病風險預測與健康時間序列',1]
];
window.WEEKS=window.WEEKS||{};
const G=window.G;
const $=s=>document.querySelector(s);
const view=$('#view'),wl=$('#weeks'),side=$('#side'),scrim=$('#scrim'),bar=$('#bar');
let cur=0,store={};
try{store=JSON.parse(localStorage.getItem('aim2')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('aim2',JSON.stringify(store))}catch(e){}};
store.done=store.done||{};

const gl=k=>{const g=G[k];if(!g)return k;return '<b>'+g[0]+'</b>　<em>'+g[1]+(g[2]&&g[2]!==g[1]?'（'+g[2]+'）':'')+'</em><br>'+g[3]};
const box=(keys,title)=>{const d=document.createElement('div');d.className='nt';d.innerHTML='<h4>'+(title||'本段新名詞')+'</h4>'+keys.map(k=>'<div>'+gl(k)+'</div>').join('');return d};
const fillG=root=>root.querySelectorAll('[data-g]').forEach(d=>{d.innerHTML=gl(d.dataset.g)});
const scan=root=>{const seen=new Set(),order=[],groups=new Map();root.querySelectorAll('.t[data-k]').forEach(el=>{const k=el.dataset.k;if(!G[k]){console.warn('missing term',k);return}if(seen.has(k))return;seen.add(k);order.push(k);if(el.closest('.nostep'))return;let blk=el.closest('li')?el.closest('ul,ol'):el.closest('p,td,figcaption,.uniq,.flip,.grid2>div')||el.parentElement;if(blk.matches('td'))blk=blk.closest('table').closest('.scroll')||blk.closest('table');if(blk.closest('.flip'))blk=blk.closest('.flips,.recap');if(blk.closest('.uniq'))blk=blk.closest('.uniq');if(blk.closest('.grid2'))blk=blk.closest('.grid2');if(!groups.has(blk))groups.set(blk,[]);groups.get(blk).push(k)});groups.forEach((ks,blk)=>blk.after(box(ks)));return order};
window.AIM={G,gl,box,fillG};

/* sidebar */
const secs=()=>[...view.querySelectorAll('main section[id], section[id]')];
const drawSide=()=>{
 wl.innerHTML=META.map(([n,t,ok])=>{
  if(!ok)return '<li><div class="wk off"><i>第 '+n+' 週</i><span>'+t+'<em>準備中</em></span></div></li>';
  let inner='';
  if(n===cur){const ss=secs();const d=ss.filter(s=>store.done['w'+n+':'+s.id]).length;
   inner='<div class="prog" title="已讀 '+d+'／'+ss.length+' 節"><i style="width:'+(ss.length?d/ss.length*100:0)+'%"></i></div><ul class="toc">'+ss.map(s=>{const h=s.querySelector('h2');return '<li><a href="#week-'+n+'" data-sec="'+s.id+'">'+(h?h.textContent:s.id)+(store.done['w'+n+':'+s.id]?' <b>✓</b>':'')+'</a></li>'}).join('')+'</ul>'}
  return '<li><a class="wk'+(n===cur?' cur':'')+'" href="#week-'+n+'"><i>第 '+n+' 週</i><span>'+t+'</span></a>'+inner+'</li>'}).join('');
};
wl.addEventListener('click',e=>{const a=e.target.closest('a[data-sec]');if(a){e.preventDefault();const s=document.getElementById(a.dataset.sec);if(s)s.scrollIntoView();closeSide()}else if(e.target.closest('a.wk'))closeSide()});
const openSide=()=>{side.classList.add('open');scrim.classList.add('on')};
const closeSide=()=>{side.classList.remove('open');scrim.classList.remove('on')};
$('#openSide').addEventListener('click',openSide);scrim.addEventListener('click',closeSide);

/* scroll spy */
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%';const ss=secs();let id=ss[0]&&ss[0].id;ss.forEach(s=>{if(s.getBoundingClientRect().top<140)id=s.id});wl.querySelectorAll('a[data-sec]').forEach(a=>a.classList.toggle('on',a.dataset.sec===id))},{passive:true});

/* global interactions */
const pop=document.createElement('div');pop.className='pop';pop.hidden=true;document.body.appendChild(pop);
document.addEventListener('click',e=>{
 const t=e.target.closest('.t[data-k]');
 if(t){pop.innerHTML=gl(t.dataset.k);pop.hidden=false;const r=t.getBoundingClientRect();const w=Math.min(340,innerWidth-24);pop.style.width=w+'px';pop.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+scrollX))+'px';pop.style.top=(r.bottom+scrollY+8)+'px';return}
 pop.hidden=true;
 const f=e.target.closest('.flip');if(f){f.classList.toggle('on');return}
 const im=e.target.closest('figure img,.stepbody img');if(im){$('#lbi').src=im.src;$('#lb').classList.add('on');return}
 const a=e.target.closest('#view a[href^="#s"]');if(a){const s=document.getElementById(a.getAttribute('href').slice(1));if(s){e.preventDefault();s.scrollIntoView()}}
});
$('#lb').addEventListener('click',()=>$('#lb').classList.remove('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#lb').classList.remove('on');closeSide()}});

/* quiz */
const quiz=(n,Q)=>{const qz=view.querySelector('#quiz');if(!qz||!Q)return;const K='q'+n;let st=store[K]||{};
 qz.innerHTML=Q.map((q,i)=>'<div class="q" data-q="'+i+'"><p>'+(i+1)+'. '+q[0]+'</p>'+q[1].map((o,j)=>'<button type="button" class="opt" data-j="'+j+'">'+'ABCD'[j]+'. '+o+'</button>').join('')+'<div class="exp"></div></div>').join('');
 const show=(i,j)=>{const b=qz.querySelector('[data-q="'+i+'"]');const q=Q[i];b.classList.add('ans');b.querySelectorAll('.opt').forEach((o,k)=>{o.classList.toggle('right',k===q[2]);o.classList.toggle('wrong',k===j&&j!==q[2])});b.querySelector('.exp').innerHTML='<b style="color:'+(j===q[2]?'var(--ok)':'var(--bad)')+'">'+(j===q[2]?'答對了！':'再想想：正確答案是 '+'ABCD'[q[2]])+'</b>　'+q[3]};
 const sc=()=>{const k=Object.keys(st);view.querySelector('#sc').textContent='已作答 '+k.length+'／'+Q.length+'　答對 '+k.filter(i=>st[i]===Q[i][2]).length+' 題'};
 qz.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;const i=+b.closest('.q').dataset.q;if(i in st)return;st[i]=+b.dataset.j;store[K]=st;save();show(i,st[i]);sc()});
 Object.keys(st).forEach(i=>{if(Q[i])show(+i,st[i])});sc();
 const r=view.querySelector('#reset');if(r)r.addEventListener('click',()=>{st={};store[K]=st;save();qz.querySelectorAll('.q').forEach(b=>{b.classList.remove('ans');b.querySelectorAll('.opt').forEach(o=>o.classList.remove('right','wrong'))});sc()});
};

const loadScript=n=>new Promise(res=>{if(WEEKS[n])return res();const s=document.createElement('script');s.src='weeks/w'+n+'.js';s.onload=res;s.onerror=res;document.body.appendChild(s)});

const load=async n=>{
 if(n===cur)return;
 cur=n;store.last=n;save();
 view.innerHTML='<div class="loading">載入第 '+n+' 週……</div>';
 let html='';
 try{const r=await fetch('weeks/w'+n+'.html');html=await r.text()}catch(e){view.innerHTML='<div class="loading">無法載入第 '+n+' 週的內容。</div>';return}
 if(n!==cur)return;
 const prev=META.find(m=>m[0]===n-1&&m[2]),next=META.find(m=>m[0]===n+1&&m[2]);
 view.innerHTML='<main>'+html+'</main><div class="wrap weeknav">'+(prev?'<a href="#week-'+prev[0]+'">← 第 '+prev[0]+' 週：'+prev[1]+'</a>':'<span></span>')+(next?'<a href="#week-'+next[0]+'">第 '+next[0]+' 週：'+next[1]+' →</a>':'')+'</div>';
 $('#curTitle').textContent='第 '+n+' 週　'+META[n-1][1];
 document.title='AIM2 第 '+n+' 週｜'+META[n-1][1];
 const order=scan(view);
 view.querySelectorAll('[data-done]').forEach(c=>{const k='w'+n+':'+c.dataset.done;c.checked=!!store.done[k];c.addEventListener('change',()=>{store.done[k]=c.checked;save();drawSide()})});
 await loadScript(n);
 const W=WEEKS[n]||{};
 try{W.init&&W.init(view)}catch(e){console.error(e)}
 quiz(n,W.quiz);
 const glEl=view.querySelector('#gl');
 if(glEl){const all=[...order,...(W.extra||[]).filter(k=>!order.includes(k))];glEl.innerHTML=all.filter(k=>G[k]).map(k=>'<div data-g="'+k+'" data-s="'+G[k].join(' ').toLowerCase()+'"></div>').join('');fillG(glEl);
  const gs=view.querySelector('#gs');if(gs)gs.addEventListener('input',e=>{const v=e.target.value.trim().toLowerCase();glEl.querySelectorAll('[data-g]').forEach(d=>d.hidden=v&&!d.dataset.s.includes(v))})}
 try{renderMathInElement(view,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}
 drawSide();scrollTo(0,0);
};
const route=()=>{const m=location.hash.match(/^#week-(\d+)$/);let n=m?+m[1]:(store.last||1);if(!META[n-1]||!META[n-1][2])n=1;load(n)};
addEventListener('hashchange',route);
drawSide();route();
}
