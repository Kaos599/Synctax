import fs from "fs/promises";
import { constants as fsConstants } from "fs";
import path from "path";

/**
 * Write a file atomically: write to a temp file in the same directory,
 * then rename() into place. rename() is atomic on POSIX when source
 * and target are on the same filesystem.
 */
export async function atomicWriteFile(
  targetPath: string,
  content: string,
  mode?: number,
): Promise<void> {
  const dir = path.dirname(targetPath);
  await fs.mkdir(dir, { recursive: true }).catch(() => {});

  const tmpSuffix = `${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const tempPath = `${targetPath}.synctax-tmp-${tmpSuffix}`;
  await fs.writeFile(tempPath, content, {
    encoding: "utf-8",
    mode: mode ?? 0o644,
  });
  await fs.rename(tempPath, targetPath);
}

/**
 * Write sensitive files with owner-only permissions (0o600).
 */
export async function atomicWriteSecure(
  targetPath: string,
  content: string,
): Promise<void> {
  await atomicWriteFile(targetPath, content, 0o600);
}

/**
 * Checks if a file is executable.
 */
export async function isExecutableFile(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath, fsConstants.X_OK);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a command exists on the system PATH.
 * Uses sequential checking to allow for O(1) early exit when the file is found.
 */
export async function commandExistsOnPath(command: string): Promise<boolean> {
  if (!command) return false;

  if (command.includes(path.sep) || path.isAbsolute(command)) {
    return isExecutableFile(command);
  }

  const pathValue = process.env.PATH || "";
  const pathParts = pathValue.split(path.delimiter).filter(Boolean);
  const isWindows = process.platform === "win32";
  const extensions = isWindows
    ? (process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM").split(";")
    : [""];
  const hasKnownWindowsExtension =
    isWindows &&
    extensions.some((ext) => {
      const normalizedExt = ext.startsWith(".") ? ext : `.${ext}`;
      return Boolean(normalizedExt) && command.toLowerCase().endsWith(normalizedExt.toLowerCase());
    });

  for (const dir of pathParts) {
    if (isWindows) {
      const commandAsIs = path.join(dir, command);
      if (await isExecutableFile(commandAsIs)) {
        return true;
      }

      if (hasKnownWindowsExtension) {
        continue;
      }

      for (const ext of extensions) {
        const normalizedExt = ext.startsWith(".") ? ext : `.${ext}`;
        if (!normalizedExt) {
          continue;
        }

        const candidate = path.join(dir, `${command}${normalizedExt}`);
        if (await isExecutableFile(candidate)) {
          return true;
        }
      }
      continue;
    }

    const candidate = path.join(dir, command);
    if (await isExecutableFile(candidate)) {
      return true;
    }
  }

  return false;
}
