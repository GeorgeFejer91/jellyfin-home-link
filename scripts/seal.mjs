import { createCipheriv, pbkdf2Sync, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const [address, passwordFile, envelope = "docs/link.json"] = process.argv.slice(2);
if (!address || !passwordFile) {
  throw new Error("Usage: node scripts/seal.mjs <jellyfin-http-url> <private-password-file> [output-file]");
}
const target = new URL(address);
if (target.protocol !== "http:" || target.username || target.password) {
  throw new Error("Provide the local Jellyfin HTTP URL without credentials.");
}
try {
  writeFileSync(passwordFile, `${randomBytes(18).toString("base64url")}\n`, { flag: "wx", mode: 0o600 });
} catch (error) {
  if (error.code !== "EEXIST") throw error;
}
const password = readFileSync(passwordFile, "utf8").replace(/\r?\n$/, "");
if (!password.trim() || /[\r\n]/.test(password)) throw new Error("Provide a password on one line.");
const salt = randomBytes(16);
const iv = randomBytes(12);
const key = pbkdf2Sync(password, salt, 600_000, 32, "sha256");
const cipher = createCipheriv("aes-256-gcm", key, iv);
const ciphertext = Buffer.concat([cipher.update(target.href, "utf8"), cipher.final(), cipher.getAuthTag()]);
writeFileSync(envelope, JSON.stringify({
  version: 1, salt: salt.toString("base64"), iv: iv.toString("base64"), ciphertext: ciphertext.toString("base64"),
}) + "\n");
