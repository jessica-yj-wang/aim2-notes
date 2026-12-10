window.WEEKS=window.WEEKS||{};
{
const Q=[
['在自迴歸生成中，softmax 的角色是？',['挑出最後要輸出的詞','把模型給的分數（logits）轉成機率分布','把詞轉成向量','計算位置編碼'],1,'模型 f 給分數，softmax 把分數變機率，解碼演算法 g 再從機率中挑詞。'],
['貪婪解碼最主要的問題是？',['計算太慢','每一步只挑當下最大機率，無法反悔，可能錯過整體機率最高的序列','結果每次都不同','只能用在影像'],1,'貪婪解碼短視；一旦選了「a」就沒有回頭的機會。'],
['為什麼不用窮舉搜尋找機率最高的序列？',['因為窮舉的結果比較差','因為需要追蹤 V^t 種序列，複雜度 O(V^T) 太高','因為窮舉只能用在英文','因為窮舉不需要模型'],1,'詞彙量 V 數萬、長度 T 數十時，V^T 是天文數字。'],
['束搜尋中的「束寬 k」代表？',['每一步保留的候選部分序列數','溫度參數','top‑p 的門檻','模型層數'],0,'每一步只保留累積對數機率最高的 k 個假說繼續展開。'],
['束搜尋常需要「長度正規化」，原因是？',['長句子的機率乘積天生較小，未正規化會偏向短句','長句子比較容易有語法錯誤','為了加快計算','為了讓結果隨機'],0,'每多一個詞元就多乘一個小於 1 的機率，總分變低。'],
['Top‑p（核）取樣相對於 top‑k 的優點？',['永遠只保留 1 個詞','候選集合的大小會隨模型信心自動調整','不需要 softmax','保證不會產生幻覺'],1,'模型有把握時集合很小，不確定時集合較大，避免固定大小的截斷。'],
['把溫度 T 調得很低（接近 0）會如何？',['輸出更多樣、更有創意','分布更集中，行為接近貪婪解碼','模型參數改變','輸出長度變長'],1,'logits 除以很小的 T 會放大差距，softmax 幾乎全給最高分的詞。'],
['講義第 20 頁說「解碼 ≠ 從模型取樣」，最貼切的解釋是？',['解碼不使用模型','貪婪／束搜尋近似最大後驗推論，top‑k／top‑p 則從截斷後重新正規化的分布 q(x) ≠ p(x) 抽樣','解碼只用在訓練階段','解碼一定會產生幻覺'],1,'解碼會壓縮或截斷模型學到的分布，引入原分布沒有的偏誤。'],
['依講義，哪一種解碼方式「可能加劇幻覺」，因為它會強化內部一致但錯誤的序列？',['束搜尋','top‑p 取樣','高溫取樣','top‑k 取樣'],0,'束搜尋收斂到單一假說，可能把錯誤但自洽的內容放大；取樣則增加變異。'],
['思維鏈提示的核心做法是？',['把模型參數加倍','在示範中寫出中間推理步驟，引導模型先推理再給答案','把溫度設成 2','只給答案不給題目'],1,'例如網球題示範「5＋6＝11」的步驟，模型面對新題也會寫出步驟。'],
['Wei 等人（2022）的算術推理實驗發現？',['思維鏈在所有大小的模型上效果都一樣','思維鏈的效果隨模型變大而增加，小模型幾乎沒幫助','思維鏈讓模型變慢但不變準','思維鏈只對簡單題有效'],1,'規模很重要，且對越複雜的題目幫助越大。'],
['CoT 解碼（Chain‑of‑Thought Reasoning Without Prompting）如何挑選路徑？',['永遠選第一個詞元機率最高的路徑','在第一步分支前 k 個詞元，各自繼續解碼，選答案信心最高的路徑','請人類挑選','隨機挑一條'],1,'含推理步驟的路徑通常在答案詞元上有更高的信心（第一名與第二名機率差大）。'],
['擴散模型（DDPM）訓練時，神經網路學習預測什麼？',['影像的類別標籤','加進影像中的雜訊','下一個詞元','影像的文字說明'],1,'Ho 等人 2020 的關鍵改進：預測雜訊再從輸入中減掉，損失是 ‖ε − ε_θ(x_t, t)‖²。'],
['Flamingo 的架構中，哪些部分在訓練時被凍結不動？',['只有連接模組','預訓練的語言模型（Chinchilla）與視覺編碼器（NFNet）','全部都重新訓練','只有語言模型的輸出層'],1,'Perceiver Resampler 與閘控交叉注意力層是從零訓練的，兩個大型預訓練模組凍結。'],
['檢索增強生成（RAG）最主要想解決的問題是？',['讓模型參數變少','模型知識過時、會產生幻覺、答案難以查證','讓模型能看影像','加快預訓練速度'],1,'先檢索可信資料再生成並引用；但若檢索錯誤或模型不忠於資料，仍可能出錯。']
];
WEEKS[3]={quiz:Q,init(root){
/* beam */
const N={r:[40,130,'（開始）'],nice:[200,60,'nice'],dog:[200,130,'dog'],car:[200,205,'car'],nw:[440,20,'woman'],nh:[440,55,'house'],ng:[440,90,'guy'],dh:[440,125,'has'],da:[440,155,'and'],dr:[440,185,'runs'],ci:[440,225,'drives']};
const E=[['r','nice',.5],['r','dog',.4],['r','car',.1],['nice','nw',.4],['nice','nh',.3],['nice','ng',.3],['dog','dh',.9],['dog','da',.05],['dog','dr',.05],['car','ci',.5]];
const bs=root.querySelector('#beamSvg'),bo=root.querySelector('#beamOut');
const drawB=m=>{root.querySelectorAll('#beamBtns button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
 const hot=m==='g'?['r-nice','nice-nw']:['r-dog','dog-dh'];const kept=m==='b'?['r-nice','r-dog','nice-nw','dog-dh']:[];
 bs.innerHTML=E.map(([a,b,p])=>{const[x1,y1]=N[a],[x2,y2]=N[b];const k=a+'-'+b;const c=hot.includes(k)?'var(--red)':kept.includes(k)?'var(--blue)':'var(--line)';const w=hot.includes(k)?4:kept.includes(k)?3:2;return '<line x1="'+(x1+50)+'" y1="'+y1+'" x2="'+(x2-6)+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/><text x="'+((x1+50+x2)/2)+'" y="'+((y1+y2)/2-5)+'" style="font:12px sans-serif;fill:var(--mute)">'+p+'</text>'}).join('')+Object.values(N).map(([x,y,t])=>'<text x="'+x+'" y="'+(y+5)+'" style="font:15px Noto Sans TC,sans-serif;fill:var(--ink)">'+t+'</text>').join('')+
 (m==='g'?'':'<text x="520" y="130" style="font:13px sans-serif;fill:var(--blue)">0.36 ★</text><text x="520" y="25" style="font:13px sans-serif;fill:var(--blue)">0.20</text>');
 bo.innerHTML=m==='g'?'貪婪：第一步選最大的 <b>nice</b>（0.5），第二步選 <b>woman</b>（0.4），整句機率 0.5×0.4＝<span class="big">0.20</span>。它永遠不會考慮 dog 那條路。':'束搜尋 k＝2：第一步保留 nice（0.5）與 dog（0.4）兩條；第二步展開所有候選，算累積機率：nice woman 0.20、nice house 0.15、nice guy 0.15、<b>dog has 0.36</b>、dog and 0.02、dog runs 0.02；保留前兩名，最佳為 <b>dog has</b>＝<span class="big">0.36</span>，比貪婪的 0.20 高。'};
root.querySelector('#beamBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)drawB(b.dataset.m)});drawB('g');

/* decoding playground */
const L=[['急性心肌梗塞',4.0],['心包膜炎',2.2],['主動脈剝離',1.8],['肺栓塞',1.5],['胃食道逆流',0.8],['焦慮症',0.3],['香蕉',-2.0]];
const tr=root.querySelector('#dTr'),kr=root.querySelector('#dKr'),pr=root.querySelector('#dPr'),db=root.querySelector('#dBars'),dout=root.querySelector('#dOut');
let counts=null;
const dist=()=>{const T=+tr.value,k=+kr.value,p=+pr.value;const ex=L.map(l=>Math.exp(l[1]/T));const z=ex.reduce((a,b)=>a+b);const pr0=ex.map(e=>e/z);
 const keep=pr0.map((_,i)=>i<k);let c=0;for(let i=0;i<L.length;i++){if(!keep[i])continue;if(c>=p&&i>0)keep[i]=false;c+=pr0[i]}
 const s=pr0.reduce((a,v,i)=>a+(keep[i]?v:0),0);return{pr0,fin:pr0.map((v,i)=>keep[i]?v/s:0),n:keep.filter(Boolean).length}};
const drawD=()=>{root.querySelector('#dT').textContent=(+tr.value).toFixed(1);root.querySelector('#dK').textContent=kr.value;root.querySelector('#dP').textContent=(+pr.value).toFixed(2);
 const d=dist();db.innerHTML=L.map((l,i)=>'<div class="hb" style="grid-template-columns:7em minmax(0,1fr) 3.4em"><span>'+l[0]+'</span><span style="position:relative;display:block;height:18px"><i style="position:absolute;inset:0 auto 0 0;height:18px;background:var(--line);width:'+d.pr0[i]*100+'%"></i><i style="position:absolute;inset:0 auto 0 0;height:10px;top:4px;width:'+d.fin[i]*100+'%"></i></span><em>'+(d.fin[i]?d.fin[i].toFixed(2):'—')+'</em></div>').join('')+'<p class="mini" style="margin:4px 0 0">灰色寬條：只套溫度後的機率；藍色細條：再套 top‑k／top‑p 截斷並重新正規化後，真正被抽樣的機率（目前保留 '+d.n+' 個候選）。</p>'+(counts?'<p class="mini">抽樣 20 次結果：'+L.map((l,i)=>counts[i]?l[0]+' ×'+counts[i]:'').filter(Boolean).join('、')+'</p>':'');
 dout.textContent=(+tr.value)<=0.3?'低溫：幾乎只會說出最可能的答案，行為接近貪婪解碼。':(+tr.value)>=1.8?'高溫：分布被壓平，連「香蕉」這種荒謬答案都有機會被抽到——這就是為什麼高溫時要搭配 top‑k 或 top‑p。':'試著把溫度拉高，再把 top‑p 調到 0.8，看看荒謬選項如何被截掉。'};
[tr,kr,pr].forEach(x=>x.addEventListener('input',()=>{counts=null;drawD()}));
root.querySelector('#dS').addEventListener('click',()=>{const d=dist();counts=L.map(()=>0);for(let n=0;n<20;n++){let r=Math.random(),i=0;for(;i<L.length;i++){r-=d.fin[i];if(r<=0)break}counts[Math.min(i,L.length-1)]++}drawD()});drawD();

/* CoT decoding */
const C=[['top‑1：5','5 apples','5',false,.22],['top‑2：I','I have 3 apples, my dad has 2 more apples than me, so he has 5 apples. 3+5=8. We have 8 apples in total.','8',true,.94],['top‑3：We','We have 5 apples in total.','5',false,.33],['top‑4：You','You have 3 apples, your dad has 2 more apples than you, so he has 5 apples. 3+5=8. You have 8 apples in total.','8',true,.88],['top‑5：The','The answer is 5.','5',false,.41]];
const cr=root.querySelector('#cotRows'),co=root.querySelector('#cotOut');
const drawC=sel=>{cr.innerHTML=C.map((c,i)=>'<div class="q" style="margin:8px 0;padding:10px 14px;'+(i===sel?'border-color:var(--red);border-width:2px':'')+'"><div class="mini">'+c[0]+'</div><div style="font-size:15px">'+c[1]+' <b style="color:'+(c[3]?'var(--ok)':'var(--bad)')+'">'+(c[3]?'✓':'✗')+'</b></div><div class="hb" style="margin:4px 0 0"><span class="mini">答案「'+c[2]+'」信心</span><i style="width:'+c[4]*100+'%"></i><em>'+c[4].toFixed(2)+'</em></div></div>').join('')};
root.querySelector('#cotG').addEventListener('click',()=>{drawC(0);co.innerHTML='貪婪解碼只走第一個詞元機率最高的分支「5」，直接回答 <b style="color:var(--bad)">5 apples（錯）</b>。'});
root.querySelector('#cotC').addEventListener('click',()=>{drawC(1);co.innerHTML='CoT 解碼比較五條路徑的答案信心，選出最高的「I have 3 apples…」，答案 <b style="color:var(--ok)">8（對）</b>——而且這條路徑自己寫出了推理步驟。'});
drawC(-1);

/* diffusion */
const cv=root.querySelector('#difCv'),ctx=cv.getContext('2d'),S=64;
const x0=new Float32Array(S*S*3);
for(let y=0;y<S;y++)for(let x=0;x<S;x++){const o=(y*S+x)*3;x0[o]=0.85;x0[o+1]=0.55;x0[o+2]=0.75}
const nuc=[[14,16,7],[40,12,6],[28,34,8],[50,40,6],[12,48,6],[38,54,5],[56,22,4]];
nuc.forEach(([cx,cy,r])=>{for(let y=0;y<S;y++)for(let x=0;x<S;x++){const d=Math.hypot(x-cx,y-cy);const o=(y*S+x)*3;if(d<r){x0[o]=0.35;x0[o+1]=0.2;x0[o+2]=0.55}else if(d<r+1.5){x0[o]=0.6;x0[o+1]=0.35;x0[o+2]=0.65}}});
for(let i=0;i<x0.length;i++)x0[i]=x0[i]*2-1;
let eps=new Float32Array(S*S*3);const gauss=()=>{const u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const newEps=()=>{for(let i=0;i<eps.length;i++)eps[i]=gauss()};newEps();
const abar=[];let a=1;for(let t=0;t<=1000;t++){const beta=1e-4+(0.02-1e-4)*t/1000;if(t>0)a*=1-beta;abar.push(a)}
const img=ctx.createImageData(S,S);const dr=root.querySelector('#difR');
const drawF=s=>{const t=Math.round(1000*Math.pow(s/50,2)),ab=abar[t],c1=Math.sqrt(ab),c2=Math.sqrt(1-ab);for(let i=0,j=0;i<eps.length;i+=3,j+=4){for(let k=0;k<3;k++){const v=c1*x0[i+k]+c2*eps[i+k];img.data[j+k]=Math.max(0,Math.min(255,(v+1)*127.5))}img.data[j+3]=255}ctx.putImageData(img,0,0);root.querySelector('#difT').textContent=t;root.querySelector('#difA').textContent=c2.toFixed(2)};
dr.addEventListener('input',()=>drawF(+dr.value));
root.querySelector('#difNew').addEventListener('click',()=>{newEps();drawF(+dr.value)});
let timer=null;root.querySelector('#difRev').addEventListener('click',()=>{clearInterval(timer);let s=50;dr.value=50;drawF(50);timer=setInterval(()=>{s--;dr.value=s;drawF(s);if(s<=0)clearInterval(timer)},70)});
drawF(0);

/* RAG */
const K=['急性 ST 段上升型心肌梗塞的病人應盡快接受再灌流治療，常見首選為直接經皮冠狀動脈介入治療。','Metformin 在腎功能明顯下降（eGFR 低於 30）時不建議使用，腎功能變差時需重新評估劑量。','華法林（warfarin）與多種藥物及富含維生素 K 的食物（如深綠色蔬菜）有交互作用，需定期監測 INR。','成人高血壓的初始藥物治療常包括 thiazide 類利尿劑、ACE 抑制劑、ARB 或鈣離子通道阻斷劑。','流感疫苗建議每年接種，因為流行的病毒株每年可能改變。','低血糖的常見症狀包括冒冷汗、心悸、顫抖與意識混亂。'];
const QS=[['服用 metformin 的病人腎功能變差要注意什麼？',['metformin','腎功能','egfr','劑量']],['吃華法林的人可以多吃深綠色蔬菜嗎？',['華法林','warfarin','深綠色蔬菜','維生素 k','inr']],['心電圖 ST 段上升的心肌梗塞要怎麼處理？',['st 段上升','心肌梗塞','再灌流','心電圖']]];
const rq=root.querySelector('#ragQ'),ro=root.querySelector('#ragOut');
rq.innerHTML=QS.map((q,i)=>'<button type="button" data-i="'+i+'">'+q[0]+'</button>').join('');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
rq.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rq.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const q=QS[+b.dataset.i];
 const sc=K.map(k=>q[1].filter(w=>k.toLowerCase().includes(w)).length/q[1].length);const top=sc.map((s,i)=>[s,i]).sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1]);
 ro.innerHTML='<p class="mini" style="margin:8px 0 4px">① 檢索：每段的相似度分數（此處＝問題關鍵詞出現在段落中的比例）</p>'+K.map((k,i)=>'<div class="hb" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) 3em"><span style="font-size:13px'+(top.includes(i)?';font-weight:700':'')+'">['+(i+1)+'] '+esc(k)+'</span><i class="'+(top.includes(i)?'r':'')+'" style="width:'+sc[i]*100+'%"></i><em>'+sc[i].toFixed(2)+'</em></div>').join('')+
 '<p class="mini" style="margin:12px 0 4px">② 增強：把前 2 段放進提示</p><pre style="white-space:pre-wrap;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:12px;font-size:14px;line-height:1.6">請只根據下列資料回答問題，並在句末標註引用編號；若資料不足，請回答「資料不足」。\n\n'+top.map(i=>'['+(i+1)+'] '+esc(K[i])).join('\n')+'\n\n問題：'+esc(q[0])+'</pre><p class="mini">③ 生成：語言模型讀這段提示後作答，例如引用 ['+(top[0]+1)+']。若檢索到的段落不相關，再好的模型也可能答錯——這就是 RAG 的瓶頸。</p>'});
rq.querySelector('button').click();
}};
}
