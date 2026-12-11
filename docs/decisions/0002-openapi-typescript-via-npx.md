# ADR 0002: openapi-typescript'i npx ile ve kendi TypeScript 5'iyle çalıştırmak

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-11

## Bağlam
API tipleri backend'in OpenAPI belgesinden üretilir, elle yazılmaz. Vite şablonu TypeScript 7 kurdu. `openapi-typescript` 7.13 ise `typescript@^5` peer bağımlılığı ister ve TypeScript 7'nin JavaScript derleyici API'siyle çalışmaz. `npm install` bağımlılık çakışmasıyla başarısız oldu.

## Seçenekler
| Seçenek | Artıları | Eksileri |
|---|---|---|
| `npx -p typescript@5.9 -p openapi-typescript@7.13.0` ile çalıştırmak | Proje bağımlılığını bozmaz, çalıştığı doğrulandı | Çalıştırmada ağ gerekir, sürümler `package.json` scripts içinde sabit |
| Projeyi TypeScript 5'e indirmek | Çakışma kalkar | Güncel araçtan geri adım |
| `--legacy-peer-deps` / `overrides` | Hızlı | Kırık bağımlılık çözümü, sessiz hata riski |
| Üretici olarak başka araç (orval, hey-api) | Ayrı bakım | Yeni araç öğrenme maliyeti, aynı sorun orada da olabilir |

## Karar
`npm run gen:api` komutu üreticiyi `npx` ile kendi TypeScript 5'iyle çalıştırır. Proje bağımlılığı değildir. Üretilen `src/api/schema.d.ts` commit'lenir.

## Sonuçlar
- `openapi-typescript` TypeScript 7'yi destekleyince `devDependency` olarak eklenir ve bu ADR kapatılır.
