// Iconify — icon artwork presentation controls with original-state restoration.
let enabled=true,saved=[];
const targets=["SBIconImageView","SBFolderIconImageView"];
function remember(v){for(const x of saved)if(x.view.isEqual_(v))return;let r=0,m=false;try{r=Number(v.layer().cornerRadius());}catch(e){}try{m=!!v.layer().masksToBounds();}catch(e){}saved.push({view:v,r,m});}
function restore(){for(let i=saved.length-1;i>=0;i--){const x=saved[i];try{x.view.layer().setCornerRadius_(x.r);x.view.layer().setMasksToBounds_(x.m);x.view.setTransform_(cls("CGAffineTransform").identity());}catch(e){}}saved=[];}
function apply(){if(!enabled)return;const r=Math.max(0,Math.min(48,Number(pref("radius"))||22)),s=Math.max(.8,Math.min(1.1,Number(pref("scale"))||1));for(const n of targets){let list;try{list=views(n);}catch(e){continue;}if(!list)continue;for(let i=0;i<list.length;i++){const v=list[i];try{remember(v);v.layer().setCornerRadius_(r);v.layer().setMasksToBounds_(true);v.setTransform_(cls("CGAffineTransform").makeScale_(s,s));}catch(e){}}}}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(self,orig)=>{const out=orig();after(.03,apply);return out;});}catch(e){}}
apply();every(2,apply);onPrefs(()=>{restore();apply();});onSwitch(s=>{enabled=s;if(s)apply();else restore();});
