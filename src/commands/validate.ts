import fs from "fs/promises";
import { constants as fsConstants } from "fs";
import path from "path";
import * as ui from "../ui/index.js";
import { adapters } from "../adapters/index.js";
import { getVersion } from "../version.js";
import { getConfigManager } from "./_shared.js";
import { commandExistsOnPath } from "../utils/exec.js";

export async function validateCommand(options?: { strict?: boolean }): Promise<boolean> {
  const timer = ui.startTimer();
  const configManager = getConfigManager();

  let healthy = true;
  let activeProfile = "default";

  try {
    const existing = await configManager.read();
    activeProfile = existing.activeProfile || "default";
  } catch {
    // Ignore - config read errors are reported in the validation block below.
  }

  console.log(ui.format.brandHeader(getVersion(), activeProfile));
  ui.header("Validating synctax configuration...");

  let config: any;
  try {
    config = await configManager.read();
    ui.success("Config is readable and schema-valid.", { indent: 2 });
  } catch (error: any) {
    ui.error(`Config is unreadable or invalid: ${error?.message || String(error)}`);
    console.log(ui.format.summary(timer.elapsed(), "validation complete"));
    return false;
  }

  if (!config.profiles?.[config.activeProfile]) {
    ui.error(`Active profile \"${config.activeProfile}\" does not exist.`);
    healthy = false;
  } else {
    ui.success(`Active profile \"${config.activeProfile}\" exists.`, { indent: 2 });
  }

  for (const [id, clientConfig] of Object.entries<any>(config.clients || {})) {
    if (!clientConfig?.enabled) continue;

    const adapter = adapters[id];
    if (!adapter) {
      ui.error(`Enabled client \"${id}\" has no adapter implementation.`);
      healthy = false;
      continue;
    }

    const spin = ui.spinner(`Detecting ${adapter.name}...`);
    try {
      const detected = await adapter.detect();
      if (!detected) {
        spin.fail(`${adapter.name} not detected.`);
        healthy = false;
      } else {
        spin.succeed(`${adapter.name} detected.`);
      }
    } catch (error: any) {
      spin.fail(`${adapter.name} detection failed: ${error?.message || String(error)}`);
      healthy = false;
    }
  }

  const mcpEntries = Object.entries<any>(config.resources?.mcps || {});
  const mcpResults = await Promise.all(
    mcpEntries.map(async ([name, server]) => {
      const exists = await commandExistsOnPath(server.command);
      const errors: string[] = [];
      if (!exists) {
        errors.push(`MCP "${name}" command not found on PATH: ${server.command}`);
      }

      for (const [envKey, envValue] of Object.entries<string>(server.env || {})) {
        if (!envValue?.startsWith("$")) continue;
        const envName = envValue.replace(/^\$/, "");
        if (!process.env[envName]) {
          errors.push(`MCP "${name}" env "${envKey}" references missing ${envName}.`);
        }
      }
      return errors;
    })
  );

  for (const errors of mcpResults) {
    for (const error of errors) {
      ui.error(error);
      healthy = false;
    }
  }

  if (options?.strict) {
    // Reserved for additional strict-only validations in future tasks.
  }

  if (healthy) {
    console.log("\n" + ui.format.success("Validation passed."));
  } else {
    console.log("\n" + ui.format.warn("Validation failed.", { prefix: "" }));
  }
  console.log(ui.format.summary(timer.elapsed(), "validation complete"));

  return healthy;
}
