document.addEventListener('DOMContentLoaded',()=>{
  const menuBtn=document.querySelector('.menu-btn');const nav=document.querySelector('.nav-links');
  if(menuBtn&&nav){menuBtn.addEventListener('click',()=>nav.classList.toggle('open'))}
  const path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===path)a.classList.add('active')});
  document.querySelectorAll('[data-filter-group]').forEach(group=>{
    const buttons=group.querySelectorAll('.filter-btn');const target=document.querySelector(group.dataset.target); if(!target)return;
    buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;target.querySelectorAll('[data-category]').forEach(item=>{item.classList.toggle('hidden',f!=='all'&&item.dataset.category!==f)})}))
  });
  document.querySelectorAll('[data-search]').forEach(input=>{const target=document.querySelector(input.dataset.search); if(!target)return;input.addEventListener('input',()=>{const q=input.value.toLowerCase();target.querySelectorAll('[data-title]').forEach(item=>{item.classList.toggle('hidden',!item.dataset.title.toLowerCase().includes(q))})})});
  const form=document.querySelector('.form'); if(form){form.addEventListener('submit',e=>{e.preventDefault();alert('Thank you. This demo form can be connected to an email/API backend.');})}
});
