#!/usr/bin/env node
// Must evaluate before config.ts: registers the embedded package.json + themes
// that let the naked compiled binary boot without its release tree (#5108, #6900).
import "./embedded-startup-assets.ts";
import { registerBunOAuthFlows } from "@earendil-works/pi-ai/bun-oauth";
import { APP_NAME } from "../config.ts";

process.title = APP_NAME;
process.emitWarning = (() => {}) as typeof process.emitWarning;

registerBunOAuthFlows();

import { restoreSandboxEnv } from "./restore-sandbox-env.ts";

restoreSandboxEnv();

await import("./register-bedrock.ts");
await import("../cli.ts");
