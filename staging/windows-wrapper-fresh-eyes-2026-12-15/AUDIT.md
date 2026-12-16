# Windows installer Phase 1 handoff: fresh-eyes audit, part 2 (Bo), 2026-12-15 21:20

Read of the whole handoff on `origin/main` `95093e723`: the shell files, the workflow, the app-side
changes and the state page. Notes only, nothing run, no code changed.

## What looks right (app side matches the shell)

- Redirect URI resolution in `src/utils/googleCalendarClient.ts` and `src/storage/cloudAppFolderSync.ts`
  picks the desktop loopback URI only when the Tauri host is present, and only after validating it.
  Browser behaviour is unchanged.
- Install prompts hidden in the shell: `PwaInstallBanner.tsx:76`, `PWAInstallButton.tsx:36`,
  `BackupInstallShortcutsSection.tsx:72,91`.
- Reminders: the invoke shape `plugin:notification|is_permission_granted`, `request_permission`,
  `notify { options: { title, body } }` matches the Tauri v2 notification plugin. `notification:default`
  is in `capabilities/default.json`.
- The four invoke argument names are camelCase on the JS side and snake_case on the Rust side; Tauri
  v2 maps them, so export, print, storage and open-external arg names line up.
- `initPwaUpdater` returns before `registerSW` in the shell (`pwaUpdateManager.ts:414`).
- Workflow: builds the PWA at `--base=/`, `frontendDist: ../../dist` points at the right folder, three
  artifacts uploaded, nothing published.

## Findings (worst first)

1. HIGH, now confirmed on both sides: desktop sign-in cannot complete and it takes the app window with it.
   - App side: `googleCalendarClient.ts:483` and `cloudAppFolderSync.ts:720` both use
     `window.location.assign(authUrl)`. In the Windows shell the main webview itself navigates to Google.
     Google then sends that window to `http://127.0.0.1:45871/oauth/callback`.
   - Shell side: nothing listens on the port (part 1 note), and there is no route to hand a code and
     state back into the app. The Android wrapper has `OAUTH_RESULT` and `nativeOAuth.ts`; the desktop
     side has no equivalent envelope.
   - Result: the keeper lands on a refused-connection page in the app window. App gone until reopened.
     Google Calendar, Google Drive folder and Microsoft/OneDrive folder sign-in are all dead in the shell.
   - Kim registering the URI is still needed and is not enough. Fix shape: open the system browser
     (`bridge_open_external` already allows https), a listener in the shell that binds the loopback port,
     captures code and state, and pushes the result into the main webview (event or command, state still
     checked against the pending record); or move the desktop to a redirect that lands back on a page the
     shell serves. Do not start Phase 2 before this works.
   - The Microsoft/OneDrive provider shares the same redirect URI, so its app registration needs the URI too.
   - Google side: a Web application client may register an http loopback URI (localhost and 127.0.0.1 are
     exempt from Google's HTTPS and raw-IP rules). Fixed port 45871 will clash if another program holds it.

2. MEDIUM: the print window boots the whole app (`WebviewUrl::App("index.html")`), and that second webview
   shares the same origin storage (SQLite WASM on OPFS, IndexedDB) with the main window. So a print can
   hit the one-owner database lock or show a recovery screen, and it flashes the full app before printing.
   A blank local page for the print window fixes both.

3. MEDIUM: Save dialog cancel reads as a failed save. `bridge_export_binary` returns
   `{ "ok": false, "error": "Save dialog canceled" }` and the adapter maps any `ok:false` to an error
   result. In a browser, cancel is not observable and shows nothing. Check the callers: cancel should be a
   quiet no-op.

4. LOW-MEDIUM: `safe_file_name` strips only `/`, `\` and NUL. Windows also refuses `: * ? " < > |`, a
   trailing dot or space, and device names (CON, NUL, ...). Measure the names the app actually passes
   (export filenames) before calling it a defect; the guard is cheap either way.

5. LOW: print window label `print-<millis>`; two prints in the same millisecond close the earlier window.
   Also check whether the window-state plugin records each `print-*` label in its state file (grows with
   every print); it may need a skip rule.

6. CHECK: `vite-plugin-pwa` is configured with no `injectRegister`, so the default `auto` applies. If that
   injects a `registerSW` script into `dist/index.html`, the worker would register in the shell even
   though `initPwaUpdater` returns early. Look in the built `dist/index.html` for a registration script.

7. CHECK: `checkForPwaUpdateNow` still runs in the shell and fetches `version.json` from the shell origin;
   the update-available path has no installer until Phase 3. Make sure the Check for update button and any
   update notice do not offer something the shell cannot do yet.

8. LOW: `tauri.conf.json` sets `csp: null` and `withGlobalTauri: true`. Fine for embedded local content;
   note it and revisit before any remote page can load in the main window.

9. LOW: `bridge_storage_op` writes `data` as text even when the adapter has base64-encoded a Uint8Array
   (the Electron adapter sets `dataEncoding: 'base64'`). The storage bridge is only called when
   `requiresIosStorageBridge`, so this is dormant, but the Tauri adapter advertises the bridge as present.
