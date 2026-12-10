window.WEEKS=window.WEEKS||{};
{
const Q=[
['類藥化學空間與人類實際可用藥物的數量級差距大約是多少？',['10⁶ 對 10⁴','10⁶⁰ 對 10⁴','10¹² 對 10⁸','兩者差不多'],1,'講義第 7 頁：類藥化學空間約 10⁶⁰ 種化合物，人類可用的藥物約 10⁴ 個。任何「全部試一遍」的策略都不可能。'],
['高通量篩選（HTS）的第三個目的——除了快速篩過化合物庫與找出有活性的化合物——是什麼？',['降低實驗室人力成本','用資料學出「什麼樣的化合物容易有活性」','取代臨床試驗','自動撰寫論文'],1,'講義第 9 頁。這一點正是機器學習切入的地方：HTS 不只是篩選，也是產生訓練資料。'],
['下列何者<b>不是</b>講義列出的 HTS 資料型態？',['類別型（有活性／無活性）','連續型（單點或劑量反應）','多重讀值（不同波長或時間點、影像）','病人的存活時間'],3,'講義第 10 頁列出前三種；存活時間屬於臨床資料，不是 HTS 的讀值。'],
['Tanimoto 係數的定義是什麼？',['兩個指紋相同位元的比例（含同為 0 的位）','交集除以聯集：同時為 1 的位數 ÷ 至少一個為 1 的位數','兩個指紋的歐氏距離','指紋長度的比值'],1,'T = |A∩B| / |A∪B| = c/(a+b−c)，就是 Jaccard 指數。它只看「有」不看「沒有」——兩個分子同樣都缺某片段，不會讓它們變得比較像。'],
['神經指紋相較於傳統鍵控指紋的主要優點是什麼？',['計算速度快一百倍','每一維可以被「同一種結構的各種變化」啟動，因此更可解釋、可用較短的向量','不需要任何訓練資料','完全不會有雜湊碰撞'],1,'講義第 21 頁：傳統指紋的每一位只能被單一半徑的單一片段啟動（碰撞除外）；神經指紋則可被同一結構的變體啟動。'],
['講義第 19 頁提醒的限制是什麼？',['SMILES 字串太長','圖上的距離不一定對應三維結構中原子之間的歐氏距離','指紋長度必須是 2 的冪次','分子量太大無法計算'],1,'化學鍵上隔很遠的兩個原子，摺疊後可能空間上很近，因此需要修改圖距離的定義或引入三維結構。'],
['TDC（Therapeutics Data Commons）的 22 個 ADMET 終點中，「hERG 阻斷」屬於哪一類？',['吸收 A','分布 D','代謝 M','毒性 T'],3,'講義第 20 頁：毒性類包含 LD50 急性毒性、hERG 阻斷、Ames 致突變性、藥物引起的肝損傷。hERG 阻斷與心律不整風險有關。'],
['講義第 24 頁關於分子性質預測的三個結論，下列何者正確？',['某一個方法在所有情境都最好','沒有單一方法在所有情境最好；預訓練會提升表現；預訓練過的圖模型整體最強','預訓練會造成過度擬合，應避免','指紋方法全面優於圖模型'],1,'這提醒我們：看到「我們的模型最好」時，要先問是在哪個基準、哪種切分、重複幾次。'],
['變分自編碼器（VAE）在分子設計中最關鍵的貢獻是什麼？',['壓縮檔案大小','把離散的分子對應到連續的潛在空間，使梯度上升與貝氏最佳化成為可能','自動合成分子','預測臨床試驗結果'],1,'分子世界是離散的（不能有 0.5 個碳），但最佳化演算法需要連續空間。VAE 等於在兩者之間蓋一座橋。'],
['為什麼「一個原子一個原子」生成分子行不通？',['速度太慢','中間狀態常常化學上無效（違反價數規則）、難以驗證，而且步驟序列很長使訓練困難','會侵犯專利','無法使用 GPU'],1,'講義第 30 頁。價數規則：碳 4、氮 3、氧 2。逐原子生成就像一個字母一個字母拼單字，中途幾乎都不是合法的詞。'],
['接合樹（junction tree）分解的關鍵數字是什麼？',['在 25 萬個分子上，簇的詞彙量不到 800 個','需要超過 100 萬種零件','每個分子剛好分成 10 個簇','樹的深度固定為 5'],0,'講義第 33 頁。零件數量有限，正是「逐片段生成」可行的原因。'],
['JT-VAE 的樹解碼器交替做哪兩種預測？',['編碼與解碼','拓撲預測（展開子節點或回溯）與標籤預測（這個節點是哪一種簇）','分類與迴歸','正向與反向傳播'],1,'講義第 46–48 頁。並用 GRU 編碼當前狀態的整棵子樹。'],
['JT-VAE 的圖解碼器如何把簇組裝成分子？',['隨機挑一種組裝方式','枚舉各種合併方式，用圖編碼器編碼每個候選，再以 f(G_i)=h_{G_i}·z_G 打分','直接輸出 SMILES 字串','呼叫化學軟體求解'],1,'講義第 49–50 頁。枚舉＋打分，確保組裝結果既有效又符合潛在向量。'],
['在生成有效性的比較中，JT-VAE 與 GVAE 的數字分別是？',['100% 與 7.2%','89.2% 與 43.5%','93.5% 與 13.5%','50% 與 25%'],0,'講義第 54 頁：GVAE 7.2、GraphVAE 13.5、SD-VAE 43.5、DeepGMG 89.2、JT-VAE（不檢查）93.5、JT-VAE 100。JT-VAE 在生成過程逐步檢查化學有效性。'],
['局部最佳化的結果顯示了什麼取捨？',['保留原結構越多，可改善的幅度越小（0.2→1.91、0.4→1.68、0.6→0.84）','保留原結構越多，改善幅度越大','兩者無關','保留度不影響結果'],0,'講義第 58–60 頁。這很像臨床上的換藥取捨：大改可以衝高效價，但先前的安全性與藥動學資料就作廢了。'],
['TDC DTI-DG 排行榜的切分方式是什麼？為什麼重要？',['隨機切分，因為最公平','依年份切分：2013–2018 為分布內，2019–2021 為分布外，用以檢驗模型對未來資料的泛化','依分子量切分','依國家切分'],1,'講義第 63 頁。依時間切分比隨機切分更接近真實使用情境，也更嚴格。'],
['在該排行榜上，ERM 方法從 2013 年到 2021 年的 Pearson 相關係數變化是？',['從 0.747 降到約 0.06，幾乎失去預測力','從 0.3 升到 0.9','維持在 0.7 左右','無法得知'],0,'這是本週最重要的一張表。七種領域泛化方法（MMD、CORAL、IRM、GroupDRO、MTL、ANDMask）都沒能真正解決這個問題。'],
['用流行病學的語言，上述現象最接近下列哪一個概念？',['測量誤差','外部效度不足／分布偏移——在 A 情境建立的模型搬到 B 情境就失準','選擇偏誤','迴歸稀釋'],1,'對應的處理方式是外部驗證與重新校準。也因此，評讀 AI 模型時要先問：切分是隨機還是依時間／依機構？隨機切分幾乎一定會高估。'],
['PocketGen 的核心機制是什麼？',['用語言模型直接輸出蛋白質序列','以雙層圖 Transformer（殘基／配體層級＋原子層級）反覆修正口袋的序列與結構，使與目標配體的結合親和力最大','隨機突變後篩選','從資料庫檢索最相似的口袋'],1,'講義第 66–67 頁。序列從 …FDGK???????FPP… 逐步填成 …FDGKDGLLAHAFPP…。'],
['評讀 PocketGen 的結果時，最應該注意什麼？',['樣本數太小','結構有效性、序列還原率與「預測的」結合親和力都是計算指標，與實際表現、純化、測活性是不同量級的驗證','它只能用於抗體','它沒有使用深度學習'],1,'要區分「預測親和力提升」與「實測親和力提升」。'],
['Webster 為什麼選擇用基因擾動資料，而不是共表現或蛋白質交互作用？',['擾動資料比較便宜','共表現是共功能的必要但不充分條件；直接交互作用則不是共功能的必要條件；擾動是「介入」而非「觀察」','擾動資料樣本數最多','另外兩者無法計算'],1,'講義第 73 頁。擾動篩選相當於細胞層級的隨機試驗，這正是它比觀察性資料更有力的原因。'],
['Webster 的兩個關鍵參數是什麼？',['學習率與批次大小','字典大小 K（要學幾個功能）與載荷的稀疏度 T（每個基因最多由幾個功能組成）','層數與寬度','訓練輪數與早停'],1,'講義第 77 頁。稀疏很重要：若允許每個基因用上全部功能，配方就失去解釋力了。'],
['Webster 在基因毒性篩選中得到的著名結果是什麼？',['H2AFX ≈ 1.4 × 同源重組 + 0.8 × 非同源末端接合，Pearson r = 0.76，而這兩個功能在訓練時是被隱藏的','H2AFX 只有單一功能','所有基因都只對應一個功能','無法還原任何已知生物學'],0,'講義第 83 頁。這正是第 9 週 PINNACLE 用 H2AFX 說明多效性的資料證據，兩週可以連起來讀。'],
['「SHOC2 ≈ 活化的 KRAS + 活化的 NRAS + EGFR 訊號 + FGFR 訊號」這種性質稱為什麼？',['過度擬合','潛在空間的線性語意——刻意類比詞嵌入中「國王 − 男人 + 女人 ≈ 女王」的向量運算','隨機巧合','資料外洩'],1,'講義第 86、91 頁：類比於詞義，基因可以被建模成潛在生物功能上的分布。'],
['Webster 把化合物也投影進同一個空間，能揭露哪三類連結？',['同路徑上的兩個蛋白質、小分子與其蛋白質標靶、功能相似但結構不相似的兩個小分子','只有化合物之間的結構相似性','只有基因之間的共表現','藥物與病人的配對'],0,'講義第 89–90 頁。這份連結目錄可當成化合物的功能查找表，用來預測敏感性與基因毒性輪廓。']
];

const SVG='http://www.w3.org/2000/svg';
const mk=(t,a)=>{const e=document.createElementNS(SVG,t);for(const k in a)e.setAttribute(k,a[k]);return e};

/* 講義第 63 頁的實際數值 */
const YRS=[2013,2014,2015,2016,2017,2018,2019,2020,2021];
const SH={ERM:[.747,.711,.727,.718,.675,.677,.415,.538,.0609],
          MMD:[.745,.705,.725,.714,.674,.673,.423,.525,-.05],
          CORAL:[.749,.711,.726,.719,.676,.678,.42,.543,.0701],
          IRM:[.309,.457,.459,.523,.399,.377,.303,.157,.0491],
          GroupDRO:[.683,.717,.732,.722,.529,.729,.376,.472,.0134],
          MTL:[.729,.691,.714,.703,.661,.649,.414,.527,.0262],
          ANDMask:[.367,.466,.463,.524,.431,.361,.308,.158,.0538]};

WEEKS[10]={quiz:Q,init(root){

/* === Tanimoto === */
(()=>{
 const g=root.querySelector('#tanGrid');if(!g)return;
 const F=['苯環','羥基 -OH','羧基 -COOH','胺基 -NH2','酯基','鹵素','硫原子','雙鍵','五員環','醯胺','甲氧基','酮基'];
 let A=[1,1,1,0,1,0,0,1,0,0,0,1],B=[1,1,0,1,0,0,0,1,0,1,0,1];
 const draw=()=>{
  g.innerHTML='<table class="tant"><tr><th>結構片段</th><th>分子 A</th><th>分子 B</th></tr>'
   +F.map((f,i)=>'<tr><td>'+f+'</td>'
     +'<td><button type="button" class="bit'+(A[i]?' on':'')+'" data-s="A" data-i="'+i+'">'+A[i]+'</button></td>'
     +'<td><button type="button" class="bit'+(B[i]?' on':'')+'" data-s="B" data-i="'+i+'">'+B[i]+'</button></td></tr>').join('')
   +'</table>';
  const a=A.reduce((x,y)=>x+y,0),b=B.reduce((x,y)=>x+y,0),c=A.reduce((s,v,i)=>s+(v&&B[i]?1:0),0);
  const t=(a+b-c)?c/(a+b-c):0;
  root.querySelector('#tanOut').innerHTML='A 有 '+a+' 個片段、B 有 '+b+' 個、兩者共有 '+c+' 個<br>'
   +'T ＝ '+c+' ／ ('+a+' ＋ '+b+' − '+c+') ＝ <b>'+t.toFixed(3)+'</b>'
   +'<span class="hb" style="--w:'+(t*100).toFixed(0)+'%"></span><br>'
   +(t>=0.85?'極相似（藥物化學上常視為同一系列）':t>=0.6?'相當相似':t>=0.3?'有些相似':'不相似');
 };
 g.addEventListener('click',e=>{const b=e.target.closest('.bit');if(b){(b.dataset.s==='A'?A:B)[+b.dataset.i]^=1;draw()}});
 draw();
})();

/* === 逐原子 vs 逐片段 === */
(()=>{
 const box=root.querySelector('#genBox');if(!box)return;
 const ATOM=[['O',1],['O–N',0],['O–N=',0],['O–N(S)',0],['O–N(S)環',1]];
 const FRAG=[['O',1],['O–N 片段',1],['加上硫雜環',1]];
 let ia=0,ifr=0;
 const draw=()=>{
  box.innerHTML='<div><b>逐原子生成</b><br><div class="genstate">'+ATOM[ia][0]+'</div>'
   +'<span class="'+(ATOM[ia][1]?'okv':'badv')+'">'+(ATOM[ia][1]?'化學上有效':'無效（違反價數規則）')+'</span><br>'
   +'<button type="button" id="gaBtn">加一個原子</button> 第 '+(ia+1)+' / '+ATOM.length+' 步</div>'
   +'<div><b>逐片段生成</b><br><div class="genstate">'+FRAG[ifr][0]+'</div>'
   +'<span class="okv">化學上有效</span><br>'
   +'<button type="button" id="gfBtn">加一個片段</button> 第 '+(ifr+1)+' / '+FRAG.length+' 步</div>';
  const bad=ATOM.slice(0,ia+1).filter(x=>!x[1]).length;
  root.querySelector('#genOut').innerHTML='目前為止，逐原子路徑已經過 <b>'+bad+'</b> 個無效中間狀態；逐片段路徑為 <b>0</b> 個。<br>'
   +'這就是 JT-VAE 生成有效率能達到 100%、而逐節點方法（GraphVAE 13.5%、DeepGMG 89.2%）較低的原因。';
 };
 box.addEventListener('click',e=>{
  if(e.target.id==='gaBtn'){ia=(ia+1)%ATOM.length;draw()}
  if(e.target.id==='gfBtn'){ifr=(ifr+1)%FRAG.length;draw()}});
 draw();
})();

/* === 分布偏移 === */
(()=>{
 const svg=root.querySelector('#shiftSvg');if(!svg)return;
 let m='ERM';
 root.querySelector('#shiftBtns').innerHTML=Object.keys(SH).map(k=>'<button type="button" class="'+(k===m?'on':'')+'" data-m="'+k+'">'+k+'</button>').join('');
 const draw=()=>{
  const v=SH[m];svg.textContent='';
  const X=i=>55+i*50,Y=y=>190-y*210;
  svg.appendChild(mk('rect',{x:40,y:-20,width:6*50+5,height:230,fill:'light-dark(#f0f0f0,#2a2a2a)'}));
  svg.appendChild(mk('rect',{x:40+6*50+5,y:-20,width:3*50,height:230,fill:'light-dark(#fdf0dd,#33281a)'}));
  [0,0.25,0.5,0.75].forEach(y=>{svg.appendChild(mk('line',{x1:40,y1:Y(y),x2:500,y2:Y(y),stroke:'var(--line)','stroke-dasharray':'3 3'}));
   const t=mk('text',{x:34,y:Y(y)+4,'text-anchor':'end','font-size':11});t.textContent=y.toFixed(2);svg.appendChild(t)});
  let d='';v.forEach((y,i)=>{d+=(i?'L':'M')+X(i)+' '+Y(y)});
  svg.appendChild(mk('path',{d:d,fill:'none',stroke:'#2b7a78','stroke-width':2.5}));
  v.forEach((y,i)=>{svg.appendChild(mk('circle',{cx:X(i),cy:Y(y),r:4,fill:i<6?'#2b7a78':'#d79b00'}));
   const t=mk('text',{x:X(i),y:218,'text-anchor':'middle','font-size':10});t.textContent=YRS[i];svg.appendChild(t)});
  const l1=mk('text',{x:180,y:14,'text-anchor':'middle','font-size':12});l1.textContent='分布內（2013–2018）';svg.appendChild(l1);
  const l2=mk('text',{x:420,y:14,'text-anchor':'middle','font-size':12});l2.textContent='分布外（2019–2021）';svg.appendChild(l2);
  const ind=v.slice(0,6).reduce((a,b)=>a+b,0)/6,ood=v.slice(6).reduce((a,b)=>a+b,0)/3;
  root.querySelector('#shiftOut').innerHTML='<b>'+m+'</b>：分布內平均 r ＝ '+ind.toFixed(3)+'，分布外平均 r ＝ '+ood.toFixed(3)
   +'（下降 '+((1-ood/ind)*100).toFixed(0)+'%）；2021 年單年僅 '+v[8].toFixed(4)+'。<br>'
   +'切換不同的領域泛化方法可以看到：<mark>沒有任何一種真正解決了分布外的問題</mark>。';
 };
 root.querySelector('#shiftBtns').addEventListener('click',e=>{const b=e.target.closest('button');
  if(b&&b.dataset.m){m=b.dataset.m;root.querySelectorAll('#shiftBtns button').forEach(x=>x.classList.toggle('on',x===b));draw()}});
 draw();
})();

/* === Webster 稀疏字典 === */
(()=>{
 const ctl=root.querySelector('#webCtl');if(!ctl)return;
 const n=20,HR=[],EJ=[];
 let s=7;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};
 for(let i=0;i<n;i++){HR.push(i<5?0.5+rnd()*0.5:rnd()*0.15);EJ.push(i>=12?0.4+rnd()*0.5:rnd()*0.15)}
 const MEAS=HR.map((h,i)=>1.4*h+0.8*EJ[i]+(rnd()-0.5)*0.45);
 let a=0.6,b=0.6;
 const cor=(x,y)=>{const mx=x.reduce((p,q)=>p+q,0)/x.length,my=y.reduce((p,q)=>p+q,0)/y.length;
  let sx=0,sy=0,sxy=0;x.forEach((v,i)=>{sx+=(v-mx)**2;sy+=(y[i]-my)**2;sxy+=(v-mx)*(y[i]-my)});return sxy/Math.sqrt(sx*sy)};
 const draw=()=>{
  const AP=HR.map((h,i)=>a*h+b*EJ[i]);
  const svg=root.querySelector('#webSvg');svg.textContent='';
  const X=i=>35+i*24,Y=v=>180-v*62;
  svg.appendChild(mk('line',{x1:30,y1:180,x2:510,y2:180,stroke:'var(--line)'}));
  let d1='',d2='';MEAS.forEach((v,i)=>{d1+=(i?'L':'M')+X(i)+' '+Y(v)});
  AP.forEach((v,i)=>{d2+=(i?'L':'M')+X(i)+' '+Y(v)});
  svg.appendChild(mk('path',{d:d1,fill:'none',stroke:'#7b2d8e','stroke-width':2.4}));
  svg.appendChild(mk('path',{d:d2,fill:'none',stroke:'#d79b00','stroke-width':2.4,'stroke-dasharray':'5 4'}));
  const t1=mk('text',{x:40,y:22,'font-size':12,fill:'#7b2d8e'});t1.textContent='實測的 H2AFX 適應度效應';svg.appendChild(t1);
  const t2=mk('text',{x:40,y:38,'font-size':12,fill:'#d79b00'});t2.textContent='字典近似值 a×同源重組 + b×末端接合';svg.appendChild(t2);
  const t3=mk('text',{x:270,y:196,'text-anchor':'middle','font-size':11});t3.textContent='20 種處理（左側為同源重組相關，右側為末端接合相關）';svg.appendChild(t3);
  const r=cor(MEAS,AP);
  root.querySelector('#webOut').innerHTML='a ＝ '+a.toFixed(1)+'、b ＝ '+b.toFixed(1)
   +'　Pearson r ＝ <b>'+r.toFixed(3)+'</b><span class="hb" style="--w:'+(Math.max(0,r)*100).toFixed(0)+'%"></span><br>'
   +(a>=1.2&&a<=1.6&&b>=0.6&&b<=1.0?'接近講義的解（1.4 與 0.8，r ＝ 0.76）。':'試著把 a 調到 1.4、b 調到 0.8 看看。')
   +'<br><br>注意：只用<b>兩個</b>功能就能近似整條曲線，這就是「稀疏」的意思——如果允許用上全部 20 個功能，一定配得更準，但就不能說「這個基因在做哪兩件事」了。';
 };
 ctl.innerHTML='<label class="mini">a（同源重組的載荷）<input type="range" id="wa" min="0" max="2" step="0.1" value="0.6"></label>'
  +'<label class="mini">b（末端接合的載荷）<input type="range" id="wb" min="0" max="2" step="0.1" value="0.6"></label>';
 ctl.addEventListener('input',e=>{if(e.target.id==='wa')a=+e.target.value;if(e.target.id==='wb')b=+e.target.value;draw()});
 draw();
})();

},extra:['gnn','ssl','pretrain','ood','valency','moa','crispr','pcc']};
}
