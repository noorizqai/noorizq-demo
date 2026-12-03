/* Noorizq onboarding in chat. PREVIEW: nothing is sent, published or charged. Assets are made in the browser. */
(function(){
if(window.__nzob)return;window.__nzob=1;
var L=localStorage,BASE=location.origin+location.pathname.replace(/[^\/]*$/,'');
var CATS={
food:{re:/bak|cake|sweet|baklava|dessert|catering|kitchen|food|cook|meal|date|coffee|qahwa|snack|chocolate|biryani|samosa|restaurant|box/i,word:'Bakes',tag:'Fresh, homemade and halal. Made to order.',
 photos:['p/1','p/3','p/5','p/8'],
 items:[['Classic box (12 pieces)',12],['Duo box (2 x 12 pieces)',20],['Gift box with card',35],['Office tray (30 pieces)',45]],
 who:'Families, gift-givers and community groups, mostly around Eid and Ramadan.',gap:'Supermarket boxes are cheap but not fresh. Shop bakeries cost more and rarely deliver. Fresh, homemade, delivered, with a personal note is the gap.',
 cta:'Order your box',ad:'Fresh, homemade and halal. Order for Eid before slots fill.'},
fashion:{re:/abaya|modest|fashion|cloth|dress|hijab|scarf|jilbab|wear|boutique|thread|sew/i,word:'Modest',tag:'Modest, well made, easy to wear.',
 photos:['p/41','p/44','p/46','p/49'],
 items:[['Everyday abaya',55],['Occasion abaya',95],['Hijab and underscarf set',18],['Custom fitting',25]],
 who:'Working women and students who want modest clothes that look smart and last.',gap:'High street ranges are limited and fit badly. Premium labels are expensive. Good fabric at a fair price with proper fit is the gap.',
 cta:'Shop the collection',ad:'Modest clothes with a proper fit. New collection now open.'},
kids:{re:/kid|child|children|nursery|toy|baby|school|story|play/i,word:'Little Stars',tag:'Safe, kind and made for little ones.',
 photos:['kids1','kids2','kids3'],
 items:[['Single session',25],['Four-session pack',90],['Holiday day camp',45],['Gift pack',30]],
 who:'Parents who want trusted, faith-friendly activities for their children.',gap:'Many options are far away or not faith-friendly. Local, trusted and well run is the gap.',
 cta:'Book a place',ad:'Trusted, faith-friendly activities for your child. Places are limited.'},
quran:{re:/quran|tajweed|tutor|teach|lesson|academy|class|course|arabic|madrasa/i,word:'Academy',tag:'Gentle, patient teaching, one step at a time.',
 photos:['p/31','p/34','p/35','p/36'],
 items:[['One-to-one lesson (30 min)',12],['Monthly plan (8 lessons)',85],['Family group (up to 4)',140],['Free first lesson',0]],
 who:'Parents and adults who want a patient, qualified teacher at home times that fit.',gap:'Big platforms feel impersonal and teachers change often. One named teacher and a clear progress plan is the gap.',
 cta:'Book a free lesson',ad:'Learn with a patient, qualified teacher. First lesson is free.'},
gift:{re:/gift|hamper|oud|perfume|fragrance|attar|henna|candle|hamper|eid/i,word:'Gifts',tag:'Thoughtful gifts for the people you love.',
 photos:['p/154','p/156','p/157','p/159'],
 items:[['Small gift box',25],['Eid hamper',45],['Premium hamper',70],['Corporate gift (per box)',60]],
 who:'Families and workplaces who want a thoughtful, halal gift without the stress.',gap:'Generic gift sets feel impersonal. Personal notes, good packaging and local delivery is the gap.',
 cta:'Order a gift',ad:'Thoughtful halal gifts, beautifully boxed. Order early for Eid.'},
other:{re:/./,word:'Co.',tag:'Honest work, done well, for our community.',
 photos:['n1','n2','n3','n4'],
 items:[['Starter package',30],['Standard package',60],['Premium package',120],['Free consultation',0]],
 who:'Muslim families and professionals who prefer a business they can trust.',gap:'Many providers are impersonal and slow to reply. Fast, friendly and clear pricing is the gap.',
 cta:'Get in touch',ad:'Trusted, friendly and clear pricing. Message us today.'}};
var ORDER=['quran','kids','fashion','food','gift','other'];
function cat(t){for(var i=0;i<ORDER.length;i++)if(CATS[ORDER[i]].re.test(t))return CATS[ORDER[i]];return CATS.other}
function cap(s){return s.replace(/\b\w/g,function(c){return c.toUpperCase()})}
function bname(idea,c){var m=idea.match(/(?:called|named)\s+([A-Za-z][\w'& -]{2,28}?)(?:[.,;]|$|\s+(?:and|for|that|in)\b)/i);if(m)return cap(m[1].trim());
 if(/^https?:\/\//i.test(idea.trim())){try{var h=new URL(idea.trim()).hostname.replace(/^www\./,'').split('.')[0];return cap(h.replace(/[-_]/g,' '))}catch(e){}}
 var stop=/^(sell|selling|open|opening|start|starting|make|making|build|run|running|launch|a|an|the|my|our|for|to|and|of|in|on|with|eid|ramadan|new|small|home|halal|business|online|i|want|would|like|service|services|shop|store|from|teach|teaching|learn|learning|classes|class|lessons|lesson|tutor|tutoring|course|courses|create|help|provide|offer|sell|that|will|can|get|buy)$/i;
 var w=idea.replace(/[^A-Za-z ]/g,' ').split(/\s+/).filter(function(x){return x.length>2&&!stop.test(x)}).slice(0,1);
 var core=w.length?cap(w[0]):'';return core?'Barakah '+core:('Barakah '+c.word).replace(/\s+/g,' ')}
function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var FAST=false;function pstep(x){try{if(B&&B.steps&&B.steps.indexOf(x)<0)Array.prototype.push.call(B.steps,x)}catch(e){}}function sleep(ms){return new Promise(function(r){setTimeout(r,FAST?Math.min(ms,35):ms)})}
function img(src){return new Promise(function(res){var i=new Image();i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=src})}
function imgU(u){return new Promise(function(res){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=u})}
function subjPh(idea){var w=String(idea||'').toLowerCase();var fem=/women|woman|ladies|female|sisters?|girls?/.test(w);var mus=/muslim|islam|hijab|modest|halal/.test(w);var men=/\bmen\b|\bman\b|brothers?|boys?/.test(w);if(fem&&mus)return 'Muslim woman wearing a flowing loose abaya and hijab, modest loose clothing fully covering arms and legs';if(fem)return 'woman wearing modest loose clothing fully covering arms and legs';if(men)return 'man fully clothed in a long-sleeve top and trousers, never topless';return ''}
var LIB='assets/lib/';
var LIBMAP=[
[/baklava|baker|cake|dessert|sweet|pastry|cupcake|chocolat/i,['bakery-CHK8lO53.webp','the-first-ten-customers-C5FcAsxS.webp','pop-fb1-BZg96R09.webp','pop-ad2-Bic8vcae.webp']],
[/cater|food|restaurant|biryani|meal|kitchen|cook/i,['catering-BJpMzIoZ.webp','wow-cater-CnpHdFla.webp','pop-fb1-BZg96R09.webp','pop-ad2-Bic8vcae.webp']],
[/coach|mentor|tutor/i,['coaching-ChxYGVb-.webp','edu-Cbpwf3gJ.webp','work-AG8iFHHH.webp']],
[/teach|school|educat|course|learn|quran|study/i,['edu-Cbpwf3gJ.webp','coaching-ChxYGVb-.webp','geometry-Cg0dA68_.jpg']],
[/career|cv|resume|\bjob/i,['career-B0AXnWbv.webp','work-AG8iFHHH.webp','hr-DnNt8kRP.webp']],
[/community|group|club/i,['community-O0bXY6x6.webp','closers-founders-B4-3FW_C.webp']],
[/\bapp\b|digital|tech|saas|software|website/i,['digital-EMPmSsbs.webp','operations-kZs0T6We.webp','marketing-G7yzH_OC.webp']],
[/event|wedding|party|venue|decor/i,['events-CB9CeQl3.webp','launch-week-jxy9Lq0g.webp','flowers-CfrGVhZN.jpg']],
[/flower|florist|bouquet/i,['flowers-CfrGVhZN.jpg','events-CB9CeQl3.webp']],
[/game|gaming|esport/i,['games-DoAR3pYi.webp']],
[/henna|mehndi/i,['henna-3WuE1dB_.webp','events-CB9CeQl3.webp']],
[/recruit|staff|\bhr\b/i,['hr-DnNt8kRP.webp','work-AG8iFHHH.webp']],
[/invest|financ|trading/i,['investors-Cc0IJPE7.webp','geometry-Cg0dA68_.jpg']],
[/market|brand|advert|agenc|social media/i,['marketing-G7yzH_OC.webp','digital-EMPmSsbs.webp']],
[/abaya|modest|hijab|fashion|clothing|boutique|dress|outfit/i,['modest-D3QNNR6R.webp','silk-MkhfJINu.jpg','shopping-D2Y5-rPY.webp','entre-DLv8iRlM.webp']],
[/jewel|gem|diamond|gold|accessor|watch/i,['diamonds-CnsihFR4.jpg','rubies-Bi5GdUZE.jpg']],
[/skin|beauty|cosmetic|makeup|perfume|scent|fragrance/i,['wow-skin-pK0Dx_1U.webp','rubies-Bi5GdUZE.jpg','silk-MkhfJINu.jpg']],
[/shop|store|sell|ecommerce|product/i,['sales-CS9jJ5vU.webp','shopping-D2Y5-rPY.webp']],
[/talent|model|actor/i,['talent-CIBDk-Yo.webp']],
[/logistic|operation|supply|clean|laundr/i,['operations-kZs0T6We.webp','work-AG8iFHHH.webp']],
[/art|calligraph|paint|design|craft|print/i,['art-CEhOoShq.webp','geometry-Cg0dA68_.jpg','biz-poster-mtp92yIf.jpg']],
[/gift|hamper/i,['pop-fb2-CwwipF48.webp','pop-ad2-Bic8vcae.webp','pop-ig1-DyCJjMjr.webp']],
[/photo|camera|video/i,['pop-ad1-BQiWMb-e.webp','marketing-G7yzH_OC.webp']],
[/lantern|ramadan|\beid\b/i,['lantern-Bl30g2gW.jpg','pop-fb2-CwwipF48.webp','pop-fb1-BZg96R09.webp']]
];
async function libPick(idea){var files=[],i,j;for(i=0;i<LIBMAP.length;i++){if(LIBMAP[i][0].test(idea)){var m=LIBMAP[i][1];for(j=0;j<m.length;j++){if(files.indexOf(m[j])<0)files.push(m[j]);if(files.length>=4)break}}if(files.length>=4)break}
 if(files.length<2)return null;
 var imgs=[];for(j=0;j<files.length&&imgs.length<4;j++){var im=await imgU(LIB+files[j]);if(im)imgs.push(im)}
 return imgs.length?imgs:null}
window.nzLibPhoto=function(idea){return libPick(idea).then(function(imgs){if(!imgs||!imgs.length)return null;var c=document.createElement('canvas');c.width=1200;c.height=900;var x=c.getContext('2d');var im=imgs[0];var s=Math.max(1200/im.width,900/im.height),w=im.width*s,h=im.height*s;x.drawImage(im,(1200-w)/2,(900-h)/2,w,h);return c.toDataURL('image/jpeg',.85)})};
async function aiImgsP(qw,n,idea){var subj=subjPh(idea);if(subj)return [];var out=[];for(var i=0;i<n;i++){if(i>0)await new Promise(function(r){setTimeout(r,46000)});var im=null;try{var pr=qw+(subj?', '+subj:'')+(i===0?', editorial photograph, shot on 85mm lens, warm natural light, high detail, photorealistic':', editorial photo for instagram, high detail, no text');var base='https://image.pollinations.ai/prompt/'+encodeURIComponent(pr)+'?width=1216&height=832&seed='+(1000+Math.floor(Math.random()*90000));im=await Promise.race([imgU('https://images.weserv.nl/?url='+encodeURIComponent((base+'&model=flux').replace(/^https?:\/\//,''))+'&w=1216&h=832&fit=cover'),new Promise(function(r){setTimeout(function(){r(null)},75000)})]);if(!im||im.width<700)im=await Promise.race([imgU('https://images.weserv.nl/?url='+encodeURIComponent(base.replace(/^https?:\/\//,''))+'&w=1216&h=832&fit=cover'),new Promise(function(r){setTimeout(function(){r(null)},45000)})])}catch(e){}if(im&&im.width>=700)out.push(im);else break}return out}
async function stockImgs(q,n){var out=[];n=n||4;
 function viaW(u){return 'https://images.weserv.nl/?url='+encodeURIComponent(String(u).replace(/^https?:\/\//,''))+'&w=1200&h=900&fit=cover'}
 var kws=q.toLowerCase().split(/\s+/).filter(function(x){return x.length>2});
 function match(t){if(!kws.length)return true;if(!t)return false;t=String(t).toLowerCase();for(var i=0;i<kws.length;i++){if(t.indexOf(kws[i])>=0)return true}return false}
 try{var r=await fetch('https://api.openverse.org/v1/images/?q='+encodeURIComponent(q)+'&license_type=commercial&per_page=20',{signal:AbortSignal.timeout(9000)});
  if(r.ok){var j=await r.json();var rs=j.results||[];for(var i=0;i<rs.length&&out.length<n;i++){var it=rs[i];var u=it.url;if(!u)continue;var txt=(it.title||'')+' '+((it.tags||[]).map(function(t){return t.name||''}).join(' '));if(!match(txt))continue;var im=await imgU(viaW(u));if(im&&im.width>200)out.push(im)}}}catch(e){}
 if(out.length<2){try{var r2=await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch='+encodeURIComponent('filetype:bitmap '+q)+'&prop=imageinfo&iiprop=url&iiurlwidth=1200',{signal:AbortSignal.timeout(9000)});
  if(r2.ok){var j2=await r2.json();var pg=(j2.query&&j2.query.pages)||{};var ks=Object.keys(pg);for(var k=0;k<ks.length&&out.length<n;k++){var p2=pg[ks[k]];var ii=(p2.imageinfo||[])[0];if(!ii)continue;if(!match(p2.title||''))continue;var im2=await imgU(viaW(ii.thumburl||ii.url));if(im2&&im2.width>200)out.push(im2)}}}catch(e){}}
 return out}
function mkBrand(B,i){var c=cv(1200,900),g=c.getContext('2d');var gr=g.createLinearGradient(0,0,1200,900);gr.addColorStop(0,i%2?'#1f5a45':'#2a1655');gr.addColorStop(1,i%2?'#0f3a30':'#4a2a8a');g.fillStyle=gr;g.fillRect(0,0,1200,900);
 for(var k=0;k<6;k++){star8(g,150+k*190,140+(k%2)*620,60,'rgba(217,176,90,'+(k%2?.18:.28)+')')}
 g.fillStyle='#d9b05a';g.font='700 300px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ini(B),600,430);
 g.fillStyle='rgba(255,255,255,.85)';g.font='400 44px Arial,sans-serif';wrap(g,B.tag,600,690,900,58,2);return c}
function dl(blob,name){var a=el('a',{href:URL.createObjectURL(blob),download:name});document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}
function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function cover(g,im,x,y,w,h){if(!im){g.fillStyle='#3a2470';g.fillRect(x,y,w,h);return}var r=Math.max(w/im.width,h/im.height),sw=w/r,sh=h/r;g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h)}
function wrap(g,t,x,y,mw,lh,max){var ws=t.split(' '),ln='',n=0;for(var i=0;i<ws.length;i++){var tt=ln?ln+' '+ws[i]:ws[i];if(g.measureText(tt).width>mw&&ln){g.fillText(ln,x,y);y+=lh;ln=ws[i];n++;if(max&&n>=max)return y}else ln=tt}g.fillText(ln,x,y);return y+lh}
function toBlob(c,t){return new Promise(function(r){c.toBlob(r,t||'image/png')})}

/* ---------- PDF (plain, text only) ---------- */
function pdf(title,sub,sections,brand){
 var W=595,H=842,pages=[],cur=[],y=0;
 function np(){cur=[];pages.push(cur);y=H-60}
 function esc2(s){return s.replace(/[\\()]/g,'\\$&').replace(/[^\x20-\x7e\xa3]/g,function(c){return c==='\u2019'?"'":c==='\u2013'||c==='\u2014'?'-':'?'})}
 function T(s,x,yy,sz,f,col){cur.push((col||'0.1 0.07 0.2')+' rg BT /'+(f||'F1')+' '+sz+' Tf '+x+' '+yy+' Td ('+esc2(s)+') Tj ET')}
 function wl(s,sz,mw){var ws=s.split(' '),o=[],l='';ws.forEach(function(w){var t=l?l+' '+w:w;if(t.length*sz*0.5>mw&&l){o.push(l);l=w}else l=t});if(l)o.push(l);return o}
 np();
 cur.push('0.16 0.09 0.33 rg 0 '+(H-150)+' '+W+' 150 re f');
 cur.push('0.85 0.69 0.35 rg 48 '+(H-62)+' 40 3 re f');
 T(brand,48,H-50,11,'F2','1 1 1');T(title,48,H-95,28,'F2','1 1 1');T(sub,48,H-125,12,'F1','0.85 0.8 0.95');
 y=H-190;
 sections.forEach(function(s){
  if(y<140)np();
  T(s[0],48,y,14,'F2','0.16 0.09 0.33');cur.push('0.85 0.69 0.35 rg 48 '+(y-6)+' 30 2 re f');y-=26;
  s[1].forEach(function(line){wl(line,11,490).forEach(function(l,i){if(y<80)np();T((i?'   ':'- ')+l,52,y,11,'F1');y-=16});y-=3});y-=14});
 pages.forEach(function(p,i){p.push('0.55 0.5 0.65 rg BT /F1 8 Tf 48 30 Td ('+esc2(brand+'  |  Made by Noorizq. AI estimate. Check before you rely on it.  |  Page '+(i+1))+') Tj ET')});
 var objs=[],off=[];function add(s){objs.push(s);return objs.length}
 var cat0=add('<< /Type /Catalog /Pages 2 0 R >>');add('');var f1=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),f2=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
 var kids=[];pages.forEach(function(p){var c=p.join('\n');var ci=add('<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream');var pi=add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R >> >> /Contents '+ci+' 0 R >>');kids.push(pi+' 0 R')});
 objs[1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>';
 var out='%PDF-1.4\n';objs.forEach(function(o,i){off.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 var xr=out.length;out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';off.forEach(function(o){out+=('0000000000'+o).slice(-10)+' 00000 n \n'});
 out+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF';
 var b=new Uint8Array(out.length);for(var i=0;i<out.length;i++)b[i]=out.charCodeAt(i)&255;return new Blob([b],{type:'application/pdf'})}

/* ---------- asset makers ---------- */
function P(n){return 'assets/tpl/'+n+'.jpg'}
function fitLines(g,t,mw,fam,w,maxSz,minSz,maxL){t=String(t||'').trim();for(var sz=maxSz;sz>=minSz;sz-=3){g.font=w+' '+sz+'px '+fam;var ws=t.split(' '),ln='',out=[];for(var i=0;i<ws.length;i++){var tt=ln?ln+' '+ws[i]:ws[i];if(g.measureText(tt).width>mw&&ln){out.push(ln);ln=ws[i]}else ln=tt}out.push(ln);var wide=out.some(function(l){return g.measureText(l).width>mw});if(out.length<=maxL&&!wide)return{sz:sz,lines:out}}g.font=w+' '+minSz+'px '+fam;var ws2=t.split(' '),ln2='',o2=[];for(var j=0;j<ws2.length;j++){var t2=ln2?ln2+' '+ws2[j]:ws2[j];if(g.measureText(t2).width>mw&&ln2){o2.push(ln2);ln2=ws2[j]}else ln2=t2}o2.push(ln2);if(o2.length>maxL){o2=o2.slice(0,maxL);var last=o2[maxL-1];while(g.measureText(last+'\u2026').width>mw&&last.length>1)last=last.slice(0,-1);o2[maxL-1]=last.replace(/[\s,.;:]+$/,'')+'\u2026'}return{sz:minSz,lines:o2}}
var LPAL={fitness:['#10302a','#1c6b55','#d9b05a'],food:['#3a1f12','#8a4a22','#e0a84a'],fashion:['#2b2420','#6b5646','#c9a45c'],gift:['#3b1236','#7d2a62','#e3b66a'],edu:['#14213d','#2a4a8a','#d9b05a'],kids:['#3b1d6e','#14807a','#f2b84b'],digital:['#17143a','#3b36a8','#59c3c3'],events:['#3a0f1f','#8a2a4a','#e3b66a'],other:['#1a0e38','#3a1c78','#d9b05a']};
var LDIR=['Monogram','Wordmark','Emblem'];
function lpal(B){var k='other';try{if(window.nzSitePick)k=nzSitePick(B)}catch(e){}return{k:k,pal:LPAL[k]||LPAL.other}}
function motifOf(k){return(k==='fashion'||k==='events'||k==='gift')?'arch':(k==='food')?'crescent':(k==='digital'||k==='fitness')?'hex':'star'}
function ini2(B){var w=String(B.name||'B').trim().split(/\s+/);return(w[0].charAt(0)+(w[1]?w[1].charAt(0):'')).toUpperCase()}
function tracked(g,t,x,y,ls){t=String(t);var ws=[],tot=0,i,j;for(i=0;i<t.length;i++){var w=g.measureText(t[i]).width;ws.push(w);tot+=w}tot+=ls*Math.max(0,t.length-1);var cx=x-tot/2;for(j=0;j<t.length;j++){g.fillText(t[j],cx+ws[j]/2,y);cx+=ws[j]+ls}}
function drawMotif(g,kind,x,y,sc,col,lw){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';
 if(kind==='arch'){g.beginPath();g.moveTo(x-sc/2,y+sc/2);g.lineTo(x-sc/2,y-sc*.08);g.quadraticCurveTo(x-sc/2,y-sc/2,x,y-sc/2);g.quadraticCurveTo(x+sc/2,y-sc/2,x+sc/2,y-sc*.08);g.lineTo(x+sc/2,y+sc/2);g.stroke()}
 else if(kind==='crescent'){g.beginPath();g.arc(x,y,sc/2,0,7);g.fill();g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x+sc*.2,y-sc*.13,sc*.41,0,7);g.fill();g.restore()}
 else if(kind==='hex'){g.beginPath();for(var i=0;i<6;i++){var a=Math.PI/6+Math.PI*2*i/6,px=x+sc/2*Math.cos(a),py=y+sc/2*Math.sin(a);if(i)g.lineTo(px,py);else g.moveTo(px,py)}g.closePath();g.stroke()}
 else{var r=sc/2;g.beginPath();for(var k2=0;k2<16;k2++){var a2=Math.PI*2*k2/16-Math.PI/2,rr=k2%2?r*.62:r;g.lineTo(x+rr*Math.cos(a2),y+rr*Math.sin(a2))}g.closePath();g.stroke()}}
function drawMark(g,B,ind,x,y,sc,fg){var kind=motifOf(ind);g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;
 if(kind==='crescent'){drawMotif(g,kind,x,y-sc*.26,sc*.38,fg,6);g.font='700 '+(sc*.4)+'px Fraunces, Georgia, serif';g.fillText(ini2(B),x,y+sc*.18)}
 else{drawMotif(g,kind,x,y,sc,fg,Math.max(6,sc*.05));g.font='700 '+(sc*.32)+'px Fraunces, Georgia, serif';g.fillText(ini2(B),x,y+sc*.05)}}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function fitTrack(g,NM,mw,fam,w,sz,min,ls){while(sz>min){g.font=w+' '+sz+'px '+fam;if(g.measureText(NM).width+ls*(NM.length-1)<=mw)break;sz-=3}g.font=w+' '+sz+'px '+fam;return sz}
function ini(B){return B.name.replace(/^Barakah\s+/,'B').charAt(0)+(B.name.split(' ')[1]?B.name.split(' ')[1].charAt(0).toLowerCase():'')}
function fitTxt(g,t,mw,fam,w,sz,min){while(sz>min){g.font=w+' '+sz+'px '+fam;if(g.measureText(t).width<=mw)break;sz-=3}g.font=w+' '+sz+'px '+fam;return sz}
function star8(g,x,y,r,col){g.fillStyle=col;g.beginPath();for(var k=0;k<16;k++){var a=Math.PI*2*k/16-Math.PI/2,rr=k%2?r*.62:r;g.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a))}g.closePath();g.fill()}
async function mkLogo(B,st){st=(st==null?0:st);if(st<0||st>2)st=0;var LP=lpal(B),pal=LP.pal,ind=LP.k,P0=pal[0],P1=pal[1],P2=pal[2];
 var c=cv(1200,1200),g=c.getContext('2d');var nm=String(B.name||'Brand'),NM=nm.toUpperCase(),tag=String(B.tag||'');
 g.textAlign='center';g.textBaseline='alphabetic';
 if(st===1){g.fillStyle='#faf6ee';g.fillRect(0,0,1200,1200);
  drawMotif(g,motifOf(ind),600,330,150,P1,10);
  g.fillStyle=P0;fitTxt(g,nm,980,'Fraunces, Georgia, serif','600',170,52);g.fillText(nm,600,640);
  g.strokeStyle=P2;g.lineWidth=4;g.beginPath();g.moveTo(430,706);g.lineTo(570,706);g.moveTo(630,706);g.lineTo(770,706);g.stroke();
  g.fillStyle=P2;g.save();g.translate(600,706);g.rotate(Math.PI/4);g.fillRect(-9,-9,18,18);g.restore();
  if(tag){g.fillStyle=P1;fitTrack(g,tag.toUpperCase().slice(0,40),980,'Sora, Arial, sans-serif','600',42,20,6);tracked(g,tag.toUpperCase().slice(0,40),600,800,6)}
 }
 else if(st===2){g.fillStyle=P0;g.fillRect(0,0,1200,1200);
  g.strokeStyle=P2;g.lineWidth=8;g.beginPath();g.arc(600,560,330,0,7);g.stroke();
  g.lineWidth=2.5;g.beginPath();g.arc(600,560,302,0,7);g.stroke();
  drawMark(g,B,ind,600,462,230,P2);g.textBaseline='alphabetic';
  g.fillStyle='#f6efe0';fitTrack(g,NM,520,'Sora, Arial, sans-serif','600',64,26,10);tracked(g,NM,600,762,10);
  star8(g,600,842,20,P2)}
 else{g.fillStyle=P0;g.fillRect(0,0,1200,1200);
  drawMark(g,B,ind,600,460,430,P2);g.textBaseline='alphabetic';
  g.fillStyle='#f6efe0';fitTrack(g,NM,1020,'Sora, Arial, sans-serif','600',84,32,12);tracked(g,NM,600,838,12);
  g.strokeStyle=P2;g.lineWidth=3;g.beginPath();g.moveTo(500,892);g.lineTo(576,892);g.moveTo(624,892);g.lineTo(700,892);g.stroke();
  g.fillStyle=P2;g.save();g.translate(600,892);g.rotate(Math.PI/4);g.fillRect(-7,-7,14,14);g.restore()}
 return c}
async function mkMock(B,st){var LP=lpal(B),pal=LP.pal,ind=LP.k,P0=pal[0],P1=pal[1],P2=pal[2];var c=cv(600,800),g=c.getContext('2d');
 var nm=String(B.name||'Brand'),tag=String(B.tag||'');
 g.fillStyle='#ece5d5';g.fillRect(0,0,600,800);
 g.fillStyle='#fff';rr(g,36,40,528,240,18);g.fill();g.strokeStyle='#00000014';g.lineWidth=2;rr(g,36,40,528,240,18);g.stroke();
 var lg0=await mkLogo(B,st);g.drawImage(lg0,216,56,168,168);
 g.fillStyle='#8a80a4';g.font='600 14px Sora, Arial, sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('Business card',300,256);
 g.fillStyle=P0;rr(g,36,320,528,150,18);g.fill();
 drawMotif(g,motifOf(ind),300,366,44,P2,5);
 g.fillStyle='#f6efe0';g.textAlign='center';fitTxt(g,nm,440,'Fraunces, Georgia, serif','600',44,20);g.fillText(nm,300,432);
 g.fillStyle=P0;g.beginPath();g.arc(150,600,92,0,7);g.fill();drawMark(g,B,ind,150,600,120,P2);g.textBaseline='alphabetic';
 g.fillStyle='#fff';rr(g,290,508,180,180,26);g.fill();g.strokeStyle='#00000014';rr(g,290,508,180,180,26);g.stroke();drawMark(g,B,ind,380,598,120,P1);
 g.fillStyle=P2;g.beginPath();g.arc(516,628,38,0,7);g.fill();drawMark(g,B,ind,516,628,50,P0);
 g.fillStyle='#8a80a4';g.font='600 15px Sora, Arial, sans-serif';g.textAlign='center';g.fillText('Card, sign, profile and packaging - shown as examples',300,742);
 return c}
/* ---------- vector logo (SVG) + brand sheet ---------- */
function xe(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function n1(v){return Math.round(v*100)/100}
function svgMotif(kind,x,y,sc,col,lw,id){
 if(kind==='arch'){return '<path d="M'+n1(x-sc/2)+' '+n1(y+sc/2)+'L'+n1(x-sc/2)+' '+n1(y-sc*.08)+'Q'+n1(x-sc/2)+' '+n1(y-sc/2)+' '+n1(x)+' '+n1(y-sc/2)+'Q'+n1(x+sc/2)+' '+n1(y-sc/2)+' '+n1(x+sc/2)+' '+n1(y-sc*.08)+'L'+n1(x+sc/2)+' '+n1(y+sc/2)+'" fill="none" stroke="'+col+'" stroke-width="'+lw+'" stroke-linecap="round" stroke-linejoin="round"/>'}
 if(kind==='crescent'){return '<mask id="'+id+'"><rect x="'+n1(x-sc)+'" y="'+n1(y-sc)+'" width="'+n1(sc*2)+'" height="'+n1(sc*2)+'" fill="#fff"/><circle cx="'+n1(x+sc*.2)+'" cy="'+n1(y-sc*.13)+'" r="'+n1(sc*.41)+'" fill="#000"/></mask><circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+n1(sc/2)+'" fill="'+col+'" mask="url(#'+id+')"/>'}
 var pts=[],i;
 if(kind==='hex'){for(i=0;i<6;i++){var a=Math.PI/6+Math.PI*2*i/6;pts.push(n1(x+sc/2*Math.cos(a))+','+n1(y+sc/2*Math.sin(a)))}}
 else{var r=sc/2;for(i=0;i<16;i++){var a2=Math.PI*2*i/16-Math.PI/2,r2=i%2?r*.62:r;pts.push(n1(x+r2*Math.cos(a2))+','+n1(y+r2*Math.sin(a2)))}}
 return '<polygon points="'+pts.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="'+lw+'" stroke-linejoin="round"/>'}
function svgTxt(t,x,y,sz,fam,w,col,ls){return '<text x="'+n1(x+(ls||0)/2)+'" y="'+n1(y)+'" text-anchor="middle" font-family="'+fam+'" font-weight="'+w+'" font-size="'+sz+'"'+(ls?' letter-spacing="'+ls+'"':'')+' fill="'+col+'">'+xe(t)+'</text>'}
function svgMark(B,ind,x,y,sc,fg,id){var kind=motifOf(ind),F='Fraunces, Georgia, serif';
 if(kind==='crescent')return svgMotif(kind,x,y-sc*.26,sc*.38,fg,6,id)+svgTxt(ini2(B),x,y+sc*.18+sc*.4*.33,n1(sc*.4),F,700,fg);
 return svgMotif(kind,x,y,sc,fg,Math.max(6,sc*.05),id)+svgTxt(ini2(B),x,y+sc*.05+sc*.32*.33,n1(sc*.32),F,700,fg)}
function svgDia(x,y,h,col){return '<rect x="'+(x-h)+'" y="'+(y-h)+'" width="'+h*2+'" height="'+h*2+'" fill="'+col+'" transform="rotate(45 '+x+' '+y+')"/>'}
function mkLogoSvg(B,st,bgOn){st=(st==null?0:st);if(st<0||st>2)st=0;var LP=lpal(B),pal=LP.pal,ind=LP.k,P0=pal[0],P1=pal[1],P2=pal[2];
 var nm=String(B.name||'Brand'),NM=nm.toUpperCase(),tag=String(B.tag||'');var g=cv(10,10).getContext('2d'),S='Sora, Arial, sans-serif',FR='Fraunces, Georgia, serif',o='',sz,id='m'+st;
 if(st===1){o+='<rect width="1200" height="1200" fill="#faf6ee"/>'+svgMotif(motifOf(ind),600,330,150,P1,10,id);
  sz=fitTxt(g,nm,980,FR,'600',170,52);o+=svgTxt(nm,600,640,sz,FR,600,P0);
  o+='<path d="M430 706H570M630 706H770" stroke="'+P2+'" stroke-width="4" fill="none"/>'+svgDia(600,706,9,P2);
  if(tag){var T=tag.toUpperCase().slice(0,40);sz=fitTrack(g,T,980,S,'600',42,20,6);o+=svgTxt(T,600,800,sz,S,600,P1,6)}}
 else if(st===2){o+='<rect width="1200" height="1200" fill="'+P0+'"/><circle cx="600" cy="560" r="330" fill="none" stroke="'+P2+'" stroke-width="8"/><circle cx="600" cy="560" r="302" fill="none" stroke="'+P2+'" stroke-width="2.5"/>'+svgMark(B,ind,600,462,230,P2,id);
  sz=fitTrack(g,NM,520,S,'600',64,26,10);o+=svgTxt(NM,600,762,sz,S,600,'#f6efe0',10);
  var pp=[],i;for(i=0;i<16;i++){var a=Math.PI*2*i/16-Math.PI/2,r=i%2?12.4:20;pp.push(n1(600+r*Math.cos(a))+','+n1(842+r*Math.sin(a)))}o+='<polygon points="'+pp.join(' ')+'" fill="'+P2+'"/>'}
 else{o+='<rect width="1200" height="1200" fill="'+P0+'"/>'+svgMark(B,ind,600,460,430,P2,id);
  sz=fitTrack(g,NM,1020,S,'600',84,32,12);o+=svgTxt(NM,600,838,sz,S,600,'#f6efe0',12);
  o+='<path d="M500 892H576M624 892H700" stroke="'+P2+'" stroke-width="3" fill="none"/>'+svgDia(600,892,7,P2)}
 return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200" role="img" aria-label="'+xe(nm)+' logo">'+o+'</svg>'}
async function mkBrandSheet(B,st,lc){var LP=lpal(B),pal=LP.pal,P0=pal[0],P1=pal[1],P2=pal[2];var W=1600,H=2000,c=cv(W,H),g=c.getContext('2d');
 var nm=String(B.name||'Brand'),tag=String(B.tag||'');g.fillStyle='#faf6ee';g.fillRect(0,0,W,H);
 g.fillStyle=P0;g.fillRect(0,0,W,230);g.fillStyle=P2;g.fillRect(90,66,60,5);g.textAlign='left';g.textBaseline='alphabetic';
 g.fillStyle='#f6efe0';g.font='600 22px Sora, Arial, sans-serif';g.fillText('BRAND SHEET',90,62);
 fitTxt(g,nm,1300,'Fraunces, Georgia, serif','600',92,40);g.fillStyle='#fff';g.fillText(nm,90,160);
 if(tag){g.fillStyle=P2;g.font='500 26px Sora, Arial, sans-serif';fitTxt(g,tag,1300,'Sora, Arial, sans-serif','500',26,16);g.fillText(tag,90,204)}
 function H2(t,y){g.fillStyle=P0;g.font='700 30px Fraunces, Georgia, serif';g.textAlign='left';g.fillText(t,90,y);g.fillStyle=P2;g.fillRect(90,y+14,50,3)}
 H2('Your logo',320);g.drawImage(lc,90,360,520,520);
 var lg=[0,1,2].filter(function(k){return k!==st});
 for(var i=0;i<lg.length;i++){var o=await mkLogo(B,lg[i]);g.drawImage(o,660,360+i*270,250,250)}
 g.fillStyle='#8a80a4';g.font='500 20px Sora, Arial, sans-serif';g.fillText('Other directions: '+lg.map(function(k){return LDIR[k]}).join(', '),660,908);
 H2('Colours',1000);var nmz=['Main','Support','Accent'];
 for(var j=0;j<3;j++){var x=90+j*470;g.fillStyle=pal[j];rr(g,x,1040,430,150,20);g.fill();g.strokeStyle='#00000018';g.lineWidth=2;rr(g,x,1040,430,150,20);g.stroke();
  g.fillStyle='#1a1230';g.font='700 24px Sora, Arial, sans-serif';g.fillText(nmz[j],x,1232);g.fillStyle='#6b6280';g.font='500 22px Sora, Arial, sans-serif';g.fillText(pal[j].toUpperCase(),x,1264)}
 H2('Fonts',1370);g.fillStyle=P0;g.font='600 64px Fraunces, Georgia, serif';g.fillText('Fraunces',90,1450);g.fillStyle='#6b6280';g.font='500 22px Sora, Arial, sans-serif';g.fillText('Headings and names. Free Google font.',90,1488);
 g.fillStyle=P0;g.font='600 56px Sora, Arial, sans-serif';g.fillText('Sora',860,1450);g.fillStyle='#6b6280';g.font='500 22px Sora, Arial, sans-serif';g.fillText('Small text, labels and buttons. Free Google font.',860,1488);
 H2('How it looks in use',1580);var mk=await mkMock(B,st);g.drawImage(mk,90,1606,255,340);
 g.fillStyle='#1a1230';g.font='700 24px Sora, Arial, sans-serif';g.fillText('Simple rules',460,1650);g.fillStyle='#4a4260';g.font='500 22px Sora, Arial, sans-serif';
 ['Keep clear space around the logo, about the height of the first letter.','Use the colours above. Do not stretch or recolour the logo.','Use the SVG file for print and signs, the PNG for social media.','Do not put the logo on a busy photo.'].forEach(function(t,k){g.fillText('- '+t,460,1696+k*44)});
 g.fillStyle='#8a80a4';g.font='500 18px Sora, Arial, sans-serif';g.fillText('Template design made by Noorizq, not an AI image. Mock-ups are examples only.',90,H-18);
 return c}
window.nzTplSvg=function(name,tag,idea,st){return mkLogoSvg({name:String(name||'Brand'),tag:String(tag||''),idea:String(idea||'')},st)};
window.nzTplSheet=function(name,tag,idea,st){var B={name:String(name||'Brand'),tag:String(tag||''),idea:String(idea||'')};return mkLogo(B,st).then(function(lc){return mkBrandSheet(B,st,lc)}).then(function(c){return c.toDataURL('image/png')})};
window.nzTplLogos=function(name,tag,idea){var B={name:String(name||'Brand'),tag:String(tag||''),idea:String(idea||'')};return Promise.all([0,1,2].map(function(st){return mkLogo(B,st).then(function(c){return c.toDataURL('image/png')})}))};
window.nzTplMocks=function(name,tag,idea){var B={name:String(name||'Brand'),tag:String(tag||''),idea:String(idea||'')};return Promise.all([0,1,2].map(function(st){return mkMock(B,st).then(function(c){return c.toDataURL('image/png')})}))};
async function mkAd(B,im){var c=cv(1080,1080),g=c.getContext('2d');cover(g,im,0,0,1080,1080);var gr=g.createLinearGradient(0,260,0,1080);gr.addColorStop(0,'rgba(20,8,50,0)');gr.addColorStop(.55,'rgba(20,8,50,.72)');gr.addColorStop(1,'rgba(20,8,50,.94)');g.fillStyle=gr;g.fillRect(0,260,1080,820);
 var M=80,MW=1080-2*M;g.textAlign='left';g.textBaseline='alphabetic';
 g.font='700 36px Arial,sans-serif';var cta=String(B.cta||'Learn more'),bw=Math.min(MW,g.measureText(cta).width+90),bh=84,by=1080-M-bh;
 var f=fitLines(g,B.adH,MW,'Georgia,serif','700',72,40,3),lh=Math.round(f.sz*1.18),hy=by-44-(f.lines.length-1)*lh;
 g.font='600 32px Arial,sans-serif';g.fillStyle='#d9b05a';var nm=String(B.name||'').toUpperCase();while(g.measureText(nm).width>MW&&nm.length>4)nm=nm.slice(0,-2);g.fillText(nm,M,hy-f.sz-26);
 g.fillStyle='#fff';g.font='700 '+f.sz+'px Georgia,serif';f.lines.forEach(function(l,i){g.fillText(l,M,hy+i*lh)});
 g.fillStyle='#d9b05a';g.beginPath();g.roundRect?g.roundRect(M,by,bw,bh,42):g.rect(M,by,bw,bh);g.fill();g.fillStyle='#1a0e38';g.font='700 36px Arial,sans-serif';g.textAlign='center';g.fillText(cta,M+bw/2,by+bh/2+13);g.textAlign='left';return c}
async function mkPost(B,im,i){var c=cv(1080,1080),g=c.getContext('2d');cover(g,im,0,0,1080,1080);g.fillStyle=i===1?'rgba(26,14,56,.55)':'rgba(26,14,56,.0)';g.fillRect(0,0,1080,1080);
 var gr=g.createLinearGradient(0,700,0,1080);gr.addColorStop(0,'rgba(20,8,50,0)');gr.addColorStop(1,'rgba(20,8,50,.85)');g.fillStyle=gr;g.fillRect(0,700,1080,380);
 g.textAlign='left';g.fillStyle='#fff';var pf=fitLines(g,B.posts[i].h,960,'Georgia,serif','700',64,38,2),plh=Math.round(pf.sz*1.17);g.font='700 '+pf.sz+'px Georgia,serif';pf.lines.forEach(function(l,k){g.fillText(l,60,975-(pf.lines.length-1-k)*plh)});g.fillStyle='#d9b05a';g.font='600 30px Arial,sans-serif';var pn=String(B.name||'').toUpperCase();while(g.measureText(pn).width>960&&pn.length>4)pn=pn.slice(0,-2);g.fillText(pn,60,1030);return c}
function site(B){if(window.nzSite)return nzSite(B);var u=B.photoData||(BASE+P(B.photos[0]));var lg=B.logoData||'';var N=esc(B.name);
 var it=B.items.map(function(i){return '<div class=pc><div class=pn>'+esc(i[0])+'</div><div class=pp>'+(i[1]?'\u00a3'+i[1]:'Free')+'</div><a class=pl href="#contact">Ask about this</a></div>'}).join('');
 var steps=[['Say hello','Send us a message with what you would like.'],['Agree the details','We confirm what you get and the price.'],['We get started','Once you are happy, we begin.']].map(function(x,k){return '<div class=st><b>'+(k+1)+'</b><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>'}).join('');
 var faq=[['How do I order or book?','Use the form below or message us. We reply to confirm the details.'],['How much does it cost?','See the prices above. [Add anything extra, like delivery.]'],['How do I pay?','[Add how you take payment.]'],['What if I change my mind?','[Add your changes and refunds policy.]']].map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('');
 var css='*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:16px/1.7 Inter,system-ui,sans-serif;color:#2b2140;background:#fbf8f2}h1,h2,h3{font-family:Fraunces,Georgia,serif;margin:0}.nav{position:sticky;top:0;z-index:5;background:rgba(26,14,56,.96);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:space-between;padding:10px 5vw;color:#fff}.nav a{color:#fff;text-decoration:none}.nav .lo{display:flex;align-items:center;gap:10px;font:700 18px Fraunces,Georgia,serif}.nav img{width:38px;height:38px;border-radius:9px}.nav .lk{display:flex;gap:18px;font-size:14px}.nav .lk a:last-child{background:#d9b05a;color:#1a0e38;padding:8px 16px;border-radius:30px;font-weight:700}@media(max-width:640px){.nav .lk a:not(:last-child){display:none}}.h{position:relative;min-height:80vh;background:linear-gradient(160deg,rgba(26,14,56,.86),rgba(26,14,56,.5)),url('+u+') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:12vw 7vw 10vw}.h img{width:92px;height:92px;border-radius:22px;border:3px solid rgba(255,255,255,.85);margin-bottom:20px}.kick{letter-spacing:3px;font:600 12px Inter,sans-serif;color:#e8c46a;text-transform:uppercase}h1{font-size:clamp(38px,8vw,76px);line-height:1.05;margin:12px 0 12px}.tag{font:400 clamp(17px,2.4vw,22px)/1.55 Fraunces,Georgia,serif;color:#f0e8ff;max-width:640px;margin:0}.b{display:inline-block;background:#d9b05a;color:#1a0e38;padding:16px 34px;border-radius:40px;font:700 16px Inter,sans-serif;text-decoration:none;margin-top:28px;box-shadow:0 10px 30px -8px rgba(0,0,0,.5)}section{padding:70px 6vw;max-width:1040px;margin:0 auto}.rule{width:56px;height:4px;background:#d9b05a;border-radius:4px;margin:12px 0 26px}h2{font-size:clamp(28px,4.4vw,40px);color:#2a1655}.lead{font-size:18px;color:#4a3f66;max-width:700px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}.pc{background:#fff;border:1px solid #eee4f6;border-top:4px solid #d9b05a;border-radius:18px;padding:24px;box-shadow:0 10px 30px -16px rgba(42,22,85,.3)}.pn{font:700 20px Fraunces,Georgia,serif;color:#2a1655;margin-bottom:6px}.pp{font:700 24px Fraunces,Georgia,serif;color:#5b3aa8}.pl{display:inline-block;margin-top:12px;color:#5b3aa8;font-weight:600;font-size:14px;text-decoration:none}.band{background:#2a1655;color:#fff}.band h2{color:#fff}.band .lead{color:#e8dcf8}.st{background:rgba(255,255,255,.08);border-radius:18px;padding:24px}.st b{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#d9b05a;color:#1a0e38;margin-bottom:12px}.st h3{font-size:20px;margin-bottom:6px}.st p{margin:0;color:#e8dcf8}.ph{background:#fff;border:2px dashed #d9c8f0;border-radius:18px;padding:22px;color:#6f6490}details{background:#fff;border:1px solid #eee4f6;border-radius:14px;padding:14px 18px;margin-bottom:10px}summary{cursor:pointer;font-weight:600;color:#2a1655}details p{margin:8px 0 0;color:#4a3f66}form{display:grid;gap:12px;max-width:520px}input,textarea{font:inherit;padding:14px;border:1px solid #d9c8f0;border-radius:12px;background:#fff}button{font:700 16px Inter,sans-serif;background:#2a1655;color:#fff;border:0;border-radius:30px;padding:15px;cursor:pointer}.note{font-size:13px;color:#6f6490}footer{background:#1a0e38;color:#cdbfe8;padding:36px 6vw;text-align:center;font-size:14px}footer img{width:48px;height:48px;border-radius:12px;margin-bottom:8px}';
 return '<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+N+'</title><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;600;700&display=swap" rel=stylesheet><style>'+css+'</style></head><body>'
 +'<div class=nav><a class=lo href="#top">'+(lg?'<img src="'+lg+'" alt="">':'')+N+'</a><div class=lk><a href="#about">About</a><a href="#offers">Offers</a><a href="#faq">FAQ</a><a href="#contact">'+esc(B.cta)+'</a></div></div>'
 +'<div class=h id=top>'+(lg?'<img src="'+lg+'" alt="'+N+' logo">':'')+'<div class=kick>Preview only</div><h1>'+N+'</h1><p class=tag>'+esc(B.tag)+'</p><a class=b href="#contact">'+esc(B.cta)+'</a></div>'
 +'<section id=about><h2>About '+N+'</h2><div class=rule></div><p class=lead>'+esc(B.pitch||B.tag)+'</p><p class=lead>Made for: '+esc(B.who)+'.</p></section>'
 +'<div class=band><section id=how><h2>How it works</h2><div class=rule></div><div class=grid>'+steps+'</div></section></div>'
 +'<section id=offers><h2>Offers and prices</h2><div class=rule></div><div class=grid>'+it+'</div><p class=note>Prices are AI suggestions. Check them before you publish.</p></section>'
 +'<section><h2>What people say</h2><div class=rule></div><div class=grid><div class=ph>[Add a real customer review here, with their permission.]</div><div class=ph>[Add a second real review here.]</div></div></section>'
 +'<section id=faq><h2>Questions</h2><div class=rule></div>'+faq+'</section>'
 +'<div class=band><section id=contact><h2>'+esc(B.cta)+'</h2><div class=rule></div><p class=lead>Tell us what you need and we will reply.</p><form onsubmit="event.preventDefault();alert(\'This is a preview. Nothing is sent.\')"><input placeholder="Your name"><input placeholder="Email or WhatsApp number"><textarea rows=4 placeholder="What would you like?"></textarea><button>Send (preview only)</button></form><p class=note style="color:#cdbfe8">Preview only. Add your real contact details before you publish.</p></section></div>'
 +'<footer>'+(lg?'<img src="'+lg+'" alt=""><br>':'')+N+' &middot; Preview made by Noorizq AI. Not published.</footer></body></html>'}

function build(idea,nov){var c=cat(idea),nm=nov||bname(idea,c);var B={idea:idea,c:c,name:nm,items:c.items,photos:c.photos,tag:c.tag,cta:c.cta,adH:c.ad.split('.')[0]+'.',adT:c.ad,who:c.who,ai:false};
 if(c===CATS.food&&/bak|sweet|cake|dessert|baklava|chocolate/i.test(idea))B.photos=['p/84','p/87','p/88','p/82'];
 B.posts=[{h:'Meet '+nm+'.',cap:'Assalamu alaikum! Say hello to '+nm+'. '+c.tag+' '+c.cta+' - link in bio. #halal #muslimowned #smallbusiness'},
 {h:c.items[0][0]+' from \u00a3'+c.items[0][1],cap:'Our most popular: '+c.items[0][0]+' at \u00a3'+c.items[0][1]+'. Message us to order. #halal #muslimowned'},
 {h:'Why people choose '+nm,cap:'Honest prices, careful work and a personal touch. That is how we run '+nm+'. Tell us what you need. #halal #muslimowned #community'}];
 B.plan=[['Days 1-30: Launch',['Week 1: finish logo, photos and price list. Set up WhatsApp Business and an Instagram page.','Week 2: soft launch to 20 people you know. Ask each for one honest review.','Week 3: post 3 times a week using the post designs. Offer a launch price to the first 10 customers.','Week 4: collect reviews, note questions people ask, fix your prices if needed.']],
 ['Days 31-60: Get regular',[ 'Add one new offer based on what customers asked for.','Ask every customer for a photo and a short review. Share the best ones.','Join 2 community groups and share your offer once a week, politely.','Track orders in a simple list: who, what, price, repeat or new.']],
 ['Days 61-90: Grow with care',['Offer a repeat-customer deal.','Try one event, stall or partnership with a local business.','Review the 90 days: keep what worked, drop what did not.','Plan the next season (Ramadan, Eid, back to school) 6 weeks ahead.']]];
 B.research=[['Who buys',[c.who,'Many buy by recommendation. Reviews and photos matter more than a fancy website.']],['Who else sells',[c.gap]],['Price check (AI estimate)',B.items.map(function(i){return i[0]+': \u00a3'+i[1]+' to start. Compare with 3 local sellers before you fix it.'})],['What to do first',['Ask 5 likely customers what they would pay.','Look up 3 local competitors and write down price, photos and reviews.','Start with one clear offer, not a long menu.']],['Limits of this report',['Made from your idea and general knowledge, not live market data. Use it as a starting point.']]];
 return B}

/* ---------- UI ---------- */
var css='#nzob .lg5{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}#nzob .lgb{all:unset;cursor:pointer;border:2px solid #eadff5;border-radius:14px;overflow:hidden;line-height:0;transition:transform .15s,border-color .15s}#nzob .lgb:hover{transform:translateY(-2px)}#nzob .lgb.on{border-color:#5b3aa8;box-shadow:0 0 0 3px #e6dcfa}#nzob .lgb canvas{width:150px;height:200px}#nzob .pg{position:sticky;top:0;z-index:3;background:#faf7f2;box-shadow:0 8px 8px -2px #faf7f2;padding:6px 0 10px;margin:-6px 0 4px}#nzob .pgb{height:8px;border-radius:8px;background:#eadff5;overflow:hidden}#nzob .pgb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#5b3aa8,#d9b05a);border-radius:8px;transition:width .6s ease}#nzob .pgl{display:flex;justify-content:space-between;font-size:12.5px;color:#6f6490;margin-top:6px}#nzob .cd{animation:nzpop .55s cubic-bezier(.2,.9,.3,1.2) both!important}@keyframes nzpop{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}#nzob .bar .ttl{font-weight:600;max-width:40vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nzob .bar .bld{font-size:12px;background:#fff4d6;color:#7a5a00;border-radius:20px;padding:4px 10px}#nzpill{position:fixed;left:16px;bottom:16px;z-index:100001;background:#2a1655;color:#fff;border-radius:22px;padding:10px 16px;font:500 14px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(42,22,85,.35)}#nzob{position:fixed;inset:0;z-index:100000;background:#faf7f2;display:flex;flex-direction:column;font:15px/1.5 Inter,system-ui,sans-serif;color:#1a0e38}#nzob *{box-sizing:border-box}#nzob .bar{display:flex;align-items:center;gap:10px;padding:12px 18px;background:#fff;border-bottom:1px solid #eadff5}#nzob .bar b{font-weight:600}#nzob .bar .pv{margin-left:auto;font-size:12px;background:#f3ecff;color:#5b3aa8;border-radius:20px;padding:4px 10px}#nzob .bar button{all:unset;cursor:pointer;color:#5b3aa8;font-size:14px}#nzob .sc{flex:1;overflow:auto;padding:22px 14px 30px}#nzob .col{max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:12px}#nzob .m{display:flex;gap:10px;align-items:flex-start;animation:nzin .35s ease both}#nzob .av{flex:none;width:30px;height:30px;border-radius:50%;background:#2a1655;color:#d9b05a;display:grid;place-items:center;font-weight:700;font-size:13px}#nzob .bb{background:#fff;border:1px solid #eadff5;border-radius:16px;padding:10px 14px;max-width:calc(100% - 40px)}#nzob .u{justify-content:flex-end}#nzob .u .bb{background:#2a1655;color:#fff;border-color:#2a1655}#nzob .st{color:#6f6490;font-size:14px}#nzob .st i{display:inline-block;width:14px;height:14px;margin-right:8px;vertical-align:-2px;border:2px solid #cbb8f0;border-top-color:#5b3aa8;border-radius:50%;animation:nzsp .8s linear infinite}#nzob .st.ok i{border:0;animation:none;background:none;color:#2e8b57;font-style:normal;width:auto;height:auto}#nzob .cd{margin-left:40px;background:#fff;border:1px solid #eadff5;border-radius:18px;overflow:hidden;animation:nzin .5s ease both;box-shadow:0 6px 24px rgba(42,22,85,.06)}#nzob .cd .th{background:#2a1655;display:flex;justify-content:center}#nzob .cd .th img,#nzob .cd .th canvas{display:block;width:100%;max-height:300px;object-fit:cover}#nzob .cd .bd{padding:12px 14px}#nzob .cd h4{margin:0 0 2px;font-size:16px}#nzob .cd .mt{font-size:12.5px;color:#7a6e96}#nzob .tg{display:inline-block;font-size:11px;background:#fff4d9;color:#8a6200;border-radius:10px;padding:2px 8px;margin-left:6px}#nzob .ac{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}#nzob .bt{all:unset;cursor:pointer;background:#2a1655;color:#fff;border-radius:22px;padding:8px 16px;font-size:14px}#nzob .bt.s{background:#f3ecff;color:#2a1655}#nzob .paper{padding:16px 18px;background:linear-gradient(#fff,#fbf8ff)}#nzob .paper .pt{font:700 20px Georgia,serif;color:#2a1655}#nzob .paper p{margin:6px 0;font-size:13px;color:#4c4270}#nzob .pr li{display:flex;justify-content:space-between;list-style:none;border-bottom:1px solid #f0e8fa;padding:6px 0;font-size:14px}#nzob .pr{padding:0;margin:8px 0 0}#nzob .in{display:flex;gap:8px;padding:12px 14px;background:#fff;border-top:1px solid #eadff5}#nzob .in textarea{flex:1;border:1px solid #d9cdee;border-radius:14px;padding:10px 12px;font:inherit;resize:none;height:44px;max-width:720px;margin:0 auto}#nzob .in .bt{align-self:center}#nzob .ch{display:flex;flex-direction:column;gap:8px;background:none;border:0;border-radius:0;padding:0;cursor:default;backdrop-filter:none;-webkit-backdrop-filter:none;color:inherit;font:inherit}#nzob .ch .bt.s{display:block;width:100%;box-sizing:border-box;text-align:left;background:#fff;border:1.5px solid #e4d9f5;color:#2a1655;border-radius:14px;padding:12px 14px;font-weight:600;font-size:14.5px;box-shadow:0 2px 10px rgba(42,22,85,.05);transition:border-color .15s,transform .15s}#nzob .ch .bt.s:hover{border-color:#d9b05a;transform:translateY(-1px)}@keyframes nzin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes nzsp{to{transform:rotate(360deg)}}#nzob button,#nzob textarea{font-family:Inter,system-ui,sans-serif!important;font-style:normal!important}#nzob .bar .pv{display:inline-block!important}#nzob .cd .th canvas,#nzob .cd .th img{max-height:none!important;width:100%!important;max-width:460px!important;height:auto!important}#nzob .cd .th.w canvas{max-width:100%!important}#nzob .bar button{margin-left:6px}#nzob .bt{display:inline-block!important}#nzob .bd h4{font-weight:650}@media(max-width:600px){#nzob .cd{margin-left:0}}#nzob.wp{position:static!important;inset:auto!important;z-index:1!important;background:transparent!important;flex:none!important;height:auto!important;min-height:0;width:100%}#nzob.wp .bar{display:none}#nzob.wp .sc{padding:10px 8px 18px;overflow:visible!important;flex:none!important}#nzob.wp .in{padding:10px 8px;background:transparent}#nzob.wp .cd .th canvas,#nzob.wp .cd .th img{max-width:100%!important}#shp .shch{overflow-y:auto!important;overflow-x:hidden!important}#shp .shchh{position:sticky;top:0;z-index:5}#nzob .bsq{background:linear-gradient(135deg,#241443,#3a1c78);border:0;color:#fff;max-width:calc(100% - 40px)}#nzob .bst{font:700 15px Inter;color:#fff}#nzob .bst small{display:block;font:500 12px Inter;color:#cbb8f0;margin-top:2px}#nzob .bul{margin-top:10px;display:flex;flex-direction:column;gap:7px}#nzob .bi{display:flex;align-items:center;gap:9px;font-size:13.5px;color:#e9e2f8;animation:nzin .3s ease both}#nzob .bi i{flex:none;width:14px;height:14px;border:2px solid #8f7cc0;border-top-color:#d9b05a;border-radius:50%;animation:nzsp .8s linear infinite}#nzob .bi.ok{color:#fff}#nzob .bi.ok i{border:0;animation:none;position:relative}#nzob .bi.ok i:before{content:"";position:absolute;left:3px;top:-1px;width:6px;height:11px;border-right:2.5px solid #d9b05a;border-bottom:2.5px solid #d9b05a;transform:rotate(40deg)}#nzob .bbuf{margin-top:11px;height:8px}#nzob .bbuf:before{content:"";display:inline-block;width:34px;height:8px;background:radial-gradient(circle,#d9b05a 2.5px,transparent 3px) 0 0/11px 8px repeat-x;animation:nzmv 1s linear infinite}@keyframes nzmv{to{background-position:11px 0}}#nzob .bsq.done .bbuf{display:none}#nzob .bigrev{padding:0;overflow:hidden;border:0;max-width:calc(100% - 40px);background:linear-gradient(160deg,#1d0f3f,#3a1c78 55%,#5b2a86);color:#fff;text-align:center;position:relative;animation:nzrev .7s cubic-bezier(.2,.9,.3,1.15) both}@keyframes nzrev{from{opacity:0;transform:translateY(26px) scale(.92)}to{opacity:1;transform:none}}#nzob .bigrev .rin{padding:26px 20px 24px;position:relative;z-index:2}#nzob .bigrev .rk{letter-spacing:.25em;font:700 11px Inter;color:#d9b05a;text-transform:uppercase}#nzob .bigrev h3{font:700 30px/1.15 Georgia,serif;margin:10px 0 4px;color:#fff;animation:rz .8s .15s cubic-bezier(.2,.9,.3,1.2) both}@keyframes rz{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}#nzob .bigrev .rt{color:#e6dcf8;font-size:14px;margin:0 0 14px}#nzob .bigrev img.rl2{width:84px;height:84px;border-radius:20px;border:3px solid #d9b05a;background:#fff;display:block;margin:0 auto 10px;box-shadow:0 10px 30px #0007}#nzob .bigrev .rlist{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0 16px}#nzob .bigrev .rlist span{background:#ffffff1a;border:1px solid #ffffff2a;color:#fff;font-size:12px;padding:5px 11px;border-radius:20px}#nzob .bigrev .rbt{display:inline-block;background:#d9b05a;color:#1a0e38;border-radius:24px;padding:11px 22px;font:700 14px Inter;cursor:pointer;border:0;margin:0 4px 8px}#nzob .bigrev .rbt.s{background:#ffffff22;color:#fff}#nzob .bigrev .rn{font-size:11.5px;color:#bfaede;margin:2px 0 0}#nzob .bigrev .sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#d9b05a;opacity:.9;z-index:1;animation:rsp 3s ease-in-out infinite}@keyframes rsp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-14px) scale(.6);opacity:.35}}';
var root,col,sc,inp,state={},B=null,done=false,done0=false,RESUME=false,ANS={},fcard=null,bsq=null;
function scr(){setTimeout(function(){sc.scrollTop=sc.scrollHeight},60)}
function noor(h){var m=el('div',{class:'m'},'<div class="av">N</div><div class="bb">'+h+'</div>');col.appendChild(m);scr();return m}
function you(t){col.appendChild(el('div',{class:'m u'},'<div class="bb">'+esc(t)+'</div>'));scr()}
function stat(t){if(bsq){var li=el('div',{class:'bi'},'<i></i><span>'+esc(t)+'</span>');bsq.ul.appendChild(li);scr();return{ok:function(t2){li.classList.add('ok');li.querySelector('span').textContent=t2||t;scr()}}}var m=el('div',{class:'m'},'<div class="av">N</div><div class="bb st"><i></i>'+esc(t)+'</div>');col.appendChild(m);scr();return{ok:function(t2){var b=m.querySelector('.bb');b.classList.add('ok');b.innerHTML='<i>\u2713</i>'+esc(t2||t)}}}

function bsqStart(){var d=el('div',{class:'m'},'<div class="av">N</div>');var bb=el('div',{class:'bb bsq'},'<div class=bst>Your crew is building<small>Live - every job ticks off as it finishes. Each piece lands below the moment it is ready.</small></div><div class=bul></div><div class=bbuf></div>');d.appendChild(bb);col.appendChild(d);bsq={ul:bb.querySelector('.bul'),box:bb};scr()}
function bsqDone(){if(bsq){bsq.box.classList.add('done');var t=bsq.box.querySelector('.bst small');if(t)t.textContent='Every job done.'}}
function bigReveal(openSite){var d=el('div',{class:'m'},'<div class="av">N</div>');var bb=el('div',{class:'bb bigrev'});var spk='';for(var i=0;i<7;i++)spk+='<span class=sp style="left:'+(6+i*14)+'%;top:'+(10+((i*29)%62))+'%;animation-delay:'+(i*0.4)+'s"></span>';bb.innerHTML=spk+'<div class=rin><div class=rk>The big reveal</div><h3>'+esc(B.name)+' is ready</h3><p class=rt>'+esc(B.tag)+'</p>'+(B.logoData?'<img class=rl2 src="'+B.logoData+'" alt="">':'')+'<div class=rlist><span>Logo</span><span>Website preview</span><span>Price list</span><span>6 social posts</span><span>5 documents</span><span>90-day plan</span><span>Market research</span><span>Meta ad</span></div><button type=button class=rbt id=nzros>Open your website</button><button type=button class="rbt s" id=nzrfl>See all your files</button><p class=rn>Everything is a preview. Nothing is sent, posted, published or charged.</p></div>';d.appendChild(bb);col.appendChild(d);bb.querySelector('#nzros').onclick=function(){if(openSite)openSite()};bb.querySelector('#nzrfl').onclick=function(){if(fcard&&fcard.scrollIntoView)fcard.scrollIntoView({behavior:'smooth',block:'center'})};scr()}
function card(o){var d=el('div',{class:'cd'});var th=o.th?'<div class="th"></div>':'';d.innerHTML=th+'<div class="bd"><h4>'+esc(o.t)+(o.tag?'<span class="tg">'+esc(o.tag)+'</span>':'')+'</h4><div class="mt">'+esc(o.m||'')+'</div>'+(o.h||'')+'<div class="ac"></div></div>';if(o.th){var tw=d.querySelector('.th');if(o.th.width>=900)tw.className='th w';tw.appendChild(o.th)};var ac=d.querySelector('.ac');(o.b||[]).forEach(function(b){var x=el('button',{class:'bt'+(b[2]?' s':'')},esc(b[0]));x.onclick=b[1];ac.appendChild(x)});col.appendChild(d);scr();return d}
function chips(list,fn){var w=el('div',{class:'cd'},'<div class="bd"><div class="ch"></div></div>');list.forEach(function(l){var b=el('button',{class:'bt s'},esc(l));b.onclick=function(){w.remove();fn(l)};w.querySelector('.ch').appendChild(b)});col.appendChild(w);scr()}
function open(blob){window.open(URL.createObjectURL(blob),'_blank')}
function slug(){return B.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}


var SBU='https://kaeyvypzqmoziprdddyh.supabase.co';
function clean(t){return String(t||'').replace(/#\w*20\d\d\b/g,'').replace(/\blow-capital,?\s*/gi,'').replace(/\bLeverage\b/g,'Use').replace(/\s*\(working (name|title)\)/ig,'').replace(/^\s*working (name|title)\s*[:\-]\s*/i,'').replace(/\s{2,}/g,' ').trim()}
var _ak=null,_tok=null;
async function token(){var gate=L.getItem('nz_gate');if(!gate)throw new Error('gate');if(!_ak){_ak=(document.documentElement.innerHTML.match(/AK='([^']+)'/)||[])[1]}
 if(_tok)return[gate,_tok];var s=null;try{s=JSON.parse(L.getItem('nz_sess')||'null')}catch(e){}
 if(s&&Date.now()-s.at<45*60000){_tok=s.t;return[gate,_tok]}
 var r=await fetch(SBU+'/auth/v1/signup',{method:'POST',headers:{'Content-Type':'application/json',apikey:_ak},body:'{}'});var j=await r.json();if(!j.access_token)throw new Error('session');_tok=j.access_token;try{L.setItem('nz_sess',JSON.stringify({t:_tok,at:Date.now()}))}catch(e){}return[gate,_tok]}
async function genesis(b,o){o=o||{};var last;for(var i=0;i<(o.tries||2);i++){try{var g=await token();var r=await fetch(SBU+'/functions/v1/genesis',{signal:AbortSignal.timeout(o.ms||45000),method:'POST',headers:{'Content-Type':'application/json','x-nz-key':g[0],apikey:_ak,Authorization:'Bearer '+g[1]},body:JSON.stringify(b)});var j=await r.json();if(r.status===401||r.status===404){_tok=null;last=new Error('auth');continue}if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j}catch(e){last=e;await sleep(1500)}}throw last}
function price(p){var n=parseFloat(String(p).replace(/[^0-9.]/g,''));if(!isFinite(n))return null;return n===0?0:(n%1?n.toFixed(2):n)}
function shortH(t){t=clean(t).split(/(?<=[.!?])\s/)[0].replace(/#\S+/g,'').trim();if(t.length>58){t=t.slice(0,58).replace(/\s+\S*$/,'')+'...'}return t}
var AIERR='';
async function aiRead(B,idea){try{var rd=await genesis({action:'read',input:idea},/^https?:\/\//i.test(idea.trim())?{tries:1,ms:40000}:null);B.rd=rd;B.ai=true;if(rd.audience)B.who=clean(rd.audience);return true}catch(e){AIERR=String(e&&e.message||e);return false}}
async function aiS1(B,nov){try{var a=await genesis({action:'assets',stage:1});if(!a||!a.products)return false;
 if(!nov){var nm=(B.rd&&B.rd.company?clean(B.rd.company):(a.name_options||[])[0]);if(nm&&nm.length>1&&nm.length<40)B.name=nm}
 if(a.tagline)B.tag=clean(a.tagline);var it=(a.products||[]).map(function(p){var pr=price(p.price);return pr===null?null:[clean(p.name),pr]}).filter(Boolean).slice(0,5);if(it.length>=2)B.items=it;
 if(a.plan_phases&&a.plan_phases.length)B.s1plan=a.plan_phases.map(function(p){return[clean(p.title),[clean(p.detail)]]});B.pitch=clean(a.idea_pitch);B.a1=a;B.s1=true;return true}catch(e){AIERR=String(e&&e.message||e);return false}}
async function aiS2(B){try{var b=await genesis({action:'assets',stage:2});if(!b||!b.posts_instagram)return false;
 var ps=(b.posts_instagram||[]).slice(0,3);if(ps.length>=3)B.posts=ps.map(function(t){return{h:shortH(t),cap:clean(t)}});B.a2=b;
 if(b.ad&&b.ad.headline){B.adH=clean(b.ad.headline);B.adT=(function(){var h=clean(b.ad.headline||'').replace(/[.!?]*$/,''),bd=clean(b.ad.body||'');var hw=h.toLowerCase().match(/[a-z']{4,}/g)||[];var m=h.match(/\bin ([A-Z][\w' -]+)$/);if(m)bd=bd.replace(new RegExp(',?\\s+(in|to|across) '+m[1].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=[ .,!]|$)','g'),'');var sn=bd.split(/(?<=[.!?])\s+/);if(sn.length>1){var f=(sn[0].toLowerCase().match(/[a-z']{4,}/g)||[]);var sh=f.filter(function(w){return hw.indexOf(w)>=0}).length;if(f.length&&sh/f.length>=.5)sn.shift()}return(h+'. '+sn.join(' ')).replace(/\s+/g,' ').replace(/\.\./g,'.').trim()})();if(b.ad.cta)B.cta=(function(x){x=clean(b.ad.cta);return x.length>26?x.slice(0,26).replace(/\s+\S*$/,''):x})()}
 var rs=[];if(B.pitch)rs.push(['Your idea in one line',[B.pitch]]);if(b.audience_profile)rs.push(['Who buys',[clean(b.audience_profile)]]);if(b.competitor_analysis)rs.push(['Who else sells',[clean(b.competitor_analysis)]]);
 rs.push(['Price check (AI estimate)',B.items.map(function(i){return i[0]+': \u00a3'+i[1]+'. Compare with 3 local sellers before you fix it.'})]);rs.push(['Limits of this report',['Written by AI from your idea, not from live market data. Check the facts and prices yourself.']]);B.research=rs;
 var pl=(B.s1plan||[]).slice();var wk=(b.weekly_plan&&b.weekly_plan.length?b.weekly_plan.map(clean):[]);
 if(wk.length<12){var seeds=[];pl.forEach(function(p){(p[1]||[]).forEach(function(d){if(d)seeds.push(d)})});if(!seeds.length)seeds=['Set up WhatsApp Business and one social page.','Share your launch offer with 10 people who fit your ideal client.','Post 3 times this week with the designs in your kit.','Ask every buyer for a review and a referral.','Check your prices against your costs and adjust.','Plan the posts and offers for next week.'];
  while(wk.length<12)wk.push('Week '+(wk.length+1)+': '+seeds[wk.length%seeds.length])}
 pl.push(['Your first 12 weeks',wk]);if(pl.length)B.plan=pl;
 B.s2=true;return true}catch(e){AIERR=String(e&&e.message||e);return false}}

var F=[];
function addF(n,b){F=F.filter(function(x){return x[0]!==n});F.push([n,b]);folderUpd(1)}
function folderUpd(create){if(!fcard){if(!create)return;fcard=card({t:'Your files',tag:'Live',m:'Each file lands here as it is made. Nothing is sent or published.',h:'<ul class="pr"></ul>',b:[['Download everything (ZIP)',async function(){dl(await zip(F),slug()+'-starter-kit.zip')}]]})}var u=fcard.querySelector('ul.pr');if(!u)return;u.innerHTML=F.map(function(f,i){return '<li><span>'+esc(f[0])+'</span><a data-i="'+i+'" href="#" style="color:#5b3aa8;font-size:13px">'+kb(f[1])+' \u00b7 Download</a></li>'}).join('');u.querySelectorAll('a[data-i]').forEach(function(a){a.onclick=function(e){e.preventDefault();var f=F[+a.getAttribute('data-i')];dl(f[1],f[0])}})}
function ckp(extra){try{if(B){if(B.name&&!ANS.name)ANS.name=B.name;if(B.energy&&!ANS.energy)ANS.energy=B.energy;if(B.aud&&!ANS.aud)ANS.aud=B.aud;if(B.logoStyle!=null&&ANS.logo==null)ANS.logo=B.logoStyle}var o={v:1,rid:B.rid,idea:B.idea,ans:ANS,B:{name:B.name,tag:B.tag,items:B.items,who:B.who,cta:B.cta,adH:B.adH,adT:B.adT,posts:B.posts,pitch:B.pitch,plan:B.plan,research:B.research,audit:B.audit,icp:B.icp,s1plan:B.s1plan,a1:B.a1,a2:B.a2,rd:B.rd,ai:B.ai,s1:B.s1,s2:B.s2,energy:B.energy,aud:B.aud,btype:B.btype,logoStyle:B.logoStyle,psrc:B.psrc,steps:B.steps,link:B.link},fin:0};if(extra)for(var k in extra)o[k]=extra[k];L.setItem('nz_onbrun',JSON.stringify(o))}catch(e){}}
/* ---------- minimal DOCX via zip() ---------- */
function docx(title,paras){
 function xp(t,b){return '<w:p><w:r>'+(b?'<w:rPr><w:b/></w:rPr>':'')+'<w:t xml:space="preserve">'+String(t).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})+'</w:t></w:r></w:p>'}
 var body=xp(title,1);paras.forEach(function(s){if(typeof s==='string')body+=xp(s);else{body+=xp(s[0],1);(s[1]||[]).forEach(function(l){body+=xp(l)})}});
 var ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
 var rl='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
 var dc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'</w:body></w:document>';
 return zip([['[Content_Types].xml',new Blob([ct],{type:'application/xml'})],['_rels/.rels',new Blob([rl],{type:'application/xml'})],['word/document.xml',new Blob([dc],{type:'application/xml'})]])}
async function run(idea,ck){
 state={};F=[];fcard=null;RESUME=!!ck;FAST=!!ck;ANS=(ck&&ck.ans)||{};var FIN=!!(ck&&ck.fin);
 B=build(idea,false);if(ck&&ck.B)Object.assign(B,ck.B);
 B.idea=idea;if(!B.rid)B.rid=Date.now();
 if(ck&&ck.B){if(/^undefined$/i.test(String(B.name||'')))B.name='';if(!ANS.name&&B.name)ANS.name=B.name;if(!ANS.energy&&B.energy)ANS.energy=B.energy;if(!ANS.aud&&B.aud)ANS.aud=B.aud;if(ANS.logo==null&&B.logoStyle!=null)ANS.logo=B.logoStyle}
 if(!ck){earlyProject();try{if(window.nzSh){nzSh.setS(JSON.parse(L.getItem('nz_live')||'null'));nzSh.toProject()}}catch(e){}mount()}
 if(ck){try{if(window.nzSh)nzSh.toProject()}catch(e){}setTimeout(mount,400)}
 you(idea);await sleep(400);
 var um=idea.match(/(https?:\/\/[^\s]+|(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|co\.uk|org\.uk|org|net|io|uk|shop|store|co|app|ae|pk)(?:\/[^\s]*)?)(?=\s|$)/i);var link=!!um;var lurl=um?(/^https?:/i.test(um[0])?um[0]:'https://'+um[0]):idea;
 if(RESUME&&B.link){link=true;lurl=B.link}
 var s=stat(link?'Reading your website with AI':'Reading your idea with AI');var okR=(RESUME&&B.rd)?true:await aiRead(B,link?lurl:idea);
 if(link){var rd=B.rd||{};
  if(!okR||rd.fallback||!rd.company){s.ok('I could not read that website');noor((rd.reply&&clean(rd.reply))||'I could not read that website. Some sites only load with JavaScript. Tell me in one sentence what you sell and who to, and I will build from that.');state.wait=1;var ib=root&&root.querySelector('.in');if(ib)ib.style.display='';return}
  var keep=B.rd,who=B.who,rid0=B.rid,st0=B.steps;if(!RESUME)B=build(clean(rd.offer||rd.company),false);B.rid=rid0;B.rd=keep;B.ai=true;if(who)B.who=who;if(!RESUME||!B.name)B.name=clean(rd.company).slice(0,40)||B.name;B.link=lurl;B.btype=btype;B.steps=st0||B.steps;
  s.ok('Read your website (AI). Keeping your name: '+B.name);
  var fx=(rd.facts||[]).map(function(f){return '<li>'+esc(clean(f))+'</li>'}).join('');
  card({t:'What I read on your website',m:'AI read your pages. Check it is right. Nothing was changed on your site.',h:'<ul style="margin:8px 0 0 18px;padding:0;font-size:14px;line-height:1.6">'+fx+'</ul>'+(rd.colours&&rd.colours.length?'<p style="font-size:13px;margin:8px 0 0">Colours I saw: '+esc(rd.colours.slice(0,4).join(', '))+'</p>':'')});
 }else{s.ok(okR?'Read your idea (AI)':'AI is busy, so I used my templates for this part')}
 s=stat('Writing your names, prices and plan');var ok1=okR&&(RESUME&&B.s1?true:await aiS1(B,false));await sleep(200);s.ok(ok1?'Names, prices and plan written by AI':'Used my templates for this part');
 prog(1);if(!RESUME)earlyProject();B.steps=[ok1?'Name, prices and plan written by AI. Working name: '+B.name:'Working name: '+B.name+' (template)'];
 if(B.name&&/^undefined$/i.test(String(B.name)))B.name='';if(ANS.name&&/^undefined$/i.test(String(ANS.name))){delete ANS.name;delete ANS.nameShown}
 if(!link){var nopts=((B.a1&&B.a1.name_options)||[]).map(clean).filter(function(x){return x&&x.length>1&&x.length<40&&!/^undefined$/i.test(x)});if(B.name&&nopts.indexOf(B.name)<0)nopts.unshift(B.name);nopts=nopts.slice(0,3);
  if(RESUME&&ANS.name){B.name=ANS.name;you(ANS.nameShown||ANS.name);pstep('Name picked by you: '+B.name)}
  else if(nopts.length>=2){FAST=false;var picked=await new Promise(function(res){noor('First, a name. I drafted a few from your idea - take one, or write your own:');chips(nopts.concat(['Type my own']),function(x){you(x);res(x)})});
   if(picked==='Type my own'){var nm2=await new Promise(function(res){card({t:'Your name for it',m:'Type the name you want and tap the button. I rebuild everything with it.',h:'<input id="nzobnm2" placeholder="Type your name" style="width:100%;margin-top:8px;border:1px solid #d9cdee;border-radius:12px;padding:9px 12px;font:inherit">',b:[['Use this name',function(){var v=document.getElementById('nzobnm2').value.trim();if(v.length>1){you(v);res(v)}}]]})});
    B.name=cap(nm2);ANS.nameShown=nm2}else{B.name=picked;ANS.nameShown=picked}
   ANS.name=B.name;if(okR)await aiS1(B,B.name);pstep('Name picked by you: '+B.name);ckp()}else if(!B.name){FAST=false;var nm3=await new Promise(function(res){noor('First, a name. What should I call your business? Type it and tap the button.');card({t:'Your name for it',m:'Type the name you want and tap the button. I build everything with it.',h:'<input id="nzobnm3" placeholder="Type your name" style="width:100%;margin-top:8px;border:1px solid #d9cdee;border-radius:12px;padding:9px 12px;font:inherit">',b:[['Use this name',function(){var v=document.getElementById('nzobnm3').value.trim();if(v.length>1){you(v);res(v)}}]]})});B.name=cap(nm3);ANS.nameShown=nm3;ANS.name=B.name;if(okR)await aiS1(B,B.name);pstep('Name typed by you: '+B.name);ckp()}}
 var energy;
 if(RESUME&&ANS.energy){energy=ANS.energy;you(energy)}else{FAST=false;energy=await new Promise(function(res){noor('And the feel of your brand?');chips(['Bold and confident','Calm and premium','Warm and friendly','Fun and colourful','Classic and trusted'],function(x){you(x);res(x)})})}
 B.energy=energy;ANS.energy=energy;pstep('Brand energy picked by you: '+energy);ckp();
 var aud;
 if(RESUME&&ANS.aud){aud=ANS.aud;you(aud)}else{FAST=false;aud=await new Promise(function(res){noor('Who do you want as your first customers? One clear group makes the first sales easiest.');chips(['Parents and families','Local shoppers','Online shoppers','Busy professionals','Local shops','Other businesses'],function(x){you(x);res(x)})})}
 B.aud=aud;ANS.aud=aud;B.btype=/shops|businesses|founders|offices/i.test(aud)?'b2b':'b2c';if(!B.rd||!B.rd.audience)B.who=aud;pstep('First customers picked by you: '+aud);ckp();
 noor('Lovely. Give me one moment - watch everything come together for '+esc(B.name)+'.');bsqStart();
 s=stat('Picking premium photos from the Noorizq library');
 var qw=(B.idea.replace(/[^A-Za-z ]/g,' ').split(/\s+/).filter(function(x){return x.length>2&&!/^(sell|selling|open|opening|start|starting|make|making|build|run|running|launch|the|and|for|with|from|want|business|online|halal|new|small|home|shop|store)$/i.test(x)}).slice(0,3).join(' '))||B.c.word;
 B.pims=(await libPick(B.idea))||(await libPick([B.idea,B.tag,B.who,B.aud].join(' ')));
 if(B.pims){B.psrc='Premium photos from the Noorizq curated library (people-free, on-brand)';s.ok('Picked '+B.pims.length+' premium photos from the library')}
 else{B.pims=[mkBrand(B,0),mkBrand(B,1),mkBrand(B,2)];B.psrc='Premium branded artwork - no library photo matched this idea';s.ok('No library photo matched, so I made premium branded artwork')}
 pstep(B.psrc);
 s=stat('Writing your posts, ad and research');var ok2=ok1&&(RESUME&&B.s2?true:await aiS2(B));await sleep(200);ckp();s.ok(ok2?'Posts, ad and research written by AI':'Used templates for posts, ad and research');
 pstep(ok2?'Posts, ad and research written by AI':'Posts, ad and research from templates');
 var AIT=ok2?'AI-written':(ok1?'Part AI':'Template');state.ai=[okR,ok1,ok2];
 var lc=null;
 if(link){s=stat('Keeping your logo from your website');try{var host=new URL(lurl).hostname;var fi=await imgU('https://images.weserv.nl/?url='+encodeURIComponent(host+'/favicon.ico')+'&w=400&h=400&fit=contain&bg=fff');if(fi&&fi.width>16){lc=cv(1200,1200);var g2=lc.getContext('2d');g2.fillStyle='#fff';g2.fillRect(0,0,1200,1200);var s0=Math.min(900/fi.width,900/fi.height),dw=fi.width*s0,dh=fi.height*s0;g2.drawImage(fi,(1200-dw)/2,(1200-dh)/2,dw,dh)}}catch(e){}
  if(lc){s.ok('Kept your logo from your website');B.logoStyle=-1;pstep('Logo kept from your website')}else s.ok('Could not read your logo, so I designed template styles')}
 if(!lc){var chosen;
  if(RESUME&&ANS.logo!=null){chosen=ANS.logo;prog(2)}
  else{s=stat('Designing 3 logo directions');var picks=[];for(var li=0;li<3;li++){var pc0=await mkMock(B,li);var t5=cv(225,300);t5.getContext('2d').drawImage(pc0,0,0,225,300);picks.push(t5)}await sleep(300);s.ok('3 logo directions ready');prog(2);
   FAST=false;chosen=await new Promise(function(res){var dn=false;function fin(i){if(dn)return;dn=1;res(i)}
    var pk=card({t:'Pick your logo',tag:'3 design directions',m:'Monogram, wordmark or emblem - each shown in real use. Tap the one you like. Nothing moves on until you pick.',h:'<div class="lg5"></div>',b:[['Surprise me',function(){fin(Math.floor(Math.random()*3))},1]]});
    var lg=pk.querySelector('.lg5');picks.forEach(function(t5,i){var b=el('button',{class:'lgb',title:'Style '+(i+1)});b.appendChild(t5);b.onclick=function(){[].forEach.call(lg.children,function(x){x.classList.remove('on')});b.classList.add('on');fin(i)};lg.appendChild(b)})});
   ANS.logo=chosen;ckp()}
  B.logoStyle=chosen;pstep('Logo: '+LDIR[chosen]+' direction, picked by you');
  s=stat('Finishing your logo');lc=await mkLogo(B,chosen);await sleep(300);s.ok('Logo ready')}
 else prog(2);
 addF(slug()+'-logo.png',await toBlob(lc));var lth=cv(600,600);lth.getContext('2d').drawImage(lc,0,0,600,600);B.logoData=(function(){var q=cv(160,160);q.getContext('2d').drawImage(lc,0,0,160,160);return q.toDataURL('image/png')})();
 card({t:'Logo',tag:B.logoStyle<0?'From your website':'Template design',m:B.logoStyle<0?'PNG, 1200 x 1200. Kept from your website.':'PNG, 1200 x 1200. '+LDIR[B.logoStyle]+' direction. Free template design, not an AI image.',th:lth,b:[['Download PNG',async function(){dl(await toBlob(lc),slug()+'-logo.png')}],['Open',async function(){open(await toBlob(lc))},1]].concat(B.logoStyle<0?[]:[['Download SVG',function(){dl(new Blob([mkLogoSvg(B,B.logoStyle)],{type:'image/svg+xml'}),slug()+'-logo.svg')}]])});await sleep(400);
 if(B.logoStyle>=0){try{addF(slug()+'-logo.svg',new Blob([mkLogoSvg(B,B.logoStyle)],{type:'image/svg+xml'}));var bs=await mkBrandSheet(B,B.logoStyle,lc);addF(slug()+'-brand-sheet.png',await toBlob(bs));var bth=cv(420,525);bth.getContext('2d').drawImage(bs,0,0,420,525);card({t:'Brand sheet',tag:'Template design',m:'PNG, one page: logo, colours, fonts and simple rules. Free template, not an AI image.',th:bth,b:[['Download PNG',async function(){dl(await toBlob(bs),slug()+'-brand-sheet.png')}],['Open',async function(){open(await toBlob(bs))},1]]});await sleep(300)}catch(e){}}
 try{var others=((B.a1&&B.a1.name_options)||[]).map(clean).filter(function(x){return x&&x.length>1&&x!==B.name});if(B.rd&&B.rd.company&&clean(B.rd.company)!==B.name)others.push(clean(B.rd.company));function fx(t){if(!t)return t;var s2=String(t);others.forEach(function(o){s2=s2.split(o).join(B.name)});return s2}
  B.tag=fx(B.tag);B.pitch=fx(B.pitch);B.adH=fx(B.adH);B.adT=fx(B.adT);if(B.posts)B.posts=B.posts.map(function(p){return{h:fx(p.h),cap:fx(p.cap)}});if(B.plan)B.plan=B.plan.map(function(p){return[fx(p[0]),(p[1]||[]).map(fx)]});if(B.research)B.research=B.research.map(function(p){return[fx(p[0]),(p[1]||[]).map(fx)]})}catch(e){}

 s=stat('Writing your price list');await sleep(600);s.ok('Price list ready');prog(3);pstep('Price list: '+B.items.length+' items (AI estimate)');
 async function ndoc(kind){var r=await nzDoc.make(kind,B,lc);var th=cv(420,594);th.getContext('2d').drawImage(r.cover,0,0,420,594);return{blob:r.blob,th:th,n:r.n}}
 function dcard(t,tag,m,fn,d){card({t:t,tag:tag,m:m+' PDF, '+d.n+' pages.',th:d.th,b:[['Download PDF',function(){dl(d.blob,slug()+'-'+fn+'.pdf')}],['Open',function(){open(d.blob)},1]]})}
 var dP=await ndoc('prices');var pl=dP.blob;addF(slug()+'-price-list.pdf',pl);dcard('Price list','AI estimate','Clear prices, terms and a margin check. Check the prices before you share them.','price-list',dP);await sleep(400);
 s=stat('Building your website');await sleep(700);s.ok('Website preview ready');prog(4);pstep('Website preview built');
 var pim=B.pims[0];try{if(window.nzSiteHero){var hi=await imgU(nzSiteHero(B));if(hi&&hi.width>50)pim=hi}}catch(e){}B.__pim=pim;B.photoData=(function(){var c0=cv(1200,900);cover(c0.getContext('2d'),pim,0,0,1200,900);return c0.toDataURL('image/jpeg',.85)})();
 var wc=cv(900,520),wg=wc.getContext('2d');cover(wg,pim,0,0,900,520);wg.fillStyle='rgba(26,14,56,.6)';wg.fillRect(0,0,900,520);wg.fillStyle='#fff';wg.font='700 64px Georgia,serif';wg.textAlign='left';wrap(wg,B.name,50,240,800,72,2);wg.font='24px Arial';wg.fillStyle='#e8dcf8';wg.fillText(B.tag,50,360);wg.fillStyle='#d9b05a';wg.beginPath();wg.rect(50,390,230,52);wg.fill();wg.fillStyle='#1a0e38';wg.font='700 20px Arial';wg.fillText(B.cta,70,424);
 var sh=new Blob([site(B)],{type:'text/html'});
 addF(slug()+'-website.html',sh);card({t:'Website',tag:'PREVIEW',m:'One page. Opens in a new tab. Not published.',th:wc,b:[['Open preview',function(){open(sh)}],['Download HTML',function(){dl(sh,slug()+'-website.html')},1]]});await sleep(400);
 s=stat('Designing your Instagram and Facebook posts');var igArr=B.posts;var fbArr=(B.a2&&B.a2.posts_facebook&&B.a2.posts_facebook.length>=3)?B.a2.posts_facebook.slice(0,3).map(function(t){return{h:shortH(t),cap:clean(t)}}):igArr;
 var igC=[];for(var i2=0;i2<3;i2++)igC.push(await mkPost(B,B.pims[(i2+1)%B.pims.length],i2));
 var p0=B.posts;B.posts=fbArr;var fbC=[];for(var i3=0;i3<3;i3++)fbC.push(await mkPost(B,B.pims[(i3+2)%B.pims.length],i3));B.posts=p0;
 await sleep(300);s.ok('6 posts ready (3 Instagram, 3 Facebook)');prog(5);pstep('6 social posts written (3 Instagram, 3 Facebook)');
 for(var q=0;q<3;q++){addF(slug()+'-instagram-post-'+(q+1)+'.png',await toBlob(igC[q]));addF(slug()+'-facebook-post-'+(q+1)+'.png',await toBlob(fbC[q]))}
 function postH(arr,C){return arr.map(function(p,i){var th=cv(360,360);th.getContext('2d').drawImage(C[i],0,0,360,360);return '<div style="margin-top:12px"><img src="'+th.toDataURL('image/jpeg',.82)+'" style="width:100%;border-radius:14px;display:block"><p style="font-size:13px;margin:6px 0 0"><b>Post '+(i+1)+':</b> '+esc(p.cap)+'</p></div>'}).join('')}
 card({t:'Instagram posts (3)',tag:AIT,m:'PNG, 1080 x 1080 each. Nothing is posted.',h:postH(igArr,igC),b:[['Download all 3',async function(){for(var i=0;i<3;i++){dl(await toBlob(igC[i]),slug()+'-instagram-post-'+(i+1)+'.png');await sleep(400)}}]]});
 card({t:'Facebook posts (3)',tag:AIT,m:'PNG, 1080 x 1080 each. Nothing is posted.',h:postH(fbArr,fbC),b:[['Download all 3',async function(){for(var i=0;i<3;i++){dl(await toBlob(fbC[i]),slug()+'-facebook-post-'+(i+1)+'.png');await sleep(400)}}]]});await sleep(400);
 s=stat('Writing your business audit');await sleep(500);s.ok('Business audit ready');prog(6);pstep('Business audit written (AI estimate)');
 B.audit=[['Your idea in one line',[B.pitch||B.tag]],['Who pays first',[B.who+(B.btype==='b2b'?' (B2B)':' (B2C)')]],['Positioning',[B.name+': '+B.tag+' For '+B.who+'.']],['Biggest opportunity',[(B.a2&&B.a2.competitor_analysis)?clean(B.a2.competitor_analysis):B.c.gap]],['Quick wins this week',['Set up WhatsApp Business and one social page.','Share your launch offer with 10 people who fit your ideal client.','Post 3 times this week with the designs below.']]];
 var dA=await ndoc('audit');addF(slug()+'-business-audit.pdf',dA.blob);dcard('Business audit',AIT,'AI-written from your idea and answers. Check the facts yourself.','business-audit',dA);
 s=stat('Writing your ideal client profile');await sleep(500);s.ok('Ideal client profile ready');pstep('Ideal client profile written (AI estimate)');
 B.icp=[['Your ideal client',[(B.a2&&B.a2.audience_profile)?clean(B.a2.audience_profile):B.who]],['Their biggest pains',[(B.a2&&B.a2.competitor_analysis)?clean(B.a2.competitor_analysis):B.c.gap]],['What triggers them to buy',['A recommendation from someone they trust.','Seeing real photos and reviews.','A clear first offer at a fair price.']],['Objections to expect',['Is it worth it versus doing it themselves?','Can they trust a new business?','Will it fit their time and budget?']]];
 var dI=await ndoc('icp');addF(slug()+'-ideal-client.pdf',dI.blob);dcard('Your ideal client',AIT,'AI-written. Check it against people you know.','ideal-client',dI);await sleep(400);
 s=stat('Preparing your documents');await sleep(600);s.ok('Documents ready');pstep('Documents written (offer, client avatar, research, captions, packs)');
 var DK=[['offer','Offer','offer'],['captions','Captions pack','captions'],['adpack','Ad pack','ad-pack'],['social','Social launch pack','social-launch-pack'],['email','First email','first-email']];var DD=[];
 for(var di=0;di<DK.length;di++){var dd=await ndoc(DK[di][0]);DD.push(dd);addF(slug()+'-'+DK[di][2]+'.pdf',dd.blob)}
 DK.forEach(function(k,i){dcard(k[1],'AI-written','Branded with your logo. Edit the words so they sound like you.',k[2],DD[i])});await sleep(400);
 s=stat('Writing your 90-day plan');await sleep(600);s.ok('90-day plan ready');prog(7);pstep('90-day plan written');
 var dPl=await ndoc('plan');var pp=dPl.blob;addF(slug()+'-90-day-plan.pdf',pp);dcard('90-Day Plan',AIT,'Weekly steps, checklist and risks.','90-day-plan',dPl);await sleep(400);
 s=stat('Researching your market');await sleep(700);s.ok('Market research ready');pstep('Market research written (AI estimate)');
 var dR=await ndoc('research');var mr=dR.blob;addF(slug()+'-market-research.pdf',mr);dcard('Market Research','AI estimate','Made from your idea and general knowledge, not live data.','market-research',dR);await sleep(400);
 s=stat('Designing your Meta ad');var acv=await mkAd(B,B.pims[0]);await sleep(400);s.ok('Meta ad ready');prog(8);pstep('Meta ad designed (not published)');
 addF(slug()+'-meta-ad.png',await toBlob(acv));card({t:'Meta ad (Facebook and Instagram)',tag:'PREVIEW',m:'PNG, 1080 x 1080. Not published. No money is spent.',th:(function(){var c=cv(600,600);c.getContext('2d').drawImage(acv,0,0,600,600);return c})(),h:'<p style="font-size:13px;margin:8px 0 0"><b>Ad text:</b> '+esc(B.adT)+'</p>',b:[['Download PNG',async function(){dl(await toBlob(acv),slug()+'-meta-ad.png')}],['Open',async function(){open(await toBlob(acv))},1]]});await sleep(600);
 folderCard();await sleep(500);bsqDone();await sleep(800);bigReveal(function(){open(sh)});await sleep(700);
 var saved;try{var lv9=JSON.parse(L.getItem('nz_live')||'null');saved=(RESUME&&lv9&&!lv9.building&&String(lv9.rid)===String(B.rid))?true:makeProject(lc,pim)}catch(e){saved=makeProject(lc,pim)}
 if(saved){done0=true;ckp();try{if(window.nzSh){nzSh.setS(JSON.parse(L.getItem('nz_live')||'null'));nzSh.toProject();setTimeout(mount,200)}}catch(e){}
  noor('Saved to your workspace. Your project is in the sidebar, and your website preview and files are on the right. Everything is a preview - nothing switches on its own.')}
 noor('Your starter kit is ready. One last step: the <b>Touchless check</b>. You approve with a nod and skip with a shake of the head, no typing. The camera is off in this preview, so tap instead.');
 if(RESUME&&(ANS.goal!=null||FIN)){goal(ANS.goal!=null?ANS.goal:true)}else{FAST=false;card({t:'Touchless check',tag:'PREVIEW',m:'Camera is off. Tap to try it. Nothing is recorded.',b:[['Nod (approve)',function(){ANS.goal=true;ckp();goal(true)}],['Shake (not now)',function(){ANS.goal=false;ckp();goal(false)},1]]})}
 function goal(ok){noor((ok?'Approved. ':'OK, noted. ')+'Meet your <b>AI employee</b> - the same Noor you have been talking to. It works for '+esc(B.name)+' around the clock, and everything you just saw land was its first shift, not a demo reel.');
  card({t:'Meet your AI employee',tag:'PREVIEW',m:'What to send it: type like you would message a real employee - "write a post for Friday", "check my prices", "reply to a customer". Voice notes work too in the live version. Nothing is sent or posted without your yes.',b:[['What can you do?',function(){job('what can you do?')},1]]});
  setTimeout(plan90,700)}
 function plan90(){noor('Your <b>90-day plan</b> for '+esc(B.name)+' is ready (PDF above). Happy with it? Every morning I will ask before I do anything. In this preview nothing runs by itself.');
  if(RESUME&&(ANS.plan||FIN)){you(ANS.plan||'Start Day 1');if(/^Start/.test(ANS.plan||'Start'))day1();else{noor('Tell me what to change in the plan and I will redo that part.');fin()}return}
  FAST=false;chips(['Start Day 1','Change the plan'],function(x){you(x);ANS.plan=x;ckp();if(/^Start/.test(x))day1();else{noor('Tell me what to change in the plan and I will redo that part.');fin()}})}
 function day1(){var wk=(B.plan&&B.plan[0]&&B.plan[0][1]&&B.plan[0][1][0])?B.plan[0][1][0]:'Finish your logo, photos and price list.';
  state.goal='Start Day 1';
  if(RESUME&&(ANS.day1||FIN)){setTimeout(fin,500);return}
  noor('Here is your <b>Day 1 task</b> - and I have already done it for you:');
  card({t:'Day 1 task - done for you',tag:'PREVIEW',m:'Done by Noor, your AI employee. In the live version I check with you before anything goes out.',h:'<p style="font-size:14px;margin:8px 0 0">'+esc(wk)+'</p>',b:[['Great - what is next?',function(){ANS.day1='Done';ckp();fin()}],['Change it',function(){ANS.day1='Skip';ckp();noor('Tell me what to change and I will redo that part.');fin()},1]]})}
 function fin(){noor('You are all set. <b>Your next steps:</b><br>1. Download your files above - logo, price list, website, posts, documents.<br>2. Check the prices against your costs - they are AI estimates.<br>3. Post your first post this week - it is written and designed for you.<br><br>Your AI employee team: <b>Noor</b> (lead), <b>Mira</b> (writing), <b>Layla</b> (design), <b>Farah</b> (prices and money), <b>Sami</b> (customers). Want me to change anything? Type it below. Nothing is sent or posted without your yes.');job(state.opt||'say hello to my new customers',true);done=true;inp.parentNode.style.display='flex';inp.focus();FAST=false;ckp({fin:1});try{if(window.nzSh){nzSh.setS(JSON.parse(L.getItem('nz_live')||'null'));nzSh.toProject();setTimeout(mount,200)}}catch(e){}}
}

function crc(u){var t=crc.t;if(!t){t=crc.t=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}}var c=-1;for(var i=0;i<u.length;i++)c=t[(c^u[i])&255]^(c>>>8);return(c^-1)>>>0}
async function zip(files){var parts=[],cd=[],off=0;function u16(v){return[v&255,v>>8&255]}function u32(v){return[v&255,v>>8&255,v>>16&255,v>>24&255]}
 for(var i=0;i<files.length;i++){var nm=new TextEncoder().encode(files[i][0]),d=new Uint8Array(await files[i][1].arrayBuffer()),cr=crc(d);
  var h=new Uint8Array([0x50,0x4b,3,4].concat(u16(20),u16(0x800),u16(0),u16(0),u16(0x21),u32(cr),u32(d.length),u32(d.length),u16(nm.length),u16(0)));parts.push(h,nm,d);
  cd.push(new Uint8Array([0x50,0x4b,1,2].concat(u16(20),u16(20),u16(0x800),u16(0),u16(0),u16(0x21),u32(cr),u32(d.length),u32(d.length),u16(nm.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(off))),nm);off+=h.length+nm.length+d.length}
 var cl=0;cd.forEach(function(x){cl+=x.length});var e=new Uint8Array([0x50,0x4b,5,6].concat(u16(0),u16(0),u16(files.length),u16(files.length),u32(cl),u32(off),u16(0)));return new Blob(parts.concat(cd,[e]),{type:'application/zip'})}
function kb(b){return b.size>1048576?(b.size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b.size/1024))+' KB'}
function makeProject(lc,pim){try{var rd=B.rd||{};var sm=cv(600,600);sm.getContext('2d').drawImage(lc,0,0,600,600);var logo=sm.toDataURL('image/png');
 var a1=B.a1||{idea_pitch:B.pitch||B.tag,name_options:[B.name],tagline:B.tag,products:(B.items||[]).map(function(i){return{name:i[0],description:'',price:i[1]?'\u00a3'+i[1]:'Free'}}),plan_summary:'',plan_phases:(B.plan||[]).map(function(p){return{title:p[0],detail:[].concat(p[1]||[]).join(' ')}})};
 var caps=(B.posts||[]).map(function(p){return p.cap||p.h});var a2=B.a2||{posts_instagram:caps,posts_facebook:caps,email:{subject:'Hello from '+B.name,body:''},weekly_plan:[],ad:{headline:B.adH,body:B.adT,cta:B.cta},competitor_analysis:(B.research&&B.research[0]&&[].concat(B.research[0][1]||[]).join(' '))||'',audience_profile:B.who||''};
 var rdd={company:B.name,offer:rd.offer||B.pitch||B.tag||'',audience:B.who||rd.audience||'',tone:rd.tone||'',reflection:rd.reflection||'',colours:rd.colours||[],facts:rd.facts||[]};
 var lg2=(B.steps||[]).slice().reverse().map(function(x){return{who:'Noor',t:'now',x:x}});if(!lg2.length)lg2=[{who:'Noor',t:'now',x:'Starter kit built in onboarding.'}];
 var S={idea:B.idea,at:Date.now(),log:lg2,fl:{},step:'',read:rdd,a1:a1,a2:a2,logos:[logo],sel:0,lv:false,lk:false,fromOnb:1};
 var ph=null;try{if(pim){var pc=cv(1200,900);cover(pc.getContext('2d'),pim,0,0,1200,900);ph=pc.toDataURL('image/jpeg',.8)}}catch(e){}
 if(ph)S.photo=ph;else S.fl.photo=1;
 var prev=null;try{prev=JSON.parse(L.getItem('nz_live')||'null')}catch(e){}
 if(!B.rid)B.rid=Date.now();S.rid=B.rid;
 if(prev&&String(prev.rid)===String(B.rid)&&prev.at){S.at=prev.at}else if(prev&&prev.at&&prev.read&&!prev.building&&String(prev.rid)!==String(B.rid)){nzArch(prev)}
 L.setItem('nz_live',JSON.stringify(S));
 var C=[];try{C=JSON.parse(L.getItem('nz_chats')||'[]')||[]}catch(e){}C=C.filter(function(c){return c.rid!==B.rid});var msg='Your starter kit for '+String(B.name).replace(/["\\\n]/g,' ')+' is ready: name, prices, a logo you picked, a website preview, 3 posts, a 90-day plan, market research and a Meta ad, all built from your idea. Open Projects to see everything. Everything is a preview - nothing is sent, published or charged.';C.push({t:String(B.idea).slice(0,40),fromOnb:1,rid:B.rid,m:[['u',B.idea],['n','root = Stack([t1])\nt1 = Text("'+msg+'")',0,'ui']]});L.setItem('nz_chats',JSON.stringify(C));return true}catch(e){return false}}
function folderCard(){folderUpd(1);if(fcard&&fcard.parentNode)fcard.parentNode.appendChild(fcard);scr()}
function who(t){return /price|cost|invoice|money|zakat|budget/i.test(t)?['Farah','prices and numbers']:/logo|design|photo|poster|image|ad\b/i.test(t)?['Layla','the design']:/post|write|caption|email|message|reply|offer|review/i.test(t)?['Mira','the writing']:/customer|order|lead|follow|booking|sale/i.test(t)?['Sami','the customers']:['Noor','the plan']}
function job(t,first){var w=who(t);noor('<b>'+w[0]+'</b> is on it: '+esc(t)+'.');var s=stat(w[0]+' is working on '+w[1]);setTimeout(function(){s.ok(w[0]+' has a draft ready');card({t:'Draft from '+w[0],tag:'PREVIEW',m:'Ready for your yes. Nothing was sent, posted or paid.',h:'<p style="font-size:13px;margin:8px 0 0">Job: '+esc(t)+'. In this preview the draft is a placeholder, so the real text is not written yet.</p>',b:[['Approve (preview)',function(){noor('Approved. In the live version this is where it would go out. In this preview nothing is sent.')}],['Change it',function(){noor('Tell me what to change and I will redo it.')},1]]})},1400)}
function save(){try{L.setItem('nz_onb',JSON.stringify({name:B.name,at:Date.now(),goal:state.goal||'',folder:'Onboarding',assets:['Logo','Price list','Website','Social posts','90-Day Plan','Market Research','Meta ad']}))}catch(e){}}
function prog(n){if(!root)return;var p=root.querySelector('.pg');if(!p)return;var T=8;p.querySelector('i').style.width=Math.round(n/T*100)+'%';p.querySelector('.pgl span').textContent=n>=T?'Your kit is ready':'Step '+n+' of '+T;var c=root.querySelector('.bld');if(c)c.textContent=n>=T?'Ready':'Building \u00b7 '+n+' of '+T;var t=root.querySelector('.ttl');if(t&&B&&B.name&&n>=1)t.textContent=B.name;var hh=document.querySelector('#shp .shchh small');if(hh&&B&&B.name)hh.textContent=B.name;try{if(window.nzSh&&B&&B.name&&n>=1){var lv=JSON.parse(L.getItem('nz_live')||'null');if(lv&&lv.read&&lv.read.company!==B.name){lv.read.company=B.name;L.setItem('nz_live',JSON.stringify(lv));nzSh.setS(lv);nzSh.render();setTimeout(mount,150)}}}catch(e){}}
var __sbT=null;function sideEarly(){try{if(window.nzSh)return;var pl=document.getElementById('shpl');if(!pl||!B)return;var e=document.getElementById('nzearly');if(!e){if(!pl.querySelector('.shi[data-p]'))pl.innerHTML='';e=document.createElement('button');e.className='shi on';e.id='nzearly';e.innerHTML='<span>\u25C6</span><span class="nzn"></span>';e.onclick=function(){var o=document.getElementById('nzob');if(o)o.style.display=''};pl.insertBefore(e,pl.firstChild)}var f=e.querySelector('.nzn');var nn=B.name||'New project';if(f&&f.textContent!==nn)f.textContent=nn;if(window.nzChatSide)window.nzChatSide()}catch(e){}}
function nzArch(prev){try{var pa=[];try{pa=JSON.parse(L.getItem('nz_past')||'[]')||[]}catch(e){}if(!pa.some(function(x){return String(x.id)===String(prev.at)}))pa.push({id:prev.at,name:(prev.read&&prev.read.company)||'Earlier project',S:prev});L.setItem('nz_past',JSON.stringify(pa))}catch(e){}}
function earlyProject(){try{if(!B)return;var S=null;try{S=JSON.parse(L.getItem('nz_live')||'null')}catch(e){}if(!B.rid)B.rid=Date.now();if(S&&S.building&&String(S.rid)===String(B.rid))return;if(S&&S.at&&S.read&&!S.building&&String(S.rid)!==String(B.rid))nzArch(S);var rd=B.rd||{};var s0={idea:B.idea,rid:B.rid,at:Date.now(),log:[],fl:{a1:1,a2:1,logo:1,photo:1},step:'Noor is building your kit\u2026',read:{company:B.name,offer:rd.offer||B.pitch||B.tag||'',audience:B.who||rd.audience||'',tone:rd.tone||'',reflection:rd.reflection||'',colours:rd.colours||[],facts:rd.facts||[]},building:1,fromOnb:1};L.setItem('nz_live',JSON.stringify(s0));var C=[];try{C=JSON.parse(L.getItem('nz_chats')||'[]')||[]}catch(e){}C=C.filter(function(c){return c.rid!==B.rid});C.push({t:String(B.idea).slice(0,40),fromOnb:1,rid:B.rid,m:[['u',B.idea],['n','root = Stack([t1])\nt1 = Text("Noor is building your starter kit. It is in the project when it finishes. Everything is a preview.")',0,'ui']]});L.setItem('nz_chats',JSON.stringify(C));sideEarly();clearInterval(__sbT);__sbT=setInterval(sideEarly,1000);setTimeout(function(){clearInterval(__sbT)},240000)}catch(e){}}
function dock(){if(!root)return;var sb=document.getElementById('shs'),w=0;try{if(sb&&sb.offsetParent&&innerWidth>760){var r=sb.getBoundingClientRect();if(r.left<5&&r.width>120&&r.width<420)w=Math.round(r.right)}}catch(e){}root.style.left=w+'px'}
if(!window.__nzdk){window.__nzdk=setInterval(function(){try{if(root&&document.body.contains(root))dock()}catch(e){}},400)}
function mount(){if(!root||!window.nzSh)return;var ch=document.querySelector('#shp .shch');if(!ch)return;root.classList.add('wp');var cm=document.getElementById('shcm');if(cm)cm.style.display='none';if(root.parentNode!==ch)ch.appendChild(root);root.style.display=''}
function start(idea,ck){if(root)return;var st=el('style',{id:'nzobcss'},css);document.head.appendChild(st);
 root=el('div',{id:'nzob'},'<div class="bar"><div class="av" style="width:28px;height:28px;border-radius:50%;background:#2a1655;color:#d9b05a;display:grid;place-items:center;font-weight:700">N</div><b class="ttl">New project</b><span class="bld">Building \u00b7 0 of 8</span><span class="pv">PREVIEW: nothing is sent, published or charged</span><button id="nzobx">Hide</button></div><div class="sc"><div class="col"><div class="pg"><div class="pgb"><i></i></div><div class="pgl"><span>Starting</span><span>Everything is a preview</span></div></div></div></div><div class="in" style="display:none"><textarea placeholder="Give your team a job..."></textarea><button class="bt">Send</button></div>');
 document.body.appendChild(root);col=root.querySelector('.col');sc=root.querySelector('.sc');inp=root.querySelector('textarea');
 root.querySelector('#nzobx').onclick=function(){root.style.display='none';pill()};
 function pill(){if(document.getElementById('nzpill'))return;var p=el('div',{id:'nzpill'},'Noor is still building. Tap to come back');p.onclick=function(){mount();p.remove()};document.body.appendChild(p)}
 function send(){var v=inp.value.trim();if(!v)return;inp.value='';if(state&&state.wait){state.wait=0;root.querySelector('.in').style.display='none';setTimeout(function(){run(v,false)},400);return}you(v);setTimeout(function(){job(v)},500)}
 root.querySelector('.in .bt').onclick=send;inp.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}};
 setInterval(function(){try{if(root&&!document.body.contains(root))mount()}catch(e){}},900);
 setTimeout(mount,600);
 run(idea,ck)}
window.nzobStart=start;
setTimeout(function(){try{if(root)return;var ck=JSON.parse(L.getItem('nz_onbrun')||'null');var lv=JSON.parse(L.getItem('nz_live')||'null');if(ck&&ck.idea&&lv&&String(lv.rid)===String(ck.rid))start(ck.idea,ck)}catch(e){}},700);
function eligible(){var t=document.getElementById('typer');if(!t||!t.offsetWidth)return null;if(L.getItem('nz_live'))return null;var v=t.value.trim();return v.length>=3?v:null}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#sendb');if(!b)return;var v=eligible();if(!v)return;e.stopImmediatePropagation();e.preventDefault();var t=document.getElementById('typer');t.value='';start(v)},true);
document.addEventListener('keydown',function(e){if(e.key!=='Enter'||e.shiftKey||!e.target||e.target.id!=='typer')return;var v=eligible();if(!v)return;e.stopImmediatePropagation();e.preventDefault();e.target.value='';start(v)},true);
document.addEventListener('click',function(e){var o=document.getElementById('nzcn');if(!o||e.target!==o||!o.classList.contains('on')||e.clientX>260||e.__fw)return;var x=e.clientX,y=e.clientY;e.stopImmediatePropagation();e.preventDefault();o.classList.remove('on');setTimeout(function(){var t=document.elementFromPoint(x,y);if(t&&t!==o){var ev=new MouseEvent('click',{bubbles:true,clientX:x,clientY:y});ev.__fw=1;t.dispatchEvent(ev)}},60)},true);
setInterval(function(){try{var has=!!localStorage.getItem('nz_live');var bs=[].slice.call(document.querySelectorAll('button,a')).filter(function(x){return /^\s*(\u2190\s*)?Back to project\s*$/.test(x.textContent)});var seen=0;bs.forEach(function(x){if(x.getAttribute('data-nzh')){x.style.removeProperty('display');x.removeAttribute('data-nzh')}});bs.forEach(function(x){if(!x.offsetWidth)return;if(!has||seen>=1){x.style.setProperty('display','none','important');x.setAttribute('data-nzh','1')}else seen++})}catch(e){}},400);
setInterval(function(){try{var has=!!localStorage.getItem('nz_live');[].slice.call(document.querySelectorAll('#nzsb *,aside *,nav *,div,li,a,button')).forEach(function(x){if(x.children.length==0&&/^\s*Plan a month of posts\s*$/.test(x.textContent)&&x.closest&&!x.closest('#nzob')){var t=x.closest('li,a,button')||x;if(!has)t.style.setProperty('display','none','important');else t.style.removeProperty('display')}})}catch(e){}},700);
setInterval(function(){try{[].slice.call(document.querySelectorAll('div,span,small,p')).forEach(function(x){if(x.children.length==0&&/^\s*build\s+b\d+-\d+\s*$/i.test(x.textContent))x.style.setProperty('display','none','important')})}catch(e){}},900);
})();

;(function(){
function add(){try{var p=document.getElementById('nzp2');if(!p||!p.classList.contains('on'))return;var h=p.querySelector('h1');if(!h||h.textContent.trim()!=='Privacy and security'||p.querySelector('#nzexp'))return;var card=p.querySelector('.cardx');if(!card)return;
var r=document.createElement('div');r.className='rx';r.id='nzexp';r.innerHTML='<div><b>Export my projects</b><span>Downloads one file with your projects from this device. Nothing is sent anywhere.</span></div><button class="btn o" id="nzexb">Export</button>';card.appendChild(r);
r.querySelector('#nzexb').onclick=function(){var o={app:'Noorizq preview',exported:new Date().toISOString(),note:'Preview export. Saved on this device only.'};['nz_live','nz_past','nz_archive_v1','nz_onb','nz_chats'].forEach(function(k){var v=localStorage.getItem(k);if(v){try{o[k]=JSON.parse(v)}catch(e){o[k]=v}}});
var b=new Blob([JSON.stringify(o,null,2)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='noorizq-projects-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
var t=document.createElement('div');t.textContent='Saved a file to your downloads.';t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#1a0d3a;color:#fff;padding:10px 16px;border-radius:99px;font:480 14px Inter,system-ui,sans-serif';document.body.appendChild(t);setTimeout(function(){t.remove()},2500)}}catch(e){}}
setInterval(add,500)})();
;(function(){
function add2(){try{var p=document.getElementById('nzp2');if(!p||!p.classList.contains('on'))return;var h=p.querySelector('h1');if(!h||h.textContent.trim()!=='Privacy and security')return;var card=p.querySelector('.cardx');if(!card)return;
if(!card.querySelector('#nzimp')){var r2=document.createElement('div');r2.className='rx';r2.id='nzimp';r2.innerHTML='<div><b>Import my projects</b><span>Loads projects from a file you exported before. Replaces what is saved on this device.</span></div><button class="btn o" id="nzimb">Import</button>';card.appendChild(r2);
r2.querySelector('#nzimb').onclick=function(){var f=document.createElement('input');f.type='file';f.accept='application/json';f.onchange=function(){var file=f.files[0];if(!file)return;var rd=new FileReader();rd.onload=function(){try{var o=JSON.parse(rd.result);['nz_live','nz_past','nz_archive_v1','nz_onb','nz_chats'].forEach(function(k){if(o[k]!==undefined)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]))});location.reload()}catch(e){alert('That file could not be read. Nothing was changed.')}};rd.readAsText(file)};f.click()}}
if(!card.querySelector('#nzsto')){var r3=document.createElement('div');r3.className='rx';r3.id='nzsto';r3.innerHTML='<div><b>Storage on this device</b><span>Projects are saved only in this browser (about 5 MB, roughly 8-10 projects). Export regularly to keep a backup.</span></div>';card.appendChild(r3)}}catch(e){}}
setInterval(add2,500)})();
;(function(){if(window.__nzup)return;window.__nzup=1;function mk(){var b=document.createElement('button');b.id='nzup';b.type='button';b.textContent='\u2191 Top';b.onclick=function(){var s=sc2();if(s)s.scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(b);return b}
function sc2(){var a=document.querySelector('#shp .shch');if(a&&a.scrollHeight>a.clientHeight+4&&getComputedStyle(a).display!=='none')return a;var c=document.querySelector('#nzob .sc');return c&&c.scrollHeight>c.clientHeight+4?c:null}
setInterval(function(){var b=document.getElementById('nzup')||mk();var r=document.getElementById('nzob');var s=r&&r.offsetParent!==null||r&&getComputedStyle(r).display!=='none'?sc2():null;b.classList.toggle('on',!!(s&&s.scrollTop>260))},400)})();
