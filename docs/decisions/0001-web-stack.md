# ADR 0001: Web yığını: React, Vite, Tailwind, TanStack Query, MSW

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-11

## Bağlam
Web istemcisi ve ileride mobil istemci aynı backend'i kullanır. Asıl öğrenme konusu backend mimarisi olduğu için istemci tarafında bilgi paylaşımı ve az sürtünme önemli.

## Kararlar

| Konu | Seçim | Alternatifler | Neden |
|---|---|---|---|
| UI | React 19 + TypeScript (strict) | Vue, Angular | Mobilde React Native ile aynı kavramlar |
| Derleme | Vite | Next.js, CRA | Sunucu tarafı render gerekmiyor; hızlı geri bildirim döngüsü TDD'ye uygun |
| Stil | Tailwind CSS 4 | CSS modülleri, styled-components | Mobilde NativeWind ile aynı sınıf isimleri |
| Sunucu durumu | TanStack Query | Redux, SWR | Önbellek, yeniden deneme ve yüklenme durumları hazır; v3'te Apollo'ya geçişte yalnızca veri katmanı değişir |
| Yönlendirme | React Router | TanStack Router | Yaygın ve yeterli |
| Birim ve bileşen testi | Vitest + React Testing Library | Jest | Vite ile aynı yapılandırma, Jest uyumlu API |
| API taklidi | MSW | Elle `fetch` mock'u | Ağ seviyesinde taklit; bileşen kodu gerçek istemciyle aynı çalışır. Handler'sız istek testi kırar |
| Video | hls.js | Video.js, Shaka | Hafif, HLS için yeterli |
| Lint | oxlint (Vite şablonuyla geldi) | ESLint | Şablon varsayılanı, hızlı |

## Sonuçlar
- Bileşenler veriyi doğrudan `fetch` ile değil, `features/*` altındaki sorgu kancalarıyla alır.
- Tailwind sınıfları mobil ile paylaşılabilir, ama bileşen kodu paylaşılmaz.
- Vite şablonu TypeScript 7 ile geldi; bkz. [ADR 0002](0002-openapi-typescript-via-npx.md).
