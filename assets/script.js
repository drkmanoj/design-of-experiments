const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(window.matchMedia('(max-width: 700px)').matches){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}}));
}
document.querySelectorAll('.nav-drop-button').forEach(button=>{
  button.addEventListener('click',event=>{event.stopPropagation();const parent=button.closest('.nav-dropdown');const open=parent.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
});
document.addEventListener('click',event=>{document.querySelectorAll('.nav-dropdown.open').forEach(drop=>{if(!drop.contains(event.target)){drop.classList.remove('open');const button=drop.querySelector('.nav-drop-button');if(button)button.setAttribute('aria-expanded','false');}});});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){document.querySelectorAll('.nav-dropdown.open').forEach(drop=>{drop.classList.remove('open');const button=drop.querySelector('.nav-drop-button');if(button)button.setAttribute('aria-expanded','false');});}});
