import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import { createHash } from "node:crypto";
import path from "node:path";
import vinext from "vinext";
import { defineConfig } from "vite";
import { patchCssModules } from "vite-css-modules";

export default defineConfig({
  optimizeDeps: {
    include: ["hoist-non-react-statics"],
    exclude: ["react-minolith", "@emotion/react"],
  },
  environments: {
    client: {
      optimizeDeps: {
        exclude: ["react-minolith", "@emotion/react"],
      },
    },
  },
  build: {
    cssMinify: false,
    sourcemap: false,
  },
  plugins: [
    patchCssModules({ exportMode: "default" }),
    vinext({
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
  css: {
    modules: {
      generateScopedName(name: string, filename: string) {
        const relativePath = path
          .relative(import.meta.dirname, filename.replace(/\?.*$/, ""))
          .replaceAll("\\", "/");
        return `_${name}_${createHash("sha256").update(relativePath).digest("hex").slice(0, 7)}`;
      },
    },
  },
});
