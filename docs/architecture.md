# Web istemcisi mimarisi (v1)

- **Sunucu durumu:** TanStack Query. Bileşenler veriyi doğrudan `fetch` ile değil, `features/*/api` altındaki sorgu kancalarıyla (hook) alır.
- **API sözleşmesi:** Tipler backend'in OpenAPI belgesinden üretilir (`npm run gen:api`); elle tip yazılmaz.
- **Yönlendirme:** React Router.
- **Video:** hls.js ile HLS master playlist oynatılır.
- **Stil:** Tailwind CSS v4.
- **İçerik dili:** katalog istekleri seçili dili `Accept-Language` ile gönderir; dil sorgu anahtarının parçasıdır.
- **Çeviri:** i18next; `src/i18n/` altında kurulum ve `locales/{tr,en,fr}.json` ([ADR 0003](decisions/0003-i18next.md)).
- **Testler:** Vitest + React Testing Library; API taklidi MSW ile; uçtan uca testler Playwright ile (v1 adım 10).
- **Geliştirme ortamı:** Vite dev server `/api` isteklerini `http://localhost:8080`'e yönlendirir; CORS ayarına gerek kalmaz.

Özellik klasörleri (`features/auth`, `features/profiles`, ...) ilgili adım geliştirildikçe eklenir.

## Yapı ve kurallar
- `src/App.tsx`: sayfa iskeleti: `Header`, içerik `main`, `Footer`
- `src/components/`: sayfalar arası ortak bileşenler: `Header` ve menüleri, `Footer`
- `src/features/<özellik>/`: özelliğe ait bileşen, sorgu kancası ve testler birlikte. Şu an yalnızca `browse`
- `src/api/schema.d.ts`: üretilmiş API tipleri, elle düzenlenmez
- `src/test/`: MSW sunucusu, varsayılan handler'lar, test kurulumu
- Erişilebilirlik: sayfada tek `h1`, başlık sırası bozulmaz, etkileşimli öğeler rol ve ada göre test edilir

## Ana sayfa (`features/browse`)
| Parça | Görev | Veri |
|---|---|---|
| `FeaturedBanner` | Öne çıkan film veya dizi | `GET /api/v1/catalog/featured` |
| `ContentRows` | Yatay kayan sıralar, ok yalnızca o yöne kayılabiliyorsa görünür | `GET /api/v1/catalog/rows` |
| `ContentCard`, `TopTenCard`, `ContinueWatchingCard`, `EpisodeCard` | Sıranın `layout` değerine göre seçilen kart | |
| `CardArtwork`, `cardSize` | Kartların ortak görseli, rozetleri ve genişliği | |

Görseli olmayan içerik renkli bir yer tutucuyla gösterilir.

## Yapılacaklar
- [ ] **Mobil görünüm** (acil değil, koddaki `TODO mobile` notları):
  - Banner: başlık, iç boşluk ve düğmeler küçülmüyor, dar ekranda kesiliyor; telif atfı düğmelerin üstüne biniyor.
  - Top 10 kartı: dar afişte başlık ve rozetler kesiliyor.
  - Sıra okları yalnızca fare üzerine gelince görünüyor, dokunmatik ekranda görünmez.
- [ ] Ok düğmesi sıranın ucunda kaybolunca klavye odağı da kayboluyor.
- [ ] Sıralar tek istekte geliyor; cursor sayfalama ve sonsuz kaydırma eklenecek.

Kararlar: [0001 web yığını](decisions/0001-web-stack.md), [0002 openapi-typescript](decisions/0002-openapi-typescript-via-npx.md).
