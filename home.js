/* PCA home page. Uses db, h, useState, useEffect, Week, Admin, Rewards from index.html */
const CSS=`main:has(.dash){max-width:72rem;padding-top:.5rem}.dash{font-family:"Libre Franklin",system-ui,sans-serif}
.bar{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between;background:#1c487f;color:#faf5f3;border-radius:.8rem;padding:.6rem 1rem}
.clock{background:#faf5f3;color:#1c487f;font:800 1.6rem ui-monospace,monospace;border-radius:.6rem;padding:0 .7rem}.date{font-weight:900;font-size:clamp(1.1rem,3vw,1.8rem);text-transform:uppercase}
.bar button{background:none;border:0;box-shadow:none;padding:.3rem;margin:0}.bar svg{width:2rem;height:2rem;fill:#faf5f3;display:block}
.card{background:#830d4a;color:#faf5f3;border-radius:1rem;padding:1.1rem;text-align:center;position:relative;overflow:hidden;box-shadow:0 8px 0 #ecb765;animation:in .6s backwards;transition:transform .2s}
.tile{display:block;border-radius:.8rem;padding:.5rem;margin:.45rem 0;background:#faf5f3;color:#830d4a;font-weight:900;font-size:1.1rem;text-decoration:none;text-align:center;position:relative}.tile:hover,.tile:focus{animation:wig .4s}
.card button{background:#faf5f3;color:#830d4a;border-color:#faf5f3}
.chat{position:fixed;right:1rem;bottom:1rem;width:min(22rem,92vw);background:#fff;border:4px solid #830d4a;border-radius:1rem;padding:.8rem;z-index:40;animation:in .3s}.chat div{max-height:14rem;overflow:auto}
body.admin{background:#eef1f6}body.admin>header{background:#14213d;box-shadow:none;padding:.6rem}
.office{display:grid;grid-template-columns:14rem 1fr;gap:1rem;margin-top:1rem}@media(max-width:46rem){.office{grid-template-columns:1fr}}
.side{background:#14213d;border-radius:.6rem;padding:.6rem;align-self:start}.side a,.side button{display:block;width:100%;box-sizing:border-box;text-align:left;background:none;border:0;box-shadow:none;color:#fff;text-decoration:none;font:600 1rem system-ui;padding:.5rem .6rem;border-radius:.4rem;cursor:pointer;margin:0}.side a:hover,.side button:hover{background:#2f4470}.side h3{color:#ecb765;font-size:.75rem;letter-spacing:.1em;margin:.8rem .6rem .2rem}
.panel{background:#fff;border:1px solid #d5dbe6;border-radius:.6rem;padding:1rem;margin-bottom:1rem;font-family:system-ui;animation:in .35s}.panel h2{font:700 1.15rem system-ui;margin:0 0 .5rem;color:#14213d}.stats{display:flex;flex-wrap:wrap;gap:.6rem}.stat{flex:1;min-width:8rem;background:#f3f5f9;border-radius:.5rem;padding:.5rem;text-align:center}.stat b{display:block;font-size:1.5rem;color:#14213d}.panel input{width:100%}
@keyframes in{from{opacity:0;transform:translateY(30px) scale(.95)}}@keyframes float{50%{transform:translateY(-10px) rotate(4deg)}}@keyframes wig{25%{transform:rotate(-2deg) scale(1.04)}75%{transform:rotate(2deg)}}

/* student page */
body.student,body:not(.student):not(.admin){background:#12305a}
body.student>header{padding:.7rem 1rem;box-shadow:none}
.student .dash{color:#faf5f3}.student main{padding-top:1rem}
.student .bar{background:none;padding:0 0 .8rem}.student .clock{background:none;color:#ecb765;font:900 1.3rem "Libre Franklin",sans-serif;padding:0;font-variant-numeric:tabular-nums}.student .date{font-size:1.1rem;text-transform:none;font-weight:600}
.student .bar button{min-width:44px;min-height:44px;display:grid;place-items:center}
.sky{position:relative;border-radius:1.6rem;overflow:hidden;min-height:25rem;display:grid;align-items:center;background:#1c487f}
.sky>svg{position:absolute;inset:0;width:100%;height:100%}
.hi{position:relative;padding:2rem clamp(1.2rem,4vw,3rem);max-width:31rem}
.hi h1{font:900 clamp(2.1rem,5.5vw,3.4rem)/1.02 "Libre Franklin",sans-serif;color:#fff;margin:0 0 .6rem;text-wrap:balance}.hi p{font-size:1.15rem;margin:0 0 1.1rem;font-weight:600}
.go{display:inline-block;background:#ecb765;color:#3a0520;font-weight:900;font-size:1.2rem;text-decoration:none;border-radius:999px;padding:.8rem 1.6rem;box-shadow:0 5px 0 #a8702a;transition:transform .15s}.go:hover{transform:translateY(-2px)}.go:active{transform:translateY(4px);box-shadow:0 1px 0 #a8702a}
.purse{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin-top:1.3rem;font-weight:900}.purse b{color:#ffd48c}
.bird{position:absolute;right:1.5%;bottom:13%;width:clamp(6rem,13vw,9.5rem);background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;animation:float 3.5s ease-in-out infinite}.bird svg{width:100%;display:block}
.route{list-style:none;margin:-2.2rem clamp(0rem,2vw,1.5rem) 0;padding:1.2rem .8rem;position:relative;background:#faf5f3;color:#070b0f;border-radius:1.4rem;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
.route li{position:relative}.route li+li:before{content:"";position:absolute;top:2rem;right:calc(50% + 2.3rem);width:calc(100% - 4.6rem);border-top:5px dotted #d9c3a2}.route li.lit:before{border-color:#24743f;border-top-style:solid}
.route a{display:grid;justify-items:center;gap:.35rem;text-align:center;text-decoration:none;color:inherit;font-weight:900;line-height:1.15;border-radius:1rem;padding:0 .2rem .3rem}
.dot{width:4rem;height:4rem;border-radius:50%;display:grid;place-items:center;background:var(--c);transition:transform .2s}.dot svg{width:2.1rem;height:2.1rem;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.route a:hover .dot{transform:translateY(-4px) scale(1.06)}
.route small{font-weight:600;font-size:.9rem;color:#4c5560}.route .now .dot{outline:4px solid #830d4a;outline-offset:4px}.route .now small{color:#830d4a;font-weight:900}.route .lit small{color:#1c5f33}.dark svg{stroke:#2b2200}
@media(max-width:46rem){.route{grid-auto-flow:row;margin-inline:.6rem;gap:.8rem}.route a{grid-template-columns:4rem 1fr;justify-items:start;text-align:left;column-gap:1rem;row-gap:0;padding:0 .4rem}.dot{grid-row:span 2}.route a>span:nth-child(2){align-self:end;font-size:1.15rem}.route li+li:before{top:-.8rem;left:2.2rem;right:auto;width:0;height:.8rem;border-top:0;border-left:5px dotted #d9c3a2}.route li.lit:before{border-left-style:solid}.sky{align-items:start;padding-bottom:16rem}.sky>svg{inset:auto 0 0;height:16rem}.bird{right:2%;bottom:2.6rem;width:5.5rem}.student .date{order:3;flex-basis:100%}.student .bar{row-gap:0}.hi{padding-bottom:0}}
.news{background:#ecb765;color:#3a0520;border-radius:1rem;padding:.7rem 1.1rem;font-weight:900;margin:0 0 .8rem}
.duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1.2rem;margin:1.4rem 0}
.door{display:flex;flex-direction:column;border-radius:1.4rem;overflow:hidden;text-decoration:none;color:#fff;background:#830d4a;transition:transform .2s}.door:hover{transform:translateY(-4px)}.door>svg,.door>img{width:100%;aspect-ratio:16/8;object-fit:cover;display:block}
.door div{padding:1rem 1.3rem 1.2rem}.student .duo h2{font:900 1.6rem/1.1 "Libre Franklin",sans-serif;color:inherit;margin:0 0 .3rem}.door p{margin:0;font-weight:600}.door.shut img{filter:grayscale(1) brightness(.6)}.door.shut{cursor:default}.door.shut:hover{transform:none}
.verse{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;background:#faf5f3;color:#070b0f;border-radius:1.4rem;padding:1.6rem}.verse blockquote{font:600 clamp(1.5rem,3.6vw,2.3rem)/1.25 "EB Garamond",Georgia,serif;margin:0 0 .6rem;color:#830d4a}.verse p{margin:0 0 1rem;font-weight:900}.verse .go{font-size:1.05rem;padding:.6rem 1.2rem}
.desk{background:#1c487f;border-radius:1.4rem;padding:1.6rem}.desk a,.desk button{display:flex;align-items:center;gap:.7rem;width:100%;min-height:48px;color:#fff;font:600 1.1rem "Libre Franklin",sans-serif;text-decoration:none;background:none!important;border:0!important;border-top:1px solid #4a70a3!important;border-radius:0!important;box-shadow:none!important;padding:.3rem 0;margin:0;cursor:pointer;text-align:left}.desk a:hover,.desk button:hover{color:#ffd48c}.desk svg{width:1.5rem;height:1.5rem;fill:none;stroke:#ecb765;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.days{display:flex;gap:.4rem;margin:0 0 .8rem}.days span{flex:1;text-align:center;font-weight:900;border-radius:.6rem;padding:.35rem 0;background:#12305a}.days .yes{background:#ecb765;color:#3a0520}
.student .sheet{background:#faf5f3;color:#070b0f;border-radius:1.4rem;padding:1.3rem;margin-top:1.2rem}.student .chat{color:#070b0f}.student .chat button{font-size:.95rem}
.student :focus-visible,.go:focus-visible{outline:3px solid #ffd48c;outline-offset:3px}.route a:focus-visible,.verse :focus-visible,.sheet :focus-visible,.chat :focus-visible{outline-color:#1c487f}
/* sign in */
body:not(.student):not(.admin){color:#faf5f3;min-height:100vh;background:linear-gradient(#12305a,#1c487f 55%,#7a2a5c) no-repeat}body:not(.student):not(.admin) .box{color:#070b0f;border:0;border-radius:1.4rem;padding:1.6rem;box-shadow:none;margin:0}
.hero{border-bottom:0}@media(min-width:52rem){main:has(.hero){max-width:60rem}main>div:has(>.hero){display:grid;grid-template-columns:1fr 1fr;gap:2rem;align-items:center;min-height:55vh}main .hero{flex-direction:column;background:none;text-align:center}main .hero svg{width:14rem}main .hero h1{font:900 3.4rem/1 "Libre Franklin",sans-serif;margin-bottom:1rem}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@600;900&display=swap" rel="stylesheet"><style>'+CSS+'</style>');
const SUBJECTS=[['math','Math','#24743f','math'],['reading','Reading','#1c5fb8','read'],['writing','Spelling & Writing','#f2c200','write'],['life','Life Skills','#d65f0e','life']];
/* Quill's chat: ready-made answers that stay on this device. It is not AI. */
function quillSays(t,verse){t=t.toLowerCase();
 if(/suicid|kill|hurt|\bdie\b|unsafe|abuse/.test(t))return 'That is important. Please tell a parent or another adult you trust right now. You can also call or text 988. If you are in danger, call 911.';
 const m=t.match(/(\d+)\s*(x|×|\*|times)\s*(\d+)/);if(m)return `${m[1]} × ${m[3]} means ${m[1]} groups of ${m[3]}. Draw the groups and count. What do you get?`;
 if(/verse|bible|god|devotion/.test(t))return `Today’s verse is ${verse[0]}: ${verse[1]}`;
 if(/sad|mad|angry|worried|scared|bad|tired/.test(t))return 'I’m sorry today feels hard. Take a slow breath, and tell a parent how you feel. They want to know.';
 if(/joke/.test(t))return 'Why did the owl invite friends over? He didn’t want to be owl by himself!';
 if(/chore/.test(t))return 'Tap Calendar to see today’s chores. One job at a time!';
 if(/hard|help|lesson|math|read|spell/.test(t))return 'Try “Read to me,” take it one step at a time, and ask a parent if you are still stuck. Mistakes help you learn.';
 if(/good|great|happy|fine/.test(t))return 'Nice. I love hearing that. Ready to learn something?';
 return 'I only know a few things. Ask me about today’s verse, chores, a times problem, or say “joke”.'}
const icon=d=>h('svg',{viewBox:'0 0 24 24','aria-hidden':true},h('path',{d}));
const safe=(u,fallback)=>/^https:\/\/classroom\.google\.com\//.test(u||'')?u:fallback;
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
 return h('div',{className:'card',style:{margin:'0 0 1rem'}},panel==='search'&&h('input',{autoFocus:true,placeholder:'Search…','aria-label':'Search',value:find,onChange:e=>setFind(e.target.value)}),list.map(([t,u])=>h('a',{key:t,className:'tile',href:u},t)),panel==='menu'&&h('button',{onClick:()=>db.auth.signOut()},'Sign out'))}
function Home({me}){try{localStorage.setItem('pca-role',me.role)}catch(e){}
 useEffect(()=>{const admin=me.role==='admin',img=document.querySelector('body>header img'),was=img&&[img.getAttribute('src'),img.alt,img.getAttribute('style')];
  document.body.classList.toggle('admin',admin);document.body.classList.toggle('student',!admin);if(img){img.src=admin?'logo-admin.png':'logo-student.png';img.alt=admin?'PCA Administration':'Providence for Students';img.style.cssText=`height:auto;width:min(${admin?'18rem':'20rem'},75vw)`}
  return()=>{document.body.classList.remove('admin','student');if(img){img.src=was[0];img.alt=was[1];was[2]?img.setAttribute('style',was[2]):img.removeAttribute('style')}}},[me.role]);
 return h(me.role==='admin'?Office:Student,{me})}

/* ---------- student page ---------- */
const LINE={devotion:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14M7.5 8.5v5M5.5 10.500h4',math:'M5 4h14v16H5zM8 7.500h8M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01',reading:'M4 5h5v15H4zM9 5h4v15H9zM13.500 6l4-1 3.500 14-4 1zM4 9h5M9 9h4',writing:'M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4',life:'M14.500 6.500a4.500 4.500 0 0 0-6 5.500L3 17.500 6.500 21l5.500-5.500a4.500 4.500 0 0 0 5.500-6l-3 3-3-1-1-3z',chores:'M4 6l2 2 3-3M4 13l2 2 3-3M12 7h8M12 14h8M4 20h16',check:'M5 12.500l5 5L20 7',cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',doc:'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7',cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',chart:'M4 20h16M7 16v-5M12 16V6M17 16v-8',list:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',week:'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',out:'M10 4H5v16h5M14 8l4 4-4 4M18 12H9'};
const raw=(tag,props,html)=>h(tag,{...props,dangerouslySetInnerHTML:{__html:html}});
/* The school picture changes with the time of day. */
function campus(hour){const s=hour<6||hour>=19?['#0c2142','#1c487f','#f4ead2',0]:hour<10?['#1c487f','#e79a6b','#ffd48c',1]:hour<16?['#1c487f','#5f9bd0','#ffe2a0',1]:['#1c3f73','#c9566b','#ffc070',1];
 const night=!s[3],glass=night||hour>=16?'#ffd48c':'#cfe3ee',win=(x,y)=>`<path d="M${x} ${y+40}v-26a12 12 0 0 1 24 0v26z" fill="${glass}"/><path d="M${x+12} ${y+2}v38M${x} ${y+20}h24" stroke="#5d0834" stroke-width="2.500"/>`;
 const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 0h10v-34h-10z" fill="#4a2b1c"/><circle cy="-62" r="36" fill="#2b6b45"/><path d="M0-98a36 36 0 0 1 0 72 44 44 0 0 0 0-72z" fill="#1f5236"/></g>`;
 return `<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${s[0]}"/><stop offset=".85" stop-color="${s[1]}"/></linearGradient></defs><rect width="1200" height="460" fill="url(#sk)"/>
${night?[[640,60],[720,110],[560,130],[980,50],[1120,120],[860,40],[1040,150],[480,50]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.500" fill="#fff"/>`).join(''):`<g fill="#fff" opacity=".75"><path d="M560 120q10-26 38-18 16-28 44-8 34-4 32 26z"/><path d="M1040 90q8-20 30-14 14-20 34-4 26-2 24 18z"/></g>`}
<circle cx="${night?1090:1000}" cy="${night?80:hour<16?70:190}" r="34" fill="${s[2]}"/>${night?`<circle cx="1104" cy="70" r="29" fill="#11294f"/>`:''}
<path d="M0 350Q200 280 420 330T820 310T1200 330V460H0Z" fill="#285c63"/><path d="M0 390Q300 330 620 372T1200 360V460H0Z" fill="#2f7a4c"/>
<g transform="translate(610 128)"><path d="M0 100h380v150H0z" fill="#93164f"/><path d="M250 100h130v150H250z" fill="#7a0f42"/><path d="M-12 100 26 62h328l38 38z" fill="#3b4a66"/><path d="M130 40h120v210H130z" fill="#a51e5c"/><path d="M190 40h60v210h-60z" fill="#8b1549"/><path d="M118 44 190-8l72 52z" fill="#ecb765"/><path d="M190-8l72 52h-72z" fill="#cf9443"/><path d="M190-8v-52" stroke="#faf5f3" stroke-width="4"/><path d="M192-60h44l-10 12 10 12h-44z" fill="#ecb765"/><circle cx="190" cy="84" r="21" fill="#faf5f3" stroke="#ecb765" stroke-width="5"/><path d="M190 72v12l9 6" stroke="#830d4a" stroke-width="3.500" fill="none"/>
${[18,58,98].map(x=>win(x-6,122)+win(x-6,186)).join('')}${[270,310,350].map(x=>win(x-6,122)+win(x-6,186)).join('')}<path d="M162 250v-62a28 28 0 0 1 56 0v62z" fill="#5d0834"/><path d="M168 250v-60a22 22 0 0 1 44 0v60z" fill="${glass}"/><path d="M190 168v82" stroke="#5d0834" stroke-width="4"/><path d="M148 250h84v8h-84zM140 258h100v8H140z" fill="#e8dcd0"/></g>
<path d="M750 394h100Q900 430 960 460H640Q700 430 750 394Z" fill="#e6cfa8"/>${tree(570,392,1)}${tree(1040,396,1.15)}${tree(1140,420,.9)}<path d="M0 440Q300 410 640 460H0Z" fill="#256640"/>`}
const ROOM=`<rect width="640" height="320" fill="#5d0834"/><path d="M0 240h640v80H0z" fill="#8a5434"/><path d="M0 240h640v8H0z" fill="#5f3522"/><rect x="60" y="46" width="150" height="130" rx="75" fill="#4a2618"/><rect x="69" y="55" width="132" height="112" rx="56" fill="#1c487f"/><circle cx="160" cy="92" r="17" fill="#f4ead2"/><path d="M135 55v112M69 112h132" stroke="#4a2618" stroke-width="6"/><path d="M430 120h150v10H430z" fill="#4a2618"/>${['#ecb765','#1c5fb8','#d65f0e','#faf5f3','#24743f','#ecb765','#b9476a'].map((c,i)=>`<rect x="${438+i*15}" y="${72+(i*11)%18}" width="13" height="${48-(i*11)%18}" fill="${c}"/>`).join('')}<ellipse cx="320" cy="284" rx="190" ry="26" fill="#1c487f"/><ellipse cx="320" cy="284" rx="160" ry="18" fill="none" stroke="#ecb765" stroke-width="5"/><path d="M215 272q-14-62 50-68 55 22 110 0 64 6 50 68-105 24-210 0z" fill="#d65f0e"/><use href="#owl" x="252" y="66" width="136" height="150"/><path d="M520 262h74V158l-10-10h-54l-10 10z" fill="#17484e"/><path d="M529 168h56v44h-56z" fill="#0f2c48"/><path d="M557 176l5 9 10 1-7 7 2 10-10-5-9 5 2-10-8-7 10-1z" fill="#ecb765"/>`;
function Student({me}){const day=new Date().toLocaleDateString('en-CA'),d=useData(me,day,0),[panel,setPanel]=useState(''),[chat,setChat]=useState([]),[earned,setEarned]=useState('');
 useEffect(()=>{db.rpc('pca_claim_lesson_rewards').then(r=>r.data>0&&setEarned(`You earned ${r.data*10} coins for finishing lessons!`));db.rpc('pca_claim_rooms').then(r=>r.data>0&&setEarned('You unlocked a new room for Quill!'))},[]);
 const base=VERSE(day),verse=d&&d.own?[d.own.reference,d.own.verse]:base;
 let items=[],done=0,mine=[];
 if(d){mine=d.progress.filter(p=>p.user_id===me.id&&p.completed_at);const ch=choresFor(d,me.id,day);
  items=[['Devotion','devotion.html','#830d4a',d.log.some(x=>x.user_id===me.id&&x.day===day),'devotion'],...SUBJECTS.map(([k,n,c,p])=>[n,'subjects.html#'+k,c,mine.some(x=>local(x.completed_at)===day&&(x.lesson_id.startsWith(p+'-')||(p==='math'&&x.lesson_id==='math-1-1'))),k]),...(ch.all?[[`Chores, ${ch.done} of ${ch.all}`,'planner.html#Calendar','#1c487f',ch.done===ch.all,'chores']]:[])];done=items.filter(x=>x[3]).length}
 const all=items.length&&done===items.length,coins=d&&d.wallets.find(w=>w.user_id===me.id),next=items.find(x=>!x[3]),hour=new Date().getHours();
 const shut=!!d&&/^y/i.test(d.set.game_lock||'')&&!all;
 useEffect(()=>{if(all&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const t=setTimeout(()=>{for(let i=0;i<60;i++){const c=document.createElement('i');c.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}%;width:10px;height:14px;z-index:99;pointer-events:none;background:${['#faf5f3','#ecb765','#d65f0e','#24743f'][i%4]};transition:transform 2.5s ease-in ${Math.random()}s`;document.body.append(c);requestAnimationFrame(()=>requestAnimationFrame(()=>c.style.transform='translateY(110vh) rotate(700deg)'));setTimeout(()=>c.remove(),4000)}},500);return()=>clearTimeout(t)}},[all]);
 const ask=t=>t.trim()&&setChat(c=>[...c,['You',t],['Quill',quillSays(t,verse)]].slice(-10));
 const monday=new Date(weekStart()+'T12:00'),week=['M','T','W','T','F'].map((n,i)=>{const x=new Date(monday);x.setDate(x.getDate()+i);return[n,mine.some(p=>local(p.completed_at)===local(x)),x.toLocaleDateString('en-US',{weekday:'long'})]});
 const link=(k,t,href,out)=>h('a',{key:t,href,...(out?{target:'_blank',rel:'noopener'}:{})},icon(LINE[k]),t);
 return h('div',{className:'dash'},h(TopBar,{panel,setPanel}),
  (panel==='menu'||panel==='search')&&h(Finder,{panel,extra:[["Quill's Room",'room.html'],...(shut?[]:[['Haywire Valley','haywire.html']])]}),
  d&&d.set.announcement&&h('p',{className:'news'},d.set.announcement),earned&&h('p',{className:'news',role:'status'},earned),
  h('section',{className:'sky',style:{background:hour<6||hour>=19?'#0c2142':hour<16?'#1c487f':'#1c3f73'}},raw('svg',{viewBox:'0 0 1200 460',preserveAspectRatio:'xMaxYMax slice','aria-hidden':true},campus(hour)),
   h('div',{className:'hi'},h('h1',null,all?`Done for the day, ${me.first_name}!`:`${hour<12?'Good morning':hour<17?'Good afternoon':'Good evening'}, ${me.first_name}`),
    h('p',null,!d?'Getting your day ready…':all?'Everything is finished. Go enjoy it.':done?`${done} down, ${items.length-done} to go.`:`${items.length} stops today. First one is ${next[0]}.`),
    d&&(next?h('a',{className:'go',href:next[1]},`${done?'Keep going':'Start'}: ${next[0].split(',')[0]}`):h('a',{className:'go',href:'haywire.html'},'Play Haywire Valley')),
    coins&&h('div',{className:'purse'},h('span',null,h('b',null,coins.coins),' coins'),h('span',null,'Level ',h('b',null,coins.level)))),
   h('button',{className:'bird','aria-label':'Chat with Quill',onClick:()=>setPanel('chat')},h('svg',{viewBox:'0 0 100 110','aria-hidden':true},h('use',{href:'#owl'})))),
  items.length>0&&h('ol',{className:'route','aria-label':'Today’s stops'},items.map(x=>h('li',{key:x[4],className:x[3]?'lit':x===next?'now':''},h('a',{href:x[1]},h('span',{className:'dot'+(x[4]==='writing'?' dark':''),style:{'--c':x[2]}},icon(LINE[x[3]?'check':x[4]])),h('span',null,x[0]),h('small',null,x[3]?'Done':x===next?'You’re here':'To do'))))),
  h('div',{className:'duo'},
   h(shut?'div':'a',{className:'door'+(shut?' shut':''),...(shut?{}:{href:'haywire.html'})},h('img',{src:'haywire.jpg',alt:'A tractor driving through a blocky valley full of runaway machines'}),h('div',null,h('h2',null,'Haywire Valley'),h('p',null,shut?'Opens when today’s stops are done.':'Fix the machines. Build your crew. Beat the bosses.'))),
   h('a',{className:'door',href:'room.html'},raw('svg',{viewBox:'0 0 640 320',preserveAspectRatio:'xMidYMid slice','aria-hidden':true},ROOM),h('div',null,h('h2',null,'Quill’s Room'),h('p',null,'Spend your coins and set it up your way.')))),
  h('div',{className:'duo'},
   h('section',{className:'verse'},h('h2',null,'Today’s verse'),h('blockquote',null,'“'+verse[1]+'”'),h('p',null,verse[0]+(d&&d.own?'':' (WEB)')),h('a',{className:'go',href:'devotion.html'},'Open devotion, 5 coins')),
   h('section',{className:'desk'},h('h2',null,'Your desk'),h('div',{className:'days',role:'img','aria-label':'Days with a finished lesson this week: '+(week.filter(x=>x[1]).map(x=>x[2]).join(', ')||'none yet')},week.map(([n,ok],i)=>h('span',{key:i,className:ok?'yes':''},n))),
    h('button',{onClick:()=>setPanel(panel==='week'?'':'week')},icon(LINE.week),'This week’s assignments'),link('cap','Google Classroom',safe(d&&d.set.classroom,'https://classroom.google.com/'),1),link('doc','New Google Doc','https://docs.google.com/document/create',1),link('cal','Calendar and chores','planner.html#Calendar'),link('chart','Report card','planner.html#Grade book'),link('list','Binder checklist','subjects.html#worksheets'),h('button',{onClick:()=>db.auth.signOut()},icon(LINE.out),'Sign out'))),
  panel==='week'&&h('div',{className:'sheet',ref:e=>{if(e&&!e.dataset.seen){e.dataset.seen=1;e.scrollIntoView({block:'start'})}}},h(Week,{me})),
  panel==='chat'&&h('div',{className:'chat',role:'dialog','aria-label':'Chat with Quill'},h('b',null,'Quill'),h('button',{className:'alt',style:{float:'right'},onClick:()=>setPanel('')},'Close'),
   h('div',{'aria-live':'polite'},[['Quill',`Hi ${me.first_name}! How are you doing today?`],...chat].map(([w,t],i)=>h('p',{key:i},h('b',null,w+': '),t))),
   ['Today’s verse','My chores','Tell me a joke'].map(q=>h('button',{key:q,className:'alt',onClick:()=>ask(q)},q)),
   h('input',{placeholder:'Type and press Enter','aria-label':'Message to Quill',onKeyDown:e=>{if(e.key==='Enter'){ask(e.target.value);e.target.value=''}}})))}

/* ---------- administrator page ---------- */
function Setting({d,k,label,hint,check,reload}){const [v,setV]=useState(d.set[k]||''),[msg,setMsg]=useState('');
 const save=async()=>{const t=v.trim();if(t&&check&&!check.test(t))return setMsg(hint);const {error}=await db.from('pca_settings').upsert({key:k,value:t},{onConflict:'key'});setMsg(error?'Not saved: '+error.message:'Saved.');if(!error)reload()};
 return h('label',null,label,h('input',{value:v,onChange:e=>setV(e.target.value)}),h('button',{onClick:save},'Save'),h('span',{role:'status'},msg))}
function Office({me}){const day=new Date().toLocaleDateString('en-CA'),[round,setRound]=useState(0),d=useData(me,day,round),[panel,setPanel]=useState('');
 const reload=()=>setRound(round+1),students=d?d.profiles.filter(p=>p.role==='student'):[];
 const nav=(t,u)=>h('a',{key:t,href:u},t),btn=(t,p)=>h('button',{key:p,onClick:()=>{setPanel(panel===p?'':p);reload()}},t);
 return h('div',{className:'dash'},h(TopBar,{panel,setPanel}),(panel==='menu'||panel==='search')&&h(Finder,{panel,extra:[['Planner','planner.html#Planner'],['Daily chores','planner.html#Chores'],['Students','planner.html#Students'],['Haywire Valley','haywire.html']]}),
  h('div',{className:'office'},
   h('div',{className:'side'},h('h3',null,'DASHBOARD'),btn('Overview',''),h('h3',null,'CURRICULUM'),SUBJECTS.map(([k,n])=>nav(n+' lessons','subjects.html#'+k)),nav('Worksheets','subjects.html#worksheets'),nav('Devotions','planner.html#Devotions'),
    h('h3',null,'RECORDS'),nav('Calendar','planner.html#Calendar'),nav('Planner','planner.html#Planner'),nav('Grade book','planner.html#Grade book'),nav('Assignments','planner.html#Assignments'),nav('Daily chores','planner.html#Chores'),
    h('h3',null,'MANAGE'),btn('Coins and rooms','rewards'),btn('Announcement, Google and game','settings'),btn('Accounts and backup','accounts'),h('button',{onClick:()=>db.auth.signOut()},'Sign out')),
   h('div',null,
    !d&&h('p',null,'Loading…'),
    d&&!panel&&students.map(s=>{const mine=d.progress.filter(p=>p.user_id===s.id&&p.completed_at),w=d.wallets.find(x=>x.user_id===s.id),ch=choresFor(d,s.id,day),dev=d.log.find(x=>x.user_id===s.id&&x.day===day),written=mine.filter(p=>p.state&&p.state.writing).sort((a,b)=>b.completed_at.localeCompare(a.completed_at)).slice(0,3);
     return h('div',{key:s.id,className:'panel'},h('h2',null,`${s.first_name} · today`),h('div',{className:'stats'},[['Lessons today',mine.filter(p=>local(p.completed_at)===day).length],['Lessons this week',mine.filter(p=>local(p.completed_at)>=weekStart()).length],['Devotion',dev?'Done':'Not yet'],['Chores',ch.all?`${ch.done}/${ch.all}`:'None set'],['Coins',w?w.coins:0]].map(([a,b])=>h('div',{key:a,className:'stat'},h('b',null,String(b)),a))),
      dev&&h('p',null,h('b',null,'Devotion answer: '),dev.answer),written.length>0&&h('h2',{style:{marginTop:'.8rem'}},'Latest writing to check'),written.map(p=>h('p',{key:p.lesson_id},h('b',null,local(p.completed_at)+': '),p.state.writing)))}),
    d&&panel==='rewards'&&students.map(s=>h('div',{key:s.id,className:'panel'},h('h2',null,s.first_name),h(Rewards,{student:s.id,open:true}))),
    d&&panel==='settings'&&h('div',{className:'panel'},h('h2',null,'Announcement, Google and game'),h(Setting,{d,k:'announcement',label:'Announcement on his home page',reload}),h(Setting,{d,k:'classroom',label:'His Google Classroom class link',hint:'Paste a link that starts with https://classroom.google.com/',check:/^https:\/\/classroom\.google\.com\//,reload}),h(Setting,{d,k:'game_lock',label:'Keep Haywire Valley locked until the day’s work is done? Type yes or no',hint:'Type yes or no',check:/^(yes|no)$/i,reload})),
    panel==='accounts'&&h(Admin))))}
