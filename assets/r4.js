  window.HQ_FAQ_EXTRA={'تحصيل حقك':[{q:'جربت محامي قبل وما صار شي، وش الفرق؟',a:'نبدأ من الموضع اللي تعطل فيه طلبك، وكل طلب نرفعه مسبب ومعه قرائنه، ويوصلك على الواتساب كل ما يصدر فيه.'}]};
  var R4S='fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  var R4L={study:'/products/%D8%AF%D8%B1%D8%A7%D8%B3%D8%A9-%D8%A3%D9%88%D8%B1%D8%A7%D9%82%D9%83',consult:'/products/%D9%88%D9%8A%D9%86-%D9%88%D8%A7%D9%82%D9%81-%D9%85%D9%88%D8%B6%D9%88%D8%B9%D9%83-%D8%AF%D8%B1%D8%A7%D8%B3%D8%A9-%D8%A3%D9%88%D8%B1%D8%A7%D9%82%D9%83-1',memo:'/products/%D9%85%D8%B0%D9%83%D8%B1%D8%A9-%D9%81%D9%8A-%D9%82%D8%B6%D9%8A%D8%AA%D9%83'};
  function r4El(tag,cls,html){var e=document.createElement(tag);e.className=cls;if(html!=null)e.innerHTML=html;return e;}
  function r4H1(){var h=document.querySelector('main h1');return h?h.textContent:'';}
  function r4Key(t,keys){for(var i=0;i<keys.length;i++){if(t.indexOf(keys[i])>-1)return keys[i];}return null;}
  function r4CardLink(key){
    var cs=document.querySelectorAll('[data-product-card]');
    for(var i=0;i<cs.length;i++){var h=cs[i].querySelector('h3'),a=cs[i].querySelector('a[href*="/products/"]');if(h&&a&&h.textContent.indexOf(key)>-1)return a.getAttribute('href');}
    return null;
  }
  /* الرئيسية: وش وضعك؟ */
  function r4Home(){
    if(location.pathname!=='/')return;
    var d=document.querySelector('.hq-doors');if(!d)return;
    var memo=r4CardLink('مذكرة في قضيتك')||R4L.memo;
    var picks=[['دليل المنفذ ضده',null],['حزمة طالب التنفيذ',null],['استشارة ثلث ساعة',null]];
    picks.forEach(function(p){var cs=document.querySelectorAll('.section-products [data-product-card]');for(var i=0;i<cs.length;i++){var h=cs[i].querySelector('h3');if(h&&h.textContent.indexOf(p[0])>-1){p[1]=cs[i];break;}}});
    if(!d.closest('.hq-r4-sit')){
      var sit=r4El('section','hq-r4-sit','<span class="hq-r4-chip">ابدأ من هنا</span><h2 class="hq-r4-h">وش وضعك؟</h2>');
      d.parentNode.insertBefore(sit,d);sit.appendChild(d);
      d.classList.add('hq-r4-doors3');
      var a=d.querySelector('a[href*="1800938"] small'),b=d.querySelector('a[href*="1800939"] small');
      if(a)a.textContent='حكم، شيك، عقد إيجار موثق، أو ورث معطل';
      if(b)b.textContent='جاك تبليغ، أو عليك منع سفر، أو رفعوا عليك دعوى';
      if(!d.querySelector('.hq-r4-door3')){
        var go=d.querySelector('.hq-door-go');go=go?go.outerHTML:'';
        var c3=r4El('a','hq-door hq-door-c hq-r4-door3','<span class="hq-door-ic" aria-hidden="true"><svg viewBox="0 0 24 24" '+R4S+'><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/><path d="M12 13v3l2 1.5" stroke-width="2"/></svg></span><span class="hq-door-tx"><span class="hq-door-chip"></span><b>جلستك قريبة؟</b><small>مذكرة في قضيتك</small></span>'+go);
        c3.href=memo;d.appendChild(c3);
      }
      sit.appendChild(r4El('p','hq-r4-calm','<svg class="hq-r4-cuffs" viewBox="0 0 64 40" aria-hidden="true"><defs><linearGradient id="hqm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F2F2"/><stop offset=".45" stop-color="#9DA3A8"/><stop offset=".7" stop-color="#5E656B"/><stop offset="1" stop-color="#C9CDD1"/></linearGradient></defs><circle cx="15" cy="22" r="11" fill="none" stroke="url(#hqm)" stroke-width="5"/><circle cx="49" cy="22" r="11" fill="none" stroke="url(#hqm)" stroke-width="5"/><rect x="10" y="7" width="10" height="6" rx="2" fill="url(#hqm)"/><rect x="44" y="7" width="10" height="6" rx="2" fill="url(#hqm)"/><g fill="none" stroke="url(#hqm)" stroke-width="2.6"><ellipse cx="26" cy="11" rx="3.6" ry="2.4"/><ellipse cx="32" cy="11" rx="3.6" ry="2.4"/><ellipse cx="38" cy="11" rx="3.6" ry="2.4"/></g></svg><span>العجز عن السداد مو جريمة، بس فيه إجراءات لو ما سويتها تعرضك للعقوبات</span>'));
    }
    if(!document.querySelector('.hq-r4-small')&&picks[0][1]&&picks[2][1]){
      var sm=r4El('section','hq-r4-small','<span class="hq-r4-chip">للي يبي يبدأ بمبلغ بسيط</span><h2 class="hq-r4-h">ابدأ بخطوة صغيرة</h2><div class="hq-r4-small-grid"></div>');
      var g=sm.querySelector('.hq-r4-small-grid');
      picks.forEach(function(p){if(!p[1])return;var c=p[1].cloneNode(true);
        [c].concat([].slice.call(c.querySelectorAll('*'))).forEach(function(x){if(x.classList){x.classList.remove('hq-reveal','hq-in');}if(x.style)x.style.transitionDelay='';});
        g.appendChild(c);});
      var sit2=document.querySelector('.hq-r4-sit');sit2.parentNode.insertBefore(sm,sit2.nextSibling);
    }
    [].forEach.call(document.querySelectorAll('main > .section-products'),function(s){s.classList.add('hq-r4-off');});
    [].forEach.call(document.querySelectorAll('.hq-doors .hq-door-go'),function(g){if(g.classList.contains('hq-r4-go'))return;g.classList.add('hq-r4-go');g.innerHTML='<span>اضغط هنا</span><svg viewBox="0 0 40 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M38 8H3M9 2 3 8l6 6"/></svg>';});
    var cta=document.querySelector('.section-call-to-action');
    if(cta&&!cta.querySelector('.hq-r4-msg')){var h=cta.querySelector('h2,h3');if(h){var m=r4El('div','hq-r4-msg','<span class="hq-r4-chip">نظام التنفيذ الجديد</span><p class="hq-r4-msg-h">الدائرة ما ترد حقك.. ترد طلبك</p><p class="hq-r4-msg-s">والطلب يُقبل بتكييفه النظامي وقرائنه ومرفقاته</p>');h.parentNode.insertBefore(m,h);}}
  }
  /* صفحات البابين: شريط توجيه وترتيب */
  var R4CAT={
    '1800939':[['جاك تبليغ وما تدري وش يلزمك','دليل المنفذ ضده','دليل المنفذ ضده 49'],['عليك منع سفر أو إيقاف خدمات من مدة','رفع منع السفر','رفع منع السفر'],['صدر عليك حكم أو جلستك قريبة','اعتراض على الحكم','الاعتراض على الحكم'],[null,'مذكرة في قضيتك','مذكرة في قضيتك']],
    '1800938':[['تبي تعرف خطوتك الجاية في طلب التنفيذ','حزمة طالب التنفيذ','حزمة طالب التنفيذ 399'],['انرفض طلبك أو تأخر وتبي أحد يقرأ أوراقك','دراسة أوراقك','دراسة أوراقك 990'],['تبي أحد يتولى التنفيذ عنك','تحصيل حقك','تحصيل حقك من حكم أو سند'],['ورثكم واقف','قسمة التركة','قسمة التركة']]
  };
  function r4Cat(){
    var m=location.pathname.match(/^\/categories\/(1800938|1800939)/);if(!m)return;
    var rows=R4CAT[m[1]];
    var first=document.querySelector('[data-product-card]');if(!first)return;
    var grid=first.parentElement;
    rows.forEach(function(r,i){var cs=grid.querySelectorAll('[data-product-card]');for(var j=0;j<cs.length;j++){var h=cs[j].querySelector('h3');if(h&&h.textContent.indexOf(r[1])>-1)cs[j].style.order=String(i-10);}});
    if(!document.querySelector('.hq-r4-guide')){
      var html='<ul>';
      rows.forEach(function(r){
        var href=r4CardLink(r[1]);if(!href)return;
        if(r[0]===null){html=html.replace(/<\/a><\/li>$/,'</a><span class="hq-r4-or">أو</span><a class="hq-r4-go" href="'+href+'">'+r[2]+'</a></li>');return;}
        html+='<li><span class="hq-r4-q">'+r[0]+'</span><a class="hq-r4-go" href="'+href+'">'+r[2]+'</a></li>';
      });
      var gd=r4El('div','hq-r4-guide',html+'</ul>');
      grid.parentNode.insertBefore(gd,grid);
    }
    var tw=document.createTreeWalker(document.querySelector('main')||document.body,NodeFilter.SHOW_TEXT),n;
    while(n=tw.nextNode()){if(/في الصفحة/.test(n.data)&&n.data.trim().length<40&&n.parentElement)n.parentElement.classList.add('hq-r4-off');}
  }
  /* صفحة الخدمة */
  var R4PAIN={'تحصيل حقك':['يشتغل باسم زوجته أو يستلم راتبه كاش، وأنت ما عندك صلاحية توصل لأمواله.','الدائرة تتعامل مع الطلب المسبب، وصياغته شغلنا اليومي مع دوائر التنفيذ.'],
    'رفع منع السفر':['تعاملاتك المالية واقفة، وما تقدر تسافر حتى لو أهلك متكفلين بتذكرة طيرانك.','وإذا انرفض الطلب، التظلم داخل في نفس الخدمة.'],
    'إنهاء طلب التنفيذ':['راتبك يا دوب يكفي بيتك أو ما عندك دخل أصلا، وكل شهر والطلب قائم يزيد الضيق عليك.','نراجع إفصاحك معك ورقة ورقة قبل ما تقدمه.'],
    'قسمة التركة':['والسنين تمشي ونصيبك واقف.',null],
    'اعتراض على الحكم':['ومهلة الاعتراض تمشي ما تنتظر أحد.','لائحة ترد على أسباب الحكم نفسها، وتنقدم في وقتها.'],
    'مذكرة في قضيتك':['وما تبي تضيع الجلسة بكلام ما يخدمك.','قبل ما ترفعها نراجعها معك، ونعدل الوقائع مرة بدون مقابل.'],
    'رفع دعوى':['الصحيفة هي أول ما يقرأه القاضي، وأي خلل في التكييف أو الطلبات يرجع عليك من أول جلسة.','نكتبها على نموذج المحكمة وننقل بنود العقد بنصها.'],
    'قضيتك كاملة':['دفعت ومرت الجلسات وما شفت شي واضح.','وبعد كل جلسة يوصلك على واتساب وين وصلت قضيتك.'],
    'دراسة أوراقك':['قدمت طلبات رجعت لك مرفوضة، وما تدري وين الخلل.','يوصلك موضع التعطل وسببه مكتوب.']};
  var R4RATIO={'تحصيل حقك':'مقدم يبدأ فيه العمل + نسبة من اللي يتحصل فعلا','قضيتك كاملة':'+ 25٪ من المبلغ المحكوم به إذا كانت قضيتك مطالبة مالية'};
  var R4UNSURE={study:['تحصيل حقك','قسمة التركة','رفع دعوى','قضيتك كاملة'],c1:['رفع منع السفر','إنهاء طلب التنفيذ'],c2:['مذكرة في قضيتك','اعتراض على الحكم']};
  var R4URGENT=['اعتراض على الحكم','مذكرة في قضيتك','رفع منع السفر'];
  var R4INSIDE={'دليل المنفذ ضده':['وش داخل الدليل',['جدول أول خمسة أيام من التبليغ: كل خيار قدامك ووش يصير بعده','نموذج الإفصاح في ناجز خطوة بخطوة، ووش تكتب في كل قسم من أقسامه الاثنعشر','منع السفر: متى يصدر ومتى ينرفع','أسئلة ناس كانوا بنفس وضعك، وجوابها'],'21 صفحة بلغة واضحة'],
    'حزمة طالب التنفيذ':['وش داخل الحزمة',['عشرة أدلة في 127 صفحة، من رفع الطلب لين يوصلك المال','في كل دليل قائمة قبل ما ترفع، تتأكد منها عشان طلبك ما يرجع','كيف تقرأ رد الدائرة، ووش خياراتك إذا انرفض طلبك','المدين كتب أملاكه باسم غيره، أو مدينك شركة: دليل مستقل لكل حالة','تجيك ملف واحد، وكل دليل في ملف مستقل'],null]};
  function r4Product(){
    var buy=document.querySelector('[data-buy-now-form]');if(!buy)return;
    var t=r4H1(),h1=document.querySelector('main h1');
    var pk=r4Key(t,Object.keys(R4PAIN));
    if(pk&&h1&&!document.querySelector('.hq-r4-pain')){
      var p=R4PAIN[pk];var bx=r4El('div','hq-r4-pain','<b>'+p[0]+'</b>'+(p[1]?'<span>'+p[1]+'</span>':''));
      h1.parentNode.insertBefore(bx,h1.nextSibling);
    }
    var rk=r4Key(t,Object.keys(R4RATIO));
    if(rk&&!document.querySelector('.hq-r4-ratio')){
      var pr=null,tw=document.createTreeWalker(document.querySelector('main')||document.body,NodeFilter.SHOW_TEXT),nd;
      while(nd=tw.nextNode()){var pe=nd.parentElement;if(!pe||pe.closest('script,style,[data-product-card],[data-sticky-cta-add-to-cart],form'))continue;if(/\d[\d,]*\.\d\d/.test(nd.data)&&pe.offsetParent!==null){pr=pe;break;}}
      if(pr){var row=getComputedStyle(pr).display==='inline'?pr.parentElement:pr;row.parentNode.insertBefore(r4El('p','hq-r4-ratio',R4RATIO[rk]),row.nextSibling);}
    }
    var ik=r4Key(t,Object.keys(R4INSIDE));
    if(ik&&!document.querySelector('.hq-r4-inside')){
      var I=R4INSIDE[ik],li='';I[1].forEach(function(x){li+='<li>'+x+'</li>';});
      var ib=r4El('div','hq-r4-inside','<h2>'+I[0]+'</h2><ul>'+li+'</ul>'+(I[2]?'<p>'+I[2]+'</p>':''));
      var r=buy.parentElement;r.parentNode.insertBefore(ib,r);
    }
    var row2=buy.parentElement;
    if(!document.querySelector('.hq-r4-unsure')){
      var u=null;
      if(r4Key(t,R4UNSURE.study))u=['مو متأكد إنها الخدمة المناسبة لك؟ ابدأ بدراسة أوراقك، وإذا كملت معنا خلال ثلاثين يوم ينخصم مبلغها كامل.',R4L.study];
      else if(r4Key(t,R4UNSURE.c1))u=['محتار من وين تبدأ؟ استشارة ثلث ساعة تعرف فيها وضعك قبل ما تدفع على خدمة كاملة.',R4L.consult];
      else if(r4Key(t,R4UNSURE.c2))u=['الوقت ضيق ومو متأكد؟ استشارة ثلث ساعة تعرف فيها موقفك قبل ما تقرر.',R4L.consult];
      if(u){var ua=r4El('a','hq-r4-unsure',u[0]);ua.href=u[1];row2.parentNode.insertBefore(ua,row2.nextSibling);}
    }
    if(r4Key(t,R4URGENT)&&!document.querySelector('.hq-r4-urgent')){
      var ug=r4El('p','hq-r4-urgent','موعدك قريب؟ أرسل أوراقك أول ما تدفع، ونبدأ على طول');
      row2.parentNode.insertBefore(ug,row2.nextSibling);
    }
    var tr=document.querySelector('.hq-trust');
    if(tr&&!tr.dataset.r4){var ds=tr.querySelectorAll(':scope > div');if(ds[1]){var sp=ds[1].querySelector('span');if(sp){sp.textContent='أغلب الأسئلة اللي تجينا جوابها تحت في أسئلة تتكرر علينا';tr.dataset.r4='1';}}}
  }
  function hqR4(){
    [r4Home,r4Cat,r4Product].forEach(function(f){try{f();}catch(e){}});
  }

  function hqFaqExtra(){
    var x=window.HQ_FAQ_EXTRA,box=document.querySelector('.hq-faq'),h=document.querySelector('main h1');
    if(!x||!box||!h||box.dataset.hqExtra)return;box.dataset.hqExtra='1';
    Object.keys(x).forEach(function(k){if(h.textContent.indexOf(k)<0)return;
      x[k].forEach(function(it){var d=document.createElement('details');d.innerHTML='<summary></summary><p></p>';d.firstChild.textContent=it.q;d.lastChild.textContent=it.a;box.appendChild(d);});});
  }
