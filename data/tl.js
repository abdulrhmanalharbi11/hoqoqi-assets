window.HTL=async function(D){var W=ms=>new Promise(r=>setTimeout(r,ms));
for(var k=0;k<30&&!document.querySelector('.slate-editor');k++)await W(400);await W(1200);
var ed=document.querySelector('.slate-editor');if(ed.innerText.indexOf('الجواب باختصار')>-1)return 'already';
var first=ed.querySelector('[data-slate-node="text"],[data-slate-string]')||ed;var tw=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT);var n=tw.nextNode();
ed.focus();var r=document.createRange();r.setStart(n,0);r.collapse(true);var s=getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'));await W(400);
var html='<p><strong>الجواب باختصار:</strong> '+D.t+'</p><p></p>';var dt=new DataTransfer();dt.setData('text/html',html);dt.setData('text/plain','الجواب باختصار: '+D.t+'\n\n');
ed.dispatchEvent(new InputEvent('beforeinput',{inputType:'insertFromPaste',dataTransfer:dt,bubbles:true,cancelable:true}));await W(800);
var ok=ed.innerText.indexOf('الجواب باختصار')>-1;var len=ed.innerText.length;
var st=document.querySelector('input[name=status]');if(ok&&st&&!st.checked){st.click();await W(400);}
if(ok){[...document.querySelectorAll('button')].find(x=>x.innerText.trim()=='حفظ').click();await W(3000);}
return 'ok='+ok+' len='+len+' pub='+(st&&st.checked);};
