# Web istemcisi mimarisi (v1)

- **Sunucu durumu:** TanStack Query. Bileşenler veriyi doğrudan `fetch` ile değil, `features/*/api` altındaki sorgu kancalarıyla (hook) alır.
- **API sözleşmesi:** Tipler backend'in OpenAPI belgesinden üretilir (`npm run gen:api`); elle tip yazılmaz.
- **Yönlendirme:** React Router.
- **Video:** hls.js ile HLS master playlist oynatılır.
- **Stil:** Tailwind CSS v4.
- **Testler:** Vitest + React Testing Library; API taklidi MSW ile; uçtan uca testler Playwright ile (v1 adım 10).
- **Geliştirme ortamı:** Vite dev server `/api` isteklerini `http://localhost:8080`'e yönlendirir; CORS ayarına gerek kalmaz.

Özellik klasörleri (`features/auth`, `features/profiles`, ...) ilgili adım geliştirildikçe eklenir.

## Yapı ve kurallar
- `src/App.tsx`: sayfa iskeleti (üst başlık `h1`, içerik `main`)
- `src/features/<özellik>/`: özelliğe ait bileşen, sorgu kancası ve testler birlikte. Şu an: `browse/HeroBanner`
- `src/api/schema.d.ts`: üretilmiş API tipleri, elle düzenlenmez
- `src/test/`: MSW sunucusu, varsayılan handler'lar, test kurulumu
- Erişilebilirlik: sayfada tek `h1`, başlık sırası bozulmaz, etkileşimli öğeler rol ve ada göre test edilir
- Öne çıkan içerik şimdilik sabit; catalog API'si (backend adım 5) gelince API'den okunur

Kararlar: [0001 web yığını](decisions/0001-web-stack.md), [0002 openapi-typescript](decisions/0002-openapi-typescript-via-npx.md).
