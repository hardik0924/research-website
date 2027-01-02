import { randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"

const derive = promisify(scrypt)
const options = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }
const prefix = "scrypt-v1"
const hashPattern = /^scrypt-v1\$([a-f0-9]{32})\$([a-f0-9]{128})$/

export function normalizeEmail(value) {
  if (typeof value !== "string") return null
  const email = value.trim().toLowerCase()
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? email
    : null
}

export function validNewPassword(value) {
  return typeof value === "string" && value.length >= 12 && Buffer.byteLength(value, "utf8") <= 256
}

export async function hashPassword(password) {
  if (!validNewPassword(password)) throw new Error("Invalid password length")
  const salt = randomBytes(16)
  const key = await derive(password, salt, 64, options)
  return [prefix, salt.toString("hex"), key.toString("hex")].join("$")
}

export async function verifyPassword(password, storedHash) {
  if (typeof password !== "string" || !password || Buffer.byteLength(password, "utf8") > 256) {
    return false
  }
  const match = typeof storedHash === "string" && hashPattern.exec(storedHash)
  // Perform comparable work for unknown or legacy accounts; never accept plaintext.
  const salt = match ? Buffer.from(match[1], "hex") : Buffer.alloc(16)
  const expected = match ? Buffer.from(match[2], "hex") : Buffer.alloc(64)
  const actual = await derive(password, salt, 64, options)
  return timingSafeEqual(actual, expected) && Boolean(match)
}
