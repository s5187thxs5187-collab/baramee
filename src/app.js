const q=document.getElementById('q');
if(q)q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let n=0;
document.querySelectorAll('.item').forEach(x=>{x.hidden=!x.textContent.toLowerCase().includes(v);if(!x.hidden)n++});
document.getElementById('none').hidden=n>0});
