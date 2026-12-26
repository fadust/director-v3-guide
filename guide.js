const q=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const contents=q('#contents'),small=matchMedia('(max-width:870px)');
function collapse(){contents.open=!small.matches}
collapse();
small.addEventListener('change',collapse);
const links=all('aside nav a');
function locate(){
 const active=links.filter(a=>q(a.hash).getBoundingClientRect().top<innerHeight*.26).at(-1)||links[0];
 for(const link of links){
  if(link===active)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 }
}
for(const link of links)link.onclick=()=>{if(small.matches)contents.open=false};
window.addEventListener('scroll',locate,{passive:true});locate();
function select(mode){
 for(const button of all('[data-mode]')){
  const on=button.dataset.mode===mode;
  button.setAttribute('aria-pressed',String(on));
  q('#'+button.dataset.mode).hidden=!on;
 }
}
for(const button of all('[data-mode]'))button.onclick=()=>select(button.dataset.mode);
select('unified');
for(const button of all('[data-copy]')){
 button.hidden=false;
 const label=button.textContent;
 button.setAttribute('aria-live','polite');
 button.onclick=async()=>{
  const line=q('#'+button.dataset.copy);
  try{await navigator.clipboard.writeText(line.textContent);button.textContent='Copied'}
  catch{const sel=getSelection();const r=document.createRange();r.selectNodeContents(line);sel.removeAllRanges();sel.addRange(r);button.textContent='Text selected. Copy it now.'}
  setTimeout(()=>button.textContent=label,2400);
 }
}
const zoom=q('#zoom');
for(const anchor of all('figure a'))anchor.onclick=e=>{
 if(!zoom.showModal||e.ctrlKey||e.metaKey)return;
 e.preventDefault();const image=q('#zoom img');
 image.src=anchor.href;image.alt=anchor.firstElementChild.alt;
 zoom.showModal();
};
zoom.onclick=e=>{if(e.target===zoom||e.target.tagName==='BUTTON')zoom.close()};
