# Video Age Badge for YouTube

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-supported-2ea44f" alt="Chrome: supported">
  <img src="https://img.shields.io/badge/Edge%20%C2%B7%20Brave%20%C2%B7%20Opera%20%C2%B7%20Vivaldi-should%20work-0969da" alt="Edge, Brave, Opera, Vivaldi: should work">
  <img src="https://img.shields.io/badge/Firefox%20%C2%B7%20Safari-not%20supported-lightgrey" alt="Firefox, Safari: not supported">
  <br>
  <a href="https://github.com/barta-jan/yt-video-age-badge/releases/latest"><img src="https://img.shields.io/github/v/release/barta-jan/yt-video-age-badge?label=release" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT"></a>
</p>

<p align="center">
  <img src="docs/screenshot-player-v2.png" alt="Age badge in the bottom-left corner of a video player: history icon with “2016 · 10 years ago” below" width="640">
  &nbsp;
  <img src="docs/screenshot-settings-v3.png" alt="Extension settings: language, age threshold, badge position, visibility, show year and age" width="190">
</p>
<p align="center"><sub>
  Illustrative mockup, not a real YouTube screenshot. / Ilustrační náhled, nejde o skutečný snímek z YouTube.
</sub></p>

> ## ⚠️ Disclaimer / Upozornění
>
> **EN:** This is an **experimental hobby project**, provided **"as is", without any
> warranty** of any kind, express or implied, including fitness for a particular purpose.
> **You install and use it entirely at your own risk.** The author accepts no liability
> for any damage, data loss, account restrictions or other consequences arising from its
> use. The extension may stop working at any time, e.g. when YouTube changes its website.
>
> This extension is **unofficial** and is **not affiliated with, endorsed by or sponsored
> by YouTube or Google LLC**. "YouTube" is a trademark of Google LLC and is used here only
> to describe which website the extension works with. You are responsible for making sure
> your use complies with the [YouTube Terms of Service](https://www.youtube.com/t/terms).
>
> The extension does **not collect, store or send any personal data** to the author or to
> any third party. Settings are kept in your browser's Chrome sync storage; the only
> network requests go to `youtube.com` to read a video's publish date.
>
> **CZ:** Jde o **experimentální hobby projekt** poskytovaný **„tak, jak je“, bez
> jakékoli záruky**, výslovné či předpokládané, včetně vhodnosti pro konkrétní účel.
> **Instalace i používání jsou výhradně na vlastní nebezpečí.** Autor nenese žádnou
> odpovědnost za škody, ztrátu dat, omezení účtu ani jiné následky vzniklé jeho použitím.
> Doplněk může kdykoli přestat fungovat, např. když YouTube změní svůj web.
>
> Doplněk je **neoficiální** a **nemá žádné spojení s YouTube ani Google LLC, které ho
> nepodporují ani nesponzorují**. „YouTube“ je ochranná známka společnosti Google LLC
> a je zde použita jen k označení webu, se kterým doplněk pracuje. Za soulad svého
> používání s [podmínkami služby YouTube](https://www.youtube.com/t/terms) odpovídáš sám.
>
> Doplněk **nesbírá, neukládá ani neodesílá žádné osobní údaje** autorovi ani třetím
> stranám. Nastavení se ukládá v synchronizovaném úložišti prohlížeče Chrome; jediné
> síťové požadavky směřují na `youtube.com` kvůli zjištění data zveřejnění videa.

**[English](#english) · [Čeština](#čeština)**

---

## English

### What it does
When you play a YouTube video older than a set age (default: 1 year), a semi-transparent
TV-style **age badge** appears in the bottom-left corner of the player (configurable), much like a TV station logo.
It shows a "history" icon (a counter-clockwise arrow around a clock) and can show the
year and age of the video below.

The extension is in **English by default**; you can switch it to **Czech** in the settings.

### Browser support
| Browser | Status |
|---|---|
| Google Chrome | ✅ Supported |
| Microsoft Edge, Brave, Opera, Vivaldi | 🟡 Should work – built on the same engine as Chrome, but not tested |
| Firefox, Safari | ❌ Not supported |

### Installation
1. Download **[yt-video-age-badge.zip](https://github.com/barta-jan/yt-video-age-badge/releases/latest/download/yt-video-age-badge.zip)**
   from the [latest release](https://github.com/barta-jan/yt-video-age-badge/releases/latest).
2. Unzip it somewhere permanent (e.g. `C:\Extensions`). You get a `yt-video-age-badge` folder.
3. In Chrome, open `chrome://extensions`
   (Edge: `edge://extensions`, Brave: `brave://extensions`, Opera: `opera://extensions`, Vivaldi: `vivaldi://extensions`).
4. Turn on **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the `yt-video-age-badge` folder (the one containing `manifest.json`).
6. Open or reload YouTube.

Keep the folder where it is: Chrome loads the extension from it every time it starts.

### Updating
1. Download the ZIP from the [latest release](https://github.com/barta-jan/yt-video-age-badge/releases/latest) again.
2. Overwrite the files in the **same** folder as before.
3. In `chrome://extensions`, click **Reload** (↻) on the extension.

Keeping the same folder also keeps your settings.

### Settings
Click the extension icon in the toolbar. You can set:
- the language (English / Čeština),
- the minimum age (in years) at which the badge appears,
- the position (any of the four corners; default: bottom left),
- the visibility (opacity),
- whether the year and age of the video are shown below the badge.

### How it works
- On the first page load, the publish date is read from the page itself. When you move
  on to another video (YouTube does not reload the page), the extension fetches the
  video's HTML and extracts the date from it. The result is remembered until you close
  the tab.
- The badge ignores the mouse, so it never blocks the player controls. It hides during
  ads and also works in full-screen mode.
- Works on regular videos (`/watch`), not on Shorts.

---

## Čeština

### O čem to je
Když na YouTube pustíš video starší než nastavená doba (výchozí 1 rok), zobrazí se
v levém dolním rohu přehrávače (dá se změnit) poloprůhledný **štítek se stářím videa**, podobně jako logo televizní
stanice. Je na něm ikona „historie“ (šipka proti směru hodinových ručiček kolem
hodin) a pod ní může být rok a stáří videa.

Doplněk je **ve výchozím stavu anglicky**; na **češtinu** ho přepneš v nastavení.

### Podpora prohlížečů
| Prohlížeč | Stav |
|---|---|
| Google Chrome | ✅ Podporováno |
| Microsoft Edge, Brave, Opera, Vivaldi | 🟡 Mělo by fungovat – stojí na stejném jádru jako Chrome, ale nezkoušeno |
| Firefox, Safari | ❌ Nepodporováno |

### Instalace
1. Stáhni **[yt-video-age-badge.zip](https://github.com/barta-jan/yt-video-age-badge/releases/latest/download/yt-video-age-badge.zip)**
   z [nejnovějšího vydání](https://github.com/barta-jan/yt-video-age-badge/releases/latest).
2. Rozbal ho na trvalé místo (např. `C:\Doplnky`). Vznikne složka `yt-video-age-badge`.
3. V Chrome otevři `chrome://extensions`
   (Edge: `edge://extensions`, Brave: `brave://extensions`, Opera: `opera://extensions`, Vivaldi: `vivaldi://extensions`).
4. Vpravo nahoře zapni **Režim pro vývojáře**.
5. Klikni na **Načíst rozbalené** a vyber složku `yt-video-age-badge` (tu, ve které je `manifest.json`).
6. Otevři nebo obnov YouTube.

Složku pak nemaž ani nepřesouvej, Chrome z ní doplněk načítá při každém spuštění.

### Aktualizace
1. Znovu stáhni ZIP z [nejnovějšího vydání](https://github.com/barta-jan/yt-video-age-badge/releases/latest).
2. Přepiš jím soubory ve **stejné** složce jako předtím.
3. V `chrome://extensions` u doplňku klikni na **Obnovit** (↻).

Když zůstaneš u stejné složky, zůstane ti i nastavení.

### Nastavení
Klikni na ikonu doplňku v liště. Nastavit jde:
- jazyk (English / Čeština),
- od kolika let se logo zobrazí,
- umístění (čtyři rohy; výchozí vlevo dole),
- viditelnost (průhlednost),
- jestli se má pod logem ukazovat rok a stáří videa.

### Jak to funguje
- Datum zveřejnění se při prvním načtení stránky čte z ní samotné. Při přechodu
  na další video (YouTube stránku znovu nenačítá) doplněk stáhne HTML videa
  a datum vytáhne z něj. Výsledek si pamatuje, dokud nezavřeš kartu.
- Logo nereaguje na myš, takže neblokuje ovládání. Během reklamy se schová
  a funguje i v režimu celé obrazovky.
- Funguje na běžných videích (`/watch`), Shorts ne.

---

## License / Licence

**EN:** Released under the [MIT License](LICENSE), provided "as is", without warranty.

**CZ:** Šířeno pod [licencí MIT](LICENSE), „tak, jak je“, bez záruky.
