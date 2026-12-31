/* shared school header, tabs and celebrations */
(()=>{let role='';try{role=localStorage.getItem('pca-role')||''}catch(e){}
const admin=role==='admin';if(admin)document.documentElement.classList.add('admin');
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="school.css">');
if(admin)document.body.classList.add('admin');
const links=[['/','🏠 Home'],['devotion.html','Devotion'],['subjects.html#math','Math'],['subjects.html#reading','Reading'],['subjects.html#writing','Writing'],['subjects.html#life','Life Skills'],['subjects.html#worksheets','Worksheets'],['planner.html#Calendar','Calendar'],['planner.html#Grade book',admin?'Grade book':'Report card'],...(admin?[['planner.html#Planner','Planner']]:[['room.html',"Quill’s Room"]])];
const top=document.createElement('div');top.className='crestbar';top.innerHTML='<img src="logo.png" alt=""><span><b>Providence Christian Academy</b><small></small></span>';top.querySelector('small').textContent=admin?'ADMINISTRATION OFFICE':'STUDENT PORTAL';
const owl=document.createElement('span');owl.className='flyer';owl.textContent='🦉';owl.style.fontSize='1.8rem';owl.setAttribute('aria-hidden','true');top.append(owl);
const bar=document.createElement('nav');bar.className='tabs';
links.forEach(([u,t])=>{const a=document.createElement('a');a.href=u;a.textContent=t;bar.append(a)});
const mark=()=>{const here=location.pathname.split('/').pop()+decodeURIComponent(location.hash);bar.querySelectorAll('a').forEach(a=>a.classList.toggle('here',a.getAttribute('href')===here))};
addEventListener('hashchange',()=>{mark();if(admin)document.body.classList.add('admin')});mark();
new MutationObserver(()=>{if(admin&&!document.body.classList.contains('admin'))document.body.classList.add('admin')}).observe(document.body,{attributes:true,attributeFilter:['class']});
document.querySelector('header').before(top,bar);
window.confetti=()=>{for(let i=0;i<70;i++){const c=document.createElement('i');c.className='confetti';c.style.cssText=`left:${Math.random()*100}%;background:${['#830d4a','#ecb765','#1c487f','#24743f','#d65f0e'][i%5]};animation-delay:${Math.random()}s`;document.body.append(c);setTimeout(()=>c.remove(),4000)}}})();
