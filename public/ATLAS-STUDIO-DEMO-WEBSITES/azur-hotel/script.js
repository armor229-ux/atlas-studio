/* AZUR HOTEL — Aegean Riviera: menu, header state, scroll reveal,
   trilingual (EN/FR/AR), sticky booking bar, booking engine, lightbox */
(function () {
  "use strict";

  var ROOM_PRICES = { suite: 1400, deluxe: 950, superior: 780, classic: 650 };
  var CITY_TAX_PER_PERSON_NIGHT = 20;
  var LANG_KEY = "azur-lang";
  var LANGS = ["en", "fr", "ar"];
  var RTL = { ar: true };

  var I18N = {
    en: {
      title: "AZUR HOTEL — With the Sea in the Eyes | Santorini",
      nav_resort: "The Resort", nav_rooms: "Rooms", nav_dining: "Dining",
      nav_experiences: "Experiences", nav_gallery: "Gallery", nav_contact: "Contact",
      nav_book: "Book Now",
      hero_kicker: "Santorini · Aegean Sea · Greece",
      hero_title: "WITH THE SEA<br><em>IN THE EYES</em>",
      hero_lede: "A light, airy coastal hideaway above the caldera — sun-washed terraces, warm sand tones, and the blue Aegean from every window. Find your own horizon.",
      hero_cta_book: "Book Your Stay", hero_cta_rooms: "Explore Rooms",
      hero_stat1: "Guest rating", hero_stat2: "Sea-facing rooms",
      hero_stat3_v: "From 650 MAD", hero_stat3: "Per night", hero_scroll: "Scroll",
      bar_checkin: "Check-in", bar_checkout: "Check-out", bar_guests: "Guests",
      bar_room: "Room", bar_cta: "Check Availability",
      resort_eyebrow: "The Resort",
      resort_h2: "A bright Aegean escape,<br>above the blue",
      resort_lede: "Perched on the caldera edge, Azur Hotel pairs warm white walls with sand, sea teal and gold. Wake to the sun on the water, breakfast on a terrace that feels suspended over the sea, and end the day watching the sky turn gold from your private balcony.",
      resort_p2: "Every room faces the water. Every detail — from the hand-painted tiles to the linen, the light, and the quiet — is made for slow, beautiful days.",
      resort_li1: "Private balconies with caldera views", resort_li2: "Infinity pool & sun terrace",
      resort_li3: "Breakfast served until 11:30", resort_li4: "Free Wi-Fi & airport transfers",
      resort_link: "Discover experiences",
      resort_badge_t: "Since 1998", resort_badge_s: "Family-run<br>with love",
      quote_text: "“Find your own horizon”",
      quote_sub: "Somewhere between the white domes and the deep blue, the days slow down.",
      rooms_eyebrow: "Rooms & Suites", rooms_h2: "Choose your view of the blue",
      rooms_sub: "Four room types, one promise: the sea, in the eyes, from the moment you wake.",
      room_suite_tag: "Most loved",
      room_suite_name: "Sea View Suite",
      room_suite_desc: "52 m² suite with a panoramic caldera view, lounge corner and a plunge pool on the terrace.",
      room_suite_a1: "Plunge pool", room_suite_a2: "King bed", room_suite_a3: "Sea-view terrace", room_suite_a4: "Breakfast included",
      room_deluxe_name: "Deluxe Room",
      room_deluxe_desc: "38 m² of light and calm, with a private balcony, soaking tub and direct sea views.",
      room_deluxe_a1: "Private balcony", room_deluxe_a2: "Soaking tub", room_deluxe_a3: "Queen bed", room_deluxe_a4: "Breakfast included",
      room_superior_name: "Superior Room",
      room_superior_desc: "30 m² bright room with a shaded terrace, rain shower and a side view of the caldera.",
      room_superior_a1: "Shaded terrace", room_superior_a2: "Rain shower", room_superior_a3: "Queen bed", room_superior_a4: "Breakfast included",
      room_classic_name: "Classic Room",
      room_classic_desc: "24 m² cosy Cycladic room with a garden patio, perfect for couples travelling light.",
      room_classic_a1: "Garden patio", room_classic_a2: "Double bed", room_classic_a3: "Air conditioning", room_classic_a4: "Breakfast included",
      per_night: "MAD / night", book_btn: "Book",
      rooms_note: "All rates include breakfast, Wi-Fi and taxes except the city tax of 20 MAD per person, per night, shown in your booking summary.",
      amen_eyebrow: "Amenities", amen_h2: "Everything, taken care of",
      amen_sub: "Small comforts, done well — so your days stay slow and easy.",
      amen_1: "Infinity Pool", amen_1_d: "Heated, sea-facing, open sunrise to sunset",
      amen_2: "Spa & Wellness", amen_2_d: "Olive-oil rituals in a sea-view spa room",
      amen_3: "Breakfast Terrace", amen_3_d: "Aegean buffet served until 11:30",
      amen_4: "Free Wi-Fi", amen_4_d: "Fast fibre in every room and terrace",
      amen_5: "Airport Transfers", amen_5_d: "Free pick-up and drop-off, day or night",
      amen_6: "Beach Access", amen_6_d: "A quiet cove five minutes below the hotel",
      amen_7: "Concierge 24h", amen_7_d: "Boats, tables and village walks, arranged for you",
      amen_8: "Bar & Lounge", amen_8_d: "Santorini wines and sunset cocktails",
      book_eyebrow: "Book Your Stay", book_h2: "Reserve your<br>piece of blue",
      book_p: "Pick your dates and room — your price updates instantly, including the city tax. No payment is taken now; we confirm every booking by email within 24 hours.",
      book_li1: "Free cancellation up to 7 days before check-in",
      book_li2: "Check-in from 15:00 · Check-out until 11:00",
      book_li3: "City tax: 20 MAD / person / night",
      book_contact_pre: "Prefer to talk? Call", book_contact_or: "or write to",
      f_checkin: "Check-in", f_checkout: "Check-out", f_guests: "Guests", f_room: "Room type",
      f_name: "Full name", f_name_ph: "e.g. Sara El Amrani", f_email: "Email",
      f_submit: "Confirm Booking Request",
      f_fineprint: "No payment now. We will email your confirmation within 24 hours.",
      sum_rate: "Room rate", sum_tax: "City tax (20 MAD / person / night)",
      sum_total: "Total", sum_choose: "Choose your dates to see your total.",
      sum_order: "Check-out must be after check-in.",
      suc_title: "Thank you,", suc_p1: "Your booking request is received. A confirmation is on its way to",
      suc_room: "Room", suc_dates: "Dates", suc_guests: "Guests", suc_nights: "Nights",
      suc_total: "Total", suc_ref: "Booking reference:", suc_again: "Make Another Booking",
      din_eyebrow: "Dining", din_h2: "Thalassa — dinner<br>over the water",
      din_p: "Our terrace restaurant serves Aegean classics with a modern touch: grilled octopus, tomato keftedes, fresh-caught fish, and Santorini wines poured as the sun goes down.",
      din_b1: "Breakfast", din_b1_s: "07:30 – 11:30 · terrace buffet",
      din_b2: "Lunch", din_b2_s: "12:30 – 16:00 · light Aegean plates",
      din_b3: "Dinner", din_b3_s: "19:00 – 23:00 · Thalassa restaurant",
      din_cta: "Book a Table With Your Stay",
      exp_eyebrow: "Experiences", exp_h2: "Days made of sea and light",
      exp_sub: "Three ways to live the island — all bookable at reception.",
      exp1_title: "Sunset Catamaran Cruise",
      exp1_desc: "Sail the caldera at golden hour, swim in warm springs, and dine on board as Santorini glows.",
      exp1_meta: "5 hours · From 1,100 MAD / person",
      exp2_title: "Pool & Spa Ritual",
      exp2_desc: "A slow afternoon by the infinity pool, followed by an olive-oil massage in our sea-view spa room.",
      exp2_meta: "Half day · From 650 MAD / person",
      exp3_title: "Oia Village Walk",
      exp3_desc: "A guided morning walk through blue domes and white lanes, ending with coffee above the caldera.",
      exp3_meta: "3 hours · From 320 MAD / person",
      exp_link: "Add to your stay",
      gal_eyebrow: "Gallery", gal_h2: "Blue, white, and in between",
      gal_sub: "Tap any photo to view it full screen.",
      gal_cap1: "The village, from your terrace", gal_cap2: "The infinity pool",
      gal_cap3: "Sea View Suite", gal_cap4: "Deluxe Room",
      gal_cap5: "Dinner at golden hour", gal_cap6: "Morning by the water",
      gal_cap7: "The Aegean, up close",
      testi_eyebrow: "Guest Words", testi_h2: "What our guests say",
      testi1_q: "“We woke up to the sea every single morning. The Sea View Suite is worth every dirham — the terrace at sunset is unforgettable.”",
      testi1_meta: "Casablanca · Sea View Suite",
      testi2_q: "“Quiet, bright, and so kind. Breakfast on the terrace, a swim, then the village walk — the perfect slow honeymoon.”",
      testi2_meta: "Rabat · Deluxe Room",
      testi3_q: "“The catamaran cruise the hotel booked for us was the highlight of our trip. Staff remembered our names from day one.”",
      testi3_meta: "London · Superior Room",
      loc_eyebrow: "Find Us", loc_h2: "Oia, Santorini —<br>above the caldera",
      loc_p: "Caldera Road 12, Oia, Santorini 847 02, Greece. Fifteen minutes from the airport, a two-minute walk from the village's blue domes — and a lifetime from the noise.",
      loc_hours: "Reception open 24 hours", loc_maps: "View on Google Maps",
      foot_tagline: "WITH THE SEA IN THE EYES.<br>A bright Aegean escape in Santorini.<br>Find your own horizon.",
      foot_loc_h: "Location", foot_contact_h: "Contact", foot_explore_h: "Explore",
      foot_rights: "© 2026 Azur Hotel, Santorini. All rights reserved.",
      foot_times: "Check-in 15:00 · Check-out 11:00",
      err_past: "Check-in cannot be in the past. Please choose today or a future date.",
      err_order: "Check-out must be after check-in. Please choose a later check-out date.",
      err_dates: "Please choose your check-in and check-out dates.",
      err_name: "Please enter your full name.",
      err_email: "Please enter a valid email address so we can send your confirmation.",
      night: "night", nights: "nights", guest: "guest", guests: "guests",
      per_night_word: "night", tax_word: "city tax"
    },
    fr: {
      title: "AZUR HOTEL — La mer dans les yeux | Santorin",
      nav_resort: "L'Hôtel", nav_rooms: "Chambres", nav_dining: "Restaurant",
      nav_experiences: "Expériences", nav_gallery: "Galerie", nav_contact: "Contact",
      nav_book: "Réserver",
      hero_kicker: "Santorin · Mer Égée · Grèce",
      hero_title: "LA MER<br><em>DANS LES YEUX</em>",
      hero_lede: "Un refuge côtier lumineux et aéré au-dessus de la caldeira — des terrasses baignées de soleil, des tons sable chauds et le bleu de la mer Égée depuis chaque fenêtre. Trouvez votre propre horizon.",
      hero_cta_book: "Réserver votre séjour", hero_cta_rooms: "Découvrir les chambres",
      hero_stat1: "Note des clients", hero_stat2: "Chambres vue mer",
      hero_stat3_v: "À partir de 650 MAD", hero_stat3: "Par nuit", hero_scroll: "Défiler",
      bar_checkin: "Arrivée", bar_checkout: "Départ", bar_guests: "Voyageurs",
      bar_room: "Chambre", bar_cta: "Vérifier la disponibilité",
      resort_eyebrow: "L'Hôtel",
      resort_h2: "Une échappée lumineuse en mer Égée,<br>au-dessus du bleu",
      resort_lede: "Perché au bord de la caldeira, l'hôtel Azur marie des murs blancs et chauds au sable, au bleu-vert de la mer et à l'or. Réveillez-vous avec le soleil sur l'eau, prenez votre petit-déjeuner sur une terrasse suspendue au-dessus de la mer et terminez la journée en regardant le ciel se dorer depuis votre balcon privé.",
      resort_p2: "Chaque chambre donne sur l'eau. Chaque détail — des carreaux peints à la main au linge, à la lumière et au calme — est pensé pour des journées lentes et belles.",
      resort_li1: "Balcons privés avec vue sur la caldeira", resort_li2: "Piscine à débordement et terrasse solarium",
      resort_li3: "Petit-déjeuner servi jusqu'à 11h30", resort_li4: "Wi-Fi gratuit et transferts aéroport",
      resort_link: "Découvrir les expériences",
      resort_badge_t: "Depuis 1998", resort_badge_s: "Hôtel familial,<br>avec amour",
      quote_text: "« Trouvez votre propre horizon »",
      quote_sub: "Quelque part entre les dômes blancs et le bleu profond, les journées ralentissent.",
      rooms_eyebrow: "Chambres et Suites", rooms_h2: "Choisissez votre vue sur le bleu",
      rooms_sub: "Quatre types de chambres, une seule promesse : la mer, dans les yeux, dès le réveil.",
      room_suite_tag: "La plus aimée",
      room_suite_name: "Suite Vue Mer",
      room_suite_desc: "Suite de 52 m² avec vue panoramique sur la caldeira, coin salon et piscine privée sur la terrasse.",
      room_suite_a1: "Piscine privée", room_suite_a2: "Lit king-size", room_suite_a3: "Terrasse vue mer", room_suite_a4: "Petit-déjeuner inclus",
      room_deluxe_name: "Chambre Deluxe",
      room_deluxe_desc: "38 m² de lumière et de calme, avec balcon privé, baignoire et vue directe sur la mer.",
      room_deluxe_a1: "Balcon privé", room_deluxe_a2: "Baignoire", room_deluxe_a3: "Lit queen-size", room_deluxe_a4: "Petit-déjeuner inclus",
      room_superior_name: "Chambre Supérieure",
      room_superior_desc: "Chambre lumineuse de 30 m² avec terrasse ombragée, douche à l'italienne et vue latérale sur la caldeira.",
      room_superior_a1: "Terrasse ombragée", room_superior_a2: "Douche à l'italienne", room_superior_a3: "Lit queen-size", room_superior_a4: "Petit-déjeuner inclus",
      room_classic_name: "Chambre Classique",
      room_classic_desc: "Chambre cycladique cosy de 24 m² avec patio-jardin, parfaite pour les couples qui voyagent léger.",
      room_classic_a1: "Patio-jardin", room_classic_a2: "Lit double", room_classic_a3: "Climatisation", room_classic_a4: "Petit-déjeuner inclus",
      per_night: "MAD / nuit", book_btn: "Réserver",
      rooms_note: "Tous les tarifs incluent le petit-déjeuner, le Wi-Fi et les taxes, à l'exception de la taxe de séjour de 20 MAD par personne et par nuit, indiquée dans votre récapitulatif de réservation.",
      amen_eyebrow: "Équipements", amen_h2: "Tout est pris en charge",
      amen_sub: "De petits conforts, bien faits — pour que vos journées restent lentes et faciles.",
      amen_1: "Piscine à débordement", amen_1_d: "Chauffée, face à la mer, ouverte du lever au coucher du soleil",
      amen_2: "Spa et bien-être", amen_2_d: "Rituels à l'huile d'olive dans une salle de spa vue mer",
      amen_3: "Terrasse petit-déjeuner", amen_3_d: "Buffet égéen servi jusqu'à 11h30",
      amen_4: "Wi-Fi gratuit", amen_4_d: "Fibre rapide dans chaque chambre et sur chaque terrasse",
      amen_5: "Transferts aéroport", amen_5_d: "Prise en charge et retour gratuits, de jour comme de nuit",
      amen_6: "Accès à la plage", amen_6_d: "Une crique tranquille à cinq minutes sous l'hôtel",
      amen_7: "Conciergerie 24h/24", amen_7_d: "Bateaux, tables et balades au village, organisés pour vous",
      amen_8: "Bar et salon", amen_8_d: "Vins de Santorin et cocktails au coucher du soleil",
      book_eyebrow: "Réserver votre séjour", book_h2: "Réservez votre<br>coin de bleu",
      book_p: "Choisissez vos dates et votre chambre — votre prix se met à jour instantanément, taxe de séjour incluse. Aucun paiement n'est prélevé maintenant ; nous confirmons chaque réservation par e-mail sous 24 heures.",
      book_li1: "Annulation gratuite jusqu'à 7 jours avant l'arrivée",
      book_li2: "Arrivée dès 15h00 · Départ jusqu'à 11h00",
      book_li3: "Taxe de séjour : 20 MAD / personne / nuit",
      book_contact_pre: "Vous préférez parler ? Appelez le", book_contact_or: "ou écrivez à",
      f_checkin: "Arrivée", f_checkout: "Départ", f_guests: "Voyageurs", f_room: "Type de chambre",
      f_name: "Nom complet", f_name_ph: "p. ex. Sara El Amrani", f_email: "E-mail",
      f_submit: "Confirmer la demande de réservation",
      f_fineprint: "Aucun paiement maintenant. Nous vous enverrons votre confirmation par e-mail sous 24 heures.",
      sum_rate: "Tarif de la chambre", sum_tax: "Taxe de séjour (20 MAD / personne / nuit)",
      sum_total: "Total", sum_choose: "Choisissez vos dates pour voir votre total.",
      sum_order: "La date de départ doit être après la date d'arrivée.",
      suc_title: "Merci,", suc_p1: "Votre demande de réservation est bien reçue. Une confirmation est en route vers",
      suc_room: "Chambre", suc_dates: "Dates", suc_guests: "Voyageurs", suc_nights: "Nuits",
      suc_total: "Total", suc_ref: "Référence de réservation :", suc_again: "Faire une autre réservation",
      din_eyebrow: "Restaurant", din_h2: "Thalassa — dîner<br>au-dessus de l'eau",
      din_p: "Notre restaurant en terrasse sert les classiques de la mer Égée avec une touche moderne : poulpe grillé, keftedes à la tomate, poisson fraîchement pêché et vins de Santorin servis au coucher du soleil.",
      din_b1: "Petit-déjeuner", din_b1_s: "07h30 – 11h30 · buffet en terrasse",
      din_b2: "Déjeuner", din_b2_s: "12h30 – 16h00 · assiettes légères de la mer Égée",
      din_b3: "Dîner", din_b3_s: "19h00 – 23h00 · restaurant Thalassa",
      din_cta: "Réserver une table avec votre séjour",
      exp_eyebrow: "Expériences", exp_h2: "Des journées de mer et de lumière",
      exp_sub: "Trois façons de vivre l'île — toutes réservables à la réception.",
      exp1_title: "Croisière en catamaran au coucher du soleil",
      exp1_desc: "Naviguez sur la caldeira à l'heure dorée, baignez-vous dans des sources chaudes et dînez à bord pendant que Santorin s'illumine.",
      exp1_meta: "5 heures · À partir de 1 100 MAD / personne",
      exp2_title: "Rituel piscine et spa",
      exp2_desc: "Un après-midi tranquille au bord de la piscine à débordement, suivi d'un massage à l'huile d'olive dans notre salle de spa vue mer.",
      exp2_meta: "Demi-journée · À partir de 650 MAD / personne",
      exp3_title: "Balade dans le village d'Oia",
      exp3_desc: "Une promenade matinale guidée entre dômes bleus et ruelles blanches, qui se termine par un café au-dessus de la caldeira.",
      exp3_meta: "3 heures · À partir de 320 MAD / personne",
      exp_link: "Ajouter à votre séjour",
      gal_eyebrow: "Galerie", gal_h2: "Du bleu, du blanc, et entre les deux",
      gal_sub: "Touchez une photo pour la voir en plein écran.",
      gal_cap1: "Le village, depuis votre terrasse", gal_cap2: "La piscine à débordement",
      gal_cap3: "Suite Vue Mer", gal_cap4: "Chambre Deluxe",
      gal_cap5: "Dîner à l'heure dorée", gal_cap6: "Le matin au bord de l'eau",
      gal_cap7: "La mer Égée, de près",
      testi_eyebrow: "Paroles d'hôtes", testi_h2: "Ce que disent nos hôtes",
      testi1_q: "« Nous nous réveillions face à la mer chaque matin. La Suite Vue Mer vaut chaque dirham — la terrasse au coucher du soleil est inoubliable. »",
      testi1_meta: "Casablanca · Suite Vue Mer",
      testi2_q: "« Calme, lumineux et tellement gentil. Petit-déjeuner en terrasse, baignade, puis balade au village — la lune de miel parfaite, tout en douceur. »",
      testi2_meta: "Rabat · Chambre Deluxe",
      testi3_q: "« La croisière en catamaran que l'hôtel a réservée pour nous a été le moment fort de notre voyage. Le personnel connaissait nos prénoms dès le premier jour. »",
      testi3_meta: "Londres · Chambre Supérieure",
      loc_eyebrow: "Nous trouver", loc_h2: "Oia, Santorin —<br>au-dessus de la caldeira",
      loc_p: "Caldera Road 12, Oia, Santorin 847 02, Grèce. À quinze minutes de l'aéroport, à deux minutes à pied des dômes bleus du village — et à une vie entière du bruit.",
      loc_hours: "Réception ouverte 24h/24", loc_maps: "Voir sur Google Maps",
      foot_tagline: "LA MER DANS LES YEUX.<br>Une échappée lumineuse en mer Égée, à Santorin.<br>Trouvez votre propre horizon.",
      foot_loc_h: "Adresse", foot_contact_h: "Contact", foot_explore_h: "Explorer",
      foot_rights: "© 2026 Azur Hotel, Santorin. Tous droits réservés.",
      foot_times: "Arrivée 15h00 · Départ 11h00",
      err_past: "La date d'arrivée ne peut pas être dans le passé. Veuillez choisir aujourd'hui ou une date ultérieure.",
      err_order: "La date de départ doit être après la date d'arrivée. Veuillez choisir une date de départ ultérieure.",
      err_dates: "Veuillez choisir vos dates d'arrivée et de départ.",
      err_name: "Veuillez saisir votre nom complet.",
      err_email: "Veuillez saisir une adresse e-mail valide pour que nous puissions vous envoyer votre confirmation.",
      night: "nuit", nights: "nuits", guest: "voyageur", guests: "voyageurs",
      per_night_word: "nuit", tax_word: "taxe de séjour"
    },
    ar: {
      title: "فندق أزور — والبحر في عينيك | سانتوريني",
      nav_resort: "الفندق", nav_rooms: "الغرف", nav_dining: "المطعم",
      nav_experiences: "التجارب", nav_gallery: "المعرض", nav_contact: "اتصل بنا",
      nav_book: "احجز الآن",
      hero_kicker: "سانتوريني · بحر إيجه · اليونان",
      hero_title: "والبحرُ<br><em>في عينيك</em>",
      hero_lede: "ملاذ ساحلي مشرق وهادئ فوق الكالديرا — شرفات تغمرها الشمس، وألوان رملية دافئة، وزرقة بحر إيجه من كل نافذة. اعثر على أفقك الخاص.",
      hero_cta_book: "احجز إقامتك", hero_cta_rooms: "اكتشف الغرف",
      hero_stat1: "تقييم الضيوف", hero_stat2: "غرفة بإطلالة على البحر",
      hero_stat3_v: "ابتداءً من 650 درهم", hero_stat3: "لليلة الواحدة", hero_scroll: "مرّر",
      bar_checkin: "الوصول", bar_checkout: "المغادرة", bar_guests: "الضيوف",
      bar_room: "الغرفة", bar_cta: "تحقق من التوفر",
      resort_eyebrow: "الفندق",
      resort_h2: "ملاذ مشرق في بحر إيجه،<br>فوق الزرقة",
      resort_lede: "يقع فندق أزور على حافة الكالديرا، حيث تمتزج الجدران البيضاء الدافئة بالرمل والأخضر البحري والذهبي. استيقظ على الشمس فوق الماء، وتناول فطورك على شرفة تبدو معلّقة فوق البحر، واختم يومك بمشاهدة السماء تتحول إلى ذهبية من شرفتك الخاصة.",
      resort_p2: "كل غرفة تطل على الماء. وكل تفصيلة — من البلاط المرسوم يدويًا إلى البياضات والضوء والهدوء — صُممت لأيام بطيئة وجميلة.",
      resort_li1: "شرفات خاصة بإطلالة على الكالديرا", resort_li2: "مسبح لا متناهٍ وشرفة تشميس",
      resort_li3: "فطور يُقدَّم حتى 11:30", resort_li4: "واي فاي مجاني ومواصلات من المطار",
      resort_link: "اكتشف التجارب",
      resort_badge_t: "منذ 1998", resort_badge_s: "فندق عائلي،<br>بحب",
      quote_text: "«اعثر على أفقك الخاص»",
      quote_sub: "في مكان ما بين القباب البيضاء والزرقة العميقة، تتباطأ الأيام.",
      rooms_eyebrow: "الغرف والأجنحة", rooms_h2: "اختر إطلالتك على الزرقة",
      rooms_sub: "أربعة أنواع من الغرف، ووعد واحد: البحر في عينيك منذ لحظة استيقاظك.",
      room_suite_tag: "الأكثر حبًا",
      room_suite_name: "جناح بإطلالة على البحر",
      room_suite_desc: "جناح بمساحة 52 م² بإطلالة بانورامية على الكالديرا، وركن للجلوس ومسبح خاص على الشرفة.",
      room_suite_a1: "مسبح خاص", room_suite_a2: "سرير كينغ", room_suite_a3: "شرفة بإطلالة على البحر", room_suite_a4: "فطور مشمول",
      room_deluxe_name: "غرفة ديلوكس",
      room_deluxe_desc: "غرفة بمساحة 38 م² مليئة بالضوء والهدوء، مع شرفة خاصة وحوض استحمام وإطلالة مباشرة على البحر.",
      room_deluxe_a1: "شرفة خاصة", room_deluxe_a2: "حوض استحمام", room_deluxe_a3: "سرير كوين", room_deluxe_a4: "فطور مشمول",
      room_superior_name: "غرفة سوبيريور",
      room_superior_desc: "غرفة مشرقة بمساحة 30 م² مع شرفة مظللة ودش مطري وإطلالة جانبية على الكالديرا.",
      room_superior_a1: "شرفة مظللة", room_superior_a2: "دش مطري", room_superior_a3: "سرير كوين", room_superior_a4: "فطور مشمول",
      room_classic_name: "غرفة كلاسيك",
      room_classic_desc: "غرفة سيكلادية مريحة بمساحة 24 م² مع فناء حديقة، مثالية للأزواج المسافرين بأمتعة خفيفة.",
      room_classic_a1: "فناء حديقة", room_classic_a2: "سرير مزدوج", room_classic_a3: "تكييف هواء", room_classic_a4: "فطور مشمول",
      per_night: "درهم / ليلة", book_btn: "احجز",
      rooms_note: "جميع الأسعار تشمل الفطور والواي فاي والضرائب، باستثناء ضريبة المدينة وقدرها 20 درهمًا للشخص الواحد في الليلة، كما تظهر في ملخص حجزك.",
      amen_eyebrow: "المرافق", amen_h2: "كل شيء مُعتنى به",
      amen_sub: "وسائل راحة صغيرة، مُتقَنة — لتبقى أيامك بطيئة وسهلة.",
      amen_1: "مسبح لا متناهٍ", amen_1_d: "مُدفَّأ، بإطلالة على البحر، مفتوح من الشروق إلى الغروب",
      amen_2: "سبا وعافية", amen_2_d: "طقوس بزيت الزيتون في غرفة سبا بإطلالة على البحر",
      amen_3: "شرفة الفطور", amen_3_d: "بوفيه إيجي يُقدَّم حتى 11:30",
      amen_4: "واي فاي مجاني", amen_4_d: "ألياف سريعة في كل غرفة وشرفة",
      amen_5: "مواصلات المطار", amen_5_d: "استقبال وتوصيل مجانيان، ليلًا ونهارًا",
      amen_6: "الوصول إلى الشاطئ", amen_6_d: "خليج هادئ على بُعد خمس دقائق أسفل الفندق",
      amen_7: "كونسيرج 24 ساعة", amen_7_d: "قوارب وطاولات وجولات في القرية، نرتّبها لك",
      amen_8: "بار وصالة", amen_8_d: "نبيذ سانتوريني وكوكتيلات الغروب",
      book_eyebrow: "احجز إقامتك", book_h2: "احجز<br>قطعة من الزرقة",
      book_p: "اختر تواريخك وغرفتك — وسيتحدّث سعرك فورًا، بما في ذلك ضريبة المدينة. لا يتم خصم أي مبلغ الآن؛ نؤكد كل حجز عبر البريد الإلكتروني خلال 24 ساعة.",
      book_li1: "إلغاء مجاني حتى 7 أيام قبل الوصول",
      book_li2: "الوصول من <span dir=\"ltr\">15:00</span> · المغادرة حتى <span dir=\"ltr\">11:00</span>",
      book_li3: "ضريبة المدينة: 20 درهمًا / للشخص / لليلة",
      book_contact_pre: "تفضّل التحدث؟ اتصل على", book_contact_or: "أو راسلنا على",
      f_checkin: "الوصول", f_checkout: "المغادرة", f_guests: "الضيوف", f_room: "نوع الغرفة",
      f_name: "الاسم الكامل", f_name_ph: "مثال: سارة العمراني", f_email: "البريد الإلكتروني",
      f_submit: "تأكيد طلب الحجز",
      f_fineprint: "لا دفع الآن. سنرسل تأكيدك عبر البريد الإلكتروني خلال 24 ساعة.",
      sum_rate: "سعر الغرفة", sum_tax: "ضريبة المدينة (20 درهمًا / للشخص / لليلة)",
      sum_total: "المجموع", sum_choose: "اختر تواريخك لعرض المجموع.",
      sum_order: "يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.",
      suc_title: "شكرًا لك،", suc_p1: "تم استلام طلب حجزك. التأكيد في طريقه إليك على",
      suc_room: "الغرفة", suc_dates: "التواريخ", suc_guests: "الضيوف", suc_nights: "الليالي",
      suc_total: "المجموع", suc_ref: "مرجع الحجز:", suc_again: "قم بحجز آخر",
      din_eyebrow: "المطعم", din_h2: "ثالاسا — عشاء<br>فوق الماء",
      din_p: "يقدّم مطعمنا على الشرفة أشهر أطباق بحر إيجه بلمسة عصرية: أخطبوط مشوي، وكفتيدس الطماطم، وسمك طازج، ونبيذ سانتوريني يُسكب مع غروب الشمس.",
      din_b1: "الفطور", din_b1_s: "<span dir=\"ltr\">07:30 – 11:30</span> · بوفيه على الشرفة",
      din_b2: "الغداء", din_b2_s: "<span dir=\"ltr\">12:30 – 16:00</span> · أطباق إيجي خفيفة",
      din_b3: "العشاء", din_b3_s: "<span dir=\"ltr\">19:00 – 23:00</span> · مطعم ثالاسا",
      din_cta: "احجز طاولة مع إقامتك",
      exp_eyebrow: "التجارب", exp_h2: "أيام من البحر والضوء",
      exp_sub: "ثلاث طرق لتعيش الجزيرة — جميعها قابلة للحجز في الاستقبال.",
      exp1_title: "رحلة قارب شراعي عند الغروب",
      exp1_desc: "أبحر في الكالديرا في الساعة الذهبية، واسبح في ينابيع دافئة، وتناول العشاء على متن القارب بينما تتوهج سانتوريني.",
      exp1_meta: "5 ساعات · ابتداءً من 1,100 درهم / للشخص",
      exp2_title: "طقس المسبح والسبا",
      exp2_desc: "بعد ظهيرة بطيئة بجانب المسبح اللا متناهي، يليها تدليك بزيت الزيتون في غرفة السبا المطلة على البحر.",
      exp2_meta: "نصف يوم · ابتداءً من 650 درهمًا / للشخص",
      exp3_title: "جولة في قرية أويا",
      exp3_desc: "جولة صباحية بمرشد بين القباب الزرقاء والأزقة البيضاء، تنتهي بقهوة فوق الكالديرا.",
      exp3_meta: "3 ساعات · ابتداءً من 320 درهمًا / للشخص",
      exp_link: "أضفها إلى إقامتك",
      gal_eyebrow: "المعرض", gal_h2: "أزرق، وأبيض، وما بينهما",
      gal_sub: "المس أي صورة لعرضها بملء الشاشة.",
      gal_cap1: "القرية، من شرفتك", gal_cap2: "المسبح اللا متناهي",
      gal_cap3: "جناح بإطلالة على البحر", gal_cap4: "غرفة ديلوكس",
      gal_cap5: "عشاء في الساعة الذهبية", gal_cap6: "صباح بجانب الماء",
      gal_cap7: "بحر إيجه، عن قرب",
      testi_eyebrow: "كلمات الضيوف", testi_h2: "ماذا يقول ضيوفنا",
      testi1_q: "«كنا نستيقظ على البحر كل صباح. جناح الإطلالة على البحر يستحق كل درهم — الشرفة عند الغروب لا تُنسى.»",
      testi1_meta: "الدار البيضاء · جناح بإطلالة على البحر",
      testi2_q: "«هادئ، ومشرق، ولطيف جدًا. فطور على الشرفة، وسباحة، ثم جولة في القرية — شهر عسل بطيء ومثالي.»",
      testi2_meta: "الرباط · غرفة ديلوكس",
      testi3_q: "«كانت رحلة القارب الشراعي التي حجزها لنا الفندق أبرز ما في رحلتنا. وتذكّر الموظفون أسماءنا منذ اليوم الأول.»",
      testi3_meta: "لندن · غرفة سوبيريور",
      loc_eyebrow: "اعثر علينا", loc_h2: "أويا، سانتوريني —<br>فوق الكالديرا",
      loc_p: "طريق الكالديرا 12، أويا، سانتوريني 847 02، اليونان. على بُعد خمس عشرة دقيقة من المطار، ودقيقتين سيرًا على الأقدام من قباب القرية الزرقاء — وبعيدًا عن الضجيج مدى الحياة.",
      loc_hours: "الاستقبال مفتوح 24 ساعة", loc_maps: "عرض على خرائط Google",
      foot_tagline: "والبحرُ في عينيك.<br>ملاذ مشرق في بحر إيجه، في سانتوريني.<br>اعثر على أفقك الخاص.",
      foot_loc_h: "الموقع", foot_contact_h: "اتصل بنا", foot_explore_h: "اكتشف",
      foot_rights: "© 2026 فندق أزور، سانتوريني. جميع الحقوق محفوظة.",
      foot_times: "الوصول <span dir=\"ltr\">15:00</span> · المغادرة <span dir=\"ltr\">11:00</span>",
      err_past: "لا يمكن أن يكون تاريخ الوصول في الماضي. يرجى اختيار اليوم أو تاريخ لاحق.",
      err_order: "يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول. يرجى اختيار تاريخ مغادرة لاحق.",
      err_dates: "يرجى اختيار تاريخي الوصول والمغادرة.",
      err_name: "يرجى إدخال اسمك الكامل.",
      err_email: "يرجى إدخال بريد إلكتروني صحيح حتى نتمكن من إرسال تأكيدك.",
      night: "ليلة", nights: "ليالٍ", guest: "ضيف", guests: "ضيوف",
      per_night_word: "ليلة", tax_word: "ضريبة المدينة"
    }
  };

  var currentLang = "en";
  try {
    var saved = window.localStorage.getItem(LANG_KEY);
    if (saved && LANGS.indexOf(saved) !== -1) currentLang = saved;
  } catch (e) { /* storage unavailable: stay on English */ }

  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return (dict[key] !== undefined) ? dict[key] : I18N.en[key];
  }

  function roomName(key) { return t("room_" + key + "_name"); }

  function guestLabel(n) {
    if (currentLang === "ar") {
      if (n === 1) return "1 ضيف";
      if (n === 2) return "2 ضيفان";
      return n + " ضيوف";
    }
    return n + " " + (n === 1 ? t("guest") : t("guests"));
  }

  function nightLabel(n) {
    return n + " " + (n === 1 ? t("night") : t("nights"));
  }

  /* ---------- Language switching ---------- */
  function buildGuestOptions(select, keepValue) {
    var prev = keepValue !== undefined ? keepValue : select.value;
    select.innerHTML = "";
    [1, 2, 3, 4].forEach(function (n) {
      var opt = document.createElement("option");
      opt.value = String(n);
      opt.textContent = guestLabel(n);
      select.appendChild(opt);
    });
    select.value = prev || "2";
  }

  function buildRoomOptions(select, keepValue) {
    var prev = keepValue !== undefined ? keepValue : select.value;
    select.innerHTML = "";
    ["suite", "deluxe", "superior", "classic"].forEach(function (key) {
      var opt = document.createElement("option");
      opt.value = key;
      opt.textContent = roomName(key) + " — " + formatMAD(ROOM_PRICES[key]) + "/" + t("per_night_word");
      select.appendChild(opt);
    });
    select.value = prev || "deluxe";
  }

  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? "rtl" : "ltr";
    document.title = t("title");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n"));
      if (val === undefined) return;
      if (val.indexOf("<") !== -1) el.innerHTML = val; else el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n-html"));
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n-ph"));
      if (val !== undefined) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll(".lang-option").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    var langCode = document.getElementById("langCode");
    if (langCode) langCode.textContent = lang.toUpperCase();

    var guests = document.getElementById("guests");
    var roomType = document.getElementById("roomType");
    var barGuests = document.getElementById("barGuests");
    var barRoom = document.getElementById("barRoom");
    if (guests) buildGuestOptions(guests);
    if (roomType) buildRoomOptions(roomType);
    if (barGuests) buildGuestOptions(barGuests);
    if (barRoom) buildRoomOptions(barRoom);

    updateSummary();
  }

  /* ---------- Language dropdown ---------- */
  var langSwitch = document.getElementById("langSwitch");
  var langToggle = document.getElementById("langToggle");
  function closeLangMenu() {
    if (!langSwitch) return;
    langSwitch.classList.remove("open");
    if (langToggle) langToggle.setAttribute("aria-expanded", "false");
  }
  if (langToggle && langSwitch) {
    langToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = langSwitch.classList.toggle("open");
      langToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  document.querySelectorAll(".lang-option").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
      closeLangMenu();
    });
  });
  document.addEventListener("click", function (e) {
    if (langSwitch && !langSwitch.contains(e.target)) closeLangMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLangMenu();
  });

  /* ---------- Mobile hamburger menu ---------- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      hamburger.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", open ? "true" : "false");
      hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Booking engine ---------- */
  var form = document.getElementById("bookingForm");
  var success = document.getElementById("bookingSuccess");
  var checkin = document.getElementById("checkin");
  var checkout = document.getElementById("checkout");
  var guests = document.getElementById("guests");
  var roomType = document.getElementById("roomType");
  var guestName = document.getElementById("guestName");
  var guestEmail = document.getElementById("guestEmail");
  var formError = document.getElementById("formError");
  var summaryRate = document.getElementById("summaryRate");
  var summaryTax = document.getElementById("summaryTax");
  var summaryTotal = document.getElementById("summaryTotal");
  var summaryNights = document.getElementById("summaryNights");

  var barCheckin = document.getElementById("barCheckin");
  var barCheckout = document.getElementById("barCheckout");
  var barGuests = document.getElementById("barGuests");
  var barRoom = document.getElementById("barRoom");
  var barForm = document.getElementById("barForm");

  function toISODate(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseDate(value) {
    if (!value) return null;
    var parts = value.split("-");
    if (parts.length !== 3) return null;
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return isNaN(date.getTime()) ? null : date;
  }

  var DATE_LOCALES = { en: "en-GB", fr: "fr-FR", ar: "ar-u-nu-latn" };
  function formatDateLong(date) {
    return date.toLocaleDateString(DATE_LOCALES[currentLang] || "en-GB",
      { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function formatMAD(n) {
    return "\u2066" + n.toLocaleString("en-US") + " MAD" + "\u2069"; /* LRI/PDI keep "N MAD" ordered inside RTL text */
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var todayISO = toISODate(today);
  var defaultIn = new Date(today); defaultIn.setDate(today.getDate() + 1);
  var defaultOut = new Date(today); defaultOut.setDate(today.getDate() + 4);

  [checkin, checkout, barCheckin, barCheckout].forEach(function (input) {
    if (input) input.min = todayISO;
  });
  checkin.value = toISODate(defaultIn);
  checkout.value = toISODate(defaultOut);
  barCheckin.value = toISODate(defaultIn);
  barCheckout.value = toISODate(defaultOut);

  function nightsBetween(start, end) {
    return Math.round((end.getTime() - start.getTime()) / 86400000);
  }

  function updateSummary() {
    var start = parseDate(checkin.value);
    var end = parseDate(checkout.value);
    var price = ROOM_PRICES[roomType.value] || 0;
    var guestCount = parseInt(guests.value, 10) || 0;

    if (!start || !end) {
      summaryRate.textContent = formatMAD(price) + " × 0 " + t("nights");
      summaryTax.textContent = "0 MAD";
      summaryTotal.textContent = "—";
      summaryNights.textContent = t("sum_choose");
      return { nights: 0, total: 0, roomTotal: 0, tax: 0 };
    }

    var nights = nightsBetween(start, end);
    if (nights <= 0) {
      summaryRate.textContent = formatMAD(price) + " × 0 " + t("nights");
      summaryTax.textContent = "0 MAD";
      summaryTotal.textContent = "—";
      summaryNights.textContent = t("sum_order");
      return { nights: 0, total: 0, roomTotal: 0, tax: 0 };
    }

    var roomTotal = price * nights;
    var tax = CITY_TAX_PER_PERSON_NIGHT * guestCount * nights;
    var total = roomTotal + tax;
    summaryRate.textContent = formatMAD(price) + " × " + nightLabel(nights) + " = " + formatMAD(roomTotal);
    summaryTax.textContent = formatMAD(tax);
    summaryTotal.textContent = formatMAD(total);
    summaryNights.textContent = nightLabel(nights) + " · " + guestLabel(guestCount) + " · " + roomName(roomType.value);
    return { nights: nights, total: total, roomTotal: roomTotal, tax: tax };
  }

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
    formError.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  function markInvalid(input, invalid) {
    input.classList.toggle("invalid", invalid);
  }

  function syncCheckoutMin() {
    var start = parseDate(checkin.value);
    if (start) {
      var minOut = new Date(start); minOut.setDate(start.getDate() + 1);
      checkout.min = toISODate(minOut);
      barCheckout.min = toISODate(minOut);
      var end = parseDate(checkout.value);
      if (!end || end.getTime() <= start.getTime()) {
        checkout.value = toISODate(minOut);
        barCheckout.value = toISODate(minOut);
      }
    }
  }

  checkin.addEventListener("change", function () {
    syncCheckoutMin();
    barCheckin.value = checkin.value;
    markInvalid(checkin, false);
    clearError();
    updateSummary();
  });

  checkout.addEventListener("change", function () {
    barCheckout.value = checkout.value;
    markInvalid(checkout, false);
    clearError();
    updateSummary();
  });

  guests.addEventListener("change", function () {
    barGuests.value = guests.value;
    updateSummary();
  });
  roomType.addEventListener("change", function () {
    barRoom.value = roomType.value;
    updateSummary();
  });

  /* Sticky booking bar: push its values into the form and jump to it. */
  barForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (barCheckin.value) checkin.value = barCheckin.value;
    if (barCheckout.value) checkout.value = barCheckout.value;
    guests.value = barGuests.value;
    roomType.value = barRoom.value;
    syncCheckoutMin();
    clearError();
    updateSummary();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    guestName.focus({ preventScroll: true });
  });

  /* Room card "Book" buttons: pre-select the room and jump to the form. */
  document.querySelectorAll(".book-room").forEach(function (btn) {
    btn.addEventListener("click", function () {
      roomType.value = btn.getAttribute("data-room");
      barRoom.value = roomType.value;
      updateSummary();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      guestName.focus({ preventScroll: true });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var start = parseDate(checkin.value);
    var end = parseDate(checkout.value);
    var name = guestName.value.trim();
    var email = guestEmail.value.trim();
    var valid = true;

    if (!start) { markInvalid(checkin, true); valid = false; }
    if (!end) { markInvalid(checkout, true); valid = false; }
    if (start && start.getTime() < today.getTime()) {
      markInvalid(checkin, true);
      showError(t("err_past"));
      return;
    }
    if (start && end && end.getTime() <= start.getTime()) {
      markInvalid(checkout, true);
      showError(t("err_order"));
      return;
    }
    if (!valid) {
      showError(t("err_dates"));
      return;
    }
    if (name.length < 2) {
      markInvalid(guestName, true);
      showError(t("err_name"));
      guestName.focus();
      return;
    }
    markInvalid(guestName, false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      markInvalid(guestEmail, true);
      showError(t("err_email"));
      guestEmail.focus();
      return;
    }
    markInvalid(guestEmail, false);

    var calc = updateSummary();
    var ref = "AZUR-" + String(Math.floor(100000 + Math.random() * 900000));

    document.getElementById("successName").textContent = name.split(" ")[0];
    document.getElementById("successEmail").textContent = email;
    document.getElementById("successRoom").textContent = roomName(roomType.value);
    document.getElementById("successDates").textContent = formatDateLong(start) + (currentLang === "ar" ? " ← " : " → ") + formatDateLong(end);
    document.getElementById("successGuests").textContent = guestLabel(parseInt(guests.value, 10));
    document.getElementById("successNights").textContent = nightLabel(calc.nights);
    document.getElementById("successTotal").textContent = formatMAD(calc.total) + " (incl. " + formatMAD(calc.tax) + " " + t("tax_word") + ")";
    document.getElementById("successRef").textContent = ref;

    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  var newBookingBtn = document.getElementById("newBookingBtn");
  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", function () {
      form.reset();
      [checkin, checkout, guests, roomType, guestName, guestEmail].forEach(function (input) {
        markInvalid(input, false);
      });
      clearError();
      checkin.value = toISODate(defaultIn);
      checkout.value = toISODate(defaultOut);
      barCheckin.value = toISODate(defaultIn);
      barCheckout.value = toISODate(defaultOut);
      checkout.min = todayISO;
      barCheckout.min = todayISO;
      buildGuestOptions(guests, "2");
      buildRoomOptions(roomType, "deluxe");
      buildGuestOptions(barGuests, "2");
      buildRoomOptions(barRoom, "deluxe");
      updateSummary();
      success.hidden = true;
      form.hidden = false;
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- Gallery lightbox ---------- */
  var figures = Array.prototype.slice.call(document.querySelectorAll(".gallery-grid figure"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var lbCounter = document.getElementById("lbCounter");
  var lbIndex = 0;

  function openLightbox(i) {
    lbIndex = (i + figures.length) % figures.length;
    var fig = figures[lbIndex];
    var img = fig.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = fig.querySelector("figcaption").textContent;
    lbCounter.textContent = (lbIndex + 1) + " / " + figures.length;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    openLightbox(lbIndex + dir);
  }

  figures.forEach(function (fig, i) {
    fig.setAttribute("tabindex", "0");
    fig.setAttribute("role", "button");
    fig.addEventListener("click", function () { openLightbox(i); });
    fig.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () { stepLightbox(-1); });
  document.getElementById("lbNext").addEventListener("click", function () { stepLightbox(1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(document.documentElement.dir === "rtl" ? 1 : -1);
    if (e.key === "ArrowRight") stepLightbox(document.documentElement.dir === "rtl" ? -1 : 1);
  });

  /* ---------- Init ---------- */
  applyLang(currentLang);
})();
