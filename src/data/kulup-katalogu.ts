/**
 * EXCOM PLUS KULUP KATALOGU (66 kulup fikri, Kasim 2026)
 *
 * Konum: etkinlikleri ekip duzenler; kulupler uyelerin ortak ilgi
 * etrafinda surekli yasayan mikro topluluklaridir. Altyapiyi ExCom saglar,
 * kulupleri uyeler (gonullu kulup lideri = ev sahibi) yasatir.
 *
 * Uc etkinlik mekanizmasi:
 *  ExCom Experiences -> ExCom ekibi (data/katalog-etkinlikleri.ts)
 *  ExCom Clubs       -> kulup uyeleri ve liderleri (burasi)
 *  ExCom Signature   -> ExCom ekibi ve sponsorlar
 *
 * Karar (Gokce, 30 Kasim 2026): 66 kulubun hepsi acik (once yalnizca 16'ydi).
 * Kulup 10 kisi olunca aktif olur, sohbeti acilir.
 *
 * `ilgi`: kulubun bagli oldugu ilgi alani (data/kataloglar.ts kimligi).
 * O ilgiyi profilinde secen uye kulubun bekleme listesine girer.
 */

export type KulupBolumu =
  | 'Spor & Aktif Yaşam'
  | 'Sanat & Kültür'
  | 'Gastronomi & Lifestyle'
  | 'Business & Networking'
  | 'Seyahat & Keşif'
  | 'Hobi & Merak'
  | 'Sosyal Yaşam & Dayanışma';

export type KulupTanimi = {
  id: string;
  ad: string;
  simge: string;
  bolum: KulupBolumu;
  ilgi: string;
  /** Birlikte neler yaparlar */
  aciklama: string;
};

const S = (
  bolum: KulupBolumu,
  liste: [id: string, simge: string, ad: string, ilgi: string, aciklama: string][]
): KulupTanimi[] => liste.map(([id, simge, ad, ilgi, aciklama]) => ({ id, simge, ad, bolum, ilgi, aciklama }));

export const KULUP_KATALOGU: KulupTanimi[] = [
  ...S('Spor & Aktif Yaşam', [
    ['tenis', '🎾', 'Tenis Kulübü', 'tenis', 'Partner bulma, kort buluşmaları, turnuvalar.'],
    ['padel', '🏓', 'Padel Kulübü', 'padel', 'Başlangıç eğitimleri, eşleşmeler, maçlar.'],
    ['yelken', '⛵', 'Yelken Kulübü', 'yelken', 'Yelken eğitimleri, yarışlar, deniz buluşmaları.'],
    ['running', '🏃', 'Running Club', 'kosu', 'Sabah koşuları, maraton hazırlıkları.'],
    ['bisiklet', '🚴', 'Bisiklet Kulübü', 'bisiklet', 'Hafta sonu rotaları, bisiklet gezileri.'],
    ['golf', '⛳', 'Golf Kulübü', 'golf', 'Eğitimler, golf buluşmaları.'],
    ['outdoor', '🥾', 'Outdoor & Trekking', 'doga-yuruyusu', 'Doğa yürüyüşleri, kamp, keşif rotaları.'],
    ['wellness', '🧘', 'Wellness Club', 'yoga', 'Yoga, pilates, meditasyon.'],
    ['surf', '🏄', 'Surf Club', 'sorf', 'Windsurf, kitesurf, SUP.'],
    ['dalis', '🤿', 'Dalış Kulübü', 'dalis', 'Eğitimler, dalış seyahatleri.'],
    ['ski', '⛷️', 'Ski Club', 'kayak', 'Kayak tatilleri, snowboard.'],
    ['basketbol', '🏀', 'Basketbol Kulübü', 'basketbol', 'Maç izleme, amatör karşılaşmalar.'],
    ['motosiklet', '🏍️', 'Motosiklet Kulübü', 'road-trip', 'Hafta sonu sürüşleri, uzun rotalar.'],
  ]),
  ...S('Sanat & Kültür', [
    ['kitap', '📚', 'Book Club', 'kitap', 'Aylık kitap seçimi, kitap sohbetleri.'],
    ['tiyatro', '🎭', 'Tiyatro Kulübü', 'tiyatro', 'Birlikte oyun izleme, oyuncu buluşmaları.'],
    ['cinema', '🎬', 'Cinema Club', 'sinema', 'Film gösterimleri, yönetmen sohbetleri.'],
    ['sergi', '🎨', 'Art Lovers', 'muze-ve-sergi', 'Sergiler, galeriler, sanatçı atölyeleri.'],
    ['photography', '📷', 'Photography Club', 'fotograf', 'Fotoğraf gezileri, analog fotoğrafçılık.'],
    ['jazz', '🎷', 'Jazz Club', 'caz', 'Caz konserleri, müzik keşifleri.'],
    ['vinyl', '🎵', 'Vinyl Club', 'plak', 'Plak dinleme, koleksiyon paylaşımı.'],
    ['tarih', '🏛️', 'Tarih Kulübü', 'tarih', 'Tarihi geziler, uzman sohbetleri.'],
    ['music-makers', '🎻', 'Music Makers', 'enstruman-calmak', 'Enstrüman çalan üyelerin birlikte müzik yapması.'],
    ['koleksiyonerler', '🏺', 'Koleksiyonerler Kulübü', 'koleksiyon', 'Sanat, antika ve tasarım objeleri.'],
    ['mimarlik', '🏙️', 'Mimarlık & Tasarım', 'mimari', 'Mimari geziler, iç mimari, tasarım keşifleri.'],
  ]),
  ...S('Gastronomi & Lifestyle', [
    ['wine', '🍷', 'Wine Club', 'sarap', 'Şarap tadımları, bağ gezileri.'],
    ['whisky', '🥃', 'Whisky Club', 'viski', 'Tadımlar, viski kültürü.'],
    ['coffee', '☕', 'Coffee Club', 'kahve', 'Nitelikli kahve, kavurma, demleme.'],
    ['yemek', '🍽️', 'Foodies', 'gastronomi', 'Yeni restoran ve şef keşifleri.'],
    ['cooking', '👨‍🍳', 'Cooking Club', 'yemek-yapmak', 'Birlikte yemek yapma, dünya mutfakları.'],
    ['cocktail', '🍸', 'Cocktail Club', 'kokteyl', 'Miksoloji, kokteyl atölyeleri.'],
    ['plant', '🌱', 'Plant Club', 'bahcecilik', 'Bitki yetiştirme, bahçecilik.'],
    ['watch', '⌚', 'Watch Club', 'koleksiyon', 'Mekanik saatler, koleksiyonlar.'],
    ['fragrance', '🧴', 'Fragrance Club', 'mum-ve-sabun-yapimi', 'Niş parfümler, koku keşifleri.'],
    ['fashion', '👗', 'Fashion & Style', 'dikis-ve-moda-tasarimi', 'Tasarımcılar, moda ve stil sohbetleri.'],
  ]),
  ...S('Business & Networking', [
    ['founders', '🚀', 'Founders Club', 'girisimcilik', 'Girişimcilik, ortaklıklar, fikir paylaşımı.'],
    ['investors', '💰', 'Investors Club', 'yatirim-ve-borsa', 'Yatırım dünyası, finansal okuryazarlık.'],
    ['ai-club', '🤖', 'AI Club', 'yapay-zeka', 'Yapay zekâ araçları, birlikte ürün geliştirme.'],
    ['tech', '💻', 'Tech Club', 'teknoloji-urunleri', 'Teknoloji trendleri, yeni teknolojiler.'],
    ['leadership', '👥', 'Leadership Club', 'liderlik', 'Yönetim, liderlik, deneyim paylaşımı.'],
    ['women-in-business', '👩‍💼', 'Women in Business', 'mentorluk', 'Kadın liderler arasında dayanışma.'],
    ['product', '📦', 'Product Club', 'urun-yonetimi', 'Ürün yönetimi, UX, growth.'],
    ['marketing', '📣', 'Marketing Club', 'pazarlama', 'Marka, pazarlama, iletişim.'],
    ['global', '🌍', 'Global Professionals', 'kariyer-gelisimi', 'Yurt dışında kariyer ve uluslararası bağlantılar.'],
    ['career-circle', '🔄', 'Career Circle', 'kariyer-gelisimi', 'Kariyer değişimi, mentorluk, iş fırsatları.'],
    ['freelancers', '💡', 'Freelancers & Independents', 'yan-projeler', 'Bağımsız çalışanlar, danışmanlar, iş birlikleri.'],
  ]),
  ...S('Seyahat & Keşif', [
    ['travel', '✈️', 'Travel Club', 'seyahat', 'Seyahat arkadaşı bulma, grup seyahatleri.'],
    ['hidden-istanbul', '🗺️', 'Hidden Istanbul', 'yeni-mekan-kesfi', 'İstanbul’un bilinmeyen yerlerini keşfetme.'],
    ['weekend-escape', '🏕️', 'Weekend Escape', 'sehir-kacamaklari', 'Hafta sonu şehirden kaçış planları.'],
    ['road-trip', '🚐', 'Road Trip Club', 'road-trip', 'Arabayla keşif rotaları.'],
    ['language', '🌍', 'Language Club', 'seyahat', 'Yabancı dilde sohbet buluşmaları.'],
    ['aviation', '🛩️', 'Aviation Club', 'teknoloji-urunleri', 'Havacılık, uçuş simülatörleri, havacılık gezileri.'],
  ]),
  ...S('Hobi & Merak', [
    ['board-games', '🎲', 'Board Games', 'masa-oyunlari', 'Kutu oyunları, oyun geceleri.'],
    ['chess', '♟️', 'Chess Club', 'satranc', 'Satranç buluşmaları, turnuvalar.'],
    ['makers', '🖨️', 'Makers Club', '3d-baski', '3D baskı, elektronik, kendin yap projeleri.'],
    ['astronomy', '🔭', 'Astronomy Club', 'uzay-ve-astronomi', 'Gökyüzü gözlemleri, astronomi.'],
    ['lego', '🧩', 'LEGO & Model Club', 'lego', 'Maketler, LEGO, dioramalar.'],
    ['craft', '🏺', 'Craft Club', 'seramik', 'Seramik, cam, takı, el sanatları.'],
    ['philosophy', '🧠', 'Philosophy Club', 'felsefe', 'Felsefe, bilim ve düşünce sohbetleri.'],
    ['gaming', '🎮', 'Gaming Club', 'video-oyunlari', 'Konsol oyunları, simülasyonlar.'],
    ['creative-writing', '✍️', 'Creative Writing', 'yazi-yazmak', 'Hikâye yazma, yaratıcı yazarlık.'],
  ]),
  ...S('Sosyal Yaşam & Dayanışma', [
    ['pet-lovers', '🐾', 'Pet Lovers', 'evcil-hayvanlar', 'Evcil hayvan dostları, yürüyüşler.'],
    ['social-impact', '❤️', 'Social Impact', 'gonulluluk', 'Gönüllülük, sosyal sorumluluk.'],
    ['parents', '👨‍👩‍👧', 'Parents Club', 'cocuklu', 'Ebeveyn deneyimleri, aile etkinlikleri.'],
    ['sunday-brunch', '🍳', 'Sunday Brunch Club', 'brunch', 'Pazar kahvaltıları, yeni insanlarla tanışma.'],
    ['quiz', '🎤', 'Quiz Club', 'quiz-ve-bilgi-yarismasi', 'Bilgi yarışmaları, pub quiz geceleri.'],
    ['dance', '💃', 'Dance Club', 'dans', 'Tango, salsa, bachata.'],
  ]),
];

/** Bolumlerin sirasi (Kesfet'te bu sirayla listelenir) */
export const KULUP_BOLUMLERI: KulupBolumu[] = [...new Set(KULUP_KATALOGU.map((k) => k.bolum))];
