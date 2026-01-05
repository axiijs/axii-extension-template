import { atom, createElement, createRoot, RenderContext } from "axii";
import "./style.css";

export function App({}, { createElement }: RenderContext) {
  const counter = atom(0);

  return (
    <div class="min-h-screen bg-black px-6 py-10">
      <div class="space-y-2">
        <p class="text-xs uppercase tracking-[0.3em] text-indigo-200/80">
          Axii Extension
        </p>
        <h1 class="text-3xl font-semibold text-white">Hello Axii</h1>
        <p class="text-sm text-slate-300">
          Tailwind v4 is wired up. Tap the button to update the counter.
        </p>
      </div>
      <div class="flex items-center justify-between rounded-xl py-4 text-lg font-semibold text-indigo-200">
        <span>Clicks</span>
        <span class="text-2xl text-white">{counter}</span>
      </div>
      <button
        class="rounded-md bg-white/90 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition"
        onclick={() => counter(counter.raw + 1)}
      >
        +1
      </button>
    </div>
  );
}

createRoot(document.getElementById("app")!).render(<App />);
