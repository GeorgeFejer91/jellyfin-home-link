const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

function fromBase64(encoded) {
  return Uint8Array.from(atob(encoded), (byte) => byte.charCodeAt(0));
}

export async function decryptDestination(password, envelope) {
  const material = await crypto.subtle.importKey(
    "raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey({
    name: "PBKDF2", salt: fromBase64(envelope.salt), iterations: 600_000, hash: "SHA-256",
  }, material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromBase64(envelope.iv) }, key, fromBase64(envelope.ciphertext),
  );
  const destination = new URL(decoder.decode(decrypted));
  if (destination.protocol !== "http:" || destination.username || destination.password) {
    throw new Error("Invalid Jellyfin destination.");
  }
  return destination.href;
}
