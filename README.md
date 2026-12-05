# Blender Lite

A touch-first 3D modeling progressive web app built with React and Three.js. It runs directly from GitHub Pages using browser-native ES modules and CDN imports—no build step required.

## Run locally

Serve the repository root with any static HTTP server (service workers require localhost or HTTPS), then open the served page. For example: `python -m http.server 8000`.

## Deploy to GitHub Pages

The included GitHub Actions workflow deploys the repository root to GitHub Pages on pushes to `main`. Enable **GitHub Actions** as the Pages build and deployment source in repository Settings → Pages.

## MVP controls

- Add meshes from the header; select objects from the Outliner.
- Switch Object/Edit Mode. In Edit Mode choose Vertex, Edge, or Face selection.
- Select a transform tool (G / R / S) and drag its gizmo; touch orbit and pinch zoom are supported.
- Export the selected object as GLB or OBJ.

Mesh topology is stored as unique indexed vertices and polygon face index lists in `src/engine/meshData.js`.