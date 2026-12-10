window.WEEKS=window.WEEKS||{};
{
const Q=[
['傳統影像組學（radiomics）流程的核心步驟是？',['大規模自監督預訓練','分割 ROI → 擷取人工設計特徵（如 GLCM、Haralick）→ 傳統機器學習','只用 ViT 做線性探測','把影像轉成文字'],1,'第 4–5 頁：Then＝engineered features＋small supervised models。'],
['基礎模型的「承諾」是？',['一個任務一個模型','一個編碼器、多個任務、更少的任務專屬資料','完全不需要外部驗證','保證跨醫院表現一致'],1,'第 6 頁：One encoder | Many tasks | Less task‑specific data。'],
['ViT 相對於 CNN 的主要轉變是？',['從全域注意力改為局部濾波器','從局部濾波器改為圖塊詞元之間的全域互動','不再使用矩陣運算','不需要位置資訊'],1,'第 7 頁：Shift: local filters → global token interactions。'],
['下列何者「不是」講義列出的 ViT 代價？',['需要大量資料','運算量大','對分布偏移敏感','無法處理不同大小的影像'],3,'彈性的尺度反而是 ViT 的好處之一。'],
['依講義第 10 頁，哪一種嵌入代表「壞的」表徵？',['依疾病分群、醫院混在一起','依醫院分群','疾病與醫院都混在一起但疾病可分','依疾病分得很開'],1,'依醫院分群代表模型可能學到醫院特徵（捷徑）而非疾病。'],
['MAE（遮罩自編碼器）屬於哪一種預訓練訊號？',['對比學習','自監督學習（遮住部分再重建）','弱監督','多模態對齊'],1,'第 12 頁：Predict missing information from context；MAE、BEiT、masked image modeling。'],
['SimCLR、MoCo、DINO 屬於？',['對比／自我蒸餾學習','監督式分類','影像分割','聯邦學習'],0,'第 13 頁：Pull positives together, push negatives apart。'],
['以切片診斷、放射報告或申報碼作為標籤的「弱監督」，主要取捨是？',['規模變大，但標籤品質變差','規模變小，但標籤更精確','不需要任何影像','只能用在 CT'],0,'第 14 頁：Scale ↑, Label quality ↓。'],
['在多實例學習中，一張全切片影像被視為？',['一個像素','一袋圖塊、只有一個切片層級標籤','一段文字','一個 3D 體積'],1,'第 18 頁：WSI → Many patches → One label；監督只在切片層級。'],
['「圖塊編碼器＋切片彙整器」架構中，基礎模型的關鍵一步是？',['每個任務都重新訓練編碼器','讓圖塊編碼器可以重複使用，只為新任務訓練彙整器','不使用編碼器','只用最大池化'],1,'第 19 頁：Foundation move: make encoder reusable。'],
['依講義，Grad‑CAM、注意力圖、遮擋測試量測的是？',['生物學推理','因果效應','預測的敏感度','病人的預後'],2,'第 25 頁：They measure prediction sensitivity, not biological reasoning。'],
['CLAM 能用切片層級標籤畫出腫瘤位置，這稱為？',['完全監督分割','弱監督定位','影像對位','聯邦學習'],1,'第 26 頁：Enables weakly supervised localization；但注意力 ≠ 因果。'],
['敏感度與特異度都是 0.9 的模型，從盛行率 30% 的醫學中心搬到盛行率 1% 的篩檢族群，PPV 會？',['不變','大幅下降（約從 0.79 降到 0.08）','大幅上升','變成 1'],1,'PPV＝Se·p／[Se·p＋(1−Sp)(1−p)]；p＝1% 時約 0.083。這就是盛行率偏移。'],
['下列何者在講義第 30 頁的驗證強度金字塔中「最強」？',['多醫院合併驗證','保留外部醫院評估','前瞻性＋時間驗證','訓練集上的準確率'],2,'金字塔由弱到強：multi‑site pooled → held‑out site → prospective＋temporal。'],
['Pati 等人（2022）的膠質母細胞瘤聯邦學習研究，特色是？',['所有醫院把影像上傳到中央','71 家醫院、6 大洲、不分享原始資料共同訓練','只用一家醫院','只做分類不做分割'],1,'第 32 頁：largest FL study in medical imaging；6,314 cases；分割表現提升 23–33%。']
];
WEEKS[6]={quiz:Q,init(root){
/* representation */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const g=()=>{let u=rnd()||1e-9,v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const mk=mode=>{seed=7;const pts=[];for(let i=0;i<90;i++){const d=i%2,h=Math.floor(i/2)%3;let x,y;
 if(mode===0){x=(d?185:75)+g()*22;y=100+g()*30}
 else if(mode===1){x=[60,130,200][h]+g()*16;y=[70,140,70][h]+g()*16}
 else{x=(d?165:95)+[ -25,0,25][h]+g()*18;y=[70,140,95][h]+g()*18}
 pts.push([x,y,d,h])}return pts};
const nc=(pts,k,K)=>{const c=Array.from({length:K},(_,j)=>{const s=pts.filter(p=>p[k]===j);return[s.reduce((a,p)=>a+p[0],0)/s.length,s.reduce((a,p)=>a+p[1],0)/s.length]});return pts.filter(p=>{let best=0,bd=1e9;c.forEach((q,j)=>{const dd=(p[0]-q[0])**2+(p[1]-q[1])**2;if(dd<bd){bd=dd;best=j}});return best===p[k]}).length/pts.length};
const DC=['#2f5d8a','#e0a100'],HC=['#a51c30','#1f7a4d','#7b4fb5'];
const drawRep=m=>{root.querySelectorAll('#repBtns button').forEach(b=>b.classList.toggle('on',+b.dataset.m===m));const pts=mk(m);
 root.querySelector('#repA').innerHTML='<text x="8" y="16" style="font:12px sans-serif;fill:var(--mute)">依疾病上色（藍陰性／黃陽性）</text>'+pts.map(p=>'<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4" fill="'+DC[p[2]]+'" opacity=".8"/>').join('');
 root.querySelector('#repB').innerHTML='<text x="8" y="16" style="font:12px sans-serif;fill:var(--mute)">依醫院上色（A／B／C）</text>'+pts.map(p=>'<rect x="'+(p[0]-3.5).toFixed(1)+'" y="'+(p[1]-3.5).toFixed(1)+'" width="7" height="7" fill="'+HC[p[3]]+'" opacity=".8"/>').join('');
 const a=nc(pts,2,2),b=nc(pts,3,3);
 root.querySelector('#repOut').innerHTML='從嵌入預測疾病的正確率：<b>'+(a*100).toFixed(0)+'%</b>（隨機約 50%）；預測醫院的正確率：<b>'+(b*100).toFixed(0)+'%</b>（隨機約 33%）。'+(m===0?'疾病分得開、醫院猜不出來——理想狀態。':m===1?'<b style="color:var(--bad)">醫院一猜就中，疾病反而分不開：模型學到的是醫院。</b>':'疾病和醫院都部分可分：模型可能同時用了病灶與醫院特徵，需要進一步檢查（例如外部驗證、分醫院報告）。')};
root.querySelector('#repBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)drawRep(+b.dataset.m)});drawRep(0);

/* MIL */
const S=[.05,.08,.03,.10,.06,.04,.12,.07,.09,.05,.02,.06,.08,.03,.11,.04];let pos=new Set([6,9]);
const mg=root.querySelector('#milGrid'),mo=root.querySelector('#milOut');
const drawM=()=>{const sc=S.map((s,i)=>pos.has(i)?.9-((i*7)%10)/100:s);
 mg.innerHTML='<table class="mat">'+[0,1,2,3].map(r=>'<tr>'+[0,1,2,3].map(c=>{const i=r*4+c,v=sc[i];return '<td data-i="'+i+'" style="width:3.2em;height:3.2em;text-align:center;cursor:pointer;background:rgba(165,28,48,'+v+');color:'+(v>.5?'#fff':'var(--ink)')+'">'+v.toFixed(2)+'</td>'}).join('')+'</tr>').join('')+'</table>';
 const mean=sc.reduce((a,b)=>a+b)/16,max=Math.max(...sc);const ex=sc.map(v=>Math.exp(v*6));const z=ex.reduce((a,b)=>a+b);const att=sc.reduce((a,v,i)=>a+v*ex[i]/z,0);
 const bar=(n,v,t)=>'<div class="hb" style="grid-template-columns:6em minmax(0,1fr) 3em"><span>'+n+'</span><i class="'+(v>=.5?'r':'')+'" style="width:'+v*100+'%"></i><em>'+v.toFixed(2)+'</em></div><p class="mini" style="margin:0 0 8px">'+t+'</p>';
 mo.innerHTML=bar('平均彙整',mean,'所有圖塊一視同仁；腫瘤只佔少數時會被大量正常圖塊稀釋。')+bar('最大彙整',max,'只看最可疑的一塊；符合 MIL 假設，但容易被單一假影誤導。')+bar('注意力彙整',att,'學習每個圖塊的權重（此處以分數的 softmax 示意），可疑圖塊權重大；權重本身也能畫成熱圖（如 CLAM）。')+'<p class="mini">目前含腫瘤的圖塊：'+pos.size+' 個。以 0.5 為切點判讀切片。</p>'};
mg.addEventListener('click',e=>{const t=e.target.closest('td[data-i]');if(!t)return;const i=+t.dataset.i;pos.has(i)?pos.delete(i):pos.add(i);drawM()});drawM();

/* checklist */
const C=[['資料規模與多樣性','多少張影像、多少病人、幾家醫院、哪些掃描機與族群？'],['預訓練目標','自監督、對比、弱監督還是多模態對齊？會學到什麼樣的表徵？'],['遷移方式','線性探測還是完整微調？下游任務用了多少標註資料？比較對象是否公平？'],['外部驗證設計','是否有完全沒參與訓練的醫院？時間切分？次族群與校準是否報告？']];
const cl=root.querySelector('#chkList'),co=root.querySelector('#chkOut');
cl.innerHTML=C.map((c,i)=>'<label class="done" style="margin:6px 0;align-items:flex-start"><input type="checkbox" data-c="'+i+'"><span><b>'+c[0]+'</b><br><span class="mini">'+c[1]+'</span></span></label>').join('');
const upd=()=>{const n=cl.querySelectorAll('input:checked').length;co.innerHTML=n===4?'<b style="color:var(--ok)">四項都檢查過了，可以評估「通用」主張是否成立。</b>':'已檢查 '+n+'／4 項。'};
cl.addEventListener('change',upd);upd();

/* prevalence */
const se=root.querySelector('#pvSeR'),sp=root.querySelector('#pvSpR'),po=root.querySelector('#pvOut');
const drawP=()=>{const a=+se.value,b=+sp.value;root.querySelector('#pvSe').textContent=a.toFixed(2);root.querySelector('#pvSp').textContent=b.toFixed(2);
 const P=[[.01,'一般篩檢族群（1%）'],[.05,'高風險門診（5%）'],[.3,'醫學中心轉診（30%）'],[.5,'研究用平衡資料集（50%）']];
 po.innerHTML=P.map(([p,n])=>{const ppv=a*p/(a*p+(1-b)*(1-p)),npv=b*(1-p)/(b*(1-p)+(1-a)*p);return '<div class="hb" style="grid-template-columns:11em minmax(0,1fr) 7.5em"><span>'+n+'</span><i style="width:'+ppv*100+'%"></i><em>PPV '+ppv.toFixed(2)+'<br><span class="mini">NPV '+npv.toFixed(3)+'</span></em></div>'}).join('')+'<p class="mini">很多研究在 50% 的平衡資料上報告表現，搬到 1% 盛行率的真實篩檢情境，大部分陽性警示都會是偽陽性。</p>'};
[se,sp].forEach(x=>x.addEventListener('input',drawP));drawP();
},extra:[]};
}
