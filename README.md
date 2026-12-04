# Golografiya va Furye optikasi asoslari — veb-qöllanma

O.M. Narzulloyev, F.M. Nuraliyev, I.Ş. Nabiyev, S.N. Ibodullayev, J.F. Aralov. «Golografiya va Furye optikasi asoslari». Öquv qöllanma. Muhammad al-Xorazmiy nomidagi Toşkent axborot texnologiyalari universiteti, 2026.

Sayt: https://oybeknarzulloev.github.io/GO/

## Nima bor

- 21 bob, kiriş, söz boşi, şartli belgilar, umumiy xulosa, adabiyotlar, javoblar (A ilova) va atamalar luğati (B ilova).
- 1700 ga yaqin formula serverda KaTeX bilan oldindan çizilgan, 102 rasm, 20 jadval; formula, rasm, jadval, bölim va adabiyotlarga havolalar.
- Har bir bobda interaktiv simulyatsiya (`assets/js/sims/`).
- Har bir bob oxirida baholanadigan topşiriqlar: test va har bir talabaga alohida sonli masalalar (`assets/tasks/`).
- Talaba ID si (GFO-XXXX-X), natijalar jadvali (Google Sheets, `backend/Code.gs`), öqituvçi paneli.
- Talaba va öqituvçi uçun qöllanmalar, sayt va boblarning QR kodlari (`qr.html`).

## Sozlaş

`config.js` faylida `backendUrl` (Google Apps Script veb-ilovasi manzili), `maxAttempts`, `testSize`, `classCode`. Batafsil: `oqituvchi-qollanma.html`.

## Savollarni tahrirlaş

`tools/tasks_data.py` ni tahrirlang va `python tools/build_tasks.py` ni işga tuşiring: `assets/tasks/*.json` yangilanadi.
