import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const slug = 'phone-signal-wifi-white-desert-connectivity';

  // ── Titles ──────────────────────────────────────────────────────────────────
  const titleEn = "Is There Phone Signal or Wi-Fi in Egypt's White Desert?";
  const titleAr = "هل توجد شبكة موبايل أو واي فاي في الصحراء البيضاء؟";
  const titleI18n = JSON.stringify({
    fr: "Y a-t-il du réseau mobile ou du Wi-Fi dans le Désert Blanc en Égypte ?",
    de: "Gibt es Handyempfang oder WLAN in Ägyptens Weißer Wüste?",
    es: "¿Hay cobertura móvil o wifi en el Desierto Blanco de Egipto?",
    it: "C'è segnale telefonico o Wi-Fi nel Deserto Bianco in Egitto?",
    nl: "Heb je mobiel bereik of wifi in de Witte Woestijn van Egypte?",
    pt: "Tem sinal de celular ou Wi-Fi no Deserto Branco do Egito?",
    zh: "埃及白沙漠有手机信号或 Wi-Fi 吗？",
  });

  // ── Meta titles ──────────────────────────────────────────────────────────────
  const metaTitleEn = "Phone Signal & Wi-Fi in Egypt's White Desert | Bedouin Trails";
  const metaTitleAr = "شبكة الموبايل والواي فاي في الصحراء البيضاء | Bedouin Trails";
  const metaTitleI18n = JSON.stringify({
    fr: "Réseau mobile et Wi-Fi dans le Désert Blanc | Bedouin Trails",
    de: "Handyempfang und WLAN in der Weißen Wüste | Bedouin Trails",
    es: "Cobertura móvil y wifi en el Desierto Blanco | Bedouin Trails",
    it: "Segnale e Wi-Fi nel Deserto Bianco in Egitto | Bedouin Trails",
    nl: "Mobiel bereik en wifi in de Witte Woestijn | Bedouin Trails",
    pt: "Sinal de celular e Wi-Fi no Deserto Branco | Bedouin Trails",
    zh: "埃及白沙漠手机信号与 Wi-Fi｜Bedouin Trails",
  });

  // ── Meta descriptions ────────────────────────────────────────────────────────
  const metaDescriptionEn = "Will you have mobile signal or Wi-Fi in Egypt's White Desert? Learn how to prepare for an offline overnight camp and what to ask before booking from Cairo.";
  const metaDescriptionAr = "هل تعمل شبكة الموبايل في الصحراء البيضاء؟ اعرف كيف تستعد لليلة تخييم بدون إنترنت وماذا تسأل عن المسار والاستلام من القاهرة قبل الحجز.";
  const metaDescriptionI18n = JSON.stringify({
    fr: "Le réseau peut disparaître entre Bahariya et le Désert Blanc. Préparez votre téléphone, votre prise en charge au Caire et votre nuit au campement.",
    de: "Der Handyempfang in Ägyptens Weißer Wüste ist begrenzt. So bereiten Sie Abholung, Offline-Karten und die Übernachtung im Wüstencamp vor.",
    es: "Descubre qué preparar para viajar del Cairo al Desierto Blanco y pasar una noche de acampada con cobertura móvil limitada y sin contar con wifi.",
    it: "Come prepararsi al segnale limitato tra Il Cairo, Bahariya e il Deserto Bianco. Salvate i dati del ritiro e organizzate una notte in campeggio offline.",
    nl: "Bereid je voor op beperkt mobiel bereik in de Witte Woestijn. Bewaar je ophaalgegevens in Caïro en regel vooraf hoe je na het kamperen weer contact opneemt.",
    pt: "Saiba como se preparar para o sinal limitado no Deserto Branco, combinar o embarque no Cairo e acampar sem depender de Wi-Fi.",
    zh: "埃及白沙漠的手机信号有限。了解从开罗接车到巴哈里亚绿洲和营地的离线准备，并在预订前确认通信安排。",
  });

  // ── Excerpts ────────────────────────────────────────────────────────────────
  const excerptEn = "Mobile reception is limited in Egypt's White Desert and can drop out on the drive or overnight at camp. Plan to camp without mobile data or Wi-Fi.";
  const excerptAr = "تغطية الموبايل محدودة في الصحراء البيضاء وقد تنقطع أثناء الطريق أو المبيت. جهّز نفسك للتخييم بدون شبكة أو واي فاي.";
  const excerptI18n = JSON.stringify({
    fr: "Le réseau mobile est limité dans le Désert Blanc en Égypte et peut disparaître en route ou au campement. Prévoyez de passer la nuit sans données mobiles ni Wi-Fi.",
    de: "Der Handyempfang in Ägyptens Weißer Wüste ist begrenzt und kann auf der Fahrt oder am Camp ausfallen. Planen Sie die Übernachtung ohne mobile Daten und WLAN.",
    es: "La cobertura móvil es limitada en el Desierto Blanco de Egipto y puede perderse durante el trayecto o en el campamento. Prepara la noche sin depender de datos móviles ni wifi.",
    it: "Nel Deserto Bianco in Egitto la copertura mobile è limitata e il segnale può mancare lungo il tragitto o al campo. Organizzatevi per passare la notte senza dati mobili né Wi-Fi.",
    nl: "Mobiel bereik in de Witte Woestijn van Egypte is beperkt en kan onderweg of op de kampeerplek wegvallen. Bereid je voor op een nacht zonder mobiele data of wifi.",
    pt: "O sinal de celular no Deserto Branco do Egito é limitado e pode cair na estrada ou no acampamento. Planeje passar a noite sem dados móveis nem Wi-Fi.",
    zh: "埃及白沙漠的手机覆盖有限，路上或营地都可能没有信号。建议按没有移动数据和 Wi-Fi 的情况准备过夜。",
  });

  // ── Content EN ───────────────────────────────────────────────────────────────
  const contentEn = `<p>Mobile reception is limited in Egypt's White Desert and can drop out on the drive or overnight at camp. Plan to camp without mobile data or Wi-Fi. Before leaving your last connected stop, save your trip details and maps offline, share your expected return window, and ask your operator how to get in touch if your phone has no signal.</p>

<h2>Connectivity on the drive from Cairo to camp</h2>

<p>Connectivity can change over the course of the journey. If you have reception in Bahariya Oasis, use the stop to send an update or download anything you still need. The <a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">UK travel advice for Egypt</a> reports limited phone reception in this part of the Western Desert. Ask your operator about your specific route and camp when booking. A connection at one stop has little bearing on what you'll get at camp.</p>

<h3>Phone signal and Wi-Fi at a glance</h3>

<ul>
<li><strong>Cairo pickup:</strong> Save the meeting point, booking confirmation and coordinator's number while you have a working connection.</li>
<li><strong>Bahariya Oasis:</strong> If your route stops here and you have reception, send your check-in message before the drive continues.</li>
<li><strong>White Desert camp:</strong> Plan for an offline night. Ask about Wi-Fi and charging at the specific campsite and agree on a return check-in before leaving.</li>
</ul>

<h3>What to check during a stop in Bahariya</h3>

<p>If your itinerary includes a stop in Bahariya, try sending a short message before you set off again. A successful message tells you what works at that stop. Reception can change along the route, and the network available to another passenger may differ from yours. If the trip takes a different route or skips the stop, use whatever connection you have before leaving Cairo to send the same update.</p>

<p>A phone can show signal bars even when mobile data is too weak to open a map or upload a photo. A short text, a voice call and a video upload each put different demands on the connection. If you need a particular task to work, such as receiving a verification code, do it while you still have a working connection. Save anything you'll need to show later, including your next hotel's address or a booking confirmation for the following day.</p>

<h3>Before your Cairo pickup</h3>

<p>Save your hotel name or meeting point, pickup time, and coordinator's number somewhere you can open offline. Use the <a href="https://bedouintrails.com/en/how-to-get-to-white-desert">Cairo to White Desert transport guide</a> to compare travel options, and confirm your own pickup details before departure.</p>

<p>If your pickup is at a hotel with several entrances, confirm which entrance your driver will use. If you're meeting at a different address, keep the street name and a nearby landmark alongside the map pin. Keep the details in a note or photo on your phone so you can open them if your email or booking app asks you to sign in again.</p>

<p>Travelling with other people? Give at least one other person a copy of the pickup details. If you're switching SIMs in Egypt, tell the coordinator which number you'll be using on travel day. Keep the operator's number in your contacts and ask whom to call if you're waiting at the agreed meeting point and can't find your driver.</p>

<h3>At the overnight camp</h3>

<p>Plan to spend the night offline. Ask your coordinator whether there is any way to charge your phone on your itinerary, and bring a charged power bank and compatible cable. If you need to be reachable for work or family, mention it before booking and agree on a check-in window after you return.</p>

<h3>What to ask the operator about Wi-Fi and charging</h3>

<p>If an overnight connection is important, describe exactly what you need. Sending a short message before bed is a different requirement from attending a video call or taking a call at a specific time. Ask whether connectivity is available at the actual campsite, whether guests can use it, and what happens if the overnight stop changes. Until those details are clear, keep work calls and deadlines outside the desert portion of your trip.</p>

<p>Ask about charging separately. Even if the vehicle has a charging port, you might only have access to it while you're driving. Ask what type of port is available and take a cable that fits both your device and your power bank. If you plan to use your phone for photos, leave space for them before you depart and pause automatic uploads. You can share the photos when you reconnect.</p>

<h3>Agree on a check-in plan with someone at home</h3>

<p>Send one person your trip dates, the operator's contact details and a return window you've agreed with the coordinator. Tell them when you expect to send your next message and who to contact if that window passes. For example, you could say, "I'll message you when I'm back in a connected area tomorrow. The tour coordinator can help if you're waiting for an update after the time we agreed." Use your actual schedule when filling in the details.</p>

<p>If you depend on being reachable for caregiving, work or another time-sensitive reason, raise it before committing to an overnight trip. Ask whether there's an itinerary that fits your check-in needs and who on the operator's team handles urgent communication when guest phones are offline. Get the contact details and procedure for your booking so you and your family know whom to reach.</p>

<h2>Checklist before your last connected stop</h2>

<ul>
<li>Save offline maps, your booking details and the agreed pickup information.</li>
<li>Share your itinerary, operator contact and expected return window with someone you trust.</li>
<li>Charge your phone and power bank, and download any files you'll need.</li>
<li>Ask the operator how communication works if mobile service drops and whom someone at home can contact if you are delayed.</li>
</ul>

<h3>What belongs in your offline kit?</h3>

<p>Download a map that includes your pickup location, the route area and your return destination. Open it in airplane mode while you still have Wi-Fi to check that it loads, then reconnect. Keep the map for reference and follow your guide's directions for the off-road part of the trip. It's also worth saving a few useful Arabic phrases, the address of your next hotel and a copy of your itinerary where they're easy to find.</p>

<p>Check which apps work without a connection. Photos, downloaded books and saved notes should be easy to open, while some messaging, payment and booking apps may require a fresh login or a code. Complete payments or other time-sensitive steps while you have access, and keep the confirmation handy. If you normally rely on a cloud document for travel details, download a local copy and test it before pickup.</p>

<h2>Frequently asked questions</h2>

<h3>Is there Wi-Fi at White Desert camps?</h3>
<p>Plan for an overnight stay without Wi-Fi. If connectivity is essential, ask whether it is available at the specific overnight stop on your itinerary.</p>

<h3>Will an eSIM work in Egypt's White Desert?</h3>
<p>An eSIM depends on the local network it connects to and that network's coverage on your route. Save what you need offline whether you're using an Egyptian SIM or an eSIM.</p>

<h3>When should I tell people I'll check in again?</h3>
<p>Share a return window after confirming it with your coordinator, and send an update before heading into the desert if you have reception.</p>

<h3>Can I use my phone for photos or GPS when there's no service?</h3>
<p>You can still use the camera and view files stored on the device. Your phone may also be able to show its GPS position on a map you downloaded in advance. Live traffic, new directions and messages that share your location require a connection.</p>

<h3>What if I need to work during the trip?</h3>
<p>Finish any work that requires a live connection before departure, or schedule it after your return with room for delays. If you want to use travel time to read or edit something, download the file beforehand and check whether the app lets you save your work locally.</p>

<h2>Enquire about an overnight White Desert trip</h2>

<p>See the <a href="https://bedouintrails.com/en/journeys/2-days-black-white-desert-camping">two-day Black and White Desert camping itinerary</a>. Send your travel date, pickup location and any connectivity needs so the coordinator can confirm the route and overnight arrangements.</p>

<p><a href="https://bedouintrails.com/en/journeys/2-days-black-white-desert-camping">Enquire about this trip</a></p>`;

  // ── Content AR ───────────────────────────────────────────────────────────────
  const contentAr = `<p>تغطية الموبايل محدودة في الصحراء البيضاء وقد تنقطع أثناء الطريق أو المبيت. جهّز نفسك للتخييم بدون شبكة أو واي فاي. قبل مغادرة آخر نقطة اتصال، احفظ تفاصيل الرحلة والخرائط على هاتفك، وشارك موعد العودة المتوقع، واسأل منسّق الرحلة عن وسيلة التواصل إذا لم يعمل هاتفك.</p>

<h2>الاتصال على الطريق من القاهرة إلى المخيم</h2>

<p>توقّع أن تتغير إمكانية الاتصال خلال الرحلة. إذا كان لديك اتصال في الواحات البحرية، استخدمه لإرسال تحديث أو تحميل أي شيء تحتاجه قبل متابعة الطريق. وتشير <a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">إرشادات السفر البريطانية لمصر</a> إلى محدودية تغطية الهاتف في هذه المنطقة من الصحراء الغربية. اسأل عن مسار رحلتك وموقع المبيت مع المنسّق عند الحجز، فالتغطية في نقطة توقف لا تضمن وجودها في المخيم.</p>

<h3>شبكة الموبايل والواي فاي على الطريق باختصار</h3>

<ul>
<li><strong>الاستلام من القاهرة:</strong> احفظ نقطة اللقاء وتأكيد الحجز ورقم المنسّق أثناء توفر اتصال يعمل.</li>
<li><strong>الواحات البحرية:</strong> إذا توقفت هناك وكانت لديك شبكة، أرسل رسالة الاطمئنان قبل استئناف الطريق.</li>
<li><strong>مخيم الصحراء البيضاء:</strong> استعد لقضاء الليل بدون إنترنت. اسأل عن الواي فاي والشحن في موقع المبيت المحدد واتفق على موعد للتواصل بعد العودة.</li>
</ul>

<h3>ماذا تفعل إذا وجدت شبكة في الواحات البحرية؟</h3>

<p>إذا تضمن برنامجك توقفًا في الواحات البحرية، جرّب إرسال رسالة قصيرة قبل استئناف الطريق. وصول الرسالة يوضح أن الاتصال يعمل في مكان التوقف في تلك اللحظة. وقد يتغير الوضع مع متابعة الرحلة. وإذا لم يتضمن برنامجك توقفًا في الواحات، أرسل التحديث قبل مغادرة القاهرة.</p>

<p>قد تظهر علامة الشبكة على الهاتف ويظل اتصال البيانات أضعف من أن يفتح خريطة أو يرفع صورة. إذا كنت تنتظر رمز تأكيد للدخول إلى حساب أو لإتمام حجز، أنجز هذه الخطوة أثناء وجود اتصال يعمل بالفعل.</p>

<h3>قبل الاستلام من القاهرة</h3>

<p>احفظ اسم الفندق أو نقطة اللقاء وموعد الاستلام ورقم المنسّق في مكان تستطيع فتحه بدون إنترنت. راجع <a href="https://bedouintrails.com/ar/how-to-get-to-white-desert">دليل الوصول من القاهرة إلى الصحراء البيضاء</a> للتعرّف على خيارات التنقل، وأكّد نقطة اللقاء الخاصة بحجزك قبل السفر.</p>

<p>إذا كان للفندق أكثر من مدخل، اتفق مع المنسّق على المدخل الذي ستقابل عنده السائق. اجمع العنوان وتعليمات اللقاء ووقت الاستلام في ملاحظة واحدة على الهاتف لتتمكن من فتحها بسهولة.</p>

<p>إذا كنت مسافرًا مع مجموعة، شارك تفاصيل الاستلام مع شخص آخر منها. وإذا كنت ستبدّل شريحتك بعد الوصول إلى مصر، أبلغ منسّق الرحلة بالرقم الذي ستستخدمه يوم السفر.</p>

<h3>عند التخييم</h3>

<p>خطّط لقضاء الليل بدون إنترنت. اسأل منسّق الرحلة إن كانت هناك وسيلة شحن على برنامجك، واحضر باور بانك مشحونًا وكابلًا مناسبًا. إذا كنت تحتاج إلى الاتصال بسبب العمل أو العائلة، ناقش ذلك قبل الحجز واتفق على موعد للتواصل بعد العودة.</p>

<h3>ماذا تسأل عن الواي فاي والشحن؟</h3>

<p>إذا كان وجود اتصال ليلًا مهمًا لك، اشرح للمنسّق استخدامك بالتحديد. اسأل إن كان الاتصال متاحًا في موقع المبيت نفسه، وإن كان الضيوف يستطيعون استخدامه، وما الذي قد يتغير إذا انتقل المبيت إلى موقع آخر. إلى أن تتضح التفاصيل، رتّب المكالمات والمواعيد التي تحتاج إلى الإنترنت خارج الجزء الصحراوي من الرحلة.</p>

<p>اسأل عن شحن الهاتف بشكل مستقل. قد يوجد منفذ شحن بالسيارة وتكون فرصة استخدامه أثناء التنقل فقط. استفسر عن نوع المنفذ، وخذ كابلًا يناسب هاتفك والبطارية المحمولة.</p>

<h3>اتفق مع أهلك على موعد للتواصل بعد الرحلة</h3>

<p>أرسل لشخص تثق به تواريخ الرحلة وبيانات التواصل مع المنسّق والفترة التي يُتوقع أن تعود فيها. أخبره متى ينتظر رسالتك وبمن يتصل إذا مرت الفترة التي اتفقتما عليها.</p>

<p>إذا كنت مسؤولًا عن رعاية شخص أو تنتظر اتصالًا مهمًا في العمل، اذكر ذلك قبل حجز رحلة المبيت. اسأل عما إذا كان هناك برنامج يناسب أوقات تواصلك، ومن يتولى التعامل مع الاتصالات العاجلة إذا كانت هواتف الضيوف خارج التغطية.</p>

<h2>قائمة استعداد قبل مغادرة آخر نقطة اتصال</h2>

<ul>
<li>احفظ خريطة الطريق وتفاصيل الحجز والاستلام بدون إنترنت.</li>
<li>أرسل برنامج الرحلة ورقم المنسّق وموعد العودة المتوقع لشخص تثق به.</li>
<li>اشحن هاتفك والباور بانك، واحفظ أي ملفات ستحتاجها.</li>
<li>اسأل المنسّق عن طريقة التواصل عند انقطاع الشبكة، وعن الشخص الذي يمكن لأهلك الاتصال به إذا تأخرت.</li>
</ul>

<h3>ما الذي تحفظه على هاتفك للاستخدام بدون إنترنت؟</h3>

<p>نزّل خريطة تشمل نقطة الاستلام والمنطقة التي ستزورها ووجهتك بعد العودة. افتحها في وضع الطيران وأنت ما زلت في مكان فيه واي فاي لتتأكد من أنها تظهر، ثم أعد الاتصال. احفظ أيضًا عنوان فندقك التالي ونسخة من برنامج الرحلة.</p>

<p>راجع التطبيقات التي ستحتاجها أثناء الرحلة. قد تطلب بعض تطبيقات الدفع أو المراسلة أو الحجز تسجيل الدخول مرة أخرى أو إرسال رمز تحقق. إذا كانت لديك خطوة مرتبطة بموعد محدد، أتممها أثناء وجود اتصال.</p>

<h2>الأسئلة الشائعة</h2>

<h3>هل توجد خدمة واي فاي في مخيمات الصحراء البيضاء؟</h3>
<p>خطّط للمبيت بدون واي فاي. إذا كان الاتصال ضروريًا لك، اسأل عن توفر الخدمة في موقع المبيت المحدد ضمن برنامجك.</p>

<h3>هل تساعد الشريحة الإلكترونية eSIM في الصحراء البيضاء؟</h3>
<p>تتوقف فائدتها على تغطية الشبكة المحلية التي تستخدمها على مسارك. جهّز احتياجاتك للاستخدام بدون إنترنت حتى مع وجود شريحة محلية أو إلكترونية.</p>

<h3>متى أخبر أهلي أنني سأعاود التواصل؟</h3>
<p>شارك فترة العودة المتوقعة بعد تأكيدها مع المنسّق، وأرسل تحديثًا قبل دخول المنطقة الصحراوية إذا كان لديك اتصال.</p>

<h3>هل أستطيع التصوير أو استخدام تحديد الموقع بدون شبكة؟</h3>
<p>تستطيع استخدام كاميرا الهاتف وفتح الملفات المحفوظة عليه أثناء انقطاع الشبكة. وقد يظهر موقعك على خريطة حمّلتها مسبقًا إذا كان هاتفك قادرًا على تحديد موقعه بالأقمار الصناعية. أما معرفة حالة المرور لحظيًا أو إرسال موقعك لأحد فتحتاج إلى اتصال.</p>

<h3>ماذا أفعل إذا كنت بحاجة إلى العمل خلال الرحلة؟</h3>
<p>أنهِ ما يحتاج إلى اتصال قبل المغادرة، أو رتّب مواعيدك بعد العودة مع ترك وقت كافٍ لأي تأخير. وإذا كنت تريد استغلال جزء من وقت التنقل لقراءة ملف أو تعديله، نزّله مسبقًا وجرّب حفظ التعديلات على الجهاز.</p>

<h2>استفسر عن رحلة تخييم الصحراء البيضاء</h2>

<p>راجع <a href="https://bedouintrails.com/ar/journeys/2-days-black-white-desert-camping">برنامج تخييم الصحراء السوداء والبيضاء لمدة يومين</a>. أرسل تاريخ السفر ومكان الاستلام وأي احتياج للاتصال ليؤكد المنسّق تفاصيل المسار والمبيت.</p>

<p><a href="https://bedouintrails.com/ar/journeys/2-days-black-white-desert-camping">استفسر عن الرحلة</a></p>`;

  // ── Content FR ───────────────────────────────────────────────────────────────
  const contentFr = `<p>Le réseau mobile est limité dans le Désert Blanc en Égypte et peut disparaître en route ou au campement. Prévoyez de passer la nuit sans données mobiles ni Wi-Fi. Avant de quitter votre dernière étape connectée, enregistrez vos cartes et votre réservation, communiquez une plage de retour à vos proches et demandez à votre organisateur comment le joindre en cas de besoin.</p>

<h2>Du Caire au campement : quand utiliser votre connexion</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">Les conseils aux voyageurs britanniques signalent une couverture téléphonique limitée dans cette partie du désert Occidental</a>.</p>

<h3>Réseau et Wi-Fi en bref</h3>

<ul>
<li>Au Caire, enregistrez l'heure, l'adresse et le point de rendez-vous convenus avec votre chauffeur.</li>
<li>À l'oasis de Bahariya, envoyez un message à vos proches si vous faites une halte et que vous captez.</li>
<li>Au campement, prévoyez une nuit hors ligne et renseignez-vous séparément sur le Wi-Fi et la recharge.</li>
</ul>

<p>Si votre programme passe par Bahariya, profitez d'une éventuelle connexion pour régler ce qui ne peut pas attendre : consulter un changement de réservation, télécharger un billet ou envoyer un message à la personne qui attend de vos nouvelles. Un message envoyé dans l'oasis montre seulement que le service fonctionne à cet endroit. Quelques barres peuvent suffire à un SMS sans permettre d'ouvrir un document ou de passer un appel vidéo. Si votre itinéraire ne prévoit pas cette halte, faites ces démarches au Caire.</p>

<h2>Ce que cela signifie concrètement pour votre voyage dans le Désert Blanc</h2>

<p>En pratique, l'hypothèse raisonnable est que le réseau sera au mieux instable une fois éloigné des villes, et qu'il peut y avoir des périodes — y compris la nuit au campement — sans aucun signal. La seule chose à éviter est de construire vos plans sur la garantie de rester joignable en permanence, car cette garantie n'existe tout simplement pas dans ce type de paysage.</p>

<p>Pour beaucoup de voyageurs, c'est justement ce qui attire vers le désert : une véritable coupure, forcée, avec les notifications et la pression d'être constamment joignable.</p>

<h2>Checklist hors ligne avant de partir</h2>

<ul>
<li><strong>Téléchargez des cartes hors ligne avant de quitter Le Caire ou votre dernière étape avec un Wi-Fi fiable.</strong></li>
<li><strong>Prévenez votre famille ou vos proches de votre itinéraire et de vos horaires approximatifs.</strong></li>
<li><strong>Ne planifiez rien d'urgent en supposant que vous serez joignable pendant le voyage.</strong></li>
<li><strong>Emportez une batterie externe.</strong></li>
<li><strong>Téléchargez à l'avance tout ce dont vous aurez besoin hors ligne — cartes, applications de traduction, musique ou livres électroniques.</strong></li>
<li><strong>Prévenez votre banque de votre voyage, si cela vous concerne.</strong></li>
</ul>

<h2>Avant votre prise en charge au Caire</h2>

<p>Si l'hôtel dispose de plusieurs entrées, confirmez celle où le chauffeur vous attendra. Enregistrez l'adresse, un repère et le numéro du contact dans une note accessible hors ligne. En groupe, confiez les mêmes informations à un autre passager. Si vous utilisez un autre numéro en Égypte, communiquez-le à l'organisateur avant le départ.</p>

<p><a href="https://bedouintrails.com/fr/how-to-get-to-white-desert">Guide du trajet du Caire au Désert Blanc</a></p>

<h2>Un rapide point de vérification avant de partir</h2>

<ul>
<li><strong>Avez-vous besoin d'être joignable pour le travail ou des raisons familiales pendant le voyage ?</strong></li>
<li><strong>Êtes-vous à l'aise à l'idée d'un jour ou deux avec un réseau limité, voire absent ?</strong></li>
<li><strong>Avez-vous communiqué votre itinéraire et votre date de retour approximative à quelqu'un ?</strong></li>
<li><strong>Vous êtes-vous préparé comme si vous n'alliez avoir aucun réseau du tout ?</strong></li>
</ul>

<h2>Questions fréquentes</h2>

<h3>Aurai-je du réseau dans le Désert Blanc ?</h3>
<p>Cela varie, et personne ne peut raisonnablement promettre un niveau de couverture précis pour une région désertique isolée. Attendez-vous à un réseau au mieux instable une fois loin des villes, avec des périodes sans aucun signal.</p>

<h3>Y a-t-il du Wi-Fi dans les campements du désert ?</h3>
<p>Cela dépend du campement et du voyage précis. L'approche la plus sûre est de planifier comme si vous n'alliez pas avoir de Wi-Fi, et de considérer toute disponibilité comme une bonne surprise.</p>

<h3>Dois-je prévenir mes proches que je serai injoignable ?</h3>
<p>Oui — c'est la chose la plus utile que vous puissiez faire. Partagez votre itinéraire, les coordonnées de votre prestataire, et votre fenêtre de retour prévue avec votre famille ou vos amis avant de partir.</p>

<h3>Une eSIM fonctionne-t-elle dans le Désert Blanc ?</h3>
<p>Une eSIM dépend du réseau égyptien auquel elle se connecte. Si ce réseau ne couvre pas votre étape, le forfait ne rétablit pas la connexion. Vérifiez les modalités d'activation au Caire et enregistrez vos informations de voyage hors ligne.</p>

<h3>Peut-on recharger son téléphone au campement ?</h3>
<p>Demandez quels équipements sont disponibles pour l'étape exacte et si vous pourrez y accéder. Un port de recharge dans le véhicule peut être utile pendant le trajet. Pour la nuit, préparez votre propre batterie externe et un câble compatible.</p>

<h2>Préparer une nuit au Désert Blanc avec Bedouin Trails</h2>

<p>Indiquez vos dates, le lieu de prise en charge et l'usage qui nécessite une connexion. L'équipe pourra vous renseigner sur le trajet, le campement et les solutions prévues pour joindre l'organisateur.</p>

<p><a href="https://bedouintrails.com/fr/journeys/2-days-black-white-desert-camping">Programme de deux jours dans les déserts Noir et Blanc</a></p>

<p><a href="https://bedouintrails.com/fr/journeys/2-days-black-white-desert-camping">Renseignez-vous sur cette excursion</a></p>`;

  // ── Content DE ───────────────────────────────────────────────────────────────
  const contentDe = `<p>Der Handyempfang in Ägyptens Weißer Wüste ist begrenzt und kann auf der Fahrt oder am Camp ausfallen. Planen Sie die Übernachtung ohne mobile Daten und WLAN. Speichern Sie Karten und Buchungsdetails offline, vereinbaren Sie ein Zeitfenster für Ihre Rückmeldung und fragen Sie den Reiseveranstalter, wie Sie ihn bei fehlendem Empfang erreichen können.</p>

<h2>Handyempfang auf der Fahrt von Kairo zum Camp</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">Der britische Reisehinweis nennt begrenzten Mobilfunkempfang in diesem Teil der Westlichen Wüste</a>.</p>

<h3>Empfang und WLAN auf einen Blick</h3>

<ul>
<li>Speichern Sie in Kairo die Abholzeit, die Adresse und den vereinbarten Treffpunkt auf Ihrem Handy.</li>
<li>Wenn Ihre Route einen Halt in Bahariya vorsieht und Sie Empfang haben, melden Sie sich vor der Weiterfahrt bei Ihren Angehörigen.</li>
<li>Rechnen Sie am Übernachtungsplatz mit einer Nacht ohne Internet. Fragen Sie gesondert nach WLAN und Lademöglichkeiten.</li>
</ul>

<p>Nutzen Sie einen Halt in der Oase Bahariya, wenn Ihr Handy Empfang hat. Laden Sie dort etwa eine Fahrkarte herunter, prüfen Sie Änderungen einer Buchung oder schreiben Sie der Person, die auf Ihre Nachricht wartet. Selbst bei angezeigtem Empfang funktionieren mobile Daten unter Umständen nur langsam. Wenn Sie eine Datei oder einen Bestätigungscode brauchen, erledigen Sie das möglichst noch in Kairo.</p>

<h2>Was das für Ihre Reise in die Weiße Wüste bedeutet</h2>

<p>In der Praxis ist die vernünftige Annahme: Sobald Sie von den Städten weg sind, ist der Empfang bestenfalls unzuverlässig, und es kann Phasen geben — auch über Nacht im Camp — in denen gar kein Signal vorhanden ist. Das Einzige, was Sie vermeiden sollten: Ihre Pläne auf der Annahme aufzubauen, ständig erreichbar zu sein.</p>

<h2>Offline-Checkliste vor der Abfahrt</h2>

<ul>
<li><strong>Laden Sie Offline-Karten herunter, bevor Sie Kairo oder Ihre letzte Station mit verlässlichem WLAN verlassen.</strong></li>
<li><strong>Informieren Sie Familie oder Freunde vorab über Ihre Reiseroute und den groben Zeitplan.</strong></li>
<li><strong>Planen Sie nichts Zeitkritisches auf Basis der Annahme, während der Reise erreichbar zu sein.</strong></li>
<li><strong>Nehmen Sie eine Powerbank mit.</strong></li>
<li><strong>Laden Sie alles, was Sie offline brauchen — Karten, Übersetzungs-Apps, Musik oder E-Books — herunter, bevor Sie Gebiete mit Verbindung verlassen.</strong></li>
<li><strong>Informieren Sie, falls relevant, Ihre Bank über Ihre Reise.</strong></li>
</ul>

<h2>Vor der Abholung in Kairo</h2>

<p>Klären Sie bei Hotels mit mehreren Eingängen, an welcher Tür Sie der Fahrer abholt. Halten Sie die Adresse, einen Orientierungspunkt und die Telefonnummer des Veranstalters in einer offline verfügbaren Notiz fest. Teilen Sie die Angaben mit einer weiteren Person in Ihrer Gruppe. Falls Sie in Ägypten eine andere SIM verwenden, nennen Sie dem Veranstalter die Nummer für den Reisetag.</p>

<p><a href="https://bedouintrails.com/de/how-to-get-to-white-desert">Anreise von Kairo in die Weiße Wüste</a></p>

<h2>Häufig gestellte Fragen</h2>

<h3>Habe ich in der Weißen Wüste Handyempfang?</h3>
<p>Das ist unterschiedlich, und niemand kann seriös ein bestimmtes Abdeckungsniveau für eine abgelegene Wüstenregion garantieren. Rechnen Sie damit, dass der Empfang bestenfalls unzuverlässig ist, mit Phasen ganz ohne Signal.</p>

<h3>Gibt es WLAN in den Wüstencamps?</h3>
<p>Das hängt vom konkreten Camp und der jeweiligen Reise ab. Am sichersten ist es, so zu planen, als hätten Sie während Ihrer Zeit in der Wüste kein WLAN, und jede Verfügbarkeit als angenehme Überraschung zu betrachten.</p>

<h3>Sollte ich anderen sagen, dass ich nicht erreichbar sein werde?</h3>
<p>Ja — das ist das Nützlichste, was Sie tun können. Teilen Sie Familie oder Freunden vor der Abreise Ihre Reiseroute, die Kontaktdaten Ihres Veranstalters und Ihr voraussichtliches Rückkehrfenster mit.</p>

<h3>Funktioniert eine eSIM in der Weißen Wüste?</h3>
<p>Das hängt von der Versorgung durch das ägyptische Netz ab, in das sich die eSIM einbucht. Ohne Abdeckung dieses Netzes bleibt Ihr Gerät offline. Prüfen Sie die Aktivierung vor der Abfahrt in Kairo.</p>

<h3>Kann ich mein Handy am Camp laden?</h3>
<p>Fragen Sie nach der Ausstattung des konkreten Übernachtungsplatzes. Gibt es im Fahrzeug einen Ladeanschluss, kann er unter Umständen nur während der Fahrt genutzt werden. Nehmen Sie für die Nacht eine geladene Powerbank und ein passendes Kabel mit.</p>

<h2>Eine Übernachtung in der Weißen Wüste anfragen</h2>

<p>Nennen Sie Ihren Termin, den Abholort und wofür Sie unterwegs eine Verbindung brauchen.</p>

<p><a href="https://bedouintrails.com/de/journeys/2-days-black-white-desert-camping">Zweitägige Campingreise durch die Schwarze und Weiße Wüste</a></p>

<p><a href="https://bedouintrails.com/de/journeys/2-days-black-white-desert-camping">Diese Reise anfragen</a></p>`;

  // ── Content ES ───────────────────────────────────────────────────────────────
  const contentEs = `<p>La cobertura móvil es limitada en el Desierto Blanco de Egipto y puede perderse durante el trayecto o en el campamento. Prepara la noche sin depender de datos móviles ni wifi. Antes de salir de la última parada con conexión, guarda mapas y reservas, avisa de cuándo esperas volver y pregunta al organizador cómo contactar con él si tu móvil se queda sin cobertura.</p>

<h2>Conexión de El Cairo al campamento</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">Las recomendaciones de viaje británicas indican que la cobertura telefónica en esta zona del desierto occidental es limitada</a>.</p>

<h3>Cobertura y wifi de un vistazo</h3>

<ul>
<li>En El Cairo, guarda la hora, la dirección y el punto de recogida acordado.</li>
<li>En Bahariya, si la ruta hace una parada y tienes cobertura, aprovecha para enviar un aviso.</li>
<li>En el campamento, cuenta con pasar la noche sin conexión y pregunta por separado por el wifi y la posibilidad de cargar el móvil.</li>
</ul>

<p>Si haces una parada en el oasis de Bahariya, usa la conexión disponible para lo que tenga un plazo. Que un mensaje se envíe allí solo dice cómo funciona tu conexión en ese punto. Puedes ver barras de señal y, aun así, tener dificultades para abrir una reserva o iniciar una videollamada. Si no está prevista la parada, haz esas gestiones en El Cairo.</p>

<h2>Qué significa esto para tu viaje al Desierto Blanco</h2>

<p>En la práctica, lo sensato es asumir que la señal será, en el mejor de los casos, irregular en cuanto te alejes de las ciudades, y que puede haber tramos — incluida la noche en el campamento — sin ninguna cobertura en absoluto. Lo único que no conviene hacer es construir tus planes sobre la garantía de estar siempre localizable.</p>

<h2>Lista de preparación sin conexión</h2>

<ul>
<li><strong>Descarga mapas sin conexión antes de salir de El Cairo o de tu última parada con wifi fiable.</strong></li>
<li><strong>Avisa a tu familia o amigos de tu itinerario y de los horarios aproximados con antelación.</strong></li>
<li><strong>No planifiques nada urgente contando con estar localizable durante el viaje.</strong></li>
<li><strong>Lleva una batería externa.</strong></li>
<li><strong>Descarga de antemano todo lo que quieras tener sin conexión — mapas, apps de traducción, música o libros electrónicos.</strong></li>
<li><strong>Avisa a tu banco de que vas a viajar, si es relevante en tu caso.</strong></li>
</ul>

<h2>Antes de la recogida en El Cairo</h2>

<p>Si el hotel tiene varias entradas, confirma cuál usará el conductor. Guarda la dirección y un punto de referencia junto al teléfono del coordinador, en una nota que puedas abrir sin datos. Si viajas en grupo, comparte la información con otro pasajero. Si cambias de SIM en Egipto, avisa al coordinador del número que usarás el día de la salida.</p>

<p><a href="https://bedouintrails.com/es/how-to-get-to-white-desert">Guía para llegar al Desierto Blanco desde El Cairo</a></p>

<h2>Preguntas frecuentes</h2>

<h3>¿Tendré cobertura en el Desierto Blanco?</h3>
<p>Varía, y nadie puede prometer de forma responsable un nivel de cobertura concreto. Espera que, en el mejor de los casos, sea irregular en cuanto te alejes de las ciudades, con tramos sin señal alguna.</p>

<h3>¿Hay wifi en los campamentos del desierto?</h3>
<p>Depende del campamento y del viaje en concreto. Lo más prudente es planificar como si no fueras a tener wifi, y tratar cualquier disponibilidad como una sorpresa agradable.</p>

<h3>¿Debería avisar a los demás de que estaré ilocalizable?</h3>
<p>Sí: es lo más útil que puedes hacer. Comparte tu itinerario, los datos de contacto de tu operador y tu ventana aproximada de regreso con tu familia o amigos antes de salir.</p>

<h3>¿Funciona una eSIM en el Desierto Blanco?</h3>
<p>Depende de la cobertura de la red egipcia a la que se conecta. Una eSIM no puede dar servicio donde esa red no llega. Revisa la activación antes de salir de El Cairo.</p>

<h3>¿Puedo cargar el móvil en el campamento?</h3>
<p>Pregunta por los equipos disponibles en el lugar donde dormirás y cuándo podrás usarlos. Si hay un puerto de carga en el vehículo, quizá solo puedas utilizarlo durante el trayecto. Lleva una batería externa cargada y un cable compatible.</p>

<h2>Consulta por una noche en el Desierto Blanco</h2>

<p>Indica tus fechas, dónde te recogerán y para qué necesitas conexión.</p>

<p><a href="https://bedouintrails.com/es/journeys/2-days-black-white-desert-camping">Itinerario de dos días por los desiertos Negro y Blanco</a></p>

<p><a href="https://bedouintrails.com/es/journeys/2-days-black-white-desert-camping">Consulta por esta excursión</a></p>`;

  // ── Content IT ───────────────────────────────────────────────────────────────
  const contentIt = `<p>Nel Deserto Bianco in Egitto la copertura mobile è limitata e il segnale può mancare lungo il tragitto o al campo. Organizzatevi per passare la notte senza dati mobili né Wi-Fi. Prima dell'ultima sosta con connessione, salvate mappe e conferme, concordate con i familiari quando vi farete sentire e chiedete all'organizzatore come contattarlo in caso di necessità.</p>

<h2>La connessione lungo il tragitto dal Cairo al campo</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">Le indicazioni di viaggio britanniche segnalano una copertura telefonica limitata in questa parte del Deserto Occidentale</a>.</p>

<h3>Segnale e Wi-Fi in breve</h3>

<ul>
<li>Al Cairo, salvate l'orario, l'indirizzo e il punto d'incontro concordato con l'autista.</li>
<li>A Bahariya, se il programma prevede una sosta e c'è segnale, inviate un aggiornamento prima di ripartire.</li>
<li>Al campo, mettete in conto una notte offline e chiedete separatamente del Wi-Fi e delle possibilità di ricarica.</li>
</ul>

<p>Se vi fermate nell'oasi di Bahariya, sfruttate l'eventuale connessione per scaricare un biglietto, controllare una modifica alla prenotazione o avvisare chi aspetta vostre notizie. Con poche tacche, un messaggio breve può partire anche quando non riuscite ad aprire una mappa o a fare una videochiamata. Se non è prevista una sosta, occupatevi di queste cose prima di lasciare Il Cairo.</p>

<h2>Cosa significa questo per il vostro viaggio nel Deserto Bianco</h2>

<p>In pratica, l'ipotesi ragionevole è che il segnale sarà, nella migliore delle ipotesi, incostante una volta lontani dalle città, e che potrebbero esserci tratti — inclusa la notte in campo — senza alcun segnale. L'unica cosa da evitare è costruire i propri piani sulla garanzia di essere sempre raggiungibili.</p>

<h2>Checklist da usare prima di perdere la connessione</h2>

<ul>
<li><strong>Scaricate le mappe offline prima di lasciare il Cairo o l'ultima tappa con Wi-Fi affidabile.</strong></li>
<li><strong>Informate in anticipo familiari o amici del vostro itinerario e degli orari approssimativi.</strong></li>
<li><strong>Non pianificate nulla di urgente dando per scontato di essere raggiungibili durante il viaggio.</strong></li>
<li><strong>Portate un power bank.</strong></li>
<li><strong>Scaricate in anticipo tutto ciò che vi serve offline — mappe, app di traduzione, musica o e-book.</strong></li>
<li><strong>Avvisate la banca del viaggio, se per voi è rilevante.</strong></li>
</ul>

<h2>Prima che vi vengano a prendere al Cairo</h2>

<p>Se l'hotel ha più ingressi, confermate da quale vi verrà a prendere l'autista. Salvate indirizzo, punto di riferimento e numero dell'organizzatore in una nota disponibile offline. Se viaggiate in gruppo, condividetela con un'altra persona. Se cambiate SIM durante il soggiorno in Egitto, comunicate al coordinatore il numero che userete il giorno della partenza.</p>

<p><a href="https://bedouintrails.com/it/how-to-get-to-white-desert">Guida per raggiungere il Deserto Bianco dal Cairo</a></p>

<h2>Domande frequenti</h2>

<h3>Avrò campo telefonico nel Deserto Bianco?</h3>
<p>Varia, e nessuno può promettere responsabilmente un livello di copertura preciso per una regione desertica remota. Aspettatevi che, nella migliore delle ipotesi, sia incostante una volta lontani dalle città, con tratti del tutto privi di segnale.</p>

<h3>C'è il Wi-Fi nei campi tendati nel deserto?</h3>
<p>Dipende dal campo e dal viaggio specifico. L'approccio più sicuro è pianificare come se non avreste Wi-Fi, considerando qualsiasi disponibilità come una piacevole sorpresa.</p>

<h3>Dovrei avvisare le persone che sarò irraggiungibile?</h3>
<p>Sì — è la cosa più utile che possiate fare. Condividete il vostro itinerario, i contatti dell'operatore e la finestra di rientro prevista con familiari o amici prima di partire.</p>

<h3>Una eSIM funziona nel Deserto Bianco?</h3>
<p>Dipende dalla copertura della rete egiziana a cui si collega. Dove quella rete non arriva, una eSIM non fornisce una connessione. Verificate l'attivazione prima di lasciare Il Cairo.</p>

<h3>Si può ricaricare il telefono al campo?</h3>
<p>Chiedete quali dotazioni sono disponibili nel punto di pernottamento. Se il veicolo ha una presa di ricarica, potreste usarla soltanto durante il tragitto. Portate una batteria esterna carica e un cavo compatibile.</p>

<h2>Organizzare una notte nel Deserto Bianco</h2>

<p>Indicate la data, il punto di incontro e per quale motivo vi serve una connessione.</p>

<p><a href="https://bedouintrails.com/it/journeys/2-days-black-white-desert-camping">Itinerario di due giorni nei deserti Nero e Bianco</a></p>

<p><a href="https://bedouintrails.com/it/journeys/2-days-black-white-desert-camping">Chiedete informazioni su questa escursione</a></p>`;

  // ── Content NL ───────────────────────────────────────────────────────────────
  const contentNl = `<p>Mobiel bereik in de Witte Woestijn van Egypte is beperkt en kan onderweg of op de kampeerplek wegvallen. Bereid je voor op een nacht zonder mobiele data of wifi. Sla je kaarten en reisgegevens offline op, spreek met het thuisfront af wanneer je weer contact opneemt en vraag je reisorganisator hoe je die kunt bereiken als je telefoon geen bereik heeft.</p>

<h2>Bereik onderweg van Caïro naar de kampeerplek</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">Het Britse reisadvies meldt beperkt telefonisch bereik in dit deel van de Westelijke Woestijn</a>.</p>

<h3>Mobiel bereik en wifi in het kort</h3>

<ul>
<li>Sla in Caïro de ophaaltijd, het adres en de afgesproken ontmoetingsplek op.</li>
<li>Als je in de oase van Bahariya stopt en bereik hebt, stuur dan een bericht voordat je verder rijdt.</li>
<li>Ga op de kampeerplek uit van een nacht offline. Vraag apart naar wifi en mogelijkheden om je telefoon op te laden.</li>
</ul>

<p>Als Bahariya op je route ligt, gebruik de eventuele verbinding tijdens die stop voor dingen die niet kunnen wachten. Dat een bericht in de oase aankomt, zegt alleen iets over het bereik op die plek. Soms zijn er wel signaalstreepjes, maar lukt het niet om een kaart te laden of te videobellen. Vertrekt je route zonder zo'n tussenstop, regel dit dan al in Caïro.</p>

<h2>Wat dit betekent voor je reis naar de Witte Woestijn</h2>

<p>In de praktijk is de verstandige aanname dat het bereik op zijn best wisselend is zodra je bij steden vandaan bent, en dat er periodes kunnen zijn — ook 's nachts in het kamp — zonder enig signaal. Het enige wat je moet vermijden, is je plannen baseren op de garantie dat je constant bereikbaar bent.</p>

<h2>Offline checklist voor vertrek</h2>

<ul>
<li><strong>Download offline kaarten voordat je Caïro of je laatste stop met betrouwbare wifi verlaat.</strong></li>
<li><strong>Vertel familie of vrienden van tevoren je reisroute en de ruwe timing.</strong></li>
<li><strong>Plan niets tijdgevoeligs op basis van bereikbaarheid onderweg.</strong></li>
<li><strong>Neem een powerbank mee.</strong></li>
<li><strong>Download van tevoren alles wat je offline nodig hebt — kaarten, vertaal-apps, muziek of e-books.</strong></li>
<li><strong>Laat je bank weten dat je op reis gaat, als dat voor jou relevant is.</strong></li>
</ul>

<h2>Voor je wordt opgehaald in Caïro</h2>

<p>Vraag bij een hotel met meerdere ingangen bij welke deur je wordt verwacht. Bewaar het adres, een herkenningspunt en het nummer van de reisbegeleider in een notitie die ook offline opent. Deel die gegevens met een medereiziger. Als je in Egypte een andere simkaart gebruikt, laat de organisator weten op welk nummer je die dag bereikbaar bent.</p>

<p><a href="https://bedouintrails.com/nl/how-to-get-to-white-desert">Vervoersgids voor de route van Caïro naar de Witte Woestijn</a></p>

<h2>Veelgestelde vragen</h2>

<h3>Heb ik mobiel bereik in de Witte Woestijn?</h3>
<p>Dat verschilt, en niemand kan verantwoord een specifiek dekkingsniveau beloven voor een afgelegen woestijngebied. Verwacht dat het bereik op zijn best wisselend is, met periodes zonder enig signaal.</p>

<h3>Is er wifi bij de woestijnkampen?</h3>
<p>Dat hangt af van het specifieke kamp en de reis. De veiligste aanpak is plannen alsof je tijdens je tijd in de woestijn geen wifi zult hebben, en elke beschikbaarheid te zien als een leuke verrassing.</p>

<h3>Moet ik mensen vertellen dat ik onbereikbaar zal zijn?</h3>
<p>Ja — dit is het nuttigste wat je kunt doen. Deel je reisroute, de contactgegevens van je reisorganisatie en je verwachte terugkeervenster met familie of vrienden voordat je vertrekt.</p>

<h3>Werkt een eSIM in de Witte Woestijn?</h3>
<p>Dat hangt af van het Egyptische netwerk waarmee de eSIM verbinding maakt. Zonder dekking van dat netwerk blijft je telefoon offline. Controleer de activering vóór vertrek uit Caïro.</p>

<h3>Kun je je telefoon opladen op de kampeerplek?</h3>
<p>Vraag welke apparatuur er op jouw kampeerplek aanwezig is en wanneer je die kunt gebruiken. Een aansluiting in de auto is mogelijk alleen tijdens de rit bereikbaar. Neem voor de nacht een opgeladen powerbank en een geschikte kabel mee.</p>

<h2>Een overnachting in de Witte Woestijn plannen</h2>

<p>Geef je reisdatum, ophaaladres en eventuele behoefte aan verbinding door.</p>

<p><a href="https://bedouintrails.com/nl/journeys/2-days-black-white-desert-camping">Tweedaagse kampeerroute door de Zwarte en Witte Woestijn</a></p>

<p><a href="https://bedouintrails.com/nl/journeys/2-days-black-white-desert-camping">Informeer naar deze reis</a></p>`;

  // ── Content PT ───────────────────────────────────────────────────────────────
  const contentPt = `<p>O sinal de celular no Deserto Branco do Egito é limitado e pode cair na estrada ou no acampamento. Planeje passar a noite sem dados móveis nem Wi-Fi. Salve mapas e dados da reserva, combine quando dará notícias e pergunte ao responsável pelo passeio como entrar em contato se o celular ficar sem sinal.</p>

<h2>Como fica a conexão do Cairo até o acampamento</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">A orientação de viagem do governo britânico informa que o sinal de celular é limitado nessa parte do Deserto Ocidental</a>.</p>

<h3>Sinal e Wi-Fi em cada etapa</h3>

<ul>
<li>No Cairo, salve o horário, o endereço e o ponto de encontro combinado com o motorista.</li>
<li>Em Bahariya, se houver uma parada e você tiver sinal, mande uma mensagem antes de seguir viagem.</li>
<li>No acampamento, prepare-se para ficar offline e pergunte separadamente sobre Wi-Fi e recarga do celular.</li>
</ul>

<p>Se a viagem incluir uma parada no oásis de Bahariya, use qualquer conexão disponível para resolver o que tem prazo. Envie uma mensagem curta para quem espera notícias suas. As barras no aparelho podem ser suficientes para uma mensagem, mas não para abrir um mapa ou fazer uma chamada de vídeo. Se não houver parada, faça essas tarefas ainda no Cairo.</p>

<h2>O que isto significa para a sua viagem ao Deserto Branco</h2>

<p>Na prática, o pressuposto sensato é que o sinal será, na melhor das hipóteses, instável assim que se afastar das cidades, e que pode haver períodos — incluindo a noite no acampamento — sem qualquer sinal. A única coisa a evitar é construir os seus planos com base na garantia de estar sempre disponível.</p>

<h2>Checklist antes da última parada com conexão</h2>

<ul>
<li><strong>Faça download de mapas offline antes de sair do Cairo ou da última parada com Wi-Fi confiável.</strong></li>
<li><strong>Informe a família ou amigos do seu itinerário e dos horários aproximados com antecedência.</strong></li>
<li><strong>Não planeje nada urgente partindo do princípio de que estará disponível durante a viagem.</strong></li>
<li><strong>Leve uma bateria externa (power bank).</strong></li>
<li><strong>Faça download antecipado de tudo o que precisar offline — mapas, aplicativos de tradução, música ou e-books.</strong></li>
<li><strong>Avise o seu banco da viagem, se isso for relevante para si.</strong></li>
</ul>

<h2>Antes de embarcar no Cairo</h2>

<p>Se o hotel tiver mais de uma entrada, confirme por onde o motorista vai passar. Salve o endereço, um ponto de referência e o número do responsável num arquivo que abra offline. Compartilhe essas informações com outro passageiro do seu grupo. Se trocar de chip no Egito, informe ao organizador qual número você vai usar no dia do passeio.</p>

<p><a href="https://bedouintrails.com/pt/how-to-get-to-white-desert">Guia de como chegar ao Deserto Branco a partir do Cairo</a></p>

<h2>Perguntas frequentes</h2>

<h3>Vou ter sinal de celular no Deserto Branco?</h3>
<p>Varia, e ninguém pode prometer com responsabilidade um nível de cobertura específico. Conte com um sinal, na melhor das hipóteses, instável assim que se afastar das cidades, com períodos sem qualquer sinal.</p>

<h3>Há Wi-Fi nos acampamentos do deserto?</h3>
<p>Isso depende do acampamento e da viagem específicos. A abordagem mais segura é planejar como se não fosse ter Wi-Fi, encarando qualquer disponibilidade como uma agradável surpresa.</p>

<h3>Devo avisar os outros de que estarei sem contato?</h3>
<p>Sim — é a coisa mais útil que pode fazer. Compartilhe o seu itinerário, os dados de contato do seu organizador e a janela prevista de retorno com a família ou amigos antes de partir.</p>

<h3>O eSIM funciona no Deserto Branco?</h3>
<p>O eSIM depende da cobertura da rede egípcia à qual se conecta. Se a rede não chegar ao local, você ficará offline. Confira a ativação antes de sair do Cairo.</p>

<h3>Dá para carregar o celular no acampamento?</h3>
<p>Pergunte quais formas de recarga estão disponíveis no local onde você vai dormir. Uma entrada no veículo pode estar acessível apenas durante o deslocamento. Leve uma bateria externa carregada e um cabo compatível para a noite.</p>

<h2>Planeje uma noite no Deserto Branco</h2>

<p>Informe a data, o local de embarque e por que você precisa de conexão.</p>

<p><a href="https://bedouintrails.com/pt/journeys/2-days-black-white-desert-camping">Roteiro de dois dias pelos desertos Negro e Branco</a></p>

<p><a href="https://bedouintrails.com/pt/journeys/2-days-black-white-desert-camping">Peça informações sobre este passeio</a></p>`;

  // ── Content ZH ───────────────────────────────────────────────────────────────
  const contentZh = `<p>埃及白沙漠的手机覆盖有限，路上或营地都可能没有信号。建议按没有移动数据和 Wi-Fi 的情况准备过夜。在离开最后一个能联网的地点前，把地图和订单保存在手机上，告诉家人预计何时恢复联系，并向行程协调员确认手机无信号时的联络方式。</p>

<h2>从开罗到白沙漠营地，什么时候能联系家人？</h2>

<p><a href="https://www.gov.uk/foreign-travel-advice/egypt/regional-risks">英国政府的旅行建议指出，埃及西部沙漠这一带的手机信号覆盖有限</a>。</p>

<h3>各阶段的联网安排</h3>

<ul>
<li>在开罗：保存约定的接车时间、地址和入口。</li>
<li>在巴哈里亚绿洲：如果行程安排停靠，而且手机有信号，可以在继续出发前报个平安。</li>
<li>到营地：按整晚离线准备，并分别询问营地的 Wi-Fi 和充电条件。</li>
</ul>

<p>如果行程在巴哈里亚停留，可以趁着手机还能联网，下载确认单、处理必须及时完成的事情，或发消息告诉家人接下来可能联系不上。绿洲里成功发出一条消息，只说明当时那个位置的网络可用。如果行程不在这里停靠，最好出发前就在开罗把这些事情办完。</p>

<h2>这对你的白沙漠之旅意味着什么</h2>

<p>实际上，比较稳妥的假设是：一旦离开城镇，信号充其量也就是时有时无，而且可能会有一些时段——包括在营地过夜的时候——完全没有任何信号。你唯一要避免的，就是把计划建立在"全程保持联系"这种保证之上。</p>

<h2>出发前的离线准备清单</h2>

<ul>
<li><strong>在离开开罗或最后一个有稳定Wi-Fi的地方之前，下载好离线地图。</strong></li>
<li><strong>提前把行程安排和大致时间告诉家人或朋友。</strong></li>
<li><strong>不要安排任何需要"旅途中保持可联系"才能完成的事情。</strong></li>
<li><strong>带一个充电宝。</strong></li>
<li><strong>提前下载好一切你希望离线使用的内容——地图、翻译应用、音乐或电子书。</strong></li>
<li><strong>如果与你相关，可以提前告知银行你将出行。</strong></li>
</ul>

<h2>在开罗等车时需要哪些信息？</h2>

<p>如果酒店有多个入口，提前问清司机会在哪里等你。把地址、附近容易辨认的地标和协调员的电话一起存入离线备忘录。结伴出游时，也把这份接车信息发给一位同行者。如果你在埃及换了电话号码，请在出发前把当天使用的号码告诉协调员。</p>

<p><a href="https://bedouintrails.com/zh/how-to-get-to-white-desert">从开罗到白沙漠的交通指南</a></p>

<h2>常见问题</h2>

<h3>我在白沙漠会有手机信号吗？</h3>
<p>情况因地而异，对于一个偏远的沙漠地区，没有人能负责任地承诺一个具体的覆盖水平。可以预期，一旦离开城镇，信号充其量也就是时断时续，某些时段可能完全没有信号。</p>

<h3>沙漠营地有Wi-Fi吗？</h3>
<p>这取决于具体的营地和行程。最稳妥的做法是，按照"在沙漠期间不会有Wi-Fi"来做计划，把任何可用的网络都当作意外的惊喜。</p>

<h3>我应该提前告诉别人我将联系不上吗？</h3>
<p>是的——这是你能做的最有用的一件事。出发前把行程安排、当地接待方的联系方式，以及预计的返程时间窗口告诉家人或朋友。</p>

<h3>eSIM 在白沙漠能用吗？</h3>
<p>要看它接入的埃及本地网络在行程上的覆盖情况。如果当地没有该网络的信号，eSIM 也无法上网。建议在开罗确认激活，提前保存需要离线使用的资料。</p>

<h3>营地能给手机充电吗？</h3>
<p>出发前询问实际过夜地点的充电条件。即使车上有充电接口，也可能只有乘车时能用。带好充满电的充电宝和兼容的线。</p>

<h2>向 Bedouin Trails 咨询白沙漠过夜安排</h2>

<p>咨询时提供计划日期、接车地点和需要联网的具体原因。</p>

<p><a href="https://bedouintrails.com/zh/journeys/2-days-black-white-desert-camping">黑白沙漠两日露营行程</a></p>

<p><a href="https://bedouintrails.com/zh/journeys/2-days-black-white-desert-camping">咨询这趟露营行程</a></p>`;

  // ── contentI18n ──────────────────────────────────────────────────────────────
  const contentI18n = JSON.stringify({
    fr: contentFr,
    de: contentDe,
    es: contentEs,
    it: contentIt,
    nl: contentNl,
    pt: contentPt,
    zh: contentZh,
  });

  const coverImage = '/img/phone-signal-wifi-white-desert-connectivity.webp';

  // ── Upsert blog ──────────────────────────────────────────────────────────────
  const existing = await prisma.blog.findUnique({ where: { slug } });
  let blog;
  const blogData = {
    slug,
    titleEn,
    titleAr,
    titleI18n,
    excerptEn,
    excerptAr,
    excerptI18n,
    contentEn,
    contentAr,
    contentI18n,
    metaTitleEn,
    metaTitleAr,
    metaTitleI18n,
    metaDescriptionEn,
    metaDescriptionAr,
    metaDescriptionI18n,
    coverImage,
    isPublished: true,
  };

  if (existing) {
    blog = await prisma.blog.update({ where: { slug }, data: blogData });
    console.log(`Updated blog id=${blog.id}`);
  } else {
    blog = await prisma.blog.create({ data: blogData });
    console.log(`Created blog id=${blog.id}`);
  }

  // ── Delete existing FAQs and recreate ────────────────────────────────────────
  await prisma.blogFaq.deleteMany({ where: { blogId: blog.id } });
  console.log('Cleared existing FAQs');

  const faqs = [
    {
      questionEn: "Is there Wi-Fi at White Desert camps?",
      answerEn: "Plan for an overnight stay without Wi-Fi. If connectivity is essential, ask whether it is available at the specific overnight stop on your itinerary.",
      questionAr: "هل توجد خدمة واي فاي في مخيمات الصحراء البيضاء؟",
      answerAr: "خطّط للمبيت بدون واي فاي. إذا كان الاتصال ضروريًا لك، اسأل عن توفر الخدمة في موقع المبيت المحدد ضمن برنامجك.",
      questionI18n: JSON.stringify({
        fr: "Y a-t-il du Wi-Fi dans les campements du désert ?",
        de: "Gibt es WLAN in den Wüstencamps?",
        es: "¿Hay wifi en los campamentos del desierto?",
        it: "C'è il Wi-Fi nei campi tendati nel deserto?",
        nl: "Is er wifi bij de woestijnkampen?",
        pt: "Há Wi-Fi nos acampamentos do deserto?",
        zh: "沙漠营地有Wi-Fi吗？",
      }),
      answerI18n: JSON.stringify({
        fr: "Cela dépend du campement et du voyage précis. L'approche la plus sûre est de planifier comme si vous n'alliez pas avoir de Wi-Fi, et de considérer toute disponibilité comme une bonne surprise.",
        de: "Das hängt vom konkreten Camp und der jeweiligen Reise ab. Am sichersten ist es, so zu planen, als hätten Sie während Ihrer Zeit in der Wüste kein WLAN, und jede Verfügbarkeit als angenehme Überraschung zu betrachten.",
        es: "Depende del campamento y del viaje en concreto. Lo más prudente es planificar como si no fueras a tener wifi, y tratar cualquier disponibilidad como una sorpresa agradable.",
        it: "Dipende dal campo e dal viaggio specifico. L'approccio più sicuro è pianificare come se non avreste Wi-Fi, considerando qualsiasi disponibilità come una piacevole sorpresa.",
        nl: "Dat hangt af van het specifieke kamp en de reis. De veiligste aanpak is plannen alsof je tijdens je tijd in de woestijn geen wifi zult hebben.",
        pt: "Isso depende do acampamento e da viagem específicos. A abordagem mais segura é planejar como se não fosse ter Wi-Fi, encarando qualquer disponibilidade como uma agradável surpresa.",
        zh: `这取决于具体的营地和行程。最稳妥的做法是，按照"在沙漠期间不会有Wi-Fi"来做计划，把任何可用的网络都当作意外的惊喜。`,
      }),
    },
    {
      questionEn: "Will an eSIM work in Egypt's White Desert?",
      answerEn: "An eSIM depends on the local network it connects to and that network's coverage on your route. Save what you need offline whether you're using an Egyptian SIM or an eSIM.",
      questionAr: "هل تساعد الشريحة الإلكترونية eSIM في الصحراء البيضاء؟",
      answerAr: "تتوقف فائدتها على تغطية الشبكة المحلية التي تستخدمها على مسارك. جهّز احتياجاتك للاستخدام بدون إنترنت حتى مع وجود شريحة محلية أو إلكترونية.",
      questionI18n: JSON.stringify({
        fr: "Une eSIM fonctionne-t-elle dans le Désert Blanc ?",
        de: "Funktioniert eine eSIM in der Weißen Wüste?",
        es: "¿Funciona una eSIM en el Desierto Blanco?",
        it: "Una eSIM funziona nel Deserto Bianco?",
        nl: "Werkt een eSIM in de Witte Woestijn?",
        pt: "O eSIM funciona no Deserto Branco?",
        zh: "eSIM 在白沙漠能用吗？",
      }),
      answerI18n: JSON.stringify({
        fr: "Une eSIM dépend du réseau égyptien auquel elle se connecte. Si ce réseau ne couvre pas votre étape, le forfait ne rétablit pas la connexion. Vérifiez les modalités d'activation au Caire et enregistrez vos informations de voyage hors ligne.",
        de: "Das hängt von der Versorgung durch das ägyptische Netz ab, in das sich die eSIM einbucht. Ohne Abdeckung dieses Netzes bleibt Ihr Gerät offline. Prüfen Sie die Aktivierung vor der Abfahrt in Kairo.",
        es: "Depende de la cobertura de la red egipcia a la que se conecta. Una eSIM no puede dar servicio donde esa red no llega. Revisa la activación antes de salir de El Cairo.",
        it: "Dipende dalla copertura della rete egiziana a cui si collega. Dove quella rete non arriva, una eSIM non fornisce una connessione. Verificate l'attivazione prima di lasciare Il Cairo.",
        nl: "Dat hangt af van het Egyptische netwerk waarmee de eSIM verbinding maakt. Zonder dekking van dat netwerk blijft je telefoon offline. Controleer de activering vóór vertrek uit Caïro.",
        pt: "O eSIM depende da cobertura da rede egípcia à qual se conecta. Se a rede não chegar ao local, você ficará offline. Confira a ativação antes de sair do Cairo.",
        zh: "要看它接入的埃及本地网络在行程上的覆盖情况。如果当地没有该网络的信号，eSIM 也无法上网。建议在开罗确认激活，提前保存需要离线使用的资料。",
      }),
    },
    {
      questionEn: "When should I tell people I'll check in again?",
      answerEn: "Share a return window after confirming it with your coordinator, and send an update before heading into the desert if you have reception.",
      questionAr: "متى أخبر أهلي أنني سأعاود التواصل؟",
      answerAr: "شارك فترة العودة المتوقعة بعد تأكيدها مع المنسّق، وأرسل تحديثًا قبل دخول المنطقة الصحراوية إذا كان لديك اتصال.",
      questionI18n: JSON.stringify({
        fr: "Dois-je prévenir mes proches que je serai injoignable ?",
        de: "Sollte ich anderen sagen, dass ich nicht erreichbar sein werde?",
        es: "¿Debería avisar a los demás de que estaré ilocalizable?",
        it: "Dovrei avvisare le persone che sarò irraggiungibile?",
        nl: "Moet ik mensen vertellen dat ik onbereikbaar zal zijn?",
        pt: "Devo avisar os outros de que estarei sem contato?",
        zh: "我应该提前告诉别人我将联系不上吗？",
      }),
      answerI18n: JSON.stringify({
        fr: "Oui — c'est la chose la plus utile que vous puissiez faire. Partagez votre itinéraire, les coordonnées de votre prestataire, et votre fenêtre de retour prévue avec votre famille ou vos amis avant de partir.",
        de: "Ja — das ist das Nützlichste, was Sie tun können. Teilen Sie Familie oder Freunden vor der Abreise Ihre Reiseroute, die Kontaktdaten Ihres Veranstalters und Ihr voraussichtliches Rückkehrfenster mit.",
        es: "Sí: es lo más útil que puedes hacer. Comparte tu itinerario, los datos de contacto de tu operador y tu ventana aproximada de regreso con tu familia o amigos antes de salir.",
        it: "Sì — è la cosa più utile che possiate fare. Condividete il vostro itinerario, i contatti dell'operatore e la finestra di rientro prevista con familiari o amici prima di partire.",
        nl: "Ja — dit is het nuttigste wat je kunt doen. Deel je reisroute, de contactgegevens van je reisorganisatie en je verwachte terugkeervenster met familie of vrienden voordat je vertrekt.",
        pt: "Sim — é a coisa mais útil que pode fazer. Compartilhe o seu itinerário, os dados de contato do seu organizador e a janela prevista de retorno com a família ou amigos antes de partir.",
        zh: "是的——这是你能做的最有用的一件事。出发前把行程安排、当地接待方的联系方式，以及预计的返程时间窗口告诉家人或朋友。",
      }),
    },
    {
      questionEn: "Can I use my phone for photos or GPS when there's no service?",
      answerEn: "You can still use the camera and view files stored on the device. Your phone may also be able to show its GPS position on a map you downloaded in advance. Live traffic, new directions and messages that share your location require a connection.",
      questionAr: "هل أستطيع التصوير أو استخدام تحديد الموقع بدون شبكة؟",
      answerAr: "تستطيع استخدام كاميرا الهاتف وفتح الملفات المحفوظة عليه أثناء انقطاع الشبكة. وقد يظهر موقعك على خريطة حمّلتها مسبقًا إذا كان هاتفك قادرًا على تحديد موقعه بالأقمار الصناعية. أما معرفة حالة المرور لحظيًا أو إرسال موقعك لأحد فتحتاج إلى اتصال.",
      questionI18n: JSON.stringify({
        fr: "Aurai-je du réseau dans le Désert Blanc ?",
        de: "Habe ich in der Weißen Wüste Handyempfang?",
        es: "¿Tendré cobertura en el Desierto Blanco?",
        it: "Avrò campo telefonico nel Deserto Bianco?",
        nl: "Heb ik mobiel bereik in de Witte Woestijn?",
        pt: "Vou ter sinal de celular no Deserto Branco?",
        zh: "我在白沙漠会有手机信号吗？",
      }),
      answerI18n: JSON.stringify({
        fr: "Cela varie, et personne ne peut raisonnablement promettre un niveau de couverture précis pour une région désertique isolée. Attendez-vous à un réseau au mieux instable une fois loin des villes, avec des périodes sans aucun signal.",
        de: "Das ist unterschiedlich, und niemand kann seriös ein bestimmtes Abdeckungsniveau für eine abgelegene Wüstenregion garantieren. Rechnen Sie damit, dass der Empfang bestenfalls unzuverlässig ist, mit Phasen ganz ohne Signal.",
        es: "Varía, y nadie puede prometer de forma responsable un nivel de cobertura concreto. Espera que, en el mejor de los casos, sea irregular en cuanto te alejes de las ciudades, con tramos sin señal alguna.",
        it: "Varia, e nessuno può promettere responsabilmente un livello di copertura preciso per una regione desertica remota. Aspettatevi che, nella migliore delle ipotesi, sia incostante una volta lontani dalle città.",
        nl: "Dat verschilt, en niemand kan verantwoord een specifiek dekkingsniveau beloven voor een afgelegen woestijngebied. Verwacht dat het bereik op zijn best wisselend is, met periodes zonder enig signaal.",
        pt: "Varia, e ninguém pode prometer com responsabilidade um nível de cobertura específico. Conte com um sinal, na melhor das hipóteses, instável assim que se afastar das cidades.",
        zh: "情况因地而异，对于一个偏远的沙漠地区，没有人能负责任地承诺一个具体的覆盖水平。可以预期，一旦离开城镇，信号充其量也就是时断时续，某些时段可能完全没有信号。",
      }),
    },
    {
      questionEn: "What if I need to work during the trip?",
      answerEn: "Finish any work that requires a live connection before departure, or schedule it after your return with room for delays. If you want to use travel time to read or edit something, download the file beforehand and check whether the app lets you save your work locally.",
      questionAr: "ماذا أفعل إذا كنت بحاجة إلى العمل خلال الرحلة؟",
      answerAr: "أنهِ ما يحتاج إلى اتصال قبل المغادرة، أو رتّب مواعيدك بعد العودة مع ترك وقت كافٍ لأي تأخير. وإذا كنت تريد استغلال جزء من وقت التنقل لقراءة ملف أو تعديله، نزّله مسبقًا وجرّب حفظ التعديلات على الجهاز.",
      questionI18n: JSON.stringify({
        fr: "Peut-on recharger son téléphone au campement ?",
        de: "Kann ich mein Handy am Camp laden?",
        es: "¿Puedo cargar el móvil en el campamento?",
        it: "Si può ricaricare il telefono al campo?",
        nl: "Kun je je telefoon opladen op de kampeerplek?",
        pt: "Dá para carregar o celular no acampamento?",
        zh: "营地能给手机充电吗？",
      }),
      answerI18n: JSON.stringify({
        fr: "Demandez quels équipements sont disponibles pour l'étape exacte et si vous pourrez y accéder. Un port de recharge dans le véhicule peut être utile pendant le trajet. Pour la nuit, préparez votre propre batterie externe et un câble compatible.",
        de: "Fragen Sie nach der Ausstattung des konkreten Übernachtungsplatzes. Gibt es im Fahrzeug einen Ladeanschluss, kann er unter Umständen nur während der Fahrt genutzt werden. Nehmen Sie für die Nacht eine geladene Powerbank und ein passendes Kabel mit.",
        es: "Pregunta por los equipos disponibles en el lugar donde dormirás y cuándo podrás usarlos. Si hay un puerto de carga en el vehículo, quizá solo puedas utilizarlo durante el trayecto. Lleva una batería externa cargada y un cable compatible.",
        it: "Chiedete quali dotazioni sono disponibili nel punto di pernottamento. Se il veicolo ha una presa di ricarica, potreste usarla soltanto durante il tragitto. Portate una batteria esterna carica e un cavo compatibile.",
        nl: "Vraag welke apparatuur er op jouw kampeerplek aanwezig is en wanneer je die kunt gebruiken. Een aansluiting in de auto is mogelijk alleen tijdens de rit bereikbaar. Neem voor de nacht een opgeladen powerbank en een geschikte kabel mee.",
        pt: "Pergunte quais formas de recarga estão disponíveis no local onde você vai dormir. Uma entrada no veículo pode estar acessível apenas durante o deslocamento. Leve uma bateria externa carregada e um cabo compatível para a noite.",
        zh: "出发前询问实际过夜地点的充电条件。即使车上有充电接口，也可能只有乘车时能用。带好充满电的充电宝和兼容的线。",
      }),
    },
  ];

  for (const faq of faqs) {
    await prisma.blogFaq.create({ data: { blogId: blog.id, ...faq } });
  }
  console.log(`Created ${faqs.length} FAQs`);
  console.log('Done!');
}

main().catch(console.error).finally(() => prisma.$disconnect());
