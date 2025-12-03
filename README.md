# Movie App

Redux Toolkit, RTK Query ve json-server kullanılarak geliştirilmiş basit bir film yönetim uygulaması.

## Özellikler

- Film listeleme
- Film ekleme
- Film güncelleme
- Film silme
- Redux Toolkit ile global state yönetimi
- RTK Query ile API istekleri ve cache yönetimi
- json-server ile sahte (mock) REST API
- Expo Router ile sayfa yönlendirme
- NativeWind ile basit arayüz stilleri

## Kullanılan Teknolojiler

- React Native (Expo)
- TypeScript
- Redux Toolkit & RTK Query
- json-server
- Expo Router
- NativeWind

## Kurulum

Projeyi klonladıktan sonra bağımlılıkları yükleyin:

pnpm install


## Çalıştırma

Uygulamayı ve json-server'ı birlikte başlatmak için:

pnpm start


Ardından terminalde:
- `w` tuşuna basarak web üzerinde test edebilir
- veya QR kodu Expo Go ile okutarak mobilde çalıştırabilirsiniz.

## API

json-server varsayılan olarak şu endpoint üzerinden çalışır:

- `http://localhost:5174/movies`

Bu endpoint üzerinden tüm CRUD işlemleri gerçekleştirilir.
