## SailTrack

SailTrack is a small browser-based sailing companion for timing sailing sessions and checking local wind and tide conditions. Please note that it is incomplete and still being worked on.

## Features

- **Sail timer:** Start and stop a session timer, review previous session durations, and keep track of your longest session.
- **Conditions:** View current wind speed and gusts in knots, along with predicted tide information for the configured sailing location.
- **Dashboard:** See your longest recorded session at a glance.

Session history and the longest-session record are saved in your browser's local storage. They are stored on the current browser and device, not in a cloud account.

The conditions page currently uses a fixed location (Riverside Yacht Club) and retrieves weather and marine forecasts from the Open-Meteo APIs. You need an internet connection to load those forecasts.

## Run locally

This is a static website with no build step or package installation required. From the project directory, start a local web server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Project structure

- `index.html` — dashboard
- `pages/sailtimer.html` — sailing session timer and history
- `pages/conditions.html` — wind and tide conditions
- `js/` — page behavior and shared time-formatting utility
- `styles.css` — shared styles
