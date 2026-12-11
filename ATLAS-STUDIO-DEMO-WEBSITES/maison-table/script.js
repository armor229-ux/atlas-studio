/* MAISON TABLE — "Parisian Maison" rebuild
   Trilingual EN/FR/AR · menu render · cart + checkout · reservations · lightbox */
(function () {
  'use strict';

  /* ================= DATA ================= */
  var U = function (id, w) { return 'https://images.unsplash.com/' + id + '?w=' + (w || 400) + '&q=80'; };

  var DISHES = [
    { id: 'harira', cat: 'starters', price: 35, img: U('photo-1547592166-23ac45744acd'),
      name: { en: 'Harira & Dates', fr: 'Harira & dattes', ar: 'حريرة وتمر' },
      desc: { en: 'Slow-simmered tomato, lentil & herb soup, served with Medjool dates and warm bread.',
              fr: 'Soupe mijotée de tomates, lentilles et herbes, servie avec des dattes Medjool et du pain chaud.',
              ar: 'حساء الطماطم والعدس والأعشاب على نار هادئة، يُقدَّم مع تمر المجهول وخبز دافئ.' } },
    { id: 'zaalouk', cat: 'starters', price: 40, img: U('photo-1512058564366-18510be2db19'),
      name: { en: 'Zaalouk', fr: 'Zaalouk', ar: 'زعلوك' },
      desc: { en: 'Smoky roasted aubergine & tomato, cumin, garlic and olive oil, with grilled bread.',
              fr: 'Aubergines rôties fumées et tomates, cumin, ail et huile d’olive, avec du pain grillé.',
              ar: 'باذنجان مشوي بنكهة مدخّنة وطماطم، مع الكمون والثوم وزيت الزيتون وخبز محمّص.' } },
    { id: 'briouates', cat: 'starters', price: 45, img: U('photo-1504674900247-0877df9cc836'),
      name: { en: 'Briouates', fr: 'Briouates', ar: 'بريوات' },
      desc: { en: 'Crisp golden parcels of spiced chicken & almonds, dusted with cinnamon and icing sugar.',
              fr: 'Feuilletés dorés et croustillants au poulet épicé et aux amandes, saupoudrés de cannelle.',
              ar: 'لفائف ذهبية مقرمشة بالدجاج المتبل واللوز، مرشوشة بالقرفة والسكر الناعم.' } },
    { id: 'pastilla', cat: 'mains', price: 85, img: U('photo-1551218808-94e220e084d2'),
      name: { en: 'Pastilla — Chicken', fr: 'Pastilla au poulet', ar: 'بسطيلة بالدجاج' },
      desc: { en: 'Flaky warqa pastry, saffron chicken, almonds and cinnamon. Our signature since 1976.',
              fr: 'Feuille de warqa croustillante, poulet au safran, amandes et cannelle. Notre signature depuis 1976.',
              ar: 'ورقة بسطيلة مقرمشة، دجاج بالزعفران، لوز وقرفة. طبقنا المميز منذ عام 1976.' } },
    { id: 'tagine-lamb', cat: 'mains', price: 110, img: U('photo-1544025162-d76694265947'),
      name: { en: 'Tagine — Lamb', fr: 'Tajine d’agneau', ar: 'طاجين لحم الضأن' },
      desc: { en: 'Slow-braised lamb with prunes, almonds and caramelised onion, cooked in clay.',
              fr: 'Agneau mijoté aux pruneaux, amandes et oignons caramélisés, cuit dans le plat en terre.',
              ar: 'لحم ضأن مطهو ببطء مع البرقوق واللوز والبصل المكرمل، في طبق من الطين.' } },
    { id: 'couscous', cat: 'mains', price: 90, img: U('photo-1476224203421-9ac39bcb3327'),
      name: { en: 'Couscous', fr: 'Couscous', ar: 'كسكس' },
      desc: { en: 'Fine hand-rolled semolina, seven vegetables, chickpeas and your choice of chicken or lamb.',
              fr: 'Semoule fine roulée à la main, sept légumes, pois chiches, poulet ou agneau au choix.',
              ar: 'سميد ناعم ملفوف يدوياً، سبع خضروات، حمص، مع الدجاج أو لحم الضأن حسب اختيارك.' } },
    { id: 'sea-bass', cat: 'mains', price: 140, img: U('photo-1467003909585-2f8a72700288'),
      name: { en: 'Grilled Sea Bass', fr: 'Bar grillé', ar: 'سمك القاروص المشوي' },
      desc: { en: 'Char-grilled sea bass, chermoula, preserved lemon and saffron potatoes.',
              fr: 'Bar grillé au feu, chermoula, citron confit et pommes de terre au safran.',
              ar: 'سمك القاروص المشوي على الفحم، مع الشرمولة والليمون المخلل وبطاطس بالزعفران.' } },
    { id: 'tagine-chicken', cat: 'mains', price: 95, img: U('photo-1598103442097-8b74394b95c6'),
      name: { en: 'Chicken Tagine', fr: 'Tajine de poulet', ar: 'طاجين الدجاج' },
      desc: { en: 'Free-range chicken, preserved lemon, green olives and ginger, with saffron couscous.',
              fr: 'Poulet fermier, citron confit, olives vertes et gingembre, avec un couscous au safran.',
              ar: 'دجاج بلدي، ليمون مخلل، زيتون أخضر وزنجبيل، مع كسكس بالزعفران.' } },
    { id: 'creme-brulee', cat: 'desserts', price: 45, img: U('photo-1488477181946-6428a0291777'),
      name: { en: 'Crème Brûlée', fr: 'Crème brûlée', ar: 'كريم بروليه' },
      desc: { en: 'Vanilla bean custard with a crackling caramel top, orange-blossom cream.',
              fr: 'Crème à la vanille, caramel craquant, crème à la fleur d’oranger.',
              ar: 'كريمة الفانيليا مع طبقة كراميل مقرمشة وكريمة بماء الزهر.' } },
    { id: 'fondant', cat: 'desserts', price: 50, img: U('photo-1578985545062-69928b1d9587'),
      name: { en: 'Chocolate Fondant', fr: 'Fondant au chocolat', ar: 'فوندان الشوكولاتة' },
      desc: { en: 'Dark chocolate fondant, molten centre, salted caramel and vanilla ice cream.',
              fr: 'Fondant au chocolat noir, cœur coulant, caramel au beurre salé et glace vanille.',
              ar: 'فوندان الشوكولاتة الداكنة بقلب سائل، مع الكراميل المملح وآيس كريم الفانيليا.' } },
    { id: 'cheese-board', cat: 'desserts', price: 60, img: U('photo-1452195100486-9cc805987862'),
      name: { en: 'Cheese Board', fr: 'Plateau de fromages', ar: 'لوحة الأجبان' },
      desc: { en: 'French & Moroccan cheeses, fig jam, honey, walnuts and toasted bread.',
              fr: 'Fromages français et marocains, confiture de figues, miel, noix et pain grillé.',
              ar: 'أجبان فرنسية ومغربية، مربى التين، عسل، جوز وخبز محمص.' } },
    { id: 'mint-tea', cat: 'drinks', price: 35, img: U('photo-1564890369478-c89ca6d9cde9'),
      name: { en: 'Mint Tea & Pastries', fr: 'Thé à la menthe & pâtisseries', ar: 'أتاي بالنعناع وحلويات' },
      desc: { en: 'Traditional Moroccan mint tea poured high, with a selection of house pastries.',
              fr: 'Thé à la menthe traditionnel versé de haut, avec une sélection de pâtisseries de la maison.',
              ar: 'أتاي مغربي تقليدي يُسكب من الأعلى، مع تشكيلة من حلويات الدار.' } },
    { id: 'lemonade', cat: 'drinks', price: 35, img: U('photo-1437418747212-8d9709afab22'),
      name: { en: 'Orange Blossom Lemonade', fr: 'Limonade à la fleur d’oranger', ar: 'ليموناضة بماء الزهر' },
      desc: { en: 'Fresh lemon, orange blossom water and mint, served over ice.',
              fr: 'Citron frais, eau de fleur d’oranger et menthe, servie sur glace.',
              ar: 'ليمون طازج وماء الزهر والنعناع، يُقدَّم مع الثلج.' } },
    { id: 'avocado', cat: 'drinks', price: 40, img: U('photo-1610970881699-44a5587cabec'),
      name: { en: 'Avocado Smoothie', fr: 'Smoothie à l’avocat', ar: 'سموثي الأفوكادو' },
      desc: { en: 'Avocado, almond milk, honey and orange blossom — thick, creamy, lightly sweet.',
              fr: 'Avocat, lait d’amande, miel et fleur d’oranger — épais, crémeux, légèrement sucré.',
              ar: 'أفوكادو وحليب اللوز والعسل وماء الزهر — كثيف وكريمي وحلو قليلاً.' } },
    { id: 'spiced-coffee', cat: 'drinks', price: 35, img: U('photo-1495474472287-4d71bcdd2085'),
      name: { en: 'Spiced Coffee', fr: 'Café épicé', ar: 'قهوة بالتوابل' },
      desc: { en: 'Espresso with cinnamon, cardamom and a touch of condensed milk.',
              fr: 'Espresso à la cannelle, cardamome et une touche de lait concentré.',
              ar: 'إسبريسو بالقرفة والهيل ولمسة من الحليب المكثف.' } },
    { id: 'tasting', cat: 'tasting', price: 280, img: U('photo-1546069901-ba9599a7e63c', 1200),
      name: { en: 'Tasting Menu (7 courses)', fr: 'Menu dégustation (7 plats)', ar: 'قائمة التذوق (7 أطباق)' },
      desc: { en: 'Seven courses through France and Morocco, served for the whole table.',
              fr: 'Sept plats entre la France et le Maroc, servis pour toute la table.',
              ar: 'سبعة أطباق بين فرنسا والمغرب، تُقدَّم للطاولة كاملة.' } }
  ];

  var GALLERY = [
    { img: U('photo-1552566626-52f8b828add9', 1200), cap: { en: 'The dining room', fr: 'La salle à manger', ar: 'قاعة الطعام' } },
    { img: U('photo-1555396273-367ea4eb4db5', 1200), cap: { en: 'Evenings at the bar', fr: 'Les soirs au bar', ar: 'أمسيات عند البار' } },
    { img: U('photo-1424847651672-bf20a4b0982b', 1200), cap: { en: 'A table, set', fr: 'Une table dressée', ar: 'طاولة جاهزة' } },
    { img: U('photo-1514933651103-005eec06c04b', 1200), cap: { en: 'Candlelit detail', fr: 'Détail aux chandelles', ar: 'تفاصيل على ضوء الشموع' } },
    { img: U('photo-1592861956120-e524fc739696', 1200), cap: { en: 'Your table awaits', fr: 'Votre table vous attend', ar: 'طاولتك بانتظارك' } },
    { img: U('photo-1559339352-11d035aa65de', 1200), cap: { en: 'From the kitchen', fr: 'Depuis la cuisine', ar: 'من المطبخ' } },
    { img: U('photo-1551024506-0bccd828d307', 1200), cap: { en: 'Sweet endings', fr: 'Douces fins', ar: 'نهايات حلوة' } },
    { img: U('photo-1514362545857-3bc16c4c7d1b', 1200), cap: { en: 'Golden hour', fr: 'L’heure dorée', ar: 'الساعة الذهبية' } }
  ];

  var SIGNATURE_IDS = ['pastilla', 'tagine-lamb', 'sea-bass'];

  /* ================= I18N ================= */
  var I18N = {
    en: {
      'meta.title': 'MAISON TABLE — Modern French Dining in Fès | 50th Anniversary',
      'nav.story': 'Our Story', 'nav.signature': 'Signature', 'nav.menu': 'Menu', 'nav.tasting': 'Tasting',
      'nav.gallery': 'Gallery', 'nav.visit': 'Visit', 'nav.order': 'Order', 'nav.book': 'Book a Table',
      'hero.eyebrow': 'Fès · Morocco · Est. 1976', 'hero.badge': 'th Anniversary<br>1976 – 2026',
      'hero.h1': 'Modern French dining<br>with a <em>timeless soul</em>',
      'hero.sub': 'Elegant plates, warm light, and flavors that linger.',
      'hero.cta1': 'Reserve a Table', 'hero.cta2': 'Explore the Menu',
      'hero.meta': 'Open daily · 12:00 – 23:00 · Old Medina, Fès',
      'hero.stat1': 'years of dining', 'hero.stat2': 'dishes, à la carte', 'hero.stat3': 'courses, tasting',
      'hero.cardEyebrow': 'Chef’s Tasting Menu', 'hero.cardTitle': 'Seven courses, one story',
      'hero.cardPer': 'per guest', 'hero.cardLink': 'Discover',
      'ribbon.1': 'Est. 1976', 'ribbon.2': 'French Technique', 'ribbon.3': 'Moroccan Soul',
      'ribbon.4': 'Candlelit Evenings', 'ribbon.5': 'Fifty Years at the Table',
      'story.eyebrow': 'Our Heritage', 'story.h2': 'A table set for <em>fifty years</em>',
      'story.p1': 'Founded in 1976 in the heart of the old medina, Maison Table began as a small family dining room with six tables, a wood-fired oven and one belief: that a meal should be remembered long after the plates are cleared.',
      'story.p2': 'Today, our kitchen pairs classic French technique with the spices and soul of Morocco — saffron, preserved lemon, ras el-hanout — served under warm candlelight in a room that has welcomed three generations of guests.',
      'story.cta': 'Discover the Tasting Menu', 'story.frame': 'Fifty years at the table',
      'tl1t': 'The First Table', 'tl1p': 'Six tables in the old medina. A wood-fired oven, a family recipe book, and a room full of candlelight.',
      'tl2t': 'Pastilla, Perfected', 'tl2p': 'Our chicken pastilla becomes the dish Fès talks about — flaky warqa, saffron, almonds and cinnamon.',
      'tl3t': 'A New Generation', 'tl3p': 'The founder’s daughter takes the kitchen, bringing French training home to Moroccan spice.',
      'tl4t': 'Fifty Years', 'tl4p': 'Our golden anniversary. The same room, the same candlelight — and a table waiting for you.',
      'chef.eyebrow': 'From the Kitchen', 'chef.h2': 'The chef’s <em>hand</em>, the house’s heart',
      'chef.p1': 'Chef Amina El Fassi trained in Paris and came home to Fès with a French brigade’s discipline and her grandmother’s spice drawer. Every plate leaves her pass the same way: tasted, checked, and finished by hand.',
      'chef.p2': 'She cooks the way the house has always cooked — slowly, generously, and with saffron in the air.',
      'chef.quote': '“A plate should arrive like a letter from the kitchen — warm, personal, and worth keeping.”',
      'chef.by': 'Chef Amina El Fassi', 'chef.role': 'Second Generation, Maison Table',
      'chef.tagName': 'Chef Amina El Fassi', 'chef.tagRole': 'Second generation',
      'sig.eyebrow': 'Signature Dishes', 'sig.h2': 'The plates Fès <em>asks for</em>',
      'sig.sub': 'Three dishes that have carried the house for fifty years — order them straight from here.',
      'sig.tag': 'House signature',
      'menu.eyebrow': 'À la Carte', 'menu.h2': 'The <em>menu</em>',
      'menu.sub': 'Fifteen dishes, from 35 to 140 MAD. Choose your dishes and add them to your order.',
      'menu.add': 'Add to order',
      'tab.starters': 'Starters', 'tab.mains': 'Mains', 'tab.desserts': 'Desserts', 'tab.drinks': 'Drinks',
      'menu.foot': 'All prices in Moroccan dirhams (MAD), service 10% added at checkout. · Vegetarian options available on request.',
      'tast.eyebrow': 'The Tasting Experience', 'tast.h2': 'Seven courses, <em>one story</em>',
      'tast.sub': 'Our chef’s journey through France and Morocco — served for the whole table.',
      'tast.c1k': 'Course I – III', 'tast.c1t': 'The Beginning', 'tast.c1p': 'Harira & dates, zaalouk, and golden briouates — Morocco on the first plate.',
      'tast.c2k': 'Course IV – V', 'tast.c2t': 'The Heart', 'tast.c2p': 'Pastilla, lamb tagine and grilled sea bass — the soul of the house, course after course.',
      'tast.c3k': 'Course VI – VII', 'tast.c3t': 'The Finale', 'tast.c3p': 'Crème brûlée, chocolate fondant and a Moroccan cheese board to close the evening.',
      'tast.price': 'Tasting menu — <strong>280 MAD</strong> per guest &nbsp;·&nbsp; Wine pairing +120 MAD',
      'tast.add': 'Add Tasting Menu — 280 MAD',
      'tast.note': 'Served for the whole table · Please tell us about allergies when booking',
      'res.eyebrow': 'Reservations', 'res.h2': 'Book your <em>table</em>',
      'res.p': 'Tables for up to 8 guests can be booked online. For larger parties or private dining, call us directly.',
      'res.phone': 'Phone', 'res.hours': 'Hours', 'res.hoursV': 'Mon – Sun, 12:00 – 23:00',
      'res.address': 'Address', 'res.addressV': 'Old Medina, Fès, Morocco',
      'res.private': 'Private dining', 'res.privateV': 'Up to 20 guests, by request',
      'res.date': 'Date', 'res.time': 'Time', 'res.timePh': 'Choose a time',
      'res.guests': 'Guests', 'res.guestsPh': 'How many?',
      'res.occasion': 'Occasion (optional)', 'res.occNone': 'None', 'res.occB': 'Birthday',
      'res.occA': 'Anniversary', 'res.occBus': 'Business dinner', 'res.occRom': 'Romantic dinner',
      'res.name': 'Full name', 'res.namePh': 'Your full name', 'res.phoneL': 'Phone',
      'res.notes': 'Special requests (optional)', 'res.notesPh': 'Allergies, seating preferences, celebrations…',
      'res.submit': 'Confirm Reservation', 'res.successH': 'Thank you — your table is reserved.',
      'res.successP': 'We will call you to confirm. We look forward to welcoming you to Maison Table.',
      'gal.eyebrow': 'Gallery', 'gal.h2': 'Moments at <em>Maison Table</em>',
      'gal.sub': 'Candlelight, saffron, and plates worth remembering.',
      'test.eyebrow': 'What Guests Say', 'test.h2': 'Loved in <em>Fès</em> — and beyond',
      't1q': '“The pastilla alone is worth the trip to Fès. Candlelight, saffron in the air, and a room that feels like 1976 in the best possible way.”',
      't2q': '“Our anniversary dinner at Maison Table was flawless — the lamb tagine, the tasting menu, the staff remembering our names. Fifty years well earned.”',
      't3q': '“Elegant without being stiff. The grilled sea bass with chermoula was the best fish I ate in Morocco, and the crème brûlée finished it perfectly.”',
      'vis.eyebrow': 'Hours & Location', 'vis.h2': 'Find us in the <em>old medina</em>',
      'vis.days': 'Monday – Sunday', 'vis.kitchen': 'Kitchen closes', 'vis.address': 'Address',
      'vis.addressV': 'Old Medina, Fès, Morocco', 'vis.phone': 'Phone',
      'vis.cta1': 'Reserve a Table', 'vis.cta2': 'Order from the Menu',
      'vis.card': 'Old Medina, Fès, Morocco · Open daily 12:00 – 23:00',
      'foot.tag': 'Modern French dining with a timeless soul.<br>Est. 1976 — celebrating 50 years in Fès.',
      'foot.badge': '50th Anniversary · 1976 – 2026',
      'foot.explore': 'Explore', 'foot.visit': 'Visit',
      'foot.bottom': '© 2026 Maison Table, Fès. All rights reserved. · 50th Anniversary',
      'cart.title': 'Your Order', 'cart.empty': 'Your order is empty.<br>Add a dish from the menu to begin.',
      'cart.subtotal': 'Subtotal', 'cart.service': 'Service (10%)', 'cart.delivery': 'Delivery in Fès',
      'cart.total': 'Total', 'cart.checkout': 'Checkout', 'cart.name': 'Your name', 'cart.namePh': 'Full name',
      'cart.phone': 'Phone', 'cart.pickup': 'Pickup at the restaurant', 'cart.deliveryOpt': 'Delivery in Fès (+20 MAD)',
      'cart.address': 'Delivery address', 'cart.addressPh': 'Street, neighbourhood, Fès',
      'cart.notes': 'Notes (optional)', 'cart.notesPh': 'Allergies, cutlery, timing…',
      'cart.submit': 'Place Order', 'cart.clear': 'Clear Order',
      'cart.successH': 'Thank you — your order is confirmed.',
      'cart.successP': 'Pay at the restaurant, or call <a href="tel:+212535000000">+212 5 35 00 00 00</a> with your order number.',
      'cart.done': 'Done', 'cart.each': 'each', 'cart.remove': 'Remove',
      'js.added': '{name} added to your order', 'js.cleared': 'Order cleared',
      'js.empty': 'Your order is empty.', 'js.nameErr': 'Please enter your full name.',
      'js.phoneErr': 'Please enter a valid phone number (at least 9 digits).',
      'js.addrErr': 'Please enter a delivery address in Fès.',
      'js.item': 'item', 'js.items': 'items', 'js.pickup': 'Pickup at the restaurant.',
      'js.deliveryTo': 'Delivery to {addr}.', 'js.underName': 'Under the name {name}.',
      'js.notesLabel': 'Notes: {notes}',
      'js.resDateErr': 'Please choose a date.', 'js.resPastErr': 'The date cannot be in the past.',
      'js.resTimeErr': 'Please choose a time.', 'js.resGuestsErr': 'Please choose the number of guests.',
      'js.resNameErr': 'Please enter your full name.', 'js.resPhoneErr': 'Please enter a valid phone number (at least 9 digits).',
      'js.guest': 'guest', 'js.guests': 'guests', 'js.occasion': 'Occasion: {occ}.',
      'js.resConfirmed': 'Reservation Confirmed'
    },
    fr: {
      'meta.title': 'MAISON TABLE — Cuisine française moderne à Fès | 50e anniversaire',
      'nav.story': 'Notre histoire', 'nav.signature': 'Signatures', 'nav.menu': 'Carte', 'nav.tasting': 'Dégustation',
      'nav.gallery': 'Galerie', 'nav.visit': 'Visite', 'nav.order': 'Commander', 'nav.book': 'Réserver une table',
      'hero.eyebrow': 'Fès · Maroc · Depuis 1976', 'hero.badge': 'e anniversaire<br>1976 – 2026',
      'hero.h1': 'Une cuisine française moderne<br>à l’âme <em>intemporelle</em>',
      'hero.sub': 'Des assiettes élégantes, une lumière chaude et des saveurs qui restent.',
      'hero.cta1': 'Réserver une table', 'hero.cta2': 'Découvrir la carte',
      'hero.meta': 'Ouvert tous les jours · 12h00 – 23h00 · Ancienne médina, Fès',
      'hero.stat1': 'ans de cuisine', 'hero.stat2': 'plats à la carte', 'hero.stat3': 'plats, dégustation',
      'hero.cardEyebrow': 'Menu dégustation du chef', 'hero.cardTitle': 'Sept plats, une histoire',
      'hero.cardPer': 'par personne', 'hero.cardLink': 'Découvrir',
      'ribbon.1': 'Depuis 1976', 'ribbon.2': 'Technique française', 'ribbon.3': 'Âme marocaine',
      'ribbon.4': 'Soirées aux chandelles', 'ribbon.5': 'Cinquante ans à table',
      'story.eyebrow': 'Notre héritage', 'story.h2': 'Une table dressée depuis <em>cinquante ans</em>',
      'story.p1': 'Fondée en 1976 au cœur de l’ancienne médina, Maison Table a commencé comme une petite salle familiale de six tables, un four à bois et une conviction : un repas doit se souvenir longtemps après que les assiettes sont débarrassées.',
      'story.p2': 'Aujourd’hui, notre cuisine marie la technique française classique aux épices et à l’âme du Maroc — safran, citron confit, ras el-hanout — servie à la lueur des chandelles dans une salle qui accueille trois générations d’invités.',
      'story.cta': 'Découvrir le menu dégustation', 'story.frame': 'Cinquante ans à table',
      'tl1t': 'La première table', 'tl1p': 'Six tables dans l’ancienne médina. Un four à bois, un livre de recettes familial et une salle pleine de chandelles.',
      'tl2t': 'La pastilla, perfectionnée', 'tl2p': 'Notre pastilla au poulet devient le plat dont Fès parle — warqa croustillante, safran, amandes et cannelle.',
      'tl3t': 'Une nouvelle génération', 'tl3p': 'La fille du fondateur reprend la cuisine et ramène sa formation française aux épices marocaines.',
      'tl4t': 'Cinquante ans', 'tl4p': 'Notre anniversaire d’or. La même salle, les mêmes chandelles — et une table qui vous attend.',
      'chef.eyebrow': 'De la cuisine', 'chef.h2': 'La main du chef, <em>le cœur</em> de la maison',
      'chef.p1': 'La cheffe Amina El Fassi s’est formée à Paris avant de rentrer à Fès avec la discipline d’une brigade française et le tiroir à épices de sa grand-mère. Chaque assiette quitte son passe de la même façon : goûtée, vérifiée et finie à la main.',
      'chef.p2': 'Elle cuisine comme la maison a toujours cuisiné — lentement, généreusement, avec du safran dans l’air.',
      'chef.quote': '« Une assiette devrait arriver comme une lettre de la cuisine — chaleureuse, personnelle et précieuse. »',
      'chef.by': 'Cheffe Amina El Fassi', 'chef.role': 'Deuxième génération, Maison Table',
      'chef.tagName': 'Cheffe Amina El Fassi', 'chef.tagRole': 'Deuxième génération',
      'sig.eyebrow': 'Plats signatures', 'sig.h2': 'Les plats que Fès <em>réclame</em>',
      'sig.sub': 'Trois plats qui portent la maison depuis cinquante ans — commandez-les directement ici.',
      'sig.tag': 'Signature de la maison',
      'menu.eyebrow': 'À la carte', 'menu.h2': 'La <em>carte</em>',
      'menu.sub': 'Quinze plats, de 35 à 140 MAD. Choisissez vos plats et ajoutez-les à votre commande.',
      'menu.add': 'Ajouter',
      'tab.starters': 'Entrées', 'tab.mains': 'Plats', 'tab.desserts': 'Desserts', 'tab.drinks': 'Boissons',
      'menu.foot': 'Tous les prix sont en dirhams marocains (MAD), service de 10 % ajouté à la caisse. · Options végétariennes sur demande.',
      'tast.eyebrow': 'L’expérience dégustation', 'tast.h2': 'Sept plats, <em>une histoire</em>',
      'tast.sub': 'Le voyage de notre cheffe entre la France et le Maroc — servi pour toute la table.',
      'tast.c1k': 'Plats I – III', 'tast.c1t': 'Le début', 'tast.c1p': 'Harira et dattes, zaalouk et briouates dorées — le Maroc dès la première assiette.',
      'tast.c2k': 'Plats IV – V', 'tast.c2t': 'Le cœur', 'tast.c2p': 'Pastilla, tajine d’agneau et bar grillé — l’âme de la maison, plat après plat.',
      'tast.c3k': 'Plats VI – VII', 'tast.c3t': 'La finale', 'tast.c3p': 'Crème brûlée, fondant au chocolat et plateau de fromages marocains pour clore la soirée.',
      'tast.price': 'Menu dégustation — <strong>280 MAD</strong> par personne &nbsp;·&nbsp; Accord mets et vins +120 MAD',
      'tast.add': 'Ajouter le menu dégustation — 280 MAD',
      'tast.note': 'Servi pour toute la table · Merci de nous signaler vos allergies lors de la réservation',
      'res.eyebrow': 'Réservations', 'res.h2': 'Réservez votre <em>table</em>',
      'res.p': 'Les tables jusqu’à 8 personnes peuvent être réservées en ligne. Pour les groupes plus importants ou un dîner privé, appelez-nous directement.',
      'res.phone': 'Téléphone', 'res.hours': 'Horaires', 'res.hoursV': 'Lun – Dim, 12h00 – 23h00',
      'res.address': 'Adresse', 'res.addressV': 'Ancienne médina, Fès, Maroc',
      'res.private': 'Dîner privé', 'res.privateV': 'Jusqu’à 20 personnes, sur demande',
      'res.date': 'Date', 'res.time': 'Heure', 'res.timePh': 'Choisissez une heure',
      'res.guests': 'Convives', 'res.guestsPh': 'Combien ?',
      'res.occasion': 'Occasion (facultatif)', 'res.occNone': 'Aucune', 'res.occB': 'Anniversaire',
      'res.occA': 'Anniversaire de mariage', 'res.occBus': 'Dîner d’affaires', 'res.occRom': 'Dîner romantique',
      'res.name': 'Nom complet', 'res.namePh': 'Votre nom complet', 'res.phoneL': 'Téléphone',
      'res.notes': 'Demandes spéciales (facultatif)', 'res.notesPh': 'Allergies, placement, célébrations…',
      'res.submit': 'Confirmer la réservation', 'res.successH': 'Merci — votre table est réservée.',
      'res.successP': 'Nous vous appellerons pour confirmer. Nous avons hâte de vous accueillir à Maison Table.',
      'gal.eyebrow': 'Galerie', 'gal.h2': 'Des moments à <em>Maison Table</em>',
      'gal.sub': 'Chandelles, safran et assiettes dont on se souvient.',
      'test.eyebrow': 'Ce que disent nos invités', 'test.h2': 'Aimée à <em>Fès</em> — et au-delà',
      't1q': '« La pastilla seule vaut le voyage à Fès. La lumière des chandelles, le safran dans l’air et une salle qui sent 1976 de la plus belle des façons. »',
      't2q': '« Notre dîner d’anniversaire à Maison Table était parfait — le tajine d’agneau, le menu dégustation, le personnel qui se souvient de nos prénoms. Cinquante ans bien mérités. »',
      't3q': '« Élégant sans être guindé. Le bar grillé à la chermoula était le meilleur poisson que j’ai mangé au Maroc, et la crème brûlée a terminé le repas à merveille. »',
      'vis.eyebrow': 'Horaires & lieu', 'vis.h2': 'Retrouvez-nous dans <em>l’ancienne médina</em>',
      'vis.days': 'Lundi – dimanche', 'vis.kitchen': 'Fermeture de la cuisine', 'vis.address': 'Adresse',
      'vis.addressV': 'Ancienne médina, Fès, Maroc', 'vis.phone': 'Téléphone',
      'vis.cta1': 'Réserver une table', 'vis.cta2': 'Commander depuis la carte',
      'vis.card': 'Ancienne médina, Fès, Maroc · Ouvert tous les jours 12h00 – 23h00',
      'foot.tag': 'Une cuisine française moderne à l’âme intemporelle.<br>Depuis 1976 — cinquante ans à Fès.',
      'foot.badge': '50e anniversaire · 1976 – 2026',
      'foot.explore': 'Explorer', 'foot.visit': 'Visite',
      'foot.bottom': '© 2026 Maison Table, Fès. Tous droits réservés. · 50e anniversaire',
      'cart.title': 'Votre commande', 'cart.empty': 'Votre commande est vide.<br>Ajoutez un plat depuis la carte pour commencer.',
      'cart.subtotal': 'Sous-total', 'cart.service': 'Service (10 %)', 'cart.delivery': 'Livraison à Fès',
      'cart.total': 'Total', 'cart.checkout': 'Commander', 'cart.name': 'Votre nom', 'cart.namePh': 'Nom complet',
      'cart.phone': 'Téléphone', 'cart.pickup': 'À emporter au restaurant', 'cart.deliveryOpt': 'Livraison à Fès (+20 MAD)',
      'cart.address': 'Adresse de livraison', 'cart.addressPh': 'Rue, quartier, Fès',
      'cart.notes': 'Notes (facultatif)', 'cart.notesPh': 'Allergies, couverts, horaires…',
      'cart.submit': 'Passer la commande', 'cart.clear': 'Vider la commande',
      'cart.successH': 'Merci — votre commande est confirmée.',
      'cart.successP': 'Payez au restaurant, ou appelez le <a href="tel:+212535000000">+212 5 35 00 00 00</a> avec votre numéro de commande.',
      'cart.done': 'Terminé', 'cart.each': 'la pièce', 'cart.remove': 'Retirer',
      'js.added': '{name} ajouté(e) à votre commande', 'js.cleared': 'Commande vidée',
      'js.empty': 'Votre commande est vide.', 'js.nameErr': 'Veuillez saisir votre nom complet.',
      'js.phoneErr': 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
      'js.addrErr': 'Veuillez saisir une adresse de livraison à Fès.',
      'js.item': 'article', 'js.items': 'articles', 'js.pickup': 'À emporter au restaurant.',
      'js.deliveryTo': 'Livraison à {addr}.', 'js.underName': 'Au nom de {name}.',
      'js.notesLabel': 'Notes : {notes}',
      'js.resDateErr': 'Veuillez choisir une date.', 'js.resPastErr': 'La date ne peut pas être dans le passé.',
      'js.resTimeErr': 'Veuillez choisir une heure.', 'js.resGuestsErr': 'Veuillez choisir le nombre de convives.',
      'js.resNameErr': 'Veuillez saisir votre nom complet.', 'js.resPhoneErr': 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
      'js.guest': 'convive', 'js.guests': 'convives', 'js.occasion': 'Occasion : {occ}.',
      'js.resConfirmed': 'Réservation confirmée'
    },
    ar: {
      'meta.title': 'MAISON TABLE — مطبخ فرنسي عصري في فاس | الذكرى الخمسون',
      'nav.story': 'قصتنا', 'nav.signature': 'أطباقنا المميزة', 'nav.menu': 'القائمة', 'nav.tasting': 'قائمة التذوق',
      'nav.gallery': 'المعرض', 'nav.visit': 'زيارتنا', 'nav.order': 'اطلب', 'nav.book': 'احجز طاولة',
      'hero.eyebrow': 'فاس · المغرب · منذ 1976', 'hero.badge': 'الذكرى الخمسون<br>\u20661976 – 2026\u2069',
      'hero.h1': 'مطبخ فرنسي عصري<br>بروح <em>خالدة</em>',
      'hero.sub': 'أطباق أنيقة، وضوء دافئ، ونكهات تبقى في الذاكرة.',
      'hero.cta1': 'احجز طاولة', 'hero.cta2': 'اكتشف القائمة',
      'hero.meta': 'مفتوح يومياً · \u206612:00 – 23:00\u2069 · المدينة القديمة، فاس',
      'hero.stat1': 'سنة من الضيافة', 'hero.stat2': 'طبقاً في القائمة', 'hero.stat3': 'أطباق في التذوق',
      'hero.cardEyebrow': 'قائمة تذوق الشيف', 'hero.cardTitle': 'سبعة أطباق، قصة واحدة',
      'hero.cardPer': 'للضيف', 'hero.cardLink': 'اكتشف',
      'ribbon.1': 'منذ 1976', 'ribbon.2': 'تقنية فرنسية', 'ribbon.3': 'روح مغربية',
      'ribbon.4': 'أمسيات على ضوء الشموع', 'ribbon.5': 'خمسون عاماً على المائدة',
      'story.eyebrow': 'إرثنا', 'story.h2': 'مائدة مهيأة منذ <em>خمسين عاماً</em>',
      'story.p1': 'تأسست ميزون تابل عام 1976 في قلب المدينة القديمة، وبدأت كقاعة طعام عائلية صغيرة بست طاولات وفرن خشبي وإيمان واحد: أن الوجبة يجب أن تُتذكَّر طويلاً بعد أن تُرفع الأطباق.',
      'story.p2': 'اليوم، يجمع مطبخنا بين التقنية الفرنسية الكلاسيكية وتوابل المغرب وروحه — الزعفران والليمون المخلل ورأس الحانوت — ويُقدَّم على ضوء الشموع الدافئ في قاعة استقبلت ثلاثة أجيال من الضيوف.',
      'story.cta': 'اكتشف قائمة التذوق', 'story.frame': 'خمسون عاماً على المائدة',
      'tl1t': 'الطاولة الأولى', 'tl1p': 'ست طاولات في المدينة القديمة. فرن خشبي، وكتاب وصفات عائلي، وقاعة مليئة بالشموع.',
      'tl2t': 'البسطيلة، كما يجب', 'tl2p': 'أصبحت بسطيلة الدجاج لدينا الطبق الذي يتحدث عنه أهل فاس — ورقة مقرمشة وزعفران ولوز وقرفة.',
      'tl3t': 'جيل جديد', 'tl3p': 'تولّت ابنة المؤسس المطبخ، فعادت بتكوينها الفرنسي إلى التوابل المغربية.',
      'tl4t': 'خمسون عاماً', 'tl4p': 'ذكرنا الذهبية. القاعة نفسها، والشموع نفسها — وطاولة بانتظارك.',
      'chef.eyebrow': 'من المطبخ', 'chef.h2': 'يد الشيف، <em>قلب</em> الدار',
      'chef.p1': 'تكوّنت الشيف أمينة الفاسي في باريس، وعادت إلى فاس بانضباط المطابخ الفرنسية ودرج توابل جدتها. كل طبق يغادر مطبخها بالطريقة نفسها: يُذاق ويُفحص ويُنهى باليد.',
      'chef.p2': 'إنها تطبخ كما طبخت الدار دائماً — ببطء وسخاء، والزعفران يفوح في الهواء.',
      'chef.quote': '«يجب أن يصل الطبق كرسالة من المطبخ — دافئة وشخصية وجديرة بالاحتفاظ بها.»',
      'chef.by': 'الشيف أمينة الفاسي', 'chef.role': 'الجيل الثاني، ميزون تابل',
      'chef.tagName': 'الشيف أمينة الفاسي', 'chef.tagRole': 'الجيل الثاني',
      'sig.eyebrow': 'أطباق مميزة', 'sig.h2': 'الأطباق التي <em>يطلبها</em> أهل فاس',
      'sig.sub': 'ثلاثة أطباق تحمل الدار منذ خمسين عاماً — اطلبها مباشرة من هنا.',
      'sig.tag': 'توقيع الدار',
      'menu.eyebrow': 'القائمة', 'menu.h2': 'قائمة <em>الطعام</em>',
      'menu.sub': 'خمسة عشر طبقاً، من 35 إلى 140 درهماً. اختر أطباقك وأضفها إلى طلبك.',
      'menu.add': 'أضف إلى الطلب',
      'tab.starters': 'المقبلات', 'tab.mains': 'الأطباق الرئيسية', 'tab.desserts': 'الحلويات', 'tab.drinks': 'المشروبات',
      'menu.foot': 'جميع الأسعار بالدرهم المغربي، وتُضاف خدمة 10% عند الدفع. · خيارات نباتية متوفرة عند الطلب.',
      'tast.eyebrow': 'تجربة التذوق', 'tast.h2': 'سبعة أطباق، <em>قصة واحدة</em>',
      'tast.sub': 'رحلة شيفنا بين فرنسا والمغرب — تُقدَّم للطاولة كاملة.',
      'tast.c1k': 'الأطباق I – III', 'tast.c1t': 'البداية', 'tast.c1p': 'حريرة وتمر، وزعلوك، وبريوات ذهبية — المغرب في الطبق الأول.',
      'tast.c2k': 'الأطباق IV – V', 'tast.c2t': 'القلب', 'tast.c2p': 'بسطيلة وطاجين لحم الضأن وسمك القاروص المشوي — روح الدار، طبقاً بعد طبق.',
      'tast.c3k': 'الأطباق VI – VII', 'tast.c3t': 'الخاتمة', 'tast.c3p': 'كريم بروليه وفوندان الشوكولاتة ولوحة أجبان مغربية لختام الأمسية.',
      'tast.price': 'قائمة التذوق — <strong>280 MAD</strong> للضيف &nbsp;·&nbsp; مرافقة النبيذ <span dir="ltr">+120 MAD</span>',
      'tast.add': 'أضف قائمة التذوق — \u2066280 MAD\u2069',
      'tast.note': 'تُقدَّم للطاولة كاملة · يُرجى إخبارنا عن أي حساسية عند الحجز',
      'res.eyebrow': 'الحجوزات', 'res.h2': 'احجز <em>طاولتك</em>',
      'res.p': 'يمكن حجز طاولات حتى 8 ضيوف عبر الإنترنت. للمجموعات الأكبر أو العشاء الخاص، اتصل بنا مباشرة.',
      'res.phone': 'الهاتف', 'res.hours': 'الأوقات', 'res.hoursV': 'الاثنين – الأحد، \u206612:00 – 23:00\u2069',
      'res.address': 'العنوان', 'res.addressV': 'المدينة القديمة، فاس، المغرب',
      'res.private': 'عشاء خاص', 'res.privateV': 'حتى 20 ضيفاً، عند الطلب',
      'res.date': 'التاريخ', 'res.time': 'الوقت', 'res.timePh': 'اختر الوقت',
      'res.guests': 'عدد الضيوف', 'res.guestsPh': 'كم عددكم؟',
      'res.occasion': 'المناسبة (اختياري)', 'res.occNone': 'لا شيء', 'res.occB': 'عيد ميلاد',
      'res.occA': 'ذكرى زواج', 'res.occBus': 'عشاء عمل', 'res.occRom': 'عشاء رومانسي',
      'res.name': 'الاسم الكامل', 'res.namePh': 'اسمك الكامل', 'res.phoneL': 'الهاتف',
      'res.notes': 'طلبات خاصة (اختياري)', 'res.notesPh': 'حساسية، تفضيلات الجلوس، احتفالات…',
      'res.submit': 'تأكيد الحجز', 'res.successH': 'شكراً — تم حجز طاولتك.',
      'res.successP': 'سنتصل بك للتأكيد. نتطلع إلى استقبالك في ميزون تابل.',
      'gal.eyebrow': 'المعرض', 'gal.h2': 'لحظات في <em>ميزون تابل</em>',
      'gal.sub': 'شموع وزعفران وأطباق تستحق أن تُتذكَّر.',
      'test.eyebrow': 'ماذا يقول ضيوفنا', 'test.h2': 'محبوبة في <em>فاس</em> — وخارجها',
      't1q': '«البسطيلة وحدها تستحق الرحلة إلى فاس. ضوء الشموع، والزعفران في الهواء، وقاعة تشعرك بعام 1976 بأجمل صوره.»',
      't2q': '«كان عشاء ذكرى زواجنا في ميزون تابل مثالياً — طاجين لحم الضأن، وقائمة التذوق، والطاقم الذي يتذكر أسماءنا. خمسون عاماً مستحقة بجدارة.»',
      't3q': '«أنيقة دون تكلّف. سمك القاروص المشوي بالشرمولة كان أفضل سمك أكلته في المغرب، وكريم بروليه كان ختاماً مثالياً.»',
      'vis.eyebrow': 'الأوقات والموقع', 'vis.h2': 'تجدنا في <em>المدينة القديمة</em>',
      'vis.days': 'الاثنين – الأحد', 'vis.kitchen': 'إغلاق المطبخ', 'vis.address': 'العنوان',
      'vis.addressV': 'المدينة القديمة، فاس، المغرب', 'vis.phone': 'الهاتف',
      'vis.cta1': 'احجز طاولة', 'vis.cta2': 'اطلب من القائمة',
      'vis.card': 'المدينة القديمة، فاس، المغرب · مفتوح يومياً \u206612:00 – 23:00\u2069',
      'foot.tag': 'مطبخ فرنسي عصري بروح خالدة.<br>منذ 1976 — نحتفل بخمسين عاماً في فاس.',
      'foot.badge': 'الذكرى الخمسون · \u20661976 – 2026\u2069',
      'foot.explore': 'استكشف', 'foot.visit': 'زيارتنا',
      'foot.bottom': '© 2026 ميزون تابل، فاس. جميع الحقوق محفوظة. · الذكرى الخمسون',
      'cart.title': 'طلبك', 'cart.empty': 'طلبك فارغ.<br>أضف طبقاً من القائمة للبدء.',
      'cart.subtotal': 'المجموع الفرعي', 'cart.service': 'الخدمة (10%)', 'cart.delivery': 'التوصيل في فاس',
      'cart.total': 'المجموع', 'cart.checkout': 'الدفع', 'cart.name': 'اسمك', 'cart.namePh': 'الاسم الكامل',
      'cart.phone': 'الهاتف', 'cart.pickup': 'الاستلام من المطعم', 'cart.deliveryOpt': 'التوصيل في فاس \u2066(+20 MAD)\u2069',
      'cart.address': 'عنوان التوصيل', 'cart.addressPh': 'الشارع، الحي، فاس',
      'cart.notes': 'ملاحظات (اختياري)', 'cart.notesPh': 'حساسية، أدوات مائدة، توقيت…',
      'cart.submit': 'تأكيد الطلب', 'cart.clear': 'إفراغ الطلب',
      'cart.successH': 'شكراً — تم تأكيد طلبك.',
      'cart.successP': 'ادفع في المطعم، أو اتصل على <a href="tel:+212535000000">+212 5 35 00 00 00</a> مع رقم طلبك.',
      'cart.done': 'تم', 'cart.each': 'للطبق', 'cart.remove': 'إزالة',
      'js.added': 'تمت إضافة {name} إلى طلبك', 'js.cleared': 'تم إفراغ الطلب',
      'js.empty': 'طلبك فارغ.', 'js.nameErr': 'يُرجى إدخال اسمك الكامل.',
      'js.phoneErr': 'يُرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
      'js.addrErr': 'يُرجى إدخال عنوان توصيل في فاس.',
      'js.item': 'طبق', 'js.items': 'أطباق', 'js.pickup': 'الاستلام من المطعم.',
      'js.deliveryTo': 'التوصيل إلى {addr}.', 'js.underName': 'باسم {name}.',
      'js.notesLabel': 'ملاحظات: {notes}',
      'js.resDateErr': 'يُرجى اختيار تاريخ.', 'js.resPastErr': 'لا يمكن أن يكون التاريخ في الماضي.',
      'js.resTimeErr': 'يُرجى اختيار وقت.', 'js.resGuestsErr': 'يُرجى اختيار عدد الضيوف.',
      'js.resNameErr': 'يُرجى إدخال اسمك الكامل.', 'js.resPhoneErr': 'يُرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
      'js.guest': 'ضيف', 'js.guests': 'ضيوف', 'js.occasion': 'المناسبة: {occ}.',
      'js.resConfirmed': 'تم تأكيد الحجز'
    }
  };

  var LOCALES = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA' };
  var lang = 'en';
  try {
    var saved = localStorage.getItem('maison-table-lang');
    if (saved && I18N[saved]) lang = saved;
  } catch (e) { /* private mode */ }

  function t(key) {
    var d = I18N[lang] || I18N.en;
    return (d[key] !== undefined ? d[key] : (I18N.en[key] || key));
  }
  function dishById(id) {
    for (var i = 0; i < DISHES.length; i++) if (DISHES[i].id === id) return DISHES[i];
    return null;
  }
  function dishName(d) { return d.name[lang] || d.name.en; }

  /* ================= LANGUAGE ================= */
  function applyLang(next) {
    lang = I18N[next] ? next : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.title = t('meta.title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('.lang-option').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    var langCode = document.getElementById('langCode');
    if (langCode) langCode.textContent = lang.toUpperCase();
    try { localStorage.setItem('maison-table-lang', lang); } catch (e) { /* ignore */ }
    renderMenu();
    renderSignature();
    renderGallery();
    renderCart();
  }

  /* ================= LANGUAGE DROPDOWN ================= */
  var langSwitch = document.getElementById('langSwitch');
  var langToggle = document.getElementById('langToggle');
  function closeLangMenu() {
    if (!langSwitch) return;
    langSwitch.classList.remove('open');
    if (langToggle) langToggle.setAttribute('aria-expanded', 'false');
  }
  if (langToggle && langSwitch) {
    langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = langSwitch.classList.toggle('open');
      langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.lang-option').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.dataset.lang); closeLangMenu(); });
  });
  document.addEventListener('click', function (e) {
    if (langSwitch && !langSwitch.contains(e.target)) closeLangMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLangMenu();
  });

  /* ================= MENU RENDER ================= */
  function renderMenu() {
    ['starters', 'mains', 'desserts', 'drinks'].forEach(function (cat) {
      var panel = document.getElementById('panel-' + cat);
      if (!panel) return;
      panel.innerHTML = '';
      DISHES.filter(function (d) { return d.cat === cat; }).forEach(function (d) {
        var art = document.createElement('article');
        art.className = 'dish';
        var img = document.createElement('img');
        img.className = 'dish-photo';
        img.src = d.img; img.alt = dishName(d); img.loading = 'eager';
        var main = document.createElement('div');
        main.className = 'dish-main';
        var top = document.createElement('div');
        top.className = 'dish-top';
        var h = document.createElement('h3');
        h.textContent = dishName(d);
        var dots = document.createElement('span');
        dots.className = 'dots'; dots.setAttribute('aria-hidden', 'true');
        var pr = document.createElement('span');
        pr.className = 'price';
        pr.textContent = d.price + ' MAD';
        top.appendChild(h); top.appendChild(dots); top.appendChild(pr);
        var p = document.createElement('p');
        p.textContent = d.desc[lang] || d.desc.en;
        main.appendChild(top); main.appendChild(p);
        var btn = document.createElement('button');
        btn.className = 'btn-add'; btn.type = 'button';
        btn.textContent = t('menu.add');
        btn.setAttribute('data-add', d.id);
        btn.setAttribute('data-price', String(d.price));
        btn.addEventListener('click', function () { addToCart(d.id); });
        art.appendChild(img); art.appendChild(main); art.appendChild(btn);
        panel.appendChild(art);
      });
    });
  }

  /* ================= SIGNATURE ================= */
  function renderSignature() {
    var grid = document.getElementById('sigGrid');
    if (!grid) return;
    grid.innerHTML = '';
    SIGNATURE_IDS.forEach(function (id) {
      var d = dishById(id);
      if (!d) return;
      var card = document.createElement('article');
      card.className = 'sig-card reveal visible';
      var img = document.createElement('img');
      img.src = d.img.replace('w=400', 'w=900'); img.alt = dishName(d); img.loading = 'lazy';
      var body = document.createElement('div');
      body.className = 'sig-body';
      var tag = document.createElement('span');
      tag.className = 'sig-tag'; tag.textContent = t('sig.tag');
      var h = document.createElement('h3');
      h.textContent = dishName(d);
      var p = document.createElement('p');
      p.textContent = d.desc[lang] || d.desc.en;
      var foot = document.createElement('div');
      foot.className = 'sig-foot';
      var pr = document.createElement('span');
      pr.className = 'sig-price'; pr.textContent = d.price + ' MAD';
      var btn = document.createElement('button');
      btn.className = 'btn-add'; btn.type = 'button';
      btn.textContent = t('menu.add');
      btn.setAttribute('data-add', d.id);
      btn.addEventListener('click', function () { addToCart(d.id); });
      foot.appendChild(pr); foot.appendChild(btn);
      body.appendChild(tag); body.appendChild(h); body.appendChild(p); body.appendChild(foot);
      card.appendChild(img); card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ================= GALLERY + LIGHTBOX ================= */
  var lbIndex = 0;
  function renderGallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    GALLERY.forEach(function (g, i) {
      var fig = document.createElement('figure');
      fig.className = 'reveal visible';
      var img = document.createElement('img');
      img.src = g.img; img.alt = g.cap[lang] || g.cap.en; img.loading = 'lazy';
      var cap = document.createElement('figcaption');
      cap.textContent = g.cap[lang] || g.cap.en;
      fig.appendChild(img); fig.appendChild(cap);
      fig.addEventListener('click', function () { openLightbox(i); });
      grid.appendChild(fig);
    });
  }
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCap = document.getElementById('lightboxCap');
  function openLightbox(i) {
    lbIndex = i;
    var g = GALLERY[lbIndex];
    lightboxImg.src = g.img;
    lightboxImg.alt = g.cap[lang] || g.cap.en;
    lightboxCap.textContent = g.cap[lang] || g.cap.en;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + GALLERY.length) % GALLERY.length;
    openLightbox(lbIndex);
  }
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', function () { stepLightbox(-1); });
  document.getElementById('lightboxNext').addEventListener('click', function () { stepLightbox(1); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

  /* ================= NAV / MISC ================= */
  var nav = document.querySelector('.nav');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open menu');
    });
  });

  /* ---------- Menu tabs ---------- */
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (x) {
        x.classList.remove('active');
        x.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.menu-panel').forEach(function (p) { p.classList.remove('active'); });
      var panel = document.getElementById('panel-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  /* ================= CART ================= */
  var DELIVERY_FEE = 20;
  var cart = {}; // dish id -> qty
  var drawer = document.getElementById('cartDrawer');
  var overlay = document.getElementById('drawerOverlay');
  var cartItemsEl = document.getElementById('cartItems');
  var cartEmptyEl = document.getElementById('cartEmpty');
  var cartFootEl = document.getElementById('cartFoot');
  var cartCountEl = document.getElementById('cartCount');
  var checkoutForm = document.getElementById('checkoutForm');
  var orderSuccessEl = document.getElementById('orderSuccess');

  function isDelivery() {
    var sel = checkoutForm.querySelector('input[name="fulfil"]:checked');
    return sel && sel.value === 'Delivery';
  }

  function totals() {
    var subtotal = 0, count = 0;
    Object.keys(cart).forEach(function (id) {
      var d = dishById(id);
      if (!d) return;
      subtotal += d.price * cart[id];
      count += cart[id];
    });
    var service = Math.round(subtotal * 0.10);
    var delivery = (subtotal > 0 && isDelivery()) ? DELIVERY_FEE : 0;
    return { subtotal: subtotal, service: service, delivery: delivery, total: subtotal + service + delivery, count: count };
  }

  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    document.body.style.overflow = '';
  }
  document.getElementById('cartOpenBtn').addEventListener('click', openDrawer);
  document.getElementById('cartCloseBtn').addEventListener('click', closeDrawer);
  document.getElementById('orderDoneBtn').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDrawer(); closeLightbox(); }
    if (!lightbox.hidden && e.key === 'ArrowLeft') stepLightbox(document.documentElement.dir === 'rtl' ? 1 : -1);
    if (!lightbox.hidden && e.key === 'ArrowRight') stepLightbox(document.documentElement.dir === 'rtl' ? -1 : 1);
  });

  function renderCart() {
    var ids = Object.keys(cart);
    var tt = totals();
    cartItemsEl.innerHTML = '';
    ids.forEach(function (id) {
      var d = dishById(id);
      if (!d) return;
      var qty = cart[id];
      var li = document.createElement('li');
      var info = document.createElement('div');
      var nm = document.createElement('div');
      nm.className = 'ci-name'; nm.textContent = dishName(d);
      var pr = document.createElement('div');
      pr.className = 'ci-price';
      pr.textContent = '\u2066' + d.price + ' MAD' + '\u2069' + ' ' + t('cart.each') + ' · ' + '\u2066' + (d.price * qty) + ' MAD' + '\u2069';
      info.appendChild(nm); info.appendChild(pr);
      var qtyBox = document.createElement('div');
      qtyBox.className = 'qty';
      var dec = document.createElement('button');
      dec.type = 'button'; dec.textContent = '−';
      dec.setAttribute('aria-label', 'Decrease quantity');
      dec.addEventListener('click', function () {
        cart[id] -= 1;
        if (cart[id] <= 0) delete cart[id];
        renderCart();
      });
      var q = document.createElement('span');
      q.textContent = qty;
      var inc = document.createElement('button');
      inc.type = 'button'; inc.textContent = '+';
      inc.setAttribute('aria-label', 'Increase quantity');
      inc.addEventListener('click', function () { cart[id] += 1; renderCart(); });
      qtyBox.appendChild(dec); qtyBox.appendChild(q); qtyBox.appendChild(inc);
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'ci-remove'; rm.textContent = t('cart.remove');
      rm.addEventListener('click', function () { delete cart[id]; renderCart(); });
      li.appendChild(info); li.appendChild(qtyBox); li.appendChild(rm);
      cartItemsEl.appendChild(li);
    });
    cartCountEl.textContent = tt.count;
    cartEmptyEl.style.display = ids.length ? 'none' : '';
    cartFootEl.hidden = !ids.length;
    orderSuccessEl.hidden = true;
    checkoutForm.hidden = false;
    document.getElementById('cartSubtotal').textContent = tt.subtotal + ' MAD';
    document.getElementById('cartService').textContent = tt.service + ' MAD';
    document.getElementById('deliveryRow').hidden = !(tt.delivery > 0);
    document.getElementById('cartDelivery').textContent = tt.delivery + ' MAD';
    document.getElementById('cartTotal').textContent = tt.total + ' MAD';
  }

  function addToCart(id) {
    var d = dishById(id);
    if (!d) return;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    showToast(t('js.added').replace('{name}', dishName(d)));
  }

  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () { addToCart(btn.dataset.add); });
  });

  document.getElementById('clearCartBtn').addEventListener('click', function () {
    cart = {};
    renderCart();
    showToast(t('js.cleared'));
  });

  /* ---------- Checkout ---------- */
  var addressWrap = document.getElementById('coAddressWrap');
  checkoutForm.querySelectorAll('input[name="fulfil"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      addressWrap.hidden = !isDelivery();
      renderCart();
    });
  });

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var errorEl = document.getElementById('coError');
    var errors = [];
    var name = document.getElementById('coName').value.trim();
    var phone = document.getElementById('coPhone').value.trim();
    var address = document.getElementById('coAddress').value.trim();
    var notes = document.getElementById('coNotes').value.trim();
    var tt = totals();

    if (!Object.keys(cart).length) errors.push(t('js.empty'));
    if (name.length < 2) errors.push(t('js.nameErr'));
    var digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) errors.push(t('js.phoneErr'));
    if (isDelivery() && address.length < 5) errors.push(t('js.addrErr'));

    if (errors.length) {
      errorEl.textContent = errors.join(' ');
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    var orderNo = 'MT-' + Math.floor(100000 + Math.random() * 900000);
    var unit = tt.count === 1 ? t('js.item') : t('js.items');
    var fulfil = isDelivery()
      ? t('js.deliveryTo').replace('{addr}', address)
      : t('js.pickup');
    document.getElementById('orderSuccessText').textContent =
      'Order ' + orderNo + ' · ' + tt.count + ' ' + unit + ' · ' + '\u2066' + tt.total + ' MAD' + '\u2069' + ' · ' +
      fulfil + ' ' + t('js.underName').replace('{name}', name) +
      (notes ? ' ' + t('js.notesLabel').replace('{notes}', notes) : '');
    checkoutForm.hidden = true;
    orderSuccessEl.hidden = false;
    cart = {};
    cartItemsEl.innerHTML = '';
    cartCountEl.textContent = '0';
    cartEmptyEl.style.display = 'none';
    document.getElementById('cartSubtotal').textContent = '0 MAD';
    document.getElementById('cartService').textContent = '0 MAD';
    document.getElementById('cartTotal').textContent = '0 MAD';
    orderSuccessEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ================= RESERVATION ================= */
  var form = document.getElementById('resForm');
  var dateInput = document.getElementById('resDate');
  var today = new Date();
  var iso = today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');
  dateInput.min = iso;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errorEl = document.getElementById('resError');
    var successEl = document.getElementById('resSuccess');
    var errors = [];

    var date = dateInput.value;
    var time = document.getElementById('resTime').value;
    var guests = document.getElementById('resGuests').value;
    var name = document.getElementById('resName').value.trim();
    var phone = document.getElementById('resPhone').value.trim();

    if (!date) errors.push(t('js.resDateErr'));
    else if (date < iso) errors.push(t('js.resPastErr'));
    if (!time) errors.push(t('js.resTimeErr'));
    if (!guests) errors.push(t('js.resGuestsErr'));
    if (name.length < 2) errors.push(t('js.resNameErr'));
    var digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) errors.push(t('js.resPhoneErr'));

    if (errors.length) {
      errorEl.textContent = errors.join(' ');
      errorEl.hidden = false;
      successEl.hidden = true;
      return;
    }
    errorEl.hidden = true;
    var occasion = document.getElementById('resOccasion');
    var occText = occasion.options[occasion.selectedIndex].textContent;
    var niceDate = new Date(date + 'T12:00:00').toLocaleDateString(LOCALES[lang] || 'en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    var resNo = 'MT-' + Math.floor(100000 + Math.random() * 900000);
    var guestWord = guests === '1' ? t('js.guest') : t('js.guests');
    document.getElementById('resSuccessText').textContent =
      'Reservation ' + resNo + ' · ' +
      (lang === 'ar'
        ? 'طاولة لـ ' + guests + ' ' + guestWord + ' — ' + niceDate + ' ' + time + '، ' + t('js.underName').replace('{name}', name)
        : 'Table for ' + guests + ' ' + guestWord + ' — ' + niceDate + ' at ' + time + ', ' + t('js.underName').replace('{name}', name)) +
      (occasion.value ? ' ' + t('js.occasion').replace('{occ}', occText) : '');
    successEl.hidden = false;
    form.querySelectorAll('input, select, textarea').forEach(function (f) { f.disabled = true; });
    form.querySelector('button[type="submit"]').textContent = t('js.resConfirmed');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ================= REVEAL ================= */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });

  /* ================= INIT ================= */
  applyLang(lang);
})();
