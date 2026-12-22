# Examen-Sem3

Site cu quiz-urile pentru examenele din semestrul 3. `index.html` e pagina principală, cu câte un card pentru fiecare quiz. Lista de quiz-uri e în `QUIZZES` din `index.html`; `key` trebuie să fie același cu `KEY` din fișierul quiz-ului, altfel cardul nu arată progresul.

| Fișier | Materie | Întrebări |
|---|---|---|
| quiz-anatomie-completa.html | Anatomie | 1424 |
| quiz-nursing.html | Nursing | 341 |
| quiz-psihologie-examen.html | Psihologie medicală | 300 |
| quiz-igiena.html | Igienă | 285 |
| quiz-fiziologie-examen.html | Fiziologie | 361 |
| quiz-biostatistica.html | Biostatistică | 465 |

Pentru un quiz nou se folosește `sablon-quiz.html`: are tot codul și, la început, instrucțiunile pentru Claude.

## Istoric modificări

### 2026-12-23 · Alegerea culorii pentru tot site-ul
- Pe pagina principală, jos în dreapta, e un buton rotund cu o paletă. Deschide un geam cu 12 culori: verde (cea de până acum), verde deschis, azuriu, albastru, indigo, violet, roz, roșu, oranj, galben, maro și gri.
- Culoarea aleasă se aplică imediat pe pagina principală și în toate quiz-urile, și se ține minte în browser (cheia `examen-culoare`). Se schimbă fundalul, cardurile, butoanele, textul, liniile și desenele de la Igienă și Nursing. Fiecare culoare are variantă deschisă și întunecată.
- Roșu = greșit, verde = corect și galben = marcat rămân la fel în orice culoare.
- La „Verde”, cardurile materiilor își păstrează culorile lor; la celelalte primesc nuanțe apropiate de culoarea aleasă.
- Culorile sunt în fișierul nou `culori.js`, folosit de toate paginile și de `sablon-quiz.html`. Ca să adaugi sau să schimbi o culoare, se modifică doar acolo.

### 2026-12-22 · Șablon gata scris pentru quiz-uri noi
- Am adăugat `sablon-quiz.html`: un singur fișier cu tot codul quiz-ului și cu instrucțiunile pentru Claude într-un comentariu la început. Se dă lui Claude împreună cu o culegere, iar el completează doar blocul de date (textele, întrebările, imaginile).
- Capitolele, tipul CS/CM și filtrele pentru imagini se fac singure din date. Dacă deschizi un quiz făcut din șablon cu `#verifica` la finalul adresei, apare lista de probleme din date.
- Butonul „Toate quiz-urile” apare doar dacă `hub` e completat, deci același șablon merge și pentru fișiere separate.
- Am testat șablonul cu datele de la Nursing (341) și Fiziologie (361, cu imagini).
- `GHID-QUIZ.md` a fost scos, pentru că regulile lui sunt acum în șablon. Șablonul nu are card pe pagina principală.

### 2026-12-22 · Ghid pentru Claude: cum se face un quiz
- Am adăugat `GHID-QUIZ.md`: formatul datelor, ordinea surselor pentru răspunsuri, funcțiile obligatorii, regulile de aspect, publicarea și versiunea de trimis altora.
- Conține două scripturi: `construieste.py` (face un quiz nou pornind de la fiziologie) și `verifica.py` (caută greșeli în date). Le-am testat cu un quiz de probă de 40 de întrebări, care nu e în repo.
- Am corectat numărul de întrebări din tabelul de mai sus: Nursing 341, Igienă 285.

### 2026-12-22 · Toate quiz-urile: același buton de întoarcere, fără zile la rând
- Butonul din stânga sus e acum identic în toate cele 6 quiz-uri: „‹ Toate quiz-urile”, rotunjit. La Biostatistică și Psihologie era „Pagina principală”, cu alt stil.
- Am scos „X zile la rând” și de pe prima pagină a fiecărui quiz (și din versiunea de igienă pentru grup). A rămas doar în Statistici.

### 2026-12-22 · Pagina principală: fără „activ …” și fără zile la rând, plus eticheta „Finalizat”
- Am scos eticheta „activ azi / ieri / acum X zile” de pe fiecare card.
- Am scos chip-ul „X zile la rând” de sus. A rămas doar „răspunsuri azi”.
- Când la un quiz toate întrebările sunt știute, cardul arată eticheta verde „✓ Finalizat”, iar butonul se schimbă în „Repetă”.
- Am făcut coduri de progres „finalizat” pentru Biostatistică (465/465) și Psihologie (300/300). Codul se lipește în quiz, la Setări → Copie de rezervă → Încarcă. Atenție: codul înlocuiește progresul și setările din quiz-ul respectiv. Codurile nu sunt în repo, au fost trimise separat.

### 2026-12-22 · Tipul CS/CM corectat după numărul de răspunsuri
- Trei grile aveau tipul greșit și le-am corectat:
  - Nursing 29 (componentele comunicării, „cu excepția”): era CM, acum CS, pentru că are un singur răspuns, D.
  - Nursing 37 (beneficiile comunicării asertive, „cu excepția”): era CM, acum CS, pentru că are un singur răspuns, A.
  - Biostatistică 412 (distribuția din imagine): era CS, acum CM. „Normală” și „în formă de clopot” sunt sinonime și se bifează amândouă.
- Toate quiz-urile, inclusiv versiunea de igienă pentru grup, au acum o regulă automată: tipul se stabilește din numărul de răspunsuri corecte. Cu un răspuns e CS, cu mai multe e CM, așa că eroarea nu mai poate apărea.

### 2026-12-22 · Toate quiz-urile: grupe de mărime aleasă
- Butonul „Grupe de câte 30” se numește acum „Grupe de întrebări” în toate cele 6 quiz-uri: anatomie, biostatistică, fiziologie, igienă, nursing și psihologie.
- Când intri în el, sus e o listă din care alegi câte întrebări să fie într-o grupă: 10, 15, 20, 25, 30, 40, 50, 75 sau 100. Grupele se refac imediat.
- Mărimea aleasă se ține minte, separat pentru fiecare quiz. Pe pagina principală, sub buton, scrie mărimea curentă.
- La nursing, etichetele grupelor folosesc numerele din culegere. Pentru că unele întrebări au fost scoase, o grupă poate apărea ca 1–21, deși are tot 20 de întrebări.
- Aceeași schimbare e făcută și în versiunea de igienă pentru grup.

### 2026-12-22 · Nursing: actualizat după culegerea corectată finală (Teste_nursing_2026_corectat.pdf)
- Șase întrebări sunt marcate în culegere „ÎNTREBARE SCOASĂ DIN SISTEM”: 18, 130, 141, 239, 251 și 310. Le-am scos din quiz, care are acum 341 de întrebări; numerotarea rămâne cea din culegere.
- Răspunsuri schimbate după bold-ul din culegerea corectată:
  - 8 → D (CS)
  - 36 → A (CS)
  - 91 → A, B, D, E
  - 123 → A, B, D
  - 144 → A, B, D
  - 145 → A, B, C
  - 172 → D (hemoptizie)
  - 229 → A (tegumente calde, roze, umede)
  - 245 → A, B, C, E
  - 278 → A, B, C, D, E (B și E identice)
  - 279 → A, B, C, D
  - 296 → C (CS)
- 33 rămâne A, B, C, E. În PDF e bifat A, B, C, D, dar colegul care a făcut culegerea a confirmat pe grup că bifa e greșită și corect e A, B, C, E.
- Explicațiile acestor grile au fost rescrise.

### 2026-12-22 · Nursing: răspunsuri actualizate după culegerea corectată 2026
- Comparată toată culegerea corectată „Teste_nursing_2026.pdf” (347 de întrebări, răspunsurile corecte cu bold) cu quiz-ul. Întrebările și variantele sunt aceleași; diferă răspunsurile la 12 grile, care au fost actualizate după culegerea corectată:
  - 18 LEARN: A, B, D, E (fără „identifică”)
  - 36 comunicarea asertivă: B, C, D, E
  - 81 rolurile asistentului: B, C, D
  - 91 instituții farmaceutice: A, B, E
  - 123 psihologul: doar D (acum CS)
  - 159 nu se referă la cantitatea de urină: doar C, disuria (acum CS)
  - 188 asistentul și funcțiile vitale: A, C, D, E
  - 229 starea febrilă, debut, „cu excepția”: B
  - 245 alimentarea artificială: B, C, E
  - 278 tipurile de exerciții: A, B, C, D
  - 284 hiperactivitate: A, B, C, D
  - 316 nevoia de a comunica: A, B, C
- La 86, 96 și 310 diferențele erau doar de format (răspunsul e același).
- Notele vechi la aceste grile au fost scoase; explicațiile rescrise după cheia nouă.

### 2026-12-21 · Toate quiz-urile: „Revizuire inteligentă” = cele mai greșite întrebări
- „Revizuire inteligentă” deschide acum până la 30 de întrebări pe care persoana care folosește quiz-ul (progresul din browserul ei) le-a greșit de cele mai multe ori. Ordinea: numărul de greșeli (descrescător), apoi proporția greșit/total, apoi cele cu mai puține răspunsuri corecte.
- Insigna de pe pagina principală arată câte astfel de întrebări sunt (max. 30). Dacă nu există greșeli, apare un mesaj.
- Diferența față de „Greșelile mele”: acolo apar doar întrebările greșite ultima dată; aici contează de câte ori ai greșit-o în total, chiar dacă între timp ai răspuns-o corect.
- Face parte din șablonul pentru quiz-urile viitoare.

### 2026-12-21 · Toate quiz-urile: „Doar întrebări neparcurse” în Mod test
- În „Mod test” e o bifă nouă: „Doar întrebări neparcurse” (afișează și câte au rămas). Cu ea, testul alege întrebările doar dintre cele la care nu ai răspuns încă niciodată. Merge împreună cu „Verifică pe loc” și cu testul clasic.
- Dacă ai parcurs deja toate întrebările din categoriile alese, butonul arată „Ai parcurs deja toate întrebările…”.
- Face parte din șablonul pentru quiz-urile viitoare.

### 2026-12-21 · Toate quiz-urile: „Verifică pe loc” în Mod test + filtrul „Fără imagine”
- Anatomie, biostatistică, fiziologie, igienă, nursing, psihologie: în „Mod test” există bifa „Verifică pe loc”. Cu ea, testul ia N întrebări la întâmplare (de ex. 30) din categoriile alese și le arată cu verificare imediată (răspuns corect + explicație după fiecare). Fără bifă, testul rămâne cu rezultatele la final.
- Filtrul din quiz (butonul cu filtre) are opțiunea „Fără imagine” la quiz-urile cu imagini (anatomie, fiziologie; biostatistica o avea deja ca „Fără imagini”).
- Biostatistică: scos comutatorul „Fără imagini” de pe pagina principală (acum e doar în filtre); setarea salvată veche e resetată, ca să nu ascundă întrebări.
- **Șablon pentru quiz-urile viitoare:** toate quiz-urile noi se fac pe acest șablon (mod test cu „Verifică pe loc”, filtru „Fără imagine” în filtre, fără comutator de imagini pe pagina principală).

### 2026-12-21 · Igienă: „Mod test” cu verificare pe loc
- În ecranul „Mod test” e o bifă nouă: „Verifică pe loc”. Cu ea bifată, testul ia N întrebări la întâmplare (10/20/30/50/100) din categoriile alese și le deschide în modul obișnuit: apeși „Verifică” și vezi imediat răspunsul corect și explicația, cu scorul în bara de sus.
- Fără bifă, testul funcționează ca înainte (răspunsurile se văd la final, cu cronometru opțional). Cu „Verifică pe loc” cronometrul e ascuns.

### 2026-12-21 · Igienă: corectate grilele 215 și 243 (la cererea lui Alex)
- 215 (organizațiile mondiale din domeniul calității alimentelor): scoasă „OIM”; corecte acum OMS, FAO, Comisia Codex Alimentarius.
- 243 (rolurile substanțelor nutritive, determinante ale calității nutriționale): scos „rol senzorial”; corecte acum rol plastic, energetic, catalitic.

### 2026-12-20 · Igienă: corectată grila 259
- 259 (bolile parazitare de natură hidrică): adăugată „trihomoniaza” la răspunsurile corecte (acum amibiaza, lamblioza, balantidioza, trihomoniaza), ca la grila 75. Sursa: lista din prelegere (amibiaza, lambliaza, tricomoniaza, strongiloidoza, geohelmintiazele etc.) și culegerea veche („Sursa – curs”, trihomoniaza marcată).

### 2026-12-20 · Igienă: quiz-ul are exact 285 de grile, câte una pentru fiecare enunț (300 → 285)
- Fiecare grilă corespunde acum unui singur enunț din documentul de examen, iar numărul grilei = numărul enunțului (1–285). Au fost scoase grilele în plus (unde un enunț avea 2–3 grile).
- Ordinea de preferință pentru fiecare enunț: grila din culegerea veche (variante originale) → grilele adăugate din culegerile vechi/documentul colegilor → grilele din testele GoConqr IG1–IG10.
- Unde două enunțuri au același text (ex. 15/16 „Consecințele subnutriției”, 149/257 apa dură, 156/176 acțiunile directe ale poluării, 187/188 grupele de poluanți), fiecare are o grilă diferită.
- Verificare după manual (Bahnarel, 2022): 259 (boli parazitare hidrice) înlocuită cu varianta amibiază, lamblioza, balantidioza (grila veche marca difilobotrioza și teniidoza, care se transmit prin alimente); 180 (boala Urov) rămâne „stronțiu”, cum scrie în manual (GoConqr greșea cu seleniul); 101, 103, 264 înlocuite cu grile care răspund exact la enunț.
- Cardul de pe pagina principală arată 285 de întrebări.

### 2026-12-20 · Igienă: grile pentru toate cele 100 de enunțuri rămase (200 → 300)
- Adăugate grilele 201–300, câte una pentru fiecare din cele 100 de enunțuri de examen care nu aveau grilă. Acum toate cele 285 de enunțuri au cel puțin o grilă.
- Sursa variantelor: testele GoConqr „IG1”–„IG10” (autor Ion Hariton), care acoperă cele 285 de enunțuri. Variantele greșite din aceste teste sunt inventate (nu sunt de la catedră).
- Răspunsurile corecte au fost verificate după manual (Bahnarel, 2022), prelegeri și prezentări, nu preluate orbește. Corecturi față de GoConqr: textele de tip „(conform E)”, „(valoarea din E)”, „potrivit documentului auxiliar” au fost curățate; la 131/132 (E. coli, vibrion holeric) explicația dă valorile din tabelul lui Mileavski (2–262 și 4–28 de zile); la 284 (virusurile) varianta corectă e „câteva luni (până la 100–200 de zile)”; la 202 (compensarea sub 16% O₂) explicația urmează manualul.
- Ordinea variantelor e amestecată (fixă pentru fiecare grilă). Cardul de pe pagina principală arată 300 de întrebări.

### 2026-12-20 · Igienă: corectată grila 53
- 53 (formele etiologice ale subnutriției): scoasă „ateroscleroza” din răspunsurile corecte; acum: gușa endemică, rahitismul, avitaminozele. Conform manualului (Bahnarel, 2022) și prelegerii „Patologiile alimentare”, ateroscleroza e consecință a hiperalimentației, nu formă a subnutriției.

### 2026-12-20 · Igienă: corectate grilele 128, 135, 138, 192
- 128 (dereglările date de elementele din apă): adăugată și „hipomicroelementoză” la răspunsurile corecte (acum A, B, C, D), conform manualului: elementele din apă dau hipo- și hipermicroelementoze, intoxicații, boli endemice.
- 135 (fierul în apă): răspuns schimbat în „modifică calitățile organoleptice”, tip CS (ca în culegerea 2018). Manualul: apa cu fier mult nu prezintă pericol fiziologic sau toxicologic. Înainte erau marcate greșit „acțiune toxică” și „anemie”.
- 138 (cauza gușei endemice): răspunsul rămâne „alimente cu carență de iod”; explicația rescrisă (iodul vine mai ales din hrană).
- 192 (gustul amar): tipul schimbat din CM în CS, fiindcă are un singur răspuns corect.

### 2026-12-18 · Igienă: încă 8 grile (192 → 200)
- Adăugate grilele 193–200 din documentul de răspunsuri „LEO FINITA” (făcut de studenți pe lista celor 285 de enunțuri), doar pentru enunțurile care nu aveau încă grilă și la care documentul are variante a–e.
- Cu răspuns marcat în document: 197 (criteriile valorii nutritive), 198 (ionii negativi), 199 (viteza mare a aerului), 200 (alimentația calitativ neadecvată).
- Cu variante nemarcate, rezolvate după manual: 193 (riscul pentru sănătate), 194 (mediul extern), 195 (căile de pătrundere a agenților nocivi), 196 (metodele de cercetare în igienă).
- Restul răspunsurilor din document sunt scrise liber (fără variante), așa că nu au fost transformate în grile.
- Cardul de pe pagina principală arată 200 de întrebări.

### 2026-12-18 · Igienă: 32 de grile noi (160 → 192)
- Adăugate la sfârșitul quiz-ului (nr. 161–192) grile pentru enunțurile de examen care nu aveau grilă, găsite în două culegeri vechi trimise de Alex: „Igiena-teste.pdf” (scanat, răspunsuri marcate de mână; capitolul Igiena apei tipărit cu [x] și trimiteri la manual) și „Teste la Igiena generală 2018” (fără răspunsuri).
- Teme: bacteriotoxicoze și micotoxicoze (161–166), prevenția primară, etapele profilaxiei, profilaxia secundară, normarea igienică (167–170), aclimatizarea, umiditatea scăzută, boala de altitudine (171, 172, 177), metabolismul bazal, valoarea energetică a glucidelor și lipidelor, surplusul de proteine (173–176), igiena apei: epidemii hidrice, boli hidrice, forme de manifestare, dezinfecție, surse de poluare, ape de suprafață, profilaxie, metode speciale de tratare, coagulare, gustul sărat și amar (178–192).
- La 191–192 (gust sărat/amar) culegerea 2018 nu are răspunsuri: au fost rezolvate după manual (cloruri → sărat, sulfat de magneziu → amar). Varianta d dublată din original („cloruri de natriu”) a fost înlocuită cu „cloruri de calciu”.
- Cardul de pe pagina principală arată acum 192 de întrebări; cheia de progres (`igiena-examen-v2`) a rămas aceeași.

### 2026-12-18 · Nursing: verificat cu prelegerile 4 și 6
- Verificate cu prelegerea 4 (rolul, funcțiile și competențele asistentului medical) și prelegerea 6 (rolul farmacistului), trimise de Alex. Întrebările 75–94 se potrivesc cu slide-urile.
- La 91 slide-ul 9 (Legea activității farmaceutice, art. 3) confirmă că „farmacii comunitare” e corectă: nota de verificat a fost scoasă și explicația rescrisă. Explicații noi și la 83 și 84.
- Ghidul „Suport practic pentru tehnicile de examinare a adultului în sala de triaj” a fost citit, dar nu schimbă nimic: culegerea trimite la ghidul Titircă pentru valorile normale (ex. frecvența respiratorie 16–18/min).

### 2026-12-18 · Nursing: verificat și cu slide-urile prelegerilor
- Răspunsurile au fost verificate și în prezentările trimise de Alex: cursul 1 (educația interprofesională, comunicarea), cursul 2 (activitatea în echipă, responsabilitatea socială), cursul 3 (ființa umană, umanismul), cursul 5 (nutriționistul și reabilitologul) și cursul 7 (psihologul).
- Toate întrebările din aceste teme se potrivesc cu slide-urile, așa că nu a fost nevoie de corecturi. S-au actualizat doar explicațiile și nota la 36 și 39.
- Prelegerile cu modelele SBAR/SAED/LEARN/RESPECT, modelul în 4 dimensiuni, rolul asistentului și al farmacistului nu au fost trimise; acolo s-au folosit ghidul și cursul universitar.

### 2026-12-18 · Biostatistică: rămâne doar trenajorul
- Șters `quiz-biostatistica-examen.html` (477 de grile) și cardul lui din `index.html`, la cererea lui Alex.
- `quiz-biostatistica-trenajor.html` a fost redenumit `quiz-biostatistica.html`. Titlul paginii și cel de sus sunt acum simplu „Biostatistică” (fără „Trenajor”). Pe cardul din `index.html`: titlul „Biostatistică”, subtitlul „Examen · 465 de întrebări din trenajor”.
- `KEY`-ul a rămas `biostatistica-trenajor-v1`, ca să nu se piardă progresul salvat.

### 2026-12-18 · Nursing: răspunsuri verificate în ghid și în curs
- Răspunsurile din `quiz-nursing.html` au fost verificate în „Ghid de nursing cu tehnici de evaluare și îngrijiri corespunzătoare nevoilor fundamentale, vol. I” (L. Titircă) și în cursul universitar USMF „Abilități practice de îngrijire în nursing. Educație interprofesională” (Chișinău, 2024), trimise de Alex.
- Răspunsuri schimbate după surse: 126, 145, 171, 172, 173, 180, 188, 192, 193, 239, 240, 242, 245, 274, 284, 285, 297, 304 (plus explicațiile la 80 și 91).
- Răspunsuri readuse la cheia veche, pentru că sursele o confirmă: 280 (hipertrofia musculară e în ghid) și 320.
- Confirmate de surse (nota de verificat a fost scoasă): 239, 320, 345.
- Întrebările care vin doar din slide-urile prelegerilor (de ex. Himmelman, LEARN/RESPECT, responsabilitatea socială 55–64, umanism 65–74, psiholog 115–124, reabilitare 98–114) nu apar în ghid sau în curs; acolo răspunsurile au rămas cele de dinainte.

### 2026-12-18 · Nursing înlocuit cu culegerea 2026
- `quiz-nursing.html` are acum cele 347 de întrebări din culegerea nouă „Teste RO APIN.EI 2026” (modulul „Abilități practice de îngrijire în nursing. Educație interprofesională”), în locul celor 333 din culegerea veche (2023).
- Culegerea nouă nu are răspunsuri. 247 de întrebări erau identice cu cele vechi și au primit răspunsul din quiz-ul vechi; restul (întrebările noi, cele modificate și cele în care cheia veche era greșită) au fost rezolvate după Ghidul de nursing (L. Titircă) și prelegeri, fiecare cu explicație.
- Corecturi față de cheia veche (ex.): 115, 181, 219, 229, 265 (abducție), 266 (flexie/extensie), 280, 146 (diagnosticul de nursing se pune la analiza datelor).
- Întrebări cu notă (marcate CS în culegere dar cu mai multe răspunsuri corecte, sau de verificat la curs): 18, 36, 123, 146, 159, 239, 278, 296, 320, 345. Întrebările 123, 159 și 296 sunt puse ca CM în quiz.
- Întrebările noi: tema „Responsabilitatea socială a echipelor medicale” (55–64) și altele din procesul de nursing (128–162).
- `KEY` schimbat din `nursing-apin-v1` în `nursing-apin-2026` (progresul vechi nu se mai aplică, întrebările sunt altele). În `index.html`, cardul de nursing: `key` nou, `n:347`, subtitlul „Examen · culegerea 2026”. Pe pagina quiz-ului, textul de sus spune acum „347 de întrebări din culegerea 2026, rezolvate”.

### 2026-12-16 · Biostatistică · Trenajor: schemele și tabelele în verde
- În `quiz-biostatistica-trenajor.html`, schemele și tabelele refăcute în română (standardizare, tabel 2×2, incidență, designul studiilor, diagramele cu bare) erau desenate în albastru (`#2d5b8c`, `#5b7fa6`). Acum sunt în verdele celorlalte quiz-uri (`#0d6b60`, `#4f9a8e`, fundal `#e3efec`). Graficele originale (imaginile WebP) au rămas neschimbate.

### 2026-12-16 · Biostatistică · culori ca la celelalte quiz-uri
- În `quiz-biostatistica-examen.html` și `quiz-biostatistica-trenajor.html` am înlocuit paleta albastru-indigo cu cea verde din celelalte quiz-uri (accent `#0d6b60`, mod întunecat `#3fc0ae`). Acum eticheta CS e verde și CM e albastră (`#2c5ea8`), la fel ca în Psihologie, Igienă și celelalte quiz-uri. Culorile confetti-urilor au fost aliniate și ele.

### 2026-12-16 · Biostatistică · comparație cu „examen_biostat_doc.pdf”
- Comparat PDF-ul `examen_biostat_doc.pdf` (402 întrebări în română, răspunsurile corecte marcate cu bold) cu `quiz-biostatistica-trenajor.html`. Toate cele 402 au corespondent în trenajor: 351 au același enunț, iar 51 sunt variante cu alte cifre (populații, rate, AR, r, CV, boxplot, valori t, standardizare). 72 de întrebări din trenajor nu apar în PDF.
- Trenajor, întrebarea 169 (r = −0,60): răspunsul a devenit „negativă + puternică” (înainte „medie”), cum e în PDF (întrebările 222 și 224). Așa era deja în quiz-ul de examen, după corecturile din poze.
- Trenajor, întrebarea 412 (distribuția normală din imagine): acum sunt corecte ambele variante, „normală” și „în formă de clopot”, ca în PDF (întrebarea 350).
- Am adăugat o explicație (fără să schimb răspunsul) la trenajor 174, 175, 431 și la examen 231–234: în PDF, pentru |r| = 0,8–0,9, corelația e „foarte puternică”; când varianta asta lipsește, „puternică” rămâne răspunsul.
- Trenajor 280: am adăugat o explicație că varianta „de apariție” apare în PDF ca „de prevalență”.

### 2026-12-16 · Biostatistică · Trenajor (quiz nou, 465 de întrebări)
- Fișier nou `quiz-biostatistica-trenajor.html`, făcut din PDF-ul „Biostatistika voprosy s otvetami” (trenajor în rusă, 465 de întrebări: 380 din lista catedrei + 85 în afara ei). Toate întrebările și variantele au fost traduse în română de Claude; ordinea variantelor e aceeași ca în PDF, iar răspunsurile corecte sunt cele marcate cu verde acolo. CS/CM după numărul de răspunsuri corecte.
- Fiecare întrebare are o etichetă cu sursa: „Lista catedrei nr. X” (cu „variantă” unde PDF-ul o marca așa) sau „În afara listei”. La întrebările al căror răspuns a fost „formulat după teorie” în PDF apare o explicație care spune asta.
- 7 categorii, după secțiunile din PDF: variabile și scale; prezentarea grafică și forma distribuției; statistica descriptivă; indicatori relativi și standardizare; corelația și regresia; eșantion, probabilitate și ipoteze; metodologia și designul studiilor. Întrebările „în afara listei” (381–465) au fost puse la tema potrivită.
- Imagini: 32 de grafice originale (etichete deja în română) incluse ca WebP. Din ele a fost tăiată nota de traducere în rusă de dedesubt, iar eticheta engleză „Frequency” de la histogramele 407, 408, 409, 411 și 412 a fost înlocuită cu „Frecvența”. Tabelele refăcute în rusă (standardizare 422–428, tabelul 2×2 la 450–452) și schemele (incidența la 453–454, designul studiilor la 455–459) au fost redesenate în română ca tabele HTML și desene SVG.
- Aceeași interfață ca celelalte quiz-uri, cu butonul „Pagina principală”. `KEY` = `biostatistica-trenajor-v1` (progres separat de quiz-ul de examen).
- În `index.html`: card nou „Biostatistică · Trenajor” (culoare `#6a4fc0`, iconița `chart`).
- Atenție: unele răspunsuri din trenajor diferă de quiz-ul de examen (ex. r = −0,6 e „medie” în trenajor) — vezi intrarea de mai jos despre comparație.

### 2026-12-16 · Biostatistică: comparație cu „Biostatistika voprosy s otvetami” (465 de întrebări, RU) și 6 corecturi
- Alex a trimis un PDF în rusă cu 465 de întrebări (un „trenajor”), cu răspunsurile marcate cu verde (380 din lista catedrei + 85 în afara ei). Claude a potrivit fiecare întrebare cu quiz-ul: 414 întrebări rusești au corespondent în quiz; 51 nu au (printre ele, cele 13 enunțuri din culegere care lipseau din quiz: regresiile, validitatea, scopul/obiectivele etc.); 25 de întrebări din quiz (nr. 313–338, fără 325) nu apar în PDF.
- Corecturi aplicate (greșeli obiective, confirmate de PDF):
  - Nr. 29 (scala ordinală se mai numește): corecte acum „de ordine” **și „de ierarhizare”**; grila devine CM.
  - Nr. 62 (distribuția de frecvențe a datelor cantitative): „Corelograma” nu mai e marcată corectă (corelograma arată legătura dintre 2 variabile, nu o distribuție de frecvențe).
  - Nr. 177 (asigurarea cu medici): variantele din document erau copiate de la altă grilă; înlocuite cu variantele corecte, răspuns **200 / 80.000 × 10.000**.
  - Nr. 179 (prevalența specifică după cauză, cancer uterin): **30 / 30.000 × 1.000** (numitorul = femeile), înainte 30 / 80.000 × 1.000.
  - Nr. 184 (boxplot, Q1): **80** (înainte 105, care e maximul). Nota despre imaginea decupată a fost scoasă.
  - Nr. 306: enunțul conținea din greșeală textul „[x] eroarea de tip II” (eroare la extragere); enunțul a fost curățat și „eroarea de tip II” a fost adăugată ca variantă corectă, alături de „eroarea beta” (CM).
- Diferențe lăsate neschimbate, de decis de Alex:
  - Nr. 222/223 (r = −0,6): PDF-ul rusesc spune **medie**; în quiz e „puternică”, după corectura cerută de Alex pe 16.12. Scara din PDF: |r| < 0,3 slabă, 0,3–0,7 medie, > 0,7 puternică.
  - Nr. 78/79 (statistica descriptivă): PDF-ul spune „măsurile tendinței centrale și ale variabilității”, fără mărimile relative; la 78 „rata” e marcată corectă (decizia din 16.12).
  - Nr. 419 (RA = 80%): PDF-ul spune „80% din cazuri la expuși se datorează expunerii” (deci expunere dăunătoare); în quiz e marcat „expunere benefică”.
  - Nr. 44 (notele studenților): PDF-ul spune ordinală + nealternativă; în quiz variantele nu conțin „ordinală” și e marcat raport + continuă.
  - Nr. 113 (majoritatea valorilor < mediana): PDF-ul spune asimetrie pozitivă; în quiz e „Nu există, falsă” (logic corect: mediana împarte mereu valorile în jumătăți).

### 2026-12-16 · Biostatistică: corecturi la 15 grile
Corecturi cerute de Alex (din capturi de ecran cu răspunsurile corecte):
- Nr. 31 (scalele pentru care ORDONAREA are sens): corecte acum ordinal, de interval **și de raport** (înainte lipsea „de raport”).
- Nr. 43 (Scorul Apgar): ordinală + **calitativă nealternativă** (înainte: calitativă alternativă).
- Nr. 45 (Nivelul de colesterol): raport + **cantitativă continuă** (înainte: cantitativă discretă).
- Nr. 46 (Prezența diareii): nominală + **calitativă alternativă** (înainte: calitativă nealternativă).
- Nr. 47 (Vârsta de debut a cancerului mamar): raport + **cantitativă continuă** (înainte: cantitativă discretă).
- Nr. 52 (Venitul pacientului pe categorii): ordinală + **calitativă nealternativă** (înainte: calitativă alternativă).
- Nr. 76: „asimetrie pozitivă” **și** „asimetrică pe dreapta” corecte (sinonime); grila devine CM.
- Nr. 77: „asimetrie negativă” **și** „asimetrică spre stânga” corecte (sinonime); grila devine CM.
- Nr. 83: „moda” **și** „modul” corecte (sinonime); grila devine CM.
- Nr. 183 (distribuțiile A și B din imagine): corecte acum „simetrice”, „variabilitatea diferă”, „tendința centrală e aceeași” (înainte era marcat „variabilitatea e aceeași” în loc de „diferă”).
- Nr. 208 (nor de puncte din stânga jos în dreapta sus): **pozitivă** (înainte era marcat „negativă”, greșit).
- Nr. 215 (condițiile Spearman): scos „corelație liniară” din răspunsurile corecte; rămân 2 ordinale, ordinală + numerică, 2 numerice asimetrice.
- Nr. 222 (r = −0,6, CM): negativă + **puternică** (înainte: medie).
- Nr. 223 (r = −0,6, CS): **corelație puternică** (înainte: medie).
- Nr. 78 („Statistica descriptivă este prezentată prin…”): un coleg a observat că la nr. 79 „rata” e corectă, iar la 78 nu. Pentru consecvență, la 78 „rata” e acum marcată corectă (media, mediana, modul, rata). Decizie luată de Claude: statistica descriptivă include atât măsurile tendinței centrale, cât și mărimile relative. De verificat în manual.
- Explicații noi (apar doar după verificare) la nr. 76, 77, 78, 79, 83 și 231–234. La 231–234 (|r| = 0,85): după scara din curs e „foarte puternică”, dar varianta nu există, deci rămâne „puternică”.
- Progresul salvat rămâne; grilele corectate se evaluează după noile răspunsuri.

### 2026-12-13 · Psihologie medicală: corecturi la grilele 24 și 217
- Nr. 24 („Marcați metodele de cercetare în psihologie”, CM): „analiza statistică a datelor” nu mai e marcată corectă. Corecte rămân „studiul de caz”, „experimentul” și „observarea”. Explicația a fost actualizată.
- Nr. 217 („Care dintre următorii factori psihologici influențează comunicarea?”, CM): „cultura” nu mai e marcată corectă. Corecte rămân „inteligența” și „emoțiile”. Explicația a fost actualizată (anturajul, cultura și statutul social sunt factori socio-culturali).
- Ambele corecturi au fost cerute de Alex. Aceleași corecturi (plus 257) sunt făcute și în versiunea pentru grup și în versiunea de vânzare (cu counter de la 2.200), care nu sunt în repo.

### 2026-12-13 · Psihologie medicală: corectură la grila 257
- Nr. 257 („Care din elementele de mai jos descriu tipuri de iatrogenii?”, CM): înainte erau marcate corecte toate 5 variantele. Acum „iatrogenia farmaceutică” e marcată greșită; corecte rămân „de investigație, intervenție și explorare”, „psihică sau de comunicare”, „iatrogeniile medicamentoase” și „de spital”. Explicația a fost actualizată. Corectura a fost cerută de Alex.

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

### 2026-12-12 · Fiziologie refăcută pe culegerea de examen (361 de grile)
- `quiz-fiziologie-examen.html` conține acum doar grilele din culegerea de examen: „secret.pdf” (1–160) și „161-360.pdf” (161–300 text + 61 de capturi de ecran, 301–361; capturile „catecolamine” apar de două ori în PDF, de aceea sunt 361).
- Răspunsurile corecte sunt exact cele din aceste două fișiere. Pentru grilele 1–300, unde documentul dă doar răspunsurile corecte, variantele complete au fost luate din: vechiul quiz de fiziologie din acest repo, „Fiziologie_269_intrebari”, „Fiziologie_rezolvat.docx”, „fizmiau.pdf”, „kostelandronache.pdf”, „shhhh.pdf” și repo-urile Quiz-Fizio, Quiz-Fizio2, Fizio-sem3-tot2.
- 37 de grile nu existau cu variante în nicio sursă: au răspunsul corect din document, iar variantele greșite au fost completate pentru exersare (în quiz apare nota „ⓘ În document este dat doar răspunsul corect…”).
- Imaginile (tabele, EKG, curbe presiune-volum, ciclul menstrual, ciclul cardiac, potențiale de acțiune) sunt decupate din PDF-urile originale.
- Fiecare grilă are explicație; 5 teme: endocrin, SNV, inimă – electrofiziologie/ECG, inimă – ciclul cardiac, circulație.
- `KEY` schimbat în `fiziologie-examen-v2` (progresul vechi nu se mai aplică); în `index.html` cardul are acum `n:361`, `key:"fiziologie-examen-v2"` și subtitlul „Examen · sesiunea 2026–2027”.

### 2026-12-12 · Igienă redusă la enunțurile de examen
- Comparat `quiz-igiena.html` (696 de grile) cu „Enunțuri_examen_Igiena-144064.docx” (285 de enunțuri, doar întrebările, fără variante).
- Au rămas doar cele 160 de grile din quiz care corespund celor 147 de enunțuri identice (unele enunțuri au mai multe variante în quiz, de ex. „Intoxicaţia alimentară”, „Formele micotoxicozelor”). Restul de grile au fost scoase.
- Enunțurile care nu sunt în quiz (≈101 noi + 37 doar asemănătoare) nu au putut fi adăugate, fiindcă documentul nu are variante de răspuns.
- `KEY` schimbat în `igiena-examen-v2`; în `index.html` cardul are `n:160`, `key:"igiena-examen-v2"`, subtitlul „Examen · sesiunea 2026–2027”. Versiunea veche (696) rămâne în istoricul git (commit-ul dinainte de 2026-12-12).
