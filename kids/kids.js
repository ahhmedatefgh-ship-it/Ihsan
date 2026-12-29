/* زيد الأطفال — added to the Ihsan app as a layer; index.html only links this file, kids.css and kids-data.js.
   Flow: the app's own opening → its chat screen → a pop-up asks: under 16, or 16 and over?
   Under 16: young Zaid and the four games · 16 and over: the app exactly as it was. */
(() => {
"use strict";
const R = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const U = p => (window.KD_FILES || {})[p] || p;   // the one-file build carries the pictures inside it
const K = "kids/", L = () => R.lang === "en" ? 1 : 0, T = a => a[L()];
const N = n => L() ? String(n) : n.toLocaleString("ar-EG");
const mix = a => { a = [...a]; for (let i = a.length; i > 1;){ const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {qr:sv('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>'), back:sv('<path d="M9 5l7 7-7 7"/>'), on:sv('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'), off:sv('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.500l5 5M22 9.500l-5 5"/>'),
  age:sv('<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5h5l-2-2M21 9h-5l2 2"/>'), yes:sv('<path d="M5 13l4.500 4.500L19 7"/>'), no:sv('<path d="M6 6l12 12M18 6L6 18"/>')};
const GI = {guess:'<path d="M4 4.500h16v12h-8.500L7 20.500v-4H4z"/><path d="M9.800 9a2.200 2.200 0 1 1 3 2c-.6.300-.8.700-.8 1.200M12 14.200v.01"/>', find:'<path d="M3.500 8V3.500H8M16 3.500h4.500V8M20.500 16v4.500H16M8 20.500H3.500V16"/><circle cx="11" cy="11" r="3.800"/><path d="M14 14l3 3"/>',
  build:'<path d="M3.500 8h4.300a2.400 2.400 0 1 1 4.700 0h4.500v4.300a2.400 2.400 0 1 1 0 4.700v4H3.500v-4.300a2.400 2.400 0 1 0 0-4.700z"/>', color:'<path d="M12 3a9 9 0 1 0 0 18c1.400 0 2.100-.9 2.100-2 0-1.300-1-1.700-1-2.800 0-1 .8-1.700 1.900-1.700h2a4 4 0 0 0 4-4C21 6 17 3 12 3z"/><path d="M7.500 12v.01M9 7.700v.01M13.500 6.800v.01M17 9.500v.01" stroke-width="3"/>'};
const star = (o, i) => `<svg class="star${o ? " o" : ""}" ${i != null ? `style="--i:${i}"` : ""} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3 6.700 7.300.800-5.400 4.900 1.500 7.200L12 17.700l-6.400 3.700 1.500-7.200L1.700 9.300 9 8.500z"/></svg>`;

// eight-pointed medallion; the advanced level draws it richer (16 points and an inner star)
const pts = (n, R, q, c = 50) => [...Array(n * 2)].map((_, i) => { const a = Math.PI * i / n, d = i % 2 ? q : R; return (c + d * Math.sin(a)).toFixed(1) + "," + (c - d * Math.cos(a)).toFixed(1); }).join(" ");
const medal = h => `<svg class="md" viewBox="0 0 100 100" aria-hidden="true"><polygon class="a" points="${h ? pts(16, 49, 41) : pts(8, 49, 37.500)}"/><polygon class="b" points="${h ? pts(8, 41, 34) : pts(8, 42, 32.500)}"/>${h ? `<polygon class="c" points="${pts(8, 36, 27.500)}"/>` : ""}</svg>`;

/* ---------- pieces: real photos from the app; names and facts follow its own texts ---------- */
const P = {
lamp:{qr:"5-G",im:"ff414bd681.png",root:1,bg:"radial-gradient(#F4FAF8,#CFE5DF)",g:"light",n:["مشكاة","Mosque lamp"],e:["أنا من زجاج، وأتعلّق عاليًا في المسجد. عندما أضيء يفرح المكان. من أنا؟","I am made of glass and hang high in the mosque. When I shine, everyone is happy. Who am I?"],h:["كتابتي المذهّبة تضيء حين يمرّ النور من داخلي. من أنا؟","My gilded writing glows when light passes through me. Who am I?"],tip:["فكّر في شيء يعطينا النور.","Think of something that gives us light."],f:["هذه مشكاة من الزجاج، كانت تضيء المسجد في مصر.","This is a glass lamp that lit a mosque in Egypt."],we:["هذه مزهرية للورد!","This is a flower vase!"],wh:["هذه مشكاة منحوتة من الخشب!","This is a lamp carved from wood!"]},
candle:{qr:"115-M",im:"p-115m",bg:"#e2e2e2",g:"light",n:["شمعدان","Candlestick"],e:["أحمل شمعة فوق رأسي، وقاعدتي واسعة مثل الجرس. من أنا؟","I carry a candle on my head and my base is wide like a bell. Who am I?"],h:["أنا مملوكي، عليّ تكفيت بالفضة وطيور محلّقة بين سعف النخيل. من أنا؟","I am Mamluk, inlaid with silver, with birds flying among palmettes. Who am I?"],tip:["أين تضع الشمعة؟","Where would you put a candle?"],f:["هذا شمعدان مملوكي مزيّن بالفضة، من مصر أو سوريا.","This is a Mamluk candlestick with silver, from Egypt or Syria."],we:["هذه قبعة كبيرة!","This is a big hat!"],wh:["هذا شمعدان من المغرب مصنوع من الرخام!","This is a marble candlestick from Morocco!"]},
finial:{qr:"307-M",im:"p-307m",bg:"#373737",g:"light",n:["حلية بهلال","Crescent finial"],e:["أقف عاليًا جدًا، وفوق رأسي هلال. من أنا؟","I stand very high with a crescent on my head. Who am I?"],h:["أنا برعم من البرونز يعلوه هلال، ومكاني أعلى منبر أو مئذنة. من أنا؟","I am a bronze bud topped by a crescent, placed on a minbar or minaret. Who am I?"],tip:["ابحث عن الهلال.","Look for the crescent."],f:["هذه حلية من البرونز، كانت توضع أعلى منبر أو مئذنة.","This bronze finial sat on top of a minbar or minaret."],we:["هذا كوب للعصير!","This is a juice cup!"],wh:["هذه حلية من الزجاج كانت توضع على الأرض!","This is a glass ornament that sat on the floor!"]},
rug:{qr:"6-R",im:"p-6r",bg:"#9b745e",g:"cloth",n:["سجادة صلاة","Prayer rug"],e:["أنا ناعمة وملوّنة، ويصلّي الناس فوقي. من أنا؟","I am soft and colourful, and people pray on me. Who am I?"],h:["في وسطي محراب قائم على أعمدة، وداخله زهور. من أنا؟","In my centre a mihrab rests on columns, with flowers inside. Who am I?"],tip:["فكّر في شيء نفرشه على الأرض.","Think of something we spread on the floor."],f:["هذه سجادة صلاة من تركيا، وفي وسطها رسم محراب.","This prayer rug is from Turkey, with a mihrab in its centre."],we:["هذا باب بيت كبير!","This is the door of a big house!"],wh:["هذه سجادة من المغرب مرسوم عليها طيور!","This rug is from Morocco and shows birds!"]},
saff:{qr:"34-R",im:"p-34r",bg:"#7c4a3d",g:"cloth",n:["سجادة صفّ","Saff carpet"],e:["أنا سجادة طويلة يصلّي عليها أناس كثيرون جنبًا إلى جنب. من أنا؟","I am a long carpet where many people pray side by side. Who am I?"],h:["في كل صف من صفوفي ستة عقود، وبينها أعمدة. من أنا؟","Each of my rows has six arches with columns between them. Who am I?"],tip:["عُدّ الأقواس المتجاورة.","Count the arches next to each other."],f:["هذه سجادة صفّ من تركيا، في كل صف منها ستة عقود.","This saff carpet is from Turkey, with six arches in each row."],we:["هذه نافذة قصر!","This is a palace window!"],wh:["هذه سجادة لشخص واحد فقط!","This carpet is for one person only!"]},
door:{qr:"135-W",im:"p-135w",bg:"#2c1712",g:"wood",n:["باب خشبي","Wooden door"],e:["تفتحني وتغلقني، وعليّ نجوم صغيرة كثيرة. من أنا؟","You open me and close me, and I am covered in tiny stars. Who am I?"],h:["قطع صغيرة من العاج والخشب تتعاشق فيّ لتصنع نجومًا سداسية. من أنا؟","Small pieces of ivory and wood lock together in me to make six-pointed stars. Who am I?"],tip:["ماذا تفتح عندما تدخل البيت؟","What do you open when you enter a house?"],f:["هذا باب من مصر، نجومه من قطع صغيرة من العاج والخشب.","This door is from Egypt; its stars are small pieces of ivory and wood."],we:["هذه سجادة طائرة!","This is a flying carpet!"],wh:["هذا باب من الهند مصنوع من الجص!","This door is from India and made of stucco!"]},
rahle:{qr:"147-W",im:"p-147w",bg:"#858685",g:"wood",n:["رحل المصحف","Qur'an stand"],e:["أفتح ذراعيّ وأحمل المصحف عند القراءة. من أنا؟","I open my arms and hold the Qur'an for reading. Who am I?"],h:["أنا لوحان متقاطعان بمفصل في الوسط. من أنا؟","I am two crossed panels hinged in the middle. Who am I?"],tip:["أين نضع المصحف عندما نقرأ؟","Where do we rest the Qur'an when we read?"],f:["هذا رحل من الخشب، يحمل المصحف أثناء القراءة.","This wooden stand holds the Qur'an during reading."],we:["هذا كرسي صغير للقطة!","This is a little chair for a cat!"],wh:["هذا رحل من الرخام لا يُفتح!","This stand is marble and does not open!"]},
mash:{qr:"51-W",im:"p-51w",bg:"#f7f5f2",g:"wood",n:["لوح مشربية","Mashrabiya panel"],e:["أنا من خشب، وفيّ مربعات وثقوب صغيرة كثيرة. من أنا؟","I am wood, with squares and many little holes. Who am I?"],h:["في وسطي مربعات تبدو كأنها تدور، فوق شبكة من الخشب المخروط. من أنا؟","My centre has pinwheel squares over a turned-wood lattice. Who am I?"],tip:["ابحث عن المربعات المتداخلة.","Look for the interlocking squares."],f:["هذا لوح مشربية من الخشب المخروط، وهو من المغرب على الأرجح.","This turned-wood mashrabiya panel is probably from Morocco."],we:["هذه لوحة شطرنج!","This is a chessboard!"],wh:["هذا لوح من المعدن المصبوب!","This panel is cast metal!"]},
kilga:{qr:"11-S",im:"p-11s",bg:"#110f0d",g:"stone",n:["حامل جرّة ماء","Water-jar stand"],e:["كنت أحمل جرّة، وينزل منها الماء إلى حوضي. من أنا؟","I carried a jar, and its water dripped into my basin. Who am I?"],h:["عليّ رأسا قطّ، وكان الماء يرشح من الجرّة إلى حوضي. من أنا؟","I have two cat heads, and water filtered from the jar into my trough. Who am I?"],tip:["ابحث عن الحوض الصغير في الأمام.","Look for the small basin in front."],f:["اسمه كلجة، وهو حامل لجرّة الماء من مصر، وعليه رأسا قطّ.","It is called a kilga, a water-jar stand from Egypt with two cat heads."],we:["هذه سيارة قديمة!","This is an old car!"],wh:["هذه قطعة كانت تحمل الشموع في إيران!","This held candles in Iran!"]},
fount:{qr:"25-S",im:"p-25s",bg:"#13110f",g:"stone",n:["نافورة","Fountain"],e:["أنا من رخام، والماء يخرج من وسطي. من أنا؟","I am marble, and water comes out of my middle. Who am I?"],h:["في وسطي حوض له اثنا عشر فصًّا، وثقب يمدّه بالماء. من أنا؟","My centre is a twelve-lobed bowl with a hole that feeds it water. Who am I?"],tip:["من أين يخرج الماء؟","Where would the water come out?"],f:["هذه نافورة من الرخام، وحوضها له اثنا عشر فصًّا.","This is a marble fountain; its bowl has twelve lobes."],we:["هذه كعكة بالكريمة!","This is a cream cake!"],wh:["هذه نافورة من الخشب لحوضها أربعة فصوص!","This is a wooden fountain with four lobes!"]},
cap:{qr:"80-S",im:"p-80s",bg:"#000",g:"stone",n:["تاج عمود","Column capital"],e:["أجلس فوق العمود مثل التاج. من أنا؟","I sit on top of a column like a crown. Who am I?"],h:["أنا من رخام المغرب، وتلتفّ الكتابة فيّ مع الزخارف النباتية. من أنا؟","I am Maghribi marble, and writing winds through my carved plants. Who am I?"],tip:["ماذا يلبس الملك على رأسه؟","What does a king wear on his head?"],f:["هذا تاج عمود من الرخام، من المغرب.","This is a marble column capital from the Maghrib."],we:["هذا سنّ ديناصور!","This is a dinosaur tooth!"],wh:["هذا تاج عمود من الزجاج الملوّن!","This capital is coloured glass!"]},
iznik:{qr:"60-C",im:"4931d88c70.webp",root:1,bg:"#8d8f8c",g:"tile",n:["بلاطة الكعبة","Ka'ba tile"],e:["أنا بلاطة ملوّنة، وفي وسطي رسم الكعبة. من أنا؟","I am a colourful tile with the Ka'ba drawn in my centre. Who am I?"],h:["أنا من إزنيق في تركيا، وحول الكعبة فيّ رسوم المقامات. من أنا؟","I am from Iznik in Turkey, with the maqams drawn around the Ka'ba. Who am I?"],tip:["ابحث عن رسم الكعبة في الوسط.","Look for the Ka'ba in the centre."],f:["هذه بلاطة من إزنيق في تركيا، وفي وسطها رسم الكعبة.","This tile is from Iznik in Turkey, with the Ka'ba in its centre."],we:["هذه سجادة ناعمة!","This is a soft carpet!"],wh:["هذه بلاطة من المغرب!","This tile is from Morocco!"]},
arch:{qr:"559-C",im:"p-559c",bg:"#000",g:"tile",n:["قوس من البلاط","Tiled arch"],e:["أنا قوس أزرق مليء بالورود، ومكاني فوق الباب. من أنا؟","I am a blue arch full of flowers, placed above a doorway. Who am I?"],h:["ستّ بلاطات تصنعني قوسًا واحدًا بالأبيض والأزرق والفيروزي. من أنا؟","Six tile panels make me one arch in white, cobalt and turquoise. Who am I?"],tip:["ابحث عن اللون الأزرق.","Look for the colour blue."],f:["هذه ستّ بلاطات من الهند، تصنع معًا قوسًا واحدًا.","These six tile panels from India make one arch together."],we:["هذا جسر فوق البحر!","This is a bridge over the sea!"],wh:["هذا قوس من الخشب من مصر!","This is a wooden arch from Egypt!"]},
star:{qr:"58-C",im:"p-58c",bg:"#e1dfde",g:"tile",n:["بلاطة نجمية","Star tile"],e:["أنا نجمة، لكنني لست في السماء! أزيّن الجدار. من أنا؟","I am a star, but not in the sky! I decorate a wall. Who am I?"],h:["أنا من قاشان في إيران، وألواني بريق معدني وفيروزي. من أنا؟","I am from Kashan in Iran, in lustre and turquoise. Who am I?"],tip:["ابحث عن شكل النجمة.","Look for the star shape."],f:["هذه بلاطة على شكل نجمة، من مدينة قاشان في إيران.","This star-shaped tile is from Kashan in Iran."],we:["هذه قطعة بسكويت!","This is a biscuit!"],wh:["هذه بلاطة من الهند شكلها دائرة!","This is a round tile from India!"]}};
const OB = {lamp:"o-5g", candle:"o-115m", finial:"o-307m", rahle:"o-147w", kilga:"o-11s", fount:"o-25s", cap:"o-80s", arch:"o-559c", star:"o-58c", rug:"o-6r", saff:"o-34r", door:"o-135w", mash:"o-51w"}, HANG = ["rug","saff","mash","iznik","star","arch","fount"], cut = id => U(OB[id] ? K + OB[id] + ".webp" : P[id].im);
const ids = Object.keys(P), src = p => U(p.root ? p.im : K + p.im + ".webp");

const G = [["guess",["خمّن القطعة","Guess the piece"],["اسمع وصفي واختر من ثلاث قطع","Hear my clue and pick from three"],"p-58c"],
["find",["اكتشف القطعة","Discover the piece"],["أزل التراب بيدك عن قطعة غامضة","Brush the sand off a mystery piece"],"p-307m"],
["build",["ركّب القطعة","Build the piece"],["أعد أجزاء القطعة إلى مكانها","Put the parts back in place"],"p-51w"],
["color",["لوّن القطعة","Colour the piece"],["أعط القطعة ألوانًا جديدة","Give the piece new colours"],"p-iz"]];
const S = {
visit:["كيف تزورنا اليوم؟","How are you visiting today?"], visitP:["لأختار لك ما يناسبك.","So I can choose what suits you."], school:["رحلة مدرسية","School trip"], normal:["زيارة عادية","Regular visit"], team:[["الفريق الذهبي","Gold team"],["الفريق الأخضر","Green team"]], turnOf:["دور ","Turn: "], begin:["ابدأ اللعب","Start"], beginS:["ابدأ","Start"],
hello:["كم عمرك؟","How old are you?"], helloP:["اختر لأكون المرشد المناسب لك.","Choose, so I can be the right guide for you."], kid:["أقل من ١٦ سنة","Under 16"], adult:["١٦ سنة أو أكثر","16 or older"], lv:["المستوى","Level"], easy:["سهل","Easy"], hard:["متقدّم","Advanced"],
name:["زيد المستكشف","Explorer Zaid"], games:["الألعاب","Games"], talk:["المحادثة","Chat"], turn:["استعد، المغامرة ستبدأ الآن!","Get ready, the adventure starts now!"], role:["صديقك في معرض الإحسان","Your friend at the Ihsan exhibition"], pick:["هيّا نلعب!","Let's play!"],
back:["كل الألعاب","All games"], snd:["الصوت","Sound"], chg:["تبديل الشخصية","Switch character"], round:["جولة","Round"], show:["أرني القطع الثلاث","Show me the three pieces"],
dig:["وجدنا قطعة غامضة! أزل عنها التراب بيدك لتعرفها.","We found a mystery piece! Brush off the sand with your hand."], digN:["قطعة أخرى","Another piece"], tg:[["عمرها","Age"],["من أين؟","From"],["سرّها","Secret"]], miss:["ليست هذه. ","Not this one. "], help:["دعني أساعدك. ","Let me help. "], good:["أحسنت! ","Well done! "], nxt:["الجولة التالية","Next round"], res:["اعرف نجومك","See your stars"],
drag:["اسحب كل جزء إلى مكانه الصحيح.","Drag each part to its place."], near:["ليس هنا، جرّب مكانًا آخر.","Not here, try another place."], prs:[["رائع جدًا!","Great!"],["ممتاز!","Excellent!"],["هكذا تمامًا!","Just like that!"]], done:["اكتملت القطعة!","The piece is complete!"],
paint:["اختر لونًا، ثم المس أي جزء من القطعة.","Pick a colour, then touch any part of the piece."], lovely:["ألوان جميلة! اضغط على انتهيت.","Beautiful colours! Press Done."], orig:["الأصل","Original"], undo:["تراجع","Undo"], fin:["انتهيت","Done"],
w1:["أحسنت!","Well done!"], w2:["عمل رائع جدًا!","Wonderful work!"], again:["العب مرة أخرى","Play again"], other:["لعبة أخرى","Another game"],
tot:["مجموع نجومك","Your stars"], eB:["ركّبت القطعة كاملة.","You put the whole piece together."], eC:["هكذا تبدو القطعة بألوانك أنت.","This is the piece in your own colours."],};
const got = n => L() ? `You collected ${n} star${n > 1 ? "s" : ""}.` : n === 1 ? "جمعت نجمة واحدة." : n === 2 ? "جمعت نجمتين." : `جمعت ${N(n)} نجوم.`;

// what Zaid says over a game before it starts for the first time
const HOW = {guess:["اسمع وصفي، ثم اختر القطعة الصحيحة.","Listen to my clue, then pick the right piece."], find:["أزل التراب بيدك لتعرف القطعة وقصتها.","Brush off the sand with your hand to find the piece and its story."],
build:["اسحب كل جزء إلى مكانه حتى تكتمل القطعة.","Drag each part to its place until the piece is complete."], color:["اختر لونًا، ثم المس القطعة لتلوّنها.","Pick a colour, then touch the piece to paint it."]};

/* ---------- sound: Zaid's voice only, no effects (Atef) ---------- */
let mute = false; const no_ = () => {}, fx = {tap:no_, ok:no_, no:no_, win:no_, snap:no_};

const el = document.createElement("section"); el.className = "kd glass dark"; el.hidden = true; el.setAttribute("aria-label", "زيد الأطفال"); document.body.appendChild(el);
/* ---------- the voice: one audio element, unlocked by the first tap (iPhone) ----------
   Game lines are short files (KD_VOICE) in Zaid's own natural voice; in the chat the app plays its own clips as they are.
   The higher child's voice was taken out of the demo (Atef, 29 Dec). */
const vo = new Audio(); vo.preload = "auto"; let queue = [], spoke = null;
const VO = window.KD_VOICE || {}, vkeys = Object.keys(VO).sort((a, b) => b.length - a.length);
const talking = on => el.classList.toggle("sp", on);
const hush = () => { spoke = null; queue = []; vo.onended = null; vo.pause(); talking(false); if (window.speechSynthesis) speechSynthesis.cancel(); };
const next = () => { const f = queue.shift(); if (!f){ talking(false); const c = spoke; spoke = null; c && c(); return; } quiet(); vo.src = U(K + "voice/" + f + ".mp3"); vo.muted = mute; vo.onended = next; const p = vo.play(); talking(true); p && p.catch(() => talking(false)); };
let chain = false; function speak(t){ if (chain && !L() && !vo.paused && !vo.ended) queue = []; else hush(); const go_ = chain; chain = false; t = (t || "").trim(); if (!t) return;
  if (L()){ const y = window.speechSynthesis, v = y && y.getVoices().find(v => /^en/i.test(v.lang)); if (!v || mute) return; const u = new SpeechSynthesisUtterance(t); u.voice = v; y.speak(u); return; }
  while (t){ const k = vkeys.find(k => t.startsWith(k)); if (!k) break; queue.push(VO[k]); t = t.slice(k.length).trim(); } if (go_ && !vo.paused && !vo.ended) return; next(); }
const SIL = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";
const unlock = () => { vo.src = SIL; const p = vo.play(); p && p.catch(() => {}); };
const nv = $("#nvideo");
const appMute = () => { const b = $('[data-a="mute"]'); return !!b && b.getAttribute("aria-pressed") === "true"; }, kidsOn = () => R.classList.contains("kids");
// only one of them speaks at a time: a clip in the chat ends a game line
nv.addEventListener("playing", () => { if (kidsOn() && !vo.paused) hush(); });

/* ---------- the panel: stands exactly where the chat stands; on phones a game fills the screen ---------- */
document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="kdArch" clipPathUnits="objectBoundingBox"><path d="M.5 0C.55 .055 .64 .075 .75 .11C.9 .155 1 .2 1 .33V.95Q1 1 .93 1H.07Q0 1 0 .95V.33C0 .2 .1 .155 .25 .11C.36 .075 .45 .055 .5 0Z"/></clipPath></svg>');
const av = $("#avatar"), yz = new Image(); yz.src = U("zaid-young.webp"); yz.alt = ""; yz.className = "kd-y"; yz.draggable = false; av.append(yz);
const wide = matchMedia("(min-width:900px) and (orientation:landscape), (min-width:1101px), (orientation:landscape) and (max-height:540px)");
const hard = false; let stars = {}, total = 0, screen_ = "", timers = [], turn = 0, redraw = null;
let stream = null, raf = 0, hold = false, demo = null, gate = Promise.resolve(), open_ = () => {}, again_ = null;
const camOff = () => { cancelAnimationFrame(raf); if (stream){ stream.getTracks().forEach(t => t.stop()); stream = null; } };
const later = (f, ms) => { const t = turn; timers.push(setTimeout(() => t === turn && f(), ms)); };
const clear = keepVo => { timers.forEach(clearTimeout); timers = []; turn++; redraw = null; again_ = null; hold = false; el.classList.remove("kd-fog"); camOff(); if (!keepVo) hush(); };
const big = () => hard;
const top_ = () => { let y = 0; for (let n = $(".talk"); n; n = n.offsetParent) y += n.offsetTop; return y; };
const mid = () => ["guess", "find", "end"].includes(screen_);
const panelTop = () => mid() ? Math.round(innerHeight - 12 - (screen_ === "find" ? Math.min(560, innerHeight * .67) : Math.min(470, innerHeight * .64))) : top_();
function fit(){ if (wide.matches || !mid()) return {k:1, y:0}; const y = panelTop(), ab = av.getBoundingClientRect(), hd = $(".top").getBoundingClientRect().bottom, h = Math.min(ab.height, ab.width * 1430 / 1350); return {k:Math.max(.36, Math.min(1.12, (y - hd - 6) / (h * .95))), y:Math.round(y + 3 - ab.bottom)}; }
function bust(){ const ab = av.getBoundingClientRect(), h = Math.min(ab.height, ab.width * 1430 / 1350), y = $(".talk").getBoundingClientRect().top, t = 8 + (window.visualViewport ? visualViewport.offsetTop : 0), room = Math.max(60, y - t), cut = .48, k = Math.min(1.12, room / (h * (.97 - cut)));
  av.style.setProperty("--ks", k.toFixed(3)); av.style.setProperty("--kc", (cut * h / ab.height * 100).toFixed(1) + "%"); av.style.setProperty("--ky", Math.round(y + cut * h * k + 2 - ab.bottom) + "px"); }
let kbR = 0, kbS = ""; new MutationObserver(() => { const n = ["kbfix", "kb", "kbsink"].filter(c => R.classList.contains(c)).join(); if (n === kbS) return; kbS = n; if (!kidsOn()) return;
  const t0 = performance.now(); cancelAnimationFrame(kbR); yz.style.transition = "none"; const f = t => { place(); if (t - t0 < 800) kbR = requestAnimationFrame(f); else yz.style.transition = ""; }; kbR = requestAnimationFrame(f); }).observe(R, {attributes:true, attributeFilter:["class"]});
function place(){
  R.classList.toggle("kd-wide", wide.matches); const t = $(".talk"), ph = !wide.matches, full = ph && !mid() && screen_ !== "menu" && screen_ !== "chat", tr = t.getBoundingClientRect();
  if (kidsOn() && R.classList.contains("kb")) bust(); else if (kidsOn() && !full){ av.style.setProperty("--kc", "-30%"); const f = fit(); av.style.setProperty("--ks", f.k.toFixed(3)); av.style.setProperty("--ky", f.y + "px"); }
  if (screen_ === "chat"){ const b = $("#cartBtn"); gm.style.cssText = ph ? `left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px!important;height:${b.offsetHeight}px` : ""; }
  if (ph){ const b = tr; tabs.style.cssText = `left:${b.left + 10}px;top:${b.top + 10}px;width:${b.width - 20}px`; }
  if (el.hidden) return;
  let x = 0; for (let n = t; n; n = n.offsetParent) x += n.offsetLeft; const y = ph ? panelTop() : top_();
  el.classList.toggle("kd-phn", ph); el.classList.toggle("full", full); el.classList.toggle("mid", ph && mid()); const st = el.style, c = $("[data-composer]");
  if (full){ st.left = st.top = "0px"; st.width = innerWidth + "px"; st.height = innerHeight + "px"; return; }
  const cp = [...el.children].some(e => e.matches(".kd-cap")); el.classList.toggle("kd-cp", cp);
  const inner = cp ? t.offsetHeight : ph && mid() ? innerHeight - 12 - y : !ph && screen_ === "menu" && c ? c.getBoundingClientRect().top - tr.top - 6 : ph && screen_ === "menu" && c ? Math.max(t.offsetHeight, c.getBoundingClientRect().bottom - tr.top + 3) : t.offsetHeight;
  st.left = x + "px"; st.top = y + "px"; st.width = t.offsetWidth + "px"; st.height = inner + "px";
}
let rz; const replace_ = () => { place(); clearTimeout(rz); rz = setTimeout(() => { redraw && redraw(); again_ && again_(); }, 120); };
addEventListener("resize", replace_); addEventListener("load", place); if (window.ResizeObserver) new ResizeObserver(place).observe($(".talk"));

const tbs = document.createElement("button"), tba = document.createElement("button"); tbs.className = tba.className = "tb glass kd-tb"; tba.classList.add("age"); $(".top .tools").append(tbs, tba);
const setMute = v => { mute = v; vo.muted = v; if (v && window.speechSynthesis) speechSynthesis.cancel(); $$('[data-k="snd"]').forEach(b => { b.innerHTML = v ? I.off : I.on; b.setAttribute("aria-pressed", !v); }); };
tbs.dataset.k = "snd"; tbs.onclick = () => { if (screen_ === "chat") $('[data-a="mute"]').click(); else setMute(!mute); fx.tap(); }; let hintT = 0, hintK = ""; const ageT = () => { const k = kidsOn() ? "k" : "a"; tba.setAttribute("aria-label", T(S.chg)); tba.removeAttribute("title"); $$("b", tba).forEach(m => m.classList.toggle("me", m.dataset.f === k)); };
tba.innerHTML = `<b data-f="a"><img src="${U("zaid-face.webp")}" alt=""></b><b data-f="k"><img src="${U("zaid-young-face.webp")}" alt=""></b>`; ageT();
// twice, never all the time (Atef: no constant motion): when a Zaid arrives, and once more half a minute later
const hint = n => { clearTimeout(hintT); hintT = setTimeout(() => { if (!pop.hidden || R.classList.contains("kd-turn") || R.classList.contains("kd-back") || R.classList.contains("kd-hold") || R.classList.contains("kd-game")) return hint(n); tba.classList.add("say"); hintT = setTimeout(() => { tba.classList.remove("say"); if (n < 2) hintT = setTimeout(() => hint(2), 30000); }, 5000); }, 1200); };
new MutationObserver(() => { const k = R.classList.contains("kd-turn") || R.classList.contains("kd-back") ? hintK : R.classList.contains("kd-home") && kidsOn() ? "k" : R.classList.contains("kd-adult") && !kidsOn() ? "a" : kidsOn() ? hintK : ""; if (k === hintK) return; hintK = k; ageT(); tba.classList.remove("say"); clearTimeout(hintT); if (k) hint(1); }).observe(R, {attributes:true, attributeFilter:["class"]});
// the app puts its sound buttons under the collections button: tell it when that button comes back after the kids' screens
if (window.ResizeObserver){ let w0 = 1; new ResizeObserver(() => { const w = $("#cartBtn").offsetWidth; if (w && !w0) requestAnimationFrame(() => dispatchEvent(new Event("resize"))); w0 = w; }).observe($("#cartBtn")); } tba.onclick = () => { fx.tap(); clearTimeout(hintT); tba.classList.remove("say"); ask(); };
// One panel: opening a game stretches the chat's own panel to the game's size, leaving it shrinks the same panel back (Atef).
// The panel's top edge moves with "translate" and its other edges with "clip-path", on one clock, so nothing is laid out twice.
let from = null, bub = null, soft = false, last = "", stT = 0; const EXP = 750, EASE = "cubic-bezier(.45,.05,.15,1)";
const box_ = e => { const b = e.getBoundingClientRect(); return {l:b.left, t:b.top, w:b.width, h:b.height}; };
const small = (g, h, rad) => ({translate:`${h.l - g.l}px ${h.t - g.t}px`, clipPath:`inset(0px ${Math.max(0, g.w - h.w)}px ${Math.max(0, g.h - h.h)}px 0px round 22px)`}), whole = rad => ({translate:"0px 0px", clipPath:`inset(0px 0px 0px 0px round ${rad}px)`});
const fade = (es, a, b, d, w = 0) => es.forEach(e => e.animate([{opacity:a}, {opacity:b}], {duration:d, delay:w, easing:"ease", fill:"both"}).onfinish = v => { if (b) v.target.cancel(); });
const skin = (e, a, b, of = $(".talk")) => { const k = document.createElement("i"), c = getComputedStyle(of); k.className = "kd-skin"; k.style.background = c.background; e.prepend(k); k.animate([{opacity:a}, {opacity:b}], {duration:EXP, easing:EASE, fill:"both"}).onfinish = () => { if (!b) k.remove(); }; };
const comp = () => $("[data-composer]"), still = () => matchMedia("(prefers-reduced-motion:reduce)").matches, parts = () => [...el.children].filter(e => !e.matches(".kd-ft,.kd-skin"));   // (the buttons under a piece come in by themselves)
const leave_ = g => { g.classList.add("kd-tp"); document.body.append(g); fade([g], 1, 0, 300); setTimeout(() => g.remove(), 320); };
// things that arrive one after another
const arrive = (es, d = 0, step = 70) => still() || es.forEach((e, i) => e.animate([{opacity:0, translate:"0 16px", scale:.9}, {opacity:1, translate:"0 0", scale:1}], {duration:460, delay:d + i * step, easing:"cubic-bezier(.2,.9,.25,1.12)", fill:"backwards"}));
const keep = () => { from = null; if (el.hidden || !el.childNodes.length || matchMedia("(prefers-reduced-motion:reduce)").matches) return; const b = el.getBoundingClientRect(), g = el.cloneNode(true); g.classList.add("kd-gh"); g.classList.remove("kd-clear"); if (bub && !bub.open) g.classList.remove("home"); g.setAttribute("aria-hidden", "true"); g.inert = true; const sc = $$("canvas", el); $$("canvas", g).forEach((c, i) => { try{ c.getContext("2d").drawImage(sc[i], 0, 0); }catch(e){} }); from = {b, g, home:el.classList.contains("home"), full:el.classList.contains("full")}; };
const flow = () => { const f = from, u = bub, s = soft; from = bub = null; soft = false; if (el.hidden) return; $$(".kd-gh").forEach(x => x.remove()); el.getAnimations().forEach(a => a.cancel());
  el.classList.remove("kd-clear");
  // a full-screen (or simply taller) game ends: its own panel shrinks to the panel of the stars, and only then the two are exchanged
  if (s && !u && f && !still() && (f.full && !el.classList.contains("full") || f.b.height - el.offsetHeight > 6)){ const g = {l:f.b.left, t:f.b.top, w:f.b.width, h:f.b.height}, h = box_(el), o = {duration:EXP, easing:EASE, fill:"both"}, G = f.g; document.body.append(G); G.classList.add("solid"); fade([...G.children], 1, 0, 340); skin(G, 1, 0, G); skin(G, 1, 1, el); G.classList.add("kd-clear"); G.animate([whole(f.full ? 0 : 22), small(g, h)], o);
    el.classList.add("kd-clear"); fade(parts(), 0, 1, 420, 240); el.animate([{translate:`${g.l - h.l}px ${g.t - h.t}px`}, {translate:"0px 0px"}], o).onfinish = v => { el.classList.remove("kd-clear"); G.remove(); v.target.cancel(); }; return; }
  // from one screen straight to another: the old one melts into the new one (a title bar that both have stays still)
  if (s && !u && !still()){ const bar = f && $(".kd-top", f.g), same = bar && $(".kd-top", el); fade(parts().filter(e => !same || !e.matches(".kd-top")), 0, 1, 420, 80); if (same) bar.style.visibility = "hidden"; if (f) leave_(f.g); }
  if (!f) return;
  if (u){ const g = u.open ? box_(el) : {l:f.b.left, t:f.b.top, w:f.b.width, h:f.b.height}, h = u.open ? box_($(".talk")) : box_($(".talk")), kids_ = parts(), o = {duration:EXP, easing:EASE, fill:"both"}, rad = f.full || el.classList.contains("full") ? 0 : 22; document.body.append(f.g);
    if (u.open){ // the words leave with the panel's top edge while the game comes in on the same panel
      f.g.classList.add("kd-tp"); f.g.animate([{translate:"0px 0px"}, {translate:`${g.l - h.l}px ${g.t - h.t}px`}], o); fade([f.g], 1, 0, 340); setTimeout(() => f.g.remove(), 360);
      const c = u.co; if (c){ document.body.append(c); fade([c], 1, 0, 260); setTimeout(() => c.remove(), 280); }
      fade(kids_, 0, 1, 420, 60); skin(el, 1, 0); el.animate([small(g, h), whole(rad)], o).onfinish = v => v.target.cancel(); }
    else { // the game's own panel shrinks to the chat's; the chat's panel is shown only when the two are the same
      f.g.classList.add("solid"); $$("canvas", f.g).forEach((c, i) => { const q = u.cv[i]; if (q) try{ c.getContext("2d").drawImage(q, 0, 0); }catch(e){} }); fade([...f.g.children], 1, 0, 340); skin(f.g, 0, 1); f.g.animate([whole(rad), small(g, h)], o);
      fade(kids_, 0, 1, 420, 200); el.animate([{translate:`${g.l - h.l}px ${g.t - h.t}px`}, {translate:"0px 0px"}], o).onfinish = v => v.target.cancel();
      const G = f.g; u.end = () => { G.remove(); const c = comp(); c && c.animate([{opacity:0}, {opacity:1}], {duration:260, easing:"ease"}); }; endT = u.end; }
    return; }
  const n = el.getBoundingClientRect(), t = Math.max(0, f.b.top - n.top), l = Math.max(0, f.b.left - n.left), b = Math.max(0, n.bottom - f.b.bottom), r = Math.max(0, n.right - f.b.right);
  if (t + l + b + r > 4) el.animate([{clipPath:`inset(${t}px ${r}px ${b}px ${l}px round 24px)`}, {clipPath:"inset(0px 0px 0px 0px round 24px)"}], {duration:420, easing:"cubic-bezier(.2,.8,.2,1)"}); };
function draw(body, title){ keep();
  tbs.innerHTML = mute ? I.off : I.on; tbs.setAttribute("aria-label", T(S.snd)); tba.setAttribute("aria-label", T(S.chg)); tba.title = T(S.chg);
  el.innerHTML = (title ? `<div class="kd-top"><button class="kd-ib bk" data-k="menu" aria-label="${T(S.back)}">${I.back}</button><div class="nm"><b>${title}</b></div><span class="kd-bars" aria-hidden="true"><i></i><i></i><i></i></span><button class="kd-ib" data-k="snd" aria-label="${T(S.snd)}" aria-pressed="${!mute}">${mute ? I.off : I.on}</button></div>` : "") + body;
  $$("[data-k]", el).forEach(b => b.onclick = () => { if (b.dataset.k === "snd"){ setMute(!mute); fx.tap(); } else { fx.tap(); menu(); } });
  place(); fitSc(); flow();
}
const tie = t => (t || "").replace(/ (\S+)$/, "\u00a0$1");   // the last two words stay together
const say = t => { const s = $(".kd-say", el); if (!s) return; s.textContent = tie(t); s.classList.remove("in"); void s.offsetWidth; s.classList.add("in"); speak(t); };
const gt = k => T(G.find(g => g[0] === k)[1]);
const quiet = () => { const v = $("#nvideo"); if (v && !v.paused){ try{ v.pause(); }catch(e){} } };

const keepState = m => state(m);
let endT = null;
const coGhost = () => { const c = comp(); if (!c || matchMedia("(prefers-reduced-motion:reduce)").matches) return null; const b = c.getBoundingClientRect(), g = c.cloneNode(true); g.removeAttribute("data-composer"); $$("[id]", g).forEach(x => x.removeAttribute("id")); g.inert = true; g.classList.add("kd-co"); g.style.cssText = `position:fixed!important;left:${b.left}px!important;top:${b.top}px!important;width:${b.width}px!important;height:${b.height}px!important;right:auto!important;bottom:auto!important;margin:0!important;z-index:5;pointer-events:none`; return g; };
const state = m => { clearTimeout(stT); const cls = () => ["home", "game", "chat"].forEach(x => R.classList.toggle("kd-" + x, x === m)); if (endT){ const f = endT; endT = null; f(); } if (bub && !bub.open) stT = setTimeout(() => { cls(); if (endT){ const f = endT; endT = null; f(); } }, EXP); else cls(); el.hidden = m === "chat"; el.classList.toggle("home", m === "home"); };
const gm = document.createElement("button"); gm.className = "tb glass kd-gm"; gm.onclick = () => { fx.tap(); if (!nv.paused) nv.pause(); const a = document.activeElement; a && a.blur && a.blur(); menu(); }; $(".top .tools").append(gm);
const gmText = () => { gm.innerHTML = `<svg viewBox="0 0 96 96" aria-hidden="true">${KD_IC.games}</svg><span>${T(S.games)}</span>`; };
// phones: «الألعاب | المحادثة» stands at the top of the panel, in the same place on both screens (Atef)
const tabs = document.createElement("div"); tabs.className = "kd-tabs"; tabs.setAttribute("role", "tablist"); document.body.append(tabs);
const tabsOn = () => { const g = screen_ !== "chat", b = (k, i, t, on) => `<button role="tab" data-t="${k}" aria-selected="${on}"><svg viewBox="0 0 96 96" aria-hidden="true">${KD_IC[i]}</svg><span>${t}</span>${k === "g" && total && !trip ? `<em>${star(false)}${N(total)}</em>` : ""}</button>`;
  tabs.innerHTML = (g && trip ? `<div class="kd-tn">${chip(0)}<b>${T(S.turnOf)}${T(S.team[tm])}</b>${chip(1)}</div>` : "") + b("g", "games", T(S.games), g) + b("c", "mic", T(S.talk), !g); $$("button", tabs).forEach(x => x.onclick = () => { if (R.classList.contains("kd-turn")) return; if (x.dataset.t === "g"){ if (screen_ === "chat"){ window.KD_APP && window.KD_APP.stopListening(); gm.onclick(); } } else if (screen_ === "menu"){ fx.tap(); chat(); } }); };
function chat(){ if (!kidsOn() || screen_ === "chat") return; clear(); bub = null; keep(); const old = from; from = null; screen_ = "chat"; cardsOn(); tabsOn(); gmText(); if (appMute() !== mute){ const b = $('[data-a="mute"]'); b && b.click(); } state("chat"); place(); dispatchEvent(new Event("resize")); if (old) leave_(old.g); if (!still()) fade([$(".talk .who"), $(".talk .thread")].filter(Boolean), 0, 1, 420, 60); }
// asking anything (typing, the mic, a question card, the map, a tour, a scan) moves to the chat; the app then does the rest itself
document.addEventListener("click", e => { if (kidsOn() && screen_ !== "chat" && e.target.closest && e.target.closest("[data-composer] button")) chat(); }, true);
document.addEventListener("focusin", e => { if (kidsOn() && screen_ !== "chat" && e.target.closest && e.target.closest("[data-composer]") && e.target.matches("input,textarea")) chat(); }, true);
// The change of character has three quiet steps: what belongs to the old one fades out, he changes, then the new one's things come in.
let chg = 0; const row = $(".stage .qs");
// Zaid stands on this row: with the children's cards it keeps the height it has with the app's own, or he would move
const rowH = () => { row.style.minHeight = ""; if (!R.classList.contains("kd-cards") || !row.offsetParent) return; R.classList.remove("kd-cards"); const h = row.offsetHeight; R.classList.add("kd-cards"); row.style.minHeight = h + "px"; };
addEventListener("resize", () => rowH());
// the cards hide the lower edge of his picture, so the old row melts into the new one in the same place, with no empty moment
const swapCards = (on, wait = 0) => { const me = ++swapCards.n, set = () => { R.classList.toggle("kd-cards", on); rowH(); };
  if (still() || !row.offsetParent || R.classList.contains("kd-cards") === on) return set();
  setTimeout(() => { if (me !== swapCards.n) return; const b = row.getBoundingClientRect(), g = row.cloneNode(true); g.removeAttribute("data-qlist"); g.classList.add("kd-rg"); g.classList.toggle("k", !on); g.inert = true; g.setAttribute("aria-hidden", "true");
    g.style.cssText = `position:fixed!important;left:${b.left}px!important;top:${b.top}px!important;width:${b.width}px!important;height:${b.height}px!important;max-width:none!important;margin:0!important;translate:none!important;z-index:3;pointer-events:none`;
    set(); row.after(g); g.animate([{opacity:1}, {opacity:0}], {duration:300, easing:"ease-out", fill:"both"}).onfinish = () => g.remove();
    [...row.children].filter(e => e.offsetParent).forEach((e, i) => e.animate([{opacity:0}, {opacity:1}], {duration:380, delay:130 + i * 45, easing:"ease-out", fill:"backwards"})); }, wait); }; swapCards.n = 0;
window.addEventListener("touchend", e => { if (kidsOn() && screen_ !== "chat" && !R.classList.contains("kd-turn") && e.target.closest && e.target.closest("[data-composer] input,[data-composer] textarea")) chat(); }, true);
function close(){ const was = kidsOn(), me = ++chg; clear();
  const end = () => { state(""); el.hidden = true; screen_ = ""; R.classList.remove("kd-turn"); if (was) morph(false, () => R.classList.remove("kids", "kd-back")); dispatchEvent(new Event("resize")); };
  swapCards(false, 200); if (!was || still()) return end(); R.classList.add("kd-back"); setTimeout(() => me === chg && end(), 320); }
const pop = document.createElement("div"); pop.className = "kd-pop"; pop.hidden = true; document.body.appendChild(pop);
function ask(){
  pop.innerHTML = `<div class="kd-card glass dark" role="dialog" aria-modal="true" aria-labelledby="kdH"><h2 id="kdH">${T(S.hello)}</h2><p>${T(S.helloP)}</p><div class="kd-two">
    <button data-age="kid"><span class="im"><img src="${U("zaid-young.webp")}" alt=""></span><b>${T(S.kid)}</b></button><button data-age="adult"><span class="im"><img src="${U("nasser-still.webp")}" alt=""></span><b>${T(S.adult)}</b></button></div></div>`;
  pop.hidden = false; requestAnimationFrame(() => pop.classList.add("on")); setTimeout(() => { const b = $("button", pop); b && b.focus({preventScroll:true}); }, 60);
  $$("[data-age]", pop).forEach(b => b.onclick = () => { fx.tap(); unlock(); if (b.dataset.age === "kid") return askVisit(); shut(); if (b.dataset.age === "adult"){ close(); R.classList.add("kd-adult"); ageT(); } });
}
// under 16: a school trip plays as two teams, a regular visit as one child
let trip = false, teams = [0, 0], tm = 0, seen = new Set();
function askVisit(){ const c = $(".kd-card", pop);
  c.innerHTML = `<h2 id="kdH">${T(S.visit)}</h2><p>${T(S.visitP)}</p><div class="kd-two">${[["school", "bus"], ["normal", "tic"]].map(([k, i]) => `<button data-visit="${k}"><span class="im"><svg viewBox="0 0 120 96" aria-hidden="true">${KD_IC[i]}</svg></span><b>${T(S[k])}</b></button>`).join("")}</div>`;
  if (!still()) [...c.children].forEach((e, i) => e.animate([{opacity:0, translate:"0 12px"}, {opacity:1, translate:"0 0"}], {duration:360, delay:i * 60, easing:"ease-out", fill:"backwards"}));
  $("button", c).focus({preventScroll:true});
  $$("[data-visit]", c).forEach(b => b.onclick = () => { fx.tap(); unlock(); trip = b.dataset.visit === "school"; shut(); R.classList.remove("kd-adult"); child(); }); }
function shut(){ pop.classList.remove("on"); setTimeout(() => { if (!pop.classList.contains("on")) pop.hidden = true; }, 320); }
pop.addEventListener("keydown", e => { if (e.key !== "Tab") return; const b = $$("button", pop); e.preventDefault(); b[(b.indexOf(document.activeElement) + 1) % b.length].focus(); });
/* One continuous change between the two portraits. KD_MORPH maps every point of adult Zaid (face, headdress, shoulders, hands)
   to the same point of young Zaid; the mesh moves while the skin and beard blend, so his features and height change together. */
const morph = (() => { let run = 0;
  const setup = (cv, A, B) => { const M = window.KD_MORPH, gl = cv.getContext("webgl", {premultipliedAlpha:true, antialias:true}); if (!gl || !M) return null;
    const sh = (t, c) => { const s = gl.createShader(t); gl.shaderSource(s, c); gl.compileShader(s); return s; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec4 a;uniform float t;varying vec2 u,v;const vec2 z=vec2(" + M.w + ".," + M.h + ".);void main(){u=a.xy/z;v=(a.xy+a.zw)/z;vec2 q=(a.xy+a.zw*t)/z;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}"));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, "precision mediump float;varying vec2 u,v;uniform sampler2D A,B;uniform float s;void main(){gl_FragColor=mix(texture2D(A,u),texture2D(B,v),s);}")); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; gl.useProgram(p);
    const n = M.nx, m = M.ny, d = new Float32Array(n * m * 4), ix = []; for (let y = 0; y < m; y++) for (let x = 0; x < n; x++){ const i = y * n + x; d.set([x * (M.w - 1) / (n - 1), y * (M.h - 1) / (m - 1), M.d[i * 2] / 4, M.d[i * 2 + 1] / 4], i * 4); if (x < n - 1 && y < m - 1) ix.push(i, i + 1, i + n, i + 1, i + n + 1, i + n); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); const a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    [A, B].forEach((im, k) => { const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); });
    gl.uniform1i(gl.getUniformLocation(p, "A"), 0); gl.uniform1i(gl.getUniformLocation(p, "B"), 1); gl.viewport(0, 0, cv.width, cv.height); const T_ = gl.getUniformLocation(p, "t"), S_ = gl.getUniformLocation(p, "s");
    return t => { const s = Math.max(0, Math.min(1, (t - .08) / .84)); gl.uniform1f(T_, t); gl.uniform1f(S_, s * s * (3 - 2 * s)); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0); }; };
  return async (young, swap, done) => { const me = ++run; $$(".kd-mz", av).forEach(c => c.remove()); R.classList.remove("kd-hold"); R.classList.add("kd-cut"); const uncut = () => setTimeout(() => me === run && R.classList.remove("kd-cut"), 500);
    const end = () => { if (me !== run) return; swap(); uncut(); done && done(); };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return end();
    let draw = null; const cv = document.createElement("canvas"); cv.className = "kd-mz";
    try{ const [A, B] = await Promise.all([load(U("nasser-still.webp")), load(U("zaid-young.webp"))]); if (me !== run) return; const w = Math.min(1350, Math.round(av.offsetWidth * Math.min(2, devicePixelRatio || 1))); cv.width = w; cv.height = Math.round(w * 1430 / 1350); draw = setup(cv, A, B); }catch(e){}
    if (!draw) return end();
    const f = fit(), DUR = young ? 3000 : 2000, set = t => { draw(t); cv.style.translate = `0px ${(f.y * t).toFixed(2)}px`; cv.style.scale = 1 + (f.k - 1) * t; };
    set(young ? 0 : 1); av.append(cv); void cv.offsetWidth; cv.style.opacity = 1;
    setTimeout(() => { if (me !== run) return; R.classList.add("kd-hold"); if (!young) swap(); let t0 = 0;
      const step = n => { if (me !== run) return; t0 = t0 || n; const p = Math.min(1, (n - t0) / DUR), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; set(young ? e : 1 - e); if (p < 1) return requestAnimationFrame(step);
        if (young) swap(); R.classList.remove("kd-hold"); cv.style.opacity = 0; setTimeout(() => cv.remove(), 320); uncut(); done && done(); };
      requestAnimationFrame(step); }, 300); }; })();
function child(){ if (kidsOn()){ total = 0; teams = [0, 0]; tm = 0; seen = new Set(); menu(); return; } const me = ++chg; clear(); stars = {}; total = 0; teams = [0, 0]; tm = 0; seen = new Set(); quiet(); screen_ = "menu"; R.classList.add("kd-turn"); speak(T(S.turn));
  const cap = () => { if (me !== chg || kidsOn()) return; state("home"); el.innerHTML = `<p class="kd-cap">${T(S.turn)}</p>`; place(); }; if (still()) cap(); else setTimeout(cap, 320);
  swapCards(true, 250);
  morph(true, () => R.classList.add("kids"), () => { if (me !== chg) return; const c = $(".kd-cap", el), go = () => { if (me !== chg) return; R.classList.remove("kd-turn"); menu(true); }; if (!c || still()) return go(); fade([c], 1, 0, 260); setTimeout(go, 270); }); }
/* The word is the game: each one acts out what the child will do.
   Letters are separate pieces laid side by side by their real widths, so the card, the lens and the brush touch one letter only. */
const Z = "\u200d", WORDS = [{guess:["خمّـ", Z + "ن"], find:["اكتشـ", Z + "ف"], build:["ر", "كّ" + Z, Z + "ب"], color:["لوّ", "ن"]}, {guess:["Gues", "s"], find:["Discove", "r"], build:["B", "ui", "ld"], color:["Colou", "r"]}];
const BC = ["#D79A3A", "#12797A", "#3FA99C"], SZ = [{guess:73, find:55, build:80, color:82}, {guess:52, find:36, build:64, color:48}];
const word = k => { const w = WORDS[L()][k], z = SZ[L()][k], tx = (t, c, a = "") => `<text class="${c}" y="98" font-size="${z}" ${a}>${t}</text>`, full = T(G.find(g => g[0] === k)[1]).split(" ")[0];
  const both = (c, f) => `<text class="o ${c}" y="98" font-size="${z}">${full}</text><text class="${c}" y="98" font-size="${z}" fill="${f}">${full}</text>`;
  if (k === "guess") return `<g class="kd-wd">${both("full", "#D79A3A")}${tx(w[1], "last", 'visibility="hidden"')}<g class="pane"><rect class="cd" y="38" height="88" rx="18" fill="#12797A" stroke="#FFF7E6" stroke-width="5"/><text class="last hint" y="98" font-size="${z}" fill="#F3D596" opacity=".38">${w[1]}</text><text class="qm" y="86" font-size="44" fill="#F3D596">${L() ? "?" : "؟"}</text></g></g>`;
  if (k === "find") return `<defs><clipPath id="kdLc"><circle r="35"/></clipPath></defs><g class="kd-wd">${both("full", "#12797A")}${tx(w[1], "last", 'visibility="hidden"')}<g class="lp"><g class="lens"><g transform="scale(${L() ? -1 : 1} 1)"><path d="M26 27L45 49" stroke="#FFF7E6" stroke-width="22" stroke-linecap="round"/><path d="M26 27L45 49" stroke="#A9772F" stroke-width="13" stroke-linecap="round"/></g><circle r="37" fill="#EAF6F2"/><g clip-path="url(#kdLc)"><text class="big" x="0" y="${L() ? 17 : 13}" font-size="${L() ? 64 : 52}" fill="#0E6466">${w[1]}</text></g><circle r="38" fill="none" stroke="#FFF7E6" stroke-width="12"/><circle r="38" fill="none" stroke="#D79A3A" stroke-width="7"/><path d="M-28 -10a29 29 0 0 1 13-15" stroke="#FFF7E6" stroke-width="5" stroke-linecap="round" fill="none"/></g></g></g>`;
  if (k === "build") return `<g class="kd-wd">${w.map((t, i) => `<g class="pz z${i}">${tx(t, "o l" + i)}${tx(t, "l" + i, `fill="${BC[i]}"`)}</g>`).reverse().join("")}</g>`;
  return `<defs><linearGradient id="kdR1" x1="${L() ? 0 : 1}" x2="${L() ? 1 : 0}"><stop stop-color="#C4812F"/><stop offset="1" stop-color="#E3B457"/></linearGradient><linearGradient id="kdR2" x1="1" x2="0"><stop stop-color="#3FA99C"/><stop offset="1" stop-color="#12797A"/></linearGradient><clipPath id="kdFc"><rect class="fill" x="-20" y="150" width="240" height="140"/></clipPath></defs><g class="kd-wd">${tx(w[1], "o l1")}${tx(w[0], "o l0")}${tx(w[1], "l1", 'fill="#D3D2C6"')}<g clip-path="url(#kdFc)">${tx(w[1], "l1", 'fill="url(#kdR2)"')}</g>${tx(w[0], "l0", 'fill="url(#kdR1)"')}<g class="bp"><g class="br"><path d="M-9 -20H9V-66a9 9 0 0 0-18 0ZM-12 -20H12C14 2 8 10 0 24-8 10-14 2-12-20Z" fill="#FFF7E6" stroke="#FFF7E6" stroke-width="10" stroke-linejoin="round"/><path d="M-7 -32H7V-66a7 7 0 0 0-14 0Z" fill="#D79A3A"/><rect x="-11" y="-34" width="22" height="13" rx="3" fill="#F3E3BF"/><path d="M-11 -21H11C13 1 7 9 0 22-7 9-13 1-11-21Z" fill="#12797A"/></g></g></g>`; };
// place every part from the measured letters (after the font is in)
const setWords = () => { const d = L() ? 1 : -1, wd = t => t.getComputedTextLength(), X = (b, c, x) => $$(c, b).forEach(t => t.setAttribute("x", x));
  $$(".kd-w", el).forEach(b => { const k = b.dataset.g;
    if (k === "guess" || k === "find"){ const f = $(".full", b), l = wd($$(".last", b)[0]), W = wd(f), c = k === "find" ? (L() ? 80 : 108) : 100, e = c + d * (W / 2 - l / 2); X(b, ".full", c); X(b, ".last", e); if (k === "guess"){ const w = Math.max(54, l + 12); $(".cd", b).setAttribute("x", e - w / 2 + d * 3); $(".cd", b).setAttribute("width", w); $(".hint", b).setAttribute("x", e); $(".qm", b).setAttribute("x", e + d * 3); } else $(".lp", b).setAttribute("transform", `translate(${L() ? e + 15 : e - 4} ${L() ? 84 : 80})`); }
    else { const n = k === "build" ? 3 : 2, w = [...Array(n)].map((_, i) => wd($(".l" + i, b))), W = w.reduce((p, q) => p + q), c = k === "color" ? 100 - d * 13 : 100; let x = c - d * W / 2; w.forEach((q, i) => { X(b, ".l" + i, x + d * q / 2); x += d * q; }); if (k === "color") $(".bp", b).setAttribute("transform", `translate(${x + d * 9} 59) rotate(${d * 14}) scale(.86)`); }
    const q = $(".kd-wd", b), g = q.parentNode, bb = q.getBBox(); if (bb.width) g.setAttribute("transform", `translate(${(100 - bb.x - bb.width / 2).toFixed(1)} 0)`); }); };
function menu(first){ if (screen_ === "chat") quiet();
  soft = screen_ === "chat"; const said = first && !vo.paused && !vo.ended;
  { const g = !el.hidden && !["menu", "chat", ""].includes(screen_); clear(said); bub = g && !matchMedia("(prefers-reduced-motion:reduce)").matches ? {open:false, cv:$$("canvas", el)} : null; } screen_ = "menu"; state("home"); cardsOn(); tabsOn();
  draw(`${trip ? `<div class="kd-hd tr">${chip(0)}<p class="kd-hey">${T(S.turnOf)}${T(S.team[tm])}</p>${chip(1)}</div>` : `<div class="kd-hd"><p class="kd-hey">${T(S.pick)}</p>${total ? score() : ""}</div>`}<div class="kd-ws">${G.map(([k, n, d]) => `<button class="kd-w" data-g="${k}" aria-label="${T(n)}. ${T(d)}"><svg viewBox="0 0 200 150" direction="${L() ? "ltr" : "rtl"}"><g>${word(k)}</g></svg></button>`).join("")}</div><div class="kd-cds">${cards()}</div>`);
  bindCards(el); setWords(); if (first) arrive([$(".kd-hd", el), ...$$(".kd-w", el), ...$$(".kd-cds .kd-cd", el)], 0, 80); if (document.fonts) document.fonts.load('800 80px "KdBaloo"', L() ? "Guess" : "خمن").then(() => { fitSc(); if (screen_ === "menu") setWords(); }).catch(() => {});
  const B = $$("[data-g]", el); let busy = false, i = 0;
  B.forEach(b => b.onclick = () => { if (busy) return; busy = true; B.forEach(x => x.classList.remove("idle")); b.classList.add("go"); fx.ok(); speak(T(G.find(g => g[0] === b.dataset.g)[1]) + "!"); later(() => play(b.dataset.g, true), 620); });   // the name of the game is heard to its end
  // a small wave, one word after another, shows they can be touched
  const wave = () => { if (busy) return; const b = B[i++ % B.length]; b.classList.add("idle"); later(() => b.classList.remove("idle"), 950); later(wave, 1900); }; later(wave, 1400);
  if (!said) speak(T(S.pick));
}
/* Before a game starts for the first time: everything is blurred but the place to play in, a hand shows what to do there,
   Zaid says it, and the game starts by itself (or at a touch). */
const HAND = '<svg class="kd-hn" viewBox="0 0 48 58" aria-hidden="true"><path d="M20 4c3.500 0 5.500 2.500 5.500 5.500V24l12 3c4 1 6 4 5 8l-2 11c-1 5-4 8-9 8H21c-4 0-6-2-8-5L5 38c-2-4 2-7 5.500-5l4 3V9.500C14.500 6.500 16.500 4 20 4Z" fill="#FFF7E6" stroke="#0F4A48" stroke-width="3" stroke-linejoin="round"/><path d="M27 36v8M33 37v7" stroke="#0F4A48" stroke-width="2.500" stroke-linecap="round" opacity=".5"/></svg>';
function intro(k){ const me = turn, t0 = performance.now(), LP = 3400; let done = false;
  const start = () => { if (done || me !== turn) return; done = true; seen.add(k); hold = false; el.classList.remove("kd-fog"); again_ = null; hush(); $(".kd-body", el).inert = false; const o = $(".kd-in", el); if (o){ o.style.pointerEvents = "none"; still() ? o.remove() : (o.animate([{opacity:1}, {opacity:0}], {duration:380, easing:"ease", fill:"both"}).onfinish = () => o.remove()); } open_(); if (k === "guess") later(() => speak($(".kd-say", el).textContent.replace(/\u00a0/g, " ")), 300); };
  const build_ = first => { const old = $(".kd-in", el); old && old.remove(); $(".kd-body", el).inert = true;
    const B = el.getBoundingClientRect(), bw = el.clientLeft, W = el.clientWidth, H = el.clientHeight, top = $(".kd-top", el).offsetTop + $(".kd-top", el).offsetHeight + 1, rel = e => { const b = e.getBoundingClientRect(); return [b.left - B.left - bw, b.top - B.top - bw - top, b.width, b.height]; };
    const un = a => { const x = Math.min(...a.map(q => q[0])), y = Math.min(...a.map(q => q[1])); return [x, y, Math.max(...a.map(q => q[0] + q[2])) - x, Math.max(...a.map(q => q[1] + q[3])) - y]; }, pad = (q, p) => [q[0] - p, q[1] - p, q[2] + 2 * p, q[3] + 2 * p];
    const cr = $$(".kd-cr", el).map(rel), bd = $(".kd-bd", el), pcs = $$(".kd-pc", el), pal_ = $$(".kd-cl button", el).map(rel), cv = $(".kd-a canvas", el), dgA = $(".kd-dg", el);
    const holes = k === "guess" ? [pad(un(cr), 8)] : k === "find" ? [rel(dgA)] : k === "build" ? [pad(un([rel(bd), ...pcs.map(rel)]), 7)] : [pad(rel(cv), 5), pad(un(pal_), 6)], h = H - top, rr = q => { const [x, y, w, z] = q, a = Math.min(18, z / 2); return `M${x + a} ${y}h${w - 2 * a}a${a} ${a} 0 0 1 ${a} ${a}v${z - 2 * a}a${a} ${a} 0 0 1 ${-a} ${a}h${-(w - 2 * a)}a${a} ${a} 0 0 1 ${-a} ${-a}v${-(z - 2 * a)}a${a} ${a} 0 0 1 ${a} ${-a}Z`; };
    const o = document.createElement("div"); o.className = "kd-in"; o.style.top = top + "px"; const low = Math.max(...holes.map(q => q[1] + q[3])), side = k === "build" && h - low < 70 && holes[0] && rel(bd)[0] - holes[0][0] > 118;
    o.innerHTML = `<div class="kd-bl" style="clip-path:path(evenodd,'M0 0H${W}V${h}H0Z${holes.map(rr).join("")}')"></div><div class="kd-sb"><span class="kd-f"><img src="${U("zaid-young-face.webp")}" alt=""></span><p class="kd-say">${tie(T(HOW[k]))}</p></div><div class="kd-ly">${holes.map(q => `<i class="kd-ho" style="left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px;border-radius:${Math.min(18, q[3] / 2)}px"></i>`).join("")}</div><button class="kb">${T(side ? S.beginS : S.begin)}</button>`;
    el.append(o); el.classList.add("kd-fog"); const ly = $(".kd-ly", o), kb = $(".kb", o), add = x => { ly.insertAdjacentHTML("beforeend", x); return ly.lastElementChild; }, loop = (e, f, x) => still() ? e.animate(f, {duration:1, delay:-.6, fill:"both", ...x}).pause() : e.animate(f, {duration:LP, iterations:Infinity, easing:"ease-in-out", ...x}), mv = (x, y, z = 1) => ({transform:`translate(${x}px,${y}px) scale(${z})`}), at = (f, q) => ({...q, offset:f});
    if (side){ const b = rel(bd); kb.classList.add("sd"); kb.style.cssText = `left:${holes[0][0] + 6}px;width:${b[0] - holes[0][0] - 16}px;top:${b[1] + b[3] / 2 - 27}px`; } else { const t = h - low < 66; if (t) kb.classList.add("lo"); kb.style.top = Math.min(h - (t ? 54 : 66), Math.max(low + 9, h - 72)) + "px"; }
    let hd = null; const hand = () => add(HAND);
    if (k === "guess"){ cr.forEach((q, i) => loop(add(`<i class="kd-rg" style="left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px"></i>`), [0, .05 + .33 * i, .1 + .33 * i, .22 + .33 * i, Math.min(.98, .29 + .33 * i), 1].map((f, j) => ({offset:f, opacity:j === 2 || j === 3 ? 1 : 0})))); const c = cr.map(q => mv(q[0] + q[2] / 2 - 20, q[1] + q[3] * .5)); hd = [c[0], at(.22, c[0]), at(.38, c[1]), at(.55, c[1]), at(.71, c[2]), at(.88, c[2]), c[0]]; }
    if (k === "find"){ const q = rel(dgA), p = (x, y) => mv(q[0] + q[2] * x - 20, q[1] + q[3] * y); hd = [p(.3, .32), at(.2, p(.68, .38)), at(.4, p(.32, .5)), at(.6, p(.7, .58)), at(.8, p(.42, .68)), p(.3, .32)]; }
    if (k === "build"){ const e = pcs[0], q = rel(e), b = rel(bd), cs = getComputedStyle(e), [px, py] = cs.backgroundPosition.split(" ").map(v => -parseFloat(v)), s0 = q[2] / e.offsetWidth, g = e.cloneNode(false); g.className = "kd-pc"; g.style.position = "absolute"; g.removeAttribute("tabindex"); g.style.transform = ""; ly.append(g);
      const a = mv(q[0], q[1], s0), z = mv(b[0] + px, b[1] + py, 1); loop(g, [a, at(.24, a), at(.62, z), at(.92, z), a]); const hx = q[0] + q[2] / 2 - 20, hy = q[1] + q[3] / 2, zx = b[0] + px + e.offsetWidth / 2 - 20, zy = b[1] + py + e.offsetHeight / 2; hd = [mv(hx + 30, hy + 16), at(.14, mv(hx, hy)), at(.24, mv(hx, hy, .84)), at(.62, mv(zx, zy, .84)), at(.74, mv(zx + 26, zy + 28)), at(.92, mv(zx + 26, zy + 28)), mv(hx + 30, hy + 16)]; }
    if (k === "color"){ const q = rel(cv), d = demo ? demo() : null, on = $$(".kd-cl button", el).findIndex(b => b.getAttribute("aria-pressed") === "true"), c = pal_[Math.max(0, on)]; if (d){ d.n.className = "kd-dc"; d.n.style.cssText = `left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px`; ly.append(d.n); loop(d.n, [{opacity:0}, {opacity:0, offset:.57}, {opacity:1, offset:.66}, {opacity:1, offset:.93}, {opacity:0}]); }
      const ax = c[0] + c[2] / 2 - 20, ay = c[1] + c[3] / 2, zx = q[0] + q[2] * (d ? d.x : .5) - 20, zy = q[1] + q[3] * (d ? d.y : .5); hd = [mv(ax + 40, ay + 14), at(.17, mv(ax, ay)), at(.24, mv(ax, ay, .84)), at(.3, mv(ax, ay)), at(.5, mv(zx, zy)), at(.57, mv(zx, zy, .84)), at(.64, mv(zx, zy)), at(.92, mv(zx, zy)), mv(ax + 40, ay + 14)]; }
    if (hd) loop(hand(), hd); o.onclick = () => { fx.tap(); start(); };
    if (first && !still()) o.animate([{opacity:0}, {opacity:1}], {duration:420, easing:"ease", fill:"backwards"}); if (first) kb.focus({preventScroll:true}); };
  const go2 = () => { if (me !== turn) return; build_(true); again_ = () => build_(false);
    const end_ = () => later(start, Math.max(1000, LP + 900 - (performance.now() - t0))); if (L()) later(end_, 4200); speak(T(HOW[k])); if (!L() && !vkeys.some(v => HOW[k][0].startsWith(v))) later(end_, 3600); else if (!L()){ spoke = end_; later(() => { if (spoke === end_){ spoke = null; end_(); } }, 11000); } };
  // the photo of the colouring game is read first
  const wait = n => k === "color" && !demo && n < 30 ? later(() => wait(n + 1), 100) : go2(); wait(0); }
function play(k, at){ clear(!!at); chain = !!at; quiet(); screen_ = k; last = k; cardsOn(); hold = !!HOW[k] && !seen.has(k); demo = null; gate = new Promise(r => { open_ = r; }); if (!hold) open_(); bub = at ? {open:true, co:coGhost()} : null; keepState("game"); ({guess, find, build, color, world, box})[k](); cardsOn(); if (hold) later(() => intro(k), at && !still() ? 480 : 260); }
const shell = (k, line, body) => { draw(`<div class="kd-sb"><span class="kd-f"><img src="${U("zaid-young-face.webp")}" alt=""></span><p class="kd-say in" aria-live="polite">${tie(line)}</p></div><div class="kd-body kd-b-${k}">${body}</div>`, gt(k)); const n = $(".kd-r", el); n && $(".kd-top .nm", el).after(n); if (!hold) speak(line); };
const rounds = (r, g) => `<div class="kd-r" role="img" aria-label="${T(S.round)} ${N(Math.min(r, 2) + 1)}">${[0,1,2].map(i => star(g[i] == null, i)).join("")}</div>`;   // one star for every round played
// a piece on a light card with its name; choosing it draws a ring inside its own edge, so it never covers its neighbours (Atef)
const pcard = (id, i, x = "", lb = T(P[id].n)) => `<button class="kd-cr ${x}" data-c="${id}" style="--i:${i}"><span class="kd-ph"><img decoding="sync" src="${cut(id)}" alt="" draggable="false"></span><b>${lb}</b><i class="ck">${I.yes}</i></button>`;
const go = (f, last) => { $(".kd-foot", el).innerHTML = `<button class="kb">${T(last ? S.res : S.nxt)}</button>`; $(".kd-foot .kb", el).onclick = () => { fx.tap(); f(); }; };
// the figure is centred by its real ink, not by the font's line box (the Arabic figures of this font sit high in it)
const fitSc = () => { const c = document.createElement("canvas").getContext("2d"), z = 21; c.font = `800 ${z}px KdBaloo, Tajawal, sans-serif`; $$(".kd-sc b", el).forEach(b => { const m = c.measureText(b.textContent); if (m.fontBoundingBoxAscent == null) return;
  const y = z / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 - z / 2, x = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2 - m.width / 2; b.style.transform = `translate(${(-x).toFixed(2)}px,${(-y).toFixed(2)}px)`; }); };
const score = () => `<span class="kd-sc" role="img" aria-label="${T(S.tot)} ${N(total)}">${star(false)}<b>${N(total)}</b></span>`;
const chip = i => `<span class="kd-sc t${i}${i === tm ? " on" : ""}" role="img" aria-label="${T(S.team[i])} ${N(teams[i])}">${star(false)}<b>${N(teams[i])}</b></span>`;
function end(k, n, max, art, line){
  clear(); screen_ = "end"; stars[k] = Math.max(stars[k] || 0, n); const was = total; total += n; if (trip){ teams[tm] += n; tm ^= 1; } fx.win(); soft = true;
  draw(`<div class="kd-e"><h2>${T(art ? S.w2 : S.w1)}</h2>${art ? '<div class="fr"></div>' : ""}<div class="ss" role="img" aria-label="${got(n)}">${Array.from({length:max}, (_, i) => star(i >= n, i)).join("")}</div><p>${line || got(n)}</p>${trip ? `<div class="kd-tot tr">${chip(0)}<span>${T(S.turnOf)}${T(S.team[tm])}</span>${chip(1)}</div>` : was ? `<div class="kd-tot">${T(S.tot)}${score()}</div>` : ""}</div><div class="kd-foot"><button class="kb g" data-x="o">${T(S.other)}</button><button class="kb" data-x="a">${T(S.again)}</button></div>`, gt(k));
  if (art) $(".fr", el).append(art); later(() => speak(line || got(n)), 700);
  $('[data-x="a"]', el).onclick = () => { fx.tap(); soft = true; play(k); }; $('[data-x="o"]', el).onclick = () => { fx.tap(); menu(); };
}

/* 1 · خمّن القطعة */
function guess(){
  const Q = mix(ids).slice(0, 3), g = []; let r = 0;
  const round = () => { const id = Q[r], a = P[id]; let miss = 0;
    const dif = mix(ids.filter(x => P[x].g !== a.g)), o = mix([id, dif[0], dif.find(x => P[x].g !== P[dif[0]].g)]);
    shell("guess", T(a.e), rounds(r, g) + `<div class="kd-hall">${o.map((x, i) => pcard(x, i)).join("")}</div><div class="kd-foot"></div>`);
    if (!hold) arrive($$(".kd-cr", el), 420, 140);
    $$("[data-c]", el).forEach(c => c.onclick = () => { if (c.classList.contains("x")) return; if (c.dataset.c === id) return done(3 - miss); miss++; fx.no(); c.classList.add("bad", "x"); miss < 2 ? say(T(S.miss) + T(a.tip)) : done(1, 1); });
    const done = (n, help) => { g[r] = n; fx.ok(); $$("[data-c]", el).forEach(c => { c.onclick = null; c.classList.remove("bad"); c.classList.add("x", c.dataset.c === id ? "ok" : "off"); });
      $(".kd-r", el).outerHTML = rounds(r, g); say(T(help ? S.help : S.good) + T(a.f)); go(() => { r++; r < 3 ? round() : end("guess", g.reduce((x, y) => x + y), 9); }, r === 2); }; };
  round();
}
/* 2 · اكتشف القطعة: the mystery piece. A piece comes at random, buried in sand; the child brushes the sand off with his hand, its age
   and country show on the way, and Zaid tells its story. Nothing is scanned here (Atef, 29 Dec): scanning has its own card. Ages are rounded from the app's own dates; ages and secrets need the museum's review. */
const M_ = {lamp:[["نحو ٧٠٠ سنة","About 700 years"],["مصر","Egypt"],["كتابتها تضيء!","Its writing glows!"]], candle:[["نحو ٧٠٠ سنة","About 700 years"],["مصر أو سوريا","Egypt or Syria"],["طيور من فضة!","Silver birds!"]], finial:[["نحو ٨٥٠ سنة","About 850 years"],["إيران","Iran"],["فوقها هلال!","A crescent on top!"]], rug:[["نحو ٢٠٠ سنة","About 200 years"],["تركيا","Turkey"],["فيها حديقة زهور!","A garden inside!"]], saff:[["نحو ٣٠٠ سنة","About 300 years"],["تركيا","Turkey"],["تتسع لصفّ كامل!","Room for a whole row!"]], door:[["نحو ٥٠٠ سنة","About 500 years"],["مصر","Egypt"],["نجوم من عاج!","Ivory stars!"]], rahle:[["نحو ٨٥٠ سنة","About 850 years"],["بلاد فارس","Persia"],["يُطوى كالكتاب!","Folds like a book!"]], mash:[["نحو ٣٠٠ سنة","About 300 years"],["المغرب غالبًا","Probably Morocco"],["مربعات تدور!","Spinning squares!"]], kilga:[["نحو ٩٠٠ سنة","About 900 years"],["مصر","Egypt"],["رأسا قطّ!","Two cat heads!"]], fount:[["نحو ٨٥٠ سنة","About 850 years"],["شرق إيران","Eastern Iran"],["١٢ فصًّا!","Twelve lobes!"]], cap:[["نحو ٧٠٠ سنة","About 700 years"],["المغرب","Maghrib"],["كتابة بين الأوراق!","Words among leaves!"]], iznik:[["نحو ٣٥٠ سنة","About 350 years"],["تركيا","Turkey"],["الكعبة في وسطها!","The Ka'ba inside!"]], arch:[["نحو ٥٥٠ سنة","About 550 years"],["الهند","India"],["ستّ قطع في واحدة!","Six tiles in one!"]], star:[["نحو ٧٥٠ سنة","About 750 years"],["إيران","Iran"],["تلمع كالمعدن!","Shines like metal!"]]};
const BRUSH = '<svg class="kd-br" viewBox="0 0 96 96" aria-hidden="true"><g transform="rotate(38 48 48)"><path d="M41 2h14l3 44H38Z" fill="#D79A3A" stroke="#FFF7E6" stroke-width="5" stroke-linejoin="round"/><rect x="33" y="44" width="30" height="13" rx="4" fill="#12797A" stroke="#FFF7E6" stroke-width="4"/><path d="M34 57h28l6 28q-6-4-9 1-4-5-8 0-4-5-8 0-4-5-10 0Z" fill="#F3E3BF" stroke="#FFF7E6" stroke-width="3" stroke-linejoin="round"/><path d="M42 60l-2 20M48 60v20M54 60l3 20" stroke="#C9A56B" stroke-width="2"/></g></svg>';
// blur without canvas filters (Safari has none): shrink the picture, then let the browser smooth it back
const blurred = (src, w, h, by) => { let c = src; for (const k of [1 / Math.sqrt(by), 1 / by]){ const n = document.createElement("canvas"); n.width = Math.max(2, Math.round(w * k)); n.height = Math.max(2, Math.round(h * k)); n.getContext("2d").drawImage(c, 0, 0, n.width, n.height); c = n; } const m = document.createElement("canvas"); m.width = Math.max(2, Math.round(w / Math.sqrt(by))); m.height = Math.max(2, Math.round(h / Math.sqrt(by))); m.getContext("2d").drawImage(c, 0, 0, m.width, m.height); return m; };
function find(){
  const Q = mix(ids).slice(0, 3), g = []; let r = 0;
  const round = () => { const me = turn, id = Q[r], m = M_[id]; let won = false, dust = false, on = false, last = null, box = null, W = 0, H = 0, D = 1, parts = [], ra = 0, tk = 0, im = null;
    if (r) soft = true;
    shell("find", T(S.dig), rounds(r, g) + `<div class="kd-dg"><i class="kd-ry"></i><img class="kd-mp" alt=""><canvas class="du"></canvas><canvas class="fx"></canvas><b class="kd-mn"></b>${BRUSH}</div><div class="kd-tg">${S.tg.map(t => `<div><small>${T(t)}</small><b>${L() ? "?" : "؟"}</b></div>`).join("")}</div><div class="kd-foot"></div>`);
    const q = c => $(c, el), A = q(".kd-dg"), du = q(".du"), dx = du.getContext("2d", {willReadFrequently:true}), fx_ = q(".fx"), fc = fx_.getContext("2d"), br = q(".kd-br"), mp = q(".kd-mp"), small_ = !wide.matches;
    const lay = () => { if (!im || won) return; W = A.clientWidth; H = A.clientHeight; D = Math.min(2, devicePixelRatio || 1, Math.sqrt(1.1e6 / (W * H))); [du, fx_].forEach(c => { c.width = W * D; c.height = H * D; });
      const k = Math.min(W * .74 / im.naturalWidth, (H - 44) / im.naturalHeight), pw = im.naturalWidth * k, ph = im.naturalHeight * k, x = (W - pw) / 2, y = (H - ph) / 2; box = [x, y, pw, ph]; mp.src = im.src; mp.style.cssText = `width:${pw}px;height:${ph}px;left:${x}px;top:${y}px`;
      const w = du.width, h = du.height, d = dx.createImageData(w, h), a = d.data; for (let Y = 0, i = 0; Y < h; Y++) for (let X = 0; X < w; X++, i += 4){ const u = Math.sin(X * .036 / D + Math.sin(Y * .06 / D) * 1.6) * 5 + Math.sin(Y * .1 / D + X * .01) * 5, n = (Math.random() - .5) * 34 + u, v = 1 - .22 * Math.hypot(X / w - .5, Y / h - .5); a[i] = (214 + n) * v; a[i + 1] = (178 + n) * v; a[i + 2] = (120 + n * .8) * v; a[i + 3] = 255; } dx.putImageData(d, 0, 0); dx.setTransform(D, 0, 0, D, 0, 0);
      for (let i = 0; i < 46; i++){ const X = Math.random() * W, Y = Math.random() * H, R_ = 1.5 + Math.random() * 4.5; dx.fillStyle = "rgba(60,38,12,.35)"; dx.beginPath(); dx.ellipse(X + 1.5, Y + 2, R_ * 1.2, R_ * .8, 0, 0, 7); dx.fill(); dx.fillStyle = ["#B98F55","#E9D2A0","#A67C45"][i % 3]; dx.beginPath(); dx.ellipse(X, Y, R_ * 1.2, R_ * .8, Math.random(), 0, 7); dx.fill(); }
      // only a faint bump tells that something is there
      const o = document.createElement("canvas"); o.width = W; o.height = H; const c = o.getContext("2d"), sil = (col, ox, oy, bl, al) => { c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H); c.drawImage(im, x, y, pw, ph); c.globalCompositeOperation = "source-in"; c.fillStyle = col; c.fillRect(0, 0, W, H); dx.globalAlpha = al; dx.imageSmoothingQuality = "high"; dx.drawImage(blurred(o, W, H, bl), ox, oy, W, H); dx.globalAlpha = 1; };
      sil("#3b2408", 9, 11, 16, .55); sil("#FFF0C8", -5, -6, 12, .5); sil("#D2AD73", 1, 1, 6, .75); };
    const tick = () => { if (me !== turn) return; fc.setTransform(D, 0, 0, D, 0, 0); fc.clearRect(0, 0, W, H); parts = parts.filter(p => p.l > 0); for (const p of parts){ p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .97; p.l -= p.d; fc.globalAlpha = Math.max(0, Math.min(1, p.l * 1.6)); fc.fillStyle = p.c; fc.beginPath(); if (p.s) for (let i = 0; i < 8; i++){ const R_ = i % 2 ? p.r * .42 : p.r, an = i * Math.PI / 4 + p.l * 5; fc.lineTo(p.x + Math.cos(an) * R_, p.y + Math.sin(an) * R_); } else fc.arc(p.x, p.y, p.r, 0, 7); fc.fill(); } ra = parts.length ? requestAnimationFrame(tick) : 0; };
    const puff = (x, y, vx, vy, n) => { if (still()) return; for (let i = 0; i < n; i++) parts.push({x:x + (Math.random() - .5) * 44, y:y + (Math.random() - .5) * 44, vx:vx * .12 + (Math.random() - .5) * 3.4, vy:vy * .12 - Math.random() * 2.6, g:.17, r:.8 + Math.random() * 2.4, l:1, d:.024 + Math.random() * .02, c:["#E9D2A0","#C9A56B","#F6E3B8","#A67C45"][i % 4]}); if (!ra) ra = requestAnimationFrame(tick); };
    const rub = (x, y) => { dx.globalCompositeOperation = "destination-out"; for (let i = 0; i < 7; i++){ const R_ = small_ ? 15 + Math.random() * 13 : 19 + Math.random() * 17, a = x + (Math.random() - .5) * 40, b = y + (Math.random() - .5) * 34, gr = dx.createRadialGradient(a, b, R_ * .25, a, b, R_); gr.addColorStop(0, "rgba(0,0,0,.75)"); gr.addColorStop(1, "rgba(0,0,0,0)"); dx.fillStyle = gr; dx.beginPath(); dx.arc(a, b, R_, 0, 7); dx.fill(); } dx.globalCompositeOperation = "source-over"; };
    const clean = () => { const [x, y, w, h] = box.map(v => Math.round(v * D)), d = dx.getImageData(x, y, w, h).data, n = 26; let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (d[(((j + .5) / n * h | 0) * w + ((i + .5) / n * w | 0)) * 4 + 3] < 110) c++; return c / n / n; };
    const tag = i => { const e = $$(".kd-tg div", el)[i]; if (e.classList.contains("on")) return; e.classList.add("on"); $("b", e).textContent = T(m[i]); still() || e.animate([{transform:"scale(.8)"}, {transform:"none"}], {duration:380, easing:"cubic-bezier(.3,1.7,.5,1)"}); };
    const prog = () => { const c = clean() / .8; if (c > .34) tag(0); if (c > .67) tag(1); if (c >= 1 && !won) win(); };
    const win = () => { won = true; on = false; br.style.opacity = 0; tag(0); tag(1); tag(2); g[r] = 3; fx.ok(); A.classList.add("won"); q(".kd-mn").textContent = T(P[id].n); mp.alt = T(P[id].n); q(".kd-r").outerHTML = rounds(r, g);
      if (still()) du.style.opacity = 0; else { du.animate([{opacity:1, transform:"none"}, {opacity:0, transform:"scale(1.12)"}], {duration:650, easing:"ease-in", fill:"forwards"}); for (let i = 0; i < 9; i++) puff(W * Math.random(), H * Math.random(), (Math.random() - .5) * 90, -30, 9); for (let i = 0; i < 34; i++){ const a = Math.random() * 6.3, v = 3 + Math.random() * 7; parts.push({x:W / 2, y:H / 2, vx:Math.cos(a) * v, vy:Math.sin(a) * v - 1, g:.1, r:5 + Math.random() * 7, l:1.3, d:.015, s:1, c:["#FFE08A","#FFF1CF","#E3B457","#6FD0C2"][i % 4]}); } }
      mp.animate([{transform:"none"}, {transform:"translateY(-3%) scale(1.06) rotate(-3deg)", offset:.45}, {transform:"translateY(-6%) scale(.82)"}], {duration:still() ? 1 : 900, easing:"cubic-bezier(.3,.8,.3,1)", fill:"forwards"});
      later(() => say(T(P[id].f)), 700); later(() => { q(".kd-foot").innerHTML = `<button class="kb">${T(r === 2 ? S.res : S.digN)}</button>`; arrive([q(".kd-foot .kb")]); q(".kd-foot .kb").onclick = () => { fx.tap(); r++; r < 3 ? round() : end("find", 9, 9); }; }, 900); };
    const at_ = e => { const b = A.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }, mv = (x, y, w) => { br.style.opacity = won ? 0 : 1; br.style.transform = `translate(${x - 16}px,${y - 70}px) rotate(${w}deg)`; };
    du.onpointerdown = e => { if (won || !dust) return; e.preventDefault(); br.getAnimations().forEach(a => a.cancel()); on = true; du.setPointerCapture(e.pointerId); last = at_(e); rub(...last); puff(...last, 0, 0, 5); mv(...last, 0); };
    du.onpointermove = e => { if (won || !dust) return; const [x, y] = at_(e); if (!on){ if (e.pointerType === "mouse") mv(x, y, 0); return; } mv(x, y, Math.sin(performance.now() / 60) * 7); const vx = x - last[0], vy = y - last[1], d = Math.hypot(vx, vy), n = Math.max(1, Math.round(d / 14)); for (let i = 1; i <= n; i++) rub(last[0] + vx * i / n, last[1] + vy * i / n); if (d > 3) puff(x, y, vx, vy, Math.min(9, 2 + d / 6 | 0)); last = [x, y]; if (performance.now() - tk > 140){ tk = performance.now(); prog(); } };
    du.onpointerup = du.onpointercancel = e => { if (!on) return; on = false; prog(); if (e.pointerType !== "mouse") br.style.opacity = 0; }; du.onpointerleave = () => { if (!on) br.style.opacity = 0; };
    // the keyboard brushes too
    du.tabIndex = -1; du.onkeydown = e => { if (e.key !== "Enter" && e.key !== " " || won || !dust) return; e.preventDefault(); const y = box[1] + box[3] * ((du.n = (du.n || 0) + 1) % 7) / 6; for (let x = box[0]; x < box[0] + box[2]; x += 16) rub(x, y); prog(); };
    // the sand can be brushed once Zaid's explanation has ended; a moving brush shows it again at the start of every round
    const begin = () => { if (me !== turn || dust) return; dust = true; du.tabIndex = 0; if (!still()) br.animate([.3, .68, .34, .7, .5].map((x, i) => ({transform:`translate(${W * x - 16}px,${H * (.34 + i * .08) - 70}px)`, opacity:i === 4 ? 0 : 1})), {duration:2300, delay:500, easing:"ease-in-out"}); };
    load(cut(id)).then(i => { if (me !== turn) return; im = i; lay(); gate.then(begin); }); redraw = lay; };
  round();
}
/* 3 · ركّب القطعة: the real photo, cut into parts */
const J = {mash:["p-51w", 510, 519, ["المشربية","Mashrabiya"]], rug:["p-6r", 384, 524, ["السجادة","Rug"]], iz:["p-iz", 810, 360, ["البلاطة","Tile"]]}; let jw = "mash";
const chips = (o, cur, x = "") => `<div class="kd-p">${Object.entries(o).map(([k, v]) => `<button data-s="${k}" aria-pressed="${k === cur}">${T(v)}</button>`).join("")}${x}</div>`;
function build(){
  const [im, iw, ih] = J[jw], wideP = iw / ih > 1.6, [C, Rw] = big() ? (wideP ? [4, 2] : [3, 3]) : (wideP ? [4, 1] : [2, 2]), n = C * Rw, url = U(K + im + ".webp");
  shell("build", T(S.drag), chips(Object.fromEntries(Object.entries(J).map(([k, v]) => [k, v[3]])), jw) + `<div class="kd-j${big() ? " hard" : ""}"></div>`);
  $$("[data-s]", el).forEach(b => b.onclick = () => { fx.tap(); jw = b.dataset.s; play("build"); });
  const j = $(".kd-j", el), order = mix([...Array(n).keys()]), set = new Set(); let miss = 0;
  const lay = () => { j.innerHTML = ""; const W = j.clientWidth, H = j.clientHeight, trayH = Math.min(H * .34, n > 5 ? 190 : 150), k = Math.min(W / iw, (H - trayH - 16) / ih), bw = iw * k, bh = ih * k, bx = (W - bw) / 2, by = 2, pw = bw / C, phh = bh / Rw;
    const bd = document.createElement("div"); bd.className = "kd-bd"; bd.style.cssText = `left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px`; bd.innerHTML = `<img src="${url}" alt="">`; j.append(bd);
    for (let c = 1; c < C; c++) j.insertAdjacentHTML("beforeend", `<i class="kd-ln" style="left:${bx + c * pw}px;top:${by}px;width:1px;height:${bh}px"></i>`); for (let r = 1; r < Rw; r++) j.insertAdjacentHTML("beforeend", `<i class="kd-ln" style="left:${bx}px;top:${by + r * phh}px;height:1px;width:${bw}px"></i>`);
    const rows = n > 5 ? 2 : 1, per = Math.ceil(n / rows), cw = W / per, ch = (H - bh - 18) / rows, s0 = Math.min(1, (cw - 10) / pw, (ch - 10) / phh);
    order.forEach((p, i) => { const c = p % C, r = p / C | 0, hx = bx + c * pw, hy = by + r * phh, row = i / per | 0, inRow = Math.min(per, n - row * per), tx = (W - inRow * cw) / 2 + (i % per) * cw + (cw - pw * s0) / 2, ty = bh + 14 + row * ch + (ch - phh * s0) / 2;
      const e = document.createElement("div"); e.className = "kd-pc"; e.tabIndex = 0; e.setAttribute("role", "button"); e.setAttribute("aria-label", N(i + 1)); e.style.cssText = `width:${pw + .6}px;height:${phh + .6}px;background-image:url("${url}");background-size:${bw}px ${bh}px;background-position:${-c * pw}px ${-r * phh}px`; j.append(e);
      let x = tx, y = ty, s = s0, d = null; const put = () => e.style.transform = `translate(${x}px,${y}px) scale(${s})`;
      const home = q => { set.add(p); x = hx; y = hy; s = 1; e.classList.remove("dg"); put(); e.classList.add("set"); e.tabIndex = -1; if (q) return; fx.snap(); if (set.size === n) finish(); else say(T(S.prs[Math.random() * 3 | 0])); };
      if (set.has(p)) return home(1); put();
      e.onkeydown = v => { if (v.key === "Enter" || v.key === " "){ v.preventDefault(); home(); } };
      e.onpointerdown = v => { v.preventDefault(); j.append(e); e.setPointerCapture(v.pointerId); const b = j.getBoundingClientRect(), fx_ = (v.clientX - b.left - x) / (pw * s), fy = (v.clientY - b.top - y) / (phh * s); d = {fx:fx_, fy, b, lift:v.pointerType === "touch" ? 22 : 0}; s = 1; e.classList.add("dg"); e.onpointermove(v); };
      e.onpointermove = v => { if (!d) return; x = v.clientX - d.b.left - d.fx * pw; y = v.clientY - d.b.top - d.fy * phh - d.lift; put(); };
      e.onpointercancel = () => { d = null; e.classList.remove("dg"); x = tx; y = ty; s = s0; put(); };
      e.onpointerup = () => { if (!d) return; d = null; if (Math.hypot(x - hx, y - hy) < Math.min(pw, phh) * (big() ? .34 : .5)) return home(); const over = x + pw / 2 > bx && x + pw / 2 < bx + bw && y + phh / 2 < by + bh; e.classList.remove("dg"); x = tx; y = ty; s = s0; put(); if (over){ miss++; fx.no(); say(T(S.near)); } }; }); };
  const finish = () => { say(T(S.done)); fx.ok(); later(() => { j.classList.add("done"); fx.win(); }, 350); later(() => { const i = new Image(); i.src = url; i.alt = ""; end("build", miss < 2 ? 3 : miss < 5 ? 2 : 1, 3, i, T(S.eB)); }, 2300); };
  lay(); redraw = lay;
}
/* 4 · لوّن القطعة: the photo keeps its light and texture; each touch re-dyes every matching part */
const CP = [["#1E4FA8",["أزرق","Blue"]],["#1F9C93",["فيروزي","Turquoise"]],["#2F8F4E",["أخضر","Green"]],["#C2402B",["أحمر","Red"]],["#E0A530",["ذهبي","Gold"]],["#E58A5B",["مرجاني","Coral"]],["#6D4597",["بنفسجي","Purple"]],["#F2E9D6",["عاجي","Ivory"]]];
const pal = c => `<div class="kd-cl">${CP.map(([h, n]) => `<button data-h="${h}" style="background:${h}" aria-label="${T(n)}" aria-pressed="${h === c}"></button>`).join("")}</div>`;
const onPal = f => $$("[data-h]", el).forEach(b => b.onclick = () => { fx.tap(); $$("[data-h]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); f(b.dataset.h); });
const two = `<div class="kd-foot"><button class="kb g" data-u disabled></button><button class="kb" data-f disabled></button></div>`;
const PT = {iz:["البلاطة","Tile"], rug:["السجادة","Rug"], arch:["القوس","Arch"]}; let pt = "iz";
const load = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = u; });
async function color(){
  let c = CP[3][0], hist = [], orig = false; const me = turn, D = window.KD_PAINT[pt];
  shell("color", T(S.paint), chips(PT, pt, `<button data-o aria-pressed="false">${T(S.orig)}</button>`) + `<div class="kd-a"><canvas width="${D.w}" height="${D.h}"></canvas></div>${pal(c)}${two}`);
  $("[data-u]", el).textContent = T(S.undo); $("[data-f]", el).textContent = T(S.fin);
  $$("[data-s]", el).forEach(b => b.onclick = () => { fx.tap(); pt = b.dataset.s; play("color"); }); onPal(x => c = x);
  const [ph, lb] = await Promise.all([load(D.p), load(D[big() ? "b" : "a"])]); if (me !== turn) return;
  const cv = $(".kd-a canvas", el), x = cv.getContext("2d", {willReadFrequently:true}), W = D.w, H = D.h; const read = i => { x.drawImage(i, 0, 0, W, H); return x.getImageData(0, 0, W, H).data; };
  const p = read(ph).slice(), l = read(lb), M = W * H, lum = new Float32Array(M), cnt = {}, sum = {};
  for (let i = 0; i < M; i++){ const q = i * 4; lum[i] = (.3 * p[q] + .59 * p[q + 1] + .11 * p[q + 2]) / 255; const k = l[q]; if (k < 250){ cnt[k] = (cnt[k] || 0) + 1; sum[k] = (sum[k] || 0) + lum[i]; } }
  const cls = Object.keys(cnt).filter(k => cnt[k] > M * .004), dye = {};
  const rgb = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
  const ren = () => { const o = x.createImageData(W, H), d = o.data, cc = {}; for (const k in dye) if (dye[k]) cc[k] = rgb(dye[k]);
    for (let i = 0; i < M; i++){ const q = i * 4, k = l[q]; d[q + 3] = 255; if (orig || k > 249){ d[q] = p[q]; d[q + 1] = p[q + 1]; d[q + 2] = p[q + 2]; continue; }
      const t = cc[k], v = lum[i], m = sum[k] / cnt[k];
      if (t){ const f = .5 + (v - m) * 1.25; for (let j = 0; j < 3; j++) d[q + j] = f < .5 ? t[j] * (.35 + 1.3 * f) : t[j] + (255 - t[j]) * (f - .5) * 1.3; }
      else { const g = 255 * (.42 + .5 * v); d[q] = g; d[q + 1] = g; d[q + 2] = g * .98; } }
    x.putImageData(o, 0, 0); $("[data-u]", el).disabled = $("[data-f]", el).disabled = !hist.length; };
  ren(); let told = 0;
  // for the explanation: a copy of the photo with one colour really painted on it
  demo = () => { let X = W * .5 | 0, Y = H * .55 | 0; for (let i = 0; l[(Y * W + X) * 4] > 249 && i < 400; i++){ X = W * (.3 + .4 * Math.random()) | 0; Y = H * (.3 + .4 * Math.random()) | 0; } const k = l[(Y * W + X) * 4], n = document.createElement("canvas"); n.width = W; n.height = H; dye[k] = c; ren(); n.getContext("2d").drawImage(cv, 0, 0); delete dye[k]; ren(); return {n, x:X / W, y:Y / H}; };
  const ob = $("[data-o]", el), setO = v => { orig = v; ob.setAttribute("aria-pressed", v); ren(); }; ob.onclick = () => { fx.tap(); setO(!orig); };
  cv.onclick = e => { const b = cv.getBoundingClientRect(), X = Math.min(W - 1, (e.clientX - b.left) / b.width * W | 0), Y = Math.min(H - 1, (e.clientY - b.top) / b.height * H | 0), k = l[(Y * W + X) * 4]; if (k > 249) return; if (orig){ orig = false; ob.setAttribute("aria-pressed", false); }
    hist.push([k, dye[k]]); dye[k] = c; fx.snap(); ren(); if (!told && cls.every(q => dye[q])){ told = 1; say(T(S.lovely)); } };
  $("[data-u]", el).onclick = () => { const [k, o] = hist.pop(); dye[k] = o; fx.tap(); ren(); };
  $("[data-f]", el).onclick = () => { if (orig) setO(false); const q = cls.filter(k => dye[k]).length / cls.length; cv.onclick = null; cv.style.cursor = "default"; end("color", q > .74 ? 3 : q > .4 ? 2 : 1, 3, cv, T(S.eC)); };
}

/* ---------- the four cards under Zaid (wide screens) or under the games (phones) ---------- */
KD_IC.scan = '<g fill="#FFF7E6" stroke="#FFF7E6" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"><path d="M35 27l5-9h16l5 9Z"/><rect x="13" y="26" width="70" height="54" rx="13"/></g><path d="M33 30l6-12q1-2 3-2h12q2 0 3 2l6 12Z" fill="#A9772F"/><rect x="13" y="26" width="70" height="54" rx="13" fill="#D79A3A"/><path d="M13 42h70" stroke="#F6D594" stroke-width="4" opacity=".7"/><rect x="66" y="31" width="10" height="6" rx="3" fill="#FFF1CF"/><circle cx="48" cy="54" r="20.500" fill="#0F4A48"/><circle cx="48" cy="54" r="17" fill="#3FA99C"/><circle cx="41" cy="52" r="3.600" fill="#0F4A48"/><circle cx="55" cy="52" r="3.600" fill="#0F4A48"/><circle cx="42.300" cy="50.700" r="1.200" fill="#fff"/><circle cx="56.300" cy="50.700" r="1.200" fill="#fff"/><path d="M43 58q5 6 10 0" fill="none" stroke="#0F4A48" stroke-width="2.600" stroke-linecap="round"/>';
const CARDS = [["where",["أين أنا؟","Where am I?"]],["scan",["امسح قطعة","Scan a piece"]],["world",["حول العالم","Around the world"]],["box",["صندوق المفاجآت","Surprise box"]],["games",["الألعاب","Games"]],["mic",["اسأل زيد","Ask Zaid"]]];
const cards = row_ => CARDS.filter(c => row_ || c[0] !== "games").map(([k, n]) => `<button class="kd-cd" data-kc="${k}"${k === "where" || k === "scan" ? ` data-a="${k}"` : ""}><svg viewBox="0 0 96 96" aria-hidden="true">${KD_IC[k]}</svg><b>${T(n)}</b></button>`).join("");
const cardsOn = () => $$("[data-kc]").forEach(b => b.classList.toggle("on", b.dataset.kc === (screen_ === "chat" ? "mic" : ["world", "box"].includes(screen_) ? screen_ : "games")));
// «أين أنا؟» is the app's own map (it opens over the screen the child is on) and «اسأل زيد» the app's own chat with its microphone, started inside the tap (iPhone asks for that)
const card = k => { fx.tap(); if (k === "where" || k === "scan" || R.classList.contains("kd-turn")) return; if (k === "games"){ if (screen_ !== "menu"){ window.KD_APP && window.KD_APP.stopListening(); gm.onclick(); } return; } if (k === "mic"){ unlock(); chat(); const A = window.KD_APP; A && A.toggleMic(); return; }
  const a = document.activeElement; a && a.matches("input,textarea") && a.blur(); if (screen_ === "chat"){ const A = window.KD_APP; A && A.stopListening(); }
  if (R.classList.contains("kd-turn") || k === screen_ && screen_ === "world") return; const m = screen_ === "menu"; hush(); soft = !m; play(k, m); chain = false; };
// «امسح قطعة» opens the app's own scanner over the screen the child is on; only a piece that was found moves him to the chat, where Zaid tells about it
const scanS = $("#scanSheet"), whS = $("#whereSheet"); let scanOn = false; new MutationObserver(() => { const on = scanS.classList.contains("on"), shut = scanOn && !on; scanOn = on; if (shut && kidsOn() && screen_ !== "chat" && $("#vf").classList.contains("found") && !(whS && whS.classList.contains("on"))) chat(); }).observe(scanS, {attributes:true, attributeFilter:["class"]});
const bindCards = r => $$("[data-kc]", r).forEach(b => b.onclick = () => card(b.dataset.kc));
// they stand in the app's own row of question cards, so its place and size stay as they are; the app rewrites that row, so they are put back
const dock = again => { const old = $$(".kd-li", row); if (old.length && !again) return; old.forEach(x => x.remove()); row.insertAdjacentHTML("beforeend", cards(true).replace(/<button.*?<\/button>/gs, m => `<li class="kd-li">${m}</li>`)); bindCards(row); cardsOn(); rowH(); };
new MutationObserver(() => dock()).observe(row, {childList:true}); dock();

/* ---------- حول العالم and صندوق المفاجآت: nine real pieces, one short fact each ---------- */
const F = {kilga:[["كِلجة","Kilga"],["مصر، نحو ٩٠٠ سنة","Egypt, about 900 years old"],["عليه رأسا قطّ، وكان يحمل جرّة ماء كبيرة!","It has two cat heads and held a big water jar!"],"space"],
door:[["باب خشبي مطعّم","Inlaid wooden door"],["مصر","Egypt"],["نجومه من قطع صغيرة من العاج والخشب.","Its stars are small pieces of ivory and wood."],"tiles"],
saff:[["سجادة صفّ","Saff carpet"],["تركيا، أوشاك","Ushak, Turkey"],["في كل صفّ منها ستة عقود، كأنها مسجد من نسيج.","Each row has six arches, like a woven mosque."],"carpets"],
rug:[["سجادة صلاة","Prayer rug"],["تركيا، غورديس","Gördes, Turkey"],["في محرابها زهور الخزامى والقرنفل.","Tulips and carnations grow inside its mihrab."],"carpets"],
star:[["بلاطة نجمية","Star tile"],["إيران، قاشان","Kashan, Iran"],["نجمة تلمع ببريق معدني وفيروزي.","A star that shines in lustre and turquoise."],"tiles"],
finial:[["حلية منبر أو مئذنة","Minbar or minaret finial"],["إيران","Iran"],["برعم من البرونز يعلوه هلال.","A bronze bud topped by a crescent."],"space"],
arch:[["حشوة قوس","Tiled arch"],["الهند، ملتان","Multan, India"],["تبدو قطعة واحدة، لكنها ستّ بلاطات!","It looks like one piece, but it is six tiles!"],"tiles"],
cap:[["تاج عمود","Column capital"],["المغرب","Maghrib"],["الكتابة تلتفّ مع أوراق النبات في الحجر نفسه.","Writing winds through the leaves in the same stone."],"space"],
candle:[["شمعدان مملوكي","Mamluk candlestick"],["مصر أو سوريا","Egypt or Syria"],["عليه طيور من الفضة تطير بين سعف النخيل!","Silver birds fly among its palm leaves!"],"space"]};
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
// both are drawn on a 508-wide sheet that is scaled to the panel; on tall screens the sheet is longer and the words larger
const sheet = (cls, title, inner, foot) => { draw(`<div class="kd-h2"><button class="kd-ib bk" data-k="menu" aria-label="${T(S.back)}">${I.back}</button><b>${title}</b></div><div class="kd-fx"><div class="kd-sh ${cls}">${inner}</div></div><div class="kd-foot kd-ft">${foot}</div>`); };
const sheetFit = () => { const a = $(".kd-fx", el), s = $(".kd-sh", el); if (!a) return {k:1, off:0, tall:false}; const w = a.clientWidth, h = a.clientHeight, k = Math.min(w / 508, (h - 58) / 440), H = h / k, tall = H > 640, off = Math.max(0, (H - (tall ? 640 : 500)) * .4);
  s.style.cssText = `height:${H}px;transform:translateX(${(w - 508 * k) / 2}px) scale(${k});--off:${off}px;--fz:${tall && k < 1 ? Math.min(1.35, 1 / k) : 1}`; return {k, off, tall}; };

// «أين أجدها؟»: Zaid answers in the chat with the piece's hall, in the app's own words for it (Atef: a message, not the map)
const HALL = {space:["ستجدها في قاعة جمال المكان، القاعة الوسطى ذات النافورة، مقابل المدخل.","You will find it in the Beauty of the space gallery, the middle gallery with the fountain, facing the entrance."],
tiles:["ستجدها في قاعة البلاط والخشب، القاعة الكبيرة يسار البهو.","You will find it in the Tiles and wood gallery, the large gallery on the left of the hall."],
carpets:["ستجدها في قاعة السجاد، في الجناح الأيمن، خلف قاعة كتابة القرآن.","You will find it in the Carpets gallery, in the right wing, through the Qur'an gallery."]};
const both = f => ({ar:f(0), en:f(1)});
const whereIs = d => { const A = window.KD_APP; if (!A) return; unlock(); chat(); const me = turn; A.tell(both(i => i ? `Where is the ${d[0][1].toLowerCase()}?` : `أين أجد «${d[0][0]}»؟`), both(i => HALL[d[3]][i]), () => { if (me === turn && screen_ === "chat"){ speak(T(HALL[d[3]])); vo.muted = appMute(); } }); };
// his voice here is not one of the app's clips: the app's mute button, its microphone and a new question must reach it too
document.addEventListener("click", e => { if (!kidsOn() || screen_ !== "chat" || !e.target.closest) return; if (e.target.closest('[data-a="mute"]')) setTimeout(() => { if (mute !== appMute()) setMute(appMute()); vo.muted = mute; }, 30); else if (e.target.closest('[data-composer] button,[data-a="pause"]')) hush(); }, true);
document.addEventListener("keydown", e => { if (e.key === "Enter" && kidsOn() && screen_ === "chat" && e.target.matches && e.target.matches("[data-composer] input")) hush(); }, true);

function box(){
  sheet("bx_", T(CARDS[2][1]), `<canvas class="sp"></canvas><div class="stg shk" role="button" tabindex="0" aria-label="${T(["افتح الصندوق","Open the box"])}">${KD_BOX[0]}<i class="ray_"></i><img class="pc_" alt="">${KD_BOX[1]}</div><p class="hint_ kd-tx">${T(["المس الصندوق!","Touch the box!"])}</p><div class="bt_" aria-live="polite"><p class="n kd-tx"></p><p class="w kd-tx"></p><p class="t kd-tx"></p></div>`,
    `<button class="kb g" data-w>${T(["أين أجدها؟","Where is it?"])}</button><button class="kb" data-ag>${T(["افتح مرة أخرى","Open again"])}</button>`);
  const q = s => $(s, el), me = turn, stg = q(".stg"), pc = q(".pc_"), foot = q(".kd-ft"), bt = q(".bt_"), sp = q(".sp"), cx = sp.getContext("2d"), all = $$(".bx", el); let bag = [], cur = "", busy = false, A = [], P_ = [], pr = 0;
  sheetFit(); redraw = sheetFit; sp.width = 1016; sp.height = 940;
  const an = (e, k, o) => { const a = e.animate(k, {fill:"both", easing:"ease", ...o}); A.push(a); return a; };
  const reset = () => { A.forEach(a => a.cancel()); A = []; busy = false; pc.style.zIndex = 2; stg.classList.add("shk"); q(".hint_").style.opacity = 1; foot.classList.remove("o"); foot.inert = true; stg.tabIndex = 0; };
  const tick = () => { if (me !== turn) return; cx.setTransform(2, 0, 0, 2, 0, 0); cx.clearRect(0, 0, 508, 470); P_ = P_.filter(p => p.l > 0); for (const p of P_){ p.x += p.vx; p.y += p.vy; p.vy += .17; p.vx *= .985; p.a += p.w; p.l -= .013; cx.save(); cx.globalAlpha = Math.max(0, Math.min(1, p.l * 2)); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.beginPath(); for (let i = 0; i < 8; i++){ const r = i % 2 ? p.r * .42 : p.r; cx.lineTo(Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r); } cx.fill(); cx.restore(); } pr = P_.length ? requestAnimationFrame(tick) : 0; };
  const burst = (x, y, n) => { if (calm()) return; const c = ["#FFE08A","#FFF1CF","#E3B457","#6FD0C2"]; for (let i = 0; i < n; i++){ const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 4 + Math.random() * 7; P_.push({x, y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, r:4 + Math.random() * 7, a:Math.random() * 6, w:(Math.random() - .5) * .3, l:1, c:c[i % 4]}); } if (!pr) pr = requestAnimationFrame(tick); };
  const open = async () => { if (busy) return; busy = true; if (!bag.length){ bag = mix(Object.keys(F)); if (bag[0] === cur) bag.push(bag.shift()); } cur = bag.shift(); const d = F[cur];
    pc.src = cut(cur); try{ await pc.decode(); }catch(e){} if (me !== turn) return;
    stg.classList.remove("shk"); stg.tabIndex = -1; q(".hint_").style.opacity = 0; q(".bt_ .n").textContent = T(d[0]); q(".bt_ .w").textContent = T(d[1]); q(".bt_ .t").textContent = tie(T(d[2]));
    const done = () => { foot.classList.add("o"); foot.inert = false; };
    if (calm()){ all.forEach(b => an(b, [{opacity:0}, {opacity:0}], {duration:1})); an(pc, [{opacity:1}, {opacity:1}], {duration:1}); an(bt, [{opacity:1}, {opacity:1}], {duration:1}); return done(); }
    // the box squeezes and jumps, the lid flies open with light, the piece climbs out from inside, the box leaves, then the piece grows
    all.forEach(b => an(b, [{transform:"none"}, {transform:"scale(1.08,.86)", transformOrigin:"50% 100%", offset:.45}, {transform:"translateY(-26px) scale(.95,1.07)", transformOrigin:"50% 100%", offset:.75}, {transform:"none"}], {duration:620}));
    an(q(".lid"), [{transform:"none"}, {transform:"translateY(-54px) rotate(-16deg) scaleY(.75)", offset:.5}, {transform:"translateY(-24px) rotate(0deg) scaleY(.4)"}], {duration:620, delay:470, easing:"cubic-bezier(.3,1.3,.5,1)"});
    an(q(".ray_"), [{opacity:0, transform:"scaleY(.1)"}, {opacity:.95, transform:"none", offset:.35}, {opacity:.7, offset:.75}, {opacity:0, transform:"none"}], {duration:1500, delay:560});
    later(() => burst(254, 190, 26), 640);
    an(pc, [{opacity:1, transform:"translateY(76px) scale(.41)", easing:"cubic-bezier(.3,.1,.3,1)"}, {opacity:1, transform:"translateY(-104px) scale(.41) rotate(-5deg)", offset:.44, easing:"ease-in-out"}, {opacity:1, transform:"translateY(-108px) scale(.44) rotate(5deg)", offset:.62, easing:"cubic-bezier(.4,0,.2,1)"}, {opacity:1, transform:"translateY(-10px) scale(1.03) rotate(-3deg)", offset:.88, easing:"ease-out"}, {opacity:1, transform:"translateY(3px) scale(.97) rotate(0deg)"}], {duration:2150, delay:900, fill:"forwards", easing:"linear"});
    all.forEach(b => an(b, [{opacity:1, translate:"0 0"}, {opacity:0, translate:"0 150px"}], {duration:400, delay:1840, easing:"ease-in"})); later(() => { pc.style.zIndex = 5; }, 2240);
    later(() => burst(254, 175, 22), 2800); an(bt, [{opacity:0, transform:"translateY(14px)"}, {opacity:1, transform:"none"}], {duration:420, delay:2850}); later(done, 3100); };
  stg.onclick = open; stg.onkeydown = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); open(); } };
  q("[data-ag]").onclick = () => { reset(); later(open, 650); };
  q("[data-w]").onclick = () => whereIs(F[cur]);
  reset();
}

function world(){
  const W_ = [{n:["مصر","Egypt"], c:[30,27], o:[-34,104], p:["kilga","door"]}, {n:["تركيا","Turkey"], c:[33,39], o:[-52,-98], p:["rug","saff"]}, {n:["إيران","Iran"], c:[52,33], o:[62,-84], p:["star","finial"]}, {n:["الهند","India"], c:[73,27], o:[14,74], p:["arch"]}, {n:["المغرب","Maghrib"], c:[-6,32], o:[-16,66], p:["cap"]}], KW = [47.5,29.3], H0 = [36,27], ask_ = T(["إلى أين نسافر؟","Where shall we go?"]);
  sheet("wd_", ask_, `<canvas class="gb"></canvas><div class="pins"></div><div class="wc" aria-live="polite"><img alt=""><p class="n kd-tx"></p><p class="t kd-tx"></p></div>`,
    `<button class="kb g" data-bm>${T(["سافر مرة أخرى","Travel again"])}</button><button class="kb" data-nx>${T(["القطعة التالية","Next piece"])}</button>`);
  const q = s => $(s, el), me = turn, gb = q(".gb"), gx = gb.getContext("2d"), pins = q(".pins"), wc = q(".wc"), im = q(".wc img"), foot = q(".kd-ft"), ttl = q(".kd-h2 b"), nx = q("[data-nx]");
  const pj = d3.geoOrthographic().clipAngle(90).precision(.4), gp = d3.geoPath(pj, gx), gr = d3.geoGraticule10(); let Q = 2, tall = false, wst = "map", cam = {c:[...H0], r:228, y:250, d:0, w:228, p:0}, fly = null, wr = 0, w0 = 0, cur = null, pi = 0;
  const size = () => { const f = sheetFit(); tall = f.tall; Q = Math.max(1.5, Math.min(3, f.k * (devicePixelRatio || 1))); gb.width = Math.round(508 * Q); gb.height = Math.round(500 * Q); };
  const ez = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, goal = () => tall ? {w:228, y:250} : {w:206, y:214};
  const globe = () => { pj.rotate([-cam.c[0], -cam.c[1]]).scale(cam.r).translate([254, cam.y]); gx.setTransform(Q, 0, 0, Q, 0, 0); gx.clearRect(0, 0, 508, 500);
    const g = gx.createRadialGradient(254 - cam.r * .4, cam.y - cam.r * .5, cam.r * .1, 254, cam.y, cam.r); g.addColorStop(0, "#5FC3BC"); g.addColorStop(1, "#1F7F84"); gx.beginPath(); gx.arc(254, cam.y, cam.w + 7, 0, 7); gx.fillStyle = "#FFF7E6"; gx.fill(); gx.save(); gx.beginPath(); gx.arc(254, cam.y, cam.w, 0, 7); gx.clip(); gx.fillStyle = g; gx.fill();
    gx.beginPath(); gp(gr); gx.strokeStyle = "rgba(255,255,255,.14)"; gx.lineWidth = 1; gx.stroke(); gx.beginPath(); gp(KD_LAND); gx.fillStyle = "#EBCB86"; gx.fill(); gx.strokeStyle = "#C99A45"; gx.lineWidth = 1.5; gx.lineJoin = "round"; gx.stroke(); gx.restore();
    pins.style.opacity = cam.p; if (cam.p > 0){ gx.save(); gx.globalAlpha = cam.p; W_.forEach(w => { const p = pj(w.c), x = p[0] + w.o[0], y = p[1] + w.o[1]; w.el.style.transform = `translate(${x}px,${y}px)`; gx.beginPath(); gx.moveTo(p[0], p[1]); gx.lineTo(x, y); gx.strokeStyle = "#FFF7E6"; gx.lineWidth = 3.5; gx.stroke(); gx.beginPath(); gx.arc(p[0], p[1], 6, 0, 7); gx.fillStyle = "#B9694F"; gx.fill(); gx.strokeStyle = "#FFF7E6"; gx.lineWidth = 2.5; gx.stroke(); }); gx.restore(); }
    if (fly){ const G_ = d3.geoInterpolate(KW, fly.to), n = 40, L_ = t => { const p = pj(G_(t)); return [p[0], p[1] - Math.sin(t * Math.PI) * 46 * (cam.r / 300)]; }; gx.beginPath(); for (let i = 0; i <= n * fly.t; i++){ const p = L_(i / n); i ? gx.lineTo(p[0], p[1]) : gx.moveTo(p[0], p[1]); } gx.setLineDash([3, 10]); gx.lineCap = "round"; gx.strokeStyle = "#B9694F"; gx.lineWidth = 4.5; gx.stroke(); gx.setLineDash([]);
      if (fly.t < 1){ const a = L_(Math.max(0, fly.t - .02)), b = L_(Math.min(1, fly.t + .02)), p = L_(fly.t); gx.save(); gx.translate(p[0], p[1]); gx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); gx.scale(1.5, 1.5); const k = new Path2D("M22 0C22-3 17-4 12-4L4-4-4-18-9-18-5-4-12-4-16-9-20-9-18 0-20 9-16 9-12 4-5 4-9 18-4 18 4 4 12 4C17 4 22 3 22 0Z"); gx.lineWidth = 5; gx.lineJoin = "round"; gx.strokeStyle = "#0F4A48"; gx.stroke(k); gx.fillStyle = "#FFF7E6"; gx.fill(k); gx.restore(); } }
    if (cam.d){ gx.fillStyle = `rgba(10,66,64,${cam.d})`; gx.beginPath(); gx.arc(254, cam.y, cam.w, 0, 7); gx.fill(); } };
  const run = (ms, f, end) => { cancelAnimationFrame(wr); if (calm()) ms = 1; const t0 = performance.now(), st = n => { if (me !== turn) return; const t = Math.max(0, Math.min(1, (n - t0) / ms)); f(t); globe(); t < 1 ? wr = requestAnimationFrame(st) : end && end(); }; wr = requestAnimationFrame(st); };
  const idle = () => { cancelAnimationFrame(wr); w0 = performance.now(); const st = n => { if (wst !== "map" || me !== turn) return; const e = Math.max(0, n - w0); cam.c = [H0[0] + (calm() ? 0 : Math.sin(e / 2600) * 3), H0[1]]; cam.p = Math.min(1, e / 320); globe(); wr = requestAnimationFrame(st); }; wr = requestAnimationFrame(st); };
  const footer = v => { foot.classList.toggle("o", v); foot.inert = !v; };
  W_.forEach(w => { const b = document.createElement("button"); b.className = "pn"; b.innerHTML = `<span><img src="${cut(w.p[0])}" alt=""></span><b class="kd-tx">${T(w.n)}</b>`; b.onclick = () => go_(w); pins.append(b); w.el = b; });
  // the lines and the countries come back only when the map itself is back and sharp
  const home = () => { gb.classList.remove("bl"); wc.classList.remove("o"); footer(false); ttl.textContent = ask_; fly = null; wst = "back"; cam.p = 0; const f = {...cam, c:[...cam.c]};
    run(750, t => { const e = ez(t); cam.c = [f.c[0] + (H0[0] - f.c[0]) * e, f.c[1] + (H0[1] - f.c[1]) * e]; cam.r = f.r + (228 - f.r) * e; cam.y = f.y + (250 - f.y) * e; cam.w = f.w + (228 - f.w) * e; cam.d = f.d * (1 - e); }, () => { wst = "map"; pins.inert = false; idle(); }); };
  const go_ = w => { if (wst !== "map") return; wst = "fly"; cur = w; pi = 0; pins.inert = true; ttl.textContent = L() ? `Off to ${w.n[1]}!` : `هيّا إلى ${w.n[0]}!`; const f = [...cam.c]; fly = {to:w.c, t:0}; w.p.forEach(p => { new Image().src = cut(p); });
    run(1700, t => { const e = ez(t); cam.p = Math.max(0, 1 - t * 7); cam.c = [f[0] + (w.c[0] - f[0]) * e, f[1] + (w.c[1] - f[1]) * e]; cam.r = 228 + 150 * e; fly.t = Math.max(0, Math.min(1, (t - .12) / .85)); }, () => { wst = "piece"; gb.classList.add("bl"); ttl.textContent = T(w.n); piece(true); const g = goal(); run(700, t => { const e = ez(t); cam.d = .6 * e; cam.w = 228 + (g.w - 228) * e; cam.y = 250 + (g.y - 250) * e; cam.r = 378 - 40 * e; fly = null; }); }); };
  const piece = first => { const k = cur.p[pi], d = F[k]; im.src = cut(k); q(".wc .n").textContent = T(d[0]); q(".wc .t").textContent = tie(T(d[2])); nx.style.display = cur.p.length > 1 ? "" : "none"; wc.classList.add("o"); later(() => wst === "piece" && footer(true), first ? 800 : 0);
    if (calm()) return;
    im.animate(first ? [{opacity:0, transform:"translateY(90px) scale(.08) rotate(-20deg)"}, {opacity:1, transform:"translateY(-26px) scale(1.12) rotate(6deg)", offset:.65}, {opacity:1, transform:"none"}] : [{opacity:0, transform:"translateX(-120px) scale(.7) rotate(-10deg)"}, {opacity:1, transform:"translateX(10px) scale(1.05) rotate(3deg)", offset:.7}, {opacity:1, transform:"none"}], {duration:first ? 950 : 620, easing:"cubic-bezier(.3,.7,.3,1)", fill:"both"});
    $$(".wc p", el).forEach((e, i) => e.animate([{opacity:0, transform:"translateY(12px)"}, {opacity:1, transform:"none"}], {duration:350, delay:(first ? 650 : 260) + i * 90, fill:"both"})); };
  nx.onclick = () => { pi = (pi + 1) % cur.p.length; piece(false); }; q("[data-bm]").onclick = () => { if (wst === "piece") home(); };
  q(".kd-h2 .bk").onclick = () => { if (wst === "piece") return home(); if (wst !== "back") menu(); };
  footer(false); size(); redraw = () => { size(); if (wst === "piece"){ const g = goal(); cam.w = g.w; cam.y = g.y; } globe(); }; idle();
}

/* ---------- when it opens: at the start, and again after «restart» (the next visitor on a kiosk) ---------- */
// the opening is untouched: the question always comes after the welcome, once Zaid has finished it (tall screens say it
// on the chat screen, wide ones inside the opening), and never while someone is typing
// The welcome is always first: he speaks it where there is a recording, and its text stands on the chat screen for at least
// 5 seconds in every case (also in English, which has no recording, and after the opening of wide screens).
let rdy = 0; const whenReady = f => { clearInterval(rdy); let n = 0, seen = 0; const t = rdy = setInterval(() => { const a = document.activeElement, off = $(".intro") || R.classList.contains("intro-on") || kidsOn() || R.classList.contains("kd-hold"), on = off || !nv.paused && !nv.ended || a && a.matches && a.matches("input,textarea");
  if (!off) seen++; n = on ? 0 : n + 1; if (n >= 5 && seen >= 25){ clearInterval(t); f(); } }, 200); };
// the welcome on the chat screen, then the question
const greet = () => { let n = 0; const t = setInterval(() => { if ((kidsOn() || R.classList.contains("kd-hold")) && ++n < 60) return; clearInterval(t);
  const A = window.KD_APP; try{ if (A && nv.paused && A.S.history.length < 2 && A.playClip(A.CLIPS.welcome)){ A.S.speaking = {msg:null, timer:null}; A.renderControls(); } }catch(e){ console.warn("welcome", e); } whenReady(ask); }, 100); };
// «restart» = a new visitor: the WHOLE visit starts again (the opening, Zaid's welcome, the age question), from either Zaid (Atef, 29 Dec).
// The page itself starts again: the touch that lifts the opening is also what lets him speak with his voice on an iPhone.
document.addEventListener("ihsan:reset", () => { clearInterval(rdy); hush(); quiet(); const f = $(".field"), c = document.createElement("div"); c.className = "kd-new"; if (f) c.append(f.cloneNode(true)); document.body.append(c); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("on"))); setTimeout(() => location.reload(), still() ? 60 : 460); });
document.addEventListener("ihsan:lang", () => { ageT(); dock(true); if (kidsOn()) tabsOn(); if (!pop.hidden) $("[data-visit]", pop) ? askVisit() : ask(); gmText(); if (el.hidden) return; screen_ === "menu" || screen_ === "end" ? menu() : play(screen_); });
// wide screens: after the opening (raised hands, QR) he goes back to his place and says his welcome there too, then the question (Atef, 29 Dec).
// The first touch on the opening also prepares that clip, so the browser lets him speak a few seconds later.
if ($(".intro:not(.ph-intro)")){ const ev = ["pointerdown","click","keydown"], off_ = () => ev.forEach(e => removeEventListener(e, wake, true)), wake = e => { const A = window.KD_APP; if ($(".intro") && A && A.primeClip) A.primeClip(A.CLIPS.welcome); if (e.type !== "pointerdown") off_(); }; ev.forEach(e => addEventListener(e, wake, true));
  const t = setInterval(() => { if ($(".intro") || R.classList.contains("intro-on")) return; clearInterval(t); off_(); greet(); }, 100); }
else whenReady(ask);
// the app's own small portraits show young Zaid while he is the guide
const fs = document.createElement("style"); fs.textContent = `html.kids .by img,html.kids .who .face img,html.kids .msg .face img{content:url("${U("zaid-young-face.webp")}")}`; document.head.append(fs);
new MutationObserver(place).observe(R, {attributes:true, attributeFilter:["class"]});
})();
