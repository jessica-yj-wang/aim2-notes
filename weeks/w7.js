window.WEEKS=window.WEEKS||{};
{
const Q=[
['依講義，「可信賴 ML」希望模型除了準確之外還要？',['越大越好','可解釋、公平、保護隱私、有因果基礎、穩健','完全不需要資料','只在實驗室使用'],1,'第 4 頁：not only accurate but also explainable, fair, privacy‑preserving, causal, and robust。'],
['模型對女性病人用「病歷號碼 > 200」判斷生病，醫師據此決定不信任該模型對女性的預測。這屬於模型理解的哪種用途？',['提供補救','決定是否／何時信任模型預測','資料擴增','模型蒸餾'],1,'第 9 頁：Model understanding helps assess if and when to trust model predictions。'],
['Rudin（2019）對高風險決策的主張是？',['盡量用最深的神經網路','停止解釋黑盒子，改用本身可解釋的模型','只用顯著圖','不需要任何模型'],1,'Stop explaining black box ML models for high stakes decisions and use interpretable models instead。'],
['一個好的解釋必須同時具備哪兩個性質？',['快速與便宜','忠實（反映模型行為）與可理解（使用者看得懂）','準確與隨機','全域與局部'],1,'第 17 頁：Faithful 與 Understandable。'],
['LIME 的核心想法是？',['在整個資料集上訓練一棵樹','在要解釋的個案附近取樣並加權，擬合一個局部的簡單線性模型','計算所有特徵順序的邊際貢獻','從全黑影像積分梯度'],1,'複雜的決策邊界在一個點附近近似線性。'],
['Shapley 值的「效率性」指的是？',['計算很快','所有特徵的 Shapley 值加總等於這筆預測減去基準預測','只有一個特徵有值','與模型無關'],1,'預測被完整分配給各特徵；IG 的「完整性」也是同樣精神。'],
['Integrated Gradients 的計算需要先選一個什麼？',['基準輸入（如全黑影像）','決策樹','概念範例','受保護群體'],0,'IG 從基準到輸入沿直線內插並平均梯度；基準選擇會影響結果。'],
['「把喙換成另一種鳥的喙，預測就會翻轉」屬於哪一種解釋？',['特徵重要性','反事實解釋','模型蒸餾','統計均等'],1,'第 39 頁：What features need to be changed and by how much to flip a model’s prediction?'],
['TCAV 用來衡量什麼？',['單一像素的梯度','人類可理解的「概念」（如條紋）對預測的重要性','模型的參數量','群體的錯誤率'],1,'以概念範例學出概念激活向量，計算預測沿此方向的方向導數。'],
['模型蒸餾中，學生模型模仿的是？',['真實標籤','黑盒子模型的預測','隨機標籤','受保護屬性'],1,'第 49 頁：simpler, interpretable model optimized to mimic the model predictions；需檢查保真度。'],
['Obermeyer 等人（2019）發現照護管理演算法對黑人病人有偏誤，主要原因是？',['模型直接使用種族變項','模型預測醫療費用而非疾病，而同樣病情下黑人病人花費較少','樣本數太少','使用了 CNN'],1,'第 56 頁：The bias arises because the algorithm predicts health care costs rather than illness。'],
['「無知即公平」（不使用受保護屬性）的主要缺點是？',['計算太慢','郵遞區號等代理變項仍可能帶入受保護屬性的資訊','一定會降低準確度到 0','無法訓練模型'],1,'第 63 頁：Other proxies may still be included in a race‑blind setting。'],
['兩群體的基礎發生率不同、模型又不完美時，依 Kleinberg 等人的不可能定理：',['校準與錯誤率平衡可以同時完全成立','群體內校準與陽性／陰性類別的錯誤率平衡無法同時成立','所有公平定義都等價','只要不用種族變項就公平'],1,'除非完美預測或基礎發生率相同，否則三個條件無法同時滿足。'],
['「機會均等」（Hardt et al., 2016）要求各群體的什麼相同？',['被判陽性的比例','真陽性率（敏感度）','PPV','樣本數'],1,'均等化勝算則要求真陽性率與偽陽性率都相同。'],
['分別對「女性」與「黑人」兩個群體都滿足公平，卻對「黑人女性」不公平，這反映群體公平的哪個問題？',['計算效率','交織性／公平性選區劃分（fairness gerrymandering）','校準','過度擬合'],1,'第 90 頁：Group fairness can lead to violated individual fairness, e.g., intersectionality；fairness gerrymandering（Kearns et al., 2018）。']
];
WEEKS[7]={quiz:Q,init(root){
/* Shapley */
const F=['年齡','收縮壓','LDL'];const keys=['','A','S','L','AS','AL','SL','ASL'];const lab={'':'∅（只知道平均）','A':'{年齡}','S':'{收縮壓}','L':'{LDL}','AS':'{年齡, 收縮壓}','AL':'{年齡, LDL}','SL':'{收縮壓, LDL}','ASL':'{全部}'};
const v={'':8,'A':14,'S':13,'L':11,'AS':21,'AL':18,'SL':16,'ASL':26};
const st=root.querySelector('#shapTbl'),so=root.querySelector('#shapOut');
st.innerHTML='<table><thead><tr><th>已知特徵集合 S</th><th class="n">v(S)（%）</th></tr></thead><tbody>'+keys.map(k=>'<tr><td>'+lab[k]+'</td><td class="n"><input type="number" step="0.5" value="'+v[k]+'" data-k="'+k+'" style="width:5em;font-size:16px"></td></tr>').join('')+'</tbody></table>';
const norm=s=>['A','S','L'].filter(c=>s.includes(c)).join('');
const perms=[['A','S','L'],['A','L','S'],['S','A','L'],['S','L','A'],['L','A','S'],['L','S','A']];
const drawS=()=>{st.querySelectorAll('input').forEach(i=>v[i.dataset.k]=+i.value||0);const phi={A:0,S:0,L:0};const rows=[];
 perms.forEach(p=>{let cur='';const parts=[];p.forEach(f=>{const nx=norm(cur+f);const d=v[nx]-v[cur];phi[f]+=d/6;parts.push(F['ASL'.indexOf(f)]+' +'+d.toFixed(1));cur=nx});rows.push(p.map(f=>F['ASL'.indexOf(f)]).join(' → ')+'：'+parts.join('，'))});
 const tot=phi.A+phi.S+phi.L;const mx=Math.max(...Object.values(phi).map(Math.abs))||1;
 so.innerHTML='<p class="mini" style="margin:0 0 6px">六種加入順序的邊際貢獻：</p><div class="mini" style="line-height:1.7">'+rows.join('<br>')+'</div><p style="margin:10px 0 4px"><b>Shapley 值＝六種順序的平均：</b></p>'+['A','S','L'].map(f=>'<div class="hb" style="grid-template-columns:4.5em minmax(0,1fr) 4em"><span>'+F['ASL'.indexOf(f)]+'</span><i class="'+(phi[f]<0?'':'r')+'" style="width:'+Math.abs(phi[f])/mx*100+'%"></i><em>'+(phi[f]>=0?'+':'')+phi[f].toFixed(2)+'</em></div>').join('')+'<p class="mini">效率性檢查：'+phi.A.toFixed(2)+' ＋ '+phi.S.toFixed(2)+' ＋ '+phi.L.toFixed(2)+' ＝ '+tot.toFixed(2)+'；v(全部) − v(∅) ＝ '+(v.ASL-v['']).toFixed(2)+(Math.abs(tot-(v.ASL-v['']))<1e-6?' ✓':'')+'</p>'};
st.addEventListener('input',drawS);drawS();

/* counterfactual */
const ar=root.querySelector('#cfAr'),br=root.querySelector('#cfBr'),cr=root.querySelector('#cfCr'),co=root.querySelector('#cfOut');
const drawCF=()=>{const a=+ar.value,b=+br.value,c=+cr.value;root.querySelector('#cfA').textContent=a.toFixed(1);root.querySelector('#cfB').textContent=b;root.querySelector('#cfC').textContent=c;
 const lg=-9.5+0.9*a+0.08*b+0.03*c,p=1/(1+Math.exp(-lg)),hi=p>=.5;
 const na=(9.5-0.08*b-0.03*c)/0.9,nb=(9.5-0.9*a-0.03*c)/0.08,nc=(9.5-0.9*a-0.08*b)/0.03;
 const f=(x,lo,up,d)=>x<lo||x>up?'需要 '+x.toFixed(d)+'（超出合理範圍，單靠這個特徵做不到）':x.toFixed(d);
 co.innerHTML='<p style="margin:8px 0">預測風險＝<span class="big">'+(p*100).toFixed(0)+'%</span>　→ <b style="color:'+(hi?'var(--bad)':'var(--ok)')+'">'+(hi?'高風險':'非高風險')+'</b></p><p class="mini" style="margin:0">若只改變一個特徵、其他不變，要'+(hi?'降到':'升到')+'多少才會翻轉判定（風險＝50%）：</p><ul class="mini" style="margin:4px 0 0"><li>HbA1c：'+f(na,3,15,2)+' %</li><li>BMI：'+f(nb,12,60,1)+'</li><li>年齡：'+f(nc,0,110,0)+' 歲（年齡無法改變——這種反事實對病人沒有可行性）</li></ul>'};
[ar,br,cr].forEach(x=>x.addEventListener('input',drawCF));drawCF();

/* fairness */
const P=[[[40,10,10,40],[40,10,10,40]],[[40,10,10,40],[16,4,4,76]],[[40,10,10,40],[16,16,4,64]]];
const ft=root.querySelector('#fairT'),fo=root.querySelector('#fairOut');
const setP=i=>{root.querySelectorAll('#fairPre button').forEach((b,j)=>b.classList.toggle('on',j===i));['a','b'].forEach((g,gi)=>P[i][gi].forEach((n,k)=>{ft.querySelector('[data-c="'+g+k+'"]').value=n}));drawF()};
const met=([tp,fp,fn,tn])=>{const n=tp+fp+fn+tn||1;const d=(x,y)=>y?x/y:NaN;return{prev:(tp+fn)/n,sel:(tp+fp)/n,tpr:d(tp,tp+fn),fpr:d(fp,fp+tn),ppv:d(tp,tp+fp),npv:d(tn,tn+fn)}};
const drawF=()=>{const g=['a','b'].map(x=>[0,1,2,3].map(k=>Math.max(0,+ft.querySelector('[data-c="'+x+k+'"]').value||0)));const A=met(g[0]),B=met(g[1]);
 const R=[['盛行率（基礎發生率）','prev',''],['被判陽性比例','sel','統計均等'],['真陽性率 TPR','tpr','機會均等'],['偽陽性率 FPR','fpr','錯誤率平衡（＋TPR＝均等化勝算）'],['PPV','ppv','校準（相同分數下陽性比例相同）'],['NPV','npv','']];
 const fm=x=>isNaN(x)?'—':x.toFixed(2);
 fo.innerHTML='<table><thead><tr><th>指標</th><th class="n">群體 A</th><th class="n">群體 B</th><th class="n">差距</th><th>對應的公平定義</th></tr></thead><tbody>'+R.map(([n,k,def])=>{const dd=Math.abs(A[k]-B[k]);const ok=dd<0.02;return '<tr><td>'+n+'</td><td class="n">'+fm(A[k])+'</td><td class="n">'+fm(B[k])+'</td><td class="n">'+fm(dd)+'</td><td>'+(def?(ok?'<b style="color:var(--ok)">✓ </b>':'<b style="color:var(--bad)">✗ </b>')+def:'')+'</td></tr>'}).join('')+'</tbody></table><p class="mini">'+(Math.abs(A.prev-B.prev)<0.02?'兩群盛行率相同時，各項指標可以同時相等。':'兩群盛行率不同：試著讓 PPV 與 FPR 同時相等——除非預測完美，否則做不到，這就是不可能定理。')+'</p>'};
ft.addEventListener('input',()=>{root.querySelectorAll('#fairPre button').forEach(b=>b.classList.remove('on'));drawF()});
root.querySelector('#fairPre').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setP(+b.dataset.p)});setP(1);
},extra:[]};
}
