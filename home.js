/* PCA home page. Uses db, h, useState, useEffect, Week, Admin, Curriculum from index.html */
const CSS=`main:has(.dash){max-width:70rem;padding-top:.5rem}.dash{font-family:"Libre Franklin",system-ui,sans-serif}
.bar{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between;background:#1c487f;color:#faf5f3;border-radius:.8rem;padding:.6rem 1rem}
.clock{background:#faf5f3;color:#1c487f;font:800 1.7rem ui-monospace,monospace;border-radius:.6rem;padding:0 .7rem}.date{font-weight:900;font-size:clamp(1.1rem,3vw,2rem);text-transform:uppercase}
.bar button{background:none;border:0;box-shadow:none;padding:.3rem;margin:0}.bar svg{width:2rem;height:2rem;fill:#faf5f3;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:1.2rem;margin:1.2rem 0}
.card{background:#830d4a;color:#faf5f3;border-radius:1rem;padding:1.1rem;text-align:center;position:relative;overflow:hidden;box-shadow:0 8px 0 #ecb765;animation:in .6s backwards;transition:transform .2s}.card:hover{transform:translateY(-5px)}
.card:nth-child(2){animation-delay:.1s}.card:nth-child(3){animation-delay:.2s}.card:nth-child(4){animation-delay:.3s}.card:nth-child(5){animation-delay:.4s}
.card h2{color:#faf5f3;margin:0 0 .6rem;text-transform:uppercase;font-family:inherit;font-weight:900}.wide2{grid-column:span 2;text-align:left}@media(max-width:44rem){.wide2{grid-column:span 1}}
.cross{position:absolute;right:-2rem;bottom:-3rem;width:12rem;opacity:.3;animation:glow 3s ease-in-out infinite alternate}
.tile{display:block;border-radius:.8rem;padding:.55rem;margin:.5rem 0;background:#faf5f3;color:#830d4a;font-weight:900;font-size:1.25rem;text-decoration:none;text-align:center;position:relative}.tile:hover,.tile:focus{animation:wig .4s}
.owlbtn svg{width:9rem;background:#1c487f;border-radius:1rem;padding:.4rem;animation:float 3s ease-in-out infinite;cursor:pointer}.card button{background:#faf5f3;color:#830d4a;border-color:#faf5f3}
.week{border:4px solid #830d4a;border-radius:.8rem;padding:.6rem;text-align:center;font-weight:900;color:#830d4a;background:#faf5f3}
.chat{position:fixed;right:1rem;bottom:1rem;width:min(22rem,92vw);background:#fff;border:4px solid #830d4a;border-radius:1rem;padding:.8rem;z-index:20;animation:in .3s}.chat div{max-height:14rem;overflow:auto}
@keyframes in{from{opacity:0;transform:translateY(30px) scale(.95)}}@keyframes float{50%{transform:translateY(-10px) rotate(4deg)}}@keyframes glow{to{opacity:.55;transform:scale(1.08)}}@keyframes wig{25%{transform:rotate(-2deg) scale(1.04)}75%{transform:rotate(2deg)}}`;
document.head.insertAdjacentHTML('beforeend','<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@600;900&display=swap" rel="stylesheet"><style>'+CSS+'</style>');
const SUBJECTS=[['math','Math','#24743f'],['reading','Reading','#1c5fb8'],['writing','Spelling & Writing','#f2c200'],['life','Life Skills','#d65f0e']];
/* Quill's chat: ready-made answers that stay on this device. It is not AI. */
function quillSays(t,verse){t=t.toLowerCase();
 if(/suicid|kill|hurt|die|unsafe|abuse/.test(t))return 'That is important. Please tell a parent or another adult you trust right now. You can also call or text 988. If you are in danger, call 911.';
 const m=t.match(/(\d+)\s*(x|×|\*|times)\s*(\d+)/);if(m)return `${m[1]} × ${m[3]} means ${m[1]} groups of ${m[3]}. Draw the groups and count. What do you get?`;
 if(/verse|bible|god|devotion/.test(t))return `Today’s verse is ${verse[0]}: ${verse[1]}`;
 if(/sad|mad|angry|worried|scared|bad|tired/.test(t))return 'I’m sorry today feels hard. Take a slow breath, and tell a parent how you feel. They want to know.';
 if(/joke/.test(t))return 'Why did the owl invite friends over? He didn’t want to be owl by himself!';
 if(/chore/.test(t))return 'Tap Daily Chores to see today’s list. One job at a time!';
 if(/hard|help|lesson|math|read|spell/.test(t))return 'Try “Read to me,” take it one step at a time, and ask a parent if you are still stuck. Mistakes help you learn.';
 if(/good|great|happy|fine/.test(t))return 'Hoo-ray! I love hearing that. Ready to learn something?';
 return 'Hoo! I only know a few things. Ask me about today’s verse, chores, a times problem, or say “joke”.'}
const icon=d=>h('svg',{viewBox:'0 0 24 24','aria-hidden':true},h('path',{d}));
function Home({me}){const admin=me.role==='admin';
 const [now,setNow]=useState(new Date()),[panel,setPanel]=useState(''),[own,setOwn]=useState(null),[count,setCount]=useState(null),[chat,setChat]=useState([]),[find,setFind]=useState(''),[earned,setEarned]=useState('');
 const day=now.toLocaleDateString('en-CA'),base=VERSE(day),verse=own?[own.reference,own.verse]:base;
 useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{db.from('pca_devotions').select('*').eq('day',day).maybeSingle().then(r=>setOwn(r.data));
  const mon=new Date();mon.setDate(mon.getDate()-(mon.getDay()+6)%7);mon.setHours(0,0,0,0);
  let q=db.from('progress').select('lesson_id').gte('completed_at',mon.toISOString());if(!admin)q=q.eq('user_id',me.id);q.then(r=>setCount(r.data?r.data.length:null));
  if(!admin)db.rpc('pca_claim_lesson_rewards').then(r=>r.data>0&&setEarned(`You earned ${r.data*10} coins for finishing lessons!`))},[]);
 const links=[...SUBJECTS.map(s=>[s[1],'subjects.html#'+s[0]]),['Daily devotion','devotion.html'],['Calendar','planner.html#Calendar'],['Grades','planner.html#Grade book'],['Checklist and worksheets','subjects.html#worksheets'],["Quill's Room",'room.html'],...(admin?[['Planner','planner.html#Planner'],['Daily chores','planner.html#Chores'],['Students','planner.html#Students']]:[])];
 const tile=([t,u])=>h('a',{key:t,className:'tile',href:u},t);
 const ask=text=>text.trim()&&setChat(c=>[...c,['You',text],['Quill',quillSays(text,verse)]].slice(-10));
 const toggle=p=>setPanel(panel===p?'':p);
 return h('div',{className:'dash'},
  h('div',{className:'bar'},h('span',{className:'clock'},now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit'})),
   h('span',{className:'date'},now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})),
   h('span',{style:{display:'flex'}},h('button',{'aria-label':'Menu',onClick:()=>toggle('menu')},icon('M3 5h3v3H3zm5 0h13v3H8zM3 11h3v3H3zm5 0h13v3H8zM3 17h3v3H3zm5 0h13v3H8z')),
    h('button',{'aria-label':'Home',onClick:()=>setPanel('')},icon('M12 3 2 12h3v9h5v-6h4v6h5v-9h3z')),
    h('button',{'aria-label':'Search',onClick:()=>toggle('search')},icon('M10 2a8 8 0 1 0 4.9 14.3l5 5 2-2-5-5A8 8 0 0 0 10 2m0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10')))),
  (panel==='menu'||panel==='search')&&h('div',{className:'card',style:{marginTop:'1rem'}},panel==='search'&&h('input',{autoFocus:true,placeholder:'Search…','aria-label':'Search',value:find,onChange:e=>setFind(e.target.value)}),
   links.filter(l=>panel==='menu'||l[0].toLowerCase().includes(find.toLowerCase())).map(tile),panel==='menu'&&h('button',{onClick:()=>db.auth.signOut()},'Sign out')),
  earned&&h('p',{className:'week'},earned),
  h('div',{className:'grid'},
   h('div',{className:'card wide2'},h('svg',{className:'cross',viewBox:'0 0 100 100','aria-hidden':true},h('circle',{cx:50,cy:50,r:50,fill:'#ecb765'}),h('path',{d:'M44 16h13v22h21v13H57v40H44V51H23V38h21z',fill:'#830d4a'})),
    h('h2',null,'Daily devotional'),h('p',{style:{fontSize:'1.4rem',margin:0}},'“'+verse[1]+'”'),h('p',null,h('b',null,verse[0]+(own?'':' (WEB)'))),h('a',{className:'tile',href:'devotion.html',style:{display:'inline-block',padding:'.4rem 1rem'}},admin?'See his answers':'Read your devotion for 5 coins')),
   h('div',{className:'card owlbtn'},h('svg',{viewBox:'0 0 100 110',onClick:()=>toggle('chat'),'aria-hidden':true},h('use',{href:'#owl'})),h('h2',null,`Hello, ${me.first_name}!`),h('button',{onClick:()=>toggle('chat')},'Chat with me')),
   h('div',{className:'card'},h('h2',null,admin?'His lessons':'Your subjects'),SUBJECTS.map(([k,n,c])=>h('a',{key:k,className:'tile',href:'subjects.html#'+k,style:{background:c,color:k==='writing'?'#070b0f':'#fff'}},n))),
   h('div',{className:'card'},h('h2',null,admin?'Parent tools':'My day'),(admin?[['Calendar','planner.html#Calendar'],['Planner','planner.html#Planner'],['Grade book','planner.html#Grade book'],['Daily chores','planner.html#Chores']]:[['Calendar','planner.html#Calendar'],['Grades','planner.html#Grade book'],['Checklist','subjects.html#worksheets'],['Daily chores','planner.html#Calendar']]).map(tile)),
   h('div',{className:'card'},h('svg',{viewBox:'0 0 24 24',style:{width:'8rem',fill:'#faf5f3'},'aria-hidden':true},h('path',{d:'M12 2 1 11h3v11h16V11h3l-4-3.300V3h-3v2.6z'})),h('h2',null,'Quill’s Room'),h('a',{className:'tile',href:'room.html'},'Enter'))),
  h('div',{className:'week'},count===null?'Start a subject to see this week’s progress.':`${admin?'Lessons finished this week':'You finished this many lessons this week'}: ${count} ${'★'.repeat(Math.min(count,10))}`),
  h('p',{style:{textAlign:'center'}},admin?[['accounts','Accounts, assignments and backup'],['curriculum','Curriculum list']].map(([k,t])=>h('button',{key:k,className:'alt',onClick:()=>toggle(k)},t)):h('button',{className:'alt',onClick:()=>toggle('week')},'This week’s assignments'),h('button',{className:'alt',onClick:()=>db.auth.signOut()},'Sign out')),
  panel==='accounts'&&h(Admin),panel==='curriculum'&&h(Curriculum),panel==='week'&&h(Week,{me}),
  panel==='chat'&&h('div',{className:'chat',role:'dialog','aria-label':'Chat with Quill'},h('b',null,'Quill'),h('button',{className:'alt',style:{float:'right'},onClick:()=>setPanel('')},'Close'),
   h('div',{'aria-live':'polite'},[['Quill',`Hi ${me.first_name}! How are you doing today?`],...chat].map(([w,t],i)=>h('p',{key:i},h('b',null,w+': '),t))),
   ['Today’s verse','My chores','Tell me a joke'].map(q=>h('button',{key:q,className:'alt',onClick:()=>ask(q)},q)),
   h('input',{placeholder:'Type and press Enter','aria-label':'Message to Quill',onKeyDown:e=>{if(e.key==='Enter'){ask(e.target.value);e.target.value=''}}})))}
