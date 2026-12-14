import { Link } from "react-router-dom";
import {
  doorAnimationConfigs,
  doorEntrancePresets,
} from "retro-horror-door";
import SampleHeader from "@/components/SampleHeader";
import { catalogPresets, presetsForAnimation } from "@/dev/animationPresets";
import PresetAnimationPreview from "./PresetAnimationPreview";

const DevAnimationList = () => (
  <main className="min-h-screen bg-[#070504] px-5 py-10 text-[#e9dfcd] sm:px-8 lg:px-10">
    <SampleHeader />
    <p className="mt-10 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#c58a45]">
      Developer verify
    </p>
    <h1 className="mt-3 font-[Georgia,serif] text-4xl text-[#f1e7d6]">
      Animations
    </h1>
    {import.meta.env.DEV && import.meta.env.VITE_DOOR_ASSET_MODE !== "cdn" && (
      <section aria-label="本機試作" className="mt-8 border border-[#5f4933]/60 bg-[#0c0907] p-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#c98d48]">本機試作</p>
        <Link
          to="/dev/doors/antique-pull"
          className="mt-3 block font-[Georgia,serif] text-xl text-[#eee2d0] hover:text-[#f0bd78]"
        >
          暗紅雕花門 · 做舊黃銅拉把 →
        </Link>
        <p className="mt-2 text-sm text-[#aa9f90]">1996 單門開啟 · 可播放、旋轉與檢查正反面</p>
      </section>
    )}
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {doorAnimationConfigs.map((animation) => {
        const presets = presetsForAnimation(animation.id, catalogPresets(doorEntrancePresets));
        const preview = presets[0];
        return (
          <li key={animation.id}>
            <Link
              to={`/dev/animations/${animation.id}`}
              state={{ from: "/dev/animations" }}
              className="flex h-full flex-col overflow-hidden border border-[#5f4933]/60 bg-[#0c0907] hover:border-[#c98d48]"
            >
              <div className="relative h-56 overflow-hidden border-b border-[#5f4933]/45 bg-[#090705]">
                {preview ? (
                  <PresetAnimationPreview preset={preview} progress={0.4} />
                ) : (
                  <p className="flex h-full items-center justify-center px-4 text-sm text-[#aa9f90]">
                    No published presets
                  </p>
                )}
              </div>
              <span className="flex items-end justify-between gap-3 p-5">
                <span>
                  <span className="block font-[Georgia,serif] text-xl text-[#eee2d0]">
                    {animation.label}
                  </span>
                  <span className="mt-1 block font-mono text-xs text-[#a89d8e]">
                    {animation.id}
                  </span>
                </span>
                <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-[#c98d48]">
                  {presets.length} {presets.length === 1 ? "door" : "doors"}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </main>
);

export default DevAnimationList;
