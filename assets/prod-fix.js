(function(){
function fix(){
 if(!/\/products\//.test(location.pathname))return;
 var m=document.querySelector('main');if(!m)return;
 var isFile=/تسويها بنفسك/.test((m.innerText||'').slice(0,200));
 var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){var t=n.textContent;
  if(isFile&&t.indexOf('بعد الدفع نتواصل معك على الواتساب ونبدأ')>-1)n.textContent=t.replace('بعد الدفع نتواصل معك على الواتساب ونبدأ','يوصلك الملف للتحميل مباشرة بعد الدفع');
  if(t.indexOf('127 صفحة')>-1)n.textContent=t.replace('127 صفحة','139 صفحة');
  if(t.indexOf('21 صفحة بلغة واضحة')>-1)n.textContent=t.replace('21 صفحة','23 صفحة');
 }
 var hasFaq=[...m.querySelectorAll('h2,h3')].some(h=>/أسئلة تتكرر علينا/.test(h.textContent)&&h.parentElement&&h.parentElement.querySelectorAll('details,button,[data-state]').length>0);
 if(!hasFaq)[...m.querySelectorAll('span,p')].forEach(s=>{if(s.children.length==0&&/جوابها تحت في أسئلة تتكرر علينا/.test(s.textContent))s.style.display='none';});
}
setInterval(fix,900);
})();
