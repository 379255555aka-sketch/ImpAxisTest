const $=s=>document.querySelector(s),P=document.body.dataset.page,F='"VCR OSD Mono",monospace';
document.body.insertAdjacentHTML('afterbegin','<nav><b>IMPAXIS</b><a href="index.html">Home</a><a href="quiz.html">Quiz</a><a href="results.html">Results</a><a href="ideologies.html">Ideologies</a><a href="values.html">Values</a></nav>');
const V={};AX.forEach((a,i)=>{for(const k in a.v){const v=a.v[k];V[k]={id:k,ax:i,n:v[0],x:v[1],y:v[2],d:v[3]}}});
const save=o=>{try{localStorage.setItem('impaxis',JSON.stringify(o))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem('impaxis'))}catch(e){return null}};
const calc=r=>{let x=0,y=0,s=0;r.v.forEach((id,i)=>{const w=r.w[i];x+=V[id].x*w;y+=V[id].y*w;s+=w});return{x:x/s,y:y/s}};
const match=(r,p)=>IDEO.map(o=>({o,s:Math.hypot(o[1]-p.x,o[2]-p.y)-14*o[3].filter(t=>r.v.includes(t)).length})).sort((a,b)=>a.s-b.s);

if(P==='quiz'){
 let ai=0,node=AX[0].s,aw=1,hist=[],res={v:[],w:[]};
 const render=()=>{const a=AX[ai],n=a.t[node];
  $('#prog').textContent='Axis '+(ai+1)+'/'+AX.length+' - '+a.n;
  $('#bar').style.width=(ai/AX.length*100)+'%';
  $('#q').textContent=n.q;$('#star').checked=false;$('#opts').innerHTML='';
  n.o.forEach(([t,nx])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>pick(nx);$('#opts').append(b)});
  $('#back').disabled=!hist.length};
 const pick=nx=>{hist.push({ai,node,aw,len:res.v.length});
  if($('#star').checked)aw=Math.min(3,aw+1);
  if(nx[0]==='>')node=nx.slice(1);
  else{res.v.push(nx.slice(1));res.w.push(aw);aw=1;ai++;
   if(ai>=AX.length){save(res);location.href='results.html';return}
   node=AX[ai].s}
  render()};
 $('#back').onclick=()=>{const h=hist.pop();ai=h.ai;node=h.node;aw=h.aw;res.v.length=h.len;res.w.length=h.len;render()};
 render();
}

if(P==='results'){
 const r=load();
 if(!r||r.v.length<AX.length)$('#out').innerHTML='<p>No result yet. <a href="quiz.html">Take the test</a>.</p>';
 else (document.fonts?document.fonts.load('20px "VCR OSD Mono"'):Promise.resolve()).catch(()=>{}).then(()=>draw(r));
}
function draw(r){
 const p=calc(r),m=match(r,p).slice(0,5),c=$('#card'),g=c.getContext('2d'),W=c.width=800,H=c.height=1200,C='#0ff',cx=W/2,cy=370,R=270;
 g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle=C;g.textAlign='center';
 g.font='36px '+F;g.fillText('IMPAXIS TEST',cx,62);
 g.lineWidth=2;g.strokeRect(cx-R,cy-R,2*R,2*R);
 g.globalAlpha=.25;g.lineWidth=1;
 for(let i=-4;i<=4;i++){const d=i*R/5;g.beginPath();g.moveTo(cx+d,cy-R);g.lineTo(cx+d,cy+R);g.moveTo(cx-R,cy+d);g.lineTo(cx+R,cy+d);g.stroke()}
 g.globalAlpha=1;g.lineWidth=2;g.beginPath();g.moveTo(cx,cy-R);g.lineTo(cx,cy+R);g.moveTo(cx-R,cy);g.lineTo(cx+R,cy);g.stroke();
 g.font='18px '+F;g.fillText('AUTHORITARIAN',cx,cy-R-12);g.fillText('LIBERTARIAN',cx,cy+R+26);
 g.save();g.translate(cx-R-14,cy);g.rotate(-Math.PI/2);g.fillText('LEFT',0,0);g.restore();
 g.save();g.translate(cx+R+24,cy);g.rotate(Math.PI/2);g.fillText('RIGHT',0,0);g.restore();
 g.beginPath();g.arc(cx+p.x*R/100,cy-p.y*R/100,10,0,7);g.fill();
 g.font='20px '+F;g.fillText('X '+p.x.toFixed(0)+'   Y '+p.y.toFixed(0),cx,cy+R+62);
 g.textAlign='left';g.font='24px '+F;g.fillText('CLOSEST IDEOLOGIES',60,740);
 g.font='20px '+F;m.slice(0,3).forEach((e,i)=>g.fillText((i+1)+'. '+e.o[0],60,774+i*30));
 g.font='24px '+F;g.fillText('YOUR VALUES',60,900);
 g.font='18px '+F;r.v.forEach((id,i)=>g.fillText(AX[i].n+': '+V[id].n+(r.w[i]>1?' *':''),60,930+i*24));
 $('#out').innerHTML='<h2>Closest matches</h2>'+m.map(e=>'<p><b>'+e.o[0]+'</b> - '+e.o[4]+'</p>').join('')+'<p><a href="quiz.html">Retake the test</a></p>';
 $('#dl').hidden=false;
 $('#dl').onclick=()=>c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='impaxis-result.png';a.click()});
}

if(P==='ideologies')$('#list').innerHTML=IDEO.map(o=>'<div class="card"><h3>'+o[0]+'</h3><small>X '+o[1]+' / Y '+o[2]+'</small><p>'+o[4]+'</p></div>').join('');
if(P==='values')$('#list').innerHTML=AX.map(a=>'<h2>'+a.n+'</h2>'+Object.values(a.v).map(v=>'<div class="card"><h3>'+v[0]+'</h3><small>X '+v[1]+' / Y '+v[2]+'</small><p>'+v[3]+'</p></div>').join('')).join('');
