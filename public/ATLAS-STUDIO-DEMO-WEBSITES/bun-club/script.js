// BUN CLUB — flagship build
// Cart, menu tabs, hamburger, checkout validation, gallery lightbox,
// scroll-spy nav, scroll reveal, trilingual (EN/FR/AR).
(function () {
  'use strict';

  var DELIVERY_FEE = 15;
  var FREE_DELIVERY_OVER = 150;
  var cart = {}; // id -> { id, name, nameKey, price, qty }

  // ---------- i18n ----------
  var LANG_KEY = 'bun-lang';
  var LANGS = ['en', 'fr', 'ar'];
  var RTL = { ar: true };

  var I18N = {
    en: {
      title: 'BUN CLUB — The Original Burger | Fast Food in Fès, Morocco',
      nav_why: 'Why Us', nav_menu: 'Menu', nav_combos: 'Combos',
      nav_gallery: 'Gallery', nav_visit: 'Visit Us',
      order_now: 'Order Now', order_now_arrow: 'Order Now →',
      cart_btn_label: 'My Order',
      aria_home: 'BUN CLUB home', aria_cart: 'Open your order',
      aria_menu_open: 'Open menu', aria_menu_close: 'Close menu',
      aria_order: 'Your order', aria_close_cart: 'Close cart',
      aria_close_checkout: 'Close checkout', aria_close_photo: 'Close photo',
      aria_lightbox: 'Photo viewer', aria_tabs: 'Menu categories',
      hero_eyebrow: 'The Original Burger — Fès, Morocco',
      hero_l1: 'THE ORIGINAL', hero_l2: 'BURGER',
      hero_l3: 'SAVORY &', hero_l4: 'DELICIOUS',
      hero_sub: 'Flame-grilled beef, melted cheese, buns baked fresh every morning. Burgers, tacos, pizza & sandwiches — hot, fast and made to order.',
      hero_cta_menu: 'See the Menu',
      hero_stat1_v: '30 min', hero_stat1_l: 'Delivery',
      hero_stat2_v: '4.9 ★', hero_stat2_l: '1,200+ reviews',
      hero_stat3_v: '15 MAD', hero_stat3_l: 'Delivery · Free over 150',
      hero_strip: 'BURGERS • TACOS • PIZZA • SANDWICHES • FRIES • MILKSHAKES • BUN CLUB • SAVORY & DELICIOUS • ',
      sticker_text: '100% HALAL • FRESH DAILY • BUN CLUB • ',
      hero_from: 'From only',
      chip_double: 'Double Cheese', chip_best: '4.9 — Best in Fès',
      about_kicker: 'Why BUN CLUB',
      about_h2: 'NOT JUST FAST FOOD.<br><span>REAL FOOD, FAST.</span>',
      about_text: 'We started BUN CLUB with one idea: a burger should taste like it was made for you, not pulled off a shelf. Every patty is flame-grilled to order, every bun is baked in the morning, and every sauce is made in our own kitchen.',
      about_badge_t: 'Since 2019', about_badge_s: 'Serving Fès',
      about_1_t: 'Flame-grilled, never frozen',
      about_1_d: '100% halal beef and chicken, grilled when you order — never reheated.',
      about_2_t: 'Buns baked every morning',
      about_2_d: 'Soft, golden, toasted on the grill right before your burger is built.',
      about_3_t: '30-minute delivery',
      about_3_d: 'Hot at your door across Fès — or your money back on the delivery fee.',
      about_4_t: 'Honest prices',
      about_4_d: 'Big portions from 28 MAD. No small print, no surprises at checkout.',
      menu_kicker: 'Our Menu',
      menu_h2: 'EAT BIG. <span>PAY SMALL.</span>',
      menu_sub: 'Everything is made fresh to order. Pick a category, add what you love, and check out in one minute.',
      tab_all: 'All', tab_burgers: 'Burgers', tab_tacos: 'Tacos', tab_pizza: 'Pizza',
      tab_sandwiches: 'Sandwiches', tab_sides: 'Sides', tab_shakes: 'Shakes & Drinks',
      item_classic: 'Classic Burger',
      item_classic_d: 'Flame-grilled beef, cheddar, lettuce, tomato, house sauce, toasted bun.',
      item_double: 'Double Cheese Burger',
      item_double_d: 'Two beef patties, double cheddar, pickles, onions, smoky mayo.',
      item_chicken: 'Chicken Burger',
      item_chicken_d: 'Crispy fried chicken, coleslaw, honey mustard, soft potato bun.',
      item_bbq: 'Smoky BBQ Burger',
      item_bbq_d: 'Beef patty, BBQ sauce, crispy onions, jalapeños, melted cheese.',
      item_beef_tacos: 'Beef Tacos',
      item_beef_tacos_d: 'Seasoned minced beef, cheese sauce, fries inside, algérienne sauce.',
      item_chicken_tacos: 'Chicken Tacos',
      item_chicken_tacos_d: 'Grilled chicken, cheese sauce, fries, fresh salad, your choice of sauce.',
      item_margherita: 'Margherita Pizza',
      item_margherita_d: 'Tomato sauce, fresh mozzarella, basil, olive oil, wood-fired crust.',
      item_pepperoni: 'Pepperoni Pizza',
      item_pepperoni_d: 'Double pepperoni, mozzarella, tomato sauce, oregano, crispy edges.',
      item_club: 'Club Sandwich',
      item_club_d: 'Grilled chicken, egg, cheese, tomato, mayo on toasted bread, fries on the side.',
      item_grilled: 'Grilled Chicken Sandwich',
      item_grilled_d: 'Marinated grilled chicken, avocado cream, salad, whole-grain bread.',
      item_fries: 'French Fries',
      item_fries_d: 'Golden, crispy, lightly salted. Add cheese sauce for +5 MAD at checkout note.',
      item_wings: 'Chicken Wings (6 pcs)',
      item_wings_d: 'Crispy wings tossed in BBQ or spicy sauce, with ranch dip.',
      item_shake: 'Milkshake',
      item_shake_d: 'Thick vanilla, chocolate or strawberry milkshake, whipped cream on top.',
      item_drink: 'Soft Drink',
      item_drink_d: 'Chilled soft drink — Coca-Cola, Fanta, Sprite or water (33 cl).',
      tag_best: 'BEST SELLER', tag_double: 'DOUBLE',
      tag_spicy: '🔥 SPICY', tag_loved: 'MOST LOVED',
      add: 'Add +',
      menu_note: 'All prices in Moroccan Dirham (MAD), taxes included. 100% halal. Ask in-store about allergens.',
      combos_kicker: 'Combos & Deals',
      combos_h2: 'DEALS THAT <span>HIT DIFFERENT.</span>',
      combos_sub: 'Bundle up and save — every combo comes with fries and a soft drink.',
      combo_solo_tag: 'SOLO · SAVE 13 MAD', combo_solo: 'Solo Lunch Deal',
      combo_solo_d: 'Classic Burger + Fries + Soft Drink. The perfect lunch, every day 12h–15h.',
      combo_duo_tag: 'DUO · SAVE 21 MAD', combo_duo: 'Duo Burger Combo',
      combo_duo_d: '2 × Double Cheese Burgers + Large Fries + 2 Soft Drinks. Made for two.',
      combo_family_tag: 'FAMILY · SAVE 36 MAD', combo_family: 'Family Feast',
      combo_family_d: 'Pepperoni Pizza + 2 Chicken Burgers + Wings + Large Fries + 4 Drinks.',
      combo_ribbon: 'MOST POPULAR', add_combo: 'Add Combo +',
      combos_note: 'Combos are available for dine-in, takeaway and delivery. One combo per order? No — stack as many as you like.',
      gal_kicker: 'Fresh From The Grill',
      gal_h2: 'TASTE IT <span>WITH YOUR EYES.</span>',
      gal_sub: 'Tap any photo to see it bigger.',
      gal_cap1: 'Signature Burger', gal_cap2: 'Double Cheese',
      gal_cap3: 'Burger & Fries', gal_cap4: 'Fresh Pizza',
      gal_cap5: 'Loaded Meal', gal_cap6: 'Milkshakes',
      gal_cap7: 'Tacos Night', gal_cap8: 'Smoky BBQ',
      testi_kicker: 'What Fès Says',
      testi_h2: 'LOVED BY <span>THE CITY.</span>',
      testi1_q: '“The Double Cheese is honestly the best burger in Fès. Hot, juicy, and it arrived in 25 minutes.”',
      testi1_m: '— Agdal, Fès',
      testi2_q: '“Family Feast every Friday now. The kids fight over the wings and the pizza is always fresh.”',
      testi2_m: '— Centre-ville, Fès',
      testi3_q: '“Ordered the Solo Lunch Deal at work three times this week. Fast, cheap, and seriously tasty.”',
      testi3_m: '— Saïss, Fès',
      visit_kicker: 'Hours & Location',
      visit_h2: 'COME HUNGRY.<br><span>LEAVE HAPPY.</span>',
      visit_addr_l: 'Address',
      visit_hours_l: 'Hours',
      visit_hours_v: 'Mon – Sun · 11:00 – 23:00<br>Kitchen closes 22:30 · Delivery until 22:00',
      visit_phone_l: 'Phone', visit_phone_s: '— call to order',
      visit_email_l: 'Email', visit_delivery_l: 'Delivery',
      visit_delivery_v: '15 MAD · Free over 150 MAD · Fès & surroundings',
      visit_cta: 'Order for Delivery →',
      visit_map_t: 'BUN CLUB — Fès', visit_map_s: 'Open now · 11:00 – 23:00',
      visit_maps: 'Get Directions →',
      foot_tagline: 'The Original Burger — savory & delicious, in the heart of Fès. 100% halal, fresh daily.',
      foot_explore_h: 'Explore', foot_contact_h: 'Contact', foot_follow_h: 'Follow Us',
      foot_follow_p: 'New deals every week.',
      foot_hours: 'Open daily 11:00 – 23:00',
      foot_bottom: '© 2026 BUN CLUB — Fès, Morocco. All rights reserved. Prices in MAD, taxes included.',
      cart_title: 'Your Order 🛒',
      cart_empty: 'Your order is empty.<br>Add something tasty from the menu 👆',
      cart_subtotal: 'Subtotal', cart_delivery: 'Delivery', cart_total: 'Total',
      cart_free: 'FREE', cart_each: 'each', cart_remove: 'Remove',
      cart_checkout: 'Checkout →', cart_clear: 'Clear Order',
      cart_free_more: 'Add {n} more for FREE delivery',
      cart_free_unlocked: '🎉 You unlocked FREE delivery!',
      toast_added: '✓ Added: {name} — {price}',
      toast_cleared: 'Order cleared.',
      toast_empty: 'Your order is empty — add something first!',
      toast_fix: 'Please fix the highlighted fields.',
      co_title: 'Checkout',
      co_sub: 'Delivery in about 30 minutes. Pay cash on delivery or by card.',
      co_total_label: 'Order total:',
      f_name: 'Full name *', f_name_ph: 'e.g. Mohamed Gaouzi',
      f_phone: 'Phone *', f_phone_ph: 'e.g. 06 12 34 56 78',
      f_address: 'Delivery address *', f_address_ph: 'Street, building, neighbourhood — Fès',
      f_payment: 'Payment method *',
      pay_cash: 'Cash on delivery', pay_card: 'Card on delivery',
      f_notes: 'Notes (optional)', f_notes_ph: 'No onions, extra sauce…',
      f_submit: 'Confirm Order →',
      err_name: 'Please enter your full name.',
      err_phone: 'Please enter a valid phone number (at least 9 digits).',
      err_address: 'Please enter your full delivery address in Fès.',
      suc_title: 'Order confirmed!',
      suc_p1: 'Thank you,', suc_p2: '. Your order', suc_p3: 'is on its way — about 30 minutes.',
      suc_detail: '{items} — Total {total} · {pay} · To: {addr}{note} · We will call {phone} if needed.',
      suc_note_pre: ' · Note: ',
      suc_done: 'Back to Menu'
    },
    fr: {
      title: 'BUN CLUB — Le Burger Original | Fast-food à Fès, Maroc',
      nav_why: 'Pourquoi nous', nav_menu: 'Menu', nav_combos: 'Combos',
      nav_gallery: 'Galerie', nav_visit: 'Nous trouver',
      order_now: 'Commander', order_now_arrow: 'Commander →',
      cart_btn_label: 'Ma commande',
      aria_home: 'BUN CLUB — accueil', aria_cart: 'Ouvrir votre commande',
      aria_menu_open: 'Ouvrir le menu', aria_menu_close: 'Fermer le menu',
      aria_order: 'Votre commande', aria_close_cart: 'Fermer le panier',
      aria_close_checkout: 'Fermer le paiement', aria_close_photo: 'Fermer la photo',
      aria_lightbox: 'Visionneuse photo', aria_tabs: 'Catégories du menu',
      hero_eyebrow: 'Le Burger Original — Fès, Maroc',
      hero_l1: 'LE BURGER', hero_l2: 'ORIGINAL',
      hero_l3: 'SAVOUREUX &', hero_l4: 'DÉLICIEUX',
      hero_sub: 'Bœuf grillé à la flamme, fromage fondu, pains cuits frais chaque matin. Burgers, tacos, pizzas et sandwichs — chauds, rapides et faits sur commande.',
      hero_cta_menu: 'Voir le menu',
      hero_stat1_v: '30 min', hero_stat1_l: 'Livraison',
      hero_stat2_v: '4,9 ★', hero_stat2_l: '1 200+ avis',
      hero_stat3_v: '15 MAD', hero_stat3_l: 'Livraison · Gratuite dès 150',
      hero_strip: 'BURGERS • TACOS • PIZZAS • SANDWICHS • FRITES • MILKSHAKES • BUN CLUB • SAVOUREUX & DÉLICIEUX • ',
      sticker_text: '100% HALAL • FRESH DAILY • BUN CLUB • ',
      hero_from: 'À partir de',
      chip_double: 'Double Cheese', chip_best: '4,9 — Le meilleur de Fès',
      about_kicker: 'Pourquoi BUN CLUB',
      about_h2: 'PAS QUE DU FAST-FOOD.<br><span>DE LA VRAIE CUISINE, VITE SERVIE.</span>',
      about_text: 'Nous avons créé BUN CLUB avec une idée : un burger doit avoir le goût d’un plat fait pour vous, pas d’un produit sorti d’un rayon. Chaque steak est grillé à la flamme sur commande, chaque pain est cuit le matin, et chaque sauce est faite dans notre cuisine.',
      about_badge_t: 'Depuis 2019', about_badge_s: 'Au service de Fès',
      about_1_t: 'Grillé à la flamme, jamais congelé',
      about_1_d: 'Bœuf et poulet 100 % halal, grillés à la commande — jamais réchauffés.',
      about_2_t: 'Pains cuits chaque matin',
      about_2_d: 'Moelleux, dorés, toastés sur le grill juste avant d’assembler votre burger.',
      about_3_t: 'Livraison en 30 minutes',
      about_3_d: 'Chaud à votre porte partout à Fès — ou les frais de livraison remboursés.',
      about_4_t: 'Des prix honnêtes',
      about_4_d: 'De grosses portions dès 28 MAD. Pas de petites lignes, pas de surprise à la caisse.',
      menu_kicker: 'Notre menu',
      menu_h2: 'MANGEZ GRAND. <span>PAYEZ PETIT.</span>',
      menu_sub: 'Tout est fait frais sur commande. Choisissez une catégorie, ajoutez ce que vous aimez et payez en une minute.',
      tab_all: 'Tout', tab_burgers: 'Burgers', tab_tacos: 'Tacos', tab_pizza: 'Pizzas',
      tab_sandwiches: 'Sandwichs', tab_sides: 'Accompagnements', tab_shakes: 'Shakes & Boissons',
      item_classic: 'Classic Burger',
      item_classic_d: 'Bœuf grillé à la flamme, cheddar, laitue, tomate, sauce maison, pain toasté.',
      item_double: 'Double Cheese Burger',
      item_double_d: 'Deux steaks de bœuf, double cheddar, cornichons, oignons, mayo fumée.',
      item_chicken: 'Chicken Burger',
      item_chicken_d: 'Poulet frit croustillant, coleslaw, moutarde au miel, pain brioché moelleux.',
      item_bbq: 'Smoky BBQ Burger',
      item_bbq_d: 'Steak de bœuf, sauce BBQ, oignons croustillants, jalapeños, fromage fondu.',
      item_beef_tacos: 'Tacos au bœuf',
      item_beef_tacos_d: 'Bœuf haché assaisonné, sauce fromagère, frites à l’intérieur, sauce algérienne.',
      item_chicken_tacos: 'Tacos au poulet',
      item_chicken_tacos_d: 'Poulet grillé, sauce fromagère, frites, salade fraîche, sauce au choix.',
      item_margherita: 'Pizza Margherita',
      item_margherita_d: 'Sauce tomate, mozzarella fraîche, basilic, huile d’olive, pâte cuite au feu de bois.',
      item_pepperoni: 'Pizza Pepperoni',
      item_pepperoni_d: 'Double pepperoni, mozzarella, sauce tomate, origan, bords croustillants.',
      item_club: 'Club Sandwich',
      item_club_d: 'Poulet grillé, œuf, fromage, tomate, mayo sur pain toasté, frites en accompagnement.',
      item_grilled: 'Sandwich poulet grillé',
      item_grilled_d: 'Poulet grillé mariné, crème d’avocat, salade, pain complet.',
      item_fries: 'Frites',
      item_fries_d: 'Dorées, croustillantes, légèrement salées. Ajoutez la sauce fromagère pour +5 MAD en note à la commande.',
      item_wings: 'Ailes de poulet (6 pcs)',
      item_wings_d: 'Ailes croustillantes en sauce BBQ ou épicée, avec dip ranch.',
      item_shake: 'Milkshake',
      item_shake_d: 'Milkshake épais vanille, chocolat ou fraise, chantilly sur le dessus.',
      item_drink: 'Boisson gazeuse',
      item_drink_d: 'Boisson fraîche — Coca-Cola, Fanta, Sprite ou eau (33 cl).',
      tag_best: 'MEILLEURE VENTE', tag_double: 'DOUBLE',
      tag_spicy: '🔥 ÉPICÉ', tag_loved: 'LE PLUS AIMÉ',
      add: 'Ajouter +',
      menu_note: 'Tous les prix sont en dirhams marocains (MAD), taxes incluses. 100 % halal. Renseignez-vous en magasin pour les allergènes.',
      combos_kicker: 'Combos & Offres',
      combos_h2: 'DES OFFRES <span>QUI FONT LA DIFFÉRENCE.</span>',
      combos_sub: 'Regroupez et économisez — chaque combo est servi avec frites et boisson.',
      combo_solo_tag: 'SOLO · ÉCONOMISEZ 13 MAD', combo_solo: 'Menu Déjeuner Solo',
      combo_solo_d: 'Classic Burger + Frites + Boisson. Le déjeuner parfait, tous les jours de 12h à 15h.',
      combo_duo_tag: 'DUO · ÉCONOMISEZ 21 MAD', combo_duo: 'Combo Duo Burger',
      combo_duo_d: '2 × Burgers Double Cheese + Grandes Frites + 2 Boissons. Fait pour deux.',
      combo_family_tag: 'FAMILLE · ÉCONOMISEZ 36 MAD', combo_family: 'Festin en Famille',
      combo_family_d: 'Pizza Pepperoni + 2 Burgers Poulet + Ailes + Grandes Frites + 4 Boissons.',
      combo_ribbon: 'LE PLUS POPULAIRE', add_combo: 'Ajouter le combo +',
      combos_note: 'Combos disponibles sur place, à emporter et en livraison. Un combo par commande ? Non — cumulez-en autant que vous voulez.',
      gal_kicker: 'Frais, sortis du grill',
      gal_h2: 'GOÛTEZ <span>AVEC LES YEUX.</span>',
      gal_sub: 'Touchez une photo pour l’agrandir.',
      gal_cap1: 'Burger Signature', gal_cap2: 'Double Cheese',
      gal_cap3: 'Burger & Frites', gal_cap4: 'Pizza Fraîche',
      gal_cap5: 'Plat Généreux', gal_cap6: 'Milkshakes',
      gal_cap7: 'Soirée Tacos', gal_cap8: 'BBQ Fumé',
      testi_kicker: 'Ce que dit Fès',
      testi_h2: 'AIMÉ PAR <span>TOUTE LA VILLE.</span>',
      testi1_q: '« Le Double Cheese est honnêtement le meilleur burger de Fès. Chaud, juteux, livré en 25 minutes. »',
      testi1_m: '— Agdal, Fès',
      testi2_q: '« Le Festin en Famille tous les vendredis maintenant. Les enfants se battent pour les ailes et la pizza est toujours fraîche. »',
      testi2_m: '— Centre-ville, Fès',
      testi3_q: '« J’ai commandé le Menu Déjeuner Solo au travail trois fois cette semaine. Rapide, pas cher et vraiment délicieux. »',
      testi3_m: '— Saïss, Fès',
      visit_kicker: 'Horaires & Adresse',
      visit_h2: 'VENEZ AFFAMÉS.<br><span>REPARTEZ HEUREUX.</span>',
      visit_addr_l: 'Adresse',
      visit_hours_l: 'Horaires',
      visit_hours_v: 'lun – dim · 11h00 – 23h00<br>Cuisine fermée à 22h30 · Livraison jusqu’à 22h00',
      visit_phone_l: 'Téléphone', visit_phone_s: '— appelez pour commander',
      visit_email_l: 'E-mail', visit_delivery_l: 'Livraison',
      visit_delivery_v: '15 MAD · Gratuit dès 150 MAD · Fès et environs',
      visit_cta: 'Commander en livraison →',
      visit_map_t: 'BUN CLUB — Fès', visit_map_s: 'Ouvert · 11h00 – 23h00',
      visit_maps: 'Itinéraire →',
      foot_tagline: 'Le Burger Original — savoureux & délicieux, au cœur de Fès. 100 % halal, frais chaque jour.',
      foot_explore_h: 'Explorer', foot_contact_h: 'Contact', foot_follow_h: 'Suivez-nous',
      foot_follow_p: 'De nouvelles offres chaque semaine.',
      foot_hours: 'Ouvert tous les jours de 11h00 à 23h00',
      foot_bottom: '© 2026 BUN CLUB — Fès, Maroc. Tous droits réservés. Prix en MAD, taxes incluses.',
      cart_title: 'Votre commande 🛒',
      cart_empty: 'Votre commande est vide.<br>Ajoutez quelque chose de bon depuis le menu 👆',
      cart_subtotal: 'Sous-total', cart_delivery: 'Livraison', cart_total: 'Total',
      cart_free: 'GRATUIT', cart_each: 'pièce', cart_remove: 'Retirer',
      cart_checkout: 'Passer au paiement →', cart_clear: 'Vider la commande',
      cart_free_more: 'Ajoutez {n} de plus pour la livraison GRATUITE',
      cart_free_unlocked: '🎉 Vous avez débloqué la livraison GRATUITE !',
      toast_added: '✓ Ajouté : {name} — {price}',
      toast_cleared: 'Commande vidée.',
      toast_empty: 'Votre commande est vide — ajoutez d’abord quelque chose !',
      toast_fix: 'Veuillez corriger les champs surlignés.',
      co_title: 'Paiement',
      co_sub: 'Livraison en environ 30 minutes. Payez en espèces à la livraison ou par carte.',
      co_total_label: 'Total de la commande :',
      f_name: 'Nom complet *', f_name_ph: 'p. ex. Mohamed Gaouzi',
      f_phone: 'Téléphone *', f_phone_ph: 'p. ex. 06 12 34 56 78',
      f_address: 'Adresse de livraison *', f_address_ph: 'Rue, immeuble, quartier — Fès',
      f_payment: 'Mode de paiement *',
      pay_cash: 'Espèces à la livraison', pay_card: 'Carte à la livraison',
      f_notes: 'Notes (facultatif)', f_notes_ph: 'Sans oignons, sauce en plus…',
      f_submit: 'Confirmer la commande →',
      err_name: 'Veuillez saisir votre nom complet.',
      err_phone: 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
      err_address: 'Veuillez saisir votre adresse de livraison complète à Fès.',
      suc_title: 'Commande confirmée !',
      suc_p1: 'Merci,', suc_p2: '. Votre commande', suc_p3: 'est en route — environ 30 minutes.',
      suc_detail: '{items} — Total {total} · {pay} · À : {addr}{note} · Nous appellerons le {phone} si besoin.',
      suc_note_pre: ' · Note : ',
      suc_done: 'Retour au menu'
    },
    ar: {
      title: 'بَن كلوب — البرغر الأصلي | وجبات سريعة في فاس، المغرب',
      nav_why: 'لماذا نحن', nav_menu: 'القائمة', nav_combos: 'العروض',
      nav_gallery: 'المعرض', nav_visit: 'زورونا',
      order_now: 'اطلب الآن', order_now_arrow: 'اطلب الآن ←',
      cart_btn_label: 'طلبي',
      aria_home: 'بَن كلوب — الرئيسية', aria_cart: 'افتح طلبك',
      aria_menu_open: 'افتح القائمة', aria_menu_close: 'أغلق القائمة',
      aria_order: 'طلبك', aria_close_cart: 'أغلق السلة',
      aria_close_checkout: 'أغلق إتمام الطلب', aria_close_photo: 'أغلق الصورة',
      aria_lightbox: 'عارض الصور', aria_tabs: 'فئات القائمة',
      hero_eyebrow: 'البرغر الأصلي — فاس، المغرب',
      hero_l1: 'البرغر', hero_l2: 'الأصلي',
      hero_l3: 'لذيذ', hero_l4: 'وشهي',
      hero_sub: 'لحم بقري مشوي على اللهب، جبن ذائب، خبز يُخبز طازجًا كل صباح. برغر وتاكوس وبيتزا وسندويشات — ساخنة وسريعة ومُحضَّرة عند الطلب.',
      hero_cta_menu: 'شاهد القائمة',
      hero_stat1_v: '30 دقيقة', hero_stat1_l: 'التوصيل',
      hero_stat2_v: '4.9 ★', hero_stat2_l: 'أكثر من 1,200 تقييم',
      hero_stat3_v: '15 درهم', hero_stat3_l: 'التوصيل · مجاني فوق 150',
      hero_strip: 'برغر • تاكوس • بيتزا • سندويشات • بطاطس • ميلك شيك • بَن كلوب • لذيذ وشهي • ',
      sticker_text: 'حلال 100٪ • طازج يوميًا • بَن كلوب • ',
      hero_from: 'ابتداءً من',
      chip_double: 'دبل تشيز', chip_best: '4.9 — الأفضل في فاس',
      about_kicker: 'لماذا بَن كلوب',
      about_h2: 'ليس مجرد وجبات سريعة.<br><span>طعام حقيقي، بسرعة.</span>',
      about_text: 'بدأنا بَن كلوب بفكرة واحدة: يجب أن يكون طعم البرغر كأنه صُنع خصيصًا لك، لا كأنه أُخذ من رفّ. كل قطعة لحم تُشوى على اللهب عند الطلب، وكل خبزة تُخبز في الصباح، وكل صلصة تُحضَّر في مطبخنا.',
      about_badge_t: 'منذ 2019', about_badge_s: 'نخدم فاس',
      about_1_t: 'مشوي على اللهب، وليس مجمّدًا أبدًا',
      about_1_d: 'لحم بقري ودجاج حلال 100٪، يُشوى عند الطلب — ولا يُعاد تسخينه أبدًا.',
      about_2_t: 'خبز يُخبز كل صباح',
      about_2_d: 'طريّ وذهبي، يُحمَّص على الشواية قبل تحضير البرغر مباشرة.',
      about_3_t: 'توصيل خلال 30 دقيقة',
      about_3_d: 'ساخن إلى بابك في جميع أنحاء فاس — أو نعيد لك رسوم التوصيل.',
      about_4_t: 'أسعار صادقة',
      about_4_d: 'حصص كبيرة ابتداءً من 28 درهمًا. بلا شروط صغيرة وبلا مفاجآت عند الدفع.',
      menu_kicker: 'قائمتنا',
      menu_h2: 'كُلْ كثيرًا. <span>وادفع قليلًا.</span>',
      menu_sub: 'كل شيء يُحضَّر طازجًا عند الطلب. اختر فئة، وأضف ما تحب، وادفع خلال دقيقة واحدة.',
      tab_all: 'الكل', tab_burgers: 'برغر', tab_tacos: 'تاكوس', tab_pizza: 'بيتزا',
      tab_sandwiches: 'سندويشات', tab_sides: 'مقبّلات', tab_shakes: 'ميلك شيك ومشروبات',
      item_classic: 'كلاسيك برغر',
      item_classic_d: 'لحم بقري مشوي على اللهب، جبن شيدر، خس، طماطم، صلصة البيت، خبز محمّص.',
      item_double: 'دبل تشيز برغر',
      item_double_d: 'قطعتا لحم بقري، جبن شيدر مضاعف، مخلل، بصل، مايونيز مدخّن.',
      item_chicken: 'تشيكن برغر',
      item_chicken_d: 'دجاج مقرمش مقلي، كول سلو، خردل بالعسل، خبز بطاطس طري.',
      item_bbq: 'سموكي باربكيو برغر',
      item_bbq_d: 'قطعة لحم بقري، صلصة باربكيو، بصل مقرمش، هالبينو، جبن ذائب.',
      item_beef_tacos: 'تاكوس باللحم',
      item_beef_tacos_d: 'لحم بقري مفروم متبّل، صلصة الجبن، بطاطس بالداخل، صلصة جزائرية.',
      item_chicken_tacos: 'تاكوس بالدجاج',
      item_chicken_tacos_d: 'دجاج مشوي، صلصة الجبن، بطاطس، سلطة طازجة، صلصتك المفضلة.',
      item_margherita: 'بيتزا مارغريتا',
      item_margherita_d: 'صلصة طماطم، موزاريلا طازجة، ريحان، زيت زيتون، عجينة على الحطب.',
      item_pepperoni: 'بيتزا بيبروني',
      item_pepperoni_d: 'بيبروني مضاعف، موزاريلا، صلصة طماطم، أوريغانو، أطراف مقرمشة.',
      item_club: 'كلوب سندويش',
      item_club_d: 'دجاج مشوي، بيض، جبن، طماطم، مايونيز على خبز محمّص، مع بطاطس.',
      item_grilled: 'سندويش دجاج مشوي',
      item_grilled_d: 'دجاج مشوي متبّل، كريمة الأفوكادو، سلطة، خبز كامل.',
      item_fries: 'بطاطس مقلية',
      item_fries_d: 'ذهبية ومقرمشة، مملّحة قليلًا. أضف صلصة الجبن مقابل +5 دراهم في ملاحظة الطلب.',
      item_wings: 'أجنحة الدجاج (6 قطع)',
      item_wings_d: 'أجنحة مقرمشة بصلصة الباربكيو أو الحارة، مع صلصة الرانش.',
      item_shake: 'ميلك شيك',
      item_shake_d: 'ميلك شيك كثيف بالفانيليا أو الشوكولاتة أو الفراولة، مع كريمة مخفوقة.',
      item_drink: 'مشروب غازي',
      item_drink_d: 'مشروب غازي بارد — كوكا كولا أو فانتا أو سبرايت أو ماء (33 سل).',
      tag_best: 'الأكثر مبيعًا', tag_double: 'دبل',
      tag_spicy: '🔥 حار', tag_loved: 'الأكثر حبًا',
      add: 'أضف +',
      menu_note: 'جميع الأسعار بالدرهم المغربي، شاملة الضرائب. حلال 100٪. اسأل في المطعم عن مسببات الحساسية.',
      combos_kicker: 'العروض والتخفيضات',
      combos_h2: 'عروض <span>مختلفة تمامًا.</span>',
      combos_sub: 'اجمع ووفّر — كل عرض يأتي مع بطاطس ومشروب.',
      combo_solo_tag: 'فردي · وفّر 13 درهمًا', combo_solo: 'عرض الغداء الفردي',
      combo_solo_d: 'كلاسيك برغر + بطاطس + مشروب. الغداء المثالي، كل يوم من 12:00 إلى 15:00.',
      combo_duo_tag: 'ثنائي · وفّر 21 درهمًا', combo_duo: 'عرض برغر الثنائي',
      combo_duo_d: '2 × دبل تشيز برغر + بطاطس كبيرة + مشروبان. صُنع لشخصين.',
      combo_family_tag: 'عائلي · وفّر 36 درهمًا', combo_family: 'وليمة العائلة',
      combo_family_d: 'بيتزا بيبروني + 2 تشيكن برغر + أجنحة + بطاطس كبيرة + 4 مشروبات.',
      combo_ribbon: 'الأكثر شعبية', add_combo: 'أضف العرض +',
      combos_note: 'العروض متاحة في المطعم وللأخذ والتوصيل. عرض واحد لكل طلب؟ لا — أضف ما تشاء.',
      gal_kicker: 'طازج من الشواية',
      gal_h2: 'تذوَّقْ <span>بعينيك.</span>',
      gal_sub: 'المس أي صورة لرؤيتها أكبر.',
      gal_cap1: 'البرغر المميز', gal_cap2: 'دبل تشيز',
      gal_cap3: 'برغر وبطاطس', gal_cap4: 'بيتزا طازجة',
      gal_cap5: 'وجبة عامرة', gal_cap6: 'ميلك شيك',
      gal_cap7: 'ليلة التاكوس', gal_cap8: 'باربكيو مدخّن',
      testi_kicker: 'ماذا تقول فاس',
      testi_h2: 'محبوب <span>من المدينة.</span>',
      testi1_q: '«الدبل تشيز هو بصدق أفضل برغر في فاس. ساخن وشهي، ووصل خلال 25 دقيقة.»',
      testi1_m: '— أكدال، فاس',
      testi2_q: '«وليمة العائلة كل جمعة الآن. الأطفال يتقاتلون على الأجنحة والبيتزا طازجة دائمًا.»',
      testi2_m: '— وسط المدينة، فاس',
      testi3_q: '«طلبت عرض الغداء الفردي في العمل ثلاث مرات هذا الأسبوع. سريع ورخيص ولذيذ فعلًا.»',
      testi3_m: '— سايس، فاس',
      visit_kicker: 'الأوقات والموقع',
      visit_h2: 'تعالَ جائعًا.<br><span>وغادر سعيدًا.</span>',
      visit_addr_l: 'العنوان',
      visit_hours_l: 'الأوقات',
      visit_hours_v: 'الاثنين – الأحد · <span dir="ltr">11:00 – 23:00</span><br>المطبخ يغلق <span dir="ltr">22:30</span> · التوصيل حتى <span dir="ltr">22:00</span>',
      visit_phone_l: 'الهاتف', visit_phone_s: '— اتصل للطلب',
      visit_email_l: 'البريد الإلكتروني', visit_delivery_l: 'التوصيل',
      visit_delivery_v: '15 درهمًا · مجاني فوق 150 درهمًا · فاس وما حولها',
      visit_cta: 'اطلب للتوصيل ←',
      visit_map_t: 'بَن كلوب — فاس', visit_map_s: 'مفتوح الآن · <span dir="ltr">11:00 – 23:00</span>',
      visit_maps: 'احصل على الاتجاهات ←',
      foot_tagline: 'البرغر الأصلي — لذيذ وشهي، في قلب فاس. حلال 100٪، طازج كل يوم.',
      foot_explore_h: 'اكتشف', foot_contact_h: 'اتصل بنا', foot_follow_h: 'تابعنا',
      foot_follow_p: 'عروض جديدة كل أسبوع.',
      foot_hours: 'مفتوح يوميًا <span dir="ltr">11:00 – 23:00</span>',
      foot_bottom: '© 2026 بَن كلوب — فاس، المغرب. جميع الحقوق محفوظة. الأسعار بالدرهم، شاملة الضرائب.',
      cart_title: 'طلبك 🛒',
      cart_empty: 'طلبك فارغ.<br>أضف شيئًا لذيذًا من القائمة 👆',
      cart_subtotal: 'المجموع الفرعي', cart_delivery: 'التوصيل', cart_total: 'المجموع',
      cart_free: 'مجاني', cart_each: 'للقطعة', cart_remove: 'إزالة',
      cart_checkout: 'إتمام الطلب ←', cart_clear: 'مسح الطلب',
      cart_free_more: 'أضف {n} أخرى لتوصيل مجاني',
      cart_free_unlocked: '🎉 لقد حصلت على التوصيل المجاني!',
      toast_added: '✓ تمت الإضافة: {name} — {price}',
      toast_cleared: 'تم مسح الطلب.',
      toast_empty: 'طلبك فارغ — أضف شيئًا أولًا!',
      toast_fix: 'يرجى تصحيح الحقول المحددة.',
      co_title: 'إتمام الطلب',
      co_sub: 'التوصيل خلال 30 دقيقة تقريبًا. ادفع نقدًا عند الاستلام أو بالبطاقة.',
      co_total_label: 'مجموع الطلب:',
      f_name: 'الاسم الكامل *', f_name_ph: 'مثال: محمد كاوزي',
      f_phone: 'الهاتف *', f_phone_ph: 'مثال: 06 12 34 56 78',
      f_address: 'عنوان التوصيل *', f_address_ph: 'الشارع، العمارة، الحي — فاس',
      f_payment: 'طريقة الدفع *',
      pay_cash: 'نقدًا عند الاستلام', pay_card: 'بالبطاقة عند الاستلام',
      f_notes: 'ملاحظات (اختياري)', f_notes_ph: 'بدون بصل، صلصة إضافية…',
      f_submit: 'تأكيد الطلب ←',
      err_name: 'يرجى إدخال اسمك الكامل.',
      err_phone: 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
      err_address: 'يرجى إدخال عنوان التوصيل الكامل في فاس.',
      suc_title: 'تم تأكيد الطلب!',
      suc_p1: 'شكرًا لك،', suc_p2: '. طلبك', suc_p3: 'في الطريق — حوالي 30 دقيقة.',
      suc_detail: '{items} — المجموع {total} · {pay} · إلى: {addr}{note} · سنتصل بـ {phone} عند الحاجة.',
      suc_note_pre: ' · ملاحظة: ',
      suc_done: 'العودة إلى القائمة'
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

  function itemName(item) {
    return item.nameKey ? t(item.nameKey) : item.name;
  }

  // ---------- Helpers ----------
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function fmt(n) { return '\u2066' + n + ' MAD' + '\u2069'; }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var toastEl = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  // ---------- Language switching ----------
  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    document.title = t('title');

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

    document.querySelectorAll('.lang-option').forEach(function (opt) {
      var active = opt.getAttribute('data-lang') === lang;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    var langCode = document.querySelector('#langToggle .lang-code');
    if (langCode) langCode.textContent = lang.toUpperCase();

    renderCart();
  }

  // ---------- Language dropdown ----------
  var langSwitch = $('#langSwitch');
  var langToggle = $('#langToggle');
  function closeLangMenu(refocus) {
    if (!langSwitch) return;
    var wasOpen = langSwitch.classList.contains('open');
    langSwitch.classList.remove('open');
    langToggle.setAttribute('aria-expanded', 'false');
    if (refocus && wasOpen) langToggle.focus();
  }
  if (langToggle) {
    langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = langSwitch.classList.toggle('open');
      langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.lang-option').forEach(function (opt) {
    opt.addEventListener('click', function () {
      applyLang(opt.getAttribute('data-lang'));
      closeLangMenu(false);
    });
  });
  document.addEventListener('click', function (e) {
    if (langSwitch && !langSwitch.contains(e.target)) closeLangMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLangMenu(true);
  });

  // ---------- Mobile hamburger ----------
  var hamburger = $('#hamburger');
  var mainNav = $('#mainNav');
  function closeNav() {
    mainNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', t('aria_menu_open'));
  }
  hamburger.addEventListener('click', function () {
    var open = mainNav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? t('aria_menu_close') : t('aria_menu_open'));
  });
  $all('.main-nav a, .main-nav .nav-cta').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // ---------- Smooth scroll for buttons with data-scroll-to ----------
  $all('[data-scroll-to]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.querySelector(btn.getAttribute('data-scroll-to'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ---------- Scroll-spy: highlight the nav link of the section in view ----------
  var spyLinks = $all('.main-nav a[href^="#"]');
  var spySections = spyLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(function (el) { return !!el; });
  function onScrollSpy() {
    var pos = window.scrollY + 120;
    var current = null;
    spySections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = '#' + sec.id;
    });
    spyLinks.forEach(function (a) {
      a.classList.toggle('active', current !== null && a.getAttribute('href') === current);
    });
  }
  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy();

  // ---------- Menu tabs ----------
  $all('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      $all('.tab').forEach(function (t2) {
        t2.classList.remove('active');
        t2.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var filter = tab.getAttribute('data-filter');
      $all('.menu-card').forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ---------- Cart ----------
  var cartDrawer = $('#cartDrawer');
  var overlay = $('#overlay');
  var cartItemsEl = $('#cartItems');
  var cartEmptyEl = $('#cartEmpty');
  var cartFootEl = $('#cartFoot');
  var cartCountEl = $('#cartCount');

  function cartList() {
    return Object.keys(cart).map(function (k) { return cart[k]; });
  }
  function cartQty() {
    return cartList().reduce(function (s, i) { return s + i.qty; }, 0);
  }
  function subtotal() {
    return cartList().reduce(function (s, i) { return s + i.price * i.qty; }, 0);
  }
  function deliveryFee() {
    if (cartList().length === 0) return 0;
    return subtotal() >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  }

  function renderCart() {
    var items = cartList();
    cartCountEl.textContent = cartQty();
    cartEmptyEl.style.display = items.length ? 'none' : 'block';
    cartFootEl.hidden = items.length === 0;

    cartItemsEl.innerHTML = items.map(function (item) {
      return '<li class="cart-item">' +
        '<div class="cart-item-info"><strong>' + escapeHtml(itemName(item)) + '</strong>' +
        '<span>' + fmt(item.price) + ' ' + escapeHtml(t('cart_each')) + '</span><br>' +
        '<button class="remove-btn" type="button" data-remove="' + item.id + '">' + escapeHtml(t('cart_remove')) + '</button></div>' +
        '<div class="qty-controls">' +
        '<button class="qty-btn" type="button" data-dec="' + item.id + '" aria-label="Decrease quantity">−</button>' +
        '<span class="qty">' + item.qty + '</span>' +
        '<button class="qty-btn" type="button" data-inc="' + item.id + '" aria-label="Increase quantity">+</button>' +
        '</div>' +
        '<span class="cart-item-total">' + fmt(item.price * item.qty) + '</span></li>';
    }).join('');

    var sub = subtotal();
    var del = deliveryFee();
    $('#subtotalEl').textContent = fmt(sub);
    $('#deliveryEl').textContent = del === 0 ? t('cart_free') : fmt(del);
    $('#totalEl').textContent = fmt(sub + del);
    var note = $('#freeNote');
    if (items.length && del > 0) {
      note.textContent = t('cart_free_more').replace('{n}', fmt(FREE_DELIVERY_OVER - sub));
    } else if (items.length) {
      note.textContent = t('cart_free_unlocked');
    } else {
      note.textContent = '';
    }
  }

  function addToCart(id, name, nameKey, price) {
    if (cart[id]) { cart[id].qty += 1; }
    else { cart[id] = { id: id, name: name, nameKey: nameKey, price: price, qty: 1 }; }
    renderCart();
    showToast(t('toast_added').replace('{name}', itemName(cart[id])).replace('{price}', fmt(price)));
    openCart();
  }

  // Add-to-order buttons (menu + combos) and cart quantity controls
  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('.add-btn');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-id'), addBtn.getAttribute('data-name'), addBtn.getAttribute('data-name-key'), parseInt(addBtn.getAttribute('data-price'), 10));
      return;
    }
    var inc = e.target.closest('[data-inc]');
    if (inc) { cart[inc.getAttribute('data-inc')].qty += 1; renderCart(); return; }
    var dec = e.target.closest('[data-dec]');
    if (dec) {
      var id = dec.getAttribute('data-dec');
      cart[id].qty -= 1;
      if (cart[id].qty <= 0) delete cart[id];
      renderCart();
      return;
    }
    var rem = e.target.closest('[data-remove]');
    if (rem) { delete cart[rem.getAttribute('data-remove')]; renderCart(); }
  });

  $('#clearCartBtn').addEventListener('click', function () {
    cart = {};
    renderCart();
    showToast(t('toast_cleared'));
  });

  // ---------- Cart drawer open/close ----------
  function openCart() {
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', function () { closeCart(); closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeCart(); closeModal(); closeLightbox(); }
  });

  // ---------- Checkout modal ----------
  var modal = $('#checkoutModal');
  var formWrap = $('#checkoutFormWrap');
  var successWrap = $('#checkoutSuccess');

  function openModal() {
    if (cartList().length === 0) { showToast(t('toast_empty')); return; }
    closeCart();
    $('#checkoutTotal').textContent = fmt(subtotal() + deliveryFee());
    formWrap.hidden = false;
    successWrap.hidden = true;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#checkoutBtn').addEventListener('click', openModal);
  $('#closeModal').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  $('#successDone').addEventListener('click', function () {
    closeModal();
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
  });

  // ---------- Checkout validation + success ----------
  function setError(inputId, errId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errId);
    err.textContent = msg || '';
    if (input) input.classList.toggle('invalid', !!msg);
    return !msg;
  }

  $('#checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#custName').value.trim();
    var phone = $('#custPhone').value.trim();
    var address = $('#custAddress').value.trim();
    var payment = $('#custPayment').value;
    var notes = $('#custNotes').value.trim();

    var okName = setError('custName', 'errName', name.length < 2 ? t('err_name') : '');
    var phoneOk = /^[+\d][\d\s\-()]{8,}$/.test(phone);
    var okPhone = setError('custPhone', 'errPhone', phoneOk ? '' : t('err_phone'));
    var okAddress = setError('custAddress', 'errAddress', address.length < 6 ? t('err_address') : '');

    if (!okName || !okPhone || !okAddress) {
      showToast(t('toast_fix'));
      return;
    }

    var orderNo = 'BC-' + Math.floor(100000 + Math.random() * 900000);
    var total = subtotal() + deliveryFee();
    var summary = cartList().map(function (i) { return i.qty + ' × ' + itemName(i); }).join(' · ');
    $('#successName').textContent = name;
    $('#orderNumber').textContent = orderNo;
    $('#successDetail').textContent = t('suc_detail')
      .replace('{items}', summary)
      .replace('{total}', fmt(total))
      .replace('{pay}', payment === 'cash' ? t('pay_cash') : t('pay_card'))
      .replace('{addr}', address)
      .replace('{note}', notes ? t('suc_note_pre') + notes : '')
      .replace('{phone}', '\u2066' + phone + '\u2069');
    formWrap.hidden = true;
    successWrap.hidden = false;
    cart = {};
    renderCart();
  });

  // ---------- Gallery lightbox ----------
  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxCaption = $('#lightboxCaption');
  function openLightbox(img, caption) {
    // Load a larger version of the same photo for the viewer.
    lightboxImg.src = img.src.replace('w=1200', 'w=1600');
    lightboxImg.alt = img.alt || caption || 'BUN CLUB photo';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $all('.gallery-grid figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var img = fig.querySelector('img');
      var cap = fig.querySelector('figcaption');
      openLightbox(img, cap ? cap.textContent : '');
    });
  });
  $('#closeLightbox').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

  // ---------- Scroll reveal ----------
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $all('.reveal').forEach(function (el) { observer.observe(el); });

  // ---------- Init ----------
  applyLang(currentLang);
  renderCart();
})();
