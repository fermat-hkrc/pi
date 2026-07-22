/**
 * Registry for startup assets embedded into a compiled binary.
 *
 * Populated only by the Bun compile entrypoint (src/bun/embedded-startup-assets.ts,
 * evaluated before config.ts); never populated under Node/npm installs. Consumers
 * resolve from DISK FIRST and fall back to the embedded copy only when the disk
 * file is absent, so release trees and piConfig forks that ship a customized
 * package.json or theme beside the executable behave exactly as before. The
 * embedded copies make the NAKED executable boot: startup no longer requires
 * package.json or theme/ next to the binary (#5108), and survives execPath
 * resolving away from the install dir (#6900).
 */

export interface EmbeddedStartupAssets {
	/** Parsed package.json (name / version / piConfig). */
	packageJson?: unknown;
	/** Built-in theme JSON by name ("dark", "light"). */
	builtinThemes?: Record<string, unknown>;
}

let assets: EmbeddedStartupAssets = {};

/** Called once by the Bun compile entrypoint, before config.ts evaluates. */
export function registerEmbeddedStartupAssets(embedded: EmbeddedStartupAssets): void {
	assets = embedded;
}

/** Embedded parsed package.json — undefined outside a compiled binary. */
export function getEmbeddedPackageJson(): unknown {
	return assets.packageJson;
}

/** Embedded built-in theme JSON by name — undefined outside a compiled binary. */
export function getEmbeddedBuiltinTheme(name: string): unknown {
	return assets.builtinThemes?.[name];
}
