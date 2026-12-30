// Language switch and WhatsApp brief form. Indonesian lives in the HTML, English in data-en.
{
const $=id=>document.getElementById(id),root=document.documentElement;
const nodes=[...document.querySelectorAll('[data-en]')].map(el=>({el,id:el.innerHTML,en:el.dataset.en}));
const search=$('search'),searchId=search.placeholder;
function setLanguage(lang){
 root.lang=lang;
 for(const n of nodes)n.el.innerHTML=n[lang];
 search.placeholder=lang==='en'?search.dataset.enPlaceholder:searchId;
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 document.dispatchEvent(new Event('site:language'));
}
let saved=null;try{saved=localStorage.getItem('lang');}catch{}
const wanted=new URLSearchParams(location.search).get('lang')||saved;
if(wanted==='en')setLanguage('en');
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{try{localStorage.setItem('lang',b.dataset.lang);}catch{}setLanguage(b.dataset.lang);}));

// "Ask about this" links preselect the matching form field.
document.addEventListener('click',e=>{
 const link=e.target.closest('[data-need],[data-purpose]');if(!link)return;
 if(link.dataset.need)$('brief-service').value=link.dataset.need;
 if(link.dataset.purpose)document.querySelector(`[name=purpose][value="${link.dataset.purpose}"]`).checked=true;
});
function briefText(){
 const en=root.lang==='en',purpose=document.querySelector('[name=purpose]:checked'),service=$('brief-service').selectedOptions[0];
 const date=$('brief-date').value&&new Date($('brief-date').value+'T00:00').toLocaleDateString(en?'en-GB':'id-ID',{day:'numeric',month:'long',year:'numeric'});
 return [[en?'Hi Yohanes, I just looked at your portfolio site.':'Halo Yohanes, saya habis lihat website portofolionya.'],
  [en?'Name':'Nama',$('brief-name').value.trim()],
  [en?'I need':'Kebutuhan',en?purpose.dataset.valueEn:purpose.value],
  [en?'Type':'Jenis video',service.textContent],
  [en?'Location':'Lokasi',$('brief-place').value.trim()],
  [en?'Date':'Tanggal',date],
  [en?'Details':'Detail',$('brief-note').value.trim()]
 ].filter(row=>row.length===1||row[1]).map(row=>row.join(': ')).join('\n');
}
$('brief-form').addEventListener('submit',e=>{e.preventDefault();window.open('https://wa.me/6282210118226?text='+encodeURIComponent(briefText()),'_blank','noopener');});
$('brief-email').addEventListener('click',()=>{if($('brief-form').reportValidity())location.href='mailto:Yohanes.marchello@gmail.com?subject='+encodeURIComponent(root.lang==='en'?'Video project':'Proyek video')+'&body='+encodeURIComponent(briefText());});
}
// The floating button steps aside where the page already offers the same action.
for(const [selector,name] of [['.hero-visual','at-hero'],['#contact','at-contact']])new IntersectionObserver(([entry])=>document.body.classList.toggle(name,entry.isIntersecting)).observe(document.querySelector(selector));
// 3D extras load after the page itself, and only where they will run well.
{
const flight=document.getElementById('flight'),gl=document.createElement('canvas').getContext('webgl2');
if(gl&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData){
 gl.getExtension('WEBGL_lose_context')?.loseContext();
 flight.hidden=false;
 flight.addEventListener('click',e=>{const b=e.target.closest('[data-open-film]');if(b)document.dispatchEvent(new CustomEvent('film:open',{detail:b.dataset.openFilm}));});
 const load=()=>import('./flight.js').then(m=>m.start()).catch(()=>{flight.hidden=true;});
 if(document.readyState==='complete')load();else window.addEventListener('load',load,{once:true});
}
}
// A link such as /#contact should still land there after the films finish loading above it.
{
const target=location.hash.length>1&&document.getElementById(location.hash.slice(1));
if(target){
 const settle=new ResizeObserver(()=>target.scrollIntoView({behavior:'instant'})),stop=()=>settle.disconnect();
 settle.observe(document.body);setTimeout(stop,4000);
 for(const type of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(type,stop,{once:true,passive:true});
}
}
