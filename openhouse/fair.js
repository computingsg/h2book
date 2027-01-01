
'use strict';
const $=id=>document.getElementById(id);
const site="https://computing.sg/h2book/";
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>';
const external='target="_blank" rel="noopener"';
const games=[
 ['Robot Rally','Algorithms','#ff9874','#8a3449',1,'order',8,'How do you turn a problem into steps?'],
 ['AI Inspector','Machine learning','#e4acff','#7138af',27,'insp',464,'How can you tell if a model works?'],
 ['Pixel Pop','Binary','#59f0ed','#196789',15,'mix',261,'How does a computer store a colour?'],
 ['Treasure Hunt','Search','#ff9fc7','#962d69',7,'search',105,'How fast can you find one item?'],
 ['Data Diner','Databases','#ffdb63','#3a4a9d',17,'ask',291,'How do you ask a database a question?']
];
const links=i=>{
 const [,,,,ch,id,page]=games[i];
 return `<a ${external} href="${site}ch${String(ch).padStart(2,'0')}/#${id}">Try activity ↗</a><a ${external} href="${site}books/h2-computing-textbook.pdf?v=10#page=${page}">Read Ch ${ch} (PDF) ↗</a>`;
};
const pos=i=>`--pos:${(i%3)*50}% ${i<3?0:100}%`;
const key='h2-open-house-2027';
let won=new Set(), sound=false, audio, timer, project=0, stored=true;
try{
 const saved=JSON.parse(localStorage.getItem(key)||'[]');
 won=new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<5));
}catch{stored=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify([...won]));stored=true}catch{stored=false}
 showCards();
}
function ping(hz=520){
 if(!sound)return;
 try{
  audio??=new AudioContext();
  if(audio.state==='suspended')audio.resume();
  const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
  osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(hz*1.6,t+.12);
  gain.gain.setValueAtTime(.055,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.2);
  osc.connect(gain).connect(audio.destination);osc.start();osc.stop(t+.22);
 }catch{$('sound').hidden=true}
}
$('sound').onclick=()=>{
 sound=!sound;$('sound').setAttribute('aria-pressed',sound);
 $('wave').setAttribute('d',sound?'M16 9q3 3 0 6m3-9q6 6 0 12':'m16 10 5 5m0-5-5 5');ping();
};
$('burger').onclick=()=>$('burger').setAttribute('aria-expanded',$('menu').classList.toggle('show'));
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a');
 if(!e.target.closest('#burger')){$('menu').classList.remove('show');$('burger').setAttribute('aria-expanded',false)}
 if(!target)return;
 if(target.id!=='sound')ping(350);
 if(target.hasAttribute('data-play'))play(Number(target.dataset.play));
});
document.querySelector('.scene').innerHTML=[[5,12],[32,9],[59,17],[80,8],[92,26],[48,46],[33,74],[96,73],[61,65],[45,24],[87,81],[18,64]].map(([x,y],i)=>`<span class="twinkle" style="left:${x}%;top:${y}%;font-size:${14+i%4*5}px;animation-delay:-${i*.43}s">✦</span>`).join('');
function next(){return games.findIndex((_,i)=>!won.has(i))}
function showCards(){
 $('cards').innerHTML=games.map(([title,skill,color,shade],i)=>`<button class="card" data-play="${i}" style="${pos(i)};--accent:${color};--shade:${shade}"><span class="pic"></span><span class="badge">${won.has(i)?'✓ Stamped':'0'+(i+1)}</span><small>${skill}</small><strong>${title}</strong><span class="play">${won.has(i)?'Play again':'Play'} ${arrow}</span></button>`).join('');
 $('count').textContent=won.size+'/5';
 $('start').querySelector('span').textContent=won.size===5?'See my pass':won.size?'Keep playing':'Start playing';
}
$('chapters').innerHTML=games.map((g,i)=>`<div class="chapter"><b><span>${g[4]}</span>${g[7]}</b>${links(i)}</div>`).join('');
showCards();
const modal=$('modal');
function openBox(tag,title,html){
 clearInterval(timer);
 $('tag').textContent=tag;
 $('body').innerHTML=`<h2 id="title" tabindex="-1">${title}</h2>`+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 $('title').focus({preventScroll:true});
}
$('close').onclick=()=>modal.close();
modal.onclose=()=>clearInterval(timer);
modal.addEventListener('click',e=>{
 const r=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close();
});
const action=(id,label,alt=false)=>`<button id="${id}" class="btn${alt?' glass':''}">${label}</button>`;
const feedback='<div id="hint" role="status"></div>';
const hint=s=>$('hint').textContent=s;
function game(i,task,ui){
 openBox(`BOOTH 0${i+1} · ${games[i][1].toUpperCase()}`,games[i][0],`<p>${task}</p>${ui}${feedback}`);
}
function play(i){[robot,inspect,pixel,treasure,diner][i]()}
function onward(){if(next()<0)pass();else play(next())}
$('start').onclick=onward;
$('pass').onclick=pass;
function pass(){
 openBox('CARNIVAL PASS',won.size===5?'All five stamps!':`${won.size} of 5 stamps`,
 `<div class="stamps">${games.map((g,i)=>`<button data-play="${i}" class="stamp${won.has(i)?'':' locked'}" aria-label="${g[0]} ${won.has(i)?'completed':'to play'}" style="${pos(i)}"></button>`).join('')}</div>
 <p>${won.size===5?'You’ve written instructions, tested a model, encoded colour, searched and queried data. Take one idea further in a project.':'Tap a stamp to visit its booth. Each game gives you a skill to try in a real project.'}</p>
 <div class="actions">${won.size<5?action('continue','Next booth '+arrow):''}${action('build','Plan a project',won.size<5)}</div>
 <p>${stored?'Stamps stay in this browser.':'Storage unavailable. Stamps last until you leave this page.'} Using a shared device?</p>
 <button class="textlink" id="reset">Reset for the next visitor</button>`);
 if($('continue'))$('continue').onclick=onward;
 $('build').onclick=()=>{modal.close();$('projects').scrollIntoView()};
 $('reset').onclick=()=>{
  openBox('NEW VISITOR','Clear this pass?',`<p>This clears all booth stamps on this browser.</p><div class="actions">${action('yes','Clear stamps')}${action('no','Keep them',true)}</div>`);
  $('yes').onclick=()=>{won.clear();save();project=0;ideas();$('filters').firstElementChild.click();$('search').value='';schools();modal.close();$('home').scrollIntoView()};
  $('no').onclick=pass;
 };
}
function win(i,lesson){
 const replay=won.has(i);
 won.add(i);save();ping(760);
 openBox(`${won.size} / 5 STAMPS · ${games[i][0].toUpperCase()}`,replay?'Solved again!':won.size===5?'Pass complete!':'Stamp earned!',
 `<div class="stamp win" style="${pos(i)}"></div><p>${lesson}</p>${links(i)}
 <div class="actions">${action('more',(next()<0?'My pass':'Next booth')+' '+arrow)}<button class="btn glass" data-play="${i}">Replay</button></div>`);
 for(let j=0;j<28;j++){
  const f=document.createElement('i');f.className='confetti';f.style.cssText=`left:${Math.random()*96}%;background:${games[j%5][2]};animation-delay:${Math.random()*.35}s`;
  f.onanimationend=()=>f.remove();$('body').append(f);
 }
 $('more').onclick=onward;
}
function robot(){
 const walls=[1,3,6,8,12,13,15,17],goal=4;
 let path=[],at=20;
 const directions=['↑','→','↓','←'];
 game(0,'Get the robot to the star. Queue up to 12 moves with the arrows, avoiding the pink blocks. Then run your program.',
 `<div class="board" aria-label="Robot maze, five rows"></div><div class="line">${directions.map((d,i)=>`<button aria-label="${['Up','Right','Down','Left'][i]}" class="chip move" data-dir="${i}">${d}</button>`).join('')}<button id="undo" class="chip">Undo</button></div>
 <div id="seq" aria-live="polite"></div><div class="actions">${action('run','Run program')}${action('clear','Clear',true)}</div>`);
 function draw(){
  document.querySelector('.board').innerHTML=Array.from({length:25},(_,j)=>`<div class="tile ${at===j?'bot':walls.includes(j)?'wall':''}">${at===j?'🤖':j===goal?'⭐':walls.includes(j)?'▰':''}</div>`).join('');
  $('seq').textContent=path.map(d=>directions[d]).join('')||'Your moves…';
 }
 draw();
 function edit(){at=20;hint('');draw()}
 document.querySelectorAll('.move').forEach(b=>b.onclick=()=>{if(path.length<12){path.push(+b.dataset.dir);edit()}else hint('Program full. Undo a move to change it.')});
 $('undo').onclick=()=>{path.pop();edit()};
 $('clear').onclick=()=>{path=[];edit()};
 $('run').onclick=()=>{
  if(!path.length)return hint('Add an arrow first. The star is at the top right.');
  at=20;draw();hint('');
  const lock=v=>document.querySelectorAll('.move,#undo,#clear,#run').forEach(b=>b.disabled=v);
  lock(true);let step=0;
  timer=setInterval(()=>{
   let dir=path[step++],to=at+[-5,1,5,-1][dir];
   if(to<0||to>24||(dir===1&&at%5===4)||(dir===3&&at%5===0)||walls.includes(to)){
    clearInterval(timer);lock(false);
    hint(`Move ${step} (${directions[dir]}) hits ${walls.includes(to)?'a block':'the edge'}. Undo back to that move or clear and try again.`);return;
   }
   at=to;draw();ping(320+step*22);
   if(step===path.length){
    clearInterval(timer);lock(false);
    if(at===goal)win(0,`Your ${step}-step algorithm worked. A computer follows the sequence exactly. When a route fails, trace it to the first unexpected move. That’s debugging.`);
    else hint('You stopped short. Add moves and run again from the start.');
   }
  },220);
 };
}
function inspect(){
 const scores=[92,78,70,61,47,20],damaged=[1,0,1,1,0,0];
 game(1,'An AI scores tickets from 0 to 100. Higher means more likely to be cracked. You know the true labels for these six. Flag every cracked ticket while sending as few good ones as possible for review.',
 `<div class="samples">${scores.map((s,i)=>`<div class="sample"><b>${s} · ${damaged[i]?'Cracked':'Good'}</b><span></span></div>`).join('')}</div>
 <label for="limit">Flag scores at or above <b id="cut"></b></label><input type="range" id="limit" min="0" max="100" value="80"><div id="results" role="status"></div>
 <div class="actions">${action('check','Check decision')}</div>`);
 let misses,extras;
 function update(){
  const cutoff=+$('limit').value;misses=extras=0;
  $('cut').textContent=cutoff;
  document.querySelectorAll('.sample').forEach((el,i)=>{
   const flagged=scores[i]>=cutoff;
   if(!flagged&&damaged[i])misses++;
   if(flagged&&!damaged[i])extras++;
   el.classList.toggle('flag',flagged);el.lastElementChild.textContent=flagged?'⚑ Flagged':'Passed';
  });
  $('results').textContent=`Missed cracks: ${misses} · False alarms: ${extras}`;hint('');
 }
 $('limit').oninput=update;update();
 $('check').onclick=()=>misses?hint('Lower the threshold. The lowest cracked ticket scored 61.'):extras>1?hint('Try raising the threshold above the good ticket scoring 47.'):win(1,'You caught all three cracks with one false alarm. The good ticket at 78 outranks two cracked ones, so no single cut-off works perfectly. Would this rule work on fresh tickets? Test it on new data.');
}
function pixel(){
 const target=[255,153,51],base=[51,204,153];
 game(2,'Mix the sunset pixel. Match the red, green and blue values to RGB (255, 153, 51). Each slider moves in steps of 51.',
 `<div id="swatch"></div>${['Red','Green','Blue'].map((c,i)=>`<label for="c${i}">${c} <b id="num${i}"></b></label><input type="range" min="0" max="255" step="51" value="${base[i]}" id="c${i}">`).join('')}<div id="binary"></div><div class="actions">${action('check','Check pixel')}</div>`);
 const values=()=>target.map((_,i)=>+$('c'+i).value);
 function paint(){
  let v=values();$('swatch').style.background=`rgb(${v})`;
  v.forEach((n,i)=>$('num'+i).textContent=n);
  $('binary').innerHTML='In bits<br><span class="bits">'+v.map(n=>n.toString(2).padStart(8,'0')).join(' ')+'</span>';hint('');
 }
 target.forEach((_,i)=>$('c'+i).oninput=paint);paint();
 $('check').onclick=()=>{
  let v=values(),i=target.findIndex((n,j)=>v[j]!==n);
  if(i>=0)return hint(`Move ${['red','green','blue'][i]} ${v[i]<target[i]?'up':'down'} to ${target[i]}.`);
  win(2,'Sunset orange! Each channel uses eight bits. The red channel at 255 is 11111111 in binary. Three channels together take 24 bits for this one pixel. Imagine storing a whole photo.');
 };
}

function treasure(){
 let lo=1,hi=31,turn=0;
 const secret=1+Math.floor(Math.random()*31);
 game(3,'Find the hidden ticket in five guesses. Pick a numbered locker and the attendant will say higher or lower. Try the middle of the remaining range.',
 `<div id="locks">${Array.from({length:31},(_,j)=>`<button class="locker">${j+1}</button>`).join('')}</div><div id="history" aria-live="polite"></div>`);
 const buttons=[...document.querySelectorAll('.locker')];
 buttons.forEach((b,j)=>b.onclick=()=>{
  const n=j+1;turn++;
  if(n===secret)return win(3,`Locker ${n} in ${turn} ${turn===1?'guess':'guesses'}! In a sorted range, testing the middle discards about half the possibilities at once. Binary search can handle 31 lockers in five guesses and 1,023 in ten.`);
  if(n<secret)lo=n+1;else hi=n-1;
  buttons.forEach((el,k)=>el.disabled=turn===5||k+1<lo||k+1>hi);
  $('history').textContent+=` ${n} ${n<secret?'↑':'↓'} `;
  if(turn===5){
   hint(`The ticket was in locker ${secret}. Start with 16 to leave at most 15 on either side. Then halve the remaining range again.`);
   $('hint').insertAdjacentHTML('afterend','<div class="actions"><button class="btn" data-play="3">New round</button></div>');return;
  }
  hint(`${n<secret?'Higher':'Lower'}! ${lo===hi?'Only '+lo+' remains.':'Try '+lo+' to '+hi+'.'} Guesses left: ${5-turn}.`);
 });
}
function diner(){
 const orders=[['Burger',6,'Ready'],['Tea',4,'Waiting'],['Corn',3,'Ready'],['Fries',5,'Ready'],['Juice',5,'Waiting']];
 game(4,'You have $5. Show every item that’s ready and costs at most $5. Complete the SQL query below. Watch which rows it selects.',
 `<table><thead><tr><th>Item</th><th>Price ($)</th><th>Status</th></tr></thead><tbody>${orders.map(r=>`<tr>${r.map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <code>SELECT item FROM menu<br>WHERE price </code><select id="op" aria-label="Price comparison"><option>&lt;</option><option>&lt;=</option><option>=</option><option>&gt;</option></select> <code>5</code><br>
 <select id="join" aria-label="Join conditions"><option>OR</option><option>AND</option></select><code> status = </code><select aria-label="Item status" id="state"><option>'Waiting'</option><option>'Ready'</option></select>
 <p id="rows" role="status"></p>${action('check','Serve selection')}`);
 function query(){
  const found=[];
  document.querySelectorAll('tbody tr').forEach((el,j)=>{
   const [name,price,status]=orders[j],a=[price<5,price<=5,price===5,price>5][$('op').selectedIndex],b=$('state').value==="'"+status+"'";
   const yes=$('join').value==='AND'?a&&b:a||b;
   el.classList.toggle('selected',yes);if(yes)found.push(name);
  });
  $('rows').textContent='Selected: '+(found.join(', ')||'nothing');hint('');
 }
 ['op','state','join'].forEach(id=>$(id).onchange=query);query();
 $('check').onclick=()=>{
  if(!$('state').selectedIndex)return hint('Check the status. Which items could you collect now?');
  if(!$('join').selectedIndex)return hint('OR lets a $6 burger through because it is ready. Both conditions must hold.');
  if($('op').selectedIndex!==1)return hint('“At most” includes exactly $5 as well as cheaper items. Try <=.');
  win(4,'Corn and fries both qualify. AND requires both conditions to hold on the same row. Including an item that costs exactly $5 is a boundary test you can reuse in other projects.');
 };
}

const asr=document.body.classList.contains('asr');
if(asr){

const welcomes=[
 ["Welcome to ASR!","Start with the robot. Imagine explaining a path to a friend who follows your directions exactly. Which step would you try first?","Run the route, change one instruction and see what happens. You’ve just made your first debugging experiment.",0],
 ["Ready for a challenge?","Find the hidden ticket in five guesses. Can you explain why your strategy always works, even when the ticket is in the very last locker?","Once you have a strategy, try coding it in Python. Save a trace of the toughest case for your portfolio.",3],
 ["Let’s test an AI!","Imagine an AI decides whose carnival ticket needs a second look. What happens if a good ticket scores higher than a cracked one?","Move the threshold and compare the mistakes. Then ask a friend which error they would rather prevent, and why.",1]
];
document.querySelectorAll('[data-greet]').forEach(b=>b.onclick=()=>{
 const [title,first,second,n]=welcomes[+b.dataset.greet];
 openBox('ASRJC · AI AVATAR WELCOME',title,`<div class="speech"><span class="face"></span><div><b>Mr Lam’s avatar</b><p>${first}</p></div></div><div class="speech"><span class="face second"></span><div><b>Mdm Sundraes’s avatar</b><p>${second}</p></div></div><small>Fictional dialogue written for this carnival.</small><div class="actions"><button class="btn" data-play="${n}">Try ${games[n][0]} ${arrow}</button>${action('chatclose','Back',true)}</div>`);
 $('chatclose').onclick=()=>modal.close();
});

 const bonus=[
  ['Queue Dash','Three visitors need 1, 3 and 6 minutes at one booth. All arrive together. Which order minimises the total time they spend waiting to START?',['6, 3, 1','1, 3, 6','3, 1, 6'],1,['The waits add to 0 + 6 + 9 = 15 minutes.','The waits add to 0 + 1 + 4 = 5 minutes.','The waits add to 0 + 3 + 4 = 7 minutes.'],'Short jobs first minimise total waiting here. Would that still feel fair if new visitors kept arriving?'],
  ['Bug Detective','An open house planner should accept visits starting at 10 am, up to but excluding 5 pm. Its AI-generated rule says “hour > 10 AND hour < 17”. Which arrival exposes a bug?',['10 am','11 am','5 pm'],0,['The rule rejects 10 am even though the doors are open.','11 am is inside the allowed period and passes the rule.','5 pm is closing time and the rule correctly rejects it.'],'Change the first test to hour ≥ 10. Try just before opening, exactly at opening and exactly at closing. These are boundary tests.']
 ];
 const duel=i=>{
  const [title,task,options,right,reasons,why]=bonus[i];
  openBox('ASRJC · BONUS PUZZLE',title,`<p>${task}</p><div class="filters">${options.map((s,j)=>`<button data-choice="${j}">${s}</button>`).join('')}</div>${feedback}<div id="bonusNext" class="actions"></div>`);
  document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
   const pick=+b.dataset.choice;
   document.querySelectorAll('[data-choice]').forEach(c=>c.setAttribute('aria-pressed',c===b));
   if(pick!==right)return hint(reasons[pick]+' Try again.');
   ping(840);hint('Correct! '+reasons[pick]+' '+why);
   document.querySelectorAll('[data-choice]').forEach(c=>{if(c!==b)c.disabled=true});
   $('bonusNext').innerHTML=action('swap','Try '+bonus[1-i][0])+action('finish','Done',true);
   $('swap').onclick=()=>duel(1-i);$('finish').onclick=()=>modal.close();
  });
 };
 document.querySelectorAll('[data-bonus]').forEach(b=>b.onclick=()=>duel(+b.dataset.bonus));
}

const projects=[
 ...(asr?[['ASRJC','An ASR open house planner','Design a visit for a Sec 4 student who wants to meet the Computing teachers and explore two CCAs. Invent a timetable and mark it as sample data.','What if two sessions overlap?','Keep one impossible plan. Show how your program detects a clash and suggests a new route.',0]]:[]),
 ['Games','A fair reaction game','Build a button that lights up after a random delay. Help two friends compare their reaction times.','What if someone taps early?','Record five trials. Show the bug, then explain how your code handles a false start.',0],
 ['AI','A recycling helper','Make a tiny classifier for clean paper and plastic using photos of objects. Keep some photos aside until testing.','Does changing the background fool it?','Compare results on ten unseen photos before and after changing your training examples. Keep one mistake and explain it.',1],
 ['Design','A colour-friendly map','Design a school fair map. Let a visitor find the first-aid station using a colour, shape and label.','Can someone find it in greyscale?','Compare two versions. Note where a friend hesitated, then show what you changed.',2],
 ['Sports','A match finder','Help a teammate find the next fixture in a sorted list of dates. Use invented teams.','What happens after the last match?','Trace the dates you checked. Compare scanning from the start with halving the search range.',3],
 ['Food','A canteen explorer','Build a searchable menu of ten made-up meals. Let a friend filter by budget and availability.','Does a $4 budget include a $4 meal?','Show three tests, including a search with no results. Ask a friend how to improve that screen.',4]
];
function ideas(){
 $('interests').innerHTML=projects.map(([t],j)=>`<button aria-pressed="${project===j}">${t}</button>`).join('');
 [...$('interests').children].forEach((b,i)=>b.onclick=()=>{project=i;ideas();$('interests').children[i].focus({preventScroll:true})});
 const [,title,desc,test]=projects[project];
 $('idea').innerHTML=`<h3>${title}</h3><p>${desc} <b>${test}</b></p>`;
}
ideas();
$('plan').onclick=()=>{
 const [,title,desc,test,show,i]=projects[project],g=games[i];
 openBox('MY FIRST PORTFOLIO PROJECT',title,`<p>${desc}</p><h3>Test it</h3><p>${test}</p><h3>Show your thinking</h3><p>${show}</p>${links(i)}
 <p><label for="change">How will you make it yours?</label><textarea id="change" maxlength="360" rows="2" placeholder="I’ll change…"></textarea></p>
 <small>Your note stays on this screen until you close it. Skip personal details on shared devices.</small>
 <div class="actions">${action('download','Save plan (.txt)')}${action('back','Done',true)}</div>${feedback}`);
 $('download').onclick=()=>{
  const text=[title,'My H2 Computing project',desc,'Test: '+test,'Evidence: '+show,'My twist: '+$('change').value,'Try Chapter '+g[4]+': '+site+'ch'+String(g[4]).padStart(2,'0')+'/#'+g[5],'Booths completed: '+([...won].map(n=>games[n][0]).join(', ')||'None yet'),'After testing, explain one decision, one mistake and one improvement. Credit any AI tools and say how you verified their output.',site+(asr?'openhouse/asrjc/':'openhouse/')].join('\n\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download='H2-'+projects[project][0]+'-project.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  hint('Download requested. On a shared computer, take your copy and remove the local file.');
 };
 $('back').onclick=()=>modal.close();
};
const urls={
 "asr": "https://www.asrjc.moe.edu.sg/joining-asrjc/joint-admission-exercise/",
 "ac": "https://www.acjc.moe.edu.sg/student-life/academics/subjects/computing/",
 "dhs": "https://www.dunmanhigh.moe.edu.sg/dhs-experience/senior-high/academic/overview/",
 "hc": "https://www.hci.edu.sg/files/College/special_programme_info_for_2027_jc_1__updated_14_may_2026.pdf#page=5",
 "jp": "https://www.jpjc.moe.edu.sg/jpjc-experience/curriculum/mathematics-and-sciences/computing/curriculum/",
 "ny": "https://www.nanyangjc.moe.edu.sg/life-at-nyjc/academic-programmes/subjects-offered-in-nyjc/",
 "nj": "https://www.nationaljc.moe.edu.sg/curriculum/senior-high/subjects-offered/computing/",
 "ri": "https://www.ri.edu.sg/the-raffles-programme/year-5-6/academic/mathematics/computing/",
 "rv": "https://www.rivervalleyhigh.moe.edu.sg/information/junior-college/2027-jc1-subject-combination/",
 "tj": "https://www.temasekjc.moe.edu.sg/academic/junior-college/curriculum-overview/computing/",
 "vj": "https://www.victoriajc.moe.edu.sg/learn-like-a-victorian/academic-disciplines/",
 "yi": "https://sites.google.com/moe.edu.sg/yijcsubjectinfo/list-of-subjects/list-of-subjects/h2-computing",
 "ej": "https://www.eunoiajc.moe.edu.sg/curriculum/subject-combinations/",
 "cj": "https://www.cjc.moe.edu.sg/admission/subject-combinations/",
 "sa": "https://www.standrewsjc.moe.edu.sg/admissions/subject-combinations/",
 "tm": "https://www.tmjc.moe.edu.sg/our-total-curriculum/instructional-programmes/subject-combinations/",
 "mi": "https://www.millenniainstitute.moe.edu.sg/admission/subject-combination/",
 "sji": "https://www.sji.edu.sg/programmes/academic-programmes/ib-diploma-programme/",
 "acs": "https://www.acsindep.moe.edu.sg/admissions/dsa-year-5/"
};
const campuses=[
 ['asr','ASRJC','Anderson Serangoon Junior College',0],
 ['ac','ACJC','Anglo-Chinese Junior College',0],
 ['dhs','DHS','Dunman High School',0],
 ['hc','HCI','Hwa Chong Institution',0],
 ['jp','JPJC','Jurong Pioneer Junior College',0],
 ['ny','NYJC','Nanyang Junior College',0],
 ['nj','NJC','National Junior College',0],
 ['ri','RI','Raffles Institution',0],
 ['rv','RVHS','River Valley High School',0],
 ['tj','TJC','Temasek Junior College',0],
 ['vj','VJC','Victoria Junior College',0],
 ['yi','YIJC','Yishun Innova Junior College',0],
 ['cj','CJC','Catholic Junior College',1],
 ['ej','EJC','Eunoia Junior College',1],
 ['mi','MI','Millennia Institute',1],
 ['sa','SAJC','St Andrew’s Junior College',1],
 ['tm','TMJC','Tampines Meridian Junior College',1],
 ['acs','ACS(I)','Anglo-Chinese School (Independent)',2],
 ['sji','SJI','St Joseph’s Institution',2]
];
let filter=-1;
const labels=['H2 Computing offered','Not listed','IB Diploma'];
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function schools(){
 const q=clean($('search').value);
 const shown=campuses.filter(([,abbr,name,status])=>(filter===-1||status===filter)&&[abbr,name,name.replace('Junior College','JC')].some(t=>clean(t).includes(q)));
 $('summary').textContent=shown.length?`${shown.length} ${shown.length===1?'school':'schools'} · Select a school for its official information ↗`:'No matches. Try shorter initials or choose All.';
 $('schools').innerHTML=shown.map(([id,abbr,name,status])=>`<a class="school" href="${urls[id]}" ${external}><small class="s${status}">${labels[status]}</small><b>${abbr} ↗</b><span>${name}</span></a>`).join('');
}
$('filters').innerHTML=['All',...labels].map((name,i)=>`<button aria-pressed="${i===0}">${name} · ${i?campuses.filter(c=>c[3]===i-1).length:campuses.length}</button>`).join('');
[...$('filters').children].forEach((b,i)=>b.onclick=()=>{
 filter=i-1;[...$('filters').children].forEach(btn=>btn.setAttribute('aria-pressed',btn===b));schools();
});
$('search').oninput=schools;schools();
