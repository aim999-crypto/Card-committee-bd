/* কার্ড রেন্ডারার: প্রিভিউ ও PNG একই canvas থেকে আসে */
(function(){
const W=1586,H=1000,F='"Hind Siliguri","Noto Sans Bengali",sans-serif';
const rnd=s=>()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;
const hs=t=>{let h=2166136261;for(const c of t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const fmt=v=>v?new Date(v+"T00:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}).toUpperCase():"DD MMM YYYY";
function fit(c,t,x,y,max,size,wt){let s=size;c.font=`${wt} ${s}px ${F}`;while(c.measureText(t).width>max&&s>16){s-=2;c.font=`${wt} ${s}px ${F}`}c.fillText(t,x,y)}
function guil(c,col,y0,amp,n,ph){c.strokeStyle=col;c.lineWidth=1.2;for(let i=0;i<n;i++){c.beginPath();for(let x=0;x<=W;x+=6){const y=y0+i*5+Math.sin(x/90+i*.25+ph)*amp+Math.sin(x/33+i*.5)*amp/3;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
function micro(c,y,t,col){c.save();c.font=`700 10px ${F}`;c.fillStyle=col;c.textAlign="left";let s="";while(c.measureText(s).width<W)s+=t;c.fillText(s,0,y);c.restore()}
function holo(c,x,y,r){const g=c.createConicGradient?c.createConicGradient(0,x,y):null;
 if(g){["#ff9ec7","#ffe27a","#8affc1","#7ad7ff","#b69cff","#ff9ec7"].forEach((k,i)=>g.addColorStop(i/5,k));c.fillStyle=g}else c.fillStyle="#cde";
 c.globalAlpha=.85;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.globalAlpha=1;c.strokeStyle="#fffa";c.lineWidth=4;c.stroke();
 c.fillStyle="#0f3b2c";c.textAlign="center";c.font=`700 ${r*.5}px ${F}`;c.fillText("BD",x,y+r*.18);c.font=`700 ${r*.15}px ${F}`;c.fillText("কার্ড সমিতি",x,y+r*.5)}
function chip(c,x,y){const g=c.createLinearGradient(x,y,x+120,y+92);g.addColorStop(0,"#f3dc8f");g.addColorStop(.5,"#c9a64b");g.addColorStop(1,"#f0d77f");c.fillStyle=g;rr(c,x,y,120,92,14);c.fill();c.strokeStyle="#8a6d22";c.lineWidth=2;c.stroke();c.beginPath();[31,61].forEach(o=>{c.moveTo(x,y+o);c.lineTo(x+120,y+o)});[48,72].forEach(o=>{c.moveTo(x+o,y);c.lineTo(x+o,y+92)});c.stroke()}
function bars(c,x,y,w,h,seed){const r=rnd(seed);c.fillStyle="#17251f";let cx=x;while(cx<x+w){const bw=1+Math.floor(r()*4);if(r()>.3)c.fillRect(cx,y,bw,h);cx+=bw+1+Math.floor(r()*3)}}
function qr(c,x,y,s,seed){const r=rnd(seed),n=25,u=s/n;c.fillStyle="#17251f";for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=(i<8&&j<8)||(i<8&&j>n-9)||(i>n-9&&j<8);if(!f&&r()>.5)c.fillRect(x+j*u,y+i*u,u,u)}
 [[0,0],[n-7,0],[0,n-7]].forEach(([a,b])=>{c.fillStyle="#17251f";c.fillRect(x+a*u,y+b*u,7*u,7*u);c.fillStyle="#f7f3ea";c.fillRect(x+(a+1)*u,y+(b+1)*u,5*u,5*u);c.fillStyle="#17251f";c.fillRect(x+(a+2)*u,y+(b+2)*u,3*u,3*u)})}
function bg(c){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#fbf8ef");g.addColorStop(.5,"#eef2e6");g.addColorStop(1,"#f3e8df");c.fillStyle=g;c.fillRect(0,0,W,H);guil(c,"rgba(30,100,70,.13)",300,34,30,0);guil(c,"rgba(185,76,80,.10)",560,40,28,2)}
function finish(c){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(.25,"rgba(255,255,255,0)");g.addColorStop(.4,"rgba(255,255,255,.22)");g.addColorStop(.55,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();c.strokeStyle="#8da596";c.lineWidth=3;rr(c,8,8,W-16,H-16,40);c.stroke()}
function photo(c,img,x,y,w,h,alpha){c.save();c.globalAlpha=alpha||1;rr(c,x,y,w,h,12);c.clip();
 if(img&&img.naturalWidth){const k=Math.max(w/img.naturalWidth,h/img.naturalHeight),sw=w/k,sh=h/k;c.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,x,y,w,h)}
 else{c.fillStyle="#dce4dc";c.fillRect(x,y,w,h);c.fillStyle="#78917e";c.beginPath();c.arc(x+w/2,y+h*.33,w*.22,0,7);c.fill();c.beginPath();c.ellipse(x+w/2,y+h*.86,w*.36,h*.3,0,0,7);c.fill()}c.restore()}
function front(c,d,s,img){
 c.save();rr(c,0,0,W,H,48);c.clip();bg(c);
 const hg=c.createLinearGradient(0,0,W,0);hg.addColorStop(0,s.accent);hg.addColorStop(1,"#2e7657");c.fillStyle=hg;c.fillRect(0,0,W,245);
 c.save();c.beginPath();c.rect(0,0,W,245);c.clip();guil(c,"rgba(255,255,255,.09)",10,16,40,1);c.restore();
 c.fillStyle="#b94c50";c.fillRect(0,245,W,7);c.fillStyle="#d6b25a";c.fillRect(0,252,W,3);
 [[70,"#dbe7da"],[49,"#f5edda"],[36,"#b94349"]].forEach(([r,k])=>{c.fillStyle=k;c.beginPath();c.arc(125,118,r,0,7);c.fill()});
 c.fillStyle="#fff";c.textAlign="center";c.font=`700 31px ${F}`;c.fillText("BD",125,129);
 c.fillStyle="#fff";fit(c,d.cat.toUpperCase(),W/2+60,108,W-420,64,700);
 c.fillStyle="#fff";rr(c,W/2-190,128,500,56,28);c.fill();c.fillStyle=s.accent;c.font=`700 30px ${F}`;c.fillText(s.org,W/2+60,168);
 c.fillStyle="#ffe9c9";fit(c,d.tag,W/2+60,224,W-420,23,600);
 micro(c,270,"BANGLADESH CARD SOMITI · FUN NOVELTY CARD · ","rgba(23,37,31,.28)");
 c.save();c.shadowColor="#0003";c.shadowBlur=24;c.shadowOffsetY=10;c.fillStyle="#fff";rr(c,62,292,396,536,18);c.fill();c.restore();photo(c,img,70,300,380,520);
 c.strokeStyle="#8fa397";c.lineWidth=2;rr(c,62,292,396,536,18);c.stroke();
 const x=520,L=(t,X,y)=>{c.textAlign="left";c.fillStyle="#647268";c.font=`700 24px ${F}`;c.fillText(t,X,y)},V=(t,X,y,sz,m)=>{c.fillStyle="#17251f";c.textAlign="left";fit(c,t,X,y,m,sz,700)};
 L("নাম / NAME",x,335);V(d.name.toUpperCase()||"YOUR NAME",x,405,74,700);
 L("জন্মতারিখ",x,475);V(fmt(d.birth),x,535,46,340);L("ইস্যু",900,475);V(fmt(d.issue),900,535,46,320);
 L("কার্ড নম্বর",x,605);V(d.id||"BCS-0000-000",x,665,46,600);
 bars(c,x,712,560,80,hs(d.id+d.name));c.fillStyle="#647268";c.font=`600 20px ${F}`;c.fillText(String(hs(d.id)).padStart(10,"0").replace(/(\d{4})(?=\d)/g,"$1 "),x,822);
 chip(c,1390,292);holo(c,1340,520,100);photo(c,img,1250,650,150,200,.28);
 c.strokeStyle="#aab9aa";c.lineWidth=2;c.beginPath();c.moveTo(55,885);c.lineTo(W-55,885);c.stroke();
 c.textAlign="left";c.fillStyle=s.accent;c.font=`700 29px ${F}`;c.fillText("এই কার্ডধারী "+d.cat.replace(" কার্ড","")+" সদস্য",70,930);
 c.fillStyle="#a34246";c.font=`700 17px ${F}`;c.fillText("FUN NOVELTY CARD — NOT A GOVERNMENT ID / এটি সরকারি পরিচয়পত্র নয়",70,970);
 c.textAlign="right";c.fillStyle="#315d43";c.font=`italic 700 40px cursive`;c.fillText(d.signer,W-85,925);
 c.strokeStyle="#66816c";c.beginPath();c.moveTo(W-380,940);c.lineTo(W-85,940);c.stroke();c.font=`700 18px ${F}`;c.fillText(d.role,W-85,968);
 finish(c)}
function back(c,d,s){
 c.save();rr(c,0,0,W,H,48);c.clip();bg(c);
 const m=c.createLinearGradient(0,80,0,230);m.addColorStop(0,"#1c1f1d");m.addColorStop(1,"#050605");c.fillStyle=m;c.fillRect(0,80,W,150);
 c.fillStyle="#fff";c.fillRect(70,290,780,100);c.strokeStyle="#c9d3cb";c.lineWidth=1;for(let i=0;i<680;i+=14){c.beginPath();c.moveTo(70+i,290);c.lineTo(100+i,390);c.stroke()}
 c.textAlign="left";c.fillStyle="#315d43";c.font=`italic 700 54px cursive`;c.fillText(d.signer,100,365);
 c.fillStyle="#647268";c.font=`700 18px ${F}`;c.fillText("স্বাক্ষর / AUTHORISED SIGNATURE",70,415);
 c.fillStyle="#17251f";c.font=`600 27px ${F}`;
 ["• এটি একটি মজার ও বিনোদনমূলক কার্ড; সরকারি বা আইনি পরিচয়পত্র নয়।","• কোনো সেবা, সুবিধা বা পরিচয় যাচাইয়ে এটি ব্যবহার করা যাবে না।","• কার্ডের ট্রল লাইন নিছক রসিকতা; কাউকে আঘাত করা উদ্দেশ্য নয়।","• হারিয়ে গেলে যোগাযোগ: "+s.contact].forEach((t,i)=>c.fillText(t,70,490+i*52));
 qr(c,1170,290,300,hs(d.id));c.fillStyle="#647268";c.font=`600 20px ${F}`;c.textAlign="center";c.fillText(d.id,1320,625);
 bars(c,70,730,760,110,hs(d.name+d.id));micro(c,880,"FUN NOVELTY CARD · NOT A GOVERNMENT ID · ","rgba(23,37,31,.3)");
 c.textAlign="left";c.fillStyle=s.accent;c.font=`700 26px ${F}`;c.fillText(s.org,70,940);holo(c,1400,800,80);
 finish(c)}
window.BCS={W,H,draw(cv,side,d,s,img){cv.width=W;cv.height=H;const c=cv.getContext("2d");(side==="back"?back:front)(c,d,s,img)}};
})();
