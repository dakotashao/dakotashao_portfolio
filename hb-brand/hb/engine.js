// 新版：莓果用弹簧物理逐帧算（不是一段段 keyframe 拼起来）
{
const P=window.P;
const $=s=>document.querySelector(s);
const K=38/185,CX=487*K,CY=678*K,BOTY=862*K;
$("#bsq").style.transformOrigin=`0px ${BOTY-CY}px`;$("#bsv").setAttribute("x",-CX);$("#bsv").setAttribute("y",-CY);
$("#bsv").innerHTML=`<g class="lg l1" style="transform-origin:405px 835px">${BP.l1}</g><g class="lg l2" style="transform-origin:575px 830px">${BP.l2}</g>${P.act&&P.act.arms?'<g class="arm m1" style="transform-origin:330px 690px"><rect x="307" y="680" width="46" height="125" rx="23" fill="#5E55B4"/></g><g class="arm m2" style="transform-origin:645px 690px"><rect x="622" y="680" width="46" height="125" rx="23" fill="#5E55B4"/></g>':''}${BP.bf}${P.act?'<g class="lf" style="transform-origin:487px 505px">'+BP.top+'</g>':BP.top}<g class="ey" style="transform-origin:548px 650px">${BP.look}</g>`;
const g=$("#bmv"),fl=$("#bfl"),q=$("#bsq"),eyE=$("#bsv .ey"),l1=$("#bsv .l1"),l2=$("#bsv .l2"),berry=$("#berry");
const O={x:209.6,y:91},EDGE=P.edge||512,PY=-34;
const ORDER=["h","o","u","r1","b","er","r2","y"],SPK=["sp1","sp2","sp3"];
let SL=1,anims=[],raf=0,start=0,st,T;
const A=(el,kf,o)=>{const a=el.animate(kf,Object.assign({fill:"forwards"},o,{duration:o.duration*SL,delay:(o.delay||0)*SL}));anims.push(a);return a};
const L=k=>{const p=$("#L_"+k);p.style.transformBox="fill-box";p.style.transformOrigin="50% 100%";p.style.strokeWidth=0;return p};
function text(){ORDER.forEach((k,i)=>A(L(k),[{transform:"translateY(10px) scale(.6)",opacity:0},{transform:"translateY(-3px) scale(1.06,.96)",opacity:1,offset:.6},{transform:"none",opacity:1}],{duration:400,delay:i*45,easing:"cubic-bezier(.34,1.3,.5,1)",fill:"both"}));
 SPK.forEach(k=>A(L(k),[{opacity:0},{opacity:0}],{duration:1,fill:"forwards"}));return ORDER.length*45+400}

const sp=p=>({p,v:0});
const step=(s,tg,k,z,dt)=>{const c=2*z*Math.sqrt(k);s.v+=(k*(tg-s.p)-c*s.v)*dt;s.p+=s.v*dt};
const ss=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const bump=(t,a,d)=>{const u=(t-a)/d;return u<0||u>1?0:Math.sin(Math.PI*u)};
const HOP=P.turn==="hop",ACT=P.act;
const lin=(u,pts)=>{for(let i=1;i<pts.length;i++)if(u<=pts[i][0]){const[a,b]=[pts[i-1],pts[i]];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}return pts[pts.length-1][1]};
const m1=$("#bsv .m1"),m2=$("#bsv .m2"),lf=$("#bsv .lf");

function init(){
 const T0=text()-150;
 T={T0,TL:T0+380,T1:T0+860};T.TJ=T.T1+P.ant;T.T2=T.TJ+P.JD;T.TT=T.T2+P.turnAt;
 T.TE=HOP?T.TT+P.TH*.5:T.TT;               // 眼睛转向我们
 T.TR=HOP?T.TT+P.TH+80:T.T2+220;           // 收腿
 T.TS=HOP?T.TT+P.TH-40:T.T2+260;           // 星星
 T.TI=(HOP?T.TT+P.TH:T.T2)+700;            // 进入待机呼吸
 T.blinks=[T0+640,T.TE+420];
 st={x:sp(EDGE+50),y:sp(PY),s:sp(0),r:sp(4),ls:sp(0),a1:sp(0),a2:sp(0),ex:sp(0),ey:sp(0),n1:sp(1),n2:sp(1),am:sp(20),as:sp(0),lf:sp(0),py:PY,flipped:0,simT:0,xL:0,yL:0,launched:0,landed:0,hopLanded:0};
 const o=L("o");o.style.transformOrigin="50% 50%";A(o,[{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(.85)"}],{duration:130,delay:T.T2-90,easing:"ease-in"});
 SPK.forEach((k,i)=>{const p=L(k);p.style.transformOrigin="0% 100%";A(p,[{opacity:0,transform:"scale(0)"},{opacity:1,transform:"scale(1.2)",offset:.6},{opacity:1,transform:"none"}],{duration:320,delay:T.TS+i*70,easing:"cubic-bezier(.3,.8,.4,1)"})});
 A($("#tag"),[{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:400,delay:T.TS+160,easing:"ease-out",fill:"both"});
 if(P.shake){const ob=$("#L_o").getBBox(),ox=ob.x+ob.width/2,oy=ob.y+ob.height/2;
  ORDER.filter(k=>k!=="o").forEach((k,i)=>{const el=L(k),b=el.getBBox(),d=Math.hypot(b.x+b.width/2-ox,b.y+b.height/2-oy),a=Math.max(.35,1-d/260);
   if(P.shake==="ripple")A(el,[{transform:"none"},{transform:`translateY(${-6*a}px) scale(${1-.03*a},${1+.05*a})`,offset:.3},{transform:`translateY(${1.5*a}px) scale(${1+.04*a},${1-.05*a})`,offset:.6},{transform:`translateY(${-a}px)`,offset:.8},{transform:"none"}],{duration:420,delay:T.T2+d*1.1,easing:"ease-out"});
   if(P.shake==="jolt"){const r=i%2?1.5:-1.5;A(el,[{transform:"none"},{transform:"translateY(2px) scale(1.04,.92)",offset:.15},{transform:`translateY(-5px) scale(.98,1.04) rotate(${r}deg)`,offset:.45},{transform:`translateY(1px) rotate(${-r*.4}deg)`,offset:.7},{transform:"none"}],{duration:460,delay:T.T2+10,easing:"ease-out"})}
   if(P.shake==="wobble")A(el,[{transform:"none"},{transform:`rotate(${5*a}deg)`,offset:.18},{transform:`rotate(${-4*a}deg)`,offset:.4},{transform:`rotate(${2.5*a}deg)`,offset:.6},{transform:`rotate(${-a}deg)`,offset:.8},{transform:"none"}],{duration:560,delay:T.T2+d*.6,easing:"ease-out"});
  })}
}

function update(t,D){
 // —— 位置 ——
 if(t<T.TJ){
  if(t>=T.T0){const pre=t>=T.T1,k=pre?700:P.pk,z=pre?.9:P.pz;
   step(st.x,pre?EDGE+8:EDGE-4,k,z,D);step(st.y,pre?PY+4:PY,k,z,D)}
 }else if(t<T.T2){
  if(!st.launched){st.launched=1;st.xL=st.x.p;st.yL=st.y.p}
  const u=(t-T.TJ)/P.JD;                    // 时间线性 → 真正的抛物线（匀重力）
  st.x.p=st.xL+(O.x-st.xL)*u;st.y.p=st.yL+(O.y-st.yL)*u-4*P.H*u*(1-u);
 }else{
  let hy=0;if(HOP&&t>=T.TT&&t<T.TT+P.TH){const u=(t-T.TT)/P.TH;hy=-4*P.hopH*u*(1-u)}
  st.x.p=O.x;st.y.p=O.y+hy;
 }
 // —— 挤压/拉伸：跟着速度走 ——
 let sT=0,sk=P.landK,sz=P.landZ;
 if(t>=T.T1&&t<T.TJ){sT=P.antS;sk=600;sz=.85}
 else if(t>=T.TJ&&t<T.T2){const u=(t-T.TJ)/P.JD,vy=(O.y-st.yL)-4*P.H*(1-2*u);sT=-P.str*Math.min(1,Math.abs(vy)/(4*P.H));sk=900;sz=.7}
 if(HOP){if(t>=T.TT-P.hopAnt&&t<T.TT){sT=.07;sk=900;sz=.85}else if(t>=T.TT&&t<T.TT+P.TH){sT=-.05*Math.abs(1-2*(t-T.TT)/P.TH);sk=900;sz=.7}}
 const END=P.end&&t>=T.TE+260;if(END){sT=P.end.s;sk=180;sz=.55}
 if(!st.landed&&t>=T.T2){st.landed=1;st.s.v+=P.imp;st.r.v+=P.rimp}
 if(HOP&&!st.hopLanded&&t>=T.TT+P.TH){st.hopLanded=1;st.s.v+=P.imp*.4}
 step(st.s,sT,sk,sz,D);
 // —— 身体倾斜：滞后于运动 ——
 let rT=4,rk=200,rz=.5;
 if(t>=T.T0+P.tiltDelay)rT=18;
 if(t>=T.T1)rT=8;
 if(t>=T.TJ&&t<T.T2){rT=10-18*(t-T.TJ)/P.JD;rk=260;rz=.6}
 if(t>=T.T2){rT=0;rk=P.landK*.6;rz=P.landZ+.1}
 if(P.end&&t>=T.TE+260){rT=P.end.rot;rk=150;rz=.5}
 if(ACT&&t>=T.T1&&t<T.T2){if(t<T.TJ){rT=ACT.antRot;rk=400;rz=.7}else{const u=(t-T.TJ)/P.JD;rT=ACT.flip?(u<.12?-12:360*ss((u-.12)/.66)):lin(u,ACT.rot);rk=ACT.flip?1100:500;rz=.6}}
 if(ACT&&ACT.flip&&!st.flipped&&t>=T.T2){st.flipped=1;st.r.p-=360}
 step(st.r,rT,rk,rz,D);
 // —— 腿：弹出来、比身体慢半拍 ——
 const legOut=t>=T.TJ&&t<T.TR;
 step(st.ls,legOut?1:0,legOut?520:700,legOut?.5:.9,D);
 let aT=0;if(t>=T.TJ&&t<T.T2){const u=(t-T.TJ)/P.JD;aT=26*(1-u)-12*u}else if(HOP&&t>=T.TT&&t<T.TT+P.TH)aT=14;
 if(!ACT){step(st.a1,-aT,220,.45,D);step(st.a2,aT,220,.45,D)}
 else{let a1=0,a2=0,n=1;
  if(t>=T.TJ&&t<T.T2){const u=(t-T.TJ)/P.JD;
   if(u<.12){a1=a2=18;n=1.25}                                   // 蹬地：腿往后伸直
   else if(ACT.legs==="run"&&u<.72){const w=(u-.12)/.6,v=34*Math.sin(2*Math.PI*2*w)*(1-.3*w);a1=v;a2=-v;n=1+.12*Math.cos(4*Math.PI*w)} // 空中蹬两下
   else if(ACT.legs==="tuck"&&u<.8){a1=-30;a2=30;n=.55}          // 抱腿
   else{a1=a2=-22;n=1.15}}                                       // 落地前腿往前够
  else if(t>=T.T2&&t<T.T2+140)n=.8;                             // 落地腿被压弯
  step(st.a1,a1,1400,.55,D);step(st.a2,a2,1400,.55,D);step(st.n1,n,1400,.55,D);step(st.n2,n,1400,.55,D);
  if(ACT.arms){const on=t>=T.T1&&t<T.TR;step(st.as,on?1:0,520,.55,D);
   let r=20;if(t>=T.T1&&t<T.TJ)r=-8;else if(t>=T.TJ&&t<T.T2){const u=(t-T.TJ)/P.JD;r=u<.25?150:u<.65?122+28*Math.sin(2*Math.PI*2.5*(u-.25)/.4):75}
   step(st.am,r,500,.42,D)}
  const vy=(st.y.p-st.py)/D;st.py=st.y.p;
  step(st.lf,Math.max(-28,Math.min(28,vy*.08-st.r.v*.04)),260,.32,D)}
 // —— 眼睛 ——
 let ex=0,ey=0;
 if(t>=T.TL){ex=10;ey=6}if(t>=T.TJ){ex=10;ey=12}if(t>=T.TE){ex=-14;ey=4}
 if(P.end&&t>=T.TE+260){ex=P.end.ex;ey=P.end.ey}
 const snap=HOP&&Math.abs(t-T.TE)<6;      // 翻身那一瞬间直接换，不滑
 if(snap){st.ex.p=ex;st.ey.p=ey;st.ex.v=st.ey.v=0}
 step(st.ex,ex,420,.8,D);step(st.ey,ey,420,.8,D);
}

function render(t){
 berry.setAttribute("opacity",t>=T.T0?1:0);
 g.style.transform=`translate(${st.x.p.toFixed(2)}px,${st.y.p.toFixed(2)}px)`;
 const f=HOP?-1+2*ss((t-(T.TT+P.TH*.3))/(P.TH*.36)):-1;
 fl.style.transform=`scaleX(${f.toFixed(3)})`;
 const br=t>T.TI?.012*Math.sin(2*Math.PI*(t-T.TI)/2000)*ss((t-T.TI)/600):0;
 const s=st.s.p+br;
 const F=BOTY-CY,th=(t>=T.T2&&P.end?st.r.p:0)*Math.PI/180,cx=-F*Math.sin(th),cy=-(F-F*Math.cos(th)); // 落地后绕身体中心转，不歪出 o
 q.style.transform=`translate(${cx.toFixed(2)}px,${cy.toFixed(2)}px) rotate(${st.r.p.toFixed(2)}deg) scale(${(1+s*.9).toFixed(4)},${(1-s).toFixed(4)})`;
 let b=0;T.blinks.forEach(x=>b=Math.max(b,bump(t,x,150)));
 if(t>T.TI+1000){const ph=(t-T.TI-1000)%3400;b=Math.max(b,bump(ph,0,150))}
 eyE.style.transform=`translate(${st.ex.p.toFixed(2)}px,${st.ey.p.toFixed(2)}px) scaleY(${(1-.9*b).toFixed(3)})`;
 const ls=Math.max(0,st.ls.p);
 l1.style.transform=`rotate(${st.a1.p.toFixed(2)}deg) scale(${ls.toFixed(3)},${(ls*st.n1.p).toFixed(3)})`;
 l2.style.transform=`rotate(${st.a2.p.toFixed(2)}deg) scale(${ls.toFixed(3)},${(ls*st.n2.p).toFixed(3)})`;
 if(m1){const a=Math.max(0,st.as.p);m1.style.transform=`rotate(${st.am.p.toFixed(2)}deg) scale(${a.toFixed(3)})`;m2.style.transform=`rotate(${(-st.am.p).toFixed(2)}deg) scale(${a.toFixed(3)})`}
 if(lf)lf.style.transform=`rotate(${st.lf.p.toFixed(2)}deg)`;
}

const DT=1000/240;
function frame(now){const tt=(now-start)/SL;while(st.simT<tt){update(st.simT,DT/1000);st.simT+=DT}render(st.simT);raf=requestAnimationFrame(frame)}
function play(sl){cancelAnimationFrame(raf);anims.forEach(a=>a.cancel());anims=[];SL=sl||SL;init();start=performance.now();raf=requestAnimationFrame(frame)}
addEventListener("message",e=>{if(e.data&&e.data.type==="play")play(e.data.sl)});
play(1);
}
