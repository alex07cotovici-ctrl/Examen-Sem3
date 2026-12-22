# Ghid pentru Claude: cum se face un quiz de examen

Citește tot fișierul înainte să începi. Aici sunt regulile stabilite pentru quiz-urile din repo-ul **Examen-Sem3**. Un quiz nou trebuie să arate și să funcționeze exact ca cele existente. Se schimbă doar întrebările, textele de prezentare și desenul din antet.

Dacă utilizatorul cere altceva în mesajul lui, are prioritate mesajul.

## 1. Pe scurt

1. Extrage întrebările din culegere și verifică să nu lipsească niciuna.
2. Stabilește răspunsurile corecte din surse și scrie explicațiile.
3. Pornește de la un quiz existent. **Nu scrie HTML-ul de la zero.**
4. Înlocuiește datele, textele și `KEY`.
5. Adaugă cardul în `index.html`.
6. Rulează verificările din secțiunea 8.
7. Actualizează `README.md`, fă commit și push pe `main`.
8. Spune în română, pe scurt, ce ai făcut și ce răspunsuri sunt nesigure.

## 2. Fișierele

| Fișier | Rol |
|---|---|
| `index.html` | Pagina principală, cu un card pentru fiecare quiz (lista `QUIZZES`) |
| `quiz-<materie>.html` | Un quiz întreg într-un singur fișier: CSS, date, imagini și cod |
| `README.md` | Tabelul cu quiz-uri și istoricul modificărilor |
| `GHID-QUIZ.md` | Acest ghid |

**Șablonul de pornire este `quiz-fiziologie-examen.html`.** Are imagini și filtrul „Fără imagine”. Celelalte quiz-uri au mici diferențe:
- `quiz-anatomie-completa.html`: când capitolele sunt grupate în părți (câmpul `part`).
- `quiz-biostatistica.html`: când întrebarea conține un tabel (câmpul `h`, cu HTML, afișat în `.qfig`).

Dacă nu ai acces la repo, cere utilizatorului fișierul șablon.

## 3. Formatul datelor

Toate datele sunt pe un singur rând: `const D=[...],IM={...};`

```json
{"n": 12, "lab": "12", "t": "CM",
 "q": "Textul întrebării:",
 "o": ["varianta A", "varianta B", "varianta C", "varianta D", "varianta E"],
 "a": [0, 2],
 "cat": "Numele capitolului",
 "ex": "Explicația scurtă. Sursa: prelegere, slide 12."}
```

| Câmp | Ce conține |
|---|---|
| `n` | Numărul din culegere, unic. Progresul se salvează după el, deci **nu renumerota** un quiz deja publicat |
| `lab` | Eticheta afișată în capitol, ca text; de obicei egală cu `n` |
| `t` | `CS` = un singur răspuns corect, `CM` = mai multe |
| `q` | Întrebarea, fără număr în față |
| `o` | Variantele, fără litera din față, în ordinea din culegere |
| `a` | Pozițiile răspunsurilor corecte, de la 0 (A=0, B=1, C=2, D=3, E=4) |
| `cat` | Capitolul; textul trebuie să fie identic cu cel din lista `CATS` |
| `ex` | Explicația |
| `note` | Opțional: avertisment afișat sub întrebare, **înainte** de răspuns |
| `i`, `w` | Opțional: cheia imaginii din `IM` și lățimea în pixeli |

- **CS/CM se ia din numărul de răspunsuri corecte:** unul = CS, mai multe = CM, chiar dacă în culegere scrie altfel. Codul corectează singur tipul la încărcare; păstrează acel rând.
- `note` nu trebuie să dezvăluie răspunsul.
- Imaginile se pun în `IM` ca `data:image/...;base64,...`, comprimate (WebP sau JPEG). Nu se pun ca fișiere separate.

## 4. Extragerea întrebărilor

- Numără întrebările din document și compară cu numărul obținut. Verifică numerele lipsă și dublurile.
- Verifică dacă fiecare întrebare are toate variantele. Marcajele pot fi A–E, a–e, F–J sau 1–5.
- Dacă răspunsurile sunt marcate cu **bold**, culoare sau subliniere, citește formatarea din PDF (de exemplu `pdfplumber` cu `fontname`), nu doar textul. Uită-te și la câteva pagini ca imagine, ca să confirmi.
- Întrebările marcate „scoasă din sistem” se elimină. Numerotarea celorlalte rămâne.
- Nu modifica sensul întrebărilor sau al variantelor. Se corectează doar greșelile evidente de scriere și diacriticele.
- **Nu inventa variante sau întrebări.** Dacă lipsesc variantele, spune-i utilizatorului care sunt. Dacă le cere generate, spune clar care sunt generate.

## 5. Răspunsurile corecte

Ordinea surselor, de la cea mai importantă:
1. Ce spune explicit utilizatorul sau corectura confirmată de catedră ori de grup.
2. Culegerea corectată sau cheia oficială.
3. Prelegerile și manualul de la curs.
4. Documentele mai vechi ale studenților.
5. Internetul. Răspunsurile găsite pe internet sau generate de AI sunt cel mai puțin sigure.

- Atenție la „cu excepția”, „NU”, „incorect”: răspunsul este varianta care nu se potrivește.
- Dacă cheia contrazice medicina sau cursul, păstrează cheia, dar **spune-i utilizatorului** numărul întrebării și de ce pare greșită. Dacă rămâne nesigur, pune un `note`.
- Dacă nu ai o sursă pentru un răspuns, spune asta. Nu îl prezenta ca sigur.
- La o culegere nouă, compară toate întrebările cu cele din quiz și raportează exact ce s-a schimbat (vechi → nou).

**Explicațiile:** una sau două fraze în română, cu diacritice. Spun de ce e corect răspunsul și, dacă ajută, de ce nu e corectă varianta care încurcă. Se încheie cu sursa, dacă e cunoscută. Nu inventa slide-uri sau pagini. Nu te referi doar la litere („B e greșită”), pentru că variantele pot fi amestecate. Când schimbi un răspuns, rescrie și explicația și scoate nota veche.

## 6. Ce trebuie să aibă fiecare quiz

Toate există deja în șablon. Verifică să nu se piardă.

**Prima pagină**
- Sus în stânga, butonul **„‹ Toate quiz-urile”** (`.hublink`), identic în toate quiz-urile.
- Antet cu titlu, număr de întrebări, descriere scurtă și un desen SVG simplu, potrivit materiei.
- „Obiectiv azi”, câte întrebări sunt parcurse și procentul corect. **Fără „zile la rând”.**
- „Continuă de unde ai rămas”.

**Modurile de studiu**
- **Pe categorii.**
- **Grupe de întrebări:** înăuntru, sus, o listă cu mărimea grupei (10, 15, 20, 25, 30, 40, 50, 75, 100). Implicit 30. Alegerea se ține minte.
- **Mod test:** 10, 20, 30, 50 sau 100 de întrebări la întâmplare, din capitolele alese, cu:
  - **„Verifică pe loc”:** răspunsul și explicația apar după fiecare întrebare;
  - **„Doar întrebări neparcurse”;**
  - cronometru opțional, 1 minut pe întrebare.
- **Revizuire inteligentă:** până la 30 de întrebări, cele **greșite de cele mai multe ori** de persoana respectivă.
- **Greșelile mele**, **Marcate**, **Caută în culegere**, **Statistici**.

**În timpul quiz-ului**
- Filtre: CS/CM, nerezolvate, greșite, corecte, marcate, cu imagine, **„Fără imagine”**. Nu se pune un comutator pentru imagini pe prima pagină.
- Amestecarea întrebărilor și a variantelor, semn de carte, ecran complet, taste (A–E, Enter, săgeți, M, F).

**Setări:** temă, mărimea textului, obiectiv zilnic și copie de rezervă prin cod.

**Pagina principală (`index.html`):** cardul arată materia, numărul de întrebări, câte sunt parcurse și câte știute, plus „✓ Finalizat” când toate sunt știute. **Fără „activ ieri / acum X zile” și fără „zile la rând”.**

Tot textul din interfață e în română și trebuie să se vadă bine pe telefon, pe tema deschisă și pe cea întunecată.

## 7. Cum se construiește

Pregătește `intrebari.json` (lista `D`) și, dacă există imagini, `imagini.json` (obiectul `IM`). Completează partea de sus a scriptului și rulează-l în folderul repo-ului:

```python
# construieste.py
import json, re, os
NOU   = "quiz-materie.html"
KEY   = "materie-examen-v1"          # unic; nu se schimbă după publicare
TITLU = "Materie · Examen"           # titlul din browser
H1, H1B = "Materie", "Examen"        # titlul mare, rândul 1 și rândul 2 (colorat)
SUS   = "Tema 1 · Tema 2 · Tema 3"   # rândul mic de deasupra titlului
DESCR = "de întrebări din culegerea de examen, cu o explicație la fiecare."
TEME  = "3 teme: tema 1, tema 2, tema 3"      # sub butonul „Pe categorii”
CAUTA = "ex.: un cuvânt din materie"          # exemplul din căutare

D  = json.load(open("intrebari.json", encoding="utf-8"))
IM = json.load(open("imagini.json", encoding="utf-8")) if os.path.exists("imagini.json") else {}
CATS = list(dict.fromkeys(d["cat"] for d in D))

s = open("quiz-fiziologie-examen.html", encoding="utf-8").read()
js = lambda x: json.dumps(x, ensure_ascii=False).replace("</", "<\\/")

# datele: const D=[...],IM={...};
dec = json.JSONDecoder()
i = s.index("const D=") + 8
_, e = dec.raw_decode(s[i:]); e += i
k = s.index("IM=", e) + 3
_, e2 = dec.raw_decode(s[k:]); e2 += k
s = s[:i] + js(D) + ",IM=" + js(IM) + s[e2:]

def pune(model, nou):
    global s
    s, n = re.subn(model, lambda m: nou, s, count=1, flags=re.S)
    assert n == 1, "Nu am găsit: " + model

pune(r"<title>.*?</title>", f"<title>{TITLU}</title>")
pune(r'const KEY="[^"]*"', f'const KEY="{KEY}"')
pune(r"const CATS=\[.*?\];", "const CATS=" + js(CATS) + ";")
pune(r'<span class="eyebrow">.*?</span>', f'<span class="eyebrow">{SUS}</span>')
pune(r"<h1>.*?</h1>", f'<h1>{H1}<br><span style="color:var(--accent)">{H1B}</span></h1>')
pune(r'<p><span class="mono" id="hcount">.*?</p>', f'<p><span class="mono" id="hcount">{len(D)}</span> {DESCR}</p>')
pune(r'\["cat","","Pe categorii",.*?,showCats\]', '["cat","","Pe categorii",' + js(TEME) + ",showCats]")
pune(r'placeholder="ex\.:[^"]*"', f'placeholder="{CAUTA}"')
open(NOU, "w", encoding="utf-8").write(s)
print("gata:", NOU, len(D), "întrebări,", len(CATS), "capitole")
```

După script, înlocuiește manual desenul din `<figure class="plate">` (SVG, `aria-label` și `figcaption`), ca să nu rămână inima de la fiziologie.

Apoi adaugă un rând în `QUIZZES` din `index.html`:

```js
{file:"quiz-materie.html",key:"materie-examen-v1",title:"Materie",sub:"Examen · sesiunea 2026–2027",n:300,color:"#0d6b60",icon:"book"},
```

- `key` trebuie să fie **identic** cu `KEY` din quiz, altfel cardul nu arată progresul.
- `n` trebuie să fie numărul real de întrebări.
- Pictogramele sunt în `ICONS`: bone, cross, mind, drop, heart, cell, chart, book. Alege o culoare care nu e folosită deja.

## 8. Verificări înainte de publicare

```python
# verifica.py — rulează: python3 verifica.py quiz-materie.html
import json, re, sys
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); dec = json.JSONDecoder()
i = s.index("const D=") + 8; D, e = dec.raw_decode(s[i:])
m = re.match(r"\s*,\s*IM\s*=\s*", s[i+e:]); IM = dec.raw_decode(s[i+e+m.end():])[0] if m else {}
c = re.search(r"const CATS=(\[\".*?\]);", s, re.S)
CATS = json.loads(c.group(1)) if c else {d["cat"] for d in D}   # la anatomie lista se face singură
KEY = re.search(r'const KEY="([^"]*)"', s).group(1); P = []
ns = [d["n"] for d in D]
if len(set(ns)) != len(ns): P.append("numere dublate")
print("numere lipsă:", sorted(set(range(1, max(ns)+1)) - set(ns)) or "niciunul")
for d in D:
    n, a, o = d["n"], d["a"], d["o"]
    if not a: P.append(f"{n}: fără răspuns")
    if any(k < 0 or k >= len(o) for k in a) or len(set(a)) != len(a): P.append(f"{n}: răspuns invalid")
    if d["t"] != ("CS" if len(a) == 1 else "CM"): P.append(f"{n}: CS/CM greșit")
    if len(o) != 5: P.append(f"{n}: are {len(o)} variante")
    if len(set(x.strip().lower() for x in o)) != len(o): P.append(f"{n}: variante identice")
    if d["cat"] not in CATS: P.append(f"{n}: capitol necunoscut")
    if d.get("i") and d["i"] not in IM: P.append(f"{n}: imagine lipsă")
    if not d.get("ex"): P.append(f"{n}: fără explicație")
h = open("index.html", encoding="utf-8").read()
r = re.search(r'file:"' + re.escape(f) + r'",key:"([^"]*)".*?n:(\d+)', h)
if not r: P.append("lipsește cardul din index.html")
elif (r.group(1), int(r.group(2))) != (KEY, len(D)): P.append("key sau n diferit în index.html")
print(f, len(D), "întrebări"); print("\n".join(P) if P else "totul e în regulă")
```

„Variante identice” sau alt număr de variante pot veni din culegere: verifică și spune-i utilizatorului. La Biostatistică majoritatea grilelor nu au explicație; quiz-urile noi trebuie să aibă la toate.

Apoi deschide pagina într-un browser (Playwright) și verifică:
- nu apare nicio eroare JavaScript;
- merg categoriile, grupele, testul normal și testul cu „Verifică pe loc”;
- un răspuns corect și unul greșit se marchează bine;
- pagina arată bine la 390 px lățime;
- cardul din `index.html` arată progresul.

## 9. Publicare și istoric

- `git pull` înainte de orice modificare.
- **Orice schimbare se publică** (commit și push pe `main`), dacă utilizatorul nu spune să nu o faci.
- În `README.md`: actualizează tabelul și adaugă **sus**, în „## Istoric modificări”, o intrare `### AAAA-LL-ZZ · Titlu` cu ce s-a schimbat, inclusiv numerele grilelor și răspunsurile noi.
- O schimbare de funcție sau de aspect se face **în toate quiz-urile**, nu doar în unul, și se trece și în acest ghid.
- Nu schimba `KEY`: utilizatorii își pierd progresul.

## 10. Versiunea de trimis altora

Când se cere un fișier separat, pentru grup sau pentru alte persoane:
- numele utilizatorului, contul GitHub și linkurile către repo **nu apar nicăieri**, nici în cod;
- se scoate butonul „Toate quiz-urile” și rândul `<meta name="claude:...">`;
- fișierul nu se pune în repo, se trimite direct;
- nu se prezintă drept document oficial al catedrei.

## 11. Cum răspunzi utilizatorului

În română, scurt și clar: ce s-a schimbat, câte întrebări are quiz-ul, ce răspunsuri sunt nesigure și de ce. Dacă ai greșit ceva, spune direct și corectează. Dacă utilizatorul contestă un răspuns, verifică din nou în surse înainte să fii sau să nu fii de acord.
