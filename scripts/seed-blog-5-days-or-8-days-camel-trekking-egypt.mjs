import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ─── English content ───
const contentEn = `<p>Start by comparing five days if this is your first multi-day camel trek or if you have limited time. Compare eight days if you already enjoy repeated days of outdoor travel and camping. Check the daily riding and walking schedule, the transfer plan and the support arrangements before deciding. Five and eight refer to the whole itinerary, including any road transfers.</p>

<h2>Five or eight days at a glance</h2>
<table><thead><tr><th>What to compare</th><th>Five days</th><th>Eight days</th></tr></thead><tbody><tr><td>What the route lists</td><td>Trek begins near Wadi Al-Aqabat</td><td>Trek starts at Crystal Mountain; first camp at Agabat</td></tr><tr><td>Practical fit</td><td>Shorter overall commitment</td><td>More days of travel and camping</td></tr><tr><td>What to confirm</td><td>Cairo pickup or Bawiti meeting, and return</td><td>Daily saddle time, camp sequence and return</td></tr></tbody></table>

<h2>How the trek is organised</h2>
<p>A camel trek can combine riding, walking and vehicle transfers. Ask the operator to split the day into those three parts, and confirm when walking instead of riding is possible. The day may be shaped by the group, terrain and conditions. Compare the actual riding blocks, breaks and camps for your dates, especially if your picture of the trip is several hours in the saddle every day.</p>
<p>The terrain itself varies as you move — stretches of open sand, rockier ground, and the kind of shifting desert light that looks completely different at sunrise, midday, and sunset. Nights are spent camping, usually under genuinely dark, light-pollution-free skies. There's no fixed daily mileage we can promise you here, since every trek is shaped by the group, the camels, and the conditions on the day — but the rhythm is consistent: ride, rest, camp, repeat, with the pace set by the animals and the terrain rather than a bus schedule.</p>

<h2>The 5-Day Camel Trek: What It Involves</h2>
<p>A 5-day expedition is the shorter, more accessible option. It gives you enough time to genuinely settle into the rhythm of camel travel and multiple nights of desert camping, without requiring the kind of time commitment that rules out most travelers. You get real immersion — several consecutive days of riding and camping, not a single overnight — while still fitting into a standard vacation window.</p>
<p>The five-day page lists Cairo as its start and finish, but its day-one description says to meet the team in Bawiti, Bahariya Oasis, and transfer by 4×4 to a trekking start near Wadi Al-Aqabat. Ask whether pickup from your Cairo accommodation is included or whether the meeting point is in Bawiti.</p>

<h2>The 8-Day Camel Trek: What It Involves</h2>
<p>The published eight-day programme describes departing Cairo via Bahariya, starting the trek at Crystal Mountain and spending the first night at Agabat. Its public overview does not establish every later day's riding time, distance or route. Request the complete itinerary rather than assuming a slower pace or a fixed number of riding days.</p>
<p>This length suits travelers who already know they enjoy being outdoors for extended stretches, who want an immersive expedition rather than an introduction, and who have the schedule flexibility to commit a significant block of time to one trip.</p>

<h2>A Quick Way to Decide</h2>
<p>If you're still weighing it, a few questions tend to settle things:</p>
<ul>
<li><strong>How many days can you realistically take off?</strong> If five days is your ceiling, that's your answer — it's a complete expedition in its own right, not a compromise.</li>
<li><strong>Have you done multi-day outdoor trips before?</strong> First-timers generally get more out of five days; experienced trekkers tend to want the fuller eight-day arc.</li>
<li><strong>Do you want an introduction or an immersion?</strong> Five days gives you a genuine taste of desert life. Eight days gives you the deeper, slower version where the desert stops feeling new by day three or four and starts feeling familiar.</li>
</ul>

<h2>What to confirm before booking</h2>
<p>Ask for a sample day and a more demanding day on each route. Have the operator show when you ride, when you walk, where you stop and how much time is spent in transport. Confirm how the group will handle a stretch you prefer to walk, what the support vehicle carries and when it can meet the group. Ask where you sleep, how water is supplied and how the team plans rest and loads for the camels. Check whether the quote includes transfers, meals, camping equipment and any required permits. Keep a buffer if you have a flight or another tour after the expected Cairo return.</p>

<h3>Read the day plan rather than counting riding days</h3>
<p>Mark the transfer day, every night at camp and the expected return in your calendar. If the first afternoon includes a transfer and a short introduction, compare that with a later day spent longer on the trail. Ask what happens between the first and final camps. A route that calls for repeated stretches in the saddle may feel different from a route with similar total hours spread across more walking and rest stops.</p>

<h3>Compare two offers for the same group</h3>
<p>Tell the guide who is joining, whether anyone would rather walk parts of the route, and how many nights everyone is comfortable spending outdoors. Use the same dates, group size and Cairo pickup preference when requesting both quotes. Ask if tents and bedding are supplied, where drinking water is replenished and whether guests need to carry any of their own gear during the trek. A written list of inclusions helps you see what changes in the longer itinerary.</p>

<h3>Leave room for the next part of your trip</h3>
<p>Write down where the trek finishes and confirm who provides the final drive. If you have a fixed flight, train or hotel check-in, give the organiser the time and location before you book. Ask what options are available if a route changes and whether you can receive a revised schedule in writing. Compare the trek and the onward journey as one plan so the extra nights are supported by real time in your calendar.</p>

<h2>How This Fits Our Trips</h2>
<ul>
<li><a href="/en/journeys/5-day-white-desert-camel-trekking-camping-expedition">Five-day camel trekking and camping expedition</a></li>
<li><a href="/en/journeys/8-days-camel-program">Eight-day camel trekking programme</a></li>
</ul>

<h2>Still Deciding?</h2>
<p>If you're planning a camel trekking expedition in Egypt and can't quite settle on five days or eight, talk to us before you book. We can walk you through what each length honestly involves for someone in your situation, and help you land on the one that actually fits your time, fitness, and the kind of trip you're after.</p>
<p><a href="/en/journeys/5-day-white-desert-camel-trekking-camping-expedition">Enquire about fitting the trek to your dates</a></p>`;

// ─── Arabic content ───
const contentAr = `<p>لو دي أول رحلة ترحال بالجمال لأكثر من يوم، أو وقتك محدود، ابدأ بمقارنة برنامج الخمسة أيام. برنامج الثمانية أيام يستحق المقارنة لو متعود على السفر والتخييم لأيام متتالية. اسأل عن ساعات الركوب والمشي والنقل والدعم قبل الاختيار. عدد الأيام هو مدة البرنامج بالكامل، ويدخل فيها التنقل بالسيارة.</p>

<h2>مقارنة سريعة بين الرحلتين</h2>
<table><thead><tr><th>وجه المقارنة</th><th>خمسة أيام</th><th>ثمانية أيام</th></tr></thead><tbody><tr><td>بداية الترحال المنشورة</td><td>قرب وادي العقبات</td><td>جبل الكريستال وأول مبيت في العقبات</td></tr><tr><td>الوقت المطلوب</td><td>مدة أقصر</td><td>أيام أكثر للسفر والتخييم</td></tr><tr><td>ما الذي تؤكده؟</td><td>الاستلام من القاهرة أو اللقاء في الباويطي</td><td>ساعات الركوب والمبيت والعودة</td></tr></tbody></table>

<h2>إزاي يوم الترحال بيتقسم؟</h2>
<p>اليوم ممكن يجمع بين الركوب على الجمل والمشي والتنقل بالسيارة. اطلب من المنسق تقسيم اليوم إلى الأجزاء الثلاثة، واسأل متى يمكن المشي بدل الركوب. توزيع الوقت يتأثر بطبيعة الأرض وظروف اليوم ووتيرة المجموعة. المهم تعرف الوقت الفعلي لكل جزء حسب تاريخك، خصوصًا لو في حد في المجموعة مش معتاد على الركوب لفترات متتالية.</p>
<p>التضاريس نفسها تتغير أثناء تنقلك — مساحات من الرمال المفتوحة، وأرض أكثر صخورية، ونوعية الضوء الصحراوي المتغير الذي يبدو مختلفًا تمامًا عند الشروق والظهيرة والغروب. تُقضى الليالي في التخييم، عادةً تحت سماء مظلمة حقيقية خالية من تلوث الإضاءة. لا يمكننا أن نَعِدك هنا بمسافة يومية ثابتة، لأن كل رحلة تتشكل وفق المجموعة والجمال والظروف في ذلك اليوم تحديدًا — لكن الإيقاع ثابت: ركوب، راحة، تخييم، وتكرار، بوتيرة تحددها الحيوانات والتضاريس وليس جدول حافلة.</p>

<h2>رحلة الـ5 أيام: ما الذي تتضمنه؟</h2>
<p>رحلة الـ5 أيام هي الخيار الأقصر والأكثر سهولة في الوصول إليه. تمنحك وقتًا كافيًا للاستقرار فعليًا في إيقاع السفر بالجمال وقضاء عدة ليالٍ من التخييم الصحراوي، دون أن تتطلب منك التزامًا زمنيًا يستبعد معظم المسافرين. تحصل على انغماس حقيقي — عدة أيام متتالية من الركوب والتخييم، وليس ليلة واحدة فقط — مع بقائها ضمن نافذة إجازة اعتيادية.</p>
<p>صفحة الخمسة أيام تعرض القاهرة كبداية ونهاية، لكن وصف اليوم الأول يذكر لقاء الفريق في الباويطي بالواحات البحرية، ثم الانتقال بسيارة دفع رباعي إلى نقطة البداية قرب وادي العقبات. اسأل هل الاستلام من مكان إقامتك في القاهرة داخل السعر، أم المطلوب ترتيب وصولك إلى الباويطي.</p>

<h2>رحلة الـ8 أيام: ما الذي تتضمنه؟</h2>
<p>برنامج الثمانية أيام يذكر التحرك من القاهرة عبر الواحات البحرية، وبداية الترحال من جبل الكريستال، والمبيت الأول في العقبات. الجزء الظاهر من البرنامج لا يكفي لتحديد ساعات الركوب أو المسافة لكل يوم لاحق. اطلب الجدول الكامل لتاريخك واسأل عن خط السير والمبيت قبل ما تقارن المدة.</p>
<p>تناسب هذه المدة المسافرين الذين يعرفون مسبقًا أنهم يستمتعون بقضاء فترات طويلة في الهواء الطلق، ويريدون رحلة استغراقية حقيقية وليس مجرد مقدمة تعريفية، ولديهم مرونة في الجدول الزمني تسمح لهم بتخصيص فترة زمنية كبيرة لرحلة واحدة.</p>

<h2>طريقة سريعة لاتخاذ القرار</h2>
<p>إذا كنت لا تزال مترددًا، فإن بضعة أسئلة عادةً ما تحسم الأمر:</p>
<ul>
<li><strong>كم عدد الأيام التي يمكنك تخصيصها فعليًا؟</strong> إذا كانت خمسة أيام هي الحد الأقصى لديك، فهذه هي إجابتك — فهي رحلة كاملة بحد ذاتها، وليست حلًا وسطًا.</li>
<li><strong>هل خضت من قبل رحلات خارجية متعددة الأيام؟</strong> عادةً ما يستفيد من يجربون ذلك لأول مرة من مدة الخمسة أيام أكثر؛ بينما يميل أصحاب الخبرة إلى الرغبة في المسار الأكمل للثمانية أيام.</li>
<li><strong>هل تريد مقدمة تعريفية أم انغماسًا كاملًا؟</strong> تمنحك الخمسة أيام لمحة حقيقية عن حياة الصحراء. أما الثمانية أيام فتمنحك النسخة الأعمق والأبطأ، حيث تتوقف الصحراء عن الشعور بالجدة بحلول اليوم الثالث أو الرابع وتبدأ بالشعور بالألفة.</li>
</ul>

<h2>ماذا تسأل قبل تأكيد الحجز؟</h2>
<p>اطلب نموذجًا ليوم اعتيادي ويوم فيه مسافة أطول أو وقت أطول في الركوب. اكتب الأجزاء المخصصة للمشي والركوب والراحة والنقل. اسأل مين مع المجموعة في كل مرحلة، وإيه اللي تنقله سيارة الدعم ومتى يمكنها مقابلة المجموعة. راجع تفاصيل الخيام والمياه والوجبات، واسأل عن فترات راحة الجمال وتوزيع الأحمال، والتصاريح والطريقة المقترحة للتواصل لو تغير المسار.</p>

<h3>افصل بين أيام الرحلة وساعات الركوب</h3>
<p>اطلب من المنسّق جدولًا يوضح كل يوم من أول الاستلام حتى العودة. في اليوم الأول، اعرف متى يبدأ الترحال بعد الوصول من القاهرة أو اللقاء في الباويطي. وفي الأيام التالية اسأل عن عدد ساعات المشي والركوب، وأطول فترة متصلة في كل مرحلة. الفرق بين برنامج فيه فترات ركوب قصيرة متفرقة وبرنامج فيه فترات أطول متصلة مهم حتى لو إجمالي الساعات متقارب.</p>

<h3>قارن ظروف المبيت مع احتياجات المجموعة</h3>
<p>في برنامج يمتد عدة أيام، ترتيبات المخيم بتفرق في اختيارك بقدر اختيار المسار. اسأل عن نوع الخيمة ومستلزمات النوم المتوفرة، وما يجدر بك إحضاره بنفسك حسب موعد السفر. اعرف أيضًا أين تُحفظ الحقائب وما الذي تحمله معك أثناء المشي أو الركوب. إذا كان معك شخص يفضل المشي أو لا يرغب في ركوب الجمل طوال اليوم، اطلب من المنسّق تحديد المراحل المناسبة له مسبقًا.</p>

<h3>اطلب عرضين بنفس البيانات</h3>
<p>ابعت تاريخ السفر وعدد المسافرين ونقطة الاستلام المفضلة في رسالة واحدة. اطلب مقارنة بين البرنامجين بحسب المبيت ووقت الطريق والتجهيزات والوجبات والتصاريح. اذكر أي احتياج للمجموعة واطلب توضيح الترتيب المتاح بالفعل.</p>

<h2>كيف تتناسب هذه الرحلات مع برامجنا</h2>
<ul>
<li><a href="/ar/journeys/5-day-white-desert-camel-trekking-camping-expedition">رحلة الترحال بالجمال والتخييم لخمسة أيام</a></li>
<li><a href="/ar/journeys/8-days-camel-program">برنامج الترحال بالجمال لثمانية أيام</a></li>
</ul>

<h2>لا تزال مترددًا؟</h2>
<p>إذا كنت تخطط لرحلة ترحال بالجمال في مصر ولم تستقر بعد بين خمسة أيام أو ثمانية، تواصل معنا قبل الحجز. يمكننا أن نوضح لك بصراحة ما تتضمنه كل مدة فعليًا بالنسبة لشخص في وضعك، ونساعدك على الوصول إلى الخيار الذي يناسب فعلًا وقتك ولياقتك ونوع الرحلة التي تبحث عنها.</p>
<p><a href="/ar/journeys/5-day-white-desert-camel-trekking-camping-expedition">استفسر عن برنامج يناسب تاريخك</a></p>`;

// ─── i18n content ───
const contentI18n = JSON.stringify({
  fr: `<p>Comparez d'abord cinq jours si c'est votre premier trek chamelier de plusieurs jours ou si votre temps est limité. Envisagez huit jours si vous appréciez déjà les séjours prolongés en plein air et le bivouac. Comparez les étapes à pied ou en selle, les transferts et l'assistance. La durée affichée couvre le circuit entier, y compris ses trajets en véhicule.</p>

<h2>Les deux circuits en bref</h2>
<table><thead><tr><th>Critère</th><th>Cinq jours</th><th>Huit jours</th></tr></thead><tbody><tr><td>Début du trek publié</td><td>Près du wadi Al-Aqabat</td><td>Montagne de Cristal, puis premier bivouac à Agabat</td></tr><tr><td>Durée</td><td>Séjour plus court</td><td>Davantage de jours de voyage</td></tr><tr><td>À confirmer</td><td>Prise en charge au Caire ou rendez-vous à Bawiti</td><td>Temps en selle, bivouacs et retour</td></tr></tbody></table>

<h2>Comment se déroule le trek</h2>
<p>Une étape peut associer marche, monte et transport en véhicule. Demandez à l'organisateur de distinguer ces trois parties et de préciser quand vous pouvez marcher plutôt que monter. Le terrain, les conditions et la composition du groupe influencent le déroulé. Comparez les étapes réelles pour vos dates.</p>
<p>Le terrain lui-même évolue au fil du trajet — étendues de sable ouvert, sols plus rocailleux, et cette lumière désertique changeante qui n'a rien à voir au lever du soleil, en milieu de journée ou au coucher. Les nuits se passent sous la tente, généralement sous un ciel véritablement sombre, sans pollution lumineuse. Nous ne pouvons pas vous promettre de distance quotidienne fixe ici, car chaque trek dépend du groupe, des chameaux et des conditions du jour — mais le rythme, lui, reste constant : monter, se reposer, camper, recommencer, à l'allure dictée par les animaux et le terrain plutôt que par un horaire de bus.</p>

<h2>Le trek de 5 jours : ce qu'il implique</h2>
<p>Une expédition de 5 jours est la formule la plus courte et la plus accessible. Elle vous laisse le temps de vraiment vous installer dans le rythme du voyage à dos de chameau et de passer plusieurs nuits de camping dans le désert, sans exiger l'engagement temporel qui écarte la plupart des voyageurs.</p>
<p>La fiche de cinq jours indique Le Caire comme départ et arrivée, mais le descriptif du premier jour fixe un rendez-vous à Bawiti, dans l'oasis de Bahariya, puis un trajet en 4×4 vers le départ près du wadi Al-Aqabat. Demandez si la prise en charge à votre hébergement au Caire est incluse.</p>

<h2>Le trek de 8 jours : ce qu'il implique</h2>
<p>Le programme de huit jours décrit un départ du Caire via Bahariya, un début de trek à la montagne de Cristal et un premier bivouac à Agabat. L'aperçu publié ne précise pas la durée en selle de chaque journée. Demandez le programme complet avant de comparer la cadence et les distances.</p>
<p>Cette durée convient aux voyageurs qui savent déjà qu'ils apprécient de longues périodes en plein air, qui recherchent une expédition immersive plutôt qu'une initiation, et dont l'emploi du temps permet de consacrer un bloc de temps conséquent à un seul voyage.</p>

<h2>Une façon rapide de décider</h2>
<p>Si vous hésitez encore, quelques questions permettent généralement de trancher :</p>
<ul>
<li><strong>Combien de jours pouvez-vous réellement vous libérer ?</strong> Si cinq jours est votre plafond, voilà votre réponse — c'est une expédition complète en soi, pas un compromis.</li>
<li><strong>Avez-vous déjà fait des voyages de plein air de plusieurs jours ?</strong> Les novices tirent généralement davantage parti de cinq jours ; les trekkeurs expérimentés recherchent souvent l'arc plus complet des huit jours.</li>
<li><strong>Voulez-vous une initiation ou une immersion ?</strong> Cinq jours vous donnent un véritable avant-goût de la vie dans le désert. Huit jours vous offrent la version plus profonde et plus lente, où le désert cesse de paraître nouveau vers le troisième ou quatrième jour et commence à devenir familier.</li>
</ul>

<h2>Vérifier les détails avant de réserver</h2>
<p>Demandez un exemple d'étape habituelle et d'étape plus longue. Repérez les temps de marche, de monte, de pause et de transfert. Vérifiez ce que transporte le véhicule d'assistance et les endroits où il peut retrouver le groupe. Demandez comment sont prévus le couchage, l'eau, les repas et les pauses des animaux. Vérifiez ce qui est compris, notamment les transferts, le bivouac, le matériel et les autorisations.</p>

<h3>Séparez les journées de voyage des heures en selle</h3>
<p>Notez le départ, les nuits annoncées et le retour sur votre calendrier. Demandez quelles journées incluent beaucoup de transfert ou une première prise en main, puis lesquelles passent davantage de temps sur la piste. Plusieurs plages courtes ne représentent pas le même effort qu'une longue étape continue.</p>

<h3>Comparez les devis dans les mêmes conditions</h3>
<p>Dans les deux demandes, donnez les mêmes dates, le nombre de voyageurs et votre hébergement au Caire. Signalez si quelqu'un souhaite marcher une partie du trajet. Demandez ce qui est fourni au bivouac, où l'eau est disponible et quel matériel vous devez transporter vous-même.</p>

<h3>Positionnez le retour dans votre calendrier</h3>
<p>Si vous avez un vol, un train ou un autre séjour après le trek, communiquez l'heure et le lieu du prochain rendez-vous. Vérifiez le point de dépose et demandez quelle marge prévoir en cas de changement d'itinéraire.</p>

<h2>Comment cela s'intègre dans nos voyages</h2>
<ul>
<li><a href="/fr/journeys/5-day-white-desert-camel-trekking-camping-expedition">Expédition chamelière et bivouac de cinq jours</a></li>
<li><a href="/fr/journeys/8-days-camel-program">Circuit chamelier de huit jours</a></li>
</ul>

<h2>Encore indécis ?</h2>
<p>Si vous planifiez une expédition à dos de chameau en Égypte et n'arrivez pas à trancher entre cinq et huit jours, parlez-nous avant de réserver. Nous pouvons vous expliquer honnêtement ce qu'implique chaque durée pour quelqu'un dans votre situation.</p>
<p><a href="/fr/journeys/5-day-white-desert-camel-trekking-camping-expedition">Demander un devis en fonction de vos dates</a></p>`,

  de: `<p>Vergleichen Sie zuerst fünf Tage, wenn dies Ihre erste mehrtägige Kameltour ist oder Ihnen wenig Zeit bleibt. Acht Tage kommen infrage, wenn Sie längere Reisen mit mehreren Nächten im Freien mögen. Klären Sie Reitzeit, Fußetappen, Transfers und Unterstützung. Die beworbene Dauer umfasst die ganze Tour einschließlich der Fahrten.</p>

<h2>Touren im Überblick</h2>
<table><thead><tr><th>Kriterium</th><th>Fünf Tage</th><th>Acht Tage</th></tr></thead><tbody><tr><td>Ausgangspunkt des Treks</td><td>Nahe Wadi Al-Aqabat</td><td>Kristallberg, erstes Camp in Agabat</td></tr><tr><td>Zeitlicher Rahmen</td><td>Kürzere Gesamtdauer</td><td>Mehr Tage unterwegs</td></tr><tr><td>Zu klären</td><td>Abholung in Kairo oder Treffen in Bawiti</td><td>Reitzeiten, Camps und Rückkehr</td></tr></tbody></table>

<h2>Wie der Trek organisiert wird</h2>
<p>Eine Tagesetappe kann Reiten, Gehen und Fahrten im Geländewagen verbinden. Fragen Sie nach der Aufteilung und wann ein Wechsel vom Reiten zum Gehen möglich ist. Gelände, Bedingungen und Gruppentempo beeinflussen den Ablauf.</p>
<p>Das Gelände selbst verändert sich während der Reise — offene Sandflächen, steinigeres Terrain und jenes wechselnde Wüstenlicht, das bei Sonnenaufgang, am Mittag und bei Sonnenuntergang völlig verschieden aussieht. Die Nächte verbringt man im Zeltlager, meist unter einem wirklich dunklen, lichtverschmutzungsfreien Himmel.</p>

<h2>Die 5-tägige Kameltrekking-Tour: Was sie bedeutet</h2>
<p>Eine 5-tägige Expedition ist die kürzere, zugänglichere Option. Sie gibt Ihnen genug Zeit, sich wirklich auf den Rhythmus des Kamelreisens einzulassen und mehrere Nächte in der Wüste zu campen, ohne die Art von Zeitaufwand zu erfordern, die für die meisten Reisenden nicht infrage kommt.</p>
<p>Die Fünftagestour nennt Kairo als Start und Ziel, doch im Text zum ersten Tag steht das Treffen in Bawiti in der Oase Bahariya. Anschließend geht es im Geländewagen zum Trekkingstart nahe Wadi Al-Aqabat. Lassen Sie bestätigen, ob die Abholung an Ihrer Unterkunft in Kairo inbegriffen ist.</p>

<h2>Die 8-tägige Kameltrekking-Tour: Was sie bedeutet</h2>
<p>Die veröffentlichte Achttagestour startet in Kairo und führt über Bahariya zum Kristallberg, wo der Trek beginnt. Das erste Camp liegt in Agabat. Der sichtbare Ablauf nennt keine tägliche Reitzeit für alle folgenden Etappen. Bitten Sie vor der Buchung um den vollständigen Tagesplan.</p>
<p>Diese Dauer passt zu Reisenden, die bereits wissen, dass sie längere Zeit im Freien genießen, die eine umfassende Expedition statt einer Einführung suchen.</p>

<h2>Eine schnelle Entscheidungshilfe</h2>
<p>Falls Sie noch unentschlossen sind, helfen meist ein paar Fragen weiter:</p>
<ul>
<li><strong>Wie viele Tage können Sie realistisch freimachen?</strong> Wenn fünf Tage Ihre Obergrenze sind, haben Sie Ihre Antwort — es ist eine vollständige Expedition für sich, kein Kompromiss.</li>
<li><strong>Haben Sie schon mehrtägige Outdoor-Reisen gemacht?</strong> Erstbesucher profitieren meist mehr von fünf Tagen; erfahrene Trekker wollen oft den vollständigeren Bogen der acht Tage.</li>
<li><strong>Wollen Sie eine Einführung oder ein vollständiges Eintauchen?</strong> Fünf Tage geben Ihnen einen echten Vorgeschmack auf das Wüstenleben. Acht Tage geben Ihnen die tiefere, langsamere Version.</li>
</ul>

<h2>Vor der Buchung klären</h2>
<p>Fragen Sie nach einer typischen und einer längeren Tagesetappe. Lassen Sie sich sagen, wann geritten, gegangen oder gefahren wird und wo Pausen geplant sind. Prüfen Sie, ob Transfers, Campausrüstung, Verpflegung und Genehmigungen im Preis stehen.</p>

<h3>Reisetage und Zeit im Sattel getrennt prüfen</h3>
<p>Tragen Sie Abholung, Campnächte und Rückkehr in Ihren Kalender ein. Lassen Sie sich für jeden Tag nennen, was als Fahrt, Fußweg, Reitzeit oder Pause geplant ist.</p>

<h3>Unterkunft und Ausrüstung für die Gruppe abgleichen</h3>
<p>Fragen Sie, welche Zelte und Schlafsachen bereitstehen und was Sie für Ihre Daten selbst einpacken sollen. Prüfen Sie, wo Gepäck und Trinkwasser mitgeführt werden.</p>

<h3>Angebote zu denselben Bedingungen anfordern</h3>
<p>Nennen Sie beiden Anfragen dieselben Daten, dieselbe Gruppengröße und denselben gewünschten Abholort in Kairo. So können Sie sehen, welche Tage und welche Leistungen im längeren Programm tatsächlich hinzukommen.</p>

<h2>Wie das zu unseren Reisen passt</h2>
<ul>
<li><a href="/de/journeys/5-day-white-desert-camel-trekking-camping-expedition">Fünftägiger Kameltrek mit Camping</a></li>
<li><a href="/de/journeys/8-days-camel-program">Achttägiges Kameltrekking-Programm</a></li>
</ul>

<h2>Noch unentschlossen?</h2>
<p>Wenn Sie eine Kameltrekking-Expedition in Ägypten planen und sich zwischen fünf und acht Tagen nicht entscheiden können, sprechen Sie uns vor der Buchung an. Wir erklären Ihnen ehrlich, was jede Dauer für jemanden in Ihrer Situation tatsächlich bedeutet.</p>
<p><a href="/de/journeys/5-day-white-desert-camel-trekking-camping-expedition">Kameltour für Ihre Reisedaten anfragen</a></p>`,

  es: `<p>Empieza comparando cinco días si sería tu primera travesía de varios días en camello o tienes poco tiempo. Valora ocho días si ya disfrutas viajando y acampando durante varios días seguidos. Comprueba las horas a pie y en camello, los traslados y el apoyo. La duración anunciada incluye el itinerario completo y sus desplazamientos en coche.</p>

<h2>Comparación rápida</h2>
<table><thead><tr><th>Criterio</th><th>Cinco días</th><th>Ocho días</th></tr></thead><tbody><tr><td>Inicio publicado del trekking</td><td>Cerca de Wadi Al-Aqabat</td><td>Montaña de Cristal y primer campamento en Agabat</td></tr><tr><td>Tiempo</td><td>Menor duración total</td><td>Más días de viaje</td></tr><tr><td>Confirma antes de pagar</td><td>Recogida en El Cairo o encuentro en Bawiti</td><td>Horas de montura, acampadas y regreso</td></tr></tbody></table>

<h2>Cómo se organiza una etapa</h2>
<p>Una etapa puede combinar trayectos a pie, en camello y en vehículo. Pide que te indiquen cuánto tiempo corresponde a cada parte y cuándo es posible caminar en vez de montar. El terreno, las condiciones y el ritmo del grupo influyen.</p>
<p>El propio terreno cambia a medida que avanzas: tramos de arena abierta, suelo más pedregoso y esa luz del desierto cambiante que resulta completamente distinta al amanecer, al mediodía y al atardecer. Las noches se pasan acampando, normalmente bajo un cielo genuinamente oscuro.</p>

<h2>El trekking de 5 días: qué implica</h2>
<p>Una expedición de 5 días es la opción más corta y accesible. Te da tiempo suficiente para asentarte de verdad en el ritmo del viaje en camello y pasar varias noches de acampada en el desierto, sin exigir el tipo de compromiso de tiempo que descarta a la mayoría de los viajeros.</p>
<p>La ficha de cinco días muestra El Cairo como inicio y fin, pero el primer día menciona un encuentro en Bawiti, en el oasis de Bahariya, y un traslado en 4×4 hasta las inmediaciones de Wadi Al-Aqabat.</p>

<h2>El trekking de 8 días: qué implica</h2>
<p>El programa de ocho días sale de El Cairo por Bahariya, inicia el trekking en la Montaña de Cristal y sitúa el primer campamento en Agabat. La información pública no detalla la duración en camello de todos los días posteriores. Solicita el plan completo antes de comparar el ritmo.</p>
<p>Esta duración conviene a viajeros que ya saben que disfrutan de pasar largos periodos al aire libre y buscan una expedición inmersiva.</p>

<h2>Una forma rápida de decidir</h2>
<p>Si todavía lo estás valorando, unas pocas preguntas suelen resolver la duda:</p>
<ul>
<li><strong>¿Cuántos días puedes sacar realmente?</strong> Si cinco días es tu límite, ahí tienes la respuesta: es una expedición completa por derecho propio, no un compromiso.</li>
<li><strong>¿Has hecho antes viajes al aire libre de varios días?</strong> Quienes lo hacen por primera vez suelen aprovechar mejor los cinco días; los trekkers con experiencia suelen querer el arco más completo de los ocho días.</li>
<li><strong>¿Buscas una introducción o una inmersión?</strong> Cinco días te dan un verdadero anticipo de la vida en el desierto. Ocho días te dan la versión más profunda y pausada.</li>
</ul>

<h2>Qué confirmar antes de reservar</h2>
<p>Pide un ejemplo de una etapa habitual y otra más larga. Distingue el tiempo a pie, en camello, de pausa y en coche. Confirma traslados, equipo y permisos incluidos.</p>

<h3>Separa los días de viaje de las horas en camello</h3>
<p>Apunta en tu calendario la recogida, las noches previstas y el regreso. Pide saber qué parte del primer día se dedica al traslado y qué parte a familiarizarse con la montura.</p>

<h3>Compara presupuestos para el mismo grupo</h3>
<p>Envía las mismas fechas, cuántas personas sois y dónde queréis que os recojan. Pregunta qué ropa de cama y material facilitan, dónde se repone el agua y qué debes llevar durante la marcha.</p>

<h3>Encaja el regreso con el resto del viaje</h3>
<p>Si al volver tienes un tren, vuelo o alojamiento en otro lugar, indica el punto y la hora de tu siguiente cita. Confirma dónde te dejarán y qué margen recomienda el organizador.</p>

<h2>Cómo encaja esto con nuestros viajes</h2>
<ul>
<li><a href="/es/journeys/5-day-white-desert-camel-trekking-camping-expedition">Expedición de cinco días en camello con acampada</a></li>
<li><a href="/es/journeys/8-days-camel-program">Programa de ocho días en camello</a></li>
</ul>

<h2>¿Aún indeciso?</h2>
<p>Si estás planeando una expedición en camello por Egipto y no terminas de decidirte entre cinco u ocho días, habla con nosotros antes de reservar.</p>
<p><a href="/es/journeys/5-day-white-desert-camel-trekking-camping-expedition">Consulta por las fechas que te interesan</a></p>`,

  it: `<p>Confronta prima i cinque giorni se sarebbe la tua prima traversata di più giorni in cammello o hai poco tempo. Valuta otto giorni se ami già viaggiare e dormire all'aperto per più giornate consecutive. Verifica durata delle tappe a piedi e in sella, trasferimenti e assistenza. La durata indicata comprende anche gli spostamenti in veicolo.</p>

<h2>I programmi in breve</h2>
<table><thead><tr><th>Criterio</th><th>Cinque giorni</th><th>Otto giorni</th></tr></thead><tbody><tr><td>Partenza del trekking</td><td>Presso Wadi Al-Aqabat</td><td>Montagna di Cristallo e primo campo ad Agabat</td></tr><tr><td>Durata</td><td>Viaggio più breve</td><td>Più giorni di viaggio</td></tr><tr><td>Da verificare</td><td>Prelievo al Cairo o incontro a Bawiti</td><td>Ore in sella, campi e rientro</td></tr></tbody></table>

<h2>Come si organizza una tappa</h2>
<p>Una giornata può alternare cammino, cammello e trasferimenti. Chiedi quanto tempo è previsto per ciascun tratto e quando è possibile camminare anziché stare in sella.</p>
<p>Il terreno stesso cambia man mano che si avanza: tratti di sabbia aperta, suolo più roccioso, e quella luce del deserto mutevole che appare completamente diversa all'alba, a mezzogiorno e al tramonto. Le notti si trascorrono in campeggio, di solito sotto un cielo davvero buio.</p>

<h2>Il trekking di 5 giorni: che cosa comporta</h2>
<p>Una spedizione di 5 giorni è l'opzione più breve e accessibile. Vi dà il tempo sufficiente per entrare davvero nel ritmo del viaggio in cammello e trascorrere diverse notti di campeggio nel deserto, senza richiedere quel tipo di impegno temporale che esclude la maggior parte dei viaggiatori.</p>
<p>La scheda dei cinque giorni indica Il Cairo come partenza e arrivo, ma la descrizione del primo giorno cita l'incontro a Bawiti, nell'oasi di Bahariya, e il trasferimento in fuoristrada per Wadi Al-Aqabat.</p>

<h2>Il trekking di 8 giorni: che cosa comporta</h2>
<p>Gli otto giorni prevedono una partenza dal Cairo via Bahariya, l'inizio del trekking alla Montagna di Cristallo e il primo campo ad Agabat. L'anteprima pubblica non indica le ore in sella di ogni tappa successiva. Chiedi il programma completo per confrontare tempi e distanze.</p>
<p>Questa durata è adatta a viaggiatori che già sanno di amare le lunghe permanenze all'aperto e che cercano una spedizione immersiva.</p>

<h2>Un modo rapido per decidere</h2>
<p>Se sei ancora indeciso, alcune domande di solito risolvono il dubbio:</p>
<ul>
<li><strong>Quanti giorni puoi realisticamente ricavare?</strong> Se cinque giorni è il tuo limite massimo, ecco la risposta: è una spedizione completa a sé stante, non un compromesso.</li>
<li><strong>Hai già fatto viaggi all'aperto di più giorni?</strong> Chi è alle prime armi generalmente trae più beneficio da cinque giorni; i trekker esperti tendono a volere l'arco più completo degli otto giorni.</li>
<li><strong>Vuoi un'introduzione o un'immersione?</strong> Cinque giorni ti danno un vero assaggio della vita nel deserto. Otto giorni ti danno la versione più profonda e lenta.</li>
</ul>

<h2>Cosa verificare prima di prenotare</h2>
<p>Chiedi una giornata tipo e una delle giornate più lunghe. Separa le ore a piedi, in sella, in auto e le pause. Controlla che cosa comprende il preventivo per i trasferimenti, i permessi e l'attrezzatura.</p>

<h3>Distingui i giorni di viaggio dalle ore in sella</h3>
<p>Segna la partenza, le notti al campo e il rientro sul calendario. Chiedi quali ore del primo giorno sono dedicate al trasferimento e quali alla prima esperienza con il cammello.</p>

<h3>Confronta due offerte a parità di condizioni</h3>
<p>Indica le stesse date, il numero delle persone e il punto di ritiro al Cairo. Fatti dire quali tende e dotazioni sono fornite, dove si trova l'acqua e cosa devi portare durante il tragitto.</p>

<h3>Organizza il pernottamento e la continuazione del viaggio</h3>
<p>Se al termine vai in un altro albergo, prendi un treno o hai un volo, comunica l'orario e il luogo della partenza. Chiedi dove termina il trasferimento e quanto margine serve.</p>

<h2>Come si inserisce nei nostri viaggi</h2>
<ul>
<li><a href="/it/journeys/5-day-white-desert-camel-trekking-camping-expedition">Spedizione di cinque giorni in cammello con campeggio</a></li>
<li><a href="/it/journeys/8-days-camel-program">Programma di otto giorni in cammello</a></li>
</ul>

<h2>Ancora indeciso?</h2>
<p>Se stai pianificando una spedizione in cammello in Egitto e non riesci a decidere tra cinque e otto giorni, parla con noi prima di prenotare.</p>
<p><a href="/it/journeys/5-day-white-desert-camel-trekking-camping-expedition">Chiedi informazioni sulle tue date</a></p>`,

  nl: `<p>Vergelijk eerst vijf dagen als dit je eerste meerdaagse kameeltocht is of als je weinig tijd hebt. Overweeg acht dagen als je al graag meerdere dagen buiten reist en kampeert. Check uren in het zadel, stukken te voet, transfers en ondersteuning. Het aantal dagen omvat de hele reis, inclusief verplaatsingen met een voertuig.</p>

<h2>De routes in het kort</h2>
<table><thead><tr><th>Criterium</th><th>Vijf dagen</th><th>Acht dagen</th></tr></thead><tbody><tr><td>Start van de trektocht</td><td>Bij Wadi Al-Aqabat</td><td>Kristalberg, eerste kamp in Agabat</td></tr><tr><td>Duur</td><td>Kortere reis</td><td>Meer dagen onderweg</td></tr><tr><td>Vooraf bevestigen</td><td>Ophalen in Caïro of afspraak in Bawiti</td><td>Uren in het zadel, kampen en terugkeer</td></tr></tbody></table>

<h2>Hoe een dag is opgebouwd</h2>
<p>Een dag kan bestaan uit lopen, kameelrijden en verplaatsingen met een terreinwagen. Vraag hoeveel tijd voor elk onderdeel is gepland en wanneer je kunt lopen in plaats van rijden.</p>
<p>Het terrein zelf verandert onderweg — stukken open zand, rotsachtiger grond, en dat wisselende woestijnlicht dat er bij zonsopgang, op het middaguur en bij zonsondergang telkens compleet anders uitziet. De nachten breng je kamperend door, meestal onder een écht donkere, lichtvervuilingsvrije hemel.</p>

<h2>De 5-daagse kameeltrektocht: wat het inhoudt</h2>
<p>Een expeditie van 5 dagen is de kortere, toegankelijkere optie. Het geeft je genoeg tijd om echt te wennen aan het ritme van reizen op een kameel en meerdere nachten in de woestijn te kamperen, zonder de tijdsinvestering te vragen die voor de meeste reizigers een no-go is.</p>
<p>De vijfdaagse pagina noemt Caïro als begin en einde, maar de eerste dag beschrijft een ontmoeting in Bawiti in de Bahariya-oase. Vanaf daar brengt een 4×4 je naar het startpunt bij Wadi Al-Aqabat.</p>

<h2>De 8-daagse kameeltrektocht: wat het inhoudt</h2>
<p>De acht dagen beginnen volgens het programma in Caïro en gaan via Bahariya, met de Kristalberg als start van de trek en Agabat als eerste kamp. De openbare beschrijving geeft geen volledige rijtijd per latere dag. Vraag daarom het volledige schema.</p>
<p>Deze duur past bij reizigers die al weten dat ze genieten van langere periodes buiten en die een onderdompelende expeditie zoeken in plaats van een kennismaking.</p>

<h2>Een snelle manier om te beslissen</h2>
<p>Als je nog twijfelt, helpen een paar vragen meestal om eruit te komen:</p>
<ul>
<li><strong>Hoeveel dagen kun je realistisch vrijmaken?</strong> Als vijf dagen je plafond is, is dat meteen je antwoord — het is een volwaardige expeditie op zichzelf, geen compromis.</li>
<li><strong>Heb je eerder meerdaagse buitentochten gemaakt?</strong> Wie het voor het eerst doet, haalt doorgaans meer uit vijf dagen; ervaren trekkers willen vaak de volledigere boog van acht dagen.</li>
<li><strong>Wil je een kennismaking of een onderdompeling?</strong> Vijf dagen geven je een echte indruk van het woestijnleven. Acht dagen geven je de diepere, rustigere versie.</li>
</ul>

<h2>Wat je vóór het boeken wilt weten</h2>
<p>Vraag om een voorbeeld van een normale dag en een langere etappe. Bekijk de tijd te voet, in het zadel, in de auto en voor pauzes. Bekijk of vervoer, uitrusting en vergunningen in de prijs zitten.</p>

<h3>Tel dagen onderweg en uren in het zadel apart</h3>
<p>Zet het vertrek, de kampnachten en de thuiskomst in je agenda. Vraag hoeveel van de eerste dag opgaat aan de rit en de kennismaking.</p>

<h3>Vergelijk offertes voor dezelfde groep</h3>
<p>Geef voor beide voorstellen dezelfde data, groepsgrootte en ophaalplek in Caïro op. Vertel of iemand een deel te voet wil doen. Vraag hoe de tenten en slaapspullen zijn geregeld.</p>

<h3>Bekijk ook wat je na de tocht hebt gepland</h3>
<p>Moet je na afloop een trein of vlucht halen, of naar een ander hotel, geef dan plaats en tijd door. Vraag waar je wordt afgezet en hoeveel tijd de organisator aanraadt voor je aansluiting.</p>

<h2>Hoe dit in onze reizen past</h2>
<ul>
<li><a href="/nl/journeys/5-day-white-desert-camel-trekking-camping-expedition">Vijfdaagse kameeltrektocht met kamperen</a></li>
<li><a href="/nl/journeys/8-days-camel-program">Achtdaagse kameeltrektocht</a></li>
</ul>

<h2>Nog steeds twijfelend?</h2>
<p>Als je een kameeltrektocht in Egypte plant en niet goed uit vijf of acht dagen komt, neem dan contact met ons op voordat je boekt.</p>
<p><a href="/nl/journeys/5-day-white-desert-camel-trekking-camping-expedition">Vraag naar de route voor jouw data</a></p>`,

  pt: `<p>Compare primeiro cinco dias se for sua primeira travessia de vários dias em camelo ou se você tiver pouco tempo. Considere oito dias se já gosta de viajar e acampar por vários dias seguidos. Confira o tempo de montaria, caminhada e traslado. A duração anunciada inclui o roteiro inteiro, com os deslocamentos de carro.</p>

<h2>Roteiros em resumo</h2>
<table><thead><tr><th>Critério</th><th>Cinco dias</th><th>Oito dias</th></tr></thead><tbody><tr><td>Início da travessia</td><td>Perto de Wadi Al-Aqabat</td><td>Montanha de Cristal e primeiro acampamento em Agabat</td></tr><tr><td>Duração</td><td>Viagem mais curta</td><td>Mais dias de viagem</td></tr><tr><td>O que confirmar</td><td>Embarque no Cairo ou encontro em Bawiti</td><td>Tempo na sela, acampamentos e retorno</td></tr></tbody></table>

<h2>Como funciona um dia de travessia</h2>
<p>Um dia pode combinar caminhada, montaria e traslado. Peça a previsão de tempo para cada trecho e pergunte em que momentos é possível caminhar em vez de montar.</p>
<p>O próprio terreno muda ao longo do percurso — trechos de areia aberta, solo mais rochoso, e aquela luz do deserto em constante mudança, completamente diferente ao nascer do sol, ao meio-dia e ao pôr do sol. As noites passam-se a acampar, normalmente sob um céu genuinamente escuro.</p>

<h2>O trekking de 5 dias: o que implica</h2>
<p>Uma expedição de 5 dias é a opção mais curta e acessível. Dá-lhe tempo suficiente para se instalar genuinamente no ritmo da viagem em camelo e passar várias noites a acampar no deserto, sem exigir o tipo de compromisso de tempo que afasta a maioria dos viajantes.</p>
<p>A página de cinco dias indica o Cairo como início e fim, mas a descrição do primeiro dia cita um encontro com a equipe em Bawiti, no oásis de Bahariya, e traslado de 4×4 até a região de Wadi Al-Aqabat.</p>

<h2>O trekking de 8 dias: o que implica</h2>
<p>O roteiro de oito dias sai do Cairo, passa por Bahariya e começa a travessia na Montanha de Cristal. O primeiro acampamento fica em Agabat. O resumo público não detalha o tempo de montaria de cada dia. Peça a programação completa antes de comparar o ritmo e as distâncias.</p>
<p>Esta duração é adequada para viajantes que já sabem que gostam de passar longos períodos ao ar livre e que procuram uma expedição imersiva.</p>

<h2>Uma forma rápida de decidir</h2>
<p>Se ainda está a ponderar, algumas perguntas costumam resolver a questão:</p>
<ul>
<li><strong>Quantos dias consegue realmente reservar?</strong> Se cinco dias é o seu limite, aí está a sua resposta — é uma expedição completa por si só, não um compromisso.</li>
<li><strong>Já fez viagens ao ar livre de vários dias antes?</strong> Quem experimenta pela primeira vez geralmente aproveita mais os cinco dias; os trekkers experientes tendem a querer o arco mais completo dos oito dias.</li>
<li><strong>Quer uma introdução ou uma imersão?</strong> Cinco dias dão a você um verdadeiro vislumbre da vida no deserto. Oito dias dão a você a versão mais profunda e pausada.</li>
</ul>

<h2>O que conferir antes de reservar</h2>
<p>Peça um exemplo de dia comum e de etapa mais longa. Separe o tempo de caminhada, montaria, descanso e estrada. Confirme se o preço inclui transporte, equipamento de acampamento e autorizações.</p>

<h3>Separe dias de viagem de horas na sela</h3>
<p>Anote a saída, as noites previstas e a volta. Pergunte quanto do primeiro dia é traslado e quanto é usado para conhecer a montaria.</p>

<h3>Compare as propostas para o mesmo grupo</h3>
<p>Use as mesmas datas, o mesmo número de pessoas e o mesmo endereço de embarque. Pergunte o que é fornecido para dormir e onde a equipe leva água.</p>

<h3>Inclua a volta no restante da viagem</h3>
<p>Se você tem um voo, trem ou hotel reservado depois, informe o horário e o local ao organizador. Confirme onde será o desembarque no Cairo.</p>

<h2>Como isto se encaixa nas nossas viagens</h2>
<ul>
<li><a href="/pt/journeys/5-day-white-desert-camel-trekking-camping-expedition">Expedição de cinco dias em camelo com acampamento</a></li>
<li><a href="/pt/journeys/8-days-camel-program">Roteiro de oito dias em camelo</a></li>
</ul>

<h2>Ainda indeciso?</h2>
<p>Se está a planear uma expedição em camelo no Egito e não consegue decidir entre cinco ou oito dias, fale connosco antes de reservar.</p>
<p><a href="/pt/journeys/5-day-white-desert-camel-trekking-camping-expedition">Consulte as opções para suas datas</a></p>`,

  zh: `<p>如果这是你第一次参加多日骆驼徒步，或时间有限，可以先比较五日路线。如果你已经习惯连续几天在户外旅行和露营，再考虑八日路线。预订前请核对每天骑行、步行和乘车的时间。五天与八天指的是整个行程，包括车辆接送。</p>

<h2>路线对照</h2>
<table><thead><tr><th>比较项</th><th>五日安排</th><th>八日安排</th></tr></thead><tbody><tr><td>公开的徒步起点</td><td>阿加巴特山谷附近</td><td>水晶山，第一晚住阿加巴特营地</td></tr><tr><td>用时</td><td>整体行程较短</td><td>在途天数更多</td></tr><tr><td>需要确认</td><td>开罗接车还是在巴维提集合</td><td>每天的骑行时段、营地和返程</td></tr></tbody></table>

<h2>每天怎么安排？</h2>
<p>一天可能包括步行、骑骆驼和坐车。请旅行社分开说明各部分的时间，以及什么时候可以下骆驼步行。地面、当天情况和队伍节奏都会影响安排。</p>
<p>地形本身也会随着行程推进而变化——有时是开阔的沙地，有时是较为多石的地面，还有那随时间不断变化的沙漠光线，日出、正午和日落时分呈现出截然不同的样貌。夜晚在露营中度过，通常是在真正黑暗、几乎没有光污染的夜空下。</p>

<h2>5天骆驼徒步：具体包含什么</h2>
<p>5天的行程是更短、更容易安排的选择。它给你足够的时间真正融入骑骆驼旅行的节奏，体验多晚沙漠露营，同时又不需要那种会让大多数旅行者望而却步的长时间投入。</p>
<p>五日页面标注从开罗开始并回到开罗，但第一天详情写的是在巴哈里亚绿洲的巴维提与团队会合，然后换四驱车去阿加巴特山谷附近。请确认报价是否包括从开罗住宿地接车。</p>

<h2>8天骆驼徒步：具体包含什么</h2>
<p>八日行程写明从开罗经巴哈里亚出发、到水晶山开始骑骆驼、第一晚在阿加巴特露营。页面可查看的内容并未明确后续每天的骑行时间。先索取完整日程，再比较两条路线的每天用时。</p>
<p>这个时长适合那些早已知道自己喜欢长时间户外生活、想要一场沉浸式探险的旅行者。</p>

<h2>一个快速做决定的方法</h2>
<p>如果你还在犹豫，以下几个问题通常能帮你理清思路：</p>
<ul>
<li><strong>你实际上能抽出多少天？</strong> 如果五天是你的上限，那么答案已经很清楚了——这本身就是一场完整的探险，而不是一种妥协。</li>
<li><strong>你以前做过多日户外旅行吗？</strong> 第一次尝试的人通常从五天中获益更多；经验丰富的徒步者则往往更想要八天那种更完整的历程。</li>
<li><strong>你想要的是初步体验，还是深度沉浸？</strong> 五天能让你真切地体验一把沙漠生活。八天则给你更深入、更从容的版本。</li>
</ul>

<h2>预订之前还要确认什么？</h2>
<p>请对方分别给出普通一天和车程或骑行较长的一天。问清何时走路、骑行、休息或乘车。还要问饮水、餐食、露营设备、骆驼休息和负重怎么安排。</p>

<h3>把全天行程与实际骑行时间分开核对</h3>
<p>可以先在日历上标出接车、预计的营地晚数和返回开罗的时间。第一天可能包括较长的接送，后面某一天则可能在野外停留较久。</p>

<h3>用同样的条件索取两份方案</h3>
<p>把出发日期、同行人数和在开罗住的地方一并发给旅行社。如果有人想多走路或缩短骑行时段，就提前说明。</p>

<h3>给回到开罗后的行程留时间</h3>
<p>如果你要换酒店、赶火车或搭飞机，提前把下一站的地点和出发时间告诉协调员。确认最后在哪里下车，寄放在开罗的行李怎样取回。</p>

<h2>这如何融入我们的行程安排</h2>
<ul>
<li><a href="/zh/journeys/5-day-white-desert-camel-trekking-camping-expedition">五日骆驼徒步与露营行程</a></li>
<li><a href="/zh/journeys/8-days-camel-program">八日骆驼徒步行程</a></li>
</ul>

<h2>还在犹豫？</h2>
<p>如果你正在计划一场埃及骆驼徒步探险，却在五天和八天之间难以抉择，欢迎在预订前与我们沟通。</p>
<p><a href="/zh/journeys/5-day-white-desert-camel-trekking-camping-expedition">按日期咨询骆驼徒步</a></p>`,
});

// ─── i18n titles ───
const titleI18n = JSON.stringify({
  fr: "5 ou 8 jours ? Choisir la bonne expédition à dos de chameau en Égypte",
  de: "5 oder 8 Tage? So wählen Sie die richtige Kameltrekking-Expedition in Ägypten",
  es: "¿5 u 8 días? Cómo elegir tu expedición en camello por Egipto",
  it: "5 o 8 giorni? Come scegliere la tua spedizione in cammello in Egitto",
  nl: "5 of 8 dagen? Zo kies je de juiste kameeltrektocht in Egypte",
  pt: "5 ou 8 dias? Como escolher a sua expedição em camelo no Egito",
  zh: "5天还是8天？如何选择适合你的埃及骆驼徒步之旅",
});

// ─── i18n excerpts ───
const excerptI18n = JSON.stringify({
  fr: "Vous hésitez entre un trek à dos de chameau de 5 ou 8 jours dans le désert égyptien ? Un comparatif honnête pour choisir la durée qui vous convient vraiment.",
  de: "Unsicher zwischen 5 oder 8 Tagen Kameltrekking in der ägyptischen Wüste? Ein ehrlicher Vergleich, damit Sie die passende Dauer für sich wählen.",
  es: "¿Dudas entre 5 u 8 días de trekking en camello por el desierto egipcio? Una comparación honesta para que elijas la duración que realmente te conviene.",
  it: "Indeciso tra 5 o 8 giorni di trekking in cammello nel deserto egiziano? Un confronto onesto per scegliere la durata giusta per te.",
  nl: "Twijfel je tussen 5 of 8 dagen kameeltrekking door de Egyptische woestijn? Een eerlijke vergelijking zodat je de duur kiest die echt bij je past.",
  pt: "Em dúvida entre 5 ou 8 dias de trekking em camelo no deserto egípcio? Uma comparação honesta para escolher a duração certa para si.",
  zh: "在埃及沙漠中，骆驼徒步该选5天还是8天？一份诚实的对比，帮你选出真正适合自己的行程长度。",
});

// ─── i18n meta titles ───
const metaTitleI18n = JSON.stringify({
  fr: "Trek à dos de chameau en Égypte : 5 ou 8 jours ? | Bedouin Trails",
  de: "Kameltrekking Ägypten: 5 oder 8 Tage? Die richtige Wahl | Bedouin Trails",
  es: "Trekking en camello en Egipto: ¿5 u 8 días? Cómo elegir | Bedouin Trails",
  it: "Trekking in cammello in Egitto: 5 o 8 giorni? Come scegliere | Bedouin Trails",
  nl: "Kameeltrekking Egypte: 5 of 8 dagen? Zo kies je | Bedouin Trails",
  pt: "Trekking em camelo no Egito: 5 ou 8 dias? Como escolher | Bedouin Trails",
  zh: "埃及骆驼徒步：5天还是8天？如何选择 | Bedouin Trails",
});

// ─── i18n meta descriptions ───
const metaDescriptionI18n = JSON.stringify({
  fr: "Vous hésitez entre un trek à dos de chameau de 5 ou 8 jours dans le désert égyptien ? Un comparatif honnête pour choisir la durée qui vous convient vraiment.",
  de: "Unsicher zwischen 5 oder 8 Tagen Kameltrekking in der ägyptischen Wüste? Ein ehrlicher Vergleich, damit Sie die passende Dauer für sich wählen.",
  es: "¿Dudas entre 5 u 8 días de trekking en camello por el desierto egipcio? Una comparación honesta para que elijas la duración que realmente te conviene.",
  it: "Indeciso tra 5 o 8 giorni di trekking in cammello nel deserto egiziano? Un confronto onesto per scegliere la durata giusta per te.",
  nl: "Twijfel je tussen 5 of 8 dagen kameeltrekking door de Egyptische woestijn? Een eerlijke vergelijking zodat je de duur kiest die echt bij je past.",
  pt: "Em dúvida entre 5 ou 8 dias de trekking em camelo no deserto egípcio? Uma comparação honesta para escolher a duração certa para si.",
  zh: "在埃及沙漠中，骆驼徒步该选5天还是8天？一份诚实的对比，帮你选出真正适合自己的行程长度。",
});

// ─── FAQs ───
const faqs = [
  {
    questionEn: "Is a 5-day or 8-day camel trek better for a first-timer?",
    answerEn:
      "Five days is the shorter programme to compare first. Ask how the team introduces beginners to mounting, dismounting and the first riding segment, and what can be adjusted if the pace is unsuitable.",
    questionAr: "هل رحلة الـ5 أيام أم الـ8 أيام أفضل لمن يجرّب ذلك لأول مرة؟",
    answerAr:
      "الخمسة أيام هي البداية الأقصر للمقارنة. اسأل عن طريقة التعريف بالصعود والنزول من الجمل، وطول أول مرحلة في الركوب وخيارات التعديل إذا كانت الوتيرة أسرع أو أطول مما يناسبك.",
    questionI18n: JSON.stringify({
      fr: "Un trek de 5 jours ou de 8 jours convient-il mieux à un débutant ?",
      de: "Eignet sich eine 5-tägige oder eine 8-tägige Kameltrekking-Tour besser für Erstbesucher?",
      es: "¿Es mejor un trekking de 5 u 8 días para alguien que lo hace por primera vez?",
      it: "Un trekking di 5 o 8 giorni è più adatto a chi è alle prime armi?",
      nl: "Is een trektocht van 5 of 8 dagen beter voor iemand die het voor het eerst doet?",
      pt: "Um trekking de 5 ou 8 dias é melhor para quem o faz pela primeira vez?",
      zh: "对于第一次尝试的人来说，5天还是8天的骆驼徒步更合适？",
    }),
    answerI18n: JSON.stringify({
      fr: "Cinq jours constituent le circuit plus court à comparer. Demandez comment le guide présente la monte et la descente du chameau, et quelles adaptations sont possibles pour votre niveau.",
      de: "Fünf Tage sind die kürzere Option für den ersten Vergleich. Fragen Sie, wie die Einführung ins Auf- und Absteigen abläuft und welche Anpassungen möglich sind.",
      es: "Cinco días es el formato más corto para comparar primero. Pregunta cómo se prepara a los principiantes para subir, bajar y realizar el primer tramo, y qué ajustes son posibles.",
      it: "Cinque giorni è il programma più corto da confrontare. Chiedi come la guida introduce la salita, la discesa e il primo tratto in sella e quali adattamenti sono possibili.",
      nl: "Vijf dagen is de kortere route om eerst te vergelijken. Vraag hoe op- en afstappen worden uitgelegd en welke wijzigingen tijdens de eerste etappe mogelijk zijn.",
      pt: "Cinco dias é a opção mais curta para comparar primeiro. Pergunte como o guia orienta a subida e a descida do camelo e se é possível ajustar a primeira etapa.",
      zh: "五日是较短的选择，可以先从它开始比较。请向导说明如何上下骆驼、第一段骑多久、有哪些可以调整的安排。",
    }),
  },
  {
    questionEn: "How physically demanding is a multi-day camel trek?",
    answerEn:
      "Effort varies by daily riding blocks, time on foot, terrain and conditions. Ask for the longest consecutive stretch and planned breaks for your departure rather than relying on a label such as easy or moderate.",
    questionAr: "ما مدى الجهد البدني الذي تتطلبه رحلة ترحال الجمال متعددة الأيام؟",
    answerAr:
      "الجهد بيتغير حسب فترات الركوب والمشي والأرض والظروف. اطلب أطول جزء متصل في اليوم والوقت المخصص للراحة والمشي قبل الحجز.",
    questionI18n: JSON.stringify({
      fr: "Quelle est l'exigence physique d'un trek à dos de chameau de plusieurs jours ?",
      de: "Wie körperlich anspruchsvoll ist eine mehrtägige Kameltrekking-Tour?",
      es: "¿Cuánta exigencia física tiene un trekking en camello de varios días?",
      it: "Quanto è fisicamente impegnativo un trekking in cammello di più giorni?",
      nl: "Hoe fysiek zwaar is een meerdaagse kameeltrektocht?",
      pt: "Qual é a exigência física de um trekking em camelo de vários dias?",
      zh: "多日骆驼徒步对体能要求有多高？",
    }),
    answerI18n: JSON.stringify({
      fr: "L'effort varie avec les plages en selle, le terrain, la marche et les conditions. Demandez quel est le tronçon continu le plus long et quelles pauses sont prévues.",
      de: "Der Aufwand hängt von der Zeit im Sattel, den Fußetappen, dem Untergrund und den Bedingungen ab. Fragen Sie nach der längsten zusammenhängenden Etappe und den Pausen.",
      es: "El esfuerzo depende del tiempo en camello, de las etapas a pie, del terreno y de las condiciones. Pide información sobre el tramo continuo más largo y las pausas.",
      it: "L'impegno dipende dal tempo in sella, dai tratti a piedi e dalle condizioni del terreno. Chiedi qual è il tratto continuo più lungo e quali soste sono previste.",
      nl: "De inspanning hangt af van de ritten, wandelstukken, ondergrond en omstandigheden. Vraag hoe lang de langste etappe zonder onderbreking duurt en welke pauzes gepland zijn.",
      pt: "O esforço varia com o tempo na sela, as caminhadas e as condições do terreno. Pergunte qual é o trecho contínuo mais longo e como as pausas são distribuídas.",
      zh: "体力消耗取决于骑行和步行的时间、地形与当天条件。问清最长的连续路段和休息安排，再判断是否适合自己。",
    }),
  },
  {
    questionEn:
      "Can I extend a 5-day trek into the 8-day version later, or do I need to decide now?",
    answerEn:
      "Each expedition is planned and arranged as its own itinerary, so it's best to decide on the length before booking rather than assuming it can be extended mid-trip. If you're unsure which to commit to, talk to us directly before booking — we can help you think it through based on your fitness, schedule, and what kind of experience you're after.",
    questionAr:
      "هل يمكنني تمديد رحلة الـ5 أيام إلى نسخة الـ8 أيام لاحقًا، أم يجب أن أقرر الآن؟",
    answerAr:
      "كل رحلة تُخطَّط وتُرتَّب كبرنامج مستقل بذاته، لذا من الأفضل تحديد المدة قبل الحجز بدلًا من افتراض إمكانية تمديدها أثناء الرحلة. إذا لم تكن متأكدًا من المدة التي تلتزم بها، تواصل معنا مباشرة قبل الحجز.",
    questionI18n: JSON.stringify({
      fr: "Puis-je prolonger un trek de 5 jours en version de 8 jours plus tard, ou dois-je décider maintenant ?",
      de: "Kann ich eine 5-tägige Tour später zur 8-tägigen Version verlängern, oder muss ich mich jetzt entscheiden?",
      es: "¿Puedo ampliar un trekking de 5 días a la versión de 8 días más adelante, o tengo que decidirlo ahora?",
      it: "Posso prolungare un trekking di 5 giorni nella versione di 8 giorni in un secondo momento, o devo decidere subito?",
      nl: "Kan ik een trektocht van 5 dagen later verlengen tot de versie van 8 dagen, of moet ik nu beslissen?",
      pt: "Posso prolongar um trekking de 5 dias para a versão de 8 dias mais tarde, ou tenho de decidir já?",
      zh: "我可以之后把5天的行程延长成8天版本吗，还是必须现在就决定？",
    }),
    answerI18n: JSON.stringify({
      fr: "Chaque expédition est planifiée et organisée comme un itinéraire à part entière, il est donc préférable de choisir la durée avant la réservation. Si vous hésitez sur la durée à choisir, contactez-nous directement avant de réserver.",
      de: "Jede Expedition wird als eigenständige Route geplant und organisiert. Es ist daher besser, die Dauer vor der Buchung festzulegen. Falls Sie unsicher sind, sprechen Sie uns vor der Buchung direkt an.",
      es: "Cada expedición se planifica y organiza como un itinerario propio, así que es mejor decidir la duración antes de reservar. Si no estás seguro de cuál elegir, habla directamente con nosotros antes de reservar.",
      it: "Ogni spedizione viene pianificata e organizzata come itinerario a sé stante, quindi è meglio decidere la durata prima della prenotazione. Se non sei sicuro, parla direttamente con noi prima di prenotare.",
      nl: "Elke expeditie wordt gepland en georganiseerd als een eigen route, dus het is beter om de duur vóór het boeken te bepalen. Twijfel je welke duur bij je past, neem dan voor het boeken rechtstreeks contact met ons op.",
      pt: "Cada expedição é planeada e organizada como um itinerário próprio, por isso é melhor decidir a duração antes da reserva. Se não tiver a certeza de qual escolher, fale diretamente connosco antes de reservar.",
      zh: "每一场探险都是作为独立的行程来规划和安排的，因此最好在预订前就确定天数。如果你不确定该选择哪种天数，可以在预订前直接联系我们。",
    }),
  },
];

// ─── Blog record ───
const blog = {
  slug: "5-days-or-8-days-camel-trekking-egypt",
  titleEn: "5 Days or 8 Days? Choosing Your Camel Trekking Expedition in Egypt",
  titleAr: "5 أيام أم 8 أيام؟ كيف تختار رحلة ترحال الجمال المناسبة لك في مصر",
  titleI18n,
  excerptEn:
    "Weighing a 5-day or 8-day camel trekking expedition in Egypt's desert? Here's an honest breakdown of what each length actually involves, so you can pick the right one.",
  excerptAr:
    "هل تفكر في رحلة ترحال بالجمال لمدة 5 أيام أم 8 أيام في صحراء مصر؟ نظرة صريحة على ما تتضمنه كل مدة فعليًا، لتختار الأنسب لك.",
  excerptI18n,
  contentEn,
  contentAr,
  contentI18n,
  metaTitleEn: "5-Day or 8-Day Camel Trek in Egypt? How to Choose | Bedouin Trails",
  metaTitleAr: "رحلة ترحال بالجمال 5 أيام أم 8 أيام في مصر؟ دليل الاختيار | Bedouin Trails",
  metaTitleI18n,
  metaDescriptionEn:
    "Weighing a 5-day or 8-day camel trekking expedition in Egypt's desert? Here's an honest breakdown of what each length actually involves, so you can pick the right one.",
  metaDescriptionAr:
    "هل تفكر في رحلة ترحال بالجمال لمدة 5 أيام أم 8 أيام في صحراء مصر؟ نظرة صريحة على ما تتضمنه كل مدة فعليًا، لتختار الأنسب لك.",
  metaDescriptionI18n,
  image: "/img/5-days-or-8-days-camel-trekking-egypt.webp",
  author: "Bedouin Trails Team",
  category: "Egypt Travel Guides",
  tags: JSON.stringify([
    "camel trek Egypt",
    "multi-day camel safari",
    "Egypt desert expedition",
    "5 day camel trek",
    "8 day camel trek",
    "Bedouin desert guide",
  ]),
  primaryKeywords: JSON.stringify([
    "5 day camel trek Egypt",
    "8 day camel trek Egypt",
    "camel trekking Egypt how many days",
  ]),
  secondaryKeywords: JSON.stringify([
    "camel safari Egypt",
    "multi-day desert expedition Egypt",
    "White Desert camping Egypt",
    "Bahariya Oasis camel trek",
    "Egypt desert adventure",
  ]),
  readingTime: 6,
  isPublished: true,
  publishedAt: new Date("2026-12-12"),
};

async function main() {
  const existing = await prisma.blog.findUnique({ where: { slug: blog.slug } });

  if (existing) {
    await prisma.blog.update({
      where: { slug: blog.slug },
      data: {
        titleEn: blog.titleEn,
        titleAr: blog.titleAr,
        titleI18n: blog.titleI18n,
        excerptEn: blog.excerptEn,
        excerptAr: blog.excerptAr,
        excerptI18n: blog.excerptI18n,
        contentEn: blog.contentEn,
        contentAr: blog.contentAr,
        contentI18n: blog.contentI18n,
        metaTitleEn: blog.metaTitleEn,
        metaTitleAr: blog.metaTitleAr,
        metaTitleI18n: blog.metaTitleI18n,
        metaDescriptionEn: blog.metaDescriptionEn,
        metaDescriptionAr: blog.metaDescriptionAr,
        metaDescriptionI18n: blog.metaDescriptionI18n,
        image: blog.image,
        author: blog.author,
        category: blog.category,
        tags: blog.tags,
        primaryKeywords: blog.primaryKeywords,
        secondaryKeywords: blog.secondaryKeywords,
        readingTime: blog.readingTime,
        isPublished: blog.isPublished,
        publishedAt: blog.publishedAt,
      },
    });
    await prisma.blogFaq.deleteMany({ where: { blogId: existing.id } });
    for (const faq of faqs) {
      await prisma.blogFaq.create({
        data: {
          blogId: existing.id,
          questionEn: faq.questionEn,
          answerEn: faq.answerEn,
          questionAr: faq.questionAr,
          answerAr: faq.answerAr,
          questionI18n: faq.questionI18n,
          answerI18n: faq.answerI18n,
          sortOrder: faqs.indexOf(faq),
        },
      });
    }
    console.log(`Updated blog "${blog.slug}" (id=${existing.id}) with ${faqs.length} FAQs.`);
    return;
  }

  const created = await prisma.blog.create({
    data: {
      slug: blog.slug,
      titleEn: blog.titleEn,
      titleAr: blog.titleAr,
      titleI18n: blog.titleI18n,
      excerptEn: blog.excerptEn,
      excerptAr: blog.excerptAr,
      excerptI18n: blog.excerptI18n,
      contentEn: blog.contentEn,
      contentAr: blog.contentAr,
      contentI18n: blog.contentI18n,
      metaTitleEn: blog.metaTitleEn,
      metaTitleAr: blog.metaTitleAr,
      metaTitleI18n: blog.metaTitleI18n,
      metaDescriptionEn: blog.metaDescriptionEn,
      metaDescriptionAr: blog.metaDescriptionAr,
      metaDescriptionI18n: blog.metaDescriptionI18n,
      image: blog.image,
      author: blog.author,
      category: blog.category,
      tags: blog.tags,
      primaryKeywords: blog.primaryKeywords,
      secondaryKeywords: blog.secondaryKeywords,
      readingTime: blog.readingTime,
      isPublished: blog.isPublished,
      publishedAt: blog.publishedAt,
    },
  });

  for (const faq of faqs) {
    await prisma.blogFaq.create({
      data: {
        blogId: created.id,
        questionEn: faq.questionEn,
        answerEn: faq.answerEn,
        questionAr: faq.questionAr,
        answerAr: faq.answerAr,
        questionI18n: faq.questionI18n,
        answerI18n: faq.answerI18n,
        sortOrder: faqs.indexOf(faq),
      },
    });
  }

  console.log(`Created blog "${blog.slug}" (id=${created.id}) with ${faqs.length} FAQs.`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  prisma.$disconnect();
  process.exit(1);
});
