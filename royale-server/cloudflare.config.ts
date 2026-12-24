import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "mathsland-royale-ws",
    entrypoint,
    compatibilityDate: "2026-12-24",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
        headSamplingRate: 0.25,
        persist: true,
      },
    },
    env: {
      ROYALE_ROOM: bindings.durableObject({
        worker: "mathsland-royale-ws",
        exportName: "RoyaleRoom",
      }),
    },
    exports: {
      RoyaleRoom: exports.durableObject({
        storage: "sqlite",
      }),
    },
  },
});
