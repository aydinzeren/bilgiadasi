/* =========================================================================
 * Bilgi Adası — İngilizce Kelime Kartları Modülü (kelime_kartlari.js)
 * 10 Ünite · 239 Kelime (inilizce kelime kartları.docx kaynağından eksiksiz)
 * Modüler yapı: HTTP(S) üzerinde kelime_verisi.json dinamik yüklenir,
 * çevrimdışı (file://) kullanımda gömülü veri devreye girer.
 * ========================================================================= */
(function () {
  'use strict';

  const FC_EMBEDDED = {"version":1,"title":"İngilizce Kelime Kartları","grade":"2. Sınıf","source":"inilizce kelime kartları.docx","units":[{"id":"u1","num":1,"title":"Words","trTitle":"Kelimeler","icon":"🔤","color":"#0a7d8c","grad":"linear-gradient(135deg,#0a7d8c,#2bb5c0)","words":[{"id":"u1-1","en":"Ambulance","tr":"Ambulans","v":"🚑"},{"id":"u1-2","en":"Broccoli","tr":"Brokoli","v":"🥦"},{"id":"u1-3","en":"Cafeteria","tr":"Kafeterya","v":"🍽️"},{"id":"u1-4","en":"Doctor","tr":"Doktor","v":"👩‍⚕️"},{"id":"u1-5","en":"Electric","tr":"Elektrik","v":"⚡"},{"id":"u1-6","en":"Football","tr":"Futbol","v":"⚽"},{"id":"u1-7","en":"Garage","tr":"Garaj","v":"svg:garage"},{"id":"u1-8","en":"Helicopter","tr":"Helikopter","v":"🚁"},{"id":"u1-9","en":"Italy","tr":"İtalya","v":"svg:italy"},{"id":"u1-10","en":"Jacket","tr":"Ceket","v":"🧥"},{"id":"u1-11","en":"Kimono","tr":"Kimono","v":"👘"},{"id":"u1-12","en":"Lemon","tr":"Limon","v":"🍋"},{"id":"u1-13","en":"Music","tr":"Müzik","v":"🎵"},{"id":"u1-14","en":"Negative","tr":"Negatif","v":"svg:negative"},{"id":"u1-15","en":"Oval","tr":"Oval","v":"svg:oval"},{"id":"u1-16","en":"Park","tr":"Park","v":"🏞️"},{"id":"u1-17","en":"Panda","tr":"Panda","v":"🐼"},{"id":"u1-18","en":"Pizza","tr":"Pizza","v":"🍕"},{"id":"u1-19","en":"Picnic","tr":"Piknik","v":"🧺"},{"id":"u1-20","en":"Quiz","tr":"Sınav","v":"svg:quiz"},{"id":"u1-21","en":"Robot","tr":"Robot","v":"🤖"},{"id":"u1-22","en":"Stop","tr":"Durmak","v":"🛑"},{"id":"u1-23","en":"Taxi","tr":"Taksi","v":"🚕"},{"id":"u1-24","en":"Tennis","tr":"Tenis","v":"🎾"},{"id":"u1-25","en":"Train","tr":"Tren","v":"🚆"},{"id":"u1-26","en":"Supermarket","tr":"Süpermarket","v":"🛒"},{"id":"u1-27","en":"Telephone","tr":"Telefon","v":"☎️"},{"id":"u1-28","en":"University","tr":"Üniversite","v":"🎓"},{"id":"u1-29","en":"Veterinarian","tr":"Veteriner","v":"svg:vet"},{"id":"u1-30","en":"Wagoon","tr":"Vagon","v":"🚃","tts":"wagon"},{"id":"u1-31","en":"Xylophone","tr":"Ksilofon","v":"svg:xylophone"},{"id":"u1-32","en":"Yoghurt","tr":"Yoğurt","v":"svg:yoghurt"},{"id":"u1-33","en":"Zebra","tr":"Zebra","v":"🦓"}]},{"id":"u2","num":2,"title":"Friends","trTitle":"Arkadaşlar","icon":"🤝","color":"#e07a22","grad":"linear-gradient(135deg,#f59e0b,#ea580c)","words":[{"id":"u2-1","en":"Boy","tr":"Erkek","v":"👦"},{"id":"u2-2","en":"Girl","tr":"Kız","v":"👧"},{"id":"u2-3","en":"Fine","tr":"İyi","v":"svg:fine"},{"id":"u2-4","en":"Good morning","tr":"Günaydın","v":"🌅"},{"id":"u2-5","en":"Good afternoon","tr":"Tünaydın","v":"☀️"},{"id":"u2-6","en":"Good evening","tr":"İyi akşamlar","v":"🌆"},{"id":"u2-7","en":"Good night","tr":"İyi geceler","v":"🌙"},{"id":"u2-8","en":"Goodbye","tr":"Güle güle","v":"svg:goodbye"},{"id":"u2-9","en":"Hi / Hello","tr":"Selam, merhaba","v":"👋","tts":"Hi! Hello!"},{"id":"u2-10","en":"How are you?","tr":"Nasılsın?","v":"svg:howareyou"},{"id":"u2-11","en":"I’m fine, thanks.","tr":"İyiyim, teşekkür ederim.","v":"😊","tts":"I'm fine, thanks."},{"id":"u2-12","en":"And you?","tr":"Ya sen?","v":"svg:andyou"},{"id":"u2-13","en":"Nice to meet you.","tr":"Tanıştığıma memnun oldum.","v":"🤝"},{"id":"u2-14","en":"What is your name?","tr":"Senin adın nedir?","v":"svg:whatname"},{"id":"u2-15","en":"My name is …","tr":"Benim adım …","v":"svg:myname","tts":"My name is"},{"id":"u2-16","en":"I’m …","tr":"Ben …","v":"svg:iam","tts":"I am"},{"id":"u2-17","en":"Great","tr":"Harika","v":"🤩"},{"id":"u2-18","en":"Okey","tr":"Tamam","v":"👌","tts":"okay"},{"id":"u2-19","en":"Thank you","tr":"Teşekkür ederim","v":"🙏"}]},{"id":"u3","num":3,"title":"In the Classroom","trTitle":"Sınıfta","icon":"🏫","color":"#2563eb","grad":"linear-gradient(135deg,#3b82f6,#1d4ed8)","words":[{"id":"u3-1","en":"Be quiet","tr":"Sessiz ol","v":"🤫"},{"id":"u3-2","en":"Book","tr":"Kitap","v":"📖"},{"id":"u3-3","en":"Classroom","tr":"Sınıf","v":"🏫"},{"id":"u3-4","en":"Colour / paint","tr":"Boyamak","v":"🖌️","tts":"colour, paint"},{"id":"u3-5","en":"Desk","tr":"Sıra","v":"svg:desk"},{"id":"u3-6","en":"Door","tr":"Kapı","v":"🚪"},{"id":"u3-7","en":"Glue","tr":"Yapıştırıcı","v":"svg:glue"},{"id":"u3-8","en":"Rubber","tr":"Silgi","v":"svg:rubber"},{"id":"u3-9","en":"Window","tr":"Pencere","v":"svg:window"},{"id":"u3-10","en":"Notebook","tr":"Defter","v":"📓"},{"id":"u3-11","en":"Pencil","tr":"Kurşun kalem","v":"✏️"},{"id":"u3-12","en":"Pencil Case","tr":"Kalemlik","v":"svg:pencilcase"},{"id":"u3-13","en":"Paper","tr":"Kağıt","v":"📄"},{"id":"u3-14","en":"Student","tr":"Öğrenci","v":"🧑‍🎓"},{"id":"u3-15","en":"Table","tr":"Masa","v":"svg:table"},{"id":"u3-16","en":"Teacher","tr":"Öğretmen","v":"👩‍🏫"},{"id":"u3-17","en":"Picture","tr":"Resim","v":"🖼️"},{"id":"u3-18","en":"Schoolbag","tr":"Okul çantası","v":"🎒"},{"id":"u3-19","en":"Sharpener","tr":"Kalemtıraş","v":"svg:sharpener"},{"id":"u3-20","en":"Say","tr":"Söylemek","v":"🗣️"},{"id":"u3-21","en":"Stick","tr":"Yapıştırmak","v":"svg:stick"},{"id":"u3-22","en":"Close","tr":"Kapatmak","v":"svg:close"},{"id":"u3-23","en":"Close your book","tr":"Kitabını kapat","v":"📕"},{"id":"u3-24","en":"Open","tr":"Açmak","v":"svg:open"},{"id":"u3-25","en":"Open the door","tr":"Kapıyı aç","v":"svg:opendoor"},{"id":"u3-26","en":"Sit down","tr":"Otur","v":"svg:sitdown"},{"id":"u3-27","en":"Stand up","tr":"Kalk","v":"svg:standup"},{"id":"u3-28","en":"Cut","tr":"kesmek","v":"✂️"},{"id":"u3-29","en":"Draw","tr":"Çizmek","v":"svg:draw"},{"id":"u3-30","en":"Repeat","tr":"Tekrar etmek","v":"🔁"},{"id":"u3-31","en":"Please","tr":"Lütfen","v":"svg:please"},{"id":"u3-32","en":"Sorry","tr":"Üzgünüm","v":"😔"},{"id":"u3-33","en":"You’re welcome","tr":"Rica ederim","v":"svg:welcome","tts":"You're welcome"},{"id":"u3-34","en":"Excuse me","tr":"Afedersiniz","v":"🙋"},{"id":"u3-35","en":"Turn","tr":"Dönmek","v":"🔄"},{"id":"u3-36","en":"Turn right","tr":"Sağa dön","v":"svg:turnright"},{"id":"u3-37","en":"Turn left","tr":"Sola dön","v":"svg:turnleft"}]},{"id":"u4","num":4,"title":"Numbers","trTitle":"Sayılar","icon":"🔢","color":"#7c3aed","grad":"linear-gradient(135deg,#8b5cf6,#6d28d9)","words":[{"id":"u4-1","en":"Zero","tr":"Sıfır","v":"num:0"},{"id":"u4-2","en":"One","tr":"Bir","v":"num:1"},{"id":"u4-3","en":"Two","tr":"İki","v":"num:2"},{"id":"u4-4","en":"Three","tr":"Üç","v":"num:3"},{"id":"u4-5","en":"Four","tr":"Dört","v":"num:4"},{"id":"u4-6","en":"Five","tr":"Beş","v":"num:5"},{"id":"u4-7","en":"Six","tr":"Altı","v":"num:6"},{"id":"u4-8","en":"Seven","tr":"Yedi","v":"num:7"},{"id":"u4-9","en":"Eight","tr":"Sekiz","v":"num:8"},{"id":"u4-10","en":"Nine","tr":"Dokuz","v":"num:9"},{"id":"u4-11","en":"Ten","tr":"On","v":"num:10"},{"id":"u4-12","en":"How many?","tr":"Kaç tane?","v":"svg:howmany"},{"id":"u4-13","en":"How old are you?","tr":"Kaç yaşındasın?","v":"🎂"},{"id":"u4-14","en":"I’m … years old.","tr":"Ben … yaşındayım.","v":"svg:yearsold","tts":"I am ... years old"}]},{"id":"u5","num":5,"title":"Colours","trTitle":"Renkler","icon":"🎨","color":"#db2777","grad":"linear-gradient(135deg,#ec4899,#be185d)","words":[{"id":"u5-1","en":"Colour","tr":"Renk","v":"🌈"},{"id":"u5-2","en":"Blue","tr":"Mavi","v":"clr:#2563eb"},{"id":"u5-3","en":"Black","tr":"Siyah","v":"clr:#1f2937"},{"id":"u5-4","en":"Brown","tr":"Kahverengi","v":"clr:#8b5a2b"},{"id":"u5-5","en":"Green","tr":"Yeşil","v":"clr:#16a34a"},{"id":"u5-6","en":"Orange","tr":"Turuncu","v":"clr:#f97316"},{"id":"u5-7","en":"Red","tr":"Kırmızı","v":"clr:#dc2626"},{"id":"u5-8","en":"White","tr":"Beyaz","v":"clr:#ffffff"},{"id":"u5-9","en":"Pink","tr":"Pembe","v":"clr:#ec4899"},{"id":"u5-10","en":"Purple","tr":"Mor","v":"clr:#7c3aed"},{"id":"u5-11","en":"Yellow","tr":"Sarı","v":"clr:#facc15"},{"id":"u5-12","en":"Who","tr":"Kim","v":"svg:who"},{"id":"u5-13","en":"Balloon","tr":"Balon","v":"🎈"},{"id":"u5-14","en":"Ruler","tr":"Cetvel","v":"📏"},{"id":"u5-15","en":"What colour is it?","tr":"Bu ne renk?","v":"svg:whatcolour"}]},{"id":"u6","num":6,"title":"At the Playground","trTitle":"Oyun Parkında","icon":"🛝","color":"#059669","grad":"linear-gradient(135deg,#10b981,#047857)","words":[{"id":"u6-1","en":"See-saw","tr":"Tahterevalli","v":"svg:seesaw","tts":"see saw"},{"id":"u6-2","en":"Rope","tr":"İp","v":"svg:rope"},{"id":"u6-3","en":"Bike","tr":"Bisiklet","v":"🚲"},{"id":"u6-4","en":"Hopscotch","tr":"Seksek","v":"svg:hopscotch"},{"id":"u6-5","en":"Slide","tr":"Kaydırak","v":"svg:slide"},{"id":"u6-6","en":"Dance","tr":"Dans etmek","v":"💃"},{"id":"u6-7","en":"Let’s","tr":"Hadi","v":"svg:lets","tts":"Let's"},{"id":"u6-8","en":"Play","tr":"Oynamak","v":"svg:play"},{"id":"u6-9","en":"Sing","tr":"Şarkı söylemek","v":"🎤"},{"id":"u6-10","en":"Skating","tr":"Paten kaymak","v":"svg:skating"},{"id":"u6-11","en":"Kick","tr":"Vurmak","v":"svg:kick"},{"id":"u6-12","en":"Swim","tr":"Yüzmek","v":"🏊"},{"id":"u6-13","en":"Swing","tr":"Salıncak","v":"svg:swing"},{"id":"u6-14","en":"Hop","tr":"Hoplamak","v":"svg:hop"},{"id":"u6-15","en":"Hide","tr":"Saklanmak","v":"svg:hide"},{"id":"u6-16","en":"Match","tr":"Eşleştirmek","v":"svg:match"},{"id":"u6-17","en":"Run","tr":"Koşmak","v":"🏃"},{"id":"u6-18","en":"Skipping rope","tr":"İp atlamak","v":"svg:skiprope"},{"id":"u6-19","en":"Ride","tr":"Binmek, sürmek","v":"svg:ride"}]},{"id":"u7","num":7,"title":"Body Parts","trTitle":"Vücudumuz","icon":"🖐️","color":"#0284c7","grad":"linear-gradient(135deg,#0ea5e9,#0369a1)","words":[{"id":"u7-1","en":"Head","tr":"Kafa","v":"svg:head"},{"id":"u7-2","en":"Eye","tr":"Göz","v":"👁️"},{"id":"u7-3","en":"Ear","tr":"Kulak","v":"👂"},{"id":"u7-4","en":"Mouth","tr":"Ağız","v":"👄"},{"id":"u7-5","en":"Nose","tr":"Burun","v":"👃"},{"id":"u7-6","en":"Teeth","tr":"Dişler","v":"svg:teeth"},{"id":"u7-7","en":"Tooth","tr":"Diş","v":"🦷"},{"id":"u7-8","en":"Arm","tr":"Kol","v":"💪"},{"id":"u7-9","en":"Foot","tr":"Ayak","v":"🦶"},{"id":"u7-10","en":"Feet","tr":"Ayaklar","v":"svg:feet"},{"id":"u7-11","en":"Finger","tr":"Parmak","v":"☝️"},{"id":"u7-12","en":"Hand","tr":"El","v":"✋"},{"id":"u7-13","en":"Leg","tr":"Bacak","v":"🦵"},{"id":"u7-14","en":"Knee","tr":"Diz","v":"svg:knee"},{"id":"u7-15","en":"Shoulder","tr":"Omuz","v":"svg:shoulder"},{"id":"u7-16","en":"Toes","tr":"Ayak parmakları","v":"svg:toes"},{"id":"u7-17","en":"Hair","tr":"Saç","v":"svg:hair"},{"id":"u7-18","en":"Fun","tr":"Eğlenceli","v":"🎉"},{"id":"u7-19","en":"Look","tr":"Bakmak","v":"👀"},{"id":"u7-20","en":"Touch","tr":"Dokunmak","v":"svg:touch"},{"id":"u7-21","en":"Show","tr":"Göstermek","v":"svg:show"},{"id":"u7-22","en":"Point","tr":"İşaret etmek","v":"👉"}]},{"id":"u8","num":8,"title":"Pets","trTitle":"Evcil Hayvanlar","icon":"🐾","color":"#d97706","grad":"linear-gradient(135deg,#fbbf24,#d97706)","words":[{"id":"u8-1","en":"Bird","tr":"Kuş","v":"🐦"},{"id":"u8-2","en":"Cat","tr":"Kedi","v":"🐱"},{"id":"u8-3","en":"Dog","tr":"Köpek","v":"🐶"},{"id":"u8-4","en":"Duck","tr":"Ördek","v":"🦆"},{"id":"u8-5","en":"Fish","tr":"Balık","v":"🐟"},{"id":"u8-6","en":"Frog","tr":"Kurbağa","v":"🐸"},{"id":"u8-7","en":"Sheep","tr":"Koyun","v":"🐑"},{"id":"u8-8","en":"Rabbit","tr":"Tavşan","v":"🐰"},{"id":"u8-9","en":"Horse","tr":"At","v":"🐴"},{"id":"u8-10","en":"Chicken","tr":"Tavuk","v":"🐔"},{"id":"u8-11","en":"Turtle","tr":"Kaplumbağa","v":"🐢"},{"id":"u8-12","en":"Parrot","tr":"Papağan","v":"🦜"},{"id":"u8-13","en":"Mouse","tr":"Fare","v":"🐭"},{"id":"u8-14","en":"Monkey","tr":"Maymun","v":"🐒"},{"id":"u8-15","en":"Tree","tr":"Ağaç","v":"🌳"},{"id":"u8-16","en":"Hamster","tr":"Hamster","v":"🐹"},{"id":"u8-17","en":"Cock","tr":"Horoz","v":"🐓"},{"id":"u8-18","en":"Grass","tr":"Çimen","v":"svg:grass"},{"id":"u8-19","en":"Where","tr":"Nerede","v":"svg:where"},{"id":"u8-20","en":"In","tr":"İçinde","v":"svg:prep_in"},{"id":"u8-21","en":"On","tr":"Üzerinde","v":"svg:prep_on"},{"id":"u8-22","en":"Under","tr":"Altında","v":"svg:prep_under"},{"id":"u8-23","en":"In front of","tr":"Önünde","v":"svg:prep_front"},{"id":"u8-24","en":"Between","tr":"Arasında","v":"svg:prep_between"}]},{"id":"u9","num":9,"title":"Fruit","trTitle":"Meyveler","icon":"🍎","color":"#dc2626","grad":"linear-gradient(135deg,#f87171,#dc2626)","words":[{"id":"u9-1","en":"Cheese","tr":"Peynir","v":"🧀"},{"id":"u9-2","en":"Chocolate","tr":"Çikolata","v":"🍫"},{"id":"u9-3","en":"Milk","tr":"Süt","v":"🥛"},{"id":"u9-4","en":"Pizza","tr":"Pizza","v":"🍕"},{"id":"u9-5","en":"Water","tr":"Su","v":"💧"},{"id":"u9-6","en":"Sandwich","tr":"Sandviç","v":"🥪"},{"id":"u9-7","en":"Ice cream","tr":"Dondurma","v":"🍦"},{"id":"u9-8","en":"Honey","tr":"Bal","v":"🍯"},{"id":"u9-9","en":"Fruit","tr":"Meyve","v":"svg:fruitbasket"},{"id":"u9-10","en":"Fruit juice","tr":"Meyve suyu","v":"🧃"},{"id":"u9-11","en":"Apple","tr":"Elma","v":"🍎"},{"id":"u9-12","en":"Kiwi","tr":"Kivi","v":"🥝"},{"id":"u9-13","en":"Banana","tr":"Muz","v":"🍌"},{"id":"u9-14","en":"Pineapple","tr":"Ananas","v":"🍍"},{"id":"u9-15","en":"Lemon","tr":"Limon","v":"🍋"},{"id":"u9-16","en":"Orange","tr":"Portakal","v":"🍊"},{"id":"u9-17","en":"Grapefruit","tr":"Greyfurt","v":"svg:grapefruit"},{"id":"u9-18","en":"Broccoli","tr":"Brokoli","v":"🥦"},{"id":"u9-19","en":"Cherry","tr":"Kiraz","v":"🍒"},{"id":"u9-20","en":"Grapes","tr":"Üzüm","v":"🍇"},{"id":"u9-21","en":"Peach","tr":"Şeftali","v":"🍑"},{"id":"u9-22","en":"Plum","tr":"Erik","v":"svg:plum"},{"id":"u9-23","en":"Apricot","tr":"Şeftali","v":"svg:apricot"},{"id":"u9-24","en":"Mango","tr":"Mango","v":"🥭"},{"id":"u9-25","en":"Melon","tr":"Kavun","v":"🍈"},{"id":"u9-26","en":"Strawberry","tr":"Çilek","v":"🍓"},{"id":"u9-27","en":"Watermelon","tr":"Karpuz","v":"🍉"},{"id":"u9-28","en":"Smell","tr":"Koklamak","v":"svg:smell"},{"id":"u9-29","en":"Cut","tr":"Kesmek","v":"✂️"},{"id":"u9-30","en":"Eat","tr":"Yemek","v":"🍽️"}]},{"id":"u10","num":10,"title":"Animals","trTitle":"Hayvanlar","icon":"🦁","color":"#4f46e5","grad":"linear-gradient(135deg,#6366f1,#4338ca)","words":[{"id":"u10-1","en":"Bird","tr":"Kuş","v":"🐦"},{"id":"u10-2","en":"Duck","tr":"Ördek","v":"🦆"},{"id":"u10-3","en":"Chicken","tr":"Tavuk","v":"🐔"},{"id":"u10-4","en":"Elephant","tr":"Fil","v":"🐘"},{"id":"u10-5","en":"Cow","tr":"İnek","v":"🐄"},{"id":"u10-6","en":"Donkey","tr":"Eşek","v":"svg:donkey"},{"id":"u10-7","en":"Giraffe","tr":"Zürafa","v":"🦒"},{"id":"u10-8","en":"Crocodile","tr":"Timsah","v":"🐊"},{"id":"u10-9","en":"Gorilla","tr":"Goril","v":"🦍"},{"id":"u10-10","en":"Goat","tr":"Keçi","v":"🐐"},{"id":"u10-11","en":"Hippo","tr":"Hipopotam","v":"🦛"},{"id":"u10-12","en":"Kangaroo","tr":"Kanguru","v":"🦘"},{"id":"u10-13","en":"Horse","tr":"At","v":"🐴"},{"id":"u10-14","en":"Koala","tr":"Koala","v":"🐨"},{"id":"u10-15","en":"Monkey","tr":"Maymun","v":"🐒"},{"id":"u10-16","en":"Sheep","tr":"Koyun","v":"🐑"},{"id":"u10-17","en":"Rabbit","tr":"Tavşan","v":"🐰"},{"id":"u10-18","en":"Lion","tr":"Aslan","v":"🦁"},{"id":"u10-19","en":"Tiger","tr":"Kaplan","v":"🐯"},{"id":"u10-20","en":"Snake","tr":"Yılan","v":"🐍"},{"id":"u10-21","en":"Zebra","tr":"Zebra","v":"🦓"},{"id":"u10-22","en":"Fly","tr":"Uçmak","v":"svg:fly"},{"id":"u10-23","en":"Jump","tr":"Zıplamak","v":"svg:jump"},{"id":"u10-24","en":"Run","tr":"Koşmak","v":"🏃"},{"id":"u10-25","en":"Walk","tr":"Yürümek","v":"🚶"},{"id":"u10-26","en":"Climb","tr":"Tırmanmak","v":"svg:climb"}]}]};
  const FC_SVGS = {"garage":"<rect x=\"10\" y=\"46\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"6,48 60,14 114,48\" fill=\"#dc2626\" stroke=\"#7f1d1d\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"26\" y=\"60\" width=\"68\" height=\"48\" rx=\"4\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"3\"/><line x1=\"26\" y1=\"72\" x2=\"94\" y2=\"72\" stroke=\"#64748b\" stroke-width=\"3\"/><line x1=\"26\" y1=\"84\" x2=\"94\" y2=\"84\" stroke=\"#64748b\" stroke-width=\"3\"/><line x1=\"26\" y1=\"96\" x2=\"94\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"40\" y=\"88\" width=\"40\" height=\"20\" rx=\"6\" fill=\"#2563eb\" opacity=\".2\"/><circle cx=\"50\" cy=\"100\" r=\"3\" fill=\"#334155\"/><circle cx=\"70\" cy=\"100\" r=\"3\" fill=\"#334155\"/>","italy":"<rect x=\"14\" y=\"24\" width=\"92\" height=\"72\" rx=\"10\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"3\"/><path d=\"M24,25 H45 V95 H24 Q15,95 15,86 V34 Q15,25 24,25Z\" fill=\"#009246\"/><path d=\"M75,25 H96 Q105,25 105,34 V86 Q105,95 96,95 H75 Z\" fill=\"#ce2b37\"/><rect x=\"45\" y=\"25\" width=\"30\" height=\"70\" fill=\"#fff\"/><rect x=\"14\" y=\"24\" width=\"92\" height=\"72\" rx=\"10\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\"/>","negative":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"6\"/><rect x=\"28\" y=\"50\" width=\"64\" height=\"20\" rx=\"10\" fill=\"#dc2626\"/>","oval":"<ellipse cx=\"60\" cy=\"60\" rx=\"48\" ry=\"30\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"5\"/><ellipse cx=\"44\" cy=\"48\" rx=\"14\" ry=\"6\" fill=\"#fff\" opacity=\".55\" transform=\"rotate(-18 44 48)\"/>","quiz":"<rect x=\"20\" y=\"12\" width=\"80\" height=\"96\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"4\"/><rect x=\"38\" y=\"6\" width=\"44\" height=\"16\" rx=\"6\" fill=\"#d97706\"/><text x=\"60\" y=\"66\" font-size=\"42\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#b45309\">?</text><line x1=\"34\" y1=\"80\" x2=\"86\" y2=\"80\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"34\" y1=\"93\" x2=\"72\" y2=\"93\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/>","vet":"<circle cx=\"60\" cy=\"60\" r=\"48\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"4\"/><rect x=\"51\" y=\"24\" width=\"18\" height=\"44\" rx=\"5\" fill=\"#dc2626\"/><rect x=\"38\" y=\"37\" width=\"44\" height=\"18\" rx=\"5\" fill=\"#dc2626\"/><circle cx=\"44\" cy=\"84\" r=\"6\" fill=\"#92400e\"/><circle cx=\"60\" cy=\"78\" r=\"6\" fill=\"#92400e\"/><circle cx=\"76\" cy=\"84\" r=\"6\" fill=\"#92400e\"/><ellipse cx=\"60\" cy=\"94\" rx=\"12\" ry=\"8\" fill=\"#92400e\"/>","xylophone":"<line x1=\"16\" y1=\"88\" x2=\"104\" y2=\"88\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"16\" y1=\"36\" x2=\"104\" y2=\"50\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"22\" width=\"12\" height=\"76\" rx=\"5\" fill=\"#ef4444\" stroke=\"#7f1d1d\" stroke-width=\"2\"/><rect x=\"32\" y=\"28\" width=\"12\" height=\"68\" rx=\"5\" fill=\"#f97316\" stroke=\"#7c2d12\" stroke-width=\"2\"/><rect x=\"48\" y=\"34\" width=\"12\" height=\"60\" rx=\"5\" fill=\"#facc15\" stroke=\"#854d0e\" stroke-width=\"2\"/><rect x=\"64\" y=\"40\" width=\"12\" height=\"54\" rx=\"5\" fill=\"#22c55e\" stroke=\"#14532d\" stroke-width=\"2\"/><rect x=\"80\" y=\"46\" width=\"12\" height=\"46\" rx=\"5\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"96\" y=\"52\" width=\"12\" height=\"40\" rx=\"5\" fill=\"#8b5cf6\" stroke=\"#4c1d95\" stroke-width=\"2\"/><line x1=\"30\" y1=\"108\" x2=\"74\" y2=\"70\" stroke=\"#78350f\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"68\" r=\"6\" fill=\"#fbbf24\" stroke=\"#78350f\" stroke-width=\"2\"/>","yoghurt":"<polygon points=\"28,44 92,44 82,102 38,102\" fill=\"#f8fafc\" stroke=\"#0284c7\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"22\" y=\"34\" width=\"76\" height=\"12\" rx=\"6\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M40,34 Q60,12 80,34Z\" fill=\"#fff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><rect x=\"36\" y=\"60\" width=\"48\" height=\"22\" rx=\"6\" fill=\"#bae6fd\"/><line x1=\"68\" y1=\"20\" x2=\"96\" y2=\"6\" stroke=\"#94a3b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"24\" rx=\"9\" ry=\"5\" fill=\"#cbd5e1\"/>","fine":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"4\"/><circle cx=\"44\" cy=\"50\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"76\" cy=\"50\" r=\"6\" fill=\"#1e293b\"/><path d=\"M38,68 Q60,90 82,68\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"66\" r=\"6\" fill=\"#fb7185\" opacity=\".5\"/><circle cx=\"88\" cy=\"66\" r=\"6\" fill=\"#fb7185\" opacity=\".5\"/>","goodbye":"<rect x=\"18\" y=\"20\" width=\"52\" height=\"82\" rx=\"4\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"3\"/><circle cx=\"60\" cy=\"62\" r=\"4\" fill=\"#fde047\"/><text x=\"86\" y=\"62\" font-size=\"38\" text-anchor=\"middle\">👋</text><path d=\"M72,32 Q92,16 108,28\" fill=\"none\" stroke=\"#0a7d8c\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"5\"/>","howareyou":"<path d=\"M16,22 h88 a10,10 0 0 1 10,10 v44 a10,10 0 0 1 -10,10 h-48 l-20,18 v-18 h-20 a10,10 0 0 1 -10,-10 v-44 a10,10 0 0 1 10,-10 z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"4\"/><circle cx=\"46\" cy=\"48\" r=\"5\" fill=\"#0369a1\"/><circle cx=\"74\" cy=\"48\" r=\"5\" fill=\"#0369a1\"/><path d=\"M44,64 Q60,76 76,64\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"95\" y=\"42\" font-size=\"28\" font-weight=\"900\" fill=\"#ea580c\">?</text>","andyou":"<path d=\"M12,24 h64 a8,8 0 0 1 8,8 v32 a8,8 0 0 1 -8,8 h-34 l-14,14 v-14 h-16 a8,8 0 0 1 -8,-8 v-32 a8,8 0 0 1 8,-8 z\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><path d=\"M44,50 h64 a8,8 0 0 1 8,8 v26 a8,8 0 0 1 -8,8 h-12 v12 l-14,-12 h-38 a8,8 0 0 1 -8,-8 v-26 a8,8 0 0 1 8,-8 z\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"3.5\"/><text x=\"46\" y=\"48\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#15803d\">😊</text><text x=\"76\" y=\"80\" font-size=\"28\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#b45309\">?</text>","whatname":"<rect x=\"14\" y=\"28\" width=\"92\" height=\"64\" rx=\"12\" fill=\"#fff\" stroke=\"#7c3aed\" stroke-width=\"4\"/><rect x=\"14\" y=\"28\" width=\"92\" height=\"22\" rx=\"10\" fill=\"#7c3aed\"/><circle cx=\"38\" cy=\"70\" r=\"10\" fill=\"#ddd6fe\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><text x=\"74\" y=\"80\" font-size=\"34\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#7c3aed\">?</text>","myname":"<rect x=\"14\" y=\"26\" width=\"92\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"4\"/><rect x=\"14\" y=\"26\" width=\"92\" height=\"24\" rx=\"10\" fill=\"#ea580c\"/><text x=\"60\" y=\"43\" font-size=\"11\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">NAME TAG</text><line x1=\"28\" y1=\"74\" x2=\"92\" y2=\"74\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"6,4\"/><circle cx=\"36\" cy=\"64\" r=\"6\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2\"/>","iam":"<circle cx=\"60\" cy=\"42\" r=\"20\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"3.5\"/><circle cx=\"53\" cy=\"39\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"67\" cy=\"39\" r=\"3\" fill=\"#1e293b\"/><path d=\"M52,48 Q60,54 68,48\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M30,104 Q32,68 60,68 Q88,68 90,104 Z\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><path d=\"M60,72 L76,82\" stroke=\"#1e293b\" stroke-width=\"0\"/><rect x=\"44\" y=\"80\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#fff\"/>","desk":"<rect x=\"16\" y=\"40\" width=\"88\" height=\"14\" rx=\"4\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"3\"/><rect x=\"24\" y=\"54\" width=\"72\" height=\"16\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"3\"/><rect x=\"24\" y=\"70\" width=\"10\" height=\"36\" rx=\"2\" fill=\"#475569\"/><rect x=\"86\" y=\"70\" width=\"10\" height=\"36\" rx=\"2\" fill=\"#475569\"/><rect x=\"34\" y=\"26\" width=\"34\" height=\"14\" rx=\"3\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"76\" y1=\"30\" x2=\"90\" y2=\"38\" stroke=\"#facc15\" stroke-width=\"4\" stroke-linecap=\"round\"/>","glue":"<polygon points=\"48,14 72,14 64,34 56,34\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><rect x=\"38\" y=\"34\" width=\"44\" height=\"14\" rx=\"4\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><rect x=\"34\" y=\"48\" width=\"52\" height=\"58\" rx=\"10\" fill=\"#fef9c3\" stroke=\"#0284c7\" stroke-width=\"3.5\"/><rect x=\"42\" y=\"62\" width=\"36\" height=\"28\" rx=\"5\" fill=\"#38bdf8\"/><circle cx=\"60\" cy=\"76\" r=\"7\" fill=\"#fff\"/>","rubber":"<g transform=\"rotate(-18 60 60)\"><rect x=\"18\" y=\"38\" width=\"54\" height=\"44\" rx=\"8\" fill=\"#fb7185\" stroke=\"#9f1239\" stroke-width=\"3.5\"/><rect x=\"66\" y=\"38\" width=\"36\" height=\"44\" rx=\"6\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"3.5\"/><rect x=\"18\" y=\"38\" width=\"10\" height=\"44\" rx=\"4\" fill=\"#fda4af\"/></g>","window":"<rect x=\"18\" y=\"18\" width=\"84\" height=\"84\" rx=\"8\" fill=\"#7dd3fc\" stroke=\"#92400e\" stroke-width=\"6\"/><line x1=\"60\" y1=\"18\" x2=\"60\" y2=\"102\" stroke=\"#92400e\" stroke-width=\"5\"/><line x1=\"18\" y1=\"60\" x2=\"102\" y2=\"60\" stroke=\"#92400e\" stroke-width=\"5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"#fde047\"/><rect x=\"12\" y=\"98\" width=\"96\" height=\"10\" rx=\"4\" fill=\"#b45309\"/>","pencilcase":"<rect x=\"12\" y=\"40\" width=\"96\" height=\"46\" rx=\"18\" fill=\"#ec4899\" stroke=\"#831843\" stroke-width=\"3.5\"/><line x1=\"16\" y1=\"54\" x2=\"104\" y2=\"54\" stroke=\"#fdf2f8\" stroke-width=\"3\" stroke-dasharray=\"5,4\"/><circle cx=\"88\" cy=\"54\" r=\"6\" fill=\"#fde047\" stroke=\"#854d0e\" stroke-width=\"2\"/><polygon points=\"26,40 36,22 46,40\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"2\"/><rect x=\"74\" y=\"20\" width=\"12\" height=\"20\" rx=\"2\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"2\"/>","table":"<rect x=\"12\" y=\"42\" width=\"96\" height=\"16\" rx=\"6\" fill=\"#c28e5c\" stroke=\"#78350f\" stroke-width=\"3.5\"/><rect x=\"22\" y=\"58\" width=\"12\" height=\"46\" rx=\"3\" fill=\"#92400e\"/><rect x=\"86\" y=\"58\" width=\"12\" height=\"46\" rx=\"3\" fill=\"#92400e\"/><rect x=\"40\" y=\"58\" width=\"8\" height=\"32\" rx=\"2\" fill=\"#78350f\" opacity=\".6\"/><rect x=\"72\" y=\"58\" width=\"8\" height=\"32\" rx=\"2\" fill=\"#78350f\" opacity=\".6\"/>","sharpener":"<rect x=\"26\" y=\"26\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#ef4444\" stroke=\"#7f1d1d\" stroke-width=\"3.5\"/><circle cx=\"54\" cy=\"60\" r=\"18\" fill=\"#1f2937\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><circle cx=\"54\" cy=\"60\" r=\"9\" fill=\"#94a3b8\"/><rect x=\"78\" y=\"38\" width=\"8\" height=\"44\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"82\" cy=\"60\" r=\"3\" fill=\"#475569\"/>","stick":"<rect x=\"18\" y=\"26\" width=\"54\" height=\"68\" rx=\"6\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"50\" y=\"40\" width=\"50\" height=\"50\" rx=\"8\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"3\" transform=\"rotate(8 75 65)\"/><rect x=\"38\" y=\"20\" width=\"42\" height=\"14\" rx=\"4\" fill=\"#38bdf8\" opacity=\".8\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"75\" y=\"74\" font-size=\"24\" text-anchor=\"middle\">⭐</text>","close":"<rect x=\"26\" y=\"18\" width=\"68\" height=\"84\" rx=\"8\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"4\"/><rect x=\"36\" y=\"28\" width=\"48\" height=\"64\" rx=\"4\" fill=\"#b45309\"/><circle cx=\"74\" cy=\"60\" r=\"5\" fill=\"#fde047\"/><path d=\"M12,60 L34,60 M26,50 L36,60 L26,70\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M108,60 L86,60 M94,50 L84,60 L94,70\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","open":"<polygon points=\"22,22 60,12 60,108 22,96\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"60,12 98,22 98,96 60,108\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M40,56 L16,56 M24,46 L14,56 L24,66\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M80,56 L104,56 M96,46 L106,56 L96,66\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","opendoor":"<rect x=\"24\" y=\"14\" width=\"62\" height=\"92\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#78350f\" stroke-width=\"4\"/><polygon points=\"24,14 68,26 68,94 24,106\" fill=\"#b45309\" stroke=\"#451a03\" stroke-width=\"3\"/><circle cx=\"58\" cy=\"60\" r=\"4\" fill=\"#fde047\"/><path d=\"M106,60 L78,60 M88,48 L76,60 L88,72\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","sitdown":"<rect x=\"24\" y=\"40\" width=\"10\" height=\"62\" rx=\"3\" fill=\"#475569\"/><rect x=\"24\" y=\"72\" width=\"44\" height=\"10\" rx=\"3\" fill=\"#475569\"/><rect x=\"58\" y=\"76\" width=\"10\" height=\"26\" rx=\"3\" fill=\"#475569\"/><circle cx=\"52\" cy=\"30\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M46,44 L46,72 L78,72 L86,100\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M98,24 L98,64 M86,52 L98,66 L110,52\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","standup":"<circle cx=\"46\" cy=\"24\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M46,38 L46,72 M46,48 L28,60 M46,48 L64,60 M46,72 L34,102 M46,72 L58,102\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M92,90 L92,38 M80,50 L92,36 L104,50\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","draw":"<rect x=\"16\" y=\"20\" width=\"88\" height=\"80\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><path d=\"M26,78 Q46,36 66,76 T96,52\" fill=\"none\" stroke=\"#ec4899\" stroke-width=\"6\" stroke-linecap=\"round\"/><g transform=\"rotate(35 76 44)\"><rect x=\"68\" y=\"14\" width=\"14\" height=\"44\" rx=\"2\" fill=\"#facc15\" stroke=\"#854d0e\" stroke-width=\"2\"/><polygon points=\"68,58 82,58 75,72\" fill=\"#fed7aa\" stroke=\"#78350f\" stroke-width=\"2\"/></g>","please":"<circle cx=\"60\" cy=\"48\" r=\"30\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"4\"/><circle cx=\"50\" cy=\"42\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"42\" r=\"4\" fill=\"#1e293b\"/><path d=\"M50,58 Q60,64 70,58\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><text x=\"60\" y=\"106\" font-size=\"38\" text-anchor=\"middle\">🙏</text>","welcome":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"4\"/><text x=\"60\" y=\"54\" font-size=\"36\" text-anchor=\"middle\">😊</text><path d=\"M36,84 Q60,96 84,84\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"60\" y=\"96\" font-size=\"20\" text-anchor=\"middle\">💚</text>","turnright":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"4\"/><path d=\"M38,88 L38,54 Q38,38 56,38 L82,38 M68,24 L84,38 L68,52\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","turnleft":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"4\"/><path d=\"M82,88 L82,54 Q82,38 64,38 L38,38 M52,24 L36,38 L52,52\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","howmany":"<circle cx=\"32\" cy=\"36\" r=\"16\" fill=\"#f87171\" stroke=\"#991b1b\" stroke-width=\"3\"/><circle cx=\"68\" cy=\"36\" r=\"16\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"76\" r=\"16\" fill=\"#4ade80\" stroke=\"#166534\" stroke-width=\"3\"/><circle cx=\"68\" cy=\"76\" r=\"16\" fill=\"#facc15\" stroke=\"#854d0e\" stroke-width=\"3\"/><text x=\"98\" y=\"68\" font-size=\"48\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#7c3aed\">?</text>","yearsold":"<rect x=\"18\" y=\"54\" width=\"84\" height=\"44\" rx=\"10\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"3.5\"/><rect x=\"18\" y=\"54\" width=\"84\" height=\"16\" rx=\"8\" fill=\"#f472b6\"/><rect x=\"44\" y=\"32\" width=\"8\" height=\"22\" fill=\"#38bdf8\"/><rect x=\"68\" y=\"32\" width=\"8\" height=\"22\" fill=\"#facc15\"/><ellipse cx=\"48\" cy=\"24\" rx=\"5\" ry=\"8\" fill=\"#fb923c\"/><ellipse cx=\"72\" cy=\"24\" rx=\"5\" ry=\"8\" fill=\"#fb923c\"/><text x=\"60\" y=\"90\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#831843\">7?</text>","who":"<circle cx=\"52\" cy=\"40\" r=\"20\" fill=\"#94a3b8\"/><path d=\"M20,100 Q22,68 52,68 Q82,68 84,100 Z\" fill=\"#64748b\"/><text x=\"94\" y=\"58\" font-size=\"48\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#db2777\">?</text>","whatcolour":"<circle cx=\"42\" cy=\"42\" r=\"20\" fill=\"#ef4444\"/><circle cx=\"78\" cy=\"42\" r=\"20\" fill=\"#3b82f6\"/><circle cx=\"42\" cy=\"78\" r=\"20\" fill=\"#facc15\"/><circle cx=\"78\" cy=\"78\" r=\"20\" fill=\"#22c55e\"/><circle cx=\"60\" cy=\"60\" r=\"22\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"3.5\"/><text x=\"60\" y=\"70\" font-size=\"32\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#334155\">?</text>","seesaw":"<polygon points=\"60,64 46,96 74,96\" fill=\"#0f766e\" stroke=\"#134e4a\" stroke-width=\"3\"/><g transform=\"rotate(-14 60 66)\"><rect x=\"10\" y=\"58\" width=\"100\" height=\"12\" rx=\"6\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"3\"/><rect x=\"20\" y=\"42\" width=\"10\" height=\"18\" rx=\"3\" fill=\"#ef4444\"/><rect x=\"90\" y=\"42\" width=\"10\" height=\"18\" rx=\"3\" fill=\"#3b82f6\"/><circle cx=\"25\" cy=\"30\" r=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"95\" cy=\"30\" r=\"10\" fill=\"#fed7aa\" stroke=\"#9a3412\" stroke-width=\"2\"/></g>","rope":"<path d=\"M22,30 Q60,96 98,30\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M22,30 Q60,96 98,30\" fill=\"none\" stroke=\"#fde68a\" stroke-width=\"3\" stroke-dasharray=\"6,6\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"16\" width=\"14\" height=\"24\" rx=\"5\" fill=\"#dc2626\" stroke=\"#7f1d1d\" stroke-width=\"2\"/><rect x=\"94\" y=\"16\" width=\"14\" height=\"24\" rx=\"5\" fill=\"#dc2626\" stroke=\"#7f1d1d\" stroke-width=\"2\"/>","hopscotch":"<rect x=\"44\" y=\"12\" width=\"32\" height=\"22\" rx=\"3\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"3\"/><rect x=\"26\" y=\"34\" width=\"34\" height=\"22\" rx=\"3\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"3\"/><rect x=\"60\" y=\"34\" width=\"34\" height=\"22\" rx=\"3\" fill=\"#facc15\" stroke=\"#fff\" stroke-width=\"3\"/><rect x=\"44\" y=\"56\" width=\"32\" height=\"22\" rx=\"3\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"3\"/><rect x=\"26\" y=\"78\" width=\"34\" height=\"24\" rx=\"3\" fill=\"#fb923c\" stroke=\"#fff\" stroke-width=\"3\"/><rect x=\"60\" y=\"78\" width=\"34\" height=\"24\" rx=\"3\" fill=\"#a78bfa\" stroke=\"#fff\" stroke-width=\"3\"/><text x=\"60\" y=\"29\" font-size=\"14\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">4</text><text x=\"43\" y=\"51\" font-size=\"14\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">2</text><text x=\"77\" y=\"51\" font-size=\"14\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">3</text><text x=\"60\" y=\"73\" font-size=\"14\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">1</text>","slide":"<line x1=\"22\" y1=\"98\" x2=\"22\" y2=\"28\" stroke=\"#475569\" stroke-width=\"6\"/><line x1=\"22\" y1=\"42\" x2=\"40\" y2=\"42\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"22\" y1=\"60\" x2=\"40\" y2=\"60\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"22\" y1=\"78\" x2=\"40\" y2=\"78\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"40\" y1=\"98\" x2=\"40\" y2=\"28\" stroke=\"#475569\" stroke-width=\"6\"/><path d=\"M36,28 Q62,36 96,92 L106,92\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M36,28 Q62,36 96,92\" fill=\"none\" stroke=\"#fde047\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"12\" y1=\"100\" x2=\"108\" y2=\"100\" stroke=\"#16a34a\" stroke-width=\"6\" stroke-linecap=\"round\"/>","lets":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#fef08a\" stroke=\"#eab308\" stroke-width=\"4\"/><path d=\"M38,60 L78,60 M64,42 L84,60 L64,78\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"24\" y=\"34\" font-size=\"22\">✨</text>","play":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"4\"/><text x=\"42\" y=\"58\" font-size=\"34\" text-anchor=\"middle\">⚽</text><text x=\"78\" y=\"82\" font-size=\"30\" text-anchor=\"middle\">🎈</text><text x=\"80\" y=\"42\" font-size=\"22\" text-anchor=\"middle\">⭐</text>","skating":"<path d=\"M34,26 L62,26 L66,64 Q88,66 94,78 L94,86 L34,86 Z\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"86\" x2=\"94\" y2=\"86\" stroke=\"#1e293b\" stroke-width=\"4\"/><circle cx=\"44\" cy=\"95\" r=\"8\" fill=\"#facc15\" stroke=\"#854d0e\" stroke-width=\"3\"/><circle cx=\"66\" cy=\"95\" r=\"8\" fill=\"#facc15\" stroke=\"#854d0e\" stroke-width=\"3\"/><circle cx=\"88\" cy=\"95\" r=\"8\" fill=\"#facc15\" stroke=\"#854d0e\" stroke-width=\"3\"/>","kick":"<circle cx=\"44\" cy=\"24\" r=\"12\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M44,36 L44,68 M44,46 L26,56 M44,46 L62,56 M44,68 L30,96 M44,68 L74,78\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"92\" y=\"80\" font-size=\"30\" text-anchor=\"middle\">⚽</text><path d=\"M74,64 L84,58 M76,92 L88,92\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/>","swing":"<line x1=\"16\" y1=\"18\" x2=\"104\" y2=\"18\" stroke=\"#475569\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"16\" y1=\"18\" x2=\"12\" y2=\"104\" stroke=\"#475569\" stroke-width=\"6\"/><line x1=\"104\" y1=\"18\" x2=\"108\" y2=\"104\" stroke=\"#475569\" stroke-width=\"6\"/><line x1=\"44\" y1=\"20\" x2=\"36\" y2=\"74\" stroke=\"#92400e\" stroke-width=\"4\"/><line x1=\"76\" y1=\"20\" x2=\"84\" y2=\"74\" stroke=\"#92400e\" stroke-width=\"4\"/><rect x=\"30\" y=\"72\" width=\"60\" height=\"10\" rx=\"5\" fill=\"#ef4444\" stroke=\"#7f1d1d\" stroke-width=\"2.5\"/>","hop":"<circle cx=\"58\" cy=\"24\" r=\"12\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M58,36 L58,64 M58,46 L40,36 M58,46 L76,36 M58,64 L52,92 M58,64 L76,74 L68,84\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24,96 Q44,68 44,96\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-dasharray=\"5,4\"/>","hide":"<rect x=\"18\" y=\"24\" width=\"62\" height=\"80\" rx=\"8\" fill=\"#16a34a\" stroke=\"#14532d\" stroke-width=\"3.5\"/><circle cx=\"78\" cy=\"54\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><circle cx=\"82\" cy=\"50\" r=\"3\" fill=\"#1e293b\"/><rect x=\"18\" y=\"24\" width=\"54\" height=\"80\" rx=\"8\" fill=\"#22c55e\" stroke=\"#14532d\" stroke-width=\"3.5\"/><circle cx=\"36\" cy=\"48\" r=\"8\" fill=\"#4ade80\"/><circle cx=\"52\" cy=\"76\" r=\"10\" fill=\"#4ade80\"/>","match":"<rect x=\"12\" y=\"22\" width=\"32\" height=\"24\" rx=\"6\" fill=\"#3b82f6\"/><rect x=\"12\" y=\"74\" width=\"32\" height=\"24\" rx=\"6\" fill=\"#f59e0b\"/><rect x=\"76\" y=\"22\" width=\"32\" height=\"24\" rx=\"6\" fill=\"#f59e0b\"/><rect x=\"76\" y=\"74\" width=\"32\" height=\"24\" rx=\"6\" fill=\"#3b82f6\"/><line x1=\"44\" y1=\"34\" x2=\"76\" y2=\"86\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"44\" y1=\"86\" x2=\"76\" y2=\"34\" stroke=\"#db2777\" stroke-width=\"5\" stroke-linecap=\"round\"/>","skiprope":"<circle cx=\"60\" cy=\"24\" r=\"11\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.5\"/><path d=\"M60,35 L60,64 M60,44 L36,54 M60,44 L84,54 M60,64 L50,86 M60,64 L70,86\" fill=\"none\" stroke=\"#ec4899\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M34,54 Q60,118 86,54\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"4\" stroke-linecap=\"round\"/>","ride":"<circle cx=\"30\" cy=\"84\" r=\"18\" fill=\"none\" stroke=\"#334155\" stroke-width=\"5\"/><circle cx=\"90\" cy=\"84\" r=\"18\" fill=\"none\" stroke=\"#334155\" stroke-width=\"5\"/><path d=\"M30,84 L52,58 L82,58 L90,84 M52,58 L62,84 L30,84\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"5\" stroke-linejoin=\"round\"/><circle cx=\"54\" cy=\"26\" r=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.5\"/><path d=\"M54,36 L52,58 M54,42 L78,48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"7\" stroke-linecap=\"round\"/>","head":"<circle cx=\"60\" cy=\"58\" r=\"36\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"4\"/><path d=\"M26,48 Q60,8 94,48 Q74,34 60,38 Q44,34 26,48Z\" fill=\"#78350f\"/><circle cx=\"48\" cy=\"58\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"72\" cy=\"58\" r=\"4\" fill=\"#1e293b\"/><path d=\"M48,74 Q60,84 72,74\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"58\" r=\"46\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"4\" stroke-dasharray=\"6,5\"/>","teeth":"<path d=\"M14,50 Q60,16 106,50 Q60,104 14,50Z\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"4\"/><rect x=\"28\" y=\"42\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><rect x=\"44\" y=\"40\" width=\"16\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><rect x=\"60\" y=\"40\" width=\"16\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><rect x=\"76\" y=\"42\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>","feet":"<text x=\"38\" y=\"78\" font-size=\"52\" text-anchor=\"middle\">🦶</text><text x=\"82\" y=\"78\" font-size=\"52\" text-anchor=\"middle\" transform=\"translate(164,0) scale(-1,1)\">🦶</text>","knee":"<path d=\"M42,16 L54,58 L46,104\" fill=\"none\" stroke=\"#fdba74\" stroke-width=\"24\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"56\" cy=\"58\" r=\"17\" fill=\"#fb923c\" opacity=\".5\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-dasharray=\"5,4\"/><circle cx=\"56\" cy=\"58\" r=\"5\" fill=\"#dc2626\"/>","shoulder":"<circle cx=\"60\" cy=\"30\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M22,94 Q24,52 60,52 Q96,52 98,94 Z\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"3.5\"/><circle cx=\"28\" cy=\"64\" r=\"13\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\"/><circle cx=\"92\" cy=\"64\" r=\"13\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\"/>","toes":"<path d=\"M28,96 Q30,52 62,52 Q92,52 94,96 Z\" fill=\"#fed7aa\" stroke=\"#b45309\" stroke-width=\"3.5\"/><circle cx=\"32\" cy=\"40\" r=\"11\" fill=\"#fed7aa\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><circle cx=\"51\" cy=\"36\" r=\"8.5\" fill=\"#fed7aa\" stroke=\"#dc2626\" stroke-width=\"3\"/><circle cx=\"67\" cy=\"40\" r=\"7.5\" fill=\"#fed7aa\" stroke=\"#dc2626\" stroke-width=\"3\"/><circle cx=\"81\" cy=\"47\" r=\"6.5\" fill=\"#fed7aa\" stroke=\"#dc2626\" stroke-width=\"3\"/><circle cx=\"92\" cy=\"56\" r=\"5.5\" fill=\"#fed7aa\" stroke=\"#dc2626\" stroke-width=\"3\"/>","hair":"<circle cx=\"60\" cy=\"64\" r=\"32\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M24,62 Q22,16 60,16 Q98,16 96,62 Q92,40 76,36 Q60,28 42,38 Q28,44 24,62Z\" fill=\"#78350f\" stroke=\"#451a03\" stroke-width=\"3\"/><path d=\"M22,52 Q16,74 28,90\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M98,52 Q104,74 92,90\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"10\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"64\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"64\" r=\"3.5\" fill=\"#1e293b\"/><path d=\"M50,78 Q60,86 70,78\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linecap=\"round\"/>","touch":"<circle cx=\"60\" cy=\"38\" r=\"22\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"3.5\"/><circle cx=\"60\" cy=\"38\" r=\"30\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-dasharray=\"4,4\"/><text x=\"60\" y=\"96\" font-size=\"44\" text-anchor=\"middle\">👆</text>","show":"<rect x=\"14\" y=\"20\" width=\"60\" height=\"52\" rx=\"8\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"3.5\"/><text x=\"44\" y=\"56\" font-size=\"28\" text-anchor=\"middle\">⭐</text><text x=\"86\" y=\"84\" font-size=\"40\" text-anchor=\"middle\">👈</text>","grass":"<rect x=\"0\" y=\"78\" width=\"120\" height=\"42\" rx=\"8\" fill=\"#22c55e\"/><path d=\"M10,84 L16,38 L24,84 M28,84 L38,24 L46,84 M48,84 L58,42 L68,84 M66,84 L78,22 L88,84 M86,84 L96,38 L106,84 M100,84 L110,48 L114,84\" fill=\"#16a34a\" stroke=\"#15803d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","where":"<circle cx=\"52\" cy=\"58\" r=\"36\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"4\"/><text x=\"52\" y=\"72\" font-size=\"48\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#b45309\">?</text><circle cx=\"92\" cy=\"84\" r=\"14\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\"/><line x1=\"102\" y1=\"94\" x2=\"112\" y2=\"104\" stroke=\"#0284c7\" stroke-width=\"6\" stroke-linecap=\"round\"/>","prep_in":"<rect x=\"26\" y=\"48\" width=\"68\" height=\"56\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"60\" r=\"18\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"3\"/><rect x=\"26\" y=\"64\" width=\"68\" height=\"40\" rx=\"4\" fill=\"#3b82f6\" opacity=\".88\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><path d=\"M26,48 L16,34 L82,34 L94,48\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"60\" y=\"92\" font-size=\"18\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">IN</text>","prep_on":"<circle cx=\"60\" cy=\"34\" r=\"18\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"3.5\"/><rect x=\"26\" y=\"54\" width=\"68\" height=\"50\" rx=\"6\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><text x=\"60\" y=\"86\" font-size=\"18\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">ON</text>","prep_under":"<rect x=\"18\" y=\"24\" width=\"84\" height=\"16\" rx=\"5\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"3.5\"/><rect x=\"24\" y=\"40\" width=\"10\" height=\"60\" rx=\"2\" fill=\"#92400e\"/><rect x=\"86\" y=\"40\" width=\"10\" height=\"60\" rx=\"2\" fill=\"#92400e\"/><circle cx=\"60\" cy=\"80\" r=\"19\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"3.5\"/><line x1=\"10\" y1=\"102\" x2=\"110\" y2=\"102\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"/>","prep_front":"<rect x=\"38\" y=\"26\" width=\"64\" height=\"56\" rx=\"6\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><circle cx=\"48\" cy=\"76\" r=\"22\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"4\"/><line x1=\"10\" y1=\"100\" x2=\"110\" y2=\"100\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/>","prep_between":"<rect x=\"6\" y=\"36\" width=\"32\" height=\"54\" rx=\"5\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><rect x=\"82\" y=\"36\" width=\"32\" height=\"54\" rx=\"5\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><circle cx=\"60\" cy=\"68\" r=\"19\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"3.5\"/><line x1=\"6\" y1=\"92\" x2=\"114\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/>","fruitbasket":"<text x=\"38\" y=\"54\" font-size=\"38\" text-anchor=\"middle\">🍎</text><text x=\"82\" y=\"54\" font-size=\"38\" text-anchor=\"middle\">🍌</text><text x=\"60\" y=\"72\" font-size=\"34\" text-anchor=\"middle\">🍓</text><path d=\"M16,66 L104,66 L92,102 L28,102 Z\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"84\" x2=\"98\" y2=\"84\" stroke=\"#78350f\" stroke-width=\"2.5\"/>","grapefruit":"<circle cx=\"60\" cy=\"60\" r=\"46\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"60\" r=\"38\" fill=\"#fef3c7\"/><circle cx=\"60\" cy=\"60\" r=\"32\" fill=\"#fb7185\"/><line x1=\"60\" y1=\"26\" x2=\"60\" y2=\"94\" stroke=\"#fef3c7\" stroke-width=\"3.5\"/><line x1=\"26\" y1=\"60\" x2=\"94\" y2=\"60\" stroke=\"#fef3c7\" stroke-width=\"3.5\"/><line x1=\"36\" y1=\"36\" x2=\"84\" y2=\"84\" stroke=\"#fef3c7\" stroke-width=\"3.5\"/><line x1=\"84\" y1=\"36\" x2=\"36\" y2=\"84\" stroke=\"#fef3c7\" stroke-width=\"3.5\"/>","plum":"<path d=\"M60,26 Q66,14 76,12\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"76\" cy=\"22\" rx=\"14\" ry=\"7\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 76 22)\"/><circle cx=\"60\" cy=\"66\" r=\"36\" fill=\"#7e22ce\" stroke=\"#4c1d95\" stroke-width=\"4\"/><ellipse cx=\"46\" cy=\"52\" rx=\"10\" ry=\"16\" fill=\"#c084fc\" opacity=\".45\" transform=\"rotate(20 46 52)\"/>","apricot":"<path d=\"M60,24 Q64,12 74,12\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"74\" cy=\"20\" rx=\"12\" ry=\"6\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-18 74 20)\"/><circle cx=\"60\" cy=\"64\" r=\"36\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"4\"/><path d=\"M60,28 Q48,64 60,100\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3.5\" opacity=\".7\"/><circle cx=\"72\" cy=\"54\" r=\"10\" fill=\"#fde047\" opacity=\".45\"/>","smell":"<text x=\"44\" y=\"74\" font-size=\"48\" text-anchor=\"middle\">👃</text><text x=\"86\" y=\"48\" font-size=\"36\" text-anchor=\"middle\">🌸</text><path d=\"M66,68 Q76,58 70,48 M76,74 Q88,64 82,52\" fill=\"none\" stroke=\"#ec4899\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>","donkey":"<ellipse cx=\"40\" cy=\"28\" rx=\"9\" ry=\"22\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(-16 40 28)\"/><ellipse cx=\"80\" cy=\"28\" rx=\"9\" ry=\"22\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(16 80 28)\"/><ellipse cx=\"40\" cy=\"28\" rx=\"4\" ry=\"14\" fill=\"#cbd5e1\" transform=\"rotate(-16 40 28)\"/><ellipse cx=\"80\" cy=\"28\" rx=\"4\" ry=\"14\" fill=\"#cbd5e1\" transform=\"rotate(16 80 28)\"/><circle cx=\"60\" cy=\"64\" r=\"32\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"3.5\"/><ellipse cx=\"60\" cy=\"80\" rx=\"20\" ry=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"48\" cy=\"58\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"72\" cy=\"58\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"52\" cy=\"80\" r=\"3\" fill=\"#475569\"/><circle cx=\"68\" cy=\"80\" r=\"3\" fill=\"#475569\"/>","fly":"<text x=\"64\" y=\"56\" font-size=\"48\" text-anchor=\"middle\">🦅</text><path d=\"M18,74 Q42,60 56,74 M22,90 Q52,78 78,86\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-dasharray=\"5,4\" stroke-linecap=\"round\"/>","jump":"<text x=\"60\" y=\"54\" font-size=\"46\" text-anchor=\"middle\">🐸</text><path d=\"M22,96 Q60,52 98,96\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-dasharray=\"6,5\" stroke-linecap=\"round\"/><path d=\"M88,82 L100,96 L84,96\" fill=\"#16a34a\"/>","climb":"<rect x=\"64\" y=\"10\" width=\"24\" height=\"100\" rx=\"6\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"3\"/><circle cx=\"76\" cy=\"22\" r=\"24\" fill=\"#22c55e\" opacity=\".8\"/><text x=\"46\" y=\"72\" font-size=\"40\" text-anchor=\"middle\">🐒</text><path d=\"M26,90 L26,48 M16,58 L26,46 L36,58\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"};

  const PRAISE = [
    'Harika! Çok iyi gidiyorsun!',
    'Mükemmel! Bir yıldız daha kazandın!',
    'Süpersin! Böyle devam et!',
    'Aferin! Çok doğru!',
    'Tebrikler! Harika bir cevap!'
  ];
  const ENCOURAGE = [
    'Olsun, çok yaklaştın! Tekrar dene!',
    'Harika bir deneme! Şimdi doğrusuna bakalım.',
    'Merak etme, tekrar ederek öğreneceğiz!',
    'Pes etme! Bir daha dinleyip deneyelim.'
  ];
  const UNIT_CHEER = [
    'Bravo! Bu üniteyi tamamladın!',
    'Mükemmel! Bir yıldız daha kazandın!',
    'Harika! Çok iyi gidiyorsun!'
  ];

  const MODE_META = [
    { id: 'learn',  title: 'Öğrenme Modu',      sub: 'Kartları çevir, dinle ve öğren',     icon: '📖', cls: 'fc-m1' },
    { id: 'match',  title: 'İng. – Tür. Eşleştir', sub: 'İngilizce ve Türkçeyi eşleştir',  icon: '🔗', cls: 'fc-m2' },
    { id: 'listen', title: 'Dinle ve Bul',       sub: 'Sesi dinle, doğru kartı seç',        icon: '🎧', cls: 'fc-m3' },
    { id: 'guess',  title: 'Bil Bakalım',        sub: 'Görsele bak, İngilizcesini bul',     icon: '🎯', cls: 'fc-m4' }
  ];

  let DATA = FC_EMBEDDED;
  let dataLoaded = false;
  let ttsTimer = null;
  let activeTtsBtn = null;
  let cachedVoices = [];
  let state = {
    view: 'hub',
    unitNum: null,
    mode: null,
    speed: 0.85,
    idx: 0,
    flipped: false,
    shuffled: false,
    deck: [],
    queue: [],
    qIdx: 0,
    roundOk: 0,
    roundNo: 0,
    roundPts: 0,
    locked: false,
    showHint: false,
    matchSelEn: null,
    matchSelTr: null,
    matchPairs: [],
    matchTrList: [],
    matchMatched: {},
    matchRound: 0,
    matchTotalRounds: 1,
    reviewScope: null
  };

  /* -------------------- CSS ENJEKSİYONU -------------------- */
  function injectCSS() {
    if (document.getElementById('fc-styles')) return;
    const st = document.createElement('style');
    st.id = 'fc-styles';
    st.textContent = `
.fc-entry-btn{background:linear-gradient(135deg,#ec4899,#f59e0b);color:#fff;border:3px solid #be185d;box-shadow:0 5px 0 #be185d;border-radius:22px;padding:14px 16px;width:100%;margin:12px 0 6px;display:flex;align-items:center;gap:12px;text-align:left;cursor:pointer}
.fc-entry-btn .fc-ei{font-size:40px;line-height:1;flex-shrink:0}
.fc-entry-btn .fc-et{flex:1}
.fc-entry-btn .fc-et b{display:block;font-size:21px;line-height:1.2}
.fc-entry-btn .fc-et small{display:block;font-size:14px;opacity:.95;margin-top:3px}
.fc-entry-btn:active{transform:translateY(2px);box-shadow:0 3px 0 #be185d}

.fc-wrap{text-align:center}
.fc-top{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin:10px 0}
.fc-top button,.fc-pill{min-height:44px;padding:6px 12px;font-size:15px;border-radius:14px}
.fc-ctrl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:8px 0}
.fc-accent-btn{min-height:42px;padding:4px 12px;font-size:14px;border-radius:999px;border:2px solid var(--main);background:var(--card);color:var(--ink);box-shadow:0 2px 0 var(--main)}
.fc-accent-btn.on{background:var(--sun);color:#173a5e;font-weight:700}

.fc-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}
.fc-kpi{background:var(--card);border-radius:16px;padding:8px 4px;border:2px solid rgba(10,125,140,.2)}
.fc-kpi b{display:block;font-size:20px;line-height:1.1}
.fc-kpi small{font-size:12px;opacity:.85}
@media(max-width:440px){.fc-kpis{grid-template-columns:repeat(2,1fr)}}

.fc-review-cta{background:linear-gradient(135deg,#f97316,#dc2626);color:#fff;border:3px solid #991b1b;box-shadow:0 4px 0 #991b1b;width:100%;margin:8px 0 12px;font-size:18px;border-radius:18px;min-height:54px}

.fc-ugrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
@media(max-width:460px){.fc-ugrid{grid-template-columns:1fr}}
.fc-ucard{background:var(--card);border-radius:22px;overflow:hidden;border:3px solid rgba(10,125,140,.25);box-shadow:0 4px 0 rgba(0,0,0,.1);text-align:center;display:flex;flex-direction:column}
.fc-uhead{padding:12px 10px 10px;color:#fff;position:relative}
.fc-unum{position:absolute;top:8px;left:10px;background:rgba(255,255,255,.28);border-radius:999px;padding:1px 9px;font-size:13px;font-weight:700}
.fc-ustar{position:absolute;top:8px;right:10px;font-size:13px;background:rgba(0,0,0,.22);border-radius:999px;padding:1px 8px}
.fc-uico{font-size:44px;line-height:1.1;margin:8px 0 4px}
.fc-uhead h3{margin:0;font-size:19px;line-height:1.2}
.fc-uhead small{display:block;font-size:13px;opacity:.92;margin-top:2px}
.fc-ubody{padding:10px 12px 12px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:8px}
.fc-umeta{display:flex;justify-content:space-between;font-size:13px;font-weight:700}
.fc-pbar{height:10px;border-radius:8px;background:rgba(128,128,128,.22);overflow:hidden}
.fc-pbar i{display:block;height:100%;border-radius:8px;transition:width .35s ease}
.fc-start-btn{width:100%;min-height:48px;font-size:17px;border-radius:14px;background:var(--main);color:#fff;border:none;box-shadow:0 3px 0 rgba(0,0,0,.22);font-weight:700}

.fc-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
@media(max-width:440px){.fc-mgrid{grid-template-columns:1fr}}
.fc-mcard{border-radius:20px;padding:16px 12px;color:#fff;border:3px solid rgba(0,0,0,.15);box-shadow:0 4px 0 rgba(0,0,0,.2);text-align:center;min-height:122px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px}
.fc-mcard .fc-mi{font-size:38px;line-height:1}
.fc-mcard b{font-size:18px}
.fc-mcard small{font-size:13px;opacity:.95}
.fc-m1{background:linear-gradient(135deg,#0ea5e9,#0369a1)}
.fc-m2{background:linear-gradient(135deg,#8b5cf6,#6d28d9)}
.fc-m3{background:linear-gradient(135deg,#f59e0b,#d97706)}
.fc-m4{background:linear-gradient(135deg,#10b981,#047857)}

.fc-wlist{text-align:left;max-height:300px;overflow:auto;padding:4px}
.fc-wrow{display:flex;align-items:center;gap:10px;padding:7px 8px;border-bottom:1px solid rgba(128,128,128,.2);font-size:15px}
.fc-wrow:last-child{border-bottom:none}
.fc-wrow .fc-wmini{width:40px;height:40px;flex-shrink:0;display:flex;align-items:center;justify-content:center}
.fc-wrow .fc-wtxt{flex:1;min-width:0}
.fc-wrow .fc-wtxt b{display:block;font-size:16px}
.fc-wrow .fc-wtxt small{opacity:.82}
.fc-wrow button{min-height:38px;padding:2px 10px;font-size:15px;border-radius:12px;box-shadow:0 2px 0 var(--main)}

/* 3D FLIP CARD */
.fc-stage{perspective:1100px;margin:10px auto 14px;max-width:440px}
.fc-flip{position:relative;width:100%;min-height:345px;transform-style:preserve-3d;transition:transform .52s cubic-bezier(.34,1.25,.64,1);cursor:pointer}
.fc-flip.is-flipped{transform:rotateY(180deg)}
@media(prefers-reduced-motion:reduce){.fc-flip{transition:none}}
.fc-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--card);border-radius:28px;border:5px solid var(--main);box-shadow:0 8px 0 rgba(10,125,140,.25);padding:18px 16px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px}
.fc-back{transform:rotateY(180deg);border-color:#f59e0b;box-shadow:0 8px 0 rgba(245,158,11,.28)}
.fc-lang-tag{font-size:12px;font-weight:700;letter-spacing:.6px;padding:3px 12px;border-radius:999px;background:rgba(10,125,140,.14);color:var(--ink)}
.fc-back .fc-lang-tag{background:rgba(245,158,11,.22)}
.fc-vis-big{width:148px;height:148px;border-radius:26px;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(14,165,233,.12));display:flex;align-items:center;justify-content:center;border:2px solid rgba(10,125,140,.15);padding:8px}
.fc-vis-big svg{width:100%;height:100%}
.fc-vis-big .fc-em{font-size:90px;line-height:1;user-select:none}
.fc-word-en{font-size:32px;font-weight:800;line-height:1.15;overflow-wrap:anywhere}
.fc-word-tr{font-size:32px;font-weight:800;line-height:1.15;color:#b45309;overflow-wrap:anywhere}
@media(prefers-color-scheme:dark){.fc-word-tr{color:#fcd34d}}
.fc-word-sub{font-size:17px;opacity:.8;font-weight:700}
.fc-tap-hint{font-size:13px;opacity:.68}

/* TTS BUTTONS & SPEAKING INDICATOR */
.fc-tts-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
.fc-say-btn{min-height:48px;padding:6px 16px;border-radius:999px;font-size:16px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border:3px solid var(--main);background:var(--main);color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.22)}
.fc-say-btn.tr{background:#ea580c;border-color:#9a3412}
.fc-say-btn.soft{background:var(--card);color:var(--ink)}
.fc-say-btn.fc-speaking{animation:fcPulse .8s infinite ease-in-out;outline:4px solid var(--sun)}
@keyframes fcPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.fc-tts-status{min-height:28px;font-size:14px;font-weight:700;color:var(--main);display:flex;align-items:center;justify-content:center;gap:6px;margin:4px 0}
.fc-tts-status.tr{color:#c2410c}
@media(prefers-color-scheme:dark){.fc-tts-status.tr{color:#fdba74}}
.fc-tts-status.warn{color:var(--no)}

.fc-navrow{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:10px 0}
.fc-navrow button{min-height:52px;font-size:16px;padding:6px 8px}
.fc-markrow{display:flex;gap:8px;justify-content:center;margin:8px 0;flex-wrap:wrap}
.fc-markrow button{min-height:46px;font-size:15px;padding:6px 14px}

/* MATCHING MODE */
.fc-match-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;text-align:center}
.fc-match-col{display:flex;flex-direction:column;gap:10px}
.fc-mitem{min-height:60px;padding:8px 8px;border-radius:16px;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;word-break:break-word;position:relative;border:3px solid var(--main);background:var(--card);color:var(--ink);box-shadow:0 3px 0 var(--main)}
.fc-mitem.tr{border-color:#d97706;box-shadow:0 3px 0 #d97706}
.fc-mitem.sel{background:var(--sun);color:#173a5e;border-color:#b45309;transform:scale(1.03)}
.fc-mitem.done{background:var(--ok);color:#fff;border-color:#166534;box-shadow:none;opacity:.85;cursor:default}
.fc-mitem .fc-mini-spk{font-size:18px;padding:2px 6px;border-radius:10px;background:rgba(10,125,140,.14);line-height:1.1;cursor:pointer;flex-shrink:0}
.fc-mitem.done .fc-mini-spk{background:rgba(255,255,255,.25)}

/* LISTEN & GUESS 2x2 */
.fc-qbox{background:var(--card);border-radius:24px;padding:16px;border:3px solid rgba(10,125,140,.25);margin:10px 0}
.fc-listen-hero{min-height:76px;width:100%;max-width:300px;margin:8px auto;font-size:22px;font-weight:800;border-radius:22px;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border:4px solid #9a3412;box-shadow:0 5px 0 #9a3412;display:flex;align-items:center;justify-content:center;gap:10px}
.fc-listen-hero.fc-speaking{animation:fcPulse .75s infinite;outline:5px solid #fde047}
.fc-opts4{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
.fc-opt{min-height:126px;padding:10px 8px;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:var(--card);color:var(--ink);border:3px solid var(--main);box-shadow:0 4px 0 var(--main);font-size:16px;font-weight:700;overflow-wrap:anywhere}
.fc-opt .fc-vis-sm{width:68px;height:68px;display:flex;align-items:center;justify-content:center}
.fc-opt .fc-vis-sm svg{width:100%;height:100%}
.fc-opt .fc-vis-sm .fc-em{font-size:48px;line-height:1}
.fc-opt-txt{min-height:74px;font-size:19px}
.fc-opt.ok{background:var(--ok);color:#fff;border-color:#14532d;box-shadow:0 4px 0 #14532d}
.fc-opt.no{background:var(--no);color:#fff;border-color:#7f1d1d;box-shadow:0 4px 0 #7f1d1d}
.fc-opt:disabled{opacity:.95}
.fc-opt.dim{opacity:.48}

.fc-fb{min-height:44px;border-radius:16px;padding:10px 14px;font-size:17px;font-weight:700;margin:8px 0}
.fc-fb.ok{background:#dcfce7;color:#14532d;border:2px solid #16a34a}
.fc-fb.no{background:#fee2e2;color:#7f1d1d;border:2px solid #dc2626}
@media(prefers-color-scheme:dark){.fc-fb.ok{background:#14532d;color:#dcfce7}.fc-fb.no{background:#7f1d1d;color:#fee2e2}}

/* VISUAL SMALL */
.fc-vis-xs{width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center}
.fc-vis-xs svg{width:100%;height:100%}
.fc-vis-xs .fc-em{font-size:28px;line-height:1}

/* CELEBRATION */
.fc-cele{background:var(--card);border-radius:28px;padding:24px 18px;border:5px solid var(--sun);box-shadow:0 8px 0 rgba(202,138,4,.35);margin:14px 0}
.fc-cele-ico{font-size:74px;line-height:1;animation:fcBounce 1s ease infinite alternate}
@keyframes fcBounce{from{transform:translateY(0) scale(1)}to{transform:translateY(-8px) scale(1.06)}}
.fc-cele h2{margin:10px 0 6px;font-size:26px}
.fc-badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:700;background:rgba(10,125,140,.14)}
`;
    document.head.appendChild(st);
  }

  /* -------------------- VERİ YÜKLEME -------------------- */
  async function loadExternalData() {
    if (dataLoaded) return DATA;
    dataLoaded = true;
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const res = await fetch('kelime_verisi.json', { cache: 'no-cache' });
        if (res.ok) {
          const json = await res.json();
          if (json && Array.isArray(json.units) && json.units.length >= 10) {
            DATA = json;
          }
        }
      } catch (e) {
        // Offline veya dosya yoksa gömülü veri kullanılır
      }
    }
    return DATA;
  }

  /* -------------------- KULLANICI İLERLEME -------------------- */
  function ensureFC(raw) {
    const fc = raw && typeof raw === 'object' ? raw : {};
    if (!fc.learned || typeof fc.learned !== 'object') fc.learned = {};
    if (!fc.wrong || typeof fc.wrong !== 'object') fc.wrong = {};
    if (!fc.stats || typeof fc.stats !== 'object') fc.stats = { ok: 0, no: 0, pts: 0 };
    fc.stats.ok = +fc.stats.ok || 0;
    fc.stats.no = +fc.stats.no || 0;
    fc.stats.pts = +fc.stats.pts || 0;
    if (!fc.units || typeof fc.units !== 'object') fc.units = {};
    if (fc.accent !== 'en-GB' && fc.accent !== 'en-US') fc.accent = 'en-US';
    return fc;
  }

  function getFC() {
    const u = U();
    u.fc = ensureFC(u.fc);
    return u.fc;
  }

  function getUnitFC(fc, num) {
    const k = 'u' + num;
    if (!fc.units[k] || typeof fc.units[k] !== 'object') {
      fc.units[k] = { modes: {}, ok: 0, no: 0 };
    }
    if (!fc.units[k].modes || typeof fc.units[k].modes !== 'object') {
      fc.units[k].modes = {};
    }
    fc.units[k].ok = +fc.units[k].ok || 0;
    fc.units[k].no = +fc.units[k].no || 0;
    return fc.units[k];
  }

  function allWordsFlat() {
    const out = [];
    for (const u of DATA.units) {
      for (const w of u.words) out.push({ ...w, unitNum: u.num, unitTitle: u.title });
    }
    return out;
  }

  function findWord(id) {
    for (const u of DATA.units) {
      const w = u.words.find(x => x.id === id);
      if (w) return { word: w, unit: u };
    }
    return null;
  }

  function unitByNum(num) {
    return DATA.units.find(x => x.num === num) || DATA.units[0];
  }

  function unitStats(fc, u) {
    const total = u.words.length;
    const learned = u.words.filter(w => fc.learned[w.id]).length;
    const wrongCount = u.words.filter(w => (fc.wrong[w.id] || 0) > 0).length;
    const uf = getUnitFC(fc, u.num);
    const stars = MODE_META.filter(m => uf.modes[m.id]).length;
    const pct = total ? Math.round((learned / total) * 100) : 0;
    const att = uf.ok + uf.no;
    const acc = att ? Math.round((uf.ok / att) * 100) : 0;
    return { total, learned, remaining: total - learned, wrongCount, stars, pct, ok: uf.ok, no: uf.no, acc, modes: uf.modes };
  }

  function totalProgress(u) {
    const fc = ensureFC(u && u.fc);
    let total = 0, learned = 0, stars = 0, wrongCount = 0;
    for (const unit of DATA.units) {
      const s = unitStats(fc, unit);
      total += s.total;
      learned += s.learned;
      stars += s.stars;
      wrongCount += s.wrongCount;
    }
    const ok = fc.stats.ok, no = fc.stats.no;
    const acc = (ok + no) ? Math.round((ok / (ok + no)) * 100) : 0;
    return { total, learned, remaining: total - learned, pct: total ? Math.round((learned / total) * 100) : 0, stars, maxStars: DATA.units.length * 4, ok, no, acc, wrongCount, pts: fc.stats.pts };
  }

  function syncBestScore(u, unitNum) {
    const fc = ensureFC(u.fc);
    const unit = unitByNum(unitNum);
    const s = unitStats(fc, unit);
    // Bilgi Adası genel sıralamasına adil katkı (öğrenilen kelime * 5 + yıldız * 15)
    const contrib = s.learned * 5 + s.stars * 15;
    const key = 'fc-u' + unitNum;
    if ((u.best[key] || 0) < contrib) u.best[key] = contrib;
  }

  function recordAnswer(wordId, unitNum, isOk) {
    const u = U(), fc = getFC(), uf = getUnitFC(fc, unitNum);
    if (isOk) {
      fc.stats.ok++;
      uf.ok++;
      fc.stats.pts += 10;
      fc.learned[wordId] = true;
      if (fc.wrong[wordId]) {
        fc.wrong[wordId] = fc.wrong[wordId] - 1;
        if (fc.wrong[wordId] <= 0) delete fc.wrong[wordId];
      }
      state.roundOk++;
      state.roundPts += 10;
    } else {
      fc.stats.no++;
      uf.no++;
      fc.wrong[wordId] = Math.min(5, (fc.wrong[wordId] || 0) + 1);
      state.roundNo++;
    }
    syncBestScore(u, unitNum);
    save();
  }

  function markModeDone(unitNum, modeId) {
    const u = U(), fc = getFC(), uf = getUnitFC(fc, unitNum);
    const isNew = !uf.modes[modeId];
    uf.modes[modeId] = true;
    syncBestScore(u, unitNum);
    if (isNew) {
      u.gem = (u.gem || 0) + 2;
      fc.stats.pts += 25;
    }
    save();
    return isNew;
  }

  /* -------------------- GÖRSEL ÇİZİM MOTORU -------------------- */
  function numSVG(n) {
    const colors = ['#64748b','#ef4444','#f97316','#f59e0b','#10b981','#0ea5e9','#6366f1','#8b5cf6','#ec4899','#14b8a6','#0284c7'];
    const c = colors[n] || '#0a7d8c';
    let dots = '';
    if (n > 0) {
      const cols = Math.min(n, 5);
      const rows = Math.ceil(n / 5);
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const rowCount = row === rows - 1 ? n - row * 5 : 5;
        const gap = 16;
        const sx = 60 - ((rowCount - 1) * gap) / 2;
        const sy = rows === 1 ? 98 : 89 + row * 16;
        dots += `<circle cx="${sx + col * gap}" cy="${sy}" r="5.5" fill="${c}"/>`;
      }
    } else {
      dots = `<circle cx="60" cy="96" r="10" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="4,3"/>`;
    }
    return `<svg viewBox="0 0 120 120" role="img" aria-label="${n}"><rect x="10" y="10" width="100" height="100" rx="22" fill="#fff" stroke="${c}" stroke-width="5"/><text x="60" y="70" font-size="${n === 10 ? 54 : 62}" font-weight="900" text-anchor="middle" fill="${c}">${n}</text>${dots}</svg>`;
  }

  function colorSVG(hex, label) {
    const stroke = hex.toLowerCase() === '#ffffff' ? '#64748b' : 'rgba(0,0,0,.25)';
    return `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(label)}"><path d="M60,12 C88,12 108,34 106,62 C104,90 84,108 58,106 C30,104 12,84 14,58 C16,32 34,12 60,12 Z" fill="${hex}" stroke="${stroke}" stroke-width="5"/><ellipse cx="44" cy="40" rx="16" ry="9" fill="#fff" opacity="${hex.toLowerCase()==='#ffffff'?'0':'.42'}" transform="rotate(-24 44 40)"/><circle cx="88" cy="24" r="9" fill="${hex}" stroke="${stroke}" stroke-width="3"/></svg>`;
  }

  function esc(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function visualHTML(word, cls) {
    const v = word.v || '📘';
    let inner;
    if (v.startsWith('num:')) {
      inner = numSVG(parseInt(v.slice(4), 10) || 0);
    } else if (v.startsWith('clr:')) {
      inner = colorSVG(v.slice(4), word.tr || word.en);
    } else if (v.startsWith('svg:')) {
      const body = FC_SVGS[v.slice(4)] || `<text x="60" y="76" font-size="60" text-anchor="middle">📘</text>`;
      inner = `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(word.en)}">${body}</svg>`;
    } else {
      inner = `<span class="fc-em" role="img" aria-label="${esc(word.en)}">${v}</span>`;
    }
    return `<div class="${cls}">${inner}</div>`;
  }

  /* -------------------- SESLENDİRME MOTORU (TTS) -------------------- */
  function loadVoices() {
    if (!window.speechSynthesis) return [];
    cachedVoices = speechSynthesis.getVoices() || [];
    return cachedVoices;
  }
  if (window.speechSynthesis) {
    loadVoices();
    if (typeof speechSynthesis.addEventListener === 'function') {
      speechSynthesis.addEventListener('voiceschanged', loadVoices);
    } else {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickVoice(targetLang) {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return null;
    const tl = targetLang.toLowerCase();
    const base = tl.split('-')[0];
    const exact = voices.filter(v => (v.lang || '').toLowerCase() === tl);
    const sameBase = voices.filter(v => (v.lang || '').toLowerCase().startsWith(base));
    const pool = exact.length ? exact : sameBase;
    if (!pool.length) return null;
    // Doğal/yüksek kaliteli seslere öncelik ver
    const score = v => {
      const n = (v.name || '').toLowerCase();
      let s = 0;
      if (/google/.test(n)) s += 5;
      if (/natural|neural|enhanced|premium/.test(n)) s += 6;
      if (/samantha|daniel|karen|serena|aria|zira|david|yelda|emel|tolga/.test(n)) s += 4;
      if (!v.localService) s += 1;
      return s;
    };
    return [...pool].sort((a, b) => score(b) - score(a))[0];
  }

  function clearTtsUI() {
    clearTimeout(ttsTimer);
    if (activeTtsBtn) {
      activeTtsBtn.classList.remove('fc-speaking');
      activeTtsBtn = null;
    }
    const pill = document.getElementById('fc-tts-status');
    if (pill) {
      pill.textContent = '';
      pill.className = 'fc-tts-status';
    }
  }

  function fcSpeak(text, langKind, btnEl) {
    const statusEl = document.getElementById('fc-tts-status');
    if (db.mute) {
      if (statusEl) {
        statusEl.className = 'fc-tts-status warn';
        statusEl.textContent = '🔇 Ses kapalı! Üstten ses simgesine dokunarak aç.';
      }
      const mBtn = document.getElementById('m');
      if (mBtn) { mBtn.classList.add('shake'); setTimeout(() => mBtn.classList.remove('shake'), 450); }
      return;
    }
    if (!window.speechSynthesis) {
      if (statusEl) {
        statusEl.className = 'fc-tts-status warn';
        statusEl.textContent = 'Bu tarayıcı seslendirmeyi desteklemiyor.';
      }
      return;
    }
    const fc = getFC();
    const isEn = langKind === 'en';
    const langCode = isEn ? (fc.accent || 'en-US') : 'tr-TR';
    const clean = String(text || '')
      .replace(/…/g, ' ')
      .replace(/\.\.\./g, ' ')
      .replace(/\//g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;

    clearTtsUI();
    try { speechSynthesis.cancel(); } catch (e) {}

    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = langCode;
    utter.rate = isEn ? state.speed : 0.92;
    utter.pitch = 1.02;
    const v = pickVoice(langCode);
    if (v) utter.voice = v;

    if (btnEl) {
      btnEl.classList.add('fc-speaking');
      activeTtsBtn = btnEl;
    }
    if (statusEl) {
      statusEl.className = 'fc-tts-status' + (isEn ? '' : ' tr');
      statusEl.textContent = isEn
        ? `🔊 İngilizce okunuyor… (${langCode})`
        : '🔊 Türkçe okunuyor… (tr-TR)';
    }

    const done = () => {
      if (activeTtsBtn === btnEl || !btnEl) clearTtsUI();
    };
    utter.onend = done;
    utter.onerror = done;
    // Mobil Safari / Chrome emniyet zaman aşımı
    ttsTimer = setTimeout(clearTtsUI, 6500);

    try { speechSynthesis.speak(utter); } catch (e) { clearTtsUI(); }
  }

  function accentControlsHTML() {
    const fc = getFC();
    const us = fc.accent === 'en-US';
    const slow = state.speed < 0.8;
    return `<div class="fc-ctrl">
      <button type="button" class="fc-accent-btn ${us?'on':''}" data-acc="en-US">🇺🇸 en-US</button>
      <button type="button" class="fc-accent-btn ${!us?'on':''}" data-acc="en-GB">🇬🇧 en-GB</button>
      <button type="button" class="fc-accent-btn ${slow?'on':''}" id="fc-spd">${slow?'🐢 Yavaş':'🐇 Normal'}</button>
    </div>`;
  }

  function wireAccentControls(rerender) {
    app.querySelectorAll('[data-acc]').forEach(b => {
      b.onclick = () => {
        getFC().accent = b.dataset.acc;
        save();
        rerender();
      };
    });
    const sp = $('#fc-spd');
    if (sp) {
      sp.onclick = () => {
        state.speed = state.speed < 0.8 ? 0.85 : 0.65;
        rerender();
      };
    }
  }

  /* -------------------- YARDIMCI -------------------- */
  function uniqueOptions(target, pool, count, keyFn) {
    const used = new Set([keyFn(target)]);
    const opts = [target];
    for (const item of mix(pool)) {
      const k = keyFn(item);
      if (!used.has(k)) {
        used.add(k);
        opts.push(item);
        if (opts.length === count) break;
      }
    }
    if (opts.length < count) {
      for (const item of mix(allWordsFlat())) {
        const k = keyFn(item);
        if (!used.has(k)) {
          used.add(k);
          opts.push(item);
          if (opts.length === count) break;
        }
      }
    }
    return mix(opts);
  }

  function pickSmartRound(unit, size) {
    const fc = getFC();
    const wrongs = mix(unit.words.filter(w => (fc.wrong[w.id] || 0) > 0));
    const unlearned = mix(unit.words.filter(w => !fc.learned[w.id] && !(fc.wrong[w.id] || 0)));
    const rest = mix(unit.words.filter(w => fc.learned[w.id] && !(fc.wrong[w.id] || 0)));
    const combined = [...wrongs, ...unlearned, ...rest];
    return combined.slice(0, Math.min(size, unit.words.length));
  }

  function ttsOf(word) {
    return word.tts || word.en;
  }

  /* -------------------- EKRAN 1: 10 ÜNİTE ANA EKRAN -------------------- */
  function renderHub() {
    clearTtsUI();
    state.view = 'hub';
    state.unitNum = null;
    state.mode = null;
    const fc = getFC();
    const tp = totalProgress(U());

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-top">
    <button id="fc-back-en">⬅️ İngilizce</button>
    <span class="fc-badge">İNGİLİZCE → KELİME KARTLARI</span>
  </div>
  <h2 style="margin:6px 0 4px">🃏 Kelime Kartları</h2>
  <p style="margin:0 0 6px;font-size:16px">Görerek, dinleyerek ve oyun oynayarak İngilizce öğren!</p>
  ${accentControlsHTML()}
  <div class="fc-kpis">
    <div class="fc-kpi"><b>${tp.learned}/${tp.total}</b><small>Öğrenilen</small></div>
    <div class="fc-kpi"><b>%${tp.pct}</b><small>İlerleme</small></div>
    <div class="fc-kpi"><b>⭐ ${tp.stars}</b><small>Yıldız</small></div>
    <div class="fc-kpi"><b>%${tp.acc}</b><small>Başarı (${tp.ok}/${tp.ok+tp.no})</small></div>
  </div>
  ${tp.wrongCount ? `<button class="fc-review-cta" id="fc-rev-all">🔁 Yanlışlarımı Tekrar Çalış (${tp.wrongCount} kelime)</button>` : ''}
  <div class="fc-ugrid">
    ${DATA.units.map(unit => {
      const s = unitStats(fc, unit);
      return `<div class="fc-ucard">
        <div class="fc-uhead" style="background:${unit.grad}">
          <span class="fc-unum">${unit.num}</span>
          <span class="fc-ustar">⭐ ${s.stars}/4</span>
          <div class="fc-uico">${unit.icon}</div>
          <h3>${unit.title}</h3>
          <small>${unit.trTitle}</small>
        </div>
        <div class="fc-ubody">
          <div class="fc-umeta">
            <span>${s.total} kelime</span>
            <span>%${s.pct} (${s.learned}/${s.total})</span>
          </div>
          <div class="fc-pbar"><i style="width:${s.pct}%;background:${unit.color}"></i></div>
          ${s.wrongCount ? `<small style="color:var(--no);font-weight:700">🔁 ${s.wrongCount} tekrar kelimesi</small>` : ''}
          <button class="fc-start-btn" style="background:${unit.color}" data-u="${unit.num}">${s.pct===100?'✅ Tekrar Oyna':'Başla'}</button>
        </div>
      </div>`;
    }).join('')}
  </div>
</div>`;
    wire();
    wireAccentControls(renderHub);
    $('#fc-back-en').onclick = () => path('en');
    const ra = $('#fc-rev-all');
    if (ra) ra.onclick = () => startReview(null);
    app.querySelectorAll('[data-u]').forEach(b => {
      b.onclick = () => renderUnit(+b.dataset.u);
    });
  }

  /* -------------------- EKRAN 2: ÜNİTE MERKEZİ -------------------- */
  function renderUnit(num) {
    clearTtsUI();
    const unit = unitByNum(num);
    const fc = getFC();
    const s = unitStats(fc, unit);
    state.view = 'unit';
    state.unitNum = num;
    state.mode = null;

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-top">
    <button id="fc-back-hub">⬅️ Üniteler</button>
    <span class="fc-badge">Ünite ${unit.num} / 10</span>
  </div>
  <div class="fc-ucard" style="margin-bottom:10px">
    <div class="fc-uhead" style="background:${unit.grad};padding:14px">
      <div class="fc-uico" style="font-size:46px;margin:2px 0">${unit.icon}</div>
      <h2 style="margin:2px 0;color:#fff">${unit.num}. ${unit.title}</h2>
      <small>${unit.trTitle} · ${s.total} kelime · ⭐ ${s.stars}/4 yıldız</small>
    </div>
    <div class="fc-ubody">
      <div class="fc-pbar"><i style="width:${s.pct}%;background:${unit.color}"></i></div>
      <div class="fc-kpis" style="margin:4px 0 0">
        <div class="fc-kpi"><b>${s.learned}</b><small>Öğrenilen</small></div>
        <div class="fc-kpi"><b>${s.remaining}</b><small>Kalan</small></div>
        <div class="fc-kpi"><b>${s.ok}</b><small>Doğru</small></div>
        <div class="fc-kpi"><b>${s.no}</b><small>Yanlış</small></div>
      </div>
      <small style="font-weight:700">Ünite Başarısı: %${s.acc} · Öğrenme İlerlemesi: %${s.pct}</small>
    </div>
  </div>

  ${accentControlsHTML()}
  <div id="fc-tts-status" class="fc-tts-status"></div>

  ${s.wrongCount ? `<button class="fc-review-cta" id="fc-rev-u">🔁 Bu Ünitede Yanlış Yaptıklarım (${s.wrongCount})</button>` : ''}

  <div class="fc-mgrid">
    ${MODE_META.map(m => `<button type="button" class="fc-mcard ${m.cls}" data-mode="${m.id}">
      <span class="fc-mi">${m.icon}</span>
      <b>${s.modes[m.id] ? '⭐ ' : ''}${m.title}</b>
      <small>${m.sub}</small>
    </button>`).join('')}
  </div>

  <button type="button" class="big" id="fc-toggle-list" style="background:var(--card);color:var(--ink);border:3px solid var(--main)">📋 Ünitedeki Tüm Kelimeler (${s.total})</button>
  <div class="card fc-wlist" id="fc-wlist" hidden>
    ${unit.words.map(w => {
      const stIco = fc.learned[w.id] ? '✅' : ((fc.wrong[w.id]||0)>0 ? '🔁' : '⚪');
      return `<div class="fc-wrow">
        <span>${stIco}</span>
        ${visualHTML(w, 'fc-wmini')}
        <div class="fc-wtxt"><b>${esc(w.en)}</b><small>${esc(w.tr)}</small></div>
        <button type="button" data-sen="${w.id}" aria-label="İngilizce dinle">🔊 EN</button>
        <button type="button" data-str="${w.id}" aria-label="Türkçe dinle">TR</button>
      </div>`;
    }).join('')}
  </div>
</div>`;
    wire();
    wireAccentControls(() => renderUnit(num));
    $('#fc-back-hub').onclick = renderHub;
    const ru = $('#fc-rev-u');
    if (ru) ru.onclick = () => startReview(num);
    app.querySelectorAll('[data-mode]').forEach(b => {
      b.onclick = () => startMode(num, b.dataset.mode);
    });
    $('#fc-toggle-list').onclick = () => { $('#fc-wlist').hidden = !$('#fc-wlist').hidden; };
    app.querySelectorAll('[data-sen]').forEach(b => {
      b.onclick = () => {
        const w = unit.words.find(x => x.id === b.dataset.sen);
        if (w) fcSpeak(ttsOf(w), 'en', b);
      };
    });
    app.querySelectorAll('[data-str]').forEach(b => {
      b.onclick = () => {
        const w = unit.words.find(x => x.id === b.dataset.str);
        if (w) fcSpeak(w.tr, 'tr', b);
      };
    });
  }

  function startMode(num, modeId) {
    const unit = unitByNum(num);
    state.unitNum = num;
    state.mode = modeId;
    state.roundOk = 0;
    state.roundNo = 0;
    state.roundPts = 0;
    state.locked = false;
    state.showHint = false;

    if (modeId === 'learn') {
      state.deck = [...unit.words];
      state.idx = 0;
      state.flipped = false;
      state.shuffled = false;
      renderLearn();
    } else if (modeId === 'match') {
      startMatch(unit);
    } else if (modeId === 'listen') {
      state.queue = pickSmartRound(unit, Math.min(10, unit.words.length));
      state.qIdx = 0;
      renderListen();
    } else if (modeId === 'guess') {
      state.queue = pickSmartRound(unit, Math.min(10, unit.words.length));
      state.qIdx = 0;
      renderGuess();
    }
  }

  /* -------------------- MOD A: ÖĞRENME MODU (3D KART) -------------------- */
  function renderLearn() {
    clearTtsUI();
    state.view = 'learn';
    const unit = unitByNum(state.unitNum);
    const fc = getFC();
    const w = state.deck[state.idx];
    const isLearned = !!fc.learned[w.id];
    const pct = Math.round(((state.idx + 1) / state.deck.length) * 100);
    const isLast = state.idx === state.deck.length - 1;

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-top">
    <button id="fc-back-u">⬅️ ${esc(unit.title)}</button>
    <span class="fc-badge">📖 ${state.idx + 1} / ${state.deck.length}</span>
    <button id="fc-shuf" class="${state.shuffled?'sel':''}">🔀</button>
  </div>
  <div class="fc-pbar"><i style="width:${pct}%;background:${unit.color}"></i></div>
  ${accentControlsHTML()}
  <div id="fc-tts-status" class="fc-tts-status"></div>

  <div class="fc-stage">
    <div class="fc-flip ${state.flipped?'is-flipped':''}" id="fc-card" role="button" tabindex="0" aria-label="Kelime kartını çevir">
      <div class="fc-face">
        <span class="fc-lang-tag">ÖN YÜZ · İNGİLİZCE</span>
        ${visualHTML(w, 'fc-vis-big')}
        <div class="fc-word-en">${esc(w.en.toUpperCase())}</div>
        <div class="fc-tts-row">
          <button type="button" class="fc-say-btn" id="fc-btn-en">🔊 Listen</button>
        </div>
        <span class="fc-tap-hint">Türkçe anlamı için karta dokun 🔄</span>
      </div>
      <div class="fc-face fc-back">
        <span class="fc-lang-tag">ARKA YÜZ · TÜRKÇE</span>
        ${visualHTML(w, 'fc-vis-big')}
        <div class="fc-word-tr">${esc(w.tr.toLocaleUpperCase('tr'))}</div>
        <div class="fc-word-sub">${esc(w.en)}</div>
        <div class="fc-tts-row">
          <button type="button" class="fc-say-btn tr" id="fc-btn-tr">🔊 Dinle</button>
          <button type="button" class="fc-say-btn soft" id="fc-btn-en2">🔊 İngilizce</button>
        </div>
      </div>
    </div>
  </div>

  <div class="fc-markrow">
    <button type="button" id="fc-mk-ok" class="${isLearned?'ok':''}">${isLearned?'✅ Öğrenildi':'✅ Öğrendim'}</button>
    <button type="button" id="fc-mk-rep" class="${(fc.wrong[w.id]||0)>0?'no':''}">🔁 Tekrar Çalış</button>
  </div>

  <div class="fc-navrow">
    <button type="button" id="fc-prev" ${state.idx===0?'disabled':''}>⬅️ Önceki</button>
    <button type="button" id="fc-flip-btn" class="sel">🔄 Çevir</button>
    <button type="button" id="fc-next" class="ok">${isLast?'🏁 Bitir':'Sonraki ➡️'}</button>
  </div>
</div>`;
    wire();
    wireAccentControls(renderLearn);
    $('#fc-back-u').onclick = () => renderUnit(unit.num);

    const doFlip = () => {
      state.flipped = !state.flipped;
      const el = $('#fc-card');
      if (el) el.classList.toggle('is-flipped', state.flipped);
    };
    $('#fc-card').onclick = e => {
      if (e.target.closest('button')) return;
      doFlip();
    };
    $('#fc-card').onkeydown = e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); doFlip(); }
    };
    $('#fc-flip-btn').onclick = doFlip;

    $('#fc-btn-en').onclick = e => { e.stopPropagation(); fcSpeak(ttsOf(w), 'en', e.currentTarget); };
    $('#fc-btn-en2').onclick = e => { e.stopPropagation(); fcSpeak(ttsOf(w), 'en', e.currentTarget); };
    $('#fc-btn-tr').onclick = e => { e.stopPropagation(); fcSpeak(w.tr, 'tr', e.currentTarget); };

    $('#fc-shuf').onclick = () => {
      state.shuffled = !state.shuffled;
      state.deck = state.shuffled ? mix(unit.words) : [...unit.words];
      state.idx = 0;
      state.flipped = false;
      renderLearn();
    };

    $('#fc-mk-ok').onclick = () => {
      const f = getFC();
      f.learned[w.id] = true;
      delete f.wrong[w.id];
      syncBestScore(U(), unit.num);
      save();
      beep(true);
      renderLearn();
    };
    $('#fc-mk-rep').onclick = () => {
      const f = getFC();
      delete f.learned[w.id];
      f.wrong[w.id] = Math.max(1, f.wrong[w.id] || 0);
      syncBestScore(U(), unit.num);
      save();
      renderLearn();
    };

    $('#fc-prev').onclick = () => {
      if (state.idx > 0) { state.idx--; state.flipped = false; renderLearn(); }
    };
    $('#fc-next').onclick = () => {
      const f = getFC();
      if (!(f.wrong[w.id] > 0)) {
        f.learned[w.id] = true;
        syncBestScore(U(), unit.num);
        save();
      }
      if (!isLast) {
        state.idx++;
        state.flipped = false;
        renderLearn();
      } else {
        const isNew = markModeDone(unit.num, 'learn');
        renderCelebration(unit, 'learn', isNew, unit.words.length, 0, unit.words.length * 5);
      }
    };
  }

  /* -------------------- MOD B: İNGİLİZCE – TÜRKÇE EŞLEŞTİRME -------------------- */
  function startMatch(unit) {
    // Benzersiz Türkçe karşılığa sahip turlar kur (ör: Peach & Apricot aynı tura düşmesin)
    const pool = mix(unit.words);
    const rounds = [];
    const remaining = [...pool];
    while (remaining.length > 0) {
      const chunk = [];
      const trSeen = new Set();
      for (let i = 0; i < remaining.length && chunk.length < 5; ) {
        const k = remaining[i].tr.toLocaleLowerCase('tr');
        if (!trSeen.has(k)) {
          trSeen.add(k);
          chunk.push(remaining.splice(i, 1)[0]);
        } else {
          i++;
        }
      }
      if (!chunk.length) break;
      rounds.push(chunk);
    }
    state.matchRounds = rounds;
    state.matchRound = 0;
    state.matchTotalRounds = rounds.length;
    loadMatchRound();
  }

  function loadMatchRound() {
    const pairs = state.matchRounds[state.matchRound] || [];
    state.matchPairs = mix(pairs);
    state.matchTrList = mix(pairs);
    state.matchMatched = {};
    state.matchSelEn = null;
    state.matchSelTr = null;
    renderMatch();
  }

  function renderMatch(fbMsg = '', fbType = '') {
    clearTtsUI();
    state.view = 'match';
    const unit = unitByNum(state.unitNum);
    const totalInRound = state.matchPairs.length;
    const doneCount = Object.keys(state.matchMatched).length;

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-top">
    <button id="fc-back-u">⬅️ ${esc(unit.title)}</button>
    <span class="fc-badge">🔗 Tur ${state.matchRound + 1}/${state.matchTotalRounds} · ⭐ +${state.roundPts}</span>
  </div>
  <h3 style="margin:6px 0 4px">İngilizce – Türkçe Eşleştirme</h3>
  <p style="margin:0;font-size:15px">Önce bir İngilizce, sonra Türkçe karşılığını seç!</p>
  <div id="fc-tts-status" class="fc-tts-status"></div>
  <div id="fc-fb" class="fc-fb ${fbType}">${fbMsg}</div>
  <div class="fc-match-grid">
    <div class="fc-match-col">
      ${state.matchPairs.map(w => {
        const isDone = !!state.matchMatched[w.id];
        const isSel = state.matchSelEn === w.id;
        return `<button type="button" class="fc-mitem ${isDone?'done':''} ${isSel?'sel':''}" data-men="${w.id}" ${isDone?'disabled':''}>
          <span>${esc(w.en)}</span>
          <span class="fc-mini-spk" data-spk="${w.id}" role="button" aria-label="Dinle">🔊</span>
        </button>`;
      }).join('')}
    </div>
    <div class="fc-match-col">
      ${state.matchTrList.map(w => {
        const isDone = !!state.matchMatched[w.id];
        const isSel = state.matchSelTr === w.id;
        return `<button type="button" class="fc-mitem tr ${isDone?'done':''} ${isSel?'sel':''}" data-mtr="${w.id}" ${isDone?'disabled':''}>
          <span>${esc(w.tr)}</span>
        </button>`;
      }).join('')}
    </div>
  </div>
  <p style="font-size:14px;opacity:.8">Bu turda eşleşen: ${doneCount} / ${totalInRound}</p>
</div>`;
    wire();
    $('#fc-back-u').onclick = () => renderUnit(unit.num);

    const checkPair = () => {
      if (!state.matchSelEn || !state.matchSelTr) return;
      const enW = state.matchPairs.find(x => x.id === state.matchSelEn);
      const trW = state.matchTrList.find(x => x.id === state.matchSelTr);
      if (enW && trW && (enW.id === trW.id || enW.tr.toLocaleLowerCase('tr') === trW.tr.toLocaleLowerCase('tr'))) {
        state.matchMatched[enW.id] = true;
        state.matchSelEn = null;
        state.matchSelTr = null;
        recordAnswer(enW.id, unit.num, true);
        beep(true);
        const msg = one(PRAISE) + ` (${enW.en} = ${enW.tr}) +10 puan`;
        if (Object.keys(state.matchMatched).length === state.matchPairs.length) {
          if (state.matchRound + 1 < state.matchTotalRounds) {
            state.matchRound++;
            setTimeout(loadMatchRound, 520);
            renderMatch(msg, 'ok');
          } else {
            const isNew = markModeDone(unit.num, 'match');
            setTimeout(() => renderCelebration(unit, 'match', isNew, state.roundOk, state.roundNo, state.roundPts), 550);
            renderMatch(msg, 'ok');
          }
        } else {
          renderMatch(msg, 'ok');
        }
      } else {
        const wId = enW ? enW.id : trW.id;
        recordAnswer(wId, unit.num, false);
        beep(false);
        const badEn = state.matchSelEn, badTr = state.matchSelTr;
        state.matchSelEn = null;
        state.matchSelTr = null;
        renderMatch(one(ENCOURAGE), 'no');
        const eb = app.querySelector(`[data-men="${badEn}"]`);
        const tb = app.querySelector(`[data-mtr="${badTr}"]`);
        if (eb) eb.classList.add('shake');
        if (tb) tb.classList.add('shake');
      }
    };

    app.querySelectorAll('[data-spk]').forEach(sp => {
      sp.onclick = e => {
        e.stopPropagation();
        const w = state.matchPairs.find(x => x.id === sp.dataset.spk);
        if (w) fcSpeak(ttsOf(w), 'en', sp);
      };
    });
    app.querySelectorAll('[data-men]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.men;
        const w = state.matchPairs.find(x => x.id === id);
        if (w) fcSpeak(ttsOf(w), 'en');
        state.matchSelEn = state.matchSelEn === id ? null : id;
        if (state.matchSelEn && state.matchSelTr) checkPair();
        else renderMatch();
      };
    });
    app.querySelectorAll('[data-mtr]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.mtr;
        state.matchSelTr = state.matchSelTr === id ? null : id;
        if (state.matchSelEn && state.matchSelTr) checkPair();
        else renderMatch();
      };
    });
  }

  /* -------------------- MOD C: DİNLE VE BUL -------------------- */
  function renderListen(autoPlay = true, isReview = false) {
    clearTtsUI();
    state.view = isReview ? 'review-listen' : 'listen';
    state.locked = false;
    const w = state.queue[state.qIdx];
    const unit = unitByNum(w.unitNum || state.unitNum);
    const pool = isReview ? allWordsFlat() : unit.words;
    const opts = uniqueOptions(w, pool, 4, x => x.tr.toLocaleLowerCase('tr'));
    const pct = Math.round(((state.qIdx + 1) / state.queue.length) * 100);

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-top">
    <button id="fc-back-u">⬅️ ${isReview?'Üniteler':esc(unit.title)}</button>
    <span class="fc-badge">🎧 ${state.qIdx + 1}/${state.queue.length} · ⭐ +${state.roundPts}</span>
  </div>
  <div class="fc-pbar"><i style="width:${pct}%;background:#f59e0b"></i></div>
  ${accentControlsHTML()}
  <div class="fc-qbox">
    <p style="margin:0 0 6px;font-weight:700">${isReview?'🔁 Tekrar Zamanı! ':''}Duyduğun İngilizce kelime hangisi?</p>
    <button type="button" class="fc-listen-hero" id="fc-play">🔊 Tekrar Dinle</button>
    <div id="fc-tts-status" class="fc-tts-status"></div>
  </div>
  <div id="fc-fb" class="fc-fb"></div>
  <div class="fc-opts4">
    ${opts.map((o, i) => `<button type="button" class="fc-opt" data-i="${i}">
      ${visualHTML(o, 'fc-vis-sm')}
      <span>${esc(o.tr)}</span>
      <small class="fc-reveal" hidden style="font-size:13px;opacity:.9"></small>
    </button>`).join('')}
  </div>
  <button type="button" class="big" id="fc-next-q" hidden>Sonraki Soru ➡️</button>
</div>`;
    wire();
    wireAccentControls(() => renderListen(false, isReview));
    $('#fc-back-u').onclick = () => isReview ? renderHub() : renderUnit(unit.num);

    const playBtn = $('#fc-play');
    playBtn.onclick = () => fcSpeak(ttsOf(w), 'en', playBtn);
    if (autoPlay && !db.mute) setTimeout(() => { if ($('#fc-play')) fcSpeak(ttsOf(w), 'en', $('#fc-play')); }, 160);

    app.querySelectorAll('[data-i]').forEach(b => {
      b.onclick = () => {
        if (state.locked) return;
        state.locked = true;
        const chosen = opts[+b.dataset.i];
        const ok = chosen.id === w.id || chosen.tr.toLocaleLowerCase('tr') === w.tr.toLocaleLowerCase('tr');
        recordAnswer(w.id, unit.num, ok);
        beep(ok);
        const fb = $('#fc-fb');
        app.querySelectorAll('[data-i]').forEach((ob, idx) => {
          ob.disabled = true;
          const rv = ob.querySelector('.fc-reveal');
          if (rv) { rv.textContent = opts[idx].en; rv.hidden = false; }
          if (opts[idx].id === w.id) ob.classList.add('ok');
          else if (idx === +b.dataset.i && !ok) ob.classList.add('no');
          else ob.classList.add('dim');
        });
        if (ok) {
          fb.className = 'fc-fb ok';
          fb.textContent = `⭐ ${one(PRAISE)} "${w.en}" = ${w.tr} (+10 puan)`;
        } else {
          fb.className = 'fc-fb no';
          fb.textContent = `${one(ENCOURAGE)} Doğrusu: "${w.en}" (${w.tr}). Tekrar dinle!`;
          fcSpeak(ttsOf(w), 'en', $('#fc-play'));
        }
        const nq = $('#fc-next-q');
        nq.hidden = false;
        nq.textContent = state.qIdx + 1 < state.queue.length ? 'Sonraki Soru ➡️' : 'Sonucu Gör 🏁';
      };
    });

    $('#fc-next-q').onclick = () => {
      if (state.qIdx + 1 < state.queue.length) {
        state.qIdx++;
        renderListen(true, isReview);
      } else if (isReview) {
        renderReviewDone();
      } else {
        const isNew = markModeDone(unit.num, 'listen');
        renderCelebration(unit, 'listen', isNew, state.roundOk, state.roundNo, state.roundPts);
      }
    };
  }

  /* -------------------- MOD D: BİL BAKALIM -------------------- */
  function renderGuess(isReview = false) {
    clearTtsUI();
    state.view = isReview ? 'review-guess' : 'guess';
    state.locked = false;
    state.showHint = false;
    const w = state.queue[state.qIdx];
    const unit = unitByNum(w.unitNum || state.unitNum);
    const pool = isReview ? allWordsFlat() : unit.words;
    const opts = uniqueOptions(w, pool, 4, x => x.en.toLowerCase());
    const pct = Math.round(((state.qIdx + 1) / state.queue.length) * 100);

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-top">
    <button id="fc-back-u">⬅️ ${isReview?'Üniteler':esc(unit.title)}</button>
    <span class="fc-badge">🎯 ${state.qIdx + 1}/${state.queue.length} · ⭐ +${state.roundPts}</span>
  </div>
  <div class="fc-pbar"><i style="width:${pct}%;background:#10b981"></i></div>
  <div class="fc-qbox">
    <p style="margin:0 0 8px;font-weight:700">${isReview?'🔁 Tekrar Zamanı! ':''}Bu görselin İngilizcesi nedir?</p>
    <div style="display:flex;justify-content:center">${visualHTML(w, 'fc-vis-big')}</div>
    <div style="margin-top:8px">
      <button type="button" id="fc-hint-btn" style="min-height:40px;font-size:14px;padding:4px 12px">💡 Türkçe ipucu</button>
      <div id="fc-hint-txt" style="margin-top:4px;font-weight:700;color:#b45309" hidden>${esc(w.tr)}</div>
    </div>
    <div id="fc-tts-status" class="fc-tts-status"></div>
  </div>
  <div id="fc-fb" class="fc-fb"></div>
  <div class="fc-opts4">
    ${opts.map((o, i) => `<button type="button" class="fc-opt fc-opt-txt" data-i="${i}">${esc(o.en)}</button>`).join('')}
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <button type="button" id="fc-rep-en" class="fc-say-btn" hidden style="flex:1;justify-content:center">🔊 Tekrar Dinle</button>
    <button type="button" class="big" id="fc-next-q" hidden style="flex:1;margin:0">Sonraki ➡️</button>
  </div>
</div>`;
    wire();
    $('#fc-back-u').onclick = () => isReview ? renderHub() : renderUnit(unit.num);
    $('#fc-hint-btn').onclick = () => {
      $('#fc-hint-txt').hidden = false;
      $('#fc-hint-btn').hidden = true;
    };

    app.querySelectorAll('[data-i]').forEach(b => {
      b.onclick = () => {
        if (state.locked) return;
        state.locked = true;
        const chosen = opts[+b.dataset.i];
        const ok = chosen.id === w.id || chosen.en.toLowerCase() === w.en.toLowerCase();
        recordAnswer(w.id, unit.num, ok);
        beep(ok);
        app.querySelectorAll('[data-i]').forEach((ob, idx) => {
          ob.disabled = true;
          if (opts[idx].id === w.id) ob.classList.add('ok');
          else if (idx === +b.dataset.i && !ok) ob.classList.add('no');
          else ob.classList.add('dim');
        });
        const fb = $('#fc-fb');
        if (ok) {
          fb.className = 'fc-fb ok';
          fb.textContent = `⭐ ${one(PRAISE)} "${w.en}" = ${w.tr} (+10 puan)`;
        } else {
          fb.className = 'fc-fb no';
          fb.textContent = `${one(ENCOURAGE)} Doğrusu: "${w.en}" (${w.tr})`;
        }
        const rep = $('#fc-rep-en');
        rep.hidden = false;
        rep.onclick = () => fcSpeak(ttsOf(w), 'en', rep);
        fcSpeak(ttsOf(w), 'en', rep);
        const nq = $('#fc-next-q');
        nq.hidden = false;
        nq.textContent = state.qIdx + 1 < state.queue.length ? 'Sonraki ➡️' : 'Sonucu Gör 🏁';
      };
    });

    $('#fc-next-q').onclick = () => {
      if (state.qIdx + 1 < state.queue.length) {
        state.qIdx++;
        renderGuess(isReview);
      } else if (isReview) {
        renderReviewDone();
      } else {
        const isNew = markModeDone(unit.num, 'guess');
        renderCelebration(unit, 'guess', isNew, state.roundOk, state.roundNo, state.roundPts);
      }
    };
  }

  /* -------------------- YANLIŞ KELİME TEKRAR MODU -------------------- */
  function startReview(unitNum) {
    const fc = getFC();
    const list = [];
    for (const unit of DATA.units) {
      if (unitNum !== null && unit.num !== unitNum) continue;
      for (const w of unit.words) {
        if ((fc.wrong[w.id] || 0) > 0) {
          list.push({ ...w, unitNum: unit.num });
        }
      }
    }
    if (!list.length) return unitNum ? renderUnit(unitNum) : renderHub();
    state.reviewScope = unitNum;
    state.queue = mix(list).slice(0, 12);
    state.qIdx = 0;
    state.roundOk = 0;
    state.roundNo = 0;
    state.roundPts = 0;
    // Karışık olarak Dinle & Bul veya Bil Bakalım
    if (Math.random() < 0.5) renderListen(true, true);
    else renderGuess(true);
  }

  function renderReviewDone() {
    clearTtsUI();
    const att = state.roundOk + state.roundNo;
    const acc = att ? Math.round((state.roundOk / att) * 100) : 100;
    party();
    beep(true);
    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-cele">
    <div class="fc-cele-ico">🔁🌟</div>
    <h2>Harika Tekrar!</h2>
    <p>${one(PRAISE)}</p>
    <div class="fc-kpis">
      <div class="fc-kpi"><b>${state.roundOk}</b><small>Doğru</small></div>
      <div class="fc-kpi"><b>${state.roundNo}</b><small>Yanlış</small></div>
      <div class="fc-kpi"><b>%${acc}</b><small>Başarı</small></div>
      <div class="fc-kpi"><b>+${state.roundPts}</b><small>Puan</small></div>
    </div>
    <button class="big ok" id="fc-r-back">${state.reviewScope ? 'Üniteye Dön' : 'Ünitelere Dön'}</button>
  </div>
</div>`;
    wire();
    $('#fc-r-back').onclick = () => state.reviewScope ? renderUnit(state.reviewScope) : renderHub();
  }

  /* -------------------- KUTLAMA EKRANI -------------------- */
  function renderCelebration(unit, modeId, isNewStar, ok, no, pts) {
    clearTtsUI();
    const fc = getFC();
    const s = unitStats(fc, unit);
    const att = ok + no;
    const acc = att ? Math.round((ok / att) * 100) : 100;
    const modeIdx = MODE_META.findIndex(m => m.id === modeId);
    const nextMode = MODE_META[(modeIdx + 1) % MODE_META.length];

    party();
    beep(true);

    app.innerHTML = bar() + `
<div class="fc-wrap">
  <div class="fc-cele">
    <div class="fc-cele-ico">${s.stars === 4 ? '🏆' : '⭐'}</div>
    <h2>${s.stars === 4 ? 'Bravo! Bu üniteyi tamamladın!' : one(UNIT_CHEER)}</h2>
    <p style="font-size:17px">${esc(unit.num + '. ' + unit.title)} · ${isNewStar ? '<b>+1 Yeni Yıldız & +2 💎 Elmas kazandın!</b>' : 'Harika bir tekrar yaptın!'}</p>
    <div class="fc-kpis">
      <div class="fc-kpi"><b>${ok}</b><small>Doğru</small></div>
      <div class="fc-kpi"><b>${no}</b><small>Yanlış</small></div>
      <div class="fc-kpi"><b>%${acc}</b><small>Başarı</small></div>
      <div class="fc-kpi"><b>+${pts}</b><small>Puan</small></div>
    </div>
    <p style="font-weight:700;font-size:16px">Ünite İlerlemesi: %${s.pct} (${s.learned}/${s.total} kelime) · ⭐ ${s.stars}/4</p>
    ${s.wrongCount ? `<button class="fc-review-cta" id="fc-c-rev">🔁 Yanlış Yaptıklarımı Tekrar Et (${s.wrongCount})</button>` : ''}
    <button class="big ok" id="fc-c-next">${nextMode.icon} Sıradaki Mod: ${nextMode.title}</button>
    <button class="big" id="fc-c-again">🔄 Bu Modu Tekrar Oyna</button>
    <button class="big" id="fc-c-unit" style="background:var(--card);color:var(--ink)">⬅️ Ünite Sayfasına Dön</button>
  </div>
</div>`;
    wire();
    const cr = $('#fc-c-rev');
    if (cr) cr.onclick = () => startReview(unit.num);
    $('#fc-c-next').onclick = () => startMode(unit.num, nextMode.id);
    $('#fc-c-again').onclick = () => startMode(unit.num, modeId);
    $('#fc-c-unit').onclick = () => renderUnit(unit.num);
  }

  /* -------------------- KLAVYE DESTEĞİ -------------------- */
  document.addEventListener('keydown', e => {
    if (state.view !== 'learn') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') { const b = $('#fc-next'); if (b && !b.disabled) b.click(); }
    if (e.key === 'ArrowLeft') { const b = $('#fc-prev'); if (b && !b.disabled) b.click(); }
  });

  /* -------------------- DIŞA AÇILAN API -------------------- */
  window.FC = {
    open() {
      injectCSS();
      loadExternalData().then(renderHub);
      renderHub();
    },
    unit(num) {
      injectCSS();
      loadExternalData().then(() => renderUnit(num));
      renderUnit(num);
    },
    ensure: ensureFC,
    progress: totalProgress,
    data: () => DATA,
    initCSS: injectCSS
  };

  injectCSS();
})();
