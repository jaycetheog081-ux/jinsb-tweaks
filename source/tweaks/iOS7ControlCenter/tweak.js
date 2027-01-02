// iOS 7 Control Center — native UIKit recreation for jinsb.
// The original iOS 7 composition: translucent blur, circular toggles, brightness,
// Now Playing, AirDrop/AirPlay and four utility shortcuts.
let enabled = true;
const roots = [];
const UIView = cls("UIView"), UILabel = cls("UILabel"), UIButton = cls("UIButton");
const UISlider = cls("UISlider"), UIVisualEffectView = cls("UIVisualEffectView");
const UIBlurEffect = cls("UIBlurEffect"), UIColor = cls("UIColor");
const UIFont = cls("UIFont"), UIScreen = cls("UIScreen");
const UIApplication = cls("UIApplication");
const clear = UIColor.clearColor();
const white = UIColor.whiteColor();
const dim = UIColor.colorWithWhite_alpha_(1,.72);
function rect(x,y,w,h){return [x,y,w,h]}
function rgba(r,g,b,a){return UIColor.colorWithRed_green_blue_alpha_(r,g,b,a)}
function view(parent,frame,bg,r){const v=UIView.alloc().initWithFrame_(frame);v.setBackgroundColor_(bg);if(r!==undefined){v.layer().setCornerRadius_(r);v.layer().setMasksToBounds_(true)}if(parent)parent.addSubview_(v);return v}
function label(parent,text,x,y,w,h,size,weight,color){const l=UILabel.alloc().initWithFrame_(rect(x,y,w,h));l.setText_(text);l.setTextColor_(color||white);l.setFont_(weight?UIFont.boldSystemFontOfSize_(size):UIFont.systemFontOfSize_(size));l.setTextAlignment_(1);l.setBackgroundColor_(clear);parent.addSubview_(l);return l}
function button(parent,glyph,title,x,y,w,active){const b=UIButton.buttonWithType_(0);b.setFrame_(rect(x,y,w,58));b.setBackgroundColor_(clear);const circle=view(b,rect((w-48)/2,0,48,48),active?rgba(.18,.48,.78,1):rgba(.18,.20,.23,.72),24);circle.setUserInteractionEnabled_(false);label(b,glyph,(w-48)/2,7,48,34,22,false,white);label(b,title,0,49,w,17,10,false,white);parent.addSubview_(b);return b}
function section(parent,title,y,w){label(parent,title,16,y,w-32,18,12,true,white)}
function addBrightness(parent,y,w){section(parent,"",y,w);label(parent,"☼",20,y+5,28,28,23,false,white);const s=UISlider.alloc().initWithFrame_(rect(56,y+8,w-78,24));s.setMinimumValue_(0);s.setMaximumValue_(1);try{s.setValue_(UIScreen.mainScreen().brightness())}catch(e){s.setValue_(.65)}s.setMinimumTrackTintColor_(white);s.setMaximumTrackTintColor_(rgba(1,1,1,.35));parent.addSubview_(s);return s}
function media(parent,y,w){const card=view(parent,rect(14,y,w-28,76),rgba(.12,.14,.16,.34),3);label(card,"♫",10,10,48,48,30,false,white);label(card,"Not Playing",64,9,w-110,22,14,true,white);label(card,"",64,31,w-110,17,11,false,dim);label(card,"◀◀       ▶       ▶▶",58,48,w-92,20,16,false,white);return card}
function utility(parent,glyph,title,x,y,w){const b=UIButton.buttonWithType_(0);b.setFrame_(rect(x,y,w,66));b.setBackgroundColor_(clear);label(b,glyph,0,0,w,40,27,false,white);label(b,title,0,41,w,18,10,false,white);parent.addSubview_(b);return b}
function removeRoot(root){try{root.removeFromSuperview()}catch(e){}}
function build(host){
 if(!enabled||!host)return;
 try{
  const old=roots.find(x=>{try{return x.host.isEqual_(host)}catch(e){return x.host===host}});
  const bounds=host.bounds(),w=Number(bounds[2]),h=Number(bounds[3]);if(w<240||h<300)return;
  if(old){old.root.setFrame_(bounds);host.bringSubviewToFront_(old.root);return}
  const root=UIView.alloc().initWithFrame_(bounds);root.setBackgroundColor_(rgba(0,0,0,Number(pref("panelOpacity"))||.22));root.setClipsToBounds_(true);root.setAccessibilityIdentifier_("H27iOS7CCRoot");
  try{
   const style=pref("blurStyle")==="dark"?2:1;
   const effect=UIBlurEffect.effectWithStyle_(style);
   const blur=UIVisualEffectView.alloc().initWithEffect_(effect);blur.setFrame_(rect(0,0,w,h));root.addSubview_(blur);
  }catch(e){log("blur unavailable",String(e))}
  const top=16, gap=8, cell=(w-32-4*gap)/5;
  const toggles=view(root,rect(0,top,w,78),clear);
  button(toggles,"✈","Airplane",16,0,cell,false);
  button(toggles,"◉","Wi-Fi",16+cell+gap,0,cell,true);
  button(toggles,"ᛒ","Bluetooth",16+2*(cell+gap),0,cell,false);
  button(toggles,"☾","Do Not Disturb",16+3*(cell+gap),0,cell,false);
  button(toggles,"◎","Rotation Lock",16+4*(cell+gap),0,cell,false);
  let y=top+88;
  addBrightness(root,y,w);y+=48;
  if(pref("showMedia")!==false){media(root,y,w);y+=88}
  if(pref("showAirDrop")!==false){
   const row=view(root,rect(14,y,w-28,42),rgba(0,0,0,.18),3);
   label(row,"AirDrop",8,0,(w-28)/2-8,42,13,true,white);
   view(row,rect((w-28)/2,8,1,26),rgba(1,1,1,.22));
   label(row,"AirPlay", (w-28)/2+8,0,(w-28)/2-16,42,13,true,white);
   y+=52;
  }
  if(pref("showUtilities")!==false){
   const utilY=Math.max(y,h-94);
   const utilityRow=view(root,rect(8,utilY,w-16,72),clear);
   const uw=(w-16)/4;
   utility(utilityRow,"▣","Flashlight",0,0,uw);
   utility(utilityRow,"◷","Timer",uw,0,uw);
   utility(utilityRow,"▦","Calculator",uw*2,0,uw);
   utility(utilityRow,"◉","Camera",uw*3,0,uw);
  }
  if(pref("showGrabber")!==false){view(root,rect(w/2-35,h-8,70,3),rgba(1,1,1,.72),2)}
  host.addSubview_(root);host.bringSubviewToFront_(root);
  roots.push({host,root});
 }catch(e){log("iOS7CC build error",String(e))}
}
const hosts=["CCUIContentView","CCUIControlCenterView","CCUIControlCenterContainerView","CCUIMainViewController"];
for(const name of hosts){try{if(cls(name))hook(name,"layoutSubviews",(self,orig)=>{const r=orig();after(.05,()=>build(self));return r})}catch(e){}}
function apply(){for(const n of hosts){let a=[];try{a=views(n)||[]}catch(e){}for(const h of a)build(h)}}
apply();
onPrefs(()=>{for(const x of roots)removeRoot(x.root);roots.length=0;apply()});
onSwitch(v=>{enabled=v;if(!v){for(const x of roots)removeRoot(x.root);roots.length=0}else apply()});
