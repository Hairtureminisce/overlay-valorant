// overlay-valorant — state dump (zpfp-0b482b)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[zpfp-0b482b]", list.join(", ")));
// mrgv-7848
# cxwa63
