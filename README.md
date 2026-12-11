# netflix-clone-frontend

Netflix klonunun web istemcisi. React + TypeScript + Vite, Tailwind CSS, TanStack Query, React Router, hls.js.

## Çalıştırma
```bash
npm install
npm run dev        # http://localhost:5173  (/api istekleri :8080'deki backend'e yönlenir)
```

## Komutlar
| Komut | Açıklama |
|---|---|
| `npm test` | Vitest + React Testing Library (tek sefer) |
| `npm run test:watch` | Testleri izleme modunda çalıştırır (TDD döngüsü) |
| `npm run build` | Tip kontrolü + production build |
| `npm run lint` | oxlint |
| `npm run gen:api` | Backend'in OpenAPI belgesinden `src/api/schema.d.ts` üretir (backend çalışıyor olmalı) |

## Yapı
```
src/
├── features/   # auth, profiles, browse, player, watch-party
├── components/ # paylaşılan arayüz bileşenleri
├── api/        # OpenAPI'den üretilen tipler ve istemci
└── test/       # MSW handler'ları, test kurulumu
e2e/            # Playwright (v1 adım 10)
docs/           # mimari ve ADR'ler
```

## Notlar
- Testlerde her HTTP isteği bir MSW handler'ına düşmek zorundadır; handler'ı olmayan istek testi kırar (`onUnhandledFrame: 'error'`).
- Proje TypeScript 7 kullanıyor. `openapi-typescript` henüz yalnızca TypeScript 5 ile çalıştığı için `gen:api`, onu kendi TS 5'iyle `npx` üzerinden çalıştırır; projenin bağımlılıklarına eklenmez.
