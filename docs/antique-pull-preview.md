# Antique pull development preview

Run `npm run dev` with local assets. Open the prototype from `/dev/animations` or visit `/dev/doors/antique-pull`. The preview samples the existing 1996 wide single swing. Both fixed pulls travel on the latch stile. Use inspection mode to orbit or inspect the reverse after the animation fades.

The sample includes three original imagegen textures under `packages/sample/src/dev/antique`. The v7 atlas supplies both faces and plain wood for the edges. The v8 and v9 reliefs support the wheat and dark diamond finishes. The default diamond uses warm grazing light, deep red ridges and muted brass.

A clean checkout uses a procedurally turned brass pull. For local inspection only, place a compatible upright GLB in `packages/sample/local-models/antique-pull-handle.glb` before starting Vite. Move any older private models out of `public/local-models` first because Vite copies public files into builds. Use `?pull=turned` to view the included grip even with a local model installed. The private model has no verified redistribution license and must stay out of Git and published builds.

This development experiment adds no catalog preset or Phase 1 completion. Run the geometry checks from the repository root with

```sh
node --experimental-strip-types --import ./packages/door-lib/src/__tests__/asset-loader.mjs --test packages/sample/src/dev/antiquePullDoor.test.ts
```

![Default finish with the included grip](antique-pull-preview.png)
