/* AMARA CAFÉ — menu, cart, checkout, nav, open-hours, reveal, trilingual (EN/FR/AR) */
'use strict';

/* ---------- I18N (Azur pattern: lang-switch, data-i18n, localStorage key) ---------- */
var LANG_KEY = 'amara-lang';
var LANGS = ['en', 'fr', 'ar'];
var RTL = { ar: true };

var I18N = {
  en: {
    title: 'AMARA CAFÉ — Modern Coffee in Fès',
    meta_desc: 'Amara Café — modern coffee, mint tea, fresh breakfast and pastries in Fès, Morocco. Order online, free delivery over 150 MAD.',
    nav_home: 'Home', nav_craft: 'Our Craft', nav_menu: 'Menu', nav_gallery: 'Gallery',
    nav_reviews: 'Reviews', nav_visit: 'Visit Us', cart_btn: 'Order',
    hero_eyebrow: 'Fès · Morocco — Est. 2021',
    hero_title: 'Modern<br><em>Coffee.</em>',
    hero_sub: 'Slow mornings, honest beans, and a warm table waiting for you — right in the heart of Fès.',
    hero_cta_menu: 'See the Menu →', hero_cta_find: 'Find Us',
    stat1: 'menu favourites', stat2: 'open every morning', stat3: 'free delivery over',
    hero_card_label: "Today's signature", hero_add: 'Add to order',
    marq1: 'Freshly roasted beans', marq2: 'Baked at dawn',
    marq3: 'Mint tea, poured high', marq4: 'Free delivery over 150 MAD',
    about_caption: 'Our room on Avenue Hassan II — natural light, warm wood, quiet corners.',
    about_eyebrow: 'Our Craft',
    about_h2: 'A little café with <em>a big heart.</em>',
    about_p1: 'Amara started with one simple idea: a place in Fès where good coffee and good company meet. No rush, no noise — just warm light, honest food, and baristas who remember your order.',
    about_p2: 'From our signature nouss-nouss to mint tea poured the Moroccan way, everything on the menu is made to be shared, slowly, with the people you love.',
    step1_t: '01 — Roasted weekly', step1_d: 'Single-origin beans, roasted in small batches in Fès.',
    step2_t: '02 — Baked at dawn', step2_d: 'Croissants, msemen and cakes, warm from our own oven.',
    step3_t: '03 — Poured with care', step3_d: 'Every cup finished by hand, every time.',
    about_cta: 'Explore the Menu',
    sig_eyebrow: 'The Signature',
    sig_h2: 'The cup Fès <em>comes back for.</em>',
    sig_p: 'Our nouss-nouss is half espresso, half silky hot milk — the Moroccan classic, done the Amara way: double shot, milk steamed to a soft shine, served in a warm cup with a small piece of today\'s cake on the side.',
    sig_price: 'Nouss-Nouss — <strong>16 MAD</strong>',
    sig_add: 'Add Nouss-Nouss to my order',
    menu_eyebrow: 'Our Menu',
    menu_h2: 'Something for <em>every craving.</em>',
    menu_sub: 'Tap a category, add your favourites, and check out in seconds. Prices in Moroccan dirhams (MAD), tax included.',
    tab_all: 'All', tab_coffee: 'Coffee', tab_tea: 'Tea & Juices', tab_breakfast: 'Breakfast', tab_pastries: 'Pastries',
    menu_note: 'Delivery 15 MAD · Free delivery on orders over 150 MAD · Pickup is always free. Ask our baristas about today\'s special — it changes every morning.',
    gal_eyebrow: 'Gallery', gal_h2: 'Life at <em>Amara.</em>',
    gal_cap1: 'The morning pour', gal_cap2: 'Good company', gal_cap3: 'The quiet corner',
    gal_cap4: 'Coffee & pastry', gal_cap5: 'The terrace', gal_cap6: 'Slow mornings, warm light',
    rev_eyebrow: 'What People Say', rev_h2: 'Loved by <em>Fès.</em>',
    rev1_q: '"The best cappuccino in Fès, honestly. Quiet, warm, and the croissants are still warm at 9am. My morning office."',
    rev1_name: '— Salma B.', rev1_loc: '· Fès',
    rev2_q: '"I ordered breakfast for the whole family — msemen, orange juice, mint tea. Delivered hot in 25 minutes. Perfect."',
    rev2_name: '— Youssef E.', rev2_loc: '· Fès',
    rev3_q: '"A beautiful little café. The avocado smoothie is my favourite, and the staff always remember my name."',
    rev3_name: '— Claire M.', rev3_loc: '· Visiting from France',
    visit_eyebrow: 'Hours & Location', visit_h2: 'Come say <em>hello.</em>',
    hours_monfri: 'Monday – Friday', hours_sat: 'Saturday', hours_sun: 'Sunday',
    visit_maps: 'Open in Google Maps',
    cta_h2: 'Hungry? Thirsty? <em>We are open.</em>',
    cta_p: 'Order online now or walk in — the coffee is already brewing.',
    cta_btn: 'Order Now',
    foot_tagline: 'Modern coffee, honest food, and a warm table in the heart of Fès.',
    foot_explore: 'Explore', foot_visit: 'Visit', foot_contact: 'Contact', foot_order: 'Order Online',
    foot_visit_p: 'Avenue Hassan II<br>Fès, Morocco<br>Mon–Fri 7–22 · Sat 8–23 · Sun 8–21',
    foot_rights: '© 2026 Amara Café, Fès — All rights reserved.',
    drawer_title: 'Your Order',
    cart_empty: 'Your order is empty.<br>Add something tasty from the menu!',
    each: 'each',
    form_title: 'Delivery Details',
    type_delivery: 'Delivery · 15 MAD', type_pickup: 'Pickup · Free',
    f_name: 'Full name', f_name_ph: 'e.g. Mohamed Gaouzi',
    f_phone: 'Phone', f_phone_ph: 'e.g. 06 12 34 56 78',
    f_address: 'Delivery address', f_address_ph: 'Street, neighbourhood, Fès',
    f_pickup_name: 'Your name for pickup ', f_pickup_ph: 'Not needed for pickup',
    f_note: 'Note for the café', f_optional: '(optional)', f_note_ph: 'e.g. No sugar, please',
    err_empty: 'Your order is empty — add something from the menu first.',
    err_name: 'Please enter your full name.',
    err_phone: 'Please enter a valid phone number (at least 9 digits).',
    err_address: 'Please enter your full delivery address.',
    place_order: 'Place Order — {total}', btn_empty: 'Your order is empty',
    sum_subtotal: 'Subtotal', sum_delivery: 'Delivery', sum_pickup: 'Pickup',
    sum_total: 'Total', sum_free: 'FREE',
    note_free: 'Free delivery on orders over 150 MAD.',
    note_pickup: 'Pickup at Avenue Hassan II, Fès — ready in about 20 minutes.',
    note_unlocked: '🎉 You unlocked FREE delivery!',
    note_add_more: 'Free delivery on orders over 150 MAD — add {amount} more.',
    toast_added: '{name} added to your order ✓',
    toast_confirmed: 'Order confirmed — thank you! ✓',
    suc_title: 'Thank you,', suc_p1: 'Your order', suc_p2: 'is confirmed.',
    suc_total_l: 'Total:', suc_call: 'We will call you at',
    suc_call2: 'to confirm, and deliver to:',
    suc_pickup_addr: 'Pickup at Amara Café, Avenue Hassan II, Fès',
    suc_new: 'Start a New Order',
    badge_open: 'Open now · until {h}:00', badge_closed: 'Closed · opens {h}:00',
    today_open: 'Today ({day}) we are open until {h}:00.',
    today_closed: 'Today ({day}) we open at {h}:00.',
    day_sunday: 'Sunday', day_monday: 'Monday', day_tuesday: 'Tuesday',
    day_wednesday: 'Wednesday', day_thursday: 'Thursday', day_friday: 'Friday', day_saturday: 'Saturday',
    cat_coffee: 'Coffee', cat_tea: 'Tea & Juices', cat_breakfast: 'Breakfast', cat_pastries: 'Pastries',
    add_btn: 'Add to order',
    aria_cart: 'Open your order', aria_menu: 'Open menu', aria_close: 'Close order',
    aria_dec: 'Decrease quantity', aria_inc: 'Increase quantity',
    item_1_name: 'Espresso', item_1_desc: 'A short, strong shot of our house-roast single origin.',
    item_2_name: 'Cappuccino', item_2_desc: 'Espresso, steamed milk and a thick cloud of foam.',
    item_3_name: 'Nouss-Nouss', item_3_desc: 'The Moroccan classic — half coffee, half hot milk.',
    item_4_name: 'Latte', item_4_desc: 'Silky steamed milk over a double shot, lightly sweet.',
    item_5_name: 'Mocha', item_5_desc: 'Espresso, chocolate and steamed milk, topped with cream.',
    item_6_name: 'Mint Tea', item_6_desc: 'Fresh mint and green tea, poured high the Moroccan way.',
    item_7_name: 'Orange Juice', item_7_desc: 'Freshly squeezed oranges, served cold. (Juices & drinks)',
    item_8_name: 'Avocado Smoothie', item_8_desc: 'Avocado, milk, almonds and a touch of honey. (Juices & drinks)',
    item_9_name: 'Breakfast', item_9_desc: 'Msemen, eggs, cheese, olives, honey, orange juice & mint tea.',
    item_10_name: 'Msemen', item_10_desc: 'Warm flaky Moroccan pancake, served with honey or cheese.',
    item_11_name: 'Croissant', item_11_desc: 'Buttery, flaky, baked in-house every morning.',
    item_12_name: 'Cake', item_12_desc: 'Cake of the day — ask your server for today’s flavour.'
  },
  fr: {
    title: 'AMARA CAFÉ — Café moderne à Fès',
    meta_desc: 'Amara Café — café moderne, thé à la menthe, petit-déjeuner frais et pâtisseries à Fès, Maroc. Commandez en ligne, livraison offerte dès 150 MAD.',
    nav_home: 'Accueil', nav_craft: 'Savoir-faire', nav_menu: 'Carte', nav_gallery: 'Galerie',
    nav_reviews: 'Avis', nav_visit: 'Nous trouver', cart_btn: 'Commander',
    hero_eyebrow: 'Fès · Maroc — Depuis 2021',
    hero_title: 'Café<br><em>moderne.</em>',
    hero_sub: 'Des matins tranquilles, des grains honnêtes et une table chaleureuse qui vous attend — au cœur de Fès.',
    hero_cta_menu: 'Voir le menu →', hero_cta_find: 'Nous trouver',
    stat1: 'favoris du menu', stat2: 'ouvert chaque matin', stat3: 'livraison offerte dès',
    hero_card_label: 'La signature du jour', hero_add: 'Ajouter à la commande',
    marq1: 'Grains fraîchement torréfiés', marq2: 'Cuit à l’aube',
    marq3: 'Thé à la menthe, versé de haut', marq4: 'Livraison offerte dès 150 MAD',
    about_caption: 'Notre salle sur l’avenue Hassan II — lumière naturelle, bois chaleureux, coins tranquilles.',
    about_eyebrow: 'Notre savoir-faire',
    about_h2: 'Un petit café au <em>grand cœur.</em>',
    about_p1: 'Amara est née d’une idée simple : un endroit à Fès où le bon café rencontre les bonnes compagnies. Sans précipitation, sans bruit — juste une lumière chaude, une cuisine honnête et des baristas qui se souviennent de votre commande.',
    about_p2: 'De notre nouss-nouss signature au thé à la menthe versé à la marocaine, tout sur la carte est fait pour être partagé, lentement, avec les gens que vous aimez.',
    step1_t: '01 — Torréfié chaque semaine', step1_d: 'Grains d’origine unique, torréfiés en petites quantités à Fès.',
    step2_t: '02 — Cuit à l’aube', step2_d: 'Croissants, msemen et gâteaux, chauds, sortis de notre propre four.',
    step3_t: '03 — Versé avec soin', step3_d: 'Chaque tasse est terminée à la main, à chaque fois.',
    about_cta: 'Découvrir le menu',
    sig_eyebrow: 'La signature',
    sig_h2: 'La tasse pour laquelle Fès <em>revient.</em>',
    sig_p: 'Notre nouss-nouss, c’est moitié espresso, moitié lait chaud et soyeux — le classique marocain, façon Amara : double dose, lait chauffé à la vapeur jusqu’à obtenir un bel éclat, servi dans une tasse chaude avec un petit morceau du gâteau du jour en accompagnement.',
    sig_price: 'Nouss-Nouss — <strong>16 MAD</strong>',
    sig_add: 'Ajouter le Nouss-Nouss à ma commande',
    menu_eyebrow: 'Notre carte',
    menu_h2: 'De quoi satisfaire <em>toutes les envies.</em>',
    menu_sub: 'Choisissez une catégorie, ajoutez vos favoris et commandez en quelques secondes. Prix en dirhams marocains (MAD), taxes incluses.',
    tab_all: 'Tout', tab_coffee: 'Café', tab_tea: 'Thé & Jus', tab_breakfast: 'Petit-déjeuner', tab_pastries: 'Pâtisseries',
    menu_note: 'Livraison 15 MAD · Livraison offerte dès 150 MAD · Le retrait est toujours gratuit. Demandez à nos baristas la spécialité du jour — elle change chaque matin.',
    gal_eyebrow: 'Galerie', gal_h2: 'La vie chez <em>Amara.</em>',
    gal_cap1: 'La verse du matin', gal_cap2: 'Bonne compagnie', gal_cap3: 'Le coin tranquille',
    gal_cap4: 'Café et pâtisserie', gal_cap5: 'La terrasse', gal_cap6: 'Des matins lents, une lumière chaude',
    rev_eyebrow: 'Ce qu’on dit de nous', rev_h2: 'Aimé par <em>Fès.</em>',
    rev1_q: '« Le meilleur cappuccino de Fès, honnêtement. Calme, chaleureux, et les croissants sont encore chauds à 9h. Mon bureau du matin. »',
    rev1_name: '— Salma B.', rev1_loc: '· Fès',
    rev2_q: '« J’ai commandé le petit-déjeuner pour toute la famille — msemen, jus d’orange, thé à la menthe. Livré chaud en 25 minutes. Parfait. »',
    rev2_name: '— Youssef E.', rev2_loc: '· Fès',
    rev3_q: '« Un très beau petit café. Le smoothie à l’avocat est mon préféré, et le personnel se souvient toujours de mon prénom. »',
    rev3_name: '— Claire M.', rev3_loc: '· En visite de France',
    visit_eyebrow: 'Horaires et adresse', visit_h2: 'Venez nous dire <em>bonjour.</em>',
    hours_monfri: 'Lundi – Vendredi', hours_sat: 'Samedi', hours_sun: 'Dimanche',
    visit_maps: 'Ouvrir dans Google Maps',
    cta_h2: 'Faim ? Soif ? <em>Nous sommes ouverts.</em>',
    cta_p: 'Commandez en ligne maintenant ou entrez — le café est déjà en train de couler.',
    cta_btn: 'Commander',
    foot_tagline: 'Café moderne, cuisine honnête et une table chaleureuse au cœur de Fès.',
    foot_explore: 'Explorer', foot_visit: 'Visiter', foot_contact: 'Contact', foot_order: 'Commander en ligne',
    foot_visit_p: 'Avenue Hassan II<br>Fès, Maroc<br>Lun–Ven 7–22 · Sam 8–23 · Dim 8–21',
    foot_rights: '© 2026 Amara Café, Fès — Tous droits réservés.',
    drawer_title: 'Votre commande',
    cart_empty: 'Votre commande est vide.<br>Ajoutez quelque chose de bon depuis le menu !',
    each: 'pièce',
    form_title: 'Détails de livraison',
    type_delivery: 'Livraison · 15 MAD', type_pickup: 'Retrait · Gratuit',
    f_name: 'Nom complet', f_name_ph: 'p. ex. Mohamed Gaouzi',
    f_phone: 'Téléphone', f_phone_ph: 'p. ex. 06 12 34 56 78',
    f_address: 'Adresse de livraison', f_address_ph: 'Rue, quartier, Fès',
    f_pickup_name: 'Votre nom pour le retrait ', f_pickup_ph: 'Pas nécessaire pour le retrait',
    f_note: 'Note pour le café', f_optional: '(facultatif)', f_note_ph: 'p. ex. Sans sucre, s’il vous plaît',
    err_empty: 'Votre commande est vide — ajoutez d’abord quelque chose depuis le menu.',
    err_name: 'Veuillez saisir votre nom complet.',
    err_phone: 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
    err_address: 'Veuillez saisir votre adresse de livraison complète.',
    place_order: 'Commander — {total}', btn_empty: 'Votre commande est vide',
    sum_subtotal: 'Sous-total', sum_delivery: 'Livraison', sum_pickup: 'Retrait',
    sum_total: 'Total', sum_free: 'GRATUIT',
    note_free: 'Livraison offerte dès 150 MAD.',
    note_pickup: 'Retrait à l’avenue Hassan II, Fès — prêt dans environ 20 minutes.',
    note_unlocked: '🎉 Vous avez débloqué la livraison GRATUITE !',
    note_add_more: 'Livraison offerte dès 150 MAD — ajoutez encore {amount}.',
    toast_added: '{name} — ajouté à votre commande ✓',
    toast_confirmed: 'Commande confirmée — merci ! ✓',
    suc_title: 'Merci,', suc_p1: 'Votre commande', suc_p2: 'est confirmée.',
    suc_total_l: 'Total :', suc_call: 'Nous vous appellerons au',
    suc_call2: 'pour confirmer, et livrer à :',
    suc_pickup_addr: 'Retrait au Café Amara, avenue Hassan II, Fès',
    suc_new: 'Commencer une nouvelle commande',
    badge_open: 'Ouvert · jusqu’à {h}h00', badge_closed: 'Fermé · ouvre à {h}h00',
    today_open: 'Aujourd’hui ({day}), nous sommes ouverts jusqu’à {h}h00.',
    today_closed: 'Aujourd’hui ({day}), nous ouvrons à {h}h00.',
    day_sunday: 'dimanche', day_monday: 'lundi', day_tuesday: 'mardi',
    day_wednesday: 'mercredi', day_thursday: 'jeudi', day_friday: 'vendredi', day_saturday: 'samedi',
    cat_coffee: 'Café', cat_tea: 'Thé & Jus', cat_breakfast: 'Petit-déjeuner', cat_pastries: 'Pâtisseries',
    add_btn: 'Ajouter à la commande',
    aria_cart: 'Ouvrir votre commande', aria_menu: 'Ouvrir le menu', aria_close: 'Fermer la commande',
    aria_dec: 'Diminuer la quantité', aria_inc: 'Augmenter la quantité',
    item_1_name: 'Espresso', item_1_desc: 'Un espresso court et intense, torréfié sur place à partir de notre origine unique.',
    item_2_name: 'Cappuccino', item_2_desc: 'Espresso, lait vapeur et un épais nuage de mousse.',
    item_3_name: 'Nouss-Nouss', item_3_desc: 'Le classique marocain — moitié café, moitié lait chaud.',
    item_4_name: 'Latte', item_4_desc: 'Lait vapeur soyeux sur un double espresso, légèrement sucré.',
    item_5_name: 'Mocha', item_5_desc: 'Espresso, chocolat et lait vapeur, surmonté de crème.',
    item_6_name: 'Thé à la menthe', item_6_desc: 'Menthe fraîche et thé vert, versé de haut à la marocaine.',
    item_7_name: 'Jus d’orange', item_7_desc: 'Oranges fraîchement pressées, servies froides. (Jus & boissons)',
    item_8_name: 'Smoothie à l’avocat', item_8_desc: 'Avocat, lait, amandes et une touche de miel. (Jus & boissons)',
    item_9_name: 'Petit-déjeuner', item_9_desc: 'Msemen, œufs, fromage, olives, miel, jus d’orange et thé à la menthe.',
    item_10_name: 'Msemen', item_10_desc: 'Crêpe marocaine feuilletée et chaude, servie avec du miel ou du fromage.',
    item_11_name: 'Croissant', item_11_desc: 'Beurré, feuilleté, cuit sur place chaque matin.',
    item_12_name: 'Gâteau du jour', item_12_desc: 'Gâteau du jour — demandez à votre serveur le parfum du jour.'
  },
  ar: {
    title: 'مقهى أمارة — قهوة عصرية في فاس',
    meta_desc: 'مقهى أمارة — قهوة عصرية وأتاي بالنعناع وفطور طازج وحلويات في فاس، المغرب. اطلب عبر الإنترنت، وتوصيل مجاني فوق 150 درهمًا.',
    nav_home: 'الرئيسية', nav_craft: 'حرفتنا', nav_menu: 'القائمة', nav_gallery: 'المعرض',
    nav_reviews: 'الآراء', nav_visit: 'زورونا', cart_btn: 'اطلب',
    hero_eyebrow: 'فاس · المغرب — منذ 2021',
    hero_title: 'قهوة<br><em>عصرية.</em>',
    hero_sub: 'صباحات هادئة، وحبوب صادقة، وطاولة دافئة بانتظارك — في قلب فاس.',
    hero_cta_menu: 'شاهد القائمة ←', hero_cta_find: 'اعثر علينا',
    stat1: 'من الأطباق المفضلة', stat2: 'يفتح كل صباح', stat3: 'توصيل مجاني فوق',
    hero_card_label: 'توقيع اليوم', hero_add: 'أضف إلى الطلب',
    marq1: 'حبوب محمّصة طازجة', marq2: 'يُخبز عند الفجر',
    marq3: 'أتاي يُصبّ من الأعلى', marq4: 'توصيل مجاني فوق 150 MAD',
    about_caption: 'قاعتنا في شارع الحسن الثاني — ضوء طبيعي وخشب دافئ وأركان هادئة.',
    about_eyebrow: 'حرفتنا',
    about_h2: 'مقهى صغير <em>بقلب كبير.</em>',
    about_p1: 'بدأت أمارة بفكرة بسيطة: مكان في فاس يجتمع فيه القهوة الجيدة والصحبة الطيبة. بلا استعجال وبلا ضجيج — فقط ضوء دافئ وطعام صادق وباريستا يتذكرون طلبك.',
    about_p2: 'من النوس-نوس الخاص بنا إلى الأتاي المصبوب على الطريقة المغربية، كل شيء في القائمة صُنع ليُشارَك ببطء مع من تحب.',
    step1_t: '01 — يُحمَّص أسبوعيًا', step1_d: 'حبوب من منشأ واحد، تُحمَّص بكميات صغيرة في فاس.',
    step2_t: '02 — يُخبز عند الفجر', step2_d: 'كرواسون ومسمن وحلويات، دافئة من فرننا الخاص.',
    step3_t: '03 — يُصبّ بعناية', step3_d: 'كل كوب يُنهى باليد، في كل مرة.',
    about_cta: 'اكتشف القائمة',
    sig_eyebrow: 'التوقيع',
    sig_h2: 'الكوب الذي <em>يعود</em> من أجله أهل فاس.',
    sig_p: 'النوس-نوس لدينا نصف إسبريسو ونصف حليب ساخن حريري — الكلاسيكية المغربية على طريقة أمارة: جرعة مزدوجة، وحليب مبخّر حتى يلمع، يُقدَّم في كوب دافئ مع قطعة صغيرة من كيك اليوم.',
    sig_price: 'نوس-نوس — <strong>16 MAD</strong>',
    sig_add: 'أضف النوس-نوس إلى طلبي',
    menu_eyebrow: 'قائمتنا',
    menu_h2: 'شيء <em>لكل شهية.</em>',
    menu_sub: 'اختر فئة، وأضف ما يعجبك، واطلب في ثوانٍ. الأسعار بالدرهم المغربي، شاملة الضرائب.',
    tab_all: 'الكل', tab_coffee: 'قهوة', tab_tea: 'أتاي وعصائر', tab_breakfast: 'فطور', tab_pastries: 'حلويات',
    menu_note: 'التوصيل 15 درهمًا · توصيل مجاني للطلبات فوق 150 درهمًا · الاستلام من المقهى مجاني دائمًا. اسأل الباريستا عن طبق اليوم — يتغير كل صباح.',
    gal_eyebrow: 'المعرض', gal_h2: 'الحياة في <em>أمارة.</em>',
    gal_cap1: 'صبّة الصباح', gal_cap2: 'صحبة طيبة', gal_cap3: 'الركن الهادئ',
    gal_cap4: 'قهوة وحلويات', gal_cap5: 'الشرفة', gal_cap6: 'صباحات بطيئة وضوء دافئ',
    rev_eyebrow: 'ماذا يقول الناس', rev_h2: 'محبوب في <em>فاس.</em>',
    rev1_q: '«أفضل كابتشينو في فاس، بصراحة. هادئ ودافئ، والكرواسون ما زال دافئًا في التاسعة صباحًا. مكتبي الصباحي.»',
    rev1_name: '— سلمى ب.', rev1_loc: '· فاس',
    rev2_q: '«طلبت الفطور لكل العائلة — مسمن وعصير برتقال وأتاي. وصل ساخنًا في 25 دقيقة. مثالي.»',
    rev2_name: '— يوسف إ.', rev2_loc: '· فاس',
    rev3_q: '«مقهى صغير جميل. سموثي الأفوكادو هو المفضل لدي، والموظفون يتذكرون اسمي دائمًا.»',
    rev3_name: '— كلير م.', rev3_loc: '· زائرة من فرنسا',
    visit_eyebrow: 'الأوقات والعنوان', visit_h2: 'تعال وقل لنا <em>مرحبًا.</em>',
    hours_monfri: 'الاثنين – الجمعة', hours_sat: 'السبت', hours_sun: 'الأحد',
    visit_maps: 'افتح في خرائط Google',
    cta_h2: 'جائع؟ عطشان؟ <em>نحن مفتوحون.</em>',
    cta_p: 'اطلب عبر الإنترنت الآن أو ادخل — القهوة تُحضَّر أصلًا.',
    cta_btn: 'اطلب الآن',
    foot_tagline: 'قهوة عصرية وطعام صادق وطاولة دافئة في قلب فاس.',
    foot_explore: 'اكتشف', foot_visit: 'زورونا', foot_contact: 'اتصل بنا', foot_order: 'اطلب عبر الإنترنت',
    foot_visit_p: 'شارع الحسن الثاني<br>فاس، المغرب<br>الاثنين–الجمعة <span dir="ltr">7–22</span> · السبت <span dir="ltr">8–23</span> · الأحد <span dir="ltr">8–21</span>',
    foot_rights: '© 2026 مقهى أمارة، فاس — جميع الحقوق محفوظة.',
    drawer_title: 'طلبك',
    cart_empty: 'طلبك فارغ.<br>أضف شيئًا لذيذًا من القائمة!',
    each: 'للقطعة',
    form_title: 'تفاصيل التوصيل',
    type_delivery: 'توصيل · \u206615 MAD\u2069', type_pickup: 'استلام · مجاني',
    f_name: 'الاسم الكامل', f_name_ph: 'مثال: محمد الغوزي',
    f_phone: 'الهاتف', f_phone_ph: 'مثال: 06 12 34 56 78',
    f_address: 'عنوان التوصيل', f_address_ph: 'الشارع، الحي، فاس',
    f_pickup_name: 'اسمك للاستلام ', f_pickup_ph: 'غير مطلوب للاستلام',
    f_note: 'ملاحظة للمقهى', f_optional: '(اختياري)', f_note_ph: 'مثال: بلا سكر، من فضلك',
    err_empty: 'طلبك فارغ — أضف شيئًا من القائمة أولًا.',
    err_name: 'يرجى إدخال اسمك الكامل.',
    err_phone: 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
    err_address: 'يرجى إدخال عنوان التوصيل الكامل.',
    place_order: 'تأكيد الطلب — {total}', btn_empty: 'طلبك فارغ',
    sum_subtotal: 'المجموع الفرعي', sum_delivery: 'التوصيل', sum_pickup: 'الاستلام',
    sum_total: 'المجموع', sum_free: 'مجاني',
    note_free: 'توصيل مجاني للطلبات فوق 150 درهمًا.',
    note_pickup: 'الاستلام من شارع الحسن الثاني، فاس — جاهز خلال 20 دقيقة تقريبًا.',
    note_unlocked: '🎉 حصلت على توصيل مجاني!',
    note_add_more: 'توصيل مجاني فوق 150 درهمًا — أضف {amount} أخرى.',
    toast_added: 'تمت إضافة {name} إلى طلبك ✓',
    toast_confirmed: 'تم تأكيد الطلب — شكرًا لك! ✓',
    suc_title: 'شكرًا لك،', suc_p1: 'طلبك', suc_p2: 'تم تأكيده.',
    suc_total_l: 'المجموع:', suc_call: 'سنتصل بك على الرقم',
    suc_call2: 'للتأكيد، والتوصيل إلى:',
    suc_pickup_addr: 'الاستلام من مقهى أمارة، شارع الحسن الثاني، فاس',
    suc_new: 'ابدأ طلبًا جديدًا',
    badge_open: 'مفتوح الآن · حتى {h}:00', badge_closed: 'مغلق · يفتح في {h}:00',
    today_open: 'اليوم ({day}) نحن مفتوحون حتى {h}:00.',
    today_closed: 'اليوم ({day}) نفتح في {h}:00.',
    day_sunday: 'الأحد', day_monday: 'الاثنين', day_tuesday: 'الثلاثاء',
    day_wednesday: 'الأربعاء', day_thursday: 'الخميس', day_friday: 'الجمعة', day_saturday: 'السبت',
    cat_coffee: 'قهوة', cat_tea: 'أتاي وعصائر', cat_breakfast: 'فطور', cat_pastries: 'حلويات',
    add_btn: 'أضف إلى الطلب',
    aria_cart: 'افتح طلبك', aria_menu: 'افتح القائمة', aria_close: 'أغلق الطلب',
    aria_dec: 'إنقاص الكمية', aria_inc: 'زيادة الكمية',
    item_1_name: 'إسبريسو', item_1_desc: 'جرعة قصيرة وقوية من قهوتنا المميزة ذات المنشأ الواحد.',
    item_2_name: 'كابتشينو', item_2_desc: 'إسبريسو وحليب مبخّر وطبقة سميكة من الرغوة.',
    item_3_name: 'نوس-نوس', item_3_desc: 'الكلاسيكية المغربية — نصف قهوة ونصف حليب ساخن.',
    item_4_name: 'لاتيه', item_4_desc: 'حليب مبخّر حريري فوق جرعة مزدوجة، بحلاوة خفيفة.',
    item_5_name: 'موكا', item_5_desc: 'إسبريسو وشوكولاتة وحليب مبخّر، مع طبقة من الكريمة.',
    item_6_name: 'أتاي بالنعناع', item_6_desc: 'نعناع طازج وشاي أخضر، يُصبّ من الأعلى على الطريقة المغربية.',
    item_7_name: 'عصير البرتقال', item_7_desc: 'برتقال طازج يُعصر في الحال ويُقدَّم باردًا. (عصائر ومشروبات)',
    item_8_name: 'سموثي الأفوكادو', item_8_desc: 'أفوكادو وحليب ولوز ولمسة من العسل. (عصائر ومشروبات)',
    item_9_name: 'فطور', item_9_desc: 'مسمن وبيض وجبن وزيتون وعسل وعصير برتقال وأتاي.',
    item_10_name: 'مسمن', item_10_desc: 'فطيرة مغربية مورّقة تُقدَّم ساخنة مع العسل أو الجبن.',
    item_11_name: 'كرواسون', item_11_desc: 'بالزبدة ومورّق، يُخبز عندنا كل صباح.',
    item_12_name: 'كيك اليوم', item_12_desc: 'كيك اليوم — اسأل النادل عن نكهة اليوم.'
  }
};

var currentLang = 'en';
try {
  var saved = window.localStorage.getItem(LANG_KEY);
  if (saved && LANGS.indexOf(saved) !== -1) currentLang = saved;
} catch (e) { /* storage unavailable: stay on English */ }

function t(key) {
  var dict = I18N[currentLang] || I18N.en;
  return (dict[key] !== undefined) ? dict[key] : I18N.en[key];
}
function tf(key, vars) {
  var s = t(key);
  Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
function itemName(item) { return t('item_' + item.id + '_name'); }
function itemDesc(item) { return t('item_' + item.id + '_desc'); }
function catLabel(cat) { return t('cat_' + cat); }

/* ---------- Menu data (prices in MAD — do not change) ---------- */
var MENU = [
  { id: 1,  name: 'Espresso',         cat: 'coffee',    price: 14, img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=900&q=80' },
  { id: 2,  name: 'Cappuccino',       cat: 'coffee',    price: 18, img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80' },
  { id: 3,  name: 'Nouss-Nouss',      cat: 'coffee',    price: 16, img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80' },
  { id: 4,  name: 'Latte',            cat: 'coffee',    price: 20, img: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=900&q=80' },
  { id: 5,  name: 'Mocha',            cat: 'coffee',    price: 22, img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=900&q=80' },
  { id: 6,  name: 'Mint Tea',         cat: 'tea',       price: 15, img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=900&q=80' },
  { id: 7,  name: 'Orange Juice',     cat: 'tea',       price: 20, img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900&q=80' },
  { id: 8,  name: 'Avocado Smoothie', cat: 'tea',       price: 28, img: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=900&q=80' },
  { id: 9,  name: 'Breakfast',        cat: 'breakfast', price: 45, img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=900&q=80' },
  { id: 10, name: 'Msemen',           cat: 'breakfast', price: 10, img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=80' },
  { id: 11, name: 'Croissant',        cat: 'pastries',  price: 12, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80' },
  { id: 12, name: 'Cake',             cat: 'pastries',  price: 25, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=80' }
];

var FREE_DELIVERY_OVER = 150;
var DELIVERY_FEE = 15;
var cart = {}; /* id -> qty */
var activeCategory = 'all';

/* ---------- Helpers ---------- */
function $(sel) { return document.querySelector(sel); }
function money(n) { return '\u2066' + n + ' MAD' + '\u2069'; } /* LRI/PDI isolates keep "N MAD" ordered inside RTL text */

var toastTimer = null;
function showToast(msg) {
  var t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
}

/* ---------- Language switching (Azur pattern) ---------- */
function applyLang(lang) {
  if (LANGS.indexOf(lang) === -1) lang = 'en';
  currentLang = lang;
  try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

  document.documentElement.lang = lang;
  document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
  document.title = t('title');
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t('meta_desc'));

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var val = t(el.getAttribute('data-i18n'));
    if (val === undefined) return;
    if (val.indexOf('<') !== -1) el.innerHTML = val; else el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var val = t(el.getAttribute('data-i18n-html'));
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
    var val = t(el.getAttribute('data-i18n-ph'));
    if (val !== undefined) el.setAttribute('placeholder', val);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    var val = t(el.getAttribute('data-i18n-aria'));
    if (val !== undefined) el.setAttribute('aria-label', val);
  });

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    var langCode = langToggle.querySelector('.lang-code');
    if (langCode) langCode.textContent = lang.toUpperCase();
  }
  document.querySelectorAll('.lang-option').forEach(function (btn) {
    var active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  updateAddressLabel();
  updateHours();
  renderMenu();
  renderCart();
}

/* ---------- Language dropdown (toggle + outside click + Escape) ---------- */
var langSwitch = document.getElementById('langSwitch');
var langToggle = document.getElementById('langToggle');
function closeLangMenu() {
  if (!langSwitch) return;
  langSwitch.classList.remove('open');
  if (langToggle) langToggle.setAttribute('aria-expanded', 'false');
}
if (langToggle) {
  langToggle.addEventListener('click', function () {
    var open = langSwitch.classList.toggle('open');
    langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
document.querySelectorAll('.lang-option').forEach(function (btn) {
  btn.addEventListener('click', function () {
    applyLang(btn.getAttribute('data-lang'));
    closeLangMenu();
  });
});
document.addEventListener('click', function (e) {
  if (langSwitch && !langSwitch.contains(e.target)) closeLangMenu();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLangMenu();
});

/* ---------- Menu rendering + tabs ---------- */
function renderMenu() {
  var grid = $('#menuGrid');
  grid.innerHTML = '';
  MENU.filter(function (item) {
      return activeCategory === 'all' || item.cat === activeCategory;
    })
    .forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'menu-card';
      card.innerHTML =
        '<div class="menu-photo"><img alt="" loading="lazy"><span class="menu-cat"></span></div>' +
        '<div class="menu-body"><h3></h3>' +
        '<p class="menu-desc"></p>' +
        '<div class="menu-foot"><span class="menu-price"></span>' +
        '<button class="add-btn" type="button"></button></div></div>';
      var img = card.querySelector('.menu-photo img');
      img.src = item.img;
      img.alt = itemName(item) + ' at Amara Café';
      card.querySelector('.menu-cat').textContent = catLabel(item.cat);
      card.querySelector('h3').textContent = itemName(item);
      card.querySelector('.menu-desc').textContent = itemDesc(item);
      card.querySelector('.menu-price').textContent = money(item.price);
      card.querySelector('.add-btn').textContent = t('add_btn');
      card.querySelector('.add-btn').addEventListener('click', function () {
        addToCart(item.id);
      });
      grid.appendChild(card);
    });
}

document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.tab').forEach(function (t) {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeCategory = tab.getAttribute('data-category');
    renderMenu();
  });
});

/* ---------- Cart ---------- */
function cartCount() {
  return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
}
function cartSubtotal() {
  return Object.keys(cart).reduce(function (sum, id) {
    var item = MENU.find(function (m) { return m.id === Number(id); });
    return sum + (item ? item.price * cart[id] : 0);
  }, 0);
}
function orderType() {
  var checked = document.querySelector('input[name="orderType"]:checked');
  return checked ? checked.value : 'delivery';
}
function deliveryFee(subtotal, count) {
  if (count === 0) return 0;
  if (orderType() === 'pickup') return 0;
  return subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  var item = MENU.find(function (m) { return m.id === id; });
  showToast(tf('toast_added', { name: itemName(item) }));
}

function setQty(id, qty) {
  if (qty <= 0) { delete cart[id]; } else { cart[id] = qty; }
  renderCart();
}

function renderCart() {
  $('#cartCount').textContent = cartCount();

  var box = $('#cartItems');
  box.innerHTML = '';
  var ids = Object.keys(cart);
  if (ids.length === 0) {
    box.innerHTML = '<p class="cart-empty">' + t('cart_empty') + '</p>';
  }
  ids.forEach(function (id) {
    var item = MENU.find(function (m) { return m.id === Number(id); });
    if (!item) return;
    var qty = cart[id];
    var row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML =
      '<div class="cart-item-info"><strong></strong><span></span></div>' +
      '<div class="qty-controls">' +
      '<button type="button" class="qty-minus" aria-label="Decrease quantity">−</button>' +
      '<span class="qty-num"></span>' +
      '<button type="button" class="qty-plus" aria-label="Increase quantity">+</button>' +
      '</div><span class="cart-item-total"></span>';
    row.querySelector('strong').textContent = itemName(item);
    row.querySelector('.cart-item-info span').textContent = money(item.price) + ' ' + t('each');
    row.querySelector('.qty-num').textContent = qty;
    row.querySelector('.cart-item-total').textContent = money(item.price * qty);
    row.querySelector('.qty-minus').setAttribute('aria-label', t('aria_dec'));
    row.querySelector('.qty-plus').setAttribute('aria-label', t('aria_inc'));
    row.querySelector('.qty-minus').addEventListener('click', function () { setQty(item.id, qty - 1); });
    row.querySelector('.qty-plus').addEventListener('click', function () { setQty(item.id, qty + 1); });
    box.appendChild(row);
  });

  var subtotal = cartSubtotal();
  var count = ids.length;
  var fee = deliveryFee(subtotal, count);
  var free = orderType() === 'pickup' || (count > 0 && subtotal >= FREE_DELIVERY_OVER);
  var total = subtotal + fee;

  $('#deliveryNote').textContent = count === 0
    ? t('note_free')
    : (orderType() === 'pickup'
      ? t('note_pickup')
      : (free
        ? t('note_unlocked')
        : tf('note_add_more', { amount: money(FREE_DELIVERY_OVER - subtotal) })));

  $('#cartSummary').innerHTML =
    '<div class="row"><span>' + t('sum_subtotal') + '</span><span>' + money(subtotal) + '</span></div>' +
    '<div class="row"><span>' + (orderType() === 'pickup' ? t('sum_pickup') : t('sum_delivery')) + '</span><span class="' + (free && count ? 'free' : '') + '">' +
    (count === 0 ? money(0) : (free ? t('sum_free') : money(fee))) + '</span></div>' +
    '<div class="row total"><span>' + t('sum_total') + '</span><span>' + money(total) + '</span></div>';

  var btn = $('#placeOrderBtn');
  btn.disabled = count === 0;
  btn.textContent = count === 0 ? t('btn_empty') : tf('place_order', { total: money(total) });
}

function updateAddressLabel() {
  var isPickup = orderType() === 'pickup';
  $('#addressLabelText').textContent = isPickup ? t('f_pickup_name') : t('f_address');
  $('#custAddress').placeholder = isPickup ? t('f_pickup_ph') : t('f_address_ph');
  $('#custAddress').disabled = isPickup;
}

document.querySelectorAll('input[name="orderType"]').forEach(function (radio) {
  radio.addEventListener('change', function () {
    updateAddressLabel();
    renderCart();
  });
});

/* ---------- Cart drawer open/close ---------- */
function openCart() {
  $('#cartDrawer').classList.add('open');
  $('#drawerOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  $('#cartDrawer').classList.remove('open');
  $('#drawerOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
$('#cartOpenBtn').addEventListener('click', openCart);
$('#cartCloseBtn').addEventListener('click', closeCart);
$('#drawerOverlay').addEventListener('click', closeCart);
$('#footerOrderBtn').addEventListener('click', function () {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});
$('#heroAddBtn').addEventListener('click', function () { addToCart(3); openCart(); });
$('#signatureAddBtn').addEventListener('click', function () { addToCart(3); openCart(); });
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeCart();
});

/* ---------- Checkout ---------- */
function validPhone(p) {
  var digits = p.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 13;
}

$('#checkoutForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = $('#custName');
  var phone = $('#custPhone');
  var address = $('#custAddress');
  var error = $('#formError');
  [name, phone, address].forEach(function (f) { f.classList.remove('invalid'); });
  error.textContent = '';

  if (cartCount() === 0) {
    error.textContent = t('err_empty');
    return;
  }
  if (name.value.trim().length < 2) {
    error.textContent = t('err_name');
    name.classList.add('invalid'); name.focus(); return;
  }
  if (!validPhone(phone.value)) {
    error.textContent = t('err_phone');
    phone.classList.add('invalid'); phone.focus(); return;
  }
  if (orderType() === 'delivery' && address.value.trim().length < 5) {
    error.textContent = t('err_address');
    address.classList.add('invalid'); address.focus(); return;
  }

  var subtotal = cartSubtotal();
  var fee = deliveryFee(subtotal, cartCount() > 0 ? 1 : 0);
  var total = subtotal + fee;
  var orderNo = 'AM-' + String(Date.now()).slice(-6);

  $('#successName').textContent = name.value.trim();
  $('#successOrderNo').textContent = '#' + orderNo;
  $('#successTotal').textContent = money(total);
  $('#successPhone').textContent = phone.value.trim();
  $('#successAddress').textContent = orderType() === 'pickup'
    ? t('suc_pickup_addr')
    : address.value.trim();

  $('#checkoutForm').hidden = true;
  $('#orderSuccess').hidden = false;
  cart = {};
  renderCart();
  showToast(t('toast_confirmed'));
});

$('#newOrderBtn').addEventListener('click', function () {
  $('#orderSuccess').hidden = true;
  $('#checkoutForm').hidden = false;
  $('#checkoutForm').reset();
  $('#custAddress').disabled = false;
  updateAddressLabel();
  $('#formError').textContent = '';
  closeCart();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

/* ---------- Mobile hamburger ---------- */
var hamburger = $('#hamburger');
var nav = $('#mainNav');
hamburger.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  hamburger.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.textContent = '☰';
  });
});

/* ---------- Sticky header shadow ---------- */
var header = $('#siteHeader');
window.addEventListener('scroll', function () {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ---------- Open-now badge + today's hours ---------- */
/* Mon–Fri 7–22, Sat 8–23, Sun 8–21 */
var HOURS = [
  { day: 'day_sunday',    open: 8,  close: 21, row: 2 },
  { day: 'day_monday',    open: 7,  close: 22, row: 0 },
  { day: 'day_tuesday',   open: 7,  close: 22, row: 0 },
  { day: 'day_wednesday', open: 7,  close: 22, row: 0 },
  { day: 'day_thursday',  open: 7,  close: 22, row: 0 },
  { day: 'day_friday',    open: 7,  close: 22, row: 0 },
  { day: 'day_saturday',  open: 8,  close: 23, row: 1 }
];
function updateHours() {
  var now = new Date();
  var today = HOURS[now.getDay()];
  var hour = now.getHours() + now.getMinutes() / 60;
  var isOpen = hour >= today.open && hour < today.close;
  var badge = $('#openBadge');
  badge.textContent = isOpen ? tf('badge_open', { h: today.close }) : tf('badge_closed', { h: today.open });
  badge.classList.toggle('closed', !isOpen);
  var line = $('#todayLine');
  line.textContent = isOpen
    ? tf('today_open', { day: t(today.day), h: today.close })
    : tf('today_closed', { day: t(today.day), h: today.open });
  line.classList.toggle('closed-now', !isOpen);
  var rows = document.querySelectorAll('.hours-table tr');
  if (rows[today.row]) rows[today.row].classList.add('today');
}

/* ---------- Scroll reveal ---------- */
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) {
  revealObserver.observe(el);
});

/* ---------- Init ---------- */
applyLang(currentLang);
