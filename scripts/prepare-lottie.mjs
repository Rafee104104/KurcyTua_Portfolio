import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const runtime = createRequire(require.resolve("@lottiefiles/dotlottie-react"));
const bundledWasm = join(
  dirname(runtime.resolve("@lottiefiles/dotlottie-web")),
  "dotlottie-player.wasm",
);
const target = new URL("../public/animations/", import.meta.url);

await mkdir(target, { recursive: true });
await copyFile(bundledWasm, new URL("player.wasm", target));
