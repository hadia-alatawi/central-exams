/* سجل الاختبارات المركزية 1448هـ — يعمل داخل منصة الاختبارات المركزية عبر window.CE */
(function(){
const CE=window.CE;if(!CE)return;
const root=document.getElementById('logRoot'),out=document.getElementById('logOut');if(!root)return;
const esc=CE.esc,g=(m,f)=>CE.g(m,f);
const st=document.createElement('style');st.textContent=`
#vLog .lhead{display:flex;flex-wrap:wrap;gap:12px 24px;justify-content:space-between;align-items:flex-end;margin-bottom:16px}
#vLog .ltitle{font-size:clamp(26px,3.6vw,38px);line-height:1.15;color:var(--pri)}
#vLog h2{font-size:24px;margin:0 0 10px}
#vLog .lnote{color:var(--mut);font-size:15px;margin:4px 0 10px;max-width:75ch}
.lsecs{display:flex;gap:8px;overflow-x:auto;padding:4px 0 12px;scroll-snap-type:x proximity}
.lsecs button{flex:none;scroll-snap-align:start;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--ln);background:var(--pan);color:var(--ink);font-weight:700;display:inline-flex;align-items:center;gap:8px}
.lsecs button i{font-style:normal;width:24px;height:24px;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-size:13px}
.lsecs button[aria-pressed=true]{background:var(--pri);border-color:var(--pri);color:#fff}
.lsecs button[aria-pressed=true] i{background:rgba(255,255,255,.25)}
.lpane{background:var(--pan);border:1px solid var(--ln);border-radius:18px;padding:clamp(14px,3vw,28px)}
.lsub{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}
.lsub button{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--ln);background:transparent;color:var(--ink);font-weight:700}
.lsub button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.lt{width:100%;border-collapse:collapse;font-size:15px}
.lt th{background:var(--pri);color:#fff;padding:8px 6px;font-weight:700;white-space:nowrap}
.lt th small,.lt td small{display:block;font-weight:400;font-size:12px;opacity:.8}
.lt td{padding:5px;border-bottom:1px solid var(--ln);vertical-align:middle}
.lt td:first-child{text-align:center;color:var(--mut);width:34px}
.lt textarea.lta{min-height:44px;min-width:220px;resize:vertical;line-height:1.5;font:inherit}
@media (max-width:700px){
 #vLog .scroll{overflow:visible}
 #vLog .lt thead{display:none}
 #vLog .lt,#vLog .lt tbody{display:block}
 #vLog .lt tr{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;border:1px solid var(--ln);border-radius:14px;padding:10px 12px 12px;margin-bottom:12px;background:var(--pan)}
 #vLog .lt td{display:flex;flex-direction:column;gap:4px;border:0;padding:0;min-width:0}
 #vLog .lt td[data-l]::before{content:attr(data-l);font-size:12.5px;font-weight:800;color:var(--mut)}
 #vLog .lt td:first-child{grid-column:1/-1;flex-direction:row;align-items:center;gap:8px;width:auto;text-align:start;font-weight:800;color:var(--pri)}
 #vLog .lt td:first-child::before{content:"رقم"}
 #vLog .lt td:nth-child(2){grid-column:1/-1}
 #vLog .lt td:last-child:not([data-l]),#vLog .lt td:last-child[data-l=""]{grid-column:1/-1;align-items:flex-start}
 #vLog .lt td input,#vLog .lt td select,#vLog .lt td textarea{width:100%!important;min-width:0!important}
}
.lt input,.lt select,.lform input,.lform select,.lform textarea,.lrem textarea,.lrem input,#vLog textarea,#vLog select{width:100%;min-height:40px;padding:6px 10px;border:1px solid var(--ln);border-radius:9px;background:var(--bg);color:var(--ink);font:inherit;font-size:16px}
.lt.lm td{text-align:center}.lt.lm td.ln{text-align:right;white-space:nowrap}
.lt .lbad{border-color:#c8372d;background:#fdecea;color:#7a1c16}
.lt tr.st-ok td{background:color-mix(in srgb,#07A869 12%,transparent)}
.lt tr.st-go td{background:color-mix(in srgb,#e0a100 12%,transparent)}
.lx{min-width:40px;min-height:40px;border:0;border-radius:9px;background:transparent;color:#b3261e;font-size:16px}
.ladd,.lbtn{min-height:44px;padding:0 16px;border-radius:10px;border:1px dashed var(--pri);background:transparent;color:var(--pri);font-weight:700;margin-top:10px}
.lbtn{border-style:solid;margin-top:0}.lbtn.danger{color:#b3261e;border-color:#b3261e}
.ltools{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.ltools button{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid var(--ln);background:var(--bg);color:var(--ink);font-weight:700}
.lhead .ltools{margin-top:0}.lhead .ltools button:first-child{background:var(--pri);color:#fff;border-color:var(--pri)}
.lform{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px 16px;margin:6px 0 10px}
.lform label,.lrem label{display:grid;gap:4px;font-weight:700;font-size:14px}
.lform .wide{grid-column:1/-1}
.lrow{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin:8px 0}
.lrow label{display:flex;gap:6px;align-items:center}
.lpaste{border:1px solid var(--ln);border-radius:14px;padding:10px 14px;margin:0 0 12px}
.lpaste summary{cursor:pointer;font-weight:700;min-height:32px}
.lempty{color:var(--mut);text-align:center;padding:18px}
.lwarn{background:#fdecea;color:#7a1c16;border-radius:12px;padding:10px 14px;font-weight:700}
.lprog{display:flex;align-items:center;gap:12px;margin:0 0 12px;flex-wrap:wrap}
.lbar{flex:1 1 200px;height:12px;border-radius:99px;background:var(--bg);overflow:hidden;border:1px solid var(--ln)}
.lbar i{display:block;height:100%;background:var(--pri);border-radius:99px}
.lbar.sm{height:8px;margin-top:4px;min-width:80px}
.lstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 8px}
.lstats div{background:var(--bg);border-radius:14px;padding:12px 14px}
.lstats b{display:block;font-family:Cairo,Tajawal,sans-serif;font-size:clamp(22px,3vw,30px);color:var(--pri);line-height:1.2;white-space:nowrap}
.lstats span{color:var(--mut);font-size:14px}
#vLog .h3{font-size:18px;color:var(--pri);margin:18px 0 8px}
#vLog .box{border:2px dashed var(--pri);border-radius:14px;padding:12px 14px;margin-top:14px}
.ldot{display:inline-block;width:12px;height:12px;border-radius:50%;margin-inline-end:6px;vertical-align:middle}
.lrem{border:1px solid var(--ln);border-radius:14px;padding:12px 14px;margin:0 0 12px;display:grid;gap:8px}
.lremh{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:baseline}.lremh b{font-size:17px}
.lgain{font-weight:800}
#logOut{position:absolute;left:-12000px;top:0;width:794px}
`;document.head.appendChild(st);
const KEY='ceLog';
const SUBJ={i:['الرياضيات','العلوم','اللغة العربية','اللغة الإنجليزية'],p:['الرياضيات','العلوم','لغتي','اللغة الإنجليزية']};
const STRAT=['تعليم مباشر في مجموعات صغيرة مع أوراق عمل متدرّجة الصعوبة وتقويم قصير بعد كل حصة.','حصص علاجية مركّزة على المهارة مع أمثلة محلولة ثم تدريب موجّه ثم تدريب مستقل.','تعلّم بالأقران (طالب متقن مع زميل يحتاج دعمًا) ومهام تطبيقية من مواقف حياتية.','تدريب على أسئلة بنمط الاختبار المركزي مع تغذية راجعة فورية عبر منصة مدرستي أو عين.','نمذجة خطوات التفكير بصوت مسموع، وخرائط مفاهيم، وبطاقات خروج للتحقق من الفهم.'];
const BANDS=[['متقن',90,'#2e7d32'],['متمكن',75,'#07A869'],['مقبول',50,'#e0a100'],['يحتاج دعمًا',0,'#c8372d']];
const uid=()=>'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const defSk=()=>[{n:'المعرفة والتذكّر',m:10},{n:'التطبيق',m:10},{n:'الاستدلال وحل المشكلات',m:10}];
function defaults(){
  const subs=SUBJ[CE.S.s==='p'?'p':'i'];
  const R=g('مدير المدرسة','مديرة المدرسة');
  return {v:1,th:60,
    committee:[
      {r:R+' (رئيس اللجنة)',n:CE.S.principal||'',t:'الإشراف العام واستلام النماذج من نظام «اختبار» وحفظها'},
      {r:g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),n:'',t:'متابعة تغطية المقررات والتصحيح والرصد'},
      {r:g('الموجّه الطلابي','الموجّهة الطلابية'),n:'',t:'التهيئة النفسية والتواصل مع الأسر'},
      {r:g('مسؤول الكنترول','مسؤولة الكنترول'),n:'',t:'القاعات وأرقام الجلوس وحفظ الأوراق'},
      ...subs.map(s=>({r:g('معلم ','معلمة ')+s,n:'',t:'المراجعة والتصحيح وتحليل نتائج المادة'}))],
    prep:[
      ['تشكيل لجنة التحصيل الدراسي ولجان الاختبارات الفرعية بقرار',R],
      ['اجتماع اللجنة لدراسة الإطار وتعميم إدارة التعليم','لجنة التحصيل الدراسي'],
      ['متابعة إنهاء المقررات وتوقيع '+g('المعلمين','المعلمات')+' بذلك',g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية')],
      ['توعية '+g('الطلاب','الطالبات')+' وأولياء الأمور ونشر الإنفوجرافيك',g('الموجّه الطلابي','الموجّهة الطلابية')],
      ['تنفيذ خطة التهيئة النفسية',g('الموجّه الطلابي','الموجّهة الطلابية')],
      ['اختبار تجريبي بنمط المركزي وتدريب على ورقة الإجابة',g('معلمو المواد','معلمات المواد')],
      ['تجهيز القاعات وأرقام الجلوس وجداول الملاحظة',g('مسؤول الكنترول','مسؤولة الكنترول')],
      ['طباعة النماذج من نظام «اختبار» فور اعتمادها وحفظها بسرية',R],
      ['تشكيل لجنة التوجيه الطلابي وحصر '+g('الطلاب','الطالبات')+' المحتاجين للدعم',g('الموجّه الطلابي','الموجّهة الطلابية')],
      ['إعداد كشوف '+g('الطلاب','الطالبات')+' وأرقام الجلوس وتوزيع اللجان',g('مسؤول الكنترول','مسؤولة الكنترول')],
      ['إعداد جدول الملاحظة والاحتياط وتوقيع '+g('الملاحظين','الملاحظات'),g('وكيل شؤون الطلاب','وكيلة شؤون الطالبات')],
      ['تجهيز نماذج التصحيح المعتمدة وتشكيل فرق التصحيح والمراجعة والرصد',g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية')]
    ].map(([t,o])=>({t,o,d:'',ev:'',st:'لم يبدأ'})),
    ctasks:['تجهيز قاعات الاختبار وتهيئة كافة الظروف المناسبة للتطبيق.','المسؤولية المباشرة عن تطبيق ضوابط تنظيم أعمال الاختبارات والتزام المدرسة بها.','طباعة وحفظ نماذج الأسئلة من نظام «اختبار» بعدد '+g('الطلاب','الطالبات')+' قبل موعد الاختبار فور اعتمادها.','تشكيل فرق التصحيح والمراجعة والرصد.','حفظ أوراق الإجابات وقوائم الرصد وتسليمها للجنة الإشرافية عند الحاجة.','تحليل النتائج حسب المهارات وبناء الخطط العلاجية ورفع التقرير الختامي لإدارة التعليم.'],
    dec:{no:'',date:''},
    intro:'انطلاقًا من أهمية تجويد عمليات التعليم بما يعزز تكامل المنظومة التعليمية، ولكون الاختبارات من أهم الأساليب التي يُستفاد منها في تطوير أساليب التعليم وقياس مستوى التحصيل والوقوف على جوانب القوة والضعف وتحديد الفجوات التعليمية؛ تطبّق المدرسة الاختبارات المركزية وفق الإطار المعتمد لتوحيد معايير التقييم واستخلاص بيانات دقيقة عن مستويات أداء '+g('الطلاب','الطالبات')+'، بما يسهم في رسم الخطط التطويرية ورفع نواتج التعلم. ويأتي ذلك وفق إطار الاختبارات المركزية ولائحة تقويم الطالب وإجراءاتها التنفيذية ودليل الاختبارات (الأسس الفنية والعمليات الإجرائية). ويضم هذا السجل جميع أعمال المدرسة في الاختبارات المركزية للعام 1448هـ.',
    stype:'حكومي',sno:'',
    parents:{date:'',place:'مسرح المدرسة / عن بُعد',topics:['أهمية اللقاء: دور الاختبارات المركزية في تحسين جودة التعليم والعدالة بين '+g('الطلاب','الطالبات')+'.','تعريف الاختبارات المركزية وأهدافها وموعد تطبيقها.','دور الأسرة في الدعم النفسي والأكاديمي: بيئة هادئة، ومتابعة خطة المراجعة، وتعزيز الثقة وتجنّب القلق.','نصائح عملية: تنظيم النوم، والتغذية الصحية، والتحفيز دون ضغط، وخطة مراجعة مع فترات راحة.','آلية تنفيذ الاختبارات والتصحيح وإعلان النتائج وقنوات التواصل مع المدرسة.'],extra:20},
    meet:{no:'1',day:'',date:'',target:'لجنة التحصيل الدراسي في المدرسة',
      tasks:['نشر ثقافة الاختبارات المركزية.','إعداد الفصول المستهدفة للاختبارات.','توفير أقلام الرصاص والمحايات والبرايات.','كتابة أسماء '+g('الطلاب','الطالبات')+' على الطاولات مع رقم السجل المدني ورقم الجلوس.','ترتيب الأسماء تسلسليًا وفق الكشوف المعتمدة.'],
      dirs:['توعية '+g('الطلاب','الطالبات')+' بأهمية الاختبارات.','مراجعة شاملة للمناهج.','تدريب '+g('الطلاب','الطالبات')+' بنماذج مشابهة للاختبارات.','تدريب '+g('الطلاب','الطالبات')+' على ورقة الإجابة والتظليل.','حثّ '+g('الطلاب','الطالبات')+' على الحضور وعدم الغياب.'],topic:'العمليات الإجرائية: الاختبارات المركزية',extra:8,
      agenda:['حدود تطبيق الاختبارات المركزية.','اللجان المسؤولة عن الاختبارات المركزية في إدارات التعليم.','لجنة التحصيل الدراسي الداخلية بالمدرسة ومهامها.','التوصيات.'],
      points:['اختبارات يتم إعدادها من قبل لجان مختصة في إدارة التعليم.','تُحكَّم فنيًا من قبل إدارة تعليم أخرى في المواد التي يتم تقويمها تقويمًا ختاميًا.','أسئلة ذات مواصفات وضوابط في ضوء المناهج الدراسية.','تطبّق نهاية الفترة الدراسية ضمن اختبارات نهاية العام الدراسي.','تطبّق على جميع '+g('طلاب','طالبات')+' التعليم العام الحكومي والأهلي لقياس مستوى التحصيل الدراسي، ولمدير عام التعليم صلاحية تطبيقها لفترة أو فترات أخرى.'],
      recs:['تطبيق إجراءات الاختبار داخل المدرسة.','تشكيل فرق العمل واللجان الفرعية للاختبارات.','تجهيز قاعات الاختبار وتهيئة كافة الظروف المناسبة للتطبيق.','تطبيق ضوابط تنظيم أعمال الاختبارات والالتزام بها.','طباعة وحفظ نماذج الأسئلة من نظام «اختبار» بعدد '+g('الطلاب','الطالبات')+' قبل موعد الاختبار فور اعتمادها في النظام.','تشكيل فرق للتصحيح والمراجعة والرصد.','حفظ أوراق الإجابات وقوائم الرصد وتسليمها للجنة الإشرافية في حال الحاجة إليها.']},
    corr:{members:[{r:g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),role:'رئيسًا',n:''},...subs.map(x=>({r:g('معلم ','معلمة ')+x,role:'عضوًا',n:''}))],
      tasks:['استلام رئيس اللجنة أوراق الإجابات مع صور نماذج الإجابة من لجنة التحكم والضبط وفق النموذج (42)، وتسليمها للجان التصحيح وفقًا للتخصص.','تحديد أسماء وتواقيع المصححين والمراجعين والمدققين لكل مادة وفق النموذج (43).','في حالة اكتشاف خطأ في الأسئلة أو الإجابة النموذجية يُعدّ محضر بذلك وفق النموذجين (44، 45).','تدقيق عملية التصحيح وتدقيق عملية الرصد وفق النموذج (46).','مطابقة درجات الكشف المستخرج من نظام نور مع درجات أوراق الإجابة.','المصادقة والتوقيع على كشوف الرصد المستخرجة من نظام نور.','تسليم أوراق الإجابة بعد الرصد والمطابقة للجنة التحكم والضبط مع كشوف الرصد وفق النموذج (42).','تطبيق ضوابط التصحيح الآلي في أعمال الاختبارات (للمدارس المطبقة) وفق التعميم المنظم.','القيام بأي مهام أخرى يتم التكليف بها في مجال الاختصاص.']},
    teachers:subs.map(x=>({n:'',c:'',s:x})),
    sched:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'].map(day=>({day,date:'',c:'',s:''})),
    handover:subs.map(x=>({s:x,sheets:'',tm:''})),
    minutes:subs.map(s=>({s,rd:'',rfrom:'',rby:'',d:'',tm:'',env:'1',cp:'',seal:'سليمة',op:'',w1:'',w2:'',nt:''})),
    proctors:subs.map(s=>({s,room:'لجنة 1',p:'',alt:''})),
    exec:subs.map(s=>({s,pr:'',ab:'',st:'',en:'',nt:'',cond:'لا',condT:'',diff:'لا',diffT:''})),
    final:{pos:'',ch:'',rec:''},
    students:[],subjects:subs.map(n=>({n,sk:defSk()})),marks:{},remed:{}};
}
let L=null;
try{L=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!L||L.v!==1)L=defaults();
{const d=defaults();for(const k of Object.keys(d))if(L[k]==null)L[k]=d[k];for(const k of ['tasks','dirs'])if(!L.meet[k])L.meet[k]=d.meet[k];}
if(Array.isArray(L.sched)&&L.sched.some(r=>r.proc!=null)){L.sched=defaults().sched;try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}}
let sec='intro',si=0,svT=null,cls='';
const save=()=>{clearTimeout(svT);svT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}if(CE.mark)CE.mark()},300)};
const num=v=>{const n=parseFloat(String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.'));return isNaN(n)?null:n};
const pct=v=>Math.round(v*10)/10;

/* ---------- الحسابات ---------- */
function stats(k){
  const sub=L.subjects[k];if(!sub)return null;
  const sk=sub.sk,max=sk.reduce((a,b)=>a+(num(b.m)||0),0),mk=L.marks[k]||{};
  const rows=[];
  for(const st of L.students){
    const m=mk[st.id];if(!m||!m.some(v=>num(v)!==null))continue;
    const vals=sk.map((s,i)=>Math.max(0,Math.min(num(m[i])||0,num(s.m)||0)));
    const tot=vals.reduce((a,b)=>a+b,0);rows.push({st,vals,tot,p:max?tot*100/max:0});
  }
  const n=rows.length;
  const skills=sk.map((s,i)=>{const M=num(s.m)||0;const av=n?rows.reduce((a,r)=>a+r.vals[i],0)/n:0;const need=rows.filter(r=>M&&r.vals[i]*100/M<L.th);return {n:s.n,m:M,av,p:M?av*100/M:0,need}});
  const bands=BANDS.map((b,i)=>({l:b[0],min:b[1],c:b[2],n:rows.filter(r=>r.p>=b[1]&&(i===0||r.p<BANDS[i-1][1])).length}));
  const byCls={};rows.forEach(r=>{const c=r.st.c||'—';(byCls[c]=byCls[c]||[]).push(r.p)});
  const ps=rows.map(r=>r.p);
  return {sub,max,rows,n,skills,bands,cls:Object.entries(byCls).map(([c,a])=>({c,n:a.length,av:a.reduce((x,y)=>x+y,0)/a.length})),
    avg:n?ps.reduce((a,b)=>a+b,0)/n:0,hi:n?Math.max(...ps):0,lo:n?Math.min(...ps):0,pass:n?rows.filter(r=>r.p>=50).length*100/n:0};
}
function remedRows(k){
  const s=stats(k);if(!s||!s.n)return [];
  return s.skills.map((x,i)=>({x,i})).filter(o=>o.x.p<L.th||o.x.need.length).map((o,j)=>{
    const key=k+'|'+o.i,r=L.remed[key]||{};
    return {key,sk:o.x,st:r.st!=null?r.st:STRAT[j%STRAT.length],o:r.o!=null?r.o:g('معلم ','معلمة ')+s.sub.n,d:r.d||'',af:r.af||''};
  });
}

/* ---------- الواجهة ---------- */
const SECS=[['intro','المقدمة'],['meeting','اجتماع الاختبارات'],['committee','قرارات اللجان'],['prep','خطة الاستعداد'],['students','كشوف '+g('الطلاب','الطالبات')],['minutes','محاضر الأسئلة'],['proctors','الملاحظة والتنفيذ'],['handover','تسليم الأوراق'],['results','رصد النتائج'],['analysis','التحليل'],['remed','الخطة العلاجية'],['final','التقرير الختامي']];
const inp=(p,v,o={})=>`<input data-p="${p}" value="${esc(v==null?'':v)}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.type?` type="${o.type}"`:''}${o.w?` style="width:${o.w}"`:''}${o.mode?` inputmode="${o.mode}"`:''} aria-label="${esc(o.al||o.ph||'')}">`;
const sel=(p,v,opts)=>`<select data-p="${p}">${opts.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')}</select>`;
const del=(p,i)=>`<button class="lx" data-act="del" data-p="${p}" data-i="${i}" aria-label="حذف">✕</button>`;
const subjTabs=()=>`<div class="lsub">${L.subjects.map((s,i)=>`<button data-act="subj" data-i="${i}" aria-pressed="${i===si}">${esc(s.n)}</button>`).join('')}</div>`;
const tools=k=>`<div class="ltools"><button data-act="exp" data-k="${k}" data-f="pdf">طباعة PDF</button><button data-act="exp" data-k="${k}" data-f="word">تنزيل Word</button><button data-act="exp" data-k="${k}" data-f="ppt">PowerPoint</button></div>`;

const listEd=(p,arr,ph)=>`<div class="scroll"><table class="lt"><tbody>${arr.map((t,i)=>`<tr><td>${i+1}</td><td>${inp(p+'|'+i,t,{ph:ph||''})}</td><td>${del(p,i)}</td></tr>`).join('')}</tbody></table></div><button class="ladd" data-act="add" data-p="${p}">＋ إضافة</button>`;
const stageTxt=()=>CE.S.s==='p'?'الابتدائية':'المتوسطة';
const gradesRows=()=>CE.S.s==='p'?[['الابتدائية','الثالث الابتدائي','اللغة العربية – الرياضيات'],['الابتدائية','السادس الابتدائي','اللغة العربية – الرياضيات – العلوم – اللغة الإنجليزية'],['الابتدائية (عند التوسع)','الرابع / الخامس','اللغة العربية – الرياضيات – العلوم – اللغة الإنجليزية']]:[['المتوسطة','الثالث المتوسط','اللغة العربية – الرياضيات – العلوم – اللغة الإنجليزية'],['المتوسطة (عند التوسع)','الأول / الثاني','اللغة العربية – الرياضيات – العلوم – اللغة الإنجليزية']];
function vIntro(){
  return `<h2>المقدمة والتعريف</h2>
  <div class="lform"><label class="wide">مقدمة السجل<textarea data-p="intro" rows="6">${esc(L.intro)}</textarea></label>
  <label>نوع المدرسة${sel('stype',L.stype,['حكومي','أهلي'])}</label><label>رقم المدرسة${inp('sno',L.sno,{ph:'........'})}</label></div>
  <h3 class="h3">الصفوف المستهدفة (${stageTxt()})</h3>
  <table class="lt"><thead><tr><th>المرحلة</th><th>الصف</th><th>المواد المستهدفة</th></tr></thead><tbody>${gradesRows().map(r=>`<tr><td style="text-align:center">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
  <p class="lnote">تتضمن صفحة المقدمة في التقرير أيضًا: تعريف الاختبارات المركزية وأهدافها وحدود تطبيقها.</p>${tools('intro')}`;
}
function vMeeting(){
  const m=L.meet;
  return `<h2>اجتماع الاختبارات المركزية</h2>
  <div class="lform"><label>رقم الاجتماع${inp('meet|no',m.no,{w:'90px'})}</label><label>اليوم${inp('meet|day',m.day,{ph:'الأحد'})}</label><label>التاريخ${inp('meet|date',m.date,{ph:'—/—/١٤٤٨هـ'})}</label><label>الفئة المستهدفة${inp('meet|target',m.target)}</label><label class="wide">موضوع الاجتماع${inp('meet|topic',m.topic)}</label></div>
  <h3 class="h3">جدول الأعمال</h3>${listEd('meet|agenda',m.agenda)}
  <h3 class="h3">ما تم استعراضه</h3>${listEd('meet|points',m.points)}
  <h3 class="h3">مهام اللجنة التنفيذية</h3>${listEd('meet|tasks',m.tasks)}
  <h3 class="h3">التوجيهات</h3>${listEd('meet|dirs',m.dirs)}
  <h3 class="h3">التوصيات</h3>${listEd('meet|recs',m.recs)}
  <div class="lrow"><label class="lnote">صفوف إضافية فارغة في كشف توقيع ${g('المعلمين','المعلمات')} ${inp('meet|extra',m.extra,{w:'70px',mode:'numeric'})}</label></div>
  ${tools('meeting')}
  <h3 class="h3">لقاء أولياء الأمور</h3>
  <div class="lform"><label>التاريخ${inp('parents|date',L.parents.date,{ph:'—/—/١٤٤٨هـ'})}</label><label>المكان${inp('parents|place',L.parents.place)}</label><label>صفوف فارغة في كشف الحضور${inp('parents|extra',L.parents.extra,{w:'70px',mode:'numeric'})}</label></div>
  ${listEd('parents|topics',L.parents.topics)}
  <div class="ltools"><button data-act="exp" data-k="parents" data-f="pdf">طباعة محضر اللقاء وكشف الحضور</button><button data-act="exp" data-k="parents" data-f="word">Word</button></div>`;
}
function vHandover(){
  const h=L.handover[si]||{},a=auto(si),P=`handover|${si}|`;
  return `<h2>نموذج تسليم الاختبارات المركزية لإدارة التعليم</h2>${subjTabs()}
  <div class="lstats"><div><b>${a.cls||'—'}</b><span>عدد الفصول</span></div><div><b>${a.n}</b><span>عدد ${g('الطلاب','الطالبات')}</span></div><div><b>${a.ab}</b><span>عدد الغياب</span></div></div>
  <p class="lnote">الأعداد تُحسب تلقائيًا من الكشوف وسجل الغياب.</p>
  <div class="lform"><label>عدد أوراق الإجابة${inp(P+'sheets',h.sheets,{mode:'numeric',ph:String(a.n-a.ab)})}</label><label>وقت الاختبار${inp(P+'tm',h.tm,{ph:'7:30 – 9:30'})}</label></div>
  <div class="ltools"><button data-act="exp" data-k="handover1" data-f="pdf">طباعة نموذج المادة</button><button data-act="exp" data-k="handover1" data-f="word">Word للمادة</button><button data-act="exp" data-k="handover" data-f="pdf">نماذج كل المواد PDF</button><button data-act="exp" data-k="handover" data-f="word">نماذج كل المواد Word</button></div>`;
}
const nrm=t=>String(t||'').replace(/[\s()]/g,'').replace(/^ال|اللغة|لغة/g,'').replace(/ال/g,'');
function scOf(k){const sn=nrm((L.subjects[k]||{}).n);return L.sched.find(r=>{const x=nrm(r.s);return x&&(x.includes(sn)||sn.includes(x))})||{}}
function auto(k){const ex=L.exec[k]||{};const ab=(ex.ab||'').split(/\n/).map(t=>t.trim()).filter(Boolean).length;const n=L.students.length;return {n,ab,cls:new Set(L.students.map(x=>x.c).filter(Boolean)).size,pr:num(ex.pr)!==null?num(ex.pr):n-ab}}
function vCommittee(){
  return `<h2>قرار تشكيل لجنة الاختبارات المركزية</h2>
  <div class="lform"><label>رقم القرار${inp('dec|no',L.dec.no,{ph:'........'})}</label><label>تاريخه${inp('dec|date',L.dec.date,{ph:'—/—/١٤٤٨هـ'})}</label></div>
  <h3 class="h3">مهام اللجنة</h3>
  <div class="scroll"><table class="lt"><tbody>${L.ctasks.map((t,i)=>`<tr><td>${i+1}</td><td>${inp(`ctasks|${i}`,t)}</td><td>${del('ctasks',i)}</td></tr>`).join('')}</tbody></table></div><button class="ladd" data-act="add" data-p="ctasks">＋ إضافة مهمة</button>
  <h3 class="h3">الأعضاء</h3>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>الصفة</th><th>الاسم</th><th>المهمة</th><th></th></tr></thead><tbody>
  ${L.committee.map((r,i)=>`<tr><td>${i+1}</td><td>${inp(`committee|${i}|r`,r.r)}</td><td>${inp(`committee|${i}|n`,r.n,{ph:'الاسم'})}</td><td>${inp(`committee|${i}|t`,r.t)}</td><td>${del('committee',i)}</td></tr>`).join('')}
  </tbody></table></div><button class="ladd" data-act="add" data-p="committee">＋ إضافة عضو</button>
  <h3 class="h3">قرار تشكيل لجنة التصحيح والمراجعة</h3>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>العمل</th><th>الصفة</th><th>الاسم</th><th></th></tr></thead><tbody>
  ${L.corr.members.map((r,i)=>`<tr><td>${i+1}</td><td>${inp(`corr|members|${i}|r`,r.r)}</td><td>${inp(`corr|members|${i}|role`,r.role,{w:'90px'})}</td><td>${inp(`corr|members|${i}|n`,r.n,{ph:'الاسم'})}</td><td>${del('corr|members',i)}</td></tr>`).join('')}
  </tbody></table></div><button class="ladd" data-act="add" data-p="corr|members">＋ إضافة عضو</button>
  <details class="lpaste" style="margin-top:12px"><summary>مهام لجنة التصحيح والمراجعة (${L.corr.tasks.length})</summary>${listEd('corr|tasks',L.corr.tasks)}</details>
  <h3 class="h3">كشف ${g('المعلمين','المعلمات')} ${g('المستهدفة موادهم','المستهدفة موادهن')}</h3>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>الاسم</th><th>الصف</th><th>المادة</th><th></th></tr></thead><tbody>
  ${L.teachers.map((r,i)=>`<tr><td>${i+1}</td><td>${inp(`teachers|${i}|n`,r.n,{ph:'الاسم'})}</td><td>${inp(`teachers|${i}|c`,r.c,{w:'110px'})}</td><td>${inp(`teachers|${i}|s`,r.s)}</td><td>${del('teachers',i)}</td></tr>`).join('')}
  </tbody></table></div><button class="ladd" data-act="add" data-p="teachers">＋ إضافة</button>${tools('committee')}`;
}
function vPrep(){
  const done=L.prep.filter(r=>r.st==='مكتمل').length,p=L.prep.length?Math.round(done*100/L.prep.length):0;
  return `<h2>خطة الاستعداد</h2>
  <div class="lprog"><div class="lbar"><i style="width:${p}%"></i></div><b>${p}%</b><span>${done} من ${L.prep.length} مكتمل</span></div>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>الإجراء</th><th>المسؤول</th><th>الموعد</th><th>الشاهد</th><th>الحالة</th><th></th></tr></thead><tbody>
  ${L.prep.map((r,i)=>`<tr class="st-${r.st==='مكتمل'?'ok':r.st==='جارٍ'?'go':'no'}"><td>${i+1}</td><td><textarea data-p="prep|${i}|t" rows="2" class="lta" aria-label="الإجراء">${esc(r.t||'')}</textarea></td><td>${inp(`prep|${i}|o`,r.o)}</td><td>${inp(`prep|${i}|d`,r.d,{ph:'—/—/١٤٤٨',w:'110px'})}</td><td>${inp(`prep|${i}|ev`,r.ev,{ph:'محضر/قرار',w:'120px'})}</td><td>${sel(`prep|${i}|st`,r.st,['لم يبدأ','جارٍ','مكتمل'])}</td><td>${del('prep',i)}</td></tr>`).join('')}
  </tbody></table></div><button class="ladd" data-act="add" data-p="prep">＋ إضافة إجراء</button>
  <h3 class="h3">جدول اختبارات المواد المشمولة</h3>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>اليوم</th><th>التاريخ</th><th>الصف</th><th>المادة المركزية</th><th></th></tr></thead><tbody>
  ${L.sched.map((r,i)=>`<tr><td>${i+1}</td><td>${inp(`sched|${i}|day`,r.day,{ph:'اليوم',w:'90px'})}</td><td>${inp(`sched|${i}|date`,r.date,{ph:'—/—/١٤٤٨هـ',w:'120px'})}</td><td>${inp(`sched|${i}|c`,r.c,{ph:'الصف'})}</td><td>${inp(`sched|${i}|s`,r.s,{ph:'المادة'})}</td><td>${del('sched',i)}</td></tr>`).join('')}
  </tbody></table></div><button class="ladd" data-act="add" data-p="sched">＋ إضافة</button><p class="lnote">الأيام لأسبوعين للاسترشاد؛ ${g('اكتب','اكتبي')} التاريخ والصف والمادة وفق جدول الإدارة العامة للتعليم المعتمد، ${g('واحذف','واحذفي')} أيام الأسبوع الثاني إن كانت الاختبارات أسبوعًا واحدًا.</p>${tools('prep')}`;
}
function vMinutes(){
  const m=L.minutes[si]||{};const P=`minutes|${si}|`;
  return `<h2>محضر استلام الأسئلة ومحضر فتح المظروف</h2>${subjTabs()}
  <div class="lform">
   <label>المادة${inp(P+'s',m.s)}</label>
   <label>تاريخ استلام الأسئلة${inp(P+'rd',m.rd,{ph:'—/—/١٤٤٨هـ'})}</label>
   <label>جهة التسليم${inp(P+'rfrom',m.rfrom,{ph:'نظام «اختبار» / إدارة التعليم'})}</label>
   <label>${g('المستلم','المستلمة')}${inp(P+'rby',m.rby,{ph:'الاسم'})}</label>
   <label>تاريخ الاختبار${inp(P+'d',m.d,{ph:'—/—/١٤٤٨هـ'})}</label>
   <label>وقت فتح المظروف${inp(P+'tm',m.tm,{ph:'مثال: 7:15 صباحًا'})}</label>
   <label>عدد المظاريف${inp(P+'env',m.env,{mode:'numeric'})}</label>
   <label>عدد النسخ المطبوعة${inp(P+'cp',m.cp,{mode:'numeric',ph:'بعدد '+g('الطلاب','الطالبات')})}</label>
   <label>حالة الأختام${sel(P+'seal',m.seal,['سليمة','غير سليمة'])}</label>
   <label>${g('القائم بالفتح','القائمة بالفتح')}${inp(P+'op',m.op,{ph:'الاسم'})}</label>
   <label>الشاهد الأول${inp(P+'w1',m.w1,{ph:'الاسم'})}</label>
   <label>الشاهد الثاني${inp(P+'w2',m.w2,{ph:'الاسم'})}</label>
   <label class="wide">ملاحظات${inp(P+'nt',m.nt,{ph:'لا يوجد'})}</label>
  </div>
  ${m.seal==='غير سليمة'?'<p class="lwarn">الأختام غير سليمة: أوقفي الفتح، وأعدّي محضر مخالفة (نموذج 55)، واطلبي الأسئلة البديلة من اللجنة الإشرافية.</p>':''}
  <div class="ltools"><button data-act="exp" data-k="minutes1" data-f="pdf">طباعة محضر هذه المادة</button><button data-act="exp" data-k="minutes1" data-f="word">Word لهذه المادة</button><button data-act="exp" data-k="minutes" data-f="pdf">طباعة كل المحاضر</button><button data-act="exp" data-k="minutes" data-f="word">Word لكل المحاضر</button></div>`;
}
function vStudents(){
  const cl=[...new Set(L.students.map(s=>s.c).filter(Boolean))];
  const list=L.students.map((s,i)=>({s,i})).filter(o=>!cls||o.s.c===cls);
  return `<h2>كشوف ${g('الطلاب','الطالبات')}</h2>
  <details class="lpaste" ${L.students.length?'':'open'}><summary>إضافة أسماء دفعة واحدة (لصق من إكسل أو نور)</summary>
   <p class="lnote">اسم في كل سطر. ولإضافة الفصل ورقم الجلوس انسخي الأعمدة من إكسل بالترتيب: الاسم، الفصل، رقم الجلوس.</p>
   <textarea id="lPaste" rows="5" placeholder="مثال:&#10;سارة محمد العتيبي	3/1	101&#10;نورة خالد الشهري	3/1	102"></textarea>
   <div class="lrow"><label>الفصل الافتراضي ${`<input id="lCls" placeholder="مثال: 3/1" style="width:110px">`}</label><button class="ladd" data-act="paste">إضافة إلى الكشف</button></div>
  </details>
  <div class="lrow"><span class="lnote">العدد: <b>${L.students.length}</b></span>
   ${cl.length?`<select id="lFilt" aria-label="تصفية حسب الفصل"><option value="">كل الفصول</option>${cl.map(c=>`<option${c===cls?' selected':''}>${esc(c)}</option>`).join('')}</select>`:''}
   <label class="lnote">ترقيم الجلوس من <input id="lSeat" value="101" style="width:80px" inputmode="numeric"></label><button class="lbtn" data-act="seat">ترقيم تلقائي</button>
   <button class="lbtn" data-act="sort">ترتيب أبجدي</button>
   ${L.students.length?'<button class="lbtn danger" data-act="clrSt">مسح الكشف</button>':''}</div>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>الاسم</th><th>الفصل</th><th>رقم الجلوس</th><th>اللجنة/القاعة</th><th></th></tr></thead><tbody>
  ${list.map((o,j)=>`<tr><td>${j+1}</td><td>${inp(`students|${o.i}|n`,o.s.n)}</td><td>${inp(`students|${o.i}|c`,o.s.c,{w:'80px'})}</td><td>${inp(`students|${o.i}|seat`,o.s.seat,{w:'80px',mode:'numeric'})}</td><td>${inp(`students|${o.i}|room`,o.s.room,{w:'90px'})}</td><td>${del('students',o.i)}</td></tr>`).join('')||`<tr><td colspan="6" class="lempty">لا توجد أسماء بعد. ألصقيها من الأعلى أو أضيفي ${g('طالبًا','طالبة')}.</td></tr>`}
  </tbody></table></div><button class="ladd" data-act="add" data-p="students">＋ إضافة ${g('طالب','طالبة')}</button>${tools('students')}`;
}
function vResults(){
  const sub=L.subjects[si],mk=L.marks[si]||{},max=sub.sk.reduce((a,b)=>a+(num(b.m)||0),0);
  return `<h2>رصد النتائج حسب المهارات</h2>${subjTabs()}
  <details class="lpaste"><summary>مهارات مادة ${esc(sub.n)} ودرجاتها (${max} درجة)</summary>
   <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>المهارة</th><th>الدرجة العظمى</th><th></th></tr></thead><tbody>
   ${sub.sk.map((k,i)=>`<tr><td>${i+1}</td><td>${inp(`subjects|${si}|sk|${i}|n`,k.n)}</td><td>${inp(`subjects|${si}|sk|${i}|m`,k.m,{w:'80px',mode:'decimal'})}</td><td>${sub.sk.length>1?del(`subjects|${si}|sk`,i):''}</td></tr>`).join('')}
   </tbody></table></div><button class="ladd" data-act="addSk">＋ إضافة مهارة</button>
   <p class="lnote">اكتبي مهارات جدول المواصفات للمادة (مثل: المادة والطاقة، القوى والحركة…) أو المستويات المعرفية، وتُحسب نسبة الإتقان لكل مهارة تلقائيًا.</p>
  </details>
  ${L.students.length?`<div class="scroll"><table class="lt lm"><thead><tr><th>م</th><th>الاسم</th>${sub.sk.map(k=>`<th>${esc(k.n)}<small>من ${esc(k.m)}</small></th>`).join('')}<th>المجموع</th><th>%</th></tr></thead><tbody>
   ${L.students.map((s,j)=>{const m=mk[s.id]||[];const t=sub.sk.reduce((a,k,i)=>a+Math.min(num(m[i])||0,num(k.m)||0),0);const has=m.some(v=>num(v)!==null);
     return `<tr><td>${j+1}</td><td class="ln">${esc(s.n||'—')}<small>${esc(s.c||'')}</small></td>${sub.sk.map((k,i)=>`<td>${inp(`marks|${si}|${s.id}|${i}`,m[i],{w:'58px',mode:'decimal',al:k.n})}</td>`).join('')}<td id="lt-${s.id}">${has?pct(t):''}</td><td id="lp-${s.id}">${has&&max?pct(t*100/max)+'%':''}</td></tr>`}).join('')}
   </tbody></table></div>`:`<p class="lempty">أضيفي ${g('الطلاب','الطالبات')} أولًا من تبويب «كشوف ${g('الطلاب','الطالبات')}».</p>`}
  ${tools('results')}`;
}
const tiles2=a=>`<div class="tiles">${a.map(([h,t])=>`<div class="tile"><b>${h}</b><p>${t}</p></div>`).join('')}</div>`;
const bar=(p,c)=>`<div class="lbar sm"><i style="width:${Math.max(0,Math.min(100,p))}%;background:${c}"></i></div>`;
function anaHTML(s,forPrint){
  if(!s.n)return `<p class="lempty">لا توجد درجات مرصودة لمادة ${esc(s.sub.n)} بعد.</p>`;
  const col=p=>p>=L.th?'#2e7d32':'#c8372d';
  const weak=s.skills.filter(x=>x.p<L.th).sort((a,b)=>a.p-b.p);
  if(forPrint)return tiles2([['عدد المرصودين',String(s.n)],['متوسط الأداء',pct(s.avg)+'%'],['نسبة الاجتياز (50%+)',pct(s.pass)+'%'],['أعلى / أدنى',pct(s.hi)+'% / '+pct(s.lo)+'%']])+anaRest(s);
  return `<div class="lstats"><div><b>${s.n}</b><span>${g('طالبًا مرصودًا','طالبة مرصودة')}</span></div><div><b>${pct(s.avg)}%</b><span>متوسط الأداء</span></div><div><b>${pct(s.pass)}%</b><span>نسبة الاجتياز (50%+)</span></div><div><b>${pct(s.hi)}% / ${pct(s.lo)}%</b><span>أعلى / أدنى</span></div></div>${anaRest(s)}`;
}
function anaRest(s){
  const col=p=>p>=L.th?'#2e7d32':'#c8372d';
  const weak=s.skills.filter(x=>x.p<L.th).sort((a,b)=>a.p-b.p);
  return `<h3 class="h3">الإتقان حسب المهارات (حد الإتقان ${L.th}%)</h3>
  <table class="pt3 lt"><thead><tr><th>م</th><th>المهارة</th><th>المتوسط</th><th>نسبة الإتقان</th><th>دون الحد</th></tr></thead><tbody>
  ${s.skills.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.n)}</td><td>${pct(x.av)} من ${x.m}</td><td><b style="color:${col(x.p)}">${pct(x.p)}%</b>${bar(x.p,col(x.p))}</td><td>${x.need.length}</td></tr>`).join('')}
  </tbody></table>
  <h3 class="h3">توزيع مستويات الأداء</h3>
  <table class="pt3 lt"><thead><tr><th>م</th><th>المستوى</th><th>العدد</th><th>النسبة</th></tr></thead><tbody>
  ${s.bands.map((b,i)=>`<tr><td>${i+1}</td><td><span class="ldot" style="background:${b.c}"></span>${b.l} (${b.min?b.min+'%'+(i?'–'+(BANDS[i-1][1]-1)+'%':' فأكثر'):'أقل من 50%'})</td><td>${b.n}</td><td>${pct(b.n*100/s.n)}%${bar(b.n*100/s.n,b.c)}</td></tr>`).join('')}
  </tbody></table>
  ${s.cls.length>1?`<h3 class="h3">المقارنة بين الفصول</h3><table class="pt3 lt"><thead><tr><th>م</th><th>الفصل</th><th>العدد</th><th>المتوسط</th></tr></thead><tbody>${s.cls.map((c,i)=>`<tr><td>${i+1}</td><td>${esc(c.c)}</td><td>${c.n}</td><td>${pct(c.av)}%${bar(c.av,col(c.av))}</td></tr>`).join('')}</tbody></table>`:''}
  <div class="box"><b>القراءة السريعة:</b> ${weak.length?`المهارات الأضعف: ${weak.map(x=>esc(x.n)+' ('+pct(x.p)+'%)').join('، ')}، وتنتقل تلقائيًا إلى الخطة العلاجية.`:'جميع المهارات فوق حد الإتقان؛ يُكتفى بخطة إثرائية للمتقنين ومتابعة من هم دون الحد فرديًا.'}</div>`;
}
function vAnalysis(){
  return `<h2>تحليل النتائج حسب المهارات</h2>${subjTabs()}
  <div class="lrow"><label class="lnote">حد الإتقان <input id="lTh" value="${L.th}" style="width:70px" inputmode="numeric">%</label></div>
  ${anaHTML(stats(si))}
  <div class="ltools"><button data-act="exp" data-k="analysis1" data-f="pdf">طباعة تحليل المادة</button><button data-act="exp" data-k="analysis1" data-f="word">Word للمادة</button><button data-act="exp" data-k="analysis" data-f="pdf">تحليل كل المواد PDF</button><button data-act="exp" data-k="analysis" data-f="word">تحليل كل المواد Word</button></div>`;
}
function vRemed(){
  const rr=remedRows(si);
  return `<h2>الخطة العلاجية</h2>${subjTabs()}
  <p class="lnote">تُبنى تلقائيًا من المهارات التي نسبة إتقانها أقل من ${L.th}% أو فيها ${g('طلاب','طالبات')} دون الحد. عدّلي الاستراتيجية والمسؤول والموعد كما تشائين.</p>
  ${rr.length?rr.map((r,i)=>`<div class="lrem"><div class="lremh"><b>${i+1}. ${esc(r.sk.n)}</b><span style="color:${r.sk.p>=L.th?'#2e7d32':'#c8372d'}">إتقان ${pct(r.sk.p)}%</span><span>${r.sk.need.length} ${g('طالب','طالبة')} دون الحد</span></div>
   <label>الاستراتيجية<textarea data-rk="${r.key}" data-f="st" rows="2">${esc(r.st)}</textarea></label>
   <div class="lrow"><label>المسؤول<input data-rk="${r.key}" data-f="o" value="${esc(r.o)}"></label><label>المدة/الموعد<input data-rk="${r.key}" data-f="d" value="${esc(r.d)}" placeholder="مثال: أسبوعان"></label><label>الإتقان بعد العلاج %<input data-rk="${r.key}" data-f="af" value="${esc(r.af)}" inputmode="decimal" placeholder="متابعة التحسّن" style="width:120px"></label>${num(r.af)!==null?`<span class="lgain" style="color:${num(r.af)>=r.sk.p?'#2e7d32':'#c8372d'}">${num(r.af)>=r.sk.p?'▲':'▼'} ${pct(Math.abs(num(r.af)-r.sk.p))} نقطة</span>`:''}</div>
   ${r.sk.need.length?`<details><summary>${g('الطلاب المستهدفون','الطالبات المستهدفات')}</summary><p>${r.sk.need.map(x=>esc(x.st.n||'—')+(x.st.c?' ('+esc(x.st.c)+')':'')).join('، ')}</p></details>`:''}</div>`).join(''):`<p class="lempty">${stats(si).n?'لا توجد مهارات دون حد الإتقان في هذه المادة.':'ارصدي درجات المادة أولًا لتُبنى الخطة العلاجية.'}</p>`}
  <div class="ltools"><button data-act="exp" data-k="remed1" data-f="pdf">طباعة خطة المادة</button><button data-act="exp" data-k="remed1" data-f="word">Word للمادة</button><button data-act="exp" data-k="remed" data-f="pdf">خطط كل المواد PDF</button><button data-act="exp" data-k="remed" data-f="word">خطط كل المواد Word</button></div>`;
}
function vProctors(){
  const ex=L.exec[si]||{},P=`exec|${si}|`;
  return `<h2>توزيع ${g('الملاحظين','الملاحظات')} وسجل التنفيذ والغياب</h2>
  <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>المادة/اليوم</th><th>اللجنة/القاعة</th><th>${g('الملاحظ','الملاحظة')}</th><th>الاحتياط</th><th></th></tr></thead><tbody>
  ${L.proctors.map((r,i)=>`<tr><td>${i+1}</td><td>${inp(`proctors|${i}|s`,r.s)}</td><td>${inp(`proctors|${i}|room`,r.room,{w:'100px'})}</td><td>${inp(`proctors|${i}|p`,r.p,{ph:'الاسم'})}</td><td>${inp(`proctors|${i}|alt`,r.alt,{ph:'الاسم'})}</td><td>${del('proctors',i)}</td></tr>`).join('')}
  </tbody></table></div><button class="ladd" data-act="add" data-p="proctors">＋ إضافة صف</button>
  <h3 class="h3">سجل التنفيذ والغياب</h3>${subjTabs()}
  <div class="lform">
   <label>وقت البدء${inp(P+'st',ex.st,{ph:'7:30'})}</label><label>وقت الانتهاء${inp(P+'en',ex.en,{ph:'9:30'})}</label>
   <label>عدد الحاضرين${inp(P+'pr',ex.pr,{mode:'numeric',ph:String(L.students.length||'')})}</label>
   <label class="wide">أسماء الغائبين (اسم في كل سطر)<textarea data-p="${P}ab" rows="3">${esc(ex.ab||'')}</textarea></label>
   <label class="wide">ملاحظات التنفيذ${inp(P+'nt',ex.nt,{ph:'سار الاختبار وفق الضوابط'})}</label>
   <label>هل هناك ظروف خاصة أثّرت على إجراء الاختبار؟${sel(P+'cond',ex.cond||'لا',['لا','نعم'])}</label>
   ${ex.cond==='نعم'?`<label class="wide">ما الذي حدث؟${inp(P+'condT',ex.condT)}</label>`:''}
   <label>هل واجه ${g('الطلاب','الطالبات')} صعوبة في الاختبار؟${sel(P+'diff',ex.diff||'لا',['لا','نعم'])}</label>
   ${ex.diff==='نعم'?`<label class="wide">الأسئلة الصعبة${inp(P+'diffT',ex.diffT,{ph:'مثال: السؤال 7 و12'})}</label>`:''}
   <label>هل الزمن المخصص للاختبار كافٍ؟${sel(P+'tmOk',ex.tmOk||'نعم',['نعم','لا'])}</label>
   <label>هل واجه ${g('الطلاب','الطالبات')} إزعاجًا أثناء الأداء؟${sel(P+'noise',ex.noise||'لا',['لا','نعم'])}</label>
   <label>هل واجه ${g('الطلاب','الطالبات')} إرهاقًا أثناء الأداء؟${sel(P+'tired',ex.tired||'لا',['لا','نعم'])}</label>
   <label>هل ${g('خرج أحد الطلاب','خرجت إحدى الطالبات')} قبل انتهاء الاختبار؟${sel(P+'early',ex.early||'لا',['لا','نعم'])}</label>
   <label class="wide">ملاحظات حول أسئلة الاختبار${inp(P+'qN',ex.qN)}</label>
   <label class="wide">ملاحظات حول تعليمات الاختبار${inp(P+'iN',ex.iN)}</label>
   <label class="wide">صعوبات أو مشكلات أخرى أثناء التطبيق${inp(P+'oD',ex.oD)}</label>
   <label class="wide">أسباب غياب ${g('الغائبين','الغائبات')} (سطر لكل اسم بنفس الترتيب)<textarea data-p="${P}abR" rows="2">${esc(ex.abR||'')}</textarea></label>
  </div>${tools('proctors')}
  <div class="ltools"><button data-act="exp" data-k="att1" data-f="pdf">كشوف الحضور والغياب لهذه المادة</button><button data-act="exp" data-k="att1" data-f="word">Word</button><button data-act="exp" data-k="tour1" data-f="pdf">تقرير سير الاختبار للمادة</button><button data-act="exp" data-k="tour1" data-f="word">Word</button><button data-act="exp" data-k="absmin1" data-f="pdf">محاضر الغياب</button><button data-act="exp" data-k="absmin1" data-f="word">Word</button><button data-act="exp" data-k="pguide" data-f="pdf">تعليمات ${g('الملاحظ','الملاحظة')}</button><button data-act="exp" data-k="pguide" data-f="word">Word</button></div>`;
}
function vFinal(){
  const sm=L.subjects.map((x,k)=>({k,s:stats(k),r:remedRows(k)}));
  return `<h2>التقرير الختامي لمواد الاختبار</h2>
  <div class="scroll"><table class="lt"><thead><tr><th>المادة</th><th>المرصودون</th><th>المتوسط</th><th>الاجتياز</th><th>أضعف مهارة</th><th>مهارات علاجية</th><th>التحسّن</th></tr></thead><tbody>
  ${sm.map(o=>{const w=o.s.n?o.s.skills.slice().sort((a,b)=>a.p-b.p)[0]:null;const im=impr(o.k);return `<tr><td>${esc(o.s.sub.n)}</td><td>${o.s.n}</td><td>${o.s.n?pct(o.s.avg)+'%':'—'}</td><td>${o.s.n?pct(o.s.pass)+'%':'—'}</td><td>${w?esc(w.n)+' ('+pct(w.p)+'%)':'—'}</td><td>${o.r.length}</td><td>${im==null?'—':(im>=0?'+':'')+pct(im)+' نقطة'}</td></tr>`}).join('')}
  </tbody></table></div>
  <div class="lform">
   <label class="wide">الإيجابيات<textarea data-p="final|pos" rows="3" placeholder="مثال: الالتزام بالسرية، اكتمال التهيئة، سير الاختبار دون ملاحظات">${esc(L.final.pos)}</textarea></label>
   <label class="wide">التحديات<textarea data-p="final|ch" rows="3">${esc(L.final.ch)}</textarea></label>
   <label class="wide">التوصيات<textarea data-p="final|rec" rows="3">${esc(L.final.rec)}</textarea></label>
  </div>${tools('final')}`;
}
function impr(k){const rr=remedRows(k).filter(r=>num(r.af)!==null);if(!rr.length)return null;return rr.reduce((a,r)=>a+(num(r.af)-r.sk.p),0)/rr.length}
const VIEWS={intro:vIntro,meeting:vMeeting,handover:vHandover,committee:vCommittee,prep:vPrep,minutes:vMinutes,proctors:vProctors,students:vStudents,results:vResults,analysis:vAnalysis,remed:vRemed,final:vFinal};
function render(){
  if(si>=L.subjects.length)si=0;
  const secs=SECS.map(([k,t],i)=>`<button data-act="sec" data-k="${k}" aria-pressed="${k===sec}"><i>${i+1}</i>${esc(t)}</button>`).join('');
  root.innerHTML=`<div class="lhead"><div><h1 class="ltitle">سجل الاختبارات المركزية 1448هـ</h1><p class="lnote">سجل يرتّب لك كل شيء: اللجنة وخطة الاستعداد، محضر استلام الأسئلة وفتحها، الكشوف، رصد النتائج وتحليلها حسب المهارات، ثم الخطة العلاجية. يُحفظ تلقائيًا ويدخل في النسخة الاحتياطية.</p></div>
   <div class="ltools"><button data-act="exp" data-k="all" data-f="pdf">طباعة السجل كاملًا</button><button data-act="exp" data-k="all" data-f="word">السجل كاملًا Word</button><button data-act="exp" data-k="all" data-f="ppt">السجل كاملًا PowerPoint</button><button data-act="forms" data-f="ppt">ملحق النماذج ١٨–٥٣ PowerPoint</button><button data-act="forms" data-f="doc">ملحق النماذج ١٨–٥٣ Word</button></div></div>
   <nav class="lsecs" aria-label="أقسام السجل">${secs}</nav><div class="lpane">${VIEWS[sec]()}</div>`;
  root.querySelectorAll('table.lt').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim());t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,k)=>{if(hs[k])td.dataset.l=hs[k]}))});
}

/* ---------- التقارير للطباعة وWord ---------- */
const sgn=arr=>`<div class="sgn">${arr.map(x=>`<div>${esc(x[0])}<br>${esc(x[1]||'........')}</div>`).join('')}</div>`;
const R=()=>g('مدير المدرسة','مديرة المدرسة');
function rCommittee(){return [{id:'log-com',tag:'قرار إداري',ic:'people',t:'قرار تشكيل لجنة الاختبارات المركزية 1448هـ',b:()=>`<p class="lead">إن ${R()} بناءً على الصلاحيات الممنوحة، وإشارة إلى إطار الاختبارات المركزية وتعميم إدارة التعليم بشأن تطبيقها، ${g('يقرّر','تقرّر')} تشكيل لجنة التحصيل الدراسي (لجنة الاختبارات المركزية) بالمدرسة للعام 1448هـ. رقم القرار: ${esc(L.dec.no||'........')} وتاريخه: ${esc(L.dec.date||'....../....../1448هـ')}.</p>
  <h3 class="h3">مهام اللجنة</h3><ul class="ul">${L.ctasks.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>
  <h3 class="h3">أعضاء اللجنة</h3>
  <table class="pt3"><thead><tr><th>م</th><th>الصفة</th><th>الاسم</th><th>المهمة</th><th>التوقيع</th></tr></thead><tbody>${L.committee.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.r)}</td><td>${esc(r.n||'........')}</td><td>${esc(r.t)}</td><td></td></tr>`).join('')}</tbody></table>${sgn([[R(),CE.S.principal]])}`}]}
function rPrep(){const done=L.prep.filter(r=>r.st==='مكتمل').length;return [{id:'log-prep',tag:'سجل 1448هـ',ic:'steps',t:'خطة الاستعداد للاختبارات المركزية',b:()=>`<p class="lead">نسبة الإنجاز: <b>${L.prep.length?Math.round(done*100/L.prep.length):0}%</b> (${done} من ${L.prep.length} إجراء).</p>
  <table class="pt3"><thead><tr><th>م</th><th>الإجراء</th><th>المسؤول</th><th>الموعد</th><th>الشاهد</th><th>الحالة</th></tr></thead><tbody>${L.prep.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.t)}</td><td>${esc(r.o)}</td><td>${esc(r.d||'........')}</td><td>${esc(r.ev||'')}</td><td>${esc(r.st)}</td></tr>`).join('')}</tbody></table>${sgn([[g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),''],[R(),CE.S.principal]])}`}]}
function rMinute(m,i){return {id:'log-min'+i,tag:'نموذج 54',ic:'note',t:'محضر استلام أسئلة وفتح مظروف: '+(m.s||''),b:()=>`<h3 class="h3">أولًا: محضر استلام الأسئلة</h3><p class="lead">تم بتاريخ ${esc(m.rd||'....../....../1448هـ')} استلام أسئلة الاختبار المركزي لمادة <b>${esc(m.s)}</b> من ${esc(m.rfrom||'نظام «اختبار» / إدارة التعليم')}، ${g('واستلمها','واستلمتها')} ${esc(m.rby||'........')}، وحُفظت في خزانة آمنة بإدارة المدرسة.</p><h3 class="h3">ثانيًا: محضر فتح المظروف</h3><p class="lead">إنه في يوم ........ بتاريخ ${esc(m.d||'....../....../1448هـ')}، وفي تمام الساعة ${esc(m.tm||'........')}، تم استلام مظروف أسئلة الاختبار المركزي لمادة <b>${esc(m.s)}</b>، وعدد المظاريف (${esc(m.env||'....')})، وعدد النسخ (${esc(m.cp||'....')})، وبعد التأكد من أن الأختام <b>${esc(m.seal)}</b> تم فتحه بحضور الموقّعين أدناه.</p><p>${m.seal==='سليمة'?'☑':'☐'} فُتح مظروف الأسئلة في الوقت المحدد وكانت النسخ سليمة وواضحة وبعدد ${g('الطلاب','الطالبات')}.<br>${m.seal==='سليمة'?'☐':'☑'} وُجدت الملاحظات التالية: ${esc(m.nt||'........')}</p>
  <table class="pt3"><thead><tr><th>م</th><th>البيان</th><th>التفاصيل</th></tr></thead><tbody>${[['المادة',m.s],['تاريخ الاختبار',m.d],['وقت الفتح',m.tm],['عدد المظاريف',m.env],['عدد النسخ',m.cp],['حالة الأختام',m.seal],['ملاحظات',m.nt||'لا يوجد']].map((r,j)=>`<tr><td>${j+1}</td><td>${r[0]}</td><td>${esc(r[1]||'........')}</td></tr>`).join('')}</tbody></table>
  ${sgn([[g('القائم بالفتح','القائمة بالفتح'),m.op],['الشاهد',m.w1],['الشاهد',m.w2],[R(),CE.S.principal]])}`}}
function rMinutes(one){return one?[rMinute(L.minutes[si],si)]:L.minutes.map(rMinute)}
function rStudents(){
  const groups={};L.students.forEach(s=>{(groups[s.c||'بدون فصل']=groups[s.c||'بدون فصل']||[]).push(s)});
  const ks=Object.keys(groups);if(!ks.length)ks.push('');
  return ks.map((c,i)=>({id:'log-st'+i,tag:'كشف '+g('الطلاب','الطالبات'),ic:'people',t:'كشف '+g('الطلاب','الطالبات')+(c?' – '+c:''),b:()=>`<table class="pt3"><thead><tr><th>م</th><th>الاسم</th><th>الفصل</th><th>رقم الجلوس</th><th>اللجنة</th><th>التوقيع</th></tr></thead><tbody>${(groups[c]||[]).map((s,j)=>`<tr><td>${j+1}</td><td>${esc(s.n)}</td><td>${esc(s.c||'')}</td><td>${esc(s.seat||'')}</td><td>${esc(s.room||'')}</td><td></td></tr>`).join('')||'<tr><td colspan="6">لا توجد أسماء</td></tr>'}</tbody></table><p class="small">العدد: ${(groups[c]||[]).length}</p>`}));
}
function rResults(){return L.subjects.map((sub,k)=>{const s=stats(k);return {id:'log-res'+k,tag:'رصد النتائج',ic:'cal',t:'كشف رصد درجات: '+sub.n,b:()=>`<table class="pt3"><thead><tr><th>م</th><th>الاسم</th>${sub.sk.map(x=>`<th>${esc(x.n)} (${esc(x.m)})</th>`).join('')}<th>المجموع (${s.max})</th><th>%</th></tr></thead><tbody>${s.rows.map((r,j)=>`<tr><td>${j+1}</td><td>${esc(r.st.n)}</td>${r.vals.map(v=>`<td>${pct(v)}</td>`).join('')}<td>${pct(r.tot)}</td><td>${pct(r.p)}%</td></tr>`).join('')||`<tr><td colspan="${sub.sk.length+4}">لم تُرصد درجات بعد</td></tr>`}</tbody></table>${sgn([[g('معلم المادة','معلمة المادة'),''],[g('المدقق','المدققة'),''],[R(),CE.S.principal]])}`}})}
function rAnalysis(one){return (one?[si]:L.subjects.map((x,k)=>k)).map(k=>{const s=stats(k);return {id:'log-ana'+k,tag:'تحليل النتائج',ic:'target',t:'تحليل نتائج '+s.sub.n+' حسب المهارات',b:()=>anaHTML(s,true)}})}
function rRemed(one){return (one?[si]:L.subjects.map((x,k)=>k)).map(k=>{const rr=remedRows(k),sub=L.subjects[k];return {id:'log-rem'+k,tag:'الخطة العلاجية',ic:'heart',t:'الخطة العلاجية: '+sub.n,b:()=>rr.length?`<table class="pt3"><thead><tr><th>م</th><th>المهارة</th><th>الإتقان</th><th>المستهدفون</th><th>الاستراتيجية</th><th>المسؤول</th><th>الموعد</th><th>بعد العلاج</th></tr></thead><tbody>${rr.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.sk.n)}</td><td>${pct(r.sk.p)}%</td><td>${r.sk.need.length?r.sk.need.map(x=>esc(x.st.n)).join('، '):'—'}</td><td>${esc(r.st)}</td><td>${esc(r.o)}</td><td>${esc(r.d||'........')}</td><td>${num(r.af)!==null?pct(num(r.af))+'%':'........'}</td></tr>`).join('')}</tbody></table>${sgn([[g('معلم المادة','معلمة المادة'),''],[g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),''],[R(),CE.S.principal]])}`:'<p class="lead">لا توجد مهارات دون حد الإتقان، أو لم تُرصد الدرجات بعد.</p>'}})}
function rProctors(){return [{id:'log-pro',tag:'الملاحظة',ic:'shield',t:'توزيع '+g('الملاحظين','الملاحظات')+' وسجل التنفيذ والغياب',b:()=>`<table class="pt3"><thead><tr><th>م</th><th>المادة/اليوم</th><th>اللجنة</th><th>${g('الملاحظ','الملاحظة')}</th><th>الاحتياط</th><th>التوقيع</th></tr></thead><tbody>${L.proctors.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.s)}</td><td>${esc(r.room)}</td><td>${esc(r.p||'........')}</td><td>${esc(r.alt||'........')}</td><td></td></tr>`).join('')}</tbody></table>
  <h3 class="h3">سجل التنفيذ والغياب</h3><table class="pt3"><thead><tr><th>م</th><th>المادة</th><th>البدء</th><th>الانتهاء</th><th>الحاضرون</th><th>الغائبون</th><th>ملاحظات</th></tr></thead><tbody>${L.exec.map((x,i)=>{const ab=(x.ab||'').split(/\n/).map(t=>t.trim()).filter(Boolean);return `<tr><td>${i+1}</td><td>${esc(x.s)}</td><td>${esc(x.st||'....')}</td><td>${esc(x.en||'....')}</td><td>${esc(x.pr||'....')}</td><td>${ab.length?ab.length+': '+ab.map(esc).join('، '):'لا يوجد'}</td><td>${esc(x.nt||'')}</td></tr>`}).join('')}</tbody></table>${sgn([[g('وكيل شؤون الطلاب','وكيلة شؤون الطالبات'),''],[R(),CE.S.principal]])}`}]}
function rFinal(){return [{id:'log-fin',tag:'التقرير الختامي',ic:'star',t:'التقرير الختامي للاختبارات المركزية 1448هـ',b:()=>`<p class="lead">ملخص تطبيق الاختبارات المركزية ونتائجها في المواد الأربع، ومتابعة الخطط العلاجية.</p>
  <table class="pt3"><thead><tr><th>المادة</th><th>المرصودون</th><th>المتوسط</th><th>الاجتياز</th><th>أضعف مهارة</th><th>مهارات علاجية</th><th>التحسّن</th></tr></thead><tbody>${L.subjects.map((x,k)=>{const s=stats(k),w=s.n?s.skills.slice().sort((a,b)=>a.p-b.p)[0]:null,im=impr(k);return `<tr><td>${esc(x.n)}</td><td>${s.n}</td><td>${s.n?pct(s.avg)+'%':'—'}</td><td>${s.n?pct(s.pass)+'%':'—'}</td><td>${w?esc(w.n)+' ('+pct(w.p)+'%)':'—'}</td><td>${remedRows(k).length}</td><td>${im==null?'—':(im>=0?'+':'')+pct(im)+' نقطة'}</td></tr>`}).join('')}</tbody></table>
  <h3 class="h3">الإيجابيات</h3><p>${esc(L.final.pos||'........').replace(/\n/g,'<br>')}</p><h3 class="h3">التحديات</h3><p>${esc(L.final.ch||'........').replace(/\n/g,'<br>')}</p><h3 class="h3">التوصيات</h3><p>${esc(L.final.rec||'........').replace(/\n/g,'<br>')}</p>${sgn([[g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),''],[R(),CE.S.principal]])}`}]}
function rIntro(){const P=CE.S.s==='p';return [{id:'log-intro',tag:'سجل 1448هـ',ic:'book',t:'سجل الاختبارات المركزية',b:()=>`<h3 class="h3">مقدمة</h3><p class="lead">${esc(L.intro).replace(/\n/g,'<br>')}</p>
  <h3 class="h3">الاختبارات المركزية</h3><p>اختبارات ختامية تطبّق من الصف الثالث الابتدائي حتى الصف الثالث المتوسط، تستهدف موادّ دراسية أساسية من خلال أسئلة ذات مواصفات وضوابط محددة في ضوء المناهج، ويتم إعدادها بشكل مركزي وفق لجان مختصة وبالتنسيق مع المركز الوطني للمناهج.</p>
  <h3 class="h3">الأهداف</h3><ul class="ul">${['تغطية جميع الوحدات والمهارات والمعارف الدراسية المطلوبة في كامل المقرر.','تجويد بناء وصياغة الأسئلة التي تقدّم '+g('للطلاب','للطالبات')+'.','رفع مستوى أداء التحصيل الدراسي في نتائج الدراسات الوطنية والدولية.','تشخيص جوانب القوة والضعف في المناهج الدراسية.','مقارنة مستوى الأداء الحالي مع المستوى المطلوب بما يخدم تحسين نواتج التعلم.'].map(t=>`<li><span>${t}</span></li>`).join('')}</ul>
  <h3 class="h3">حدود التطبيق</h3><ul class="ul">${['تطبّق على جميع '+g('طلاب','طالبات')+' التعليم العام الحكومي والأهلي في نهاية الفترة الدراسية الثانية على الصفوف والمواد الأساسية: الثالث الابتدائي (اللغة العربية، الرياضيات)، والسادس الابتدائي والثالث المتوسط (اللغة العربية، الرياضيات، العلوم، اللغة الإنجليزية).','يُستثنى من ذلك: مدارس التعليم المستمر، وتعليم الكبيرات، وذوو الإعاقة من الطلبة.','لمدير عام التعليم صلاحية التوسع في التطبيق لأكثر من فترة دراسية، وإعفاء المدارس المحققة لمستوى التميّز في نواتج التعلم، واستهداف صفوف ومواد معيّنة.'].map(t=>`<li><span>${t}</span></li>`).join('')}</ul>
  <h3 class="h3">الصفوف المستهدفة</h3><table class="pt3"><thead><tr><th>م</th><th>المرحلة</th><th>الصف</th><th>المواد المستهدفة</th></tr></thead><tbody>${gradesRows().map((r,i)=>`<tr><td>${i+1}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`}]}
function rMeeting(){const m=L.meet;const rows=[...L.teachers.map(x=>x.n).filter(Boolean),...L.committee.map(x=>x.n).filter(Boolean)];const uniq=[...new Set(rows)];const total=uniq.length+(num(m.extra)||0);
  return [{id:'log-meet',tag:'محضر اجتماع',ic:'people',t:'اجتماع رقم ('+(m.no||'..')+'): '+(m.topic||''),b:()=>`<table class="pt3"><thead><tr><th>م</th><th>رقم الاجتماع</th><th>اليوم</th><th>التاريخ</th><th>الفئة المستهدفة</th></tr></thead><tbody><tr><td>1</td><td>${esc(m.no||'....')}</td><td>${esc(m.day||'........')}</td><td>${esc(m.date||'....../....../1448هـ')}</td><td>${esc(m.target)}</td></tr></tbody></table>
  <h3 class="h3">جدول الأعمال</h3><ul class="ul">${m.agenda.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>
  <h3 class="h3">ما تم استعراضه</h3><ul class="ul">${m.points.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>
  <h3 class="h3">مهام اللجنة التنفيذية</h3><ul class="ul">${(m.tasks||[]).map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>
  <h3 class="h3">التوجيهات</h3><ul class="ul">${(m.dirs||[]).map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>
  <h3 class="h3">التوصيات</h3><ul class="ul">${m.recs.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>${sgn([[R(),CE.S.principal]])}`},
  {id:'log-meet-s',tag:'توقيع بالعلم',ic:'pencil',t:'توقيع '+g('المعلمين','المعلمات')+' بالعلم والعمل على الاجتماع رقم ('+(m.no||'..')+')',b:()=>`<p class="lead">${esc(m.topic)}</p><table class="pt3"><thead><tr><th>م</th><th>${g('اسم المعلم','اسم المعلمة')}</th><th>التوقيع</th><th>ملاحظات</th></tr></thead><tbody>${Array.from({length:Math.max(total,1)},(x,i)=>`<tr><td>${i+1}</td><td>${esc(uniq[i]||'')}</td><td></td><td></td></tr>`).join('')}</tbody></table>${sgn([[R(),CE.S.principal]])}`}]}
function rParents(){const pa=L.parents;return [{id:'log-par',tag:'لقاء أولياء الأمور',ic:'heart',t:'محضر لقاء أولياء الأمور: الاختبارات المركزية ودور الأسرة',b:()=>`<table class="pt3"><thead><tr><th>م</th><th>التاريخ</th><th>المكان</th><th>الفئة المستهدفة</th></tr></thead><tbody><tr><td>1</td><td>${esc(pa.date||'....../....../1448هـ')}</td><td>${esc(pa.place)}</td><td>أولياء أمور ${g('طلاب','طالبات')} الصفوف المستهدفة</td></tr></tbody></table>
  <h3 class="h3">محاور اللقاء</h3><ul class="ul">${pa.topics.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>${sgn([[g('الموجّه الطلابي','الموجّهة الطلابية'),''],[R(),CE.S.principal]])}`},
  {id:'log-par-s',tag:'كشف حضور',ic:'people',t:'كشف حضور لقاء أولياء الأمور',b:()=>`<table class="pt3"><thead><tr><th>م</th><th>اسم ولي الأمر</th><th>اسم ${g('الطالب','الطالبة')}</th><th>الفصل</th><th>التوقيع</th></tr></thead><tbody>${Array.from({length:Math.max(1,num(pa.extra)||20)},(x,i)=>`<tr><td>${i+1}</td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>`}]}
function rCorr(){return [{id:'log-corr',tag:'قرار إداري',ic:'pencil',t:'قرار تشكيل لجنة التصحيح والمراجعة',b:()=>`<p class="lead">إن ${R()}، بناءً على الصلاحيات الممنوحة، وعلى ما تقتضيه المصلحة العامة، ${g('يقرّر','تقرّر')} تشكيل لجنة التصحيح والمراجعة على النحو التالي:</p>
  <table class="pt3"><thead><tr><th>م</th><th>الاسم</th><th>العمل</th><th>الصفة</th><th>التوقيع</th></tr></thead><tbody>${L.corr.members.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.n||'........')}</td><td>${esc(r.r)}</td><td>${esc(r.role)}</td><td></td></tr>`).join('')}</tbody></table>
  <h3 class="h3">مهام اللجنة</h3><ul class="ul">${L.corr.tasks.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ul>${sgn([[R(),CE.S.principal]])}`},
  {id:'log-tch',tag:'كشف',ic:'people',t:'كشف بأسماء '+g('المعلمين','المعلمات')+' المستهدفة موادهم في الاختبارات المركزية',b:()=>`<table class="pt3"><thead><tr><th>م</th><th>${g('اسم المعلم','اسم المعلمة')}</th><th>الصف</th><th>المادة</th><th>التوقيع</th></tr></thead><tbody>${L.teachers.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.n||'........')}</td><td>${esc(r.c||'')}</td><td>${esc(r.s||'')}</td><td></td></tr>`).join('')}</tbody></table>`}]}
function rSched(){return [{id:'log-sch',tag:'الجدول',ic:'cal',t:'جدول اختبارات المواد المشمولة في الاختبارات المركزية',b:()=>`<p class="lead">${esc(CE.S.term||'')} – ${esc(CE.S.year||'')}</p><table class="pt3"><thead><tr><th>م</th><th>اليوم</th><th>التاريخ</th><th>الصف</th><th>المادة المركزية</th></tr></thead><tbody>${L.sched.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.day||'........')}</td><td>${esc(r.date||'....../....../1448هـ')}</td><td>${esc(r.c||'')}</td><td>${esc(r.s||'')}</td></tr>`).join('')}</tbody></table><p class="small">ملاحظة: يُعلن جدول الاختبارات عن طريق الإدارة العامة للتعليم.</p>${sgn([[g('وكيل شؤون الطلاب','وكيلة شؤون الطالبات'),''],[g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),''],[R(),CE.S.principal]])}
  <h3 class="h3">الخطة الزمنية لأعمال الاختبارات المركزية في المدرسة</h3>
  <table class="pt3"><thead><tr><th>م</th><th>الإجراء</th><th>الجهة المنفذة</th><th>شواهد الإنجاز</th><th>تاريخ التنفيذ</th></tr></thead><tbody>
  <tr><td>1</td><td>دخول ${g('مدير المدرسة','مديرة المدرسة')} إلى نظام «اختبار» وطباعة النماذج الاختبارية ونماذج التصحيح وحفظها حتى يوم التطبيق.</td><td>${g('مدير المدرسة','مديرة المدرسة')}</td><td>محاضر تسليم الاختبارات</td><td>أسبوع الاختبارات النهائية</td></tr>
  <tr><td>2</td><td>تصحيح الاختبار وفق نموذج التصحيح المعتمد.</td><td>المدرسة</td><td>بيان التصحيح والمراجعة والرصد</td><td>أسبوع الاختبارات النهائية</td></tr>
  <tr><td>3</td><td>رصد النتائج في نظام نور وتحليلها بغرض تطوير الممارسات التعليمية.</td><td>المدرسة</td><td>ملف تحليل النتائج</td><td>أسبوع الاختبارات النهائية</td></tr>
  <tr><td>4</td><td>إعادة تصحيح ما لا يقل عن 2% من أوراق الإجابة ومقارنتها بالدرجة المرصودة.</td><td>اللجنة الفنية بإدارة التعليم</td><td>تقرير بنتائج المقارنة</td><td>نهاية العام الدراسي</td></tr>
  </tbody></table><p class="small">* المصدر: إطار الاختبارات المركزية – البرنامج الزمني، المرحلة الثانية.</p>`}]}
function rAtt(one){const out=[];(one?[si]:L.subjects.map((x,k)=>k)).forEach(k=>{const sub=L.subjects[k],ex=L.exec[k]||{},abs=new Set((ex.ab||'').split(/\n/).map(t=>t.trim()).filter(Boolean)),mi=L.minutes[k]||{},sc=scOf(k)||{};
  const groups={};L.students.forEach(x=>{const r=x.room||x.c||'—';(groups[r]=groups[r]||[]).push(x)});const ks=Object.keys(groups);if(!ks.length)ks.push('—');
  ks.forEach((r,j)=>{const list=groups[r]||[],ab=list.filter(x=>abs.has(x.n)).length,half=Math.ceil(list.length/2)||1;
   out.push({id:'log-att'+k+'-'+j,tag:'كشف الحضور والغياب',ic:'people',t:'كشف الحضور والغياب – '+sub.n+(r!=='—'?' – '+r:''),b:()=>`<table class="pt3"><tbody><tr><td>اسم المدرسة</td><td>${esc(CE.S.school||'')}</td><td>المرحلة</td><td>${stageTxt()}</td></tr><tr><td>اليوم</td><td>${esc(sc.day||'........')}</td><td>التاريخ</td><td>${esc(sc.date||mi.d||'........')}</td></tr><tr><td>الصف/اللجنة</td><td>${esc(r)}</td><td>المادة</td><td>${esc(sub.n)}</td></tr><tr><td>الإجمالي</td><td>${list.length}</td><td>الحضور / الغياب</td><td>${list.length-ab} / ${ab}</td></tr></tbody></table>
   <table class="pt3" style="margin-top:10px"><thead><tr><th>م</th><th>الاسم</th><th>التوقيع</th><th>م</th><th>الاسم</th><th>التوقيع</th></tr></thead><tbody>${Array.from({length:half},(x,i)=>{const a=list[i],b=list[i+half];const c=(o,n)=>o?`<td>${n}</td><td>${esc(o.n)}${abs.has(o.n)?' (غائب'+g('','ة')+')':''}</td><td></td>`:'<td></td><td></td><td></td>';return `<tr>${c(a,i+1)}${c(b,i+half+1)}</tr>`}).join('')}</tbody></table>${sgn([[g('مراقب اللجنة','مراقبة اللجنة'),''],[R(),CE.S.principal]])}`})})});return out}
function rTour(one){return (one?[si]:L.subjects.map((x,k)=>k)).map(k=>{const sub=L.subjects[k],ex=L.exec[k]||{},a=auto(k);const yn=v=>v==='نعم'?'☑ نعم ☐ لا':'☐ نعم ☑ لا';
  return {id:'log-tour'+k,tag:'تقرير',ic:'note',t:'تقرير سير الاختبارات المركزية – '+sub.n,b:()=>`<table class="pt3"><thead><tr><th>م</th><th>المرحلة</th><th>اسم المدرسة</th><th>رقم المدرسة</th><th>نوع المدرسة</th><th>الحضور</th><th>الغياب</th></tr></thead><tbody><tr><td>1</td><td>${stageTxt()}</td><td>${esc(CE.S.school||'')}</td><td>${esc(L.sno||'....')}</td><td>${esc(L.stype)}</td><td>${a.pr}</td><td>${a.ab}</td></tr></tbody></table>
  <table class="pt3" style="margin-top:10px"><thead><tr><th>م</th><th>المادة</th><th>تاريخ الاختبار</th><th>البدء</th><th>الانتهاء</th></tr></thead><tbody><tr><td>1</td><td>${esc(sub.n)}</td><td>${esc((scOf(k)||{}).date||(L.minutes[k]||{}).d||'....../....../1448هـ')}</td><td>${esc(ex.st||'....')}</td><td>${esc(ex.en||'....')}</td></tr></tbody></table>
  <h3 class="h3">هل هناك ظروف خاصة أثّرت على إجراء الاختبار؟ ${yn(ex.cond)}</h3><p>${ex.cond==='نعم'?esc(ex.condT||'........'):'لا يوجد.'}</p>
  <h3 class="h3">هل واجه ${g('الطلاب','الطالبات')} صعوبة في الاختبار؟ ${yn(ex.diff)}</h3><p>${ex.diff==='نعم'?'الأسئلة الصعبة: '+esc(ex.diffT||'........'):'لا يوجد.'}</p>
  <table class="pt3"><thead><tr><th>م</th><th>السؤال</th><th>الإجابة</th></tr></thead><tbody>${[['هل الزمن المخصص للاختبار كافٍ؟',ex.tmOk||'نعم'],['هل واجه '+g('الطلاب','الطالبات')+' إزعاجًا أثناء أداء الاختبار؟',ex.noise||'لا'],['هل واجه '+g('الطلاب','الطالبات')+' إرهاقًا أثناء أداء الاختبار؟',ex.tired||'لا'],['هل '+g('خرج أحد الطلاب','خرجت إحدى الطالبات')+' قبل انتهاء الاختبار؟',ex.early||'لا']].map((q,i)=>`<tr><td>${i+1}</td><td>${q[0]}</td><td>${yn(q[1])}</td></tr>`).join('')}</tbody></table>
  <h3 class="h3">ملاحظات حول أسئلة الاختبار</h3><p>${esc(ex.qN||'لا يوجد.')}</p><h3 class="h3">ملاحظات حول تعليمات الاختبار</h3><p>${esc(ex.iN||'لا يوجد.')}</p><h3 class="h3">صعوبات أو مشكلات أخرى ظهرت أثناء التطبيق</h3><p>${esc(ex.oD||'لا يوجد.')}</p>${sgn([[R(),CE.S.principal]])}`}})}
function rAbsMin(one){const out=[];(one?[si]:L.subjects.map((x,k)=>k)).forEach(k=>{const ex=L.exec[k]||{},sub=L.subjects[k],sc=scOf(k)||{};const names=(ex.ab||'').split(/\n/).map(t=>t.trim()).filter(Boolean),rs=(ex.abR||'').split(/\n/);
  (names.length?names:['']).forEach((n,i)=>{const st=L.students.find(x=>x.n===n)||{};out.push({id:'log-abm'+k+'-'+i,tag:'محضر غياب',ic:'note',t:'محضر '+g('طالب غائب','طالبة غائبة')+' عن الاختبار',b:()=>`<table class="pt3"><tbody><tr><td>الاسم</td><td>${esc(n||'........')}</td><td>الفصل</td><td>${esc(st.c||'....')}</td></tr><tr><td>رقم الجلوس</td><td>${esc(st.seat||'....')}</td><td>المادة</td><td>${esc(sub.n)}</td></tr><tr><td>اليوم</td><td>${esc(sc.day||'........')}</td><td>التاريخ</td><td>${esc(sc.date||'....../....../1448هـ')}</td></tr></tbody></table>
  <h3 class="h3">أسباب الغياب</h3><p>${esc((rs[i]||'').trim()||'................................................................................')}</p><p>................................................................................</p>${sgn([[g('الموجّه الطلابي','الموجّهة الطلابية'),''],['المنسق',''],[R(),CE.S.principal]])}`})})});return out}
function rPGuide(){return [{id:'log-pg',tag:'تعليمات',ic:'shield',t:'مهام وتعليمات '+g('الملاحظ','الملاحظة')+' (مطبّق الاختبار)',b:()=>`<ul class="ul">${['حصر الغياب وتدوينه في كشف الحضور والغياب.','المراقبة وحفظ النظام طوال مدة الاختبار.','قبل إعطاء إشارة البدء التحقق من تطابق نموذج الأسئلة مع ورقة الإجابة (نفس الرمز) لكل '+g('طالب','طالبة')+'.','التذكير بكتابة الاسم ورقم الجلوس، والتنبيه العام على طريقة التظليل قبل البدء دون أي تدخل أثناء الحل.','لا يُسمح بالخروج من القاعة إلا بإذن، ولا تُسلَّم ورقة الإجابة قبل مضيّ نصف الوقت.','التذكير الدوري بالوقت المتبقي، وحثّ من أنهى مبكرًا على المراجعة.','توقيع '+g('الطالب','الطالبة')+' عند التسليم مع كتابة زمن الخروج.','فور انتهاء الاختبار تُجمع الأوراق وتوضع في ظرف محكم الإغلاق وتُسلَّم للمنسق رسميًا بما يحفظ المسؤولية ويضمن السرية.'].map(t=>`<li><span>${t}</span></li>`).join('')}</ul>
  <h3 class="h3">${g('الملاحظون','الملاحظات')} – توقيع بالعلم</h3><table class="pt3"><thead><tr><th>م</th><th>الاسم</th><th>المادة/اللجنة</th><th>التوقيع</th></tr></thead><tbody>${L.proctors.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.p||'........')}</td><td>${esc(r.s+' / '+r.room)}</td><td></td></tr>`).join('')}</tbody></table>`}]}
function rStSign(){return [{id:'log-sts',tag:'بيان توقيع',ic:'pencil',t:'بيان توقيع '+g('الطلاب','الطالبات')+' على استلام التوجيهات وجداول الاختبارات المركزية',b:()=>`<table class="pt3"><thead><tr><th>م</th><th>الاسم</th><th>الفصل</th><th>التوقيع</th></tr></thead><tbody>${(L.students.length?L.students:Array.from({length:15},()=>({}))).map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.n||'')}</td><td>${esc(x.c||'')}</td><td></td></tr>`).join('')}</tbody></table>`}]}
function rReady(){return [{id:'log-rdy',tag:'استمارة',ic:'check',t:'استمارة جاهزية المدرسة قبل تطبيق الاختبارات المركزية',b:()=>`<table class="pt3"><thead><tr><th>م</th><th>البند</th><th>متحقق</th><th>غير متحقق</th></tr></thead><tbody>${['تجهيز القاعات وتهيئة الإضاءة والتهوية والهدوء.','تثبيت أرقام الجلوس واللوحات الإرشادية للجان.','استبعاد الوسائل التعليمية وكل ما يتعلق بمحتوى المواد من القاعات.','توفير الأدوات: أقلام الرصاص والمحايات والبرايات.','اعتماد جدول '+g('الملاحظين','الملاحظات')+' والاحتياط.','طباعة النماذج بعدد '+g('الطلاب','الطالبات')+' وحفظها في ظروف محكمة بخزانة آمنة.','تجهيز كشوف الحضور والغياب ومحاضر الفتح والتسليم.','توعية '+g('الطلاب','الطالبات')+' وأولياء الأمور وتوزيع الجدول.','تدريب '+g('الطلاب','الطالبات')+' على ورقة الإجابة والتظليل.'].map((t,i)=>`<tr><td>${i+1}</td><td>${t}</td><td style="text-align:center">☐</td><td style="text-align:center">☐</td></tr>`).join('')}</tbody></table><h3 class="h3">ملحوظات أخرى</h3><p>................................................................................</p>${sgn([[R(),CE.S.principal]])}`}]}
function rHandover(one){return (one?[si]:L.subjects.map((x,k)=>k)).map(k=>{const sub=L.subjects[k],h=L.handover[k]||{},a=auto(k),sc=scOf(k)||{};
  return {id:'log-ho'+k,tag:'نموذج تسليم',ic:'mail',t:'نموذج تسليم الاختبارات المركزية لإدارة التعليم – '+sub.n,b:()=>`<h3 class="h3" style="margin-top:4px">الجزء الأول: الخاص بالمدرسة</h3>
  <table class="pt3"><tbody><tr><td>اسم المدرسة</td><td>${esc(CE.S.school||'')}</td><td>المرحلة</td><td>${stageTxt()}</td></tr><tr><td>${R()}</td><td>${esc(CE.S.principal||'')}</td><td>المادة</td><td>${esc(sub.n)}</td></tr><tr><td>الصف</td><td>${esc(sc.c||(CE.S.s==='p'?'الثالث/السادس الابتدائي':'الثالث المتوسط'))}</td><td>عدد أوراق الإجابة</td><td>${esc(h.sheets||String(a.n-a.ab))}</td></tr><tr><td>عدد الفصول</td><td>${a.cls||'....'}</td><td>عدد ${g('الطلاب','الطالبات')}</td><td>${a.n}</td></tr><tr><td>عدد الغياب</td><td>${a.ab}</td><td>اليوم / التاريخ</td><td>${esc((sc.day||'....')+' '+(sc.date||''))}</td></tr><tr><td>وقت الاختبار</td><td>${esc(h.tm||'........')}</td><td></td><td></td></tr></tbody></table>
  <h3 class="h3">الجزء الثاني: خاص بالمنسق المستلم</h3><p>تُعبّأ البيانات بعناية ودقة في نهاية الزيارة والإشراف على جودة تطبيق الاختبارات المركزية: ................................................</p>
  <h3 class="h3">الجزء الثالث: خاص باستلام لجنة التصحيح بإدارة التعليم</h3><p>يتم استلام مظاريف أوراق الإجابة ومطابقتها والتوقيع بالاستلام من قبل أحد مشرفي لجنة التصحيح.</p>
  <table class="pt3"><thead><tr><th>م</th><th>تم استلام أوراق إجابات الاختبارات المركزية من المنسق وعددها (........) ورقة إجابة</th><th>التوقيع</th></tr></thead><tbody><tr><td>1</td><td>عضو لجنة التصحيح بإدارة التعليم: ........</td><td></td></tr></tbody></table>`}}).flatMap((c,j)=>{const k=one?si:j,a=auto(k),sub=L.subjects[k];return [{id:'log-coord'+k,tag:'محضر تسليم',ic:'mail',t:'محضر تسليم أدوات الاختبار للمنسق – '+sub.n,b:()=>`<p class="lead">تم تسليم ما يلي لمنسق الاختبارات في ظرف مختوم:</p><table class="pt3"><thead><tr><th>م</th><th>البيان</th><th>العدد</th></tr></thead><tbody><tr><td>1</td><td>كشف الحضور والغياب</td><td>${a.n} ${g('طالبًا','طالبة')}</td></tr><tr><td>2</td><td>أوراق الإجابة</td><td>${esc((L.handover[k]||{}).sheets||String(a.n-a.ab))}</td></tr><tr><td>3</td><td>محاضر الغياب</td><td>${a.ab}</td></tr></tbody></table><p>وذلك في تمام الساعة ........ صباحًا.</p>${sgn([[R(),CE.S.principal],['الختم',''],['المنسق','']])}`},c]})}
function reports(k){
  const m={parents:rParents,absmin1:()=>rAbsMin(true),pguide:rPGuide,intro:rIntro,meeting:rMeeting,handover:()=>rHandover(false),handover1:()=>rHandover(true),att1:()=>rAtt(true),tour1:()=>rTour(true),proctors:rProctors,final:rFinal,committee:()=>[...rCommittee(),...rCorr()],prep:()=>[...rPrep(),...rSched(),...rReady()],minutes:()=>rMinutes(false),minutes1:()=>rMinutes(true),students:()=>[...rStudents(),...rStSign()],results:rResults,analysis:()=>rAnalysis(false),analysis1:()=>rAnalysis(true),remed:()=>rRemed(false),remed1:()=>rRemed(true)};
  if(k==='all')return [...rIntro(),...rMeeting(),...rParents(),...rCommittee(),...rCorr(),...rPrep(),...rSched(),...rReady(),...rStudents(),...rStSign(),...rMinutes(false),...rPGuide(),...rProctors(),...rAtt(false),...rAbsMin(false),...rTour(false),...rHandover(false),...rResults(),...rAnalysis(false),...rRemed(false),...rFinal()];
  return (m[k]||rCommittee)();
}
function exportR(k,f){
  const list=reports(k);
  out.innerHTML=list.map(c=>CE.cardHTML(Object.assign({a:'log'},c),0,false)).join('');
  if(CE.fill)CE.fill();if(CE.paint)CE.paint();
  const cards=[...out.querySelectorAll('.card')];
  const name='سجل-الاختبارات-المركزية-1448'+(k==='all'?'':'-'+k)+(f==='word'?'.docx':f==='ppt'?'.pptx':'.pdf');
  if(f==='word')return CE.wordCards(cards,name);
  out.style.left='0';out.style.zIndex='-1';
  return Promise.resolve(f==='ppt'&&CE.pptCards?CE.pptCards(cards,name):CE.printCards(cards,name)).finally(()=>{out.style.left='-12000px';out.style.zIndex=''});
}

/* ---------- الأحداث ---------- */
function setPath(p,v){const a=p.split('|');let o=L;for(let i=0;i<a.length-1;i++){const k=a[i];if(o[k]==null)o[k]=/^\d+$/.test(a[i+1])?[]:{};o=o[k]}o[a[a.length-1]]=v}
function getArr(p){return p.split('|').reduce((o,k)=>o&&o[k],L)}
root.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.p){setPath(t.dataset.p,t.value);save();
    if(t.dataset.p.startsWith('marks|')){const [,k,id]=t.dataset.p.split('|');const sub=L.subjects[k],m=L.marks[k][id],max=sub.sk.reduce((a,b)=>a+(num(b.m)||0),0);const sum=sub.sk.reduce((a,x,i)=>a+Math.min(num(m[i])||0,num(x.m)||0),0);const has=m.some(v=>num(v)!==null);
      const v=num(t.value),M=num(sub.sk[t.dataset.p.split('|')[3]].m);t.classList.toggle('lbad',v!==null&&(v<0||v>M));
      const a=document.getElementById('lt-'+id),b=document.getElementById('lp-'+id);if(a)a.textContent=has?pct(sum):'';if(b)b.textContent=has&&max?pct(sum*100/max)+'%':''}
    return}
  if(t.dataset.rk){const r=L.remed[t.dataset.rk]=L.remed[t.dataset.rk]||{};r[t.dataset.f]=t.value;save();return}
  if(t.id==='lTh'){const v=num(t.value);if(v!==null&&v>0&&v<=100){L.th=v;save();clearTimeout(render.t);render.t=setTimeout(()=>{render();const x=document.getElementById('lTh');if(x){x.focus();x.setSelectionRange(99,99)}},600)}}
});
root.addEventListener('change',e=>{const t=e.target;
  if(t.tagName==='SELECT'&&t.dataset.p){setPath(t.dataset.p,t.value);save();render()}
  if(t.id==='lFilt'){cls=t.value;render()}
  if(t.dataset.p&&/\|(m|n)$/.test(t.dataset.p)&&t.dataset.p.startsWith('subjects|'))render();
});
root.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='sec'){sec=b.dataset.k;render();root.scrollIntoView&&root.scrollIntoView({block:'start'});return}
  if(a==='subj'){si=+b.dataset.i;render();return}
  if(a==='exp'){exportR(b.dataset.k,b.dataset.f);return}
  if(a==='forms'){if(CE.getForms)CE.getForms(b.dataset.f);return}
  if(a==='add'){const p=b.dataset.p,arr=getArr(p);
    if(p==='committee')arr.push({r:'',n:'',t:''});
    if(['ctasks','meet|agenda','meet|points','meet|recs','corr|tasks','meet|tasks','meet|dirs','parents|topics'].includes(p))arr.push('');
    if(p==='corr|members')arr.push({r:g('معلم','معلمة'),role:'عضوًا',n:''});
    if(p==='teachers')arr.push({n:'',c:'',s:''});
    if(p==='sched')arr.push({day:'',date:'',c:'',s:''});
    if(p==='proctors')arr.push({s:'',room:'',p:'',alt:''});
    if(p==='prep')arr.push({t:'',o:'',d:'',st:'لم يبدأ'});
    if(p==='students')arr.push({id:uid(),n:'',c:cls||'',seat:'',room:''});
    save();render();const ins=root.querySelectorAll('tbody tr:last-child input');if(ins[0])ins[0].focus();return}
  if(a==='del'){const arr=getArr(b.dataset.p),i=+b.dataset.i;if(Array.isArray(arr)){arr.splice(i,1);
      if(b.dataset.p.startsWith('subjects|')){const k=b.dataset.p.split('|')[1];const mk=L.marks[k]||{};Object.values(mk).forEach(m=>Array.isArray(m)&&m.splice(i,1))}
      save();render()}return}
  if(a==='addSk'){L.subjects[si].sk.push({n:'مهارة جديدة',m:5});save();render();root.querySelector('.lpaste').open=true;return}
  if(a==='paste'){const ta=document.getElementById('lPaste'),dc=(document.getElementById('lCls')||{}).value||'';
    const lines=(ta.value||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);let n=0;
    for(const ln of lines){const c=ln.split(/\t|\s{2,}|[,،;؛]/).map(x=>x.trim());if(!c[0])continue;L.students.push({id:uid(),n:c[0],c:c[1]||dc,seat:c[2]||'',room:c[3]||''});n++}
    if(n){save();render();CE.toast('أُضيف '+n+' اسمًا')}else CE.toast('لم أجد أسماء للإضافة');return}
  if(a==='seat'){let s=num((document.getElementById('lSeat')||{}).value)||1;L.students.filter(x=>!cls||x.c===cls).forEach(x=>{x.seat=String(s++)});save();render();CE.toast('رُقّمت أرقام الجلوس');return}
  if(a==='sort'){L.students.sort((x,y)=>(x.c||'').localeCompare(y.c||'','ar')||(x.n||'').localeCompare(y.n||'','ar'));save();render();return}
  if(a==='clrSt'){if(b.dataset.arm){L.students=[];L.marks={};save();render();CE.toast('مُسح الكشف والدرجات')}else{b.dataset.arm='1';b.textContent='اضغطي مرة أخرى للتأكيد';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='مسح الكشف'}},4000)}return}
});

/* ---------- تبويب جدول الاختبارات النهائية ---------- */
const exRoot=document.getElementById('examRoot');
function exDefaults(){
  const P=CE.S.s==='p';
  const cols=P?['الثالث الابتدائي','الرابع الابتدائي','الخامس الابتدائي','السادس الابتدائي']:['الأول المتوسط','الثاني المتوسط','الثالث المتوسط'];
  const T=P?{sci:[3],ar:[0,3],ma:[0,3],en:[3]}:{sci:[2],ar:[2],ma:[2],en:[2]};
  const cell=(idx,name)=>cols.map((c,j)=>idx.includes(j)?name:'');
  const e=()=>cols.map(()=>''),ev=P?' + تقويمات للصفين الأول والثاني':'';
  const rows=[
    ['الأحد','يوم دراسي + اختبار نظري'+ev,e()],['الاثنين','يوم دراسي'+ev,e()],
    ['الثلاثاء','يوم دراسي + اختبار مركزي (العلوم)'+ev,cell(T.sci,'العلوم')],
    ['الأربعاء','يوم دراسي + اختبار نظري'+ev,e()],
    ['الخميس','يوم دراسي + اختبار مركزي ('+(P?'لغتي':'اللغة العربية')+')'+ev,cell(T.ar,P?'لغتي':'اللغة العربية')],
    ['الأحد','يوم دراسي + اختبار مركزي (الرياضيات) + اختبار نظري',cell(T.ma,'الرياضيات')],
    ['الاثنين','يوم دراسي + اختبار مركزي (اللغة الإنجليزية) + اختبار نظري',cell(T.en,'اللغة الإنجليزية')],
    ['الثلاثاء','يوم دراسي + الدور الثاني',e()],['الأربعاء','يوم دراسي + الدور الثاني',e()],['الخميس','يوم دراسي + الدور الثاني',e()]];
  return {stage:CE.S.s,title:'جدول الاختبارات النهائية',term:CE.S.term||'الفصل الدراسي الأول',cols,rows:rows.map(([day,proc,cells])=>({day,date:'',proc,cells})),note:'تُطبّق الاختبارات المركزية في الحصة/الفترة المحددة من إدارة التعليم، ويستمر اليوم الدراسي بعد الاختبار.'};
}
if(!L.exam)L.exam=exDefaults();
function renderExam(){
  if(!exRoot)return;const X=L.exam;
  exRoot.innerHTML=`<div class="lhead"><div><h1 class="ltitle">جدول الاختبارات النهائية للمدرسة</h1><p class="lnote">جدول كامل لأسبوع الاختبارات لكل الصفوف، تظهر فيه أيام الاختبارات المركزية والنظرية والدور الثاني. الأيام والإجراءات نموذج للاسترشاد؛ عدّليها وفق الجدول المعتمد من إدارة التعليم.</p></div>
   <div class="ltools"><button data-xa="exp" data-f="word">تنزيل Word</button><button data-xa="exp" data-f="pdf">طباعة PDF</button></div></div>
  <div class="lpane">
   <div class="lform"><label>عنوان الجدول<input data-x="title" value="${esc(X.title)}"></label><label>الفصل الدراسي<input data-x="term" value="${esc(X.term)}"></label></div>
   <div class="scroll"><table class="lt"><thead><tr><th>م</th><th>اليوم</th><th>التاريخ</th><th>الإجراء</th>${X.cols.map((c,j)=>`<th><input data-x="cols|${j}" value="${esc(c)}" style="min-width:110px;background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.4)" aria-label="اسم الصف"><button class="lx" data-xa="delc" data-i="${j}" style="color:#fff" aria-label="حذف العمود">✕</button></th>`).join('')}<th></th></tr></thead><tbody>
   ${X.rows.map((r,i)=>`<tr><td>${i+1}</td><td><input data-x="rows|${i}|day" value="${esc(r.day)}" style="width:90px"></td><td><input data-x="rows|${i}|date" value="${esc(r.date)}" placeholder="—/—/1448" style="width:110px"></td><td><input data-x="rows|${i}|proc" value="${esc(r.proc)}" style="min-width:220px"></td>${X.cols.map((c,j)=>`<td><input data-x="rows|${i}|cells|${j}" value="${esc(r.cells[j]||'')}" style="min-width:100px" aria-label="${esc(c)}"></td>`).join('')}<td><button class="lx" data-xa="delr" data-i="${i}" aria-label="حذف اليوم">✕</button></td></tr>`).join('')}
   </tbody></table></div>
   <div class="lrow"><button class="ladd" data-xa="addr">＋ إضافة يوم</button><button class="ladd" data-xa="addc">＋ إضافة صف دراسي</button><button class="lbtn" data-xa="reset">إعادة القالب حسب المرحلة</button></div>
   <div class="lform"><label class="wide">ملاحظة أسفل الجدول<input data-x="note" value="${esc(X.note)}"></label></div>
  </div>`;
}
function rExam(){const X=L.exam;return [{id:'log-exam',tag:CE.S.year||'1448هـ',ic:'cal',t:X.title+' – '+X.term+' – المرحلة '+(CE.S.s==='p'?'الابتدائية':'المتوسطة'),b:()=>`<table class="pt3"><thead><tr><th>م</th><th>اليوم</th><th>التاريخ</th><th>الإجراء</th>${X.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${X.rows.map((r,i)=>`<tr${/الدور الثاني/.test(r.proc)?' class="ph"':''}><td>${i+1}</td><td>${esc(r.day)}</td><td>${esc(r.date||'....../....../1448هـ')}</td><td>${esc(r.proc)}</td>${X.cols.map((c,j)=>`<td>${esc(r.cells[j]||'')}</td>`).join('')}</tr>`).join('')}</tbody></table>${X.note?`<p class="small">${esc(X.note)}</p>`:''}${sgn([[g('وكيل شؤون الطلاب','وكيلة شؤون الطالبات'),''],[g('وكيل الشؤون التعليمية','وكيلة الشؤون التعليمية'),''],[R(),CE.S.principal]])}`}]}
function exportExam(f){const list=rExam();out.innerHTML=list.map(c=>CE.cardHTML(Object.assign({a:'log'},c),0,false)).join('');if(CE.fill)CE.fill();if(CE.paint)CE.paint();const cards=[...out.querySelectorAll('.card')];const name='جدول-الاختبارات-النهائية-1448'+(f==='word'?'.docx':'.pdf');if(f==='word')return CE.wordCards(cards,name);out.style.left='0';out.style.zIndex='-1';return Promise.resolve(CE.printCards(cards,name)).finally(()=>{out.style.left='-12000px';out.style.zIndex=''})}
if(exRoot){
  exRoot.addEventListener('input',e=>{const t=e.target;if(!t.dataset.x)return;const a=t.dataset.x.split('|');let o=L.exam;for(let i=0;i<a.length-1;i++)o=o[a[i]];o[a[a.length-1]]=t.value;save()});
  exRoot.addEventListener('click',e=>{const b=e.target.closest('button[data-xa]');if(!b)return;const X=L.exam,a=b.dataset.xa,i=+b.dataset.i;
    if(a==='exp'){exportExam(b.dataset.f);return}
    if(a==='addr')X.rows.push({day:'',date:'',proc:'',cells:X.cols.map(()=>'')});
    if(a==='delr')X.rows.splice(i,1);
    if(a==='addc'){X.cols.push('صف جديد');X.rows.forEach(r=>r.cells.push(''))}
    if(a==='delc'){X.cols.splice(i,1);X.rows.forEach(r=>r.cells.splice(i,1))}
    if(a==='reset'){if(!b.dataset.arm){b.dataset.arm='1';b.textContent='اضغطي مرة أخرى للتأكيد';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='إعادة القالب حسب المرحلة'}},4000);return}L.exam=exDefaults()}
    save();renderExam()});
}
window.CELog={exam:f=>exportExam(f),render:()=>{render();renderExam()},get:()=>L,set:o=>{L=o&&o.v===1?Object.assign(defaults(),o):defaults();if(!L.exam)L.exam=exDefaults();si=0;try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}render();renderExam()},exportAll:f=>exportR('all',f)};
render();renderExam();
})();
