// Itqan prototype — Stage 1 (Primary 1-3), Level 1, Unit 1 "Hello".
// Every English word and sentence here comes from English for Iraq, First Primary,
// Student's Book Unit 1 (pp. 8-17) and its Transcripts (pp. 80-82), revised ed. 2021.
// Pictures are cropped from the same pages (img/). Arabic meanings of single words come
// from First_Primary_Dictionary.xlsx; Arabic phrase meanings and Arabic instructions are
// written by Claude and listed in ARABIC_TO_CHECK.md for Max to check.

const WORDS = {
  apple:   {l:'a', ar:'تفاحة'},  ant:      {l:'a', ar:'نملة'},
  ball:    {l:'b', ar:'كرة'},    bus:      {l:'b', ar:'حافلة'},
  car:     {l:'c', ar:'سيارة'},  cat:      {l:'c', ar:'قطة'},
  dog:     {l:'d', ar:'كلب'},    duck:     {l:'d', ar:'بطة'},
  egg:     {l:'e', ar:'بيضة'},   elephant: {l:'e', ar:'فيل'},
  flower:  {l:'f', ar:'زهرة'},   fish:     {l:'f', ar:'سمك'}
};
const COLOURS = {
  red:{c:'#e11d2e', ar:'أحمر'}, blue:{c:'#2563eb', ar:'أزرق'}, yellow:{c:'#facc15', ar:'أصفر'},
  orange:{c:'#f97316', ar:'برتقالي'}, green:{c:'#16a34a', ar:'أخضر'}, pink:{c:'#ec4899', ar:'وردي'}
};
// Book lines (SB pp. 8-15, Transcripts tracks 3, 5, 9, 12, 14). ar = Claude's gloss, to check.
const LINES = {
  hello:   {t:'Hello.',            ar:'مرحبًا',         img:'sc_hello'},
  goodbye: {t:'Goodbye.',          ar:'مع السلامة',     img:'sc_goodbye'},
  thanks:  {t:'Thank you.',        ar:'شكرًا',          img:'sc_thanks'},
  name:    {t:"What's your name?", ar:'شنو اسمك؟',      img:'sc_name'},
  nada:    {t:"I'm Nada.",         ar:'أنا ندى',        img:'sc_name'},
  ahmed:   {t:"I'm Ahmed.",        ar:'أنا أحمد',       img:'sc_name'},
  robbie:  {t:"Hello. I'm Robbie.",ar:'مرحبًا، أنا روبي', img:'sc_robbie'},
  rosie:   {t:"I'm Rosie.",        ar:'أنا روزي',       img:'sc_robbie'},
  who:     {t:"Who's this?",       ar:'منو هذا؟',       img:'sc_who'},
  hani:    {t:'Hani.',             ar:'هاني',           img:'sc_who'},
  iman:    {t:'Iman.',             ar:'إيمان',          img:'sc_who'},
  hihani:  {t:'Hello, Hani.',      ar:'مرحبًا يا هاني', img:'sc_who'},
  here:    {t:'Here you are.',     ar:'تفضّل',          img:'sc_here'}
};

// The 8 screens of every lesson (blueprint "Lesson template mapped to app screens").
const SCREENS = [
  {k:'remember', en:'Remember', ar:'تذكّر'},
  {k:'guess',    en:'Look and guess', ar:'شوف وخمّن'},
  {k:'listen',   en:'Look and listen', ar:'اسمع وشوف'},
  {k:'match',    en:'Word cards', ar:'كلمات'},
  {k:'notice',   en:'Notice', ar:'لاحظ'},
  {k:'practise', en:'Practise', ar:'تمرّن'},
  {k:'talk',     en:'Talk or write', ar:'احچي أو اكتب'},
  {k:'check',    en:'Check and win', ar:'تحقّق واربح'}
];

// Six lessons (blueprint unit pattern), filled with Unit 1 book content only.
const LESSONS = [
 { id:1, en:'a b c d e f', ar:'الحروف وكلماتها', kind:'Words', color:['#8b5cf6','#6d28d9'],
   remember:{first:true},
   guess:{img:'apple', q:'هاي الصورة تبدأ بأي حرف؟', opts:['a','b','c'], a:'a', big:true},
   listen:{instr:'Listen and look at the board.', repeat:'Now listen and say them after me.',
     cards:[['a','apple','ant'],['b','ball','bus'],['c','car','cat'],['d','dog','duck'],['e','egg','elephant'],['f','flower','fish']]},
   match:{pairs:['apple','ball','car','dog','egg','fish']},
   notice:{type:'letters', rows:[['a','apple','ant'],['b','ball','bus'],['c','car','cat']],
     ar:'لاحظ: الحرف الملوّن هو أول صوت بالكلمة.'},
   practise:[
     {k:'pic', say:'ant', opts:['ant','apple','bus']},
     {k:'pic', say:'bus', opts:['ball','bus','cat']},
     {k:'first', w:'cat', opts:['a','b','c']},
     {k:'pic', say:'duck', opts:['dog','egg','duck']},
     {k:'miss', w:'elephant', opts:['e','f','d']},
     {k:'first', w:'flower', opts:['f','e','d']},
     {k:'pic', say:'fish', opts:['flower','fish','elephant']},
     {k:'miss', w:'ball', opts:['d','b','c']}
   ],
   talk:{mode:'trace', letters:['a','b','c'], instr:'Trace.'}
 },
 { id:2, en:'Hello. Goodbye.', ar:'التحية والوداع', kind:'Words in a dialogue', color:['#14b8a6','#0f766e'],
   remember:{items:[{k:'pic', say:'apple', opts:['apple','car','dog']},{k:'first', w:'egg', opts:['e','a','f']},{k:'pic', say:'cat', opts:['cat','bus','fish']}]},
   guess:{img:'sc_hello', q:'شنو يكولون بالصورة؟', opts:['Hello.','Goodbye.','Thank you.'], a:'Hello.'},
   listen:{instr:'Listen and look at the picture.', repeat:'Now listen and say the words.',
     dialogs:[
       {img:'sc_hello',   turns:[['Robbie','Hello.'],['Ahmed','Hello.']]},
       {img:'sc_goodbye', turns:[['Robbie','Goodbye.'],['Ahmed','Goodbye.']]},
       {img:'sc_thanks',  turns:[['','Thank you.'],['','Goodbye.']]}
     ]},
   match:{lines:['hello','goodbye','thanks']},
   notice:{type:'lines', rows:[['hello','نكولها من نوصل ونشوف أحد']],
     extra:[['goodbye','نكولها من نطلع ونودّع'],['thanks','نكولها من أحد ينطينا شي']],
     ar:'كل جملة إلها وكت.'},
   practise:[
     {k:'scene', say:'hello', opts:['hello','goodbye']},
     {k:'reply', who:'Robbie', line:'hello', opts:['hello','thanks'], a:'hello'},
     {k:'scene', say:'goodbye', opts:['thanks','goodbye']},
     {k:'reply', who:'Robbie', line:'goodbye', opts:['hello','goodbye'], a:'goodbye'},
     {k:'scene', say:'thanks', opts:['hello','thanks']},
     {k:'reply', who:'', line:'thanks', opts:['goodbye','hello'], a:'goodbye', q:'بالصورة، شنو جا بعد Thank you؟'}
   ],
   talk:{mode:'role', instr:'Listen and say.', turns:[['Robbie','hello','hello'],['Robbie','goodbye','goodbye']]}
 },
 { id:3, en:"What's your name?", ar:'شنو اسمك؟', kind:'Grammar pattern', color:['#f59e0b','#c2410c'],
   remember:{items:[{k:'reply', who:'Robbie', line:'hello', opts:['hello','thanks'], a:'hello'},{k:'pic', say:'elephant', opts:['egg','elephant','ant']},{k:'scene', say:'goodbye', opts:['goodbye','hello']}]},
   guess:{img:'sc_name', q:'روبي شنو ديسأل؟', opts:["What's your name?",'Thank you.','Goodbye.'], a:"What's your name?"},
   listen:{instr:'Listen and look at the picture.', repeat:'Now listen and say the words.',
     dialogs:[
       {img:'sc_name',   turns:[['Robbie',"What's your name?"],['Nada',"I'm Nada."],['Ahmed',"I'm Ahmed."]]},
       {img:'sc_robbie', turns:[['Robbie',"Hello. I'm Robbie."],['Rosie',"I'm Rosie."],['Ahmed',"I'm Ahmed."],['Nada',"I'm Nada."]]},
       {img:'sc_who',    turns:[['Robbie',"Who's this?"],['Ahmed','Hani.'],['Robbie',"Who's this?"],['Nada','Iman.'],['Robbie','Hello, Hani.'],['Hani','Hello.']]}
     ]},
   match:{lines:['name','who','robbie']},
   notice:{type:'pattern', word:"I'm", rows:["I'm Nada.","I'm Ahmed.","I'm Robbie.","I'm Rosie."],
     ar:"I'm = أنا. نحط بعدها الاسم."},
   practise:[
     {k:'order', parts:["I'm",'Nada.'], a:"I'm Nada."},
     {k:'reply', who:'Robbie', line:'name', opts:['ahmed','thanks'], a:'ahmed'},
     {k:'gap', text:'___ Rosie.', opts:["I'm",'Hello.'], a:"I'm", img:'sc_robbie'},
     {k:'order', parts:['Hello.',"I'm",'Robbie.'], a:"Hello. I'm Robbie."},
     {k:'reply', who:'Robbie', line:'who', opts:['hani','goodbye'], a:'hani'},
     {k:'scene', say:'who', opts:['name','who']}
   ],
   talk:{mode:'name', instr:"What's your name?"}
 },
 { id:4, en:'Colours and letters', ar:'الألوان والحروف', kind:'Reading', color:['#ec4899','#be185d'],
   remember:{items:[{k:'order', parts:["I'm",'Ahmed.'], a:"I'm Ahmed."},{k:'first', w:'dog', opts:['d','b','c']},{k:'reply', who:'Robbie', line:'who', opts:['iman','thanks'], a:'iman'}]},
   guess:{colour:true, q:'شنو لون هاي البالونة؟', show:'red', opts:['red','blue','yellow'], a:'red'},
   listen:{instr:'Listen and look at the colours.', repeat:'Now listen and say them after me.',
     colours:['red','blue','yellow','orange','green','pink']},
   match:{colours:['red','blue','yellow','orange','green','pink']},
   notice:{type:'grid', l:'a', grid:['a','c','a','a','a','b','b','c','b','c','c','a'],
     ar:'دوّر على الحرف a واضغط عليه.'},
   practise:[
     {k:'colour', say:'blue', opts:['blue','green','pink']},
     {k:'colour', say:'yellow', opts:['orange','yellow','red']},
     {k:'findl', l:'b', grid:['a','c','a','a','a','b','b','c','b','c','c','a']},
     {k:'colour', say:'green', opts:['green','red','blue']},
     {k:'colour', say:'pink', opts:['yellow','pink','orange']},
     {k:'findl', l:'c', grid:['a','c','a','a','a','b','b','c','b','c','c','a']},
     {k:'colour', say:'orange', opts:['orange','pink','green']}
   ],
   talk:{mode:'trace', letters:['d','e','f'], instr:'Trace.'}
 },
 { id:5, en:'Here you are. Thank you.', ar:'تفضّل. شكرًا', kind:'Speaking', color:['#0ea5e9','#0369a1'],
   remember:{items:[{k:'colour', say:'red', opts:['red','green','blue']},{k:'reply', who:'Robbie', line:'name', opts:['nada','goodbye'], a:'nada'},{k:'scene', say:'thanks', opts:['thanks','hello']}]},
   guess:{img:'sc_here', q:'روبي ينطيها أقلام. هي شتكول؟', opts:['Thank you.','Goodbye.','Hello.'], a:'Thank you.'},
   listen:{instr:'Listen and look at the picture.', repeat:'Now listen and say the words.',
     dialogs:[{img:'sc_here', turns:[['Robbie','Here you are.'],['','Thank you.']]}]},
   match:{lines:['here','thanks','hello','goodbye']},
   notice:{type:'lines', rows:[['here','نكولها من ننطي شي لأحد']], extra:[['thanks','والجواب']], ar:'جملتين يمشن سوية.'},
   practise:[
     {k:'reply', who:'Robbie', line:'here', opts:['thanks','goodbye'], a:'thanks'},
     {k:'reply', who:'Robbie', line:'hello', opts:['hello','here'], a:'hello'},
     {k:'reply', who:'Robbie', line:'name', opts:['ahmed','here'], a:'ahmed'},
     {k:'scene', say:'here', opts:['here','goodbye']},
     {k:'reply', who:'Robbie', line:'goodbye', opts:['goodbye','thanks'], a:'goodbye'},
     {k:'order', parts:['Here','you','are.'], a:'Here you are.'}
   ],
   talk:{mode:'role', instr:'Listen and say.', turns:[['Robbie','hello','hello'],['Robbie','name','ahmed'],['Robbie','here','thanks'],['Robbie','goodbye','goodbye']],
     placeholder:'مشهد عراقي: تحية المعلّم بالصف (من البلوبرنت). [PLACEHOLDER: جملة من الكتاب]'}
 },
 { id:6, en:'Draw and colour a ball.', ar:'المشروع واللعبة', kind:'Make and play', color:['#22c55e','#15803d'],
   remember:{items:[{k:'reply', who:'Robbie', line:'here', opts:['thanks','hello'], a:'thanks'},{k:'colour', say:'pink', opts:['pink','blue','yellow']},{k:'pic', say:'flower', opts:['flower','fish','ball']}]},
   guess:{img:'pr_1', q:'شنو راح نسوي؟', opts:['ball','car','fish'], a:'ball', pics:true},
   listen:{instr:'Draw and colour a ball.', repeat:'Now listen and say the words.',
     steps:[['Draw','pr_1','يرسم'],['Colour','pr_1','يلوّن'],['Cut','pr_2','يقطع'],['Stick','pr_2','يلصق']]},
   match:{steps:['Draw','Colour','Cut','Stick']},
   notice:{type:'steps', ar:'المشروع أربع خطوات بالترتيب.'},
   practise:[{k:'race'}],
   talk:{mode:'ball', instr:'Colour.', say:['red','blue','yellow','green']}
 }
];
