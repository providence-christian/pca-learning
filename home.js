/* PCA home page. Uses db, h, useState, useEffect, Week, Admin, Rewards from index.html */
const CSS=`main:has(.dash){max-width:72rem;padding-top:.5rem}.dash{font-family:"Libre Franklin",system-ui,sans-serif}
.bar{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between;background:#1c487f;color:#faf5f3;border-radius:.8rem;padding:.6rem 1rem}
.clock{background:#faf5f3;color:#1c487f;font:800 1.6rem ui-monospace,monospace;border-radius:.6rem;padding:0 .7rem}.date{font-weight:900;font-size:clamp(1.1rem,3vw,1.8rem);text-transform:uppercase}
.bar button{background:none;border:0;box-shadow:none;padding:.3rem;margin:0}.bar svg{width:2rem;height:2rem;fill:#faf5f3;display:block}
.notice{margin:1rem 0 0;background:#fff8e1;border:3px solid #ecb765;border-radius:.8rem;padding:.6rem 1rem;font-weight:700;animation:in .6s}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:1.2rem;margin:1.2rem 0}
.card{background:#830d4a;color:#faf5f3;border-radius:1rem;padding:1.1rem;text-align:center;position:relative;overflow:hidden;box-shadow:0 8px 0 #ecb765;animation:in .6s backwards;transition:transform .2s}.card:hover{transform:translateY(-5px)}
.card:nth-child(2){animation-delay:.1s}.card:nth-child(3){animation-delay:.2s}.card:nth-child(4){animation-delay:.3s}.card:nth-child(5){animation-delay:.4s}.card:nth-child(6){animation-delay:.5s}
.card h2{color:#faf5f3;margin:0 0 .6rem;text-transform:uppercase;font-family:inherit;font-weight:900;font-size:1.25rem}.wide2{grid-column:span 2;text-align:left}@media(max-width:46rem){.wide2{grid-column:span 1}}
.tile{display:block;border-radius:.8rem;padding:.5rem;margin:.45rem 0;background:#faf5f3;color:#830d4a;font-weight:900;font-size:1.1rem;text-decoration:none;text-align:center;position:relative}.tile:hover,.tile:focus{animation:wig .4s}
.day{display:flex;gap:.7rem;align-items:center;background:#faf5f3;color:#070b0f;border-radius:.8rem;padding:.5rem .8rem;margin:.4rem 0;text-decoration:none;font-weight:700;border-left:12px solid;animation:in .5s backwards}.day:hover{transform:translateX(6px)}.day i{margin-left:auto;font-style:normal;font-size:1.3rem}.day.ok{background:#dff5e3}.day.ok i{animation:pop2 .6s}
.meter2{height:1.1rem;background:#faf5f3;border-radius:1rem;overflow:hidden;margin:.6rem 0}.meter2 b{display:block;height:100%;background:linear-gradient(90deg,#ecb765,#ffd98a,#ecb765);background-size:200% 100%;animation:shine 2s linear infinite;transition:width 1s}
.owl{width:8rem;background:#1c487f;border-radius:1rem;padding:.4rem;animation:float 3s ease-in-out infinite;cursor:pointer}.card button{background:#faf5f3;color:#830d4a;border-color:#faf5f3}
.week{border:4px solid #830d4a;border-radius:.8rem;padding:.6rem;text-align:center;font-weight:900;color:#830d4a;background:#faf5f3}
.chat{position:fixed;right:1rem;bottom:1rem;width:min(22rem,92vw);background:#fff;border:4px solid #830d4a;border-radius:1rem;padding:.8rem;z-index:40;animation:in .3s}.chat div{max-height:14rem;overflow:auto}
body.admin{background:#eef1f6}body.admin>header{background:#14213d;box-shadow:none;padding:.6rem}
.office{display:grid;grid-template-columns:14rem 1fr;gap:1rem;margin-top:1rem}@media(max-width:46rem){.office{grid-template-columns:1fr}}
.side{background:#14213d;border-radius:.6rem;padding:.6rem;align-self:start}.side a,.side button{display:block;width:100%;box-sizing:border-box;text-align:left;background:none;border:0;box-shadow:none;color:#fff;text-decoration:none;font:600 1rem system-ui;padding:.5rem .6rem;border-radius:.4rem;cursor:pointer;margin:0}.side a:hover,.side button:hover{background:#2f4470}.side h3{color:#ecb765;font-size:.75rem;letter-spacing:.1em;margin:.8rem .6rem .2rem}
.panel{background:#fff;border:1px solid #d5dbe6;border-radius:.6rem;padding:1rem;margin-bottom:1rem;font-family:system-ui;animation:in .35s}.panel h2{font:700 1.15rem system-ui;margin:0 0 .5rem;color:#14213d}.stats{display:flex;flex-wrap:wrap;gap:.6rem}.stat{flex:1;min-width:8rem;background:#f3f5f9;border-radius:.5rem;padding:.5rem;text-align:center}.stat b{display:block;font-size:1.5rem;color:#14213d}.panel input{width:100%}
@keyframes in{from{opacity:0;transform:translateY(30px) scale(.95)}}@keyframes float{50%{transform:translateY(-10px) rotate(4deg)}}@keyframes wig{25%{transform:rotate(-2deg) scale(1.04)}75%{transform:rotate(2deg)}}@keyframes shine{to{background-position:-200% 0}}@keyframes pop2{50%{transform:scale(1.8) rotate(20deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@600;900&display=swap" rel="stylesheet"><style>'+CSS+'</style>');
const SUBJECTS=[['math','Math','#24743f','math'],['reading','Reading','#1c5fb8','read'],['writing','Spelling & Writing','#f2c200','write'],['life','Life Skills','#d65f0e','life']];
/* Quill's chat: ready-made answers that stay on this device. It is not AI. */
function quillSays(t,verse){t=t.toLowerCase();
 if(/suicid|kill|hurt|\bdie\b|unsafe|abuse/.test(t))return 'That is important. Please tell a parent or another adult you trust right now. You can also call or text 988. If you are in danger, call 911.';
 const m=t.match(/(\d+)\s*(x|×|\*|times)\s*(\d+)/);if(m)return `${m[1]} × ${m[3]} means ${m[1]} groups of ${m[3]}. Draw the groups and count. What do you get?`;
 if(/verse|bible|god|devotion/.test(t))return `Today’s verse is ${verse[0]}: ${verse[1]}`;
 if(/sad|mad|angry|worried|scared|bad|tired/.test(t))return 'I’m sorry today feels hard. Take a slow breath, and tell a parent how you feel. They want to know.';
 if(/joke/.test(t))return 'Why did the owl invite friends over? He didn’t want to be owl by himself!';
 if(/chore/.test(t))return 'Tap Daily chores to see today’s list. One job at a time!';
 if(/hard|help|lesson|math|read|spell/.test(t))return 'Try “Read to me,” take it one step at a time, and ask a parent if you are still stuck. Mistakes help you learn.';
 if(/good|great|happy|fine/.test(t))return 'Hoo-ray! I love hearing that. Ready to learn something?';
 return 'Hoo! I only know a few things. Ask me about today’s verse, chores, a times problem, or say “joke”.'}
const icon=d=>h('svg',{viewBox:'0 0 24 24','aria-hidden':true},h('path',{d}));
const safe=(u,fallback)=>/^https:\/\/classroom\.google\.com\//.test(u||'')?u:fallback;
const newTab=(label,href)=>h('a',{className:'tile',href,target:'_blank',rel:'noopener'},label);
const rows=async q=>(await q).data||[];
function useData(me,day,round){const [d,set]=useState(null);
 useEffect(()=>{(async()=>{const [own,settings,progress,log,chores,ticks,wallets,profiles]=await Promise.all([db.from('pca_devotions').select('*').eq('day',day).maybeSingle(),rows(db.from('pca_settings').select('*')),rows(db.from('progress').select('*')),rows(db.from('pca_devotion_log').select('*')),rows(db.from('pca_chores').select('*')),rows(db.from('pca_chore_done').select('*')),rows(db.from('pca_wallets').select('*')),rows(db.from('profiles').select('*'))]);
  set({own:own.data,set:Object.fromEntries(settings.map(s=>[s.key,s.value])),progress,log,chores,ticks,wallets,profiles})})()},[day,round]);return d}
const local=t=>t?new Date(t).toLocaleDateString('en-CA'):'';
function choresFor(d,id,day){const w=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(day+'T12:00').getDay()];const list=d.chores.filter(c=>c.student_id===id&&(c.on_date?c.on_date===day:(c.days||'').includes(w)));return{all:list.length,done:list.filter(c=>d.ticks.some(t=>t.chore_id===c.id&&t.day===day)).length}}
const weekStart=()=>{const m=new Date();m.setDate(m.getDate()-(m.getDay()+6)%7);return local(m)};
function TopBar({panel,setPanel}){const [now,setNow]=useState(new Date());useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[]);
 const toggle=p=>setPanel(panel===p?'':p);
 return h('div',{className:'bar'},h('span',{className:'clock'},now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit'})),
  h('span',{className:'date'},now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})),
  h('span',{style:{display:'flex'}},h('button',{'aria-label':'Menu',onClick:()=>toggle('menu')},icon('M3 5h3v3H3zm5 0h13v3H8zM3 11h3v3H3zm5 0h13v3H8zM3 17h3v3H3zm5 0h13v3H8z')),
   h('button',{'aria-label':'Home',onClick:()=>setPanel('')},icon('M12 3 2 12h3v9h5v-6h4v6h5v-9h3z')),
   h('button',{'aria-label':'Search',onClick:()=>toggle('search')},icon('M10 2a8 8 0 1 0 4.9 14.3l5 5 2-2-5-5A8 8 0 0 0 10 2m0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10'))))}
const LINKS=[...SUBJECTS.map(s=>[s[1],'subjects.html#'+s[0]]),['Daily devotion','devotion.html'],['Calendar','planner.html#Calendar'],['Grades','planner.html#Grade book'],['Checklist and worksheets','subjects.html#worksheets']];
function Finder({panel,extra}){const [find,setFind]=useState('');const list=[...LINKS,...extra].filter(l=>panel==='menu'||l[0].toLowerCase().includes(find.toLowerCase()));
 return h('div',{className:'card',style:{marginTop:'1rem'}},panel==='search'&&h('input',{autoFocus:true,placeholder:'Search…','aria-label':'Search',value:find,onChange:e=>setFind(e.target.value)}),list.map(([t,u])=>h('a',{key:t,className:'tile',href:u},t)),panel==='menu'&&h('button',{onClick:()=>db.auth.signOut()},'Sign out'))}
function Home({me}){try{localStorage.setItem('pca-role',me.role)}catch(e){}
 useEffect(()=>{const admin=me.role==='admin',img=document.querySelector('body>header img'),was=img&&[img.getAttribute('src'),img.alt,img.getAttribute('style')];
  document.body.classList.toggle('admin',admin);if(img){img.src=admin?'logo-admin.png':'logo-student.png';img.alt=admin?'PCA Administration':'Providence for Students';img.style.cssText=`height:auto;width:min(${admin?'18rem':'28rem'},85vw)`}
  return()=>{document.body.classList.remove('admin');if(img){img.src=was[0];img.alt=was[1];was[2]?img.setAttribute('style',was[2]):img.removeAttribute('style')}}},[me.role]);
 return h(me.role==='admin'?Office:Student,{me})}
function Student({me}){const day=new Date().toLocaleDateString('en-CA'),d=useData(me,day,0),[panel,setPanel]=useState(''),[chat,setChat]=useState([]),[earned,setEarned]=useState('');
 useEffect(()=>{db.rpc('pca_claim_lesson_rewards').then(r=>r.data>0&&setEarned(`You earned ${r.data*10} coins for finishing lessons!`));db.rpc('pca_claim_rooms').then(r=>r.data>0&&setEarned('You unlocked a new room for Quill!'))},[]);
 const base=VERSE(day),verse=d&&d.own?[d.own.reference,d.own.verse]:base;
 let items=[],done=0;
 if(d){const mine=d.progress.filter(p=>p.user_id===me.id&&p.completed_at),ch=choresFor(d,me.id,day);
  items=[['Bible devotion','devotion.html','#ecb765',d.log.some(x=>x.user_id===me.id&&x.day===day)],...SUBJECTS.map(([k,n,c,p])=>[n+': one lesson','subjects.html#'+k,c,mine.some(x=>local(x.completed_at)===day&&(x.lesson_id.startsWith(p+'-')||(p==='math'&&x.lesson_id==='math-1-1')))]),...(ch.all?[[`Chores (${ch.done} of ${ch.all})`,'planner.html#Calendar','#d65f0e',ch.done===ch.all]]:[])];done=items.filter(x=>x[3]).length}
 const all=items.length&&done===items.length,coins=d&&d.wallets.find(w=>w.user_id===me.id);
 useEffect(()=>{if(all){const t=setTimeout(()=>{for(let i=0;i<60;i++){const c=document.createElement('i');c.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}%;width:10px;height:14px;z-index:99;pointer-events:none;background:${['#830d4a','#ecb765','#1c487f','#24743f'][i%4]};transition:transform 2.5s ease-in ${Math.random()}s`;document.body.append(c);requestAnimationFrame(()=>requestAnimationFrame(()=>c.style.transform='translateY(110vh) rotate(700deg)'));setTimeout(()=>c.remove(),4000)}},500);return()=>clearTimeout(t)}},[all]);
 const ask=t=>t.trim()&&setChat(c=>[...c,['You',t],['Quill',quillSays(t,verse)]].slice(-10));
 return h('div',{className:'dash'},h(TopBar,{panel,setPanel}),
  (panel==='menu'||panel==='search')&&h(Finder,{panel,extra:[["Quill's Room",'room.html']]}),
  d&&d.set.announcement&&h('p',{className:'notice'},'📣 '+d.set.announcement),earned&&h('p',{className:'notice'},'⭐ '+earned),
  h('div',{className:'grid'},
   h('div',{className:'card wide2'},h('h2',null,`${me.first_name}’s school day`),h('div',{className:'meter2',role:'img','aria-label':`${done} of ${items.length} done`},h('b',{style:{width:items.length?100*done/items.length+'%':0}})),
    h('p',{style:{margin:'0 0 .4rem'}},all?'🎉 School day complete! Excellent work.':`${done} of ${items.length} finished. Start at the top.`),
    items.map(([n,u,c,ok],i)=>h('a',{key:n,className:'day'+(ok?' ok':''),href:u,style:{borderColor:c,animationDelay:i*.08+'s'}},`${i+1}. ${n}`,h('i',null,ok?'✅':'▶')))),
   h('div',{className:'card'},h('svg',{className:'owl',viewBox:'0 0 100 110',onClick:()=>setPanel('chat'),'aria-hidden':true},h('use',{href:'#owl'})),h('h2',null,`Hello, ${me.first_name}!`),h('p',null,coins?`🪙 ${coins.coins} coins · Level ${coins.level}`:''),h('button',{onClick:()=>setPanel('chat')},'Chat with me'),h('a',{className:'tile',href:'room.html'},'🏠 Quill’s Room')),
   h('div',{className:'card wide2'},h('h2',null,'📖 Today’s verse'),h('p',{style:{fontSize:'1.3rem',margin:0}},'“'+verse[1]+'”'),h('p',null,h('b',null,verse[0]+(d&&d.own?'':' (WEB)'))),h('a',{className:'tile',href:'devotion.html'},'Open devotion (5 coins)')),
   h('div',{className:'card'},h('h2',null,'My classes'),newTab('🎓 Google Classroom',safe(d&&d.set.classroom,'https://classroom.google.com/')),newTab('📄 New Google Doc','https://docs.google.com/document/create'),[['📅 Calendar','planner.html#Calendar'],['📊 Report card','planner.html#Grade book'],['✅ Binder checklist','subjects.html#worksheets']].map(([t,u])=>h('a',{key:t,className:'tile',href:u},t)))),
  h('p',{style:{textAlign:'center'}},h('button',{className:'alt',onClick:()=>setPanel(panel==='week'?'':'week')},'This week’s assignments'),h('button',{className:'alt',onClick:()=>db.auth.signOut()},'Sign out')),
  panel==='week'&&h(Week,{me}),
  panel==='chat'&&h('div',{className:'chat',role:'dialog','aria-label':'Chat with Quill'},h('b',null,'Quill'),h('button',{className:'alt',style:{float:'right'},onClick:()=>setPanel('')},'Close'),
   h('div',{'aria-live':'polite'},[['Quill',`Hi ${me.first_name}! How are you doing today?`],...chat].map(([w,t],i)=>h('p',{key:i},h('b',null,w+': '),t))),
   ['Today’s verse','My chores','Tell me a joke'].map(q=>h('button',{key:q,className:'alt',onClick:()=>ask(q)},q)),
   h('input',{placeholder:'Type and press Enter','aria-label':'Message to Quill',onKeyDown:e=>{if(e.key==='Enter'){ask(e.target.value);e.target.value=''}}})))}
function Setting({d,k,label,hint,check,reload}){const [v,setV]=useState(d.set[k]||''),[msg,setMsg]=useState('');
 const save=async()=>{const t=v.trim();if(t&&check&&!check.test(t))return setMsg(hint);const {error}=await db.from('pca_settings').upsert({key:k,value:t},{onConflict:'key'});setMsg(error?'Not saved: '+error.message:'Saved.');if(!error)reload()};
 return h('label',null,label,h('input',{value:v,onChange:e=>setV(e.target.value)}),h('button',{onClick:save},'Save'),h('span',{role:'status'},msg))}
function Office({me}){const day=new Date().toLocaleDateString('en-CA'),[round,setRound]=useState(0),d=useData(me,day,round),[panel,setPanel]=useState('');
 const reload=()=>setRound(round+1),students=d?d.profiles.filter(p=>p.role==='student'):[];
 const nav=(t,u)=>h('a',{key:t,href:u},t),btn=(t,p)=>h('button',{key:p,onClick:()=>{setPanel(panel===p?'':p);reload()}},t);
 return h('div',{className:'dash'},h(TopBar,{panel,setPanel}),(panel==='menu'||panel==='search')&&h(Finder,{panel,extra:[['Planner','planner.html#Planner'],['Daily chores','planner.html#Chores'],['Students','planner.html#Students']]}),
  h('div',{className:'office'},
   h('div',{className:'side'},h('h3',null,'DASHBOARD'),btn('Overview',''),h('h3',null,'CURRICULUM'),SUBJECTS.map(([k,n])=>nav(n+' lessons','subjects.html#'+k)),nav('Worksheets','subjects.html#worksheets'),nav('Devotions','planner.html#Devotions'),
    h('h3',null,'RECORDS'),nav('Calendar','planner.html#Calendar'),nav('Planner','planner.html#Planner'),nav('Grade book','planner.html#Grade book'),nav('Assignments','planner.html#Assignments'),nav('Daily chores','planner.html#Chores'),
    h('h3',null,'MANAGE'),btn('Coins and rooms','rewards'),btn('Announcement and Google','settings'),btn('Accounts and backup','accounts'),h('button',{onClick:()=>db.auth.signOut()},'Sign out')),
   h('div',null,
    !d&&h('p',null,'Loading…'),
    d&&!panel&&students.map(s=>{const mine=d.progress.filter(p=>p.user_id===s.id&&p.completed_at),w=d.wallets.find(x=>x.user_id===s.id),ch=choresFor(d,s.id,day),dev=d.log.find(x=>x.user_id===s.id&&x.day===day),written=mine.filter(p=>p.state&&p.state.writing).sort((a,b)=>b.completed_at.localeCompare(a.completed_at)).slice(0,3);
     return h('div',{key:s.id,className:'panel'},h('h2',null,`${s.first_name} · today`),h('div',{className:'stats'},[['Lessons today',mine.filter(p=>local(p.completed_at)===day).length],['Lessons this week',mine.filter(p=>local(p.completed_at)>=weekStart()).length],['Devotion',dev?'Done':'Not yet'],['Chores',ch.all?`${ch.done}/${ch.all}`:'None set'],['Coins',w?w.coins:0]].map(([a,b])=>h('div',{key:a,className:'stat'},h('b',null,String(b)),a))),
      dev&&h('p',null,h('b',null,'Devotion answer: '),dev.answer),written.length>0&&h('h2',{style:{marginTop:'.8rem'}},'Latest writing to check'),written.map(p=>h('p',{key:p.lesson_id},h('b',null,local(p.completed_at)+': '),p.state.writing)))}),
    d&&panel==='rewards'&&students.map(s=>h('div',{key:s.id,className:'panel'},h('h2',null,s.first_name),h(Rewards,{student:s.id,open:true}))),
    d&&panel==='settings'&&h('div',{className:'panel'},h('h2',null,'Announcement and Google'),h(Setting,{d,k:'announcement',label:'Announcement on his home page',reload}),h(Setting,{d,k:'classroom',label:'His Google Classroom class link',hint:'Paste a link that starts with https://classroom.google.com/',check:/^https:\/\/classroom\.google\.com\//,reload})),
    panel==='accounts'&&h(Admin))))}
