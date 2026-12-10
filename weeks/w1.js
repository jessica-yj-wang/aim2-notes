window.WEEKS=window.WEEKS||{};
{
const Q=[
['下列何者最能說明「自監督學習」為何特別適合醫療資料？',['它不需要任何資料','它的訓練目標來自資料本身，不需要昂貴的人工標註','它保證模型一定不會有偏誤','它只能用在影像資料'],1,'醫療資料大量缺乏標註，而自監督學習（例如遮字猜字）的答案來自資料本身，因此能用海量無標註資料預訓練。它當然仍可能有偏誤。'],
['GPT-3 的預訓練目標是什麼？',['把英文翻成法文','判斷句子情緒','預測下一個詞','回答醫學考題'],2,'講義第 22 頁：資料集約 3000 億詞元，目標是 Predict the next word。翻譯等是微調後的特定任務。'],
['「零樣本推論」指的是？',['模型沒有任何參數','在沒有該任務專屬訓練資料的情況下，直接完成新任務','訓練資料中沒有任何錯誤','模型預測的準確率為零'],1,'第 28 頁：在使用者執行時才指定的新任務上，不需特定訓練資料即可預測，好處是成本效益與彈性。'],
['ESM-2 從 800 萬參數放大到 150 億參數，蛋白質接觸預測越來越準。這展示了哪一項能力？',['互動性','規模法則','零樣本推論','多模態'],1,'第 26 頁是規模法則的例子：模型越大，從序列中自監督學到的結構知識越多。'],
['「出現在相同語境中的詞，傾向有相似的意義」是哪一個概念？',['馬可夫假設','分布假說','規模法則','連鎖律'],1,'這是 Harris（1954）提出的分布假說，Firth（1957）以「看一個詞的同伴」推廣。'],
['依講義第 37 頁的機率樹，p(BOS dark materials) 等於多少？',['4/7 × 4/9 ≈ 0.254','3/7 × 6/9 ≈ 0.286','4/7 × 5/9 ≈ 0.317','4/9'],0,'p(materials | dark) × p(dark) ＝ 4/9 × 4/7 ＝ 16/63 ≈ 0.254。'],
['為什麼最小化 KL 散度，等價於最小化交叉熵？',['因為兩者公式完全相同','因為 KL 散度中剩下的那一項是真實分布的熵，與模型參數無關','因為交叉熵永遠等於 0','因為 KL 散度是對稱的'],1,'KL ＝ 交叉熵 − H(p*)；H(p*) 只與真實分布有關，訓練時是常數，所以可以劃掉（第 39 頁）。'],
['三元語法模型會認為 p(slept | the dog chased the cat) 與下列哪一個相等？',['p(slept | the dog)','p(slept | the cat)','p(slept | chased)','p(chased | the cat)'],1,'三元語法只看前兩個詞，兩者前兩個詞都是「the cat」，所以機率相同——這正是 N 元語法看不到遠處脈絡的缺點。'],
['word2vec 最主要的限制是什麼？',['不能處理英文','每個詞只有一個固定向量，無法依上下文區分多義詞','需要人工標註每個詞的意義','只能用在基因資料'],1,'word2vec 是靜態詞向量，apple 永遠是同一個向量；Transformer 的注意力才讓表徵隨上下文改變。'],
['注意力機制中，Query 與 Key 的內積經 softmax 之後代表什麼？',['每個詞的位置','分配給每個 Value 的權重，加總為 1','模型的損失','下一個詞的機率'],1,'softmax(QKᵀ/√d) 得到加總為 1 的權重，再用來加權平均 V，所以是「軟性查表」。'],
['講義強調電子病歷的根本設計目的為何？',['臨床研究','申報給付與醫院營運基礎設施','訓練 AI 模型','病人自我管理'],1,'第 53 頁：The underlying goal/purpose of EHRs is billing/infrastructure。這也是許多偏誤的來源。'],
['Wei 等人（2016）的研究結論最符合下列哪一項？',['單用 ICD 碼就足以準確定義疾病','單用用藥清單的 PPV 最高','合併多種病歷資料類型做表型判定，表現更高也更一致','病歷文字完全沒有用'],2,'單一資料類型 PPV 僅 0.06–0.71；≥2 次 ICD 碼平均 0.84；多種資料類型組合更好。'],
['髖部骨折模型在「骨折風險於病人與醫院流程特徵間平衡」的測試集上 AUC 只剩 0.52，最好的解釋是？',['模型參數太少','模型主要依賴與骨折相關的干擾因子（如掃描機、急迫度），而非影像中的骨折本身','X 光解析度太低','骨折盛行率太高'],1,'這是捷徑學習：干擾因子同時與輸入影像特徵和結果相關。切斷捷徑後，模型幾乎等於亂猜。'],
['Agniel 等人（2018）發現「有沒有開某項檢驗」就與存活顯著相關。這反映了什麼？',['檢驗本身有治療效果','病歷資料混入了醫療流程的資訊（醫療流程偏誤）','檢驗儀器有誤差','病人填答錯誤'],1,'病情較重的人會被開更多檢驗、在半夜抽血；分析觀察性資料時必須考量醫療流程。'],
['COMPOSE 如何處理「排除條件」？',['直接忽略排除條件','用與納入條件相同的拉近目標','用 max(0, d − α) 讓病人記憶與排除條件的相似度低於門檻（推遠）','只用人口學資料判斷'],2,'納入條件用 1 − d 拉近，排除條件用 max(0, d − α) 推遠，兩者合併為 𝓛_d，再加上分類損失。']
];

WEEKS[1]={quiz:Q,extra:['bert','conv','highway','maxpool','taxonomy','memnet','fc'],init(root){
/* tree */
const T={w:[3,7],d:[4,7],wl:[6,9],wk:[3,9],dk:[5,9],dm:[4,9]};
const sent=[{n:'BOS white lotus',p:['w','wl']},{n:'BOS white knight',p:['w','wk']},{n:'BOS dark knight',p:['d','dk']},{n:'BOS dark materials',p:['d','dm']},{n:'p(第二個詞＝knight)',p:'k'}];
const tb=document.getElementById('treeBtns');tb.innerHTML=sent.map((s,i)=>'<button type="button" data-i="'+i+'">'+s.n+'</button>').join('');
const nodes={BOS:[60,125],white:[250,65],dark:[250,185],lotus:[470,30],knight1:[470,100],knight2:[470,150],materials:[470,220]};
const edges=[['BOS','white','w'],['BOS','dark','d'],['white','lotus','wl'],['white','knight1','wk'],['dark','knight2','dk'],['dark','materials','dm']];
const drawT=hot=>{document.getElementById('treeSvg').innerHTML=edges.map(([a,b,k])=>{const[x1,y1]=nodes[a],[x2,y2]=nodes[b];const f=T[k];return '<line x1="'+(x1+30)+'" y1="'+y1+'" x2="'+(x2-8)+'" y2="'+y2+'" class="'+(hot.includes(k)?'hot':'')+'"/><text class="pr" x="'+((x1+x2)/2+8)+'" y="'+((y1+y2)/2-6)+'">'+f[0]+'/'+f[1]+'</text>'}).join('')+Object.entries(nodes).map(([k,[x,y]])=>'<text x="'+x+'" y="'+(y+5)+'">'+k.replace(/\d/,'')+'</text>').join('')};
const fr=(a,b)=>a+'/'+b;
tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const s=sent[+b.dataset.i];const out=document.getElementById('treeOut');
if(s.p==='k'){drawT(['w','wk','d','dk']);out.innerHTML='knight 可以從兩條路到達，要把兩條路的機率<b>相加</b>（邊際化）：<br>3/7 × 3/9 ＋ 4/7 × 5/9 ＝ 9/63 ＋ 20/63 ＝ 29/63 ≈ <span class="big">0.460</span>'}
else{drawT(s.p);const[a,b2]=s.p.map(k=>T[k]);const v=a[0]*b2[0]/(a[1]*b2[1]);out.innerHTML='p('+s.n.split(' ')[2]+' | '+s.n.split(' ')[1]+') × p('+s.n.split(' ')[1]+') ＝ '+fr(...b2)+' × '+fr(...a)+' ＝ '+(a[0]*b2[0])+'/'+(a[1]*b2[1])+' ≈ <span class="big">'+v.toFixed(3)+'</span>'}});
drawT([]);tb.querySelector('button').click();

/* attention toy */
const W=['病人','服用','華法林','後','出血'];
const S={病人:[2.0,0.6,0.4,0.1,1.2],服用:[1.0,1.2,2.2,0.3,0.2],華法林:[0.6,1.4,2.0,0.4,1.8],後:[0.2,0.8,0.6,1.0,0.9],出血:[1.4,0.3,2.4,0.7,1.5]};
let q='出血';const aw=document.getElementById('attWords'),ar=document.getElementById('attRows'),tp=document.getElementById('temp');
const drawA=()=>{const t=+tp.value;document.getElementById('tv').textContent=t.toFixed(1);const e=S[q].map(v=>Math.exp(v/t));const z=e.reduce((a,b)=>a+b,0);const p=e.map(v=>v/z);aw.innerHTML=W.map((w,i)=>'<span class="'+(w===q?'q':'')+'" style="background:color-mix(in srgb,var(--blue) '+Math.round(p[i]*90)+'%,transparent)" data-w="'+w+'" tabindex="0" role="button">'+w+'</span>').join('');ar.innerHTML=W.map((w,i)=>'<div><span>'+w+'</span><i style="width:'+(p[i]*100).toFixed(1)+'%"></i><em>'+p[i].toFixed(2)+'</em></div>').join('')};
aw.addEventListener('click',e=>{const s=e.target.closest('[data-w]');if(s){q=s.dataset.w;drawA()}});
aw.addEventListener('keydown',e=>{const s=e.target.closest('[data-w]');if(s&&(e.key==='Enter'||e.key===' ')){e.preventDefault();q=s.dataset.w;drawA()}});
tp.addEventListener('input',drawA);drawA();

/* PPV */
const P=[['只有 ICD-9 碼',.37,'single'],['只有病歷紀錄',.37,'single'],['只有用藥',.06,'single'],['任一 ICD-9 碼',.71,'single'],['任一用藥',.66,'single'],['任一病歷紀錄',.55,'single'],['ICD-9＋用藥',.74,'combo'],['ICD-9＋病歷',.90,'combo'],['用藥＋病歷',.93,'combo'],['三者皆有',.93,'combo'],['≥2 次 ICD-9 碼',.84,'combo'],['≥2 種證據',.91,'combo']];
const pb=document.getElementById('ppvBars');const drawP=g=>{pb.innerHTML=P.filter(r=>g==='all'||r[2]===g).map(r=>'<div class="hb"><span>'+r[0]+'</span><i class="'+(r[2]==='combo'?'r':'')+'" style="width:'+r[1]*100+'%"></i><em>'+r[1].toFixed(2)+'</em></div>').join('')};
document.querySelector('#ppvW .btns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));drawP(b.dataset.g)});drawP('single');

/* cheat */
const C=[['只用影像',.78,'一般測試集'],['影像＋病人特徵',.86,'一般測試集'],['影像＋病人＋醫院流程',.91,'一般測試集'],['平衡干擾因子後',.52,'骨折風險在 PT 與 HP 間平衡的測試集']];
const cb=document.getElementById('cheatBtns'),cbar=document.getElementById('cheatBars');cb.innerHTML=C.map((c,i)=>'<button type="button" data-i="'+i+'">'+c[0]+'</button>').join('');
const drawC=n=>{cbar.innerHTML=C.slice(0,n+1).map((c,i)=>'<div class="hb"><span>'+c[0]+'</span><i class="'+(i===3?'r':'')+'" style="width:'+c[1]*100+'%"></i><em>'+c[1].toFixed(2)+'</em></div>').join('')+'<p style="font-size:14px;color:var(--mute);margin:8px 0 0">'+C[n][2]+'；AUC 0.50 代表隨機亂猜。'+(n===3?'<b style="color:var(--bad)"> 切斷捷徑後，模型幾乎等於亂猜。</b>':'')+'</p>'};
cb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));drawC(+b.dataset.i)});cb.querySelector('button').click();

/* funnel */
const F=[['預篩選合格',31],['同意參加',42],['隨機分派',62],['完成試驗',88]];
const fs=document.getElementById('funSl');fs.innerHTML=F.map((f,i)=>'<label>'+f[0]+'的保留率：<b id="fv'+i+'">'+f[1]+'%</b><input type="range" min="5" max="100" value="'+f[1]+'" data-i="'+i+'"></label>').join('');
const drawF=()=>{let n=100;const rows=[['找到／可用的病人',100]];F.forEach((f,i)=>{n=n*f[1]/100;rows.push([f[0],n])});document.getElementById('funBars').innerHTML=rows.map(r=>'<div><span>'+r[0]+'</span><i style="width:'+r[1]+'%"></i><em>'+(r[1]<10?r[1].toFixed(1):Math.round(r[1]))+'</em></div>').join('');const rand=rows[3][1];document.getElementById('funOut').innerHTML='每 100 位找到的病人，最後完成試驗約 <span class="big">'+(n<10?n.toFixed(1):Math.round(n))+'</span> 位；約每 '+(rand>0?(100/rand).toFixed(1):'∞')+' 位病人才能隨機分派 1 位。'};
fs.addEventListener('input',e=>{const s=e.target;if(!s.dataset.i)return;F[+s.dataset.i][1]=+s.value;document.getElementById('fv'+s.dataset.i).textContent=s.value+'%';drawF()});drawF();
const ST=[
{t:'0 全貌',img:76,k:[],h:'<h3 style="margin-top:6px">先看全貌</h3><p>上排是<b>試驗分支</b>：收案條件文字 → BERT → 多種寬度的卷積 → 公路網路 → 得到每條條件的嵌入（Trial EC Embedding）。下排是<b>病人分支</b>：病歷中的醫療代碼依分類階層分成 4 層 → 透過「先擦除、再寫入」更新三個記憶網路（EHR Memory Network）。中間用試驗條件嵌入當作 Query，<b>有注意力地讀取</b>病人記憶，得到配對到的記憶（Matched Memory），最後經全連接層輸出配對預測 ŷ。右下角是專門處理納入／排除條件的<b>複合相似度損失</b>。</p><p class="note">講義第 82 頁是同一張全貌圖的重複，用來總結。</p>'},
{t:'1 編碼收案條件',img:77,k:['bert','conv','highway','maxpool'],h:'<h3 style="margin-top:6px">步驟 1：把每一條收案條件變成一個向量</h3><ol><li>用 <b class="t" data-k="bert">BERT</b> 對條件句 [w₁,…,w_N] 產生<b>考慮上下文</b>的詞嵌入 c̃。</li><li>用 4 種不同寬度（k₁…k₄）的<b class="t" data-k="conv">卷積</b>掃過這些嵌入：窄的抓「單一詞」（如 warfarin），寬的抓「片語」（如 acute respiratory infection），對應不同的概念粒度——這就是在處理挑戰 1。</li><li>經過<b class="t" data-k="highway">公路網路</b>：u＝σ(Conv(x))、v＝u·Conv(x)＋x·(1−u)，閘門 u 決定多少資訊要被轉換、多少原樣保留。</li><li>用<b class="t" data-k="maxpool">最大池化</b>壓成固定長度，得到條件嵌入 e。</li></ol>'},
{t:'2 醫學分類階層',img:78,k:['taxonomy','memnet'],h:'<h3 style="margin-top:6px">步驟 2：用分類階層組織病人資料</h3><p>每個醫療代碼都可以放進<b class="t" data-k="taxonomy">醫學概念分類階層</b>的四個層級，例如：第 1 層「呼吸道疾病」→ 第 2 層「急性呼吸道感染」→ 第 3 層「鼻竇炎」→ 第 4 層「篩竇炎」。講義寫明使用的是 Uniform System of Classification（USC）分類。</p><p>病人的資料存成三個<b class="t" data-k="memnet">記憶網路</b>：診斷（D）、用藥、處置（P），每個各有 4 個記憶槽，對應 4 個層級；另外再接上人口學資訊。這樣，當收案條件寫「呼吸道疾病」（粗）時，可以去第 1 層記憶比對；寫具體疾病時，就去第 4 層比對。<mark>粒度不一致的問題，用「每一層都存一份」來解決。</mark></p>'},
{t:'3 更新記憶',img:79,k:[],h:'<h3 style="margin-top:6px">步驟 3：每次就診都更新記憶</h3><ul><li><b>代碼加上文字描述</b>：代碼本身只是數字，例如 692.9。先查出它的描述「Contact dermatitis and other eczema（接觸性皮膚炎與其他濕疹）」，再用 BERT＋最大池化把描述轉成嵌入 g̃。這讓「代碼」和「收案條件文字」能在同一個語意空間比較。</li><li><b>先擦除、再寫入</b>：每次就診 t，計算 erase_t＝σ(W_e g̃ ＋ b_e) 與 add_t＝tanh(W_a g̃ ＋ b_a)，然後更新記憶 m ← m ⊙ (1 − erase_t) ＋ add_t。直覺上像在更新一份病人摘要：舊的、不再相關的資訊淡化，新的資訊寫進去（與 LSTM 的閘門概念相似）。</li></ul>'},
{t:'4 注意力配對',img:80,k:['fc'],h:'<h3 style="margin-top:6px">步驟 4：用注意力把條件對到病人記憶</h3><p>讓每一條收案條件對應到「子記憶」上：</p><ul><li>試驗條件嵌入 e 當作 <b>Query</b>。</li><li>對所有記憶槽（3 個網路 × 4 層）計算注意力權重 a，公式就是 3.8 節的 softmax：分子是 exp(m·MLP(e))，分母是對所有記憶槽加總。</li><li>用權重把記憶加權平均，得到配對記憶 m̃（Response）。</li><li>把 e 與 m̃ 一起送進<b class="t" data-k="fc">全連接層</b>，輸出配對預測 ŷ。</li></ul><p>因為每一條條件自己去「查」病人記憶，不需要把一位病人壓成單一向量去對齊很多試驗，這減輕了<b>多對多配對</b>的困擾（挑戰 2）。第 86 頁的熱圖就是這裡的注意力權重。</p>'},
{t:'5 損失函數',img:81,k:[],h:'<h3 style="margin-top:6px">步驟 5：納入「拉近」、排除「推遠」</h3><ul><li><b>分類損失</b> 𝓛_c：預測 ŷ 與真實配對結果之間的交叉熵（3.4 節）。</li><li><b>納入／排除損失</b> 𝓛_d（d 是條件嵌入 e 與配對記憶 m̃ 的相似度）：<br>若是<b>納入條件</b>：損失 ＝ 1 − d，要讓它趨近 0，也就是把病人記憶<b>拉近</b>（Pull）條件；<br>若是<b>排除條件</b>：損失 ＝ max(0, d − α)，要讓相似度低於門檻 α，也就是把病人記憶<b>推遠</b>（Push）。</li><li><b>總損失</b>：𝓛 ＝ 𝓛_c ＋ 𝓛_d。</li></ul><p>這就是挑戰 3 的解法：同一個病人特徵，遇到納入條件要相似才好，遇到排除條件要不相似才好，用兩種相反的目標分別訓練。</p>'}
];
const cs=document.getElementById('compSteps'),cbd=document.getElementById('compBody');
cs.innerHTML=ST.map((s,i)=>'<button type="button" data-i="'+i+'">'+s.t+'</button>').join('');
const nt=(keys)=>keys.length?'<div class="nt"><h4>本步新名詞</h4>'+keys.map(k=>'<div data-g="'+k+'"></div>').join('')+'</div>':'';
const showS=i=>{cs.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i));const s=ST[i];cbd.innerHTML='<img src="img/w1/s'+s.img+'.jpg" alt="講義第 '+s.img+' 頁"><p class="note" style="margin-top:6px">講義第 '+s.img+' 頁，點圖可放大</p>'+s.h+nt(s.k)+'<div class="btns"><button type="button" data-n="'+(i-1)+'"'+(i?'':' disabled')+'>上一步</button><button type="button" data-n="'+(i+1)+'"'+(i<ST.length-1?'':' disabled')+'>下一步</button></div>';AIM.fillG(cbd)};
cs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showS(+b.dataset.i)});
cbd.addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(b&&!b.disabled)showS(+b.dataset.n)});

showS(0);
}};
}
