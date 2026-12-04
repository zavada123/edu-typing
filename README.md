<h1 align="center">edu-typing</h1>

<p align="center">
  <b>An embeddable touch-typing trainer for kids and adults.</b><br>
  Ukrainian ЙЦУКЕН and English QWERTY layouts, finger hints on an on-screen keyboard, and a gradable result at the end of every exercise.
</p>

<p align="center">
  <a href="https://github.com/zavada123/edu-typing/actions/workflows/pages.yml"><img alt="Build and deploy" src="https://github.com/zavada123/edu-typing/actions/workflows/pages.yml/badge.svg?branch=main"></a>
  <a href="https://zavada123.github.io/edu-typing/"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-2ea44f?logo=githubpages&logoColor=white"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black">
</p>

<p align="center">
  <a href="https://zavada123.github.io/edu-typing/"><b>Live demo</b></a> ·
  <a href="https://github.com/zavada123/edu-typing/actions/workflows/pages.yml"><b>CI &amp; deploys</b></a> ·
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#api">API</a>
</p>

<p align="center">
  <a href="https://zavada123.github.io/edu-typing/"><img src="docs/screenshot.png" alt="edu-typing: lesson text above an on-screen keyboard with finger colours" width="800"></a>
</p>

## Why

Typing trainers like Ratatype are great for learners, but they are closed: a school cannot embed them in its own platform or get the result back as a grade. `edu-typing` is an open, embeddable alternative. The student sees the text, an on-screen keyboard coloured by finger, and a hint for which finger presses the next key. When the exercise ends, your app receives speed, accuracy, per-letter mistakes, stars and a pass/fail verdict.

The student-facing interface is in Ukrainian. It was built for [EduProstir](https://eduprostir.com), a Ukrainian learning platform.

## Features

- **Two layouts:** Ukrainian ЙЦУКЕН (like "Ukrainian (Enhanced)" in Windows: apostrophe left of 1, Ґ next to Ї) and English QWERTY.
- **Strict mode, like Ratatype:** the cursor moves on only after the correct letter, and every wrong press counts as a mistake.
- **Finger hints:** "Press «в»: left middle finger", plus which Shift to use for capital letters.
- **Wrong-layout detection:** if the student types Latin letters in a Ukrainian lesson, the trainer asks them to switch the input language and does not count it as a mistake.
- **Caps Lock warning:** when Caps Lock is on, the hint line turns into a warning, and the Caps Lock key on the on-screen keyboard glows with its light lit. A letter typed in the wrong case because of Caps Lock is not counted as a mistake. The games show the same warning.
- **No «Ґ» key:** a lesson or test with «ґ» shows the switch "Пропускати Ґ". When it is on, the cursor jumps over «ґ»: the student does not press it, and it is not a mistake. The browser keeps the choice for all lessons.
- **Results:** characters per minute, words per minute, accuracy, time, most frequent mistakes, 0–3 stars.
- **Large mode** for younger students.
- **Works on phones:** the on-screen keys can be tapped. Such a result is marked `input: "touch"`, so your app can choose not to grade it. In the studio a lesson tapped on a phone keeps its stars and opens the next lesson; only the key statistics and the certificate need a real keyboard.
- **Full course:** 28 Ukrainian lessons (home row, top row, bottom row, apostrophe, comma, digits, punctuation, texts) and 19 English lessons. Each lesson adds a few keys and uses only keys learned before; the tests check this.
- **Progress in the browser:** stars per lesson, the next lesson opens after the previous one, a "Continue" button, and a heat map of the keys with the most mistakes.
- **Adaptive practice:** a fresh exercise from the keys the student knows, with more words that contain their weak keys.
- **Three typing games:** *Letterfall* (letters fall from the sky, press the key before a letter lands), *Balloons* (words float up, type a word to pop its balloon) and *Клавішне королівство* (a real-time strategy game: words over the mine, the forest and the castle are orders; type them to gather gold and wood, hire warriors and archers, build a tower and cast a shield, hold the castle against goblins until dawn, or send warriors to break the goblin camp and win earlier). The games keep a high score.
- **Duel against another person:** `DuelGame` puts two castles on one road; both players type the same words, and warriors march on the other castle. The host page relays keys through its server (each key stamped with a tick) and the component plays them in lockstep, so both browsers see the same battle. The forge (three levels) gives warriors more hit points and a harder blow and opens archers that march on the road; a click on the round button of a label gives that order another word (the key `skipN` goes through the relay like any other key). Game words never have «ґ», which many keyboards lack. Both kingdom games draw gold, wood and time in a bar inside the canvas and can go full screen. `?duel=1` in the demo plays it against a bot with an in-page relay.
- **Deterministic strategy core:** the kingdom runs in fixed 50 ms ticks with a seeded random kept in the state, so the same seed and keys replay the same game. Sprites: [Tiny Swords (Update 010)](https://pixelfrog-assets.itch.io/tiny-swords) by Pixel Frog, CC0.
- **Keyboard shortcuts:** a tab with 11 lessons on Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+A, Ctrl+Z / Ctrl+Y, Home/End, Ctrl+arrows, Shift-selection, Ctrl+Backspace, Ctrl+S/F/P and Ctrl+B/I/U. Three kinds of tasks: press the shortcut (matched by the physical key, so it works in the Ukrainian layout), edit a text in a real text field with shortcuts (copy a word, move a word, undo a deletion; the trainer checks the text and that the keys were pressed, not the mouse), and a quiz for the shortcuts the browser or Windows keeps for itself (Ctrl+W, Ctrl+T, Alt+Tab, Win+L…), which a page cannot catch and so are never pressed. A Mac gets Cmd and Option instead of Ctrl. Compact keyboards (75%, laptops) often lack Home, End or Delete: tasks with those keys show an Fn tip and a "no such key" button that skips the step without a mistake, so three stars stay reachable. Stars go to the lesson records of the progress under `hk-…` ids, so a host that keeps the progress on its server keeps them too.
- **Speed test and certificate:** a 1- or 3-minute test. A result above a level (Bronze 60 cpm / 90%, Silver 100 / 94%, Gold 150 / 96%, Platinum 220 / 98%) gives an A4 certificate with the student name, to print or save as PDF.
- **Framework-free core:** lessons, layouts and scoring are pure functions you can reuse with any UI.

## Installation

The package ships as TypeScript source and is compiled by your app's bundler (Vite, webpack, etc.). Install it straight from GitHub and pin a commit:

```bash
npm install github:zavada123/edu-typing#<commit>
```

Peer dependencies: `react` and `react-dom` 19 or newer.

## Usage

### The whole trainer

```tsx
import { TypingStudio } from "edu-typing"

<TypingStudio
  issuer="EduProstir"
  studentName="Олена Петренко"
  storageKey={`edu-typing:${studentId}`}
  onCertificate={(certificate) => saveToStudentAccount(certificate)}
/>
```

Tabs: lessons, games, keyboard shortcuts, and the speed test with a certificate. Progress is kept in `localStorage` under `storageKey`. `onCertificate` gets the level, speed, accuracy, date and the number printed on the certificate, so your app can keep a list of certificates for the student. `onProgressChange` gets the whole progress after each change, so your app can keep it on its server; on another device, join the saved copy with the one in the browser with `mergeProgress(local, saved)` (from `edu-typing/core`), write it to `localStorage` under `storageKey`, and mount the studio again.

A link to one lesson or game: pass `initialPlace={parseStudioPlace(location.search)}`, and in `onPlaceChange` write `formatStudioPlace(place)` to the address (delete the other names of `PLACE_PARAMS` first). The parameters are `?lesson=<lesson id>`, `?game=<letterfall|balloons|kingdom>`, `?hotkeys=<shortcut lesson id>`, `?tab=hotkeys` and `?tab=test`; the lesson map has none. For example `/typing?lesson=uk-home-3`. A linked lesson opens even when it is still locked on the lesson map.

### One lesson

```tsx
import { TypingTrainer, lessons } from "edu-typing"

<TypingTrainer
  lesson={lessons[0]}
  large
  onComplete={(report) => saveGrade(report)}
/>
```

The `report` passed to `onComplete`:

```json
{
  "lessonId": "uk-home-1",
  "cpm": 74, "wpm": 14.8, "accuracy": 96.2,
  "mistakes": 2, "mistakesByChar": { "а": 2 },
  "chars": 47, "durationMs": 38112,
  "passed": true, "stars": 2,
  "input": "keyboard"
}
```

### iframe

No React? Embed the hosted demo and listen for the result:

```html
<iframe src="https://zavada123.github.io/edu-typing/?embed=1&lesson=uk-home-1&large=1"></iframe>
<script>
  window.addEventListener("message", (e) => {
    if (e.data?.type === "edu-typing:result") saveGrade(e.data.report)
  })
</script>
```

| Query parameter | Description |
|---|---|
| `embed=1` | Hide the demo header and lesson picker |
| `lesson=<id>` | Open this lesson |
| `large=1` | Large mode |

### Write a lesson

A lesson is a `Lesson` object (see `src/core/lessons.ts`):

```ts
import type { Lesson } from "edu-typing/core"

const lesson: Lesson = {
  id: "uk-home-2",
  layout: "uk",
  title: "Основний ряд: В і Л",
  hint: "Середні пальці лежать на В і Л.",
  text: "ввв ллл вл лв ава оло вал лав",
  goal: { minCpm: 40, minAccuracy: 90 },
  newKeys: "вл"
}
```

Stars: one for meeting the goal, one more for 1.5× the goal speed, and one more for 98% accuracy or better. The test suite checks that every lesson can be typed on its layout and that home-row lessons stay within ФІВА ОЛДЖ.

## API

| Entry point | Contents |
|---|---|
| `edu-typing` | `TypingStudio`, `TypingTrainer`, `HotkeysView`, `HotkeyTrainer`, `TypingTest`, `CourseView`, `LetterfallGame`, `BalloonsGame`, `KingdomGame`, `DuelGame`, `CertificateView`, `Keyboard`, `useProgress`, and everything from the core |
| `edu-typing/core` | `units`, `lessons`, `LAYOUTS` (`UK`, `EN`), `findKey`, `isWrongLayout`, the session functions (`createSession`, `press`, `stop`, `result`), `score`, progress (`recordLesson`, `weakKeys`, `heatByCode`, `isUnlocked`), generated texts (`practiceLesson`, `testText`), certificate levels (`LEVELS`, `certificateLevel`), and the game state machines. No React |

### `<TypingTrainer>` props

| Prop | Type | Description |
|---|---|---|
| `lesson` | `Lesson` | The exercise to type |
| `onComplete` | `(report: Report) => void` | Called when the student finishes the text |
| `large` | `boolean` | Bigger text and keys for younger students. Default `false` |
| `timeLimitMs` | `number` | Timed run: ends when the time is up, even in the middle of the text |
| `heat` | `ReadonlyMap<string, number>` | Error rate 0–1 by key code, painted on the keyboard |

### `Report`

| Field | Description |
|---|---|
| `lessonId` | Id of the lesson |
| `cpm`, `wpm` | Correct characters per minute; words per minute (1 word = 5 characters) |
| `accuracy` | Share of correct presses, 0–100 |
| `mistakes`, `mistakesByChar` | Total mistakes and mistakes per expected character |
| `chars`, `durationMs` | Characters typed and time taken |
| `passed`, `stars` | Whether the lesson goal was met, and 0–3 stars |
| `input` | `"keyboard"` or `"touch"` (tapped on screen) |

## Development

```bash
npm install
npm run dev        # demo at http://localhost:5173
npm test           # Vitest
npm run build      # type check and build the demo into dist/
```

Every push to `main` runs the tests and deploys the demo to GitHub Pages: see the [workflow runs](https://github.com/zavada123/edu-typing/actions/workflows/pages.yml).

## License

The code is [MIT](LICENSE). The sprites of «Клавішне королівство» in [`src/ui/kingdom/art/`](src/ui/kingdom/art/LICENSE.md) are from [Tiny Swords (Update 010)](https://pixelfrog-assets.itch.io/tiny-swords) by Pixel Frog, the old version the author publishes as «TS_old version_CC0 Licensed»: public domain (CC0 1.0), not under the MIT licence. The newer Tiny Swords Free Pack 2025 may not be redistributed and is not used here.
