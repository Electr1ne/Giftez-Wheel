from pathlib import Path
p=Path('/mnt/data/arena_v3_work/arena.html')
s=p.read_text()
# palette
s=s.replace('const sectorPalette=["#ef4444","#dc2626","#f87171","#b91c1c","#e11d48","#fb7185","#be123c","#f43f5e","#c2410c","#ea580c","#9f1239","#7f1d1d"];',
'''const sectorPalette=["#2563eb","#06b6d4","#16a34a","#84cc16","#eab308","#f97316","#ef4444","#db2777","#a855f7","#6366f1","#0d9488","#d97706","#64748b","#7c3aed","#0891b2","#65a30d"];''')
start=s.index(' function makeRoute(target,roundId){')
end=s.index('  function pointInPolygon', start)
new=''' function makeRoute(target,roundId){
  // Одна детерминированная траектория на раунд. До самого конца шайба
  // продолжает естественно рикошетить; финишная коррекция распределена по
  // последним 20% времени и имеет нулевую скорость в конечной точке.
  const seedBase=(Math.abs(Number(roundId)||1)*7919+0x9e3779b9)>>>0;
  let seed=seedBase;
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const duration=10,fps=60,steps=duration*fps,dt=1/fps,min=38,max=682;
  let x=360,y=360,angle=rand()*Math.PI*2,turnRate=0,targetTurn=0,nextTurn=.25+rand()*.45;
  let vx=Math.cos(angle),vy=Math.sin(angle);
  const raw=[{x,y}];
  for(let i=1;i<=steps;i++){
   const time=(i-1)*dt,progress=time/duration;
   if(time>=nextTurn){targetTurn=(rand()-.5)*3.0;nextTurn=time+.35+rand()*.65;}
   turnRate+=Math.max(-2.8*dt,Math.min(2.8*dt,targetTurn-turnRate));
   angle+=turnRate*dt;
   vx=Math.cos(angle);vy=Math.sin(angle);
   const speed=7500*Math.pow(Math.max(0,1-progress),2.4);
   let dx=vx*speed*dt,dy=vy*speed*dt;
   // Несколько малых шагов гарантируют точные отражения даже на высокой скорости.
   const sub=12,sx=dx/sub,sy=dy/sub;
   for(let j=0;j<sub;j++){
    x+=sx;y+=sy;
    if(x<min){x=min+(min-x);vx=Math.abs(vx);angle=Math.atan2(vy,vx);turnRate*=-.72;}
    else if(x>max){x=max-(x-max);vx=-Math.abs(vx);angle=Math.atan2(vy,vx);turnRate*=-.72;}
    if(y<min){y=min+(min-y);vy=Math.abs(vy);angle=Math.atan2(vy,vx);turnRate*=-.72;}
    else if(y>max){y=max-(y-max);vy=-Math.abs(vy);angle=Math.atan2(vy,vx);turnRate*=-.72;}
   }
   angle=Math.atan2(vy,vx);
   raw.push({x,y});
  }
  const rawEnd=raw[raw.length-1],blendStart=.80;
  const points=raw.map((pt,i)=>{
   const t=i/steps;
   if(t<=blendStart)return {x:pt.x,y:pt.y};
   const u=(t-blendStart)/(1-blendStart);
   const smooth=u*u*u*(u*(u*6-15)+10); // quintic smoothstep: мягкий вход и нулевая скорость на финише
   const keep=1-smooth;
   return {x:target.x+(pt.x-rawEnd.x)*keep,y:target.y+(pt.y-rawEnd.y)*keep};
  });
  points[0]={x:360,y:360};
  points[points.length-1]={x:target.x,y:target.y};
  return {points,duration,to:target};
 }
 function routePosition(route,elapsed){
  const t=Math.max(0,Math.min(route.duration,elapsed));
  const idx=t/route.duration*(route.points.length-1);
  const i=Math.min(route.points.length-2,Math.floor(idx)),u=idx-i;
  const a=route.points[i],b=route.points[i+1];
  return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u};
 }
'''
s=s[:start]+new+s[end:]
# remove duplicate crossing toggle
s=s.replace('   if(cross)inside=!inside;\n   if(cross)inside=!inside;','   if(cross)inside=!inside;')
# change avatar placement: use ray at 165px and bigger avatar; remove chance draw
s=s.replace('const ax=cx+dx/len*138,ay=cy+dy/len*138;\n    ctx.beginPath();ctx.arc(ax,ay,53,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();\n    ctx.lineWidth=isMe?6:4;ctx.strokeStyle="rgba(255,255,255,.9)";ctx.stroke();',
'''const ax=cx+dx/len*164,ay=cy+dy/len*164;
    ctx.beginPath();ctx.arc(ax,ay,61,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();
    ctx.lineWidth=isMe?7:5;ctx.strokeStyle="rgba(255,255,255,.96)";ctx.stroke();''')
s=s.replace('ctx.arc(ax,ay,48,0,Math.PI*2);ctx.clip();ctx.drawImage(avatarImg,ax-48,ay-48,96,96);', 'ctx.arc(ax,ay,55,0,Math.PI*2);ctx.clip();ctx.drawImage(avatarImg,ax-55,ay-55,110,110);')
s=s.replace('ctx.font="900 29px system-ui";', 'ctx.font="950 34px system-ui";')
s=s.replace('ctx.beginPath();ctx.roundRect(ax-39,ay+55,78,35,12);ctx.fill();ctx.stroke();\n     ctx.fillStyle="#fff";ctx.font="1000 22px system-ui";', 'ctx.beginPath();ctx.roundRect(ax-48,ay+62,96,42,14);ctx.fill();ctx.stroke();\n     ctx.fillStyle="#fff";ctx.font="1000 27px system-ui";')
# Remove chance label in canvas
import re
s=re.sub(r'\n    if\(fraction>\.12\)\{ctx\.fillStyle="#fff";ctx\.font="900 18px system-ui";ctx\.textAlign="center";ctx\.shadowColor="#000";ctx\.shadowBlur=5;ctx\.fillText\(Math\.round\(p\.chance\)\+"%",cx\+dx/len\*82,cy\+dy/len\*82\);ctx\.shadowBlur=0\}', '', s)
# larger player list avatar and columns; remove chance subtext
s=s.replace('.arena-player{display:grid;grid-template-columns:34px minmax(0,1fr) auto;', '.arena-player{display:grid;grid-template-columns:58px minmax(0,1fr) auto;')
s=s.replace('.arena-avatar{width:48px;height:48px;flex:0 0 48px;', '.arena-avatar{width:56px;height:56px;flex:0 0 56px;')
s=s.replace('.arena-player-name{font-size:12px;', '.arena-player-name{font-size:14px;')
s=s.replace('.arena-player-right small{display:block;color:#7dd3fc;font-size:11px;margin-top:2px}', '.arena-player-right small{display:none}')
s=s.replace('${p.amount} ★<small>${p.chance.toFixed(2)}% шанс</small>', '${p.amount} ★')
# ensure input is easy to type on desktop/mobile
s=s.replace('type="text" inputmode="numeric" pattern="[0-9]*" maxlength="9" autocomplete="off" value="1"', 'type="text" inputmode="decimal" pattern="[0-9]*" maxlength="9" autocomplete="off" autocapitalize="off" spellcheck="false" tabindex="0" value="1"')
s=s.replace('.arena-inputrow input{flex:1;min-width:0;height:44px;', '.arena-inputrow input{flex:1;min-width:0;position:relative;z-index:5;pointer-events:auto;user-select:text;-webkit-user-select:text;cursor:text;height:44px;')
# input listeners with desktop-friendly key handling
old=''' $("arenaAmount").addEventListener("input",()=>{
  const field=$("arenaAmount");
  const clean=field.value.replace(/\\D/g,"").slice(0,9);
  if(field.value!==clean)field.value=clean;
 });'''
new=''' const amountField=$("arenaAmount");
 amountField.readOnly=false;
 amountField.addEventListener("pointerdown",e=>e.stopPropagation());
 amountField.addEventListener("click",e=>e.stopPropagation());
 amountField.addEventListener("input",()=>{
  const field=amountField,clean=field.value.replace(/[^0-9]/g,"").slice(0,9);
  if(field.value!==clean){const pos=field.selectionStart;field.value=clean;try{field.setSelectionRange(pos,pos)}catch(_){}}
 });
 amountField.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||["Backspace","Delete","ArrowLeft","ArrowRight","Home","End","Tab","Enter"].includes(e.key))return;
  if(!/^[0-9]$/.test(e.key))e.preventDefault();
 });'''
if old not in s: print('input old block not found')
else: s=s.replace(old,new)
# Replace puck animation handling with timestamp based on server-provided roll_started_at for rolling and result
s=s.replace('''   if(latest.status==="rolling"&&!puck.stopped&&puck.route){
    const duration=puck.route?.duration||10;
    const serverNow=Date.now()/1000-(Number(latest.clientServerOffset)||0);
    const startAt=Number(latest.rollStartedAt)||((Number(latest.ends_at)||serverNow+duration)-duration);
    const elapsed=Math.max(0,Math.min(duration,serverNow-startAt));
    const pos=routePosition(puck.route,elapsed);
    puck.x=pos.x;puck.y=pos.y;
    if(elapsed>=duration){
     const finalPos=routePosition(puck.route,duration);
     puck.x=finalPos.x;puck.y=finalPos.y;puck.stopped=true;
    }
   }else if(latest.status==="result"&&puck.route){
    // Polling can first observe the round after it has ended; always snap to
    // the deterministic final point so the puck and highlighted winner agree.
    const finalPos=routePosition(puck.route,puck.route.duration||10);
    puck.x=finalPos.x;puck.y=finalPos.y;puck.stopped=true;
   }''', '''   if((latest.status==="rolling"||latest.status==="result")&&!puck.stopped&&puck.route){
    const duration=puck.route.duration||10;
    const serverNow=Date.now()/1000-(Number(latest.clientServerOffset)||0);
    const startAt=Number(latest.rollStartedAt)||((Number(latest.ends_at)||serverNow+duration)-duration);
    const elapsed=Math.max(0,Math.min(duration,serverNow-startAt));
    const pos=routePosition(puck.route,elapsed);
    puck.x=pos.x;puck.y=pos.y;
    if(elapsed>=duration){puck.x=puck.route.to.x;puck.y=puck.route.to.y;puck.stopped=true;}
   }''')
# when creating route on result don't instantly snap
s=s.replace('''    if(latest.status==="result"){
     const finalPos=routePosition(puck.route,10);
     puck.x=finalPos.x;puck.y=finalPos.y;puck.stopped=true;
    }''','')
# improve polling timestamp setup
s=s.replace('''   if(next.status==="rolling")next.rollStartedAt=Number(next.ends_at)-10;
   latest=next;render();''','''   if(next.status==="rolling")next.rollStartedAt=Number(next.roll_started_at)||Number(next.ends_at)-10;
   else if(next.status==="result")next.rollStartedAt=Number(next.roll_started_at)||Number(next.ends_at)-12.5;
   latest=next;render();''')
# avoid clearing amount after bet; select existing amount for easy editing and preserve on failure
s=s.replace('''try{await request("/api/arena/bet",{amount});$("arenaAmount").value="1";await refresh();toast("Ставка принята")}''','''try{await request("/api/arena/bet",{amount});await refresh();toast("Ставка принята")}''')
# cache bump
s=s.replace('20261210-arena-physics-v8','20261210-arena-physics-v9')
s=s.replace('20261210-arena-physics-v7','20261210-arena-physics-v9')
p.write_text(s)

# Home behavior: explicitly restore original live arena card; hidden state only uses generic soon card.
p=Path('/mnt/data/arena_v3_work/index.html'); s=p.read_text()
s=s.replace('20261210-arena-v8','20261210-arena-v9')
# ensure visible branch has exact original live content and clear soon class/style
s=s.replace('''            title.textContent = "Арена";
            description.textContent = "Против игроков";
            pill.textContent = "Открыть";
            icon.textContent = "🏒";''','''            title.textContent = "Арена";
            description.textContent = "Хоккейная рулетка · против игроков";
            pill.textContent = "Играть";
            icon.textContent = "🏒";''')
s=s.replace('''            card.classList.remove("is-coming-soon");''','''            card.classList.remove("is-coming-soon");
            card.style.opacity = "";
            card.style.filter = "";''')
s=s.replace('''            card.classList.add("is-coming-soon");''','''            card.classList.add("is-coming-soon");
            card.style.opacity = "1";
            card.style.filter = "none";''')
p.write_text(s)

# Server API: expose stable original roll start timestamp even if client first polls during result.
p=Path('/mnt/data/arena_v3_work/api_routes.py'); s=p.read_text()
old='''                "ends_at": float(row["ends_at"] or 0), "server_time": time.time(),
                "pot": pot, "players": players, "winner_uid": row["winner_uid"],'''
new='''                "ends_at": float(row["ends_at"] or 0), "server_time": time.time(),
                "roll_started_at": (float(row["ends_at"] or 0) - (10 if row["status"] == "rolling" else 12.5)) if row["status"] in ("rolling", "result") else 0,
                "pot": pot, "players": players, "winner_uid": row["winner_uid"],'''
if old not in s: print('api block not found')
else: s=s.replace(old,new)
p.write_text(s)
