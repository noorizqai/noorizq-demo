(function(){try{var L=localStorage;if(L.getItem('nz_clean1'))return;
function J(k){try{return JSON.parse(L.getItem(k)||'null')}catch(e){return null}}
var re=/foot[\s\-_]*y[\s\-_]*barakah/gi,hit=0;
function logo(n){var t=String(n).replace(/[<>&"]/g,'');var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220"><rect width="640" height="220" rx="28" fill="#fbf4e6"/><circle cx="110" cy="110" r="52" fill="#1f5a45"/><path d="M110 74l9 27 28 1-22 17 8 28-23-16-23 16 8-28-22-17 28-1z" fill="#e8c46a"/><text x="190" y="104" font-family="Georgia,serif" font-size="44" font-weight="700" fill="#1f3d33">'+t.slice(0,18)+'</text><text x="190" y="148" font-family="Georgia,serif" font-size="26" fill="#8a6a2f">'+(t.length>18?t.slice(18,40):'Handmade sweets')+'</text></svg>';return 'data:image/svg+xml;utf8,'+encodeURIComponent(s)}
function walk(v,nm){if(typeof v==='string'){if(re.test(v)){hit=1;re.lastIndex=0;return v.replace(re,nm)}re.lastIndex=0;return v.replace(/footybarakah/gi,nm.replace(/\W/g,''))}
if(Array.isArray(v))return v.map(function(x){return walk(x,nm)});
if(v&&typeof v==='object'){var o={};Object.keys(v).forEach(function(k){o[k]=walk(v[k],nm)});return o}return v}
function fix(e){if(!e||!e.S)return e;var nm=String(e.name||'').replace(/\s*\(old copy\)\s*/i,'').trim()||'Eid Baklava Co.';
var had=/footy/i.test(JSON.stringify(e.S))||/old copy/i.test(e.name||'');if(!had)return e;
var S=walk(e.S,nm);S.logos=[logo(nm)];S.sel=0;S.lv=true;S.lk=false;if(S.read&&S.read.company&&/footy/i.test(S.read.company))S.read.company=nm;
e.S=S;e.name=walk(e.name,nm);hit=1;return e}
['nz_archive_v1','nz_past'].forEach(function(k){var a=J(k);if(Array.isArray(a)&&a.length){a=a.map(fix);L.setItem(k,JSON.stringify(a))}});
L.setItem('nz_clean1',hit?'cleaned':'none')}catch(e){}})();
