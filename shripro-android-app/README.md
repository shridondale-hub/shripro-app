# SHRIPRO TRADERS — Open-Source Android APK (GitHub Actions)

This project builds a clean, watermark-free Android `.apk` for **https://shriprotraders.great-site.net/** directly in the cloud using **GitHub Actions** (NO Android Studio or Java needed on your PC!).

## Features
- Opens **SHRIPRO TRADERS** full-screen with Brand Navy (`#042C71`) status bar & Orange (`#F9690E`) progress bar
- Real **SHRIPRO** launcher icon
- Native **WhatsApp (`wa.me`)**, **Phone Dialer (`tel:`)**, and **Email (`mailto:`)** links
- Hardware **Back** button navigation
- Cookies & `sessionStorage` enabled (works smoothly with InfinityFree)
- Offline retry screen

## How to Build Your Free APK (3 Minutes)
1. Go to **https://github.com/new** and create a new **Public** repository named `shripro-app`.
2. Extract this zip on your PC, then upload **all files & folders** (including `.github/workflows/build-apk.yml`) to the repository.
   *(Tip: To upload the hidden `.github` folder cleanly, drag-and-drop the extracted files inside GitHub's "uploading an existing file" page, or push via Git.)*
3. Open the **Actions** tab in your GitHub repository → wait ~2 minutes for **"Build SHRIPRO Android APK"** to turn green ✅.
4. Click the finished workflow run → scroll to **Artifacts** → download **`SHRIPRO-TRADERS-APK`** (extract the zip inside to get `app-debug.apk` and install on any Android phone!).
