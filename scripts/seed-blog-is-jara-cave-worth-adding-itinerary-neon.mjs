import { neon } from '/Users/fadymohsen/Documents/[10] VELIQ/bedouintrails/node_modules/.pnpm/@neondatabase+serverless@1.1.0/node_modules/@neondatabase/serverless/index.mjs';

const sql = neon(process.env.DATABASE_URL);

const SLUG = 'is-jara-cave-worth-adding-itinerary';
const IMAGE = '/img/is-jara-cave-worth-adding-itinerary.webp';

// ── titles ────────────────────────────────────────────────────────────────────
const TITLE_EN = "Is Jara Cave Worth Adding to Your White Desert Itinerary?";
const TITLE_AR = "هل تستحق مغارة الجارة الإضافة إلى برنامج رحلتك في الصحراء البيضاء؟";
const TITLE_I18N = JSON.stringify({
  fr: "La grotte de Jara mérite-t-elle une place dans votre itinéraire au Désert Blanc ?",
  de: "Lohnt sich die Jara-Höhle als Ergänzung zu Ihrer Weiße-Wüste-Route?",
  es: "¿Merece la pena añadir la Cueva de Jara a tu itinerario del Desierto Blanco?",
  it: "Vale la pena aggiungere la Grotta di Jara al tuo itinerario nel Deserto Bianco?",
  nl: "Is de Jara-grot de moeite waard om toe te voegen aan je Witte Woestijn-route?",
  pt: "Vale a pena adicionar a Caverna de Jara ao seu itinerário no Deserto Branco?",
  zh: "贾拉洞穴值得加入你的白沙漠行程吗？",
});

// ── meta titles ───────────────────────────────────────────────────────────────
const META_TITLE_EN = "Is Jara Cave Worth It? White Desert Add-On Guide | Bedouin Trails";
const META_TITLE_AR = "هل تستحق مغارة الجارة الزيارة؟ دليل الإضافة إلى برنامج الصحراء البيضاء | Bedouin Trails";
const META_TITLE_I18N = JSON.stringify({
  fr: "La grotte de Jara, une étape utile dans votre itinéraire au Désert Blanc ? | Bedouin Trails",
  de: "Lohnt sich die Jara-Höhle? Erweiterungs-Guide für die Weiße Wüste | Bedouin Trails",
  es: "¿Merece la pena la Cueva de Jara? Guía para añadirla al Desierto Blanco | Bedouin Trails",
  it: "Vale la pena la Grotta di Jara? Guida all'aggiunta nel Deserto Bianco | Bedouin Trails",
  nl: "Is de Jara-grot de moeite waard? Uitbreidingsgids voor de Witte Woestijn | Bedouin Trails",
  pt: "Vale a pena visitar a Caverna de Jara? Guia de adição ao Deserto Branco | Bedouin Trails",
  zh: "贾拉洞穴值得加入白沙漠行程吗？延伸游览指南 | Bedouin Trails",
});

// ── meta descriptions ─────────────────────────────────────────────────────────
const META_DESC_EN = "Thinking about adding Jara Cave to your White Desert trip? An honest look at the extra time, cost, and experience — so you can decide if the detour is worth it.";
const META_DESC_AR = "هل تفكر في إضافة مغارة الجارة إلى رحلتك إلى الصحراء البيضاء؟ نظرة صريحة على الوقت والتكلفة والتجربة الإضافية، لتقرر بنفسك إن كانت تستحق العناء.";
const META_DESC_I18N = JSON.stringify({
  fr: "Vous hésitez à ajouter la grotte de Jara à votre voyage au Désert Blanc ? Un avis honnête sur le temps, le coût et l'expérience, pour décider si le détour en vaut la peine.",
  de: "Überlegen Sie, die Jara-Höhle in Ihre Reise durch die Weiße Wüste aufzunehmen? Eine ehrliche Einschätzung zu Zeitaufwand, Kosten und Erlebnis, damit Sie selbst entscheiden können.",
  es: "¿Estás pensando en añadir la Cueva de Jara a tu viaje al Desierto Blanco? Una mirada honesta al tiempo, el coste y la experiencia, para que decidas si el desvío merece la pena.",
  it: "Stai pensando di aggiungere la Grotta di Jara al tuo viaggio nel Deserto Bianco? Uno sguardo onesto su tempo, costi ed esperienza, per decidere se la deviazione vale davvero la pena.",
  nl: "Overweeg je de Jara-grot toe te voegen aan je reis door de Witte Woestijn? Een eerlijke blik op de extra tijd, kosten en ervaring, zodat je zelf kunt beslissen of de omweg de moeite waard is.",
  pt: "Está pensando em adicionar a Caverna de Jara à sua viagem ao Deserto Branco? Uma análise honesta sobre o tempo, o custo e a experiência, para decidir se o desvio vale a pena.",
  zh: "正在考虑把贾拉洞穴加入你的白沙漠之旅吗？一篇诚实的分析，涵盖额外花费的时间、成本与体验，帮你判断这趟绕路是否值得。",
});

// ── excerpts ──────────────────────────────────────────────────────────────────
const EXCERPT_EN = "Add Jara Cave if seeing prehistoric rock engravings matters enough to set aside time for a separate desert leg. Bedouin Trails lists the cave in its three- and five-day programmes. If you have two days or mainly want open landscapes and a night at camp, keep the classic White Desert route. Confirm access, permits and the actual driving plan before booking.";
const EXCERPT_AR = "مغارة الجارة تستحق الإضافة لو النقوش الصخرية سبب مهم في اختيارك للرحلة وتقدر تخصص وقتًا لمسارها. بدوين تريلز بتعرضها ضمن برنامجي ثلاثة وخمسة أيام. لو عندك يومان وتركيزك على التخييم والتكوينات البيضاء، خليك في المسار المعتاد. قبل الحجز أكّد إمكانية الدخول والتصاريح ووقت التنقل في البرنامج المختار.";
const EXCERPT_I18N = JSON.stringify({
  fr: "Ajoutez la grotte de Jara si ses gravures préhistoriques justifient à vos yeux une étape à part. Bedouin Trails l'inscrit dans des circuits de trois et cinq jours. Si vous avez deux jours ou privilégiez le bivouac et les paysages, gardez le circuit classique du Désert Blanc. Faites confirmer l'accès, les autorisations et le trajet avant de réserver.",
  de: "Planen Sie die Jara-Höhle ein, wenn Ihnen die prähistorischen Felsgravuren einen eigenen Streckenabschnitt wert sind. Bedouin Trails führt sie im Drei- und im Fünftagesprogramm auf. Bei zwei Tagen oder wenn Landschaft und Camp im Vordergrund stehen, passt die klassische Route durch die Weiße Wüste besser. Lassen Sie Zugang, Genehmigungen und Fahrstrecke vorab bestätigen.",
  es: "Añade la cueva de Jara si los grabados prehistóricos justifican dedicar tiempo a un tramo aparte. Bedouin Trails la incluye en itinerarios de tres y cinco días. Con dos días, o si buscas paisajes y una noche de acampada, conserva la ruta clásica del Desierto Blanco. Confirma el acceso, los permisos y los desplazamientos antes de reservar.",
  it: "Aggiungi la grotta di Jara se i suoi graffiti preistorici meritano una tappa dedicata. Bedouin Trails la indica nei programmi di tre e cinque giorni. Con due giorni, o se cerchi soprattutto il paesaggio e una notte al campo, scegli l'itinerario classico del Deserto Bianco. Verifica accesso, permessi e trasferimenti prima di prenotare.",
  nl: "Voeg de Jara-grot toe als je voor prehistorische rotsgravures graag een apart deel van je woestijntocht inplant. Bedouin Trails vermeldt de grot in de drie- en vijfdaagse programma's. Heb je twee dagen of kom je vooral om te kamperen en het landschap te zien, kies dan de klassieke route. Controleer toegang, vergunningen en rijtijden voor je boekt.",
  pt: "Inclua a Caverna de Jara se as gravuras pré-históricas justificarem uma etapa à parte no seu roteiro. A Bedouin Trails lista a caverna em programas de três e cinco dias. Se você tem dois dias ou prioriza a paisagem e o acampamento, fique com o roteiro clássico. Confirme acesso, autorizações e trajeto antes de reservar.",
  zh: "如果你很想看史前岩刻，而且愿意单独安排一段沙漠车程，可以考虑加入贾拉洞穴。Bedouin Trails 的三日和五日行程都列有该洞穴。如果只有两天，或者主要想看白色岩层和在营地过夜，经典白沙漠路线更合适。预订前要核实开放情况、许可和当天路线。",
});

// ── content ───────────────────────────────────────────────────────────────────
const CONTENT_EN = `# Is Jara Cave Worth Adding to Your White Desert Itinerary?

Add Jara Cave if seeing prehistoric rock engravings matters enough to set aside time for a separate desert leg. Bedouin Trails lists the cave in its three- and five-day programmes. If you have two days or mainly want open landscapes and a night at camp, keep the classic White Desert route. Confirm access, permits and the actual driving plan before booking.

This guide is the honest version: what the detour to Jara Cave actually involves, who it genuinely suits, and how to decide whether it belongs in your itinerary at all — or whether that extra day is better spent somewhere else in the Western Desert.

## Compare the itineraries at a glance

| Your priority | Programme to compare |
| --- | --- |
| Two days, landscape and camping | Classic White Desert route |
| Three days, cave visit already planned | Black and White Desert camp with Jara |
| Five days, cave and a wider Western Desert route | Jara and Bahariya Oasis |

## What changes when you include the cave?

Jara Cave, also written Djara, is a limestone cave in Egypt's Western Desert. Archaeologists have documented incised human and animal figures there. The engravings are the reason to consider the detour: they add a chapter about people in the desert to a trip otherwise centred on landscapes and camping.

[Archaeological study of the Djara engravings](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Ask how much of the relevant day is spent on the track, where the vehicle stops and how long visitors can spend inside if entry is available. The route may start from a campsite or another point and need not be a return drive from the same camp. Use an itinerary for your actual dates instead of carrying a generic drive-time estimate into your plans.

## The Case for Adding It

The strongest argument for Jara Cave is rarity. This isn't a stop on a tour-bus circuit — most travelers who visit the White Desert never hear about it, let alone see it. For anyone genuinely drawn to ancient history, standing in a chamber with human and animal figures incised in the rock is a different kind of experience than photographing white chalk formations, however striking those are.

### When the detour fits

A longer route can give you a better balance between travel and time outside the vehicle. Look at the daily sequence. If the cave is scheduled after a campsite move, check whether you still have time for the outdoor stops you care about. If it shares a day with the return to Cairo, ask what time you would be back and whether the rest of the route has room for delays. The number of advertised days is only the starting point for that decision.

## The Case for Skipping It

There's also the added cost to weigh. Because the cave sits outside the standard route, visiting it means extra vehicle time, a guide, and meals for the additional day — a real add-on on top of your base itinerary, not a stop you get for free along the way.

### Compare your best alternatives

Imagine that you have one afternoon to spare on your first trip to the area. You could use it to slow down at a favourite landscape, take photographs in softer light, spend more time at camp or include the cave if conditions allow. Rank those options before asking for a quote. If different people in your group want different things, name one priority you all want to protect and ask the guide to show how it fits.

## A Quick Way to Decide

- **How many days do you actually have?** Check the published day plan. A dedicated three-day journey can already include Jara; a short route without the cave should be compared like for like.
- **What's pulling you to the Western Desert in the first place?** If it's the landscape and camping, the cave is a genuine but optional bonus. If it's specifically the region's ancient history, it moves up your priority list.
- **Who's traveling with you?** Ask about the longest continuous stretch in the vehicle, walking conditions and any plan for a traveler who decides to stay outside the cave.

### Read the price alongside the schedule

Ask the organiser to identify which vehicle, guide, meals and nights are included and how the quote changes if you add or remove Jara. Check whether the amount is per person or for the group and whether a change in the route affects the total. Get the alternative in writing so you can compare like for like.

## How to compare three and five days

The listed three-day route already includes Jara Cave in the programme. Ask the team which stops are scheduled on the cave day, how much time is set aside for them and whether the planned campsite moves. The five-day programme combines the cave with the Black and White Deserts and Bahariya Oasis. Compare the overnight locations and time at each stop before deciding whether the extra days bring more of what you came to see.

Request two written routes for your group if you are undecided: a standard White Desert route and one that includes Jara Cave. Compare the original departure and return times, what is added or removed, vehicle hours, camp nights, guide services, food and whether permits are included. A difference in price only makes sense once you know which parts of the trip change.

If someone in your group needs shorter stretches in the vehicle, ask where the guide can plan breaks and which parts can be skipped. If the cave visit cannot go ahead, ask how the alternative route affects the nights already reserved. Keep the written update alongside the booking confirmation, especially if you have fixed travel plans after returning to Cairo.

- [Three-day Jara Cave camping programme](https://bedouintrails.com/en/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Five-day Jara Cave and Bahariya itinerary](https://bedouintrails.com/en/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## What to check before leaving Cairo

Ask the operator to confirm the route, current cave access and who handles the required permissions. Consult the current official advice for your audience and check the exact route rather than assuming the general White Desert guidance covers the cave. Entry, footing and conditions inside need to be checked for your departure. Ask what footwear or lighting the guide recommends and follow their instructions. Avoid touching the engravings or rock formations.

[Official travel guidance](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

Ask your guide about lighting, suitable footwear and water before departure.

### Ask for a dated example

If a tour page gives descriptions rather than a detailed timetable, ask the organiser to explain the expected sequence for your dates. A short reply covering pickup, camp, the cave window and drop-off makes the trip easier to compare and gives you a written reference if the route changes.

## Frequently Asked Questions

### Is Jara Cave open to the public?

Access depends on conditions and permissions. Ask the operator to verify the exact route before paying.

### Do I need to add an extra day to my trip?

You can compare a three-day programme that already lists it with a longer route. Ask for a dated schedule before setting aside a separate day.

### Is Jara Cave suitable for everyone?

Ask the guide to describe the entrance, surface and time in the vehicle. Confirm any mobility requirements and a fallback stop in advance.

## Still Deciding?

If you're planning a White Desert trip and weighing whether Jara Cave fits, talk to us before you book. We can tell you honestly whether it suits the itinerary, group, and timeframe you have in mind — and build it in properly if it does.

[Ask about adding Jara Cave](https://bedouintrails.com/en/journeys/3-days-black-and-white-desert-jara-cave-camp)`;

const CONTENT_AR = `# هل تستحق مغارة الجارة الإضافة إلى برنامج رحلتك في الصحراء البيضاء؟

مغارة الجارة تستحق الإضافة لو النقوش الصخرية سبب مهم في اختيارك للرحلة وتقدر تخصص وقتًا لمسارها. بدوين تريلز بتعرضها ضمن برنامجي ثلاثة وخمسة أيام. لو عندك يومان وتركيزك على التخييم والتكوينات البيضاء، خليك في المسار المعتاد. قبل الحجز أكّد إمكانية الدخول والتصاريح ووقت التنقل في البرنامج المختار.

هذا الدليل يقدّم النسخة الصريحة: ما الذي تتضمنه فعليًا زيارة مغارة الجارة، ولمن تناسب هذه الزيارة حقًا، وكيف تقرر إن كانت تستحق مكانًا في برنامج رحلتك أصلًا — أم أن ذلك اليوم الإضافي من الأفضل أن يُقضى في مكان آخر بالصحراء الغربية.

## مقارنة سريعة بين البرامج

| أولويتك | البرنامج الذي تقارنه |
| --- | --- |
| يومان للمناظر والتخييم | المسار المعتاد للصحراء البيضاء |
| ثلاثة أيام وزيارة مغارة مدرجة | تخييم الصحراء السوداء والبيضاء ومغارة الجارة |
| خمسة أيام للمغارة والصحراء والواحات | مغارة الجارة والواحات البحرية |

## ما الذي تضيفه المغارة إلى الرحلة؟

مغارة الجارة، وتُكتب أيضًا Djara، مغارة جيرية في الصحراء الغربية المصرية. وثّق الباحثون داخلها نقوشًا محفورة في الصخر تشمل أشكالًا بشرية وحيوانية. أهم ما يميزها في برنامج الصحراء البيضاء هو هذا الجانب الأثري؛ فهي محطة تتعلق بمن عاشوا في المنطقة، إلى جانب المحطات المعروفة بمناظرها وتكويناتها الطبيعية.

[الدراسة الأثرية لنقوش مغارة الجارة](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

اسأل عن نقطة الانطلاق في يوم زيارة المغارة، والوقت المتوقع داخل السيارة، ومكان التوقف قبل الدخول، والوقت المتاح للزيارة إذا كان الدخول ممكنًا. قد يبدأ هذا الجزء من مخيم أو نقطة مختلفة حسب ترتيب الليالي. اعتمد على الجدول المقترح لتواريخك، خصوصًا إذا كنت ستعود للقاهرة في موعد مرتبط بقطار أو رحلة طيران.

## الحجة لصالح إضافتها

أقوى حجة لصالح زيارة مغارة الجارة هي ندرتها. فهذه ليست محطة ضمن مسار الحافلات السياحية — فمعظم المسافرين الذين يزورون الصحراء البيضاء لا يسمعون عنها أصلًا، ناهيك عن زيارتها. وبالنسبة لأي شخص مهتم فعلًا بالتاريخ القديم، فإن الوقوف داخل غرفة تحمل جدرانها أشكالًا بشرية وحيوانية حُفرت في الصخر، هو نوع مختلف تمامًا من التجربة مقارنة بتصوير التكوينات الطباشيرية البيضاء، مهما كانت هذه التكوينات آسرة.

### متى تخدم الزيارة هدف الرحلة؟

المسار الأطول قد يتيح لك وقتًا أكبر خارج السيارة، لكن عدد الأيام وحده لا يكفي للحكم. راجع ترتيب يوم المغارة من أوله: هل ستتحرك من المخيم بعد الإفطار؟ هل عندك محطة ترغب في قضاء وقت أطول فيها؟ ولو زيارة المغارة في يوم الرجوع، اسأل عن الوقت المتوقع للوصول للقاهرة وما المرونة المتاحة إذا تغيّر المسار. الإجابات هتساعدك تقارن برنامجين على أساس اليوم الفعلي.

## الحجة لصالح تخطّيها

هناك أيضًا عامل التكلفة الذي يستحق التفكير فيه. فبما أن المغارة تقع خارج المسار المعتاد، تعني زيارتها وقت سيارة إضافيًا ومرشدًا ووجبات لليوم الإضافي — وهي إضافة حقيقية فوق سعر البرنامج الأساسي، وليست محطة "مجانية" على الطريق.

### وازن بينها وبين المحطات الأخرى

افترض أن لديك نصف يوم إضافي في أول زيارة للمنطقة. يمكنك استخدامه للمشي أو للتصوير قرب التكوينات البيضاء في ضوء أهدأ، أو للاستراحة في المخيم، أو لزيارة المغارة إذا كان المسار مناسبًا. حدّد أي تجربة تهم المجموعة قبل طلب عرض السعر. ولو لكل واحد من المسافرين اهتمام مختلف، اختاروا محطة أساسية لا تريدون حذفها، واطلبوا من المنسّق أن يوضح كيف يضعها في الجدول.

## طريقة سريعة لاتخاذ القرار

- **كم عدد الأيام المتاحة لديك فعليًا؟** اقرأ تفاصيل البرنامج اليومي. فيه مسار لثلاثة أيام يدرج الجارة بالفعل، فالمقارنة تكون بين المحطات الفعلية وما تقضيه من وقت فيها.
- **ما الذي يجذبك أصلًا إلى الصحراء الغربية؟** إذا كان المشهد الطبيعي والتخييم، فإن المغارة إضافة جيدة لكنها اختيارية. أما إذا كان اهتمامك منصبًا تحديدًا على التاريخ القديم للمنطقة، فإنها تتقدم في سلّم أولوياتك.
- **من يرافقك في الرحلة؟** اسأل عن أطول فترة متصلة داخل السيارة، وطبيعة الدخول، وما الذي يمكن أن يفعله من يفضل الانتظار خارج المغارة.

### اقرأ السعر إلى جانب جدول اليوم

اطلب بيانًا واضحًا للسيارة والمرشد والوجبات والليالي المشمولة في العرض. اسأل عن الفرق إذا أضفت المغارة أو استبدلتها بمحطة أخرى، وهل السعر إجمالي للمجموعة أو للفرد. من المفيد كذلك معرفة شروط التعديل قبل دفع المقدم، خصوصًا لو موعد العودة ثابت أو لو تتغير إمكانية الدخول. اطلب نسخة محدثة من البرنامج عند الاتفاق واحتفظ بها مع تفاصيل الحجز.

## إزاي تقارن برنامج الثلاثة والخمسة أيام؟

برنامج الثلاثة أيام المعروض يتضمن مغارة الجارة ضمن المسار. اسأل المنسّق عن ترتيب المحطات في يوم المغارة، ووقت التخييم، وهل سيتغير مكان المبيت أثناء الجولة. ويجمع برنامج الخمسة أيام بين المغارة والصحراء السوداء والبيضاء والواحات البحرية. قارن الليالي ووقت كل محطة لتعرف هل الأيام الإضافية تتوافق مع أولوياتك.

لو الاختيار مش واضح، اطلب نسختين مكتوبتين للمسار: برنامج الصحراء البيضاء المعتاد وبرنامج يتضمن الجارة. قارن مواعيد الاستلام والعودة، وعدد ساعات الطريق، وعدد ليالي التخييم، والوجبات، والمعدات، وأتعاب المرشد، وكيفية ترتيب التصاريح. بعد معرفة الفرق بين البرنامجين تقدر تحدد قيمة الزيادة في السعر وتقرر إيه المحطات اللي تستحق وقتك.

إذا كان معك مسافر يفضل فترات أقصر في السيارة، اطلب تحديد الوقفات المتاحة في هذا اليوم وما المحطات التي يمكن تعديلها. اسأل أيضًا عن البديل إذا تغيّرت إمكانية الدخول: هل يتغير مكان المخيم؟ وهل يتأثر وقت العودة؟ احتفظ بالإجابة بجوار تأكيد الحجز، وشاركها مع المجموعة قبل الدفع.

- [برنامج تخييم الصحراء البيضاء ومغارة الجارة لثلاثة أيام](https://bedouintrails.com/ar/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [برنامج مغارة الجارة والواحات البحرية لخمسة أيام](https://bedouintrails.com/ar/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## ما الذي تؤكده قبل مغادرة القاهرة؟

أكّد مع المنظّم المسار المسموح وإمكانية الدخول الحالية والمسؤول عن التصاريح. راجع إرشادات السفر الرسمية المناسبة لك وتحقق من خط الرحلة نفسه. اسأل المرشد عن الدخول وطبيعة الأرضية والإضاءة والأحذية المناسبة. اتبع توجيهاته وتجنب لمس النقوش أو التكوينات.

[إرشادات السفر الرسمية](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

اسأل المرشد قبل السفر عن الإضاءة والحذاء المناسب وما تحتاج إلى حمله من مياه.

### اطلب نموذجًا ليوم الزيارة حسب تاريخك

لو صفحة الرحلة فيها وصف للمحطات من غير جدول زمني واضح، اسأل عن شكل اليوم المقترح لتاريخك. ابدأ بمكان ووقت الاستلام، وبعدها اطلب تحديد أول محطة، والمدة التقريبية التي يقضيها الفريق في كل جزء من المسار، والفترة المخصصة للمغارة.

## الأسئلة الشائعة

### هل مغارة الجارة مفتوحة للزيارة العامة؟

الدخول يتوقف على ظروف المسار والتصاريح. أكّد مع المنظّم إمكانية الوصول في تاريخك قبل الدفع.

### هل أحتاج إلى إضافة يوم كامل لرحلتي؟

يمكنك المقارنة بين برنامج الثلاثة أيام الذي يدرجها بالفعل ومسار أطول. اطلب جدولاً واضحًا لتاريخك قبل تخصيص يوم إضافي.

### هل مغارة الجارة مناسبة للجميع؟

اسأل المرشد عن المدخل والأرضية والوقت داخل السيارة، وأخبره بأي احتياج للحركة، واتفقوا مسبقًا على محطة بديلة عند الحاجة.

## لا تزال مترددًا؟

إذا كنت تخطط لرحلة إلى الصحراء البيضاء وتفكر فيما إذا كانت مغارة الجارة تستحق الإضافة، تواصل معنا قبل الحجز. يمكننا أن نخبرك بصراحة إن كانت تناسب برنامج رحلتك ومجموعتك والإطار الزمني الذي تفكر فيه.

[استفسر عن إضافة مغارة الجارة](https://bedouintrails.com/ar/journeys/3-days-black-and-white-desert-jara-cave-camp)`;

const CONTENT_I18N = JSON.stringify({
  fr: `# La grotte de Jara mérite-t-elle une place dans votre itinéraire au Désert Blanc ?

Ajoutez la grotte de Jara si ses gravures préhistoriques justifient à vos yeux une étape à part. Bedouin Trails l'inscrit dans des circuits de trois et cinq jours. Si vous avez deux jours ou privilégiez le bivouac et les paysages, gardez le circuit classique du Désert Blanc. Faites confirmer l'accès, les autorisations et le trajet avant de réserver.

Ce guide se veut honnête : ce qu'implique réellement le détour par la grotte de Jara, à qui il convient vraiment, et comment décider s'il a sa place dans votre itinéraire — ou si cette journée supplémentaire serait mieux employée ailleurs dans le désert occidental.

## Comparer les itinéraires en bref

| Votre priorité | Programme à comparer |
| --- | --- |
| Deux jours, paysages et bivouac | Circuit classique du Désert Blanc |
| Trois jours, grotte au programme | Bivouac des déserts Noir et Blanc avec Jara |
| Cinq jours, grotte et séjour plus long | Jara et oasis de Bahariya |

## Ce que la grotte ajoute au voyage

La grotte de Jara, aussi appelée Djara, est une cavité calcaire du désert Occidental égyptien. Des archéologues y ont documenté des figures humaines et animales gravées dans la roche. Cet intérêt archéologique donne une autre dimension au voyage.

[Étude archéologique des gravures de Djara](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Demandez d'où part le véhicule le jour prévu, combien de temps il roule sur piste, où se font les pauses et combien de temps la visite dure si l'accès est possible. Cette partie du trajet peut commencer à un camp ou à une autre étape.

## Les arguments en faveur de ce détour

Le principal atout de la grotte de Jara, c'est sa rareté. Ce n'est pas une étape de circuit touristique classique. Pour quiconque s'intéresse réellement à l'histoire ancienne, se tenir dans une chambre ornée de figures humaines et animales gravées dans la roche est une expérience d'un tout autre ordre.

### Quand le détour trouve sa place

Un circuit plus long peut laisser davantage de temps hors du véhicule. Regardez l'ordre des étapes : si le trajet vers la grotte suit un changement de camp, la journée ménage-t-elle du temps pour les sites dont vous avez envie ? Si vous rentrez au Caire le même jour, demandez quelle marge est prévue pour le retour.

## Les arguments pour passer son tour

Il faut aussi tenir compte du coût supplémentaire. Comme la grotte se trouve hors du circuit habituel, la visiter implique du temps de véhicule en plus, un guide et des repas pour la journée additionnelle.

### Comparez ce que vous feriez de ce temps

Sur une première visite, un après-midi libre pourrait servir à observer les formations à une autre lumière, vous installer plus tôt au bivouac ou découvrir la grotte si les conditions le permettent.

## Un moyen rapide de trancher

- **Combien de jours avez-vous réellement devant vous ?** Regardez le détail du circuit.
- **Qu'est-ce qui vous attire d'abord dans le désert occidental ?** Si c'est le paysage et le camping, la grotte reste un vrai bonus, mais optionnel.
- **Qui vous accompagne ?** Demandez quelle est la plus longue portion en voiture et ce qui est prévu pour une personne qui préfère rester à l'extérieur.

### Lisez le devis avec le programme

Demandez quels transferts, repas, nuits et services du guide sont inclus. Faites inscrire les deux options et les conditions de modification sur le devis.

## Comparer trois et cinq jours

Le circuit de trois jours comprend déjà Jara dans le programme publié. Faites préciser l'ordre des étapes ce jour-là et le lieu de bivouac. Celui de cinq jours combine la grotte, les déserts Noir et Blanc et l'oasis de Bahariya.

- [Circuit de trois jours avec bivouac et grotte de Jara](https://bedouintrails.com/fr/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Circuit de cinq jours avec Jara et l'oasis de Bahariya](https://bedouintrails.com/fr/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## Avant de partir du Caire

Faites confirmer l'itinéraire autorisé, l'accès du jour et les démarches par l'organisateur. Demandez au guide de préciser l'entrée, le sol, les chaussures et l'éclairage recommandés. Suivez ses consignes et évitez de toucher les gravures ou les formations.

[Conseils officiels aux voyageurs](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Questions fréquentes

### La grotte de Jara est-elle ouverte au public ?

L'accès dépend des conditions et des autorisations. Faites vérifier le trajet et votre date avant de payer.

### Dois-je ajouter une journée entière à mon voyage ?

Comparez le circuit de trois jours qui l'inclut déjà à un circuit plus long. Demandez un déroulé pour votre date avant de réserver une journée supplémentaire.

### La grotte de Jara convient-elle à tout le monde ?

Interrogez le guide sur l'entrée, le sol et le temps passé en voiture. Signalez vos besoins de mobilité et discutez d'un arrêt de remplacement.

## Encore indécis ?

Si vous préparez un voyage au Désert Blanc et que vous vous demandez si la grotte de Jara a sa place, parlez-nous-en avant de réserver.

[Se renseigner sur l'étape à Jara](https://bedouintrails.com/fr/journeys/3-days-black-and-white-desert-jara-cave-camp)`,

  de: `# Lohnt sich die Jara-Höhle als Ergänzung zu Ihrer Weiße-Wüste-Route?

Planen Sie die Jara-Höhle ein, wenn Ihnen die prähistorischen Felsgravuren einen eigenen Streckenabschnitt wert sind. Bedouin Trails führt sie im Drei- und im Fünftagesprogramm auf. Bei zwei Tagen oder wenn Landschaft und Camp im Vordergrund stehen, passt die klassische Route durch die Weiße Wüste besser. Lassen Sie Zugang, Genehmigungen und Fahrstrecke vorab bestätigen.

Dieser Guide liefert die ehrliche Version: Was der Abstecher zur Jara-Höhle tatsächlich bedeutet, wem er wirklich entspricht, und wie Sie entscheiden, ob er überhaupt in Ihre Reiseroute gehört.

## Reiserouten auf einen Blick

| Ihre Priorität | Passendes Vergleichsangebot |
| --- | --- |
| Zwei Tage für Landschaft und Camp | Klassische Weiße Wüste |
| Drei Tage mit eingeplantem Höhlenbesuch | Schwarze und Weiße Wüste mit Jara |
| Fünf Tage mit Höhle und Oase | Jara und Bahariya |

## Was die Höhle zur Reise beiträgt

Jara, auch Djara, ist eine Kalksteinhöhle in der Westlichen Wüste Ägyptens. Archäologen haben dort in den Fels geritzte menschliche und tierische Figuren dokumentiert. Die Gravuren sind der Grund für den Abstecher.

[Archäologische Studie zu den Gravuren von Djara](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Fragen Sie, wo die Fahrt an diesem Tag beginnt, wie lange Sie auf der Piste unterwegs sind und wie viel Zeit für die Besichtigung bleibt, sofern der Zugang möglich ist.

## Die Argumente dafür

Das stärkste Argument für die Jara-Höhle ist ihre Seltenheit. Sie ist kein Stopp auf der Reisebus-Route. Für alle, die sich wirklich für alte Geschichte interessieren, ist es ein ganz anderes Erlebnis, in einer Kammer mit menschlichen und tierischen Figuren zu stehen, die in den Fels geritzt wurden.

### Wann der Abstecher gut in den Ablauf passt

Eine längere Tour kann mehr Zeit außerhalb des Autos lassen. Wenn Sie am Höhlentag auch das Camp wechseln, fragen Sie, wann Sie ankommen und welche Stationen unterwegs Zeit bekommen.

## Die Argumente dagegen

Hinzu kommt der zusätzliche Kostenfaktor. Da die Höhle außerhalb der Standardroute liegt, bedeutet ein Besuch zusätzliche Fahrzeugzeit, einen Guide und Verpflegung für den zusätzlichen Tag.

### Überlegen Sie, wofür Sie die Zeit lieber nutzen

Bei einer ersten Reise könnten Sie einen freien Nachmittag auch für einen Spaziergang zwischen den Kreidefelsen oder für Fotos im Abendlicht nutzen.

## Eine schnelle Entscheidungshilfe

- **Wie viele Tage haben Sie tatsächlich zur Verfügung?** Lesen Sie den Tagesplan.
- **Was zieht Sie überhaupt in die Westliche Wüste?** Geht es um Landschaft und Camping, bleibt die Höhle ein echter, aber optionaler Bonus.
- **Wer reist mit Ihnen?** Fragen Sie nach der längsten Etappe im Auto.

### Vergleichen Sie Preis und Leistungen gemeinsam

Klären Sie, welche Fahrten, Mahlzeiten, Nächte und Führungen im Angebot stehen. Lassen Sie sich die Alternative und die Umbuchungsbedingungen schriftlich nennen.

## Drei und fünf Tage vergleichen

Im veröffentlichten Dreitagesprogramm ist die Höhle bereits aufgeführt. Das Fünftagesprogramm verbindet Jara mit der Schwarzen und Weißen Wüste und der Oase Bahariya.

- [Dreitägige Campingtour mit Jara-Höhle](https://bedouintrails.com/de/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Fünftägige Reise zur Jara-Höhle und zur Oase Bahariya](https://bedouintrails.com/de/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## Vor der Abfahrt aus Kairo klären

Prüfen Sie Hinweise, zugelassene Strecke und aktuellen Höhlenzugang für Ihre Reisedaten. Lassen Sie Eingang, Untergrund, Schuhe und Beleuchtung mit dem Guide besprechen. Folgen Sie seinen Anweisungen und berühren Sie weder Gravuren noch Felsformationen.

[Offizielle Reisehinweise](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Häufig gestellte Fragen

### Ist die Jara-Höhle öffentlich zugänglich?

Der Zugang hängt von den Bedingungen und Genehmigungen ab. Lassen Sie Strecke und Datum vor der Zahlung prüfen.

### Muss ich meiner Reise einen zusätzlichen Tag hinzufügen?

Vergleichen Sie die Dreitagestour, in der Jara bereits steht, mit der längeren Route. Fragen Sie nach dem Tagesablauf für Ihr Datum.

### Ist die Jara-Höhle für jeden geeignet?

Lassen Sie sich Eingang, Boden und Fahrtzeit beschreiben. Nennen Sie Anforderungen an die Mobilität und klären Sie einen möglichen Ersatzstopp.

## Noch unentschlossen?

Wenn Sie eine Reise durch die Weiße Wüste planen und abwägen, ob die Jara-Höhle dazu passt, sprechen Sie mit uns, bevor Sie buchen.

[Abstecher zur Jara-Höhle anfragen](https://bedouintrails.com/de/journeys/3-days-black-and-white-desert-jara-cave-camp)`,

  es: `# ¿Merece la pena añadir la Cueva de Jara a tu itinerario del Desierto Blanco?

Añade la cueva de Jara si los grabados prehistóricos justifican dedicar tiempo a un tramo aparte. Bedouin Trails la incluye en itinerarios de tres y cinco días. Con dos días, o si buscas paisajes y una noche de acampada, conserva la ruta clásica del Desierto Blanco. Confirma el acceso, los permisos y los desplazamientos antes de reservar.

Esta guía es la versión honesta: lo que realmente implica el desvío a la Cueva de Jara, a quién le conviene de verdad, y cómo decidir si merece un lugar en tu itinerario.

## Comparación rápida de itinerarios

| Tu prioridad | Programa que conviene comparar |
| --- | --- |
| Dos días, paisaje y acampada | Ruta clásica del Desierto Blanco |
| Tres días, cueva ya incluida | Desiertos Negro y Blanco con Jara |
| Cinco días, cueva y oasis | Jara y Bahariya |

## Lo que aporta la cueva al viaje

Jara, también conocida como Djara, es una cueva caliza del desierto occidental egipcio. Los arqueólogos han documentado allí figuras humanas y animales grabadas en la roca.

[Estudio arqueológico de los grabados de Djara](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Pregunta desde dónde se sale el día de la cueva, cuánto tiempo se pasa en pista y cuánto dura la visita si se puede entrar.

## A favor de añadirla

El argumento más fuerte a favor de la Cueva de Jara es su rareza. No es una parada de circuito turístico de autobús. Para cualquiera realmente atraído por la historia antigua, estar de pie en una cámara con figuras grabadas en la roca es un tipo de experiencia distinto a fotografiar formaciones de caliza blanca.

### Cuándo encaja el desvío en el día

Una ruta más larga puede dejar más tiempo fuera del vehículo. Si el tramo a la cueva coincide con un cambio de campamento, comprueba cuánto tiempo quedará para los paisajes que quieres ver.

## A favor de saltársela

También hay que sopesar el coste añadido. Como la cueva queda fuera de la ruta estándar, visitarla implica más tiempo de vehículo, un guía y las comidas del día extra.

### Compara qué harías con ese tiempo

En tu primera visita, una tarde libre también puede servir para fotografiar las formaciones con otra luz o llegar antes al campamento.

## Una forma rápida de decidir

- **¿Cuántos días tienes realmente?** Consulta el programa de cada día.
- **¿Qué es lo que te atrae del desierto occidental en primer lugar?** Si es el paisaje y el camping, la cueva es un bonus genuino pero opcional.
- **¿Quién viaja contigo?** Pregunta por el tramo seguido más largo en coche.

### Lee el presupuesto junto con el itinerario

Pregunta qué vehículo, traslados, comidas y noches entran en el precio. Pide que las dos propuestas queden por escrito.

## Comparar tres y cinco días

La ruta publicada de tres días ya incluye Jara. La de cinco días combina la cueva con los desiertos Negro y Blanco y el oasis de Bahariya.

- [Ruta de tres días con acampada y cueva de Jara](https://bedouintrails.com/es/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Ruta de cinco días con Jara y el oasis de Bahariya](https://bedouintrails.com/es/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## Qué confirmar antes de salir de El Cairo

Revisa las recomendaciones oficiales y pide al operador que confirme la ruta autorizada, el acceso actual y quién tramita los permisos. Sigue sus indicaciones y evita tocar los grabados o las formaciones.

[Recomendaciones oficiales de viaje](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Preguntas frecuentes

### ¿Está la Cueva de Jara abierta al público?

El acceso depende de las condiciones y de las autorizaciones. Confirma la ruta y tu fecha con el operador antes de pagar.

### ¿Necesito añadir un día extra a mi viaje?

Compara el programa de tres días que ya la incluye con uno más largo. Pide un itinerario fechado antes de reservar un día adicional.

### ¿Es la Cueva de Jara adecuada para todo el mundo?

Pide al guía que describa la entrada, el suelo y las horas de coche. Comunica cualquier necesidad de movilidad y pregunta por una parada alternativa.

## ¿Aún indeciso?

Si estás planeando un viaje al Desierto Blanco y valorando si la Cueva de Jara encaja, habla con nosotros antes de reservar.

[Consulta por la visita a Jara](https://bedouintrails.com/es/journeys/3-days-black-and-white-desert-jara-cave-camp)`,

  it: `# Vale la pena aggiungere la Grotta di Jara al tuo itinerario nel Deserto Bianco?

Aggiungi la grotta di Jara se i suoi graffiti preistorici meritano una tappa dedicata. Bedouin Trails la indica nei programmi di tre e cinque giorni. Con due giorni, o se cerchi soprattutto il paesaggio e una notte al campo, scegli l'itinerario classico del Deserto Bianco. Verifica accesso, permessi e trasferimenti prima di prenotare.

Questa guida è la versione onesta: cosa comporta realmente la deviazione verso la Grotta di Jara, a chi si addice davvero e come decidere se merita un posto nel tuo itinerario.

## Gli itinerari in breve

| Priorità | Programma da confrontare |
| --- | --- |
| Due giorni per paesaggio e campeggio | Percorso classico del Deserto Bianco |
| Tre giorni con la grotta già prevista | Campo nei deserti Nero e Bianco con Jara |
| Cinque giorni con grotta e oasi | Jara e Bahariya |

## Cosa aggiunge la grotta

Jara, detta anche Djara, è una grotta calcarea nel Deserto Occidentale egiziano. Gli archeologi vi hanno documentato figure umane e animali incise nella roccia.

[Studio archeologico delle incisioni di Djara](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Chiedi da dove parte il veicolo quel giorno, quanto tempo trascorrerai sulle piste e quanto tempo è previsto all'interno se l'accesso è possibile.

## A favore dell'aggiunta

L'argomento più forte a favore della Grotta di Jara è la sua rarità. Non è una tappa da circuito turistico di massa. Per chiunque sia davvero attratto dalla storia antica, trovarsi in una camera con figure umane e animali incise nella roccia è un tipo di esperienza diverso dal fotografare le suggestive formazioni di gesso bianco.

### Quando la deviazione trova spazio nella giornata

Un viaggio più lungo può lasciare più tempo fuori dal veicolo. Se il tratto verso la grotta coincide con un cambio di campo, chiedi quanto tempo resterà per i paesaggi che vuoi vedere.

## A favore di saltarla

C'è anche il costo aggiuntivo da considerare. Poiché la grotta si trova fuori dal percorso standard, visitarla comporta più tempo di veicolo, una guida e i pasti per la giornata extra.

### Scegli come usare il tempo disponibile

Alla prima visita, puoi dedicare un pomeriggio a fotografare le formazioni con una luce diversa, arrivare prima al campo o visitare la grotta se l'accesso è possibile.

## Un modo rapido per decidere

- **Quanti giorni hai davvero a disposizione?** Leggi le tappe giorno per giorno.
- **Cosa ti attira innanzitutto nel deserto occidentale?** Se è il paesaggio e il campeggio, la grotta resta un bonus genuino ma facoltativo.
- **Chi viaggia con te?** Chiedi quanto dura il tratto più lungo in auto.

### Leggi insieme il preventivo e l'itinerario

Chiedi quali trasferimenti, pasti, notti e servizi della guida sono compresi e come cambia il costo se Jara viene aggiunta o sostituita.

## Come confrontare tre e cinque giorni

Jara compare già nell'itinerario pubblicato di tre giorni. L'alternativa di cinque giorni comprende la grotta, i deserti Nero e Bianco e l'oasi di Bahariya.

- [Programma di tre giorni con la grotta di Jara](https://bedouintrails.com/it/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Viaggio di cinque giorni con Jara e Bahariya](https://bedouintrails.com/it/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## Prima di partire dal Cairo

Leggi le indicazioni ufficiali aggiornate per la tua destinazione. Chiedi all'organizzatore di verificare il percorso autorizzato, l'accesso e chi gestisce i permessi. Segui le sue indicazioni ed evita di toccare incisioni e formazioni.

[Indicazioni ufficiali di viaggio](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Domande frequenti

### La Grotta di Jara è aperta al pubblico?

L'accesso dipende dalle condizioni e dalle autorizzazioni. Fai verificare percorso e data prima del pagamento.

### Devo aggiungere una giornata in più al mio viaggio?

Confronta i tre giorni che la prevedono già con il programma più lungo. Chiedi il calendario per la data scelta prima di aggiungere un altro giorno.

### La Grotta di Jara è adatta a tutti?

Chiedi come sono l'ingresso e il fondo e quanto durerà il tragitto. Segnala eventuali esigenze di mobilità e concorda una sosta alternativa.

## Ancora indeciso?

Se stai pianificando un viaggio nel Deserto Bianco e stai valutando se la Grotta di Jara si adatti al tuo programma, parlane con noi prima di prenotare.

[Chiedi informazioni sulla tappa a Jara](https://bedouintrails.com/it/journeys/3-days-black-and-white-desert-jara-cave-camp)`,

  nl: `# Is de Jara-grot de moeite waard om toe te voegen aan je Witte Woestijn-route?

Voeg de Jara-grot toe als je voor prehistorische rotsgravures graag een apart deel van je woestijntocht inplant. Bedouin Trails vermeldt de grot in de drie- en vijfdaagse programma's. Heb je twee dagen of kom je vooral om te kamperen en het landschap te zien, kies dan de klassieke route. Controleer toegang, vergunningen en rijtijden voor je boekt.

Deze gids is de eerlijke versie: wat de omweg naar de Jara-grot werkelijk inhoudt, voor wie hij echt geschikt is, en hoe je bepaalt of hij thuishoort in je reisroute.

## Routes in een oogopslag

| Jouw prioriteit | Welke route vergelijken? |
| --- | --- |
| Twee dagen voor landschap en kamperen | Klassieke Witte Woestijn |
| Drie dagen met grot op het programma | Zwarte en Witte Woestijn met Jara |
| Vijf dagen met grot en oase | Jara en Bahariya |

## Wat de grot aan de reis toevoegt

Jara, ook geschreven als Djara, is een kalksteengrot in de Westelijke Woestijn van Egypte. Archeologen hebben daar menselijke en dierlijke figuren beschreven die in de rotsen zijn gegraveerd.

[Archeologisch onderzoek naar de gravures van Djara](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Vraag waar de rit die dag begint, hoe lang je over onverharde wegen rijdt en hoeveel tijd er overblijft voor een bezoek als toegang mogelijk is.

## De argumenten vóór

Het sterkste argument vóór de Jara-grot is haar zeldzaamheid. Dit is geen stop op een toeristenbusroute. Voor wie oprecht geïnteresseerd is in oude geschiedenis, is het staan in een kamer met menselijke en dierlijke figuren die in de rots zijn gegraveerd een heel ander soort ervaring.

### Wanneer de omweg in je reisschema past

Een langere reis kan meer tijd buiten de auto opleveren. Als je na de grot onderweg bent naar een ander kamp, vraag dan hoeveel tijd je bij de andere stops hebt.

## De argumenten tegen

Er is ook de extra kostenafweging. Omdat de grot buiten de standaardroute ligt, betekent een bezoek extra voertuigtijd, een gids en maaltijden voor de extra dag.

### Waar je die tijd anders aan besteedt

Tijdens een eerste reis kun je een vrije middag ook gebruiken voor foto's bij ander licht of extra tijd in het kamp.

## Een snelle manier om te beslissen

- **Hoeveel dagen heb je daadwerkelijk?** Lees de route per dag.
- **Wat trekt je in de eerste plaats naar de westelijke woestijn?** Als het landschap en kamperen is, blijft de grot een echte, maar optionele bonus.
- **Wie reist er met je mee?** Vraag hoe lang je maximaal achtereen in de auto zit.

### Leg het programma naast de prijs

Vraag welke ritten, maaltijden, nachten en gidsdiensten bij de offerte horen. Vraag de twee offertes en de voorwaarden voor een wijziging op papier.

## Drie en vijf dagen vergelijken

De gepubliceerde driedaagse tocht noemt de Jara-grot al. De vijfdaagse route combineert de grot met de Zwarte en Witte Woestijn en de oase van Bahariya.

- [Driedaagse kampeerroute met de Jara-grot](https://bedouintrails.com/nl/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Vijfdaagse tocht met Jara en Bahariya](https://bedouintrails.com/nl/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## Vóór vertrek uit Caïro

Lees de actuele officiële reisadviezen. Vraag de organisator om te bevestigen welke route is toegestaan, of de grot toegankelijk is en wie vergunningen regelt. Raak gravures en rotsformaties niet aan.

[Officieel reisadvies](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Veelgestelde vragen

### Is de Jara-grot open voor publiek?

Toegang hangt af van omstandigheden en vergunningen. Laat je organisator de route voor jouw datum controleren voordat je betaalt.

### Moet ik een extra dag aan mijn reis toevoegen?

Vergelijk de driedaagse route waarop de grot al staat met een langere reis. Vraag een concreet dagschema voordat je een extra dag vrijhoudt.

### Is de Jara-grot geschikt voor iedereen?

Vraag hoe de ingang en ondergrond eruitzien en hoe lang de rit duurt. Geef aan welke toegankelijkheid je nodig hebt en vraag naar een alternatieve stop.

## Nog twijfel?

Als je een reis naar de Witte Woestijn plant en overweegt of de Jara-grot erbij past, neem dan contact met ons op voordat je boekt.

[Vraag naar de extra etappe bij Jara](https://bedouintrails.com/nl/journeys/3-days-black-and-white-desert-jara-cave-camp)`,

  pt: `# Vale a pena adicionar a Caverna de Jara ao seu itinerário no Deserto Branco?

Inclua a Caverna de Jara se as gravuras pré-históricas justificarem uma etapa à parte no seu roteiro. A Bedouin Trails lista a caverna em programas de três e cinco dias. Se você tem dois dias ou prioriza a paisagem e o acampamento, fique com o roteiro clássico. Confirme acesso, autorizações e trajeto antes de reservar.

Este guia é a versão honesta: o que o desvio até à Caverna de Jara realmente implica, a quem convém de facto, e como decidir se merece um lugar no seu itinerário.

## Comparação rápida dos roteiros

| Sua prioridade | Programa para comparar |
| --- | --- |
| Dois dias para paisagens e acampamento | Roteiro clássico do Deserto Branco |
| Três dias com a caverna no programa | Desertos Negro e Branco com Jara |
| Cinco dias com caverna e oásis | Jara e Bahariya |

## O que a caverna acrescenta

Jara, também conhecida como Djara, é uma caverna de calcário no Deserto Ocidental egípcio. Arqueólogos documentaram ali figuras humanas e animais gravadas na rocha.

[Estudo arqueológico das gravuras de Djara](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

Pergunte de onde sai o veículo no dia da visita, quanto tempo de estrada de terra está previsto e quanto dura a parada se a entrada estiver disponível.

## Os argumentos a favor

O argumento mais forte a favor da Caverna de Jara é a sua raridade. Não é uma parada de circuito turístico de ônibus. Para quem é genuinamente atraído pela história antiga, estar numa câmara com figuras humanas e animais gravadas na rocha é um tipo de experiência bem diferente de fotografar as impressionantes formações de calcário branco.

### Quando o desvio encaixa na programação

Uma viagem mais longa pode dar mais tempo fora do carro. Se o trajeto até a caverna coincidir com uma mudança de acampamento, pergunte quanto tempo ainda haverá para as outras paradas.

## Os argumentos para não a incluir

Há também o custo adicional a ponderar. Como a caverna fica fora da rota padrão, visitá-la implica mais tempo de veículo, um guia e as refeições do dia extra.

### Compare com outras formas de usar o tempo

Em uma primeira visita, uma tarde extra poderia servir para fotografar as formações sob outra luz ou chegar mais cedo ao acampamento.

## Uma forma rápida de decidir

- **Quantos dias tem realmente disponíveis?** Veja a programação de cada dia.
- **O que o atrai, em primeiro lugar, ao deserto ocidental?** Se é a paisagem e o campismo, a caverna continua a ser um bónus genuíno, mas opcional.
- **Quem viaja consigo?** Pergunte quanto tempo dura o trecho de carro sem pausa.

### Confira preço e roteiro juntos

Pergunte quais traslados, refeições, noites e serviços de guia estão incluídos. Peça as duas propostas e as condições de alteração por escrito.

## Como comparar três e cinco dias

O roteiro publicado de três dias já indica Jara. O de cinco dias combina a caverna, os desertos Negro e Branco e o oásis de Bahariya.

- [Roteiro de três dias com a Caverna de Jara](https://bedouintrails.com/pt/journeys/3-days-black-and-white-desert-jara-cave-camp)
- [Roteiro de cinco dias com Jara e o oásis de Bahariya](https://bedouintrails.com/pt/journeys/5-days-black-desert-white-desert-al-jarah-cave-and-bahariya-oasis-program)

## Antes de sair do Cairo

Consulte as orientações oficiais atualizadas e peça que o organizador confirme o trajeto autorizado, o acesso à caverna e as licenças. Siga as instruções da equipe e evite tocar nas gravuras ou nas formações rochosas.

[Orientações oficiais de viagem](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Perguntas frequentes

### A Caverna de Jara está aberta ao público?

O acesso depende das condições e das autorizações. Peça ao organizador que confirme a data e o trajeto antes do pagamento.

### Preciso de adicionar um dia extra à minha viagem?

Compare o roteiro de três dias que já inclui a caverna com um mais longo. Peça o cronograma para sua data antes de separar um dia adicional.

### A Caverna de Jara é adequada para todos?

Pergunte como são a entrada e o piso e quanto tempo dura o percurso. Informe necessidades de mobilidade e peça uma parada alternativa.

## Ainda indeciso?

Se está a planear uma viagem ao Deserto Branco e a ponderar se a Caverna de Jara se encaixa, fale connosco antes de reservar.

[Consulte sobre a visita à Caverna de Jara](https://bedouintrails.com/pt/journeys/3-days-black-and-white-desert-jara-cave-camp)`,

  zh: `# 贾拉洞穴值得加入你的白沙漠行程吗？

如果你很想看史前岩刻，而且愿意单独安排一段沙漠车程，可以考虑加入贾拉洞穴。Bedouin Trails 的三日和五日行程都列有该洞穴。如果只有两天，或者主要想看白色岩层和在营地过夜，经典白沙漠路线更合适。预订前要核实开放情况、许可和当天路线。

这篇指南给出的是诚实的版本：前往贾拉洞穴的这段绕路究竟意味着什么，它真正适合谁，以及你该如何判断它是否值得出现在你的行程里。

## 路线对照

| 旅行重点 | 可比较的路线 |
| --- | --- |
| 两天，看风景与露营 | 经典白沙漠路线 |
| 三天，已列洞穴参观 | 黑白沙漠露营与贾拉洞穴 |
| 五天，增加沙漠与绿洲停留 | 贾拉与巴哈里亚绿洲 |

## 贾拉洞穴给旅程增加了什么？

贾拉洞穴也写作 Djara，是埃及西部沙漠的石灰岩洞穴。考古研究记录了洞内刻在岩石上的人物和动物图案。

[贾拉洞穴岩刻的考古研究](https://www.persee.fr/doc/arnil_1161-0492_2009_num_19_1_979)

问清楚前往洞穴当天从哪里出发、在土路上需要坐多久的车，以及可以进入时洞内预留多少时间。

## 支持加入行程的理由

支持贾拉洞穴最有力的理由是它的稀有性。这并不是旅游大巴路线上的一站。对真正被古代历史吸引的人来说，站在一个有人物和动物岩刻的洞室里，是一种与拍摄白色粉笔状岩层截然不同的体验。

### 什么时候适合把洞穴放进行程？

更长的路线有机会留出更多下车活动的时间。如果参观洞穴和更换营地在同一天，问清其他景点还能停留多久。

## 支持跳过它的理由

还需要权衡额外的成本。由于这座洞穴位于标准路线之外，前往参观意味着需要额外的车程时间、一位向导，以及额外一天的餐食。

### 用同一段空闲时间做比较

第一次去白沙漠时，一个空出来的下午也可以用来在不同光线下拍白色岩层、早点到营地休息，或前往贾拉看岩刻。

## 快速决定的方法

- **你实际拥有多少天？** 先阅读行程表。
- **最初吸引你前往西部沙漠的是什么？** 如果是风景和露营，洞穴仍是一个真实但可选的加分项。
- **谁和你一起出行？** 问最长一段连续坐车需要多久。

### 把报价和行程放在一起核对

询问报价包括哪些车辆接送、餐饮、住宿和向导服务。让旅行社把两个方案和改期条件写下来。

## 怎么比较三日和五日行程？

公开的三日行程已经列有贾拉洞穴。五日行程则安排了洞穴、黑白沙漠和巴哈里亚绿洲。

- [包含贾拉洞穴的三日露营行程](https://bedouintrails.com/zh/journeys/3-days-black-and-white-desert-jara-cave-camp)

## 离开开罗前要确认哪些事项？

查阅适用于你的最新官方旅行提示，请旅行社确认实际可走的线路、洞穴是否可以进入、由谁办理许可。遵守现场说明，避免触摸岩刻和岩石构造。

[中国驻埃及使馆旅游安全指南](https://eg.china-embassy.gov.cn/chn/lsfw/20180513/202509/t20250911_11706283.htm)

## 常见问题

### 贾拉洞穴对公众开放吗？

能否进入取决于当天条件和许可。付款前请旅行社核对具体路线和日期。

### 我需要为行程额外增加一天吗？

可以对比已经列有洞穴的三日路线和更长行程。先按出行日期索取安排，再决定是否额外留出一天。

### 贾拉洞穴适合所有人吗？

问向导实际入口、地面和车程，说明同行人的行动需求，并事先问明无法参观时可以改去哪一站。

## 还在犹豫？

如果你正在计划一趟白沙漠之旅，并在考虑贾拉洞穴是否适合加入，不妨在预订前先和我们聊聊。

[咨询贾拉洞穴行程](https://bedouintrails.com/zh/journeys/3-days-black-and-white-desert-jara-cave-camp)`,
});

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  {
    sort_order: 1,
    question_en: "Is Jara Cave open to the public?",
    question_ar: "هل مغارة الجارة مفتوحة للزيارة العامة؟",
    question_i18n: JSON.stringify({
      fr: "La grotte de Jara est-elle ouverte au public ?",
      de: "Ist die Jara-Höhle öffentlich zugänglich?",
      es: "¿Está la Cueva de Jara abierta al público?",
      it: "La Grotta di Jara è aperta al pubblico?",
      nl: "Is de Jara-grot open voor publiek?",
      pt: "A Caverna de Jara está aberta ao público?",
      zh: "贾拉洞穴对公众开放吗？",
    }),
    answer_en: "Access depends on conditions and permissions. Ask the operator to verify the exact route before paying.",
    answer_ar: "الدخول يتوقف على ظروف المسار والتصاريح. أكّد مع المنظّم إمكانية الوصول في تاريخك قبل الدفع.",
    answer_i18n: JSON.stringify({
      fr: "L'accès dépend des conditions et des autorisations. Faites vérifier le trajet et votre date avant de payer.",
      de: "Der Zugang hängt von den Bedingungen und Genehmigungen ab. Lassen Sie Strecke und Datum vor der Zahlung prüfen.",
      es: "El acceso depende de las condiciones y de las autorizaciones. Confirma la ruta y tu fecha con el operador antes de pagar.",
      it: "L'accesso dipende dalle condizioni e dalle autorizzazioni. Fai verificare percorso e data prima del pagamento.",
      nl: "Toegang hangt af van omstandigheden en vergunningen. Laat je organisator de route voor jouw datum controleren voordat je betaalt.",
      pt: "O acesso depende das condições e das autorizações. Peça ao organizador que confirme a data e o trajeto antes do pagamento.",
      zh: "能否进入取决于当天条件和许可。付款前请旅行社核对具体路线和日期。",
    }),
  },
  {
    sort_order: 2,
    question_en: "Do I need to add an extra day to my trip?",
    question_ar: "هل أحتاج إلى إضافة يوم كامل لرحلتي؟",
    question_i18n: JSON.stringify({
      fr: "Dois-je ajouter une journée entière à mon voyage ?",
      de: "Muss ich meiner Reise einen zusätzlichen Tag hinzufügen?",
      es: "¿Necesito añadir un día extra a mi viaje?",
      it: "Devo aggiungere una giornata in più al mio viaggio?",
      nl: "Moet ik een extra dag aan mijn reis toevoegen?",
      pt: "Preciso de adicionar um dia extra à minha viagem?",
      zh: "我需要为行程额外增加一天吗？",
    }),
    answer_en: "You can compare a three-day programme that already lists it with a longer route. Ask for a dated schedule before setting aside a separate day.",
    answer_ar: "يمكنك المقارنة بين برنامج الثلاثة أيام الذي يدرجها بالفعل ومسار أطول. اطلب جدولاً واضحًا لتاريخك قبل تخصيص يوم إضافي.",
    answer_i18n: JSON.stringify({
      fr: "Comparez le circuit de trois jours qui l'inclut déjà à un circuit plus long. Demandez un déroulé pour votre date avant de réserver une journée supplémentaire.",
      de: "Vergleichen Sie die Dreitagestour, in der Jara bereits steht, mit der längeren Route. Fragen Sie nach dem Tagesablauf für Ihr Datum.",
      es: "Compara el programa de tres días que ya la incluye con uno más largo. Pide un itinerario fechado antes de reservar un día adicional.",
      it: "Confronta i tre giorni che la prevedono già con il programma più lungo. Chiedi il calendario per la data scelta prima di aggiungere un altro giorno.",
      nl: "Vergelijk de driedaagse route waarop de grot al staat met een langere reis. Vraag een concreet dagschema voordat je een extra dag vrijhoudt.",
      pt: "Compare o roteiro de três dias que já inclui a caverna com um mais longo. Peça o cronograma para sua data antes de separar um dia adicional.",
      zh: "可以对比已经列有洞穴的三日路线和更长行程。先按出行日期索取安排，再决定是否额外留出一天。",
    }),
  },
  {
    sort_order: 3,
    question_en: "Is Jara Cave suitable for everyone?",
    question_ar: "هل مغارة الجارة مناسبة للجميع؟",
    question_i18n: JSON.stringify({
      fr: "La grotte de Jara convient-elle à tout le monde ?",
      de: "Ist die Jara-Höhle für jeden geeignet?",
      es: "¿Es la Cueva de Jara adecuada para todo el mundo?",
      it: "La Grotta di Jara è adatta a tutti?",
      nl: "Is de Jara-grot geschikt voor iedereen?",
      pt: "A Caverna de Jara é adequada para todos?",
      zh: "贾拉洞穴适合所有人吗？",
    }),
    answer_en: "Ask the guide to describe the entrance, surface and time in the vehicle. Confirm any mobility requirements and a fallback stop in advance.",
    answer_ar: "اسأل المرشد عن المدخل والأرضية والوقت داخل السيارة، وأخبره بأي احتياج للحركة، واتفقوا مسبقًا على محطة بديلة عند الحاجة.",
    answer_i18n: JSON.stringify({
      fr: "Interrogez le guide sur l'entrée, le sol et le temps passé en voiture. Signalez vos besoins de mobilité et discutez d'un arrêt de remplacement.",
      de: "Lassen Sie sich Eingang, Boden und Fahrtzeit beschreiben. Nennen Sie Anforderungen an die Mobilität und klären Sie einen möglichen Ersatzstopp.",
      es: "Pide al guía que describa la entrada, el suelo y las horas de coche. Comunica cualquier necesidad de movilidad y pregunta por una parada alternativa.",
      it: "Chiedi come sono l'ingresso e il fondo e quanto durerà il tragitto. Segnala eventuali esigenze di mobilità e concorda una sosta alternativa.",
      nl: "Vraag hoe de ingang en ondergrond eruitzien en hoe lang de rit duurt. Geef aan welke toegankelijkheid je nodig hebt en vraag naar een alternatieve stop.",
      pt: "Pergunte como são a entrada e o piso e quanto tempo dura o percurso. Informe necessidades de mobilidade e peça uma parada alternativa.",
      zh: "问向导实际入口、地面和车程，说明同行人的行动需求，并事先问明无法参观时可以改去哪一站。",
    }),
  },
];

// ── main ──────────────────────────────────────────────────────────────────────
async function main() {
  const existing = await sql`SELECT id FROM blogs WHERE slug = ${SLUG} LIMIT 1`;

  let blogId;
  if (existing.length > 0) {
    blogId = existing[0].id;
    console.log(`Updating existing blog id=${blogId}`);
    await sql`
      UPDATE blogs SET
        title_en          = ${TITLE_EN},
        title_ar          = ${TITLE_AR},
        title_i18n        = ${TITLE_I18N},
        meta_title_en     = ${META_TITLE_EN},
        meta_title_ar     = ${META_TITLE_AR},
        meta_title_i18n   = ${META_TITLE_I18N},
        meta_description_en  = ${META_DESC_EN},
        meta_description_ar  = ${META_DESC_AR},
        meta_description_i18n= ${META_DESC_I18N},
        excerpt_en        = ${EXCERPT_EN},
        excerpt_ar        = ${EXCERPT_AR},
        excerpt_i18n      = ${EXCERPT_I18N},
        content_en        = ${CONTENT_EN},
        content_ar        = ${CONTENT_AR},
        content_i18n      = ${CONTENT_I18N},
        image             = ${IMAGE},
        is_published      = true,
        updated_at        = NOW()
      WHERE id = ${blogId}
    `;
  } else {
    console.log('Inserting new blog...');
    const inserted = await sql`
      INSERT INTO blogs (
        slug, title_en, title_ar, title_i18n,
        meta_title_en, meta_title_ar, meta_title_i18n,
        meta_description_en, meta_description_ar, meta_description_i18n,
        excerpt_en, excerpt_ar, excerpt_i18n,
        content_en, content_ar, content_i18n,
        image, is_published, published_at, updated_at
      ) VALUES (
        ${SLUG}, ${TITLE_EN}, ${TITLE_AR}, ${TITLE_I18N},
        ${META_TITLE_EN}, ${META_TITLE_AR}, ${META_TITLE_I18N},
        ${META_DESC_EN}, ${META_DESC_AR}, ${META_DESC_I18N},
        ${EXCERPT_EN}, ${EXCERPT_AR}, ${EXCERPT_I18N},
        ${CONTENT_EN}, ${CONTENT_AR}, ${CONTENT_I18N},
        ${IMAGE}, true, NOW(), NOW()
      )
      RETURNING id
    `;
    blogId = inserted[0].id;
    console.log(`Inserted blog id=${blogId}`);
  }

  await sql`DELETE FROM blog_faqs WHERE blog_id = ${blogId}`;
  for (const faq of faqs) {
    await sql`
      INSERT INTO blog_faqs (
        blog_id, sort_order,
        question_en, question_ar, question_i18n,
        answer_en, answer_ar, answer_i18n,
        updated_at
      ) VALUES (
        ${blogId}, ${faq.sort_order},
        ${faq.question_en}, ${faq.question_ar}, ${faq.question_i18n},
        ${faq.answer_en}, ${faq.answer_ar}, ${faq.answer_i18n},
        NOW()
      )
    `;
  }
  console.log(`Inserted ${faqs.length} FAQs for blog id=${blogId}`);
  console.log('Done!');
}

main().catch((err) => { console.error(err); process.exit(1); });
