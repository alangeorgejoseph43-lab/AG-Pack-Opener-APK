# AG Pack Opener (by AGJ)

3D football pack-opening game. HTML5 + Three.js, packaged as an Android app with Capacitor.

## Get the APK (easiest, no installs)
1. Create a free GitHub account and a new repository.
2. Upload ALL files from this folder (keep the `.github` folder).
3. Open the repo -> **Actions** tab -> **Build AG Pack Opener APK** -> wait ~5 minutes.
4. Download `AG-Pack-Opener-APK` from the finished run, unzip it, and install `app-debug.apk` on your phone (allow "Install unknown apps").

## Build locally (Android Studio)
    npm install
    node build.mjs
    npx cap sync android
    npx cap open android      # then Build > Build APK(s)

## Play in browser
Open `www/index.html` in Chrome.

## Edit the game
Edit `src/game.js`, `style.css`, `index.html`, then run `node build.mjs && npx cap sync android`.
