// Jade Control Center — conservative visual adaptation for jinsb.
// This styles existing Control Center views; it does not replace Apple's CC controller
// or implement Jade's custom modules, power actions, preset system, or bottom gestures.
let enabled = true;
const saved = [];
const panelClasses = [
  "CCUIControlCenterView",
  "CCUIControlCenterContainerView",
  "CCUIContentView",
  "CCUIOverlayWindow"
];
const moduleClasses = [
  "CCUIContentModuleContainerView",
  "CCUIControlCenterPagePlatterView",
  "CCUIRoundButton",
  "CCUIHeaderPocketView"
];
const grabberClasses = ["CCUIGrabberView", "CCUIControlCenterGrabberView"];
const blurClasses = ["CCUIVisualEffectView", "CCUIBackdropView"];

function equal(a,b){try{return a&&b&&a.isEqual_(b)}catch(e){return a===b}}
function remember(view){
  if(saved.some(x=>equal(x.view,view)))return;
  try{
    const layer=view.layer();
    saved.push({
      view,
      alpha:Number(view.alpha()),
      background:view.backgroundColor(),
      radius:Number(layer.cornerRadius()),
      masks:!!layer.masksToBounds()
    });
  }catch(e){}
}
function restore(){
  for(let i=saved.length-1;i>=0;i--){
    const x=saved[i];
    try{
      x.view.setAlpha_(x.alpha);
      if(x.background)x.view.setBackgroundColor_(x.background);
      x.view.layer().setCornerRadius_(x.radius);
      x.view.layer().setMasksToBounds_(x.masks);
    }catch(e){}
  }
  saved.length=0;
}
function num(key,fallback,min,max){
  let n=Number(pref(key));
  if(!Number.isFinite(n))n=fallback;
  return Math.max(min,Math.min(max,n));
}
function styleViews(names,fn){
  for(const name of names){
    let list=[];try{list=views(name)||[]}catch(e){}
    for(const view of list){try{remember(view);fn(view)}catch(e){}}
  }
}
function apply(){
  if(!enabled)return;
  const panelRadius=num("panelRadius",28,0,48);
  const moduleRadius=num("moduleRadius",18,0,36);
  const panelOpacity=num("backgroundOpacity",.82,.2,1);
  const moduleOpacity=num("moduleOpacity",.92,.2,1);
  const hideGrabber=!!pref("hideGrabber");
  const hideBlur=!!pref("hideBackgroundBlur");
  let panelColor=null,moduleColor=null;
  try{const UIColor=cls("UIColor");panelColor=UIColor.colorWithWhite_alpha_(.08,panelOpacity);moduleColor=UIColor.colorWithWhite_alpha_(.16,moduleOpacity)}catch(e){}
  styleViews(panelClasses,v=>{
    const l=v.layer();l.setCornerRadius_(panelRadius);l.setMasksToBounds_(true);
    if(panelColor)v.setBackgroundColor_(panelColor);
  });
  styleViews(moduleClasses,v=>{
    const l=v.layer();l.setCornerRadius_(moduleRadius);l.setMasksToBounds_(true);
    if(moduleColor)v.setBackgroundColor_(moduleColor);
    v.setAlpha_(moduleOpacity);
  });
  styleViews(grabberClasses,v=>v.setAlpha_(hideGrabber?0:1));
  styleViews(blurClasses,v=>v.setAlpha_(hideBlur?0:1));
}
const allClasses=[...panelClasses,...moduleClasses,...grabberClasses,...blurClasses];
for(const name of allClasses){
  try{
    if(cls(name))hook(name,"layoutSubviews",(self,orig)=>{
      const result=orig();
      after(.025,apply);
      return result;
    });
  }catch(e){}
}
apply();
onPrefs(()=>{restore();apply()});
onSwitch(state=>{enabled=state;if(state)apply();else restore()});
