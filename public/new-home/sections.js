/* Home page v7: each section's script from the handoff index.html, in page order; unchanged except the hero's
   rotating line, which goes through T() for the language toggle.
   Generated: do not hand-edit. The page calls window.__slV7Init() once the markup is in place. */
(function(){
window.__slV7Init = function(){
var T=function(s){ return window.__slV7T ? window.__slV7T(s) : s; };
/* ---- script 1 ---- */
(function(){
var LINES=[["answers 24/7", "answers"], ["handles bookings", "bookings"], ["takes orders", "orders"], ["posts to your socials", "socials"], ["texts your regulars", "texts"], ["sends financial reports", "reports"], ["writes blog posts", "blog"], ["handles loyalty rewards", "loyalty"], ["makes your life easier", "easier"]], BEAT=2.6, REST=1.6;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function find(id){var e=document.getElementById(id); if(e) return e; var hosts=document.querySelectorAll('*'); for(var i=0;i<hosts.length;i++){var r=hosts[i].shadowRoot; if(r){var f=r.getElementById(id); if(f) return f;}} return null;}
function start(){
  var sc=find('shc'), lc=find('loop'), el=find('rline');
  if(!window.ShortyHero||!sc||!lc||!el||!sc.clientWidth){ return setTimeout(start,120); }
  if(sc.__mounted) return; sc.__mounted=true;
  var shorty=ShortyHero.mountShorty(sc,{lookAt:lc});
  var loop=ShortyHero.mountLoop(lc,{onLand:function(){shorty.hop();}});
  var last=-2, t0=performance.now()/1000, N=LINES.length, CYCLE=N*BEAT+REST;
  function step(){
    var t=(performance.now()/1000-t0)%CYCLE, i=Math.floor(t/BEAT), local=t-i*BEAT, idx=i<N?i:-1;
    if(idx!==last){ last=idx; if(idx>=0) loop.play(LINES[idx][1]); else loop.rest(); }
    var prev=idx<0?N-1:(idx===0?-1:idx-1), txt, y;
    if(idx<0){ var u=Math.min(1,local/0.3); txt=T(LINES[N-1][0]); y=-100*u*u; }
    else if(local<0.3&&prev>=0){ var u2=local/0.3; txt=T(LINES[prev][0]); y=-100*u2*u2; }
    else if(local<0.3){ txt=T(LINES[idx][0]); y=100; }
    else { var u3=Math.min(1,(local-0.3)/0.35); txt=T(LINES[idx][0]); y=100*Math.pow(1-u3,3); }
    if(RM){ txt = idx<0?T(LINES[N-1][0]):T(LINES[idx][0]); y=0; }
    if(el.textContent!==txt) el.textContent=txt; el.style.transform='translateY('+y+'%)';
    requestAnimationFrame(step);
  }
  step();
}
start();
})();

/* ---- script 2 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-app').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
  var sc=all('#a3shorty')[0], lc=all('canvas.lp3')[0];
  if(!window.ShortyHero||!sc||!lc||!sc.clientWidth) return setTimeout(start,120);
  if(sc.__m) return; sc.__m=true;
  var shorty=ShortyHero.mountShorty(sc,{lookAt:lc});
  var loop=ShortyHero.mountLoop(lc,{onLand:function(){ shorty.hop(); }});
  function run(){ loop.rest(); setTimeout(function(){ loop.play('bookings'); }, 1800); }
  setTimeout(function(){ loop.play('bookings'); }, 1800); setInterval(run, 9000);
}
start();
})();

/* ---- script 3 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-boss').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
var sc=all('#b4shorty')[0], cks=all('canvas.ck');
  if(!window.ShortyHero||!sc||cks.length<1||!sc.clientWidth) return setTimeout(start,120);
  if(sc.__m) return; sc.__m=true;
  var shorty=ShortyHero.mountShorty(sc,{});
  var loops=cks.map(function(c){ return ShortyHero.mountLoop(c,{onLand:function(){ shorty.hop(); }}); });
  function run(){ loops.forEach(function(l,i){ l.rest(); setTimeout(function(){ shorty.lookAt=cks[i]; l.play('check'); }, 1200+i*900); }); }
  run(); setInterval(run, 11000);
}
start();
})();

/* ---- script 4 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-find').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
var orb=all('.orb')[0], cu=all('.cu')[0], hl=all('.hl')[0], hw=all('.hwrap')[0], mc=all('canvas.mag')[0], hc=all('canvas.hlc')[0], fy=all('.fy')[0], sc=all('#f5shorty')[0], lens=all('.lens')[0], lin=all('.lin')[0], h2=all('.hwrap h2')[0];
  if(!window.ShortyHero||!orb||!hw||!mc||!hc||!fy||!sc||!lens||!h2||!sc.clientWidth) return setTimeout(start,120);
  if(hw.__m) return; hw.__m=true;
  var cl=h2.cloneNode(true); [].slice.call(cl.querySelectorAll('canvas')).forEach(function(c){c.remove();}); cl.style.margin='0'; lin.appendChild(cl);
  var shorty=ShortyHero.mountShorty(sc,{lookAt:mc,pad:1.3}), exD=false, wound=false;
  var loop=ShortyHero.mountLoop(mc,{onLand:function(){ shorty.hop(); }});
  var g=hc.getContext('2d'), RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MAG=1.6, t0=null, drawnAt=null;
  function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;}
  function rel(el){ var a=el.getBoundingClientRect(), b=hw.getBoundingClientRect(); return {l:a.left-b.left,t:a.top-b.top,w:a.width,h:a.height}; }
  function drawHL(p,t){ var d=window.devicePixelRatio||1, r=hc.getBoundingClientRect(), W=Math.round(r.width*d), H=Math.round(r.height*d);
    if(hc.width!==W||hc.height!==H){hc.width=W;hc.height=H;} g.clearRect(0,0,W,H); if(p<=0) return;
    var k=Math.floor(t*6)*2.39, x0=W*0.02, x1=x0+(W*0.96)*p, y=H*0.5, hh=H*0.30, n=40, i, top=[], bot=[];
    for(i=0;i<=n;i++){ var x=x0+(x1-x0)*i/n, w=Math.sin(i*0.9+k)*H*0.018+Math.sin(i*0.37)*H*0.03; top.push([x,y-hh+w-H*0.02*(i/n)]); bot.push([x,y+hh+w*0.7-H*0.02*(i/n)]); }
    g.fillStyle='rgba(113,238,184,.36)'; g.beginPath(); g.moveTo(top[0][0]-hh*0.25,y); top.forEach(function(q){g.lineTo(q[0],q[1]);});
    g.quadraticCurveTo(x1+hh*0.45,y,bot[n][0],bot[n][1]); for(i=n;i>=0;i--) g.lineTo(bot[i][0],bot[i][1]); g.closePath(); g.fill(); }
  function place(P,C,showLens,op){ mc.style.opacity=op; var gc=0.4286*C, r=0.205*C;
    mc.style.width=C+'px'; mc.style.height=C+'px'; mc.style.transform='translate('+(P[0]-gc)+'px,'+(P[1]-gc)+'px)';
    lens.style.width=lens.style.height=(2*r)+'px'; lens.style.transform='translate('+(P[0]-r)+'px,'+(P[1]-r)+'px)'; lens.style.opacity=showLens?1:0;
    var hr=rel(h2); lin.style.width=hr.w+'px'; lin.style.left=(hr.l-(P[0]-r))+'px'; lin.style.top=(hr.t-(P[1]-r))+'px';
    lin.style.transformOrigin=(P[0]-hr.l)+'px '+(P[1]-hr.t)+'px'; lin.style.transform='scale('+MAG+')'; }
  function frame(){ var t=performance.now()/1000, fs=parseFloat(getComputedStyle(h2).fontSize), SM=2.2*fs, BG=4.0*fs;
    var s=rel(sc), f=rel(fy), c=rel(cu), h=rel(hl);
    var REST=[s.l+s.w+0.4*SM, s.t+s.h*0.3], A=[c.l+0.6*fs, c.t+c.h*0.55], B=[f.l+f.w-0.6*fs, f.t+f.h*0.55], H=[h.l+0.2*fs, h.t+h.h*0.45];
    var P=REST, C=SM, lensOn=false, op=1, hp=0;
    var rc=rel(hc), O=null, os=0;
    if(t0!==null && !RM){ var e=t-t0;
      if(e<0.8){ var u=ease(e/0.8); P=[REST[0]+(A[0]-REST[0])*u, REST[1]+(A[1]-REST[1])*u-Math.sin(Math.PI*u)*0.3*BG]; C=SM+(BG-SM)*u; }
      else if(e<3.0){ var u2=ease((e-0.8)/2.2); P=[A[0]+(B[0]-A[0])*u2, A[1]+(B[1]-A[1])*u2+Math.sin(u2*Math.PI*3)*0.04*fs]; C=BG; lensOn=true; }
      else if(e<3.32){ if(!wound){ wound=true; loop.rest(); } P=B; C=BG; }
      else { op=0; P=B; C=BG; }
      var S0=[rc.l+rc.w*0.02, rc.t+rc.h*0.5];
      if(e>=3.3 && e<3.95){ var v=ease((e-3.3)/0.65); var B2=[B[0]+0.39*BG, B[1]+0.39*BG]; O=[B2[0]+(S0[0]-B2[0])*v, B2[1]+(S0[1]-B2[1])*v+Math.sin(Math.PI*v)*0.5*fs]; os=Math.min(1,(e-3.3)/0.15); }
      hp=e<3.95?0:ease((e-3.95)/0.9);
      if(e>=3.95 && e<5.05){ O=[rc.l+rc.w*(0.02+0.96*hp), rc.t+rc.h*0.5]; os=e<4.85?1:1-(e-4.85)/0.2; }
      if(e>=5.0 && !exD){ exD=true; shorty.lookAt=hc; shorty.excite(1.6); }
    } else if(RM && t0!==null){ hp=1; op=0; }
    if(O){ var th=rc.h*0.7, tw=th*0.85, bk=Math.floor(t*6), j=function(n){ return (Math.sin(bk*12.9898+n*78.233)*43758.5453)%1; };
      var r1=Math.round(20+30*Math.abs(j(1))), r2=Math.round(35+30*Math.abs(j(2))), r3=Math.round(20+30*Math.abs(j(3))), r4=Math.round(35+30*Math.abs(j(4)));
      orb.style.width=tw+'px'; orb.style.height=th+'px'; orb.style.borderRadius=r1+'% '+r2+'% '+r3+'% '+r4+'% / '+(25+20*Math.abs(j(6)))+'% '+(35+20*Math.abs(j(7)))+'% '+(25+20*Math.abs(j(8)))+'% '+(35+20*Math.abs(j(9)))+'%';
      orb.style.transform='translate('+(O[0]-tw/2)+'px,'+(O[1]-th/2)+'px) rotate('+(18+5*j(5))+'deg) skewX(-14deg) scale('+os+')'; orb.style.opacity=os; } else { orb.style.opacity=0; }
    place(P,C,lensOn,op); drawHL(hp,t);
    requestAnimationFrame(frame); }
  function go(){ if(drawnAt!==null) return; drawnAt=performance.now()/1000; loop.play('search'); t0=drawnAt+2.2; }
  if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) go(); }); },{threshold:0.35}).observe(hw); } else go();
  frame();

}
start();
})();

/* ---- script 5 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-tips').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
  var sc=all('#t6shorty')[0], lps=all('canvas.lp');
  if(!window.ShortyHero||!sc||lps.length<3||!sc.clientWidth) return setTimeout(start,120);
  if(sc.__m) return; sc.__m=true;
  var shorty=ShortyHero.mountShorty(sc,{lookAt:lps[0]});
  var loops=lps.map(function(c){ return ShortyHero.mountLoop(c,{onLand:function(){ shorty.hop(); }}); });
  function run(){ lps.forEach(function(c,i){ setTimeout(function(){ shorty.lookAt=c; loops[i].play(c.getAttribute('data-k')); }, 400+i*1500); }); }
  run(); setInterval(run, 11000);
}
start();
})();

/* ---- script 6 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-ctrl').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
var set=all('.set')[0], card=all('.ok')[0], sc=all('#c7shorty')[0], cv=all('canvas.lpc')[0], tgs=all('.set .seg');
  if(!set||!card||!cv||tgs.length<6||!set.clientWidth) return setTimeout(start,120);
  if(cv.__m) return; cv.__m=true;
  var shorty=window.ShortyHero&&sc?ShortyHero.mountShorty(sc,{}):null;
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Loop line: one free-flowing trim-path line with line boil (copied from switches.html, kit v11)
  var LC='#71EEB8', ORDER={'off':0,'ask':1,'auto':2}, FILL=['#3C3D44','#2E4A3E',LC], TXT=['#fff',LC,'#0F2A1F'];
  var g=cv.getContext('2d'), W=0, H=0, segs=[], legs=[], T=0, SC=1, HOME=[0,0];
  var cl=function(x){return Math.min(1,Math.max(0,x));}, eio=function(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
  function pill(s){var r=s.h/2,P=[],cx1=s.x+r,cx2=s.x+s.w-r,cy=s.y+r,a,x;
   for(a=Math.PI;a<=1.5*Math.PI;a+=0.15)P.push([cx1+r*Math.cos(a),cy+r*Math.sin(a)]);
   for(x=cx1;x<=cx2;x+=4)P.push([x,s.y]);
   for(a=-Math.PI/2;a<=Math.PI/2;a+=0.15)P.push([cx2+r*Math.cos(a),cy+r*Math.sin(a)]);
   for(x=cx2;x>=cx1;x-=4)P.push([x,s.y+s.h]);
   for(a=Math.PI/2;a<=1.12*Math.PI;a+=0.15)P.push([cx1+r*Math.cos(a),cy+r*Math.sin(a)]);
   return P;}
  function lens(P){var A=[0];for(var i=1;i<P.length;i++)A.push(A[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return A;}
  function at(P,A,l){var i=1;while(i<A.length-1&&A[i]<l)i++;var f=(l-A[i-1])/((A[i]-A[i-1])||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];}
  function boil(p,i){var k=Math.floor(T*6);return [p[0]+0.7*Math.sin(i*0.12+k*2.39),p[1]+0.7*Math.cos(i*0.17+k*1.71)];}
  function line(Q,lw){if(Q.length<2)return;g.lineWidth=lw;g.beginPath();Q.forEach(function(q,i){q=boil(q,i);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.stroke();}
  function hsh(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}
  function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
  function travel(A,B,seed){var dx=B[0]-A[0],dy=B[1]-A[1],D=Math.hypot(dx,dy)||1,ux=dx/D,uy=dy/D,nx=uy,ny=-ux; if(nx<0){nx=-nx;ny=-ny;}
   var k=Math.max(3,Math.round(D/(30*SC))),P=[],N=k*40,arcH=Math.min(40*SC,10*SC+D*0.15);
   for(var i=0;i<=N;i++){var s=i/N,li=Math.min(k-1,Math.floor(s*k)),th=2*Math.PI*k*s;var R=(8+16*hsh(seed*13+li))*SC*Math.min(1,s*k*1.5,(1-s)*k*1.5);
     var al=s*D-R*0.85*Math.sin(th)+0.35*R*(1-Math.cos(th)), pe=R*1.15*(1-Math.cos(th))+arcH*Math.sin(Math.PI*s);
     P.push([A[0]+ux*al+nx*pe,A[1]+uy*al+ny*pe]);}
   return P;}
  var START=0.5, MOVE=1.6, POUR=0.2, GAP=0.15, PER=MOVE+POUR+GAP, EXIT=1.3, END=START+PER*6, HOLD=END+EXIT+4.0, LOOPT=HOLD+0.8;
  function measure(){ var b=set.getBoundingClientRect(), d=window.devicePixelRatio||1; W=b.width+170; H=b.height; cv.width=Math.round(W*d); cv.height=Math.round(H*d); g.setTransform(d,0,0,d,0,0);
    SC=Math.max(0.55,Math.min(1,W/570)); HOME=[W-28*SC,18*SC];
    segs=tgs.map(function(tg){ var v=ORDER[tg.getAttribute('data-v')], el=tg.children[v], r=el.getBoundingClientRect(); return {el:el,x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height,v:v}; });
    var outl=segs.map(function(s){var P=pill(s).slice(0,-6);var j=0;P.forEach(function(p,k){if(p[0]>P[j][0])j=k;});return P.slice(j).concat(P.slice(0,j),P.slice(j,j+3));});
    legs=[]; for(var i=0;i<=6;i++){var prev=i?outl[i-1]:[HOME], next=i<6?outl[i]:[[HOME[0]+40*SC,HOME[1]-30*SC]];
      var tr=travel(prev[prev.length-1],next[0],i+1);var P=(i?prev:[]).concat(tr,(i<6?next:[]));var A=lens(P);
      var L0=i?lens(prev)[prev.length-1]:0; var sNext=i<6?A[(i?prev.length:0)+tr.length-1]:A[A.length-1];
      legs.push({P:P,A:A,L0:L0,sNext:sNext,L:i?L0:lens(outl[0])[outl[0].length-1]});} }
  function ribbon(leg,h){var tail=Math.min(Math.max(0,h-leg.L),leg.sNext);if(h-tail<1)return;var Q=[];for(var l=tail;l<h;l+=2)Q.push(at(leg.P,leg.A,l));Q.push(at(leg.P,leg.A,h));line(Q,2.8);}
  function frame(t){T=t;g.clearRect(0,0,W,H);g.strokeStyle=LC;g.lineCap='round';g.lineJoin='round';
   var reset=1-cl((t-HOLD)/0.5);
   segs.forEach(function(s,i){var t0=START+PER*i+MOVE;var f=cl((t-t0)/POUR)*reset;s.el.style.color=f>0.5?TXT[s.v]:'';
     if(f>0){g.globalAlpha=f;g.fillStyle=FILL[s.v];rr(s.x,s.y,s.w,s.h,s.h/2);g.fill();g.globalAlpha=1;}
     if(i===4){ var on=f>0.5; if(on!==card.__on){ card.__on=on; card.classList.toggle('in',on); if(on&&shorty) setTimeout(function(){shorty.hop();},450); } } });
   if(t<START)return;
   var i=Math.floor((t-START)/PER), e=t-START-PER*i, dur=MOVE;
   if(i>=6){i=6;e=t-END;dur=EXIT;}
   var leg=legs[i],TOT=leg.A[leg.A.length-1],h0=leg.L0; var h=h0+(TOT-h0)*eio(e/dur);
   if(i==6){ var Q=[];var tl=Math.max(0,h-leg.L*(1-eio(e/dur)));for(var l=tl;l<h;l+=2)Q.push(at(leg.P,leg.A,l));if(h-tl>1){Q.push(at(leg.P,leg.A,h));line(Q,2.8);} return; }
   ribbon(leg,h); }
  measure();
  if(RM){ frame(END+EXIT+0.5); return; }
  var s0=null; (function k(){ if(s0!==null) frame(((performance.now()-s0)/1000)%LOOPT); else frame(0); requestAnimationFrame(k); })();
  if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting&&s0===null){ measure(); s0=performance.now(); } }); },{threshold:0.4}).observe(set); } else s0=performance.now();

}
start();
})();

/* ---- script 7 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-keep').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
var list=all('.list')[0], cv=all('canvas.lpk')[0], sc=all('#k9shorty')[0], incs=all('.list .inc'), lis=all('.list li.nw'), names=all('.list li.nw .who b'), nEl=all('#k9n')[0], pEl=all('#k9p')[0];
  if(!list||!cv||incs.length<3||!list.clientWidth) return setTimeout(start,120);
  if(cv.__m) return; cv.__m=true;
  var shorty=window.ShortyHero&&sc?ShortyHero.mountShorty(sc,{}):null;
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Loop line (trim path + line boil, kit v11): he lassos each new customer and drops them into the list
  var LC='#71EEB8', g=cv.getContext('2d'), W=0, H=0, OY=110, T=0, SC=1, HOME=[0,0], spots=[], slots=[], legs=[], done=[], N0=1281, phone=false;
  var cl=function(x){return Math.min(1,Math.max(0,x));}, eio=function(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
  function lens(P){var A=[0];for(var i=1;i<P.length;i++)A.push(A[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return A;}
  function at(P,A,l){var i=1;while(i<A.length-1&&A[i]<l)i++;var f=(l-A[i-1])/((A[i]-A[i-1])||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];}
  function boil(p,i){var k=Math.floor(T*6);return [p[0]+0.7*Math.sin(i*0.12+k*2.39),p[1]+0.7*Math.cos(i*0.17+k*1.71)];}
  function line(Q,lw){if(Q.length<2)return;g.lineWidth=lw;g.beginPath();Q.forEach(function(q,i){q=boil(q,i);i?g.lineTo(q[0],q[1]+OY):g.moveTo(q[0],q[1]+OY);});g.stroke();}
  function hsh(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}
  function travel(A,B,seed){var dx=B[0]-A[0],dy=B[1]-A[1],D=Math.hypot(dx,dy)||1,ux=dx/D,uy=dy/D,nx=uy,ny=-ux; if(nx<0){nx=-nx;ny=-ny;}
   var k=Math.max(3,Math.round(D/(30*SC))),P=[],N=k*40,arcH=Math.min(40*SC,10*SC+D*0.15);
   for(var i=0;i<=N;i++){var s=i/N,li=Math.min(k-1,Math.floor(s*k)),th=2*Math.PI*k*s;var R=(8+16*hsh(seed*13+li))*SC*Math.min(1,s*k*1.5,(1-s)*k*1.5);
     var al=s*D-R*0.85*Math.sin(th)+0.35*R*(1-Math.cos(th)), pe=R*1.15*(1-Math.cos(th))+arcH*Math.sin(Math.PI*s);
     P.push([A[0]+ux*al+nx*pe,A[1]+uy*al+ny*pe]);}
   return P;}
  // a loose lasso: a hand-drawn oval around a box, starting on its right side, with a little overshoot
  function lasso(b,seed){ var cx=b.x+b.w/2, cy=b.y+b.h/2, rx=b.w/2+14*SC, ry=b.h/2+12*SC, P=[];
    for(var a=0;a<=Math.PI*2.18;a+=0.06){ var wob=1+0.05*Math.sin(a*3+seed)+0.03*Math.sin(a*5+seed*2); P.push([cx+rx*wob*Math.cos(a), cy+ry*wob*Math.sin(a)-(a>Math.PI*2?4*SC*(a-Math.PI*2):0)]); }
    return P; }
  var NR=3, START=0.6, PER=2.7, POP=0.25, LOOP=1.25, FLY=0.75, EXIT=1.3, END=START+PER*NR;
  function rel(el){ var a=el.getBoundingClientRect(), b=list.getBoundingClientRect(); return {x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}; }
  function measure(){ var b=list.getBoundingClientRect(), d=window.devicePixelRatio||1; W=b.width+320; H=b.height+OY; cv.width=Math.round(W*d); cv.height=Math.round(H*d); g.setTransform(d,0,0,d,0,0);
    phone=window.innerWidth<=900; SC=phone?0.7:1;
    incs.forEach(function(el,i){ el.style.opacity=0; });
    var iw=incs[0].offsetWidth, ih=incs[0].offsetHeight;
    spots=incs.map(function(el){ var w=el.offsetWidth, h=el.offsetHeight; return phone?{x:b.width-w-6,y:-h-34,w:w,h:h}:{x:b.width+70,y:70,w:w,h:h}; });
    slots=names.map(function(n){ return rel(n); });
    HOME=phone?[b.width-20,-90]:[b.width+250,20];
    legs=[]; var from=HOME;
    for(var i=0;i<NR;i++){ var L=lasso(spots[i],i+1), tr=travel(from,L[0],i+5), P=tr.concat(L), A=lens(P); legs.push({P:P,A:A,s0:lens(tr)[tr.length-1],L:lens(L)[L.length-1],lasso:L});
      from=[spots[i].x+spots[i].w+24*SC, spots[i].y-14*SC]; }
    var ex=travel(from,[HOME[0]+40,HOME[1]-30],9); legs.push({P:ex,A:lens(ex)}); }
  function fmt(n){ return n.toLocaleString('en-US'); }
  function frame(t){ T=t; g.clearRect(0,0,W,H); g.strokeStyle=LC; g.lineCap='round'; g.lineJoin='round';
    for(var i=0;i<NR;i++){ var t0=START+PER*i, e=t-t0, el=incs[i], sp=spots[i], sl=slots[i];
      if(e<0){ el.style.opacity=0; continue; }
      var leg=legs[i];
      if(e<POP+LOOP){ var p=cl(e/POP); el.style.opacity=p; el.style.transform='translate('+sp.x+'px,'+sp.y+'px) scale('+(0.85+0.15*eio(p))+')';
        if(e>POP*0.4){ var u=eio((e-POP*0.4)/LOOP), TOT=leg.A[leg.A.length-1], h=TOT*u, tail=Math.min(Math.max(0,h-leg.L),leg.s0), Q=[]; for(var l=tail;l<h;l+=2)Q.push(at(leg.P,leg.A,l)); if(Q.length>1){Q.push(at(leg.P,leg.A,h)); line(Q,2.8);} } }
      else if(e<POP+LOOP+FLY){ var v=eio((e-POP-LOOP)/FLY), dx=(sl.x-sp.x)*v, dy=(sl.y-6-sp.y)*v-Math.sin(Math.PI*v)*40*SC, s=1-0.25*v;
        el.style.opacity=1-v*0.9; el.style.transform='translate('+(sp.x+dx)+'px,'+(sp.y+dy)+'px) scale('+s+')';
        var cx=sp.x+sp.w/2, cy=sp.y+sp.h/2; line(leg.lasso.map(function(q){ return [cx+dx+(q[0]-cx)*s, cy+dy+(q[1]-cy)*s]; }),2.8); }
      else { el.style.opacity=0; lis[i].classList.add('in');
        if(!done[i]){ done[i]=true; var c=done.filter(Boolean).length; nEl.textContent=fmt(N0+c); pEl.textContent='+'+c+' today'; if(shorty) shorty.hop(); }
        if(e<POP+LOOP+FLY+0.45 && i<NR){ var w2=eio((e-POP-LOOP-FLY)/0.45), cx2=sl.x+sl.w/2, cy2=sl.y+sl.h/2, s2=0.75*(1-w2*0.15), ddx=sl.x-sp.x, ddy=sl.y-6-sp.y, cx0=sp.x+sp.w/2, cy0=sp.y+sp.h/2;
          var Lp=leg.lasso.map(function(q){ return [cx0+ddx+(q[0]-cx0)*0.75, cy0+ddy+(q[1]-cy0)*0.75]; }), A=lens(Lp), TT=A[A.length-1], Q=[]; for(var l2=TT*w2;l2<TT;l2+=2)Q.push(at(Lp,A,l2)); if(Q.length>1) line(Q,2.8); } } }
    if(t>=END && t<END+EXIT){ var lg=legs[NR], u4=eio((t-END)/EXIT), TT2=lg.A[lg.A.length-1], hh=TT2*u4, tl=Math.max(0,hh-90*SC*(1-u4)), Q2=[]; for(var l3=tl;l3<hh;l3+=2)Q2.push(at(lg.P,lg.A,l3)); if(Q2.length>1){Q2.push(at(lg.P,lg.A,hh)); line(Q2,2.8);} } }
  measure();
  if(RM){ lis.forEach(function(l){ l.classList.add('in'); }); nEl.textContent=fmt(N0+3); pEl.textContent='+3 today'; return; }
  function run(){ var s0=performance.now(); (function k(){ var t=(performance.now()-s0)/1000; frame(t); if(t<END+EXIT+0.3) requestAnimationFrame(k); else g.clearRect(0,0,W,H); })(); }
  if('IntersectionObserver' in window){ var ran=false; new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting&&!ran){ ran=true; measure(); run(); } }); },{threshold:0.4}).observe(list); } else run();

}
start();
})();

/* ---- script 8 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-reach').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
var vis=all('.vis')[0], cv=all('canvas.lpr')[0], sc=all('#r10shorty')[0], pcs=all('.pool .pc'), sas=all('.stack .sa'), sm=all('.stack .sm')[0], nEl=all('#r10n')[0], wEl=all('#r10w')[0], pm=all('.pmore')[0], go=all('.rb .go')[0], gol=all('.gol')[0], rb=all('.rb')[0], tap=all('.tapr')[0], gck=all('canvas.gck')[0];
  if(!vis||!cv||pcs.length<3||!vis.clientWidth) return setTimeout(start,120);
  if(cv.__m) return; cv.__m=true;
  var shorty=window.ShortyHero&&sc?ShortyHero.mountShorty(sc,{}):null;
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Loop line (trim path + line boil, kit v11): he lassos each customer and drops them into the outgoing text's "To"
  var LC='#71EEB8', g=cv.getContext('2d'), W=0, H=0, OY=40, T=0, SC=1, HOME=[0,0], spots=[], slots=[], legs=[], done=[], counted=false;
  var cl=function(x){return Math.min(1,Math.max(0,x));}, eio=function(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
  function lens(P){var A=[0];for(var i=1;i<P.length;i++)A.push(A[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return A;}
  function at(P,A,l){var i=1;while(i<A.length-1&&A[i]<l)i++;var f=(l-A[i-1])/((A[i]-A[i-1])||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];}
  function boil(p,i){var k=Math.floor(T*6);return [p[0]+0.7*Math.sin(i*0.12+k*2.39),p[1]+0.7*Math.cos(i*0.17+k*1.71)];}
  function line(Q,lw){if(Q.length<2)return;g.lineWidth=lw;g.beginPath();Q.forEach(function(q,i){q=boil(q,i);i?g.lineTo(q[0],q[1]+OY):g.moveTo(q[0],q[1]+OY);});g.stroke();}
  function hsh(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}
  function travel(A,B,seed){var dx=B[0]-A[0],dy=B[1]-A[1],D=Math.hypot(dx,dy)||1,ux=dx/D,uy=dy/D,nx=uy,ny=-ux; if(nx<0){nx=-nx;ny=-ny;}
   var k=Math.max(3,Math.round(D/(30*SC))),P=[],N=k*40,arcH=Math.min(40*SC,10*SC+D*0.15);
   for(var i=0;i<=N;i++){var s=i/N,li=Math.min(k-1,Math.floor(s*k)),th=2*Math.PI*k*s;var R=(8+16*hsh(seed*13+li))*SC*Math.min(1,s*k*1.5,(1-s)*k*1.5);
     var al=s*D-R*0.85*Math.sin(th)+0.35*R*(1-Math.cos(th)), pe=R*1.15*(1-Math.cos(th))+arcH*Math.sin(Math.PI*s);
     P.push([A[0]+ux*al+nx*pe,A[1]+uy*al+ny*pe]);}
   return P;}
  function lasso(b,seed){ var cx=b.x+b.w/2, cy=b.y+b.h/2, rx=b.w/2+14*SC, ry=b.h/2+11*SC, P=[];
    for(var a=0;a<=Math.PI*2.18;a+=0.06){ var wob=1+0.05*Math.sin(a*3+seed)+0.03*Math.sin(a*5+seed*2); P.push([cx+rx*wob*Math.cos(a), cy+ry*wob*Math.sin(a)]); }
    return P; }
  var NR=3, START=0.6, PER=2.6, POP=0.0, LOOP=1.3, FLY=0.75, EXIT=1.2, END=START+PER*NR;
  function rel(el){ var a=el.getBoundingClientRect(), b=vis.getBoundingClientRect(); return {x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}; }
  function measure(){ var b=vis.getBoundingClientRect(), d=window.devicePixelRatio||1; W=b.width; H=b.height+OY; cv.width=Math.round(W*d); cv.height=Math.round(H*d); g.setTransform(d,0,0,d,0,0);
    SC=window.innerWidth<=900?0.7:1;
    pcs.forEach(function(el){ el.style.transform=''; el.style.opacity=''; });
    spots=pcs.map(rel);
    slots=sas.map(function(el){ var r=rel(el); return {x:r.x+r.w/2, y:r.y+r.h/2}; });
    HOME=[W-20*SC,-20*SC];
    legs=[]; var from=HOME;
    for(var i=0;i<NR;i++){ var L=lasso(spots[i],i+1), tr=travel(from,L[0],i+5), P=tr.concat(L), A=lens(P); legs.push({P:P,A:A,s0:lens(tr)[tr.length-1],L:lens(L)[L.length-1],lasso:L});
      from=[spots[i].x+spots[i].w+20*SC, spots[i].y+spots[i].h/2]; }
    var ex=travel(from,[W+30,-30],9); legs.push({P:ex,A:lens(ex)}); }
  function finish(){ if(counted) return; counted=true; sm.classList.add('in'); pm.style.opacity='.35'; var c0=performance.now();
    (function k(){ var u=cl((performance.now()-c0)/900); nEl.textContent=3+Math.round(209*eio(u)); if(u<1) requestAnimationFrame(k); else { if(shorty) shorty.hop(); setTimeout(send,900); } })(); }
  function send(){ tap.classList.add('on'); go.classList.add('press');
    setTimeout(function(){ go.classList.remove('press'); go.classList.add('sent'); rb.classList.add('sent'); gol.textContent='Sent to 212';
      var ck=window.ShortyHero?ShortyHero.mountLoop(gck,{onLand:function(){ if(shorty) shorty.hop(); }}):null; if(ck) setTimeout(function(){ ck.play('check'); },150); },260); }
  function frame(t){ T=t; g.clearRect(0,0,W,H); g.strokeStyle=LC; g.lineCap='round'; g.lineJoin='round';
    for(var i=0;i<NR;i++){ var t0=START+PER*i, e=t-t0, el=pcs[i], sp=spots[i], sl=slots[i], leg=legs[i];
      if(e<0) continue;
      if(e<LOOP){ var u=eio(e/LOOP), TOT=leg.A[leg.A.length-1], h=TOT*u, tail=Math.min(Math.max(0,h-leg.L),leg.s0), Q=[]; for(var l=tail;l<h;l+=2)Q.push(at(leg.P,leg.A,l)); if(Q.length>1){Q.push(at(leg.P,leg.A,h)); line(Q,2.8);} }
      else if(e<LOOP+FLY){ var v=eio((e-LOOP)/FLY), cx=sp.x+sp.w/2, cy=sp.y+sp.h/2, dx=(sl.x-cx)*v, dy=(sl.y-cy)*v-Math.sin(Math.PI*v)*50*SC, s=1-0.75*v;
        el.style.opacity=1-v*0.8; el.style.transform='translate('+dx+'px,'+dy+'px) scale('+s+')'; el.style.transformOrigin='50% 50%';
        line(leg.lasso.map(function(q){ return [cx+dx+(q[0]-cx)*s, cy+dy+(q[1]-cy)*s]; }),2.8); }
      else { el.style.opacity=0; sas[i].classList.add('in');
        if(!done[i]){ done[i]=true; var c=done.filter(Boolean).length; nEl.textContent=c; wEl.textContent=c===1?'person':'people'; if(shorty) shorty.hop(); } } }
    if(t>=END-0.4) finish();
    if(t>=END && t<END+EXIT){ var lg=legs[NR], u4=eio((t-END)/EXIT), TT=lg.A[lg.A.length-1], hh=TT*u4, tl=Math.max(0,hh-90*SC*(1-u4)), Q2=[]; for(var l3=tl;l3<hh;l3+=2)Q2.push(at(lg.P,lg.A,l3)); if(Q2.length>1){Q2.push(at(lg.P,lg.A,hh)); line(Q2,2.8);} } }
  measure();
  if(RM){ pcs.forEach(function(p){ p.style.opacity=0; }); sas.forEach(function(a){ a.classList.add('in'); }); sm.classList.add('in'); nEl.textContent='212'; go.classList.add('sent'); rb.classList.add('sent'); gol.textContent='Sent to 212'; if(window.ShortyHero) ShortyHero.mountLoop(gck,{}).play('check'); return; }
  function run(){ var s0=performance.now(); (function k(){ var t=(performance.now()-s0)/1000; frame(t); if(t<END+EXIT+4.5) requestAnimationFrame(k); else g.clearRect(0,0,W,H); })(); }
  if('IntersectionObserver' in window){ var ran=false; new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting&&!ran){ ran=true; measure(); run(); } }); },{threshold:0.35}).observe(vis); } else run();

}
start();
})();

/* ---- script 9 ---- */
(function(){
function all(sel){var out=[].slice.call(document.getElementById('sec-close').querySelectorAll(sel)); document.querySelectorAll('*').forEach(function(h){ if(h.shadowRoot) out=out.concat([].slice.call(h.shadowRoot.querySelectorAll(sel))); }); return out;}
function start(){
var plans=all('.plans')[0], cv=all('canvas.lpp')[0], sc=all('#c11shorty')[0], amt=all('.pl .amt')[0];
  if(!plans||!cv||!amt||!plans.clientWidth) return setTimeout(start,120);
  if(cv.__m) return; cv.__m=true;
  var shorty=window.ShortyHero&&sc?ShortyHero.mountShorty(sc,{lookAt:cv}):null;
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Loop line (trim path + line boil, kit v11): he flows in, circles the $0 and slips away
  var LC='#71EEB8', g=cv.getContext('2d'), W=0, H=0, T=0, SC=1, leg=null;
  var cl=function(x){return Math.min(1,Math.max(0,x));}, eio=function(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
  function lens(P){var A=[0];for(var i=1;i<P.length;i++)A.push(A[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return A;}
  function at(P,A,l){var i=1;while(i<A.length-1&&A[i]<l)i++;var f=(l-A[i-1])/((A[i]-A[i-1])||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];}
  function boil(p,i){var k=Math.floor(T*6);return [p[0]+0.7*Math.sin(i*0.12+k*2.39),p[1]+0.7*Math.cos(i*0.17+k*1.71)];}
  function line(Q,lw){if(Q.length<2)return;g.lineWidth=lw;g.beginPath();Q.forEach(function(q,i){q=boil(q,i);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.stroke();}
  function hsh(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}
  function travel(A,B,seed){var dx=B[0]-A[0],dy=B[1]-A[1],D=Math.hypot(dx,dy)||1,ux=dx/D,uy=dy/D,nx=uy,ny=-ux; if(nx<0){nx=-nx;ny=-ny;}
   var k=Math.max(3,Math.round(D/(30*SC))),P=[],N=k*40,arcH=Math.min(40*SC,10*SC+D*0.15);
   for(var i=0;i<=N;i++){var s=i/N,li=Math.min(k-1,Math.floor(s*k)),th=2*Math.PI*k*s;var R=(8+16*hsh(seed*13+li))*SC*Math.min(1,s*k*1.5,(1-s)*k*1.5);
     var al=s*D-R*0.85*Math.sin(th)+0.35*R*(1-Math.cos(th)), pe=R*1.15*(1-Math.cos(th))+arcH*Math.sin(Math.PI*s);
     P.push([A[0]+ux*al+nx*pe,A[1]+uy*al+ny*pe]);}
   return P;}
  function lasso(b){ var cx=b.x+b.w/2, cy=b.y+b.h/2, rx=b.w/2+14*SC, ry=b.h/2+8*SC, P=[];
    for(var a=0;a<=Math.PI*2.15;a+=0.05){ var wob=1+0.05*Math.sin(a*3+2)+0.03*Math.sin(a*5+4); P.push([cx+rx*wob*Math.cos(a), cy+ry*wob*Math.sin(a)]); }
    return P; }
  var START=0.4, IN=1.7, HOLD=1.4, OUT=1.2;
  function measure(){ var r=cv.getBoundingClientRect(), d=window.devicePixelRatio||1; W=r.width; H=r.height; cv.width=Math.round(W*d); cv.height=Math.round(H*d); g.setTransform(d,0,0,d,0,0);
    SC=window.innerWidth<=900?0.75:1; var a=amt.getBoundingClientRect(), b={x:a.left-r.left,y:a.top-r.top,w:a.width,h:a.height};
    var L=lasso(b), from=[W-30*SC, 18*SC], tr=travel(from,L[0],3), P=tr.concat(L), A=lens(P);
    var ex=travel(L[L.length-1],[W+40,-20],8); leg={P:P,A:A,s0:lens(tr)[tr.length-1],L:lens(L)[L.length-1],ex:ex,exA:lens(ex),lasso:L,lA:lens(L)}; }
  function frame(t){ T=t; g.clearRect(0,0,W,H); g.strokeStyle=LC; g.lineCap='round'; g.lineJoin='round'; var e=t-START, Q=[], l;
    if(e<0) return;
    if(e<IN){ var TOT=leg.A[leg.A.length-1], h=TOT*eio(e/IN), tail=Math.min(Math.max(0,h-leg.L),leg.s0); for(l=tail;l<h;l+=2)Q.push(at(leg.P,leg.A,l)); Q.push(at(leg.P,leg.A,h)); line(Q,2.8); return; }
    if(e<IN+HOLD){ line(leg.lasso,2.8); if(!frame.hop){ frame.hop=true; if(shorty) shorty.hop(); } return; }
    // he peels off the circle and slips away (rule 7)
    var u=eio((e-IN-HOLD)/OUT), LT=leg.lA[leg.lA.length-1], ET=leg.exA[leg.exA.length-1], tot=LT+ET, hd=tot*u+LT*(1-u)*0+LT*0, head=LT+ET*u, tl=LT*u+ET*Math.max(0,u-0.5)*2;
    var PP=leg.lasso.concat(leg.ex), AA=lens(PP); for(l=Math.min(tl,head);l<head;l+=2)Q.push(at(PP,AA,l)); if(Q.length) { Q.push(at(PP,AA,head)); line(Q,2.8); } }
  measure();
  if(RM){ frame(START+IN+0.1); return; }
  function run(){ var s0=performance.now(); (function k(){ var t=(performance.now()-s0)/1000; frame(t); if(t<START+IN+HOLD+OUT+0.2) requestAnimationFrame(k); else g.clearRect(0,0,W,H); })(); }
  if('IntersectionObserver' in window){ var ran=false; new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting&&!ran){ ran=true; measure(); run(); } }); },{threshold:0.4}).observe(plans); } else run();

}
start();
})();

/* ---- signup boxes (hero and section 11): Hire Shorty -> app.shortlistpass.com/freeshorty ---- */
["sec-hero","sec-close"].forEach(function(id){
  var sec=document.getElementById(id); if(!sec) return;
  var form=sec.querySelector("form"); if(!form) return;
  function go(e){
    if(e) e.preventDefault();
    var ins=form.querySelectorAll("input"), q=[];
    var type=(ins[0]&&ins[0].value||"").trim(), name=(ins[1]&&ins[1].value||"").trim();
    if(type) q.push("type="+encodeURIComponent(type));
    if(name) q.push("name="+encodeURIComponent(name));
    window.location.href="https://app.shortlistpass.com/freeshorty"+(q.length?"?"+q.join("&"):"");
  }
  var btn=form.querySelector("button"); if(btn) btn.addEventListener("click",go);
  form.addEventListener("submit",go);
  form.querySelectorAll("input").forEach(function(inp){ inp.addEventListener("keydown",function(e){ if(e.key==="Enter") go(e); }); });
});
};
})();
