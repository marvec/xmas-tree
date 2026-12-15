import type { Pack } from "../puzzles";
import { c } from "./c";
import { cpp } from "./cpp";
import { dart } from "./dart";
import { java } from "./java";
import { javascript } from "./javascript";
import { kotlin } from "./kotlin";
import { php } from "./php";
import { python } from "./python";
import { rust } from "./rust";
import { typescript } from "./typescript";

/** Add a new language: write src/packs/<lang>.ts and list it here. */
export const PACKS: Pack[] = [java, kotlin, javascript, typescript, python, rust, c, cpp, dart, php];

const PREF = "xmas-tree-lang";

/** ?lang=rust wins, then the last choice in this browser, then Java. */
export function currentPack(): Pack {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const id = fromUrl ?? localStorage.getItem(PREF) ?? "java";
  const pack = PACKS.find((p) => p.id === id) ?? PACKS[0]!;
  localStorage.setItem(PREF, pack.id);
  return pack;
}

export function switchPack(id: string) {
  localStorage.setItem(PREF, id);
  const url = new URL(location.href);
  url.searchParams.set("lang", id);
  url.hash = "";
  location.href = url.toString();
}
