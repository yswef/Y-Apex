// © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
import { request, bridgeAvailable, isAdminSession } from './bridge.mjs';
const $ = selector => document.querySelector(selector);
const bridge = window.yApexMotherBridge;
const names = {overview:'نظرة عامة',requests:'طلبات الحسابات',users:'المستخدمون',devices:'الأجهزة',releases:'الإصدارات',licenses:'التراخيص',settings:'الإعدادات والمتطلبات',siblings:'التطبيقات الأخرى'};
let active = 'overview', loggedIn = false, generation = 0;
const el = (tag, text, className) => { const node=document.createElement(tag); if(text !== undefined) node.textContent=String(text); if(className) node.className=className; return node; };
function notice(text){ const n=$('#message');n.textContent=text;n.hidden=!text; }
function sessionView(authenticated){loggedIn=authenticated;$('#login').hidden=authenticated;$('#panel').hidden=!authenticated;$('#logout').hidden=!authenticated;}
function safeValue(value){return typeof value === 'string' || typeof value === 'number' ? String(value) : 'غير متاح';}
function card(label, value){const n=el('div',undefined,'card metric');n.append(el('small',label),el('strong',safeValue(value)));return n;}
function records(root, title, data, fields){const box=el('div',undefined,'card section');box.append(el('h2',title));if(!Array.isArray(data)||!data.length)box.append(el('p','لا توجد بيانات متاحة أو لم تُفعّل هذه الواجهة بعد.','empty'));else{const list=el('div',undefined,'list');for(const item of data.slice(0,100)){if(!item || typeof item !== 'object')continue;const r=el('div',undefined,'record');fields.forEach(([key,label],index)=>{const line=`${label}: ${safeValue(item[key])}`;r.append(el(index?'small':'strong',line));if(index)r.append(document.createElement('br'));});list.append(r);}box.append(list);}root.append(box);}
function title(root, text, subtitle){const h=el('div',undefined,'heading');const d=el('div');d.append(el('h1',text),el('p',subtitle));const refresh=el('button','تحديث','button refresh');refresh.type='button';refresh.addEventListener('click',()=>render(active));h.append(d,refresh);root.append(h);}
async function render(view){
 if(!loggedIn)return;active=view;const version=++generation;$('#page-title').textContent=names[view];document.querySelectorAll('#navigation button').forEach(b=>{const on=b.dataset.view===view;b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 const root=$('#panel');root.replaceChildren();notice('');title(root,names[view],'بيانات هذا التطبيق من اللوحة الأم فقط · وضع القراءة والاختبار');
 if(view==='requests'){const box=el('div',undefined,'card section');box.append(el('h2','طلبات الحسابات بانتظار المراجعة'),el('p','هذه الواجهة غير مرتبطة بعد بخدمة طلبات الحسابات. لن تظهر الطلبات هنا، ولا يمكن قبولها أو رفضها حتى توفر اللوحة الأم واجهة وصلاحيات معتمدة. يجب منع دخول الحساب إلى أن تتم الموافقة من الخادم.','empty'));root.append(box);return;}
 root.append(el('p','جارٍ تحميل البيانات…','empty'));
 try{
  const data=await request(bridge,view==='siblings'?'status':'control',view==='siblings'?{}:{op:view==='settings'?'settings':view});
  if(version!==generation||!loggedIn)return;
  root.lastChild.remove();
  if(view==='overview'){
   const grid=el('div',undefined,'grid');[['المستخدمون',data?.users_count],['التنزيلات',data?.downloads_count],['التراخيص',data?.licenses_count],['التقييمات',data?.ratings_count],['الأجهزة',data?.devices_count],['الإصدارات',data?.releases_count]].forEach(([label,value])=>grid.append(card(label,value)));root.append(grid);
   const box=el('div',undefined,'card section');box.append(el('h2','حالة التكامل'),el('p','الأرقام تظهر فقط عندما توفرها اللوحة الأم بنطاق التطبيق 7. يتطلب هذا العرض مطابقة عقد الاستجابة قبل التشغيل.','empty'));root.append(box);
  } else if(view==='siblings') records(root,'تطبيقات المطوّر',data?.sibling_apps,[['name','التطبيق'],['description','الوصف']]);
  else if(view==='settings'){
   const box=el('div',undefined,'card section');box.append(el('h2','إعدادات التطبيق'),el('p','تُدار الإعدادات والتراخيص من اللوحة الأم. لا يمكن تغييرها من هذه الواجهة قبل اعتماد عقد الصلاحيات.','empty'));root.append(box);
   const requirements=await request(bridge,'control',{op:'requirements'});if(version!==generation||!loggedIn)return;records(root,'متطلبات التطبيق',requirements?.items,[['title','المتطلب'],['status','الحالة'],['priority','الأولوية']]);
  } else {
   const fields={users:[['email','البريد'],['status','الحالة']],devices:[['name','الجهاز'],['status','الحالة']],releases:[['version','الإصدار'],['type','النوع']],licenses:[['status','الحالة'],['created_at','تاريخ الإنشاء']]};
   records(root,names[view],data?.items,fields[view]);
  }
 }catch{if(version!==generation||!loggedIn)return;root.replaceChildren();title(root,names[view],'لم نتمكن من تحميل البيانات.');notice('تعذر الاتصال باللوحة الأم أو لم تسمح الجلسة بالوصول. تحقق من الربط والصلاحيات.');}
}
async function restore(){if(!bridgeAvailable(bridge)){ $('#connection-warning').hidden=false;$('#submit').disabled=true;return; }try{const session=await request(bridge,'auth/session');if(isAdminSession(session)){sessionView(true);await render(active);}else sessionView(false);}catch{sessionView(false);notice('تعذر التحقق من الجلسة؛ تحقق من اتصال اللوحة الأم.');}}
$('#login-form').addEventListener('submit',async event=>{event.preventDefault();const submit=$('#submit');submit.disabled=true;notice('');try{await request(bridge,'auth/login',{method:'POST',body:{email:$('#email').value.trim(),password:$('#password').value}});$('#password').value='';const session=await request(bridge,'auth/session');if(!isAdminSession(session)){try{await request(bridge,'auth/logout',{method:'POST'});}catch{}notice('الحساب غير مخوّل لإدارة هذا التطبيق أو أن الجلسة غير صالحة.');return;}sessionView(true);await render('overview');}catch{notice('تعذر تسجيل الدخول. تحقق من بيانات الحساب والاتصال.');}finally{$('#password').value='';submit.disabled=false;}});
$('#logout').addEventListener('click',async()=>{++generation;sessionView(false);$('#panel').replaceChildren();try{await request(bridge,'auth/logout',{method:'POST'});notice('تم تسجيل الخروج.');}catch{$('#logout').hidden=false;notice('تعذر إلغاء الجلسة على الخادم. تحقق من الاتصال وأعد المحاولة.');}});
$('#navigation').addEventListener('click',event=>{const b=event.target.closest('button[data-view]');if(b&&loggedIn)render(b.dataset.view);});
restore();
// © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
