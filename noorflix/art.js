/* Noorflix drawn art. Every picture is drawn by code, no photos, no people. */
(function(){
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var P=[ // sky top, sky mid, sky low, glow, dark, ink
['#14083a','#4b2490','#f2a65a','#ffe2a8','#0d0522','#ffe9b8'],
['#06182f','#0f4c75','#3bb6c4','#d8fbff','#041320','#e3fbff'],
['#2a0a1e','#8a1f4a','#ff8a5c','#ffd9a0','#1a0614','#ffe5c8'],
['#0b1d14','#14513a','#8fc77a','#f4ffd0','#08150e','#efffd8'],
['#1b1030','#5b2f8f','#c58bf0','#fff0ff','#110a20','#fbeaff'],
['#2b1204','#9a4a12','#f5b441','#fff1b8','#1c0c03','#fff3d0'],
['#050816','#17224d','#3f5fb0','#cfe0ff','#030510','#e6eeff'],
['#2a0d0d','#7a1d1d','#e8734a','#ffe0b0','#1a0707','#ffe9d2'],
['#0a2430','#157a80','#e6c86e','#fffbe0','#06171e','#fffbe6'],
['#241034','#6d2a7a','#f08fa0','#ffe9ee','#170a22','#fff0f3'],
['#1c1a0a','#6b6420','#d9c95a','#fffbc8','#121106','#fffad2'],
['#071a3a','#1d4fa0','#6ec1ff','#f0faff','#04102a','#f0f8ff']];
var KP=[ // kids: bright
['#7fd6ff','#b9ecff','#fff3b0','#ffffff','#3fa9e0','#17406b'],
['#ffd36e','#ffe9a8','#ffb4a2','#ffffff','#f08a3c','#5a2a10'],
['#a7f0c4','#d4ffe2','#fff2a8','#ffffff','#44b97a','#134a2d'],
['#c9b6ff','#e5dbff','#ffd1e8','#ffffff','#8a63e8','#2e1a66'],
['#ffb3c7','#ffd9e4','#fff0c2','#ffffff','#ee6c93','#6a1432']];
function lerp(a,b,t){return a+(b-a)*t}
function defs(id,p,W,H,kids){
return '<defs><linearGradient id="s'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+p[0]+'"/><stop offset=".55" stop-color="'+p[1]+'"/><stop offset="1" stop-color="'+p[2]+'"/></linearGradient>'+
'<radialGradient id="g'+id+'"><stop offset="0" stop-color="'+p[3]+'" stop-opacity="1"/><stop offset=".35" stop-color="'+p[3]+'" stop-opacity=".45"/><stop offset="1" stop-color="'+p[3]+'" stop-opacity="0"/></radialGradient>'+
'<linearGradient id="f'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+p[4]+'" stop-opacity="0"/><stop offset="1" stop-color="'+p[4]+'" stop-opacity=".85"/></linearGradient></defs>'}
function ridge(r,W,y0,amp,col,op,seedf,freq){var d='M0 '+H_;var n=24;d='M0 '+(y0+amp*2);for(var i=0;i<=n;i++){var x=W*i/n;var y=y0+Math.sin(i*freq+seedf)*amp+Math.sin(i*freq*2.3+seedf*1.7)*amp*.45;d+=' L'+x.toFixed(1)+' '+y.toFixed(1)}d+=' L'+W+' '+H_+' L0 '+H_+'Z';return '<path d="'+d+'" fill="'+col+'" opacity="'+op+'"/>'}
var H_=400;
function stars(r,W,H,n,maxY){var s='';for(var i=0;i<n;i++){var x=r()*W,y=r()*H*maxY,z=r()*1.4+.3;s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+z.toFixed(2)+'" fill="#fff" opacity="'+(r()*.6+.3).toFixed(2)+'"/>'}return s}
function moon(W,H,cx,cy,rad,p,id){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+rad*3.2+'" fill="url(#g'+id+')"/><circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'" fill="'+p[3]+'"/>'}
function crescent(cx,cy,rad,col){return '<path d="M'+cx+' '+(cy-rad)+' A'+rad+' '+rad+' 0 1 0 '+cx+' '+(cy+rad)+' A'+(rad*.78)+' '+(rad*.78)+' 0 1 1 '+cx+' '+(cy-rad)+'Z" fill="'+col+'"/>'}
function dome(cx,base,w,h,col){var d='M'+(cx-w/2)+' '+base+' C'+(cx-w/2)+' '+(base-h*.9)+' '+(cx-w*.1)+' '+(base-h*.95)+' '+cx+' '+(base-h)+' C'+(cx+w*.1)+' '+(base-h*.95)+' '+(cx+w/2)+' '+(base-h*.9)+' '+(cx+w/2)+' '+base+'Z';return '<path d="'+d+'" fill="'+col+'"/><rect x="'+(cx-w*.56)+'" y="'+base+'" width="'+(w*1.12)+'" height="'+(h*.07)+'" fill="'+col+'"/>'}
function minaret(x,base,w,h,col){return '<rect x="'+(x-w/2)+'" y="'+(base-h)+'" width="'+w+'" height="'+h+'" fill="'+col+'"/><rect x="'+(x-w*.8)+'" y="'+(base-h*.8)+'" width="'+w*1.6+'" height="'+w*.35+'" fill="'+col+'"/><path d="M'+(x-w*.7)+' '+(base-h)+' L'+x+' '+(base-h-w*2.4)+' L'+(x+w*.7)+' '+(base-h)+'Z" fill="'+col+'"/>'}
function lantern(x,y,sz,p,glow){var h=sz*1.6;return '<line x1="'+x+'" y1="0" x2="'+x+'" y2="'+y+'" stroke="'+p[3]+'" stroke-opacity=".5" stroke-width="1"/><circle cx="'+x+'" cy="'+(y+h/2)+'" r="'+sz*2.4+'" fill="url(#g'+glow+')"/><path d="M'+(x-sz*.5)+' '+y+' h'+sz+' l'+sz*.35+' '+sz*.4+' h'+(-sz*1.7)+'Z" fill="'+p[4]+'"/><path d="M'+(x-sz*.65)+' '+(y+sz*.4)+' L'+(x+sz*.65)+' '+(y+sz*.4)+' L'+(x+sz*.45)+' '+(y+h)+' L'+(x-sz*.45)+' '+(y+h)+'Z" fill="'+p[3]+'" opacity=".95"/><path d="M'+(x-sz*.45)+' '+(y+h)+' h'+sz*.9+' l'+sz*.12+' '+sz*.25+' h'+(-sz*1.14)+'Z" fill="'+p[4]+'"/>'}
var S={};
S.dunes=function(r,W,H,p,id){var y=H*.55;var o=moon(W,H,W*lerp(.3,.7,r()),H*.28,Math.min(W,H)*.1,p,id)+stars(r,W,H,40,.4);
o+=ridge(r,W,y,H*.04,p[2],.55,r()*6,.5)+ridge(r,W,H*.66,H*.05,p[1],.8,r()*6,.42)+ridge(r,W,H*.78,H*.05,p[4],.92,r()*6,.36);return o};
S.city=function(r,W,H,p,id){var o=moon(W,H,W*lerp(.2,.8,r()),H*.22,Math.min(W,H)*.08,p,id)+stars(r,W,H,30,.35);var x=0;var base=H*.92;
for(var L=0;L<2;L++){x=-10;while(x<W){var w=lerp(W*.05,W*.11,r()),h=lerp(H*.14,H*(L?.34:.5),r());o+='<rect x="'+x.toFixed(1)+'" y="'+(base-h).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+(L?p[1]:p[4])+'" opacity="'+(L?.55:1)+'"/>';
if(!L){for(var k=0;k<w*h/300;k++){var wx=x+3+r()*(w-8),wy=base-h+4+r()*(h-8);if(r()>.55)o+='<rect x="'+wx.toFixed(1)+'" y="'+wy.toFixed(1)+'" width="3" height="4" fill="'+p[3]+'" opacity="'+(r()*.6+.3).toFixed(2)+'"/>'}}x+=w+r()*4}}
return o};
S.mosque=function(r,W,H,p,id){var cx=W*lerp(.4,.6,r()),b=H*.76;var o=moon(W,H,W*.72,H*.2,Math.min(W,H)*.07,p,id)+stars(r,W,H,50,.45);
o+=ridge(r,W,H*.7,H*.03,p[1],.7,r()*6,.5);o+=minaret(cx-W*.27,b,W*.028,H*.32,p[4])+minaret(cx+W*.27,b,W*.028,H*.32,p[4])+dome(cx,b,W*.3,H*.2,p[4])+dome(cx-W*.14,b,W*.13,H*.1,p[4])+dome(cx+W*.14,b,W*.13,H*.1,p[4]);
o+='<rect x="'+(cx-W*.2)+'" y="'+b+'" width="'+W*.4+'" height="'+H*.3+'" fill="'+p[4]+'"/>'+crescent(cx,b-H*.24,W*.02,p[3]);for(var i=0;i<7;i++)o+='<path d="M'+(cx-W*.18+i*W*.06)+' '+(b+H*.12)+' v-'+H*.04+' a'+W*.012+' '+W*.012+' 0 0 1 '+W*.024+' 0 v'+H*.04+'Z" fill="'+p[3]+'" opacity=".85"/>';return o};
S.lanterns=function(r,W,H,p,id){var o='';for(var i=0;i<26;i++){var x=r()*W,y=r()*H;o+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(r()*W*.05+6).toFixed(0)+'" fill="url(#g'+id+')" opacity="'+(r()*.5+.15).toFixed(2)+'"/>'}
var n=Math.max(3,Math.round(W/110));for(var j=0;j<n;j++){o+=lantern(W*(j+.5+(r()-.5)*.4)/n,H*lerp(.12,.4,r()),Math.min(W,H)*lerp(.05,.085,r()),p,id)}o+=ridge(r,W,H*.88,H*.02,p[4],1,r()*6,.6);return o};
S.mountains=function(r,W,H,p,id){var o=moon(W,H,W*lerp(.25,.75,r()),H*.3,Math.min(W,H)*.09,p,id)+stars(r,W,H,25,.3);o+=ridge(r,W,H*.5,H*.09,p[1],.6,r()*6,.55)+ridge(r,W,H*.6,H*.09,p[2],.55,r()*6,.5)+ridge(r,W,H*.7,H*.07,p[4],.85,r()*6,.45);
o+='<rect y="'+H*.82+'" width="'+W+'" height="'+H*.18+'" fill="'+p[1]+'" opacity=".8"/><ellipse cx="'+W*.5+'" cy="'+H*.86+'" rx="'+W*.2+'" ry="'+H*.015+'" fill="'+p[3]+'" opacity=".5"/>';return o};
S.sea=function(r,W,H,p,id){var y=H*.58;var o=moon(W,H,W*lerp(.3,.7,r()),y-H*.08,Math.min(W,H)*.11,p,id)+stars(r,W,H,25,.3);o+='<rect y="'+y+'" width="'+W+'" height="'+(H-y)+'" fill="'+p[1]+'"/>';
for(var i=0;i<14;i++){var yy=y+i*(H-y)/14;o+='<path d="M0 '+yy+' q'+W*.1+' '+(-4-i*.5)+' '+W*.2+' 0 t'+W*.2+' 0 t'+W*.2+' 0 t'+W*.2+' 0 t'+W*.2+' 0" fill="none" stroke="'+p[3]+'" stroke-opacity="'+(.5-i*.03)+'" stroke-width="'+(1+i*.12)+'"/>'}
var bx=W*lerp(.3,.65,r());o+='<path d="M'+bx+' '+(y-H*.2)+' L'+(bx+W*.12)+' '+(y-H*.03)+' L'+bx+' '+(y-H*.03)+'Z" fill="'+p[4]+'"/><path d="M'+(bx-W*.14)+' '+(y-H*.02)+' L'+(bx+W*.16)+' '+(y-H*.02)+' L'+(bx+W*.1)+' '+(y+H*.02)+' L'+(bx-W*.1)+' '+(y+H*.02)+'Z" fill="'+p[4]+'"/>';return o};
S.arch=function(r,W,H,p,id){var cx=W/2,aw=W*.55,top=H*.15,bot=H*.9;var o='<circle cx="'+cx+'" cy="'+H*.5+'" r="'+W*.7+'" fill="url(#g'+id+')" opacity=".7"/>';
o+='<rect width="'+W+'" height="'+H+'" fill="'+p[4]+'" opacity=".55"/>';
o+='<path d="M'+(cx-aw/2)+' '+bot+' V'+(top+aw*.5)+' Q'+(cx-aw/2)+' '+(top+aw*.1)+' '+cx+' '+top+' Q'+(cx+aw/2)+' '+(top+aw*.1)+' '+(cx+aw/2)+' '+(top+aw*.5)+' V'+bot+'Z" fill="url(#s'+id+')"/>';
o+='<path d="M'+(cx-aw/2)+' '+bot+' V'+(top+aw*.5)+' Q'+(cx-aw/2)+' '+(top+aw*.1)+' '+cx+' '+top+' Q'+(cx+aw/2)+' '+(top+aw*.1)+' '+(cx+aw/2)+' '+(top+aw*.5)+' V'+bot+'" fill="none" stroke="'+p[3]+'" stroke-width="'+W*.012+'" opacity=".9"/>';
for(var i=0;i<5;i++)o+='<circle cx="'+(cx+(i-2)*aw*.18)+'" cy="'+(H*.62+Math.abs(i-2)*H*.03)+'" r="'+W*.012+'" fill="'+p[3]+'" opacity=".8"/>';
o+='<rect y="'+bot+'" width="'+W+'" height="'+(H-bot)+'" fill="'+p[4]+'"/><rect x="'+(cx-W*.14)+'" y="'+H*.58+'" width="'+W*.28+'" height="'+H*.32+'" fill="'+p[4]+'" opacity=".6"/>';return o+stars(r,W,H,12,.3)};
S.kitchen=function(r,W,H,p,id){var o='<rect width="'+W+'" height="'+H+'" fill="'+p[4]+'" opacity=".4"/>';for(var i=0;i<7;i++){var x=W*lerp(.2,.8,r()),y=H*lerp(.15,.55,r());o+='<path d="M'+x+' '+(y+H*.25)+' q'+W*.08+' '+(-H*.07)+' 0 '+(-H*.12)+' q'+(-W*.08)+' '+(-H*.06)+' 0 '+(-H*.12)+'" fill="none" stroke="'+p[3]+'" stroke-opacity=".45" stroke-width="'+W*.022+'" stroke-linecap="round"/>'}
o+='<circle cx="'+W/2+'" cy="'+H*.75+'" r="'+W*.5+'" fill="url(#g'+id+')" opacity=".5"/><ellipse cx="'+W/2+'" cy="'+H*.74+'" rx="'+W*.3+'" ry="'+H*.028+'" fill="'+p[4]+'"/><path d="M'+(W*.2)+' '+H*.74+' Q'+(W*.2)+' '+H*.93+' '+W/2+' '+H*.93+' Q'+(W*.8)+' '+H*.93+' '+(W*.8)+' '+H*.74+'Z" fill="'+p[4]+'"/><rect x="'+W*.16+'" y="'+H*.76+'" width="'+W*.05+'" height="'+H*.03+'" rx="3" fill="'+p[4]+'"/><rect x="'+W*.79+'" y="'+H*.76+'" width="'+W*.05+'" height="'+H*.03+'" rx="3" fill="'+p[4]+'"/>';
for(var j=0;j<4;j++)o+=lantern(W*(.15+j*.23),H*lerp(.05,.12,r()),Math.min(W,H)*.045,p,id);return o};
S.road=function(r,W,H,p,id){var hy=H*.55;var o=moon(W,H,W*.5,hy-H*.05,Math.min(W,H)*.13,p,id)+stars(r,W,H,30,.3);o+=ridge(r,W,hy,H*.02,p[4],.8,r()*6,.7);o+='<rect y="'+hy+'" width="'+W+'" height="'+(H-hy)+'" fill="'+p[4]+'"/>';
o+='<path d="M'+W*.47+' '+hy+' L'+W*.53+' '+hy+' L'+W*.95+' '+H+' L'+W*.05+' '+H+'Z" fill="'+p[1]+'" opacity=".9"/>';for(var i=0;i<7;i++){var t=i/7,y1=lerp(hy,H,t*t),y2=lerp(hy,H,(t+.07)*(t+.07)),w=lerp(.4,5,t*t);o+='<path d="M'+(W/2-w)+' '+y1+' L'+(W/2+w)+' '+y1+' L'+(W/2+w*1.3)+' '+y2+' L'+(W/2-w*1.3)+' '+y2+'Z" fill="'+p[3]+'" opacity=".8"/>'}return o};
S.garden=function(r,W,H,p,id){var o=moon(W,H,W*lerp(.3,.7,r()),H*.2,Math.min(W,H)*.08,p,id);o+=ridge(r,W,H*.6,H*.04,p[1],.7,r()*6,.5)+ridge(r,W,H*.72,H*.04,p[4],.9,r()*6,.4);for(var i=0;i<6;i++){var x=W*(.08+i*.17+(r()-.5)*.05),b=H*lerp(.8,.9,r()),s=Math.min(W,H)*lerp(.07,.12,r());o+='<rect x="'+(x-s*.07)+'" y="'+(b-s*1.1)+'" width="'+s*.14+'" height="'+s*1.1+'" fill="'+p[4]+'"/><ellipse cx="'+x+'" cy="'+(b-s*1.3)+'" rx="'+s*.8+'" ry="'+s*.55+'" fill="'+p[4]+'"/><ellipse cx="'+(x-s*.2)+'" cy="'+(b-s*1.45)+'" rx="'+s*.5+'" ry="'+s*.35+'" fill="'+p[1]+'" opacity=".5"/>'}o+='<rect y="'+H*.9+'" width="'+W+'" height="'+H*.1+'" fill="'+p[4]+'"/>';return o};
S.shop=function(r,W,H,p,id){var o=stars(r,W,H,20,.25);var sx=W*.12,sw=W*.76,sy=H*.4,sh=H*.5;o+='<rect width="'+W+'" height="'+H+'" fill="'+p[4]+'" opacity=".5"/><circle cx="'+W/2+'" cy="'+(sy+sh*.5)+'" r="'+W*.55+'" fill="url(#g'+id+')" opacity=".6"/>';
o+='<rect x="'+sx+'" y="'+sy+'" width="'+sw+'" height="'+sh+'" fill="'+p[4]+'"/><rect x="'+(sx+sw*.07)+'" y="'+(sy+sh*.22)+'" width="'+sw*.5+'" height="'+sh*.6+'" fill="'+p[3]+'" opacity=".9"/><rect x="'+(sx+sw*.64)+'" y="'+(sy+sh*.3)+'" width="'+sw*.28+'" height="'+sh*.7+'" fill="'+p[2]+'" opacity=".5"/>';
for(var i=0;i<8;i++){o+='<path d="M'+(sx+i*sw/8)+' '+sy+' h'+sw/8+' l'+(-sw*.01)+' '+sh*.14+' h'+(-sw/8+sw*.02)+'Z" fill="'+(i%2?p[2]:p[3])+'"/>'}o+='<rect x="'+(sx+sw*.2)+'" y="'+(sy-H*.1)+'" width="'+sw*.6+'" height="'+H*.075+'" rx="4" fill="'+p[3]+'" opacity=".95"/>';for(var k=0;k<5;k++)o+='<rect x="'+(sx+sw*(.1+k*.1))+'" y="'+(sy+sh*.45)+'" width="'+sw*.06+'" height="'+sh*.1+'" fill="'+p[4]+'" opacity=".5"/>';return o};
S.rain=function(r,W,H,p,id){var o=S.city(r,W,H,p,id);for(var i=0;i<90;i++){var x=r()*W,y=r()*H;o+='<line x1="'+x.toFixed(0)+'" y1="'+y.toFixed(0)+'" x2="'+(x-6).toFixed(0)+'" y2="'+(y+22).toFixed(0)+'" stroke="'+p[3]+'" stroke-opacity="'+(r()*.35+.1).toFixed(2)+'" stroke-width="1"/>'}return o};
/* kids */
function blob(x,y,s,col,eye,r){var o='<ellipse cx="'+x+'" cy="'+(y+s*.98)+'" rx="'+s*.7+'" ry="'+s*.1+'" fill="#000" opacity=".12"/><path d="M'+(x-s*.62)+' '+(y+s)+' Q'+(x-s*.7)+' '+(y-s*.4)+' '+x+' '+(y-s*.5)+' Q'+(x+s*.7)+' '+(y-s*.4)+' '+(x+s*.62)+' '+(y+s)+'Z" fill="'+col+'"/>';
o+='<circle cx="'+(x-s*.2)+'" cy="'+(y+s*.05)+'" r="'+s*.15+'" fill="#fff"/><circle cx="'+(x+s*.2)+'" cy="'+(y+s*.05)+'" r="'+s*.15+'" fill="#fff"/><circle cx="'+(x-s*.17)+'" cy="'+(y+s*.07)+'" r="'+s*.07+'" fill="'+eye+'"/><circle cx="'+(x+s*.23)+'" cy="'+(y+s*.07)+'" r="'+s*.07+'" fill="'+eye+'"/><path d="M'+(x-s*.14)+' '+(y+s*.32)+' Q'+x+' '+(y+s*.48)+' '+(x+s*.14)+' '+(y+s*.32)+'" fill="none" stroke="'+eye+'" stroke-width="'+s*.045+'" stroke-linecap="round"/><ellipse cx="'+(x-s*.36)+'" cy="'+(y+s*.25)+'" rx="'+s*.07+'" ry="'+s*.045+'" fill="#ff7b9c" opacity=".55"/><ellipse cx="'+(x+s*.36)+'" cy="'+(y+s*.25)+'" rx="'+s*.07+'" ry="'+s*.045+'" fill="#ff7b9c" opacity=".55"/>';
return o}
function cloud(x,y,s){return '<g fill="#fff" opacity=".95"><ellipse cx="'+x+'" cy="'+y+'" rx="'+s+'" ry="'+s*.45+'"/><ellipse cx="'+(x-s*.5)+'" cy="'+(y+s*.1)+'" rx="'+s*.55+'" ry="'+s*.35+'"/><ellipse cx="'+(x+s*.55)+'" cy="'+(y+s*.1)+'" rx="'+s*.6+'" ry="'+s*.35+'"/></g>'}
function kstars(r,W,H,n,col){var s='';for(var i=0;i<n;i++){var x=r()*W,y=r()*H*.6,z=Math.min(W,H)*(.012+r()*.02);s+='<path d="M'+x+' '+(y-z)+' L'+(x+z*.3)+' '+(y-z*.3)+' L'+(x+z)+' '+y+' L'+(x+z*.3)+' '+(y+z*.3)+' L'+x+' '+(y+z)+' L'+(x-z*.3)+' '+(y+z*.3)+' L'+(x-z)+' '+y+' L'+(x-z*.3)+' '+(y-z*.3)+'Z" fill="'+col+'" opacity=".9"/>'}return s}
var BC=['#ff8fab','#ffd166','#7bdff2','#b8f2a0','#c9a7ff','#ffa26b'];
S.khills=function(r,W,H,p,id){var o='<circle cx="'+W*.78+'" cy="'+H*.2+'" r="'+Math.min(W,H)*.1+'" fill="#ffe27a"/>'+cloud(W*.25,H*.18,W*.12)+cloud(W*.62,H*.3,W*.09);
o+=ridge(r,W,H*.62,H*.05,p[4],.55,r()*6,.5)+ridge(r,W,H*.74,H*.04,p[4],1,r()*6,.4);var n=3;for(var i=0;i<n;i++)o+=blob(W*(.22+i*.28),H*(.66+(i%2)*.04),Math.min(W,H)*(.11+r()*.03),BC[(i*2+Math.floor(r()*3))%6],p[5],r);return o};
S.kspace=function(r,W,H,p,id){var o=kstars(r,W,H,14,'#fff');var cx=W*.7,cy=H*.28,R=Math.min(W,H)*.14;o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#ffb86b"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="'+R*1.7+'" ry="'+R*.3+'" fill="none" stroke="#fff" stroke-width="'+R*.12+'" opacity=".8" transform="rotate(-18 '+cx+' '+cy+')"/>';
o+='<circle cx="'+W*.2+'" cy="'+H*.46+'" r="'+Math.min(W,H)*.07+'" fill="#7bdff2"/>';o+=ridge(r,W,H*.78,H*.03,p[4],1,r()*6,.6);o+=blob(W*.38,H*.7,Math.min(W,H)*.15,BC[3],p[5],r)+blob(W*.64,H*.76,Math.min(W,H)*.1,BC[0],p[5],r);return o};
S.kunder=function(r,W,H,p,id){var o='';for(var i=0;i<18;i++){o+='<circle cx="'+(r()*W).toFixed(0)+'" cy="'+(r()*H).toFixed(0)+'" r="'+(r()*W*.025+3).toFixed(0)+'" fill="#fff" opacity=".35"/>'}
o+='<path d="M0 '+H*.86+' Q'+W*.3+' '+H*.78+' '+W*.5+' '+H*.86+' T'+W+' '+H*.84+' V'+H+' H0Z" fill="'+p[4]+'" opacity=".9"/>';for(var j=0;j<3;j++){var x=W*(.25+j*.25),y=H*(.4+r()*.25),s=Math.min(W,H)*.11;o+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+s+'" ry="'+s*.62+'" fill="'+BC[(j*2)%6]+'"/><path d="M'+(x+s*.9)+' '+y+' l'+s*.6+' '+(-s*.4)+' v'+s*.8+'Z" fill="'+BC[(j*2)%6]+'"/><circle cx="'+(x-s*.4)+'" cy="'+(y-s*.1)+'" r="'+s*.18+'" fill="#fff"/><circle cx="'+(x-s*.42)+'" cy="'+(y-s*.08)+'" r="'+s*.08+'" fill="'+p[5]+'"/>'}return o};
S.kforest=function(r,W,H,p,id){var o=cloud(W*.3,H*.15,W*.1)+kstars(r,W,H,6,'#fff6c8');for(var i=0;i<7;i++){var x=W*(i/6),h=H*lerp(.35,.55,r());o+='<path d="M'+(x-W*.09)+' '+H*.8+' L'+x+' '+(H*.8-h)+' L'+(x+W*.09)+' '+H*.8+'Z" fill="'+p[4]+'" opacity="'+(.5+r()*.3).toFixed(2)+'"/>'}o+='<rect y="'+H*.78+'" width="'+W+'" height="'+H*.22+'" fill="'+p[4]+'"/>';o+=blob(W*.3,H*.62,Math.min(W,H)*.13,BC[1],p[5],r)+blob(W*.62,H*.66,Math.min(W,H)*.1,BC[2],p[5],r)+blob(W*.8,H*.7,Math.min(W,H)*.07,BC[4],p[5],r);return o};
var KS=['khills','kspace','kunder','kforest'];
window.NFArt={scenes:Object.keys(S),pal:P,kpal:KP,
svg:function(scene,pi,seed,W,H,kids,nf){var r=rng(seed*7919+13);var p=kids?KP[pi%KP.length]:P[pi%P.length];H_=H;var id=(seed+'_'+W+'_'+Math.floor(Math.random()*1e6)).replace(/\W/g,'');
var bg=kids?'<rect width="'+W+'" height="'+H+'" fill="url(#s'+id+')"/>':'<rect width="'+W+'" height="'+H+'" fill="url(#s'+id+')"/>';
var body=(S[scene]||S.dunes)(r,W,H,p,id);
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+defs(id,p,W,H,kids)+bg+body+((kids||nf)?'':'<rect width="'+W+'" height="'+H+'" fill="url(#f'+id+')"/>')+'</svg>'},
ink:function(pi,kids){return (kids?KP[pi%KP.length][5]:P[pi%P.length][5])}};
})();
