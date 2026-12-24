# Değişiklik günlüğü

Biçim: [Keep a Changelog](https://keepachangelog.com/), sürümler: [SemVer](https://semver.org/).

## [Yayınlanmadı]

### Eklendi
- i18n altyapısı: Türkçe, İngilizce, Fransızca; tarayıcı dili algılama ve seçimin hatırlanması (ADR 0003). Header, menüler, arama ve altlık metinleri üç dilde; banner, sıralar ve kart metinleri de üç dilde. Katalog içeriği seçili dilde istenir.
- Proje iskeleti: React 19, TypeScript 7, Vite 8, Tailwind CSS 4, TanStack Query, React Router, hls.js.
- Test altyapısı: Vitest, React Testing Library, MSW.
- OpenAPI'den tip üretimi için `gen:api` komutu.
- Ana sayfa: tarama header'ı, API'den gelen öne çıkan içerik banner'ı ve CC BY telif atfı.
- Yatay kayan içerik sıraları; Top 10, izlemeye devam et ve bölüm kartları.
- Sayfa altlığı.
