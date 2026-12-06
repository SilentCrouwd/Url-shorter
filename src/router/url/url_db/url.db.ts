import { overwriteFile, readFile } from "../../../util/file.save.js";

import type { DB_UrlMapping } from "../../../types/types.js";

let mappingURL: DB_UrlMapping = {};

export function findUrlMapping(shortId: string) {
  return mappingURL[shortId];
}
export function initialLoadUrls() {
  mappingURL = readFile();
}

export function saveLongUrl(shortId: string, LongUrl: string) {
  mappingURL[shortId] = LongUrl;
  overwriteFile(mappingURL);
  return mappingURL;
}
export function  delFromMapping(shortId: string): DB_UrlMapping {
  delete mappingURL[shortId];
  overwriteFile(mappingURL);
  return mappingURL;
}
export function updateUrl(shortId: string, newLongUrl: string) {
  mappingURL[shortId] = newLongUrl;
  overwriteFile(mappingURL);
  return mappingURL;
}
