# Video Age Badge for YouTube – Chrome extension

<p align="center">
  <img src="docs/screenshot-player-v2.png" alt="Age badge in the bottom-left corner of a video player: history icon with “2016 · 10 years ago” below" width="640">
  &nbsp;
  <img src="docs/screenshot-settings-v2.png" alt="Extension settings: language, age threshold, badge position, visibility, show year and age" width="190">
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

### Installation
1. Unzip the archive into a folder (e.g. `C:\Extensions\video-age-badge`).
2. In Chrome, open `chrome://extensions`.
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select that folder (the one containing `manifest.json`).
5. Open or reload YouTube.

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

### Instalace
1. Rozbal ZIP do složky (např. `C:\Doplnky\video-age-badge`).
2. V Chrome otevři `chrome://extensions`.
3. Vpravo nahoře zapni **Režim pro vývojáře**.
4. Klikni na **Načíst rozbalené** a vyber tuto složku (tu, ve které je `manifest.json`).
5. Otevři nebo obnov YouTube.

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
