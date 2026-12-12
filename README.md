# Examen-Sem3

Site cu quiz-urile pentru examenele din semestrul 3. `index.html` e pagina principală, cu câte un card pentru fiecare quiz. Lista de quiz-uri e în `QUIZZES` din `index.html`; `key` trebuie să fie același cu `KEY` din fișierul quiz-ului, altfel cardul nu arată progresul.

| Fișier | Materie | Întrebări |
|---|---|---|
| quiz-anatomie-completa.html | Anatomie | 1424 |
| quiz-nursing.html | Nursing | 333 |
| quiz-psihologie-examen.html | Psihologie medicală | 300 |
| quiz-igiena.html | Igienă | 696 |
| quiz-fiziologie-examen.html | Fiziologie | 517 |
| quiz-biostatistica-examen.html | Biostatistică | 477 |

## Istoric modificări

### 2026-12-10 · Psihologie medicală înlocuită
- `quiz-psihologie-examen.html` a fost înlocuit cu quiz-ul nou din „Colecția teste Psihologie medicală 2026–2027” (300 de grile CS/CM, răspunsurile exact ca în document, explicație la fiecare, 11 teme).
- În `index.html`, cardul de psihologie: `key` schimbat din `psihologie-examen-2024-v1` în `psihologie-medicala-v1` (KEY-ul quiz-ului nou), subtitlul schimbat în „Examen · sesiunea 2026–2027”.
- Progresul din vechiul quiz de psihologie nu se mai vede pe card (alt KEY, alte întrebări).
- Grile de verificat în curs: nr. 56 (varianta a se contrazice cu nr. 47) și nr. 123 (boala-profesiune la Herzlich).
- În `quiz-psihologie-examen.html` s-a adăugat sus, pe ecranul principal al quiz-ului, butonul „Pagina principală”, care duce înapoi la `index.html`.

### 2026-12-12 · Biostatistică adăugată
- Fișier nou `quiz-biostatistica-examen.html`: 477 de grile din documentul „Biostatistica examen” (aceleași întrebări ca quizurile GoConqr „Biostatistica examen 1–477”), cu răspunsurile marcate în document (bold sau [x]). 24 de întrebări cu imagini (incluse ca WebP).
- Aceeași interfață ca celelalte quiz-uri (moduri de studiu, 10 categorii, grupe de 30, mod test cu cronometru, revizuire inteligentă, statistici, backup). `KEY` = `biostatistica-examen-v1`.
- Fundalul și culorile neutre sunt aceleași ca la celelalte quiz-uri; accentul e indigo (`#3b4cc0`), aceeași culoare ca pe card. Ilustrația de pe prima pagină: distribuția normală animată.
- Sus pe ecranul principal al quiz-ului: butonul „Pagina principală” spre `index.html`.
- În `index.html`: card nou în `QUIZZES` (culoare `#3b4cc0`, iconiță nouă `chart`).
- Fără explicații (documentul nu le are). Corecturi: nr. 136 refăcut (variantele erau rupte în document), variante duplicate eliminate, notă la nr. 184 (imaginea boxplot e decupată). Răspunsuri de verificat: nr. 184, nr. 419 (RA = 80% → „expunere benefică”).
- 13 enunțuri din culegerea oficială (365) nu apar în aceste quiz-uri: 181–183, 212, 236–240, 242, 245–247 (numerotarea culegerii).
