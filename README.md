# Marta's day

<img src="img/marta-day-icon-1024.png" alt="Marta's day icon" width="120">

A phone-first daily tracker for Marta, our Maine Coon kitten: meals, water, litter, play, brushing, pee and poop, a calm-night check, a care list with icons (ears, eyes, nose, teeth, nails, catnip, full litter change, weigh-in, vaccination, vet check-up, deworming, flea and tick, medicine) and photos per task.

## Live version

The shared, live version is the Claude artifact:
**https://claude.ai/artifact/6s2R3BFkdJpYU3RpsaXQcb**

Open it there, signed in to Claude, to log together with Ema and Son. That is the version to use day to day.

## What works outside Claude

This repo holds a copy of the app, published with GitHub Pages at
**https://soninsthlm.github.io/Marta-Day-App/**

The copy matches the live artifact except for three additions that only switch on outside Claude: it installs to the Home Screen (`manifest.webmanifest`, icons), works offline (`sw.js`), and links back to the shared log in Claude so nobody logs in the wrong place by mistake.

It relies on Claude's artifact platform for two things:

| Feature | In Claude | Opened from this repo |
|---|---|---|
| Shared log (`days` collection, synced between Son and Ema) | Yes | No: saves on this device only (localStorage) |
| Photo uploads per task (`/_blob/...`) | Yes | No: photo buttons are hidden |
| Tasks, timers, Due/Next chips, history, care list | Yes | Yes |

So on its own a GitHub Pages or local copy is a single-phone tracker. Connect it to the Google Sheet (below) and it shares ticks with Ema and with the Claude app.

## Google Sheet sync

The Google Sheet "Marta's day log" is the shared hub for both links. Its **Sync** tab holds one row per day and item (Date, Key, Value, By, Updated, Activity, Type, Group). For each day and item the newest row wins, so an untick is a row with an empty value. The **Log**, **Days** and **Care** tabs are built from it with formulas, so don't sort or edit the Sync tab by hand.

- **GitHub Pages app**: talks to the sheet through a small Apps Script web app, `sheet-sync/Code.gs`. It syncs when the app opens, a few seconds after each tick, and every minute while it's open. Ticks made offline sync when the sheet is reachable again.
- **Claude app**: keeps its instant shared log, and also syncs with the sheet through the Google Sheets connector of whoever opens it (every two minutes and after each tick). Without the connector it works as before, and the next person who opens it with the connector syncs the sheet.
- Synced: daily ticks, care ticks, weight and the day's note, for the last 60 days. Photos stay in Claude.

One-time setup for the GitHub Pages app:

1. Open the sheet, then **Extensions > Apps Script**. Replace the code with `sheet-sync/Code.gs` and save.
2. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Allow the access Google asks for.
3. Copy the web app link (it ends in `/exec`).
4. In the app, scroll to **Google Sheet sync**, paste the link and tap **Connect**. Do the same on Ema's phone.

Keep the link private: anyone who has it can add ticks. If it leaks, make a new deployment and archive the old one under **Deploy > Manage deployments**.

On iPhone, add the GitHub Pages copy to the Home Screen (Share, then Add to Home Screen). Safari can clear saved data for websites you haven't opened in a while, and a Home Screen app keeps it.

## Files

- `index.html`: the whole app (HTML, CSS and JS in one file)
- `img/marta-window.jpg`: hero photo
- `img/marta-star.jpg`: empty-state photo
- `img/marta-day-icon-1024.png`: app icon
- `img/icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: Home Screen icons
- `manifest.webmanifest`: makes the GitHub Pages copy installable
- `sheet-sync/Code.gs`: Apps Script that lets the GitHub Pages copy read and write the Google Sheet
- `sw.js`: makes the GitHub Pages copy work offline. Bump `V` whenever the file list changes

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```
