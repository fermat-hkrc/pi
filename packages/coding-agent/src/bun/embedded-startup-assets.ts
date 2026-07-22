/**
 * Embed the startup-critical assets into the compiled binary so the NAKED
 * executable boots (#5108, #6900): without this, startup hard-fails on
 * package.json (config.ts module scope) and theme/dark.json (initTheme)
 * when the binary is shipped without its surrounding release tree, or when
 * process.execPath resolves away from the install dir (glibc-runner/ld.so).
 *
 * JSON imports with `type: "json"` are bundled as parsed values by both Bun
 * and tsc (module NodeNext) — no filesystem read at runtime. Only the Bun
 * entrypoint evaluates this module, before config.ts; Node/npm installs keep
 * resolving from disk. Disk still wins when the file exists (piConfig forks
 * that ship a customized package.json / theme beside the binary keep working).
 *
 * Deliberately NOT embedded: export-html templates, docs, examples, the
 * announcement png — missing ones degrade a feature, not startup, and they
 * keep the release-tree layout as their single source.
 */
import packageJson from "../../package.json" with { type: "json" };
import { registerEmbeddedStartupAssets } from "../embedded-startup.ts";
import themeDark from "../modes/interactive/theme/dark.json" with { type: "json" };
import themeLight from "../modes/interactive/theme/light.json" with { type: "json" };

registerEmbeddedStartupAssets({
	packageJson,
	builtinThemes: { dark: themeDark, light: themeLight },
});
