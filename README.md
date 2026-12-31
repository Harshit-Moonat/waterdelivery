# Order Book (Android app)

## Get the APK (no Android Studio needed)
1. Create a free account at github.com and a new repository (name: order-book, Private is fine).
2. Click "uploading an existing file", drag in everything from this folder (including the hidden .github folder), then Commit.
   If .github is missing in the repo, click Add file > Create new file, type `.github/workflows/build.yml` as the name, and paste the contents of that file.
3. Open the Actions tab. Wait 5 to 10 minutes for "Build APK" to show a green tick. A red cross means send the log to Claude.
4. Click the finished run, scroll to Artifacts, download OrderBook-APK (a zip), unzip it, and open app-debug.apk on your phone.
5. Allow "Install unknown apps" for your browser or Files app when asked.

## Updating
Upload the changed files to the same repository. A new APK builds automatically.
Install over the old app; your data stays.
