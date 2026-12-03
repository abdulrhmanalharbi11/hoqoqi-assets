(function(){
function hqN(s){return (s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[\u064B-\u0652ـ]/g,'').replace(/[^\u0621-\u064Aa-z0-9 ]/gi,' ').toLowerCase().trim();}
var HQSYN=[['سدد','دين','مدين','فلوس','مبلغ','تحصيل','شيك'],['يسدد','مدين','دين','تحصيل'],['هرب','متهرب','مدين'],['فلوس','دين','مبلغ','تحصيل'],['سفر','منع'],['سافر','سفر','منع'],['مات','ورث','تركه'],['توفي','ورث','تركه'],['شرد','متهرب','مدين'],['نصب','احتيال','دعوى'],['خدمات','ايقاف'],['ورث','تركه','ورثه'],['حكم','اعتراض','تنفيذ'],['قضيه','دعوى'],['جلسه','مذكره'],['ايجار','مستاجر'],['شركه','شريك'],['راتب','حجز']];
function hqTok(q){q=hqN(q);var w=q.split(/\s+/).filter(Boolean),out=[];w.forEach(function(x){x=x.replace(/^(وال|بال|فال|كال|لل|ال|و|ف|ب|ما)(?=..)/,'');out.push(x);});var j=q.replace(/\s+/g,'');HQSYN.forEach(function(s){if(j.indexOf(s[0])>-1)out=out.concat(s.slice(1));});return out.filter(function(x){return x.length>1});}
function hqGrams(s){s=' '+s.replace(/\s+/g,' ')+' ';var g={};for(var i=0;i<s.length-1;i++)g[s.substr(i,2)]=1;return g;}
function hqScore(q,text){var t=hqN(text),toks=hqTok(q),sc=0;toks.forEach(function(k){if(t.indexOf(k)>-1)sc+=2+k.length/4;else{var a=hqGrams(k),b=hqGrams(t),n=0,m=0;for(var x in a){m++;if(b[x])n++;}if(k.length>3&&m&&n/m>=.8)sc+=n/m;}});return sc;}
if(!/^\/?$/.test(location.pathname)||document.getElementById('hq-hs'))return;
var P='/products/';
var S={
g01:['دليل رفع طلب التنفيذ والتبليغ','رفع-طلب-التنفيذ-والتبليغ','وش يخلي ورقتك سند تنفيذي، وأسباب الرفض'],
g02:['دليل الإفصاح في التنفيذ','دليل-الإفصاح-في-التنفيذ','المدين ما أفصح عن أمواله'],
g03:['دليل تتبع الأموال والاستجواب','تتبع-الأموال-والاستجواب','المدين مخبّي أمواله أو حوّلها لغيره'],
g04:['دليل الحجز وتحويل المبالغ','الحجز-وتحويل-المبالغ','حجز الحساب والراتب وتحويل المبلغ لك'],
g05:['دليل منع السفر والغرامة والحبس','منع-السفر-والغرامة-والحبس','مضت المدة وما سدد'],
g06:['دليل الإحالة الجزائية','الإحالة-الجزائية-في-التنفيذ','إخفاء أموال أو امتناع يوصل للنيابة'],
g07:['دليل إبطال تصرفات المدين','إبطال-تصرفات-المدين','باع أو وهب أملاكه عشان ما تنحجز'],
g08:['دليل التنفيذ على الشركات والشركاء','التنفيذ-على-الشركات-والشركاء','مدينك شركة أو شريك فيها'],
g09:['دليل بيع المركبة والعقار المحجوز','بيع-المركبة-والعقار-المحجوز','انحجز له سيارة أو عقار'],
g10:['دليل رفض الطلب والتظلم','رفض-الطلب-والتظلم','انرفض طلبك وتبي تتظلم'],
bund:['حزمة طالب التنفيذ: الأدلة العشرة','حقك-عند-المدين-حزمة-طالب-التنفيذ','لكل خطوة في طلب التنفيذ دليلها'],
alayk:['عليك طلب تنفيذ: دليل المنفذ ضده','عليك-طلب-تنفيذ-دليل-المنفذ-ضده','وصلك تبليغ وتبي تعرف وش يلزمك'],
safar:['رفع منع السفر وإيقاف الخدمات','رفع-منع-السفر-وإيقاف-الخدمات','منع سفر، إيقاف خدمات، منع تعامل'],
enha:['إنهاء طلب التنفيذ','إنهاء-طلب-التنفيذ','ما عندك تسدد وتبي تقفل الطلب'],
tahsil:['تحصيل حكم أو سند','تحصيل-حكم-أو-سند','نرفع طلب التنفيذ ونتابعه عنك'],
dirasa:['استشارة ثلث ساعة','c1618cdd-c478-4f01-a604-59693e18131c','مع المختص المتاح في نوع موضوعك']};
var K=[
[['سفر','منع','ايقاف','خدمات','موقوف','تعامل مالي','عمره','مسافر','غرامه','حبس','سجن','ما سدد'],['g05','safar','alayk']],
[['تنفيذ علي','علي تنفيذ','مطالب','دين علي','راتبي','اشعار','تبليغ','منفذ ضده','وصلني'],['alayk','enha','safar']],
[['اعسار','ما عندي','ما اقدر اسدد','انهاء','اقفل الطلب','مفلس'],['enha','alayk']],
[['شيك','كمبيال','سند','عقد','حكم لي','صدر لي','ارفع','رفع','طلب تنفيذ','طالب تنفيذ','سلف','قرض','دين لي','فلوسي'],['g01','tahsil','bund']],
[['افصاح','ما افصح','اموال','املاك'],['g02','g03']],
[['مخبي','يخفي','اخفى','متهرب','هرب','حول','باسم','زوجته','اخوه','تتبع','استجواب','قرينه'],['g03','g07','g06']],
[['حجز','حساب','راتب','تحويل','مبلغ','بنك'],['g04','g02']],
[['جزائي','نيابه','جريمه','احاله'],['g06','g03']],
[['باع','وهب','تنازل','ابطال','صوري'],['g07','g03']],
[['شركه','شريك','مدير','سجل تجاري','مؤسسه','حصص'],['g08','dirasa']],
[['سياره','مركبه','عقار','ارض','بيت','مزاد','بيع'],['g09','g04']],
[['رفض','انرفض','مرفوض','تظلم','اعتراض','حفظ'],['g10','g01']],
[['خطوات','كل الادله','من البدايه','ما ادري وش اسوي'],['bund','g01']]];
function match(v){var sc={};K.forEach(function(r){var s=hqScore(v,r[0].join(' '));if(s>0)r[1].forEach(function(id,i){sc[id]=(sc[id]||0)+s*(1-i*.2);});});Object.keys(S).forEach(function(id){var s=hqScore(v,S[id][0]+' '+S[id][2]);if(s>0)sc[id]=(sc[id]||0)+s;});return Object.keys(sc).sort(function(a,b){return sc[b]-sc[a]}).slice(0,3);}
function card(id){var s=S[id];return '<a class="hq-hs-r" href="'+P+encodeURI(s[1])+'"><b>'+s[0]+'</b><small>'+s[2]+'</small><span>افتحه ←</span></a>';}
function mount(){
var main=document.querySelector('main');if(!main||!main.children.length)return false;
var w=document.createElement('section');w.id='hq-hs';
w.innerHTML='<div class="hq-hs-in"><div class="hq-hs-h">وش موضوعك؟</div><div class="hq-hs-sub">اكتب كلمة عن مشكلتك ونطلع لك الدليل اللي يناسبها</div><div class="hq-bl-s"><svg viewBox="0 0 24 24"><path d="M11 18a7 7 0 1 0 0-14a7 7 0 1 0 0 14 M16 16l5 5"/></svg><input type="search" placeholder="مثل: مخبّي أمواله، شيك، منع سفر، رفض الطلب"></div><div class="hq-hs-tags"></div><div class="hq-hs-res"></div></div>';
var first=main.children[0];first.after(w);
var inp=w.querySelector('input'),res=w.querySelector('.hq-hs-res'),tags=w.querySelector('.hq-hs-tags');
['مخبّي أمواله','شيك','منع سفر','انرفض طلبي','عليّ تنفيذ'].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){inp.value=t;show();};tags.appendChild(b);});
function show(){var v=inp.value.trim();if(!v){res.innerHTML='';return;}var m=match(v);res.innerHTML=m.length?m.map(card).join(''):'<div class="hq-hs-none">ما لقينا دليل بهالكلمة. '+card('dirasa').replace('class="hq-hs-r"','class="hq-hs-r one"')+'</div>';res.insertAdjacentHTML('beforeend','<a class="hq-hs-blog" href="/blogs">أو اقرأ مقالاتنا عن موضوعك ←</a>');}
var t;inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(show,200);});
return true;}
var c=0;(function w(){if(mount()||++c>40)return;setTimeout(w,250);})();
})();
