window.WEEKS=window.WEEKS||{};
{
const Q=[
['依講義，所有醫學影像成像的共同原理是？',['直接拍攝體內的照片','發射或穿透一種波，量測其衰減或反射，再反推內部結構（逆問題）','用化學反應顯色','只用聲波'],1,'第 8 頁：emission or transmission of a wave；detectors measure attenuation or reflection；inverse problem。'],
['根據 I＝I₀·exp(−μd)，下列何者會讓到達偵測器的 X 光最少？',['穿過薄的肺組織','穿過厚的骨頭（μ 大、d 大）','穿過空氣','不穿過任何東西'],1,'μ 與 d 越大，指數衰減越多，所以骨頭在 X 光片上呈白色。'],
['哪一種模態「軟組織對比佳、無游離輻射」，訊號在 k 空間以反傅立葉轉換重建？',['X 光','CT','MRI','PET'],2,'第 10 頁：MRI 操控質子自旋，k‑space，inverse Fourier transform，good soft‑tissue contrast。'],
['超音波最主要的限制是？',['有游離輻射','無法即時成像','高度依賴操作者','只能看骨頭'],2,'第 10 頁：safe（no ionizing radiation）, but operator‑dependent。'],
['PET 掃描主要呈現的是？',['組織密度','代謝活性（示蹤劑如 FDG 的分布）','骨骼結構','血流速度'],1,'第 11 頁：Highlights metabolic activity, commonly used for tumor detection and staging。'],
['「預測腫瘤體積」屬於哪一種 AI 任務？',['分類','迴歸','分割','對位'],1,'輸出是連續數值，屬於迴歸；分割則是逐像素標出腫瘤範圍。'],
['將 CT 與 MRI 影像對齊融合，屬於哪一種任務？',['影像增強','分類','影像對位（registration）','迴歸'],2,'第 15 頁：Registration aligns images from the same or different modalities（CT‑MRI fusion）。'],
['輸入 64×64、卷積核 5×5、填補 0、步幅 1，輸出邊長是？',['64','60','59','32'],1,'(64 − 5 + 0)/1 + 1 = 60。'],
['4×4 矩陣 [[1,0,2,3],[4,6,6,8],[3,1,1,0],[1,2,2,4]] 經 2×2 最大池化的結果是？',['[[6,8],[3,4]]','[[11,19],[7,7]]','[[1,2],[1,1]]','[[4,8],[3,4]]'],0,'每個 2×2 區塊取最大值：左上 max(1,0,4,6)=6、右上 8、左下 3、右下 4。'],
['ReLU 激活函數的定義是？',['σ(z)＝1/(1+e^(−z))','σ(z)＝max(0, z)','σ(z)＝tanh(z)','σ(z)＝z²'],1,'第 20 頁：Typically ReLU: σ(z)=max(0,z)。'],
['為什麼 CNN 適合醫學影像？下列何者「不是」講義列出的理由？',['局部感受野與平移等變性','階層式特徵擷取','可用遷移學習與資料擴增','完全不需要任何訓練資料'],3,'CNN 仍需要訓練資料；講義強調的是資料效率、遷移學習與擴增。'],
['U‑Net 的跳躍連接主要作用是？',['減少參數量','把編碼器的高解析度特徵傳給解碼器，保留池化時失去的空間細節','把影像轉成文字','取代所有卷積層'],1,'第 30–31 頁：Skip connections preserve spatial information lost by pooling，有助於區分細微邊界。'],
['預測遮罩有 30 個像素、真實遮罩有 20 個像素、兩者重疊 15 個像素，Dice 係數為？',['0.30','0.43','0.60','0.75'],2,'Dice＝2×15／(30＋20)＝30/50＝0.60（IoU＝15/35≈0.43）。'],
['腫瘤只佔影像 0.5% 的像素時，為什麼常用 Dice 損失而非單純的交叉熵？',['Dice 計算比較快','Dice 只看前景重疊，對類別不平衡較穩健；全猜背景會得到 Dice＝0','交叉熵無法用於影像','Dice 不需要標註'],1,'第 32 頁：Robust for class imbalance；used widely in organ/tumor segmentation。'],
['做醫學影像模型的訓練／測試切分時，最重要的原則之一是？',['把同一病人的不同切片平均分到訓練與測試集','以病人為單位切分，避免同一病人同時出現在訓練與測試集','只用訓練集評估','測試集可以反覆用來挑選模型'],1,'同一病人的影像高度相關，跨集合會造成資料洩漏、表現被高估。']
];
WEEKS[5]={quiz:Q,init(root){
/* attenuation */
const T=[['空氣',0.0001],['脂肪',0.18],['軟組織／水',0.2],['骨頭',0.5]];let ti=2;
const ab=root.querySelector('#attBtns'),ar=root.querySelector('#attR'),ao=root.querySelector('#attOut');
ab.innerHTML=T.map((t,i)=>'<button type="button" data-i="'+i+'">'+t[0]+'（μ≈'+t[1]+'/cm）</button>').join('');
const drawA=()=>{ab.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===ti));const d=+ar.value;root.querySelector('#attD').textContent=d;const f=Math.exp(-T[ti][1]*d);const g=Math.round(255*(1-f));
 ao.innerHTML='<div style="display:flex;gap:14px;align-items:center;margin-top:8px"><div style="width:70px;height:70px;border-radius:8px;border:1px solid var(--line);background:rgb('+g+','+g+','+g+')"></div><div>到達偵測器的比例 I/I₀＝e<sup>−'+T[ti][1]+'×'+d+'</sup>＝<span class="big">'+(f*100).toFixed(1)+'%</span><br><span class="mini">左方灰階模擬底片：射線越少到達，影像越白（骨頭），越多到達越黑（空氣、肺）。</span></div></div>'};
ab.addEventListener('click',e=>{const b=e.target.closest('button');if(b){ti=+b.dataset.i;drawA()}});ar.addEventListener('input',drawA);drawA();

/* convolution */
const X=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r>=2&&r<=5&&c>=3&&c<=6)?9:1));
const K={'垂直邊緣':[[-1,0,1],[-1,0,1],[-1,0,1]],'水平邊緣':[[-1,-1,-1],[0,0,0],[1,1,1]],'模糊（平均）':[[1,1,1],[1,1,1],[1,1,1]].map(r=>r.map(v=>v/9)),'銳化':[[0,-1,0],[-1,5,-1],[0,-1,0]]};
let kn='垂直邊緣',sel=[2,1];
const kb=root.querySelector('#kBtns'),ci=root.querySelector('#cvIn'),co=root.querySelector('#cvOut'),cc=root.querySelector('#cvCalc');
kb.innerHTML=Object.keys(K).map(k=>'<button type="button" data-k="'+k+'">'+k+'</button>').join('');
const conv=k=>Array.from({length:6},(_,r)=>Array.from({length:6},(_,c)=>{let s=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=X[r+i][c+j]*k[i][j];return s}));
const cell=(v,mx,hl,click,r,c)=>{const a=Math.min(1,Math.abs(v)/mx);const bg=v>=0?'rgba(165,28,48,'+a+')':'rgba(47,93,138,'+a+')';return '<td'+(click?' data-r="'+r+'" data-c="'+c+'"':'')+' style="width:2.4em;height:2.4em;text-align:center;font-size:12px;cursor:'+(click?'pointer':'default')+';background:'+bg+';color:'+(a>.55?'#fff':'var(--ink)')+';'+(hl?'outline:3px solid var(--ok);outline-offset:-3px':'')+'">'+(Math.abs(v-Math.round(v))<1e-9?Math.round(v):v.toFixed(1))+'</td>'};
const drawC=()=>{kb.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===kn));const k=K[kn],O=conv(k);const mo=Math.max(...O.flat().map(Math.abs))||1;const[sr,sc]=sel;
 ci.innerHTML='<table class="mat">'+X.map((row,r)=>'<tr>'+row.map((v,c)=>cell(v,9,r>=sr&&r<sr+3&&c>=sc&&c<sc+3,false)).join('')+'</tr>').join('')+'</table>';
 co.innerHTML='<table class="mat">'+O.map((row,r)=>'<tr>'+row.map((v,c)=>cell(v,mo,r===sr&&c===sc,true,r,c)).join('')+'</tr>').join('')+'</table>';
 const terms=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)terms.push(X[sr+i][sc+j]+'×'+(Number.isInteger(k[i][j])?k[i][j]:k[i][j].toFixed(2)));
 cc.innerHTML='卷積核 K（'+kn+'）＝['+k.map(r=>'['+r.map(v=>Number.isInteger(v)?v:v.toFixed(2)).join(', ')+']').join(', ')+']<br>輸出第 '+(sr+1)+' 列第 '+(sc+1)+' 行＝'+terms.join(' ＋ ')+' ＝ <b>'+(+O[sr][sc].toFixed(2))+'</b>'+(kn==='垂直邊緣'?'<br>病灶的左、右邊緣出現大的正／負值，內部與背景接近 0——這就是「邊緣偵測器」。':'')};
kb.addEventListener('click',e=>{const b=e.target.closest('button');if(b){kn=b.dataset.k;drawC()}});
co.addEventListener('click',e=>{const t=e.target.closest('td[data-r]');if(t){sel=[+t.dataset.r,+t.dataset.c];drawC()}});drawC();

/* size calc */
const ids=['W','K','P','S'];const sz=()=>{const v={};ids.forEach(i=>{v[i]=+root.querySelector('#sz'+i).value;root.querySelector('#sz'+i+'v').textContent=v[i]});const o=Math.floor((v.W-v.K+2*v.P)/v.S)+1;
 root.querySelector('#szOut').innerHTML=o>0?'輸出邊長＝⌊('+v.W+' − '+v.K+' ＋ 2×'+v.P+') / '+v.S+'⌋ ＋ 1 ＝ <span class="big">'+o+'</span>'+(o===v.W?'　<span class="mini">（輸出與輸入同大小：常見的 3×3、填補 1、步幅 1 設定）</span>':''):'卷積核比輸入還大，無法計算'};
ids.forEach(i=>root.querySelector('#sz'+i).addEventListener('input',sz));sz();

/* dice grid */
const N=10,G=new Set();for(let r=3;r<7;r++)for(let c=3;c<8;c++)G.add(r*N+c);G.delete(3*N+3);G.delete(6*N+7);
let P=new Set([...G].filter(i=>!(i%N===7)));[2*N+5,2*N+6].forEach(i=>P.add(i));
const dg=root.querySelector('#dGrid'),dout=root.querySelector('#dOut');
const drawD=()=>{let h='<table class="mat" style="border-collapse:collapse">';for(let r=0;r<N;r++){h+='<tr>';for(let c=0;c<N;c++){const i=r*N+c,g=G.has(i),p=P.has(i);h+='<td data-i="'+i+'" style="width:1.9em;height:1.9em;padding:0;cursor:pointer;background:'+(p?'var(--blue)':'transparent')+';'+(g?'box-shadow:inset 0 0 0 3px var(--red)':'')+'"></td>'}h+='</tr>'}dg.innerHTML=h+'</table>';
 let tp=0,fp=0,fn=0;for(let i=0;i<N*N;i++){const g=G.has(i),p=P.has(i);if(g&&p)tp++;else if(p)fp++;else if(g)fn++}const tn=N*N-tp-fp-fn;
 const dice=(tp+fp+fn)?2*tp/(2*tp+fp+fn):1,iou=(tp+fp+fn)?tp/(tp+fp+fn):1,sen=tp/(tp+fn||1),spe=tn/(tn+fp||1),acc=(tp+tn)/(N*N);
 dout.innerHTML='<table><tbody><tr><td>真陽性 TP（重疊）</td><td class="n">'+tp+'</td></tr><tr><td>偽陽性 FP</td><td class="n">'+fp+'</td></tr><tr><td>偽陰性 FN</td><td class="n">'+fn+'</td></tr><tr><td>真陰性 TN</td><td class="n">'+tn+'</td></tr>'+
 '<tr><td><b>Dice</b>＝2TP/(2TP+FP+FN)</td><td class="n"><b style="color:var(--red)">'+dice.toFixed(2)+'</b></td></tr><tr><td><b>IoU</b>＝TP/(TP+FP+FN)</td><td class="n"><b>'+iou.toFixed(2)+'</b></td></tr><tr><td>敏感度</td><td class="n">'+sen.toFixed(2)+'</td></tr><tr><td>特異度</td><td class="n">'+spe.toFixed(2)+'</td></tr><tr><td>像素正確率</td><td class="n">'+acc.toFixed(2)+'</td></tr></tbody></table>'+(tp===0&&fp===0?'<p class="mini">全部猜背景：像素正確率仍有 '+acc.toFixed(2)+'，但 Dice＝0——這就是為什麼分割不用像素正確率。</p>':'')};
dg.addEventListener('click',e=>{const t=e.target.closest('td[data-i]');if(!t)return;const i=+t.dataset.i;P.has(i)?P.delete(i):P.add(i);drawD()});
root.querySelector('#dAll0').addEventListener('click',()=>{P=new Set();drawD()});
root.querySelector('#dPerfect').addEventListener('click',()=>{P=new Set(G);drawD()});
root.querySelector('#dShift').addEventListener('click',()=>{P=new Set([...G].map(i=>i%N<N-1?i+1:i));drawD()});
root.querySelector('#dOver').addEventListener('click',()=>{const s=new Set();G.forEach(i=>{const r=Math.floor(i/N),c=i%N;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const rr=r+a,cc2=c+b;if(rr>=0&&rr<N&&cc2>=0&&cc2<N)s.add(rr*N+cc2)}});P=s;drawD()});
drawD();
},extra:[]};
}
