window.WEEKS=window.WEEKS||{};
{
const Q=[
['網路（圖）最基本的兩個組成元素是什麼？',['節點與邊','權重與偏誤','節點與標籤','路徑與迴圈'],0,'節點代表系統中的「東西」（人、蛋白質、醫院），邊代表它們之間的「關係」。講義第 5–7 頁。'],
['「預測一個新分子可能治療哪些疾病」屬於哪一類圖上任務？',['節點分類','連結預測','社群偵測','圖分類'],1,'這是在預測「藥物節點」與「疾病節點」之間是否存在一條邊，屬於連結預測（講義第 14 頁）。'],
['Barabási 等人提出的「疾病模組假說」主張：',['疾病基因隨機散布在網路各處','與同一疾病相關的細胞元件傾向聚集在網路的同一鄰近區域','每個疾病只由一個基因造成','網路的度數分布一定是常態分布'],1,'疾病模組假說：與疾病相關的元件聚集在網路的同一區域；再加上局部假說（同疾病蛋白質傾向彼此交互作用），構成「連坐原則」的理論基礎（講義第 24–25 頁）。'],
['鄰居評分 f=Wy 的主要缺點是什麼？',['無法處理加權網路','無法區分「3 個鄰居中有 1 個陽性」和「2 個鄰居中有 1 個陽性」','計算量太大','需要大量標註資料'],1,'只數陽性鄰居的個數時，兩者分數相同。除以度數（f=D⁻¹Wy）改成看「比例」就能區分（講義第 32–33 頁）。'],
['矩陣 P=D⁻¹W 的意義是什麼？',['對稱正規化的鄰接矩陣','隨機漫步的馬可夫轉移矩陣','鄰接矩陣的反矩陣','標籤向量'],1,'P 的每一列加總為 1，P_ij 是隨機漫步者從節點 i 沿邊走到 j 的機率（講義第 34 頁）。'],
['[P²]_ij 代表什麼？',['節點 i 和 j 的度數相乘','從 i 走兩步到 j 的機率','i 與 j 之間最短路徑長度','兩個節點嵌入的內積'],1,'P² 的元素是所有中間節點 k 的機率乘積加總，代表兩步可達的機率（講義第 35–37 頁）。講義也提到距離通常取 r&lt;4，超過 2 有時反而讓表現變差。'],
['標籤擴散的迭代式 f⁽ʳ⁺¹⁾=(1−λ)y+λWf⁽ʳ⁾ 中，λ 的角色是什麼？',['學習率','鄰居資訊與自身初始標籤之間的權衡','正規化強度','收斂的門檻值'],1,'λ 越大越「聽鄰居的」，越小越堅持自己的初始標籤；實務上用交叉驗證選擇（講義第 41–42、48 頁）。'],
['為什麼標籤擴散前通常要先正規化 W？',['為了讓矩陣變成稀疏矩陣','為了確保譜半徑不超過 1，迭代才會收斂','為了讓標籤變成 0 或 1','為了加快矩陣乘法'],1,'只有當 W 的特徵值都落在 [−1,1]（譜半徑 ρ(W)≤1）時，無窮級數才會收斂；因此使用 S=D^(−1/2)WD^(−1/2) 或 P=D⁻¹W（講義第 44–46 頁）。'],
['標籤擴散的收斂解 f=(1−λ)(I−λS)⁻¹y 可以怎麼解讀？',['只看直接鄰居的分數','所有長度路徑的加權總和，越遠的路徑權重越小','最短路徑長度的倒數','節點度數的排名'],1,'λ^r 隨路徑長度 r 衰減，所以 f_i 高代表 i 透過許多條短路徑連到陽性節點（講義第 45、47 頁）。'],
['節點嵌入（node embedding）的核心目標是什麼？',['把節點的標籤變成 0/1','讓網路中相似的節點在向量空間中也靠得近','壓縮鄰接矩陣以節省儲存空間','找出網路中的最短路徑'],1,'嵌入要讓嵌入空間的相似度（例如內積 z_uᵀz_v）近似網路中的相似度（講義第 55–60 頁）。'],
['DeepWalk／node2vec 這類「淺層嵌入」方法，用什麼方式定義兩個節點的相似度？',['兩節點的度數差','是否在同一條隨機漫步中一起出現','是否有相同的節點標籤','節點編號的距離'],1,'核心等式是 z_uᵀz_v ≈ u 與 v 在隨機漫步中共同出現的機率；本質上就是把隨機漫步當「句子」跑 word2vec（講義第 66–70 頁）。'],
['node2vec 中的廣度優先（BFS）與深度優先（DFS）傾向，差別在於：',['BFS 捕捉局部結構，DFS 捕捉較大範圍的社群','BFS 比較快，DFS 比較準','BFS 只能用在有向圖','兩者完全等價'],0,'BFS 式的漫步留在起點附近（局部結構／結構角色），DFS 式的漫步往遠處走（較大的社群結構）（講義第 67 頁）。'],
['把鄰接矩陣與特徵矩陣直接接起來丟進全連接神經網路，為什麼不是好方法？',['參數量隨節點數成長、無法套用到不同大小的圖、對節點順序不具不變性','因為鄰接矩陣一定是稀疏的','因為無法使用 GPU','因為無法做反向傳播'],0,'講義第 75 頁列出這三個問題；GNN 以共用權重的鄰域彙整解決。'],
['GNN 公式 h_v^k=σ(W_k Σ_{u∈N(v)} h_u^{k−1}/|N(v)| + B_k h_v^{k−1}) 中，B_k h_v^{k−1} 這一項的作用是什麼？',['正規化鄰居數量','保留節點自己上一層的表徵','加入隨機雜訊以避免過度擬合','計算損失函數'],1,'第一項是鄰居表徵的平均（收到的訊息），第二項則讓節點保留自己的資訊；W_k、B_k 是該層所有節點共用的可學習權重（講義第 77–78 頁）。'],
['Decagon 的任務與主要結果是什麼？',['預測單一藥物的毒性，AUROC 0.693','預測多重用藥的特定副作用，AUROC 0.834，優於張量分解與淺層嵌入','預測蛋白質三維結構','分類病理切片影像'],1,'Decagon 在多模態網路（藥物、蛋白質；約 1,000 種邊類型）上做連結預測，AUROC 0.834、AP@50 0.731，優於 RESCAL（0.693）、多關係分解（0.705）與淺層嵌入（0.725）（講義第 80–84 頁）。'],
['Stokes 等人（Cell 2020）用有向訊息傳遞神經網路發現 halicin，流程大致是：',['直接合成一萬個新分子再逐一測試','先以 2,335 個分子的篩檢結果訓練模型，再預測藥物再利用庫中 6,111 個分子，測試預測前段的候選','用語言模型閱讀文獻找出候選','以基因編輯篩選細菌'],1,'訓練 → 預測 → 挑選前 99 名（並考慮與既有抗生素的結構相似度與預測毒性）→ 實驗驗證；halicin 原為抗糖尿病候選藥物（講義第 86–90 頁）。'],
['SHEPHERD 處理罕見疾病的關鍵設計是什麼？',['收集更多真實罕病病人以擴大訓練集','在知識圖譜上自監督預訓練，再僅用模擬（合成）病人微調','改用更深的 CNN','把所有罕病合併成一個類別'],1,'罕病資料量比常見疾病少三個數量級且無法靠招募解決，因此 SHEPHERD 以知識注入＋36,000 位合成病人訓練，再在 UDN（465 人、299 種疾病）等真實世代上評估（講義第 92–96 頁）。'],
['關於 Decagon「用 2012 年前資料訓練、找 2012 年後證據」的驗證方式，較合適的解讀是：',['這等同隨機對照試驗的證據等級','時間切分的設計較接近真實使用情境，但「找到病例報告」本身屬於很弱的證據','這證明兩種藥物的交互作用具有因果關係','自發通報資料沒有通報偏誤的問題'],1,'時間切分避免用未來資訊預測過去，是好的設計；但個案報告的證據等級低，且 FAERS 這類自發通報資料存在通報偏誤。'],
['從流行病學角度看，用知識圖譜訓練出來的模型最需要警覺的偏誤來源是：',['抽樣誤差','網路本身的研究偏誤（被研究越多的基因已知連結越多）與資料來源的選擇偏誤','測量單位不一致','四捨五入誤差'],1,'連結的「有無」同時反映真實生物學與研究投入程度；UDN 這類轉介世代也是高度選擇的族群，外推時要特別小心。'],
['標籤擴散與 GNN 最主要的差別是什麼？',['標籤擴散只能用在有向圖','標籤擴散的傳遞規則是固定的，GNN 的「如何混合鄰居資訊」是從資料學出來的，且傳遞的是整個特徵向量','GNN 不需要網路結構','標籤擴散需要 GPU'],1,'兩者都是在網路上反覆傳遞資訊；GNN 多了可學習的權重（W、B）與非線性轉換，並且傳遞的是多維表徵而非單一標籤分數。']
];

/* ---------- 標籤擴散 ---------- */
const LP_N=['CDC48','CPR3','MCA1','TDH2','GA','GB','GC','GD','GE','GF'];
const LP_P=[[70,55],[200,40],[330,60],[440,120],[60,160],[150,130],[260,150],[395,230],[180,250],[300,265]];
const LP_Y=[1,1,1,1,0,0,0,0,0,0];
const LP_E=[[0,1],[1,2],[2,3],[0,4],[0,5],[1,5],[3,6],[2,6],[5,8],[6,8],[3,7],[6,9],[8,9],[4,8],[5,6]];

/* ---------- 隨機漫步 ---------- */
const RW_P=[[60,50],[40,120],[110,90],[95,165],[200,60],[255,120],[185,150],[250,185]];
const RW_E=[[0,1],[0,2],[1,2],[1,3],[2,3],[2,5],[4,5],[4,6],[5,6],[5,7],[6,7]];

/* ---------- 訊息傳遞 ---------- */
const MP_P=[[55,45],[160,40],[250,80],[60,145],[150,135],[240,180]];
const MP_E=[[0,1],[0,3],[1,2],[1,4],[3,4],[2,5],[4,5]];
const MP_X=[1.0,2.0,0.5,3.0,1.5,2.5];

const SVG='http://www.w3.org/2000/svg';
const mk=(t,a)=>{const e=document.createElementNS(SVG,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const heat=v=>{const t=Math.max(0,Math.min(1,v));return'hsl('+(210-150*t)+' 70% '+(88-33*t)+'%)'};

WEEKS[8]={quiz:Q,init(root){

/* === 1. 標籤擴散 === */
(()=>{
 const svg=root.querySelector('#lpSvg');if(!svg)return;
 const n=LP_N.length,W=Array.from({length:n},()=>new Array(n).fill(0));
 LP_E.forEach(([a,b])=>{W[a][b]=1;W[b][a]=1});
 const d=W.map(r=>r.reduce((x,y)=>x+y,0));
 const S=W.map((r,i)=>r.map((v,j)=>v/Math.sqrt(d[i]*d[j])));
 let f=LP_Y.slice(),it=0;
 const lam=()=>+root.querySelector('#lpL').value;
 const draw=()=>{
  svg.textContent='';
  LP_E.forEach(([a,b])=>svg.appendChild(mk('line',{x1:LP_P[a][0],y1:LP_P[a][1],x2:LP_P[b][0],y2:LP_P[b][1],stroke:'var(--line)','stroke-width':1.6})));
  LP_N.forEach((nm,i)=>{
   const g=mk('g',{});
   g.appendChild(mk('circle',{cx:LP_P[i][0],cy:LP_P[i][1],r:21,fill:heat(f[i]),stroke:LP_Y[i]===1?'#c0392b':'var(--line)','stroke-width':LP_Y[i]===1?3:1.4}));
   const t1=mk('text',{x:LP_P[i][0],y:LP_P[i][1]-1,'text-anchor':'middle','font-size':10});t1.textContent=nm;g.appendChild(t1);
   const t2=mk('text',{x:LP_P[i][0],y:LP_P[i][1]+11,'text-anchor':'middle','font-size':10});t2.textContent=f[i].toFixed(2);g.appendChild(t2);
   svg.appendChild(g)});
  root.querySelector('#lpIt').textContent='已迭代 '+it+' 輪';
  const rank=LP_N.map((nm,i)=>[nm,f[i],LP_Y[i]]).filter(r=>r[2]===0).sort((a,b)=>b[1]-a[1]);
  root.querySelector('#lpRank').innerHTML='<b>未知基因的排名：</b>'+rank.map((r,k)=>(k+1)+'. '+r[0]+'（'+r[1].toFixed(3)+'）').join('　');
 };
 const step=()=>{const L=lam();f=f.map((_,i)=>(1-L)*LP_Y[i]+L*S[i].reduce((s,v,j)=>s+v*f[j],0));it++;draw()};
 const conv=()=>{const L=lam();let g=LP_Y.slice();for(let k=0;k<400;k++)g=g.map((_,i)=>(1-L)*LP_Y[i]+L*S[i].reduce((s,v,j)=>s+v*g[j],0));f=g;it=400;draw()};
 root.querySelector('#lpStep').addEventListener('click',step);
 root.querySelector('#lpConv').addEventListener('click',conv);
 root.querySelector('#lpReset').addEventListener('click',()=>{f=LP_Y.slice();it=0;draw()});
 root.querySelector('#lpL').addEventListener('input',e=>{root.querySelector('#lpLv').textContent=(+e.target.value).toFixed(2);f=LP_Y.slice();it=0;draw()});
 draw();
})();

/* === 2. 隨機漫步 === */
(()=>{
 const svg=root.querySelector('#rwSvg');if(!svg)return;
 const n=8,adj=Array.from({length:n},()=>[]);
 RW_E.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});
 let mode='u';
 const base=()=>{
  svg.textContent='';
  RW_E.forEach(([a,b])=>svg.appendChild(mk('line',{x1:RW_P[a][0],y1:RW_P[a][1],x2:RW_P[b][0],y2:RW_P[b][1],stroke:'var(--line)','stroke-width':1.6})));
 };
 const run=()=>{
  const cnt=new Array(n).fill(0);
  for(let w=0;w<20;w++){
   let cur=0,prev=-1;const seen=new Set([0]);
   for(let s=0;s<6;s++){
    const cand=adj[cur];let pick;
    if(mode==='b'&&prev>=0){const near=cand.filter(x=>x===prev||adj[prev].includes(x));pick=(near.length&&Math.random()<0.75)?near[Math.floor(Math.random()*near.length)]:cand[Math.floor(Math.random()*cand.length)]}
    else if(mode==='d'&&prev>=0){const far=cand.filter(x=>x!==prev&&!adj[prev].includes(x));pick=(far.length&&Math.random()<0.75)?far[Math.floor(Math.random()*far.length)]:cand[Math.floor(Math.random()*cand.length)]}
    else pick=cand[Math.floor(Math.random()*cand.length)];
    prev=cur;cur=pick;seen.add(cur)}
   seen.forEach(x=>{if(x!==0)cnt[x]++})}
  const mx=Math.max(1,...cnt);
  base();
  RW_P.forEach((p,i)=>{
   svg.appendChild(mk('circle',{cx:p[0],cy:p[1],r:15,fill:i===0?'#c0392b':heat(cnt[i]/mx),stroke:'var(--line)','stroke-width':1.4}));
   const t=mk('text',{x:p[0],y:p[1]+4,'text-anchor':'middle','font-size':11,fill:i===0?'#fff':'var(--ink)'});t.textContent=i+1;svg.appendChild(t)});
  const rows=cnt.map((c,i)=>[i+1,c]).filter(r=>r[0]!==1).sort((a,b)=>b[1]-a[1]);
  root.querySelector('#rwOut').innerHTML='<b>與節點 1 共同出現的漫步條數（共 20 條）：</b><br>'+rows.map(r=>'節點 '+r[0]+'：'+r[1]).join('　')+'<br><br>節點 1、2、3、4 屬於同一個社群，5–8 屬於另一個。共同出現次數高的節點，嵌入會被拉近。';
 };
 root.querySelector('#rwBtns').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.m){mode=b.dataset.m;root.querySelectorAll('#rwBtns button[data-m]').forEach(x=>x.classList.toggle('on',x===b))}
  run()});
 run();
})();

/* === 3. 訊息傳遞 === */
(()=>{
 const svg=root.querySelector('#mpSvg');if(!svg)return;
 const n=6,adj=Array.from({length:n},()=>[]);
 MP_E.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});
 let h=[MP_X.slice()],k=0,sel=0;
 const next=()=>{const p=h[h.length-1];h.push(p.map((v,i)=>0.5*(adj[i].reduce((s,u)=>s+p[u],0)/adj[i].length)+0.5*v));k=h.length-1;draw()};
 const draw=()=>{
  svg.textContent='';
  MP_E.forEach(([a,b])=>svg.appendChild(mk('line',{x1:MP_P[a][0],y1:MP_P[a][1],x2:MP_P[b][0],y2:MP_P[b][1],stroke:(a===sel||b===sel)?'#c0392b':'var(--line)','stroke-width':(a===sel||b===sel)?2.4:1.6})));
  const cur=h[k],mx=Math.max(...cur);
  MP_P.forEach((p,i)=>{
   const g=mk('g',{style:'cursor:pointer'});g.dataset.i=i;
   g.appendChild(mk('circle',{cx:p[0],cy:p[1],r:20,fill:heat(cur[i]/mx),stroke:i===sel?'#c0392b':'var(--line)','stroke-width':i===sel?3:1.4}));
   const t1=mk('text',{x:p[0],y:p[1]-2,'text-anchor':'middle','font-size':10});t1.textContent='v'+(i+1);g.appendChild(t1);
   const t2=mk('text',{x:p[0],y:p[1]+10,'text-anchor':'middle','font-size':10});t2.textContent=cur[i].toFixed(2);g.appendChild(t2);
   svg.appendChild(g)});
  root.querySelector('#mpK').textContent='目前顯示第 '+k+' 層（h^'+k+'）';
  const prev=k>0?h[k-1]:null;
  let s='<b>節點 v'+(sel+1)+'</b>（鄰居：'+adj[sel].map(u=>'v'+(u+1)).join('、')+'）<br>';
  if(prev){const nb=adj[sel].map(u=>prev[u]),avg=nb.reduce((a,b)=>a+b,0)/nb.length;
   s+='鄰居上一層平均 ＝ ('+nb.map(v=>v.toFixed(2)).join(' + ')+') / '+nb.length+' ＝ '+avg.toFixed(3)+'<br>'
    +'0.5 × '+avg.toFixed(3)+' ＋ 0.5 × '+prev[sel].toFixed(2)+'（自己）＝ <b>'+h[k][sel].toFixed(3)+'</b>'}
  else s+='第 0 層就是節點自己的輸入特徵 x<sub>v</sub> ＝ '+cur[sel].toFixed(2);
  root.querySelector('#mpOut').innerHTML=s;
 };
 svg.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(g){sel=+g.dataset.i;draw()}});
 root.querySelector('#mpNext').addEventListener('click',next);
 root.querySelector('#mpReset').addEventListener('click',()=>{h=[MP_X.slice()];k=0;draw()});
 draw();
})();

},extra:['gnn','auroc','crossval','selbias','umap','negsamp','word2vec']};
}
