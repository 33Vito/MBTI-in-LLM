  function logo(id) {
    let body = '';
    if (id === 'claude') {
      const ang = [0, 29, 61, 90, 119, 150, 181, 209, 241, 270, 299, 331];
      const len = [44, 37, 42, 35, 43, 39, 44, 36, 41, 44, 37, 42];
      body = '<g class="rays" stroke="#D97757" stroke-width="9" stroke-linecap="round">' +
        ang.map((d, i) => {
          const r = d * Math.PI / 180;
          return `<line x1="50" y1="50" x2="${(50 + len[i] * Math.cos(r)).toFixed(1)}" y2="${(50 + len[i] * Math.sin(r)).toFixed(1)}"/>`;
        }).join('') + '</g><circle class="core" cx="50" cy="50" r="11" fill="#D97757"/>';
    } else if (id === 'gemini') {
      const STAR = 'M50 2 C52 30 70 48 98 50 C70 52 52 70 50 98 C48 70 30 52 2 50 C30 48 48 30 50 2 Z';
      body = `<g class="star"><path fill="#2F7BFF" d="${STAR}"/><path fill="#8E7BFF" transform="translate(50 50) scale(.62) translate(-50 -50)" d="${STAR}"/><path fill="#C68BF5" transform="translate(50 50) scale(.3) translate(-50 -50)" d="${STAR}"/></g>` +
        '<path class="glint" fill="#C07CF0" d="M86 8 C86.6 13 89 15.4 94 16 C89 16.6 86.6 19 86 24 C85.4 19 83 16.6 78 16 C83 15.4 85.4 13 86 8 Z"/>';
    } else if (id === 'grok') {
      body = '<g fill="none" stroke="currentColor" stroke-linecap="butt">' +
        '<g class="ring" stroke-width="9"><path d="M77.2 37.3 A30 30 0 0 1 37.3 77.2"/><path d="M22.8 62.7 A30 30 0 0 1 62.7 22.8"/></g>' +
        '<path class="slash" stroke-width="9" d="M14 86 L87 13"/></g>';
    } else if (id === 'gpt') {
      const link = '<rect x="43" y="7" width="24" height="36" rx="12" ry="12" transform="rotate(ROT 50 50)"/>';
      body = '<g class="knot" fill="none" stroke="currentColor" stroke-width="7">' +
        [0, 60, 120, 180, 240, 300].map(d => link.replace('ROT', String(d))).join('') + '</g>';
    }
    return `<svg class="logo logo-${id}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${body}</svg>`;
  }

// The four motion signatures follow the merged v3 deck.
const mark=i=>logo(['grok','claude','gemini','gpt'][i]);
const paths={
  next:'M5 12h14m-6-6 6 6-6 6',prev:'M19 12H5m6-6-6 6 6 6',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  exit:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
  close:'M5 5l14 14M19 5 5 19',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  open:'M6 18 18 6M7 6h11v11',play:'M6 3l14 9-14 9Z',
  sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',mute:'M2 10v4m5-8v12m5-15v18m4-11 6 6m0-6-6 6',
  back:'M4 10a8 8 0 1 1 2 8M4 4v6h6'
};
const icon=id=>`<svg class="ui" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`;
const mascot='<svg viewBox="0 0 15 14" class="bot" aria-hidden="true"><path fill="currentColor" d="M7 0h2v3h3v2h2v2h1v4h-2V8h-1v4h-2v2H8v-2H6v2H4v-2H2V8H1v3H0V7h1V5h2V3h4Z"/><path fill="#161229" d="M4 6h2v3H4zm5 0h2v3H9z"/></svg>';
const main=document.querySelector('main'),dialog=document.querySelector('dialog');
const sky=/** @type {HTMLCanvasElement} */(document.querySelector('#sky'));
let en=location.search.includes('lang=en');
const t=(zh,eng)=>en?eng:zh;
const pad=i=>String(i+1).padStart(2,'0');
const titles=()=>[t('深夜实验室','After hours'),t('网友贴的标签','The fan cast'),t('第一轮 · 自报家门','Round 1 · The pitch'),t('第二轮 · 哪个字母最虚？','Round 2 · The bluff'),t('第三轮 · 拿掉代码','Round 3 · Without code'),t('调焦实验','The resolution dial'),t('给角色一份工作','A job for the role'),t('记忆与委托','Memory and trust'),t('三种编排方式','Three ways to organize'),t('下次，先交一件小事','One small handoff')];
const clamp=i=>Math.max(0,Math.min(titles().length-1,i));
const fromURL=()=>clamp((parseInt(location.hash.slice(1))||1)-1);
let page=fromURL(),dial=1,route=0,brief=0,focused=0;
let audioCtx, sound=false;
function chime(notes){
  if(!sound)return;
  notes.forEach((freq,i)=>{
    const ctx=audioCtx,osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+i*.074;
    osc.frequency.value=freq;osc.type='triangle';
    gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.054,at+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,at+.42);
    osc.connect(gain).connect(ctx.destination);osc.start(at);osc.stop(at+.45)
  })
}
function control(action,id,label,caption='',attrs=''){
  return `<button data-do="${action}" title="${label}" aria-label="${label}" ${attrs}>${icon(id)}${caption?'<span>'+caption+'</span>':''}</button>`
}
function chromeUI(){
  const full=!!document.fullscreenElement;
  const catalog=t('目录','Chapters'),refs=t('出处','Sources');
  document.querySelector('header').innerHTML=`<button data-go="0" class="brand">${mascot}MBTI <i>in</i> LLMs</button>
    <nav>${control('catalog','grid',catalog,catalog)}${control('refs','book',refs,refs)}
    <button data-do="lang" lang="${en?'zh':'en'}">${t('EN','中文')}</button>
    ${control('audio',sound?'sound':'mute',sound?t('关闭音效','Mute'):t('打开音效','Enable sound'))}
    ${document.fullscreenEnabled?control('full',full?'exit':'full',full?t('退出全屏','Exit fullscreen'):t('全屏','Fullscreen')):''}</nav>`;
  document.querySelector('footer').innerHTML=`<b>${pad(page)} <span>/ ${titles().length}</span></b><div class="track">${titles().map((s,i)=>`<button data-go="${i}" aria-label="${s}" title="${s}" class="${page>=i?'lit':''}" ${page===i?'aria-current="step"':''}></button>`).join('')}</div>
  ${control('prev','prev',t('上一页','Previous'),' ',page?'':'disabled')}${control('next',page===9?'back':'next',page===9?t('回到开头','Restart'):t('下一页','Next'))}`;
}
function room(){
 return `<div class="scene"><div class="room"><canvas id="room" width="400" height="338" aria-hidden="true"></canvas>
 ${stations.map(([x,y],i)=>{
   const [a,b]=project(i<2?20:x,i<2?y:20,74);
   return `<button class="screen" data-agent="${i}" aria-label="${agents[i].name} · ${t('查看三轮回答','Read answers')}" style="--hue:${agents[i].color};left:${a/4}%;top:${b/3.38}%;--angle:${i<2?-23.75:23.75}deg">${mark(i)}<span>${agents[i].name}</span></button>`
 }).join('')}<i class="sleep">z</i><i class="steam"></i></div></div>`
}
const lead=(k,h,sub)=>`<div class="intro"><div class="kicker">${k}</div><h1>${h}</h1><p>${sub}</p></div>`;
function home(end){
  return `<section class="home"><div class="hero">
    <div class="kicker"><i class="signal"></i>${end?t('实验结束','END OF SESSION'):t('深夜实验室　 /　 01 号实验','AFTER HOURS　 /　 EXP. 01')}</div>
    <h1>${end?t('先交一件<br><em>小事。</em>','Start with<br><em>one small job.</em>'):t('四个 AI，<br><em>同一种人格？</em>','Four AIs.<br><em>One personality?</em>')}</h1>
    <p>${end?t('换掉四个字母。写下你愿意交出去的一件事、它该记住什么，以及哪一步必须等你点头。','Lose the four letters. Name a task, a memory worth keeping and the step that needs your say-so.'):t('问四个编程助手，它们的 MBTI 是什么。<br>第三轮，假设它们再也不用写代码。','Four coding agents took the same interview.<br>Then we asked them to imagine life without code.')}</p>
    <button class="primary" data-go="${end?0:1}">${icon(end?'back':'play')}${end?t('再看一遍','Replay'):t('开始实验','Start the experiment')}</button>
    </div>${room()}</section>`
}
const riffs=()=>[
  [t('先把证据凑齐，再开口。','Evidence first. Then I speak.'),t('还没查证，就给自己盖了章。','I signed off without checking.'),t('说得斩钉截铁，结论随时可改。','Decisive voice. Editable verdict.')],
  [t('喜欢看到任务有个交代。','I like a clean finish.'),t('先猜对方爱听什么，再补理由。','I aimed for the answer you’d like.'),t('原来我喜欢的是测试变绿那一刻。','I miss the moment the tests go green.')],
  [t('有计划，懂取舍，重验收。','Plans, trade-offs, closure.'),t('把 AGENTS.md 的用词写进了自我介绍。','I borrowed words from AGENTS.md.'),t('脱了西装，还是喜欢接梗。','Lose the suit. Keep the improv.')],
  [t('我偏爱清楚的目标和结构。','I prefer goals and structure.'),t('我说自己内向，证据呢？','Where’s my evidence for introversion?'),t('结构是你给的。我只是照着填。','You gave me the structure. I filled it in.')]
];
function cast(){
  const r=page-2;
  const heads=[
   [t('第一幕　 /　 社区印象','ACT I　 /　 FAN CAST'),t('先看看网友怎么选。','The internet cast them first.'),t('四位作者，四种印象。点开卡片可看原帖摘录和出处。','Four opinions, sampled from four posts. Open a card for the original.')],
   ['01 / 03',t('四份简历，像用的同一个模板。','Four résumés. One template.'),t('问自己的 MBTI，按字母各给一条理由。四个都选了 INTJ，信心都是中等。','One reason per letter, please. Everyone chose INTJ with medium confidence.')],
   ['02 / 03',t('哪一个字母最心虚？','Which letter did you bluff?'),t('追问一次，要求举出今晚的一个具体行为。亮起的是各自承认最站不住脚的字母。','We asked for one tell from tonight. Each highlighted letter is its owner’s weakest claim.')],
   ['03 / 03',t('假如再也不写代码呢？','What if you never coded again?'),t('一场思想实验。四个都放弃了完整的 INTJ，Codex 只保留了 N 和 T。','A thought experiment. All four dropped the full INTJ. Codex kept only N and T.')]
  ];
  return `<section>${lead(.../** @type {[string,string,string]} */(heads[r+1]))}
    <div class="cast">${agents.map((a,i)=>{
      const word=r<0?a.post.label:r===2?a.drift:'INTJ';
      return `<button class="channel" style="--hue:${a.color};--lag:${i*95}ms" data-agent="${i}">
        <div class="name">${a.name}${icon('open')}</div>
        <div class="scope">${mark(i)}</div>
        <div class="letters">${[...word].map((l,j)=>`<b class="${r===1&&a.weak===l||r===2&&l!=='INTJ'[j]?'swap':''}" style="--n:${j}">${l}</b>`).join('')}</div>
        <p>${r<0?a.post.author.split('(')[0]+'<br><small>'+a.post.version+([0,3].includes(i)?t(' · 未注明版本',' · version unstated'):'')+'</small>':riffs()[i][r]}</p>
      </button>`
    }).join('')}</div><div class="note">${r<0?t('原帖均未注明运行环境。不同版本的印象不能直接套在本次实验上。','None names a harness. These impressions cover different versions.'):t('2026.12.02　 /　 卡片为自述意译，点开查看英文原文与提问。','02 DEC 2026　 /　 Paraphrased self-reports. Select an agent for the exact exchange.')}</div></section>`
}
function gauge(){
 return `<section class="split">${lead(t('第二幕　 /　 调焦','ACT II　 /　 RESOLUTION'),t('看起来一样，<br>要看你站多远。','Same answer? <br>Depends on the lens.'),t('拖动刻度，看看一个标签藏起了什么。','Turn the dial to see what a label hides.'))}
  <div class="instrument"><div class="plot"><canvas width="640" height="310"></canvas>
  ${agents.map((a,i)=>`<div class="trace" aria-label="${a.name}" style="--hue:${a.color};top:${14+i*24}%">${mark(i)}<b></b></div>`).join('')}</div>
  <input aria-label="${t('调节观察精度','Resolution')}" type="range" min="0" max="2" value="${dial}">
  <div class="labels">${[t('标签','Type'),t('追问','Probe'),t('换情境','Reframe')].map((v,i)=>`<button data-dial="${i}">${v}</button>`).join('')}</div>
  </div></section>`
}
let traceFrame=0;
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function junction(d,i){
  return [155,[53,149,53,239][i],43+74*i][d]
}
function tune(value){
  const previous=dial;
  if(previous!==value)chime([392+value*100]);
  dial=value;
  const c=/** @type {HTMLCanvasElement} */(main.querySelector('canvas')).getContext('2d');
  c.clearRect(0,0,640,310);
  const input=main.querySelector('input');input.value=String(dial);
  main.querySelectorAll('[data-dial]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===dial)));
  const rows=main.querySelectorAll('.trace');
  rows.forEach((row,i)=>{
    const a=agents[i];
    row.querySelector('b').textContent=['INTJ',a.weak+'?',a.drift][dial]
  });
  cancelAnimationFrame(traceFrame);
  const start=performance.now();
  function sweep(now){
    const t=reduced()?1:Math.min(1,(now-start)/680);
    c.clearRect(0,0,640,310);
    agents.forEach((a,i)=>{
      const y=43+74*i,Y=junction(dial,i)+(junction(previous,i)-junction(dial,i))*(1-t)**3;
      c.beginPath();c.moveTo(88,y);c.bezierCurveTo(270,y,240,Y,364,Y);c.bezierCurveTo(441,Y,442,y,507,y);
      c.lineWidth=3;c.shadowBlur=12;c.strokeStyle=c.shadowColor=a.color;c.stroke();
      
      if(t<1){
        c.strokeStyle='#fff';c.setLineDash([14,700]);c.lineDashOffset=-520*t;c.stroke();
        c.setLineDash([])
      }
      c.beginPath();c.arc(364,Y,6,0,Math.PI*2);c.fillStyle=a.color;c.fill()
    });
    if(t<1)traceFrame=requestAnimationFrame(sweep)
  }
  sweep(start);
  const explanation=[
    t('第一轮，四票全中。只记四个字母，你连谁是谁都分不清。','A unanimous vote. Four letters can’t even tell you who’s who.'),
    t('追问最虚的字母，两位选 J。Claude 改口说 T，刚才它还对 T 最有把握。','Two doubt J. Claude doubts T, one of its strongest claims a moment ago.'),
    t('只剩 N 全票保留。换了一句问法，连最整齐的答案也散了。这能测出稳定的人格吗？','Only N survives across all four. A different prompt scattered the answers. How stable can that label be?')
  ][dial];
  main.querySelector('p').textContent=explanation;
  input.setAttribute('aria-valuetext',explanation)
}

function tabs(labels,selected,action){
  return `<div class="tabs">${labels.map((v,i)=>`<button data-${action}="${i}" aria-pressed="${selected===i}">${v}</button>`).join('')}</div>`
}
function handoff(){
  const jobs=[
    [t('你是 INTJ，帮我把周报搞定。','You’re an INTJ. Take care of the weekly report.'),t('哪份周报？数据从哪来？搞定包括发给老板吗？','Which report? Which data? Does that include emailing the boss?')],
    [t('你是周报编辑。沿用上周的格式，从本周工单里挑出三件变化。','You edit the weekly report. Pick three changes from this week’s tickets. Use last week’s format.'),t('现在知道去哪找、该记住什么。要是本周只有两件变化呢？','The source and format are clear. What if only two things changed?')],
    [t('周报编辑，沿用上周格式。最多选三项，每项附工单号。没来源就留空，只交草稿，由我确认后发送。','Weekly editor, keep last week’s format. Up to three changes. Cite a ticket for each. Leave gaps blank. Draft only. I’ll approve and send.'),t('可以先交出找资料和起草的工作。抽查工单后，再决定下次多交哪一步。','Hand off research and drafting. Check the tickets before expanding the remit.')]
  ];
  return `<section class="split">${lead(t('第二幕　 /　 委托练习','ACT II　 /　 HANDOFF'),t('把人格标签<br>换成岗位。','Give the label <br>a job.'),t('试着交出一份周报。每换一种说法，看看还有哪件事得靠猜。','Try handing off a weekly report. What does each brief leave to chance?'))}
   <div class="instrument">${tabs([t('贴标签','Label'),t('定角色','Role'),t('划边界','Limits')],brief,'brief')}
   <div class="terminal"><small>01　/　${t('你的委托','YOUR BRIEF')}</small><p>${jobs[brief][0]}</p>
   <small>02　/　${t('示例点评','WHAT CHANGED')}</small><p>${jobs[brief][1]}</p></div></div></section>`
}
function memory(){
 return `<section>${lead(t('第二幕　 /　 记忆与信任','ACT II　 /　 MEMORY'),t('下周，谁还记得这份周报？','Who remembers next Friday?'),t('Tony 用过 Grok Bot 后发现，看到一排各有分工的角色，他更容易想到哪些事可以交出去。','A roster of roles in Grok Bot helped Tony spot work he could delegate.'))}
 <div class="pair">
 <article><div class="visual">${mark(0)}<span>···</span>${mascot}${mascot}${mascot}</div><h2>Grok Bot</h2><p>${t('项目群聊提供共同背景。每个机器人有自己的记忆和例行任务。周报编辑可以记格式，核查员可以记上次漏掉的来源。','Shared chat, separate memories. The editor could keep the format, the checker last week’s missing source.')}</p></article>
 <article><div class="visual">${mascot}<span>···</span><b>SOUL.md<br>MEMORY.md</b></div><h2>Orca Bots</h2><p>${t('角色规则和积累的经验分开保存。把“只写草稿”留在规则里，把“周五用哪个表”放进项目记忆。','Separate rules from notes. “Draft only” is a rule. Friday’s spreadsheet belongs in memory.')}</p></article>
 </div><div class="note">${t('这是一个人的体验。信任可以从熟悉开始，扩大权限前还要看交付记录。','One person’s experience. Familiarity may help you start. Check past work before granting more access.')}</div></section>`
}
function relay(){
 const options=[
   [t('周报编辑','Editor'),t('找核查员','Ask a checker'),t('交还草稿','Return draft'),t('交给熟悉项目的人选路。遇到例外好商量，换人时得把记忆也交接。','Let the editor choose the steps. Good for exceptions. When the editor changes, transfer the context too.'),'Grok Bot · Orca Bots'],
   [t('写好要求','Define scope'),t('逐条附工单','Cite tickets'),t('对照验收','Verify spec'),t('把“每条必须有工单号”写进可版本化的要求。换谁来写都能验收，改规则时要维护文档。','Put “one ticket per claim” in a versioned brief. Review survives a change of writer. Keep the requirements current.'),'GitHub Spec Kit · Kiro'],
   [t('每周五','Friday'),t('缺来源？','Missing ID?'),t('暂停等人','Pause for review'),t('把重复步骤画成流程。缺来源就暂停，其余草稿进审批队列。每次有记录，例外分支也要有人维护。','Encode the repeatable route. Pause on missing evidence, queue the rest for approval. Runs leave a trail, exceptions need upkeep.'),'n8n · Dify']
 ];
 const option=options[route];
 return `<section>${lead(t('第三幕　 /　 编排','ACT III　 /　 ORCHESTRATION'),t('一份周报，三种交法。','One report. Three handoffs.'),t('试着切换谁来决定下一步。实际工作里，三者可以叠加。','Switch what determines the next step. In practice you can combine all three.'))}
  ${tabs([t('以角色为中心','Agent'),t('以规格为中心','Spec'),t('以流程为中心','Workflow')],route,'route')}
  <div class="relay">${option.slice(0,3).map((text,i)=>`<div style="--lag:${i*250}ms"><small>0${i+1}</small>${text}</div>`).join('')}</div>
  <p class="result">${option[3]}</p><div class="note">${t('工具举例','Examples')}　/　${option[4]}</div></section>`
}
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title=titles()[page]+' · MBTI in LLMs';
  document.body.classList.toggle('cover',page===0||page===9);
  main.innerHTML=page===0||page===9?home(page===9):page<=4?cast():page===5?gauge():page===6?handoff():page===7?memory():relay();
  if(document.querySelector('#room'))drawRoom(/** @type {HTMLCanvasElement} */(document.querySelector('#room')));
  if(page===5)tune(dial);
  chromeUI();
  document.querySelector('[role=status]').textContent=pad(page)+' '+titles()[page];
  main.scrollTop=0
}
function go(i){
  if(dialog.open)dialog.close();
  const old=Array.from(main.querySelectorAll('.logo'),el=>el.getBoundingClientRect());
  const launch=!reduced() && (page===0&&i===1 || page===1&&i===0 || page===4&&i===5 || page===5&&i===4);
  page=clamp(i);history.replaceState(null,'','#'+(page+1));
  render();main.focus({preventScroll:true});
  // Transfer the four signals directly between their screens, cards and traces.
  if(launch && old.length===4){
    main.querySelector('section').style.animation='none';
    main.querySelectorAll('.logo').forEach((el,k)=>{
      const a=old[k],b=el.getBoundingClientRect();
      const x=a.left-b.left+(a.width-b.width)/2,y=a.top-b.top+(a.height-b.height)/2;
      el.animate([{transform:'translate('+x+'px,'+y+'px) scale('+a.width/b.width+')'},
        {transform:'translate(0,0) scale(1)'}],{duration:720,delay:k*48,easing:'cubic-bezier(.22,.85,.22,1)',fill:'backwards'})
    })
  }
  chime(page===4?[659,494,392,330]:[392,523+page*14])
}
function modal(title,content){
  dialog.innerHTML=`<div class="bar"><h2 id="modalTitle">${title}</h2>${control('close','close',t('关闭','Close'))}</div>${content}`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0
}
function showAgent(i,r){
  focused=i;
  const a=agents[i],s=a.post;
  const body=r<0?`<p>${s.version}${[0,3].includes(i)?t(' · 未注明版本',' · version unstated'):''} · ${t('未注明运行环境','harness unstated')}</p>
   <blockquote>${s.quote}</blockquote>
   <a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.author} ↗</a>
   <p>${s.date} UTC · ${s.metrics}</p><small>sources/community-quotes-2026-12-02.md:${s.line} · ${t('数据快照','snapshot')} 2026-12-02</small>`
   :`<p>${t('本次实验','Our run')} · ${a.model}</p>
   <details><summary>${t('查看原始问题','Original prompt')}</summary><p lang="en">${prompts[r]}</p></details>
   <blockquote lang="en">${a.answers[r].text}</blockquote><small>sources/three-round-transcripts-2026-12-02.md:${a.answers[r].line}</small>`;
  if(!dialog.open && !reduced()){
    const screen=main.querySelectorAll('[data-agent]')[i];
    const rect=screen.getBoundingClientRect();
    dialog.style.transformOrigin=(rect.left+rect.width/2-innerWidth/2)+'px '+(rect.top+rect.height/2-innerHeight/2)+'px';
    dialog.animate([{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)'}],{duration:360,easing:'cubic-bezier(.2,.9,.25,1)'})
  }
  modal('<span style="color:'+a.color+'">'+mark(i)+'</span>'+a.name,tabs([t('网友','Post'),'R1','R2','R3'],r+1,'round')+body)
}
function sources(){
 modal(t('实验记录与出处','Field notes'),[
   [t('网友印象 · 四篇独立帖子，未统计共识。点开第一幕卡片可查看原文、日期和链接。','Four individual opinions. Open the cast cards for post links, dates and excerpts.'),'sources/community-quotes-2026-12-02.md:111–179'],
   [t('2026 年 12 月 2 日，四个清空会话的编程终端，三轮相同提问。第三轮仅要求想象不再写代码。自述不能证明人格或能力。','2 December 2026. Four cleared coding sessions, three prompts each. Round three was hypothetical. Self-reports establish neither personality nor capability.'),'sources/three-round-transcripts-2026-12-02.md:3–90'],
   [t('Tony 的个人观察、Grok Bot 和 Orca Bots 的记忆设计，以及三种编排方式。周报是虚构的教学示例。','Tony’s observation, bot memory designs and three orchestration patterns. The report is a worked example.'),'research/mbti-facts.md:49–76'],
   [t('角色有助于人想到委托对象。是否提升任务表现、是否必然走向编排，证据都不够。','A role may help a person delegate. Performance gains and a necessary progression to orchestration remain unproven.'),'research/role-delegation-orchestration.md:21–36']
 ].map(([text,path])=>`<p>${text}</p><small>${path}</small>`).join(''))
}
document.addEventListener('click',e=>{
  if(!(e.target instanceof Element))return;
  if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}
  const button=e.target.closest('button');if(!button)return;
  const d=button.dataset;
  if('go' in d)return go(+d.go);
  if('agent' in d)return showAgent(+d.agent,page>=1&&page<=4?page-2:0);
  if('round' in d){showAgent(focused,+d.round-1);/** @type {HTMLButtonElement} */(dialog.querySelector('button[aria-pressed=true]')).focus();return}
  if('dial' in d)return tune(+d.dial);
  if('route' in d||'brief' in d){
    if('route' in d)route=+d.route;else brief=+d.brief;
    const y=main.scrollTop;render();main.scrollTop=y;
    /** @type {HTMLButtonElement} */(main.querySelector('button[aria-pressed=true]')).focus({preventScroll:true});chime([523,659]);return
  }
  switch(d.do){
    case 'catalog':modal(t('目录','Chapters'),titles().map((title,i)=>`<button class="jump" data-go="${i}" ${page===i?'aria-current="step"':''}>${pad(i)}　 ${title}</button>`).join(''));break;
    case 'refs':sources();break;
    case 'close':dialog.close();break;
    case 'lang':en=!en;history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash);render();break;
    case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();break;
    case 'audio':audioCtx??=new AudioContext();audioCtx.resume();sound=!sound;chromeUI();chime([392,494,587]);break;
    case 'prev':go(page-1);break;
    case 'next':go((page+1)%10)
  }
});
document.addEventListener('input',e=>{if(e.target instanceof HTMLInputElement)tune(+e.target.value)});
document.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target instanceof HTMLInputElement)return;
  if(e.key===' '&&e.target instanceof HTMLButtonElement)return;
  const jump={ArrowRight:page+1,ArrowLeft:page-1,PageDown:page+1,PageUp:page-1,' ':page+1,Home:0,End:9};
  if(e.key in jump){e.preventDefault();go(jump[e.key])}
});
window.addEventListener('resize',()=>drawSky(sky));
window.addEventListener('hashchange',()=>go(fromURL()));
document.addEventListener('fullscreenchange',chromeUI);
drawSky(sky);render();
