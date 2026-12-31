// Dock5 — adjusts dock icon presentation without changing app assignments.
let enabled=true, saved=[];
const targets=["SBDockIconListView","SBIconListView"];
function remember(v){for(const x of saved)if(x.view.isEqual_(v))return;let scale=1;try{scale=Number(v.transform().a)||1;}catch(e){}saved.push({view:v,scale});}
function restore(){for(let i=saved.length-1;i>=0;i--){const x=saved[i];try{x.view.setTransform_(cls("CGAffineTransform").identity());}catch(e){}}saved=[];}
function apply(){if(!enabled)return;const scale=Math.max(.75,Math.min(1.15,Number(pref("scale"))||1));for(const n of targets){let list;try{list=views(n);}catch(e){continue;}if(!list)continue;for(let i=0;i<list.length;i++){const v=list[i];try{if(n==="SBDockIconListView"){remember(v);v.setTransform_(cls("CGAffineTransform").makeScale_(scale,scale));}}catch(e){}}}}
try{if(cls("SBDockIconListView"))hook("SBDockIconListView","layoutSubviews",(self,orig)=>{const out=orig();after(.03,apply);return out;});}catch(e){}
apply();every(2,apply);onPrefs(()=>{restore();apply();});onSwitch(s=>{enabled=s;if(s)apply();else restore();});
