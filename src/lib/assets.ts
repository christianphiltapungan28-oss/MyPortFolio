import fs from "node:fs";
import path from "node:path";

/**
 * Checks whether a public asset path (e.g. "/images/christian-portrait.webp")
 * exists in the local `public/` directory.
 */
export function publicAssetExists(publicPath?: string): boolean {
  if (!publicPath || !publicPath.startsWith("/")) {
    return false;
  }

  const relativePath = publicPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relativePath);

  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}
