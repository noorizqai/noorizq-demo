/* Noorizq branded document engine: A4 pages drawn on canvas, packed into a real PDF. Free, runs in the browser. */
(function(){
var W=1240,H=1754,M=100,TOP=250,BOT=1620;
var VI='#1a0b3d',VI2='#3a1c78',VI3='#5b2fc0',GO='#d9b05a',GO2='#f2d795',CR='#fbf7ee',INK='#241a3a',MUT='#6b6384',LINE='#e7dfd0';
var SERIF='Fraunces,Georgia,serif',SANS='Inter,Arial,sans-serif';
function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function rr(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function ls(g,v){try{g.letterSpacing=v}catch(e){}}
function lines(g,t,font,mw){g.font=font;var out=[];String(t==null?'':t).split('\n').forEach(function(par){var ws=par.split(' '),l='';ws.forEach(function(w){var tt=l?l+' '+w:w;if(g.measureText(tt).width>mw&&l){out.push(l);l=w}else l=tt});out.push(l)});return out}
function gbp(n){return '\u00a3'+n}
function star8(g,x,y,r,col,lw){g.strokeStyle=col;g.lineWidth=lw||2;g.beginPath();for(var k=0;k<16;k++){var a=Math.PI*2*k/16-Math.PI/2,q=k%2?r*.62:r;g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}g.closePath();g.stroke()}

function Doc(o){this.o=o;this.B=o.B;this.lc=o.lc;this.pages=[];this.y=0;this.g=null;this.cap=o.cap||'Draft made by Noorizq AI. Check before you rely on it.'}
Doc.prototype.np=function(){var c=cv(W,H),g=c.getContext('2d');g.fillStyle=CR;g.fillRect(0,0,W,H);this.pages.push(c);this.g=g;this.y=TOP};
Doc.prototype.need=function(h){if(!this.g||this.y+h>BOT)this.np()};
Doc.prototype.soft=function(){if(!this.g||BOT-this.y<700)this.np()};
Doc.prototype.cover=function(){var c=cv(W,H),g=c.getContext('2d'),o=this.o,B=this.B;this.pages.push(c);this.g=g;
 var gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,VI);gr.addColorStop(.6,'#2a1260');gr.addColorStop(1,VI2);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.globalAlpha=.16;for(var i=0;i<6;i++)star8(g,W-120,320,150+i*70,GO,2);g.restore();
 g.save();g.globalAlpha=.10;for(var j=0;j<5;j++){g.strokeStyle=GO2;g.lineWidth=2;g.beginPath();g.arc(160,H-160,120+j*80,0,7);g.stroke()}g.restore();
 var lx=M,ly=130,ls2=240;g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=40;g.shadowOffsetY=18;rr(g,lx,ly,ls2,ls2,44);g.fill();g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;
 if(this.lc){var iw=this.lc.width,ih=this.lc.height,s=Math.min((ls2-30)/iw,(ls2-30)/ih);g.drawImage(this.lc,lx+(ls2-iw*s)/2,ly+(ls2-ih*s)/2,iw*s,ih*s)}
 g.textAlign='left';g.fillStyle=GO;g.font='700 26px '+SANS;ls(g,'7px');g.fillText(String(o.kicker||'DOCUMENT').toUpperCase(),M,640);ls(g,'0px');
 g.fillStyle=GO;g.fillRect(M,668,110,5);
 var tl=lines(g,o.title,'700 112px '+SERIF,W-2*M-80);if(tl.length>3){tl=lines(g,o.title,'700 84px '+SERIF,W-2*M-80)}
 var fs=tl.length>2?84:112;g.fillStyle='#fff';g.font='700 '+fs+'px '+SERIF;var y=800;tl.forEach(function(l){g.fillText(l,M,y);y+=fs*1.12});
 g.fillStyle='#e6dcf7';var sl=lines(g,o.sub||'', '400 38px '+SANS,W-2*M-120);g.font='400 38px '+SANS;y+=26;sl.slice(0,3).forEach(function(l){g.fillText(l,M,y);y+=56});
 g.fillStyle='rgba(255,255,255,.10)';g.fillRect(0,H-300,W,300);g.fillStyle=GO;g.fillRect(0,H-300,W,4);
 g.fillStyle='#fff';g.font='700 46px '+SERIF;g.fillText(B.name,M,H-190);
 g.fillStyle='#cdbff0';g.font='400 27px '+SANS;g.fillText(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),M,H-140);
 g.fillStyle='#a99cc9';g.font='400 23px '+SANS;g.fillText(this.cap,M,H-80);
 this.y=0;this.g=null};
Doc.prototype.sec=function(kicker,title){this.need(190);var g=this.g;g.textAlign='left';g.fillStyle=GO;g.font='700 22px '+SANS;ls(g,'6px');g.fillText(String(kicker||'').toUpperCase(),M,this.y);ls(g,'0px');this.y+=62;
 var tl=lines(g,title,'700 58px '+SERIF,W-2*M);g.fillStyle=VI;g.font='700 58px '+SERIF;var self=this;tl.forEach(function(l){g.fillText(l,M,self.y);self.y+=68});g.fillStyle=GO;g.fillRect(M,this.y-24,90,5);this.y+=30};
Doc.prototype.h3=function(t){this.need(100);var g=this.g;g.fillStyle=VI3;g.font='700 32px '+SANS;g.fillText(t,M,this.y);this.y+=52};
Doc.prototype.p=function(t,o){o=o||{};var g=this.g||(this.np(),this.g);var sz=o.sz||28,lh=o.lh||44,col=o.col||INK,w=o.w||(W-2*M),x=o.x||M;var f=(o.b?'700 ':'400 ')+sz+'px '+SANS;var ls2=lines(g,t,f,w);var self=this;ls2.forEach(function(l){self.need(lh);self.g.font=f;self.g.fillStyle=col;self.g.textAlign='left';self.g.fillText(l,x,self.y);self.y+=lh});this.y+=o.gap==null?14:o.gap};
Doc.prototype.bl=function(arr,o){o=o||{};var self=this;arr.forEach(function(t){var g=self.g||(self.np(),self.g);var f='400 28px '+SANS;var ls2=lines(g,t,f,W-2*M-50);self.need(44*ls2.length+8);self.g.fillStyle=GO;self.g.beginPath();self.g.arc(M+10,self.y-9,7,0,7);self.g.fill();ls2.forEach(function(l,i){self.g.font=f;self.g.fillStyle=INK;self.g.fillText(l,M+40,self.y);self.y+=44});self.y+=8});this.y+=8};
Doc.prototype.check=function(arr){var self=this;arr.forEach(function(t){var g=self.g||(self.np(),self.g);var f='400 28px '+SANS;var ls2=lines(g,t,f,W-2*M-66);self.need(44*ls2.length+10);var gg=self.g;gg.strokeStyle=VI3;gg.lineWidth=3;rr(gg,M,self.y-26,30,30,7);gg.stroke();ls2.forEach(function(l){gg.font=f;gg.fillStyle=INK;gg.fillText(l,M+52,self.y);self.y+=44});self.y+=8});this.y+=8};
Doc.prototype.card=function(t,body,o){o=o||{};var g=this.g||(this.np(),this.g),w=o.w||(W-2*M),pad=34,col=o.col||GO;var bl=lines(g,body,'400 27px '+SANS,w-2*pad-12);var h=pad*2+(t?54:0)+bl.length*40;this.need(h+26);g=this.g;var x=o.x||M,y=this.y;
 g.save();g.shadowColor='rgba(40,20,90,.16)';g.shadowBlur=30;g.shadowOffsetY=12;g.fillStyle='#fff';rr(g,x,y,w,h,26);g.fill();g.restore();g.fillStyle=col;rr(g,x,y,10,h,5);g.fill();
 var yy=y+pad+30;if(t){g.fillStyle=VI;g.font='700 32px '+SERIF;g.fillText(t,x+pad+12,yy);yy+=54}g.fillStyle=INK;g.font='400 27px '+SANS;bl.forEach(function(l){g.fillText(l,x+pad+12,yy);yy+=40});this.y=y+h+26};
Doc.prototype.cards2=function(items,o){var self=this,gap=28,w=(W-2*M-gap)/2;for(var i=0;i<items.length;i+=2){var pair=items.slice(i,i+2);var g=this.g||(this.np(),this.g);var hs=pair.map(function(it){var bl=lines(g,it[1],'400 26px '+SANS,w-2*30-8);return 30*2+(it[0]?50:0)+bl.length*38});var h=Math.max.apply(null,hs);this.need(h+26);g=this.g;var y=this.y;
  pair.forEach(function(it,k){var x=M+k*(w+gap);g.save();g.shadowColor='rgba(40,20,90,.14)';g.shadowBlur=26;g.shadowOffsetY=10;g.fillStyle='#fff';rr(g,x,y,w,h,24);g.fill();g.restore();g.fillStyle=(it[2]||GO);rr(g,x,y,w,9,4);g.fill();var yy=y+30+28;if(it[0]){g.fillStyle=VI;g.font='700 30px '+SERIF;g.fillText(it[0],x+30,yy);yy+=50}g.fillStyle=INK;g.font='400 26px '+SANS;lines(g,it[1],'400 26px '+SANS,w-2*30-8).forEach(function(l){g.fillText(l,x+30,yy);yy+=38})});this.y=y+h+28}};
Doc.prototype.stats=function(arr){this.need(190);var g=this.g,n=arr.length,gap=24,w=(W-2*M-gap*(n-1))/n,y=this.y;arr.forEach(function(s,i){var x=M+i*(w+gap);var gr=g.createLinearGradient(x,y,x+w,y+160);gr.addColorStop(0,VI);gr.addColorStop(1,VI2);g.fillStyle=gr;rr(g,x,y,w,160,26);g.fill();g.textAlign='center';g.fillStyle=GO;var f=60;g.font='700 '+f+'px '+SERIF;while(g.measureText(s[0]).width>w-30&&f>28){f-=4;g.font='700 '+f+'px '+SERIF}g.fillText(s[0],x+w/2,y+80);g.fillStyle='#e6dcf7';g.font='400 23px '+SANS;g.fillText(s[1],x+w/2,y+122);g.textAlign='left'});this.y+=160+36};
Doc.prototype.quote=function(t,by){var g=this.g||(this.np(),this.g);var bl=lines(g,t,'italic 400 34px '+SERIF,W-2*M-100);var h=70+bl.length*50+(by?44:0);this.need(h+30);g=this.g;var y=this.y;var gr=g.createLinearGradient(M,y,W-M,y+h);gr.addColorStop(0,VI);gr.addColorStop(1,VI2);g.fillStyle=gr;rr(g,M,y,W-2*M,h,28);g.fill();g.fillStyle=GO;g.fillRect(M+30,y+34,6,h-68);g.fillStyle='#fff';g.font='italic 400 34px '+SERIF;var yy=y+78;bl.forEach(function(l){g.fillText(l,M+64,yy);yy+=50});if(by){g.fillStyle=GO2;g.font='600 24px '+SANS;g.fillText(by,M+64,yy+4)}this.y=y+h+34};
Doc.prototype.table=function(head,rows,widths,o){o=o||{};var self=this,g=this.g||(this.np(),this.g),tw=W-2*M,cw=widths.map(function(x){return tw*x}),pad=18,f='400 24px '+SANS,fb='700 23px '+SANS;
 function hdr(){self.need(70);var gg=self.g,x=M,y=self.y;gg.fillStyle=VI;rr(gg,M,y,tw,62,14);gg.fill();gg.fillStyle='#fff';gg.font=fb;head.forEach(function(h,i){gg.fillText(h,x+pad,y+40);x+=cw[i]});self.y+=62}
 hdr();rows.forEach(function(r,ri){var gg=self.g;var cl=r.map(function(c,i){return lines(gg,c,(i===0&&o.boldFirst?'700 ':'400 ')+'24px '+SANS,cw[i]-2*pad)});var h=Math.max.apply(null,cl.map(function(l){return l.length}))*34+30;if(self.y+h>BOT){self.np();hdr()}gg=self.g;var y=self.y;gg.fillStyle=ri%2?'#f6f0e4':'#fff';gg.fillRect(M,y,tw,h);var x=M;cl.forEach(function(l,i){gg.fillStyle=INK;gg.font=(i===0&&o.boldFirst?'700 ':'400 ')+'24px '+SANS;l.forEach(function(t,k){gg.fillText(t,x+pad,y+36+k*34)});x+=cw[i]});gg.fillStyle=LINE;gg.fillRect(M,y+h-1,tw,1);self.y+=h});this.y+=34};
Doc.prototype.score=function(rows){var self=this;rows.forEach(function(r){var g=self.g||(self.np(),self.g);var nl=lines(g,r[2],'400 25px '+SANS,W-2*M-330);var h=76+nl.length*34+24;self.need(h+14);g=self.g;var y=self.y;g.fillStyle='#fff';rr(g,M,y,W-2*M,h,22);g.fill();g.strokeStyle=LINE;g.lineWidth=2;rr(g,M,y,W-2*M,h,22);g.stroke();
 var col=r[1]==='Ready'?'#1f8a5b':r[1]==='Draft'?'#d08a1e':'#c4482f';g.fillStyle=col;g.beginPath();g.arc(M+44,y+44,14,0,7);g.fill();g.fillStyle=VI;g.font='700 30px '+SERIF;g.fillText(r[0],M+78,y+54);
 g.fillStyle=col;rr(g,W-M-210,y+20,180,46,23);g.fill();g.fillStyle='#fff';g.font='700 22px '+SANS;g.textAlign='center';g.fillText(r[1],W-M-120,y+51);g.textAlign='left';
 g.fillStyle=MUT;g.font='400 25px '+SANS;nl.forEach(function(l,i){g.fillText(l,M+78,y+98+i*34)});self.y+=h+14});this.y+=14};
Doc.prototype.gap=function(n){this.y+=n};
Doc.prototype.finish=function(){var self=this,N=this.pages.length;this.pages.forEach(function(c,i){if(!i)return;var g=c.getContext('2d');
 g.fillStyle=VI;g.fillRect(0,0,W,150);g.fillStyle=GO;g.fillRect(0,150,W,5);
 if(self.lc){var s=Math.min(84/self.lc.width,84/self.lc.height);g.fillStyle='#fff';rr(g,M,33,84,84,18);g.fill();g.drawImage(self.lc,M+(84-self.lc.width*s)/2,33+(84-self.lc.height*s)/2,self.lc.width*s,self.lc.height*s)}
 g.textAlign='left';g.fillStyle='#fff';g.font='700 34px '+SERIF;g.fillText(self.B.name,M+108,88);g.textAlign='right';g.fillStyle=GO2;g.font='600 24px '+SANS;ls(g,'4px');g.fillText(String(self.o.kicker||'').toUpperCase(),W-M,84);ls(g,'0px');
 g.fillStyle=LINE;g.fillRect(M,H-110,W-2*M,2);g.textAlign='left';g.fillStyle=MUT;g.font='400 21px '+SANS;g.fillText(self.B.name+'  \u00b7  '+self.cap,M,H-64);g.textAlign='right';g.fillStyle=VI;g.font='700 24px '+SANS;g.fillText('Page '+(i+1)+' of '+N,W-M,H-64);g.textAlign='left'});return this.pages};

function bytes(s){var b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i)&255;return b}
function pdfFrom(pages){var parts=[],off=[],pos=0;function put(x){var b=typeof x==='string'?bytes(x):x;parts.push(b);pos+=b.length}
 var n=pages.length,imgs=pages.map(function(c){var d=c.toDataURL('image/jpeg',.9).split(',')[1],bin=atob(d),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u});
 var objs=[];put('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
 function obj(id,body,stream){off[id]=pos;put(id+' 0 obj\n'+body);if(stream){put('\nstream\n');put(stream);put('\nendstream')}put('\nendobj\n')}
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 var kids=[];for(var i=0;i<n;i++)kids.push((3+i*3)+' 0 R');
 obj(2,'<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>');
 for(var k=0;k<n;k++){var pid=3+k*3,cid=pid+1,iid=pid+2;
  obj(pid,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 '+iid+' 0 R >> >> /Contents '+cid+' 0 R >>');
  var cs='q 595 0 0 842 0 0 cm /Im0 Do Q';obj(cid,'<< /Length '+cs.length+' >>',bytes(cs));
  obj(iid,'<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+imgs[k].length+' >>',imgs[k])}
 var xr=pos,tot=3+n*3;put('xref\n0 '+tot+'\n0000000000 65535 f \n');for(var j=1;j<tot;j++)put(('0000000000'+off[j]).slice(-10)+' 00000 n \n');
 put('trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})}

/* ---------------- content ---------------- */
function T(B){var items=(B.items||[]).filter(function(i){return i&&i[0]});var top=items[0]||['your first offer',0];
 return{n:B.name,tag:B.tag||'',who:B.who||'your first customers',top:top[0],topP:top[1],cta:B.cta||'Get in touch',items:items,b2b:B.btype==='b2b',pitch:B.pitch||B.tag||'',adH:B.adH||'',adT:B.adT||''}}
function sub(s,t){return String(s).replace(/\{n\}/g,t.n).replace(/\{who\}/g,t.who).replace(/\{top\}/g,t.top).replace(/\{tag\}/g,t.tag).replace(/\{cta\}/g,t.cta)}
function stripWk(s){return String(s||'').replace(/^\s*week\s*\d+\s*[:.\-]\s*/i,'')}
var WK=[
['Set up the basics',['Set up WhatsApp Business and one social page with your new name and logo.','Write one sentence: who you help and what you sell. Start from: "{tag}"','Put your prices from the Price list in one place you can copy from.'],'A stranger can find you and understand what you sell in 10 seconds.'],
['Talk to real people',['Message 10 people who fit "{who}". Ask what they would want. Do not sell yet.','Write down every question they ask and the words they use.','Keep a simple list: name, date, what they said.'],'10 real conversations held and written down.'],
['Make your launch offer',['Turn "{top}" into a clear launch offer: what they get, price, how to order.','Post it 3 times this week using the designs in your kit.','Reply to every message within one day.'],'Your first enquiry has arrived.'],
['First order, done well',['Deliver your first order with extra care and a small thank-you note.','Ask the buyer for a short review. Only use photos and names with their permission.','Save the review where you can reuse it.'],'One real review saved.'],
['Build a posting rhythm',['Pick 3 posting days and stick to them.','Make 3 posts in one sitting. Use your captions pack as a start.','Reply to comments and messages every day.'],'3 posts a week for two weeks in a row.'],
['Ask for referrals',['Ask every buyer to tell 2 people who would like it.','Offer a small thank-you only if you can afford it.','Note where each new customer came from.'],'A referral list with real names started.'],
['Test one thing',['Compare two offers or two posts. Change only one thing at a time.','Keep the one that gets more replies.','If you decide to try a small ad, set the budget yourself first. Nothing runs without your yes.'],'One clear winner chosen.'],
['Check your prices',['Compare your prices with 3 local sellers (use the table in your Market Research).','Work out your cost for each item and what is left for you.','Keep or change the prices, then update your price list.'],'Price list confirmed or updated.'],
['Write your steps down',['Write the steps of an order from first message to thank-you.','Save your 5 most common replies so you can paste them.','Make one checklist you could hand to a helper.'],'Someone else could follow your steps.'],
['Look after repeat buyers',['Message past buyers: "How was it? Would you like to order again?"','Offer a next step that fits what they bought.','Thank them for being early supporters.'],'Repeat orders asked for from every past buyer.'],
['Grow your reach',['Find one local business or community group that fits your values and talk to them.','Share one offer with their audience, with their agreement.','Keep the partner conversation polite and clear.'],'One partner conversation held.'],
['Review and plan the next 90 days',['Count enquiries, orders, and which place they came from.','Write what worked, what did not, and what you will stop.','Choose 3 goals for the next 90 days.'],'Next three goals written down.']];

function plan90(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'90-Day Plan'});d.cover=Doc.prototype.cover;
 var ph=(B.plan||[]).filter(function(p){return !/12 weeks/i.test(p[0])}),wk=((B.plan||[]).filter(function(p){return /12 weeks/i.test(p[0])})[0]||[0,[]])[1].map(stripWk);
 d.o.title='Your 90-Day Plan';d.o.sub='From idea to first customers. Built for '+t.n+'.';d.cover();
 d.soft();d.sec('Overview','Where you are heading');
 d.p((B.pitch||t.tag||'Your plan starts with one clear offer and a few real conversations.'));
 d.quote(t.tag||'One clear offer, a few real conversations, then steady steps.','Your promise in one line');
 d.stats([['12','weeks, 3 phases'],[String(t.items.length||1),'items to sell'],['3','posts a week']]);
 d.h3('The three phases');
 var cols=[VI3,GO,'#1f8a5b'],nm=['Month 1: Foundations','Month 2: Traction','Month 3: Make it steady'],tx=[(ph[0]&&ph[0][1]&&ph[0][1][0])||'Set up, talk to people, make your first offer.',(ph[1]&&ph[1][1]&&ph[1][1][0])||'Post steadily, ask for reviews and referrals, test one change.',(ph[2]&&ph[2][1]&&ph[2][1][0])||'Write your steps down, serve repeat buyers, plan the next quarter.'];
 d.cards2(nm.map(function(m,i){return[m,tx[i],cols[i]]}).concat([['Who it is for',t.who,GO2]]));
 d.p('How to use this plan: do the 3 actions in each week. Tick "Done when" before you move on. If a week slips, repeat it. Slow and steady beats rushed.',{col:MUT,sz:25,lh:38});
 [0,1,2].forEach(function(m){d.soft();d.sec(nm[m].split(':')[0],nm[m].split(': ')[1]||nm[m]);d.p(tx[m]);
  var rows=[];for(var w=m*4;w<m*4+4;w++){var pb=WK[w],aiStep=wk[w];var acts=[];if(aiStep&&aiStep.length>8)acts.push('Your AI step: '+aiStep);pb[1].forEach(function(a){acts.push(sub(a,t))});
   rows.push(['Week '+(w+1)+'\n'+pb[0],acts.map(function(a){return '\u2022 '+a}).join('\n'),sub(pb[2],t)])}
  d.table(['Week','Do this','Done when'],rows,[.19,.55,.26],{boldFirst:true})});
 d.soft();d.sec('First 7 days','Your first week checklist');
 d.check(['Choose a name and logo (done in this kit).','Open WhatsApp Business and one social page.','Copy your prices from the Price list.','Write the one-sentence promise: "'+(t.tag||'')+'"','Message 3 people who fit "'+t.who+'" today.','Book 30 minutes each day for this business.','Add your real contact details before you share anything.']);
 if(t.items.length){d.sec('Simple arithmetic','What your prices add up to');d.p('This only multiplies your own prices. It is not a forecast and not a promise of sales.',{col:MUT,sz:25,lh:38});
  d.table(['Item','Price','If you sell 4','If you sell 10','If you sell 20'],t.items.map(function(i){var p=+i[1]||0;return[i[0],p?gbp(p):'Free',gbp(p*4),gbp(p*10),gbp(p*20)]}),[.34,.14,.17,.17,.18],{boldFirst:true})}
 d.soft();d.sec('Be ready','Risks and simple fixes');
 d.cards2([['Few replies','Message more people who really fit "'+t.who+'". Change the first line of your message, not the whole offer.',GO],['Price feels wrong','Compare with 3 local sellers. Work out your costs first. Change one price at a time.',VI3],['Running out of time','Keep the 3 posting days only. Skip everything else for a week.',GO],['Trust is low','Share real reviews (with permission), real photos you took, and clear terms.',VI3],['Too many ideas','Finish this week\u2019s "Done when" before you start something new.',GO],['Rules for your business','Check halal, food, cosmetic, childcare or insurance rules that apply to you. Rules differ by place. Ask your local council.',VI3]]);
 d.card('A note on honesty','Made by AI from your idea. The steps are general guidance, not a forecast. Nothing here is sent, published or paid for. Check every detail yourself.',{col:GO});
 return d}

function audit(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Business Audit',title:'Business Audit',sub:'Where '+t.n+' stands today, and what to do first.'});d.cover();
 d.soft();d.sec('Starting position','What is ready and what is not');
 d.p('This is a checklist of the starting kit, not a score of your business. "Ready" means it is made. "Draft" means check it. "Needs you" means only you can do it.');
 d.score([['Name',  'Ready','"'+t.n+'" chosen by you.'],['Logo','Ready','Template logo picked by you. You can swap it any time.'],['Offer and prices',t.items.length?'Draft':'Needs you',t.items.length?t.items.length+' items with AI-suggested prices. Check them against your costs.':'Add what you sell and prices.'],['Website preview','Draft','One-page preview. Not online. Add your real contact details.'],['Posts and ad','Draft','Captions and designs made. Nothing posted. Nothing paid for.'],['Reviews and proof','Needs you','You have none yet. Your first real review is the best asset you can get.'],['Contact details','Needs you','Add your WhatsApp number or email before you share anything.'],['Rules and checks','Needs you','Check halal, food, cosmetic, childcare or insurance rules for your business and place.']]);
 d.soft();d.sec('Positioning','What you stand for');
 d.card('In one line',t.pitch||t.tag);d.card('Who pays first',t.who+(t.b2b?'  (businesses)':'  (individual customers)'));d.card('Your promise',t.tag);
 var opp=(B.a2&&B.a2.competitor_analysis)||'';if(opp)d.card('Biggest opportunity (AI view)',String(opp).replace(/\s+/g,' ').slice(0,700),{col:VI3});
 d.soft();d.sec('Strengths and gaps','Honest view');
 d.cards2([['Strengths','A clear name, a logo, a priced offer and a first set of posts. You can start this week.',  '#1f8a5b'],['Gaps','No reviews yet, no real photos of your own work, no real contact details on the page, prices not checked against your costs.','#c4482f']]);
 d.h3('Top 5 quick wins');d.bl(['Open WhatsApp Business and one social page this week.','Message 10 people who fit "'+t.who+'". Offer "'+t.top+'".','Take 5 real photos of your own work or place. Replace stock images when you can.','Ask your first buyer for a short review.','Compare your prices with 3 local sellers.']);
 d.soft();d.sec('Order of work','Fix these first');
 d.table(['Order','What','Why it matters'],[['1','Contact details on the page','People cannot buy if they cannot reach you.'],['2','Real photos','Your own photos build trust faster than stock.'],['3','First 10 conversations','They teach you what people will pay for.'],['4','First review','Proof makes the next sale easier.'],['5','Price check','Protects your profit.']],[.14,.38,.48],{boldFirst:true});
 d.card('About this audit','Written by AI from your idea and your answers. It looks at the kit, not at live market data. Check the facts yourself.',{col:GO});return d}

function icp(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Ideal Client',title:'Your Ideal Client',sub:'Who to talk to first, and what to say.'});d.cover();
 var prof=(B.a2&&B.a2.audience_profile)?String(B.a2.audience_profile).replace(/\s+/g,' '):t.who;
 d.soft();d.sec('Meet them',t.who);var g=d.g,y=d.y;g.fillStyle=VI3;g.beginPath();g.arc(M+70,y+60,70,0,7);g.fill();g.fillStyle=GO2;g.font='700 70px '+SERIF;g.textAlign='center';g.fillText((t.who||'C').trim().charAt(0).toUpperCase(),M+70,y+86);g.textAlign='left';
 var bl=lines(g,prof,'400 28px '+SANS,W-2*M-200);g.fillStyle=INK;g.font='400 28px '+SANS;bl.slice(0,7).forEach(function(l,i){g.fillText(l,M+190,y+30+i*42)});d.y=y+Math.max(160,Math.min(bl.length,7)*42+30);
 d.p('This is a picture to test with real people, not a fact about them. Talk to 5 people who fit it and change anything that is wrong.',{col:MUT,sz:25,lh:38});
 d.cards2([['What they want','A clear, fair, trustworthy option for "'+t.top+'". Something that fits their time and budget.','#1f8a5b'],['What worries them','Is it worth the money? Can I trust a new business? Will it work for me?','#c4482f'],['What makes them buy','A recommendation from someone they trust, real photos and reviews, a clear first offer at a fair price.',GO],['What makes them wait','Unclear prices, no reviews, slow replies, too many choices.',VI3]]);
 d.soft();d.sec('Objections','What they will say and how to answer');
 d.table(['They say','You can say'],[['Is it worth it?','Here is exactly what you get for '+(t.topP?gbp(t.topP):'the price')+'. Start small and see.'],['I do not know you yet.','Fair. Here are my first reviews and photos. Ask me anything.'],['I do not have time.','It takes this many steps. I handle the rest.'],['It is too expensive.','Here is a smaller first option. You can grow from there.'],['I will think about it.','Of course. May I check in on Friday?']],[.34,.66],{boldFirst:true});
 d.h3('Where to find them');d.bl(t.b2b?['Local business groups and chambers.','LinkedIn and email to named people.','Walk in with a one-page offer.','Ask existing contacts for one introduction each.']:['WhatsApp: friends, family and community groups (with permission).','Instagram and Facebook: local groups and your own page.','Mosque and community noticeboards, where allowed.','Word of mouth: ask every buyer for two introductions.']);
 d.soft();d.sec('Words that sell','Lines you can reuse');
 if(t.tag)d.quote(t.tag,'Your promise');if(t.adH)d.card('Ad headline',t.adH,{col:VI3});if(t.adT)d.card('Ad text',t.adT,{col:GO});
 d.h3('Three messages you can send');
 d.card('1. First message','Assalamu alaikum [Name]. I am starting '+t.n+'. '+t.tag+' Would you like to see '+t.top+'? No pressure at all.');
 d.card('2. Gentle follow-up','Assalamu alaikum [Name]. Just checking you saw my message about '+t.top+'. Happy to answer any question.');
 d.card('3. Thank you and review','Jazakallah khair for your order. If you are happy, would you write one or two lines about it? I would be grateful.');
 d.soft();d.sec('Learn fast','10 questions to ask 5 real people');
 d.bl(['What do you use today for this?','What do you like about it?','What is annoying or hard?','How much do you spend each time or month?','What would make you try something new?','Who else decides with you?','Where do you look for options?','What would make you trust a new seller?','What is a fair price for '+t.top+'?','Would you order this week if it was right?']);
 d.card('About this profile','Written by AI from your idea. Check it against real people before you rely on it.',{col:GO});return d}

function research(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Market Research',title:'Market Research',sub:'Who buys and who else sells. Made from your idea, not live data.'});d.cover();
 var comp=(B.a2&&B.a2.competitor_analysis)?String(B.a2.competitor_analysis).replace(/\s+/g,' '):'';
 d.soft();d.sec('Snapshot','What you are selling and to whom');d.card('Your idea in one line',t.pitch||t.tag);d.card('Who buys',t.who,{col:VI3});if(comp)d.card('Who else sells (AI view)',comp.slice(0,800),{col:GO});
 d.sec('Three kinds of competitor','Where people look today');
 d.cards2([['Established brands','Known names with reach and budget. Compete on care, detail and personal service.',VI3],['Local independents','Small sellers like you. Compete on a clear niche, faster replies and visible reviews.',GO],['Do it yourself or marketplaces','People who buy elsewhere or make it themselves. Compete on convenience and trust.',VI3],['Informal and word of mouth','Friends and family favours. Compete on reliability and clear terms.',GO]]);
 d.p('These are general types, not named companies. Add the real names of 3 local sellers in the table on the next page.',{col:MUT,sz:25,lh:38});
 d.soft();d.sec('Price check','Your prices vs three local sellers');d.p('Your prices are AI suggestions. Fill the empty columns yourself from real shops, pages or messages.');
 d.table(['Item','Your price','Seller A','Seller B','Seller C','Your cost'],(t.items.length?t.items:[['Your first offer',0]]).map(function(i){return[i[0],i[1]?gbp(i[1]):'Free','','','','']}),[.28,.14,.15,.15,.15,.13],{boldFirst:true});
 d.sec('Gaps you can own','Where you can stand out');d.bl(['A clearer promise than the others: "'+(t.tag||'')+'"','Faster, friendlier replies than a big brand can give.','Real reviews and real photos from your own work.','Values-aligned service for "'+t.who+'".']);
 d.soft();d.sec('Free demand tests','Find out before you spend');
 d.table(['Test','What to do','What you learn'],[['10 conversations','Ask 10 people who fit "'+t.who+'" what they want.','Real words and real worries.'],['One post, one offer','Post "'+t.top+'" three times in a week.','Which line gets replies.'],['Pre-order list','Ask people to put their name down.','Who is serious.'],['Price test','Show two prices to different people.','What feels fair.'],['Referral ask','Ask each buyer for two names.','If people would recommend you.']],[.22,.46,.32],{boldFirst:true});
 d.card('Limits of this report','Written by AI from your idea and general knowledge. It is not live market data and has no sales figures. Prices are suggestions. Check every fact yourself.',{col:'#c4482f'});return d}

function prices(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Price List',title:'Price List',sub:t.n+'. Clear prices, easy to share.'});d.cover();
 var its=t.items.slice().sort(function(a,b){return (+a[1]||0)-(+b[1]||0)});var prods=(B.a1&&B.a1.products)||[];function desc(n){var m=prods.filter(function(p){return String(p.name||'').toLowerCase().indexOf(String(n).toLowerCase().slice(0,12))===0})[0];return m&&m.description?String(m.description):''}
 d.soft();d.sec('Your offers','Choose what suits you');d.p('Prices are AI suggestions. Check them against your costs before you share this page.',{col:MUT,sz:25,lh:38});
 var tg=its.length>=3?['STARTER','MOST CHOSEN','PREMIUM']:['OFFER','OFFER'];
 its.forEach(function(i,k){var tag=its.length>=3?(k===0?'STARTER':k===its.length-1?'PREMIUM':'MOST CHOSEN'):'OFFER';var dsc=desc(i[0])||'Ask us what is included. We confirm everything before we start.';var g=d.g||(d.np(),d.g);var bl=lines(g,dsc,'400 26px '+SANS,W-2*M-420);var h=Math.max(160,bl.length*38+110);d.need(h+26);g=d.g;var y=d.y;
  g.save();g.shadowColor='rgba(40,20,90,.16)';g.shadowBlur=30;g.shadowOffsetY=12;g.fillStyle='#fff';rr(g,M,y,W-2*M,h,28);g.fill();g.restore();g.fillStyle=k===1&&its.length>=3?GO:VI3;rr(g,M,y,12,h,6);g.fill();
  g.fillStyle=GO;g.font='700 20px '+SANS;ls(g,'4px');g.fillText(tag,M+44,y+44);ls(g,'0px');g.fillStyle=VI;g.font='700 36px '+SERIF;g.fillText(i[0],M+44,y+92);g.fillStyle=INK;g.font='400 26px '+SANS;bl.forEach(function(l,n){g.fillText(l,M+44,y+136+n*38)});
  g.textAlign='right';g.fillStyle=VI3;g.font='700 64px '+SERIF;g.fillText(+i[1]?gbp(i[1]):'Free',W-M-40,y+h/2+22);g.textAlign='left';d.y=y+h+26});
 d.soft();d.sec('Good to know','Terms');d.cards2([['Payment','[Add how you take payment: bank transfer, cash, card link.]',GO],['Delivery or collection','[Add your delivery area, cost and time, or collection details.]',VI3],['Changes and refunds','[Add what happens if the customer changes their mind.]',GO],['Contact','[Add your WhatsApp number or email.]',VI3]]);
 d.sec('Your profit','Work out what is left for you');d.p('Fill in your own cost for each item. Price minus cost is your profit before your own time.',{col:MUT,sz:25,lh:38});
 d.table(['Item','Your price','Your cost','What is left'],its.map(function(i){return[i[0],+i[1]?gbp(i[1]):'Free','','']}),[.40,.20,.20,.20],{boldFirst:true});
 d.card('About these prices','AI suggestions from general knowledge. They are not live market prices. Compare with 3 local sellers and check your costs.',{col:'#c4482f'});return d}

function offer(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Offer',title:'Your Offer',sub:t.n+'. What you get, for whom, and how to start.'});d.cover();
 d.soft();d.sec('The promise','What '+t.n+' does');d.quote(t.tag||t.pitch,'Our promise');d.p(t.pitch);
 d.sec('Who it is for',t.who);d.p('If this sounds like you, this offer was made for you.');
 d.sec('What is included','Choose your option');d.table(['Option','Price'],(t.items.length?t.items:[['Your first offer',0]]).map(function(i){return[i[0],+i[1]?gbp(i[1]):'Free']}),[.7,.3],{boldFirst:true});
 d.soft();d.sec('How it works','Three simple steps');d.cards2([['1. Say hello','Send a message with what you would like.',VI3],['2. Agree the details','We confirm what you get and the price.',GO],['3. We get started','Once you are happy, we begin.',VI3],['4. Share your thoughts','Tell us how it went. It helps others.',GO]]);
 d.sec('Proof','What others say');d.card('[Add your first real review here]','After your first happy customer, paste one or two lines here with their permission. We never invent reviews.',{col:GO});
 d.sec('Ready?',t.cta);d.p('Message us on [add your WhatsApp or email] and say "'+t.cta+'".');
 d.card('About this offer','AI draft. Prices are suggestions. Check every detail before you share it.',{col:'#c4482f'});return d}

function captions(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Captions Pack',title:'Captions Pack',sub:'Words for your posts. Edit them so they sound like you.'});d.cover();
 var ig=(B.posts||[]).map(function(p){return p.cap||p.h}),fb=(B.a2&&B.a2.posts_facebook)||[];
 d.soft();d.sec('Ready to post','Your first captions');ig.forEach(function(c,i){d.card('Instagram '+(i+1),c,{col:i%2?GO:VI3})});fb.slice(0,3).forEach(function(c,i){d.card('Facebook '+(i+1),String(c),{col:i%2?VI3:GO})});
 d.soft();d.sec('Starters','Ten caption starters');var S=['Meet '+t.n+': '+t.tag,'This week: '+t.top+(t.topP?' from '+gbp(t.topP):'')+'. Message us to order.','Behind the scenes: how we make '+t.top+'.','A question for you: what do you wish was easier about this?','Thank you to everyone who supported '+t.n+' this month.','Three things to know before you order '+t.top+'.','Customer story: [add a real one with permission].','Why we started '+t.n+': [add your real reason].','Quick tip for "'+t.who+'": [add one useful tip].','Open for orders. Message us to book your place.'];
 d.table(['#','Starter'],S.map(function(s,i){return[String(i+1),s]}),[.1,.9]);
 d.card('Tips','Post at the same times each week. Use your own photos when you can. Reply to every comment within a day. Keep content halal and modest.',{col:GO});return d}

function adpack(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Ad Pack',title:'Ad Pack',sub:'A draft Meta ad. Not published. No money spent.'});d.cover();
 d.soft();d.sec('The ad','Main version');d.card('Headline',t.adH||t.tag);d.card('Text',t.adT||t.pitch,{col:VI3});d.card('Button',t.cta,{col:GO});
 d.sec('Two more angles to test','Change one thing at a time');d.cards2([['Offer angle','Try '+t.top+(t.topP?' from '+gbp(t.topP):'')+'. Message us to order.',GO],['Question angle','Looking for '+(t.tag?t.tag.replace(/[.!]+$/,'').toLowerCase():t.top)+'? We can help.',VI3]]);
 d.soft();d.sec('Who sees it','Audience');d.card('Who',t.who);d.card('Where','Facebook and Instagram feeds.',{col:VI3});
 d.sec('7-day test','A small, careful test');d.table(['Day','Do this'],[['1','Set a daily budget you are comfortable losing. Many people start with \u00a33 to \u00a35. You choose.'],['2 to 3','Leave it alone. Do not change anything.'],['4','Look at replies and clicks. Pause the weaker version.'],['5 to 6','Reply to every message quickly.'],['7','Write down what worked. Keep one winner.']],[.18,.82],{boldFirst:true});
 d.h3('Before you ever press publish');d.check(['Your contact details are real and correct.','Prices match your price list.','Photos are yours or properly licensed.','You have read the platform rules for your type of business.','You set the budget. Nothing runs without your yes.']);
 d.card('About this pack','AI draft. Nothing is published and no money is spent. Costs are your choice and your account.',{col:'#c4482f'});return d}

function social(B,lc){var t=T(B),d=new Doc({B:B,lc:lc,kicker:'Social Launch Pack',title:'Social Launch Pack',sub:'Four weeks of posts, planned.'});d.cover();
 var th=[['Week 1: Meet us','Introduce '+t.n+' and your promise.'],['Week 2: Show the offer',t.top+' and how to order.'],['Week 3: Build trust','Reviews, behind the scenes, answers to common questions.'],['Week 4: Invite','A clear call to action: '+t.cta+'.']];
 d.soft();d.sec('The plan','Four weeks, three posts a week');d.table(['Week','Theme and posts'],th.map(function(x,i){return[x[0],x[1]+'\nPost A: story. Post B: offer. Post C: question or tip.']}),[.26,.74],{boldFirst:true});
 d.sec('Your first captions','Start here');(B.posts||[]).forEach(function(p,i){d.card('Post '+(i+1),p.cap||p.h,{col:i%2?GO:VI3})});
 d.soft();d.sec('Habits','Keep it steady');d.bl(['Same days and times each week.','Reply to every comment within a day.','Use your own photos when you can.','Keep everything halal and modest.','Check one number each week: messages received.']);
 d.card('About this pack','AI draft. Nothing is posted for you.',{col:GO});return d}

function email(B,lc){var t=T(B),e=(B.a2&&B.a2.email)||{},d=new Doc({B:B,lc:lc,kicker:'First Email',title:'First Email',sub:'A draft to your first customer. Not sent.'});d.cover();
 d.soft();d.sec('Version 1','From the AI');d.card('Subject',e.subject||('Hello from '+t.n));d.card('Message',e.body&&String(e.body).length>20?String(e.body):('Assalamu alaikum [Name],\n\nI am starting '+t.n+'. '+t.tag+' I would love to share '+t.top+' with you.\n\nWould you like me to send details?\n\nJazakallah khair,\n[Your name]'),{col:VI3});
 d.sec('Version 2','Short and friendly');d.card('Subject','A quick hello from '+t.n);d.card('Message','Assalamu alaikum [Name],\n\nQuick note from '+t.n+'. '+t.tag+'\n\nIf '+t.top+' sounds useful, just reply and I will send details. No pressure.\n\n[Your name]',{col:GO});
 d.check(['Add the real name and your real contact details.','Read it aloud once.','Send only to people who would expect to hear from you.']);
 d.card('About this email','AI draft. Not sent. You choose who gets it.',{col:'#c4482f'});return d}

var KINDS={plan:plan90,audit:audit,icp:icp,research:research,prices:prices,offer:offer,captions:captions,adpack:adpack,social:social,email:email};
window.nzDoc={make:async function(kind,B,lc){try{if(document.fonts&&document.fonts.load){await Promise.all([document.fonts.load('700 40px Fraunces'),document.fonts.load('400 24px Inter'),document.fonts.load('700 24px Inter')])}}catch(e){}
  var d=KINDS[kind](B,lc);var pages=d.finish();return{blob:pdfFrom(pages),cover:pages[0],pages:pages,n:pages.length}}};
})();
