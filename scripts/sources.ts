/**
 * Turns the content writers' reference notes into content/sources.ts.
 *   npm run sources -- <folder of set-N.md files>
 * Rebuilds the whole file every time, so point it at the folder with every set. See README, "References".
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Reference } from "../content/sources.ts";

type Problem = { prompt: string; text: string };
export type Parsed = {
  references: Map<string, Reference[]>;
  /** Names a page but gives no link we can use. A person should add one. */
  noLink: Problem[];
  /** Has a link, but the note says the page was not opened or not read. */
  notOpened: Problem[];
  /** Text outside the expected layout that holds a link. */
  unparsed: Problem[];
  /** Links whose address does not give a readable title. */
  untitled: string[];
};
type Titles = Record<string, string | { title: string; url: string }>;

const MERCK = "https://www.merckvetmanual.com", WIKI = "https://en.wikipedia.org/wiki/";
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const URL_PATTERN = /https?:\/\/[^\s;,"”]+(?:,(?=\S)[^\s;,"”]+)*/g;
/** A bullet that opens this way never lists opened pages. */
const NOT_A_PAGE = /^(general knowledge|gk\b|search\b|search summar(y|ies)|pubmed title|disputed|weakly supported|no single list)/i;
const NOT_OPENED = /search (results?|summar(y|ies)|extracts?)|not (been )?(opened|read)|(could|would|did) not (be )?(open|load)|title searches|came back empty|returned an error/i;
const NAMES_A_PAGE = /\b(merck|wikipedia|wiktionary|wikivet|woah|fda|vca|aspca|helpline|ecfr|pubmed|pmc|eclinpath|textbooks?|pages?)\b/i;

const SITES: Record<string, string> = {
  "merckvetmanual.com": "Merck Veterinary Manual", "msdvetmanual.com": "MSD Veterinary Manual", "en.wikipedia.org": "Wikipedia",
  "open.lib.umn.edu": "University of Minnesota", "pubmed.ncbi.nlm.nih.gov": "PubMed", "pmc.ncbi.nlm.nih.gov": "PubMed Central",
  "aspca.org": "ASPCA", "aspcapro.org": "ASPCApro", "petpoisonhelpline.com": "Pet Poison Helpline", "akc.org": "American Kennel Club",
  "academy.royalcanin.com": "Royal Canin Academy", "animaldiversity.org": "Animal Diversity Web", "anatomy.ttuhscep.edu": "Texas Tech University",
  "avdc.org": "American Veterinary Dental College", "bird-vet.com": "Bird Vet Melbourne", "cats.org.uk": "Cats Protection",
  "cliniciansbrief.com": "Clinician’s Brief", "cvm.missouri.edu": "University of Missouri", "extension.missouri.edu": "University of Missouri",
  "doi.org": "Journal article", "dvm360.com": "dvm360", "e360.yale.edu": "Yale Environment 360", "eclinpath.com": "eClinpath",
  "ecfr.gov": "US Code of Federal Regulations", "ema.europa.eu": "European Medicines Agency", "eprints.gla.ac.uk": "University of Glasgow",
  "extension.umn.edu": "University of Minnesota Extension", "fda.gov": "FDA", "frontiersin.org": "Frontiers in Veterinary Science",
  "furrycritter.com": "Furry Critter Network", "gov.uk": "GOV.UK", "gutenberg.org": "Project Gutenberg", "horsesidevetguide.com": "Horse Side Vet Guide",
  "link.springer.com": "Scientific Reports", "link.vet.ed.ac.uk": "University of Edinburgh", "livestockconservancy.org": "The Livestock Conservancy",
  "lpi.oregonstate.edu": "Oregon State University", "mdpi.com": "Veterinary Sciences", "nadis.org.uk": "NADIS", "ncstate.pressbooks.pub": "NC State University",
  "nhm.ac.uk": "Natural History Museum", "petplace.com": "PetPlace", "poisonousplants.ansci.cornell.edu": "Cornell University",
  "pressbooks.nebraska.edu": "University of Nebraska", "pressbooks.palni.org": "PALNI Press", "saskoer.ca": "University of Saskatchewan",
  "site.extension.uga.edu": "University of Georgia Extension", "sontecinstruments.com": "Sontec Instruments", "todaysveterinarypractice.com": "Today’s Veterinary Practice",
  "vcahospitals.com": "VCA Animal Hospitals", "vetbact.slu.se": "VetBact", "veteriankey.com": "Veterian Key", "vetneuromuscular.ucsd.edu": "UC San Diego",
  "visgar.vetmed.ufl.edu": "University of Florida", "wcvm.usask.ca": "University of Saskatchewan", "who.int": "World Health Organization",
  "aphis.usda.gov": "USDA APHIS", "app.leg.wa.gov": "Washington State Legislature", "business.qld.gov.au": "Queensland Government",
  "innovate.ucanr.edu": "University of California", "my.embarkvet.com": "Embark", "oregon.gov": "Oregon Department of Agriculture",
  "vetext.vetmed.ucdavis.edu": "UC Davis",
  "wvbvm.gov": "West Virginia Board of Veterinary Medicine",
  "petmd.com": "PetMD",
  "law.cornell.edu": "Cornell Legal Information Institute",
  "agris.fao.org": "FAO AGRIS",
  "acvs.org": "American College of Veterinary Surgeons",
  "web.archive.org": "AVMA (Internet Archive)",
  "royalkennelclub.com": "The Royal Kennel Club",
  "omia.org": "OMIA",
  "fieldreport.caes.uga.edu": "University of Georgia Extension",
  "cdc.gov": "CDC",
  "wwwnc.cdc.gov": "CDC Emerging Infectious Diseases",
  "ukcdogs.com": "United Kennel Club",
  "thehorse.com": "The Horse",
  "nps.gov": "US National Park Service",
  "mycology.adelaide.edu.au": "University of Adelaide",
  "livescience.com": "Live Science",
  "litfl.com": "Life in the Fast Lane",
  "lafeber.com": "LafeberVet",
  "horsedvm.com": "HorseDVM",
  "en.wiktionary.org": "Wiktionary",
  "wormsandgermsblog.com": "Worms & Germs Blog",
  "woah.org": "WOAH",
  "usgs.gov": "US Geological Survey",
  "rspca.org.uk": "RSPCA",
  "ckc.ca": "Canadian Kennel Club",
  "my.clevelandclinic.org": "Cleveland Clinic",
  "horseandhound.co.uk": "Horse & Hound",
  "todaysveterinarynurse.com": "Today’s Veterinary Nurse",
  "epubs.icar.org.in": "Indian Council of Agricultural Research",
  "vetdergikafkas.org": "Kafkas University",
  "scielo.br": "SciELO",
  "dnrec.delaware.gov": "State of Delaware",
  "vetmed.wisc.edu": "University of Wisconsin",
  "vetmed.iastate.edu": "Iowa State University",
  "ohioline.osu.edu": "Ohio State University Extension",
  "scientificamerican.com": "Scientific American",
  "phys.org": "Phys.org",
};

/** Splits on a separator, ignoring any inside parentheses. */
function split(text: string, separator: RegExp): string[] {
  const out: string[] = [];
  let depth = 0, start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "(") depth++;
    else if (text[i] === ")") depth = Math.max(0, depth - 1);
    else if (!depth) {
      const hit = text.slice(i).match(separator);
      if (hit?.index === 0) { out.push(text.slice(start, i)); i += hit[0].length - 1; start = i + 1; }
    }
  }
  return [...out, text.slice(start)].map((s) => s.trim()).filter(Boolean);
}
const LIST = /^(?:,\s+(?:and\s+)?|\s+and\s+)/;

/** Drops sentence punctuation after a link, and a closing bracket that the link did not open. */
function trimUrl(url: string): string {
  for (;;) {
    const cut = url.replace(/[.,:;'’]+$/, "");
    const next = cut.endsWith(")") && cut.split("(").length < cut.split(")").length ? cut.slice(0, -1) : cut;
    if (next === url) return url;
    url = next;
  }
}

/** Rewrites the writers' shorthand as full links, one clause per page where they listed several. */
function clauses(bullet: string, previousUrl: string): string[] {
  let text = bullet.replace(/\bincl\. /gi, "including ").replace(/^opened(?:, all)?(?::|(?= under))\s*/i, "").trim();
  // "<section link>/ pages opened: one-page, another-page"
  text = text.replace(/(https?:\/\/\S+\/)(\s+pages(?: opened)?)?\s*:?\s+((?:[a-z]+-[a-z-]+)(?:\s*[,;]\s*[a-z]+-[a-z-]+)+)/g,
    (_, base: string, _pages, slugs: string) => slugs.split(/\s*[,;]\s*/).map((s) => base + s).join(" ; "));
  // ".../sibling-page", next to the link before it
  if (previousUrl) text = text.replace(/(^|\s)\.\.\.\/([a-z-]+)/g, (_, gap, slug) => gap + previousUrl.replace(/[^/]*$/, slug));
  // "/path" on the Merck site
  if (/\bmerck/i.test(text)) text = text.replace(/(^|[\s(])\/([a-z][a-z/-]+)/g, `$1${MERCK}/$2`);
  text = text.replace(/\bPMC(\d{6,})\b(?!\/)/g, (id, _n, at: number) => (at === 0 ? `https://pmc.ncbi.nlm.nih.gov/articles/${id}/` : id));

  const wiki = text.match(/^Wikipedia:\s*(.+)$/);
  if (wiki && !/https?:/.test(wiki[1])) return split(wiki[1], LIST).map((item) => item.replace(/^\S+/, (page) => WIKI + page));
  const pubmed = text.match(/^PubMed abstracts?:\s*(.+)$/i);
  if (pubmed) return split(pubmed[1], LIST).map((item) => item.replace(/^\d+/, (id) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`));

  return split(text, /^(?:;\s+|\s+;\s*|\.\s+(?=[A-Z]))/).flatMap((clause) =>
    /https?:/.test(clause) || !/wikipedia/i.test(clause) ? [clause]
      : [clause.replace(/\bLists? of [a-z ]+?(?=\s+and\s+List|\s*[(.,:]|$)/g, (name) => WIKI + name.trim().replace(/ /g, "_"))]);
}

/** The writers' note, without their working shorthand. Empty when nothing useful to a player is left. */
export function tidyNote(raw: string): string {
  let note = raw.trim().replace(/^[\s:.,)]+/, "").replace(/^(?:opened )?for\s+/i, "");
  const whole = note.match(/^\(([^()]*)\)[.,]?$/);
  if (whole) note = whole[1];
  note = split(note, /^(?:;\s+|\.\s+(?=[A-Z]))/)[0] ?? "";
  note = note.replace(/^(?:main list, )?(?:the )?quagga(?: facts?)?\s*[(:]\s*(.*?)\)?$/i, "$1").replace(/^quagga(?: fact)?, /i, "")
    .replace(/,? ?\(?(?:also )?the quagga\)?/gi, "").replace(/\s*\((?:(?:mostly the )?first [^)]*|both halves[^)]*|raw text[^)]*|abstract|quagga[^)]*)\)/gi, "").replace(/\s*\(redirects to [^)]*\)\s*:?/i, "")
    .replace(/^\([^)]*\)(?=\s*:)/, "").replace(/^[\s:]+/, "");
  note = split(note, /^;\s+/)[0] ?? ""; // again, now that outer brackets are gone
  note = split(note, /^,\s+/).filter((part) => !/\btraps?\b|left out|accepted/i.test(part)).join(", ").replace(/[\s:.,]+$/, "").trim();
  if (/^(?:quagga(?: facts?)?)$/i.test(note)) return "Quagga fact";
  if (!note || note.length > 130 || /^(?:and|in|which|incl\.?|abstracts?|pages?|\W*$)\b/i.test(note)
    || /^first |^same |topic lists?|cross-check|used only for|^mammals$|raw text|page title|\bGK\b|general knowledge|\bquagga\b|^(?:\S+ ){0,3}(?:lists?|entries|catalog categories)$/i.test(note)) return "";
  if ((note.match(/\(/g)?.length ?? 0) !== (note.match(/\)/g)?.length ?? 0)) return "";
  return /^[a-z][A-Z]|^pH/.test(note) ? note : note[0].toUpperCase() + note.slice(1);
}

function describe(address: string, titles: Titles): { reference: Reference; readable: boolean } | null {
  let url: URL;
  try { url = new URL(address); } catch { return null; }
  if (url.pathname === "/" && !url.search) return null; // a home page is not a reference
  const known = titles[address];
  const host = url.hostname.replace(/^www\./, ""), site = SITES[host] ?? host;
  if (known) return { reference: { site, ...(typeof known === "string" ? { title: known, url: address } : known) }, readable: true };
  let page = url.pathname.split("/").filter(Boolean).at(-1) ?? "";
  try { page = decodeURIComponent(page); } catch { /* keep it as written */ }
  page = page.replace(/\.(html?|php|aspx?|pdf)$/i, "");
  const readable = /[a-z]{3}/i.test(page) && !/\d{4,}/.test(page) && !url.search;
  let title = page.replace(/[-_\s]+/g, " ").replace(/ proceedings$/, "").trim();
  if (host !== "en.wikipedia.org") title = title.replace(/\bus\b/g, "US").replace(/\bunited states\b/, "United States").replace(/\bnorth america\b/, "North America").replace(/\baustralia\b/, "Australia");
  title = title.charAt(0).toUpperCase() + title.slice(1);
  return { reference: { site, title: readable ? title : site, url: address }, readable };
}

export function parseSources(markdown: string, titles: Titles = {}): Parsed {
  const out: Parsed = { references: new Map(), noLink: [], notOpened: [], unparsed: [], untitled: [] };
  // Join wrapped lines on to their bullet first.
  const lines: string[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s+\S/.test(line) && !/^\s*[-*]\s/.test(line) && /^\s*[-*]\s/.test(lines.at(-1) ?? "")) lines[lines.length - 1] += ` ${line.trim()}`;
    else lines.push(line);
  }
  let heading: string | null = null, previousUrl = "";
  for (const line of lines) {
    const head = line.match(/^#{1,6}\s+(.*?)\s*$/);
    if (head) {
      const id = head[1].replace(/`/g, "");
      heading = line.startsWith("##") && ID.test(id) ? id : null;
      if (heading && !out.references.has(heading)) out.references.set(heading, []);
      previousUrl = "";
      continue;
    }
    const bullet = line.match(/^\s*[-*]\s+(.*?)\s*$/)?.[1];
    // Some files use "- prompt-id: notes" instead of a heading.
    const inline = !heading && bullet?.match(/^([a-z0-9]+(?:-[a-z0-9]+)+):\s+(.*)$/);
    const prompt = inline ? inline[1] : heading;
    if (!bullet || !prompt) {
      if (/https?:/.test(line)) out.unparsed.push({ prompt: heading ?? "", text: line.trim() });
      continue;
    }
    if (inline) previousUrl = "";
    if (!out.references.has(prompt)) out.references.set(prompt, []);
    const list = out.references.get(prompt)!;
    const text = inline ? inline[2] : bullet;
    const setAside = NOT_A_PAGE.test(text);
    for (const clause of clauses(text, previousUrl)) {
      // In a bullet about searches, only a link marked as a read abstract still counts.
      if (setAside && !/https?:\S+ \(abstract\)/.test(clause)) {
        if (/https?:/.test(clause)) out.notOpened.push({ prompt, text: clause });
        continue;
      }
      const links = [...clause.matchAll(URL_PATTERN)];
      if (NOT_OPENED.test(clause) || NOT_A_PAGE.test(clause)) {
        if (links.length) out.notOpened.push({ prompt, text: clause });
        continue;
      }
      if (!links.length) {
        if (NAMES_A_PAGE.test(clause)) out.noLink.push({ prompt, text: clause });
        continue;
      }
      links.forEach((link, i) => {
        const address = trimUrl(link[0]), found = describe(address, titles);
        previousUrl = address;
        if (!found) return out.noLink.push({ prompt, text: clause });
        if (list.some((r) => r.url === found.reference.url)) return;
        if (!found.readable) out.untitled.push(address);
        // Text between two links describes the first of them; it is a note only when there is some.
        const after = clause.slice(link.index + address.length, links[i + 1]?.index);
        // "<link>, more page names" names further pages; it does not describe this one.
        const more = /^,\s+\w.{10}/.test(after) && !after.includes("http");
        if (more) out.noLink.push({ prompt, text: after.replace(/^,\s+/, "") });
        const note = more ? "" : tidyNote(after.replace(/[,\s]+and\s*$/, ""));
        const words = (s: string) => s.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [], title = new Set(words(found.reference.title));
        const adds = words(note).some((w) => !title.has(w)) || /\d/.test(note);
        list.push({ ...found.reference, ...(note && adds ? { note } : {}) });
      });
    }
  }
  // The same note on several links was written for the group, so it says little about any one page.
  for (const list of out.references.values()) {
    const seen = new Map<string, number>();
    for (const { note } of list) if (note) seen.set(note, (seen.get(note) ?? 0) + 1);
    for (const r of list) if (r.note && seen.get(r.note)! > 1) delete r.note;
  }
  return out;
}

export function render(references: Map<string, Reference[]>): string {
  const rows = [...references].filter(([, list]) => list.length).sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([id, list]) => `  ${JSON.stringify(id)}: [\n${list.map(({ site, title, url, note }) => `    ${JSON.stringify({ site, title, url, note })},`).join("\n")}\n  ],`);
  return `// Generated by scripts/sources.ts. Do not edit by hand: see README, "References".
export type Reference = { site: string; title: string; url: string; note?: string };

/** Pages that were opened while writing each prompt, by prompt id. */
export const sources: Record<string, Reference[]> = {
${rows.join("\n")}
};
`;
}

async function main(folder: string | undefined) {
  if (!folder) throw new Error("Give the folder that holds the set-N.md files: npm run sources -- <folder>");
  const number = (file: string) => Number(file.match(/\d+/)![0]);
  const files = readdirSync(folder).filter((f) => /^set-\d+\.md$/.test(f)).sort((a, b) => number(a) - number(b));
  if (!files.length) throw new Error(`No set-N.md files in ${folder}. content/sources.ts was not changed.`);
  const titles: Titles = JSON.parse(readFileSync(new URL("./source-titles.json", import.meta.url), "utf8"));
  const parsed = parseSources(files.map((f) => readFileSync(join(folder, f), "utf8")).join("\n\n"), titles);
  const { SETS } = await import("./all-sets.ts");
  writeFileSync(new URL("../content/sources.ts", import.meta.url), render(parsed.references));

  const { references } = parsed, total = [...references.values()].reduce((n, l) => n + l.length, 0);
  const section = (title: string, rows: string[]) => rows.length && console.log(`\n${title} (${rows.length})\n${rows.map((r) => `  ${r}`).join("\n")}`);
  const show = ({ prompt, text }: Problem) => `${prompt || "(no prompt)"}: ${text.length > 160 ? `${text.slice(0, 157)}...` : text}`;
  console.log(`Wrote content/sources.ts: ${total} references from ${files.length} files.`);
  section("Could not parse: a link outside any prompt", parsed.unparsed.map(show));
  section("Page named without a usable link: add the link to include it", parsed.noLink.map(show));
  section("Left out: the note says the page was not opened or not read", parsed.notOpened.map(show));
  section("Needs a title: add one to scripts/source-titles.json", [...new Set(parsed.untitled)]);

  const inGame = SETS.map((set) => set.map((p) => p.id)), ids = new Set(inGame.flat());
  console.log(`\nCoverage: ${[...ids].filter((id) => references.get(id)?.length).length} of ${ids.size} prompts in the game have references.`);
  section("Prompts in the game without references", inGame.flatMap((set, i) => set.filter((id) => !references.get(id)?.length).map((id) => `set ${i + 1}: ${id}`)));
  section("In the notes but not in the game: a set not added yet, or a misspelled id", [...references].filter(([id]) => !ids.has(id)).map(([id, l]) => `${id}: ${l.length || "none"}`));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv[2]).catch((e: Error) => { console.error(e.message); process.exitCode = 1; });
}
