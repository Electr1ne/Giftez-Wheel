
(() => {
 const tg=window.Telegram?.WebApp;
 if(tg) tg.ready();
 let initData=tg?.initData||"";
 let latest=null, busy=false, puck={x:360,y:360,last:0,activeRound:null,route:null,stopped:false};
 const canvas=document.getElementById("arenaCanvas"),ctx=canvas.getContext("2d");
 const colors=["#38bdf8","#34d399","#fb7185","#fbbf24","#a78bfa","#22d3ee","#f97316","#e879f9","#84cc16","#60a5fa","#f472b6","#2dd4bf"];
 const avatarImages=new Map();
 const $=id=>document.getElementById(id);
 function getAvatar(url){
  if(!url)return null;
  if(!avatarImages.has(url)){
   const img=new Image();
   avatarImages.set(url,img);
   img.onload=()=>draw();
   img.onerror=()=>avatarImages.set(url,null);
   img.src=apiUrl(url);
  }
  return avatarImages.get(url);
 }
 const helpModal=$("arenaHelpModal");
 function closeHelp(){helpModal.classList.remove("is-open");helpModal.setAttribute("aria-hidden","true")}
 $("arenaHelpOpen").addEventListener("click",()=>{helpModal.classList.add("is-open");helpModal.setAttribute("aria-hidden","false");$("arenaHelpClose").focus()});
 $("arenaHelpClose").addEventListener("click",closeHelp);
 helpModal.addEventListener("click",e=>{if(e.target===helpModal)closeHelp()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeHelp()});
 // Цвет закреплён за игроком на весь раунд: зависит только от round_id и user_id.
 const sectorPalette=["#2563eb","#06b6d4","#16a34a","#84cc16","#eab308","#f97316","#ef4444","#db2777","#a855f7","#6366f1","#0d9488","#d97706","#64748b","#7c3aed","#0891b2","#65a30d"];
 function colorFor(id){
  const seed=`${latest?.round_id||0}:${id}`;let h=2166136261;
  for(let i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619)}
  return sectorPalette[(h>>>0)%sectorPalette.length];
 }
 function winnerTarget(players,total,rotation,roundId){
  const winner=players.find(p=>String(p.user_id)===String(latest?.winner_uid));
  if(!winner||!total)return {x:360,y:360,nearEdge:false};
  const perimeter=[[360,12],[708,12],[708,360],[708,708],[360,708],[12,708],[12,360],[12,12]];
  let before=0;
  for(const p of players){if(String(p.user_id)===String(winner.user_id))break;before+=Number(p.amount||0)}
  const fraction=Number(winner.amount||0)/total;
  // Иногда выбираем точку рядом с границей сектора — шайба может «байтить»,
  // но конечная координата всегда остаётся внутри сектора победителя.
  let seed=(Math.abs(Number(roundId)||1)*2654435761)>>>0;
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const nearEdge=rand()<.24;
  const edgePart=nearEdge?(rand()<.5?.055:.945):(.38+rand()*.24);
  const t=(before/total+fraction*edgePart)*perimeter.length+rotation;
  const k=((t%perimeter.length)+perimeter.length)%perimeter.length;
  const i=Math.floor(k),f=k-i,A=perimeter[i],B=perimeter[(i+1)%perimeter.length];
  const edgeX=A[0]+(B[0]-A[0])*f,edgeY=A[1]+(B[1]-A[1])*f;
  const radius=nearEdge ? 0.79 : 0.66;
  return {x:360+(edgeX-360)*radius,y:360+(edgeY-360)*radius,nearEdge};
 }
 function makeRoute(target,roundId){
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
  function pointInPolygon(x,y,poly){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const a=poly[i],b=poly[j],cross=((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]);
   if(cross)inside=!inside;
  }
  return inside;
 }
 function fold(v,min,max){const span=max-min,period=span*2;let n=((v-min)%period+period)%period;return n<=span?min+n:max-(n-span)}
 function initials(name){return (name||"Игрок").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}
 function draw(){
  const W=720,H=720,cx=360,cy=360,edge=12;
  ctx.clearRect(0,0,W,H);ctx.save();
  ctx.beginPath();ctx.rect(5,5,710,710);ctx.clip();
  const bg=ctx.createLinearGradient(0,0,720,720);bg.addColorStop(0,"#153d68");bg.addColorStop(1,"#08182e");ctx.fillStyle=bg;ctx.fillRect(0,0,720,720);
  const players=latest?.players||[], total=players.reduce((n,p)=>n+Number(p.amount||0),0), sectorShapes=[];
  const rotation=((Number(latest?.round_id||0)*.61803398875)%1)*4;
  // Square arena split into diagonal triangular/trapezoid sectors. Every sector reaches the outer square edge.
  const perimeter=[[360,12],[708,12],[708,360],[708,708],[360,708],[12,708],[12,360],[12,12]];
  if(players.length){
   let cursor=0;
   players.forEach((p,index)=>{
    const fraction=total?Number(p.amount)/total:1/players.length;
    const a=cursor, b=cursor+fraction*perimeter.length;cursor=b;
    const pointAt=t=>{
     const k=((t+rotation)%perimeter.length+perimeter.length)%perimeter.length;
     const i=Math.floor(k),f=k-i,A=perimeter[i],B=perimeter[(i+1)%perimeter.length];
     return [A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];
    };
    const poly=[[cx,cy]];
    for(let t=a;t<=b+.0001;t+=.08)poly.push(pointAt(t));
    poly.push(pointAt(b));
    const col=colorFor(p.user_id),isMe=String(p.user_id)===String(latest.my_uid);
    sectorShapes.push({player:p,poly,color:col});
    ctx.beginPath();ctx.moveTo(poly[0][0],poly[0][1]);poly.slice(1).forEach(v=>ctx.lineTo(v[0],v[1]));ctx.closePath();
    ctx.fillStyle=col;ctx.globalAlpha=.42;ctx.fill();ctx.globalAlpha=1;
    
    const mid=(a+b)/2, pos=pointAt(mid), dx=pos[0]-cx,dy=pos[1]-cy,len=Math.hypot(dx,dy)||1;
    const ax=cx+dx/len*164,ay=cy+dy/len*164;
    ctx.beginPath();ctx.arc(ax,ay,61,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();
    ctx.lineWidth=isMe?7:5;ctx.strokeStyle="rgba(255,255,255,.96)";ctx.stroke();
    const avatarImg=getAvatar(p.avatar);
    if(avatarImg?.complete&&avatarImg.naturalWidth){
     ctx.save();ctx.beginPath();ctx.arc(ax,ay,55,0,Math.PI*2);ctx.clip();ctx.drawImage(avatarImg,ax-55,ay-55,110,110);ctx.restore();
    }else{
     ctx.fillStyle="#071426";ctx.font="950 34px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(initials(p.name),ax,ay);
    }
    if(isMe){
     ctx.fillStyle="#071426";ctx.strokeStyle="#fff";ctx.lineWidth=1.5;
     ctx.beginPath();ctx.roundRect(ax-48,ay+62,96,42,14);ctx.fill();ctx.stroke();
     ctx.fillStyle="#fff";ctx.font="1000 27px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("ВЫ",ax,ay+72);
    }
   });
   // Разделители рисуются только если реально есть несколько участников.
   if(players.length>1){
    let boundary=0;
    for(let i=0;i<players.length;i++){
     boundary+=total?Number(players[i].amount||0)/total*perimeter.length:perimeter.length/players.length;
     const k=((boundary+rotation)%perimeter.length+perimeter.length)%perimeter.length,ix=Math.floor(k),f=k-ix,A=perimeter[ix],B=perimeter[(ix+1)%perimeter.length];
     const x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f;
     ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y);ctx.strokeStyle="rgba(255,255,255,.72)";ctx.lineWidth=3;ctx.stroke();
    }
   }
  }else{
   ctx.fillStyle="rgba(255,255,255,.75)";ctx.font="900 28px system-ui";ctx.textAlign="center";ctx.fillText("ЖДЁМ ИГРОКОВ",cx,cy);
  }
  // Подсветка вычисляется по фактическим координатам шайбы, не по победителю.
  if(latest?.status==="rolling"||latest?.status==="result"){
   if(puck.activeRound!==latest.round_id){
    puck.activeRound=latest.round_id;
    puck.x=360;puck.y=360;puck.stopped=false;
    // Все клиенты используют один маршрут, сохранённый сервером.
    // Ранее локальная траектория не совпадала с серверной и шайба прыгала.
    const serverPoints=Array.isArray(latest.roll_route)?latest.roll_route:[];
    const validPoints=serverPoints.filter(pt=>Number.isFinite(Number(pt?.x))&&Number.isFinite(Number(pt?.y)));
    puck.route=validPoints.length>=2
     ? {points:validPoints.map(pt=>({x:Number(pt.x),y:Number(pt.y)})),duration:10,to:{x:Number(validPoints[validPoints.length-1].x),y:Number(validPoints[validPoints.length-1].y)}}
     : null;
   }
   if((latest.status==="rolling"||latest.status==="result")&&!puck.stopped&&puck.route){
    const duration=puck.route.duration||10;
    const serverNow=Date.now()/1000-(Number(latest.clientServerOffset)||0);
    const startAt=Number(latest.rollStartedAt)||((Number(latest.ends_at)||serverNow+duration)-duration);
    const elapsed=Math.max(0,Math.min(duration,serverNow-startAt));
    const pos=routePosition(puck.route,elapsed);
    puck.x=pos.x;puck.y=pos.y;
    if(elapsed>=duration){puck.x=puck.route.to.x;puck.y=puck.route.to.y;puck.stopped=true;}
   }
   ctx.beginPath();ctx.arc(puck.x,puck.y,22,0,Math.PI*2);ctx.fillStyle="#f8fafc";ctx.shadowColor="#020617";ctx.shadowBlur=16;ctx.fill();ctx.shadowBlur=0;
   ctx.beginPath();ctx.arc(puck.x,puck.y,16,0,Math.PI*2);ctx.fillStyle="#111827";ctx.fill();
   ctx.fillStyle="#fff";ctx.font="900 10px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("●",puck.x,puck.y);
   if(latest.status==="rolling"){
    const occupied=sectorShapes.find(s=>pointInPolygon(puck.x,puck.y,s.poly));
    if(occupied){
     ctx.save();ctx.beginPath();ctx.moveTo(occupied.poly[0][0],occupied.poly[0][1]);occupied.poly.slice(1).forEach(v=>ctx.lineTo(v[0],v[1]));ctx.closePath();
     ctx.strokeStyle="#fff";ctx.lineWidth=8;ctx.shadowColor=occupied.color;ctx.shadowBlur=28;ctx.globalAlpha=.98;ctx.stroke();
     ctx.strokeStyle=occupied.color;ctx.lineWidth=15;ctx.shadowBlur=34;ctx.globalAlpha=.52;ctx.stroke();ctx.restore();
    }
   }else if(latest.status==="result"){
    const winnerSector=sectorShapes.find(s=>String(s.player.user_id)===String(latest.winner_uid));
    if(winnerSector){
     ctx.save();ctx.beginPath();ctx.moveTo(winnerSector.poly[0][0],winnerSector.poly[0][1]);winnerSector.poly.slice(1).forEach(v=>ctx.lineTo(v[0],v[1]));ctx.closePath();
     ctx.strokeStyle="#fff4b0";ctx.lineWidth=12;ctx.shadowColor="#fbbf24";ctx.shadowBlur=42;ctx.globalAlpha=1;ctx.stroke();
     ctx.strokeStyle="#facc15";ctx.lineWidth=7;ctx.shadowBlur=30;ctx.stroke();ctx.restore();
    }
   }
  }else{puck.last=0;puck.activeRound=null;puck.route=null;puck.stopped=false}
  if(latest?.status==="locked"){
   const left=Math.max(0,Math.ceil(latest.ends_at-latest.server_time));
   ctx.fillStyle="rgba(2,6,23,.82)";ctx.beginPath();ctx.roundRect(284,284,152,152,22);ctx.fill();
   ctx.lineWidth=8;ctx.strokeStyle="#fb7185";ctx.strokeRect(284,284,152,152);
   ctx.fillStyle="#fff";ctx.font="900 78px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(String(left),cx,cy);
  }
  ctx.restore();
 }
 function render(){
  if(!latest)return;
  const st=latest.status;
  const serverNow=Date.now()/1000-(Number(latest.clientServerOffset)||0);
  const left=Math.max(0,Math.ceil(Number(latest.ends_at||0)-serverNow));
  const labels={waiting:"Ожидание игроков",open:"Приём ставок · "+left+"с",locked:"Ставки закрыты · "+left+"с",rolling:"Шайба в игре",result:"Победитель определён"};
  $("arenaStatus").textContent=labels[st]||"Арена";
  $("arenaPot").textContent=latest.pot+" ★";$("arenaBalance").textContent=latest.balance+" ★";
  $("arenaMyBet").textContent=latest.my_bet?`Твоя ставка: ${latest.my_bet} ★`:"Пока не участвуешь";
  const canBet=(st==="waiting"||st==="open") && !busy;
  $("arenaBetBtn").disabled=!canBet;
  $("arenaBetBtn").textContent=latest.my_bet?"Поставить ещё":"Поставить";
  $("arenaHint").textContent=st==="waiting"?"Если за 5 минут не найдётся второй игрок, присоединится бот GiftezUP со случайной ставкой.":st==="open"?`Можно входить и повышать ставку ещё ${left} сек.`:"Раунд уже запущен. Наблюдай за игрой — ставки закрыты.";
  $("arenaPlayersCount").textContent="("+latest.players.length+")";
  $("arenaPlayers").innerHTML=latest.players.length?latest.players.map(p=>`<div class="arena-player ${String(p.user_id)===String(latest.my_uid)?"me":""}"><div class="arena-avatar" style="background:${colorFor(p.user_id)}">${p.avatar?`<img src="${escapeHtml(apiUrl(p.avatar))}" alt="" referrerpolicy="no-referrer" onerror="this.remove();this.parentElement.textContent='${escapeHtml((p.name||"И").trim().charAt(0).toUpperCase())}'">`:escapeHtml((p.name||"И").trim().charAt(0).toUpperCase())}</div><div><div class="arena-player-name">${escapeHtml(p.name)} ${String(p.user_id)==="-1"?"· БОТ":String(p.user_id)===String(latest.my_uid)?"· ВЫ":""}</div><div class="arena-player-sub">${p.amount} ★ в банке</div></div><div class="arena-player-right">${p.amount} ★</div></div>`).join(""):'<div class="arena-note">Пока участников нет. Сделай первую ставку и пригласи соперника.</div>';
  const winnerPlayer=st==="result"?(latest.players||[]).find(p=>String(p.user_id)===String(latest.winner_uid)):null;
  $("arenaWinner").innerHTML=st==="result"?`<div class="arena-winner"><div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:6px">${winnerPlayer?.avatar?`<img src="${escapeHtml(apiUrl(winnerPlayer.avatar))}" alt="" referrerpolicy="no-referrer" style="width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #facc15">`:""}<span>🏆 ${escapeHtml(latest.winner_name||winnerPlayer?.name||"Игрок")}</span></div><div class="arena-winner-payout">Забрал банк: ${Number(latest.pot||0).toLocaleString("ru-RU")} ★</div></div>`:"";
  draw();
 }
 function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 async function request(path,data={}){
  const r=await fetch(apiUrl(path),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({initData,...data})});
  const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.message||"Ошибка запроса");return d;
 }
 async function refresh(){
  try{
   const next=await request("/api/arena/state");
   next.clientServerOffset=Date.now()/1000-Number(next.server_time||Date.now()/1000);
   if(next.status==="rolling")next.rollStartedAt=Number(next.roll_started_at)||Number(next.ends_at)-10;
   else if(next.status==="result")next.rollStartedAt=Number(next.roll_started_at)||Number(next.ends_at)-12.5;
   latest=next;render();
  }catch(e){$("arenaStatus").textContent=e.message}
 }
 const amountField=$("arenaAmount");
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
 });
 $("arenaBetBtn").addEventListener("click",async()=>{
  if(busy)return;const amount=Math.floor(Number($("arenaAmount").value));
  if(!Number.isFinite(amount)||amount<1){toast("Минимальная ставка — 1 звезда");return}
  busy=true;$("arenaBetBtn").disabled=true;
  try{await request("/api/arena/bet",{amount});await refresh();toast("Ставка принята")}
  catch(e){toast(e.message);await refresh()}finally{busy=false;render()}
 });
 async function boot(){
  try {
   const visibilityResponse = await fetch(apiUrl("/api/arena/visibility"), {
    method:"POST", cache:"no-store", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({initData})
   });
   const visibility = await visibilityResponse.json();
   if (!visibility || !visibility.visible) {
    $("arenaSoonRow").style.display = "flex";
    $("arenaSoonBadge").style.display = "inline-flex";
    document.querySelector(".arena-wrap").innerHTML = '<div class="arena-head"><div><div class="arena-title-row"><div style="font-size:21px;font-weight:950;color:#fff">Арена</div></div><div class="arena-note">Хоккейная рулетка</div></div><div class="arena-state">Скоро</div></div><div class="arena-note" style="padding:24px;text-align:center"><b style="display:block;font-size:18px;color:#fff;margin-bottom:7px">Против игроков — скоро</b>Арена готовится к запуску. Следите за обновлениями!</div>';
    return;
   }
   $("arenaSoonRow").style.display = "none";
   $("arenaSoonBadge").style.display = "none";
  } catch (e) {
   document.querySelector(".arena-wrap").innerHTML = '<div class="arena-note" style="padding:24px;text-align:center">Не удалось проверить доступность Арены. Попробуйте позже.</div>';
   return;
  }
  if(!initData){$("arenaStatus").textContent="Откройте игру через Telegram";return}
  initGiftezPage("home",{onStateReady:()=>refresh()});
  refresh();setInterval(refresh,650);
  (function anim(){draw();requestAnimationFrame(anim)})();
 }
 boot();
})();
