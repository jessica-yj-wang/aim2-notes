window.WEEKS=window.WEEKS||{};
{
const Q=[
['one‑hot 編碼最主要的缺點是什麼？',['計算太慢','任兩個詞的向量距離都相同，無法表達語意相似','無法處理英文','需要人工標註'],1,'one‑hot 中每個詞只有自己的位置是 1，所以「心肌梗塞」與「心臟病發作」的距離和它與「香蕉」一樣，沒有語意。'],
['在 TF‑IDF 中，一個在「所有」病歷都出現的詞（例如「病人」），它的權重會？',['很高，因為出現很多次','很低，因為 IDF 很小','等於 0.5','不受影響'],1,'IDF = log(N/df)；當幾乎每份文件都含有它，N/df 接近 1，log 接近 0，權重就很低。'],
['CBOW 的訓練目標是？',['由中間的詞預測周圍的詞','由周圍的上下文預測中間的詞','判斷兩句是否相鄰','把句子翻譯成另一種語言'],1,'CBOW 由上下文視窗預測目標詞；skip‑gram 則反過來。'],
['skip‑gram 使用負採樣的主要目的？',['增加詞彙量','避免對整個詞彙表計算 softmax 分母，降低計算成本','讓向量變成 one‑hot','處理多義詞'],1,'完整 softmax 要對所有詞計算；負採樣只比較真實配對與少數隨機「假」配對。'],
['ELMo 與 word2vec 最大的差別？',['ELMo 用 Transformer','ELMo 產生隨上下文改變的動態嵌入','ELMo 不需要訓練','ELMo 只能處理醫學文字'],1,'ELMo 以雙向 LSTM 讀整句，同一個詞（如 mask）在不同句子有不同向量；它仍用 RNN，不是 Transformer。'],
['在臨床 NER 中，嵌入特別有幫助的原因是？',['讓病歷變短','讓「MI」「myocardial infarction」「heart attack」在向量空間中靠近，能跨寫法類推','可以完全取代人工標註','避免使用神經網路'],1,'臨床文字縮寫、錯字多；嵌入編碼語意相似性，比字典或正規表示式穩健。'],
['縮放內積注意力中，除以 √dₖ 是為了？',['讓輸出變成整數','避免內積數值過大導致 softmax 過度集中、梯度變小','增加模型參數','把序列長度標準化'],1,'高維向量的內積常很大，softmax 會趨近 one‑hot，訓練困難。'],
['多頭注意力的主要好處？',['減少參數到 0','讓不同的頭同時關注不同類型的關係（如語法、語意）','讓模型只看到前一個詞','取代位置編碼'],1,'每個頭有自己的 W^Q、W^K、W^V，可學到不同的關聯，最後串接起來。'],
['為什麼 Transformer 需要位置編碼？',['因為注意力本身不考慮詞的順序','因為詞彙表太大','因為要做負採樣','因為 softmax 需要正數'],0,'自注意力把句子當作一組詞，「狗咬人」與「人咬狗」若無位置資訊會無法區分。'],
['依講義第 24 頁的表，自注意力相對於 RNN 的主要缺點是？',['不能平行運算','每層計算量隨序列長度平方成長 O(n²·d)','任兩個詞的路徑長度是 O(n)','無法處理長距離關係'],1,'自注意力可平行、路徑長度 O(1)，但每個詞都要和每個詞比較，所以是 n²；這造成輸入長度上限。'],
['BERT 的遮罩語言模型（MLM）預訓練，會隨機遮住約多少比例的詞元？',['1%','15%','50%','100%'],1,'講義第 27 頁：Randomly masks 15% of words and predicts them。'],
['下列哪一項最正確地描述 Clinical BERT？',['只用維基百科訓練','在 MIMIC‑III 臨床病歷上繼續訓練，較懂病歷術語與縮寫','是一個只有解碼器的生成模型','專門用來產生影像'],1,'Clinical BERT 以臨床病歷（MIMIC‑III）訓練，能理解 AFib 等縮寫；BioBERT 則以 PubMed／PMC 文獻訓練。'],
['GPT（ChatGPT）與 BERT 的架構差異？',['GPT 只有編碼器、BERT 只有解碼器','GPT 只有解碼器且使用因果遮罩；BERT 只有編碼器、雙向注意力','兩者完全相同','GPT 不使用注意力'],1,'GPT 自迴歸生成，每個詞元只能看左邊；BERT 每個詞元可看左右。'],
['Med‑PaLM 2 在 MedQA 的正確率為？',['67.2%','75.0%','86.5%','99.1%'],2,'講義第 41 頁：86.5%，前一代 Med‑PaLM 為 67.2%。'],
['兩位評分者觀察到的一致率 p_o＝0.88，機會一致率 p_e＝0.50，Cohen\'s κ 約為？',['0.38','0.76','0.88','1.76'],1,'κ =（p_o − p_e）/（1 − p_e）=（0.88 − 0.50）/ 0.50 = 0.76。']
];
const extra=['onehot','tfidf','lsa','negsamp','analogy','elmo','bilstm','rnn','lstm','ner','crf'];
WEEKS[2]={quiz:Q,init(root){
/* analogy */
const P={man:[1,1.2],woman:[1,3.2],king:[3.6,1.4],queen:[3.6,3.4],'糖尿病':[5.6,1],'insulin':[6.6,2.6],'高血壓':[7.8,1],'amlodipine':[8.8,2.6],'MI':[6.9,5.2],'心肌梗塞':[8.3,5.6],'heart attack':[7.2,6.4],'香蕉':[1.6,6.2],'蘋果':[2.3,5.8]};
const A=[['king − man + woman',['king','man','woman'],'女王（queen）：「國王 − 男性 + 女性」的方向正好落在 queen。'],['insulin − 糖尿病 + 高血壓',['insulin','糖尿病','高血壓'],'amlodipine：「治療糖尿病的藥」這個關係，平移到高血壓上，最接近的是降血壓藥。'],['MI 的鄰居',null,'MI、心肌梗塞、heart attack 聚在一起，離香蕉、蘋果很遠——這就是 NER 能跨寫法辨識的原因。']];
const ab=root.querySelector('#anaBtns'),as=root.querySelector('#anaSvg'),ao=root.querySelector('#anaOut');
ab.innerHTML=A.map((a,i)=>'<button type="button" data-i="'+i+'">'+a[0]+'</button>').join('');
const X=x=>30+x*48,Y=y=>300-y*40;
const drawAna=i=>{let s='';const a=A[i];let extraS='';
 if(a[1]){const[p,m,q]=a[1].map(k=>P[k]);const r=[p[0]-m[0]+q[0],p[1]-m[1]+q[1]];
  extraS='<line x1="'+X(m[0])+'" y1="'+Y(m[1])+'" x2="'+X(p[0])+'" y2="'+Y(p[1])+'" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 4"/><line x1="'+X(q[0])+'" y1="'+Y(q[1])+'" x2="'+X(r[0])+'" y2="'+Y(r[1])+'" stroke="var(--red)" stroke-width="3" marker-end="url(#ar)"/><circle cx="'+X(r[0])+'" cy="'+Y(r[1])+'" r="14" fill="none" stroke="var(--red)" stroke-width="2.5"/>'}
 else extraS='<ellipse cx="'+X(7.7)+'" cy="'+Y(5.8)+'" rx="80" ry="44" fill="none" stroke="var(--red)" stroke-width="2.5"/>';
 s='<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--red)"/></marker></defs>'+extraS+Object.entries(P).map(([k,[x,y]])=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="var(--blue)"/><text x="'+(X(x)+8)+'" y="'+(Y(y)-8)+'" style="font:14px Noto Sans TC,sans-serif;fill:var(--ink)">'+k+'</text>').join('');
 as.innerHTML=s;ao.textContent=a[2];ab.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i))};
ab.addEventListener('click',e=>{const b=e.target.closest('button');if(b)drawAna(+b.dataset.i)});drawAna(0);

/* qkv */
const T=['病人','胸痛','心肌梗塞'],Xv=[[1,0],[0,1],[1,1]];
const WQ=[[1,0.5],[0,1]],WK=[[1,0],[0.5,1]],WV=[[1,0],[0,2]];
const mm=(v,W)=>[v[0]*W[0][0]+v[1]*W[1][0],v[0]*W[0][1]+v[1]*W[1][1]];
const f=x=>(+x).toFixed(2);const vec=v=>'['+v.map(f).join(', ')+']';
const qb=root.querySelector('#qkvBtns'),qo=root.querySelector('#qkvOut');
qb.innerHTML=T.map((t,i)=>'<button type="button" data-i="'+i+'">Query＝'+t+'</button>').join('');
const drawQ=i=>{qb.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i));
 const Qs=Xv.map(x=>mm(x,WQ)),Ks=Xv.map(x=>mm(x,WK)),Vs=Xv.map(x=>mm(x,WV));const q=Qs[i];
 const sc=Ks.map(k=>q[0]*k[0]+q[1]*k[1]),ss=sc.map(s=>s/Math.SQRT2),ex=ss.map(Math.exp),z=ex.reduce((a,b)=>a+b),w=ex.map(e=>e/z);
 const h=[0,1].map(d=>w.reduce((a,wi,j)=>a+wi*Vs[j][d],0));
 qo.innerHTML='<table><thead><tr><th>詞</th><th>嵌入 x</th><th>q＝xW<sup>Q</sup></th><th>k＝xW<sup>K</sup></th><th>v＝xW<sup>V</sup></th></tr></thead><tbody>'+T.map((t,j)=>'<tr'+(j===i?' style="background:var(--bluebg)"':'')+'><td>'+t+'</td><td>'+vec(Xv[j])+'</td><td>'+vec(Qs[j])+'</td><td>'+vec(Ks[j])+'</td><td>'+vec(Vs[j])+'</td></tr>').join('')+'</tbody></table>'+
 '<table><thead><tr><th>Key 詞</th><th class="n">① q·k</th><th class="n">② ÷√2</th><th class="n">③ softmax 權重</th></tr></thead><tbody>'+T.map((t,j)=>'<tr><td>'+t+'</td><td class="n">'+f(sc[j])+'</td><td class="n">'+f(ss[j])+'</td><td class="n"><b>'+f(w[j])+'</b></td></tr>').join('')+'</tbody></table>'+
 '<p>④ 輸出 h（「'+T[i]+'」看完整句後的新表徵）＝ Σ 權重 × v ＝ '+w.map((wi,j)=>f(wi)+'×'+vec(Vs[j])).join(' ＋ ')+' ＝ <b style="color:var(--red)">'+vec(h)+'</b></p><p class="mini">投影矩陣（示意）：W<sup>Q</sup>＝[[1, 0.5],[0, 1]]，W<sup>K</sup>＝[[1, 0],[0.5, 1]]，W<sup>V</sup>＝[[1, 0],[0, 2]]，d<sub>k</sub>＝2。真實模型中這些矩陣是訓練出來的。</p>'};
qb.addEventListener('click',e=>{const b=e.target.closest('button');if(b)drawQ(+b.dataset.i)});drawQ(2);

/* positional encoding */
const cv=root.querySelector('#peCv'),ctx=cv.getContext('2d'),D=32,N=50;
const pe=(p,i)=>{const k=Math.floor(i/2);const a=p/Math.pow(10000,2*k/D);return i%2?Math.cos(a):Math.sin(a)};
const col=v=>v>=0?'rgb(255,'+Math.round(255-200*v)+','+Math.round(255-200*v)+')':'rgb('+Math.round(255+200*v)+','+Math.round(255+150*v)+',255)';
const pr=root.querySelector('#peR'),pb=root.querySelector('#peBars');
const drawPE=()=>{const p=+pr.value;root.querySelector('#pePos').textContent=p;const cw=cv.width/D,ch=cv.height/N;for(let y=0;y<N;y++)for(let x=0;x<D;x++){ctx.fillStyle=col(pe(y,x));ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5)}ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.strokeRect(1,p*ch,cv.width-2,ch);
 pb.innerHTML=Array.from({length:D},(_,i)=>{const v=pe(p,i);return '<span title="維度 '+i+'：'+v.toFixed(2)+'" style="flex:1;height:70px;position:relative;border-bottom:0"><i style="position:absolute;left:0;right:0;'+(v>=0?'bottom:35px;height:'+(v*33).toFixed(1)+'px':'top:35px;height:'+(-v*33).toFixed(1)+'px')+';background:'+(v>=0?'var(--red)':'var(--blue)')+'"></i></span>'}).join('')};
pb.style.alignItems='center';pr.addEventListener('input',drawPE);drawPE();

/* MLM */
const M=[['The patient was referred for a <b>[MASK]</b> after a palpable breast lump was found.',[['mammogram',.58],['ultrasound',.17],['biopsy',.15],['colonoscopy',.02],['haircut',.001]]],['病人有 <b>[MASK]</b> 病史，目前每天服用 metformin 與 insulin。',[['糖尿病',.86],['高血壓',.05],['腎臟病',.04],['氣喘',.01],['骨折',.002]]]];
const mb=root.querySelector('#mlmBox');
mb.innerHTML=M.map((m,i)=>'<div class="q" data-m="'+i+'" style="background:var(--bg)"><p style="font-weight:500">'+m[0]+'</p><div class="btns">'+m[1].map(o=>o[0]).sort().map(o=>'<button type="button" data-o="'+o+'">'+o+'</button>').join('')+'</div><div class="res"></div></div>').join('');
mb.addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(!b)return;const box=b.closest('[data-m]');const m=M[+box.dataset.m];box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const top=m[1][0][0];
 box.querySelector('.res').innerHTML='<p class="mini" style="margin:4px 0">'+(b.dataset.o===top?'和模型最可能的答案一致。':'模型最可能的答案是「'+top+'」。')+'線索來自雙向上下文：'+(+box.dataset.m===0?'右邊的「breast lump」把答案推向乳房影像檢查。':'右邊的「metformin」「insulin」都是降血糖藥。')+'</p>'+m[1].map(o=>'<div class="hb"><span>'+o[0]+'</span><i style="width:'+o[1]*100+'%"></i><em>'+(o[1]<0.01?'<0.01':o[1].toFixed(2))+'</em></div>').join('')});

/* mask grid */
const W=['病人','主訴','胸痛','已','三天'];const mg=root.querySelector('#maskGrid'),mt=root.querySelector('#maskTxt');
const drawM=m=>{root.querySelectorAll('#maskBtns button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
 mg.innerHTML='<table class="mat"><tr><td></td>'+W.map(w=>'<td style="text-align:center">'+w+'</td>').join('')+'</tr>'+W.map((r,i)=>'<tr><td>'+r+'</td>'+W.map((c,j)=>{const ok=m==='enc'||j<=i;return '<td style="width:3.2em;height:2.2em;background:'+(ok?'var(--blue)':'transparent')+'"></td>'}).join('')+'</tr>').join('')+'</table>';
 mt.textContent=m==='enc'?'編碼器：每個詞都看得到整句（包含右邊的詞），適合「理解」。BERT 猜被遮住的詞時，可以同時用左右兩邊的線索。':'解碼器：第 i 個詞只看得到第 1 到第 i 個詞（下三角）。訓練時模型不能偷看答案；生成時本來也還不存在右邊的詞。'};
root.querySelector('#maskBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)drawM(b.dataset.m)});drawM('enc');

/* kappa */
const kt=root.querySelector('#kapT'),ko=root.querySelector('#kapOut');
const drawK=()=>{const v={};kt.querySelectorAll('input').forEach(i=>v[i.dataset.c]=Math.max(0,+i.value||0));const n=v.a+v.b+v.c+v.d;if(!n){ko.textContent='請輸入人數';return}
 const po=(v.a+v.d)/n,pe=((v.a+v.b)*(v.a+v.c)+(v.c+v.d)*(v.b+v.d))/(n*n),k=pe<1?(po-pe)/(1-pe):1;
 const lvl=k<0?'比機會還差':k<=.2?'輕微（slight）':k<=.4?'尚可（fair）':k<=.6?'中等（moderate）':k<=.8?'高度（substantial）':'幾乎完全（almost perfect）';
 ko.innerHTML='<p style="margin:0">觀察一致率 p<sub>o</sub>＝(a＋d)/n＝<b>'+po.toFixed(3)+'</b><br>機會一致率 p<sub>e</sub>＝<b>'+pe.toFixed(3)+'</b><br>κ＝(p<sub>o</sub>−p<sub>e</sub>)/(1−p<sub>e</sub>)＝<span class="big">'+k.toFixed(2)+'</span><br><span class="mini">依 Landis &amp; Koch（1977）常用分級：'+lvl+'一致。κ 扣掉了「兩人亂猜也會剛好一樣」的部分，所以比單純的一致率嚴格。</span></p>'};
kt.addEventListener('input',drawK);drawK();
},extra};
}
