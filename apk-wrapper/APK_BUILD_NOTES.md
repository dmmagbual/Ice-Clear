# ICE MASTER APK Build Notes

The website is already installable as a PWA. To create a real Android APK/AAB later:

## Option A: Trusted Web Activity / Bubblewrap

Best when the site is hosted online with HTTPS.

1. Host `ice-master-next` on HTTPS.
2. Install Bubblewrap on a machine with Android Studio/JDK.
3. Generate the TWA project from the hosted manifest.
4. Sign the APK/AAB with the ICE MASTER keystore.
5. Upload to Play Store or distribute the APK.

## Option B: Capacitor

Best if you want an Android WebView app bundled with the web files.

From this folder:

```bash
npm run init:capacitor
npm run add:android
npm run sync
npm run open:android
```

Then build the APK/AAB from Android Studio.

## Needed later

- Final app name and package id
- Final logo/icon
- Hosted URL or bundled web choice
- Android signing keystore
- Privacy policy URL
- Google Play developer account, if publishing publicly
