(() => {
  const root=document.getElementById('support');
  if(!root) return;
  root.addEventListener('click',event=>{
    const button=event.target.closest('button[data-cut]');
    if(!button)return;
    root.querySelectorAll('button[data-cut]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    root.querySelectorAll('[data-frame]').forEach(el=>{el.hidden=el.dataset.frame!==button.dataset.cut});
  });
})();
