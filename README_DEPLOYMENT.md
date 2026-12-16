# ALSKwela JHS LS2 Science - GitHub Pages Deployment

Extra practice in v4.2.0 adds 8 illustrated questions in practice.html. The offline page saves the last responses separately on this device. Sets A–C, random trials, scores and reports remain unchanged. Reserve LS2-JHS-121, LS2-JHS-122, LS2-JHS-123, LS2-JHS-124, LS2-JHS-125, LS2-JHS-126, LS2-JHS-127, LS2-JHS-128 for these items when preparing future sets.

Bank 1.0.3 updates LS2-JHS-046, LS2-JHS-007, LS2-JHS-047, LS2-JHS-013, LS2-JHS-053, LS2-JHS-106, LS2-JHS-067, LS2-JHS-108, LS2-JHS-072, LS2-JHS-114, LS2-JHS-073, LS2-JHS-037, LS2-JHS-039, LS2-JHS-120. New attempts use the approved curriculum alignment. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

## Illustrated reviewer v4.2.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Science reviewer v4.2.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Check for updates** on the home screen to check manually. If **Reload reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

App name: **JHS ALS A&E Reviewer LS 2 - Science**
Home Screen label: **JHS A&E LS2 Science**

## Publish an approved release

1. Run `python tools/validate_bank.py` here. Check the illustrated items in practice, review, print and the downloaded study PDF.
2. Use the existing [JHS LS2 Science repository](https://github.com/rantimbol-hue/alskwela-ls2-science-reviewer-jhs) and its main branch. Keep the manifest identity, scope, icons, bank folder and Pages path intact.
3. Verify the public build in report-v3-check.json, then open the [reviewer](https://rantimbol-hue.github.io/alskwela-ls2-science-reviewer-jhs/) and check the offline confirmation. Test a saved trial before and after reconnecting.

## Install and test offline (Android)

1. Open the Pages link directly in Chrome while online, not just in Glide's embedded view.
2. Refresh once and check for the offline confirmation mentioning airplane mode.
3. Use Chrome's menu > **Install app** or **Add to Home Screen**. A Chrome shortcut may still function offline if cached.
4. Turn on airplane mode, open the Home Screen app/shortcut, take a practice trial and export a PDF report.
5. If caching fails, confirm all required files exist in the repository root; load online and refresh again.

## Student privacy and maintenance

The 120 foundation items are embedded in index.html. Progress stays in the phone's browser storage; nothing is uploaded to a teacher dashboard. The PDF is generated locally. Do not clear site data or uninstall before downloading reports from unfinished trials. Teacher validation, item analysis, and real-device testing are required before release.
