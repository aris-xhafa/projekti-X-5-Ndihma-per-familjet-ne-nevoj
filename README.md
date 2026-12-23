# ❤️ Platforma për ndihmën ndaj familjeve në nevojë
Së bashku mund të ndihmojmë!

## 📌 Përshkrimi i projektit
Platforma për ndihmën ndaj familjeve në nevojë është një aplikacion web që ka për qëllim të prezantojë familjet që kanë nevojë për mbështetje dhe të informojë qytetarët për mënyrat se si mund të ndihmojnë.
Qëllimi i këtij projekti është të krijojë një hapësirë online ku rastet e familjeve në nevojë mund të prezantohen në mënyrë të organizuar dhe të kuptueshme.

## 🎯 Qëllimet e projektit
- Ndihma ndaj familjeve në nevojë.
- Informimi i qytetarëve për rastet që kërkojnë mbështetje.
- Prezantimi i kategorive të ndryshme të ndihmës.
- Krijimi i një platforme të thjeshtë dhe të lehtë për përdorim.
- Nxitja e solidaritetit dhe bashkëpunimit në shoqëri.

## ⚙️ Funksionalitetet kryesore
Platforma është projektuar të përmbajë këto funksione:
- Shfaqjen e familjeve / regjistrimeve të ndihmës.
- Shtimin e regjistrimeve të reja (CRUD).
- Ndryshimin e informacioneve ekzistuese.
- Fshirjen e regjistrimeve.
- Kërkimin sipas emrit ose qytetit.
- Filtrimin e kategorive/pakove.
- Shfaqjen e statistikave (numri i regjistrimeve dhe totali).
- Validimin e formularëve me mesazhe të qarta gabimi.
- Ruajtjen e të dhënave në `localStorage` dhe manipulimin e DOM-it me `textContent` / `createElement` (pa `innerHTML`).

## 💻 Teknologjitë e përdorura
| Teknologjia | Përdorimi |
| :--- | :--- |
| HTML5 | Struktura semantike e faqes |
| CSS3 | Dizajni, pamja vizuale dhe responsiviteti |
| JavaScript | Logjika, CRUD, validimi, filtrimi dhe statistikat |
| `localStorage` | Ruajtja lokale e të dhënave në shfletues |
| GitHub | Menaxhimi i kodit dhe versionimit |
| GitHub Pages | Publikimi i faqes web |

## 🛠️ Hapat dhe mjetet e programimit
- **Mjetet:** Visual Studio Code, Google Chrome (DevTools), Git/GitHub, GitHub Pages.
- **Hapat:**
  1. Ndërtimi i strukturës HTML dhe stilit CSS në skedarë të veçantë.
  2. Organizimi i logjikës në `script.js` me funksione dhe varg objektesh.
  3. Shtimi i validimit të formularit dhe zëvendësimi i `innerHTML` me `textContent` / `replaceChildren`.
  4. Integrimi i `localStorage` për ruajtjen e të dhënave mes rifreskimeve.
  5. Testimi në shfletues (Console, formular, refresh) dhe publikimi në GitHub Pages.

## 📂 Struktura e projektit
```text
Projekti/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── database/
├── erd/
│   └── diagram.png
├── docs/
│   ├── 1_Bazat/
│   ├── 2_Dizajni/
│   ├── 3_Testimi/
│   └── 4_Publikimi/
├── README.md
├── LICENSE
└── .gitignore
