// ASRJC's three-tap guest. The canvas and its animation clock sleep until discovery.
(() => {
  'use strict';
  const dlg = document.querySelector('#guest');
  const canvas = dlg.querySelector('canvas'), ctx = canvas.getContext('2d');
  const play = dlg.querySelector('#dance-play'), music = dlg.querySelector('#dance-music');
  const audio = dlg.querySelector('audio');
  const note = dlg.querySelector('#dance-note'), hint = document.querySelector('#spark-hint');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2*Math.PI, {sin,cos,abs,max,min} = Math;
  const ink = '#130f31', gold = '#ffe068', pink = '#ff6ea9', cyan = '#60fff0';
  const skin = '#ffbc89', white = '#fff8e9', coat = '#16c9bd';
  ctx.scale(2,2);
  ctx.lineJoin = ctx.lineCap = 'round';

  function paint(fill, stroke, size) {
    if (fill) {ctx.fillStyle=fill; ctx.fill()}
    if (stroke) {ctx.strokeStyle=stroke; ctx.lineWidth=size; ctx.stroke()}
  }
  function oval(x,y,w,h,fill,stroke,size=3) {
    ctx.beginPath(); ctx.ellipse(x,y,w,h,0,0,tau); paint(fill,stroke,size);
  }
  function path(points,fill,stroke,size=3) {
    ctx.beginPath(); ctx.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2) ctx.lineTo(points[i],points[i+1]);
    if(fill) ctx.closePath();
    paint(fill,stroke,size);
  }
  function line(points,color,width) {path(points,null,color,width)}
  function shape(data,fill,stroke=ink,size=3) {
    const p=new Path2D(data);
    if(fill){ctx.fillStyle=fill;ctx.fill(p)}
    if(stroke){ctx.lineWidth=size;ctx.strokeStyle=stroke;ctx.stroke(p)}
  }
  function gradient(y,end,top,bottom) {
    const g=ctx.createLinearGradient(0,y,0,end);
    g.addColorStop(0,top); g.addColorStop(1,bottom); return g;
  }
  function star(x,y,r,color) {
    path([x,y-r,x+r*.26,y-r*.24,x+r,y,x+r*.26,y+r*.24,x,y+r,x-r*.26,y+r*.24,x-r,y,x-r*.26,y-r*.24],color);
  }
  function stage(t,b) {
    const pulse=.5+.5*cos(b*tau);
    ctx.fillStyle=gradient(0,290,'#140b3b','#68269c');ctx.fillRect(0,0,600,420);
    for(let i=0;i<49;i++){
      const x=(i*149+42)%600, y=(i*197+7)%243;
      star(x,y,1.6+2*(1+sin(i+t*3)),i%2?'#cda3ff':'#6cdeff');
    }
    for(const s of [-1,1]){
      const x=300+240*s, end=x+s*(-126+94*sin(t*1.9));
      path([x-9,0,x+9,0,end+85,290,end-85,290],gradient(0,290,s>0?'#ff9eea66':'#71eeff77','#ffe8ff03'));
      line([x-24,0,x+24,0],white,8);
      for(let j=0;j<17;j++){
        const X=300+s*(119+j*12), h=13+Math.pow(.5+.5*sin(j*1.8+t*6+s),2)*49+pulse*18;
        for(let k=0;k<h;k+=9) line([X,279-k,X+5,279-k],k>52?pink:'#9476f4',5);
      }
    }
    for(let i=0;i<3;i++){
      oval(300,173,131+i*14,131+i*14,null,['#67f9ff','#9e5cff','#ff7ecd'][i],i===1?6:2);
    }
    ctx.fillStyle=gradient(285,420,'#151040','#49227e'); ctx.fillRect(0,285,600,135);
    for(let i=-12;i<=12;i++)line([300+i*25,285,300+i*93,420],'#7946c9',1.3);
    for(let i=0;i<7;i++)line([0,285+4*i*i,600,285+4*i*i],'#9862ed',1.1);
    line([0,285,600,285],pink,3);
    oval(300,363,215,35,'#100c2b',ink,5);
    oval(300,356,214,35,'#402782',cyan,3);
    oval(300,356,200,29,'#6338a2','#ae7be4',1.6);
    for (const s of [-1,1]) {
      ctx.save(); ctx.translate(300+s*247,265);ctx.rotate(s*.095);
      ctx.beginPath();ctx.roundRect(-39,-68,78,129,10);paint('#252054',ink,5);
      for(const Y of [-39,21]){
        const r=Y<0?17:30;
        oval(0,Y,r,r,ink,'#544983',3);
        oval(0,Y,r*(.65+pulse*.16),r*(.65+pulse*.16),'#332957',s>0?pink:cyan,2);
        oval(0,Y,r*.38,r*.38,ink,'#65519e',2);
      }
      ctx.restore();
    }
    ctx.font='32px Lilita, sans-serif';ctx.textAlign='center';
    for (const s of [-1,1]){
      ctx.save();ctx.translate(300+s*211,122+8*sin(t*3+s));ctx.rotate(.15*s);
      ctx.fillStyle=s<0?cyan:gold;ctx.fillText(s<0?'</>':'{ }',0,0);ctx.restore();
    }
  }

  // Draw the head in its own coordinates so it can nod independently of the shoulders.
  function head(turn,blink,wink) {
    oval(0,-7,59,54,'#27213e',ink,4);
    for (const s of [-1,1]){
      oval(54*s,13,11,13,skin,ink,4);
      oval(55*s,14,5,6,'#e98b68');
    }
    shape('M-52 -17 Q-49 -51 0 -50 Q51 -47 53 -18 L52 17 Q49 53 0 55 Q-47 53 -51 18Z',gradient(-30,54,'#ffdbaf','#ffaa78'),ink,4);
    ctx.save();ctx.translate(7*turn,0);
    for (const s of [-1,1]) {
      ctx.save();ctx.translate(s*24,0);
      oval(s*9,25,10,4,'#ff8f77');
      ctx.rotate(-s*.10);
      line([-10,-15,0,-18,10,-16],ink,5);
      ctx.rotate(s*.10);
      ctx.beginPath();ctx.roundRect(-20,-8,40,30,11);paint('#fff6db80',ink,4);
      line([-14,-3,-6,-3],white,2);
      if(blink || (wink && s>0))shape('M-7 9 Q0 0 7 9',null,ink,3.5);
      else {oval(0,7,6,9,ink);oval(-2,4,2.4,2.4,white)}
      ctx.restore();
    }
    line([-4,1,4,1],ink,4);
    shape('M-4 18 Q1 23 5 17',null,'#da7554',2.6);
    shape('M-16 29 Q0 33 16 27 Q13 44 1 44 Q-12 44 -16 29Z','#67223e',ink,2.5);
    shape('M-11 31 Q0 34 12 30 Q1 39 -11 31Z',white,null);
    oval(1,40,6,2.3,pink);
    ctx.restore();
    shape('M-54 7 Q-69 -30 -47 -47 L-55 -56 Q-42 -55 -28 -56 Q-12 -76 29 -68 L21 -59 Q67 -59 54 4 L44 -8 L37 -35 Q8 -16 -34 -25 L-43 -18 L-47 2Z','#28233e',ink,4);
    shape('M-45 -43 Q-25 -65 12 -63 Q-3 -53 -18 -51 Q8 -52 27 -54 Q-4 -33 -45 -43Z','#494767',null);
    line([-48,-27,-51,-18,-49,-11],'#b4afc7',4);
    line([48,-28,50,-16],'#b4afc7',4);
  }
  function leg(s,hx,hy,fx,fy,kick) {
    const kx=(hx+fx)/2+s*(6+kick*17), ky=(hy+fy)/2-5;
    const pts=[hx,hy,kx,ky,fx,fy-7];
    line(pts,ink,34); line(pts,'#30305b',26);
    line([hx+s*9,hy,kx+s*9,ky,fx+s*9,fy-12],'#615e96',3);
    ctx.save();ctx.translate(fx,fy);ctx.scale(s,1);ctx.rotate(-.45*kick);
    shape('M-14 -14 L10 -14 L17 -7 Q34 -7 34 7 L-14 7Z','#ff7847',ink,4);
    shape('M-15 2 H34 V8 Q32 11 28 11 H-15Z',white,ink,3);
    line([8,-8,4,-4],white,3);line([15,-6,11,-2],white,3);ctx.restore();
  }
  function arm(s,ex,ey,x,y,point) {
    const v=[s*34,8,ex,ey,x,y];
    line(v,ink,31);line(v,'#109893',24);line([s*34,4,ex,ey-4,x,y-4],coat,15);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-ey,x-ex));
    line([-9,-10,-9,10],gold,5);
    if(point){line([6,0,27,-2],ink,14);line([6,0,27,-2],skin,8)}
    oval(6,0,14,13,skin,ink,3);
    oval(3,-9,7,5,skin,ink,2.6);
    ctx.restore();
  }
  function jacket() {
    shape('M-39 2 Q-15 -12 36 0 L39 67 Q11 76 -39 67Z',ink,ink,4);
    for(const s of [-1,1]){
      ctx.save();ctx.scale(s,1);
      shape('M13 -4 L34 0 Q44 8 39 31 L42 67 L22 70Z',coat,ink,3);
      shape('M23 1 L35 3 L28 17Z',gold,ink,2);
      line([26,61,39,59],'#008989',5);
      ctx.restore();
    }
    line([-8,23,-15,29,-8,35],white,3);line([8,23,15,29,8,35],white,3);line([3,20,-3,38],gold,3);
  }

  const length=16.6;
  function draw(t) {
    const b=min(t*2,32), phase=b*Math.PI, groove=sin(phase)*min(1,(32-b)*2);
    const ending=b>=32, part=Math.floor(b/8);
    const cross=part===1, wave=part===2;
    const lift=ending?0:Math.pow(max(0,sin((b-29.5)*Math.PI/2)),2)*(b>29.5?28:0);
    const bounce=ending?0:6*cos(phase*2);
    const x=300+(ending?0:groove*(wave?39:24)), y=186+bounce-lift;
    const lean=ending?-.16:.11*groove;
    stage(t,b);
    oval(x,356,86-lift,10,'#211546b0');
    for(const s of [-1,1]) {
      const kick=ending?0:max(0,s*groove);
      const stride=cross?-54:wave?31:24;
      leg(s,x+18*s-lean*65,y+64,300+s*(40+stride*kick)+groove*12,348-kick*(cross?27:17)-lift,kick);
    }
    ctx.save();ctx.translate(x,y);ctx.rotate(lean);
    for(const s of [-1,1]) {
      const a=sin(phase+s*.65), high=(1+s*groove)/2;
      const poses=[
        [s*68,41-56*high,s*(45+63*high),62-126*high,high>.66],
        [64*s,31+a*12,s*(35+38*a),8+26*a,false],
        [s*71+groove*13,-13+13*a,s*89+groove*32,-55+18*a,true],
        [67*s,-14+24*a,109*s,32-97*high,true],
        [70*s,-16,111*s,s>0?-64:12,true]
      ];
      const pose=poses[part], next=poses[min(4,part+1)];
      const mix=max(0,(b%8-7.5)*2);
      const joint=i=>pose[i]+(next[i]-pose[i])*mix;
      arm(s,joint(0),joint(1),joint(2),joint(3),pose[4]);
    }
    jacket();
    ctx.translate(0,-56);ctx.rotate(-lean*1.6+.036*sin(phase*2));
    head(groove,t%3.45>3.33,ending);
    ctx.restore();
    if(ending || (b>7.5 && b%8<1.25)){
      for(let i=0;i<44;i++) {
        const age=ending ? .5+2*max(0,t-16):b%8;
        ctx.save();ctx.translate((71*i+sin(i+t*3)*12+21)%600,(101*i+age*115)%450-20);
        ctx.rotate(i+t*4);ctx.fillStyle=[gold,pink,cyan,white][i%4];ctx.fillRect(-3,-6,6,12);ctx.restore();
      }
    }
    const names=['STEP & POINT','CROSS STEP','DOUBLE WAVE','FREESTYLE'];
    ctx.beginPath();ctx.roundRect(164,383,272,34,17);paint(ink,ending?gold:cyan,1.8);
    ctx.beginPath();ctx.roundRect(244,5,112,22,11);paint(ink);
    ctx.fillStyle=ending?gold:white;ctx.font='23px Lilita, sans-serif';
    ctx.fillText(ending?'BOSS LEVEL UNLOCKED!':names[part],300,407);
    for(let i=0;i<8;i++)oval(258+i*12,16,3.3,3.3,ending||i<=b%8?gold:'#705c9c');
  }

  // 120 bpm, public-domain performance by Pracchia-78, final strain at 2:10.
  // https://commons.wikimedia.org/wiki/File:Scott_Joplin_-_Maple_Leaf_Rag.ogg
  const credit=note.textContent;
  let frame=0, time=0, taps=0, run=0, silentStart=null, lastAdvance=0;
  function pause() {
    run++;
    cancelAnimationFrame(frame);frame=0;
    audio.pause();
    play.textContent=time>=length?'Done':'Play';
  }
  function withoutAudio(id) {
    if(id!==run || !frame || silentStart!==null)return;
    silentStart=performance.now()-time*1000;
    audio.pause();
    note.textContent='Music unavailable. Replay to try again.';
  }
  function tick(now) {
    // Use the media clock even while muted, keeping the footwork on the beat.
    if(silentStart!==null)time=min(length,max(0,(now-silentStart)/1000));
    else if(audio.ended)time=length;
    else if(!audio.seeking && audio.currentTime>time) {
      time=min(length,audio.currentTime);
      lastAdvance=now;
    } else if(now-lastAdvance>4000)withoutAudio(run);
    draw(time);
    if(time>=length)pause();
    else frame=requestAnimationFrame(tick);
  }
  function resume(reset=false) {
    pause();
    if(reset || time>=length) time=0;
    const id=run;
    silentStart=null;
    lastAdvance=performance.now();
    note.textContent=credit;
    play.textContent='Pause';
    draw(time);
    frame=requestAnimationFrame(tick);
    try {
      if(audio.error)audio.load();
      if(reset || time===0 || Math.abs(audio.currentTime-time)>.2)audio.currentTime=time;
      // Keep play() in the tap handler so mobile browsers see the user gesture.
      audio.play().catch(()=>withoutAudio(id));
    } catch {withoutAudio(id)}
  }
  function reveal() {
    if(dlg.open)return;
    dlg.showModal();dlg.scrollTop=0;
    time=0;note.textContent=credit;
    if(motion.matches) {draw(length);pause()}
    else resume();
  }
  document.querySelectorAll('#teachers .spark').forEach(trigger=>{
    trigger.onclick=()=>{
      if(!taps && audio.preload==='none') {
        audio.preload='auto';
        audio.load();
      }
      taps=(taps+1)%3;
      hint.textContent=['','Two more taps on the golden rays…','One more tap…'][taps];
      if(!taps)reveal();
    };
  });
  play.onclick=()=>time>=length?dlg.close():frame?pause():resume();
  dlg.querySelector('#dance-replay').onclick=()=>resume(true);
  dlg.querySelector('#guest-close').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg)return;
    const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dlg.close();
  });
  dlg.onclose=()=>{pause();time=0;audio.currentTime=0};
  document.addEventListener('visibilitychange',()=>{if(document.hidden && dlg.open)pause()});
  motion.addEventListener('change',()=>{if(motion.matches && dlg.open)pause()});
  music.onclick=()=>{
    audio.muted=!audio.muted;
    music.textContent=audio.muted?'Unmute':'Mute';
  };
})();
