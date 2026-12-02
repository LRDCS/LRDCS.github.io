// Accessible explanation of the 16-bit port-number range.
(() => {
  const button=document.querySelector('.port-number');
  const tooltip=document.querySelector('.port-tooltip');
  if(!button || !tooltip)return;
  let timer;
  const hide=()=>{clearTimeout(timer);tooltip.hidden=true;};
  const show=()=>{
    clearTimeout(timer);tooltip.hidden=false;
    const a=button.getBoundingClientRect(),b=tooltip.getBoundingClientRect();
    tooltip.style.left=Math.max(12,Math.min(a.left,innerWidth-b.width-12))+'px';
    tooltip.style.top=Math.max(12,a.bottom+8+b.height>innerHeight-12 ? a.top-b.height-8 : a.bottom+8)+'px';
  };
  button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')timer=setTimeout(show,300);});
  button.addEventListener('focus',()=>{timer=setTimeout(show,300);});
  button.addEventListener('blur',hide);
  button.addEventListener('click',show);
  button.closest('.port-help').addEventListener('pointerleave',()=>{clearTimeout(timer);timer=setTimeout(hide,150);});
  tooltip.addEventListener('pointerenter',()=>clearTimeout(timer));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')hide();});
  document.addEventListener('click',event=>{if(!event.target.closest('.port-help'))hide();});
  document.addEventListener('scroll',hide,true);window.addEventListener('resize',hide);
})();
