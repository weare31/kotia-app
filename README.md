# Kotia — Kütahya Sosyal Keşif ve Buluşma Uygulaması

**Kotia**, Kütahya’daki kahve buluşmalarını, çini atölyelerini, kültürel rotaları ve aktif topluluk kulüplerini tek bir premium mobil deneyimde buluşturan **Expo (React Native + Expo Router)** uygulamasıdır.

## Özellikler

- **17 Tam Ekran Akışı:** Keşfet, Buluşmalar, Kulüpler, Profil, Yeni Buluşma Oluştur, Şehir & Semt Seçimi, Buluşma/Mekan/Kulüp/Kullanıcı Detayları, Canlı Sohbet, Türkçe Arama, Ödül Puanları & Kuponlar, İnteraktif Kütahya Haritası, Müsait Arkadaşlar, Takvim ve Ayarlar.
- **Canlı İstemci Durumu:** Buluşmaya katılma (`+25 puan`), yeni buluşma oluşturma (`+30 puan`), kulüp üyeliği (`+20 puan`), 100 puanla yerel mekan kuponu (`KOTIA-...`) açma, mekan kaydetme ve anlık sohbet.
- **Çift Platform Harita:** iOS/Android’de gerçek `react-native-maps`, Web’de stilize interaktif Kütahya SVG haritası.

## Kurulum ve Çalıştırma

```bash
npm install

# Telefonunda Expo Go ile açmak için:
npx expo start

# Web tarayıcı önizlemesi için:
npx expo start --web

# Birim testleri ve tip kontrolü:
npm test
npx tsc --noEmit
```
