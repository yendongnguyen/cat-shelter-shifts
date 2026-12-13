# Cat Shelter Shifts

A mobile app for scheduling the volunteers of a small cat shelter. Graded React Native project, Product Design and Development, Savonia UAS, autumn 2026. Author: Dong Nguyen (IT24SP).

Look: light page with white cards, title in the middle of the header, orange for actions, soft pastel tiles for the kinds of shift, drawn cat faces for each cat, a round profile picture for each persona, the Poppins font, and a large-text setting (on for the retired volunteer).

The app shows only what is new: your own next shift with a status ("As usual"), the changes to the regular weekly schedule, and handover notes between shifts.

## Screens

- **Changes** (home): my next shift on top, then every change of the week. Open shifts have a "Take" button, or a lock when training is missing.
- **Shift details**: handover note from the previous shift, cat notes, a note for the next shift. A vet trip shows the cat, carrier, clinic and "Open in Maps".
- **My shifts**: my shifts of the week with "I can't come" and a confirmation.

The chip in the top-right corner switches between the five personas (P1–P5), so every persona can be tested without a login. The data is hard-coded in `src/data.js`; there is no backend. Every UI element has its ID and requirements in a comment, for example `{/* UI-4 → R7 */}`.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the camera (iPhone) or Expo Go (Android). Press `w` to open the web version.

## Files

- `App.js` – state, header, persona switcher, tabs, confirmation
- `src/data.js` – personas, shifts, changes, cat notes, handover notes (all made up)
- `src/logic.js` – status, change text, missing training
- `src/screens/` – the three screens
- `src/ui.js` – shared styles, status words and buttons
