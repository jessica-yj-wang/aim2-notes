window.WEEKS=window.WEEKS||{};
{
const Q=[
['依講義，代理人最基本的定義是？',['一個很大的語言模型','與環境互動、能採取行動並接收觀察的「智慧」系統','一個資料庫','一種損失函數'],1,'第 6 頁：Action → Environment → Observation 的循環；環境可以是實體、數位或人。'],
['ReAct、AutoGPT 屬於哪一個層級的代理人？',['文字代理人','LLM 代理人（不推理）','推理代理人','規則式代理人'],2,'第 7 頁：第 3 級推理代理人＝用 LLM 先推理再行動。'],
['ELIZA（1966）的主要限制是？',['需要大量 GPU','依賴人工設計的規則，只適用特定簡單領域','只能處理影像','無法輸出文字'],1,'第 10 頁：Domain specific、requires manual design、cannot work beyond simple domains。'],
['LLM 代理人「大腦」中的「規劃」指的是？',['把大任務拆成較小、可管理的子目標','把資料存進長期記憶','產生影像','計算損失函數'],0,'第 17 頁：Planning＝subgoal and decomposition；推理則包含自我批評與反思。'],
['Program of Thoughts（PoT）提示的核心想法？',['讓模型背下所有數學答案','讓模型寫程式碼並執行，把計算交給程式','只用檢索','不使用語言模型'],1,'第 20 頁：純文字推理算錯費氏數列，寫 Python 執行就算對。'],
['依講義第 25 頁，「只推理（CoT）」的主要缺點是？',['缺乏外部知識與工具','缺乏推理能力','速度太慢','無法產生文字'],0,'CoT 能增加推理時的運算，但無法取得模型權重以外的資訊；工具與 RAG 則相反，缺乏推理。'],
['ReAct 軌跡的基本格式是？',['Question → Answer','Thought → Action → Observation 交替出現','Encoder → Decoder','Prompt → Image'],1,'推理更新內部信念、行動取得外部回饋，交替進行。'],
['在 PaLM‑540B 上，ReAct 在 ALFWorld 文字遊戲的成功率約為？',['25','45','71','100'],2,'第 33 頁：只行動 45、ReAct 71；在 HotpotQA 與 FEVER 也勝過只推理或只行動。'],
['從 ReAct 的數學觀點，「想法（thought）」是一種什麼樣的行動？',['會改變外部環境的行動','只更新代理人內部情境、不改變環境的語言行動','一種工具呼叫','一種獎勵'],1,'第 34 頁：行動空間擴充為 A ∪ L，想法只更新 c_{t+1}=(c_t, â_t)。'],
['DFSDT 相較於 ReAct 的主要改進？',['使用更大的模型','能像深度優先搜尋一樣回溯、換一條路徑','不需要工具','只用一個 API'],1,'ReAct 只取樣一條路徑，一步錯就全錯；DFSDT 可回溯，在 ToolBench 上平均通過率明顯較高。'],
['WebGPT 主要用哪種方式學會使用搜尋引擎？',['自監督地篩選工具呼叫','模仿人類使用搜尋引擎的示範（監督式微調）再加上強化學習','只讀工具說明書','完全不需要資料'],1,'第 45 頁：clone human behavior；只需約 6,000 筆標註資料。'],
['Toolformer 決定是否保留一筆工具呼叫訓練資料的依據？',['人類評分','插入工具結果後，預測後續詞元的損失是否明顯下降','工具執行時間','工具是否免費'],1,'第 57 頁：If the tool execution reduces LM loss, save the instances as training data。'],
['在 TxAgent 的 Clalit 世代分析中，「metformin → 呼吸衰竭（糖尿病＋慢性腎病）」的 OR 為 1.00（0.95–1.06），最合理的解讀是？',['TxAgent 的假說被證實','在此資料中未觀察到關聯，假說未獲支持','metformin 會降低呼吸衰竭','資料錯誤'],1,'信賴區間包含 1，表示無顯著關聯；代理人提出的是假說，需要資料檢驗。'],
['在藥物流行病學的分析中加入「陽性對照」（例如 ACE 抑制劑 → 高血鉀）的目的？',['增加樣本數','確認資料與分析方法能偵測到已知的真實關聯','排除所有干擾','證明 TxAgent 的假說都是因果'],1,'已知關聯能被重現，代表分析有一定敏感度；但不能證明新假說就是因果。'],
['下列何者最符合「軟驗證器」的概念？',['用規則檢查數學答案是否完全相符','在沒有單一標準答案時，用模型或評分準則給出連續的部分分數作為獎勵','把模型參數凍結','只用人工逐題標註對錯'],1,'醫學推理常沒有唯一答案，軟驗證器依評分準則給分；但它也可能被模型「鑽漏洞」，需人類稽核。']
];
WEEKS[4]={quiz:Q,init(root){
/* ReAct player */
const TR=[
{n:'ReAct（正常）',s:[['T','我需要查出 Apple、Nvidia、Microsoft 目前的市值，才知道買下三家要多少錢。'],['A','search["current market capitalization of Apple, Nvidia, and Microsoft"]'],['O','Nvidia 市值約 1.832 兆美元……Microsoft 3.015 兆、Apple 2.836 兆。（2024 年 3 月）'],['T','三家的市值都有了，把它們加起來，看 7 兆夠不夠。'],['A','search["1.832 trillion + 3.015 trillion + 2.836 trillion"]'],['O','7683000000000'],['T','總共 7.683 兆，所以還差 6,830 億美元。'],['A','finish["你還需要再多 6,830 億美元才能買下 Apple、Nvidia 和 Microsoft。"] ✓']],note:'推理決定要查什麼，查到的數字再回到推理中計算。'},
{n:'ReAct（搜尋失敗）',s:[['T','我需要查出三家公司目前的市值。'],['A','search["current market capitalization of Apple, Nvidia, and Microsoft"]'],['O','什麼都沒找到！（講者故意給的對抗性觀察）'],['T','搜尋沒有結果。我改成分別搜尋每一家公司的市值。'],['A','search["current market capitalization of Apple"]'],['O','\'price\': 180.75（講者故意給的錯誤類型資訊）'],['T','這是 Apple 的股價，不是市值。市值＝股價 × 流通股數，所以我需要查 Apple 的流通股數。'],['A','search["total number of Apple\'s outstanding shares"] ……繼續完成任務 ✓']],note:'第 30 頁的重點：行動支援推理、推理引導行動。遇到意外的觀察，模型能調整策略。'},
{n:'只行動（無推理）',s:[['O','你在房間中央，看到櫥櫃 6、櫥櫃 1、咖啡機、流理台 3、爐子、烤麵包機。任務：把胡椒罐放到抽屜裡。'],['A','走到抽屜 1'],['O','抽屜 1 是關著的。'],['A','打開抽屜 1'],['O','抽屜裡有菜瓜布 2 和湯匙 1。'],['A','走到水槽 1'],['O','水槽上有菜瓜布 3、鍋鏟 1、湯匙 2。'],['A','從水槽 1 拿起胡椒罐 1'],['O','什麼事都沒發生。'],['A','從水槽 1 拿起胡椒罐 1（再一次）'],['O','什麼事都沒發生。 ✗']],note:'第 31 頁：沒有推理就無法有系統地探索，也無法利用回饋——一直重複同一個無效動作。對照第 32 頁，ReAct 會先想「胡椒罐比較可能在櫥櫃或流理台」，再逐一搜尋。'}
];
const tabs=root.querySelector('#rcTabs'),log=root.querySelector('#rcLog'),note=root.querySelector('#rcNote');let ti=0,k=1;
tabs.innerHTML=TR.map((t,i)=>'<button type="button" data-i="'+i+'">'+t.n+'</button>').join('');
const lab={T:['Thought 想法','var(--blue)'],A:['Action 行動','var(--red)'],O:['Observation 觀察','var(--ok)']};
const drawR=()=>{const t=TR[ti];tabs.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===ti));log.innerHTML=t.s.slice(0,k).map(([c,x])=>'<div style="display:grid;grid-template-columns:9.5em minmax(0,1fr);gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:15px"><b style="color:'+lab[c][1]+'">'+lab[c][0]+'</b><span>'+x+'</span></div>').join('');note.textContent=k>=t.s.length?t.note:'第 '+k+'／'+t.s.length+' 步'};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b){ti=+b.dataset.i;k=1;drawR()}});
root.querySelector('#rcNext').addEventListener('click',()=>{k=Math.min(TR[ti].s.length,k+1);drawR()});
root.querySelector('#rcPrev').addEventListener('click',()=>{k=Math.max(1,k-1);drawR()});
root.querySelector('#rcAll').addEventListener('click',()=>{k=TR[ti].s.length;drawR()});drawR();

/* Toolformer filter */
const C=[['Pittsburgh is also known as [QA("What other name is Pittsburgh known by?") → Steel City] the Steel City.',3.1,0.9],['Out of 1400 participants, 400 [Calculator(400/1400) → 0.29] (or 29%) passed the test.',2.4,1.2],['The cat sat on the [QA("What is a mat?") → a piece of floor covering] mat.',1.1,1.0],['The Brown Act is California\'s law [WikiSearch("Brown Act") → …guarantees the public\'s right to attend meetings…] that requires legislative bodies…',2.8,1.6]];
const ts=root.querySelector('#tfT'),tr=root.querySelector('#tfRows');
const drawT=()=>{const t=+ts.value;root.querySelector('#tfTv').textContent=t.toFixed(1);tr.innerHTML=C.map(c=>{const d=c[1]-c[2],ok=d>=t;return '<div class="q" style="margin:8px 0;padding:10px 14px;background:var(--bg)"><div style="font-size:14px;font-family:ui-monospace,monospace;overflow-wrap:anywhere">'+c[0].replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</div><div class="mini" style="margin-top:6px">L⁻＝'+c[1].toFixed(1)+'　L⁺＝'+c[2].toFixed(1)+'　差＝<b>'+d.toFixed(1)+'</b>　→ <b style="color:'+(ok?'var(--ok)':'var(--bad)')+'">'+(ok?'保留為訓練資料':'丟棄（工具結果沒有幫助）')+'</b></div></div>'}).join('')+'<p class="mini">門檻越高，留下的資料越少但越「有用」；第三句問「mat 是什麼」對預測後面的詞幾乎沒幫助，所以常被丟掉。</p>'};
ts.addEventListener('input',drawT);drawT();

/* TxAgent cohort */
const E=[['急性腎衰竭',[['一般人口',3.60,'195,713／5,437,870'],['高血壓＋痛風',14.48,'153,066／1,057,212'],['＋乙型阻斷劑',17.85,'124,587／697,788'],['＋共病',20.43,'16,452／80,542'],['＋共病＋乙型阻斷劑',22.76,'14,288／62,772']]],['高血鉀',[['一般人口',2.08,'113,303／5,437,870'],['高血壓＋痛風',7.78,'82,293／1,057,212'],['＋乙型阻斷劑',9.35,'65,233／697,788'],['＋共病',10.52,'8,469／80,542'],['＋共病＋乙型阻斷劑',11.64,'7,307／62,772']]]];
const tb=root.querySelector('#txBars');
const drawX=i=>{root.querySelectorAll('#txBtns button').forEach((b,j)=>b.classList.toggle('on',j===i));const d=E[i][1];const mx=Math.max(...d.map(r=>r[1]));
 tb.innerHTML=d.map(r=>'<div class="hb" style="grid-template-columns:9em minmax(0,1fr) 4em"><span>'+r[0]+'<br><span class="mini">'+r[2]+'</span></span><i class="'+(r[0].includes('阻斷劑')?'r':'')+'" style="width:'+(r[1]/mx*100)+'%"></i><em>'+r[1].toFixed(2)+'%</em></div>').join('')+'<p class="mini" style="margin:6px 0 0">盛行率由一般人口的 '+d[0][1]+'% 一路上升到 '+d[4][1]+'%。注意：這是粗盛行率比較，沒有調整年齡、病情嚴重度等干擾因子；正式的關聯強度要看原論文經調整的勝算比（下方森林圖）。</p>'};
root.querySelector('#txBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)drawX(+b.dataset.e)});drawX(0);
},extra:[]};
}
