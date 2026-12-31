// GhostIcons — guarded UIKit/SpringBoard styling hooks for iOS 27.
let enabled=true;const saved=[];const targets=["SBIconView","SBIconLabelImageView"];
function remember(v){for(const x of saved)if(x.view.isEqual_(v))return;let alpha=1,radius=0,scale=1;try{alpha=Number(v.alpha());}catch(e){}try{radius=Number(v.layer().cornerRadius());}catch(e){}try{scale=Number(v.transform().a());}catch(e){}saved.push({view:v,alpha,radius,scale});}
function restore(){for(let i=saved.length-1;i>=0;i--){const x=saved[i];try{x.view.setAlpha_(x.alpha);x.view.layer().setCornerRadius_(x.radius);x.view.setTransform_(CGAffineTransformMakeScale(x.scale,x.scale));}catch(e){}}saved.length=0;}
function apply(){if(!enabled)return;for(const n of targets){let list;try{list=views(n);}catch(e){continue;}if(!list)continue;for(let i=0;i<list.length;i++){const v=list[i];try{remember(v);const l=v.layer();
if(pref("hideLabels")){try{const s=v.subviews();for(let j=0;j<s.count();j++){const q=s.objectAtIndex_(j);if(String(q.$className||"").includes("Label"))q.setHidden_(true);}}catch(e){}}v.setAlpha_(Number(pref("opacity"))||1);
}catch(e){}}}}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(self,orig)=>{const out=orig();after(.03,apply);return out;});}catch(e){}}
try{apply();every(2,apply);onPrefs(()=>{restore();apply();});onSwitch(s=>{enabled=s;if(s)apply();else restore();});}catch(e){}
