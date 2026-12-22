export const CATEGORY_ORDER = ['All films','Showreel','Aerial & FPV','Property','TVC - Videographer','Event - Videographer','Reels & Vertical Video'];
// Explicit editorial order takes precedence over popularity in the default view.
export const FEATURED_VIDEO_IDS = ['bPPyDY2pThc','OXTMCoYjzn8','y0EBb9GCZaI','aQJWEN7EH4Y','JzFhXJPv-yY','rn1o5ud8rVU'];
// Owner-requested fourth desktop row (three columns), category-only placement.
export const EVENT_ROW_FOUR_IDS = ["0wYqepfiwLc", "nv6F5Vdinr0", "hSJ5vDBte9w", "m03PWUhHYJs", "F9tOBx_MwSQ", "kJCuq_65iIg", "G0pbXdmilF4", "FeDzr-WQTKA", "OyKy0azZvxI", "V_tIsiudKhs", "ZJpPQfO6w44", "R6l7dzRK5N8", "-sHiyylCjeM", "DdjYZd63hQg", "G-xwsxdx7qs"];
const priority=new Map(FEATURED_VIDEO_IDS.map((id,index)=>[id,index]));
function counter(film,key){const value=film.youtubeStats?.[key];return Number.isSafeInteger(value)&&value>=0?value:null;}
function compareCounter(a,b,key){const av=counter(a,key),bv=counter(b,key);if(av===bv)return 0;if(av===null)return 1;if(bv===null)return -1;return bv-av;}
export function popularityCompare(a,b){return compareCounter(a,b,'viewCount')||compareCounter(a,b,'likeCount');}
export function hasCompletePopularityData(films){return films.filter(f=>!priority.has(f.id)).every(f=>counter(f,'viewCount')!==null);}
export function orderPortfolio(films){
 const popularityReady=hasCompletePopularityData(films),original=new Map(films.map((f,i)=>[f.id,i]));
 return [...films].sort((a,b)=>{
  const ap=priority.get(a.id),bp=priority.get(b.id);
  if(ap!==undefined||bp!==undefined)return (ap??Infinity)-(bp??Infinity);
  // Do not claim a popularity order from a partial sample. Keep existing order.
  return (popularityReady?popularityCompare(a,b):0)||(original.get(a.id)-original.get(b.id));
 });
}
export function selectFilms(films,category='All films',query='',sort='curated') {
 const words=query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
 let selected=(sort==='curated'?orderPortfolio(films):[...films]).filter(film=>category==='All films'||film.category===category);
 if(sort==='curated'&&category==='Event - Videographer'){
  const byId=new Map(selected.map(f=>[f.id,f]));
  const inserted=EVENT_ROW_FOUR_IDS.map(id=>byId.get(id)).filter(Boolean);
  selected=selected.filter(f=>!EVENT_ROW_FOUR_IDS.includes(f.id));
  selected.splice(9,0,...inserted);
 }
 if(sort==='curated'&&category==='TVC - Videographer'){const ids=['hj6U2BNFimY','daqbZ3Gm67c','8h1fYadiZnQ','mHTX4xy3V58','ZSS5grWUuRU','3RqEJBb-qxk','DobIfyWDwNY','FJZ6tXqR5rM','FMcPCenl1pI'];const byId=new Map(selected.map(f=>[f.id,f]));selected=[...selected.filter(f=>!ids.includes(f.id)),...ids.map(id=>byId.get(id)).filter(Boolean)];}
 selected=selected.filter(film=>words.every(word=>`${film.title} ${film.originalTitle||''} ${film.location} ${film.category}`.toLocaleLowerCase().includes(word)));
 if(sort==='az')selected.sort((a,b)=>a.title.localeCompare(b.title));
 if(sort==='za')selected.sort((a,b)=>b.title.localeCompare(a.title));
 return selected;
}
// A preview spends its budget only while playing, across pauses and buffering.
export class PreviewBudget {
  constructor(limit=10000){this.limit=limit;this.spent=0;this.playingSince=null;}
  setPlaying(playing,now){if(this.playingSince!==null){this.spent+=Math.max(0,now-this.playingSince);this.playingSince=null;}if(playing)this.playingSince=now;}
  elapsed(now){return Math.min(this.limit,this.spent+(this.playingSince===null?0:Math.max(0,now-this.playingSince)));}
  expired(now){return this.elapsed(now)>=this.limit;}
}
