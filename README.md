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

So a GitHub Pages or local copy works as a single-phone tracker, but does not share data with the live app.

On iPhone, add the GitHub Pages copy to the Home Screen (Share, then Add to Home Screen). Safari can clear saved data for websites you haven't opened in a while, and a Home Screen app keeps it.

## Files

- `index.html`: the whole app (HTML, CSS and JS in one file)
- `img/marta-window.jpg`: hero photo
- `img/marta-star.jpg`: empty-state photo
- `img/marta-day-icon-1024.png`: app icon
- `img/icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: Home Screen icons
- `manifest.webmanifest`: makes the GitHub Pages copy installable
- `sw.js`: makes the GitHub Pages copy work offline. Bump `V` whenever the file list changes

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```
