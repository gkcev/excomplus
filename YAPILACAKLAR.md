# Yapilacaklar

## Prototip (ornek veriyle, 25 Kasim 2026)
Calisan akis: karsilama -> davet kodu (deneme: EX4K7P) -> profil doldurma
(3 ekran, zorunlu) -> kisiye ozel ana sayfa. Sekmeler: Ana Sayfa, Kesfet,
Etkinlikler, Mesajlar, Profil. Ayrica kisi, plan, kulup, sohbet ve
"ExCom AI" (sahte) ekranlari. Veriler: src/data/ornek.ts, eslestirme
kurallari: src/data/eslestirme.ts (strateji sunumu sayfa 8).

- [ ] Gokce prototipi gezip yorum versin (ekran ekran)
- [ ] Ilgi alani listesi (Yusuf cikaracak) -> ornek.ts'ye islenecek
- [x] Kulup oner sureci: oneri -> 5 kisi "Ben de varim" -> ekip kontrolu -> kulup acilir (prototipte)
- [x] Sifir uyeyle baslangic: kulup uyeleri ilgiden hesaplanir, esik 10 (once 5), ilgi secen bekleme listesine girer, ana sayfada "x kisi kaldi, davet et" karti
- [x] Ilk kulupler ve esik sayisi: 16 acilis kulubu, esik 10 (Gokce, 28 Kasim 2026)
- [x] Fotograf: profilde zorunlu (1. adim), profilden degistirilebilir. Gercek yukleme (Supabase storage) veritabaniyla gelecek
- [ ] Bildirimler ekrani (zil simdilik bos)
- [ ] Plus'a ozel yeni ozellikler: liste bekleniyor

## Kulup katalogu (28 Kasim 2026)
66 kulup fikri: src/data/kulup-katalogu.ts. Acilista yalnizca 16'si gorunur
(`acilista: true`), kulup 10 kisi olunca aktif olur. Kalan 50 kulup
veride hazir; acmak icin `acilista: true` yapmak yeterli.
- [ ] Kulup basina gonullu lider (ev sahibi) bulma sureci
- [ ] Board Games icin fotograf (simdilik emoji)

## Etkinlik katalogu (28 Kasim 2026)
2027 Experience Collection'daki 43 etkinlik: src/data/katalog-etkinlikleri.ts.
Tarih, kontenjan ve konuklar oneri; teyit edilmedi. Gorseller brosurden kesildi.
- [x] "Katil" yerine "Ilgileniyorum" (katalog etkinliklerinde talep olcumu)

## Gercek uygulamaya gecis
- [ ] Yeni Supabase projesi ac (ExCom'unkinden AYRI)
- [ ] Davet kodlari tablosu: kod, davet eden, kullanildi mi, hak sayisi
- [ ] ExCom'dan kopyala: giris (e-posta kodu / Apple / Google), profil,
      mesajlasma, etkinlikler -> Plus veritabanina uyarlanarak
- [ ] KVKK metni (yeni alanlar: ilgi, mezuniyet yili, davet eden)
- [ ] Marka: ad, simge, renkler (simdilik ExCom logosu + PLUS rozeti)
- [ ] EAS projesi ve magaza kayitlari (paket kimligi: app.excomplus)
- [x] Kulup bulusmalari: ev sahibi koyar, Etkinlikler'de 'Kulup bulusmasi' + Kuluplerim filtresi, sohbete duser (prototipte)
- [ ] Ekip paneli: uygunsuz kulup bulusmasini kaldirma
- [x] Profil (ExCom'dan uyarlandi): tanitim karti + doluluk, 'Profili gor', ayrintili kisi profili (bilgi karti, uzmanlik, muzik, ortaklar, engelle/sikayet), Profili duzenle
- [x] Profil fotograf galerisi (en fazla 6, tam ekran) ve Spotify profil sarkisi (baglanti yapistirilir). Gercek yukleme veritabaniyla
- [x] Profili duzenle ExCom'dan aynen: 6 acilir kart, 173 ilgi (7 kategori, populer + arama + oner), 34 muzik tarzi, uzmanlik listesi (en fazla 6), 211 universite, ulke/sehir + semt, dogum gunu (gun/ay), onceki sirketler
- [x] Ortak noktalar (niyet sorusu yerine): kayitta "Ortak noktalarini ekle" (Hobilerin zorunlu; Okulun, Isin, Muzigin istege bagli); eslestirme okul / sirket / uzmanlik / hobi / sanatci / semt; "Ortak noktalariniz" karti ve profil sayaci
- [ ] Kulup turleri: okul, is, muzik kulupleri ("Bogazicililer", "Eski Garantililer", "Duman sevenler")
- [x] Giris (prototip): "Zaten uyeyim" (Google / Apple / e-posta kodu) yalnizca mevcut uyeler; yeni hesap yalnizca davet kodundan sonra "Hesabini olustur" ile. Gercek Google/Apple girisi Supabase ile gelecek
- [x] Davet hakki yalnizca Elci rozetiyle (3 ay, 2 etkinlik, 1 kulup, 3 baglanti); profilde ilerleme
- [ ] Elci esiklerini ekip onaylamali; rozet basina kac davet, yenilenir mi?
