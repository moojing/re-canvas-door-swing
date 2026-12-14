import { loadAntiquePull } from '@/dev/antiquePullModel';
import diamondUrl from '@/dev/antique/relief-v9.png';
import carvingUrl from '@/dev/antique/relief-v8.png';
import atlasUrl from '@/dev/antique/faces-v7.png';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import SampleHeader from '@/components/SampleHeader';
import { createAntiquePullLeaf } from '@/dev/antiquePullDoor';
import { wideSwingSingleDoor1996Profile as profile } from '../../../door-lib/src/core/animationStyles.ts';
import { sampleProfileState } from '../../../door-lib/src/core/profileState.ts';

export default function DevAntiquePullDoor() {
  const target = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const playing = useRef(false);
  const inspection = useRef(false);
  const reverse = useRef(false);
  const [finish, setFinish] = useState('暗酒紅 · 菱格');
  const switchFace = useRef<((name: string) => void) | null>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inspect, setInspect] = useState(false);
  const [back, setBack] = useState(false);
  const seek = (value: number) => { playing.current = false; progressRef.current = value; setProgress(value); };

  useEffect(() => {
    const host = target.current;
    if (!host) return;
    let alive = true;
    let frame = 0;
    let previous = 0;
    let hinge: THREE.Group | undefined;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050403');
    const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.58;
    host.append(renderer.domElement);
    const key = new THREE.DirectionalLight(0xffe2bb, 1.5);
    key.position.set(-3, 4, 6);
    const fill = new THREE.DirectionalLight(0xc3cfff, 0.55);
    fill.position.set(3, 1, -5);
    const ambient = new THREE.HemisphereLight(0xc6b9a7, 0x30211c, 0.65);
    scene.add(key, fill, ambient);
    let dark = true;
    const generator = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = generator.fromScene(room);
    scene.environment = environment.texture;
    room.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.geometry.dispose();
        (Array.isArray(node.material) ? node.material : [node.material]).forEach(m => m.dispose());
      }
    });
    generator.dispose();
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 4;
    controls.maxDistance = 16;
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const textures = new Set<THREE.Texture>();
    const disposeScene = (object: THREE.Object3D) => object.traverse(node => {
      if (!(node instanceof THREE.Mesh)) return;
      node.geometry.dispose();
      (Array.isArray(node.material) ? node.material : [node.material]).forEach(material => {
        Object.values(material).forEach(value => { if (value instanceof THREE.Texture) textures.add(value); });
        material.dispose();
      });
    });
    Promise.all([
      loadAntiquePull(new GLTFLoader()),
      new THREE.TextureLoader().loadAsync(atlasUrl),
      new THREE.TextureLoader().loadAsync(carvingUrl),
      new THREE.TextureLoader().loadAsync(diamondUrl),
    ]).then(([gltf, atlas, carving, darkMap]) => {
      darkMap.encoding = THREE.sRGBEncoding;
      darkMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      textures.add(darkMap);
      carving.encoding = THREE.sRGBEncoding;
      carving.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      textures.add(carving);
      if (!alive) { disposeScene(gltf.scene); atlas.dispose(); textures.forEach(t => t.dispose()); return; }
      atlas.encoding = THREE.sRGBEncoding;
      textures.add(atlas);
      const front = atlas.clone();
      front.repeat.set(0.5, 1);
      front.needsUpdate = true;
      const backMap = front.clone();
      backMap.offset.x = 0.5;
      backMap.needsUpdate = true;
      const assembly = createAntiquePullLeaf(gltf.scene, front, backMap, carving);
      switchFace.current = (name) => {
        dark = name === '暗酒紅 · 菱格';
        assembly.setCarved(name !== '八角方結');
        assembly.setFinish(dark ? darkMap : null);
        key.color.set(dark ? 0xffc6bb : 0xffe2bb);
        if (dark) key.position.set(-2.5, 5, 5);
        else key.position.set(-3, 4, 6);
        fill.intensity = dark ? 0.32 : 0.55;
        ambient.intensity = dark ? 0.48 : 0.65;
      };
      switchFace.current('暗酒紅 · 菱格');
      hinge = assembly.hinge;
      // The cloned assembly owns the geometry; release original imported materials/maps.
      gltf.scene.traverse(node => {
        if (!(node instanceof THREE.Mesh)) return;
        (Array.isArray(node.material) ? node.material : [node.material]).forEach(material => {
          Object.values(material).forEach(value => { if (value instanceof THREE.Texture) value.dispose(); });
          material.dispose();
        });
      });
      scene.add(hinge);
      setReady(true);
    }).catch(() => { if (alive) setFailed(true); });
    let wasInspecting = false;
    let wasReverse = false;
    const render = (now: number) => {
      const delta = previous ? Math.min(now - previous, 100) : 0;
      previous = now;
      if (playing.current) {
        progressRef.current = Math.min(1, progressRef.current + delta / profile.durationMs);
        setProgress(progressRef.current);
        if (progressRef.current === 1) playing.current = false;
      }
      const state = sampleProfileState(profile, progressRef.current);
      if (hinge) hinge.rotation.y = state.doorAngle * Math.PI / 2;
      controls.enabled = inspection.current;
      if (inspection.current) {
        if (!wasInspecting || wasReverse !== reverse.current) {
          camera.position.set(reverse.current ? -3.5 : -2.5, 0.5, reverse.current ? -9 : 9);
          controls.target.set(0, 0, 0);
        }
        controls.update();
      } else {
        const portraitScale = Math.max(1, 0.65 / camera.aspect);
        camera.position.fromArray(state.cameraPosition);
        camera.position.z *= portraitScale;
        camera.lookAt(new THREE.Vector3(...state.cameraTarget));
      }
      wasInspecting = inspection.current;
      wasReverse = reverse.current;
      // Let the carving catch more light as the camera moves in.
      const near = THREE.MathUtils.smoothstep(7 - camera.position.length(), 0, 2.7);
      key.intensity = dark ? 1.05 + 0.85 * near : 1.5;
      renderer.toneMappingExposure = dark ? 0.50 + 0.19 * near : 0.58;
      renderer.render(scene, camera);
      // Inspection keeps the final open state visible for checking the reverse/edge.
      renderer.domElement.style.opacity = String(inspection.current ? 1 : 1 - state.fadeOut);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      alive = false;
      switchFace.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      disposeScene(scene);
      textures.forEach(t => t.dispose());
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <main className="min-h-screen bg-[#070504] px-5 py-8 text-[#e9dfcd] sm:px-10">
    <SampleHeader />
    <Link className="mt-6 inline-block text-sm text-[#d69a4b]" to="/dev/handles/antique-pull">← 返回把手</Link>
    <h1 className="mt-5 font-[Georgia,serif] text-3xl">暗紅雕花門 · 做舊黃銅拉把</h1>
    <p className="mt-2 text-sm text-[#aa9f90]">本機試作 · 1996 單門開啟動畫 · 原創門面與固定式豎把</p>
    <div className="mt-4 flex gap-2" role="group" aria-label="門面比較">
      {['暗酒紅 · 菱格', '麥穗星花', '八角方結'].map(next => (
        <button key={String(next)} disabled={!ready} aria-pressed={next === finish}
          className="border border-[#805d37] px-3 py-1.5 text-sm aria-pressed:bg-[#cf9c58] aria-pressed:text-black"
          onClick={() => {
            switchFace.current?.(next);
            setFinish(next);
            if (progressRef.current === 1) seek(0);
            if (reverse.current) { reverse.current = false; setBack(false); }
          }}>
          {next}
        </button>
      ))}
    </div>
    <div ref={target} className="relative mt-3 h-[58vh] min-h-[420px] overflow-hidden border border-[#4b3928] bg-black" aria-label="Door animation preview" />
    {!ready && <p role="status" className="mt-2">{failed ? '模型或貼圖載入失敗，請重新整理。' : '載入門與把手…'}</p>}
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button disabled={!ready} className="border border-[#8a6036] px-4 py-2 disabled:opacity-40" onClick={() => {
        inspection.current = false; setInspect(false);
        if (progressRef.current >= 1) seek(0);
        playing.current = !playing.current;
      }}>播放／暫停</button>
      <button className="border border-[#8a6036] px-4 py-2" onClick={() => seek(0)}>重設</button>
      <button aria-pressed={inspect} className="border border-[#8a6036] px-4 py-2" onClick={() => {
        playing.current = false; inspection.current = !inspection.current; setInspect(inspection.current);
      }}>旋轉檢視</button>
      <button aria-pressed={back} className="border border-[#8a6036] px-4 py-2" onClick={() => {
        playing.current = false; inspection.current = true; setInspect(true);
        reverse.current = !reverse.current; setBack(reverse.current);
      }}>正面／背面</button>
      <span className="text-sm text-[#aa9f90]">{Math.round(progress * 100)}%</span>
    </div>
    <input aria-label="動畫進度" className="mt-4 w-full accent-[#c7954e]" type="range" min="0" max="1" step="0.001" value={progress} onChange={event => seek(Number(event.target.value))} />
    <p className="mt-2 text-xs text-[#aa9f90]">旋轉檢視可拖曳與縮放；把手固定隨門移動。此頁尚未納入正式門款。</p>
  </main>;
}
