window.HIMG=async function(no){const W=ms=>new Promise(r=>setTimeout(r,ms));
let h;for(let t=0;t<30&&!(h=[...document.querySelectorAll('*')].find(e=>e.children.length==0&&e.textContent.trim()=='صور المنتج'));t++)await W(500);
let c=h;for(let i=0;i<4;i++)c=c.parentElement;await W(1500);
for(let k=0;k<4;k++){const rm=[...c.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||x.innerText).trim()=='إزالة');if(!rm)break;rm.click();await W(1500);const dd=document.querySelector('[role=dialog]');if(dd){const y=[...dd.querySelectorAll('button')].find(b=>/حذف|إزالة|تأكيد|نعم/.test(b.innerText));y&&y.click();await W(1200);}}
const ib=await (await fetch('https://raw.githubusercontent.com/abdulrhmanalharbi11/hoqoqi-assets/57e4e63/pimg/img'+no+'.jpg')).blob();const inp=c.querySelector('input[type=file]');const dt=new DataTransfer();dt.items.add(new File([ib],'hq'+no+'.jpg',{type:'image/jpeg'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
for(let t=0;t<30&&!document.querySelector('[role=dialog]');t++)await W(500);[...document.querySelector('[role=dialog]').querySelectorAll('button')].find(x=>x.innerText.trim()=='استخدام الصورة الأصلية').click();await W(6000);
const sv=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()=='حفظ المنتج');if(sv&&!sv.disabled){sv.click();await W(3000);}
return no+' '+[...c.querySelectorAll('img')].filter(i=>i.width>60).length;};
