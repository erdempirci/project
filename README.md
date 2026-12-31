<div align="center">

# Project Factory

**Independent product lab: a catalogue of working products, live demos and prototypes** · Bağımsız ürün laboratuvarı: çalışan ürünlerin, canlı demoların ve prototiplerin kataloğu

[Live / Canlı](https://factory.trendflowapp.com) · [English](#english) · [Türkçe](#türkçe)

</div>

---

## English

### About
Project Factory is the showcase site for the products built in this lab. Each product came from a real problem and can either be tried now or is on the way. The motto: "Not a pitch. A working product."

### What's on the site
- **Conveyor belt:** screenshots of selected products (`BANT` in `script.js`).
- **Production line:** current projects and their stage. Change `asama` in the `HAT` list in `script.js` to move one.
- **Product library** grouped by area: marine engineering, trading, career, business tools, growth, daily life, education, productivity.
- Product preview images in `previews/` and downloadable files in `downloads/`.

### Tech stack
Static site: `index.html`, `style.css`, `script.js`, deployed on Vercel (`vercel.json` with clean URLs). No build step. The Archivo font (SIL OFL 1.1) is served from `fonts/`.

### Run locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

---

## Türkçe

### Hakkında
Project Factory, bu laboratuvarda yapılan ürünlerin vitrin sitesidir. Her ürün gerçek bir problemden doğdu; her biri ya hemen denenebilir ya da yolda. Sloganı: "Sunum değil, çalışan ürün."

### Sitede neler var
- **Üretim bandı:** seçili ürünlerin ekran görüntüleri (`script.js` içinde `BANT`).
- **Üretim hattı:** üzerinde çalışılan projeler ve aşamaları. Aşama değişince `script.js` içindeki `HAT` listesinde `asama` değeri değiştirilir.
- **Ürün kütüphanesi**, alanlara göre: gemi mühendisliği, trading, kariyer, iş araçları, büyüme, günlük yaşam, eğitim, verimlilik.
- Ürün önizleme görselleri `previews/`, indirilebilir dosyalar `downloads/` klasöründe.

### Teknoloji
Statik site: `index.html`, `style.css`, `script.js`; Vercel'de yayında (`vercel.json`, temiz URL'ler). Derleme adımı yok. Archivo yazı tipi (SIL OFL 1.1) `fonts/` klasöründen sunulur.

### Yerelde çalıştırma
```bash
python3 -m http.server 8000   # ardından http://localhost:8000
```
