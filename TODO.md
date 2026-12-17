# SailTrack TODO

Reviewed December 16, 2026 against `a490b95`. No open GitHub issues or pull requests found.

## Start here

- [ ] **Handle location failures on Conditions.** In [conditions.js](js/conditions.js), `locError` only updates the heading. Give all four readings a visible unavailable state and offer a retry. Test denial, timeout and a browser without geolocation. A successful retry should populate the same page.
- [ ] **Keep the timer accurate in the background.** [sailtimer.js](js/sailtimer.js) counts interval callbacks. Record the start time and calculate elapsed seconds on each update and again on Stop. Simulate a 90-second gap between callbacks and verify that history and the longest-session record both show 00:01:30 on a fresh profile.
- [ ] **Prevent missing tide data from producing false peaks.** In [getTides](js/conditions.js), require three finite heights before comparing neighbors. Show “Unavailable” for each missing prediction. Check that `[null, 1, 0]` yields no peak, `[0, 1, 0]` yields one, and a flat forecast leaves neither field blank.

## Other confirmed gaps

- [ ] **Handle failed requests independently.** Add HTTP status checks, response validation and error handling to `getLocName` and `getTides` in [conditions.js](js/conditions.js). Block each request separately and verify that the other readings still load and the location heading never stays on “Fetching”.
- [ ] **Use the sailing location’s time zone.** [conditions.js](js/conditions.js) parses local forecast strings in the device’s time zone. Compare absolute timestamps and label estimates with the forecast zone in [conditions.html](pages/conditions.html). Changing the device zone should leave the same upcoming high and low selected.
- [ ] **Protect saved sessions.** Guard storage access in [sailtimer.js](js/sailtimer.js) and [index.js](js/index.js). With invalid JSON or blocked storage, the timer should still run and the dashboard should still fetch wind. Warn when saving fails and preserve unreadable history for recovery.
- [ ] **Update location documentation and remove debug logs.** [README.md](README.md) still describes a fixed club. Explain browser permission, which services receive coordinates, and what happens on denial. Remove raw coordinates and forecast dumps from [conditions.js](js/conditions.js). Verify the description against both permission flows.

## Suggested improvements

- [ ] **Add a manual sailing location.** Follow the existing TODO in [conditions.js](js/conditions.js). Share the selected location across both pages via [utils.js](js/utils.js). Reset the tide search on every refresh. Verify that switching between two ports updates all readings and that users can return to GPS.
- [ ] **Resume interrupted sessions.** After the timer fix, persist the active start time. Start a session, visit Conditions, return and reload. Stopping should save exactly one entry with the full duration.
- [ ] **Add repeatable regression checks.** Cover the cases above with mocked coordinates, time and forecast responses. Include zero knots, a one-hour rollover and repeated Start clicks. Document how to run the checks offline in [README.md](README.md).
