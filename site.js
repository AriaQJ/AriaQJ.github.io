document.documentElement.classList.add('js');
const nav=document.querySelector('nav');
const menu=document.querySelector('.menu');
const navLinks=[...nav.querySelectorAll('a')];
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
function activeLink(){
  let active=navLinks[0];
  for(const link of navLinks.slice(1)){
    if(document.querySelector(link.hash).getBoundingClientRect().top<=125)active=link;
  }
  if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2)active=navLinks.at(-1);
  for(const link of navLinks){
    if(link===active)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',activeLink,{passive:true});
addEventListener('resize',activeLink);
activeLink();
for(const button of document.querySelectorAll('.links button')){
  const box=document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click',()=>{
    box.hidden=!box.hidden;
    button.setAttribute('aria-expanded',String(!box.hidden));
  });
  const copy=box.querySelector('.copy');
  copy.setAttribute('aria-live','polite');
  copy.addEventListener('click',async()=>{
    const pre=box.querySelector('pre');
    try{
      await navigator.clipboard.writeText(pre.textContent);
      copy.textContent='Copied';
    }catch{
      const range=document.createRange();range.selectNodeContents(pre);
      const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      copy.textContent='Selected. Use your device’s Copy command.';
    }
    setTimeout(()=>copy.textContent='Copy citation',3500);
  });
}
