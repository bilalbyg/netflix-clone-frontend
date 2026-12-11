# Web istemcisi mimarisi (v1)

- **Sunucu durumu:** TanStack Query. Bileşenler veriyi doğrudan `fetch` ile değil, `features/*/api` altındaki sorgu kancalarıyla (hook) alır.
- **API sözleşmesi:** Tipler backend'in OpenAPI belgesinden üretilir (`npm run gen:api`); elle tip yazılmaz.
- **Yönlendirme:** React Router.
- **Video:** hls.js ile HLS master playlist oynatılır.
- **Stil:** Tailwind CSS v4.
- **Testler:** Vitest + React Testing Library; API taklidi MSW ile; uçtan uca testler Playwright ile (v1 adım 10).
- **Geliştirme ortamı:** Vite dev server `/api` isteklerini `http://localhost:8080`'e yönlendirir; CORS ayarına gerek kalmaz.

Özellik klasörleri (`features/auth`, `features/profiles`, ...) ilgili adım geliştirildikçe eklenir.
