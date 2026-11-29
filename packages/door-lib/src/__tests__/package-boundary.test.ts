import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  dirname,
  extname,
  join,
  normalize,
  relative,
  resolve,
  sep,
} from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, it } from "node:test";

type PackageJson = {
  peerDependencies?: Record<string, string>;
  peerDependenciesMeta?: Record<string, { optional?: boolean }>;
  exports?: {
    [path: string]:
      | string
      | {
          types?: string;
          import?: string;
          require?: string;
        };
  };
};

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const distRoot = join(packageRoot, "dist");
const dist = (...parts: string[]) => join(distRoot, ...parts);
const bannedPackages = ["react", "react-dom", "@react-three/fiber"] as const;
const textOutputExtensions = new Set([".js", ".cjs", ".mjs", ".ts", ".cts"]);

const importSpecifierPattern =
  /(?:\b(?:import|export)\b(?:\s+type)?(?:[^"']*?\sfrom)?\s*["']([^"']+)["']|import\s*\(\s*["']([^"']+)["']\s*\)|require\(\s*["']([^"']+)["']\s*\)|\/\/\/\s*<reference\s+(?:path|types)=["']([^"']+)["']\s*\/>)/g;

const packageJson = () =>
  JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")) as PackageJson;

const formatOutputPath = (path: string) => relative(packageRoot, path);

const isInsideDist = (path: string) =>
  path === distRoot || path.startsWith(`${distRoot}${sep}`);

const isTextOutputFile = (path: string) => {
  if (path.endsWith(".d.ts") || path.endsWith(".d.cts")) return true;
  return textOutputExtensions.has(extname(path));
};

const collectImportSpecifiers = (source: string) =>
  Array.from(source.matchAll(importSpecifierPattern)).flatMap((match) => {
    const specifier = match[1] ?? match[2] ?? match[3] ?? match[4];
    return specifier ? [specifier] : [];
  });

const collectRelativeImports = (source: string) =>
  collectImportSpecifiers(source).filter((specifier) => specifier.startsWith("."));

const withKnownExtensions = (path: string) => {
  if (existsSync(path)) return [path];

  const extension = extname(path);
  const candidates =
    extension === ".js"
      ? [path.replace(/\.js$/, ".d.ts")]
      : extension === ".cjs"
        ? [path.replace(/\.cjs$/, ".d.cts")]
        : [".js", ".cjs", ".mjs", ".d.ts", ".d.cts"].map(
            (knownExtension) => `${path}${knownExtension}`
          );

  return candidates.filter(existsSync);
};

const collectOutputGraph = (entry: string, seen = new Set<string>()) => {
  const candidates = withKnownExtensions(entry);

  assert.notEqual(
    candidates.length,
    0,
    `Expected package output graph file to exist: ${formatOutputPath(entry)}`
  );

  for (const candidate of candidates) {
    const normalized = normalize(candidate);

    assert.equal(
      isInsideDist(normalized),
      true,
      `Expected output graph to stay inside dist: ${formatOutputPath(normalized)}`
    );

    if (seen.has(normalized)) continue;

    seen.add(normalized);

    if (!isTextOutputFile(normalized)) continue;

    const source = readFileSync(normalized, "utf8");

    for (const relativeImport of collectRelativeImports(source)) {
      collectOutputGraph(join(dirname(normalized), relativeImport), seen);
    }
  }

  return seen;
};

const referencesPackage = (specifier: string, packageName: string) =>
  specifier === packageName || specifier.startsWith(`${packageName}/`);

const collectBannedReferences = (file: string) => {
  if (!isTextOutputFile(file)) return [];

  const source = readFileSync(file, "utf8");

  return collectImportSpecifiers(source).flatMap((specifier) =>
    bannedPackages
      .filter((packageName) => referencesPackage(specifier, packageName))
      .map((packageName) => ({
        file: formatOutputPath(file),
        packageName,
        specifier,
      }))
  );
};

const assertOutputGraphReactFree = ({
  label,
  entries,
}: {
  label: string;
  entries: string[];
}) => {
  const outputGraph = new Set<string>();

  for (const entry of entries) {
    assert.equal(
      existsSync(entry),
      true,
      `Expected fresh package build output: ${formatOutputPath(entry)}`
    );
    collectOutputGraph(entry, outputGraph);
  }

  const bannedReferences = Array.from(
    new Map(
      Array.from(outputGraph)
        .flatMap(collectBannedReferences)
        .map((reference) => [
          `${reference.file}:${reference.packageName}:${reference.specifier}`,
          reference,
        ])
    ).values()
  )
    .sort((left, right) =>
      `${left.file}:${left.specifier}`.localeCompare(
        `${right.file}:${right.specifier}`
      )
    );

  assert.equal(
    bannedReferences.length,
    0,
    [
      `Expected the ${label} output graph to be React-free, but found package references:`,
      ...bannedReferences.map(
        ({ file, packageName, specifier }) =>
          `- ${file} imports ${specifier} (${packageName})`
      ),
    ].join("\n")
  );
};

describe("package boundary", () => {
  it("ships no media files or assets dependency in the main package", () => {
    const files = readdirSync(distRoot, { recursive: true }).map(String);
    assert.deepEqual(files.filter(file => /\.(png|webp|mp3|glb)$/.test(file)), []);
    const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
    assert.equal(manifest.dependencies?.["retro-horror-door-assets"], undefined);
    for (const file of files.filter(file => /\.(js|cjs|ts|cts)$/.test(file))) {
      const source = readFileSync(dist(file), "utf8");
      assert.doesNotMatch(source, /["']#door-assets["']/);
      assert.deepEqual(
        collectImportSpecifiers(source).filter(specifier =>
          referencesPackage(specifier, "retro-horror-door-assets")
        ),
        [],
        `${file} must inline asset modules and declarations`
      );
    }
    assert.match(readFileSync(dist("index.d.ts"), "utf8"), /assetBaseUrl\?: string/);
  });
  it("does not publish the removed React adapter or its peer dependencies", () => {
    const manifest = packageJson();

    for (const packageName of bannedPackages) {
      assert.equal(
        manifest.peerDependencies?.[packageName],
        undefined,
        `Expected ${packageName} to be absent after removing the React adapter`
      );
    }

    assert.equal(manifest.exports?.["./react"], undefined);
    assert.equal(existsSync(dist("react.js")), false);
    assert.equal(existsSync(dist("react.cjs")), false);
  });

  it("exports read-only resolved set metadata without exposing profile selection", async () => {
    const library = await import(pathToFileURL(dist("index.js")).href);
    const preset = library.getDoorEntrancePreset("biohazard-1996-a01-iron-door-leave");
    const metadata = library.getDoorEntranceAnimationSet(preset);
    assert.equal(metadata.id, "1996-single-wide-swing-advance");
    assert.ok(Object.isFrozen(metadata));
    assert.equal("profile" in metadata, false);
    assert.equal("getAnimationSetProfile" in library, false);
    const declarations = readFileSync(dist("index.d.ts"), "utf8");
    assert.match(declarations, /animationSet\?: DoorAnimationSetId/);
    assert.match(declarations, /getDoorEntranceAnimationSet/);
  });

  it("keeps the root package entry React-free by default", () => {
    assertOutputGraphReactFree({
      label: "root package entry",
      entries: [
        dist("index.js"),
        dist("index.cjs"),
        dist("index.d.ts"),
        dist("index.d.cts"),
      ],
    });
  });

  it("publishes the vanilla entry", () => {
    const vanillaExport = packageJson().exports?.["./vanilla"];

    assert.equal(typeof vanillaExport, "object");
    if (!vanillaExport || typeof vanillaExport !== "object") return;

    assert.equal(vanillaExport?.types, "./dist/vanilla.d.ts");
    assert.equal(vanillaExport?.import, "./dist/vanilla.js");
    assert.equal(vanillaExport?.require, "./dist/vanilla.cjs");
  });

  it("publishes the preset registry from the root entry", () => {
    const declaration = readFileSync(dist("index.d.ts"), "utf8");

    assert.match(declaration, /doorEntrancePresets/);
    assert.match(declaration, /getDoorEntrancePreset/);
    assert.match(declaration, /resolveDoorEntrancePresetSelection/);
    assert.match(declaration, /DoorEntrancePresetId/);
    assert.doesNotMatch(declaration, /doorEntranceVariants/);
    assert.doesNotMatch(declaration, /getDoorEntranceVariant/);
  });

  it("publishes model attribution with copied runtime model assets", () => {
    const attribution = readFileSync(dist("ATTRIBUTION.md"), "utf8");

    assert.match(attribution, /door_knob\.glb/);
    assert.match(attribution, /pipotgrz1885/);
    assert.match(attribution, /Creative Commons Attribution 4\.0/);
    assert.match(attribution, /https:\/\/creativecommons\.org\/licenses\/by\/4\.0\//);
  });

  it("keeps the vanilla renderer limited to the door and its handle", () => {
    const source = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.doesNotMatch(source, /addFrame/);
    assert.doesNotMatch(source, /new THREE\.BoxGeometry\(5\.2, 0\.08, 4\)/);
  });

  it("keeps vanilla hinge geometry aligned with the original door behavior", () => {
    const source = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(source, /width: 3,\s+height: 6,\s+pivotX: -1\.5/);
    assert.match(source, /hingeSide === "right"/);
    assert.match(source, /pivotX: 1\.5,\s+doorCenterX: -1\.5/);
    assert.match(source, /width: 3,\s+height: 6,\s+pivotX: -3/);
    assert.match(source, /width: 3,\s+height: 6,\s+pivotX: 3/);
    assert.match(source, /const maxAngle = Math\.PI \/ 2/);
    assert.match(
      source,
      /const singleRotationDirection = this\.activeSingleHingeSide === "right" \? 1 : -1/
    );
    assert.match(source, /new THREE\.PlaneGeometry\(leafWidth, height, 1, this\.compactWindowLayout \? 20 : 1\)/);
    assert.match(source, /compactWindowTextureV\(uv\.getY\(index\)\)/);
    assert.doesNotMatch(source, /DOOR_FACE_INSET/);
    assert.doesNotMatch(source, /width: 1\.48/);
  });

  it("preserves authored back texture orientation", () => {
    const source = readFileSync(join(packageRoot, "src", "vanilla.ts"), "utf8");
    const sceneSource = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(
      source,
      /mirrorBackTextureX:\s*shouldMirrorBackTextureX\(/
    );
    assert.match(
      source,
      /resolvedSurfaceTextureUrls\.backTextureUrl !==\s*resolvedSurfaceTextureUrls\.frontTextureUrl/
    );
    assert.match(sceneSource, /if \(mirrorTextureX\) mirrorPlaneTextureX\(front\.geometry\);/);
    assert.match(sceneSource, /if \(mirrorBackTextureX\) mirrorPlaneTextureX\(back\.geometry\);/);
    assert.doesNotMatch(sceneSource, /;\s*mirrorPlaneTextureX\(back\.geometry\);\s*back\.position/s);
  });

  it("does not create fallback handle geometry for handle-free presets", () => {
    const source = readFileSync(join(packageRoot, "src", "vanilla.ts"), "utf8");
    const sceneSource = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(source, /hasHandle:\s*Boolean\(activeDoorPreset\.handleProfileId\)/);
    assert.match(sceneSource, /if \(!hasHandle\) return pivot;/);
  });

  it("keeps procedural round-knob fallback geometry for missing imported models", () => {
    const source = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(source, /handleProfileId === "knob-round"/);
    assert.match(source, /new THREE\.SphereGeometry\(/);
    assert.match(source, /new THREE\.CylinderGeometry\(/);
  });

  it("keeps procedural handle fallback materials aged and non-glowing", () => {
    const source = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(source, /createAgedHandleMaterial/);
    assert.doesNotMatch(source, /new THREE\.PointLight\("#ff8844"/);
  });

  it("mounts handles on both door faces at the same physical x position", () => {
    const source = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(source, /const KNOB_HANDLE_EDGE_INSET = 0\.2/);
    assert.match(source, /const frontHandleGroup = this\.createHandleGroup/);
    assert.match(source, /const backHandleGroup = this\.createHandleGroup/);
    assert.match(source, /face: "front"/);
    assert.match(source, /face: "back"/);
    assert.match(
      source,
      /const handleEdgeInset = this\.compactWindowLayout\s*\? width \* 0\.04\s*: this\.clocktower \? width \* 0\.09 : KNOB_HANDLE_EDGE_INSET/
    );
    assert.match(source, /Math\.sign\(handleX\) \*\s*\(width - handleEdgeInset\)/);
    assert.match(
      source,
      /handleGroup\.position\.set\(\s*resolvedHandleX,\s*this\.clocktower \? 0 : -0\.02,\s*face === "front" \? DOOR_DEPTH \+ DOOR_SURFACE_OFFSET : -DOOR_SURFACE_OFFSET\s*\)/
    );
    assert.match(source, /if \(face === "back"\) handleGroup\.rotation\.y = Math\.PI/);
  });

  it("applies knob-specific transforms to imported round-knob models", () => {
    const source = readFileSync(join(packageRoot, "src", "renderer", "scene.ts"), "utf8");

    assert.match(
      source,
      /mountImportedHandle\(handleEntry,\s*handleModelUrl,\s*side === "left",\s*handleProfileId\)/
    );
    assert.match(source, /handleProfileId === "knob-round"\s*\?\s*Math\.PI \/ 2/);
    assert.match(source, /const IMPORTED_HANDLE_SURFACE_EMBED = 0\.006/);
    assert.match(source, /const IMPORTED_KNOB_MODEL_SCALE = 0\.45/);
    assert.match(
      source,
      /handleProfileId === "knob-round"\s*\?\s*IMPORTED_KNOB_MODEL_SCALE/
    );
    assert.match(source, /const importedBounds = new THREE\.Box3\(\)\.setFromObject\(wrapper\)/);
    assert.match(
      source,
      /wrapper\.position\.z \+= -importedBounds\.min\.z - IMPORTED_HANDLE_SURFACE_EMBED/
    );
  });

  it("keeps the full vanilla output graph React-free", () => {
    assertOutputGraphReactFree({
      label: "vanilla",
      entries: [
        dist("vanilla.js"),
        dist("vanilla.cjs"),
        dist("vanilla.d.ts"),
        dist("vanilla.d.cts"),
      ],
    });
  });
});
