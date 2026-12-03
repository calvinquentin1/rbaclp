
document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>document.querySelector('nav.main').classList.toggle('open')));
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.querySelectorAll('form.demo').forEach(f=>{
  const box=f.closest('.formbox'), s1=box.querySelector('.step1'), s2=box.querySelector('.step2');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(f), name=(d.get('name')||'').trim().split(' ')[0]||'there', svc=d.get('service')||'your request';
    const issue=(d.get('message')||'').trim();
    s2.querySelector('.nm').textContent=name;
    const p=s2.querySelector('.phone .msgs');
    const first='Hi '+esc(name)+', this is Diligent Professional Services. We got your '+esc(svc.toLowerCase())+' request. Johnnie is on a job right now and will give you a call shortly.';
    const second='So he comes prepared: what’s going on, what’s the address, and what time works best for a call?';
    p.innerHTML='<div class="typing"><i></i><i></i><i></i></div>';
    s1.classList.add('hide'); s2.classList.add('show');
    box.scrollIntoView({behavior:'smooth',block:'start'});
    setTimeout(()=>{p.innerHTML='<div class="bub them">'+first+'</div><div class="typing"><i></i><i></i><i></i></div>'},1100);
    setTimeout(()=>{p.innerHTML='<div class="bub them">'+first+'</div><div class="bub them">'+second+'</div>'+(issue?'<div class="bub you">'+esc(issue)+'</div>':'')},2300);
  });
  box.querySelector('.again').addEventListener('click',()=>{f.reset();s2.classList.remove('show');s1.classList.remove('hide')});
});
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  const c=b.dataset.c;document.querySelectorAll('.posts .post').forEach(p=>p.style.display=(c==='all'||p.dataset.c===c)?'':'none');
}));
