window.WEEKS=window.WEEKS||{};
{
const Q=[
['PINNACLE 用「apple」這個字開場，是為了說明什麼？',['詞彙量越大越好','同一個實體在不同情境中意義不同，因此需要情境化表徵','蘋果公司也做 AI','語言模型無法處理專有名詞'],1,'講義開場：就像 apple 在不同句子裡意思不同，同一個蛋白質（如 H2AFX）在不同細胞情境中也承擔不同功能，所以需要細胞類型專一的表徵。'],
['講義以 H2AFX 為例說明「多效性」，它在不同情境中分別與哪兩條 DNA 修復路徑相關？',['複製與轉錄','同源重組與非同源末端接合','糖解與氧化磷酸化','泛素化與自噬'],1,'講義：在某些情境與同源重組有關（對應 PARP 抑制劑 olaparib），在另一些情境與非同源末端接合有關（對應 doxorubicin）。'],
['PINNACLE 的單細胞資料來源與規模是？',['Tabula Sapiens：15 位捐贈者、24 種組織、177 種細胞類型、483,152 個細胞','TCGA：約一萬個腫瘤樣本','UK Biobank：50 萬人','GTEx：54 種組織的大量 RNA'],0,'講義。由此切出 156 個細胞類型專一的蛋白質交互作用網路，涵蓋 62 種組織，每個網路平均 2,530.5 ± 676.8 個蛋白質。'],
['PINNACLE 的「元圖」（meta-graph）包含什麼？',['所有蛋白質的三維結構','細胞－細胞交互作用、組織的親子關係、細胞－組織關係','藥物的化學指紋','病人的臨床變項'],1,'講義：3,567 條細胞－細胞交互作用邊（CellPhoneDB，p&lt;0.001）、79 條組織親子關係（BRENDA）、372 條細胞－組織邊。它讓資料稀少的細胞類型能借用相關細胞的資訊。'],
['PINNACLE 的「注意力橋」（attention bridge）作用是什麼？',['壓縮模型參數','連接蛋白質層與元圖層，使細胞類型的表徵與蛋白質表徵互相影響','加速矩陣乘法','處理缺失值'],1,'講義：架構包含蛋白質層注意力、元圖層注意力，以及把兩者連起來的注意力橋。'],
['PINNACLE 的訓練目標是什麼？',['監督式的疾病分類','自監督的連結預測（遮住部分已知邊讓模型預測）','強化學習','影像分割'],1,'自監督連結預測不需要人工標註，是第 8 週 SHEPHERD 與本週多個模型共用的策略。'],
['在 PINNACLE 的治療標靶評估中，什麼被當成「陽性」標籤？',['任何在文獻中被提到的蛋白質','已進入第 2 期以上臨床試驗的標靶','有結構被解出的蛋白質','高表現量的基因'],1,'以第 2 期以上試驗標靶為陽性，代表至少通過安全性與初步療效；評估指標為 APR@K。'],
['APR@K 這個指標衡量的是什麼？',['模型的訓練速度','前 K 名預測中真正標靶的比例，並考慮排名位置','預測的信賴區間寬度','資料的缺失比例'],1,'命中排在越前面貢獻越大，所以同樣命中兩個，排第 1、2 名的分數高於排第 4、5 名。'],
['PINNACLE 在類風濕性關節炎（RA）中表現最好的細胞類型是什麼？為什麼這算是好跡象？',['肝細胞；因為肝臟代謝藥物','CD4⁺ 輔助型 T 細胞；與 RA 的免疫學機制相符，可視為一個正向對照','紅血球；因為數量最多','神經元；因為疼痛'],1,'模型指向的細胞類型與既有的疾病機制知識一致，是一種正向對照（positive control）——若模型指向完全不相關的細胞，就該懷疑。'],
['NeuroKG 的規模，以及它的品質查核結果是？',['1,000 個節點；全部經人工確認','147,020 個節點、7,366,745 條邊；疾病相關邊中 83.87% 有文獻支持','50 萬個節點；準確率 99%','無法得知'],1,'講義。約六分之一的疾病邊找不到文獻支持——知識圖譜的邊代表「目前記錄的內容」，而非事實本身。'],
['一般化的訊息傳遞式 h_u=φ(x_u, Agg ψ(x_u,x_v)) 中，Agg 必須具備什麼性質？',['必須可微且單調遞增','必須與鄰居的順序無關','必須輸出 0 或 1','必須是線性的'],1,'鄰居沒有天然順序，所以彙整函數必須是加總、平均、取最大或注意力加權這類與順序無關的運算（第 8 週的「順序不變性」問題）。'],
['PROTON 的負採樣，為什麼依邊類型「盛行率的平方根」比例抽取？',['為了讓計算更快','避免數量龐大的邊類型壟斷訓練訊號，同時保留常見類型較多的合理性','因為平方根一定是整數','為了符合常態分布假設'],1,'例如 700 萬條蛋白質邊對 1 萬條藥物邊，原比例是 700 倍，開平方根後約 26 倍——稀有類型不被淹沒。'],
['從流行病學角度，知識圖譜連結預測的「負例」最主要的問題是什麼？',['負例太少','負例其實是「圖中沒有記錄」而非真正不存在，屬於結果錯誤分類，會高估模型表現','負例的權重太高','負例無法計算梯度'],1,'把「未被發現」當成陰性，會讓 AUROC 被高估，也可能把尚未被研究的真實關係學成負的。'],
['雙線性解碼器 σ(x_uᵀW_r x_v) 的關鍵設計是什麼？',['所有關係共用一個權重矩陣','每一種關係 r 都有自己的權重矩陣 W_r，所以同一對節點在不同關係上可以有完全不同的分數','只用內積，不需要參數','先把向量標準化再相加'],1,'可以把 W_r 想成「每種關係一副不同的眼鏡」；σ 把分數壓到 0 與 1 之間。PROTON 測試 AUROC 0.9145、準確率 82.23%。'],
['PROTON 用 GPT-4o 評分其藥物推薦（601 項接受、276 項拒絕）。這個評估最大的限制是什麼？',['樣本數太小','評審模型與知識圖譜可能來自重疊的文獻來源，評估並不獨立，且「合理」不等於有療效','GPT-4o 不懂中文','未使用交叉驗證'],1,'這類結果適合當篩選工具，不能當作效果估計。'],
['GNNExplainer 的解釋邏輯屬於下列哪一種？',['把權重由大到小排序','學一個稀疏遮罩，找出「拿掉哪些邊預測就會改變」的反事實解釋','計算每個特徵的平均值','用另一個語言模型重新敘述'],1,'以稀疏性與熵的正規化項確保解釋精簡；思路與流行病學的反事實推論相同——若這條證據不存在，結論會不會變？'],
['講義中 aflibercept 與後續失智診斷的關聯為 HR 0.63（0.53–0.75），只控制了年齡與性別。最適當的解讀是？',['aflibercept 可預防失智，可以開始使用','這是假設生成的訊號；存在適應症造成的干擾、健康順從者偏誤與免疫時間偏誤等問題，需以目標試驗模擬進一步檢驗','因為信賴區間不含 1，所以具有因果關係','HR 小於 1 代表沒有關聯'],1,'會使用 aflibercept 的人本身因眼部疾病而就醫，健康狀況、就醫行為與存活機率都與一般族群不同；只控制年齡性別遠遠不足。'],
['TxGNN 的「疾病匯聚」為什麼能做到零樣本預測？',['因為它用了更大的語言模型','因為沒有藥物的疾病仍與其他疾病共享表現型、基因與路徑，表徵會落在機制相似的疾病附近，可借用其藥物訊號','因為它會隨機猜測','因為它只預測常見疾病'],1,'講義。知識圖譜含 17,080 種疾病（PrimeKG）；這和流病裡用階層模型為小亞群「部分匯聚」借力的想法相同。'],
['TxGNN 的主要量化結果是？',['適應症提升 49.2%、禁忌症提升 35.1%','準確率 99%','AUROC 0.63','縮短診斷時間 5 年'],0,'講義。另外路徑式解釋使臨床專家判斷準確度提升 46%、信心提升 49%（使用者研究設定）。'],
['「TxGNN 的預測與真實世界的標籤外處方一致」屬於什麼等級的證據？',['隨機對照試驗等級','一致性檢查（face validity）；醫師標籤外用藥的依據多半也進了知識圖譜，兩者不獨立','統合分析等級','因果推論等級'],1,'它說明模型沒有胡說，但不能作為療效證據。'],
['把本週三個研究放在一起，最恰當的總結是？',['AI 已能取代臨床試驗','它們產生的是「排序好的假設」，最強的驗證仍停在體外／體內模型與一致性檢查，前瞻性臨床驗證尚未完成','知識圖譜的邊都是經過實驗確認的事實','零樣本預測不需要任何既有知識'],1,'合理的用法是：用這些模型挑選要進一步做目標試驗模擬或實驗驗證的候選。'],
['下列哪一項正確描述了 PINNACLE 的「情境化」與流行病學概念的對應？',['等同於中介分析','類似效應修飾的分層估計——承認細胞類型是蛋白質功能的修飾因子，不該只估一個整體效應','等同於傾向分數配對','等同於敏感度分析'],1,'這與基因－飲食交互作用的分層動機一致：一個整體效應會把異質性平均掉。']
];

const SVG='http://www.w3.org/2000/svg';
const mk=(t,a)=>{const e=document.createElementNS(SVG,t);for(const k in a)e.setAttribute(k,a[k]);return e};

WEEKS[9]={quiz:Q,init(root){

/* === APR@K === */
(()=>{
 const row=root.querySelector('#aprRow');if(!row)return;
 let hit=[1,0,1,0,0,1,0,0,1,0];
 const draw=()=>{
  const K=+root.querySelector('#aprK').value;
  root.querySelector('#aprKv').textContent=K;
  row.innerHTML=hit.map((h,i)=>'<button type="button" class="aprc'+(h?' hit':'')+(i<K?' ink':'')+'" data-i="'+i+'">'+(i+1)+'<br>'+(h?'◯':'×')+'</button>').join('');
  let c=0,s=0;const parts=[];
  for(let i=0;i<K;i++){if(hit[i]){c++;const p=c/(i+1);s+=p;parts.push('第 '+(i+1)+' 名命中 → '+c+'/'+(i+1)+' ＝ '+p.toFixed(3))}}
  const apr=c?s/c:0;
  root.querySelector('#aprOut').innerHTML='<b>前 '+K+' 名中命中 '+c+' 個</b>'
   +(parts.length?'<br>'+parts.join('<br>')+'<br>平均 → <b>APR@'+K+' ＝ '+apr.toFixed(3)+'</b>'
     :'<br>前 '+K+' 名沒有命中，APR@'+K+' ＝ 0');
 };
 row.addEventListener('click',e=>{const b=e.target.closest('.aprc');if(b){hit[+b.dataset.i]^=1;draw()}});
 root.querySelector('#aprK').addEventListener('input',draw);
 draw();
})();

/* === 雙線性解碼器 === */
(()=>{
 const ctl=root.querySelector('#bilCtl');if(!ctl)return;
 const REL={'治療（indication）':[[1.2,-0.3,0.1],[-0.2,0.9,0.4],[0.1,0.3,1.1]],
            '禁忌（contraindication）':[[-0.9,0.4,0.2],[0.5,-1.1,0.3],[0.2,0.2,-0.8]],
            '標靶（target）':[[0.3,1.0,-0.4],[1.0,0.2,0.5],[-0.4,0.5,0.6]]};
 const u=[0.8,0.3,-0.2],v=[0.5,0.9,0.4];
 const sig=x=>1/(1+Math.exp(-x));
 const draw=()=>{
  let h='<div><b>藥物向量 x_u</b><br>'+u.map((x,i)=>'u'+(i+1)+'＝'+x.toFixed(2)).join('　')+'</div>'
       +'<div><b>疾病向量 x_v</b><br>'+v.map((x,i)=>'v'+(i+1)+'＝'+x.toFixed(2)).join('　')+'</div>';
  h+='<div style="grid-column:1/-1"><b>三種關係的分數 σ(x_uᵀ W_r x_v)</b><br>';
  for(const r in REL){const W=REL[r];
   let s=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=u[i]*W[i][j]*v[j];
   const p=sig(s);
   h+='<div style="margin:4px 0">'+r+'：原始分數 '+s.toFixed(3)+' → σ ＝ <b>'+p.toFixed(3)+'</b>'
    +'<span class="hb" style="--w:'+(p*100).toFixed(0)+'%"></span></div>'}
  h+='</div>';
  root.querySelector('#bilOut').innerHTML=h;
 };
 ctl.innerHTML=['u','v'].map(n=>'<div>'+[0,1,2].map(i=>
   '<label class="mini">'+n+(i+1)+'<input type="range" data-n="'+n+'" data-i="'+i+'" min="-1.5" max="1.5" step="0.1" value="'+(n==='u'?u[i]:v[i])+'"></label>').join('')+'</div>').join('');
 ctl.addEventListener('input',e=>{const r=e.target;if(r.dataset.n){(r.dataset.n==='u'?u:v)[+r.dataset.i]=+r.value;draw()}});
 draw();
})();

/* === 邊遮罩解釋器 === */
(()=>{
 const svg=root.querySelector('#emSvg');if(!svg)return;
 const N=[['藥物 D',60,125],['蛋白 P1',190,50],['蛋白 P2',190,125],['蛋白 P3',190,205],['路徑 W',310,90],['疾病 X',420,125]];
 const E=[[0,1,1.0],[0,2,0.7],[0,3,0.3],[1,4,1.1],[2,4,0.5],[3,5,0.4],[4,5,1.2]];
 let off=new Set();
 const score=hide=>{
  /* 示意：分數 = 所有 D→…→X 路徑的權重乘積之和 */
  const paths=[[0,3,6],[1,4,6],[2,5]];
  let s=0;paths.forEach(p=>{if(p.some(i=>hide.has(i)))return;s+=p.reduce((a,i)=>a*E[i][2],1)});
  return s};
 const base=score(new Set());
 const draw=()=>{
  svg.textContent='';
  E.forEach((e,i)=>{const a=N[e[0]],b=N[e[1]],hid=off.has(i);
   const l=mk('line',{x1:a[1],y1:a[2],x2:b[1],y2:b[2],stroke:hid?'var(--line)':'#2b7a78','stroke-width':hid?1.2:1+e[2]*2.2,'stroke-dasharray':hid?'4 4':'','style':'cursor:pointer'});
   l.dataset.e=i;svg.appendChild(l)});
  N.forEach(n=>{
   svg.appendChild(mk('rect',{x:n[1]-42,y:n[2]-15,width:84,height:30,rx:8,fill:'var(--card)',stroke:'var(--line)'}));
   const t=mk('text',{x:n[1],y:n[2]+4,'text-anchor':'middle','font-size':12});t.textContent=n[0];svg.appendChild(t)});
  const s=score(off);
  const imp=E.map((e,i)=>[i,base-score(new Set([i]))]).sort((a,b)=>b[1]-a[1]);
  root.querySelector('#emOut').innerHTML='<b>目前預測分數：'+s.toFixed(3)+'</b>（完整圖為 '+base.toFixed(3)+'，已遮 '+off.size+' 條邊）<br>'
   +'各邊單獨遮掉造成的分數下降：'+imp.map(x=>(N[E[x[0]][0]][0]+'→'+N[E[x[0]][1]][0]+' '+x[1].toFixed(2))).join('　')
   +'<br><br>下降最多的邊就是這個預測的解釋；下降為 0 的邊（例如不在任何完整路徑上的邊）對預測沒有貢獻。';
 };
 svg.addEventListener('click',e=>{const l=e.target.closest('line[data-e]');if(l){const i=+l.dataset.e;off.has(i)?off.delete(i):off.add(i);draw()}});
 root.querySelector('#emReset').addEventListener('click',()=>{off=new Set();draw()});
 root.querySelector('#emBest').addEventListener('click',()=>{
  const imp=E.map((e,i)=>[i,base-score(new Set([i]))]).sort((a,b)=>b[1]-a[1]);
  off=new Set([imp[0][0],imp[1][0]]);draw()});
 draw();
})();

/* === 疾病匯聚 === */
(()=>{
 const ctl=root.querySelector('#poolCtl');if(!ctl)return;
 const D=[{n:'疾病 A（共享表現型）',sim:0.8,dr:{'藥物 α':0.9,'藥物 β':0.4}},
          {n:'疾病 B（共享致病基因）',sim:0.6,dr:{'藥物 β':0.8,'藥物 γ':0.5}},
          {n:'疾病 C（共享路徑）',sim:0.3,dr:{'藥物 γ':0.9,'藥物 δ':0.7}}];
 const draw=()=>{
  const sc={};
  D.forEach(d=>{for(const k in d.dr)sc[k]=(sc[k]||0)+d.sim*d.dr[k]});
  const rows=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
  const mx=rows[0][1]||1;
  root.querySelector('#poolOut').innerHTML='<b>疾病 X 的候選藥物排名</b><br>'
   +rows.map((r,i)=>(i+1)+'. '+r[0]+'　'+r[1].toFixed(2)+'<span class="hb" style="--w:'+(r[1]/mx*100).toFixed(0)+'%"></span>').join('<br>')
   +'<br><br>把某個疾病的相似度拉到 0，它的藥物就不再被借用——這正是零樣本預測的來源：<b>相似疾病的訊號</b>。若相似度的定義有誤（例如知識圖譜的邊本身有偏誤），排名就會跟著錯。';
 };
 ctl.innerHTML=D.map((d,i)=>'<label class="mini">'+d.n+'　相似度 <b id="pv'+i+'">'+d.sim.toFixed(1)+'</b>'
  +'<input type="range" data-i="'+i+'" min="0" max="1" step="0.1" value="'+d.sim+'"></label>').join('');
 ctl.addEventListener('input',e=>{const r=e.target;if(r.dataset.i!==undefined){const i=+r.dataset.i;D[i].sim=+r.value;root.querySelector('#pv'+i).textContent=(+r.value).toFixed(1);draw()}});
 draw();
})();

},extra:['gnn','auroc','ppi','ssl','attention','counterfactual','tte','confounding']};
}
