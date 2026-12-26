// Site catalog: games, cheats, translations, reviews.
window.FC_DATA = {
  GAMES: {
    cs2: {
      name: 'Counter-Strike 2', short: 'CS2', icon: 'fa-gun', cover: '/resim/cs2.jpg',
      badge: { text: 'Trend', cls: 'trend', icon: 'fa-fire' },
      headerClass: 'cs2-bg', headerStyle: '',
      title: 'Counter-Strike 2 Hileleri',
      desc: 'Aimbot, Wallhack, ESP, TriggerBot, Bhop, SkinChanger ve daha fazlası. Tüm sürümler test edilmiş ve güncel.',
      descKey: 'cs2_desc'
    },
    rust: {
      name: 'Rust', short: 'Rust', icon: 'fa-hammer', cover: '/resim/rust.jpg',
      badge: { text: 'Stabil', cls: 'stabil', icon: 'fa-shield' },
      headerClass: 'rust-bg', headerStyle: '',
      title: 'Rust Hileleri',
      desc: 'Aimbot, ESP, No Recoil, Loot ESP, Mağara Bulucu ve daha fazlası. EAC uyumluluğu için her sürüm test edilmiştir.',
      descKey: 'rust_desc'
    },
    valorant: {
      name: 'Valorant', short: 'Valorant', icon: 'fa-crosshairs', cover: '/resim/valorant.jpg',
      badge: { text: 'Popüler', cls: 'populer', icon: 'fa-bolt' },
      headerClass: 'val-bg', headerStyle: '',
      title: 'Valorant Hileleri',
      desc: 'Vanguard Bypass, Aimbot, ESP, Triggerbot, SkinChanger ve daha fazlası. Her sürüm Vanguard uyumluluğu için test edilmiştir.',
      descKey: 'val_desc'
    },
    fivem: {
      name: 'FiveM', short: 'FiveM', icon: 'fa-car', cover: '/resim/fivem.jpg',
      badge: { text: 'Stabil', cls: 'stabil', icon: 'fa-car' },
      headerClass: '',
      headerStyle: "background-image:linear-gradient(to right, rgba(3,6,9,1) 30%, rgba(3,6,9,.4) 100%), url('/resim/fivem.jpg');background-size:cover;background-position:center;",
      title: 'FiveM Hileleri',
      desc: 'Mod Menü, Aimbot, ESP, TriggerBot ve daha fazlası. Roleplay sunucularında güçlü avantaj için optimize edilmiştir.',
      descKey: 'fivem_desc'
    }
  },

  CHEATS: [
    {
      id: 'cs2-1', game: 'cs2', title: 'External Hack for CS2 | Only Wallhack / ESP',
      type: 'External', views: 136, author: '0x32cheats', file: 'load.rar',
      bgImage: '/resim/hileresimleri/cs2-1-external-hack.png', status: 'safe', updated: true,
      summary: 'Ücretsiz, sezgisel ve düzenli güncellenen CS2 harici hack. Wallhack ve ESP özellikleriyle tam tespit edilmez.',
      about: 'The External Hack for CS2 is a piece of hacking software that is free to download, intuitive to operate, and regularly updated. It is one of the most reliable selections in the 0x32cheats archive, developed with a focus on stability and performance. Her sürüm anti-cheat güncellemeleri için izlenir ve düzenli olarak yenilenir.',
      features: [['fa-solid fa-check', 'Wallhack'], ['fa-solid fa-check', 'ESP'], ['fa-solid fa-check', 'External']],
      tags: [['fa-solid fa-eye', 'Wallhack'], ['fa-solid fa-crosshairs', 'ESP'], ['fa-solid fa-arrow-up-right-from-square', 'External']]
    },
    {
      id: 'cs2-2', game: 'cs2', title: 'Catalyst External CS2 Cheat - Aimbot, Wh, Triggerbot, Esp',
      type: 'External', views: 85, author: 'Maatrix', file: 'catalyst.zip',
      bgImage: '/resim/hileresimleri/cs2-2-catalyst.jpg', status: 'safe', updated: false,
      summary: 'Rekabetçi maçlarınızı domine etmek için Aimbot, Wallhack ve Triggerbot içeren gelişmiş harici hile.',
      about: 'Catalyst External CS2 Cheat, daha hızlı tepki süreleri ve daha iyi hassasiyet arayan oyuncular arasında öne çıkan gelişmiş bir sistem olarak bilinir. Rekabetçi maçlarınızı güvenle domine etmek için tamamen özelleştirilebilir Aimbot, Wallhack ve Triggerbot içerir.',
      features: [['fa-solid fa-check', 'Aimbot'], ['fa-solid fa-check', 'Wallhack'], ['fa-solid fa-check', 'ESP'], ['fa-solid fa-check', 'Triggerbot']],
      tags: [['fa-solid fa-crosshairs', 'Aimbot'], ['fa-solid fa-eye', 'Wallhack'], ['fa-solid fa-expand', 'ESP'], ['fa-solid fa-bolt', 'Triggerbot']]
    },
    {
      id: 'cs2-3', game: 'cs2', title: 'Asphyxia CS2 Internal Hack | ESP, Chams, Bunnyhop, AutoStrafe',
      type: 'Internal', views: 45, author: 'Unknown', file: 'asphyxia.dll',
      bgImage: '/resim/cs2.jpg', status: 'soon', updated: false,
      summary: 'Qo0 altyapısı üzerine inşa edilmiş şık menü, kusursuz ESP, Chams ve Bunnyhop.',
      about: 'CS:2 için son derece popüler olan Qo0 altyapısı üzerine inşa edilen bu modifikasyon, şık bir menüye ve kusursuz ESP\'ye sahiptir. Chams, doğru Bunnyhop ve AutoStrafe gibi özellikler tam işlevseldir ve eksiksiz bir hile deneyimi sağlar.',
      features: [['fa-solid fa-check', 'ESP'], ['fa-solid fa-check', 'Bhop'], ['fa-solid fa-check', 'Internal'], ['fa-solid fa-check', 'Glow']],
      tags: [['fa-solid fa-expand', 'ESP'], ['fa-solid fa-person-running', 'Bhop'], ['fa-solid fa-microchip', 'Internal'], ['fa-solid fa-ghost', 'Glow/Chams']]
    },
    {
      id: 'rust-1', game: 'rust', title: 'Pinnacle Rust No Recoil Hack [External + Open Source]',
      type: 'External', views: 22, author: '0x32cheats', file: 'pinnacle_recoil.rar',
      bgImage: '/resim/hileresimleri/rust-1-pinnacle.png', status: 'safe', updated: true,
      summary: 'Açık kaynaklı harici No Recoil hilesi. Sorunsuz sprey kontrolü için fare hareketlerini mükemmel gizlilikle dengeler.',
      about: 'Rust oyunu için pek fazla No Recoil Hilesi bulunmuyordu, bu yüzden edindiğim bir kaynağı derleyip güncellemeye karar verdim. Bu açık kaynaklı harici sürüm, sorunsuz sprey kontrolü için fare hareketlerinizi mükemmel bir gizlilik ve güvenlikle dengeliyor.',
      features: [['fa-solid fa-check', 'No Recoil'], ['fa-solid fa-check', 'External'], ['fa-solid fa-check', 'Open Source']],
      tags: [['fa-solid fa-crosshairs', 'No Recoil'], ['fa-solid fa-arrow-up-right-from-square', 'External'], ['fa-solid fa-code', 'Open Source']]
    },
    {
      id: 'rust-2', game: 'rust', title: 'Alkad Rust ESP',
      type: 'Standard', views: 34, author: 'AlkadUser', file: 'alkad_esp.zip',
      bgImage: '/resim/hileresimleri/rust-2-alkad-esp.png', status: 'safe', updated: false,
      summary: 'Hedef kutuları, mesafe, isimler ve can barlarıyla tam ESP. Güncel Rust sürümleri için optimize edilmiştir.',
      about: 'Bu Alkad Rust ESP hilesini, diğer oyunculara karşı oyun içi bir avantaj sağlamanız için sunuyorum, ESP\'de hedef kutuları, mesafe, isimler ve can barları bulunuyor. Güncel Rust sürümleri için son derece optimize edilmiştir ve kurulumu basittir.',
      features: [['fa-solid fa-check', 'Player ESP'], ['fa-solid fa-check', 'Loot ESP'], ['fa-solid fa-check', 'Distance']],
      tags: [['fa-solid fa-user', 'Player ESP'], ['fa-solid fa-box', 'Loot ESP'], ['fa-solid fa-ruler', 'Distance']]
    },
    {
      id: 'rust-3', game: 'rust', title: 'The Ultimate Rust Internal Cheat',
      type: 'Internal', views: 18, author: 'ProCoder', file: 'ultimate_rust.dll',
      bgImage: '/resim/hileresimleri/rust-3-ultimate-internal.png', status: 'safe', updated: false,
      summary: 'Aimbot, silah modifikasyonları ve tüm haritayı kapsayan ESP özellikleriyle üst düzey dahili hile.',
      about: 'Acımasız hayatta kalma oyunu olan Rust, hem yeni hem de deneyimli oyuncular için vazgeçilmez bir merkez oldu. Bu üst düzey dahili hile, aimbot, silah modifikasyonları ve tüm haritayı kapsayan ESP özellikleriyle size eşsiz bir performans sunuyor.',
      features: [['fa-solid fa-check', 'Aimbot'], ['fa-solid fa-check', 'ESP'], ['fa-solid fa-check', 'Weapon Mod']],
      tags: [['fa-solid fa-crosshairs', 'Aimbot'], ['fa-solid fa-expand', 'ESP'], ['fa-solid fa-gun', 'Weapon Mod']]
    },
    {
      id: 'val-1', game: 'valorant', title: 'Free Valorant Internal Hack | Chams / Wallhack / ESP',
      type: 'Internal', views: 763, author: '0x32cheats', file: 'val_internal.dll',
      bgImage: '/resim/hileresimleri/yeni_val_internal.jpg', status: 'safe', updated: true,
      summary: 'Yüksek kaliteli iç hile. Glow/Chams dahil tüm Vanguard sürümleri tarafından tespit edilmiyor.',
      about: 'A very useful and high quality Free Valorant Internal Hack. Try not to mention it to your teammates to reduce the risk of being reported manually. Everything remains undetected by Vanguard.',
      features: [['fa-solid fa-eye', 'Wallhack'], ['fa-solid fa-expand', 'ESP'], ['fa-solid fa-microchip', 'Internal'], ['fa-solid fa-ghost', 'Glow/Chams']],
      tags: [['fa-solid fa-eye', 'Wallhack'], ['fa-solid fa-expand', 'ESP'], ['fa-solid fa-ghost', 'Glow/Chams']]
    },
    {
      id: 'val-2', game: 'valorant', title: 'Valorant AHK Script Pack | Bhop Hack & Triggerbot 2026',
      type: 'Script', views: 568, author: 'AHKMaster', file: 'val_ahk_pack.zip',
      bgImage: '/resim/hileresimleri/valortant1.png', status: 'safe', updated: false,
      summary: 'Valorant için Bhop ve TriggerBot AutoHotkey scriptleri. Oyuna enjeksiyon olmadan kenar avantajı sağlar.',
      about: 'Valorant AHK Script Pack is a pack of UNDETECTED AutoHotkey scripts for Valorant Bhop & TriggerBot. These scripts allow you to gain an edge without injecting anything directly into the game.',
      features: [['fa-solid fa-bolt', 'Triggerbot'], ['fa-solid fa-person-running', 'Bhop'], ['fa-solid fa-scroll', 'Scripts'], ['fa-solid fa-microchip', 'Auto Functions']],
      tags: [['fa-solid fa-bolt', 'Triggerbot'], ['fa-solid fa-person-running', 'Bhop'], ['fa-solid fa-scroll', 'Scripts']]
    },
    {
      id: 'val-3', game: 'valorant', title: 'Free Valorant Internal Hack 2026 | SkinChanger, Wallhack...',
      type: 'Internal', views: 669, author: 'SkinDev', file: 'val_2026.exe',
      bgImage: '/resim/hileresimleri/VAlor2.jpg', status: 'safe', updated: true,
      summary: '2026\'nın en iyi ücretsiz Valorant hilelerinden biri. Sunucu taraflı spoofed SkinChanger dahil.',
      about: 'The Free Valorant Internal Hack is the newest and possible one of the Best Free Valorant Cheats out there... Includes a fully functional server-side spoofed Skin Changer and perfect performance.',
      features: [['fa-solid fa-eye', 'Wallhack'], ['fa-solid fa-palette', 'Skin Changer'], ['fa-solid fa-microchip', 'Internal']],
      tags: [['fa-solid fa-eye', 'Wallhack'], ['fa-solid fa-palette', 'Skin Changer'], ['fa-solid fa-microchip', 'Internal']]
    },
    {
      id: 'fivem-1', game: 'fivem', title: 'Premium FiveM Mod Menu & Hack',
      type: 'Internal', views: 342, author: 'FiveMDev', file: 'fivem_premium.rar',
      bgImage: '/resim/hileresimleri/Fivem.png', status: 'safe', updated: false,
      summary: 'Roleplay sunucularında öne çıkın. Güçlü Mod Menü, görünmezlik, aimbot ve tüm oyuncuları gören ESP tek pakette.',
      about: 'Bu Premium FiveM hilesi sayesinde roleplay sunucularında öne çıkın. Güçlü bir Mod Menü, görünmezlik (no-clip), aimbot ve tüm oyuncuları görmenizi sağlayan ESP özellikleri tek bir pakette.',
      features: [['fa-solid fa-car', 'Mod Menu'], ['fa-solid fa-eye', 'ESP'], ['fa-solid fa-crosshairs', 'Aimbot']],
      tags: [['fa-solid fa-car', 'Mod Menu'], ['fa-solid fa-eye', 'ESP'], ['fa-solid fa-crosshairs', 'Aimbot']]
    }
  ],

  TRANSLATIONS: {
    nav_home: { tr: 'Ana Sayfa', en: 'Home' },
    nav_categories: { tr: 'Kategoriler', en: 'Categories' },
    hero_badge: { tr: 'TÜM HİLELER GÜNCEL & TESPİT EDİLMEZ', en: 'ALL CHEATS UPDATED & UNDETECTED' },
    hero_h1_1: { tr: 'En İyi Hileler', en: 'The Best Cheats' },
    hero_h1_2: { tr: 'Tamamen Ücretsiz.', en: 'Completely Free.' },
    hero_desc: {
      tr: 'CS2, Rust, Valorant ve FiveM için titizlikle seçilmiş, test edilmiş hile yazılımları.<br>Kayıt yok. Ödeme yok. Sadece <strong style="color:#fff">indir ve oyna.</strong>',
      en: 'Carefully selected, tested cheat software for CS2, Rust, Valorant and FiveM.<br>No registration. No payment. Just <strong style="color:#fff">download and play.</strong>'
    },
    stat_cheats: { tr: 'Ücretsiz Hile', en: 'Free Cheats' },
    stat_safe: { tr: 'Tespit Edilmez', en: 'Undetected' },
    stat_games: { tr: 'Oyun', en: 'Games' },
    stat_instant: { tr: 'Anlık', en: 'Instant' },
    stat_download: { tr: 'İndirme', en: 'Download' },
    btn_download: { tr: 'FeelCheats', en: 'FeelCheats' },
    btn_download_now: { tr: 'DOWNLOAD NOW', en: 'DOWNLOAD NOW' },
    btn_browse: { tr: 'Hilelere Göz At', en: 'Browse Cheats' },
    btn_reviews: { tr: 'Yorumlar', en: 'Reviews' },
    btn_detail: { tr: 'Detay', en: 'Details' },
    btn_howworks: { tr: 'Nasıl Çalışır?', en: 'How It Works?' },
    sec_categories_eye: { tr: 'Kategoriler', en: 'Categories' },
    sec_categories_h2_1: { tr: 'Oyununu', en: 'Choose Your' },
    sec_categories_h2_2: { tr: 'Seç', en: 'Game' },
    sec_categories_desc: { tr: '4 farklı oyun için güncel hile koleksiyonu', en: 'Up-to-date cheat collection for 4 different games' },
    cat_eyebrow: { tr: 'Tümü Burada', en: 'All In One Place' },
    cat_title_1: { tr: 'Oyununu', en: 'Choose Your' },
    cat_title_2: { tr: 'Seç', en: 'Game' },
    cat_desc: { tr: 'Piyasadaki en güncel ve güvenli hile arşivine göz atın.', en: 'Browse the most up-to-date and safe cheat archive.' },
    sec_reviews_eye: { tr: 'Topluluk', en: 'Community' },
    sec_reviews_h2_1: { tr: 'Kullanıcılar', en: 'What do' },
    sec_reviews_h2_2: { tr: 'ne diyor?', en: 'users say?' },
    sec_reviews_desc: { tr: 'Discord ve forumlardan gerçek kullanıcı yorumları', en: 'Real user reviews from Discord and forums' },
    cs2_desc: { tr: 'Aimbot, Wallhack, ESP, TriggerBot, Bhop, SkinChanger ve daha fazlası', en: 'Aimbot, Wallhack, ESP, TriggerBot, Bhop, SkinChanger and more' },
    rust_desc: { tr: 'No Recoil, ESP, Aimbot, Loot ESP, Mağara Bulucu ve daha fazlası', en: 'No Recoil, ESP, Aimbot, Loot ESP, Cave Finder and more' },
    val_desc: { tr: 'Vanguard Bypass, Aimbot, ESP, Triggerbot, SkinChanger ve daha fazlası', en: 'Vanguard Bypass, Aimbot, ESP, Triggerbot, SkinChanger and more' },
    fivem_desc: { tr: 'Mod Menü, Aimbot, ESP, TriggerBot ve daha fazlası', en: 'Mod Menu, Aimbot, ESP, TriggerBot and more' },
    badge_trend: { tr: 'Trend', en: 'Trending' },
    badge_stable: { tr: 'Stabil', en: 'Stable' },
    badge_popular: { tr: 'Popüler', en: 'Popular' },
    badge_cheats3: { tr: '3 hile', en: '3 cheats' },
    badge_cheats1: { tr: '1 hile', en: '1 cheat' },
    page_cs2_title: { tr: 'Counter-Strike 2 Hileleri', en: 'Counter-Strike 2 Cheats' },
    page_cs2_desc: { tr: 'Aimbot, Wallhack, ESP, TriggerBot, Bhop, SkinChanger ve diğer premium CS2 hileleri. Tüm sürümler test edilmiş ve güncel tutulmaktadır.', en: 'Aimbot, Wallhack, ESP, TriggerBot, Bhop, SkinChanger and other premium CS2 cheats.' },
    page_rust_title: { tr: 'Rust Hileleri', en: 'Rust Cheats' },
    page_rust_desc: { tr: 'Aimbot, Wallhack, ESP, No Recoil, Loot ESP ve daha fazlası. Her Rust sürümü test edilir.', en: 'Aimbot, Wallhack, ESP, No Recoil, Loot ESP and more. Every Rust version is tested.' },
    page_val_title: { tr: 'Valorant Hileleri', en: 'Valorant Cheats' },
    page_val_desc: { tr: 'Vanguard Bypass, Aimbot, ESP, Triggerbot, SkinChanger ve daha fazlası.', en: 'Vanguard Bypass, Aimbot, ESP, Triggerbot, SkinChanger and more.' },
    page_fivem_title: { tr: 'FiveM Hileleri', en: 'FiveM Cheats' },
    page_fivem_desc: { tr: 'Aimbot, ESP, TriggerBot, Mod Menü ve daha fazlası.', en: 'Aimbot, ESP, TriggerBot, Mod Menu and more.' },
    cc_safe: { tr: 'TESPİT EDİLMEZ', en: 'UNDETECTED' },
    cc_updated: { tr: 'GÜNCELLENDİ', en: 'UPDATED' },
    cc_soon: { tr: 'YAKINDA', en: 'COMING SOON' },
    cc_views: { tr: 'görüntüleme', en: 'views' },
    filter_all: { tr: 'Tümü', en: 'All' },
    filter_int: { tr: 'Dahili', en: 'Internal' },
    filter_ext: { tr: 'Harici', en: 'External' },
    filter_scr: { tr: 'Script', en: 'Script' },
    filter_bypass: { tr: 'Tespit Edilmez', en: 'Undetected' },
    search_ph: { tr: 'Hile ara (aimbot, esp, wallhack...)', en: 'Search cheats (aimbot, esp, wallhack...)' },
    results_found: { tr: 'hile bulundu', en: 'cheats found' },
    detail_about: { tr: 'Bu Hile Hakkında', en: 'About This Cheat' },
    detail_features: { tr: 'Özellikler', en: 'Features' },
    detail_howworks: { tr: 'Nasıl Çalışır', en: 'How It Works' },
    detail_author: { tr: 'YAZAR', en: 'AUTHOR' },
    detail_related: { tr: 'İLGİLİ', en: 'RELATED' },
    detail_download: { tr: 'İNDİR', en: 'DOWNLOAD' },
    detail_file: { tr: 'Dosya:', en: 'File:' },
    hw_step1: { tr: 'Dosyayı masaüstüne atın.', en: 'Move the file to your desktop.' },
    hw_step2: { tr: 'Yönetici olarak çalıştırın.', en: 'Run as administrator.' },
    hw_step3: { tr: 'Oyuna giriş yapın.', en: 'Log in to the game.' },
    hw_success: { tr: 'Başarılı!', en: 'Success!' },
    bc_home: { tr: 'Ana Sayfa', en: 'Home' },
    author_title: { tr: 'FeelCheats Katkıda Bulunanı', en: 'FeelCheats Contributor' }
  },

  REVIEWS: {
    tr: [
      { user: 'kaantr_', game: 'CS2', stars: 5, text: 'abiler wallhack calisdi 3 gundum aldi simdi siliyorum zaten acheive aldım ty' },
      { user: 'emirhan.s', game: 'Valorant', stars: 4, text: 'vanguard bypass calistirma sureci biraz uzun ama sonunda olunca guzel iyi' },
      { user: 'burak_06', game: 'Rust', stars: 5, text: 'rustta no recoil devde bi seydir bunu ucretsiz vermisler adamsiiiniz' },
      { user: 'fatih_34', game: 'FiveM', stars: 5, text: 'fivemde para bastim yer alttim araba spawn ettim kusursuz calisiyor' },
      { user: 'mertcan', game: 'CS2', stars: 3, text: 'aimbota biraz alismaniz lazim kendi kendine kasmaniiza gerek yok ama baya kazandim' },
      { user: 'ahmetbey_', game: 'Valorant', stars: 5, text: 'rank attim bitti simdi sildim hile cok iyiydi hicbisi tespit edemedi guzel' },
      { user: 'ygames', game: 'Rust', stars: 4, text: 'loot esp saat gibi calisiyor farm yaparken abartma da oynasaniz sevebilirsiniz' },
      { user: 'cengizhan', game: 'CS2', stars: 5, text: 'prime hesapta kullandim overwatch geldi ama ban yemmedim gg siteniz' },
      { user: 'serhat99', game: 'FiveM', stars: 5, text: 'yeni sunucuya girdim mod menu ile 1 saat oynadim ban yok inanmiyorum boyle bise' },
      { user: 'dorukk', game: 'Valorant', stars: 5, text: 'chams ile duvardan goruyorum bu tamamen bedavaymis baya ezber site admin sagol' }
    ],
    en: [
      { user: 'xShadowz', game: 'CS2', stars: 5, text: 'wallhack works insanely well havent been caught once in 3 weeks recommend' },
      { user: 'RavenOP', game: 'Valorant', stars: 4, text: 'bypass setup takes some time but once its running its clean af good job' },
      { user: 'Br0wnie', game: 'Rust', stars: 5, text: 'no recoil script is nutty cant believe this is free absolute legends' },
      { user: 'NightOwl', game: 'FiveM', stars: 5, text: 'modded money spawned cars no ban love this site been using for weeks' },
      { user: 'cr4nkzz', game: 'CS2', stars: 3, text: 'aimbot takes getting used to but once dialed in you carry every match' },
      { user: 'VoidRunner', game: 'Valorant', stars: 5, text: 'ranked up 3 tiers then uninstalled not one report legit cracked' },
      { user: 'FrostByte', game: 'Rust', stars: 4, text: 'loot esp is on point makes farming so easy just dont go too obvious' },
      { user: 'glitchfr', game: 'CS2', stars: 5, text: 'used it on prime got overwatch report still no ban this site is goated' },
      { user: 'ToxicFN', game: 'FiveM', stars: 5, text: 'jumped on a new server ran mod menu for 1hr no ban unbelievable' },
      { user: 'NeonDrift', game: 'Valorant', stars: 5, text: 'chams through walls for free?? are you serious admin you are the goat' }
    ]
  }
};
