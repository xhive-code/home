(()=>{
const root=document.getElementById('xhive-demo');if(!root)return;
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
const lang=root.dataset.lang==='et'?'et':'en';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let elapsed=0,paused=reduce,visible=true,last=performance.now(),rendered=-1;
const duration=60000,jumps=[0,30000,45000];
const T={en:{brand:'/ demo',steps:['We ask','What we find','AI at work'],disclaimer:'A made-up interview with an analyst, to show how Xhive works.',pause:'Pause',play:'Continue',replay:'Replay',earlier:'Earlier in the talk',
status:['Interview','What we find','AI at work'],eyebrow:['Kristi · Analyst','Where the time goes','From talk to AI help'],asideTitle:'What we noticed',asideBottom:['Listen. Ask again.','From the talk','Checked with the team'],
caption:['We ask what the person really does.','We find where the time goes.','We build AI help for her job.'],
ai:'Xhive',person:'Kristi · Analyst',
chat:['What takes most of your time in a normal week?','The Monday report. I pull numbers from three systems and put them in one file.','How long does that take?','<mark>About three hours, every week.</mark> Most of it is copy and paste.','Which part can only you do?','<mark>I see which numbers look wrong.</mark> That takes ten minutes, not three hours.'],
signals:[['Routine','Three hours a week on one report.'],['Her skill','Seeing numbers that look wrong.'],['Chance','AI does the copying. She does the checking.']]
,find:{title:'Three hours a week.<br><em>Ten minutes need her.</em>',cards:[['Routine part','Pulling numbers from three systems.'],['Expert part','Seeing what looks wrong.'],['Next step','Let AI make the first draft of the report.']]},
plan:{title:'From talk<br><em>to AI help.</em>',steps:[['Built','AI help that makes the Monday report from the same three systems.'],['Checked','Kristi checks the numbers and adds her view.'],['Shared','If it works, the rest of the team gets it too.']],note:'A suggestion. Kristi and her team lead check every step.'}},
et:{brand:'/ näidis',steps:['Küsime','Mida leiame','AI tööle'],disclaimer:'Väljamõeldud intervjuu analüütikuga. Näitab, kuidas Xhive töötab.',pause:'Paus',play:'Jätka',replay:'Uuesti',earlier:'Vestluse algus',
status:['Intervjuu','Mida leiame','AI tööle'],eyebrow:['Kristi · Analüütik','Kuhu aeg läheb','Vestlusest AI abiliseni'],asideTitle:'Mida märkasime',asideBottom:['Kuula. Küsi uuesti.','Vestluse põhjal','Tiimiga üle vaadatud'],
caption:['Küsime, mida inimene päriselt teeb.','Leiame, kuhu aeg läheb.','Teeme tema tööks AI abilise.'],
ai:'Xhive',person:'Kristi · Analüütik',
chat:['Mis võtab tavalisel nädalal kõige rohkem aega?','Esmaspäeva aruanne. Võtan numbrid kolmest süsteemist ja panen ühte faili.','Kui kaua see aega võtab?','<mark>Umbes kolm tundi, iga nädal.</mark> Enamik on kopeerimine.','Mis osa saate teha ainult teie?','<mark>Ma näen, millised numbrid on valed.</mark> Selleks kulub kümme minutit, mitte kolm tundi.'],
signals:[['Rutiin','Kolm tundi nädalas ühe aruande peale.'],['Tema oskus','Näeb, millised numbrid on valed.'],['Võimalus','AI kopeerib. Tema kontrollib.']]
,find:{title:'Kolm tundi nädalas.<br><em>Teda on vaja kümme minutit.</em>',cards:[['Rutiin','Numbrid kolmest süsteemist kokku.'],['Eksperdi osa','Näha, mis on valesti.'],['Järgmine samm','AI teeb aruandest esimese versiooni.']]},
plan:{title:'Vestlusest<br><em>AI abiliseni.</em>',steps:[['Tehtud','AI abiline teeb esmaspäeva aruande samast kolmest süsteemist.'],['Kontrollitud','Kristi vaatab numbrid üle ja lisab oma hinnangu.'],['Jagatud','Kui see töötab, saab selle ka ülejäänud tiim.']],note:'Ettepanek. Kristi ja tema tiimijuht vaatavad iga sammu üle.'}}}[lang];
const msg=(i,body)=>{const ai=i%2===0;return `<div class="pd-message ${ai?'':'answer'}"><div class="pd-who"><span class="pd-avatar">${ai?'X':T.person[0]}</span>${ai?T.ai:T.person}</div><div class="pd-bubble">${body}</div></div>`};
function frame(){const s=elapsed/1000;return s<3?0:s<7?1:s<10?2:s<18?3:s<23?4:s<30?5:s<45?6:7}
function updateHTML(el,html){const t=document.createElement('template');t.innerHTML=html;const nodes=[...t.content.children];nodes.forEach((node,i)=>{const old=el.children[i];if(!old)el.appendChild(node);else if(old.outerHTML!==node.outerHTML)old.replaceWith(node)});while(el.children.length>nodes.length)el.lastElementChild.remove()}
function render(force){const f=frame();if(f===rendered&&!force)return;rendered=f;const stage=f<6?0:f<7?1:2;
root.dataset.stage=String(stage);$('.pd-muted').textContent=T.brand;
$$('[data-stage]').forEach((b,i)=>{b.querySelector('b').textContent=T.steps[i];b.setAttribute('aria-pressed',String(i===stage))});
for(const [k,v] of Object.entries({eyebrow:T.eyebrow[stage],status:T.status[stage],asideTitle:T.asideTitle,asideBottom:T.asideBottom[stage],caption:T.caption[stage],disclaimer:T.disclaimer})){const el=root.querySelector(`[data-label="${k}"]`);if(el)el.textContent=v}
let html='';
if(stage===0){const chat=T.chat.slice(0,f+1).map((c,i)=>msg(i,c));html=f<4?chat.join(''):`<details class="pd-history"><summary>${T.earlier}</summary>${chat.slice(0,2).join('')}</details>`+chat.slice(2).join('');if(f<5)html+='<div class="pd-typing" aria-hidden="true"><i></i><i></i><i></i></div>'}
else if(stage===1){html=`<section class="sx"><h3 class="pd-title">${T.find.title}</h3><div class="sx-steps">${T.find.cards.map((c,i)=>`<div class="sx-card ${i===0?'key':''}" style="--d:${i*.3}s"><small>${c[0]}</small><strong>${c[1]}</strong></div>`).join('')}</div></section>`}
else{html=`<section class="sx"><h3 class="pd-title">${T.plan.title}</h3><div class="sx-steps">${T.plan.steps.map((c,i)=>`<div class="sx-card" style="--d:${i*.3}s"><span class="sx-num">${i+1}</span><strong>${c[0]}</strong><p>${c[1]}</p></div>`).join('')}</div><p class="sx-note">${T.plan.note}</p></section>`}
updateHTML($('.pd-scene'),html);
const n=f===0?0:f<3?1:f<5?2:3;$('.pd-insights').innerHTML=T.signals.slice(0,n).map(s=>`<div class="pd-signal"><small>${s[0]}</small><strong>${s[1]}</strong></div>`).join('');
setControls()}
function setControls(){$('.pd-pause').textContent=paused?'▶':'Ⅱ';$('.pd-pause').setAttribute('aria-label',paused?T.play:T.pause);$('.pd-replay').setAttribute('aria-label',T.replay);root.dataset.paused=String(paused)}
$$('[data-stage]').forEach(b=>b.addEventListener('click',()=>{elapsed=jumps[Number(b.dataset.stage)];paused=Number(b.dataset.stage)>0;render(true)}));
$('.pd-pause').addEventListener('click',()=>{paused=!paused;setControls()});
$('.pd-replay').addEventListener('click',()=>{elapsed=0;paused=false;render(true)});
new IntersectionObserver(e=>{visible=e[0].isIntersecting},{threshold:.15}).observe(root);
document.addEventListener('visibilitychange',()=>{last=performance.now()});
function tick(now){const d=Math.min(now-last,150);last=now;if(!paused&&visible&&!document.hidden){elapsed+=d;if(elapsed>=duration)elapsed=0;render()}const tr=$('.pd-track>div');if(tr)tr.style.width=(elapsed/duration*100)+'%';requestAnimationFrame(tick)}
if(reduce)elapsed=50000;render(true);requestAnimationFrame(tick);
})();
