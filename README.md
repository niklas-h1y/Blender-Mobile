# Blender Lite

Touch-first React + Three.js modeling PWA. GitHub Pages serves the root static app; Capacitor stages the same assets into `www/` for Android packaging.

## Web / PWA
Serve the repository root over localhost or HTTPS. Enable **GitHub Actions** as the Pages deployment source in Settings → Pages. The service worker immediately activates updates and caches the local app shell plus ESM modules after they are fetched. First launch requires network access so CDN dependencies can be cached; a completely cold offline install is not possible with CDN imports.

## Android debug APK
Every push to `main` runs `.github/workflows/android.yml`: it installs Capacitor, stages the web assets, generates the native Android project, syncs assets, builds a debug APK, and uploads it as `blender-lite-android-debug`.

## Touch controls
Tap the left toolbar to choose Select / Move / Rotate / Scale, toggle Multi-Select, and choose Vertex / Edge / Face in Edit Mode. The bottom touch bar repeats common transform and history actions. Drag empty viewport space to orbit; OrbitControls provides two-finger pan/zoom. Gizmo drags suspend OrbitControls.

## Mesh data
Editable topology is stored as unique shared vertices and polygon face index lists in `src/engine/meshData.js`.
