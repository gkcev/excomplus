/**
 * EXCOM PLUS 2027 DENEYIM KATALOGU (43 etkinlik konsepti, Kasim 2026)
 * Kaynak: ExCom_Plus_2027_Katalog.html (ic degerlendirme taslagi).
 * Tarihler, kapasiteler, konuklar ve is birlikleri ONERIDIR, teyit edilmedi.
 * Gorseller katalogdaki brosurlerden kesildi; temsilidir, bazilari
 * birden fazla etkinlikte kullaniliyor.
 * Kontenjan: katalogdaki araligin ust siniri. Tarih: onerilen ayin icinden.
 */

import type { Plan } from '@/data/ornek';

export type KatalogKategori = 'Social & Culture' | 'Business & Networking' | 'Discovery' | 'Signature Events';
export const KATALOG_KATEGORILERI: KatalogKategori[] = ['Social & Culture', 'Business & Networking', 'Discovery', 'Signature Events'];

const G = {
  afterSix: require('@/assets/images/etkinlik/katalog/kat-after-six.jpg'),
  atolye: require('@/assets/images/etkinlik/katalog/kat-atolye.jpg'),
  baharPartisi: require('@/assets/images/etkinlik/katalog/kat-bahar-partisi.jpg'),
  bogazPanorama: require('@/assets/images/etkinlik/katalog/kat-bogaz-panorama.jpg'),
  bogaz: require('@/assets/images/etkinlik/katalog/kat-bogaz.jpg'),
  cam: require('@/assets/images/etkinlik/katalog/kat-cam.jpg'),
  ceoYemegi: require('@/assets/images/etkinlik/katalog/kat-ceo-yemegi.jpg'),
  fabrika: require('@/assets/images/etkinlik/katalog/kat-fabrika.jpg'),
  girisimSunumu: require('@/assets/images/etkinlik/katalog/kat-girisim-sunumu.jpg'),
  gizliKapilar: require('@/assets/images/etkinlik/katalog/kat-gizli-kapilar.jpg'),
  hizliTanisma: require('@/assets/images/etkinlik/katalog/kat-hizli-tanisma.jpg'),
  isPanorama: require('@/assets/images/etkinlik/katalog/kat-is-panorama.jpg'),
  kahvalti: require('@/assets/images/etkinlik/katalog/kat-kahvalti.jpg'),
  kapakKonser: require('@/assets/images/etkinlik/katalog/kat-kapak-konser.jpg'),
  kapakParti: require('@/assets/images/etkinlik/katalog/kat-kapak-parti.jpg'),
  kapakSef: require('@/assets/images/etkinlik/katalog/kat-kapak-sef.jpg'),
  kapakSeramik: require('@/assets/images/etkinlik/katalog/kat-kapak-seramik.jpg'),
  kapakSergi: require('@/assets/images/etkinlik/katalog/kat-kapak-sergi.jpg'),
  kapakSohbet: require('@/assets/images/etkinlik/katalog/kat-kapak-sohbet.jpg'),
  kapakTeras: require('@/assets/images/etkinlik/katalog/kat-kapak-teras.jpg'),
  kapakTiyatro: require('@/assets/images/etkinlik/katalog/kat-kapak-tiyatro.jpg'),
  kisPartisi: require('@/assets/images/etkinlik/katalog/kat-kis-partisi.jpg'),
  konser: require('@/assets/images/etkinlik/katalog/kat-konser.jpg'),
  pilot: require('@/assets/images/etkinlik/katalog/kat-pilot.jpg'),
  sef: require('@/assets/images/etkinlik/katalog/kat-sef.jpg'),
  sergi: require('@/assets/images/etkinlik/katalog/kat-sergi.jpg'),
  sinema: require('@/assets/images/etkinlik/katalog/kat-sinema.jpg'),
  tiyatro: require('@/assets/images/etkinlik/katalog/kat-tiyatro.jpg'),
  yelken: require('@/assets/images/etkinlik/katalog/kat-yelken.jpg'),
  yildiz: require('@/assets/images/etkinlik/katalog/kat-yildiz.jpg'),
};

/** Ornek katilimcilar: listede bos gorunmesin diye (prototip) */
const KISILER = ['ayse', 'selin', 'mert', 'burcu', 'baris', 'elif', 'can', 'deniz', 'emre', 'zeynep'];
function ornekKatilan(sira: number, adet: number) {
  return Array.from({ length: adet }, (_, i) => KISILER[(sira * 3 + i * 7) % KISILER.length]).filter((k, i, a) => a.indexOf(k) === i);
}

type Satir = [
  id: string,
  baslik: string,
  kategori: KatalogKategori,
  kontenjan: number,
  donem: string,
  gun: string,
  saat: string,
  semt: string,
  mekan: string,
  ilgiler: string[],
  gorsel: number,
  aciklama: string,
];

const SATIRLAR: Satir[] = [
  // Social & Culture
  ['gizli-konser', 'Gizli Konser', 'Social & Culture', 40, 'Şubat', '12 Şubat', '20.30', 'Beyoğlu', 'Sürpriz mekân', ['konser', 'indie-alternatif-muzik'], G.kapakKonser, 'Sofar tarzında, sürpriz bir mekânda iki müzisyenle samimi bir akşam. Mekân bir gün önce açıklanır.'],
  ['sanatcisiyla-sergi', 'Sanatçısıyla Bir Sergi', 'Social & Culture', 20, 'Nisan', '17 Nisan', '15.00', 'Tophane', 'Bir çağdaş sanat galerisi', ['muze-ve-sergi', 'modern-sanat'], G.sergi, 'Melis Buyruk veya Seçkin Pirim gibi bir sanatçıyla, eserlerin hikâyelerini onun ağzından keşfediyoruz.'],
  ['meyhane-hikaye', 'Bir Meyhane, Bir Hikâye', 'Social & Culture', 40, 'Mart', '19 Mart', '20.00', 'Kurtuluş', 'Bir eski İstanbul meyhanesi', ['raki-meze', 'turk-sanat-muzigi', 'siir'], G.kapakSohbet, 'Fırat Tanış gibi bir sanatçıyla müzik, şiir ve sofra kültürü üzerine uzun bir akşam.'],
  ['plaklarin-arasinda', 'Plakların Arasında', 'Social & Culture', 20, 'Şubat–Mart', '26 Şubat', '19.30', 'Kadıköy', 'Bir plak dükkânı', ['plak', 'caz'], G.konser, 'Bir koleksiyoner eşliğinde plak dinletisi; her albümün arkasındaki hikâye.'],
  ['muze-kapandiktan-sonra', 'Müze Kapandıktan Sonra', 'Social & Culture', 25, 'Mart–Nisan', '25 Mart', '19.00', 'Beyoğlu', 'Bir müze', ['muze-ve-sergi', 'tarih'], G.kapakSergi, 'Küratör eşliğinde, mesai sonrası boşalmış müzede özel gezi.'],
  ['sefle-ayni-mutfakta', 'Şefle Aynı Mutfakta', 'Social & Culture', 16, 'Şubat–Mart', '5 Mart', '19.00', 'Karaköy', 'Bir şef restoranının mutfağı', ['yemek-yapmak', 'gastronomi'], G.kapakSef, 'Maksut Aşkar veya Civan Er gibi bir şefle menüyü birlikte hazırlayıp aynı sofrada yiyoruz.'],
  ['gizli-sofra', 'Gizli Sofra', 'Social & Culture', 14, 'Her ay', '20 Şubat', '20.00', 'Sürpriz semt', 'Sürpriz mekân', ['gastronomi', 'yeni-mekan-kesfi'], G.sef, 'Supper club: mekân da menü de sürpriz. Her ay başka bir sofra.'],
  ['viski-hikayeler', 'Viski, Hikâyeler ve Sohbet', 'Social & Culture', 20, 'Şubat–Mart', '4 Mart', '20.00', 'Nişantaşı', 'Bir viski barı', ['viski'], G.cam, 'Cem Sakarya gibi bir uzmanla viski kültürü ve tadım.'],
  ['cikolata', 'Çikolatanın Bilmediğimiz Dünyası', 'Social & Culture', 16, 'Şubat', '18 Şubat', '19.00', 'Moda', 'Bir çikolata atölyesi', ['tatli-ve-pastacilik', 'gastronomi'], G.atolye, 'Kakao tadımı ve kendi çikolatanı üretme atölyesi.'],
  ['bagdan-sofraya', 'Bağdan Sofraya', 'Social & Culture', 25, 'Mayıs–Haziran', '5 Haziran', '10.00', 'Trakya', 'Butik bir bağ', ['sarap', 'bag-gezileri'], G.kapakParti, 'Trakya’da butik bir bağ ziyareti, tadım ve bağ evinde öğle yemeği.'],
  ['bosphorus-golden-hour', 'Bosphorus Golden Hour', 'Social & Culture', 30, 'Mayıs', '22 Mayıs', '18.30', 'Kuruçeşme', 'Şık bir tekne', ['mavi-yolculuk', 'kokteyl'], G.kapakTeras, 'Teknede gün batımı, müzik ve sohbet.'],
  ['gizli-kapilar', 'İstanbul’un Gizli Kapıları', 'Social & Culture', 18, 'Nisan', '10 Nisan', '11.00', 'Beyoğlu', 'Pasajlar ve tarihi yapılar', ['mimari', 'tarih'], G.gizliKapilar, 'Bir mimar veya sanat tarihçisiyle pasajlara ve kapısı herkese açılmayan tarihi yapılara giriyoruz.'],
  ['pazar-piknigi', 'Pazar Pikniği Ama Biraz Başka', 'Social & Culture', 35, 'Mayıs', '16 Mayıs', '12.00', 'Emirgan', 'Korunun bir köşesi', ['piknik'], G.baharPartisi, 'Özenle kurulmuş piknik, akustik müzik ve tanışma oyunları.'],
  ['yazarla-ayni-masada', 'Bir Yazarla Aynı Masada', 'Social & Culture', 25, 'Mart', '11 Mart', '19.30', 'Cihangir', 'Bir kitapçı kafe', ['kitap', 'yazi-yazmak'], G.kapakSohbet, 'Bir yazarla samimi edebiyat sohbeti.'],
  ['bir-kadeh-felsefe', 'Bir Kadeh Felsefe', 'Social & Culture', 20, 'Her ay', '24 Şubat', '20.00', 'Kadıköy', 'Bir bar', ['felsefe'], G.konser, 'Akademisyen moderatörlüğünde, bir kadeh eşliğinde felsefi sohbet. Her ay yeni bir soru.'],
  ['film-bitti-sohbet-basladi', 'Film Bitti, Sohbet Başladı', 'Social & Culture', 40, 'Şubat–Mart', '27 Şubat', '19.00', 'Beyoğlu', 'Bir butik sinema salonu', ['sinema', 'belgesel'], G.sinema, 'Özel gösterim, ardından yönetmen veya bir eleştirmenle sohbet.'],
  ['private-theatre', 'ExCom Private Theatre', 'Social & Culture', 150, 'Mart', '27 Mart', '20.30', 'Harbiye', 'Bir tiyatro salonu', ['tiyatro'], G.tiyatro, 'Üyelere özel tiyatro gösterimi; mümkünse oyuncularla sohbet ve kulis ziyareti.'],

  // Business & Networking
  ['breakfast-club', 'The Breakfast Club', 'Business & Networking', 20, 'Aylık', '9 Şubat', '08.00', 'Bebek', 'Boğaz’a bakan bir restoran', ['networking', 'kariyer-gelisimi'], G.kahvalti, 'Farklı sektörlerden profesyonellerle, her ay bir konuğun olduğu kahvaltı.'],
  ['after-six', 'After Six', 'Business & Networking', 60, 'Aylık', '17 Mart', '18.30', 'Levent', 'Bir teras bar', ['networking'], G.afterSix, 'İş çıkışı profesyonel tanışma ve sohbet.'],
  ['dinner-with-a-ceo', 'Dinner with a CEO', 'Business & Networking', 15, 'İki ayda bir', '14 Nisan', '20.00', 'Arnavutköy', 'Özel bir yemek salonu', ['liderlik', 'kariyer-gelisimi'], G.ceoYemegi, 'Süreyya Ciliv, Hanzade Doğan veya Nevzat Aydın gibi bir liderle aynı sofrada sohbet.'],
  ['founders-funders', 'Founders & Funders', 'Business & Networking', 40, 'Üç ayda bir', '13 Mayıs', '18.30', 'Maslak', 'Bir girişim merkezi', ['girisimcilik', 'yatirim-ve-borsa'], G.girisimSunumu, 'Beş girişim, kısa sunumlar ve yatırımcılarla tanışma.'],
  ['business-blind-date', 'Business Blind Date', 'Business & Networking', 40, 'Aylık', '9 Haziran', '19.00', 'Şişli', 'Bir otel lobisi', ['networking', 'mentorluk'], G.hizliTanisma, 'Uzmanlık ve hedeflere göre eşleşen beş profesyonelle kısa görüşmeler.'],
  ['behind-the-business', 'Behind the Business', 'Business & Networking', 25, 'İki ayda bir', '8 Temmuz', '14.00', 'Gebze', 'Bir üretim tesisi', ['dijital-donusum', 'teknoloji-urunleri'], G.fabrika, 'İnovasyon merkezi, operasyon merkezi veya fabrika ziyareti.'],
  ['the-boardroom', 'The Boardroom', 'Business & Networking', 10, 'Aylık', '23 Şubat', '19.00', 'Levent', 'Bir toplantı salonu', ['liderlik', 'urun-yonetimi'], G.isPanorama, 'Bir üyenin gerçek iş problemini 8–10 kişi birlikte çözüyor.'],
  ['basarisizlik-hikayeleri', 'Başarısızlık Hikâyeleri', 'Business & Networking', 50, 'İki ayda bir', '31 Mart', '19.00', 'Kadıköy', 'Bir sahne', ['girisimcilik', 'kariyer-gelisimi'], G.girisimSunumu, 'İş dünyasının hataları ve öğrenilen dersler; konuşmacılar dürüstçe anlatıyor.'],
  ['women-at-the-table', 'Women at the Table', 'Business & Networking', 25, 'İki ayda bir', '8 Mart', '19.30', 'Nişantaşı', 'Bir restoran', ['liderlik', 'mentorluk'], G.ceoYemegi, 'Kadın liderler ve girişimcilerle kariyer ve dayanışma sohbeti.'],
  ['ai-playground', 'AI Playground', 'Business & Networking', 20, 'Aylık', '16 Şubat', '19.00', 'Maslak', 'Bir ortak çalışma alanı', ['yapay-zeka', 'yazilim'], G.fabrika, 'Kendi yapay zekâ ajanını, uygulamanı veya otomasyonunu bir akşamda oluştur.'],
  ['coffee-with-a-stranger', 'Coffee with a Stranger', 'Business & Networking', 2, 'Haftalık', 'Perşembe', '08.30', 'Sana yakın', 'Bir kahveci', ['kahve', 'networking'], G.hizliTanisma, 'Profesyonel ilgi alanlarına göre eşleşen iki üye kahvede buluşur. Her hafta yeni bir eşleşme.'],
  ['golf-business', 'Golf & Business', 'Business & Networking', 20, 'Nisan–Ekim', '24 Nisan', '10.00', 'Kemerburgaz', 'Bir golf kulübü', ['golf', 'networking'], G.bogazPanorama, 'Başlangıç golf eğitimi ve sahada profesyonel sosyalleşme.'],

  // Discovery
  ['kendi-parfumunu-yarat', 'Kendi Parfümünü Yarat', 'Discovery', 14, 'Şubat–Mart', '21 Şubat', '14.00', 'Nişantaşı', 'Bir parfüm atölyesi', ['el-isleri', 'kendin-yap-diy'], G.cam, 'Bir parfümörle kişisel kokunu tasarla, şişesini al götür.'],
  ['kintsugi', 'Kintsugi', 'Discovery', 12, 'Mart', '13 Mart', '14.00', 'Kadıköy', 'Bir seramik atölyesi', ['seramik', 'el-isleri'], G.kapakSeramik, 'Kırığı altınla onaran Japon seramik sanatı ve arkasındaki felsefe.'],
  ['zamanin-mekanigi', 'Zamanın Mekaniği', 'Discovery', 10, 'Mart–Nisan', '3 Nisan', '13.00', 'Eminönü', 'Bir saat ustasının atölyesi', ['koleksiyon', 'restorasyon'], G.atolye, 'Saat ustasıyla mekanik saatlerin içini açıp keşfediyoruz.'],
  ['36-kare-istanbul', '36 Kare İstanbul', 'Discovery', 15, 'Nisan', '18 Nisan', '10.00', 'Balat', 'Sokaklar', ['fotograf'], G.gizliKapilar, 'Analog makineyle fotoğraf gezisi; sonunda küçük bir ExCom sergisi.'],
  ['tasarimcinin-atolyesinde', 'Tasarımcının Atölyesinde', 'Discovery', 12, 'Mart', '20 Mart', '13.00', 'Karaköy', 'Bir takı tasarımcısının atölyesi', ['el-isleri', 'tasarim-ve-ux'], G.atolye, 'Kendi gümüş takını üret.'],
  ['bir-gunlugune-yelkenci', 'Bir Günlüğüne Yelkenci', 'Discovery', 12, 'Mayıs–Haziran', '10 Temmuz', '10.00', 'Kalamış', 'Marina', ['yelken'], G.yelken, 'Eğitmenlerle aktif yelken: dümene sen geçiyorsun.'],
  ['yildizlarin-altinda', 'Yıldızların Altında', 'Discovery', 20, 'İlkbahar–Yaz', '29 Mayıs', '21.30', 'Şile', 'Işık kirliliği az bir tepe', ['uzay-ve-astronomi', 'yildiz-gozlemi'], G.yildiz, 'Astronom eşliğinde teleskopla gözlem.'],
  ['bir-gunlugune-pilot', 'Bir Günlüğüne Pilot', 'Discovery', 10, 'Yıl boyu', '6 Mart', '11.00', 'Yeşilköy', 'Bir uçuş simülatörü merkezi', ['teknoloji-urunleri', 'seyahat'], G.pilot, 'Profesyonel bir pilot eşliğinde uçuş simülatöründe kalkış ve iniş.'],
  ['arkeologla-gecmise', 'Bir Arkeologla Geçmişe Yolculuk', 'Discovery', 20, 'İlkbahar', '25 Nisan', '10.30', 'Sultanahmet', 'Tarihi yarımada', ['arkeoloji', 'tarih'], G.isPanorama, 'İstanbul’un katmanlarını bir arkeologla yürüyerek keşfediyoruz.'],
  ['bir-gunlugune-muzisyen', 'Bir Günlüğüne Müzisyen', 'Discovery', 12, 'Yıl boyu', '14 Mart', '13.00', 'Kadıköy', 'Profesyonel bir kayıt stüdyosu', ['enstruman-calmak', 'konser'], G.kapakKonser, 'Stüdyoda birlikte bir şarkı kaydediyoruz; müzik bilgisi gerekmez.'],
  ['atesle-tasarim', 'Ateşle Tasarım', 'Discovery', 10, 'Yıl boyu', '28 Mart', '14.00', 'Beykoz', 'Bir cam atölyesi', ['el-isleri'], G.cam, 'Cam üfleme ustasıyla kendi objeni üret.'],
  ['koleksiyoner-olmak', 'Nasıl Koleksiyoner Olunur?', 'Discovery', 20, 'Yıl boyu', '9 Nisan', '19.00', 'Nişantaşı', 'Bir koleksiyonerin evi', ['koleksiyon', 'modern-sanat'], G.kapakSergi, 'Bir koleksiyonerle eser seçimi ve koleksiyon oluşturma üzerine sohbet.'],

  // Signature Events
  ['bahar-partisi', 'Bahar Partisi', 'Signature Events', 500, 'Mayıs', '29 Mayıs', '17.00', 'Boğaz', 'Açık hava festival alanı', ['festival', 'dans-geceleri'], G.baharPartisi, 'Açık hava festivali: canlı müzik, DJ, gastronomi ve gün batımı. Tüm topluluk bir arada.'],
  ['kis-partisi', 'Kış Partisi', 'Signature Events', 500, 'Aralık', '11 Aralık', '21.00', 'Beyoğlu', 'Karakterli bir kapalı mekân', ['dans-geceleri', 'gece-hayati'], G.kisPartisi, 'Sürpriz sanatçı, müzik, dans ve yılın en enerjik buluşması.'],
];

export const KATALOG_PLANLARI: Plan[] = SATIRLAR.map(
  ([id, baslik, kategori, kontenjan, donem, gun, saat, semt, mekan, ilgiler, gorsel, aciklama], i) => ({
    id: `kat-${id}`,
    baslik,
    tur: kategori === 'Signature Events' ? 'Büyük etkinlik' : 'Deneyim',
    kategori,
    donem,
    gun,
    saat,
    semt,
    mekan,
    kontenjan,
    katilan: ornekKatilan(i, Math.min(kontenjan - 1, 2 + (i % 4))),
    ilgiler,
    gorsel,
    aciklama,
  })
);
