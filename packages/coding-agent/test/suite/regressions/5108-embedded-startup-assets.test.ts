import { describe, expect, it } from "vitest";
import {
	getEmbeddedBuiltinTheme,
	getEmbeddedPackageJson,
	registerEmbeddedStartupAssets,
} from "../../../src/embedded-startup.ts";

// #5108/#6900: a naked compiled binary must boot without package.json / theme/
// beside the executable. The Bun entrypoint registers embedded copies before
// config.ts evaluates; consumers fall back to them only when the disk file is
// absent. This covers the registry contract; the end-to-end naked-binary boot
// is exercised by running the compiled binary from an empty directory.

describe("regression #5108: embedded startup assets registry", () => {
	it("is empty until the Bun entrypoint registers (Node/npm installs read disk only)", () => {
		expect(getEmbeddedPackageJson()).toBeUndefined();
		expect(getEmbeddedBuiltinTheme("dark")).toBeUndefined();
	});

	it("returns the registered package.json and built-in themes", () => {
		registerEmbeddedStartupAssets({
			packageJson: { name: "@earendil-works/pi-coding-agent", version: "9.9.9" },
			builtinThemes: { dark: { name: "dark" }, light: { name: "light" } },
		});
		expect((getEmbeddedPackageJson() as { version?: string }).version).toBe("9.9.9");
		expect((getEmbeddedBuiltinTheme("dark") as { name?: string }).name).toBe("dark");
		expect(getEmbeddedBuiltinTheme("nonexistent")).toBeUndefined();
		// restore the empty state for other tests in this process
		registerEmbeddedStartupAssets({});
	});
});
