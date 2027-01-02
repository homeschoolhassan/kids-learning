// Recorded speech. Every phrase the lessons can say has an mp3 in voice/, named after its text.
export function clip(text, slow = false) {
  text = text.trim();
  let hash = 5381;
  for (const c of text) hash = ((hash * 33) ^ c.charCodeAt(0)) >>> 0;
  const start = text
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
  return `${start}-${hash.toString(36)}${slow ? "-slow" : ""}.mp3`;
}
