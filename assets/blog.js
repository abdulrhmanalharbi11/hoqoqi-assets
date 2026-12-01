(function(){
function hqN(s){return (s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[\u064B-\u0652ـ]/g,'').replace(/[^\u0621-\u064Aa-z0-9 ]/gi,' ').toLowerCase().trim();}
var HQSYN=[['سدد','دين','مدين','فلوس','مبلغ','تحصيل','شيك'],['يسدد','مدين','دين','تحصيل'],['هرب','متهرب','مدين'],['فلوس','دين','مبلغ','تحصيل'],['سفر','منع'],['سافر','سفر','منع'],['مات','ورث','تركه'],['توفي','ورث','تركه'],['شرد','متهرب','مدين'],['نصب','احتيال','دعوى'],['خدمات','ايقاف'],['ورث','تركه','ورثه'],['حكم','اعتراض','تنفيذ'],['قضيه','دعوى'],['جلسه','مذكره'],['ايجار','مستاجر'],['شركه','شريك'],['راتب','حجز']];
function hqTok(q){q=hqN(q);var w=q.split(/\s+/).filter(Boolean),out=[];w.forEach(function(x){x=x.replace(/^(وال|بال|فال|كال|لل|ال|و|ف|ب|ما)(?=..)/,'');out.push(x);});var j=q.replace(/\s+/g,'');HQSYN.forEach(function(s){if(j.indexOf(s[0])>-1)out=out.concat(s.slice(1));});return out.filter(function(x){return x.length>1});}
function hqGrams(s){s=' '+s.replace(/\s+/g,' ')+' ';var g={};for(var i=0;i<s.length-1;i++)g[s.substr(i,2)]=1;return g;}
function hqScore(q,text){var t=hqN(text),toks=hqTok(q),sc=0;toks.forEach(function(k){if(t.indexOf(k)>-1)sc+=2+k.length/4;else{var a=hqGrams(k),b=hqGrams(t),n=0,m=0;for(var x in a){m++;if(b[x])n++;}if(k.length>3&&m&&n/m>=.8)sc+=n/m;}});return sc;}
if(!/^\/blogs\/?$/.test(location.pathname))return;
var CATS=[
{s:'haq-al-dain',t:'لك حق عند أحد',d:'شيك، حكم، إيجار، مدين يتهرب',i:'M12 3v18 M5 21h14 M3 13l3-7 3 7a3 3 0 0 1-6 0z M15 13l3-7 3 7a3 3 0 0 1-6 0z M6 6h12'},
{s:'al-madin',t:'عليك طلب تنفيذ',d:'منع سفر، حجز، راتب، إفصاح',i:'M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z'},
{s:'al-daawa',t:'عندك قضية',d:'تبليغ، مذكرة، جلسة، اعتراض',i:'M14 4l6 6 M11 7l6 6 M12.5 5.5l-6 6 M9 14l-6 6 M4 21h9'},
{s:'al-tarikat',t:'ورث أو إيجار',d:'تركة معطلة، مستأجر، عقار',i:'M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6'},
{s:'al-nizam-al-jadid',t:'النظام الجديد والشركات',d:'وش تغير، الشريك، الكفيل',i:'M5 21V4h10v17 M15 9h4v12 M8 8h1 M11 8h1 M8 12h1 M11 12h1 M3 21h18'}];
var q=new URLSearchParams(location.search).get('category')||'';
function run(){
var bar=[...document.querySelectorAll('main a[href="/blogs"]')].map(a=>a.parentElement).find(p=>p.querySelector('a[href*="category="]'));
var grid=document.querySelector('main .grid.gap-y-10')||[...document.querySelectorAll('main .grid')].find(g=>g.querySelector('article'));
if(!bar||!grid||document.getElementById('hq-bl'))return !!document.getElementById('hq-bl');
var wrap=document.createElement('div');wrap.id='hq-bl';
var h='<div class="hq-bl-h">وش موضوعك؟</div><div class="hq-bl-row">';
h+='<a class="hq-bl-c'+(q===''||q==='posts'?' on':'')+'" href="/blogs"><span class="hq-bl-i"><svg viewBox="0 0 24 24"><path d="M4 6h16 M4 12h16 M4 18h10"/></svg></span><b>كل المقالات</b><small>تصفح كل شي</small></a>';
CATS.forEach(c=>{h+='<a class="hq-bl-c'+(q===c.s?' on':'')+'" href="/blogs?category='+c.s+'"><span class="hq-bl-i"><svg viewBox="0 0 24 24"><path d="'+c.i+'"/></svg></span><b>'+c.t+'</b><small>'+c.d+'</small></a>';});
h+='</div><div class="hq-bl-s"><svg viewBox="0 0 24 24"><path d="M11 18a7 7 0 1 0 0-14a7 7 0 1 0 0 14 M16 16l5 5"/></svg><input type="search" placeholder="اكتب مشكلتك.. مثل: منع سفر، شيك، ورث"></div><div class="hq-bl-empty" hidden>ما لقينا تطابق حرفي، هذي أقرب المقالات. وإذا موضوعك غير، كلمنا واتساب.</div>';
wrap.innerHTML=h;bar.style.display='none';bar.parentElement.insertBefore(wrap,bar);
var on=wrap.querySelector('.hq-bl-c.on');if(on)on.scrollIntoView({inline:'center',block:'nearest'});
// load all pages, replace pagination with load-more
var pag=document.querySelector('[data-slot=pagination]');var nextUrl=pag&&([...pag.querySelectorAll('a')].find(a=>a.getAttribute('aria-label')=='Next page'&&a.href)||{}).href;
var more=document.createElement('button');more.className='hq-bl-more';more.textContent='اعرض مقالات أكثر';
if(pag){pag.style.display='none';}[...document.querySelectorAll('main *')].filter(function(e){return e.children.length<6&&/التدوينات في الصفحة/.test(e.textContent)&&e.textContent.length<60;}).forEach(function(e){e.style.display='none';});
if(nextUrl){grid.after(more);}
var busy=false;async function loadNext(){if(!nextUrl||busy)return;busy=true;more.textContent='جاري التحميل..';try{var t=await fetch(nextUrl).then(r=>r.text());var d=new DOMParser().parseFromString(t,'text/html');var g2=d.querySelector('main .grid.gap-y-10')||[...d.querySelectorAll('main .grid')].find(g=>g.querySelector('article'));if(g2)[...g2.children].forEach(c=>grid.appendChild(c));var nx=[...d.querySelectorAll('[data-slot=pagination] a')].find(a=>a.getAttribute('aria-label')=='Next page'&&a.getAttribute('href'));nextUrl=nx?new URL(nx.getAttribute('href'),location.href).href:null;}catch(e){nextUrl=null;}busy=false;more.textContent='اعرض مقالات أكثر';if(!nextUrl)more.remove();filter();}
more.onclick=loadNext;
var inp=wrap.querySelector('input');var empty=wrap.querySelector('.hq-bl-empty');
function filter(){var v=inp.value.trim();var kids=[...grid.children];if(!v){kids.forEach(function(c){c.style.display='';c.style.order='';});empty.hidden=true;return;}var arr=kids.map(function(c){return [c,hqScore(v,c.textContent)];});var hit=arr.filter(function(a){return a[1]>0;});hit.sort(function(a,b){return b[1]-a[1]});var show=hit.length?hit:arr.slice(0,6);kids.forEach(function(c){c.style.display='none';});show.forEach(function(a,i){a[0].style.display='';a[0].style.order=i;});grid.style.display='grid';empty.hidden=!!hit.length;}
var tm;inp.addEventListener('input',async function(){clearTimeout(tm);tm=setTimeout(async function(){if(inp.value.trim()){while(nextUrl){await loadNext();}}filter();},250);});
return true;}
var tries=0;(function w(){if(run()||++tries>40)return;setTimeout(w,250);})();
})();
