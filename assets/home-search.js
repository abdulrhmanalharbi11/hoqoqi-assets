(function(){
function hqN(s){return (s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[\u064B-\u0652ـ]/g,'').replace(/[^\u0621-\u064Aa-z0-9 ]/gi,' ').toLowerCase().trim();}
var HQSYN=[['سدد','دين','مدين','فلوس','مبلغ','تحصيل','شيك'],['يسدد','مدين','دين','تحصيل'],['هرب','متهرب','مدين'],['فلوس','دين','مبلغ','تحصيل'],['سفر','منع'],['سافر','سفر','منع'],['مات','ورث','تركه'],['توفي','ورث','تركه'],['شرد','متهرب','مدين'],['نصب','احتيال','دعوى'],['خدمات','ايقاف'],['ورث','تركه','ورثه'],['حكم','اعتراض','تنفيذ'],['قضيه','دعوى'],['جلسه','مذكره'],['ايجار','مستاجر'],['شركه','شريك'],['راتب','حجز']];
function hqTok(q){q=hqN(q);var w=q.split(/\s+/).filter(Boolean),out=[];w.forEach(function(x){x=x.replace(/^(وال|بال|فال|كال|لل|ال|و|ف|ب|ما)(?=..)/,'');out.push(x);});var j=q.replace(/\s+/g,'');HQSYN.forEach(function(s){if(j.indexOf(s[0])>-1)out=out.concat(s.slice(1));});return out.filter(function(x){return x.length>1});}
function hqGrams(s){s=' '+s.replace(/\s+/g,' ')+' ';var g={};for(var i=0;i<s.length-1;i++)g[s.substr(i,2)]=1;return g;}
function hqScore(q,text){var t=hqN(text),toks=hqTok(q),sc=0;toks.forEach(function(k){if(t.indexOf(k)>-1)sc+=2+k.length/4;else{var a=hqGrams(k),b=hqGrams(t),n=0,m=0;for(var x in a){m++;if(b[x])n++;}if(k.length>3&&m&&n/m>=.8)sc+=n/m;}});return sc;}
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
function match(v){var sc={};K.forEach(function(r){var s=hqScore(v,r[0].join(' '));if(s>0)r[1].forEach(function(id,i){sc[id]=(sc[id]||0)+s*(1-i*.2);});});Object.keys(S).forEach(function(id){var s=hqScore(v,S[id][0]+' '+S[id][2]);if(s>0)sc[id]=(sc[id]||0)+s;});return Object.keys(sc).sort(function(a,b){return sc[b]-sc[a]}).slice(0,3);}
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
