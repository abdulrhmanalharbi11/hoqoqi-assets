;(function(){if(window.__hqSh)return;window.__hqSh=1;var R=[['الهاتف (للتواصل عند التوصيل)','رقم الجوال'],['للتواصل عند التوصيل','للتواصل'],['عند التوصيل','']];
function fix(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var t=n.nodeValue,o=t;for(var i=0;i<R.length;i++){if(t.indexOf(R[i][0])>-1)t=t.split(R[i][0]).join(R[i][1]);}t=t.replace(/خدمة واحدة?/g,'عنصر واحد').replace(/([0-9٠-٩]+)\s*(خدمات|خدمة)/g,'$1 عنصر').replace(/(خدمات|خدمة)\s*([0-9٠-٩]+)/g,'عنصر $2');if(t!==o)n.nodeValue=t;}}
function watch(r){fix(r);new MutationObserver(function(){fix(r)}).observe(r,{subtree:true,childList:true,characterData:true});}
var A=Element.prototype.attachShadow;Element.prototype.attachShadow=function(o){var r=A.call(this,Object.assign({},o,{mode:'open'}));try{watch(r)}catch(e){}return r};
if(document.body)watch(document.body);else document.addEventListener('DOMContentLoaded',function(){watch(document.body)});})();
(function(){
var PAUSED=['مذكرة-في-قضيتك','قسمة-تركة','اعتراض-على-حكم','رفع-دعوى','قضية-كاملة-لين-الحكم'];
var P='/products/';
var CONSULT='/products/c1618cdd-c478-4f01-a604-59693e18131c/';
var BUNDLE=P+'حقك-عند-المدين-حزمة-طالب-التنفيذ';
var DEBTOR=P+'عليك-طلب-تنفيذ-دليل-المنفذ-ضده';
var GS=['رفع-طلب-التنفيذ-والتبليغ','دليل-الإفصاح-في-التنفيذ','تتبع-الأموال-والاستجواب','الحجز-وتحويل-المبالغ','منع-السفر-والغرامة-والحبس','الإحالة-الجزائية-في-التنفيذ','إبطال-تصرفات-المدين','التنفيذ-على-الشركات-والشركاء','بيع-المركبة-والعقار-المحجوز','رفض-الطلب-والتظلم'];
var GUIDES='https://hqoqi.zid.store/categories/1797931';
function slug(h){try{return decodeURIComponent((h||'').split('/products/')[1]||'').replace(/\/$/,'')}catch(e){return ''}}
function isPaused(h){var s=slug(h);return s&&PAUSED.indexOf(s)>-1;}
function css(){if(document.getElementById('hq-st-css'))return;var l=document.createElement('style');l.id='hq-st-css';l.textContent=`
#hq-hero{background:radial-gradient(circle at 85% 0%,rgba(201,154,78,.16),transparent 55%),#F6EEE3;color:#2E1C11;padding:32px 18px 22px;text-align:center}
#hq-hero .in{max-width:720px;margin:0 auto}
#hq-hero .k{display:inline-block;background:#fff;border:1px solid #EADFD0;color:#8A6E58;border-radius:99px;padding:3px 14px;font-size:12px;margin-bottom:12px}
#hq-hero h1{font-weight:800;font-size:clamp(25px,6vw,40px);line-height:1.5;margin:0 0 8px;color:#5A3A28}
#hq-hero p{color:#6E5644;font-size:15px;line-height:1.85;margin:0 0 18px}
#hq-hero .b{display:flex;gap:8px;justify-content:center}
#hq-hero .b a{flex:1 1 0;max-width:260px;border-radius:14px;padding:12px 10px;font-weight:700;font-size:15px;text-decoration:none!important;display:flex;align-items:center;justify-content:center;gap:6px}
#hq-hero .b a.p{background:#5A3A28;color:#FBF8F3!important}
#hq-hero .b a.s{background:#fff;color:#5A3A28!important;border:1.5px solid #D9C4AC}
#hq-hero .t{margin-top:12px;font-size:12px;color:#8A6E58}
#hq-hs{background:#F6EEE3!important;padding:0 18px 26px!important;border-bottom:1px solid #EADFD0}
#hq-hs .hq-hs-h,#hq-hs .hq-hs-sub{display:none!important}
#hq-hs .hq-hs-in{max-width:720px;margin:0 auto}
#hq-hs .hq-bl-s{margin-top:0!important;padding:2px 14px!important}
#hq-hs .hq-bl-s input{font-size:14px!important;padding:9px 0!important}
#hq-hs .hq-hs-tags{margin-top:10px!important;justify-content:center}
#hq-hs .hq-hs-tags button{font-size:12px!important;padding:5px 12px!important}
.hq-sec{padding:30px 16px;background:#FBF8F3}.hq-sec .in{max-width:1000px;margin:0 auto}
.hq-sec h2{font-weight:800;font-size:22px;line-height:1.5;color:#5A3A28;margin:0 0 4px}
.hq-sec .s{color:#8A6E58;font-size:13px;margin:0 0 14px}
#hq-pb .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#hq-pb a.c{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #EADFD0;border-radius:16px;padding:14px;text-decoration:none!important;color:#2E1C11!important;transition:border-color .15s,box-shadow .15s}
#hq-pb a.c:hover{border-color:#C99A4E;box-shadow:0 6px 18px rgba(90,58,40,.07)}
.hq-ic{flex:0 0 42px;width:42px;height:42px;border-radius:12px;background:#F6EEE3;display:flex;align-items:center;justify-content:center}
.hq-ic svg{width:22px;height:22px;fill:none;stroke:#5A3A28;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.hq-ic svg .f{fill:#F2D7A6;stroke:none}
#hq-pb a.c .x{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
#hq-pb a.c b{font-size:15px;line-height:1.6;color:#3A2416;font-weight:700}
#hq-pb a.c span{font-size:12.5px;color:#8A6E58;line-height:1.7}
#hq-pb a.c em{font-style:normal;flex:0 0 auto;font-size:18px;color:#B8862F}
#hq-pb a.c.cs{background:#FFF8EC;border-color:#EFD9B0}
#hq-pb a.c.cs span{color:#9A7A4C}

#hq-st ol{list-style:none;margin:0;padding:0;position:relative}
#hq-st ol:before{content:'';position:absolute;right:17px;top:22px;bottom:22px;width:2px;background:#E4D3BC}
#hq-st li{position:relative;margin:0 0 10px}
#hq-st a.st{display:flex;align-items:center;gap:12px;text-decoration:none!important;color:#2E1C11!important}
#hq-st a.st .n{position:relative;z-index:1;flex:0 0 36px;height:36px;border-radius:50%;background:#5A3A28;color:#F2D7A6;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #FBF7F1}
#hq-st a.st .bx{flex:1;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #EADFD0;border-radius:14px;padding:12px 14px;transition:border-color .15s,box-shadow .15s}
#hq-st a.st:active .bx,#hq-st a.st:hover .bx{border-color:#B8862F;box-shadow:0 4px 14px rgba(90,58,40,.08)}
#hq-st a.st .x{flex:1;min-width:0}
#hq-st a.st b{display:block;font-size:15px;line-height:1.6;color:#5A3A28}
#hq-st a.st .x span{display:block;font-size:12.5px;line-height:1.7;color:#8A6E58}
#hq-st a.st em{font-style:normal;flex:0 0 auto;font-size:12px;font-weight:700;color:#A8742F;background:#FFF4E2;border-radius:999px;padding:5px 10px;white-space:nowrap}
@media(min-width:900px){#hq-st ol{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}#hq-st ol:before{display:none}}
.hq-as{display:flex;flex-wrap:wrap;gap:6px 14px;margin:10px 0;font-size:12.5px;color:#6B5443;line-height:1.7}
.hq-as span:before{content:'✓';color:#2E7D4F;font-weight:700;margin-left:5px}
.hq-pv{margin:12px 0;background:#F6EEE3;border-radius:14px;padding:11px 14px;font-size:13.5px;line-height:1.8;color:#2E1C11}
#hq-who .in{border-top:1px solid #EADFD0;padding-top:18px;font-size:13px;line-height:1.9;color:#6B5443;text-align:center}
#hq-who a{color:#5A3A28!important;font-weight:700}
#hq-tip .in{background:#F6EEE3;border-radius:18px;padding:20px}
#hq-tip ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px;counter-reset:t}
#hq-tip li{counter-increment:t;display:flex;gap:10px;font-size:14px;line-height:1.85;color:#2E1C11}
#hq-tip li:before{content:counter(t);flex:0 0 26px;height:26px;border-radius:50%;background:#5A3A28;color:#F2D7A6;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:2px}
#hq-bd a{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #EADFD0;border-radius:16px;padding:16px;text-decoration:none!important;color:#2E1C11!important}
#hq-bd a .x{flex:1}#hq-bd a b{font-size:16px;color:#5A3A28;display:block}#hq-bd a span{font-size:13px;color:#8A6E58;line-height:1.7}
#hq-bd a i{font-style:normal;font-size:18px;color:#B8862F}
main section.section-benefits{padding:26px 16px!important}
.hq-up{margin:12px 0;background:#F3FAF5;border:1px solid #BFE0CB;border-radius:14px;padding:11px 14px;font-size:13.5px;line-height:1.75}
.hq-up a{color:#2E7D4F!important;font-weight:700}
.hq-cs{margin:12px 0;background:#FFF8EC;border:1px solid #EFD9B0;border-radius:14px;padding:11px 14px;font-size:13.5px;line-height:1.75}
.hq-cs a{color:#A8742F!important;font-weight:700}
.hq-off{margin:14px 0;background:#FFF8EC;border:1px solid #E8C98F;border-radius:16px;padding:14px;font-size:14.5px;line-height:1.8}.hq-off .sn{display:inline-block;background:#B8862F;color:#fff;font-size:12.5px;font-weight:700;border-radius:99px;padding:2px 12px;margin-bottom:6px}.hq-off b{display:block;font-size:16px;color:#5A3A28}.hq-off p{margin:4px 0 10px;color:#5A3A28}.hq-off .ac{display:flex;gap:8px}.hq-off .ac a{flex:1;display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:12px;font-weight:700;text-decoration:none!important}.hq-off .ac .wa{background:#2E7D4F;color:#fff!important}.hq-off .ac .cs{background:#fff;border:1.5px solid #5A3A28;color:#5A3A28!important}
.hq-off a{color:#5A3A28!important;font-weight:700}

#hq-hero h1{font-size:clamp(27px,7.2vw,42px)!important;line-height:1.5!important;font-weight:800!important}
#hq-hero p{font-size:15px!important;line-height:1.85!important}
#hq-hero .k,#hq-hero .t{font-size:12px!important;line-height:1.6!important}
#hq-hero .b a{font-size:15px!important;min-height:48px}
.hq-sec h2{font-size:21px!important;line-height:1.5!important;font-weight:800!important}
.hq-sec .s{font-size:13px!important;line-height:1.7!important;margin-bottom:14px!important}
#hq-pb a.c{min-height:76px}
#hq-pb a.c b{font-size:16px!important;line-height:1.55!important}
#hq-pb a.c .x span{font-size:13px!important;line-height:1.75!important}
.hq-ic{flex:0 0 44px!important;width:44px!important;height:44px!important}
.hq-ic svg{width:24px!important;height:24px!important}
#hq-tip li{font-size:14.5px!important;line-height:1.9!important}
#hq-bd a b{font-size:16px!important}#hq-bd a span{font-size:13px!important}
main .section-benefits h3{font-size:16px!important;line-height:1.55!important}
main .section-benefits p{font-size:13px!important;line-height:1.75!important;color:#8A6E58!important}
main .section-benefits svg{width:24px!important;height:24px!important;stroke:#5A3A28}
@media(min-width:900px){.hq-sec h2{font-size:26px!important}#hq-hero p{font-size:17px!important}#hq-pb a.c b{font-size:17px!important}#hq-pb a.c .x span{font-size:14px!important}#hq-tip li{font-size:15.5px!important}}
@media(max-width:760px){#hq-pb .g{grid-template-columns:minmax(0,1fr)}.product-gallery img{height:auto!important;aspect-ratio:1/1;object-fit:cover!important}nav[aria-label*='breadcrumb'] li:last-child,nav[aria-label*='Breadcrumb'] li:last-child,[class*='breadcrumb'] li:last-child{display:none}}

/* v4: skeptics + share */
#hq-tk .r{display:block;position:relative;background:#fff;border:1px solid #EADFD0;border-radius:14px;padding:13px 14px 13px 34px;margin:10px 0;text-decoration:none;color:#2E1F14}#hq-tk .r b{display:block;font-size:15.5px;margin-bottom:4px}#hq-tk .r span{display:block;font-size:13.5px;line-height:1.75;color:#6B4A2E}#hq-tk .r i{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-style:normal;color:#B8893B;font-size:20px}
#hq-nf{display:block;margin:14px 16px;background:#EAF6EE;border:1px solid #BFE3CB;border-radius:14px;padding:13px 14px;text-decoration:none;color:#1F3B2A;position:relative}#hq-nf b{display:block;font-size:15.5px;margin-bottom:3px}#hq-nf span{display:block;font-size:13.5px;line-height:1.7;padding-left:70px}#hq-nf i{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-style:normal;background:#25D366;color:#fff;border-radius:999px;padding:5px 11px;font-size:13px}
#hq-mx .bx{background:#fff;border:1px solid #EADFD0;border-radius:16px;padding:16px 14px 6px}
#hq-mx ol.fl{list-style:none;margin:0;padding:0;counter-reset:f}
#hq-mx ol.fl li{counter-increment:f;position:relative;padding:0 40px 14px 0}
#hq-mx ol.fl li:before{content:counter(f);position:absolute;right:0;top:2px;width:28px;height:28px;border-radius:50%;background:#5A3A28;color:#F2D7A6;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}
#hq-mx ol.fl b{display:block;font-size:15px;color:#5A3A28;line-height:1.7}
#hq-mx ol.fl span{display:block;font-size:14px;color:#6E5644;line-height:1.8}
#hq-mx .lk{display:flex;gap:8px;border-top:1px solid #F0E6D8;padding:10px 0 8px}
#hq-mx .lk a{flex:1;display:flex;align-items:center;justify-content:center;min-height:42px;border-radius:12px;background:#FFF4E2;color:#A8742F!important;font-size:13.5px;font-weight:700;text-decoration:none!important}
.hq-pvw{margin:12px 0;background:#fff;border:1px solid #EADFD0;border-radius:16px;padding:14px}
.hq-pvw>b{display:block;font-size:15px;color:#5A3A28;margin-bottom:8px}
.hq-dc{display:block;margin-top:10px;font-size:12.5px;line-height:1.7;color:#7A6252}
.hq-pvw img{display:block;width:100%;height:auto;border-radius:10px;border:1px solid #F0E6D8}
.hq-pvw .tk{display:flex;align-items:center;gap:10px;margin-top:12px;min-height:52px;padding:8px 12px;border-radius:12px;background:#F6EEE3;text-decoration:none!important;color:#2E1C11!important}
.hq-pvw .tk svg{flex:0 0 26px;height:26px;fill:#2E1C11}
.hq-pvw .tk span{flex:1;font-size:14px;font-weight:700;line-height:1.5}
.hq-pvw .tk small{display:block;font-size:13px;font-weight:400;color:#6E5644}
.hq-pvw .tk em{font-style:normal;font-size:13.5px;font-weight:700;color:#A8742F}
.hq-sh{margin:12px 0;background:#fff;border:1px solid #EADFD0;border-radius:16px;padding:14px}
.hq-sh b{display:block;font-size:15px;color:#5A3A28;margin-bottom:2px}
.hq-sh small{display:block;font-size:13.5px;color:#6E5644;line-height:1.7;margin-bottom:10px}
.hq-sh .bt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.hq-sh .bt a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:58px;border-radius:12px;background:#F6EEE3;color:#5A3A28!important;font-size:13.5px;font-weight:700;text-decoration:none!important;cursor:pointer}
.hq-sh .bt svg{width:20px;height:20px;fill:#5A3A28}
.hq-sh .vf{display:flex;gap:8px;margin-top:12px}
.hq-sh .vf input{flex:1;min-width:0;min-height:44px;border:1px solid #EADFD0;border-radius:12px;padding:0 12px;font-size:14px;direction:ltr;text-align:left;background:#FBF7F1}
.hq-sh .vf button{min-height:44px;border:0;border-radius:12px;background:#5A3A28;color:#F2D7A6;font-size:14px;font-weight:700;padding:0 16px;cursor:pointer}
.hq-sh .er{font-size:13px;color:#A33;margin-top:6px;line-height:1.7}
.hq-sh .cd{display:none;margin-top:10px;background:#F3FAF5;border:1px dashed #2E7D4F;border-radius:12px;padding:10px 12px;font-size:14px;color:#1F5E3A;line-height:1.8}
.hq-sh .cd.on{display:block}
.hq-sh .cd code{font-family:inherit;font-weight:700;font-size:16px;letter-spacing:1px;background:#fff;border-radius:8px;padding:2px 10px;margin:0 4px}
.hq-sh .cd button{min-height:36px;border:0;border-radius:99px;background:#2E7D4F;color:#fff;font-size:13px;padding:0 14px;margin-right:6px;cursor:pointer}
/* v3: brand heading font (KFGQPC KSA Heading) for h1/h2 only; body stays HQ AN for small-screen legibility */
#hq-hero h1,.hq-sec h2,main h1{font-family:"HQ KSA H","HQ AN",sans-serif!important;font-weight:400!important;letter-spacing:0!important}
#hq-hero h1{font-size:clamp(26px,7vw,42px)!important;line-height:1.6!important}#hq-hero h1 .l2{display:block;font-size:.74em;color:#7A5238;margin-top:8px;line-height:1.7}
.hq-sec h2{font-size:20px!important;line-height:1.6!important;margin-bottom:8px!important}
main h1{line-height:1.6!important}
@media(min-width:900px){.hq-sec h2{font-size:26px!important}}
/* v2: legibility + tap targets */
#hq-hero .k{background:#F2E3CC!important;border:0!important;color:#5A3A28!important;font-size:13px!important;padding:5px 14px!important;font-weight:700}
#hq-hero .t{display:inline-block;background:#F2E9DC;color:#5A3A28!important;font-size:13px!important;padding:5px 12px;border-radius:99px}
.hq-sec p.s{display:inline-block;background:#F2E9DC;color:#5A3A28!important;font-size:13.5px!important;padding:4px 12px;border-radius:99px;margin:0 0 14px!important}
#hq-hs .hq-hs-tags{gap:8px!important}
#hq-hs .hq-hs-tags button{font-size:14px!important;padding:0 16px!important;min-height:40px;border-radius:99px!important;background:#FBF5EC!important}
#hq-pb a.c .x span,#hq-bd a span{font-size:14px!important;color:#6E5644!important}
#hq-st a.st .x span{font-size:13.5px!important;color:#6E5644!important}
#hq-st a.st b{font-size:15.5px!important}
#hq-st a.st em{font-size:13px!important;padding:7px 12px!important;background:#5A3A28!important;color:#F2D7A6!important}
#hq-st a.st .bx{min-height:64px}
#hq-who .in{font-size:14px!important;color:#5A3A28!important;background:#F6EEE3;border:0!important;border-radius:16px;padding:16px!important}
#hq-who a{display:inline-flex;align-items:center;min-height:44px;margin-top:8px;padding:0 18px;border-radius:99px;border:1.5px solid #5A3A28;color:#5A3A28!important}
.hq-as{font-size:13.5px!important;color:#5A3A28!important;background:#F3FAF5;border-radius:12px;padding:10px 12px}
.hq-up,.hq-cs,.hq-pv{font-size:14px!important}
footer a{display:inline-block;padding:8px 0}
`;document.head.appendChild(l);}
var IC={"hide": "<circle class=\"f\" cx=\"11\" cy=\"11\" r=\"6\"/><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M15.5 15.5L21 21M8.5 10.5h4M10.5 8.5v4\"/>", "write": "<rect class=\"f\" x=\"5\" y=\"3\" width=\"11\" height=\"15\" rx=\"2\"/><path d=\"M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 11h6M9 15h4M14 3v4h5\"/>", "co": "<rect class=\"f\" x=\"4\" y=\"9\" width=\"7\" height=\"12\"/><path d=\"M3 21h18M5 21V8l7-4v17M12 21V10h7v11M8 11v1M8 15v1M15 13v1M15 17v1\"/>", "rej": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9l6 6M15 9l-6 6\"/>", "ban": "<rect class=\"f\" x=\"6\" y=\"4\" width=\"12\" height=\"16\" rx=\"2\"/><rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M9 16h6\"/>", "cr": "<rect class=\"f\" x=\"4\" y=\"5\" width=\"16\" height=\"10\" rx=\"2\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9h6M7 13h10M7 17h5M16 8.5l1 1 2-2\"/>", "bd": "<rect class=\"f\" x=\"7\" y=\"3\" width=\"11\" height=\"14\" rx=\"1.5\"/><path d=\"M8 7h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM5 17V4a1 1 0 0 1 1-1h9M10 11h5M10 14h5M10 17h3\"/>"};function ic(k){return '<span class="hq-ic"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></span>';}
var CARDS=[
['كيف أثبت إنه يخفي أمواله؟','وش يعتبر قرينة عند الدائرة، وكيف تقدمها في طلب التتبع والاستجواب',P+'تتبع-الأموال-والاستجواب','شوف الطريقة','','hide'],
['الشركة قفلت، أو المالك فتح سجل ثاني','متى توصل لحصص الشريك وأرباحه، ومتى تطالب المدير',P+'التنفيذ-على-الشركات-والشركاء','شوف الطريقة','','co'],
['علي إيقاف خدمات من سنين','متى ينرفع، وكيف تحمي نفسك وأنت تفصح',DEBTOR,'وش يلزمك ووش يحميك','','ban'],
['كيف أعرف إذا عنده سجلات تجارية أو شركات، وأطلع شهادة السجل؟','نعطيك الطريقة النظامية اللي نمشي فيها، وجربناها ونفعت',CONSULT,'نشرحها لك في استشارة','cs','cr']];
var STG=[["تبي ترفع طلب التنفيذ","وش يخلي ورقتك سند تنفيذي، وأكثر أسباب الرفض","رفع-طلب-التنفيذ-والتبليغ"],["بلّغته وامتنع عن الإفصاح عن أمواله","كيف تلزمه يفصح، ومتى تلزم غيره","دليل-الإفصاح-في-التنفيذ"],["تحس إنه مخبّي أمواله","وش يعتبر قرينة، وكيف تطلب استجوابه","تتبع-الأموال-والاستجواب"],["طلعت له أموال أو راتب","وش يجوز حجزه، وكيف يتحول المبلغ لك","الحجز-وتحويل-المبالغ"],["مضت المدة وما سدد","منع السفر والغرامة اليومية: متى تصدر","منع-السفر-والغرامة-والحبس"],["انرفض طلبك","كيف تقرأ السبب، ووش تكتب في التظلم","رفض-الطلب-والتظلم"]];
function home(){
 var m=document.querySelector('main');if(!m||document.getElementById('hq-hero'))return !!document.getElementById('hq-hero');
 var kids=[...m.children];if(kids.length<5)return false;
 css();
 var h=document.createElement('section');h.id='hq-hero';
 h.innerHTML='<div class="in"><span class="k">أدلة وخدمات التنفيذ في السعودية</span><h1>حقك واقف في التنفيذ؟<br><span class="l2">نوريك وش تكتب في ناجز، ووش تثبت</span></h1><p>خطوة خطوة، بصور من ناجز وبالمادة اللي يقوم عليها كل طلب. وإذا عليك تنفيذ، نوضح لك وش يلزمك ووش يحميك.</p><div class="b"><a class="p" href="#hq-st">لي حق عند أحد</a><a class="s" href="'+DEBTOR+'">علي طلب تنفيذ</a></div><div class="t">مكتوب من واقع طلبات التنفيذ، بلغة واضحة</div></div>';
 var pb=document.createElement('section');pb.id='hq-pb';
 pb.className='hq-sec';pb.innerHTML='<div class="in"><h2>مشاكل نسمعها كل يوم</h2><p class="s">اختر اللي يشبه وضعك</p><div class="g">'+CARDS.map(function(c){return '<a class="c '+(c[4]||'')+'" href="'+c[2]+'">'+ic(c[5])+'<span class="x"><b>'+c[0]+'</b><span>'+c[1]+'</span></span><em>‹</em></a>'}).join('')+'</div></div>';
 var tp=document.createElement('section');tp.id='hq-tip';tp.className='hq-sec';tp.innerHTML='<div class="in"><h2>ثلاث معلومات تنفعك حتى لو ما اشتريت شي</h2><p class="s">أكثر أخطاء نشوفها في طلبات التنفيذ</p><ol><li>خانة السبب في ناجز قصيرة. اكتب فيها الطلب، والمادة اللي يقوم عليها، والقرينة، في سطرين. والتفاصيل حطها في خطاب ترفقه.</li><li>أكثر طلب نشوفه ينرد هو الطلب العام اللي ما معه قرينة. اكتب السبب النظامي، وارفق اللي يثبته.</li><li>انرفض طلبك؟ أول شي اعرف نوع القرار قبل تعترض. منع السفر والحجز والغرامة والحبس، ورفض أي منها، تتظلم منها خلال عشرة أيام عمل من اليوم التالي لإتاحة الاطلاع على القرار. وفيه قرارات طريق الاعتراض عليها الشكوى، وقرارات نهائية ما لها اعتراض. واعتراضك على السند نفسه يكون بمنازعة تنفيذ، مو تظلم.</li></ol><small class="hq-dc">الأدلة توعوية، تشرح لك الإجراء وتبين لك وين يكون الخطأ عادة. وما تغني عن استشارة محامٍ مرخّص في موضوعك.</small></div>';
 var st=document.createElement('section');st.id='hq-st';st.className='hq-sec';st.innerHTML='<div class="in"><h2>وين وصل طلبك؟</h2><p class="s">اضغط على اللي يشبه وضعك الحين، ويفتح لك دليله</p><ol>'+STG.map(function(x,i){return '<li><a class="st" href="'+P+x[2]+'"><span class="n">'+(i+1)+'</span><span class="bx"><span class="x"><b>'+x[0]+'</b><span>'+x[1]+'</span></span><em>الدليل ‹</em></span></a></li>'}).join('')+'</ol></div>';
 var mxs=document.createElement('section');mxs.id='hq-mx';mxs.className='hq-sec';mxs.innerHTML='<div class="in"><h2>قالوا لك ما عاد فيه سجن؟</h2><p class="s">الحبس لمجرد عدم السداد انتهى، وهذا اللي صار مكانه</p><div class="bx"><ol class="fl"><li><b>لازم يفصح عن كل أمواله، حتى لو ما عنده يسدد</b><span>خلال خمسة أيام عمل من تبليغه.</span></li><li><b>إذا امتنع عن الإفصاح، أو تعمّد ما يذكر شي من أمواله</b><span>مثل سجل تجاري، أو فلوس له عند غيره، أو حقوق مو مسجلة باسمه. هذي جريمة عقوبتها السجن لحد ثلاث سنوات وغرامة لحد مليون ريال، أو إحداهما.</span></li><li><b>وتقدر تشوف وش كتب</b><span>تطلب الاطلاع على إفصاحه وعلى ما عند المحكمة من بيانات أمواله، وتقابله بالمستندات اللي عندك.</span></li></ol><div class="lk"><a href="'+P+'دليل-الإفصاح-في-التنفيذ">دليل الإفصاح ‹</a><a href="'+P+'الإحالة-الجزائية-في-التنفيذ">دليل الإحالة الجزائية ‹</a></div></div></div>';
 var wo=document.createElement('section');wo.id='hq-who';wo.className='hq-sec';wo.innerHTML='<div class="in"><b style="display:block;font-size:15px">قريباً في حقوقي</b>خدمات قانونية متخصصة، يقدمها محامون متخصصون في كل خدمة، بأسعار ميسّرة.<span style="display:block;margin-top:10px">عندك سؤال عن دليل قبل ما تشتري؟</span><a href="https://wa.me/966112479970">اسألنا على واتساب</a></div>';
 var bd=document.createElement('section');bd.id='hq-bd';bd.className='hq-sec';
 bd.innerHTML='<div class="in"><a href="'+BUNDLE+'">'+ic('bd')+'<div class="x"><b>موضوعك فيه أكثر من خطوة؟</b><span>عشرة أدلة مرتبة على خطوات طلب التنفيذ، من رفعه لين التظلم</span></div><i>‹</i></a></div>';
 m.insertBefore(h,m.firstChild.nextSibling);
 var hs=document.getElementById('hq-hs');
 h.after(pb); pb.after(st); st.after(mxs);var nf=document.createElement('a');nf.id='hq-nf';nf.href='https://wa.me/966112479970?text='+encodeURIComponent('السلام عليكم، ما لقيت الدليل اللي يناسب وضعي، وضعي:');nf.innerHTML='<b>ما لقيت وضعك؟</b><span>اكتب لنا وضعك على واتساب في سطرين، ونقول لك أي دليل يناسبك أو إذا تحتاج خدمة.</span><i>واتساب</i>';st.after(nf);var tk=document.createElement('section');tk.id='hq-tk';tk.className='hq-sec';tk.innerHTML='<div class="in"><h2>سلّفت أحد وما رجّع فلوسك؟</h2><p class="s">أول شي شف وش في يدك:</p><a class="r" href="'+P+'حقك-عند-المدين-حزمة-طالب-التنفيذ"><b>عندك سند لأمر أو إقرار بالدين في ناجز؟</b><span>هذا سند تنفيذي، ترفع فيه طلب تنفيذ على طول. الأدلة العشرة تمشيك من رفع الطلب لين يوصلك حقك.</span><i>‹</i></a><a class="r" href="https://wa.me/966112479970?text='+encodeURIComponent('السلام عليكم، سلّفت شخص وما رجّع فلوسي، وعندي حوالة ومحادثة')+'"><b>ما عندك إلا حوالة ومحادثة؟</b><span>تحتاج تثبت الدين أول، بصلح في تراضي أو دعوى في ناجز. راسلنا على واتساب ونقول لك من وين تبدأ.</span><i>‹</i></a><a class="r" href="'+P+'عليك-طلب-تنفيذ-دليل-المنفذ-ضده"><b>تسلّفت وجاك تنفيذ؟</b><span>دليل المنفذ ضده بـ49: مهلتك بعد التبليغ، ووش يلزمك، ووش يحميك.</span><i>‹</i></a></div>';h.after(tk);; mxs.after(tp); if(hs){h.after(hs);}
 kids.forEach(function(c){var t=(c.querySelector('h1,h2,h3')||{}).innerText||'';
  if(/وش وضعك|ابدأ بخطوة صغيرة|^\s*خدمات التنفيذ|الدعاوى والترافع/.test(t)||/section-call-to-action|section-hero|section-benefits/.test(c.className))c.style.display='none';
  if(/تبي تسويها بنفسك/.test(t))c.before(bd);});
 if(!bd.parentNode)tp.after(bd);
 var ft=m.lastElementChild;if(ft)ft.after(wo);else m.appendChild(wo);
 var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/أتعاب مي/.test(n.textContent))n.textContent='نقول لك وش تقدر تسويه بنفسك، ومتى تحتاج مختص';}
 return true;}
function nav(){
 document.querySelectorAll('header ul').forEach(function(ul){var sn={};ul.querySelectorAll(':scope > li').forEach(function(li){var t=li.innerText.trim();if(!t)return;if(sn[t])li.style.display='none';sn[t]=1;});});
 document.querySelectorAll('header a[href="/blogs"]').forEach(function(a){a.style.display='none';var box=a.parentElement;if(box)[...box.children].forEach(function(c){if(c.tagName!='A'&&!c.innerText.trim()&&!c.querySelector('img,svg'))c.style.display='none';});});document.querySelectorAll('header a').forEach(function(a){if(a.innerText.trim()=='المدونة'&&a.getAttribute('href')=='/blogs'&&a.closest('ul')&&[...a.closest('ul').querySelectorAll('a')].some(function(x){return x!==a&&x.innerText.trim()=='المدونة'}))(a.closest('li')||a).style.display='none';});
 document.querySelectorAll('header li').forEach(function(li){if(!li.innerText.trim()&&!li.querySelector('img,svg'))li.style.display='none';});
 var mm=document.querySelector('main');if(mm){var w0=document.createTreeWalker(mm,NodeFilter.SHOW_TEXT),n0;while(n0=w0.nextNode()){if(n0.textContent.trim()=='تسويها بنفسك')n0.textContent='الأدلة';}}
 document.querySelectorAll('header a').forEach(function(a){var t=a.innerText.trim();
  if(a.dataset.hq)return;a.dataset.hq=1;
  if(/^(خدمات التنفيذ|الدعاوى والترافع|استشارة ثلث ساعة|من نحن|جميع التصنيفات)$/.test(t)){(a.closest('li')||a).style.display='none';}
  if(t=='تسويها بنفسك'){a.childNodes.forEach(function(n){if(n.nodeType==3&&n.textContent.trim())n.textContent='الأدلة';});if(a.innerText.trim()!='الأدلة')a.innerText='الأدلة';
   var li=a.closest('li')||a;var c=li.cloneNode(true);var ca=c.tagName=='A'?c:c.querySelector('a');ca.dataset.hq=1;ca.setAttribute('href','/#hq-pb');ca.innerText='مشكلتي';li.parentNode.insertBefore(c,li);}
 });}
function hidePaused(){
 document.querySelectorAll('a[href*="/products/"]').forEach(function(a){if(a.dataset.hqp)return;if(isPaused(a.getAttribute('href'))&&!a.closest('article.prose,.prose')){a.dataset.hqp=1;var card=a.closest('article')||a.closest('li')||a.closest('[class*="product"]');if(card&&card!==document.body&&!card.querySelector('main'))card.style.display='none';}});}
function product(){
 if(!/\/products\//.test(location.pathname))return;var m=document.querySelector('main');if(!m)return;css();
 var s=slug(location.pathname);var txt=(m.innerText||'').slice(0,300);
 var buy=[...m.querySelectorAll('button')].filter(function(b){return /اشتري الآن|أضف للسلة/.test(b.innerText)});
 if(PAUSED.indexOf(s)>-1){buy.forEach(function(b){b.disabled=true;b.style.opacity=.45;b.style.pointerEvents='none';var sp=b.querySelector('span')||b;if(sp.childElementCount==0)sp.textContent='قريباً';});
  var oo=m.querySelector('.hq-off');if(oo&&!oo.offsetParent){oo.remove();oo=null;}var an=[...m.querySelectorAll('button,summary,div,span')].filter(function(e){return e.offsetParent&&!e.closest('#sticky-cta')&&e.children.length<3&&/^المميزات والتفاصيل/.test((e.innerText||'').trim())})[0];var h1=[...m.querySelectorAll('h1')].filter(function(e){return e.offsetParent})[0];if(!oo&&(an||h1)){var d=document.createElement('div');d.className='hq-off';d.innerHTML='<span class="sn">قريباً</span><b>هذي الخدمة تتاح قريباً</b><p>يقدمها محامون متخصصون في نوع موضوعك، بأسعار ميسّرة. وإذا موضوعك ما يحتمل الانتظار، راسلنا الحين.</p><div class="ac"><a class="wa" href="https://wa.me/966112479970?text='+encodeURIComponent('السلام عليكم، أبي أسأل عن خدمة: '+((m.querySelector('h1')||{}).innerText||''))+'" target="_blank" rel="noopener">اسألنا على واتساب</a></div>';(an?(an.closest('details')||an.parentElement).before(d):h1.parentNode.after(d));}
  return;}
 if(GS.indexOf(s)>-1&&buy[0]&&!m.querySelector('.hq-up')){
  var u=document.createElement('div');u.className='hq-up';u.innerHTML='موضوعك يحتاج أكثر من هالخطوة؟ <a href="'+BUNDLE+'">الأدلة العشرة مرتبة على خطوات الطلب ←</a>';(buy[0].closest('form')||buy[0].parentNode).before(u);}
if(GS.indexOf(s)>-1)bundleLine(m);
 var dg=GS.indexOf(s)>-1||s.indexOf('حزمة')>-1||s.indexOf('المنفذ-ضده')>-1;
 if(buy[0])shareBox(m,s,buy[0],dg);
 if(dg&&buy[0]&&!m.querySelector('.hq-as')){var a=document.createElement('div');a.className='hq-as';a.innerHTML='<span>دفع آمن عبر زد</span><span>PDF يفتح على الجوال</span><span>استشكل عليك شي؟ تسألنا على واتساب</span><span>كل طلب معه مادته النظامية</span>';var sh=[...m.querySelectorAll('span,p,div')].filter(function(e){return !e.children.length&&/مشاركة الخدمة/.test(e.textContent)})[0];if(sh&&sh.parentElement)sh.parentElement.before(a);else (buy[0].closest('form')||buy[0].parentNode).after(a);}
 if(s.indexOf('المنفذ-ضده')>-1&&buy[0]&&!m.querySelector('.hq-pv')){var v=document.createElement('div');v.className='hq-pv';v.innerHTML='تقرأه بنفسك وعلى راحتك، وما يحتاج تشرح وضعك لأحد.';(buy[0].closest('form')||buy[0].parentNode).before(v);}
if(GS.indexOf(s)>-1||s.indexOf('حزمة')>-1||s.indexOf('المنفذ-ضده')>-1){var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(n.textContent.indexOf('بعد الدفع نتواصل معك على الواتساب ونبدأ')>-1)n.textContent=n.textContent.replace('بعد الدفع نتواصل معك على الواتساب ونبدأ','يوصلك الملف للتحميل مباشرة بعد الدفع. وإذا ما فادك، راسلنا خلال 7 أيام ونرجع لك فلوسك');else if(n.textContent.trim()==='يوصلك الملف للتحميل مباشرة بعد الدفع')n.textContent='يوصلك الملف للتحميل مباشرة بعد الدفع. وإذا ما فادك، راسلنا خلال 7 أيام ونرجع لك فلوسك';}}
 if(/تتبع-الأموال|الشركات-والشركاء|الإفصاح/.test(s)&&!m.querySelector('.hq-cs')&&buy[0]){
  var c=document.createElement('div');c.className='hq-cs';c.innerHTML='تبي تعرف إذا عنده سجلات تجارية أو شركات، وكيف تطلع شهادة السجل؟ هذا نشرحه لك في <a href="'+CONSULT+'">استشارة ثلث ساعة</a>: نعطيك الطريقة النظامية اللي نمشي فيها.';var anc=[...m.querySelectorAll('p,li,div')].filter(function(e){return !e.children.length&&/أي سؤال عن محتوى الدليل/.test(e.textContent)})[0];if(anc)anc.after(c);else (buy[0].closest('form')||buy[0].parentNode).after(c);}
}
function drawer(){
 var st=document.querySelector('header')&&document.querySelector('header').closest('.sticky')||document.querySelector('header');
 if(st){var hh=Math.round(st.getBoundingClientRect().height);if(hh>30){document.documentElement.style.setProperty('--header-h',hh+'px');var dl=document.getElementById('mobile-drawer');if(dl)dl.style.top=hh+'px';}}
 var dl=document.getElementById('mobile-drawer');var open=dl&&dl.hasAttribute('open');var tip=document.getElementById('hq-close-tip');
 var btn=[...document.querySelectorAll('header button')].find(function(x){return x.getAttribute('aria-label')=='Toggle menu'});
 if(open&&btn&&btn.offsetParent){if(!tip){tip=document.createElement('div');tip.id='hq-close-tip';tip.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg><span>اضغط هنا ويرجعك</span>';tip.style.cssText='position:fixed;z-index:9999;display:flex;align-items:center;gap:6px;direction:rtl;background:#5A3A28;color:#FBF8F3;font-size:12px;font-weight:700;border-radius:99px;padding:5px 12px;pointer-events:none;box-shadow:0 4px 12px rgba(90,58,40,.25)';(dl||document.body).appendChild(tip);}
  var r=btn.getBoundingClientRect();tip.style.top=Math.round(r.bottom+8)+'px';tip.style.right=Math.max(8,Math.round(innerWidth-r.right-2))+'px';tip.style.display='flex';}
 else if(tip)tip.style.display='none';
}
function goPb(){var t=document.getElementById('hq-pb');if(!t)return false;var hh=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'))||70;window.scrollTo({top:t.getBoundingClientRect().top+scrollY-hh-8,behavior:'smooth'});return true;}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$="#hq-pb"]');if(!a)return;e.preventDefault();e.stopPropagation();
 var d=document.getElementById('mobile-drawer-dialog');try{if(d&&d.hide)d.hide();}catch(x){}var dl=document.getElementById('mobile-drawer');try{if(dl&&dl.open&&dl.close)dl.close();}catch(x){}
 if(/^\/?$/.test(location.pathname)){setTimeout(goPb,250);}else{location.href='/#hq-pb';}},true);
var _pbTries=0;(function waitPb(){if(location.hash=='#hq-pb'){if(goPb())return;}if(++_pbTries<30&&location.hash=='#hq-pb')setTimeout(waitPb,300);})();

function hsFix(){var hs=document.getElementById('hq-hs');if(!hs)return;
 var i=hs.querySelector('input');if(i&&i.placeholder.indexOf('ورث')>-1)i.placeholder='مثل: مخبّي أمواله، منع سفر، شيك، رفض الطلب';
 hs.querySelectorAll('.hq-hs-tags button').forEach(function(b){if(b.textContent=='ورث')b.textContent='مخبّي أمواله';if(b.textContent=='حكم ضدي')b.textContent='انرفض طلبي';});
 hs.querySelectorAll('.hq-hs-res a').forEach(function(a){if(isPaused(a.getAttribute('href')))a.style.display='none';});}
function waFix(){var w=document.querySelector('.hq-wa');if(!w)return;var c=document.getElementById('sticky-cta');var b=16;
 if(c){var r=c.getBoundingClientRect();if(r.height&&r.top<innerHeight&&getComputedStyle(c).visibility!='hidden'&&getComputedStyle(c).display!='none')b=innerHeight-r.top+10;}
 w.style.setProperty('bottom',b+'px','important');w.style.transition='bottom .2s';}
document.addEventListener('scroll',waFix,{passive:true});
document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#hq-hs'))setTimeout(hsFix,50);},true);
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#hq-hs'))setTimeout(hsFix,80);},true);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#hq-st"]');if(!a)return;var t=document.getElementById('hq-st');if(!t)return;e.preventDefault();var hh=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'))||70;window.scrollTo({top:t.getBoundingClientRect().top+scrollY-hh-8,behavior:'smooth'});},true);
function bundleLine(m){var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/حزمة طالب التنفيذ فيها العشرة/.test(n.textContent)){var el=n.parentNode;el.innerHTML='وإذا موضوعك فيه أكثر من خطوة، <a href="'+BUNDLE+'" style="color:#2E7D4F;font-weight:700">الأدلة العشرة كلها بـ 399 ريال ←</a>';break;}}}

var SV={wa:'<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.2-.7-2.7-1.1-4.4-3.8-4.5-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.1 1.4 1.8 1 .9 1.8 1.1 2.1 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.4.2.5.3 0 .2 0 .8-.3 1.5z"/>',x:'<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/>',tg:'<path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.1l-4.7-1.5c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z"/>',ln:'<path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 1 1 4.2 4.2l-1.8 1.8-1.4-1.4 1.8-1.8a1 1 0 1 0-1.4-1.4L12 13.4a1 1 0 0 1-1.4 0zm2.8-2.8a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 1 1-4.2-4.2l1.8-1.8 1.4 1.4-1.8 1.8a1 1 0 1 0 1.4 1.4l3.5-3.5a1 1 0 0 1 1.4 0z"/>'};
function verifyX(d,t){var i=d.querySelector('.vf input'),er=d.querySelector('.er'),v=(i.value||'').trim();er.textContent='';
 var m=v.match(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})/);
 if(!m){er.textContent='الرابط لازم يكون رابط تغريدة من إكس.';return;}
 var b=d.querySelector('.vf button');b.textContent='لحظة…';var done=false;var cb='hqx'+Math.random().toString(36).slice(2);
 function fail(msg){if(done)return;done=true;b.textContent='تحقق';er.textContent=msg;}
 window[cb]=function(r){if(done)return;var h=(r&&r.html||'');if(/ناجز خطوة خطوة|hqoqi|حقوقي|تبليغ تنفيذ/.test(h)){done=true;b.textContent='تم';var c=d.querySelector('.cd');c.querySelector('code').textContent=atob('U0hBUkUyMA==');c.classList.add('on');d.querySelector('.vf').style.display='none';}else fail('لقينا التغريدة، بس ما فيها رابط الدليل أو نصه.');};
 var sc=document.createElement('script');sc.src='https://publish.twitter.com/oembed?omit_script=1&callback='+cb+'&url='+encodeURIComponent('https://x.com/'+m[1]+'/status/'+m[2]);sc.onerror=function(){fail('ما لقينا التغريدة. تأكد إنها منشورة وإن حسابك عام.');};document.head.appendChild(sc);setTimeout(function(){fail('ما قدرنا نتحقق الحين، جرب بعد شوي.');},9000);}

var GN={'رفع-طلب-التنفيذ-والتبليغ':'01','دليل-الإفصاح-في-التنفيذ':'02','تتبع-الأموال-والاستجواب':'03','الحجز-وتحويل-المبالغ':'04','منع-السفر-والغرامة-والحبس':'05','الإحالة-الجزائية-في-التنفيذ':'06','إبطال-تصرفات-المدين':'07','التنفيذ-على-الشركات-والشركاء':'08','بيع-المركبة-والعقار-المحجوز':'09','رفض-الطلب-والتظلم':'10'};
var TV={a:['7711806243949546759','أكثر من 660 ألف مشاهدة'],b:['7712184207828831506','أكثر من 210 ألف مشاهدة'],c:['7711085112837950721','أكثر من 140 ألف مشاهدة']};
function proof(m,s,anchor){if(m.querySelector('.hq-pvw'))return;var n=GN[s]||(s.indexOf('المنفذ-ضده')>-1?'11':(s.indexOf('حزمة')>-1?'03':null));if(!n)return;
 var v=(n=='02'||n=='03')?TV.b:((n=='05'||n=='11')?TV.c:TV.a);
 var d=document.createElement('div');d.className='hq-pvw';d.innerHTML='<b>صفحة من داخل الدليل</b><img loading="lazy" alt="صفحة من الدليل" src="https://raw.githubusercontent.com/abdulrhmanalharbi11/hoqoqi-assets/09e8228/pvw/'+n+'.jpg"><small class="hq-dc">الأدلة توعوية، تشرح لك الإجراء وتبين لك وين يكون الخطأ عادة. وما تغني عن استشارة محامٍ مرخّص في موضوعك.</small>';
 anchor.before(d);}
function shareBox(m,s,buy,dg){if(m.querySelector('.hq-sh'))return;var lab=[...m.querySelectorAll('span,p,div')].filter(function(e){return !e.children.length&&/مشاركة الخدمة/.test(e.textContent)})[0];var row=lab&&lab.parentElement;
 var t=((m.querySelector('h1')||{}).innerText||document.title).trim();var u=location.origin+location.pathname;
 var line=!dg?'خدمة من حقوقي، ومعها سؤالك على واتساب.':s.indexOf('المنفذ-ضده')>-1?'دليل للي جاه تبليغ تنفيذ: وش يلزمه في أول أيام، وكيف يفصح بدون ما يضر نفسه.':'يشرح وش تكتب في ناجز خطوة خطوة، بصور من ناجز والمادة اللي يقوم عليها كل طلب.';
 var txt=t+'\n'+line;var e=encodeURIComponent;
 var L=[['wa','واتساب','https://wa.me/?text='+e(txt+'\n'+u)],['x','إكس','https://twitter.com/intent/tweet?text='+e(txt)+'&url='+e(u)],['tg','تيليجرام','https://t.me/share/url?url='+e(u)+'&text='+e(txt)],['ln','نسخ الرابط','']];
 var d=document.createElement('div');d.className='hq-sh';d.innerHTML=(dg?'<b>تعرف أحد حقه واقف في التنفيذ؟</b><small>أرسل له الدليل. وإذا نشرته في إكس، الصق رابط تغريدتك تحت ويطلع لك كود خصم 20%</small>':'<b>تعرف أحد يحتاج هالخدمة؟</b><small>أرسلها له. وإذا نشرتها في إكس، الصق رابط تغريدتك تحت ويطلع لك كود خصم 20%</small>')+'<div class="bt">'+L.map(function(l){return '<a data-k="'+l[0]+'"'+(l[2]?' href="'+l[2]+'" target="_blank" rel="noopener"':' role="button"')+'><svg viewBox="0 0 24 24">'+SV[l[0]]+'</svg>'+l[1]+'</a>'}).join('')+'</div><div class="vf"><input type="url" inputmode="url" placeholder="الصق رابط تغريدتك هنا"><button type="button">تحقق</button></div><div class="er"></div><div class="cd">كودك: <code></code><button type="button" class="cp">انسخه</button><br>اكتبه في السلة قبل الدفع، ويصلح مرة وحدة.</div>';
 d.addEventListener('click',function(ev){var a=ev.target.closest('a[data-k]');var cp=ev.target.closest('.cp');var vb=ev.target.closest('.vf button');
  if(cp){try{navigator.clipboard.writeText(atob('U0hBUkUyMA=='));cp.textContent='انتسخ';}catch(x){}return;}
  if(vb){verifyX(d,t);return;}
  if(a&&a.dataset.k=='ln'){ev.preventDefault();try{navigator.clipboard.writeText(t+'\n'+u);a.lastChild.textContent='انتسخ';}catch(x){}}});
 if(row){row.style.display='none';row.after(d);}else (buy.closest('form')||buy.parentNode).after(d);proof(m,s,d);}
function run(){try{hsFix();waFix();drawer();nav();hidePaused();if(/^\/?$/.test(location.pathname))home();product();}catch(e){}}
setInterval(run,800);document.addEventListener('click',function(){setTimeout(drawer,60);setTimeout(drawer,400);},true);run();
})();

;(function(){function fx(){document.querySelectorAll('a[href^="tel:"]').forEach(function(a){if(a.dataset.hqw)return;a.dataset.hqw=1;a.href='https://wa.me/966112479970';a.textContent='واتساب 0112479970';a.dir='rtl';var li=a.closest('li');var sv=li&&li.querySelector('svg');if(sv)sv.outerHTML='<svg viewBox="0 0 24 24" class="size-4" fill="#25D366" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.7 0-3.4-.5-4.9-1.3l-.4-.2-3.6 1 1-3.5-.2-.4C2.9 15.8 2.4 14 2.4 12.2 2.4 6.9 6.7 2.6 12 2.6s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6zM12 .8C5.7.8.6 5.9.6 12.2c0 2 .5 4 1.5 5.7L.5 23.2l5.4-1.4c1.7.9 3.6 1.4 5.6 1.4 6.3 0 11.4-5.1 11.4-11.4S18.3.8 12 .8z"/></svg>';});}
fx();setTimeout(fx,1500);setTimeout(fx,4000);})();

;(function(){var PR={'رفع-طلب-التنفيذ-والتبليغ':49,'دليل-الإفصاح-في-التنفيذ':49,'تتبع-الأموال-والاستجواب':59,'الحجز-وتحويل-المبالغ':59,'منع-السفر-والغرامة-والحبس':59,'الإحالة-الجزائية-في-التنفيذ':69,'إبطال-تصرفات-المدين':79,'التنفيذ-على-الشركات-والشركاء':79,'بيع-المركبة-والعقار-المحجوز':59,'رفض-الطلب-والتظلم':49,'عليك-طلب-تنفيذ-دليل-المنفذ-ضده':49,'دليل-قبل-ما-تسلف':79};
function px(){document.querySelectorAll('#hq-st a[href*="/products/"],#hq-pb a[href*="/products/"],#hq-tk a[href*="/products/"],#hq-mx a[href*="/products/"]').forEach(function(a){if(a.dataset.pr)return;var s=decodeURIComponent(a.pathname).split('/products/')[1];var p=PR[s];if(!p)return;a.dataset.pr=1;var b=document.createElement('span');b.className='hq-prc';b.textContent=p+' ريال';var t=[...a.querySelectorAll('*')].reverse().find(function(e){return !e.children.length&&/‹/.test(e.textContent)});(t||a).before?(t?t.before(b):a.appendChild(b)):0;});}
var st=document.createElement('style');st.textContent='.hq-prc{display:inline-block;background:#F3E7CF;color:#6B4A2E;font-size:12.5px;font-weight:700;border-radius:999px;padding:2px 10px;margin:0 6px;vertical-align:middle}';document.head.appendChild(st);
px();setTimeout(px,1500);setTimeout(px,4000);})();

/* ===== v2: home chooser+search (flag ?v2=1) + header search ===== */
;(function(){
var P='/products/',WA='https://wa.me/966112479970?text=',IM='https://cdn.jsdelivr.net/gh/abdulrhmanalharbi11/hoqoqi-assets@27a746f/pth/img';
var A=[
 ['ما عندي إلا حوالة ومحادثة','نقول لك من وين تبدأ: صلح في تراضي أو دعوى في ناجز','wa','السلام عليكم، لي فلوس عند شخص وما عندي إلا حوالة ومحادثة','سلف سلفه سلفته سلفت سلفني قرض دين فلوس حواله محادثه واتساب رجع يرجع رجعها عطاني يعطيني دفع يدفع سدد يسدد بلكني حظرني'],
 ['عندي حكم أو سند لأمر وأبي أرفع تنفيذ','وش تكتب في ناجز عشان ما ينرد طلبك','رفع-طلب-التنفيذ-والتبليغ',49,'01','شيك سند كمبياله حكم عقد ارفع طلب تنفيذ ناجز'],
 ['رفعت تنفيذ والمدين ما سدد','كيف تلزمه يفصح عن أمواله، ووش تسوي بعدها','دليل-الإفصاح-في-التنفيذ',49,'02','افصاح سدد يسدد دفع اموال مماطل يماطل'],
 ['أحس إنه مخبّي فلوسه','وش يعتبر قرينة، وكيف تطلب تتبع أمواله واستجوابه','تتبع-الأموال-والاستجواب',59,'03','مخبي يخفي هرب حول باسم زوجته اخوه تتبع استجواب كاش'],
 ['ما عاد فيه حبس، كيف آخذ فلوسي؟','متى يوصل المدين للنيابة، ووش تقدم عشان يتحرك','الإحالة-الجزائية-في-التنفيذ',69,'06','حبس سجن ما فيه حبس النظام الجديد نيابه يتحرك يضغط جزائي جريمه احاله يتلاعب'],
 ['انرفض طلبي','كيف تعرف سبب الرفض ووش تقدم بعده','رفض-الطلب-والتظلم',49,'10','رفض مرفوض تظلم اعتراض حفظ'],
 ['أبي الطريق كامل من أوله','عشرة أدلة تمشيك من رفع الطلب لين يوصلك حقك','حقك-عند-المدين-حزمة-طالب-التنفيذ',399,'BB','كل الادله خطوات البدايه حزمه'],
 ['أبي أحد يتابع التنفيذ عني','ندرس طلبك ونحدد وين تعطل، ونكتب الطلبات اللي تحرّكه','تحصيل-حكم-أو-سند',4900,'Z:6c5456e9-62bf-4335-88ea-3b767e5ac14a.webp','تابع عني يتولى محامي تحصيل متابعه طلب تنفيذ واقف']];
var B=[
 ['جاني تبليغ بطلب تنفيذ','وش يلزمك في أول خمسة أيام، وكيف تحمي نفسك','عليك-طلب-تنفيذ-دليل-المنفذ-ضده',49,'11','علي تنفيذ تبليغ منفذ ضده راتبي مطالب سجن'],
 ['علي منع سفر أو إيقاف خدمات','نرفع لك الطلب المناسب لرفعه','رفع-منع-السفر-وإيقاف-الخدمات',990,'Z:515591a5-329f-4bbb-ac77-ec5ea6c7d19b.webp','سفر منع ايقاف خدمات موقوف تعامل'],
 ['ما عندي أسدد وأبي أقفل الطلب','نكتب لك طلب الإنهاء وترفعه بنفسك، أو نتولاه عنك كامل بخدمة الإنهاء','ما-عندك-شي-إنهاء-طلب-التنفيذ-1',590,'Z:b12b5427-73f7-4b6f-affc-0b93c72da0fb.webp','اعسار ما عندي انهاء اقفل مفلس']];
var C=[
 ['لقيت له حساب أو راتب','وش ينحجز منه، وكيف يتحول المبلغ لك','الحجز-وتحويل-المبالغ',59,'04','حجز حساب راتب بنك تحويل'],
 ['مضت المدة وما سدد','متى يصدر منع السفر والغرامة','منع-السفر-والغرامة-والحبس',59,'05','منع سفر غرامه حبس سجن مهله'],
 ['باع أو وهب أملاكه','كيف تطلب إبطال تصرفه','إبطال-تصرفات-المدين',79,'07','باع وهب تنازل ابطال صوري'],
 ['مدينك شركة أو شريك','متى توصل لحصصه وأرباحه','التنفيذ-على-الشركات-والشركاء',79,'08','شركه شريك مدير سجل تجاري مؤسسه'],
 ['انحجز له سيارة أو عقار','كيف يتم البيع ووش دورك','بيع-المركبة-والعقار-المحجوز',59,'09','سياره مركبه عقار ارض بيت مزاد بيع'],
 ['ما عاد أسلّف أحد؟','إذا ما سدد: تنفذ على طول، ومال يُباع لك قبل غيرك','دليل-قبل-ما-تسلف',79,'12','سلفه اسلف قرض ضمان رهن كفيل تقسيط اجل'],
 ['مبلغ كبير بتسلّفه؟','نربط حقك برهن وسند قبل ما تحوّل','اربط-حقك-بضمان',1490,'13','رهن ضمان مبلغ كبير مقاول شريك'],
 ['جلستك قريبة وخصمك قدّم مذكرة؟','نقرأ مذكرته ونكتب ردك بالمادة والمستند','مذكرة-في-قضيتك',2500,'Z:49748915-b12a-4cbe-af61-0c872e2f4b50.webp','مذكره جلسه قضيه خصم رد دعوى محكمه جوابيه']];
function N(x){return (x||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ً-ْ]/g,'')}
function on(){try{if(/[?&]v2=1/.test(location.search))localStorage.removeItem('hqv2');if(/[?&]v2=0/.test(location.search))localStorage.hqv2='0';return localStorage.hqv2!=='0'}catch(e){return !/v2=0/.test(location.search)}}
var PN={"رفع-طلب-التنفيذ-والتبليغ": "دليل رفع طلب التنفيذ", "دليل-الإفصاح-في-التنفيذ": "دليل الإفصاح", "تتبع-الأموال-والاستجواب": "دليل تتبع الأموال والاستجواب", "الإحالة-الجزائية-في-التنفيذ": "دليل الإحالة الجزائية", "رفض-الطلب-والتظلم": "دليل الرفض والتظلم", "حقك-عند-المدين-حزمة-طالب-التنفيذ": "الأدلة العشرة لطالب التنفيذ", "عليك-طلب-تنفيذ-دليل-المنفذ-ضده": "دليل المنفذ ضده", "رفع-منع-السفر-وإيقاف-الخدمات": "خدمة رفع منع السفر وإيقاف الخدمات", "ما-عندك-شي-إنهاء-طلب-التنفيذ-1": "خدمة طلب إنهاء التنفيذ", "الحجز-وتحويل-المبالغ": "دليل الحجز وتحويل المبالغ", "منع-السفر-والغرامة-والحبس": "دليل منع السفر والغرامة والحبس", "إبطال-تصرفات-المدين": "دليل إبطال تصرفات المدين", "التنفيذ-على-الشركات-والشركاء": "دليل التنفيذ على الشركات والشركاء", "بيع-المركبة-والعقار-المحجوز": "دليل البيع", "دليل-قبل-ما-تسلف": "دليل قبل ما تسلّف", "اربط-حقك-بضمان": "خدمة اربط حقك بضمان", "تحصيل-حكم-أو-سند": "خدمة تحصيل حقك", "مذكرة-في-قضيتك": "خدمة مذكرة في قضيتك"};
function card(o){var a=document.createElement('a');a.className='hqc';if(o[2]==='wa'){a.href=WA+encodeURIComponent(o[3]);a.innerHTML='<i class="ic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#2E1F14" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V16h0.5A2.5 2.5 0 0 1 4 13.5z"/><circle cx="9" cy="10" r=".9" fill="#E3A92B" stroke="none"/><circle cx="12" cy="10" r=".9" fill="#E3A92B" stroke="none"/><circle cx="15" cy="10" r=".9" fill="#E3A92B" stroke="none"/></svg></i><div><b>'+o[0]+'</b><span>'+o[1]+'</span></div><em class="w">واتساب</em>'}else{a.href=P+o[2];a.innerHTML=(o[4]?'<img decoding="async" alt="" src="'+(o[4].indexOf('Z:')===0?'https://img.zid.store/img/w=128,h=128,q=80,fit=cover/https://media.zid.store/a34ff86a-fdc9-4d60-8479-544e73a22e64/'+o[4].slice(2):IM+o[4]+'.jpg')+'">':'<i class="ic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#2E1F14" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 11h6M9.5 14h6M9.5 17h3.5"/><path d="M14.5 17.5l1.3 1.3 2.4-2.6" stroke="#E3A92B" stroke-width="1.6"/></svg></i>')+'<div><b>'+o[0]+'</b>'+(PN[o[2]]?'<i class="pn">'+PN[o[2]]+'</i>':'')+'<span>'+o[1]+'</span></div><em>'+o[3]+' ريال</em>'}return a}
var HQBANK={
a0:['سلفت واحد وما رجع فلوسي','كيف ارفع على شخص ما سدد لي وما عندي حكم','صاحبي اخذ مني فلوس ويتهرب','سلفت صاحبي وماعطاني','عطيته فلوس وما رجعها','قرضته وما سدد','ابي فلوسي من صديقي','حولت له مبلغ وما رجعه','عندي حواله بس','عندي محادثه واتساب انه بيرجع','ما عندي اوراق بس تحويل بنكي','واحد ماخذ مني فلوس وحظرني','بلكني وما رجع الفلوس','كيف ارجع فلوسي بدون عقد','دين بدون سند','ما كتبنا عقد','اخذ مني مبلغ ويماطل','وعدني يسدد وما سدد وما عندي حكم','كيف اشتكي على واحد ماخذ فلوسي','ابي ارفع عليه قضيه فلوس','مطالبه ماليه','تراضي صلح','ابي اقاضيه','نصب علي','ما رد علي وماخذ فلوسي','قريبي ما رجع الدين','اخوي ما رجع الفلوس','زميلي اقترض مني','ابي حقي من واحد'],
a1:['عندي حكم وابي انفذه','عندي سند لامر','عندي شيك راجع','شيك بدون رصيد','كمبياله','عندي عقد موثق','ابي ارفع طلب تنفيذ','كيف ارفع تنفيذ في ناجز','صدر لي حكم وما نفذ','حكم نهائي ابي فلوسي','طلب تنفيذ جديد','سند تنفيذي','ورقه موقعه منه','اقرار بالدين في ناجز','عقد ايجار موثق والمستاجر ما دفع','مستاجر ما يدفع الايجار','ايجار متاخر','كيف ابدا التنفيذ','وش الاوراق المطلوبه للتنفيذ','ابي انفذ حكم'],
a2:['رفعت تنفيذ وما سدد','بلغته وما دفع','مضت الخمسه ايام وما سدد','المدين يماطل','ما افصح عن امواله','امتنع عن الافصاح','ما يرد على التنفيذ','طلبي في التنفيذ واقف','التنفيذ ما تحرك','كيف الزمه يدفع','ما عنده شي يقول','يقول ما عندي','كيف اعرف امواله','ابي اعرف وش يملك','وين الاموال','المدين ميت قلب ما يدفع','متى ينحجز عليه','وش الخطوه بعد التبليغ'],
a3:['مخبي فلوسه','يخفي امواله','حول امواله باسم زوجته','حط الاملاك باسم اخوه','يشتغل باسم غيره','يستلم راتبه كاش','عنده فلوس بس مخبيها','يهرب امواله','تتبع الاموال','استجواب المدين','كيف اثبت انه يخفي','عنده سيارات باسم غيره','قرائن الاخفاء','سجل تجاري باسم امه','مؤسسه باسم غيره','يتحايل','يلعب علي'],
a4:['ما فيه حبس','ما عاد فيه سجن','النظام الجديد الغى الحبس','كيف اخذ فلوسي بدون سجن','وش البديل عن الحبس','ابيه ينسجن','يدخل السجن','ينسجن لو ما سدد','حبس المدين','النيابه','بلاغ جزائي','احاله للنيابه','جريمه اخفاء','عقوبه المماطل','وزير العدل الحبس','كيف اضغط عليه','يتعمد ما يسدد'],
a5:['انرفض طلبي','رفضوا الطلب','طلبي مرفوض','حفظ الطلب','الدائره رفضت','سبب الرفض','تظلم','اعتراض على قرار التنفيذ','قرار القاضي ضدي في التنفيذ','ردو طلبي','كيف اتظلم','شكوى على الدائره','الطلب انحفظ'],
a6:['ابي كل شي من البدايه','ما ادري وش اسوي','ابي الطريق كامل','كل الادله','دليل شامل للتنفيذ','من الالف للياء','ابدا من الصفر','خطوات التنفيذ كلها','ابي افهم التنفيذ كامل','حزمه الادله'],
b0:['جاني تبليغ بطلب تنفيذ','وصلني تبليغ','علي تنفيذ','علي طلب تنفيذ','رفعو علي تنفيذ','وش اسوي اذا علي تنفيذ','عندي خمسه ايام','بيحجزون راتبي','بيوقفون خدماتي','بيمنعوني من السفر','علي دين وما اقدر اسدد','انا المدين','انا منفذ ضده','وش يصير لو ما سددت','هل بنسجن','ابي اقسط','تسويه مع الدائن','جاني اشعار من ناجز','الافصاح عن اموالي'],
b1:['علي منع سفر','ممنوع من السفر','ابي ارفع منع السفر','ايقاف خدمات','خدماتي موقوفه','منع التعامل المالي','حسابي محجوز ابي ارفعه','ابي اسافر وعلي منع','رفع الايقاف','ايقاف عن العمل بسبب التنفيذ','خدمات موقوفه من سنين'],
b2:['ما عندي اسدد','ما اقدر ادفع','معسر','اعسار','ابي اقفل الطلب','انهاء طلب التنفيذ','ما عندي اموال','افلست','راتبي ما يكفي','مديون وما عندي','ابي اسكر التنفيذ','انتهاء التنفيذ لعدم الاموال'],
c0:['لقيت له حساب','حساب المدين فيه فلوس','عنده رصيد في البنك','له راتب من جهه حكوميه','حجز الحساب','حجز الراتب','كم ينحجز من الراتب','تحويل المبلغ المحجوز','فلوس محجوزه ابيها تتحول لي','حجزوا على حسابه','الحجز على الاموال','حجز تحفظي'],
c1:['ابي امنعه من السفر','منع سفر المدين','الغرامه اليوميه','غرامه على المدين','مضت المده وما سدد','وش يصير بعد المهله','ابي اوقف خدماته'],
c2:['باع بيته عشان ما ينحجز','وهب املاكه','تنازل عن الارض لولده','نقل الملكيه لغيره','ابطال التصرف','بيع صوري','باع سيارته بعد القضيه','هرب الاملاك قبل الحكم'],
c3:['مدين شركه','شركه ما تسدد','الشريك ما يسدد','الشركه قفلت','فتح سجل جديد','المالك فتح شركه ثانيه','مسؤوليه المدير','حصص الشريك','ارباح الشريك','مؤسسه فرديه','سجل تجاري'],
c5:['ما عاد اسلف احد','كيف اضمن حقي قبل ما اسلف','ابي اسلف صاحبي','بسلف قريبي','كيف اخذ ضمان قبل السلفه','ابي رهن','رهن سياره','رهن عقار','اضمن فلوسي','كيف اكتب سند سلفه','سند لامر نافذ','ابي كفيل على السلفه','ابيع بالتقسيط','ابيع بالاجل','قبل ما اسلف','وش اسوي قبل اقرض احد'],
a7:['ابي احد يتابع التنفيذ عني','ابي محامي يحصل حقي','طلبي واقف من شهور','تتولون التنفيذ عني','ابي احد يتابع الطلب'],
c7:['عندي جلسه','خصمي قدم مذكره','ابي مذكره رد','ابي احد يكتب مذكره','عندي قضيه في المحكمه','جلستي قريبه'],
c6:['مبلغ كبير ابي اسلفه','ابي اضمن مبلغ كبير','رهن عقار لضمان دين','ابي احد يرتب لي الرهن','توثيق قرض كبير','شريك ابي اضمن حقي','مقاول بياخذ دفعه مقدمه','ابي ضمان على المقاول'],
c4:['انحجزت سيارته','عقار محجوز','بيع المزاد','مزاد التنفيذ','بيع العقار المحجوز','بيع السياره المحجوزه','ارضه محجوزه'],
d0:['فصلوني','انفصلت','فصل تعسفي','انهاء عقد','مكافاه نهايه الخدمه','مكافاتي ناقصه','مستحقاتي','راتبي متاخر','انذار غياب','استقلت','قضيه عماليه','دعوى عماليه','حقوقي عند الشركه','الكفيل ما عطاني حقي'],
d1:['عقد عمل','عقود موظفين','ابي عقد لموظف','فتره التجربه','صاحب منشاه','لائحه تنظيم العمل','موظفي بيستقيل'],
d2:['كمبياله','كمبيالات','سند لامر','سندات ورقيه','نافذ','توثيق سند','ابي اوثق سند'],
d3:['ورث','تركه','ميراث','قسمه التركه','الورثه مختلفين','ورث معطل','واحد من الورثه رافض','ابي نصيبي من الورث','حصر ورثه','بيت الورث','وصيه','ارتب املاكي'],
d4:['ابي محامي','توكيل محامي','ابي احد يترافع عني','محامي مرخص'],
d5:['صلح','ابي اتصالح','تسويه وديه','اتفاق مع خصمي'],
d6:['قضيه في المحكمه','عندي جلسه','صحيفه دعوى','مذكره','حكم ضدي ابي اعترض','استئناف','دعوى تجاريه','ابي استشاره']
};
function hqN2(s){return (s||'').replace(/[ً-ْـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ـ/g,'').replace(/[^ء-ي0-9 ]/g,' ').replace(/(.)\1{2,}/g,'$1').replace(/\s+/g,' ').trim()}
var HQSTOP={'و':1,'في':1,'من':1,'على':1,'علي':0,'عن':1,'الى':1,'ال':1,'او':1,'ثم':1,'انا':1,'هو':1,'هي':1,'ابي':1,'ابغى':1,'ابغي':1,'وش':1,'كيف':1,'ليش':1,'هل':1,'يا':1,'لو':1,'اذا':1,'مع':1,'بس':1,'اللي':1,'الي':1,'هذا':1,'ذا':1,'عشان':1,'لان':1,'قد':1,'كل':1};
function hqStem(w){w=w.replace(/^(وال|بال|كال|فال|لل|ال)(?=..)/,'');w=w.replace(/^(و|ف|ب)(?=...)/,'');w=w.replace(/(ها|هم|كم|نا|ني|ته|تها|يه|ين|ون|ات|ه)$/,function(m){return w.length-m.length>=3?'':m});return w}
function hqFeat(s){var t=hqN2(s),f={};t.split(' ').forEach(function(w){if(!w||HQSTOP[w]===1)return;var neg=/^ما(?=...)/.test(w);if(neg){f['w:ما']=(f['w:ما']||0)+1;w=w.slice(2)}var st=hqStem(w);f['w:'+st]=(f['w:'+st]||0)+2;var g='#'+st+'#';for(var i=0;i<g.length-2;i++){var k='g:'+g.substr(i,3);f[k]=(f[k]||0)+1}});return f}
var HQIDX=null;
function hqBuild(bank){var docs=[],df={};Object.keys(bank).forEach(function(id){bank[id].forEach(function(p){var f=hqFeat(p);docs.push([id,f]);for(var k in f)df[k]=(df[k]||0)+1})});var N=docs.length,idf={};for(var k in df)idf[k]=Math.log(1+N/df[k]);docs=docs.map(function(d){var v={},n=0;for(var k in d[1]){v[k]=d[1][k]*idf[k];n+=v[k]*v[k]}return [d[0],v,Math.sqrt(n)||1]});return {docs:docs,idf:idf}}
function hqSem(q,bank){if(!HQIDX)HQIDX=hqBuild(bank);var f=hqFeat(q),v={},n=0;for(var k in f){var w=f[k]*(HQIDX.idf[k]||0);if(w){v[k]=w;n+=w*w}}n=Math.sqrt(n);if(!n)return [];var best={};HQIDX.docs.forEach(function(d){var s=0;for(var k in v)if(d[1][k])s+=v[k]*d[1][k];s=s/(n*d[2]);if(!best[d[0]]||s>best[d[0]])best[d[0]]=s});return Object.keys(best).map(function(id){return [id,best[id]]}).sort(function(a,b){return b[1]-a[1]})}
var D=[
['فُصلت أو مستحقاتك ناقصة؟','نراجع موقفك ونحسب مستحقاتك، باستشارات عمالية مرخّصة','wa','السلام عليكم، عندي موضوع عمالي.\nوش صار: \nتاريخ انتهاء العلاقة: \nوقّعت مخالصة؟ ','فصل فصلوني مفصول انهاء عقد استقاله مكافاه نهايه خدمه مستحقات راتب متاخر انذار غياب تعويض عمالي عمل كفيل منشاه'],
['صاحب منشأة وتبي عقود عمل؟','نصيغ عقود العمل لفريقك ونراجعها قبل التوقيع','wa','السلام عليكم، عندي منشأة وأبي عقود عمل.\nعدد الموظفين تقريباً: \nنشاط المنشأة: ','عقد عمل عقود موظفين منشاه شركه توظيف فتره تجربه لائحه'],
['عندك كمبيالات أو سندات لأمر؟','نوثّقها ونجهّز طلب التنفيذ قبل تفوت المهلة','wa','السلام عليكم، عندي سندات لأمر أو كمبيالات.\nعددها ومبلغها تقريباً: \nورقية أو في نافذ؟ ','كمبياله كمبيالات سند لامر سندات ورقيه نافذ توثيق مهله'],
['ورث معطل أو تبي ترتّب أملاكك؟','نرتّب قسمة التركة، أو انتقال أملاكك قبل لا تصير قضية','wa','السلام عليكم، موضوعي ورث.\nوش الوضع باختصار: \nعدد الورثة تقريباً: ','ورث ورثه تركه قسمه وصيه ابوي امي اخواني عقار ورث معطل'],
['تحتاج محامي؟','نوكّل لك محامياً مرخّصاً مختصاً بقضيتك','wa','السلام عليكم، أبي توكيل محامي.\nنوع القضية: \nفيه جلسة قريبة؟ ','محامي توكيل ترافع وكيل قضيه'],
['تبي تتصالح مع خصمك؟','نرتّب لك طريق الصلح ونكتب اتفاقه','wa','السلام عليكم، أبي أرتب صلح.\nبيني وبين: \nموضوع الخلاف: ','صلح تصالح تسويه اتفاق ودي خلاف'],
['عندك قضية أو جلسة؟','راسلنا بموعد الجلسة ونوجهك','wa','السلام عليكم، عندي قضية في المحكمة.\nنوعها: \nموعد الجلسة: ','قضيه جلسه محكمه دعوى مذكره حكم اعتراض استئناف']];

function topicBox(ls){var T=[['نزاع تجاري','نزاع تجاري'],['أحتاج توكلون لي محامي','أحتاج توكلون لي محامي'],['خلاف في عقار','خلاف في عقار'],['كمبيالات أو سندات لأمر','عندي كمبيالات أو سندات لأمر'],['ورث معطل','ورث معطل'],['مشكلة قانونية في وظيفتي','مشكلة قانونية في وظيفتي'],['عقود عمل لمنشأتي','أبي عقود عمل لمنشأتي'],['أبي أتصالح مع خصمي','أبي أتصالح مع خصمي'],['عندي قضية أو جلسة','عندي قضية أو جلسة']],sel=null;
ls.innerHTML='<div class="hqtb"><b>وش موضوعك؟</b><div class="ch">'+T.map(function(x,i){return '<button type="button" data-i="'+i+'">'+x[0]+'</button>'}).join('')+'</div><textarea rows="3" placeholder="اكتب باختصار وش صار، ومتى"></textarea><a class="go" target="_blank" rel="noopener">أرسل لنا على واتساب</a><p>نقرأ رسالتك ونرد عليك بالخطوة المناسبة لموضوعك.</p></div>';
var bx=ls.firstChild,ta=bx.querySelector('textarea'),go=bx.querySelector('.go');
function upd(){var n=ta.value.trim().length,ok=sel!==null&&n>=15;go.classList.toggle('on',ok);go.textContent=sel===null?'اختر موضوعك من فوق':n<15?'اكتب سطر عن موضوعك (باقي '+(15-n)+' حرف)':'أرسل لنا على واتساب';go.href=ok?WA+encodeURIComponent('السلام عليكم، '+T[sel][1]+'.\n'+ta.value.trim()):'javascript:void 0'}
bx.querySelectorAll('.ch button').forEach(function(b){b.onclick=function(){sel=+b.dataset.i;bx.querySelectorAll('.ch button').forEach(function(x){x.classList.toggle('on',x===b)});upd();ta.focus()}});
ta.oninput=upd;go.onclick=function(e){if(!go.classList.contains('on')){e.preventDefault();(sel===null?bx.querySelector('.ch'):ta).classList.add('need');setTimeout(function(){bx.querySelectorAll('.need').forEach(function(n){n.classList.remove('need')})},900);return}try{clarity('set','hq_topic',T[sel][0]);clarity('event','hq_topic_send')}catch(x){}};upd();
if(!document.getElementById('hqtb-css')){var st=document.createElement('style');st.id='hqtb-css';st.textContent='.hqtb{background:#fff;border:1px solid #EADFD0;border-radius:18px;padding:16px 14px}.hqtb b{display:block;font-size:16.5px;color:#2E1F14;margin-bottom:10px}.hqtb .ch{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px;border-radius:12px;transition:box-shadow .2s}.hqtb .ch button{border:1px solid #E2D4C2;background:#FBF7F1;color:#5A3A28;border-radius:999px;padding:8px 13px;font:inherit;font-size:14px}.hqtb .ch button.on{background:#5A3A28;color:#fff;border-color:#5A3A28}.hqtb textarea{width:100%;box-sizing:border-box;border:1px solid #E2D4C2;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;resize:none;background:#FFFDF9}.hqtb .need{box-shadow:0 0 0 2px #C0392B}.hqtb .go{display:block;text-align:center;margin-top:10px;padding:13px;border-radius:999px;background:#CFC6BC;color:#fff!important;font-weight:700;text-decoration:none}.hqtb .go.on{background:#1FAF5A}.hqtb p{font-size:12.5px;color:#9A8676;text-align:center;margin:8px 0 0}';document.head.appendChild(st)}}
function pick(id){var m={a:A,b:B,c:C,d:D}[id[0]];return m&&m[+id.slice(1)]}
var hqLT;function hqLog(q,n){clearTimeout(hqLT);hqLT=setTimeout(function(){try{if(window.clarity){clarity('set','hq_q',q.slice(0,60));clarity('event',n?'hq_search':'hq_search_nohit')}}catch(e){}},1500)}
document.addEventListener('click',function(e){try{var a=e.target.closest&&e.target.closest('a[href*="/products/"],[data-tab],button');if(a&&window.clarity){var k=a.href?decodeURIComponent(a.pathname.split('/')[2]||''):(a.textContent||'').trim();clarity('set','hq_click',k.slice(0,60));clarity('event','hq_click')}}catch(x){}},true);
function search(q){var _r=search0(q);if(hqN2(q).length>=2)hqLog(q,_r.length);return _r}
function search0(q){var qq=hqN2(q);if(qq.length<2)return [];var r=hqSem(qq,HQBANK);if(!r.length||r[0][1]<0.28)return [];var top=r[0][1],out=[];r.forEach(function(x){var o=pick(x[0]);if(o&&x[1]>=0.28&&x[1]>=top*0.55&&out.length<4)out.push(o)});if(out[0]===A[0])[A[1],A[2]].forEach(function(o){if(out.indexOf(o)<0&&out.length<4)out.push(o)});return out}
function render(box,list,q){box.innerHTML='';list.forEach(function(o){box.appendChild(card(o))});if(q&&!list.length)box.appendChild(card(['ما لقينا شي يطابق «'+q+'»','اكتب لنا وضعك في واتساب ونقول لك وش يناسبك','wa','السلام عليكم، أبحث عن: '+q]))}
function build(){var hero=document.getElementById('hq-hero'),hs=document.getElementById('hq-hs');if(!hero||!hs||document.getElementById('hq-v2'))return;
 document.body.classList.add('hqv2');
 var h1=hero.querySelector('h1');if(h1){h1.textContent='لك فلوس عند أحد؟ أو عليك تنفيذ؟';(function hide(el){[...el.children].forEach(function(c){if(c.contains(h1)){if(c!==h1)hide(c)}else c.style.display='none'})})(hero);}
 var hh=hs.querySelector('.hq-hs-h');if(hh)hh.textContent='وش وضعك؟';
 var inp=hs.querySelector('input');var PH=['جاني تبليغ بتنفيذ','رفعت تنفيذ وما سدد','ما فيه حبس، كيف آخذ فلوسي؟','مخبّي فلوسه باسم غيره','علي منع سفر'],pi=0;inp.placeholder=PH[0];setInterval(function(){if(document.activeElement!==inp&&!inp.value){pi=(pi+1)%PH.length;inp.placeholder=PH[pi]}},2600);
 var v=document.createElement('div');v.id='hq-v2';
 v.innerHTML='<div class="tg"><button data-t="a" class="on">لي فلوس عند أحد</button><button data-t="b">علي تنفيذ</button><button data-t="d">موضوع ثاني</button></div><div class="ls"></div><div class="nfw"></div><p class="tr">دفع آمن بمدى وفيزا · الملف يوصلك فور الدفع · سؤالك على واتساب بعد الشراء</p><p class="dc">الأدلة توعوية وما تغني عن استشارة محامٍ مرخّص في موضوعك.</p>';
 inp.closest('.hq-bl-s').after(v);var nfc=card(['ما لقيت وضعك؟','اكتب لنا وضعك في واتساب، ونقول لك وش يناسبك','wa','السلام عليكم، وضعي ما لقيته في الموقع:']);nfc.classList.add('nf2');v.querySelector('.nfw').appendChild(nfc);var ls=v.querySelector('.ls'),tg=v.querySelector('.tg'),cur='a';
 function sel(t){cur=t;tg.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)});var nw=v.querySelector('.nfw');if(nw)nw.style.display=t==='d'?'none':'';if(t==='d'){topicBox(ls);return}render(ls,t==='a'?A:B)}
 tg.querySelectorAll('button').forEach(function(b){b.onclick=function(){inp.value='';tg.hidden=false;sel(b.dataset.t)}});sel('a');
 var stop=function(e){e.stopImmediatePropagation()};
 inp.addEventListener('input',function(e){e.stopImmediatePropagation();var q=inp.value.trim();if(q.length<2){tg.hidden=false;sel(cur);return}tg.hidden=true;render(ls,search(q),q)},true);
 inp.addEventListener('focus',function(){setTimeout(function(){hs.scrollIntoView({behavior:'smooth',block:'start'})},250)});
 hero.querySelectorAll('a,button').forEach(function(b){var t=(b.innerText||'').trim();if(/لي حق|لي فلوس/.test(t)){b.textContent='لي فلوس عند أحد';b.onclick=function(e){e.preventDefault();sel('a');hs.scrollIntoView({behavior:'smooth'})}}else if(/^علي/.test(t)){b.onclick=function(e){e.preventDefault();sel('b');hs.scrollIntoView({behavior:'smooth'})}}});
}
var css='.hqc .pn{display:block;font-style:normal;font-size:11.5px;color:#B07A1E;margin:1px 0 2px}.hqc{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #EADFD0;border-radius:16px;padding:10px 10px;margin:0 0 9px;text-decoration:none;color:#2E1F14;min-height:64px;box-shadow:0 1px 0 rgba(90,58,40,.04)}.hqc img,.hqc .ic{width:52px;height:52px;border-radius:12px;object-fit:cover;flex:none;background:#F2E9DC}.hqc .ic{display:flex;align-items:center;justify-content:center;font-style:normal;font-size:22px;color:#6B4A2E}.hqc .ic.w{background:#E3F6EA;color:#1E8E4E}.hqc div{flex:1;min-width:0}.hqc b{display:block;font-size:15.5px;line-height:1.45}.hqc span{display:block;font-size:13.5px;color:#7A6252;line-height:1.55;margin-top:2px}.hqc em{flex:none;font-style:normal;font-weight:700;font-size:13.5px;background:#5A3A28;color:#fff;border-radius:999px;padding:7px 11px;white-space:nowrap}.hqc em.w{background:#25D366}'
+'#hq-v2{margin-top:12px}#hq-v2 .tg{display:flex;gap:6px;background:#F2E9DC;border-radius:999px;padding:5px;margin:0 0 12px}#hq-v2 .tg[hidden]{display:none}#hq-v2 .tg button{flex:1;border:0;border-radius:999px;padding:12px 6px;font:inherit;font-size:15.5px;font-weight:700;background:transparent;color:#6B4A2E;min-height:46px}#hq-v2 .tg button.on{background:#5A3A28;color:#fff}#hq-v2 .nf{display:block;background:#EAF6EE;border:1px solid #BFE3CB;border-radius:16px;padding:12px 14px;margin:12px 0 8px;text-decoration:none;color:#1F3B2A}#hq-v2 .nf b{display:block;font-size:15.5px}#hq-v2 .nf span{font-size:13.5px}#hq-v2 .nfw{margin-top:14px}#hq-v2 .hqc.nf2{background:#EAF6EE;border-color:#BFE3CB}#hq-v2 .hqc.nf2 b{font-size:16px}#hq-v2 .hqc.nf2 span{color:#3E5E4A}#hq-v2 .tr{font-size:13.5px;line-height:1.7;color:#6B4A2E;text-align:center;margin:12px 0 4px}#hq-v2 .dc{font-size:12.5px;color:#9A8676;text-align:center;margin:0}'
+'body.hqv2 #hq-hs input{font-size:16px!important;min-height:50px;border:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;color:#2E1F14}body.hqv2 #hq-hs input::placeholder{font-size:14.5px;color:#A8978A;opacity:1}body.hqv2 #hq-hs .hq-bl-s{border:1px solid #E3D6C4!important;background:#fff;border-radius:999px;box-shadow:0 2px 10px rgba(90,58,40,.06)}body.hqv2 #hq-hs .hq-bl-s:focus-within{border-color:#B8893B!important}body.hqv2 #hq-hs .hq-hs-tags,body.hqv2 #hq-hs .hq-hs-sub,body.hqv2 #hq-hs .hq-hs-res,body.hqv2 #hq-tk,body.hqv2 #hq-pb,body.hqv2 #hq-st,body.hqv2 #hq-mx,body.hqv2 #hq-tip,body.hqv2 #hq-bd,body.hqv2 #hq-nf,body.hqv2 #hq-who,body.hqv2 #hq-hero p{display:none!important}'
+'#hq-hsr{padding:6px 0}#hq-bc{margin:28px 0 8px;padding-top:18px;border-top:1px solid #EADFD0}#hq-bc h2{font-size:21px;margin:0 0 12px;color:#2E1F14}#hq-bc .hqc{text-decoration:none!important;box-shadow:none!important;color:#2E1F14!important;background:#fff!important;padding:10px!important;margin:0 0 9px!important;display:flex!important;transform:none!important}#hq-bc .hqc.nf2{background:#EAF6EE!important}#hq-bc .hqc *{color:inherit}#hq-bc .hqc em{color:#fff!important}';
function hs(){var inp=[...document.querySelectorAll('input')].find(function(i){return i.offsetParent&&!i.closest('#hq-hs')&&(i.type==='search'||/بحث/.test((i.placeholder||'')+(i.getAttribute('aria-label')||'')))});if(!inp||inp.dataset.hqs)return;inp.dataset.hqs=1;var box=document.createElement('div');box.id='hq-hsr';(inp.closest('form')||inp.parentElement).after(box);
 inp.addEventListener('focus',function(){if(!inp.value)render(box,A.slice(1,4).concat(B.slice(0,1)))});
 inp.addEventListener('input',function(){var q=inp.value.trim();if(q.length<2){render(box,A.slice(1,4).concat(B.slice(0,1)));return}render(box,search(q),q)});}

function blogCards(){if(!/^\/blogs\/[^\/]+/.test(decodeURIComponent(location.pathname))||document.getElementById('hq-bc'))return;var h1=document.querySelector('main h1,h1');var art=document.querySelector('article')||document.querySelector('main');if(!h1||!art||art.innerText.length<400)return;
 var q=h1.innerText+' '+art.innerText.slice(0,500);var r=search(q);if(!r.length)r=[A[0],A[6]];r=r.filter(function(o){return o}).slice(0,2);
 var sec=document.createElement('section');sec.id='hq-bc';sec.innerHTML='<h2>وش تسوي الحين؟</h2>';r.forEach(function(o){sec.appendChild(card(o))});var w=card(['موضوعك له تفاصيل ثانية؟','اكتب لنا وضعك في واتساب، ونقول لك وش يناسبك','wa','السلام عليكم، قريت مقال «'+h1.innerText.trim()+'» وعندي سؤال:']);w.classList.add('nf2');sec.appendChild(w);
 var last=art.querySelector('.prose')||art;last.appendChild(sec);}
function go(){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(on()&&/^\/?$/.test(location.pathname)){build();if(!document.getElementById('hq-v2')){var mo=new MutationObserver(function(){build();if(document.getElementById('hq-v2'))mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000)}}else if(/^\/?$/.test(location.pathname)){document.body.classList.add('hqv1')}
 document.addEventListener('click',function(){setTimeout(hs,400);setTimeout(hs,1200)},true);if(/^\/blogs\//.test(location.pathname)){var bn=0,bt=setInterval(function(){blogCards();if(document.getElementById('hq-bc')||++bn>40)clearInterval(bt)},250)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/*hq-checkout-track*/(function(){var seen={},S=[['co_open',/معلومات التواصل/],['co_otp',/رمز التحقق|أدخل الرمز|كود التحقق/],['co_pay',/طريقة الدفع|اختر طريقة الدفع/]];function ev(n){if(seen[n])return;seen[n]=1;try{window.clarity&&clarity('event',n)}catch(e){}}document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(b&&/اشتري الآن|إتمام الطلب|ادفع|إتمام الشراء/.test(b.textContent))ev('co_buy_click')},true);var tq;var mo=new MutationObserver(function(){clearTimeout(tq);tq=setTimeout(chk,600)});function chk(){var t=document.body.innerText;S.forEach(function(x){if(x[1].test(t)&&document.querySelector('[role=dialog],dialog,.modal,[class*=checkout]'))ev(x[0])})}mo.observe(document.body,{childList:true,subtree:true});})();


