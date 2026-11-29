/* New AI poster art (Stability AI, made for Noorflix). Ids = title ids. */
NFPH.ai={0:'ai/nights4.jpg',1:'ai/bakes4.jpg',12:'ai/day904.jpg',13:'ai/letter4.jpg',14:'ai/eid4.jpg',60:'ai/merchant4.jpg'};
(function(){var op=NFPH.poster,oh=NFPH.hero;
NFPH.poster=function(o,w,h){var a=NFPH.ai[o.id];if(a)return '<div class="ph ai"><img decoding="async" alt="" src="'+a+'"></div>';return op(o,w,h)};
NFPH.hero=function(o,i){var a=NFPH.ai[o.id];if(a)return '<div class="ph hp"><img alt="" style="object-position:50% 25%" src="'+a+'"></div>';return oh(o,i)};
})();
