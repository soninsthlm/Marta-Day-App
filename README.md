# Marta's day

<img src="img/marta-day-icon-1024.png" alt="Marta's day icon" width="120">

A phone-first daily tracker for Marta, our Maine Coon kitten: meals, water, litter, play, brushing, pee and poop, a calm-night check, weekly care (ears, eyes, nails, full litter change, weigh-in) and photos per task.

## Live version

The shared, live version is the Claude artifact:
**https://claude.ai/artifact/6s2R3BFkdJpYU3RpsaXQcb**

Open it there, signed in to Claude, to log together with Ema and Son. That is the version to use day to day.

## What works outside Claude

This repo holds the same `index.html` as a copy. It relies on Claude's artifact platform for two things:

| Feature | In Claude | Opened from this repo |
|---|---|---|
| Shared log (`days` collection, synced between Son and Ema) | Yes | No: saves on this device only (localStorage) |
| Photo uploads per task (`/_blob/...`) | Yes | No: photo buttons are hidden |
| Tasks, timers, Due/Next chips, history, weekly care | Yes | Yes |

So a GitHub Pages or local copy works as a single-phone tracker, but does not share data with the live app.

## Files

- `index.html`: the whole app (HTML, CSS and JS in one file)
- `img/marta-window.jpg`: hero photo
- `img/marta-star.jpg`: empty-state photo
- `img/marta-day-icon-1024.png`: app icon

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```
