# HSK policy sync

Use the current extracted HSK package on your Windows development PC with Node.js 18 or newer. Close editors that are writing to the app. Extract WMOL-HSK-Policies.zip in a separate folder. Open UPDATE-HSK.cmd and select WIRE-HSK.cmd in the HSK package. The tool uses the launcher to locate the files. It never runs the launcher.

- UPDATED means the two source files were written and reread. CURRENT means the same text was found in both files.
- STOP means the tool could not complete the update. Keep the original backups. Only the plain status report HSK-POLICY-STATUS.txt is meant for sharing.
- Each public page is checked separately. OPEN means a page could not be confirmed. Rerunning the tool repeats the checks.
- To undo the update before making further edits, run `UPDATE-HSK.cmd restore` from Command Prompt in the tool folder and select the same package. The tool will preserve later changes if the files differ.

The tool uses the December 28, 2026 HSK site copy at [the policy commit](https://github.com/s632061/WMOL/commit/21a6b6dcc27644d2e7ec0d664e1101513719fb77). It checks for mobile/lib/hsk-policies.ts and desktop/preview.tsx together and supports literal policy strings, section lists and simple records. Unexpected structures can require a different update. Keep the backups under %LOCALAPPDATA%\WMOL\HSK-Policy-Backups. The tool reads three public website URLs without sending source files or credentials.

Before distributing a build, run the existing app checks and verify that Terms of Use and Privacy Policy open and scroll on iOS, Android, Windows and macOS. Check guest and signed-in entry points. Confirm the revision date and account deletion instructions. The tool leaves build checks, manifests, installers, signed apps, billing and authentication settings alone.
