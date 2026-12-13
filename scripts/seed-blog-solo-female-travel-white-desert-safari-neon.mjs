import { neon } from '/Users/fadymohsen/Documents/[10] VELIQ/bedouintrails/node_modules/.pnpm/@neondatabase+serverless@1.1.0/node_modules/@neondatabase/serverless/index.mjs';

const sql = neon(process.env.DATABASE_URL);

const SLUG = 'solo-female-travel-white-desert-safari';
const IMAGE = '/img/solo-female-travel-white-desert-safari.webp';

// ── titles ────────────────────────────────────────────────────────────────────
const TITLE_EN = "White Desert Safari for Solo Travellers: What to Check Before Booking";
const TITLE_AR = "السفر الفردي إلى الصحراء البيضاء: ماذا تؤكدين قبل الحجز؟";
const TITLE_I18N = JSON.stringify({
  fr: "Désert Blanc en solo : les points à vérifier avant de réserver",
  de: "Allein in die Weiße Wüste: Was Sie vor der Buchung klären sollten",
  es: "Viajar sola al Desierto Blanco: qué confirmar antes de reservar",
  it: "Viaggiare da sola nel Deserto Bianco: cosa verificare prima di prenotare",
  nl: "Alleen naar de Witte Woestijn: wat je vóór het boeken wilt weten",
  pt: "Viajar sozinha para o Deserto Branco: o que confirmar antes de reservar",
  zh: "一个人去埃及白沙漠：预订前要确认什么？",
});

// ── meta titles ───────────────────────────────────────────────────────────────
const META_TITLE_EN = "White Desert Safari for Solo Travellers: What to Check Before Booking | Bedouin Trails";
const META_TITLE_AR = "السفر الفردي إلى الصحراء البيضاء: ماذا تؤكدين قبل الحجز؟ | Bedouin Trails";
const META_TITLE_I18N = JSON.stringify({
  fr: "Désert Blanc en solo : les points à vérifier avant de réserver | Bedouin Trails",
  de: "Allein in die Weiße Wüste: Was Sie vor der Buchung klären sollten | Bedouin Trails",
  es: "Viajar sola al Desierto Blanco: qué confirmar antes de reservar | Bedouin Trails",
  it: "Viaggiare da sola nel Deserto Bianco: cosa verificare prima di prenotare | Bedouin Trails",
  nl: "Alleen naar de Witte Woestijn: wat je vóór het boeken wilt weten | Bedouin Trails",
  pt: "Viajar sozinha para o Deserto Branco: o que confirmar antes de reservar | Bedouin Trails",
  zh: "一个人去埃及白沙漠：预订前要确认什么？ | Bedouin Trails",
});

// ── meta descriptions ─────────────────────────────────────────────────────────
const META_DESC_EN = "Planning a White Desert safari as one guest? Compare private and shared options and confirm Cairo pickup, camp arrangements and communication before booking.";
const META_DESC_AR = "دليل لحجز سفاري الصحراء البيضاء لشخص واحد. قارني بين الرحلة الخاصة والجماعية وأكدي الاستلام من القاهرة والمبيت وطريقة التواصل قبل الدفع.";
const META_DESC_I18N = JSON.stringify({
  fr: "Préparez un safari dans le Désert Blanc pour une personne. Comparez départ privé ou partagé, prise en charge au Caire, bivouac et contacts.",
  de: "Safari für eine Person in der Weißen Wüste: Vergleichen Sie private und geteilte Touren, Abholung in Kairo, Zelt und Kontaktmöglichkeiten.",
  es: "Prepara tu excursión al Desierto Blanco para una persona. Compara salida privada o compartida, recogida en El Cairo y tienda para pasar la noche.",
  it: "Organizza un safari nel Deserto Bianco per una persona. Confronta formula privata e condivisa, partenza dal Cairo, tenda e contatti.",
  nl: "Een safari naar de Witte Woestijn voor één persoon: vergelijk privé en gedeeld, ophalen in Caïro, kamperen en bereik.",
  pt: "Planeje um passeio ao Deserto Branco para uma pessoa. Compare embarque no Cairo, formato privado ou compartilhado, barraca e comunicação.",
  zh: "一个人预订埃及白沙漠露营前，先核对开罗接车、包车或拼团、帐篷、联系方式与单人报价。",
});

// ── excerpts ──────────────────────────────────────────────────────────────────
const EXCERPT_EN = "Travelling solo to Egypt's White Desert means booking as one guest on a guided trip. Before paying, ask who will pick you up, whether the vehicle and camp are private or shared, where you will sleep, and how the team handles contact when mobile reception is limited. Check the travel advice for your dates and confirm permits and guide arrangements with the operator.";
const EXCERPT_AR = "يمكنك الاستفسار عن رحلة سفاري إلى الصحراء البيضاء لشخص واحد ضمن برنامج بصحبة مرشد. قبل الحجز، اسألي عن نقطة الاستلام من القاهرة، ونوع الرحلة الخاصة أو الجماعية، وترتيبات المبيت، وطريقة التواصل عند ضعف الشبكة. راجعي إرشادات السفر المحدثة وأكّدي مع المنظّم التصاريح والمسار قبل الدفع.";
const EXCERPT_I18N = JSON.stringify({
  fr: "Voyager en solo dans le Désert Blanc signifie réserver pour une personne sur un circuit avec guide. Avant de payer, confirmez la prise en charge, le format privé ou partagé, le couchage et la procédure de contact quand le réseau est limité. Consultez les conseils aux voyageurs et faites vérifier les autorisations et le trajet.",
  de: "Allein in die Weiße Wüste zu reisen bedeutet, für eine Person an einer geführten Tour teilzunehmen. Klären Sie vor der Zahlung Abholung, Mitreisende, Schlafplatz und die Kommunikation bei schwachem Empfang. Lesen Sie die aktuellen Reisehinweise und lassen Sie sich Route, Führung und Genehmigungen bestätigen.",
  es: "Viajar sola al Desierto Blanco significa reservar para una persona en una excursión con guía. Antes de pagar, confirma la recogida, si viajarás en grupo o en privado, dónde dormirás y cómo contactar con el equipo si hay poca cobertura. Consulta las recomendaciones vigentes y confirma los permisos y el recorrido.",
  it: "Per visitare il Deserto Bianco da sola, chiedi una prenotazione per una persona su un itinerario con guida. Prima di pagare, chiarisci punto d'incontro, formula privata o condivisa, pernottamento e contatti nelle zone con poco segnale. Consulta le indicazioni di viaggio aggiornate e fai confermare percorso e permessi.",
  nl: "Voor een soloreis naar de Witte Woestijn boek je als één reiziger een tocht met gids. Vraag vóór betaling naar de ophaalplek, de privé- of groepsopzet, je slaapplaats en hoe de begeleiders contact houden bij beperkt bereik. Check het actuele reisadvies en laat route, begeleiding en vergunningen bevestigen.",
  pt: "Para visitar o Deserto Branco por conta própria, peça uma reserva para uma pessoa em um roteiro com guia. Antes de pagar, confirme o embarque, se o passeio é privado ou compartilhado, a acomodação e como falar com a equipe onde o sinal é limitado. Consulte as orientações de viagem e confirme o trajeto e as autorizações.",
  zh: "一个人去埃及白沙漠时，可以按一位旅客咨询带向导的行程。付款前先确认接车地点、包车或拼团、住宿安排，以及手机信号较弱时的联系方式。查看适用于自己的最新旅行提醒，并向旅行社核实路线、许可和向导安排。",
});

// ── content ───────────────────────────────────────────────────────────────────
const CONTENT_EN = `# White Desert Safari for Solo Travellers: What to Check Before Booking

Travelling solo to Egypt's White Desert means booking as one guest on a guided trip. Before paying, ask who will pick you up, whether the vehicle and camp are private or shared, where you will sleep, and how the team handles contact when mobile reception is limited. Check the travel advice for your dates and confirm permits and guide arrangements with the operator.

## Booking details at a glance

| Topic | Confirm before you pay |
| --- | --- |
| Transfer | Pickup entrance and drop-off address |
| Departure | Private or shared and whether it is confirmed |
| Overnight | Tent assignment, bedding and shared facilities |
| Contact | Who handles delays and when to expect an update |

## What to confirm before booking

Start with the arrangements that affect your trip. Ask where you will meet the driver, who will be with you between Cairo and Bahariya, whether the crew changes for the desert leg, and when you should expect to return. At camp, ask how sleeping spaces are assigned and which facilities are shared. A written itinerary gives you a record of what you agreed to and a practical way to compare offers.

If the group is still forming, ask when the booking will be confirmed and what happens if there are too few guests. A private booking can change the passenger arrangement, while a shared departure may have a minimum group size. Ask separately about the sleeping setup. The label on the tour does not settle whether you will have your own tent or how the camp is organised.

## From Cairo pickup to the overnight camp

The published two-day itinerary starts in Cairo and travels through Bahariya before the desert portion. Ask for the exact pickup address, a contact for the morning of departure and the agreed drop-off point. If the plan mentions a change of vehicle, clarify who meets you and which team stays with you at camp. Keep the booking details and contact available offline in case you cannot open your email or booking app during the trip.

Check the operator's plan for permits and a guide against current travel advice. Ask what means of communication the crew has when guests' phones are offline, and who your contact at home should call if your return is delayed. If you are planning a flight or onward connection, leave time for changes in the road schedule rather than treating the return estimate as an appointment.

[Current UK regional travel advice](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Practical Steps That Actually Build Confidence

A few habits make a real difference regardless of where in the world you're traveling solo:

- **Do your homework on the operator, not just the itinerary.** Reviews, response times to your questions, and how specific they're willing to get about the trip tell you more than the photos do.
- Confirm group size and departure status. Ask how many people may travel in the vehicle, whether the departure is confirmed, and when you will get an update if the schedule changes.
- **Share your itinerary with someone at home.** Basic as it sounds, this is one of the simplest things any solo traveler can do, desert trip or otherwise.
- **Decide on private versus group ahead of time, not on arrival.** It's much easier to choose the setup that suits you when you're not already standing at the trailhead.
- **Trust your own read on things.** If something about a booking doesn't sit right before you've even left home — vague answers, pressure to decide quickly, no clear point of contact — that's worth listening to.

### Check the final arrangements the day before departure

Read the confirmation once more and match the booking name, date and pickup address to what you agreed. If you're staying in an apartment, give the organiser a clear entrance or nearby landmark. Ask whether the team sends the vehicle details on the morning of departure. Save the organiser's own number so you can confirm any last-minute change directly.

Keep a small bag with the items you will need in the vehicle and at camp. Ask the operator which equipment is provided and what the expected conditions are for those dates. If you want to bring a larger suitcase, check the space available before leaving the hotel. Finally, give your contact at home the latest itinerary and the return window, especially if the operator adjusted the route after your first enquiry.

## A Quick Confidence Check

Before you book, it's worth being able to answer "yes" to most of these:

- Have you found an operator with a real, checkable track record — not just a polished landing page?
- Do you know whether you'll be in a private or group setup, and are you comfortable with that answer?
- Have you asked your questions directly and gotten clear, specific answers back — not vague reassurance?
- Do you know roughly what the days and nights of the trip will actually involve?
- Have you told someone at home your itinerary and rough timeline?
- Does the whole thing feel like a decision you made, rather than one you talked yourself into?

## What the quote should cover

Ask for the total price for one guest, the number of nights, what the operator provides at camp and which parts of the transport are included. Confirm whether meals, water and sleeping equipment are in the quote and whether any supplement applies. Compare the cancellation rules alongside the itinerary, especially if a group departure is still waiting for enough guests or the route changes before departure.

### Use the same questions for a private and a shared departure

For a private booking, ask whether the price applies to a single passenger and whether the car is reserved for your booking from the hotel to the return point, including any transfer at Bahariya. For a shared departure, ask when it is considered confirmed, how pickup works across different hotels and whether there is a maximum group size. Request the same information from each operator so you can compare like for like.

### Picture the overnight setup before committing

Ask for a recent picture or a plain description of the camp setup that applies to your itinerary. Useful details include how tents are assigned, what bedding is supplied, where guests can change or wash, and which facilities are shared. Tell the operator if you have a particular accommodation requirement and ask them to confirm what they can provide. You can also ask what you should bring yourself, how much luggage fits in the vehicle, and where any larger bag will be kept during the overnight trip.

### Send one clear enquiry

A short message is enough: "I'm travelling as one guest on these dates. Can you confirm whether the departure is private or shared, how the tent is assigned, and the total cost including the Cairo transfers? Please also confirm the expected return window and who my contact should call if we're delayed." Once the operator replies, reread the confirmation against your questions and save it with your pickup details.

## Frequently Asked Questions

### Can I enquire for one person?

Yes. Ask whether your date can be booked for one traveller, and whether the quote is for a private trip or a place on a confirmed shared departure.

### Can I request my own tent?

Ask what the operator can confirm for that date and whether it changes the total price. Keep any agreed sleeping arrangement in the booking confirmation.

### What if my return is delayed?

Share a realistic check-in window and the organiser's contact number with someone you trust. Ask the organiser how the team reports a delay if your phone has no reception.

## Still Weighing It Up?

Browse the programme and send your dates, pickup location and preferred setup to the team. Ask them to confirm the group format, sleeping arrangements and total price for one traveller.

[Two-day Black and White Desert camping itinerary](https://bedouintrails.com/en/journeys/2-days-black-white-desert-camping)

[Ask about booking for one guest](https://bedouintrails.com/en/journeys/2-days-black-white-desert-camping)`;

const CONTENT_AR = `# السفر الفردي إلى الصحراء البيضاء: ماذا تؤكدين قبل الحجز؟

يمكنك الاستفسار عن رحلة سفاري إلى الصحراء البيضاء لشخص واحد ضمن برنامج بصحبة مرشد. قبل الحجز، اسألي عن نقطة الاستلام من القاهرة، ونوع الرحلة الخاصة أو الجماعية، وترتيبات المبيت، وطريقة التواصل عند ضعف الشبكة. راجعي إرشادات السفر المحدثة وأكّدي مع المنظّم التصاريح والمسار قبل الدفع.

## ملخص سريع قبل دفع قيمة الحجز

| الترتيب | ما الذي تؤكدينه؟ |
| --- | --- |
| النقل | مكان الاستلام بالتحديد وعنوان العودة |
| الانطلاق | رحلة خاصة أم جماعية وهل تأكدت؟ |
| المبيت | توزيع الخيام ومستلزمات النوم والمرافق المشتركة |
| التواصل | جهة الاتصال عند التأخير والوقت المتوقع للتحديث |

## ترتيبات الرحلة التي يُفضّل تأكيدها قبل الحجز

ابدئي بالتفاصيل التي ستحتاجينها يوم السفر. اسألي عن نقطة لقاء السائق، ومن سيتولى التنسيق معكِ قبل التحرك، وهل يتغير فريق الرحلة عند الوصول إلى الواحات البحرية. اطلبي معرفة كيفية توزيع أماكن المبيت وما هي المرافق المشتركة في المخيم. يساعدكِ إرسال البرنامج مكتوبًا على مقارنة العروض والرجوع إلى التفاصيل المتفق عليها في أي وقت.

إذا كانت المجموعة ما زالت قيد التكوين، اسألي عن موعد تأكيد الرحلة وما الإجراء إذا لم يكتمل العدد. قد يختلف عدد الركاب في السيارة بين الحجز الخاص والحجز ضمن مجموعة. أكّدي ترتيبات المبيت بصورة منفصلة، وسجّلي في تأكيد الحجز أي طلب مهم لكِ مثل استخدام خيمة منفصلة إن كان متاحًا.

إذا كانت هذه أول زيارة لكِ للصحراء البيضاء، اطلبي ملخصًا واضحًا لما يحدث من لحظة الاستلام حتى العودة. يمكن أن يشمل ذلك أماكن التوقف، وتوقيت الانتقال إلى السيارة الصحراوية، والفترة المتوقعة للوصول إلى المخيم. وجود صورة واضحة للبرنامج يساعدكِ على ترتيب باقي إقامتكِ في القاهرة، خصوصًا إذا كان الفندق أو وسيلة النقل التالية يحتاجان إلى موعد وصول محدد.

## من الاستلام في القاهرة إلى المبيت

ينطلق برنامج اليومين المنشور من القاهرة ويمر بالواحات البحرية قبل استكمال الجزء الصحراوي. قبل السفر، احفظي عنوان الاستلام واسم نقطة اللقاء ورقم المنسّق وموعد العودة المتوقع في ملاحظة تفتح بدون إنترنت. إذا كان الفندق له أكثر من مدخل، حدّدي المدخل المتفق عليه. وإذا كانت الرحلة تشمل تغيير السيارة، اطلبي تأكيد المكان ومن سيستقبلكِ فيه ومن سيكون مسؤولًا عن التنسيق أثناء المبيت.

راجعي الإرشادات الرسمية الحالية واسألي المنظّم عمّن يتولى إجراءات التصاريح وترتيب المرشد. اسألي أيضًا عن وسيلة تواصل الفريق عندما تكون تغطية الهاتف محدودة، وما الرقم الذي يمكن لصديق أو فرد من العائلة الاتصال به إذا تأخرت رسالة العودة. شاركي معه الفترة المتوقعة للتواصل، واحفظي بيانات الحجز قبل مغادرة القاهرة. إذا كان في جدولكِ موعد ثابت بعد الرحلة، اتركي وقتًا إضافيًا للطريق وتحققي من نقطة النزول قبل تأكيد الحجز.

[إرشادات السفر الإقليمية لمصر](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## خطوات عملية تبني الثقة فعليًا

هناك بعض العادات التي تُحدث فرقًا حقيقيًا بغض النظر عن أي مكان في العالم تسافرين إليه بمفردك:

- **ابحثي عن المشغّل نفسه، لا عن برنامج الرحلة فقط.** التقييمات، وسرعة الرد على أسئلتك، ومدى استعداده لتقديم تفاصيل محددة عن الرحلة تخبرك أكثر مما تخبرك الصور.
- أكّدي حجم المجموعة وحالة الانطلاق. اسألي عن الحد الأقصى للركاب في السيارة وهل تأكدت الرحلة ومتى سيبلغكِ المنسّق بأي تغيير في الموعد.
- **شاركي برنامج رحلتك مع أحد أفراد عائلتك أو أصدقائك.** مهما بدا الأمر بسيطًا، فهذه من أبسط الأمور التي يمكن لأي مسافرة بمفردها القيام بها، في رحلة صحراوية أو غيرها.
- **قرري بين الرحلة الخاصة أو الجماعية مسبقًا، لا عند الوصول.** من الأسهل بكثير اختيار الترتيب المناسب لكِ قبل أن تكوني واقفة بالفعل في نقطة الانطلاق.
- **ثقي بحدسك.** إذا شعرتِ أن شيئًا ما في الحجز غير مريح حتى قبل مغادرتك المنزل — إجابات غامضة، ضغط لاتخاذ قرار سريع، عدم وجود نقطة تواصل واضحة — فهذا أمر يستحق الانتباه إليه.

### راجعي التأكيد النهائي قبل يوم السفر

راجعي الاسم والتاريخ وعنوان الاستلام في رسالة التأكيد. إذا كنتِ ستقيمين في شقة بدلًا من فندق، أرسلي للمنسّق اسم الشارع والمدخل أو علامة واضحة قريبة منه. اسألي متى ستتلقين بيانات السيارة، واحفظي رقم الجهة التي حجزتِ معها لاستخدامه إذا وصلتكِ رسالة بتغيير مكان اللقاء أو وقت الانطلاق. احتفظي برسالة التأكيد في مكان يسهل فتحه بدون إنترنت.

جهّزي حقيبة صغيرة تضم ما ستستخدمينه أثناء الطريق وفي المخيم، واسألي عن المعدات المتوفرة وما يُنصح بإحضاره حسب توقيت زيارتكِ. إذا كان معكِ حقيبة كبيرة، أكّدي مسبقًا أن لها مساحة في السيارة أو رتبي تركها في مكان الإقامة. وإذا عدّل المنسّق البرنامج بعد استفساركِ الأول، أرسلي التعديل ووقت العودة المتوقع للشخص الذي سيتابع معكِ. اتفقي معه على الفترة التي يتوقع خلالها سماع أخباركِ ومن يمكنه التواصل معه إذا انتهت هذه الفترة دون تحديث.

## تحقّق سريع قبل الحجز

قبل الحجز، يستحق الأمر أن تكوني قادرة على الإجابة بـ"نعم" على معظم هذه النقاط:

- هل وجدتِ مشغّلًا له سجل حقيقي يمكن التحقق منه، وليس مجرد صفحة إنترنت جذابة؟
- هل تعرفين إن كانت رحلتك ستكون خاصة أم ضمن مجموعة، وهل أنتِ مرتاحة لهذه الإجابة؟
- هل طرحتِ أسئلتك مباشرة وحصلتِ على إجابات واضحة ومحددة — لا مجرد طمأنة غامضة؟
- هل تعرفين تقريبًا ما الذي ستتضمنه أيام وليالي الرحلة فعليًا؟
- هل أخبرتِ أحدًا في المنزل ببرنامج رحلتك والجدول الزمني التقريبي؟
- هل تشعرين أن هذا قرار اتخذتِه بنفسك، لا قرار أقنعتِ نفسك به؟

## ما الذي يجب أن يوضحه عرض السعر؟

اطلبي سعرًا إجماليًا لمسافرة واحدة، مع عدد الليالي ووسائل النقل والمعدات التي يوفرها المنظّم. اسألي عن الوجبات والمياه ومستلزمات النوم وأي رسوم إضافية للخيمة المنفصلة أو الحجز الخاص. قارني أيضًا شروط الإلغاء والتعديل، خاصةً إذا لم يتأكد بعد انطلاق المجموعة. سجّلي مع المنسّق ما إذا كان موعد العودة تقريبيًا أو مؤكدًا وما الخيارات إذا تغيّر المسار في يوم السفر.

### قارني بين الرحلة الخاصة والرحلة الجماعية بنفس الأسئلة

في الرحلة الخاصة، اسألي هل السعر المعلن ينطبق على مسافرة واحدة، وهل تظل السيارة مخصصة لحجزكِ من الفندق حتى العودة أم يختلف الترتيب بعد الواحات البحرية. وفي الرحلة الجماعية، اسألي متى يتأكد الانطلاق، وهل يتم الاستلام من عدة فنادق، وما الحد الأقصى لعدد الركاب. استخدام نفس الأسئلة في كل عرض يساعدكِ على معرفة ما يتغير فعلًا بين البرنامجين من حيث الوقت والنقل والتكلفة.

### اسألي عن شكل المبيت والخدمات في المخيم

اطلبي وصفًا حديثًا للمخيم الذي يُتوقع استخدامه في البرنامج. اسألي كيف تُوزع الخيام، وما الذي يوفره المنظّم من مستلزمات النوم، وكيف تُستخدم المرافق المشتركة. إذا كان عندكِ طلب يتعلق بالمبيت، اذكريه أثناء الاستفسار واطلبي تأكيده مسبقًا. ومن المفيد أيضًا أن تعرفي ما الذي ستحتاجين إلى إحضاره، وما حجم الحقيبة المقبول في السيارة، وأين يمكن ترك الأمتعة الأكبر إذا كنتِ ستعودين إلى الفندق نفسه.

### مثال لرسالة الاستفسار

يمكنكِ كتابة رسالة قصيرة للمنسّق مثل «أسافر بمفردي في هذه التواريخ، وأرغب في معرفة ما إذا كانت الرحلة خاصة أم جماعية، وكيف سيكون ترتيب الخيمة، وما السعر الإجمالي مع النقل من القاهرة والعودة. أرجو توضيح الفترة المتوقعة للعودة والرقم الذي يمكن لشخص من طرفي الاتصال به إذا تأخرت». بعد الرد، راجعي تفاصيل السعر والمبيت وتاريخ الانطلاق قبل الدفع، واحتفظي بتأكيد الحجز إلى جانب عنوان الاستلام.

## الأسئلة الشائعة

### هل يمكنني طلب الحجز لشخص واحد؟

اسألي عن توفر تاريخكِ لمسافرة واحدة، وهل السعر يخص رحلة خاصة أو مقعدًا في مجموعة تأكد انطلاقها.

### هل يمكنني طلب خيمة منفصلة؟

اطلبي تأكيد نوع الخيمة في التاريخ المحدد وما إذا كان لها رسم إضافي. اطلبي تدوين الترتيب في تأكيد الحجز إذا تم الاتفاق عليه.

### كيف أخطط للتواصل إذا تأخرت العودة؟

حددي فترة متوقعة للعودة مع المنظّم، وشاركي بياناته مع شخص تثقين به. اسألي كيف سيتلقى ذلك الشخص تحديثًا إذا لم تتوفر شبكة على هاتفكِ.

## لا تزالين مترددة؟

راجعي البرنامج ثم أرسلي تاريخكِ ونقطة الاستلام والترتيب الذي تفضلينه. اطلبي تأكيد نوع الرحلة والمبيت والسعر لمسافرة واحدة.

[برنامج تخييم الصحراء السوداء والبيضاء لمدة يومين](https://bedouintrails.com/ar/journeys/2-days-black-white-desert-camping)

[استفسري عن الحجز لشخص واحد](https://bedouintrails.com/ar/journeys/2-days-black-white-desert-camping)`;

const CONTENT_I18N = JSON.stringify({
  fr: `# Désert Blanc en solo : les points à vérifier avant de réserver

Voyager en solo dans le Désert Blanc signifie réserver pour une personne sur un circuit avec guide. Avant de payer, confirmez la prise en charge, le format privé ou partagé, le couchage et la procédure de contact quand le réseau est limité. Consultez les conseils aux voyageurs et faites vérifier les autorisations et le trajet.

## À vérifier en un coup d'œil

| Sujet | À confirmer avant le paiement |
| --- | --- |
| Transfert | Entrée convenue et adresse de retour |
| Départ | Privé ou partagé, et statut du départ |
| Bivouac | Attribution des tentes, couchage et installations communes |
| Contact | Qui prévenir en cas de retard et quand attendre des nouvelles |

## Les détails du circuit à confirmer

Demandez où retrouver le chauffeur, qui accompagne le groupe jusqu'à Bahariya et si l'équipe change pour la partie dans le désert. Au bivouac, faites préciser l'attribution des tentes et les installations partagées. Un itinéraire écrit vous permet de comparer les offres et de retrouver les engagements pris avant le départ.

Si le groupe est en cours de constitution, demandez quand le départ sera confirmé et ce qui se passe si le nombre de participants est insuffisant. Une réservation privée peut changer le partage du véhicule. Faites préciser séparément les conditions de couchage et toute option demandée pour une tente individuelle.

## Du rendez-vous au Caire à la nuit au bivouac

Le programme de deux jours part du Caire et passe par Bahariya avant de rejoindre le désert. Enregistrez hors ligne l'adresse de prise en charge, le contact du matin et le point de retour. En cas de changement de véhicule, demandez où il se fait et qui vous retrouve. Si votre hôtel a plusieurs accès, indiquez l'entrée convenue au prestataire.

Vérifiez les conseils à jour et demandez qui s'occupe des permis et du guide. Demandez comment l'équipe communique quand les téléphones des voyageurs sont hors réseau et qui vos proches peuvent joindre si le retour est retardé. Si vous devez reprendre un train ou un avion, laissez de la marge et confirmez le lieu de dépose avant de réserver le trajet suivant.

[Conseils régionaux aux voyageurs](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Des gestes concrets qui renforcent réellement la confiance

Quelques habitudes font une réelle différence, où que l'on voyage seul(e) dans le monde :

- **Renseignez-vous sur l'organisateur lui-même, pas seulement sur l'itinéraire.** Les avis, la rapidité des réponses à vos questions, et la précision avec laquelle il accepte de décrire le voyage en disent plus long que les photos.
- Confirmez la taille du groupe et le départ. Demandez combien de personnes peuvent voyager dans le véhicule et quand vous serez informée si l'horaire change.
- **Partagez votre itinéraire avec un proche.** Aussi basique que cela paraisse, c'est l'un des gestes les plus simples pour toute personne voyageant seule, désert ou non.
- **Décidez entre privé et groupe à l'avance, pas une fois sur place.** Il est bien plus simple de choisir la formule qui vous convient avant de vous retrouver déjà au point de départ.
- **Faites confiance à votre ressenti.** Si quelque chose dans la réservation ne vous semble pas correct avant même votre départ — réponses vagues, pression pour décider rapidement, absence de point de contact clair — cela mérite d'être pris au sérieux.

### Relisez la confirmation la veille du départ

Vérifiez le nom figurant sur la réservation, la date et l'adresse de prise en charge. Si vous logez dans un appartement, donnez le nom de la rue et un repère ou une entrée identifiable. Demandez à quel moment vous recevrez les informations sur le véhicule. Conservez le numéro direct de l'agence pour faire confirmer une modification de dernière minute.

Préparez un petit sac avec ce dont vous aurez besoin en route et au campement. Demandez quel matériel est prévu et ce que l'équipe recommande pour la période du séjour. Si vous emportez une valise plus grande, vérifiez qu'il y a assez de place dans le véhicule ou qu'elle peut rester à votre hébergement. Transmettez à un proche le programme mis à jour si l'heure de retour ou le point de dépose a changé.

## Un petit test de confiance avant de réserver

Avant de réserver, il est utile de pouvoir répondre « oui » à la plupart de ces points :

- Avez-vous trouvé un organisateur avec un historique réel et vérifiable, pas seulement une belle page web ?
- Savez-vous si vous serez en formule privée ou en groupe, et êtes-vous à l'aise avec cette réponse ?
- Avez-vous posé vos questions directement et obtenu des réponses claires et précises — pas de simples paroles rassurantes ?
- Savez-vous approximativement à quoi ressembleront les journées et les nuits du voyage ?
- Avez-vous communiqué votre itinéraire et vos dates approximatives à un proche ?
- Avez-vous l'impression que c'est une décision que vous avez prise vous-même, plutôt qu'une décision à laquelle vous vous êtes convaincue ?

## Comparer le prix pour une seule personne

Demandez le prix total, le nombre de nuits, les transferts et le matériel de couchage inclus. Faites préciser les repas, l'eau et les suppléments éventuels pour une tente individuelle ou une formule privée. Vérifiez le délai d'annulation et les conditions applicables si le groupe ou l'itinéraire change. Comparez les offres sur ces mêmes éléments, avec les mêmes dates.

### Posez les mêmes questions pour un départ privé ou partagé

Pour un départ privé, demandez si le montant proposé est valable pour une personne et si le véhicule vous est réservé depuis l'hôtel jusqu'au retour, y compris après un éventuel changement à Bahariya. Pour un départ partagé, demandez quand le groupe est considéré comme confirmé et comment se fait la prise en charge si les voyageurs séjournent dans différents hôtels. Demandez également la taille maximale du groupe. Vous pourrez ainsi comparer deux offres sur les mêmes bases.

### Faites préciser les conditions du bivouac

Demandez une photo récente ou une description de l'installation prévue selon votre circuit. Renseignez-vous sur l'attribution des tentes, les couchages fournis et les installations communes. Si une disposition particulière est importante pour vous, parlez-en lors de la demande de devis et faites confirmer ce que l'équipe peut prévoir. Vérifiez aussi la taille de bagage acceptée et comment laisser une valise plus encombrante si vous revenez au même hôtel.

### Préparez un message simple pour l'organisateur

Vous pouvez écrire « Je voyage seule à ces dates. Pouvez-vous me préciser si le départ est privé ou partagé, comment les tentes sont attribuées et le prix total avec les transferts depuis Le Caire ? Pouvez-vous aussi me donner une plage de retour et le numéro à appeler si le groupe rentre en retard ? » Lorsque vous recevez la réponse, vérifiez les dates, le point de rendez-vous et les prestations comprises. Enregistrez-les avec votre confirmation.

## Questions fréquentes

### Puis-je réserver pour une personne ?

Demandez si votre date est disponible pour une personne et si le prix correspond à un départ privé ou à une place dans un groupe confirmé.

### Puis-je demander une tente individuelle ?

Demandez si cette option peut être confirmée au moment de réserver et à quel prix. Faites inscrire tout arrangement accepté sur la confirmation.

### Comment prévenir mes proches en cas de retard ?

Convenez d'une plage de retour et transmettez le contact de l'organisateur à un proche. Demandez comment une modification peut lui être signalée si vous ne captez pas.

## Encore des hésitations ?

Indiquez vos dates, le lieu de prise en charge et la formule souhaitée. L'équipe pourra préciser le format, le couchage et le prix total.

[Circuit de deux jours avec bivouac dans les déserts Noir et Blanc](https://bedouintrails.com/fr/journeys/2-days-black-white-desert-camping)

[Demander un devis pour une personne](https://bedouintrails.com/fr/journeys/2-days-black-white-desert-camping)`,

  de: `# Allein in die Weiße Wüste: Was Sie vor der Buchung klären sollten

Allein in die Weiße Wüste zu reisen bedeutet, für eine Person an einer geführten Tour teilzunehmen. Klären Sie vor der Zahlung Abholung, Mitreisende, Schlafplatz und die Kommunikation bei schwachem Empfang. Lesen Sie die aktuellen Reisehinweise und lassen Sie sich Route, Führung und Genehmigungen bestätigen.

## Das Wichtigste vor der Buchung

| Thema | Vor der Zahlung bestätigen |
| --- | --- |
| Transfer | Treffpunkt am Hotel und Rückkehradresse |
| Abfahrt | Privat oder in der Gruppe und schon bestätigt? |
| Übernachtung | Zeltvergabe, Schlafausrüstung und gemeinsame Einrichtungen |
| Kontakt | Ansprechpartner bei Verspätung und Zeitfenster für die Rückmeldung |

## Was Sie vor der Buchung klären sollten

Fragen Sie nach dem Treffpunkt, dem Ansprechpartner und dem Team für die Fahrt bis Bahariya. Lassen Sie sich erklären, ob das Fahrzeug und die Begleitung für den Wüstenabschnitt wechseln. Erkundigen Sie sich nach der Zeltverteilung und gemeinsam genutzten Einrichtungen. Bei einer schriftlichen Bestätigung können Sie Ihre Absprachen am Abreisetag nachlesen und Angebote besser vergleichen.

Wenn die Gruppe noch nicht feststeht, fragen Sie nach dem Termin für die endgültige Bestätigung und danach, was bei zu wenigen Mitreisenden passiert. Eine private Buchung kann die Belegung des Fahrzeugs verändern. Fragen Sie gesondert, ob ein eigenes Zelt verfügbar ist und ob dafür ein Aufpreis entsteht.

## Von der Abholung in Kairo bis zur Übernachtung

Die veröffentlichte Zweitagestour führt von Kairo über Bahariya in die Wüste. Speichern Sie den Abholpunkt, die Telefonnummer für den Reisetag und den vereinbarten Rückkehrort offline. Wenn Ihr Hotel mehrere Eingänge hat, nennen Sie dem Veranstalter den vereinbarten Eingang. Ist ein Fahrzeugwechsel vorgesehen, lassen Sie sich Treffpunkt und Ansprechpartner bestätigen.

Prüfen Sie die aktuellen Hinweise und fragen Sie, wer Genehmigungen und Führung organisiert. Klären Sie, welche Kontaktmöglichkeit das Team hat, wenn Ihr Handy keinen Empfang hat. Eine vertraute Person sollte wissen, wann sie mit Ihrer Rückmeldung rechnen kann und wen sie bei einer Verspätung kontaktieren kann. Planen Sie genügend Zeit für einen Anschlussflug oder Zug ein.

[Aktuelle regionale Reisehinweise](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Praktische Schritte, die tatsächlich Vertrauen schaffen

Ein paar Gewohnheiten machen einen echten Unterschied, egal wo auf der Welt man allein reist:

- **Recherchieren Sie den Anbieter, nicht nur die Reiseroute.** Bewertungen, wie schnell auf Ihre Fragen geantwortet wird, und wie konkret jemand bereit ist, über die Reise zu sprechen, sagen mehr aus als jedes Foto.
- Klären Sie Gruppengröße und Abfahrt. Fragen Sie, wie viele Personen im Fahrzeug mitfahren können und wann Sie von einer Änderung erfahren.
- **Teilen Sie Ihre Reiseroute mit jemandem zu Hause.** So simpel es klingt, es ist eine der einfachsten Maßnahmen für jede Solo-Reisende, ob in der Wüste oder sonst wo.
- **Entscheiden Sie sich im Voraus zwischen privat und Gruppe, nicht erst bei Ankunft.** Es ist deutlich einfacher, die passende Variante zu wählen, bevor man schon am Ausgangspunkt steht.
- **Vertrauen Sie Ihrem eigenen Bauchgefühl.** Wenn sich bei einer Buchung schon vor der Abreise etwas nicht richtig anfühlt — vage Antworten, Druck, sich schnell zu entscheiden, kein klarer Ansprechpartner — ist das etwas, auf das man hören sollte.

### Die Bestätigung am Vortag noch einmal abgleichen

Prüfen Sie Namen, Reisedatum und Abholadresse in der Bestätigung. Wenn Sie in einer Ferienwohnung übernachten, nennen Sie die genaue Tür oder einen gut erkennbaren Treffpunkt. Fragen Sie, wann Sie die Fahrzeugdaten erhalten, und speichern Sie die Telefonnummer des Veranstalters. Bei einer kurzfristigen Änderung des Treffpunkts können Sie sich so direkt rückversichern.

Packen Sie einen kleinen Beutel mit den Dingen, die Sie unterwegs oder am Camp griffbereit brauchen. Fragen Sie für Ihren Termin nach der bereitgestellten Ausrüstung und danach, was Sie selbst einpacken sollten. Wenn Sie einen großen Koffer mitnehmen möchten, klären Sie vorher, ob im Fahrzeug Platz dafür ist oder ob Sie ihn an der Unterkunft lassen können.

## Ein schneller Vertrauens-Check

Vor der Buchung lohnt es sich, bei den meisten dieser Punkte mit „ja" antworten zu können:

- Haben Sie einen Anbieter mit einer echten, überprüfbaren Erfolgsbilanz gefunden — nicht nur eine hübsche Website?
- Wissen Sie, ob Sie privat oder in der Gruppe reisen werden, und sind Sie mit dieser Antwort zufrieden?
- Haben Sie Ihre Fragen direkt gestellt und klare, konkrete Antworten erhalten — keine vage Beruhigung?
- Wissen Sie ungefähr, was Tage und Nächte der Reise tatsächlich beinhalten werden?
- Haben Sie jemandem zu Hause Ihre Reiseroute und den groben Zeitplan mitgeteilt?
- Fühlt sich das Ganze wie eine Entscheidung an, die Sie selbst getroffen haben, statt eine, die Sie sich eingeredet haben?

## Das Angebot für eine Person prüfen

Fragen Sie nach dem Gesamtpreis, den enthaltenen Transfers und der Ausstattung für die Übernachtung. Klären Sie, ob Mahlzeiten, Wasser und Schlafausrüstung enthalten sind und welche Aufpreise anfallen. Vergleichen Sie die Stornierungsbedingungen, besonders wenn die Mindestteilnehmerzahl noch nicht erreicht ist oder die Route geändert werden muss.

### Private Tour und Gruppenfahrt mit denselben Fragen vergleichen

Bei einer privaten Buchung sollten Sie klären, ob das Angebot für eine Person gilt. Fragen Sie auch, ob das Fahrzeug vom Hotel bis zur Rückkehr ausschließlich für Ihre Buchung vorgesehen ist. Bei einer Gruppenfahrt: Wann steht die Abfahrt fest? Wie viele Teilnehmende fahren maximal mit? Wie werden Gäste aus unterschiedlichen Hotels abgeholt?

### Die Übernachtung vorab durchgehen

Bitten Sie um eine aktuelle Aufnahme des Campaufbaus oder um eine Beschreibung der Ausstattung für Ihre Tour. Erkundigen Sie sich, welche Schlafausrüstung gestellt wird, wie die Zelte vergeben werden und welche Einrichtungen Sie mit anderen nutzen. Wenn Sie einen bestimmten Schlafplatz brauchen, fragen Sie gleich bei der Anfrage danach und lassen Sie eine Zusage schriftlich festhalten.

### Ein Beispiel für Ihre Anfrage

Sie können schreiben: „Ich reise an diesen Tagen allein. Ist die Abfahrt privat oder geteilt? Wie ist die Übernachtung organisiert, und wie hoch ist der Gesamtpreis einschließlich der Transfers ab Kairo? Bitte nennen Sie mir auch ein Zeitfenster für die Rückkehr und eine Nummer, die meine Kontaktperson bei einer Verspätung anrufen kann."

## Häufig gestellte Fragen

### Kann ich für eine Person buchen?

Fragen Sie nach Ihrem Wunschtermin und danach, ob der Preis für eine private Fahrt oder einen Platz in einer bestätigten Gruppe gilt.

### Kann ich ein eigenes Zelt anfragen?

Fragen Sie nach Verfügbarkeit und einem möglichen Aufpreis. Lassen Sie ein zugesagtes eigenes Zelt in der Buchungsbestätigung festhalten.

### Was geschieht bei verspäteter Rückkehr?

Geben Sie einer vertrauten Person ein Zeitfenster und die Nummer des Veranstalters. Klären Sie, wie das Team sie bei einer Verspätung informieren kann.

## Noch unentschlossen?

Teilen Sie dem Team Ihren Termin, den Abholort und Ihre bevorzugte Reiseform mit. Bitten Sie um Angaben zu Unterkunft und Gesamtpreis.

[Zweitägige Campingreise durch die Schwarze und Weiße Wüste](https://bedouintrails.com/de/journeys/2-days-black-white-desert-camping)

[Angebot für eine Person anfragen](https://bedouintrails.com/de/journeys/2-days-black-white-desert-camping)`,

  es: `# Viajar sola al Desierto Blanco: qué confirmar antes de reservar

Viajar sola al Desierto Blanco significa reservar para una persona en una excursión con guía. Antes de pagar, confirma la recogida, si viajarás en grupo o en privado, dónde dormirás y cómo contactar con el equipo si hay poca cobertura. Consulta las recomendaciones vigentes y confirma los permisos y el recorrido.

## Datos de reserva de un vistazo

| Tema | Confirma antes de pagar |
| --- | --- |
| Traslado | Entrada del hotel y dirección de regreso |
| Salida | Privada o compartida y si está confirmada |
| Acampada | Asignación de tiendas, material y servicios comunes |
| Contacto | Quién avisa de retrasos y cuándo esperar noticias |

## Qué conviene confirmar antes de reservar

Pregunta dónde te recogerá el conductor, quién coordina la salida y si cambia el equipo al llegar a Bahariya. En el campamento, pide que te expliquen cómo se asignan las tiendas y qué instalaciones son compartidas. Tener el itinerario por escrito te permite comparar opciones y consultar lo acordado incluso después de salir del hotel.

Si todavía se está formando el grupo, averigua cuándo se confirma la salida y qué pasa si no se alcanza el mínimo. Una reserva privada puede cambiar cómo se comparte el vehículo. Pregunta por separado si dormirás en una tienda individual, si se puede confirmar y si esa opción cambia el precio.

## De la recogida en El Cairo a la noche en el desierto

El itinerario publicado de dos días sale de El Cairo y pasa por Bahariya antes del tramo por el desierto. Guarda sin conexión el punto de encuentro, el teléfono de la persona que coordina la salida y la dirección de regreso. Si el hotel tiene varias puertas, confirma la entrada exacta. Pregunta quién te espera si está previsto cambiar de vehículo durante el recorrido.

Consulta las recomendaciones actualizadas y pregunta quién gestiona los permisos y el guía. Averigua cómo se comunica el equipo si los teléfonos de los viajeros se quedan sin cobertura. Deja a alguien de confianza un horario aproximado y el contacto del organizador. Si tienes que tomar un vuelo o un tren después, deja margen y confirma antes el punto de regreso.

[Recomendaciones regionales de viaje](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Pasos prácticos que realmente generan confianza

Algunos hábitos marcan una diferencia real sin importar en qué parte del mundo viajes sola:

- **Investiga al operador, no solo el itinerario.** Las reseñas, la rapidez con la que responden a tus preguntas y lo concretos que están dispuestos a ser sobre el viaje dicen más que las fotos.
- Confirma el tamaño del grupo y la salida. Pregunta cuántas personas pueden viajar en el coche y cuándo te avisarán si cambia el horario.
- **Comparte tu itinerario con alguien de confianza.** Por básico que parezca, es una de las medidas más simples que puede tomar cualquier viajera en solitario, ya sea en el desierto o en cualquier otro lugar.
- **Decide entre privado o grupal con antelación, no a tu llegada.** Es mucho más fácil elegir la opción que te conviene antes de estar ya en el punto de partida.
- **Confía en tu propio instinto.** Si algo sobre la reserva no te convence incluso antes de salir de casa, merece la pena hacerle caso.

### Revisa la confirmación el día anterior

Comprueba el nombre de la reserva, la fecha y la dirección de recogida. Si te alojas en un apartamento, da el número de portal o un punto cercano fácil de identificar. Pregunta cuándo recibirás los datos del vehículo. Guarda el número del organizador para confirmar cualquier cambio de última hora.

Prepara una bolsa pequeña con lo que usarás en el coche y durante la noche. Pregunta qué material facilita el equipo y qué recomienda llevar para esas fechas. Si quieres viajar con una maleta grande, comprueba si cabe en el vehículo o puedes dejarla en tu alojamiento.

## Una comprobación rápida de confianza

Antes de reservar, conviene poder responder "sí" a la mayoría de estos puntos:

- ¿Has encontrado un operador con un historial real y verificable, no solo una página web bien cuidada?
- ¿Sabes si estarás en una modalidad privada o grupal, y te sientes cómoda con esa respuesta?
- ¿Has hecho tus preguntas directamente y has recibido respuestas claras y concretas?
- ¿Sabes más o menos en qué consistirán los días y las noches del viaje?
- ¿Le has contado a alguien de confianza tu itinerario y el calendario aproximado?
- ¿Sientes que es una decisión que has tomado tú, y no una que te has convencido de tomar?

## Cómo comparar precios para una persona

Pide el precio total, las noches y los servicios incluidos. Comprueba por separado los traslados, las comidas, el agua y el material de acampada. Pregunta si una tienda individual o la salida privada tienen un suplemento. Revisa las condiciones de cambio o cancelación, especialmente si aún no se ha confirmado la salida en grupo.

### Haz las mismas preguntas sobre la opción privada y la compartida

Si viajas en privado, comprueba si el precio corresponde a una persona y si el coche queda reservado desde el hotel hasta la vuelta. Si viajas en grupo, pregunta cuándo se confirma la salida, cuántos pasajeros pueden participar y cómo hacen la recogida si hay varios hoteles.

### Averigua cómo será la noche en el campamento

Puedes pedir una foto reciente o una descripción del montaje que corresponde a tu programa. Pregunta cómo se asignan las tiendas, qué material para dormir está disponible y qué instalaciones se comparten.

### Envía una consulta con los datos importantes

Un ejemplo: «Viajo sola en estas fechas. ¿Podéis confirmar si la salida es privada o compartida, cómo se organiza la tienda y cuál es el precio total con los traslados desde El Cairo?»

## Preguntas frecuentes

### ¿Puedo reservar para una persona?

Consulta la disponibilidad de tus fechas y pide que te indiquen si el precio es para una salida privada o para una plaza en un grupo confirmado.

### ¿Puedo pedir una tienda individual?

Pregunta si se puede garantizar para tu fecha, cuánto cuesta y cómo se refleja en la confirmación de la reserva.

### ¿Cómo aviso si se retrasa la vuelta?

Acuerda una franja de regreso y deja los datos del organizador a alguien de confianza. Pregunta cómo puede recibir esa persona un aviso si no tienes cobertura.

## ¿Todavía no te decides?

Indica la fecha, el lugar de recogida y el formato que prefieres. Pide que te confirmen el alojamiento y el precio total.

[Ruta de dos días con acampada en los desiertos Negro y Blanco](https://bedouintrails.com/es/journeys/2-days-black-white-desert-camping)

[Consulta para una persona](https://bedouintrails.com/es/journeys/2-days-black-white-desert-camping)`,

  it: `# Viaggiare da sola nel Deserto Bianco: cosa verificare prima di prenotare

Per visitare il Deserto Bianco da sola, chiedi una prenotazione per una persona su un itinerario con guida. Prima di pagare, chiarisci punto d'incontro, formula privata o condivisa, pernottamento e contatti nelle zone con poco segnale. Consulta le indicazioni di viaggio aggiornate e fai confermare percorso e permessi.

## Prima di prenotare, in breve

| Tema | Da confermare prima del pagamento |
| --- | --- |
| Trasferimenti | Ingresso concordato e indirizzo di rientro |
| Partenza | Privata o condivisa e già confermata |
| Campo | Assegnazione delle tende, dotazioni e servizi comuni |
| Contatti | Chi comunica i ritardi e quando aspettarsi aggiornamenti |

## Cosa chiarire prima della prenotazione

Chiedi dove incontrerai l'autista, chi ti accompagnerà fino a Bahariya e se l'equipaggio cambia per il tratto nel deserto. Informati sulla disposizione delle tende e sulle strutture comuni. Una conferma scritta permette di confrontare i programmi e di ritrovare le informazioni il giorno della partenza.

Se il gruppo non è ancora completo, chiedi quando sarà confermata la partenza e cosa succede se non si raggiunge il minimo. Verifica separatamente come si viaggia e come si dorme. Una prenotazione privata può cambiare chi è in auto con te. Chiedi comunque se è disponibile una tenda individuale e se prevede un supplemento.

## Dal punto d'incontro al Cairo alla notte al campo

L'itinerario pubblicato di due giorni parte dal Cairo e passa per Bahariya prima del tratto nel deserto. Salva offline indirizzo, ingresso, telefono dell'organizzatore e luogo di rientro. Se il programma prevede un cambio di veicolo, chiedi dove avverrà e chi ti incontrerà. Prima di lasciare l'hotel, apri i documenti salvati e verifica di avere il recapito giusto.

Verifica le indicazioni di viaggio e chiedi chi si occupa della guida e degli eventuali permessi. Informati sui contatti a disposizione della squadra quando il tuo telefono non prende. Lascia a una persona di fiducia un intervallo previsto per il rientro e il numero dell'organizzatore. Prevedi un margine prima di un volo o un treno successivo.

[Indicazioni regionali di viaggio](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Passi pratici che costruiscono davvero fiducia

Alcune abitudini fanno una reale differenza, ovunque nel mondo si viaggi da sole:

- **Informati sull'operatore, non solo sull'itinerario.** Recensioni, rapidità nel rispondere alle tue domande, e quanto sono disposti a essere specifici sul viaggio dicono più delle foto.
- Conferma dimensioni del gruppo e partenza. Chiedi quante persone viaggiano sul veicolo e quando sarai avvisata se cambia l'orario.
- **Condividi il tuo itinerario con qualcuno a casa.** Per quanto possa sembrare basilare, è una delle cose più semplici che qualsiasi viaggiatrice in solitaria può fare.
- **Decidi tra privato e di gruppo in anticipo, non all'arrivo.** È molto più facile scegliere la formula che ti è più congeniale prima di trovarti già al punto di partenza.
- **Fidati del tuo istinto.** Se qualcosa nella prenotazione non ti convince ancora prima di partire da casa, vale la pena darle ascolto.

### Controlla la conferma il giorno prima

Verifica il nome, la data e l'indirizzo del punto di incontro. Se pernotti in un appartamento, specifica il numero civico, il portone o un riferimento riconoscibile. Chiedi quando riceverai i dati del veicolo. Tieni a portata di mano il numero dell'organizzatore per verificare eventuali cambiamenti.

Prepara una borsa piccola con ciò che ti serve durante il tragitto e al campo. Chiedi quali attrezzature sono disponibili nella data scelta e che cosa conviene portare.

## Un rapido controllo di fiducia

Prima di prenotare, vale la pena poter rispondere "sì" alla maggior parte di questi punti:

- Hai trovato un operatore con una reputazione reale e verificabile, non solo una bella pagina web?
- Sai se sarai in una formula privata o di gruppo, e ti trovi a tuo agio con questa risposta?
- Hai posto le tue domande direttamente e hai ricevuto risposte chiare e specifiche?
- Sai più o meno cosa comporteranno effettivamente le giornate e le notti del viaggio?
- Hai comunicato a qualcuno a casa il tuo itinerario e la tempistica approssimativa?
- Senti che questa è una decisione che hai preso tu, e non una che ti sei convinta a prendere?

## Come leggere il preventivo per una persona

Chiedi il totale, il numero di notti, i trasferimenti e l'attrezzatura compresi. Fai specificare pasti, acqua e materiale per dormire, oltre a eventuali supplementi. Controlla come si applicano le condizioni di annullamento se la partenza di gruppo non è ancora confermata.

### Confronta le offerte con le stesse domande

Per una partenza privata, chiedi se il prezzo vale per una sola persona e se il veicolo è riservato alla tua prenotazione dall'albergo fino al rientro. Per una partenza condivisa, chiedi quando sarà confermato il gruppo, qual è il numero massimo di partecipanti e come funziona il prelievo da alberghi diversi.

### Chiedi come sarà organizzato il campo

Una foto recente o una descrizione dell'allestimento previsto può aiutarti a capire come si passa la notte. Chiedi come vengono assegnate le tende, che cosa viene fornito per dormire e quali spazi si condividono.

### Prepara un messaggio da inviare all'organizzatore

Puoi scrivere: «Viaggio da sola in queste date. Potete confermare se la partenza è privata o condivisa, come assegnate la tenda e quanto costa in totale con i trasferimenti dal Cairo?»

## Domande frequenti

### Posso prenotare per una persona?

Chiedi la disponibilità per la data scelta e se il costo riguarda un viaggio privato o un posto in un gruppo confermato.

### Posso richiedere una tenda individuale?

Chiedi se l'opzione è disponibile e se cambia il prezzo. Fai indicare l'accordo nella conferma.

### Come avviso se rientro in ritardo?

Concorda un intervallo per il rientro, condividi il contatto dell'organizzatore e chiedi come la squadra può avvisare chi ti aspetta se non c'è segnale.

## Ancora indecisa?

Invia la data, il punto d'incontro e la formula che preferisci. Chiedi conferma di pernottamento e prezzo totale.

[Itinerario di due giorni con campo nei deserti Nero e Bianco](https://bedouintrails.com/it/journeys/2-days-black-white-desert-camping)

[Chiedi un preventivo per una persona](https://bedouintrails.com/it/journeys/2-days-black-white-desert-camping)`,

  nl: `# Alleen naar de Witte Woestijn: wat je vóór het boeken wilt weten

Voor een soloreis naar de Witte Woestijn boek je als één reiziger een tocht met gids. Vraag vóór betaling naar de ophaalplek, de privé- of groepsopzet, je slaapplaats en hoe de begeleiders contact houden bij beperkt bereik. Check het actuele reisadvies en laat route, begeleiding en vergunningen bevestigen.

## Boekingsgegevens in het kort

| Onderwerp | Bevestig vóór betaling |
| --- | --- |
| Vervoer | Welke ingang je gebruikt en waar je na afloop wordt afgezet |
| Vertrek | Privé of gedeeld en of er al genoeg deelnemers zijn |
| Overnachting | Hoe tenten worden toegewezen en welk slaapmateriaal is inbegrepen |
| Contact | Wie het thuisfront bij vertraging kan bellen en wanneer het een bericht kan verwachten |

## Wat je vóór het boeken wilt weten

Vraag waar je de chauffeur ontmoet, wie meegaat naar Bahariya en of de begeleiding verandert voor het woestijngedeelte. Informeer naar de verdeling van de tenten en gedeelde voorzieningen. Met een schriftelijk programma kun je aanbiedingen vergelijken en op de vertrekdag opzoeken wat je hebt afgesproken.

Als de groep nog niet compleet is, vraag wanneer het vertrek definitief is en wat er gebeurt bij te weinig deelnemers. Bij een privéboeking kan de indeling van het voertuig anders zijn. Laat apart bevestigen of je een eigen tent kunt krijgen en of daar kosten aan verbonden zijn.

## Van ophalen in Caïro tot overnachten in het kamp

De gepubliceerde tweedaagse reis vertrekt uit Caïro en gaat via Bahariya de woestijn in. Sla het adres, de ingang van het hotel, het nummer van de reisbegeleider en de terugkeerplek offline op. Als je onderweg van voertuig wisselt, vraag waar dat gebeurt en wie daar op je wacht. Test vóór vertrek of je de reservering kunt openen zonder internet.

Controleer het actuele reisadvies en vraag wie gids en vergunningen regelt. Vraag hoe de begeleiders communiceren wanneer je telefoon geen bereik heeft en wie iemand thuis kan bellen bij vertraging. Laat na terugkeer voldoende tijd voor een afspraak, trein of vlucht en laat het afzetadres vooraf bevestigen.

[Actueel regionaal reisadvies](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Praktische stappen die daadwerkelijk vertrouwen opbouwen

Een paar gewoontes maken een echt verschil, waar ter wereld je ook alleen reist:

- **Doe onderzoek naar de aanbieder, niet alleen naar het reisschema.** Recensies, hoe snel er op je vragen wordt gereageerd, en hoe concreet men bereid is te zijn over de reis vertellen je meer dan de foto's.
- Controleer groepsgrootte en vertrek. Vraag hoeveel mensen mee kunnen en wanneer je bericht krijgt als de planning verandert.
- **Deel je reisschema met iemand thuis.** Hoe basaal het ook klinkt, het is een van de eenvoudigste dingen die elke solo-reiziger kan doen.
- **Beslis vooraf tussen privé en groep, niet bij aankomst.** Het is veel makkelijker om de opstelling te kiezen die bij je past voordat je al op het vertrekpunt staat.
- **Vertrouw op je eigen gevoel.** Als iets aan een boeking niet goed voelt nog voordat je van huis vertrekt, is dat iets om serieus te nemen.

### Lees de bevestiging een dag voor vertrek nog eens door

Controleer de naam, de datum en het ophaaladres. Slaap je in een appartement, geef dan de ingang of een herkenbaar punt in de buurt door. Vraag wanneer je de gegevens van de chauffeur of auto krijgt. Bewaar het rechtstreekse nummer van de organisator.

Stop spullen die je onderweg en op de kampeerplek nodig hebt in een kleine tas. Vraag welk kampeermateriaal wordt geleverd en wat je voor jouw reisdatum zelf moet meenemen.

## Een snelle vertrouwenscheck

Voordat je boekt, is het goed om op de meeste van deze punten "ja" te kunnen antwoorden:

- Heb je een aanbieder gevonden met een echte, controleerbare staat van dienst, niet alleen een mooie website?
- Weet je of je in een privé- of groepsopstelling zit, en voel je je daar prettig bij?
- Heb je je vragen rechtstreeks gesteld en duidelijke, specifieke antwoorden gekregen?
- Weet je ongeveer wat de dagen en nachten van de reis daadwerkelijk zullen inhouden?
- Heb je iemand thuis je reisschema en ruwe tijdlijn verteld?
- Voelt het geheel als een beslissing die je zelf hebt genomen?

## Een offerte voor één reiziger vergelijken

Vraag naar de totaalprijs, het aantal nachten en de inbegrepen transfers. Laat de aanbieder aangeven of eten, water en slaapuitrusting erbij horen en of je voor een aparte tent bijbetaalt. Lees de wijzigingsvoorwaarden als een groepsreis nog niet bevestigd is.

### Vergelijk privé en gedeeld met dezelfde vragen

Vraag bij een privéreis of de prijs geldt voor één persoon en of de auto van hotel tot terugkomst bij jouw boeking blijft. Informeer bij een gedeelde reis wanneer het vertrek definitief is, hoeveel gasten er meekunnen en hoe het ophalen bij verschillende hotels verloopt.

### Vraag hoe de kampeerplek is ingericht

Met een recente foto of een korte beschrijving krijg je een beter beeld van het kamp. Vraag hoe de tenten worden verdeeld, welk slaapmateriaal beschikbaar is en welke voorzieningen je deelt.

### Schrijf een korte aanvraag

Bijvoorbeeld: 'Ik reis alleen op deze data. Is het vertrek privé of gedeeld? Hoe is de overnachting geregeld en wat is de totaalprijs met vervoer vanuit Caïro?'

## Veelgestelde vragen

### Kan ik voor één persoon boeken?

Vraag of er op jouw datum plek is en of je een prijs krijgt voor een privéreis of een plaats in een bevestigde groep.

### Kan ik een eigen tent vragen?

Informeer naar beschikbaarheid en eventuele meerkosten. Laat een afgesproken eigen tent op de bevestiging zetten.

### Wat als ik later terugkom?

Spreek een terugkeervenster af, deel het nummer van de organisator en vraag hoe die je contactpersoon kan informeren als je telefoon geen bereik heeft.

## Nog aan het twijfelen?

Stuur je datum, ophaaladres en voorkeur voor privé of gedeeld. Vraag om bevestiging van de slaapplaats en totaalprijs.

[Tweedaagse kampeerreis door de Zwarte en Witte Woestijn](https://bedouintrails.com/nl/journeys/2-days-black-white-desert-camping)

[Vraag een offerte voor één persoon](https://bedouintrails.com/nl/journeys/2-days-black-white-desert-camping)`,

  pt: `# Viajar sozinha para o Deserto Branco: o que confirmar antes de reservar

Para visitar o Deserto Branco por conta própria, peça uma reserva para uma pessoa em um roteiro com guia. Antes de pagar, confirme o embarque, se o passeio é privado ou compartilhado, a acomodação e como falar com a equipe onde o sinal é limitado. Consulte as orientações de viagem e confirme o trajeto e as autorizações.

## Dados da reserva em resumo

| Tema | Confirme antes de pagar |
| --- | --- |
| Transporte | Entrada do hotel e local onde o passeio termina |
| Saída | Privada ou compartilhada e se está confirmada |
| Acampamento | Distribuição das barracas, itens de cama e instalações compartilhadas |
| Contato | Quem avisa em caso de atraso e quando esperar notícias |

## O que confirmar antes de reservar

Pergunte onde encontrar o motorista, quem acompanha o trecho até Bahariya e se a equipe muda na parte do deserto. Informe-se sobre a distribuição das barracas e as instalações compartilhadas. Com o roteiro por escrito, você pode comparar os passeios e consultar o que foi combinado no dia da saída.

Se o grupo ainda estiver em formação, pergunte quando a saída será confirmada e o que acontece se o mínimo de participantes não for atingido. A reserva privada pode mudar quem viaja no veículo. Confira separadamente se você pode contar com uma barraca individual e se essa opção tem custo adicional.

## Do embarque no Cairo à noite no acampamento

O roteiro publicado de dois dias sai do Cairo e passa por Bahariya antes do trecho no deserto. Salve no celular o endereço, a entrada do hotel, o número do organizador e o local de retorno. Se houver troca de veículo, pergunte onde ela acontece e quem estará esperando. Antes de sair, teste se consegue abrir a confirmação da reserva sem internet.

Consulte as orientações vigentes e pergunte quem coordena as autorizações e o guia. Confirme como a equipe se comunica quando o celular dos viajantes está sem sinal. Informe a uma pessoa de confiança o horário aproximado de retorno e o número da operadora.

[Orientações regionais de viagem](https://www.gov.uk/foreign-travel-advice/egypt/regional-risks)

## Passos práticos que realmente constroem confiança

Alguns hábitos fazem uma diferença real, em qualquer parte do mundo onde se viaje sozinha:

- **Investigue o operador, não só o itinerário.** Avaliações, a rapidez com que respondem às suas perguntas, e o quão específicos estão dispostos a ser sobre a viagem dizem mais do que as fotografias.
- Confirme o tamanho do grupo e a saída. Pergunte quantas pessoas podem viajar no veículo e quando a equipe avisa se o horário mudar.
- **Compartilhe o seu itinerário com alguém em casa.** Por mais básico que pareça, é uma das medidas mais simples que qualquer viajante em solitário pode tomar.
- **Decida entre privado e em grupo com antecedência, não à chegada.** É muito mais fácil escolher a opção que lhe convém antes de já estar no ponto de saída.
- **Confie no seu próprio instinto.** Se algo numa reserva não lhe parecer bem ainda antes de sair de casa, vale a pena dar-lhe atenção.

### Confirme os dados na véspera do passeio

Confira o nome na reserva, a data e o endereço de embarque. Se ficar em um apartamento, informe a entrada correta ou um ponto de referência próximo. Pergunte quando receberá os dados do veículo. Tenha à mão o número da empresa que confirmou a reserva.

Prepare uma bolsa pequena com o que vai usar no carro e no acampamento. Pergunte o que já está incluído e o que a equipe recomenda levar para a data escolhida.

## Uma verificação rápida de confiança

Antes de reservar, vale a pena conseguir responder "sim" à maioria destes pontos:

- Encontrou um operador com um histórico real e verificável, não apenas uma página web bem cuidada?
- Sabe se vai estar numa opção privada ou em grupo, e sente-se confortável com essa resposta?
- Fez as suas perguntas diretamente e obteve respostas claras e específicas?
- Sabe, aproximadamente, o que os dias e as noites da viagem vão realmente envolver?
- Contou a alguém em casa o seu itinerário e o calendário aproximado?
- Sente que esta é uma decisão que tomou por si própria?

## Como comparar o orçamento para uma pessoa

Peça o valor total, as noites, os traslados e a lista do que está incluído. Confira refeições, água e equipamento de dormir, além de eventuais adicionais. Verifique as condições de alteração e cancelamento, principalmente se o grupo ainda não estiver confirmado.

### Faça as mesmas perguntas sobre o passeio privado e o compartilhado

No passeio privado, confirme se o preço vale para uma pessoa e se o veículo fica reservado para você do hotel até a volta. No passeio compartilhado, pergunte quando a saída fica confirmada, qual é o limite de passageiros e como funciona o embarque quando o grupo está em hotéis diferentes.

### Entenda como será a noite no acampamento

Peça uma foto recente ou uma descrição da estrutura prevista. Pergunte como as barracas são distribuídas, quais itens de cama são fornecidos e que espaços são compartilhados.

### Mande uma mensagem com as principais perguntas

Um exemplo: "Viajo sozinha nessas datas. Vocês podem confirmar se a saída é privada ou compartilhada, como funciona a barraca e qual é o preço total com os traslados do Cairo?"

## Perguntas frequentes

### Posso reservar para uma pessoa?

Confirme a disponibilidade na data desejada e se a cotação é para um passeio privado ou uma vaga em um grupo confirmado.

### Posso pedir uma barraca individual?

Pergunte se há disponibilidade e qual é o custo. Peça para incluir o combinado na confirmação da reserva.

### Como aviso se a volta atrasar?

Combine um intervalo de retorno, compartilhe o contato da empresa com alguém de confiança e pergunte como a equipe pode avisar essa pessoa se o celular ficar sem sinal.

## Ainda com dúvidas?

Informe a data, o ponto de embarque e o formato que prefere. Solicite a confirmação do tipo de barraca, dos traslados e do valor total.

[Roteiro de dois dias com acampamento nos desertos Negro e Branco](https://bedouintrails.com/pt/journeys/2-days-black-white-desert-camping)

[Peça uma cotação para uma pessoa](https://bedouintrails.com/pt/journeys/2-days-black-white-desert-camping)`,

  zh: `# 一个人去埃及白沙漠：预订前要确认什么？

一个人去埃及白沙漠时，可以按一位旅客咨询带向导的行程。付款前先确认接车地点、包车或拼团、住宿安排，以及手机信号较弱时的联系方式。查看适用于自己的最新旅行提醒，并向旅行社核实路线、许可和向导安排。

## 预订事项速览

| 项目 | 付款前确认 |
| --- | --- |
| 接送 | 约定的酒店入口与返程下车地址 |
| 出发 | 包车还是拼团、是否已确定出发 |
| 住宿 | 帐篷分配、寝具和共用设施 |
| 联系 | 返程延误时联系谁、预计何时收到消息 |

## 预订前先确认的行程细节

先问清楚在哪儿见司机、谁负责出发当天的联系、到巴哈里亚绿洲后会不会换车或换向导。露营部分要问帐篷如何分配，哪些设施需要共用。请旅行社把行程和约定的安排写下来，便于你对比报价，也方便出发当天再核对。

如果拼团还在招募，询问哪天能确定成团，以及人数不足时有什么选项。包车会影响同车人数，但住宿安排应另外确认。想住单人帐篷，可以问能否提前预留、是否另收费，并让旅行社把确认的安排写进订单。

## 从开罗接车到白沙漠营地

公开的两天行程从开罗出发，经巴哈里亚绿洲进入沙漠。把接车地址、酒店入口、协调员电话和返程下车点存进离线备忘录。若途中换车，问清在哪儿换、由谁接应。出发前试着在没有网络的状态下打开订单，确认行程和联系方式都能看到。

查阅最新的旅行提醒，再问旅行社谁负责许可和向导安排。手机没有信号时，团队靠什么方式对外联系？如果返程比预计晚，家人可以给谁打电话？把协调员电话和预计恢复联系的时间告诉可信任的人。如果接下来还要赶飞机或火车，预留机动时间，并先确认最终下车的位置。

[中国驻埃及使馆旅游安全指南](https://eg.china-embassy.gov.cn/chn/lsfw/20180513/202509/t20250911_11706283.htm)

## 真正能建立信心的实用步骤

无论在世界哪个角落独自旅行，有几个习惯都能带来实实在在的差别：

- **调查了解经营方本身，而不只是行程安排。** 评价、他们回复你问题的速度，以及他们愿意就行程提供多具体的信息，这些比照片更能说明问题。
- 确认人数和出发状态。问清车上最多坐几位旅客、是否已经成团，以及时间有变时旅行社会什么时候通知你。
- **把行程告诉家人或朋友。** 听起来很基本，但这是任何独自旅行者都能做的最简单的事情之一。
- **提前决定是选私人团还是跟团，而不是到了当地才决定。** 在还没站在出发点之前，选择适合自己的安排要容易得多。
- **相信自己的直觉。** 如果在出发前，预订过程中的某些地方就让你感觉不对劲，这种感觉值得重视。

### 出发前一天再核对确认单

核对预订人姓名、日期和接车地址。如果住的是公寓，可以提前发门牌号码、入口或附近容易识别的地标。问清什么时候会收到司机和车辆信息，并把旅行社的电话存到手机。

把在车里和营地会用到的东西放进一个随手能拿的小包。问旅行社会提供哪些用品，你选的日期还要自己带什么。若带的是大行李箱，提前确认车上有没有位置，或能不能留在住宿处。

## 一个快速的信心自测

预订之前，值得确认自己能对以下大多数问题回答"是"：

- 你找到的经营者是否有真实、可核实的过往记录，而不只是一个精美的网页？
- 你是否清楚自己将是私人团还是跟团，并且对这个答案感到满意？
- 你是否直接提出了自己的问题，并得到了清晰具体的回答，而不只是含糊的安慰？
- 你是否大致了解旅程中的白天和夜晚实际会是什么样子？
- 你是否已经把行程和大致时间告诉了家里的人？
- 整件事感觉像是你自己做出的决定，而不是你说服自己接受的决定？

## 如何核对一个人的报价

让旅行社列出单人总价、住宿夜数、接送范围和所含露营设备。问清餐食、饮用水和寝具是否包括在内，以及单人帐篷或包车会不会增加费用。再查看取消和改期条件，尤其是拼团尚未确定或路线可能调整时。

### 用同一组问题比较包车和拼团

如果打算包车，先问报价是否适用于一位旅客，车辆是否从酒店接人到返程都只服务于这笔预订。选择拼团时，可以问什么时候确定成团、最多有多少人，以及如果大家住在不同酒店，接车是按什么顺序进行的。

### 先了解营地怎样安排住宿

可以请旅行社提供一张近期营地照片，或简单说明当天预计使用的营地怎么布置。问一下帐篷如何分配、会提供哪些寝具、哪些设施是共用的。

### 给行程协调员发一条完整的消息

例如："我一个人出发，计划日期是这几天。请问是包车还是拼团？帐篷怎么安排？含开罗往返接送的总价是多少？也请告诉我预计几点回到开罗，如果延误，朋友可以联系谁。"

## 常见问题

### 我可以按一位旅客预订吗？

先询问日期是否有空位，以及报价是包车价格还是已成团行程中的一个名额。

### 可以预订单人帐篷吗？

向旅行社确认你的日期能否安排单人帐篷、费用是多少。若已确定，请对方写入预订确认单。

### 返程延误时怎么让家人知道？

分享预计返程时间和旅行社电话，并当面问清没有手机信号时团队如何向联系人通报情况。

## 还在犹豫吗？

把日期、接车地点和偏好的出行方式发给旅行社，并请对方确认住宿安排与总价。

[黑白沙漠两日露营行程](https://bedouintrails.com/zh/journeys/2-days-black-white-desert-camping)

[咨询单人预订](https://bedouintrails.com/zh/journeys/2-days-black-white-desert-camping)`,
});

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  {
    sort_order: 1,
    question_en: "Can I enquire for one person?",
    question_ar: "هل يمكنني طلب الحجز لشخص واحد؟",
    question_i18n: JSON.stringify({
      fr: "Puis-je réserver pour une personne ?",
      de: "Kann ich für eine Person buchen?",
      es: "¿Puedo reservar para una persona?",
      it: "Posso prenotare per una persona?",
      nl: "Kan ik voor één persoon boeken?",
      pt: "Posso reservar para uma pessoa?",
      zh: "我可以按一位旅客预订吗？",
    }),
    answer_en: "Yes. Ask whether your date can be booked for one traveller, and whether the quote is for a private trip or a place on a confirmed shared departure.",
    answer_ar: "اسألي عن توفر تاريخكِ لمسافرة واحدة، وهل السعر يخص رحلة خاصة أو مقعدًا في مجموعة تأكد انطلاقها.",
    answer_i18n: JSON.stringify({
      fr: "Demandez si votre date est disponible pour une personne et si le prix correspond à un départ privé ou à une place dans un groupe confirmé.",
      de: "Fragen Sie nach Ihrem Wunschtermin und danach, ob der Preis für eine private Fahrt oder einen Platz in einer bestätigten Gruppe gilt.",
      es: "Consulta la disponibilidad de tus fechas y pide que te indiquen si el precio es para una salida privada o para una plaza en un grupo confirmado.",
      it: "Chiedi la disponibilità per la data scelta e se il costo riguarda un viaggio privato o un posto in un gruppo confermato.",
      nl: "Vraag of er op jouw datum plek is en of je een prijs krijgt voor een privéreis of een plaats in een bevestigde groep.",
      pt: "Confirme a disponibilidade na data desejada e se a cotação é para um passeio privado ou uma vaga em um grupo confirmado.",
      zh: "先询问日期是否有空位，以及报价是包车价格还是已成团行程中的一个名额。",
    }),
  },
  {
    sort_order: 2,
    question_en: "Can I request my own tent?",
    question_ar: "هل يمكنني طلب خيمة منفصلة؟",
    question_i18n: JSON.stringify({
      fr: "Puis-je demander une tente individuelle ?",
      de: "Kann ich ein eigenes Zelt anfragen?",
      es: "¿Puedo pedir una tienda individual?",
      it: "Posso richiedere una tenda individuale?",
      nl: "Kan ik een eigen tent vragen?",
      pt: "Posso pedir uma barraca individual?",
      zh: "可以预订单人帐篷吗？",
    }),
    answer_en: "Ask what the operator can confirm for that date and whether it changes the total price. Keep any agreed sleeping arrangement in the booking confirmation.",
    answer_ar: "اطلبي تأكيد نوع الخيمة في التاريخ المحدد وما إذا كان لها رسم إضافي. اطلبي تدوين الترتيب في تأكيد الحجز إذا تم الاتفاق عليه.",
    answer_i18n: JSON.stringify({
      fr: "Demandez si cette option peut être confirmée au moment de réserver et à quel prix. Faites inscrire tout arrangement accepté sur la confirmation.",
      de: "Fragen Sie nach Verfügbarkeit und einem möglichen Aufpreis. Lassen Sie ein zugesagtes eigenes Zelt in der Buchungsbestätigung festhalten.",
      es: "Pregunta si se puede garantizar para tu fecha, cuánto cuesta y cómo se refleja en la confirmación de la reserva.",
      it: "Chiedi se l'opzione è disponibile e se cambia il prezzo. Fai indicare l'accordo nella conferma.",
      nl: "Informeer naar beschikbaarheid en eventuele meerkosten. Laat een afgesproken eigen tent op de bevestiging zetten.",
      pt: "Pergunte se há disponibilidade e qual é o custo. Peça para incluir o combinado na confirmação da reserva.",
      zh: "向旅行社确认你的日期能否安排单人帐篷、费用是多少。若已确定，请对方写入预订确认单。",
    }),
  },
  {
    sort_order: 3,
    question_en: "What if my return is delayed?",
    question_ar: "كيف أخطط للتواصل إذا تأخرت العودة؟",
    question_i18n: JSON.stringify({
      fr: "Comment prévenir mes proches en cas de retard ?",
      de: "Was geschieht bei verspäteter Rückkehr?",
      es: "¿Cómo aviso si se retrasa la vuelta?",
      it: "Come avviso se rientro in ritardo?",
      nl: "Wat als ik later terugkom?",
      pt: "Como aviso se a volta atrasar?",
      zh: "返程延误时怎么让家人知道？",
    }),
    answer_en: "Share a realistic check-in window and the organiser's contact number with someone you trust. Ask the organiser how the team reports a delay if your phone has no reception.",
    answer_ar: "حددي فترة متوقعة للعودة مع المنظّم، وشاركي بياناته مع شخص تثقين به. اسألي كيف سيتلقى ذلك الشخص تحديثًا إذا لم تتوفر شبكة على هاتفكِ.",
    answer_i18n: JSON.stringify({
      fr: "Convenez d'une plage de retour et transmettez le contact de l'organisateur à un proche. Demandez comment une modification peut lui être signalée si vous ne captez pas.",
      de: "Geben Sie einer vertrauten Person ein Zeitfenster und die Nummer des Veranstalters. Klären Sie, wie das Team sie bei einer Verspätung informieren kann.",
      es: "Acuerda una franja de regreso y deja los datos del organizador a alguien de confianza. Pregunta cómo puede recibir esa persona un aviso si no tienes cobertura.",
      it: "Concorda un intervallo per il rientro, condividi il contatto dell'organizzatore e chiedi come la squadra può avvisare chi ti aspetta se non c'è segnale.",
      nl: "Spreek een terugkeervenster af, deel het nummer van de organisator en vraag hoe die je contactpersoon kan informeren als je telefoon geen bereik heeft.",
      pt: "Combine um intervalo de retorno, compartilhe o contato da empresa com alguém de confiança e pergunte como a equipe pode avisar essa pessoa se o celular ficar sem sinal.",
      zh: "分享预计返程时间和旅行社电话，并当面问清没有手机信号时团队如何向联系人通报情况。",
    }),
  },
];

// ── main ──────────────────────────────────────────────────────────────────────
async function main() {
  // Check if slug already exists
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

  // Replace FAQs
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
