(function(){
if(!/^\/?$/.test(location.pathname)||document.getElementById('hq-hs'))return;
var P='/products/';
var S={
safar:['رفع منع السفر وإيقاف الخدمات','رفع-منع-السفر-وإيقاف-الخدمات','منع سفر، إيقاف خدمات، منع تعامل'],
alayk:['عليك طلب تنفيذ','عليك-طلب-تنفيذ-دليل-المنفذ-ضده','انرفع عليك طلب ووصلك إشعار'],
enha:['إنهاء طلب التنفيذ','إنهاء-طلب-التنفيذ','ما عندك تسدد وتبي تقفل الطلب'],
haqk:['حقك عند المدين','حقك-عند-المدين-حزمة-طالب-التنفيذ','مدين ما يسدد ومتهرب'],
tahsil:['تحصيل حكم أو سند','تحصيل-حكم-أو-سند','عندك حكم أو شيك أو كمبيالة'],
tarika:['قسمة تركة','قسمة-تركة','ورث متعطل أو خلاف بين الورثة'],
etirad:['اعتراض على حكم','اعتراض-على-حكم','صدر حكم ضدك وتبي تعترض'],
mudhakra:['مذكرة في قضيتك','مذكرة-في-قضيتك','عندك جلسة وتحتاج رد مكتوب'],
dawa:['رفع دعوى','رفع-دعوى','تبي ترفع قضية على أحد'],
kamila:['قضية كاملة لين الحكم','قضية-كاملة-لين-الحكم','نمسك قضيتك من الصحيفة للحكم'],
dirasa:['دراسة أوراقك','دراسة-أوراقك','ما تدري وين واقف موضوعك']};
var K=[
[['سفر','منع','ايقاف','خدمات','موقوف','تعامل مالي','عمرة','مسافر'],['safar','alayk']],
[['تنفيذ علي','علي تنفيذ','مطالب','دين علي','حجز','حساب','راتبي','افصاح','اشعار','ناجز','منفذ ضده','حبس','سجن'],['alayk','enha','safar']],
[['اعسار','ما عندي','ما اقدر اسدد','انهاء','اقفل الطلب','مفلس'],['enha','alayk']],
[['شيك','كمبيال','سند','مدين','فلوسي','دين لي','تحصيل','ما سدد','ما رجع','متهرب','اخذ مني','سلف','قرض'],['haqk','tahsil']],
[['حكم لي','صدر لي','تنفيذ حكم','طالب تنفيذ'],['tahsil','haqk']],
[['ورث','تركه','ورثه','حصر','ميراث','ابوي توفى','متوفى','قسمه'],['tarika']],
[['اعتراض','استئناف','حكم ضدي','حكم علي','نقض'],['etirad','mudhakra']],
[['مذكره','جلسه','رد','جوابي','موعد'],['mudhakra','kamila']],
[['دعوى','قضيه','اشتكي','شكوى','محكمه','عقد','ايجار','مستاجر','شريك','شركه','كفيل','عمال','راتب','نصب','احتيال'],['dawa','kamila','dirasa']]];
function n(s){return (s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ً-ْ]/g,'').trim();}
function match(v){v=n(v);if(v.length<2)return [];var sc={};K.forEach(function(r){r[0].forEach(function(k){k=n(k);if(v.indexOf(k)>-1||(v.length>=3&&k.indexOf(v)===0)){r[1].forEach(function(id,i){sc[id]=(sc[id]||0)+(3-i)+k.length/10;});}});});return Object.keys(sc).sort(function(a,b){return sc[b]-sc[a]}).slice(0,3);}
function card(id){var s=S[id];return '<a class="hq-hs-r" href="'+P+encodeURI(s[1])+'"><b>'+s[0]+'</b><small>'+s[2]+'</small><span>اعرف التفاصيل ←</span></a>';}
function mount(){
var main=document.querySelector('main');if(!main||!main.children.length)return false;
var w=document.createElement('section');w.id='hq-hs';
w.innerHTML='<div class="hq-hs-in"><div class="hq-hs-h">وش موضوعك؟</div><div class="hq-hs-sub">اكتب كلمة عن مشكلتك ونطلع لك الخدمة اللي تناسبها</div><div class="hq-bl-s"><svg viewBox="0 0 24 24"><path d="M11 18a7 7 0 1 0 0-14a7 7 0 1 0 0 14 M16 16l5 5"/></svg><input type="search" placeholder="مثل: منع سفر، شيك، ورث، حكم ضدي"></div><div class="hq-hs-tags"></div><div class="hq-hs-res"></div></div>';
var first=main.children[0];first.after(w);
var inp=w.querySelector('input'),res=w.querySelector('.hq-hs-res'),tags=w.querySelector('.hq-hs-tags');
['منع سفر','شيك','ورث','حكم ضدي','عليّ تنفيذ'].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){inp.value=t;show();};tags.appendChild(b);});
function show(){var v=inp.value.trim();if(!v){res.innerHTML='';return;}var m=match(v);res.innerHTML=m.length?m.map(card).join(''):'<div class="hq-hs-none">ما لقينا خدمة بهالكلمة. '+card('dirasa').replace('class="hq-hs-r"','class="hq-hs-r one"')+'</div>';res.insertAdjacentHTML('beforeend','<a class="hq-hs-blog" href="/blogs">أو اقرأ مقالاتنا عن موضوعك ←</a>');}
var t;inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(show,200);});
return true;}
var c=0;(function w(){if(mount()||++c>40)return;setTimeout(w,250);})();
})();
