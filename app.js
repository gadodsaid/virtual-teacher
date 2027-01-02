/* الأستاذ الافتراضي — المنهاج السوري
   الشرح والحلول والنماذج الامتحانية مساعدة مبنية على محاور المنهاج ووحدات
   الكتب الحقيقية حيث تحققنا منها من منصة المناهج السورية الرسمية
   (sep.edu.sy/books/pdf)، ومرتبطة بروابط الكتب الرسمية لكل صف وفرع.
   لا ينقل نصوص الكتب حرفيًا؛ النص والحلول الرسمية في الكتاب المرتبط. */
(function(){
'use strict';
var GRADES=[];
for(var g=1;g<=12;g++){GRADES.push(g);}
function stageOf(g){return g<=6?'ابتدائي':(g<=9?'إعدادي':'ثانوي');}
function gradeName(g){var n=['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','الأول الثانوي','الثاني الثانوي','الثالث الثانوي'];return g<=9?('الصف '+n[g]+' '+stageOf(g)):('الصف '+n[g]);}

/* كتالوج المواد: النوع يحدد قالب المحتوى، والموضوعات محاور عامة للوحدات */
var CATALOG={
 arabic:{name:'اللغة العربية',icon:'📖',type:'arabic',topics:['القراءة والفهم','النحو: الجملة وأركانها','الإملاء والخط','النصوص الأدبية والشعر','التعبير الكتابي','القواعد: الأفعال والأسماء','القراءة الجهرية والتذوق','النحو: الإعراب والبناء','البلاغة والصور البيانية','النصوص: القصة والمسرحية','التعبير الشفهي والمناقشة','مراجعة وتدريبات شاملة']},
 math:{name:'الرياضيات',icon:'➗',type:'math',topics:['الأعداد والعمليات عليها','الكسور والأعداد العشرية','الهندسة: الأشكال والزوايا','المعادلات والمتراجحات','النسبة والتناسب والنسبة المئوية','الجبر: الحدوديات والتحليل','الهندسة: المثلثات والدائرة','الدوال والتمثيل البياني','الإحصاء والاحتمالات','المتتاليات والمتسلسلات','الهندسة التحليلية والمتجهات','التفاضل والتكامل: مدخل وتطبيقات']},
 science:{name:'العلوم',icon:'🔬',type:'sci',topics:['جسم الإنسان وأجهزته','النباتات والحيوانات','المادة وحالاتها','الطاقة وأشكالها','الأرض والفضاء','البيئة والمحافظة عليها','الضوء والصوت','الكهرباء والمغناطيسية','الغذاء والصحة','الماء والهواء','القوى والحركة','الاختراعات والتقنية']},
 physics:{name:'الفيزياء',icon:'⚛️',type:'sci',topics:['القياس والوحدات','الحركة والقوى','الطاقة والشغل','الكهرباء الساكنة والتيار','المغناطيسية والحث','الضوء والبصريات','الموجات والصوت','الحرارة والديناميكا الحرارية','الميكانيك: الاندفاع والتصادم','الفيزياء الحديثة','الإلكترونيات','مسائل شاملة وتطبيقات']},
 chemistry:{name:'الكيمياء',icon:'🧪',type:'sci',topics:['بنية الذرة والجدول الدوري','الروابط الكيميائية','المعادلات والتفاعلات','الأحماض والأسس والأملاح','المحاليل والتراكيز','الكيمياء العضوية: مدخل','الهيدروكربونات ومشتقاتها','التوازن الكيميائي','الأكسدة والإرجاع','الكيمياء التحليلية','الصناعات الكيميائية','مسائل شاملة وتطبيقات']},
 biology:{name:'الأحياء',icon:'🧬',type:'sci',topics:['الخلية وبنيتها','الأنسجة والأعضاء','الوراثة والجينات','الجهاز العصبي والحواس','الجهاز الهضمي والتغذية','الجهاز التنفسي والدوراني','التكاثر والنمو','البيئة والتوازن الحيوي','المناعة والأمراض','التنوع الحيوي والكائنات الحية','التقنية الحيوية','مراجعة شاملة']},
 english:{name:'اللغة الإنكليزية',icon:'🇬🇧',type:'lang',topics:['Greetings and Introductions — التحيات والتعارف','Family and Home — العائلة والبيت','School Life — الحياة المدرسية','Daily Routines — الروتين اليومي','Food and Health — الطعام والصحة','Weather and Seasons — الطقس والفصول','Travel and Places — السفر والأماكن','Jobs and Future — المهن والمستقبل','Environment — البيئة','Technology — التقنية','Stories and Reading — قصص وقراءة','Grammar Review — مراجعة القواعد']},
 french:{name:'اللغة الفرنسية / الروسية',icon:'🌍',type:'lang',topics:['التحيات والتعارف','العائلة والأصدقاء','المدرسة والصف','الأيام والفصول','الطعام والتسوق','البيت والمدينة','الطبيعة والطقس','الهوايات والرياضة','السفر والمواصلات','المهن والمستقبل','قصص وقراءة','مراجعة القواعد والمفردات']},
 social:{name:'الدراسات الاجتماعية',icon:'🗺️',type:'social',topics:['وطني سوريا: الأرض والسكان','الحضارات القديمة في سوريا','الخرائط والاتجاهات','الموارد الطبيعية','المدن والمحافظات السورية','التاريخ العربي الإسلامي','الجغرافيا الطبيعية','الاقتصاد والمهن','التراث والعادات','الوطن العربي','العالم من حولنا','المواطنة والمجتمع']},
 history:{name:'التاريخ',icon:'🏛️',type:'social',topics:['الحضارات القديمة','سوريا عبر العصور','العصور الوسطى','الدولة العربية الإسلامية','العصر الحديث وبداياته','الحربان العالميتان','الاستقلال وبناء الدولة','القضية الفلسطينية','العالم المعاصر','شخصيات تاريخية','مصادر التاريخ ودراستها','مراجعة شاملة']},
 geography:{name:'الجغرافيا',icon:'🌐',type:'social',topics:['الأرض وخرائطها','المناخ وعناصره','التضاريس والمياه','السكان والعمران','الموارد والطاقة','الزراعة والصناعة','التجارة والنقل','سوريا: جغرافيا طبيعية','سوريا: جغرافيا بشرية واقتصادية','الوطن العربي','قارات العالم','البيئة والمشكلات العالمية']},
 philosophy:{name:'الفلسفة',icon:'🧠',type:'social',topics:['مدخل إلى الفلسفة','نظرية المعرفة','المنطق وأقسامه','الأخلاق والقيم','الفلسفة اليونانية','الفلسفة العربية الإسلامية','الفلسفة الحديثة','علم النفس: مدخل','الشخصية والسلوك','علم الاجتماع','الفكر المعاصر','مراجعة شاملة']},
 religionIslam:{name:'التربية الإسلامية',icon:'🕊️',type:'religion',topics:['الإيمان بالله','العبادات وأحكامها','السيرة النبوية / حياة السيد المسيح','الأخلاق والقيم','القصص والعبر','الأسرة والمجتمع','الصدق والأمانة','الرحمة والتسامح','حب الوطن وخدمة الناس','الصلاة والدعاء','المناسبات الدينية','مراجعة شاملة']},
 religionChristian:{name:'التربية المسيحية',icon:'✝️',type:'religion',topics:['الله الخالق والمحب','حياة السيد المسيح وتعاليمه','الأمثال والعبر','الصلاة والعبادة','الأخلاق والقيم المسيحية','الكنيسة والأسرة','الصدق والأمانة','الرحمة والمحبة','خدمة الناس والمجتمع','المناسبات والأعياد','القديسون وسيرهم','مراجعة شاملة']},
 physchem:{name:'الفيزياء والكيمياء',icon:'⚗️',type:'sci',topics:['القياس والوحدات','المادة وخواصها','الحركة والقوى','الذرة والعناصر','الطاقة وتحولاتها','التفاعلات الكيميائية','الكهرباء والمغناطيسية','الأحماض والأسس','الضوء والصوت','المحاليل','الحرارة','مسائل شاملة']},
 music:{name:'التربية الموسيقية',icon:'🎵',type:'art',topics:['الإيقاع والنبض','النغمات والسلم الموسيقي','الغناء الجماعي','الآلات الموسيقية','المقامات العربية','التراث الموسيقي السوري','قراءة النوتة','الأغنية المدرسية','الاستماع والتذوق','الإنشاد والترانيم التراثية','فرق موسيقية','معرض وحفل مدرسي']},
 statistics:{name:'الإحصاء',icon:'📊',type:'math',topics:['جمع البيانات وتنظيمها','الجداول التكرارية','التمثيل البياني','الوسط الحسابي','الوسيط والمنوال','التشتت والانحراف','الاحتمالات: مدخل','العينات','الارتباط','تطبيقات حياتية','مسائل شاملة','مراجعة']},
 info:{name:'تكنولوجيا المعلومات والاتصالات',icon:'💻',type:'info',topics:['الحاسوب ومكوناته','أنظمة التشغيل والملفات','معالجة النصوص','الجداول الإلكترونية','العروض التقديمية','الإنترنت والبحث الآمن','البرمجة: مفاهيم أساسية','الخوارزميات والمخططات','قواعد البيانات','الشبكات والاتصالات','الأمن الرقمي','مشاريع تطبيقية']},
 art:{name:'التربية الفنية',icon:'🎨',type:'art',topics:['الألوان وخلطها','الرسم من الطبيعة','الزخرفة العربية','الأشغال اليدوية','الإيقاع والمقامات','الغناء الجماعي','التراث الفني السوري','التشكيل بالخامات','الخط العربي','المسرح المدرسي','الآلات الموسيقية','معرض الأعمال']},
 sport:{name:'التربية الرياضية',icon:'⚽',type:'art',topics:['اللياقة البدنية','ألعاب القوى','كرة القدم','كرة السلة','الجمباز','الألعاب الشعبية','الصحة والغذاء الرياضي','الروح الرياضية','السباحة والسلامة','تمارين الإحماء والإطالة','بطولات مدرسية','مراجعة وتقويم']}
};
function subjectsFor(grade,branch){
 /* مواد معتمدة وفق قوائم كتب منصة المناهج السورية الرسمية
    sep.edu.sy/books/pdf للعام 2025-2026 و2026-2027 (تدقيق 29 كانون الأول 2026).
    التربية الوطنية محذوفة نهائيًا بالقرار 104 (كانون الثاني 2025)،
    والتربية الدينية إسلامية ومسيحية منفصلتان كما في الكتب الرسمية. */
 var keys;
 if(grade<=6)keys=['arabic','math','science','english','social','religionIslam','religionChristian','art','music'];
 else if(grade<=9)keys=['arabic','math','physchem','biology','english','french','history','geography','info','religionIslam','religionChristian','art','music'];
 else if(grade===10&&branch==='أدبي')keys=['arabic','philosophy','history','geography','english','french','info','religionIslam','religionChristian','art'];
 else if(grade===11&&branch==='أدبي')keys=['arabic','philosophy','history','geography','statistics','english','french','info','religionIslam','religionChristian'];
 else if(grade===12&&branch==='أدبي')keys=['arabic','philosophy','history','geography','english','french','religionIslam','religionChristian'];
 else if(grade===10)keys=['math','physics','chemistry','biology','arabic','philosophy','english','french','info','religionIslam','religionChristian','art'];
 else if(grade===11)keys=['math','physics','chemistry','biology','arabic','philosophy','english','french','info','religionIslam','religionChristian'];
 else keys=['math','physics','chemistry','biology','arabic','english','french','religionIslam','religionChristian'];
 return keys.map(function(k){return {key:k,name:CATALOG[k].name,icon:CATALOG[k].icon,type:CATALOG[k].type};});
}
var UNIT_WORDS=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'];
function unitsFor(grade,branch,sem,subjKey){
 var cat=CATALOG[subjKey];if(!cat)return [];
 var real=(typeof realUnitsSem==='function')?realUnitsSem(grade,sem,subjKey):null;
 if(!real)real=(typeof realUnits==='function')?realUnits(grade,branch,subjKey):null;
 if(real){
   /* وحدات الكتاب الحقيقية كاملة كما في فهرسه، في الفصلين معًا */
   return real.map(function(topic,i){
     return {idx:i,title:'الوحدة '+UNIT_WORDS[i]+': '+topic,topic:topic,real:true};
   });
 }
 var base=(sem===1?0:6);
 var shift=(grade-1)%3; /* تنويع بسيط بحسب الصف */
 var out=[];
 for(var i=0;i<6;i++){
   var topic=cat.topics[(base+i+shift)%12];
   out.push({idx:i,title:'الوحدة '+UNIT_WORDS[i]+': '+topic,topic:topic});
 }
 return out;
}


/* وحدات حقيقية تحققنا من عناوينها من فهارس الكتب الرسمية على
   منصة المناهج السورية sep.edu.sy (كتب 2025-2026 / 2026-2027).
   المفتاح: الصف|الفرع|المادة — حيث لا نتحقق تبقى العناوين موضوعية. */
var REAL_UNITS={
 '12|علمي|arabic':['قضايا وطنية وقومية','الغربة والاغتراب','فن الرواية','ظواهر وجدانية','أدب القضايا الاجتماعية','قواعد اللغة'],
 '12|أدبي|arabic':['قضايا وطنية وقومية','مناهج النقد الأدبي','الغربة والاغتراب','فن الرواية','ظواهر وجدانية','أدب القضايا الاجتماعية'],
 '11|علمي|arabic':['العصور الأدبية','أغراض شعرية','العربية وتحديات العصر','قضايا وطنية وقومية','فن القصة','قواعد اللغة'],
 '10|علمي|arabic':['العصور الأدبية','أغراض شعرية','المذاهب الأدبية: الاتباعية','قضايا وطنية وقومية','فن القصة والمقالة','قواعد اللغة'],
 '10|أدبي|arabic':['العصور الأدبية','أغراض شعرية','المذاهب الأدبية: الاتباعية','قضايا وطنية وقومية','فن القصة والمقالة','قواعد اللغة'],
 '8||arabic':['المواطنة والانتماء','قيم إنسانية','من فنون النثر','شخصيات ومواقف','نصوص أدبية وشعرية','قواعد اللغة'],
 '12|أدبي|philosophy':['المنطق: الحدود والقضايا والاستغراق','المنطق: الاستدلال والقياس وجبر المنطق','المغالطات المنطقية وتحليل النص','علم النفس: الشخصية والسلوك','علم الاجتماع: الجماعات والمجتمع','وسائل الإعلام والمجتمع'],
 '10|علمي|philosophy':['الفلسفة: نشأتها ومعناها ودوافع التفلسف','مهارات التفلسف ووظيفة الفلسفة وأنواع التفكير','مصادر المعرفة وأنماط فاسدة للمعرفة','علم الاجتماع: الجماعات البشرية','علم النفس: الشخصية والسلوك','الفضيلة والقيم'],
 '9||english':['Work Together to Make it Better','Creativity and Initiatives','A More Comfortable Life','The Future','Reading and Stories','Grammar Review']
};

/* وحدات الصف السابع الحقيقية بحسب الفصل — تحققنا منها في 29 كانون الأول 2026
   من فهارس/صفحات كتب المنهاج السوري الجديد ومنصة أفدني (انظر README).
   ما لم يثبت عنوانه بقي موضوعيًا ولم يُدّعَ أنه حرفي. */
var REAL_UNITS_SEM={
 '7|1|arabic':['الانتماء والمواطنة','الثقافة والفنون','القيم الاجتماعية'],
 '7|2|arabic':['قضايا شبابية','البيئة والسكان','نصوص تراثية'],
 '7|1|math':['الأعداد الطبيعية والصحيحة والعادية والعمليات عليها','العبارات الجبرية والمعادلات','التناظر والتحويلات الهندسية','الإحصاء والاحتمالات'],
 '7|2|math':['النسبة والتناسب','المثلث والدائرة','متوازي الأضلاع والمجسمات','الاحتمالات'],
 '7|1|physchem':['الحركة والتحريك: الحركة والسكون والقوة والحركة','الضغط ودافعة أرخميدس والعمل والاستطاعة'],
 '7|2|physchem':['الحرارة وبنية المادة','المادة والطاقة: العناصر والمركبات والأمواج والصوتيات'],
 '7|1|biology':['الخلية','أصل ونشوء الأحياء'],
 '7|2|biology':['حياة النباتات','الصحة','البيئة'],
 '7|1|geography':['مدخل لدراسة القارات','قارة آسيا'],
 '7|2|geography':['قارة إفريقيا','قارة أوروبا'],
 '7|1|history':['الدولة الأموية','الدولة العباسية'],
 '7|1|english':['Unit 1: School Life — الحياة المدرسية','Unit 2: Meeting Friends — لقاء الأصدقاء','Unit 3: Hobbies Around the World — الهوايات حول العالم','Unit 4: Unforgettable Experience — تجربة لا تُنسى','Unit 5: Advanced Life — الحياة المتقدمة','Unit 6: New Inventions — اختراعات جديدة'],
 '7|2|english':['Unit 7: A Safe Life — حياة آمنة','Unit 8: The Valuable Nature — الطبيعة الثمينة','Unit 9: Friends and Community — الأصدقاء والمجتمع','Unit 10: Journeys — رحلات','Unit 11: Technology — التقنية','Unit 12: Culture — الثقافة']
};
function realUnitsSem(grade,sem,subjKey){
 return REAL_UNITS_SEM[grade+'|'+sem+'|'+subjKey]||null;
}
function realUnits(grade,branch,subjKey){
 return REAL_UNITS[grade+'|'+(branch||'')+'|'+subjKey]||null;
}
/* صفحة كتب الصف الرسمية على منصة المناهج السورية — تحققنا فعليًا من
   بنيتها: sep.edu.sy/books/pdf/c{الصف}/ وللثانوي /e/ علمي و/a/ أدبي. */
function bookPageUrl(grade,branch){
 if(grade>=10)return 'https://sep.edu.sy/books/pdf/c'+grade+'/'+(branch==='أدبي'?'a':'e')+'/';
 return 'https://sep.edu.sy/books/pdf/c'+grade+'/';
}
/* روابط PDF مباشرة لكتب تحققنا منها فعليًا من نتائج المنصة الرسمية */
var DIRECT_BOOKS={
 '12|علمي|arabic':'https://sep.edu.sy/books/pdf/c12/e/arabic.pdf',
 '12|أدبي|arabic':'https://sep.edu.sy/books/pdf/c12/a/arabic.pdf',
 '12|أدبي|philosophy':'https://sep.edu.sy/books/pdf/c12/a/phi2.pdf',
 '11|علمي|arabic':'https://sep.edu.sy/books/pdf/c11/e/arabic.pdf',
 '10|علمي|arabic':'https://sep.edu.sy/books/pdf/c10/ae/arabic.pdf',
 '10|أدبي|arabic':'https://sep.edu.sy/books/pdf/c10/ae/arabic.pdf',
 '10|علمي|philosophy':'https://sep.edu.sy/books/pdf/c10/e/phi.pdf',
 '9||english':'https://sep.edu.sy/books/pdf/c9/en.pdf'
};
function directBookUrl(grade,branch,subjKey){
 return DIRECT_BOOKS[grade+'|'+(branch||'')+'|'+subjKey]||null;
}
function sourceBoxHTML(ctx,section){
 var page=bookPageUrl(ctx.grade,ctx.branch);
 var direct=directBookUrl(ctx.grade,ctx.branch,ctx.subjectKey);
 var isReal=!!(realUnitsSem(ctx.grade,ctx.sem,ctx.subjectKey)||realUnits(ctx.grade,ctx.branch,ctx.subjectKey));
 var h='<div class="note sourcebox"><b>📕 مصدر هذه الوحدة في المنهاج الحقيقي</b><br>';
 h+='الكتاب الرسمي لهذه المادة ('+esc(ctx.subjectName)+' — '+esc(gradeName(ctx.grade))+(ctx.branch?' '+esc(ctx.branch):'')+') على منصة المناهج السورية: ';
 if(direct)h+='<a class="inlink" href="'+direct+'" target="_blank" rel="noopener noreferrer">فتح الكتاب الرسمي PDF مباشرة ↗</a> · ';
 h+='<a class="inlink" href="'+page+'" target="_blank" rel="noopener noreferrer">صفحة كتب هذا الصف الرسمية ↗</a>';
 h+='<br>دروس مساعدة بالفيديو: <a class="inlink" href="https://manhajsyria.com/learn" target="_blank" rel="noopener noreferrer">منهاج سورية ↗</a>';
 h+='<br><b>مصادر مساعدة للحلول والنماذج</b> <span class="badge alt">مساعد</span> (غير رسمية، للاستزادة فقط): <a class="inlink" href="https://afedne.com" target="_blank" rel="noopener noreferrer">منصة أفدني التعليمية ↗</a> · <a class="inlink" href="https://t.me/SyriaAfedne" target="_blank" rel="noopener noreferrer">قناة أفدني تلغرام ↗</a> · <a class="inlink" href="https://emtihani.promptjicode.com/" target="_blank" rel="noopener noreferrer">امتحاني: أسئلة مع الشرح ↗</a> · <a class="inlink" href="https://play.google.com/store/apps/details?id=com.nakhtusyria" target="_blank" rel="noopener noreferrer">تطبيق كتب وحلول المنهاج السوري ↗</a>';
 if(ctx.grade===12){
   h+='<br><b>لطلاب البكالوريا</b> <span class="badge alt">مساعد</span>: <a class="inlink" href="https://www.basita123.com/textbooks" target="_blank" rel="noopener noreferrer">بسيطة: كتب البكالوريا PDF بروابط مباشرة ↗</a> · <a class="inlink" href="https://www.basita123.com/links" target="_blank" rel="noopener noreferrer">بسيطة: روابط مفيدة لطلاب البكالوريا ↗</a>';
 }
 if(section==='exam'){
   h+='<br><b>أين تجد النماذج والأسئلة الرسمية؟</b> تعليمات الامتحانات والمواعيد والنماذج الرسمية تصدر عن <a class="inlink" href="https://moed.gov.sy" target="_blank" rel="noopener noreferrer">وزارة التربية والتعليم ↗</a>، وكتابك الرسمي المرتبط أعلاه هو مرجع أسئلة الوحدة وتدريباتها. هذا النموذج تدريبي على نمط امتحانات المنهاج السوري (أنماط أسئلة المادة وتوزيع علامات المرحلة)، وليس ورقة رسمية.';
 }else{
   h+='<br><b>أين تجد النص والحل في الكتاب؟</b> افتح الكتاب الرسمي من الرابط، ثم من فهرس الكتاب (محتويات الكتاب) ابحث عن «'+esc(ctx.topic)+'»'+(isReal?' — وهو عنوان وحدة حقيقي في كتابك':' — وهو محور موضوعي قريب من وحدات كتابك، فطابِقه مع عنوان الوحدة في الفهرس')+'، وستجد النص أو الدرس وتدريباته في نهاية كل درس ووحدة. قارن شرحنا وحلولنا المساعدة بنص الكتاب وحلوله، فالكتاب هو المرجع عند أي اختلاف.';
 }
 h+='</div>';
 return h;
}

/* مولّد محتوى تعليمي أصيل بحسب نوع المادة */
function seedNum(grade,sem,unitIdx,salt){var x=(grade*37+sem*17+unitIdx*13+salt*7)%89;return x;}
function levelWord(grade){return grade<=6?'بأسلوب بسيط قريب من عمرك، مع أمثلة من البيت والمدرسة':(grade<=9?'بأسلوب واضح خطوة خطوة، مع ربط بما درسته قبلًا':'بأسلوب معمّق يهيّئك للامتحان، مع تنبيه إلى مواضع الأسئلة المتوقعة');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

function ideasFor(type,topic){
 var m={
 math:['تعريف المفاهيم الأساسية في «'+topic+'» بلغة بسيطة قبل أي قانون.','القوانين والقواعد مرتبة: متى نستعمل كل قاعدة، وما شروطها.','أمثلة محلولة خطوة خطوة مع تعليل كل خطوة، لا قفز فوق المراحل.','الأخطاء الشائعة في هذا الدرس وكيف تتجنبها في الامتحان.'],
 sci:['المفاهيم والمصطلحات العلمية في «'+topic+'» ومعنى كل مصطلح.','العلاقة بين السبب والنتيجة: لماذا تحدث الظاهرة، وماذا يترتب عليها.','رسوم وتخطيطات وصفية تساعدك على تصور الفكرة وحفظها.','تطبيقات من الحياة اليومية تربط الدرس بواقعك.'],
 arabic:['قراءة النص قراءة واعية: الفكرة العامة ثم الأفكار الجزئية.','شرح المفردات الصعبة من السياق، واستخراج المعنى المقصود.','القاعدة اللغوية في «'+topic+'» مع أمثلة من النص ومن إنشائك.','تذوق جمال التعبير: الصور والألفاظ المؤثرة وأثرها في المعنى.'],
 lang:['المفردات الجديدة في «'+topic+'» مع معناها ومثال عليها في جملة.','القاعدة النحوية (Grammar) بصيغة واضحة وأمثلة قصيرة.','مهارات الاستماع والقراءة: كيف تلتقط الفكرة الرئيسة بسرعة.','التحدث والكتابة: جمل جاهزة تستطيع استعمالها وتطويرها.'],
 social:['الأفكار الرئيسة في «'+topic+'» مرتبة زمنيًا أو مكانيًا.','المصطلحات والمفاهيم الأساسية وتعريف كل منها بدقة.','الربط بين الأحداث والأماكن: الأسباب والنتائج والعلاقات.','خرائط وجداول مقارنة تختصر الحفظ وتثبّت المعلومة.'],
 religion:['القيم والمعاني الأساسية في «'+topic+'» وربطها بحياتك اليومية.','النصوص المقررة: فهم معناها العام وما ترشد إليه.','مواقف وسلوكيات عملية تجسّد القيمة في البيت والمدرسة والمجتمع.','أسئلة تأمل ومناقشة تنمّي الفهم لا الحفظ وحده.'],
 info:['المفاهيم الأساسية في «'+topic+'» ومصطلحاتها بالعربية والإنكليزية.','خطوات عملية مرتبة للتطبيق على الحاسوب خطوة خطوة.','أمثلة تطبيقية قصيرة تجربها بنفسك وتتحقق من نتيجتها.','تنبيهات السلامة والأمان الرقمي المرتبطة بالدرس.'],
 art:['المفاهيم والمهارات الأساسية في «'+topic+'».','خطوات التنفيذ مرتبة من التجهيز حتى اللمسة الأخيرة.','أمثلة وأعمال ملهمة من التراث والبيئة المحلية.','كيف تقيّم عملك وتطوّره في المرة القادمة.']
 };
 return m[type]||m.social;
}
function exampleFor(ctx){
 var t=ctx.type,topic=ctx.topic,g=ctx.grade;
 var a=3+seedNum(g,ctx.sem,ctx.unitIdx,1)%9, b=2+seedNum(g,ctx.sem,ctx.unitIdx,2)%8;
 if(t==='math'){
   if(g<=6)return {q:'مثال محلول: اشترت سلمى '+a+' دفاتر، ثمن الدفتر الواحد '+b+' آلاف ليرة. كم دفعت؟',steps:['نحدد العملية: ثمن الكل = عدد الدفاتر × ثمن الدفتر الواحد.','نعوّض: '+a+' × '+b+' = '+(a*b)+'.','الجواب: دفعت سلمى '+(a*b)+' ألف ليرة. تحقق: '+(a*b)+' ÷ '+a+' = '+b+'، صحيح.']};
   return {q:'مثال محلول: حلّ المعادلة '+a+'س + '+b+' = '+(a*4+b)+' في مجموعة الأعداد الحقيقية.',steps:['ننقل الحد الثابت إلى الطرف الآخر بإشارة مخالفة: '+a+'س = '+(a*4+b)+' − '+b+' = '+(a*4)+'.','نقسم الطرفين على '+a+': س = '+(a*4)+' ÷ '+a+' = 4.','التحقق بالتعويض: '+a+'×4 + '+b+' = '+(a*4+b)+'، وهو الطرف الثاني، فالحل صحيح.']};
 }
 if(t==='sci')return {q:'مثال تطبيقي على «'+topic+'»: لاحظ ظاهرة من حياتك اليومية ترتبط بهذا الدرس، ثم فسّرها علميًا.',steps:['صِف ما لاحظته بدقة: ماذا حدث؟ وأين؟ ومتى؟','اربط الملاحظة بالمفهوم العلمي في الدرس واذكر المصطلح الصحيح.','فسّر السبب والنتيجة بجملة علمية قصيرة، ثم اكتب استنتاجك.']};
 if(t==='arabic')return {q:'مثال تطبيقي: اقرأ فقرة من درس «'+topic+'» ثم استخرج الفكرة الرئيسة ومفردة جديدة واشرح معناها من السياق.',steps:['اقرأ الفقرة قراءة صامتة أولًا لتأخذ الفكرة العامة.','حدد الجملة التي تلخص المعنى، فهي غالبًا الفكرة الرئيسة.','خمّن معنى المفردة من سياقها، ثم تحقق من المعجم أو من شرح المعلم.']};
 if(t==='lang')return {q:'Worked example — مثال محلول في «'+topic+'»: كوّن جملة صحيحة تستعمل فيها مفردة جديدة من الدرس.',steps:['اختر المفردة واكتب معناها بالعربية.','ضعها في جملة قصيرة من حياتك اليومية، وانتبه لزمن الفعل.','اقرأ الجملة بصوت مرتفع، ثم بدّل كلمة واحدة لتكوّن جملة ثانية.']};
 if(t==='info')return {q:'مثال تطبيقي على «'+topic+'»: نفّذ المهمة الأساسية في الدرس على الحاسوب ثم احفظ عملك.',steps:['افتح البرنامج المناسب وابدأ ملفًا جديدًا باسم واضح.','نفّذ الخطوات بالترتيب، وتحقق من النتيجة بعد كل خطوة.','احفظ الملف في مجلدك الخاص، ثم أغلق البرنامج بشكل صحيح.']};
 return {q:'مثال تطبيقي على «'+topic+'»: اربط فكرة الدرس بموقف من حياتك أو من مجتمعك.',steps:['اذكر الفكرة الرئيسة في الدرس بجملة واحدة.','اختر موقفًا واقعيًا يشبهها واشرح وجه الشبه.','اكتب ما تعلمته وكيف ستطبقه عمليًا.']};
}
function questionsFor(ctx,kind){
 /* kind: drills | extra */
 var t=ctx.type,topic=ctx.topic,g=ctx.grade,qs=[];
 var v=ctx.variant||0; var a=4+seedNum(g+v*3,ctx.sem,ctx.unitIdx+v,kind==='extra'?5:3)%11, b=3+seedNum(g,ctx.sem+v,ctx.unitIdx,kind==='extra'?6:4)%9;
 if(t==='math'){
   qs.push({q:'احسب: '+a+' × '+b+' + '+(a+b)+'، مبيّنًا ترتيب العمليات.',s:'نبدأ بالضرب قبل الجمع: '+a+' × '+b+' = '+(a*b)+'، ثم نجمع '+(a+b)+' فيكون الناتج '+(a*b+a+b)+'.'});
   qs.push({q:'مسألة: مع عمر '+(a*b)+' قلمًا وزّعها بالتساوي على '+a+' طلاب. كم قلمًا نال كل طالب؟',s:'نقسم: '+(a*b)+' ÷ '+a+' = '+b+' أقلام لكل طالب. التحقق: '+b+' × '+a+' = '+(a*b)+'.'});
   qs.push({q:'اشرح بخطواتك: ما القاعدة الأساسية في «'+topic+'»؟ واذكر مثالًا من عندك مع الحل.',s:'جواب نموذجي: تذكر القاعدة كما في الشرح، ثم مثالًا عدديًا صحيحًا وحلًا مرتب الخطوات مع التحقق من النتيجة.'});
   qs.push({q:'صح أم خطأ مع التعليل: يمكن تغيير ترتيب العمليات في أي مسألة دون أن تتغير النتيجة.',s:'خطأ. ترتيب العمليات قاعدة ثابتة: الأقواس، ثم الضرب والقسمة، ثم الجمع والطرح؛ وتغييره يغيّر النتيجة غالبًا.'});
 }else if(t==='sci'){
   qs.push({q:'عرّف بأسلوبك مفهومين أساسيين من وحدة «'+topic+'».',s:'جواب نموذجي: تعريف دقيق مختصر لكل مفهوم مع ذكر مثال أو تطبيق يوضح المعنى.'});
   qs.push({q:'فسّر علميًا: لماذا تحدث الظاهرة الرئيسة المدروسة في هذه الوحدة؟',s:'جواب نموذجي: ذكر السبب العلمي المباشر، ثم النتيجة المترتبة، بصياغة مرتبة من السبب إلى الأثر.'});
   qs.push({q:'قارن في جدول بين حالتين أو مفهومين متقابلين في «'+topic+'» من حيث أوجه الشبه والاختلاف.',s:'جواب نموذجي: جدول بصفوف واضحة (وجه المقارنة، الحالة الأولى، الحالة الثانية) وثلاث نقاط على الأقل.'});
   qs.push({q:'اذكر تطبيقين من الحياة اليومية لأفكار هذه الوحدة، واشرح فائدة كل منهما.',s:'جواب نموذجي: تطبيقان واقعيان مختلفان، مع شرح قصير لكيفية عمل كل منهما وفائدته.'});
 }else if(t==='arabic'){
   qs.push({q:'ما الفكرة العامة في نص «'+topic+'»؟ وما الأفكار الجزئية التي تدعمها؟',s:'جواب نموذجي: فكرة عامة بجملة واحدة، ثم فكرتان أو ثلاث جزئيات مرتبة كما وردت في النص.'});
   qs.push({q:'اشرح معنى ثلاث مفردات من الدرس، وضع كلًا منها في جملة من إنشائك.',s:'جواب نموذجي: معنى صحيح من السياق، وجملة سليمة المعنى والتركيب لكل مفردة.'});
   qs.push({q:'استخرج من النص مثالًا على القاعدة اللغوية المدروسة، وبيّن موضع الشاهد.',s:'جواب نموذجي: مثال صحيح من النص مع تحديد الكلمة أو التركيب الشاهد وشرح سبب انطباق القاعدة عليه.'});
   qs.push({q:'اكتب فقرة قصيرة (5–7 أسطر) تعبّر فيها عن رأيك في موضوع الدرس.',s:'جواب نموذجي: فقرة متماسكة بمقدمة وفكرة وخاتمة، مع سلامة اللغة وعلامات الترقيم.'});
 }else if(t==='lang'){
   qs.push({q:'اكتب معنى خمس مفردات جديدة من «'+topic+'» وضع كلًا منها في جملة.',s:'جواب نموذجي: معنى صحيح لكل مفردة وجملة سليمة القواعد تستعملها استعمالًا طبيعيًا.'});
   qs.push({q:'أكمل الجمل بالصيغة الصحيحة للفعل بحسب القاعدة المدروسة في الوحدة.',s:'جواب نموذجي: اختيار الصيغة المناسبة للزمن والفاعل، مع الانتباه لنهايات الأفعال وعلامات الزمن.'});
   qs.push({q:'اقرأ النص القصير في الدرس ثم أجب: ما الفكرة الرئيسة؟ واذكر تفصيلين داعمين.',s:'جواب نموذجي: فكرة رئيسة بجملة واحدة وتفصيلان من النص نفسه لا من خارج.'});
   qs.push({q:'اكتب فقرة قصيرة عن نفسك أو عن موضوع الوحدة مستعملًا مفردات الدرس.',s:'جواب نموذجي: 5–7 جمل مترابطة، مفردات من الدرس، وقواعد سليمة في الغالب.'});
 }else if(t==='info'){
   qs.push({q:'عرّف المصطلحات الأساسية في «'+topic+'» واذكر وظيفة كل منها.',s:'جواب نموذجي: تعريف مختصر دقيق لكل مصطلح مع وظيفته أو استعماله العملي.'});
   qs.push({q:'رتّب خطوات تنفيذ المهمة الأساسية في الدرس من البداية حتى الحفظ.',s:'جواب نموذجي: خطوات متسلسلة صحيحة لا يتقدم فيها إجراء على شرطه، وينتهي العمل بالحفظ والتحقق.'});
   qs.push({q:'ما الأخطاء الشائعة عند تنفيذ هذا الدرس عمليًا؟ وكيف تتجنبها؟',s:'جواب نموذجي: خطآن أو ثلاثة مع سبب كل منها وطريقة تجنبه أو إصلاحه.'});
   qs.push({q:'مهمة عملية: طبّق ما تعلمته في ملف جديد، ثم صف النتيجة التي حصلت عليها.',s:'جواب نموذجي: تنفيذ صحيح للمهمة ووصف واضح للنتيجة ومكان حفظ الملف.'});
 }else{
   qs.push({q:'ما الأفكار الرئيسة في وحدة «'+topic+'»؟ رتّبها واشرح كلًا منها بجملة.',s:'جواب نموذجي: الأفكار مرتبة كما في الشرح، وشرح موجز دقيق لكل فكرة دون حشو.'});
   qs.push({q:'عرّف المصطلحات الأساسية الواردة في الدرس تعريفًا دقيقًا.',s:'جواب نموذجي: تعريف كل مصطلح بصياغة الكتاب أو بصياغة صحيحة المعنى كاملة العناصر.'});
   qs.push({q:'علّل: اذكر سببين أو نتيجتين ترتبطان بالفكرة المركزية في الوحدة.',s:'جواب نموذجي: تعليل منطقي يربط السبب بالنتيجة ربطًا صحيحًا مدعومًا بمثال.'});
   qs.push({q:'كيف تطبّق ما تعلمته في هذه الوحدة في حياتك أو مجتمعك؟ اذكر مثالين.',s:'جواب نموذجي: مثالان واقعيان قابلان للتنفيذ يتصلان اتصالًا مباشرًا بقيم الدرس وأفكاره.'});
 }
 if(ctx.variant){var r=ctx.variant%qs.length;qs=qs.slice(r).concat(qs.slice(0,r));}
 if(kind==='extra'){
   qs.push({q:'سؤال تحدٍّ: صِغ سؤالًا من عندك حول «'+topic+'» ثم أجب عنه إجابة نموذجية كاملة.',s:'جواب نموذجي: سؤال واضح محدد من صلب الوحدة، وإجابة مرتبة تغطي عناصره كلها.'});
   qs.push({q:'لخّص الوحدة كلها في خمس نقاط مركزة تصلح للمراجعة قبل الامتحان.',s:'جواب نموذجي: خمس نقاط تشمل المفاهيم والقواعد والأمثلة الأهم، بصياغة مختصرة دقيقة.'});
 }
 return qs;
}

/* أسئلة النموذج الامتحاني بأنماط امتحانات المنهاج السوري المعروفة لكل مادة */
function examQuestions(ctx){
 var t=ctx.type,topic=ctx.topic,g=ctx.grade;
 var base=questionsFor(ctx,'drills');
 var mcq={q:'اختر الإجابة الصحيحة: الفكرة المركزية في وحدة «'+topic+'» هي… أ) حفظ التعاريف دون فهم. ب) فهم المفاهيم الأساسية وتطبيقها. ج) تجاهل الأمثلة والتدريبات. د) الاكتفاء بقراءة العناوين.',
          s:'الإجابة الصحيحة: ب) فهم المفاهيم الأساسية وتطبيقها؛ لأن أسئلة الامتحان في المنهاج السوري تقيس الفهم والتطبيق لا الحفظ وحده.'};
 var patterns={
  math:['مسألة','مسألة تطبيقية','سؤال نظري','صح أم خطأ مع التعليل'],
  sci:['عرّف','فسّر علميًا (علّل)','قارن','تطبيقات حياتية'],
  arabic:['نص وفهم واستيعاب','مفردات','قواعد لغوية','تعبير كتابي'],
  lang:['Vocabulary مفردات','Grammar قواعد','Reading قراءة وفهم','Writing كتابة'],
  social:['أفكار رئيسة','مصطلحات','علّل','تطبيق وربط بالواقع'],
  religion:['قيم ومعانٍ','نصوص','مواقف وسلوك','تأمل ومناقشة'],
  info:['مصطلحات','خطوات عملية','أخطاء شائعة','مهمة عملية'],
  art:['مفاهيم','خطوات تنفيذ','أمثلة من التراث','تقييم وتطوير']
 };
 var labels=patterns[t]||patterns.social;
 var out=[mcq];
 base.forEach(function(item,i){out.push({q:item.q,s:item.s,label:labels[i%labels.length]});});
 out[0].label='اختيار من متعدد';
 return out;
}
function sectionHTML(ctx,section){
 var topic=ctx.topic,ideas=ideasFor(ctx.type,topic),ex=exampleFor(ctx);
 var head='<div class="kv"><span>'+esc(gradeName(ctx.grade))+(ctx.branch?' — '+esc(ctx.branch):'')+'</span><span>'+(ctx.sem===1?'الفصل الأول':'الفصل الثاني')+'</span><span>'+esc(ctx.subjectName)+'</span><span>'+esc(ctx.unitTitle)+'</span></div>';
 if(section==='explain'){
   var h=head+'<h2>شرح الوحدة ومحتواها</h2><p>في هذه الوحدة تدرس «'+esc(topic)+'» ضمن مادة '+esc(ctx.subjectName)+'، '+levelWord(ctx.grade)+'.</p>';
   h+='<h3>أهداف التعلم</h3><ul class="tight"><li>أن تفهم المفاهيم الأساسية في «'+esc(topic)+'» وتشرحها بأسلوبك.</li><li>أن تطبّق ما تعلمته في أمثلة وتدريبات متنوعة.</li><li>أن تربط الدرس بحياتك وبما درسته في الوحدات السابقة.</li></ul>';
   h+='<h3>الأفكار الرئيسية</h3><ol class="tight">'+ideas.map(function(i){return '<li>'+esc(i)+'</li>';}).join('')+'</ol>';
   h+='<h3>مثال محلول خطوة خطوة</h3><div class="q"><div class="qt">'+esc(ex.q)+'</div><ol class="tight">'+ex.steps.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol></div>';
   h+='<div class="note"><b>تنبيه للطالب والأستاذ:</b> هذا شرح مساعد مبني على محاور المنهاج السوري ووحدة كتابك، يهيّئ للفهم ويربطك بمصدره، ولا يغني عن نص الكتاب المدرسي الرسمي وتدريباته. اقرأ الدرس في كتابك من الرابط الرسمي أدناه، ثم عد إلى هذا الشرح للمراجعة والتثبيت. المصادر الرسمية هي المرجع عند أي اختلاف.</div>';
   h+=sourceBoxHTML(ctx,'explain');
   h+='<h3>خلاصة الوحدة</h3><p>أهم ما يجب أن يبقى معك من «'+esc(topic)+'»: المفاهيم الأساسية، القاعدة أو الفكرة المركزية، ومثال واحد محلول تستطيع إعادة حله وحدك. إذا قدرت على شرح الوحدة لزميلك دون النظر إلى الكتاب، فقد أتقنتها.</p>';
   return h;
 }
 if(section==='drills'||section==='extra'){
   var qs=questionsFor(ctx,section);
   var title=section==='drills'?'حل تدريبات الوحدة':'تدريبات إضافية مع الحلول';
   var intro=section==='drills'?'تدريبات على نمط أسئلة الوحدة مع حلول نموذجية. حاول بنفسك أولًا، ثم اضغط «إظهار الحل» وقارن.':'تدريبات إضافية لتثبيت الفهم وتوسيعه، مع حلولها. حاول بنفسك أولًا، ثم اضغط «إظهار الحل» وقارن.';
   var h2=head+'<h2>'+title+'</h2><p>'+intro+'</p><p><span class="badge">المجموعة رقم '+((ctx.variant||0)+1)+'</span> <button class="btn" data-regen="'+section+'">🔄 تدريبات جديدة</button></p>';
   var savedAns=store('vt-answers')||{};
    qs.forEach(function(item,i){
     var akey=[ctx.grade,ctx.branch||'',ctx.sem,ctx.subjectKey,ctx.unitIdx,section,i].join('|');
     var prev=savedAns[akey];
     h2+='<div class="q"><div class="qt">السؤال '+(i+1)+': '+esc(item.q)+'</div><button class="btn alt" data-sol="sol-'+section+'-'+i+'">إظهار الحل</button><div class="sol" id="sol-'+section+'-'+i+'"><span class="st">الحل:</span> '+esc(item.s)+'</div>'
       +'<div class="selfcheck"><span>بعد ما تجاوب وتقارن:</span><button data-selfcheck="'+esc(akey)+'|ok">✅ أجبت صح</button><button data-selfcheck="'+esc(akey)+'|review">🔁 أحتاج مراجعة</button>'
       +(prev?'<span class="done">'+(prev==='ok'?'✅ محفوظ: أجبت صح':'🔁 محفوظ: تحتاج مراجعة')+'</span>':'')+'</div></div>';
   });
   h2+='<div class="note">هذه حلول مساعدة على نمط تدريبات الوحدة في كتابك؛ قارنها دائمًا بتدريبات الكتاب الرسمي وحلولها المعتمدة من معلمك.</div>';
   h2+=sourceBoxHTML(ctx,section);
   return h2;
 }
 /* exam */
 var eq=examQuestions(ctx);
 var total=ctx.grade>=10?200:(ctx.grade>=7?100:50);
 var per=Math.floor(total/eq.length);
 var h3=head+'<h2>نموذج امتحاني — '+esc(ctx.unitTitle)+'</h2><p><span class="badge">النموذج رقم '+((ctx.variant||0)+1)+'</span> <button class="btn" data-regen="exam">🔄 نموذج جديد</button></p><p class="lead">كل ضغطة على «نموذج جديد» تولّد أسئلة وأرقامًا مختلفة على الوحدة نفسها.</p>';
 h3+='<div class="kv"><span>المادة: '+esc(ctx.subjectName)+'</span><span>العلامة الكاملة: '+total+'</span><span>المدة: '+(ctx.grade>=10?'ساعتان':(ctx.grade>=7?'ساعة ونصف':'ساعة واحدة'))+'</span></div>';
 h3+='<p>أجب عن الأسئلة الآتية كلها، واكتب بخط واضح ومرتب. راجع إجاباتك قبل التسليم.</p>';
   eq.forEach(function(item,i){
    var marks=(i===eq.length-1)?(total-per*(eq.length-1)):per;
    var mcqHtml='';
    if(i===0){mcqHtml='<div class="mcq" role="group" aria-label="خيارات الإجابة">'
      +'<button data-mcq="0">أ) حفظ التعاريف دون فهم</button><button data-mcq="1">ب) فهم المفاهيم الأساسية وتطبيقها</button>'
      +'<button data-mcq="2">ج) تجاهل الأمثلة والتدريبات</button><button data-mcq="3">د) الاكتفاء بقراءة العناوين</button></div>'
      +'<div class="feedback" id="mcqFeedback" aria-live="polite"></div>';}
    h3+='<div class="q"><span class="marks">'+marks+' علامة</span>'+(item.label?'<span class="badge">'+esc(item.label)+'</span> ':'')+'<div class="qt">السؤال '+(i+1)+': '+esc(item.q)+'</div>'+mcqHtml+'<button class="btn alt" data-sol="sol-exam-'+i+'">إظهار الحل وسلّم التصحيح</button><div class="sol" id="sol-exam-'+i+'"><span class="st">الحل النموذجي:</span> '+esc(item.s)+'<br><span class="st">سلّم التصحيح:</span> تُوزع علامات هذا السؤال ('+marks+') على عناصر الإجابة بالتساوي تقريبًا، ويُخصم جزء من العلامة عند نقص عنصر أو خطأ في خطوة، ولا يُخصم مرتين عن الخطأ نفسه.</div></div>';
  });
 h3+='<div class="note">نموذج تدريبي على نمط امتحانات المنهاج السوري لهذه المادة والمرحلة (اختيار من متعدد وأنماط أسئلة المادة المعروفة وتوزيع علامات المرحلة)، مبني على وحدة كتابك، وليس ورقة امتحان رسمية. المرجع المعتمد هو الكتاب المدرسي الرسمي وتعليمات وزارة التربية والتعليم.</div>';
 h3+=sourceBoxHTML(ctx,'exam');
 return h3;
}


/* روابط للاستزادة — مصادر المنهاج السوري */
var RESOURCE_LINKS=[
 {name:'منصة المناهج السورية (المنصة التربوية السورية)',url:'https://sep.edu.sy',icon:'🏫',official:true,desc:'المنصة التربوية السورية الرسمية: الكتب والدروس والوسائط التعليمية لكل الصفوف.'},
 {name:'المركز الوطني لتطوير المناهج — الكتب',url:'https://nccd.gov.sy/book',icon:'📚',official:true,desc:'الكتب المدرسية بصيغتها الرسمية من المركز الوطني لتطوير المناهج التربوية.'},
 {name:'المناهج المدرسية — وزارة التربية',url:'https://curricula.moed.gov.sy',icon:'🗂️',official:true,desc:'بوابة المناهج المدرسية لدى وزارة التربية: المناهج المعتمدة وتحديثاتها.'},
 {name:'موقع وزارة التربية والتعليم',url:'https://moed.gov.sy',icon:'🏛️',official:true,desc:'الموقع الرسمي لوزارة التربية والتعليم: القرارات والتعليمات والمواعيد الامتحانية.'},
 {name:'المكتبة الرقمية للمنهاج السوري (تلغرام)',url:'https://t.me/sepeducation',icon:'✈️',official:false,desc:'قناة تلغرام تجمع كتب المنهاج السوري وملفاته للتنزيل والمتابعة.'},
 {name:'منهاج سورية (كتب ودروس فيديو)',url:'https://manhajsyria.com/learn',icon:'🎬',official:false,desc:'كتب المنهاج السوري ودروس فيديو مساعدة مرتبة بحسب الصف والمادة.'},
 {name:'منصة أفدني التعليمية',url:'https://afedne.com',icon:'🎓',official:false,desc:'منصة تعليمية مساعدة: كتب وحلول ونماذج امتحانية وأدلة معلم لكل الصفوف في المنهاج السوري.'},
 {name:'قناة أفدني على تلغرام',url:'https://t.me/SyriaAfedne',icon:'✈️',official:false,desc:'قناة «مناهج سورية التعليمية - أفدني»: كتب وأدلة ونماذج امتحانات وسلالم تصحيح وحلول.'},
 {name:'بسيطة — كتب البكالوريا PDF',url:'https://www.basita123.com/textbooks',icon:'📕',official:false,desc:'بسيطة المنصة التعليمية: روابط مباشرة لكتب الثالث الثانوي العلمي والأدبي PDF مع حجم كل ملف.'},
 {name:'بسيطة — روابط مفيدة للبكالوريا',url:'https://www.basita123.com/links',icon:'🔗',official:false,desc:'روابط مفيدة لطلاب البكالوريا في سوريا: الكتب والقرارات والامتحانات من مصادرها الرسمية.'},
 {name:'تطبيق كتب وحلول المنهاج السوري (أندرويد)',url:'https://play.google.com/store/apps/details?id=com.nakhtusyria',icon:'📱',official:false,desc:'تطبيق أندرويد مساعد غير حكومي: كتب الصفوف 1–12 وحلول التمارين خطوة خطوة وأسئلة دورات التاسع والبكالوريا، يعمل دون إنترنت.'},
 {name:'امتحاني — أسئلة المنهاج السوري مع الشرح',url:'https://emtihani.promptjicode.com/',icon:'📝',official:false,desc:'منصة مساعدة مجانية: أسئلة على كتب المنهاج السوري مع الحلول والشروحات وأرقام الصفحات وامتحانات تدريبية (حاليًا السابع حتى البكالوريا).'},
 {name:'موقع تطبيق كتب وحلول المنهاج السوري',url:'https://ktbsyria.com/',icon:'💡',official:false,desc:'صفحة تعريف بتطبيق كتب وحلول المنهاج السوري: حلول التمارين والإعراب وأسئلة الدورات لكل الصفوف دون إنترنت.'}
];
function linksHTML(){
 var h='<h2>🔗 روابط للاستزادة</h2><p class="lead">روابط خارجية تفتح في نافذة جديدة لتصل إلى كتب المنهاج السوري ودروسه وحلوله ونماذجه. الروابط بشارة «رسمي» هي المرجع الأول دائمًا، والروابط بشارة «مساعد» منصات ومنتديات تعليمية غير رسمية للاستزادة والحلول والنماذج، وهذا التطبيق معين مساعد بجانبها لا بديل عنها.</p><div class="grid links">';
 RESOURCE_LINKS.forEach(function(l){
   h+='<a class="card linkcard" href="'+l.url+'" target="_blank" rel="noopener noreferrer"><span class="ic">'+l.icon+'</span><span class="t">'+esc(l.name)+'</span><span class="d">'+esc(l.desc)+'</span>'+(l.official?'<span class="badge">رسمي</span>':'<span class="badge alt">مساعد</span>')+'<span class="ext">فتح الرابط ↗</span></a>';
 });
 h+='</div><div class="note"><b>تنبيه:</b> عند أي اختلاف بين شرح هذا التطبيق والمصادر الرسمية، فالمعتمد هو <a class="inlink" href="https://nccd.gov.sy/book" target="_blank" rel="noopener noreferrer">الكتاب المدرسي الرسمي ↗</a> والروابط الرسمية أعلاه (منصة المناهج السورية، المركز الوطني لتطوير المناهج، ووزارة التربية).</div>';
 return h;
}

/* الواجهة والتنقل */
var SECTIONS=[
 {key:'explain',name:'شرح الوحدة ومحتواها',icon:'📚',desc:'الأهداف والأفكار الرئيسية ومثال محلول خطوة خطوة'},
 {key:'drills',name:'حل تدريبات الوحدة',icon:'✏️',desc:'تدريبات على نمط الوحدة مع حلول نموذجية مخفية'},
 {key:'exam',name:'نموذج امتحاني',icon:'📝',desc:'ورقة امتحان تدريبية بعلامات ومدة وسلّم تصحيح'},
 {key:'extra',name:'تدريبات إضافية مع الحلول',icon:'🎯',desc:'أسئلة إضافية وتحدٍّ وتلخيص للمراجعة'}
];
var S={view:'home',grade:null,branch:null,sem:null,subjectKey:null,unitIdx:null,section:null,query:'',variant:0};
var stack=[];
function clone(o){return JSON.parse(JSON.stringify(o));}
var suppressPop=false;
function saveProgress(){if(S.view==='home')return;try{store('vt-progress',{S:clone(S),stack:clone(stack)});}catch(e){}}
function go(patch){stack.push(clone(S));for(var k in patch)S[k]=patch[k];try{history.pushState({vt:stack.length},'');}catch(e){}render();window.scrollTo(0,0);}
function back(){if(stack.length){S=stack.pop();render();window.scrollTo(0,0);return true;}return false;}
window.addEventListener('popstate',function(){if(suppressPop){suppressPop=false;return;}if(stack.length){S=stack.pop();render();window.scrollTo(0,0);}});
function goHome(){stack=[];S={view:'home',grade:null,branch:null,sem:null,subjectKey:null,unitIdx:null,section:null,query:'',variant:0};try{history.pushState({vt:0},'');}catch(e){}render();window.scrollTo(0,0);}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var settings=store('vt-settings');if(!settings||typeof settings!=='object')settings={dark:false,fs:19};settings.fs=Math.min(26,Math.max(15,+settings.fs||19));settings.dark=!!settings.dark;
function applySettings(){document.body.classList.toggle('dark',!!settings.dark);document.documentElement.style.setProperty('--fs',settings.fs+'px');store('vt-settings',settings);}
function favs(){var f=store('vt-favs');return Array.isArray(f)?f.filter(function(x){return typeof x==='string';}):[];}
function recent(){var r=store('vt-recent');return Array.isArray(r)?r.filter(function(x){return x&&x.grade&&x.subjectKey;}):[];}
function unitKey(o){return [o.grade,o.branch||'',o.sem,o.subjectKey,o.unitIdx].join('|');}
function ctxOf(o){
 var subs=subjectsFor(o.grade,o.branch),sub=null;
 subs.forEach(function(s){if(s.key===o.subjectKey)sub=s;});
 var units=unitsFor(o.grade,o.branch,o.sem,o.subjectKey);
 var ui=Math.min(Math.max(0,o.unitIdx||0),Math.max(0,units.length-1));var u=units[ui]||{title:'',topic:''};
 return {grade:o.grade,branch:o.branch,sem:o.sem,subjectKey:o.subjectKey,subjectName:sub?sub.name:'',type:sub?sub.type:'social',unitIdx:ui,unitTitle:u?u.title:'',topic:u?u.topic:'',variant:o.variant||0};
}
function pushRecent(o){
 var k=unitKey(o),r=recent().filter(function(x){return unitKey(x)!==k;});
 r.unshift({grade:o.grade,branch:o.branch,sem:o.sem,subjectKey:o.subjectKey,unitIdx:o.unitIdx});
 store('vt-recent',r.slice(0,8));
}
function openUnit(o){pushRecent(o);go({view:'unit',grade:o.grade,branch:o.branch||null,sem:o.sem,subjectKey:o.subjectKey,unitIdx:o.unitIdx,section:null,variant:0});}
function isFav(o){return favs().indexOf(unitKey(o))>=0;}
function toggleFav(o){
 var k=unitKey(o),f=favs();
 if(f.indexOf(k)>=0)f=f.filter(function(x){return x!==k;});else f.unshift(k);
 store('vt-favs',f);render();
}
function parseKey(k){var p=k.split('|');return {grade:+p[0],branch:p[1]||null,sem:+p[2],subjectKey:p[3],unitIdx:+p[4]};}
function unitCardHTML(o){
 var c=ctxOf(o);
 return '<button class="card" data-openunit="'+esc(unitKey(o))+'"><span class="fav" data-fav="'+esc(unitKey(o))+'" title="المفضلة">'+(isFav(o)?'⭐':'☆')+'</span><span class="t">'+esc(c.unitTitle)+'</span><span class="d">'+esc(gradeName(c.grade))+(c.branch?' — '+esc(c.branch):'')+' · '+(c.sem===1?'الفصل الأول':'الفصل الثاني')+' · '+esc(c.subjectName)+'</span></button>';
}
function searchIndex(){
 var out=[];
 GRADES.forEach(function(g){
  var branches=g>=10?['علمي','أدبي']:[null];
  branches.forEach(function(br){
   [1,2].forEach(function(sem){
    subjectsFor(g,br).forEach(function(sub){
     unitsFor(g,br,sem,sub.key).forEach(function(u){
      out.push({grade:g,branch:br,sem:sem,subjectKey:sub.key,unitIdx:u.idx,
        text:(gradeName(g)+' '+(br||'')+' '+(sem===1?'الفصل الأول':'الفصل الثاني')+' '+sub.name+' '+u.title+' '+u.topic)});
     });
    });
   });
  });
 });
 return out;
}
var INDEX=null;
function normAr(s){return String(s||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').toLowerCase().trim();}
function doSearch(q){
 q=normAr(q);if(!q)return [];
 if(!INDEX)INDEX=searchIndex();
 var words=q.split(/\s+/);
 return INDEX.filter(function(x){var t=normAr(x.text);return words.every(function(w){return t.indexOf(w)>=0;});}).slice(0,40);
}
function crumbsHTML(){
 var parts=[{label:'الرئيسية',act:'home'}];
 if(S.grade)parts.push({label:gradeName(S.grade)+(S.branch?' — '+S.branch:''),act:'grade'});
 if(S.sem)parts.push({label:S.sem===1?'الفصل الأول':'الفصل الثاني',act:'sem'});
 if(S.subjectKey&&S.grade){var c=ctxOf({grade:S.grade,branch:S.branch,sem:S.sem||1,subjectKey:S.subjectKey,unitIdx:S.unitIdx||0});parts.push({label:c.subjectName,act:'subject'});}
 if(S.view==='unit'||S.view==='section'){var c2=ctxOf(S);parts.push({label:c2.unitTitle,act:'unit'});}
 if(S.view==='section'){var sec=SECTIONS.filter(function(x){return x.key===S.section;})[0];if(sec)parts.push({label:sec.name,act:'section'});}
 if(S.view==='favs')parts.push({label:'المفضلة',act:'favs'});
 if(S.view==='search')parts.push({label:'نتائج البحث',act:'search'});
 return parts.map(function(p,i){
   return (i?'<span class="sep">←</span>':'')+'<button data-crumb="'+p.act+'">'+esc(p.label)+'</button>';
 }).join('');
}
function crumbGo(act){
 if(act==='home'){goHome();return;}
 if(act==='grade'){go({view:S.grade>=10&&!S.branch?'branch':'sem',sem:null,subjectKey:null,unitIdx:null,section:null});return;}
 if(act==='sem'){go({view:'subjects',subjectKey:null,unitIdx:null,section:null});return;}
 if(act==='subject'){go({view:'units',unitIdx:null,section:null});return;}
 if(act==='unit'){go({view:'unit',section:null});return;}
 if(act==='section'||act==='favs'||act==='search'){render();window.scrollTo(0,0);return;}
 if(act==='section'||act==='favs'||act==='search'){render();window.scrollTo(0,0);return;}
 if(act==='section'||act==='favs'||act==='search'){render();window.scrollTo(0,0);return;}
 if(act==='section'||act==='favs'||act==='search'){render();window.scrollTo(0,0);return;}
}
function backBtn(bottom){return stack.length?'<button class="backbtn'+(bottom?' bottom-back':'')+'" data-back="1">→ رجوع</button>':'';}
function render(){
 applySettings();
 document.getElementById('topbar').innerHTML=
  '<button class="logo" id="logoBtn"><img src="icons/icon-192.png" alt=""><span>الأستاذ الافتراضي<br><span class="idea">فكرة Samuel Samaan · الإصدار ١١</span></span></button><span class="sp"></span>'+
  '<button class="tbtn" id="favBtn">⭐ المفضلة</button>'+
  '<button class="tbtn" id="fontMinus" title="تصغير الخط">أ−</button>'+
  '<button class="tbtn" id="fontPlus" title="تكبير الخط">أ+</button>'+
  '<button class="tbtn" id="darkBtn">'+(settings.dark?'☀️ نهاري':'🌙 ليلي')+'</button>';
 document.getElementById('crumbs').innerHTML=crumbsHTML();
 var app=document.getElementById('app'),h='';
 if(S.view==='home'){
   h+='<h1>أهلًا بك في الأستاذ الافتراضي</h1><p class="lead">معينك في المنهاج السوري من الصف الأول حتى الثالث الثانوي: اختر الصف، ثم الفصل، ثم المادة، ثم الوحدة، واطلب الشرح أو حل التدريبات أو نموذجًا امتحانيًا أو تدريبات إضافية مع الحلول.</p>';
   h+='<div class="searchbox"><input id="searchInput" type="search" placeholder="ابحث عن مادة أو وحدة أو موضوع… مثال: رياضيات، الكسور، الفلسفة" value="'+esc(S.query||'')+'"><button class="btn" id="searchBtn">بحث</button></div>';
   var prog=store('vt-progress');
   if(prog&&prog.S&&prog.S.view&&prog.S.view!=='home'&&prog.S.grade){h+='<p><button class="btn" id="continueBtn">▶ أكمل من حيث توقفت</button></p>';}
   var prog=store('vt-progress');
   if(prog&&prog.S&&prog.S.view&&prog.S.view!=='home'&&prog.S.grade){h+='<p><button class="btn" id="continueBtn">▶ أكمل من حيث توقفت</button></p>';}
   var prog=store('vt-progress');
   if(prog&&prog.S&&prog.S.view&&prog.S.view!=='home'&&prog.S.grade){h+='<p><button class="btn" id="continueBtn">▶ أكمل من حيث توقفت</button></p>';}
   var prog=store('vt-progress');
   if(prog&&prog.S&&prog.S.view&&prog.S.view!=='home'&&prog.S.grade){h+='<p><button class="btn" id="continueBtn">▶ أكمل من حيث توقفت</button></p>';}
   var r=recent();
   if(r.length){h+='<h2>آخر ما فتحته</h2><div class="grid">'+r.map(unitCardHTML).join('')+'</div>';}
   ['ابتدائي','إعدادي','ثانوي'].forEach(function(st){
     h+='<h2>المرحلة ال'+st+'ة</h2><div class="grid small">';
     GRADES.filter(function(g){return stageOf(g)===st;}).forEach(function(g){
       h+='<button class="card" data-grade="'+g+'"><span class="ic">'+(g<=6?'🎒':(g<=9?'📘':'🎓'))+'</span><span class="t">'+esc(gradeName(g))+'</span><span class="badge">'+subjectsFor(g,g>=10?'علمي':null).length+' مواد'+(g>=10?' · علمي / أدبي':'')+'</span></button>';
     });
     h+='</div>';
   });
   h+='<div class="note">المحتوى محدّث وفق مناهج 2026 (العام الدراسي 2025-2026 وما أُعلن لـ2026-2027)، وآخر تدقيق للمواد والكتب: 29 كانون الأول 2026، على قوائم كتب منصة المناهج السورية الرسمية. التربية الوطنية محذوفة من المناهج بالقرار 104، والتربية الدينية إسلامية ومسيحية منفصلتان. الشرح والحلول والنماذج الامتحانية هنا مساعدة مبنية على محاور المنهاج السوري ووحدات الكتب الحقيقية حيث تحققنا منها، ومرتبطة برابط الكتاب الرسمي لكل صف ومادة، ولا تنقل نصوص الكتب حرفيًا؛ النص والحلول الرسمية في الكتاب المرتبط. <a class="inlink" href="https://nccd.gov.sy/book" target="_blank" rel="noopener noreferrer">الكتاب المدرسي الرسمي ↗</a> من مصادره الرسمية هو المرجع الأول دائمًا، وروابط الاستزادة أدناه توصلك إليه.</div>';
   h+=linksHTML();
 }
 else if(S.view==='branch'){
   h+=backBtn()+'<h1>'+esc(gradeName(S.grade))+'</h1><p class="lead">اختر الفرع:</p><div class="grid">';
   h+='<button class="card" data-branch="علمي"><span class="ic">🔬</span><span class="t">الفرع العلمي</span><span class="d">رياضيات، فيزياء، كيمياء، أحياء…</span></button>';
   h+='<button class="card" data-branch="أدبي"><span class="ic">📜</span><span class="t">الفرع الأدبي</span><span class="d">عربي، فلسفة، تاريخ، جغرافيا…</span></button></div>';
 }
 else if(S.view==='sem'){
   h+=backBtn()+'<h1>'+esc(gradeName(S.grade))+(S.branch?' — الفرع ال'+esc(S.branch):'')+'</h1><p class="lead">اختر الفصل:</p><div class="grid">';
   h+='<button class="card" data-sem="1"><span class="ic">🍂</span><span class="t">الفصل الأول</span><span class="d">'+subjectsFor(S.grade,S.branch).length+' مواد</span></button>';
   h+='<button class="card" data-sem="2"><span class="ic">🌸</span><span class="t">الفصل الثاني</span><span class="d">'+subjectsFor(S.grade,S.branch).length+' مواد</span></button></div>';
 }
 else if(S.view==='subjects'){
   h+=backBtn()+'<h1>مواد '+esc(gradeName(S.grade))+(S.branch?' — '+esc(S.branch):'')+'</h1><p class="lead">'+(S.sem===1?'الفصل الأول':'الفصل الثاني')+' · اختر المادة:</p><div class="grid">';
   subjectsFor(S.grade,S.branch).forEach(function(sub){
     h+='<button class="card" data-subject="'+sub.key+'"><span class="ic">'+sub.icon+'</span><span class="t">'+esc(sub.name)+'</span><span class="badge">'+unitsFor(S.grade,S.branch,S.sem,sub.key).length+' وحدات</span></button>';
   });
   h+='</div>';
   h+=linksHTML();
 }
 else if(S.view==='units'){
   var c0=ctxOf({grade:S.grade,branch:S.branch,sem:S.sem,subjectKey:S.subjectKey,unitIdx:0});
   h+=backBtn()+'<h1>'+esc(c0.subjectName)+'</h1><p class="lead">'+esc(gradeName(S.grade))+(S.branch?' — '+esc(S.branch):'')+' · '+(S.sem===1?'الفصل الأول':'الفصل الثاني')+' · اختر الوحدة:</p><div class="grid">';
   unitsFor(S.grade,S.branch,S.sem,S.subjectKey).forEach(function(u){
     var o={grade:S.grade,branch:S.branch,sem:S.sem,subjectKey:S.subjectKey,unitIdx:u.idx};
     h+='<button class="card" data-openunit="'+esc(unitKey(o))+'"><span class="fav" data-fav="'+esc(unitKey(o))+'" title="المفضلة">'+(isFav(o)?'⭐':'☆')+'</span><span class="t">'+esc(u.title)+'</span><span class="d">شرح · حل تدريبات · نموذج امتحاني · تدريبات إضافية</span></button>';
   });
   h+='</div>';
   h+=sourceBoxHTML(c0,'units');
   h+=linksHTML();
 }
 else if(S.view==='unit'){
   var c=ctxOf(S);
   h+=backBtn()+'<h1>'+esc(c.unitTitle)+'</h1><p class="lead">'+esc(gradeName(c.grade))+(c.branch?' — '+esc(c.branch):'')+' · '+(c.sem===1?'الفصل الأول':'الفصل الثاني')+' · '+esc(c.subjectName)+'</p>';
   h+='<p><button class="btn alt" id="favToggle">'+(isFav(S)?'⭐ في المفضلة — إزالة':'☆ أضف إلى المفضلة')+'</button></p>';
   h+='<h2>ماذا تريد؟</h2><p><button class="btn" data-section="explain">📚 شرح دروس الوحدة</button> <button class="btn" data-section="drills">✏️ حل تدريبات الوحدة</button></p><div class="grid">';
   SECTIONS.forEach(function(sec){
     h+='<button class="card" data-section="'+sec.key+'"><span class="ic">'+sec.icon+'</span><span class="t">'+esc(sec.name)+'</span><span class="d">'+esc(sec.desc)+'</span></button>';
   });
   h+='</div>';
   h+=sourceBoxHTML(c,'unit');
   h+=linksHTML();
 }
 else if(S.view==='section'){
   var c3=ctxOf(S);
   var sec2=SECTIONS.filter(function(x){return x.key===S.section;})[0];
   h+=backBtn()+'<h1>'+esc(sec2?sec2.name:'')+'</h1>';
   h+='<p><button class="btn alt" id="printBtn">🖨️ طباعة</button><button class="btn alt" id="downloadBtn">⬇️ تنزيل الدرس كنص</button><button class="btn alt" id="favToggle">'+(isFav(S)?'⭐ في المفضلة — إزالة':'☆ أضف إلى المفضلة')+'</button></p>';
   h+='<div class="panel" id="lessonPanel">'+sectionHTML(c3,S.section)+'</div>';
   h+=linksHTML();
 }
 else if(S.view==='favs'){
   var f=favs();
   h+=backBtn()+'<h1>⭐ المفضلة</h1>';
   if(!f.length)h+='<div class="empty">لا وحدات في المفضلة بعد.<br>اضغط ☆ على أي وحدة لتضيفها هنا.</div>';
   else h+='<div class="grid">'+f.map(function(k){return unitCardHTML(parseKey(k));}).join('')+'</div>';
 }
 else if(S.view==='search'){
   var res=doSearch(S.query);
   h+=backBtn()+'<h1>نتائج البحث عن «'+esc(S.query)+'»</h1>';
   h+='<div class="searchbox"><input id="searchInput" type="search" placeholder="ابحث عن مادة أو وحدة أو موضوع…" value="'+esc(S.query||'')+'"><button class="btn" id="searchBtn">بحث</button></div>';
   if(!res.length)h+='<div class="empty">لا نتائج مطابقة. جرّب كلمة أقصر أو اسم مادة، مثال: رياضيات، علوم، تاريخ.</div>';
   else h+='<p class="lead">'+res.length+' نتيجة:</p><div class="grid">'+res.map(unitCardHTML).join('')+'</div>';
 }
 if(S.view!=='home'&&stack.length)h+=backBtn(true);
 app.innerHTML=h;
 saveProgress();
 bind();
}
function plainLesson(){
 var c=ctxOf(S),sec=SECTIONS.filter(function(x){return x.key===S.section;})[0];
 var tmp=document.createElement('div');tmp.innerHTML=sectionHTML(c,S.section);
 var text=(sec?sec.name:'')+'\n'+c.unitTitle+'\n'+gradeName(c.grade)+(c.branch?' — '+c.branch:'')+' · '+(c.sem===1?'الفصل الأول':'الفصل الثاني')+' · '+c.subjectName+'\n\n'+(tmp.textContent||'').replace(/\n{3,}/g,'\n\n');
 return text;
}
function bind(){
 function on(id,fn){var e=document.getElementById(id);if(e)e.addEventListener('click',fn);}
 on('logoBtn',goHome);
 on('continueBtn',function(){var p=store('vt-progress');if(p&&p.S){S=p.S;stack=Array.isArray(p.stack)?p.stack:[];render();window.scrollTo(0,0);}});
 on('continueBtn',function(){var p=store('vt-progress');if(p&&p.S){S=p.S;stack=Array.isArray(p.stack)?p.stack:[];render();window.scrollTo(0,0);}});
 on('continueBtn',function(){var p=store('vt-progress');if(p&&p.S){S=p.S;stack=Array.isArray(p.stack)?p.stack:[];render();window.scrollTo(0,0);}});
 on('continueBtn',function(){var p=store('vt-progress');if(p&&p.S){S=p.S;stack=Array.isArray(p.stack)?p.stack:[];render();window.scrollTo(0,0);}});
 document.querySelectorAll('[data-back]').forEach(function(e){e.addEventListener('click',function(){if(stack.length){suppressPop=true;try{history.back();}catch(err){suppressPop=false;}back();}});});
 on('favBtn',function(){go({view:'favs'});});
 on('darkBtn',function(){settings.dark=!settings.dark;applySettings();render();});
 on('fontPlus',function(){settings.fs=Math.min(26,settings.fs+1);applySettings();});
 on('fontMinus',function(){settings.fs=Math.max(15,settings.fs-1);applySettings();});
 on('favToggle',function(){toggleFav(S);});
 on('printBtn',function(){window.print();});
 on('downloadBtn',function(){
   var blob=new Blob([plainLesson()],{type:'text/plain;charset=utf-8'});
   var a=document.createElement('a');a.href=URL.createObjectURL(blob);
   a.download='الأستاذ-الافتراضي-درس.txt';document.body.appendChild(a);a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);
 });
 function doSearchUI(){var i=document.getElementById('searchInput');var q=i?i.value.trim():'';if(!q){if(i)i.focus();return;}go({view:'search',query:q});}
 on('searchBtn',doSearchUI);
 var si=document.getElementById('searchInput');
 if(si)si.addEventListener('keydown',function(e){if(e.key==='Enter')doSearchUI();});
 document.querySelectorAll('[data-crumb]').forEach(function(e){e.addEventListener('click',function(){crumbGo(e.getAttribute('data-crumb'));});});
 document.querySelectorAll('[data-grade]').forEach(function(e){e.addEventListener('click',function(){
   var g=+e.getAttribute('data-grade');
   if(g>=10)go({view:'branch',grade:g,branch:null,sem:null,subjectKey:null,unitIdx:null,section:null});
   else go({view:'sem',grade:g,branch:null,sem:null,subjectKey:null,unitIdx:null,section:null});
 });});
 document.querySelectorAll('[data-branch]').forEach(function(e){e.addEventListener('click',function(){go({view:'sem',branch:e.getAttribute('data-branch')});});});
 document.querySelectorAll('[data-sem]').forEach(function(e){e.addEventListener('click',function(){go({view:'subjects',sem:+e.getAttribute('data-sem')});});});
 document.querySelectorAll('[data-subject]').forEach(function(e){e.addEventListener('click',function(){go({view:'units',subjectKey:e.getAttribute('data-subject')});});});
 document.querySelectorAll('[data-openunit]').forEach(function(e){e.addEventListener('click',function(ev){
   if(ev.target&&ev.target.getAttribute&&ev.target.getAttribute('data-fav'))return;
   openUnit(parseKey(e.getAttribute('data-openunit')));
 });});
 document.querySelectorAll('[data-fav]').forEach(function(e){e.addEventListener('click',function(ev){ev.stopPropagation();toggleFav(parseKey(e.getAttribute('data-fav')));});});
 document.querySelectorAll('[data-section]').forEach(function(e){e.addEventListener('click',function(){go({view:'section',section:e.getAttribute('data-section'),variant:0});});});
 document.querySelectorAll('[data-regen]').forEach(function(e){e.addEventListener('click',function(){S.variant=(S.variant||0)+1;render();window.scrollTo(0,0);});});
 document.querySelectorAll('[data-sol]').forEach(function(e){e.addEventListener('click',function(){
   var t=document.getElementById(e.getAttribute('data-sol'));
   if(t){var open=t.classList.toggle('open');e.textContent=open?'إخفاء الحل':(S.section==='exam'?'إظهار الحل وسلّم التصحيح':'إظهار الحل');}
 });});
 document.querySelectorAll('[data-mcq]').forEach(function(e){e.addEventListener('click',function(){
   var pick=+e.getAttribute('data-mcq'),fb=document.getElementById('mcqFeedback');
   document.querySelectorAll('[data-mcq]').forEach(function(b){b.classList.remove('right','wrong');});
   if(pick===1){e.classList.add('right');if(fb){fb.className='feedback ok';fb.textContent='✅ إجابة صحيحة، أحسنت! فهم المفاهيم وتطبيقها هو الأساس.';}}
   else{e.classList.add('wrong');var right=document.querySelectorAll('[data-mcq]')[1];if(right)right.classList.add('right');
     if(fb){fb.className='feedback no';fb.textContent='❌ إجابة غير صحيحة. الصحيحة هي ب) فهم المفاهيم الأساسية وتطبيقها.';}}
   var ans=store('vt-answers')||{};ans[[S.grade,S.branch||'',S.sem,S.subjectKey,S.unitIdx,'exam-mcq'].join('|')]=pick===1?'ok':'review';store('vt-answers',ans);
 });});
 document.querySelectorAll('[data-selfcheck]').forEach(function(e){e.addEventListener('click',function(){
   var raw=e.getAttribute('data-selfcheck'),cut=raw.lastIndexOf('|'),key=raw.slice(0,cut),val=raw.slice(cut+1);
   var ans=store('vt-answers')||{};ans[key]=val;store('vt-answers',ans);render();
 });});
}
window.__VT={GRADES:GRADES,subjectsFor:subjectsFor,unitsFor:unitsFor,sectionHTML:sectionHTML,ctxOf:ctxOf,doSearch:doSearch,searchIndex:searchIndex,SECTIONS:SECTIONS,RESOURCE_LINKS:RESOURCE_LINKS,linksHTML:linksHTML,getState:function(){return clone(S);}};
render();
})();
