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
#hq-hero{background:radial-gradient(circle at 85% 0%,rgba(201,154,78,.16),transparent 55%),#F6EEE3;color:#2E1C11;padding:44px 20px 38px;text-align:center;border-bottom:1px solid #EADFD0}
#hq-hero .in{max-width:760px;margin:0 auto}
#hq-hero .k{display:inline-block;background:#fff;border:1px solid #EADFD0;color:#8A6E58;border-radius:99px;padding:4px 16px;font-size:13px;margin-bottom:14px}
#hq-hero h1{font-weight:800;font-size:clamp(28px,6.4vw,46px);line-height:1.45;margin:0 0 10px;color:#5A3A28}
#hq-hero p{color:#6E5644;font-size:16px;line-height:1.8;margin:0 0 22px}
#hq-hero .b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
#hq-hero .b a{flex:1 1 220px;max-width:300px;border-radius:16px;padding:14px 18px;font-weight:700;font-size:16px;text-decoration:none!important}
#hq-hero .b a.p{background:#5A3A28;color:#FBF8F3!important}
#hq-hero .b a.s{background:#fff;color:#5A3A28!important;border:1.5px solid #D9C4AC}
#hq-hero .t{margin-top:16px;font-size:13px;color:#8A6E58}
#hq-pb{padding:36px 16px;background:#FBF8F3}#hq-pb .in,#hq-bd .in{max-width:1100px;margin:0 auto}
#hq-pb h2,#hq-bd h2{font-weight:800;font-size:26px;color:#5A3A28;margin:0 0 6px}
#hq-pb .s{color:#8A6E58;font-size:14px;margin:0 0 18px}
#hq-pb .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
#hq-pb a.c{display:flex;flex-direction:column;gap:8px;background:#fff;border:1.5px solid #EADFD0;border-radius:18px;padding:18px;text-decoration:none!important;color:#2E1C11!important;transition:border-color .15s,transform .15s}
#hq-pb a.c:hover{border-color:#C99A4E;transform:translateY(-2px)}
#hq-pb a.c b{font-size:18px;line-height:1.6;color:#3A2416}
#hq-pb a.c span{font-size:13px;color:#8A6E58;line-height:1.7}
#hq-pb a.c em{font-style:normal;font-size:13px;font-weight:700;color:#2E7D4F;margin-top:auto}
#hq-pb a.c.cs{background:#FFF8EC;border-color:#E9CF9F}#hq-pb a.c.cs em{color:#A8742F}
#hq-bd{padding:8px 16px 32px;background:#FBF8F3}
#hq-bd a{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:#fff;border:1.5px solid #EADFD0;color:#2E1C11!important;border-radius:20px;padding:20px 22px;text-decoration:none!important}
#hq-bd a b{font-size:19px;color:#5A3A28}#hq-bd a span{font-size:14px;color:#8A6E58}#hq-bd a i{font-style:normal;background:#F3E7D6;color:#5A3A28;border-radius:12px;padding:8px 16px;font-weight:700}
.hq-up{margin:12px 0;background:#F3FAF5;border:1.5px solid #BFE0CB;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.7}
.hq-up a{color:#2E7D4F!important;font-weight:700}
.hq-cs{margin:12px 0;background:#FFF8EC;border:1.5px solid #E9CF9F;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.7}
.hq-cs a{color:#A8742F!important;font-weight:700}
.hq-off{margin:14px 0;background:#FDF5F2;border:1.5px solid #E9B9AC;border-radius:14px;padding:14px;font-size:15px;line-height:1.8}
.hq-off a{color:#5A3A28!important;font-weight:700}
#hq-tip{padding:4px 16px 30px;background:#FBF8F3}#hq-tip .in{max-width:1100px;margin:0 auto;background:#F6EEE3;border-radius:20px;padding:22px}#hq-tip h2{font-weight:800;font-size:22px;color:#5A3A28;margin:0 0 4px}#hq-tip .s{color:#8A6E58;font-size:14px;margin:0 0 14px}#hq-tip ol{margin:0;padding:0 20px 0 0;display:flex;flex-direction:column;gap:10px}#hq-tip li{font-size:15px;line-height:1.9;color:#2E1C11}
@media(max-width:900px){#hq-pb .g{grid-template-columns:minmax(0,1fr)}}
`;document.head.appendChild(l);}
var CARDS=[
['كيف أثبت إنه يخفي أمواله؟','وش يعتبر قرينة عند الدائرة، وكيف تقدمها في طلب التتبع والاستجواب',P+'تتبع-الأموال-والاستجواب','شوف الطريقة'],
['ما أعرف المواد، وش أكتب في ناجز؟','كل طلب بمادته وصيغة جاهزة لخانة السبب',BUNDLE,'كل طلب وصيغته'],
['الشركة قفلت، أو المالك فتح سجل ثاني','متى توصل لحصص الشريك وأرباحه، ومتى تطالب المدير',P+'التنفيذ-على-الشركات-والشركاء','شوف الطريقة'],
['طلبي انرفض، والحين؟','تقرأ سبب الرفض، وتتظلم في مهلته',P+'رفض-الطلب-والتظلم','وش تسوي بعد الرفض'],
['علي إيقاف خدمات من سنين','متى ينرفع، وكيف تحمي نفسك وأنت تفصح',DEBTOR,'وش يلزمك ووش يحميك'],
['كيف أعرف إذا عنده سجلات تجارية أو شركات، وأطلع شهادة السجل؟','نعطيك الطريقة النظامية اللي نمشي فيها، وجربناها ونفعت',CONSULT,'نشرحها لك في استشارة','cs']];
function home(){
 var m=document.querySelector('main');if(!m||document.getElementById('hq-hero'))return !!document.getElementById('hq-hero');
 var kids=[...m.children];if(kids.length<5)return false;
 css();
 var h=document.createElement('section');h.id='hq-hero';
 h.innerHTML='<div class="in"><span class="k">أدلة وخدمات التنفيذ في السعودية</span><h1>حقك واقف في التنفيذ؟<br>نوريك وش تكتب في ناجز، ووش تثبت</h1><p>خطوة خطوة، بصور من ناجز وبالمادة اللي يقوم عليها كل طلب. وإذا عليك تنفيذ، نوضح لك وش يلزمك ووش يحميك.</p><div class="b"><a class="p" href="#hq-pb">لي حق عند أحد</a><a class="s" href="'+DEBTOR+'">علي طلب تنفيذ</a></div><div class="t">مكتوب من واقع طلبات التنفيذ، بلغة واضحة</div></div>';
 var pb=document.createElement('section');pb.id='hq-pb';
 pb.innerHTML='<div class="in"><h2>مشاكل نسمعها كل يوم</h2><p class="s">اختر اللي يشبه وضعك</p><div class="g">'+CARDS.map(function(c){return '<a class="c '+(c[4]||'')+'" href="'+c[2]+'"><b>'+c[0]+'</b><span>'+c[1]+'</span><em>'+c[3]+' ←</em></a>'}).join('')+'</div></div>';
 var tp=document.createElement('section');tp.id='hq-tip';tp.innerHTML='<div class="in"><h2>ثلاث معلومات تنفعك حتى لو ما اشتريت شي</h2><p class="s">أكثر أخطاء نشوفها في طلبات التنفيذ</p><ol><li>خانة السبب في ناجز قصيرة. اكتب فيها الطلب، والمادة اللي يقوم عليها، والقرينة، في سطرين. والتفاصيل حطها في خطاب ترفقه.</li><li>الطلب العام بدون قرينة غالباً يرجع. كل طلب يحتاج سبب نظامي وإثبات معه.</li><li>إذا صدر قرار تشوفه غلط، مهلة التظلم عشرة أيام عمل من صدوره. لا تنتظر.</li></ol></div>';
 var bd=document.createElement('section');bd.id='hq-bd';
 bd.innerHTML='<div class="in"><a href="'+BUNDLE+'"><div><b>موضوعك فيه أكثر من خطوة؟</b><br><span>عشرة أدلة مرتبة على خطوات طلب التنفيذ، من رفعه لين التظلم</span></div><i>شوف الخطوات</i></a></div>';
 m.insertBefore(h,m.firstChild.nextSibling);
 var hs=document.getElementById('hq-hs');
 h.after(pb); pb.after(tp); if(hs){h.after(hs);}
 kids.forEach(function(c){var t=(c.querySelector('h1,h2,h3')||{}).innerText||'';
  if(/وش وضعك|ابدأ بخطوة صغيرة|^\s*خدمات التنفيذ|الدعاوى والترافع/.test(t)||/section-call-to-action/.test(c.className))c.style.display='none';
  if(/تبي تسويها بنفسك/.test(t))c.before(bd);});
 if(!bd.parentNode)tp.after(bd);
 var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(n.textContent.indexOf('أتعاب ميسّرة وواضحة من البداية')>-1)n.textContent='نقول لك وش تقدر تسويه بنفسك، ومتى تحتاج مختص';}
 return true;}
function nav(){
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
 if(PAUSED.indexOf(s)>-1){buy.forEach(function(b){b.disabled=true;b.style.opacity=.45;b.style.pointerEvents='none';});
  if(!m.querySelector('.hq-off')&&buy[0]){var d=document.createElement('div');d.className='hq-off';d.innerHTML='<b>هذي الخدمة غير متوفرة حالياً.</b> نجهزها وترجع قريباً. وإذا موضوعك مستعجل، <a href="'+CONSULT+'">ابدأ باستشارة ثلث ساعة</a> ونقول لك وش أقرب طريق.';(buy[0].closest('form')||buy[0].parentNode).before(d);}
  return;}
 if(GS.indexOf(s)>-1&&buy[0]&&!m.querySelector('.hq-up')){
  var u=document.createElement('div');u.className='hq-up';u.innerHTML='موضوعك يحتاج أكثر من هالخطوة؟ <a href="'+BUNDLE+'">الأدلة العشرة مرتبة على خطوات الطلب ←</a>';(buy[0].closest('form')||buy[0].parentNode).before(u);}
if(GS.indexOf(s)>-1||s.indexOf('حزمة')>-1||s.indexOf('المنفذ-ضده')>-1){var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(n.textContent.indexOf('بعد الدفع نتواصل معك على الواتساب ونبدأ')>-1)n.textContent=n.textContent.replace('بعد الدفع نتواصل معك على الواتساب ونبدأ','يوصلك الملف للتحميل مباشرة بعد الدفع');}}
 if(/تتبع-الأموال|الشركات-والشركاء|الإفصاح/.test(s)&&!m.querySelector('.hq-cs')&&buy[0]){
  var c=document.createElement('div');c.className='hq-cs';c.innerHTML='تبي تعرف إذا عنده سجلات تجارية أو شركات، وكيف تطلع شهادة السجل؟ هذا نشرحه لك في <a href="'+CONSULT+'">استشارة ثلث ساعة</a>: نعطيك الطريقة النظامية اللي نمشي فيها، وجربناها ونفعت.';(buy[0].closest('form')||buy[0].parentNode).after(c);}
}
function run(){try{nav();hidePaused();if(/^\/?$/.test(location.pathname))home();product();}catch(e){}}
setInterval(run,800);run();
})();
