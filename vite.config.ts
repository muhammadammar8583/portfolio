// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     VITE_* env injection, @ path alias, React/TanStack dedupe, error logger plugins, and
//     sandbox detection (port/host/strictPort).
// nitro is disabled (nitro: false): this project deploys to Netlify via
// @netlify/vite-plugin-tanstack-start, not to Lovable's own Cloudflare Worker hosting.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin-tanstack-start";

export default defineConfig({
  nitro: false,
  plugins: [
    netlify({
      // This project has no netlify/edge-functions: skip that emulation, which
      // shells out to a bundled Deno CLI and errors on "--allow-scripts" during
      // local dev (Deno 2.9.8 + this edge-bundler version don't agree on it).
      dev: { edgeFunctions: { enabled: false } },
    }),
  ],
});
