FULL BODY ROTATION • V4 BETA 3 • TEST REPOSITORY ONLY

Update the existing Full-Body-Rotation-Beta repository, not the original tracker.
1. In the installed Beta app, Settings > Export JSON backup. Keep this file safe.
2. Extract this ZIP. Upload all 12 files at repository root (do not upload a nested folder).
3. Commit changes, wait for GitHub Pages deployment, then reopen the Beta app.
   The header should say V4 BETA 3. If needed, refresh the page in Chrome and
   reopen the installed app. Do not clear browsing/site data.
4. Settings > Timer sounds: test Get ready, Work, Rest, Next exercise,
   Strength rest done and Session complete. Test in Beeps mode first.
   Select Voice/Both/Silent and adjust volume or vibration as desired.
5. Start a short HIIT test. Verify 5 seconds of prep, distinct work/rest cues,
   pause/resume and guide behavior, save and check History/Trends.
6. Keep your production tracker unchanged until the beta is accepted.

Storage: same key fullBodyRotationBetaV4 and version 2 backup format as Beta 2.
No automatic reset; migration adds alert preferences and prep/checkpoint fields.
Conditioning and strength metrics remain separate. Exercise performance charts
count only explicitly completed efforts; interval-elapsed values are targets.
Existing saved sessions are not changed. Device storage is local; backup regularly.

The 6 distinct tone patterns work through Web Audio. Voice uses device speech
synthesis; installed offline voices, vibration and wake lock vary by browser.
Android may suspend web app audio/timers in the background. The app uses timestamps
and pauses when a transition was missed; reopen and explicitly resume.
Do not depend on alerts while the device is locked.

Tested with simulated time and DOM/audio mocks: tone schedules, prep, interval
transitions, EMOM, fixed rounds, AMRAP, freestyle, guide pause, data and recovery.
Real Samsung playback, visual layout, installation and offline cache need
on-device acceptance testing. No external exercise demonstration links were added.
