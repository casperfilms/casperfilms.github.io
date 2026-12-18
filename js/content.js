/* ==========================================================================
   محتوى الموقع — ده الملف الوحيد اللي محتاج تعدّله
   --------------------------------------------------------------------------
   - كل نص ليه نسختين: ar (عربي) و en (إنجليزي)، والزرار اللي فوق بيبدّل بينهم.
   - افتح الملف بـ Notepad أو VS Code، وعدّل اللي بين علامات التنصيص " " بس،
     وسيب الفواصل , والأقواس { } [ ] زي ما هي.
   - احفظ، وافتح index.html في المتصفح عشان تشوف التغيير.
   ========================================================================== */

window.SITE = {

  // true = لسه فيه أمثلة (بيظهر سطر صغير بيفكّرك تغيّرها). خليها false لما تحط شغلك وبياناتك.
  demo: false,

  // اللغة اللي الموقع يفتح بيها أول مرة: "ar" أو "en"
  defaultLang: "ar",

  brand: "CASPER",
  // الاسم اللي بيظهر في الموقع (كاسبر بس، من غير اسمك الحقيقي)
  name:  { ar: "كاسبر", en: "Casper" },
  role:  { ar: "مونتير وصانع أفلام ومصوّر", en: "Video editor, filmmaker and camera operator" },
  place: { ar: "مصري من الإسكندرية، مقيم في دبي، وأعمل مع براندات في الإمارات والخليج", en: "From Alexandria, Egypt. Based in Dubai, working with brands across the UAE and the Gulf" },

  // الجملة الكبيرة تحت الشريط المتحرك
  statement: { ar: "فيديو يوقف السكرول من أول ثانية، ويبقى في الذاكرة بعد آخر ثانية.", en: "Videos that stop the scroll in the first second and stay with people after the last." },
  intro: {
    ar: "أنا مونتير قبل أي شيء. أبني الإيقاع على الصوت، وأحذف كل لقطة لا تخدم الفكرة، وأضيف الموشن والتلوين عندما يرفعان الفيديو فعلاً، لا للاستعراض.",
    en: "I'm an editor first. I build the rhythm around the sound, cut every shot that doesn't serve the idea, and add motion and colour when they lift the film, never just to show off."
  },

  // الشريط المتحرك الأحمر: كلمات قليلة وكبيرة (كل كلمة تانية بتطلع باهتة)
  marquee: {
    ar: ["مونتاج", "تصوير", "تلوين", "كاسبر"],
    en: ["Edit", "Shoot", "Grade", "Casper"]
  },
  // السطر الصغير اللي في الشريط الفاتح، شكل بيانات الكاميرا (إنجليزي بس)
  ticker: ["Dubai, UAE", "Reels", "Ads", "Brand films", "Podcasts", "4K Log", "Edit · Shoot · Grade"],

  // الشوريل: لينك يوتيوب أو فيميو أو جوجل درايف، أو ملف زي "videos/showreel.mp4"
  showreel: "videos/showreel.mp4",
  showreelRatio: "16:9",          // "16:9" للعرضي أو "9:16" للطولي

  // (اختياري) فيديو mp4 قصير وصامت (10–20 ثانية من أحلى لقطاتك) بيشتغل في خلفية أول الصفحة
  // وجوه مربع الشوريل. مثلاً "videos/loop.mp4". خليه صغير (أقل من 10 ميجا).
  // دلوقتي: 13 ثانية صامتة من آخر جزء في الشوريل (من غير جيم)
  loopVideo: "videos/loop.mp4",

  // صورتك الشخصية، مثلاً "images/me.jpg" (طولية أحسن). لو فاضية بيظهر الشبح.
  photo: "",

  // قبل وبعد التلوين (السلايدر): فريم من شغلك.
  //   after  = الفريم بعد التلوين، مثلاً "images/graded.jpg"
  //   before = نفس الفريم لوج قبل التلوين، مثلاً "images/log.jpg"
  //            (لو سبتها فاضية، الموقع بيعمل شكل اللوج لوحده من صورة after)
  // لو الاتنين فاضيين بيظهر مشهد مرسوم تجريبي.
  grade: { before: "", after: "" },

  // نبذة عنك: سيب سطر فاضي (\n\n) بين كل فقرة والتانية
  bio: {
    ar: "أنا كاسبر: مونتير وصانع أفلام ومصوّر، مصري من الإسكندرية ومقيم في دبي، وأغلب شغلي مع براندات ورواد أعمال وعيادات في الإمارات والخليج.\n\nأحب الفيديو الذي لا تشعر فيه بالمونتاج: كل قطعة في مكانها، والصوت نظيف، والإيقاع يشدّك حتى النهاية. ومثل الشبح في اسمي، المونتاج الجيد موجود في كل ثانية، لكنك لا تراه.\n\nأصوّر وأمنتج وألوّن بنفسي، فتتعامل مع شخص واحد يفهم الفيديو من أول لقطة حتى آخر تصدير. وملفاتك عندي سرّية تماماً، خصوصاً المحتوى الطبي.",
    en: "I'm Casper: a video editor, filmmaker and camera operator from Alexandria, Egypt, now based in Dubai. Most of my work is for brands, founders and clinics across the UAE and the Gulf.\n\nI like edits you don't notice: every cut in its place, clean sound, and a rhythm that carries you to the end. Like the ghost in my name, a good edit is there in every second, and you never see it.\n\nI shoot, edit and grade myself, so you work with one person who knows the film from the first take to the final export. Your files stay confidential, medical work above all."
  },

  contact: {
    whatsapp: "971509961564",          // رقمك بالكود الدولي من غير + ولا مسافات
    whatsappText: { ar: "أهلاً كاسبر، عندي فكرة فيديو وأحب نتكلم عنها", en: "Hi Casper, I have a video idea and would love to talk about it" },
    email: "acasper410@gmail.com",
    instagram: "casper__64",         // اسم الحساب أو اللينك
    tiktok: "",
    youtube: "",           // لينك القناة أو @اسم_القناة
    vimeo: "",
    behance: "",
    linkedin: ""
  },

  /* الأعمال ----------------------------------------------------------------
     كل مشروع بين { }:
       title  = اسم الفيديو            client = العميل أو نوع الشغل
       role   = إنت عملت إيه فيه بالظبط (تصوير، مونتاج، تلوين، موشن، صوت...)
                العميل بيحب يعرف دورك، فاكتبه في كل مشروع
       cat    = القسم (لازم يكون واحد من الـ id اللي في categories تحت)
       ratio  = "9:16" طولي | "16:9" عرضي | "1:1" | "4:5"
       video  = اللينك: يوتيوب (عادي أو Shorts) / فيميو / جوجل درايف (خليه Anyone with the link)
                / انستجرام ريل / تيك توك / أو ملف mp4 جوه فولدر videos
       thumb  = (اختياري) صورة الغلاف، مثلاً "images/work-1.jpg"
                يوتيوب وفيميو ودرايف بيجيبوا الغلاف لوحدهم. انستجرام وتيك توك محتاجين thumb.
       preview = (اختياري) mp4 صغير صامت بيشتغل لما الماوس يقف على الكارت، مثلاً "videos/p1.mp4"
       year   = (اختياري) سنة المشروع
     ترتيب المشاريع هنا = ترتيبها في الموقع، فحط أقوى شغلك الأول.
     الفيديوهات دي من البورتفوليو القديم على درايف والبيهانس. 5 منهم (د. إسلام، د. مينا، Omni، M One، الجيم) اتنقلوا
     جوه فولدر videos بدقة 720p، ولينكاتهم الأصلية على درايف محفوظة تحت في driveLinks لو احتجتها.
     ⚠ الأدوار (role) اللي عليها علامة ؟ في الكومنت أنا خمّنتها من الفيديو: صحّحها. */
  projects: [
    // أحدث شغلك: مونتاج وموشن، من غير تصوير (الملفات نسخ خفيفة 720p جوه فولدر videos)
    { title: { ar: "«موجة»: قصة الاسم", en: "Wave: the story behind the name" }, client: { ar: "استوديو موجة", en: "Wave Media" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "brand", ratio: "16:9",
      video: "videos/wave.mp4", thumb: "images/work-wave.jpg", preview: "videos/p-wave.mp4" },
    // السلسلة دي والفيديو بتاع دبي 2033 لخبير إعلام واتصال حكومي (من غير ذكر اسمه)
    { title: { ar: "لماذا يطبخ وزير الصحة الأمريكي؟", en: "Why is a US health secretary cooking?" }, client: { ar: "سلسلة «إطار»", en: "Etar series" }, role: { ar: "مونتاج، موشن جرافيك، كابشن", en: "Edit, motion graphics, captions" }, cat: "business", ratio: "9:16",
      video: "videos/etar-reel.mp4", thumb: "images/work-etar-reel.jpg", preview: "videos/p-etar-reel.mp4" },
    { title: { ar: "إعلان منصة CyberNet", en: "CyberNet platform ad" }, client: { ar: "CyberNet", en: "CyberNet" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "ads", ratio: "9:16",
      video: "videos/cybernet.mp4", thumb: "images/work-cybernet.jpg", preview: "videos/p-cybernet.mp4" },
    { title: { ar: "فيلم براند لاستشاري نساء وتوليد", en: "Brand film for an OB-GYN consultant" }, client: { ar: "د. إسلام سالم", en: "Dr. Islam Salem" }, role: { ar: "فكرة، إخراج، تصوير، مونتاج", en: "Concept, direction, shoot, edit" }, cat: "medical", ratio: "16:9",
      video: "videos/drislam.mp4", thumb: "images/work-drislam.jpg", preview: "videos/p-drislam.mp4" },
    { title: { ar: "فيلا خاصة: من المخطط إلى الواقع", en: "Private villa: from floor plan to reality" }, client: { ar: "AR Zone", en: "AR Zone" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "brand", ratio: "9:16",
      video: "videos/arzone-villa.mp4", thumb: "images/work-arzone-villa.jpg", preview: "videos/p-arzone-villa.mp4" },
    { title: { ar: "عملية تجميل أنف من داخل غرفة العمليات", en: "Rhinoplasty, filmed in a live OR" }, client: { ar: "د. مينا إدوارد", en: "Dr. Mina Edward" }, role: { ar: "فكرة، تصوير، مونتاج", en: "Concept, shoot, edit" }, cat: "medical", ratio: "9:16",
      video: "videos/dental.mp4", thumb: "images/work-dental.jpg", preview: "videos/p-dental.mp4" },
    { title: { ar: "إعلان تطبيق للتصميم الداخلي", en: "Interior-design app ad" }, client: { ar: "HBI", en: "HBI" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "ads", ratio: "9:16",
      video: "videos/hbi.mp4", thumb: "images/work-hbi.jpg", preview: "videos/p-hbi.mp4" },
    { title: { ar: "دبي 2033: أجندة D33 الاقتصادية", en: "Dubai 2033: the D33 economic agenda" }, client: { ar: "خبير إعلام واتصال حكومي", en: "Media & government comms expert" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "business", ratio: "9:16",
      video: "videos/dubai-2033.mp4", thumb: "images/work-dubai-2033.jpg", preview: "videos/p-dubai-2033.mp4" },
    // role؟
    { title: { ar: "إعلان موشن لخدمة تسويق بالفيديو", en: "Motion ad for a video-marketing service" }, client: { ar: "Omni Plates", en: "Omni Plates" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "ads", ratio: "16:9",
      video: "videos/omni.mp4", thumb: "images/work-omni.jpg", preview: "videos/p-omni.mp4" },
    // role؟
    { title: { ar: "إعلان تجميعي بالموشن", en: "Compilation ad with motion graphics" }, client: { ar: "M One", en: "M One" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "ads", ratio: "9:16",
      video: "videos/mone.mp4", thumb: "images/work-mone.jpg", preview: "videos/p-mone.mp4" },
    // role؟
    { title: { ar: "فيديو ترويجي لجيم", en: "Gym promo film" }, client: { ar: "Hulk Gym", en: "Hulk Gym" }, role: { ar: "مونتاج، تلوين", en: "Edit, colour" }, cat: "brand", ratio: "16:9",
      video: "videos/gym.mp4", thumb: "images/work-gym.jpg", preview: "videos/p-gym.mp4" },
    // role؟
    { title: { ar: "ريل شخصي بموشن جرافيك", en: "Talking-head reel with motion graphics" }, client: { ar: "صانع محتوى", en: "Creator" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "business", ratio: "9:16",
      video: "https://drive.google.com/file/d/1-LR-ajGeopcn9abjCjsKx9qwCctqHVYR/view", thumb: "" },
    // role؟
    { title: { ar: "حيل لصناعة محتوى ينتشر", en: "Tricks for making viral content" }, client: { ar: "صانعة محتوى", en: "Creator" }, role: { ar: "مونتاج، موشن جرافيك", en: "Edit, motion graphics" }, cat: "business", ratio: "9:16",
      video: "https://drive.google.com/file/d/19c3zvoycbbqmCU7upiIryrfVGpwTIcN8/view", thumb: "" },
    // role؟  (الفيديو ده على البيهانس بس، مش على الدرايف)
    { title: { ar: "ريل عناية بالبشرة لعيادة", en: "Skincare reel for a clinic" }, client: { ar: "NUESSENCE Clinic", en: "NUESSENCE Clinic" }, role: { ar: "مونتاج", en: "Edit" }, cat: "medical", ratio: "9:16",
      video: "https://www-ccv.adobe.io/v1/player/ccv/DpkRXokzncC", thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/hd/8020b3251687455.6a3c87215d01f.jpg" },
    // role؟
    { title: { ar: "ملخص فعالية", en: "Event recap" }, client: { ar: "eSpace", en: "eSpace" }, role: { ar: "مونتاج", en: "Edit" }, cat: "brand", ratio: "16:9",
      video: "https://drive.google.com/file/d/1trMZIE_VSKZCq2ERSjOTlEh1owO2gx1G/view", thumb: "" },
    // role؟
    { title: { ar: "ريل عقارات بالكابشن", en: "Real-estate reel with captions" }, client: { ar: "مستشار عقاري", en: "Real-estate advisor" }, role: { ar: "مونتاج، كابشن", en: "Edit, captions" }, cat: "business", ratio: "9:16",
      video: "https://drive.google.com/file/d/1M4g2x7PbPeXl7Kj5ekN5V8fyP32ejpxL/view", thumb: "" }
  ],

  // اللينكات الأصلية على درايف للفيديوهات اللي اتنقلت جوه الموقع (مش بتظهر في الموقع، للرجوع ليها بس)
  driveLinks: {
    drislam: "https://drive.google.com/file/d/1lAqIoJQfhfr6EhvUi7etbSpMg3lnH0YK/view",
    dental:  "https://drive.google.com/file/d/1UrAUjrBHNssgcJfTVeuC087pWz2Lkgxg/view",
    omni:    "https://drive.google.com/file/d/1yxHT4coBMW_VeI98FhPU2Bgk8gyhUv1G/view",
    mone:    "https://drive.google.com/file/d/1Y1QScdj9iPWLsuAxdAbbrV42TCU7vkrP/view",
    gym:     "https://drive.google.com/file/d/1xnmGrm-tyHlTyVjYCxurM7Z26A76ewPH/view"
  },

  // الأقسام اللي بتظهر كأزرار فوق الأعمال (القسم اللي مفيهوش شغل مش بيظهر)
  categories: [
    { id: "ads",      name: { ar: "إعلانات", en: "Ads" } },
    { id: "medical",  name: { ar: "محتوى طبي", en: "Medical" } },
    { id: "brand",    name: { ar: "براندات وفعاليات", en: "Brands & events" } },
    { id: "business", name: { ar: "بيزنس وصنّاع محتوى", en: "Business & creators" } },
    { id: "reels",    name: { ar: "ريلز", en: "Reels" } },
    { id: "podcast",  name: { ar: "بودكاست", en: "Podcasts" } },
    { id: "film",     name: { ar: "أفلام", en: "Films" } }
  ],

  // أيقونات البراند (من CASPER-Brand-Master): cut | clap | frame | camera | rec | keyframe | color | beat | eye | timeline | play | reel | type | metronome
  services: [
    { icon: "cut", title: { ar: "ريلز وفيديوهات قصيرة", en: "Reels and short-form" },
      text: { ar: "هوك في أول ثانيتين، وإيقاع لا يترك مجالاً للملل، وكابشن عربي وإنجليزي. بكل المقاسات: 9:16 و1:1 و4:5.", en: "A hook in the first two seconds, pacing that never drags, Arabic and English captions. Delivered in 9:16, 1:1 and 4:5." } },
    { icon: "clap", title: { ar: "إعلانات تجارية", en: "Commercial ads" },
      text: { ar: "إعلان يوصل رسالته في ثوانٍ، من السكريبت وخطة التصوير حتى النسخة النهائية للسوشيال والشاشات.", en: "Spots that land the message in seconds, from script and shot list to the final master for social and screens." } },
    { icon: "frame", title: { ar: "محتوى البراندات", en: "Branded content" },
      text: { ar: "سلسلة فيديوهات يعرفها جمهورك من أول نظرة: نفس الألوان والخطوط والإيقاع في كل حلقة.", en: "A series your audience knows at a glance: the same colours, type and rhythm in every episode." } },
    { icon: "camera", title: { ar: "تصوير", en: "Filming" },
      text: { ar: "تصوير بكاميرا Sony A7 IV بدقة 4K ولوج، فتبقى الصورة مرنة في التلوين وتناسب أي مقاس.", en: "Shot on a Sony A7 IV in 4K log, so the footage grades well and crops to any size." } },
    { icon: "rec", title: { ar: "بودكاست فيديو وصوت", en: "Video and audio podcasts" },
      text: { ar: "الحلقة كاملة بصوت نظيف، ثم مقاطع قصيرة منها تكفيك للنشر طوال الأسبوع.", en: "The full episode with clean sound, then short clips from it to post all week." } },
    { icon: "keyframe", title: { ar: "موشن جرافيك", en: "Motion graphics" },
      text: { ar: "عناوين وكابشن متحرك وإنفوجرافيك وانتقالات في After Effects، بألوان براندك وخطوطه.", en: "Titles, animated captions, infographics and transitions in After Effects, in your brand's colours and type." } },
    { icon: "color", title: { ar: "تلوين الصورة", en: "Colour grading" },
      text: { ar: "تحويل اللوج، وتوحيد الألوان بين الكاميرات، ولوك يشبه براندك.", en: "Log conversion, matching between cameras, and a look that feels like your brand." } },
    { icon: "beat", title: { ar: "تصميم وهندسة الصوت", en: "Sound design and mix" },
      text: { ar: "تنظيف الصوت، واختيار الموسيقى، والمؤثرات، ومستوى صوت مضبوط لكل منصة.", en: "Dialogue clean-up, music, sound effects, and loudness set right for every platform." } }
  ],

  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve",{ ar: "أدوات الذكاء الاصطناعي", en: "AI tools" }, "Sony A7 IV", "iPhone"],

  languages: [ { ar: "العربية", en: "Arabic" }, { ar: "الإنجليزية", en: "English" } ],

  steps: [
    { icon: "eye", title: { ar: "البريف", en: "Brief" }, text: { ar: "مكالمة قصيرة أو رسالة واتساب: نتفق على الهدف والجمهور والمنصة والموعد والسعر.", en: "A short call or a WhatsApp message: we agree on the goal, audience, platform, deadline and price." } },
    { icon: "camera", title: { ar: "التصوير", en: "Shoot" }, text: { ar: "أصوّر في الموقع، أو أبدأ من المواد الموجودة عندك.", en: "I film on location, or start from footage you already have." } },
    { icon: "timeline", title: { ar: "المونتاج", en: "Edit" }, text: { ar: "تستلم أول نسخة، ثم جولات تعديل واضحة حتى تصبح كما تريد.", en: "You get a first cut, then clear revision rounds until it's right." } },
    { icon: "play", title: { ar: "التسليم", en: "Delivery" }, text: { ar: "ملفات نهائية بكل المقاسات، جاهزة للنشر على كل منصة.", en: "Final files in every size, ready for every platform." } }
  ],

  // عملاء اشتغلت معاهم (اختياري). القسم مش بيظهر غير لما تحط أسماء هنا.
  // مثال: clients: ["اسم العميل", "Brand name", { name: "Brand", logo: "images/logo-brand.png" }],
  clients: [],

  /* نصوص الواجهة — مش لازم تعدّلها ---------------------------------------- */
  ui: {
    navWork:       { ar: "الأعمال", en: "Work" },
    navServices:   { ar: "الخدمات", en: "Services" },
    navAbout:      { ar: "عني", en: "About" },
    navContact:    { ar: "تواصل", en: "Contact" },
    cta:           { ar: "تواصل معي", en: "Let's talk" },
    menu:          { ar: "القائمة", en: "Menu" },
    seeWork:       { ar: "شاهد الأعمال", en: "See the work" },
    playReel:      { ar: "شغّل الشوريل", en: "Play showreel" },
    showreel:      { ar: "الشوريل", en: "Showreel" },
    play:          { ar: "شغّل", en: "Play" },
    workTitle:     { ar: "أعمال مختارة", en: "Selected work" },
    workSub:       { ar: "ريلز وإعلانات وأفلام براندات. اضغط على أي فيديو لمشاهدته.", en: "Reels, ads and brand films. Tap any video to watch it." },
    all:           { ar: "الكل", en: "All" },
    demoWork:      { ar: "دي أمثلة: حط لينكات شغلك في js/content.js وهتظهر هنا.", en: "These are examples: add your video links in js/content.js." },
    servicesTitle: { ar: "الخدمات", en: "Services" },
    servicesSub:   { ar: "اطلب خدمة واحدة، أو سلّمني الفيديو كاملاً من الفكرة حتى النشر.", en: "Book a single piece, or hand me the whole film from idea to post." },
    aboutTitle:    { ar: "من هو كاسبر؟", en: "Who's Casper?" },
    toolsTitle:    { ar: "الأدوات والكاميرات", en: "Tools and cameras" },
    langsTitle:    { ar: "اللغات", en: "Languages" },
    processTitle:  { ar: "طريقة العمل", en: "How I work" },
    clientsTitle:  { ar: "عملت مع", en: "Worked with" },
    contactTitle:  { ar: "عندك فكرة فيديو؟", en: "Got a video in mind?" },
    contactSub:    { ar: "أرسل لي الفكرة والمنصة والموعد على واتساب، وسأرد عليك بخطة واضحة وعرض سعر.", en: "Send me the idea, the platform and your deadline on WhatsApp, and I'll reply with a clear plan and a quote." },
    demoContact:   { ar: "أزرار تجريبية: حط رقمك وإيميلك وحساباتك في js/content.js.", en: "Sample buttons: add your number, email and accounts in js/content.js." },
    noVideo:       { ar: "هذا الفيديو غير متاح حالياً.", en: "This video isn't available right now." },
    noVideoDemo:   { ar: "الفيديو ده لسه ماتحطش. ضيف اللينك في js/content.js", en: "No video yet. Add the link in js/content.js" },
    close:         { ar: "إغلاق", en: "Close" },
    prev:          { ar: "السابق", en: "Previous" },
    next:          { ar: "التالي", en: "Next" },
    top:           { ar: "لأعلى", en: "Back to top" },
    rights:        { ar: "كل الحقوق محفوظة", en: "All rights reserved" },
    whatsapp:      { ar: "واتساب", en: "WhatsApp" },
    email:         { ar: "إيميل", en: "Email" },
    instagram:     { ar: "انستجرام", en: "Instagram" },
    tiktok:        { ar: "تيك توك", en: "TikTok" },
    youtube:       { ar: "يوتيوب", en: "YouTube" },
    vimeo:         { ar: "فيميو", en: "Vimeo" },
    behance:       { ar: "بيهانس", en: "Behance" },
    linkedin:      { ar: "لينكدإن", en: "LinkedIn" },
    navHome:       { ar: "البداية", en: "Intro" },
    navGrade:      { ar: "التلوين", en: "Colour" },
    viewGrid:      { ar: "شبكة", en: "Grid" },
    viewList:      { ar: "قائمة", en: "List" },
    gradeTitle:    { ar: "قبل وبعد التلوين", en: "Before and after the grade" },
    gradeSub:      { ar: "اسحب الخط وشوف الفرق بين لقطة اللوج والصورة النهائية.", en: "Drag the line to compare the log footage with the final grade." },
    gradeBefore:   { ar: "لوج", en: "Log" },
    gradeAfter:    { ar: "بعد التلوين", en: "Graded" },
    demoGrade:     { ar: "دي رسمة تجريبية: حط فريم من شغلك في grade جوه js/content.js.", en: "This is a drawn sample: add a frame of your own under grade in js/content.js." },
    drag:          { ar: "اسحب", en: "Drag" },
    boo:           { ar: "بوو!", en: "Boo!" },
    sound:         { ar: "أصوات الموقع", en: "Site sounds" },
    keysTitle:     { ar: "اختصارات المونتير", en: "Editor shortcuts" },
    keysBtn:       { ar: "اختصارات الكيبورد", en: "Keyboard shortcuts" },
    keySpace:      { ar: "شغّل الشوريل", en: "Play the showreel" },
    keyJL:         { ar: "القسم السابق / التالي", en: "Previous / next section" },
    keyK:          { ar: "إيقاف الحركة وتشغيلها", en: "Pause / resume motion" },
    keyHelp:       { ar: "إظهار الاختصارات", en: "Show shortcuts" },
    paused:        { ar: "الحركة متوقفة", en: "Motion paused" },
    playing:       { ar: "الحركة شغالة", en: "Motion on" },
    soundOn:       { ar: "الأصوات شغالة", en: "Sounds on" },
    soundOff:      { ar: "الأصوات مقفولة", en: "Sounds off" }
  }
};
