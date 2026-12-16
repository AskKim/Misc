# Windows wrapper: fresh-eyes notes (Bo), 2026-12-15

Notes only, from a read of `desktop-wrapper/` and the two Windows state pages on `origin/main` `d95ede00`.
Nothing was built, run or measured. Bea is reading the same code; compare before turning any of this into work.

## 1. HIGH - the loopback OAuth redirect has no listener

`desktop-wrapper/src-tauri/src/lib.rs` injects `http://127.0.0.1:45871/oauth/callback` into
`window.__PEDIGREE_DESKTOP_CONFIG__` at startup. Both app call sites (`src/utils/googleCalendarClient.ts`
and `src/storage/cloudAppFolderSync.ts`) only read that string. Nothing in `desktop-wrapper/` binds a socket
on `127.0.0.1:45871` or handles a request to that path.

So a system-browser sign-in redirects to a closed port. Kim registering the URI on the Google client is
necessary and will not be enough.

Options, cheapest first: bind a small local HTTP listener that takes `code` and `state`, checks the state,
hands the code to the main window through an event, shows a plain "sign-in finished, you can close this"
page and exits; or use a custom scheme deep link instead of loopback; either way add a plain error page for
a refused or expired code.

## 2. MEDIUM - the print window boots the whole app

`bridge_print_document` builds its window with `WebviewUrl::App("index.html")`, then waits for
`PageLoadEvent::Finished` and evaluates a script that does `document.write` and calls `window.print()` after
250 ms. The app therefore boots in the print window (storage, reminders, updaters) and is then wiped. The
timer also races a slow boot: a heavy start can print before the document is written.

Cheaper and safer: a blank local page for print windows, with the document passed in on load.

## 3. LOW-MEDIUM - `safe_file_name` allows names Windows refuses

`safe_file_name` strips `/`, `\` and NUL only. Windows also refuses `:`, `*`, `?`, `"`, `<`, `>`, `|`, a
trailing dot or space, and device names (`CON`, `PRN`, `AUX`, `NUL`, `COM1`..). A save name carrying a clock
time is a plausible keeper export.

Not a defect claim yet: measure the names the app actually passes before calling it one.

## 4. LOW - two prints in the same millisecond

The print window label is `print-<millis>`, and a label that already exists is closed first. Two prints in
the same millisecond would close the earlier window, possibly mid-dialog. A counter fixes it.

## Not checked

Runtime behaviour on Windows (print, folder picker, OCR, camera, Back), the MSI/NSIS contents, and the
`.msi` WiX version workaround. All of that needs a real launch.
