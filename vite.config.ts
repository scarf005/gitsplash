import { defineConfig } from "vite-plus"
import solid from "vite-plugin-solid"
import devtools from "solid-devtools/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [solid(), devtools()],
  fmt: { semi: false, printWidth: 100 },
  lint: { options: { typeAware: true, typeCheck: true } },
  staged: { "*": "vp check --no-error-on-unmatched-pattern" },
})
