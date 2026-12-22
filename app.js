import {CATEGORY_ORDER,selectFilms,PreviewBudget} from './catalog.js';
const $=id=>document.getElementById(id);
const t=(id,en)=>document.documentElement.lang==='en'?en:id;
// Featured in the drone section, in this order.
const DRONE_REELS=['q3xMSBCHIAA','SqOyiebq7vg'],DRONE_WORK=['FX-4lPm_AYY','ggtmeyAegPk','i_Wy3mEroJE'];
const els={grid:$('film-grid'),filters:$('filters'),search:$('search'),sort:$('sort'),count:$('result-count'),load:$('load-more'),progress:$('load-progress'),empty:$('empty-state'),dialog:$('film-dialog'),host:$('player-host'),message:$('player-message'),status:$('playback-status')};
let films=[],category='All films',visible=9,filtered=[],player=null,playerReady=false,apiPromise=null,session=0,ticker=null,loadTimer=null,budget=null,current=null,mode='full',queue=[],queueIndex=0,returnFocus=null,ended=false,searchTimer=null;
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=c=>c==='All films'?t('Semua karya','All films'):c;
const place=f=>f.location==='Selected work'?'':f.location;
function renderFilters(){els.filters.innerHTML=CATEGORY_ORDER.filter(c=>c==='All films'||films.some(f=>f.category===c)).map(c=>`<button class="filter" data-category="${escapeHTML(c)}" aria-pressed="${c===category}">${escapeHTML(label(c))}<span class="count">${c==='All films'?films.length:films.filter(f=>f.category===c).length}</span></button>`).join('');}
function filmCard(f,phone=false){
 if(f.platform==='instagram')return `<article class="film-card phone-card"><div class="phone-frame"><div class="phone-screen ig-cover">${f.thumbnail?`<img class="ig-poster" src="${escapeHTML(f.thumbnail)}" alt="${escapeHTML(f.title)}" width="360" height="640" loading="lazy" decoding="async">`:`<span>INSTAGRAM REELS</span><strong>${escapeHTML(f.title)}</strong>`}<button class="button button-light" data-instagram="${f.shortcode}" aria-label="Load ${escapeHTML(f.title)}">▶ ${t('Tonton Reel','Watch Reel')}</button><a href="${f.url}" target="_blank" rel="noopener noreferrer">${t('Buka di Instagram','Open on Instagram')}</a></div></div><div class="film-caption"><h3>${escapeHTML(f.title)}</h3></div></article>`;

 const media=`<div class="film-image ${phone?'phone-screen':''}"><img src="${escapeHTML(phone?f.portraitThumbnail||f.thumbnail:f.thumbnail)}" alt="${escapeHTML(f.title)} — film thumbnail" width="${phone?360:480}" height="${phone?640:270}" loading="lazy" decoding="async"><button class="film-open" data-film="${f.id}" aria-label="Watch ${escapeHTML(f.title)}"><span class="film-play" aria-hidden="true">▶</span></button>${phone?'':'<span class="film-type">'+escapeHTML(f.category)+'</span>'}<button class="preview-trigger" data-preview="${f.id}" aria-label="Preview ${escapeHTML(f.title)} for 10 seconds, muted"><span aria-hidden="true">▷</span> ${t('Cuplikan 10 dtk','Preview 10s')}</button></div>`;
 return `<article class="film-card ${phone?'phone-card':''}">${phone?'<div class="phone-frame">'+media+'</div>':media}<div class="film-caption"><div><h3><a href="https://www.youtube.com/watch?v=${f.id}" data-film="${f.id}">${escapeHTML(f.title)}</a></h3><p class="film-subtitle">${escapeHTML(place(f)||(phone?'':f.category))}</p></div></div></article>`;
}
function bindImageFallback(grid){grid.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{
 const local=img.dataset.fallback;if(local){delete img.dataset.fallback;img.src=local;return;}
 img.hidden=true;img.parentElement.classList.add('thumbnail-unavailable');}));}
function renderDrone(){
 const pick=ids=>ids.map(id=>films.find(f=>f.id===id)).filter(Boolean);
 // Large cards need more than the local 480px cover, so ask YouTube for the HD one and fall back.
 $('drone-reels').innerHTML=pick(DRONE_REELS).map(f=>filmCard(f).replace(`src="${f.thumbnail}"`,`src="https://i.ytimg.com/vi/${f.id}/maxresdefault.jpg" data-fallback="${f.thumbnail}"`)).join('');
 $('drone-work').innerHTML=pick(DRONE_WORK).map(f=>filmCard(f)).join('');
 bindImageFallback($('drone-reels'));bindImageFallback($('drone-work'));
}
function renderReels(){const grid=$('reel-grid');grid.innerHTML=selectFilms(films,'Reels & Vertical Video').slice(0,4).map(f=>filmCard(f,true)).join('');bindImageFallback(grid);}
function renderCatalog(){
 const collectionCopy={
  'Showreel':{title:t('Satu reel.<br><em>Banyak sudut pandang.</em>','One reel.<br><em>Many perspectives.</em>'),intro:t('Showreel drone 2026, FPV, dan showreel 2022.','The 2026 drone reel, the FPV reel, and the 2022 showreel.')},
  'Aerial & FPV':{title:t('Video <em>aerial & FPV.</em>','Aerial & <em>FPV films.</em>'),intro:t('Properti, kawasan, dan alam dari udara, dari gambar luas sampai fly-through FPV.','Property, developments, and nature from the air, from wide establishing views to FPV fly-throughs.')},
  'TVC - Videographer':{title:t('TVC & <em>video brand.</em>','TVC & <em>brand films.</em>'),intro:t('Karya saya sebagai videografer di produksi TVC dan video brand.','My work as a videographer on TVC and brand film productions.')},
  'Event - Videographer':{title:t('Video <em>event.</em>','Event <em>films.</em>'),intro:t('Karya saya sebagai videografer di festival musik, lari massal, pameran, acara perusahaan, dan perayaan budaya.','My work as a videographer at music festivals, mass runs, exhibitions, corporate gatherings, and cultural celebrations.')},
  'Reels & Vertical Video':{title:t('Dibuat untuk <em>di-scroll.</em>','Made for <em>the scroll.</em>'),intro:t('Video vertikal untuk promosi properti, kampanye brand, dan media sosial.','Vertical videos for property promotions, brand campaigns, and social media.')}
 };
 const copy=collectionCopy[category];
 $('work-title').innerHTML=copy?.title||t('Karya <em>pilihan.</em>','Selected <em>films.</em>');
 $('work-intro').innerHTML=copy?.intro||t('Event, TVC, aerial, dan reels. Pilih kategori atau cari nama tempat.','Events, TVCs, aerials, and reels. Pick a category or search for a place.');
 filtered=selectFilms(films,category,els.search.value,els.sort.value);
 const shown=filtered.slice(0,visible),phone=category==='Reels & Vertical Video';
 els.grid.className=phone?'film-grid phone-grid':category==='Showreel'?'film-grid showreel-grid':'film-grid';
 els.grid.innerHTML=shown.map(f=>filmCard(f,phone)).join('');
 els.count.textContent=`${filtered.length} ${t('video',filtered.length===1?'film':'films')}`;
 els.progress.textContent=filtered.length?t(`Menampilkan ${shown.length} dari ${filtered.length} video`,`Showing ${shown.length} of ${filtered.length} films`):'';
 els.load.hidden=shown.length>=filtered.length;els.empty.hidden=filtered.length>0;
 $('play-selection').disabled=filtered.length===0;bindImageFallback(els.grid);
}
function resetList(){visible=9;renderFilters();renderCatalog();}
els.filters.addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(!button)return;category=button.dataset.category;resetList();});
els.search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{visible=9;renderCatalog();},140);});
els.sort.addEventListener('change',()=>{visible=9;renderCatalog();});
els.load.addEventListener('click',()=>{const first=visible;visible+=9;renderCatalog();els.grid.querySelectorAll('.film-open')[first]?.focus({preventScroll:true});});
$('reset-filters').addEventListener('click',()=>{category='All films';els.search.value='';els.sort.value='curated';resetList();els.search.focus();});
function loadYouTube(){
 if(window.YT?.Player)return Promise.resolve();
 if(apiPromise)return apiPromise;
 apiPromise=new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>{apiPromise=null;document.getElementById('youtube-api')?.remove();reject(new Error('YouTube could not be reached.'));},15000);
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);resolve();};
  const script=document.createElement('script');script.id='youtube-api';script.src='https://www.youtube.com/iframe_api';script.async=true;
  script.onerror=()=>{clearTimeout(timeout);apiPromise=null;script.remove();reject(new Error('YouTube could not be reached.'));};document.head.append(script);
 });return apiPromise;
}
function showMessage(text,loading=false){els.message.replaceChildren();if(loading){const spinner=document.createElement('span');spinner.className='loading-spinner';els.message.append(spinner);}const p=document.createElement('p');p.textContent=text;els.message.append(p);els.message.hidden=false;}
function clearPlayer(){
 clearInterval(ticker);clearTimeout(loadTimer);ticker=null;loadTimer=null;budget=null;playerReady=false;
 if(player){try{player.destroy();}catch{}player=null;}
 $('player-shell').querySelectorAll('iframe').forEach(frame=>frame.remove());
 const old=$('player-host');if(old)old.remove();const host=document.createElement('div');host.id='player-host';$('player-shell').prepend(host);els.host=host;
}
function teardown(){session++;clearPlayer();}
function setDetails(){
 $('dialog-title').textContent=current.title;$('dialog-category').textContent=[current.category,place(current)].filter(Boolean).join(' / ');
 $('dialog-mode').textContent=mode==='preview'?t('Cuplikan 10 detik, tanpa suara','10-second preview, muted'):queue.length?t('Putar berurutan','Playlist'):t('Sedang diputar','Now playing');
 $('youtube-link').href=`https://www.youtube.com/watch?v=${current.id}`;
 $('watch-full').hidden=mode==='full';$('replay-preview').hidden=true;$('preview-progress').hidden=mode!=='preview';$('preview-progress-fill').style.width='0%';
 els.status.textContent=mode==='preview'?t('Tanpa suara, berhenti setelah 10 detik.','A quick look. Muted, and stops after 10 seconds.'):t('Gunakan kontrol video untuk suara, teks, dan layar penuh.','Use the video controls for sound, captions, and fullscreen.');
 $('playlist-controls').hidden=mode==='preview'||!queue.length;$('queue-list').hidden=mode==='preview'||!queue.length;
 if(queue.length)renderQueue();
}
function renderQueue(){
 $('playlist-position').textContent=`${queueIndex+1} / ${queue.length}`;
 $('previous-film').disabled=queueIndex===0;$('next-film').disabled=queueIndex>=queue.length-1;
 const start=Math.max(0,queueIndex-2),stop=Math.min(queue.length,start+7);
 $('queue-list').innerHTML=queue.slice(start,stop).map((f,i)=>`<button class="queue-item" data-queue="${start+i}" aria-current="${start+i===queueIndex}"><span>${String(start+i+1).padStart(2,'0')}</span><span>${escapeHTML(f.title)}</span></button>`).join('');
}
function previewComplete(){
 if(ended||mode!=='preview')return;ended=true;clearPlayer();
 showMessage(t('Cuplikan selesai. Tonton video penuh untuk cerita lengkapnya.','Preview complete. Watch the full film to see the whole story.'));
 $('preview-progress-fill').style.width='100%';els.status.textContent=t('Cuplikan 10 detik selesai.','10-second preview finished. Playback has stopped.');$('replay-preview').hidden=false;
}
function playbackError(text){clearPlayer();showMessage(text);els.status.textContent=t('Video ini juga bisa dibuka langsung di YouTube.','You can also open this film directly on YouTube.');if(mode==='preview')$('replay-preview').hidden=false;}
async function startPlayer(){
 const mySession=++session;clearPlayer();ended=false;setDetails();showMessage(t('Membuka video…','Opening your film…'),true);
 try{
  await loadYouTube();if(mySession!==session||!els.dialog.open)return;
  const isPreview=mode==='preview';budget=isPreview?new PreviewBudget():null;
  player=new YT.Player('player-host',{
   host:'https://www.youtube-nocookie.com',videoId:current.id,width:'100%',height:'100%',
   playerVars:{autoplay:1,controls:isPreview?0:1,playsinline:1,rel:0,fs:isPreview?0:1,disablekb:isPreview?1:0,origin:location.origin,start:isPreview?current.previewStart||0:0,...(isPreview?{end:(current.previewStart||0)+10,mute:1}:{})},
   events:{
    onReady:event=>{if(mySession!==session)return;playerReady=true;clearTimeout(loadTimer);els.message.hidden=true;event.target.getIframe().setAttribute('title',`${isPreview?'Preview':'Film'}: ${current.title}`);event.target.getIframe().setAttribute('referrerpolicy','strict-origin-when-cross-origin');if(isPreview)event.target.mute();event.target.playVideo();loadTimer=setTimeout(()=>{if(mySession===session&&!ended)playbackError(t('Video terlalu lama dimuat. Coba lagi atau buka di YouTube.','The video stream is taking too long to start. Please try again or open it on YouTube.'));},20000);els.status.textContent=isPreview?t('Ketuk putar jika perlu. Cuplikan berhenti setelah 10 detik.','Tap play if needed. Muted preview stops after 10 seconds.'):t('Gunakan kontrol video untuk suara, teks, dan layar penuh.','Use the video controls for sound, captions, and fullscreen.');},
    onStateChange:event=>{
     if(mySession!==session||ended)return;
     if(event.data===YT.PlayerState.PLAYING)clearTimeout(loadTimer);
     if(isPreview){
      budget?.setPlaying(event.data===YT.PlayerState.PLAYING,performance.now());
      if(event.data===YT.PlayerState.PLAYING){els.message.hidden=true;els.status.textContent=t('Cuplikan diputar tanpa suara, maksimal 10 detik.','Preview playing · muted · maximum 10 seconds');}
      if(event.data===YT.PlayerState.ENDED)previewComplete();
     }else if(event.data===YT.PlayerState.ENDED){
      if(queue.length&&$('autoplay-next').checked&&queueIndex<queue.length-1)playQueue(queueIndex+1);
      else els.status.textContent=queue.length?t('Video selesai. Pilih video berikutnya kapan saja.','Film finished. Choose the next film whenever you’re ready.'):t('Video selesai. Silakan lihat karya lainnya.','Film finished. Explore another story in the collection.');
     }
    },
    onError:event=>{if(mySession!==session)return;playbackError(event.data===101||event.data===150?t('Pemilik video ini mematikan pemutaran di situs lain. Tonton di YouTube.','This film’s owner has disabled embedded playback. Open it on YouTube to watch.'):t('Video tidak bisa diputar di sini. Coba lagi atau buka di YouTube.','This film could not be played here. Please try again or open it on YouTube.'));},
    onAutoplayBlocked:()=>{if(mySession!==session)return;els.status.textContent=t('Browser menahan pemutaran otomatis. Ketuk video untuk mulai.','Your browser paused autoplay. Tap the video to start.');if(isPreview){showMessage(t('Ketuk untuk memulai cuplikan 10 detik tanpa suara.','Tap to start your muted 10-second preview.'));const button=document.createElement('button');button.className='button button-lime';button.textContent=t('Mulai cuplikan ▶','Start preview ▶');button.onclick=()=>{els.message.hidden=true;player?.mute();player?.playVideo();};els.message.append(button);}else els.message.hidden=true;}
   }
  });
  loadTimer=setTimeout(()=>{if(mySession===session&&!playerReady)playbackError(t('YouTube terlalu lama merespons. Coba lagi atau buka video di YouTube.','YouTube is taking too long to respond. Please try again or open the film on YouTube.'));},18000);
  if(isPreview)ticker=setInterval(()=>{
   if(mySession!==session||!budget||!playerReady||ended)return;
   const elapsed=budget.elapsed(performance.now());$('preview-progress-fill').style.width=`${Math.min(100,elapsed/100)}%`;
   let atEnd=false;try{atEnd=player.getCurrentTime()>=(current.previewStart||0)+10;}catch{}
   if(budget.expired(performance.now())||atEnd)previewComplete();
  },100);
 }catch{if(mySession===session)playbackError(t('YouTube tidak bisa dihubungi. Coba lagi atau buka video di YouTube.','YouTube could not be reached. Please try again or open the film on YouTube.'));}
}
// Keep ?film=ID in the address so a single film can be sent to a client.
function syncUrl(id){const url=new URL(location.href);if(id)url.searchParams.set('film',id);else url.searchParams.delete('film');history.replaceState(null,'',url);}
function openFilm(id,requestedMode='full',playlist=null){
 current=films.find(f=>f.id===id);if(!current)return;
 returnFocus=document.activeElement;mode=requestedMode;queue=playlist?playlist.filter(f=>f.platform!=='instagram'):[];queueIndex=queue.findIndex(f=>f.id===id);if(queueIndex<0)queueIndex=0;
 $('autoplay-next').checked=false;
 if(!els.dialog.open){els.dialog.showModal();document.body.classList.add('dialog-open');}
 syncUrl(id);startPlayer();$('close-dialog').focus({preventScroll:true});
}
function closeFilm(){syncUrl(null);teardown();els.dialog.close();document.body.classList.remove('dialog-open');returnFocus?.focus?.({preventScroll:true});}
function playQueue(index){if(index<0||index>=queue.length)return;queueIndex=index;current=queue[index];mode='full';syncUrl(current.id);startPlayer();}
function handleFilmClick(e){
 const ig=e.target.closest('[data-instagram]');if(ig){const screen=ig.closest('.phone-screen');document.querySelectorAll('.ig-embed').forEach(f=>f.remove());const frame=document.createElement('iframe');frame.className='ig-embed';frame.src='https://www.instagram.com/reel/'+ig.dataset.instagram+'/embed/';frame.title='Instagram Reel';frame.allow='autoplay; encrypted-media; fullscreen';screen.append(frame);return;}
const preview=e.target.closest('[data-preview]'),film=e.target.closest('[data-film]');if(preview){e.preventDefault();openFilm(preview.dataset.preview,'preview');}else if(film){e.preventDefault();openFilm(film.dataset.film);}}
for(const id of ['drone-reels','drone-work'])$(id).addEventListener('click',handleFilmClick);
$('copy-link').addEventListener('click',async()=>{const url=new URL(location.pathname,location.href);url.searchParams.set('film',current.id);try{await navigator.clipboard.writeText(url.href);els.status.textContent=t('Link disalin.','Link copied.');}catch{els.status.textContent=url.href;}});
document.addEventListener('site:language',()=>{if(films.length)renderAll();});
els.grid.addEventListener('click',handleFilmClick);$('reel-grid').addEventListener('click',handleFilmClick);
$('hero-play').addEventListener('click',()=>{const showreel=films.find(f=>f.id===DRONE_REELS[0])||films[0];if(showreel)openFilm(showreel.id);});
$('play-selection').addEventListener('click',()=>{const playable=filtered.filter(f=>f.platform!=='instagram');if(playable.length)openFilm(playable[0].id,'full',playable);});
$('watch-full').addEventListener('click',()=>{mode='full';startPlayer();});$('replay-preview').addEventListener('click',()=>{mode='preview';startPlayer();});
$('previous-film').addEventListener('click',()=>playQueue(queueIndex-1));$('next-film').addEventListener('click',()=>playQueue(queueIndex+1));
$('queue-list').addEventListener('click',e=>{const button=e.target.closest('[data-queue]');if(button)playQueue(Number(button.dataset.queue));});
$('close-dialog').addEventListener('click',closeFilm);els.dialog.addEventListener('cancel',e=>{e.preventDefault();closeFilm();});
els.dialog.addEventListener('click',e=>{if(e.target!==els.dialog)return;const r=els.dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeFilm();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&els.dialog.open){if(mode==='preview'){ended=true;clearPlayer();showMessage(t('Cuplikan berhenti karena halaman ini tidak aktif.','Preview stopped while this page was in the background.'));els.status.textContent=t('Cuplikan berhenti. Ulangi kapan saja.','Preview stopped. Replay it whenever you’re ready.');$('replay-preview').hidden=false;}else{try{player?.pauseVideo();}catch{}}}});
window.addEventListener('pagehide',teardown);
const menu=$('menu-toggle'),mobileNav=$('mobile-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open menu':'Close menu');mobileNav.hidden=open;});
mobileNav.addEventListener('click',e=>{if(e.target.closest('a')){mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}});
const workMenu=$('work-menu'),workToggle=$('work-menu-toggle');
function closeWorkMenu(){workMenu.hidden=true;workToggle.setAttribute('aria-expanded','false');workToggle.setAttribute('aria-label','Open work categories');}
workToggle.addEventListener('click',()=>{const open=!workMenu.hidden;workMenu.hidden=open;workToggle.setAttribute('aria-expanded',String(!open));workToggle.setAttribute('aria-label',open?'Open work categories':'Close work categories');});
document.addEventListener('click',e=>{
 const link=e.target.closest?.('[data-collection]');
 if(link){category=link.dataset.collection;els.search.value='';els.sort.value='curated';resetList();closeWorkMenu();mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}
 else if(!e.target.closest?.('.work-nav'))closeWorkMenu();
});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!els.dialog.open&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();els.search.focus();}if(e.key==='Escape'&&!workMenu.hidden){closeWorkMenu();workToggle.focus();}if(e.key==='Escape'&&!mobileNav.hidden){mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.focus();}});
function renderAll(){renderFilters();renderCatalog();renderReels();renderDrone();}
$('year').textContent=String(new Date().getFullYear());
try{const response=await fetch('films.json');if(!response.ok)throw new Error('Catalog unavailable');films=await response.json();renderAll();const linked=new URLSearchParams(location.search).get('film');if(linked)openFilm(linked);}catch{els.count.textContent='';els.grid.innerHTML='<div class="catalog-error"><h3>'+t('Karya gagal dimuat.','The films couldn’t load.')+'</h3><p>'+t('Muat ulang halaman untuk mencoba lagi.','Please reload the page to try again.')+'</p><button class="button button-outline" id="reload-catalog">'+t('Muat ulang','Reload')+'</button></div>';$('reload-catalog').addEventListener('click',()=>location.reload());els.load.hidden=true;$('play-selection').disabled=true;}
