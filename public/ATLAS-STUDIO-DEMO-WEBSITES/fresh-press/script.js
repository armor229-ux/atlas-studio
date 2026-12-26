// Fresh Press — nav, menu tabs, cart, checkout, lightbox, open-now
// Trilingual (EN/FR/AR), language persisted in localStorage ("fresh-lang")
(function () {
  'use strict';

  var FREE_DELIVERY_OVER = 150;
  var DELIVERY_FEE = 15;
  var LANG_KEY = 'fresh-lang';
  var LANGS = ['en', 'fr', 'ar'];
  var RTL = { ar: true };
  var cart = {}; // id -> {id, name, price, qty}

  var I18N = {
    en: {
      title: "Fresh Press — Freshness in Every Sip | Juice Bar in Fès",
      nav_story: "Our Story", nav_menu: "Menu", nav_fresh: "Why Fresh",
      nav_gallery: "Gallery", nav_reviews: "Reviews", nav_visit: "Visit Us",
      nav_order: "My Order",
      menu_open: "Open menu", menu_close: "Close menu",
      cart_open_aria: "Open your order", cart_close_aria: "Close order",
      cart_drawer_aria: "Your order",
      lb_close_aria: "Close photo", lb_viewer_aria: "Photo viewer",
      hero_eyebrow: "100% Fresh  •  Cold-Pressed  •  Fès",
      hero_title: "Freshness in <span class=\"h1-sip\">Every Sip</span>",
      hero_sub: "Juices, smoothies and bowls pressed fresh every morning — no sugar added, no shortcuts, just real fruit from the Fès market.",
      hero_cta_menu: "See the Menu →", hero_cta_order: "Order Now — from 15 MAD",
      hero_stat1: "fresh recipes", hero_stat2: "added sugar", hero_stat3: "delivery in Fès",
      hero_sticker1: "🥤 Pressed today<br><strong>from 15 MAD</strong>",
      hero_sticker2: "★ 4.9 · 320 reviews",
      marquee: "ORANGE 🍊 MANGO 🥭 AVOCADO 🥑 BERRY 🍓 DETOX 🥒 WATERMELON 🍉 LEMON MINT 🍋\u00A0",
      hero_mini_sub: "20 MAD · best seller",
      about_kicker: "Our Story",
      about_h2: "Pressed at sunrise,<br>poured by noon.",
      about_p1: "Fresh Press started with one cold-press machine and a simple idea: Fès deserves juice that tastes like the fruit it came from. Every morning we buy oranges, mangoes, avocados and berries fresh from the market, press them slowly, and serve them the same day.",
      about_p2: "Nothing is pasteurised, nothing is sweetened, nothing sits in a fridge for a week. When the fruit runs out, the flavour runs out — and we think that is exactly how it should be.",
      about_li1: "Fruit bought fresh every morning in Fès",
      about_li2: "Cold-pressed slowly — vitamins stay in",
      about_li3: "Bottled to order, never stored for days",
      about_cta: "Taste the difference →",
      about_badge: "Pressed<br><strong>every morning</strong>",
      fresh_kicker: "Why Fresh",
      fresh_h2: "Real fruit. Real press.<br>Nothing hidden.",
      fresh_sub: "What goes into every bottle — and what never does.",
      ben1_t: "100% Fresh", ben1_d: "Every bottle is pressed to order from fruit bought fresh that morning at the Fès market.",
      ben2_t: "No Sugar Added", ben2_d: "Zero added sugar, zero syrups, zero concentrates. Sweetness comes only from the fruit itself.",
      ben3_t: "Cold-Pressed", ben3_d: "Slow cold-pressing keeps the vitamins, colour and taste — no heat, no pasteurisation.",
      ben4_t: "Good For You", ben4_d: "Every recipe is built around real nutrition — fibre, vitamins and energy that lasts the day.",
      ing_h3: "Inside our bottles",
      ing_orange: "🍊 Orange", ing_mango: "🥭 Mango", ing_avocado: "🥑 Avocado",
      ing_strawberry: "🍓 Strawberry", ing_banana: "🍌 Banana", ing_carrot: "🥕 Carrot",
      ing_ginger: "🫚 Ginger", ing_lemon: "🍋 Lemon", ing_mint: "🌿 Mint",
      ing_watermelon: "🍉 Watermelon", ing_cucumber: "🥒 Cucumber", ing_blueberry: "🫐 Blueberry",
      ing_note: "And never: added sugar · syrups · concentrates · preservatives · colouring",
      menu_kicker: "The Menu", menu_h2: "Pick your favourite",
      menu_sub: "Tap a tab, add to your order, and we press it fresh. Prices in MAD.",
      tab_juices: "Juices", tab_smoothies: "Smoothies", tab_bowls: "Bowls & Snacks",
      item_orange_juice_name: "Orange Juice",
      item_orange_juice_desc: "Freshly squeezed oranges, nothing else. The classic.",
      item_orange_juice_tag: "Best seller",
      item_carrot_ginger_name: "Carrot Ginger",
      item_carrot_ginger_desc: "Sweet carrot with a warm kick of fresh ginger.",
      item_green_detox_name: "Green Detox",
      item_green_detox_desc: "Apple, cucumber, spinach and lemon. Light and fresh.",
      item_green_detox_tag: "Detox",
      item_lemon_mint_name: "Lemon Mint",
      item_lemon_mint_desc: "Zesty lemon, fresh mint and a touch of honey.",
      item_watermelon_name: "Watermelon",
      item_watermelon_desc: "Ice-cold watermelon, pressed fresh. Summer in a cup.",
      item_watermelon_tag: "Summer hit",
      item_avocado_smoothie_name: "Avocado Smoothie",
      item_avocado_smoothie_desc: "Creamy avocado, milk, banana and almonds.",
      item_avocado_smoothie_tag: "Best seller",
      item_mango_smoothie_name: "Mango Smoothie",
      item_mango_smoothie_desc: "Ripe mango, yoghurt and a squeeze of orange.",
      item_berry_blast_name: "Berry Blast",
      item_berry_blast_desc: "Strawberry, blueberry and raspberry with yoghurt.",
      item_berry_blast_tag: "New",
      item_banana_smoothie_name: "Banana Smoothie",
      item_banana_smoothie_desc: "Banana, milk, oats and a drizzle of honey.",
      item_fruit_bowl_name: "Fruit Bowl",
      item_fruit_bowl_desc: "Seasonal fruit, granola and yoghurt. Big and filling.",
      item_fruit_bowl_tag: "Most filling",
      item_energy_bowl_name: "Energy Bowl",
      item_energy_bowl_desc: "Oats, banana, peanut butter, seeds and honey.",
      item_cupcake_name: "Cupcake",
      item_cupcake_desc: "Soft vanilla cupcake with fresh fruit on top.",
      item_cupcake_tag: "Sweet treat",
      menu_note: "🚚 Delivery 15 MAD — <strong>free over 150 MAD</strong>. Pickup is always free.",
      gal_kicker: "Gallery", gal_h2: "Fresh from the press",
      gal_sub: "Pressed, poured and photographed — no filters needed. Tap any photo to see it big.",
      gal_cap1: "Mango juice", gal_cap2: "Fresh juice glasses",
      gal_cap3: "Berry smoothie", gal_cap4: "Green smoothie",
      gal_cap5: "Fresh pineapple", gal_cap6: "Fruit, ready to press",
      gal_cap7: "Ripe bananas", gal_cap8: "Fresh mango",
      testi_kicker: "Reviews", testi_h2: "What Fès says",
      testi_sub: "★ 4.9 out of 5 — from 320 reviews",
      testi1_q: "“The avocado smoothie is the best in Fès. Thick, fresh, and never too sweet.”",
      testi1_meta: "Regular since 2024",
      testi2_q: "“I order the Green Detox every morning before work. It arrives cold and on time.”",
      testi2_meta: "Morning regular",
      testi3_q: "“My kids love the Berry Blast and the fruit bowl. Real fruit, you can taste it.”",
      testi3_meta: "Family orders",
      visit_kicker: "Visit Us", visit_h2: "Hours & Location",
      visit_p: "Come and watch your juice being pressed — or order for delivery.",
      hours_mf: "Monday – Friday", hours_sat: "Saturday", hours_sun: "Sunday",
      visit_pickup: "Order for Pickup", visit_directions: "Get Directions →",
      visit_caption: "Fresh Press — Avenue Hassan II, Fès",
      cta_h2: "Thirsty? Your juice is<br>one tap away.",
      cta_p: "Pressed fresh, delivered cold, in about 30 minutes.",
      cta_btn: "Order Now — from 15 MAD →",
      foot_tagline: "Freshness in every sip.<br>Pressed fresh daily in Fès.",
      foot_follow: "Follow us:", foot_menu_h: "Menu",
      foot_visit_h: "Visit", foot_contact_h: "Contact",
      foot_bottom: "© 2026 Fresh Press, Fès. All prices in Moroccan Dirham (MAD).",
      cart_title: "Your Order 🧃",
      cart_empty_t: "Your order is empty.",
      cart_empty_p: "Add a juice, smoothie or bowl from the menu to get started.",
      cart_browse: "Browse the Menu", cart_clear: "Clear order",
      cart_subtotal: "Subtotal", cart_delivery: "Delivery", cart_total: "Total",
      checkout_h3: "Checkout",
      co_name: "Name", co_phone: "Phone", co_method: "Delivery or pickup?",
      method_delivery: "🚚 Delivery — 15 MAD <em>(free over 150 MAD)</em>",
      method_pickup: "🛍️ Pickup — free, Avenue Hassan II, Fès",
      co_address: "Address", co_note: "Note (optional)",
      co_submit: "Place Order →",
      pay_note: "Pay on delivery or at pickup — cash accepted.",
      suc_title: "Thank you,", suc_p1a: "Your order", suc_p1b: "is confirmed.",
      suc_call: "We will call you shortly to confirm. Freshness is on its way! 🍊",
      suc_close: "Back to the Menu",
      co_name_ph: "Your full name", co_phone_ph: "06 XX XX XX XX",
      co_address_ph: "Street, building, neighbourhood in Fès",
      co_note_ph: "e.g. no ice, extra honey",
      open_now: "● Open now — come and say hi!",
      closed_now: "● Currently closed — opens at {h}:00.",
      add_btn: "Add +", added_btn: "Added ✓",
      cart_each: "{p} MAD each — {t} MAD",
      free: "FREE",
      free_unlocked: "🎉 You unlocked FREE delivery!",
      free_add_more: "Add {n} MAD more for free delivery.",
      pickup_no_fee: "Pickup selected — no delivery fee.",
      err_empty: "Your order is empty — add something from the menu first.",
      err_name: "Please enter your full name.",
      err_phone: "Please enter a valid phone number, e.g. 06 12 34 56 78.",
      err_address: "Please enter your delivery address in Fès.",
      toast_added: "✓ {name} added to your order",
      toast_cleared: "Order cleared",
      toast_confirmed: "🎉 Order {id} confirmed!",
      suc_total_word: "total",
      suc_delivered_to: "delivered to {a}",
      suc_pickup_at: "pickup at Avenue Hassan II, Fès",
      suc_call_phone: "We will call {phone} to confirm.",
      suc_note: "Note: {note}"
    },
    fr: {
      title: "Fresh Press — La fraîcheur dans chaque gorgée | Bar à jus à Fès",
      nav_story: "Histoire", nav_menu: "Menu", nav_fresh: "Pourquoi frais",
      nav_gallery: "Galerie", nav_reviews: "Avis", nav_visit: "Nous trouver",
      nav_order: "Ma commande",
      menu_open: "Ouvrir le menu", menu_close: "Fermer le menu",
      cart_open_aria: "Ouvrir votre commande", cart_close_aria: "Fermer la commande",
      cart_drawer_aria: "Votre commande",
      lb_close_aria: "Fermer la photo", lb_viewer_aria: "Visionneuse de photos",
      hero_eyebrow: "100 % frais  •  Pressé à froid  •  Fès",
      hero_title: "La fraîcheur dans <span class=\"h1-sip\">chaque gorgée</span>",
      hero_sub: "Des jus, des smoothies et des bowls pressés frais chaque matin — sans sucre ajouté, sans raccourci, juste de vrais fruits du marché de Fès.",
      hero_cta_menu: "Voir le menu →", hero_cta_order: "Commander — à partir de 15 MAD",
      hero_stat1: "recettes fraîches", hero_stat2: "sucre ajouté", hero_stat3: "livraison à Fès",
      hero_sticker1: "🥤 Pressé aujourd'hui<br><strong>à partir de 15 MAD</strong>",
      hero_sticker2: "★ 4,9 · 320 avis",
      marquee: "ORANGE 🍊 MANGO 🥭 AVOCADO 🥑 BERRY 🍓 DETOX 🥒 WATERMELON 🍉 LEMON MINT 🍋\u00A0",
      hero_mini_sub: "20 MAD · meilleure vente",
      about_kicker: "Notre histoire",
      about_h2: "Pressé au lever du soleil,<br>servi avant midi.",
      about_p1: "Fresh Press a commencé avec une seule machine à presser à froid et une idée simple : Fès mérite un jus qui a le goût du fruit dont il vient. Chaque matin, nous achetons des oranges, des mangues, des avocats et des baies frais au marché, nous les pressons lentement et nous les servons le jour même.",
      about_p2: "Rien n'est pasteurisé, rien n'est sucré, rien ne reste une semaine au réfrigérateur. Quand le fruit est épuisé, le parfum l'est aussi — et c'est exactement comme cela que ça doit être.",
      about_li1: "Des fruits achetés frais chaque matin à Fès",
      about_li2: "Pressés à froid, lentement — les vitamines restent",
      about_li3: "Mis en bouteille sur commande, jamais stockés pendant des jours",
      about_cta: "Goûtez la différence →",
      about_badge: "Pressé<br><strong>chaque matin</strong>",
      fresh_kicker: "Pourquoi frais",
      fresh_h2: "De vrais fruits. Une vraie presse.<br>Rien de caché.",
      fresh_sub: "Ce qu'il y a dans chaque bouteille — et ce qu'il n'y a jamais.",
      ben1_t: "100 % frais", ben1_d: "Chaque bouteille est pressée sur commande à partir de fruits achetés frais le matin même au marché de Fès.",
      ben2_t: "Sans sucre ajouté", ben2_d: "Zéro sucre ajouté, zéro sirop, zéro concentré. La douceur vient uniquement du fruit.",
      ben3_t: "Pressé à froid", ben3_d: "La pression lente à froid préserve les vitamines, la couleur et le goût — sans chaleur, sans pasteurisation.",
      ben4_t: "Bon pour vous", ben4_d: "Chaque recette est pensée autour d'une vraie nutrition — fibres, vitamines et énergie pour toute la journée.",
      ing_h3: "Dans nos bouteilles",
      ing_orange: "🍊 Orange", ing_mango: "🥭 Mangue", ing_avocado: "🥑 Avocat",
      ing_strawberry: "🍓 Fraise", ing_banana: "🍌 Banane", ing_carrot: "🥕 Carotte",
      ing_ginger: "🫚 Gingembre", ing_lemon: "🍋 Citron", ing_mint: "🌿 Menthe",
      ing_watermelon: "🍉 Pastèque", ing_cucumber: "🥒 Concombre", ing_blueberry: "🫐 Myrtille",
      ing_note: "Et jamais : sucre ajouté · sirops · concentrés · conservateurs · colorants",
      menu_kicker: "Le menu", menu_h2: "Choisissez votre préféré",
      menu_sub: "Touchez un onglet, ajoutez à votre commande, et nous le pressons frais. Prix en MAD.",
      tab_juices: "Jus", tab_smoothies: "Smoothies", tab_bowls: "Bowls & snacks",
      item_orange_juice_name: "Jus d'orange",
      item_orange_juice_desc: "Des oranges fraîchement pressées, rien d'autre. Le classique.",
      item_orange_juice_tag: "Meilleure vente",
      item_carrot_ginger_name: "Carotte gingembre",
      item_carrot_ginger_desc: "De la carotte douce avec une touche chaude de gingembre frais.",
      item_green_detox_name: "Détox vert",
      item_green_detox_desc: "Pomme, concombre, épinards et citron. Léger et frais.",
      item_green_detox_tag: "Détox",
      item_lemon_mint_name: "Citron menthe",
      item_lemon_mint_desc: "Citron acidulé, menthe fraîche et une touche de miel.",
      item_watermelon_name: "Pastèque",
      item_watermelon_desc: "De la pastèque glacée, pressée fraîche. L'été dans un verre.",
      item_watermelon_tag: "Succès de l'été",
      item_avocado_smoothie_name: "Smoothie avocat",
      item_avocado_smoothie_desc: "Avocat crémeux, lait, banane et amandes.",
      item_avocado_smoothie_tag: "Meilleure vente",
      item_mango_smoothie_name: "Smoothie mangue",
      item_mango_smoothie_desc: "Mangue mûre, yaourt et un trait d'orange.",
      item_berry_blast_name: "Explosion de baies",
      item_berry_blast_desc: "Fraise, myrtille et framboise avec du yaourt.",
      item_berry_blast_tag: "Nouveau",
      item_banana_smoothie_name: "Smoothie banane",
      item_banana_smoothie_desc: "Banane, lait, avoine et un filet de miel.",
      item_fruit_bowl_name: "Bowl de fruits",
      item_fruit_bowl_desc: "Fruits de saison, granola et yaourt. Grand et nourrissant.",
      item_fruit_bowl_tag: "Le plus nourrissant",
      item_energy_bowl_name: "Bowl énergie",
      item_energy_bowl_desc: "Avoine, banane, beurre de cacahuète, graines et miel.",
      item_cupcake_name: "Cupcake",
      item_cupcake_desc: "Cupcake moelleux à la vanille, garni de fruits frais.",
      item_cupcake_tag: "Petite douceur",
      menu_note: "🚚 Livraison 15 MAD — <strong>gratuite dès 150 MAD</strong>. Le retrait est toujours gratuit.",
      gal_kicker: "Galerie", gal_h2: "Frais, sortis de la presse",
      gal_sub: "Pressés, versés et photographiés — aucun filtre nécessaire. Touchez une photo pour la voir en grand.",
      gal_cap1: "Jus de mangue", gal_cap2: "Verres de jus frais",
      gal_cap3: "Smoothie aux baies", gal_cap4: "Smoothie vert",
      gal_cap5: "Ananas frais", gal_cap6: "Des fruits, prêts à presser",
      gal_cap7: "Bananes mûres", gal_cap8: "Mangue fraîche",
      testi_kicker: "Avis", testi_h2: "Ce que dit Fès",
      testi_sub: "★ 4,9 sur 5 — d'après 320 avis",
      testi1_q: "« Le smoothie à l'avocat est le meilleur de Fès. Épais, frais, et jamais trop sucré. »",
      testi1_meta: "Cliente depuis 2024",
      testi2_q: "« Je commande le Détox vert chaque matin avant le travail. Il arrive froid et à l'heure. »",
      testi2_meta: "Habitué du matin",
      testi3_q: "« Mes enfants adorent l'Explosion de baies et le bowl de fruits. De vrais fruits, ça se goûte. »",
      testi3_meta: "Commandes en famille",
      visit_kicker: "Nous rendre visite", visit_h2: "Horaires & adresse",
      visit_p: "Venez voir votre jus se faire presser — ou commandez en livraison.",
      hours_mf: "Lundi – vendredi", hours_sat: "Samedi", hours_sun: "Dimanche",
      visit_pickup: "Commander à emporter", visit_directions: "Itinéraire →",
      visit_caption: "Fresh Press — Avenue Hassan II, Fès",
      cta_h2: "Soif ? Votre jus n'est<br>qu'à un toucher.",
      cta_p: "Pressé frais, livré froid, en environ 30 minutes.",
      cta_btn: "Commander — à partir de 15 MAD →",
      foot_tagline: "La fraîcheur dans chaque gorgée.<br>Pressé frais chaque jour à Fès.",
      foot_follow: "Suivez-nous :", foot_menu_h: "Menu",
      foot_visit_h: "Visite", foot_contact_h: "Contact",
      foot_bottom: "© 2026 Fresh Press, Fès. Tous les prix sont en dirhams marocains (MAD).",
      cart_title: "Votre commande 🧃",
      cart_empty_t: "Votre commande est vide.",
      cart_empty_p: "Ajoutez un jus, un smoothie ou un bowl du menu pour commencer.",
      cart_browse: "Parcourir le menu", cart_clear: "Vider la commande",
      cart_subtotal: "Sous-total", cart_delivery: "Livraison", cart_total: "Total",
      checkout_h3: "Finaliser la commande",
      co_name: "Nom", co_phone: "Téléphone", co_method: "Livraison ou retrait ?",
      method_delivery: "🚚 Livraison — 15 MAD <em>(gratuite dès 150 MAD)</em>",
      method_pickup: "🛍️ Retrait — gratuit, Avenue Hassan II, Fès",
      co_address: "Adresse", co_note: "Note (facultatif)",
      co_submit: "Passer commande →",
      pay_note: "Paiement à la livraison ou au retrait — espèces acceptées.",
      suc_title: "Merci,", suc_p1a: "Votre commande", suc_p1b: "est confirmée.",
      suc_call: "Nous vous appellerons très vite pour confirmer. La fraîcheur est en route ! 🍊",
      suc_close: "Retour au menu",
      co_name_ph: "Votre nom complet", co_phone_ph: "06 XX XX XX XX",
      co_address_ph: "Rue, immeuble, quartier à Fès",
      co_note_ph: "p. ex. sans glaçons, plus de miel",
      open_now: "● Ouvert — venez nous dire bonjour !",
      closed_now: "● Fermé pour le moment — ouverture à {h}:00.",
      add_btn: "Ajouter +", added_btn: "Ajouté ✓",
      cart_each: "{p} MAD l'unité — {t} MAD",
      free: "GRATUIT",
      free_unlocked: "🎉 Vous avez débloqué la livraison GRATUITE !",
      free_add_more: "Ajoutez encore {n} MAD pour la livraison gratuite.",
      pickup_no_fee: "Retrait sélectionné — aucun frais de livraison.",
      err_empty: "Votre commande est vide — ajoutez d'abord quelque chose du menu.",
      err_name: "Veuillez saisir votre nom complet.",
      err_phone: "Veuillez saisir un numéro de téléphone valide, p. ex. 06 12 34 56 78.",
      err_address: "Veuillez saisir votre adresse de livraison à Fès.",
      toast_added: "✓ {name} ajouté(e) à votre commande",
      toast_cleared: "Commande vidée",
      toast_confirmed: "🎉 Commande {id} confirmée !",
      suc_total_word: "au total",
      suc_delivered_to: "livré à {a}",
      suc_pickup_at: "retrait à Avenue Hassan II, Fès",
      suc_call_phone: "Nous appellerons le {phone} pour confirmer.",
      suc_note: "Note : {note}"
    },
    ar: {
      title: "فريش بريس — الانتعاش في كل رشفة | بار عصير في فاس",
      nav_story: "قصتنا", nav_menu: "القائمة", nav_fresh: "لماذا طازج",
      nav_gallery: "المعرض", nav_reviews: "الآراء", nav_visit: "زورونا",
      nav_order: "طلبي",
      menu_open: "فتح القائمة", menu_close: "إغلاق القائمة",
      cart_open_aria: "افتح طلبك", cart_close_aria: "أغلق الطلب",
      cart_drawer_aria: "طلبك",
      lb_close_aria: "إغلاق الصورة", lb_viewer_aria: "عارض الصور",
      hero_eyebrow: "طازج 100%  •  معصور على البارد  •  فاس",
      hero_title: "الانتعاش في <span class=\"h1-sip\">كل رشفة</span>",
      hero_sub: "عصائر وسموذي وأوعية تُعصر طازجة كل صباح — بدون سكر مضاف، بدون اختصارات، فقط فواكه حقيقية من سوق فاس.",
      hero_cta_menu: "شاهد القائمة ←", hero_cta_order: "اطلب الآن — ابتداءً من \u206615 MAD\u2069",
      hero_stat1: "وصفة طازجة", hero_stat2: "سكر مضاف", hero_stat3: "توصيل في فاس",
      hero_sticker1: "🥤 معصور اليوم<br><strong>ابتداءً من \u206615 MAD\u2069</strong>",
      hero_sticker2: "★ \u20664.9 · 320\u2069 تقييمًا",
      marquee: "برتقال 🍊 مانجو 🥭 أفوكادو 🥑 توت 🍓 ديتوكس 🥒 بطيخ 🍉 ليمون ونعناع 🍋\u00A0",
      hero_mini_sub: "\u206620 MAD\u2069 · الأكثر مبيعًا",
      about_kicker: "قصتنا",
      about_h2: "يُعصر عند الشروق،<br>ويُقدَّم قبل الظهر.",
      about_p1: "بدأ فريش بريس بآلة عصر بارد واحدة وفكرة بسيطة: فاس تستحق عصيرًا بطعم الفاكهة التي جاء منها. كل صباح نشتري البرتقال والمانجو والأفوكادو والتوت طازجة من السوق، نعصرها ببطء، ونقدّمها في اليوم نفسه.",
      about_p2: "لا شيء مبستر، ولا شيء مُحلّى، ولا شيء يبقى في الثلاجة أسبوعًا. عندما تنفد الفاكهة، تنفد النكهة — ونرى أن هذا هو الصحيح تمامًا.",
      about_li1: "فواكه تُشترى طازجة كل صباح في فاس",
      about_li2: "عصر بارد وبطيء — الفيتامينات تبقى",
      about_li3: "يُعبَّأ عند الطلب، ولا يُخزَّن لأيام",
      about_cta: "تذوّق الفرق ←",
      about_badge: "يُعصر<br><strong>كل صباح</strong>",
      fresh_kicker: "لماذا طازج",
      fresh_h2: "فاكهة حقيقية. عصر حقيقي.<br>لا شيء مخفي.",
      fresh_sub: "ما الذي يدخل في كل زجاجة — وما الذي لا يدخل أبدًا.",
      ben1_t: "طازج 100%", ben1_d: "كل زجاجة تُعصر عند الطلب من فواكه تُشترى طازجة في صباح اليوم نفسه من سوق فاس.",
      ben2_t: "بدون سكر مضاف", ben2_d: "صفر سكر مضاف، صفر شراب، صفر مركزات. الحلاوة تأتي من الفاكهة نفسها فقط.",
      ben3_t: "معصور على البارد", ben3_d: "العصر البطيء على البارد يحافظ على الفيتامينات واللون والطعم — بدون حرارة وبدون بسترة.",
      ben4_t: "مفيد لك", ben4_d: "كل وصفة مبنية على تغذية حقيقية — ألياف وفيتامينات وطاقة تدوم طوال اليوم.",
      ing_h3: "داخل زجاجاتنا",
      ing_orange: "🍊 برتقال", ing_mango: "🥭 مانجو", ing_avocado: "🥑 أفوكادو",
      ing_strawberry: "🍓 فراولة", ing_banana: "🍌 موز", ing_carrot: "🥕 جزر",
      ing_ginger: "🫚 زنجبيل", ing_lemon: "🍋 ليمون", ing_mint: "🌿 نعناع",
      ing_watermelon: "🍉 بطيخ", ing_cucumber: "🥒 خيار", ing_blueberry: "🫐 توت أزرق",
      ing_note: "وأبدًا: سكر مضاف · شراب · مركزات · مواد حافظة · ألوان",
      menu_kicker: "القائمة", menu_h2: "اختر المفضل لديك",
      menu_sub: "المس تبويبًا، وأضف إلى طلبك، ونعصره لك طازجًا. الأسعار بالدرهم.",
      tab_juices: "عصائر", tab_smoothies: "سموذي", tab_bowls: "أوعية ووجبات خفيفة",
      item_orange_juice_name: "عصير البرتقال",
      item_orange_juice_desc: "برتقال معصور طازجًا، ولا شيء غيره. الكلاسيكي.",
      item_orange_juice_tag: "الأكثر مبيعًا",
      item_carrot_ginger_name: "جزر وزنجبيل",
      item_carrot_ginger_desc: "جزر حلو مع لمسة دافئة من الزنجبيل الطازج.",
      item_green_detox_name: "ديتوكس الأخضر",
      item_green_detox_desc: "تفاح وخيار وسبانخ وليمون. خفيف ومنعش.",
      item_green_detox_tag: "ديتوكس",
      item_lemon_mint_name: "ليمون ونعناع",
      item_lemon_mint_desc: "ليمون حامض ونعناع طازج مع لمسة عسل.",
      item_watermelon_name: "بطيخ",
      item_watermelon_desc: "بطيخ مثلج معصور طازجًا. الصيف في كوب.",
      item_watermelon_tag: "نجم الصيف",
      item_avocado_smoothie_name: "سموذي الأفوكادو",
      item_avocado_smoothie_desc: "أفوكادو كريمي وحليب وموز ولوز.",
      item_avocado_smoothie_tag: "الأكثر مبيعًا",
      item_mango_smoothie_name: "سموذي المانجو",
      item_mango_smoothie_desc: "مانجو ناضجة وزبادي وعصرة برتقال.",
      item_berry_blast_name: "انفجار التوت",
      item_berry_blast_desc: "فراولة وتوت أزرق وتوت أحمر مع الزبادي.",
      item_berry_blast_tag: "جديد",
      item_banana_smoothie_name: "سموذي الموز",
      item_banana_smoothie_desc: "موز وحليب وشوفان وقليل من العسل.",
      item_fruit_bowl_name: "وعاء الفواكه",
      item_fruit_bowl_desc: "فواكه موسمية وجرانولا وزبادي. كبير ومُشبع.",
      item_fruit_bowl_tag: "الأكثر إشباعًا",
      item_energy_bowl_name: "وعاء الطاقة",
      item_energy_bowl_desc: "شوفان وموز وزبدة فول سوداني وبذور وعسل.",
      item_cupcake_name: "كب كيك",
      item_cupcake_desc: "كب كيك فانيليا طري مع فواكه طازجة فوقه.",
      item_cupcake_tag: "حلوى لذيذة",
      menu_note: "🚚 التوصيل \u206615 MAD\u2069 — <strong>مجاني فوق \u2066150 MAD\u2069</strong>. الاستلام مجاني دائمًا.",
      gal_kicker: "المعرض", gal_h2: "طازج من المعصرة",
      gal_sub: "معصور ومصبوب ومصوَّر — بدون فلاتر. المس أي صورة لرؤيتها كبيرة.",
      gal_cap1: "عصير المانجو", gal_cap2: "أكواب عصير طازجة",
      gal_cap3: "سموذي التوت", gal_cap4: "سموذي أخضر",
      gal_cap5: "أناناس طازج", gal_cap6: "فواكه جاهزة للعصر",
      gal_cap7: "موز ناضج", gal_cap8: "مانجو طازجة",
      testi_kicker: "الآراء", testi_h2: "ماذا يقول أهل فاس",
      testi_sub: "★ 4.9 من 5 — من 320 تقييمًا",
      testi1_q: "«سموذي الأفوكادو هو الأفضل في فاس. كثيف وطازج، وليس حلوًا أكثر من اللازم.»",
      testi1_meta: "زبونة منذ 2024",
      testi2_q: "«أطلب الديتوكس الأخضر كل صباح قبل العمل. يصل باردًا وفي الوقت المحدد.»",
      testi2_meta: "زبون صباحي",
      testi3_q: "«أطفالي يحبون انفجار التوت ووعاء الفواكه. فواكه حقيقية، يمكنك تذوقها.»",
      testi3_meta: "طلبات عائلية",
      visit_kicker: "زورونا", visit_h2: "الأوقات والموقع",
      visit_p: "تعال وشاهد عصيرك وهو يُعصر — أو اطلب للتوصيل.",
      hours_mf: "الاثنين – الجمعة", hours_sat: "السبت", hours_sun: "الأحد",
      visit_pickup: "اطلب للاستلام", visit_directions: "احصل على الاتجاهات ←",
      visit_caption: "فريش بريس — شارع الحسن الثاني، فاس",
      cta_h2: "عطشان؟ عصيرك<br>على بُعد نقرة واحدة.",
      cta_p: "معصور طازجًا، ويُوصَّل باردًا، في حوالي 30 دقيقة.",
      cta_btn: "اطلب الآن — ابتداءً من 15 درهم ←",
      foot_tagline: "الانتعاش في كل رشفة.<br>يُعصر طازجًا يوميًا في فاس.",
      foot_follow: "تابعنا:", foot_menu_h: "القائمة",
      foot_visit_h: "زيارة", foot_contact_h: "اتصل بنا",
      foot_bottom: "© 2026 فريش بريس، فاس. جميع الأسعار بالدرهم المغربي (MAD).",
      cart_title: "طلبك 🧃",
      cart_empty_t: "طلبك فارغ.",
      cart_empty_p: "أضف عصيرًا أو سموذي أو وعاءً من القائمة للبدء.",
      cart_browse: "تصفح القائمة", cart_clear: "مسح الطلب",
      cart_subtotal: "المجموع الفرعي", cart_delivery: "التوصيل", cart_total: "المجموع",
      checkout_h3: "إتمام الطلب",
      co_name: "الاسم", co_phone: "الهاتف", co_method: "توصيل أم استلام؟",
      method_delivery: "🚚 توصيل — \u206615 MAD\u2069 <em>(مجاني فوق \u2066150 MAD\u2069)</em>",
      method_pickup: "🛍️ استلام — مجاني، شارع الحسن الثاني، فاس",
      co_address: "العنوان", co_note: "ملاحظة (اختياري)",
      co_submit: "تأكيد الطلب ←",
      pay_note: "الدفع عند التوصيل أو الاستلام — نقدًا مقبول.",
      suc_title: "شكرًا لك،", suc_p1a: "طلبك", suc_p1b: "مؤكد.",
      suc_call: "سنتصل بك قريبًا للتأكيد. الانتعاش في الطريق! 🍊",
      suc_close: "العودة إلى القائمة",
      co_name_ph: "اسمك الكامل", co_phone_ph: "06 XX XX XX XX",
      co_address_ph: "الشارع، المبنى، الحي في فاس",
      co_note_ph: "مثال: بدون ثلج، عسل إضافي",
      open_now: "● مفتوح الآن — تعال وسلّم علينا!",
      closed_now: "● مغلق حاليًا — يفتح الساعة {h}:00.",
      add_btn: "أضف +", added_btn: "تمت الإضافة ✓",
      cart_each: "\u2066{p} MAD\u2069 للواحد — \u2066{t} MAD\u2069",
      free: "مجاني",
      free_unlocked: "🎉 حصلت على التوصيل المجاني!",
      free_add_more: "أضف \u2066{n} MAD\u2069 أخرى للحصول على التوصيل المجاني.",
      pickup_no_fee: "تم اختيار الاستلام — بدون رسوم توصيل.",
      err_empty: "طلبك فارغ — أضف شيئًا من القائمة أولًا.",
      err_name: "يرجى إدخال اسمك الكامل.",
      err_phone: "يرجى إدخال رقم هاتف صحيح، مثال: \u206606 12 34 56 78\u2069.",
      err_address: "يرجى إدخال عنوان التوصيل في فاس.",
      toast_added: "✓ تمت إضافة {name} إلى طلبك",
      toast_cleared: "تم مسح الطلب",
      toast_confirmed: "🎉 تم تأكيد الطلب {id}!",
      suc_total_word: "المجموع",
      suc_delivered_to: "التوصيل إلى {a}",
      suc_pickup_at: "الاستلام من شارع الحسن الثاني، فاس",
      suc_call_phone: "سنتصل على {phone} للتأكيد.",
      suc_note: "ملاحظة: {note}"
    }
  };

  var currentLang = 'en';
  try {
    var saved = window.localStorage.getItem(LANG_KEY);
    if (saved && LANGS.indexOf(saved) !== -1) currentLang = saved;
  } catch (e) { /* storage unavailable: stay on English */ }

  function t(key, vars) {
    var dict = I18N[currentLang] || I18N.en;
    var val = (dict[key] !== undefined) ? dict[key] : I18N.en[key];
    if (val === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        val = val.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return val;
  }

  /* LRI/PDI isolates keep a Latin "N MAD" token together inside RTL text
     (same pattern as Amara's money()). Invisible in EN/FR. */
  function money(s) { return '\u2066' + s + '\u2069'; }

  function itemName(id, fallback) {
    var key = 'item_' + id.replace(/-/g, '_') + '_name';
    var dict = I18N[currentLang] || I18N.en;
    return (dict[key] !== undefined) ? dict[key] : (fallback || I18N.en[key] || id);
  }

  function itemWord(n) {
    if (currentLang === 'ar') {
      if (n === 1) return '1 عنصر';
      if (n === 2) return '2 عنصران';
      return n + ' عناصر';
    }
    if (currentLang === 'fr') return n + ' ' + (n === 1 ? 'article' : 'articles');
    return n + ' ' + (n === 1 ? 'item' : 'items');
  }

  function $(s) { return document.querySelector(s); }
  function $all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* ---------- Language switching ---------- */
  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    document.title = t('title');

    $all('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val === undefined) return;
      if (val.indexOf('<') !== -1) el.innerHTML = val; else el.textContent = val;
    });
    $all('[data-i18n-html]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-html'));
      if (val !== undefined) el.innerHTML = val;
    });
    $all('[data-i18n-ph]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-ph'));
      if (val !== undefined) el.setAttribute('placeholder', val);
    });
    $all('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val !== undefined) el.setAttribute('aria-label', val);
    });

    $all('.lang-option').forEach(function (opt) {
      var active = opt.getAttribute('data-lang') === lang;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    var langCode = $('#langToggle .lang-code');
    if (langCode) langCode.textContent = lang.toUpperCase();

    // Reset transient "Added" button states to the new language.
    $all('.btn-add').forEach(function (btn) {
      btn.classList.remove('added');
      btn.textContent = t('add_btn');
    });

    updateOpenNow();
    renderCart();
  }

  /* ---------- Language dropdown ---------- */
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
  $all('.lang-option').forEach(function (opt) {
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

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------- Hamburger ---------- */
  var hamburger = $('#hamburger');
  var navLinks = $('#navLinks');
  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? t('menu_close') : t('menu_open'));
  });
  $all('#navLinks a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  var navAnchors = $all('#navLinks a[href^="#"]');
  var sections = navAnchors
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(function (el) { return el; });
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = '#' + entry.target.id;
      navAnchors.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(function (s) { sectionObserver.observe(s); });

  /* ---------- Menu tabs ---------- */
  var tabs = $all('.tab');
  var cards = $all('.menu-card');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var cat = tab.getAttribute('data-tab');
      cards.forEach(function (card) {
        var show = card.getAttribute('data-category') === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- Toast ---------- */
  var toast = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  /* ---------- Cart ---------- */
  var drawer = $('#cartDrawer');
  var overlay = $('#cartOverlay');
  var cartCount = $('#cartCount');
  var cartItemsEl = $('#cartItems');
  var cartEmpty = $('#cartEmpty');
  var cartContent = $('#cartContent');
  var orderSuccess = $('#orderSuccess');

  function openCart() {
    drawer.classList.add('open');
    overlay.classList.add('show');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    drawer.classList.remove('open');
    overlay.classList.remove('show');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  $('#cartOpenBtn').addEventListener('click', openCart);
  $('#cartCloseBtn').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });
  $('#heroOrderBtn').addEventListener('click', function () {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });
  $('#visitOrderBtn').addEventListener('click', function () {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });
  $('#emptyBrowseBtn').addEventListener('click', function () {
    closeCart();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  function selectedMethod() {
    var checked = document.querySelector('input[name="method"]:checked');
    return checked ? checked.value : 'delivery';
  }

  function cartTotals() {
    var subtotal = 0, count = 0;
    Object.keys(cart).forEach(function (id) {
      subtotal += cart[id].price * cart[id].qty;
      count += cart[id].qty;
    });
    var delivery = 0;
    if (selectedMethod() === 'delivery') delivery = subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
    return { subtotal: subtotal, count: count, delivery: delivery, total: subtotal + delivery };
  }

  function renderCart() {
    var tot = cartTotals();
    cartCount.textContent = tot.count;
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth; // restart bump animation
    cartCount.classList.add('bump');
    cartEmpty.hidden = tot.count > 0;
    cartContent.hidden = tot.count === 0;
    if (tot.count === 0) { orderSuccess.hidden = true; return; }

    cartItemsEl.innerHTML = '';
    Object.keys(cart).forEach(function (id) {
      var item = cart[id];
      var li = document.createElement('li');
      li.innerHTML =
        '<div><div class="cart-item-name"></div><div class="cart-item-price"></div></div>' +
        '<div class="qty-controls">' +
        '<button type="button" data-action="minus" aria-label="Remove one">−</button>' +
        '<span><strong>' + item.qty + '</strong></span>' +
        '<button type="button" data-action="plus" aria-label="Add one">+</button>' +
        '</div>';
      li.querySelector('.cart-item-name').textContent = itemName(id, item.name);
      li.querySelector('.cart-item-price').textContent =
        t('cart_each', { p: item.price, t: item.price * item.qty });
      li.querySelector('[data-action="minus"]').addEventListener('click', function () { changeQty(id, -1); });
      li.querySelector('[data-action="plus"]').addEventListener('click', function () { changeQty(id, 1); });
      cartItemsEl.appendChild(li);
    });

    $('#cartSubtotal').textContent = money(tot.subtotal + ' MAD');
    $('#cartDelivery').textContent = tot.delivery === 0 ? t('free') : money(tot.delivery + ' MAD');
    $('#cartTotal').textContent = money(tot.total + ' MAD');

    var note = $('#freeDeliveryNote');
    var bar = $('#deliveryProgressBar');
    if (selectedMethod() === 'delivery') {
      if (tot.delivery === 0) {
        note.textContent = t('free_unlocked');
      } else {
        note.textContent = t('free_add_more', { n: FREE_DELIVERY_OVER - tot.subtotal });
      }
      bar.style.width = Math.min(100, Math.round((tot.subtotal / FREE_DELIVERY_OVER) * 100)) + '%';
    } else {
      note.textContent = t('pickup_no_fee');
      bar.style.width = '100%';
    }
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    renderCart();
  }

  function addToCart(card, btn) {
    var id = card.getAttribute('data-id');
    var name = card.getAttribute('data-name');
    var price = parseInt(card.getAttribute('data-price'), 10);
    if (!cart[id]) cart[id] = { id: id, name: name, price: price, qty: 0 };
    cart[id].qty += 1;
    renderCart();
    showToast(t('toast_added', { name: itemName(id, name) }));
    if (btn) {
      btn.classList.add('added');
      btn.textContent = t('added_btn');
      setTimeout(function () {
        btn.classList.remove('added');
        btn.textContent = t('add_btn');
      }, 900);
    }
  }

  $all('.btn-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      addToCart(btn.closest('.menu-card'), btn);
    });
  });

  $('#cartClearBtn').addEventListener('click', function () {
    cart = {};
    renderCart();
    showToast(t('toast_cleared'));
  });

  /* Delivery / pickup toggle */
  $all('input[name="method"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      var isDelivery = selectedMethod() === 'delivery';
      $('#addressLabel').style.display = isDelivery ? '' : 'none';
      renderCart();
    });
  });

  /* ---------- Checkout ---------- */
  $('#checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var errorEl = $('#formError');
    var name = $('#checkoutName').value.trim();
    var phone = $('#checkoutPhone').value.trim();
    var method = selectedMethod();
    var address = $('#checkoutAddress').value.trim();
    var note = $('#checkoutNote').value.trim();
    var tot = cartTotals();

    var error = '';
    if (tot.count === 0) error = t('err_empty');
    else if (name.length < 2) error = t('err_name');
    else if (!/^[+0-9][0-9\s\-]{8,14}$/.test(phone)) error = t('err_phone');
    else if (method === 'delivery' && address.length < 5) error = t('err_address');
    if (error) {
      errorEl.textContent = error;
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    var orderId = 'FP-' + String(Math.floor(1000 + Math.random() * 9000));
    $('#successName').textContent = name;
    $('#successOrderId').textContent = orderId;
    $('#successDetail').textContent =
      itemWord(tot.count) + ' — ' + money(tot.total + ' MAD') + ' ' + t('suc_total_word') + ', ' +
      (method === 'delivery' ? t('suc_delivered_to', { a: address }) : t('suc_pickup_at')) +
      '. ' + t('suc_call_phone', { phone: phone }) +
      (note ? ' ' + t('suc_note', { note: note }) : '');
    cartContent.hidden = true;
    cartEmpty.hidden = true;
    orderSuccess.hidden = false;
    cart = {};
    cartCount.textContent = '0';
    this.reset();
    $('#addressLabel').style.display = '';
    showToast(t('toast_confirmed', { id: orderId }));
  });

  $('#successCloseBtn').addEventListener('click', function () {
    orderSuccess.hidden = true;
    closeCart();
    renderCart();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Gallery lightbox ---------- */
  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxCaption = $('#lightboxCaption');
  $all('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var img = item.querySelector('img');
      lightboxImg.src = img.src.replace('w=1200', 'w=1600');
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.querySelector('figcaption').textContent;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Open-now indicator ---------- */
  function updateOpenNow() {
    var el = $('#openNow');
    if (!el) return;
    var now = new Date();
    var day = now.getDay(); // 0 = Sunday
    var hour = now.getHours() + now.getMinutes() / 60;
    var open, close;
    if (day === 0) { open = 9; close = 18; }
    else if (day === 6) { open = 9; close = 21; }
    else { open = 8; close = 20; }
    if (hour >= open && hour < close) {
      el.textContent = t('open_now');
      el.classList.remove('closed');
    } else {
      el.textContent = t('closed_now', { h: open });
      el.classList.add('closed');
    }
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
  $all('.reveal').forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Init ---------- */
  applyLang(currentLang);
})();
