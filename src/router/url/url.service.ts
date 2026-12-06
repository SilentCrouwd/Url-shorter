import { randomBytes } from "node:crypto";
import type { DB_UrlMapping } from "../../types/types.js";
import { HtttpException } from "../../error/Htttpexeption.js";
import { overwriteFile } from "../../util/file.save.js";
import {
  delFromMapping,
  findUrlMapping,
  saveLongUrl,
  updateUrl,
} from "./url_db/url.db.js";

export function generateRndSting(long_Url: string, length: number): string {
  //RandomBytes erzeugt 6 zufälllige bytes und gibt sie zurück
  // to.String("base64Url") gibt sie in URL sicheren lesbare Zeichen zurück
  if (!long_Url || long_Url === "") {
    throw new Error("No URL inserted");
  }
  const shortenURL = randomBytes(length).toString("base64url").slice(0, length);

  return shortenURL;
}

export function createDB_Item(
  shortId: string,
  long_Url: string,
): DB_UrlMapping {
  if (!long_Url) {
    throw new HtttpException(404, "Bitte Url eintragen");
  }
  if (!shortId) {
    throw new HtttpException(404, "fehler beim erstellen der short Url");
  }
  const currUrlMapping = saveLongUrl(shortId, long_Url);

  return currUrlMapping;
}

export function getLongUrl(shortUrl: string): string {
  if (!shortUrl) {
    throw new HtttpException(403, "Keine short_Url eingegeben");
  }
  if (typeof shortUrl !== "string") {
    throw new TypeError("Url hat das falsche Format");
  }

  const longUrl = findUrlMapping(shortUrl);

  if (!longUrl) {
    throw new HtttpException(404, "Database konnte nicht gefunden werden");
  }
  return longUrl;
}
export function deleteUrl(shortId: string): void {
  if (!shortId) {
    throw new HtttpException(3, "Keine Id eingegeben");
  }
  if (typeof shortId !== "string") {
    throw new TypeError("Url Id hat das falsche Format (String)");
  }
  delFromMapping(shortId);
}

export function putUrl(shortId: string, newLongUrl: string) {
  if (typeof newLongUrl !== "string" || typeof shortId !== "string") {
    throw new TypeError("Url oder Id  hat das falsche Format(string)");
  }
  updateUrl(shortId, newLongUrl);
}
