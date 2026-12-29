/**
 * Which topic each prompt belongs to, for My stats. To add prompts, add their ids to a line in PROMPTS.
 * A prompt that is not listed is placed by the words in its id ("horse-..." is Equine) or, failing that, in Everything else.
 */
export const TOPICS = {
  small: "Small animal",
  equine: "Equine",
  food: "Food animal",
  exotics: "Exotics and wildlife",
  infectious: "Infectious disease",
  drugs: "Drugs",
  surgery: "Surgery and anatomy",
  other: "Everything else",
} as const;
export type Topic = keyof typeof TOPICS;

const PROMPTS: Partial<Record<Topic, string>> = {
  small: "dog-hypercalcemia dog-toxic-food seizure-cause small-animal-heart",
  equine: "horse-colic",
  food: "ruminant",
  infectious: "zoonosis dog-tick-borne small-animal-parasite cattle-infectious",
  drugs: "sedation-anesthesia-drug",
  surgery: "horse-forelimb-bone suture-pattern surgical-instrument",
};

/** Checked in order, so "cattle-vaccine" is Infectious disease rather than Food animal. */
const WORDS: [Topic, string][] = [
  ["drugs", "drug drugs antibiotic antibiotics antimicrobial sedative anesthetic analgesic nsaid opioid dewormer"],
  ["infectious", "infectious infection zoonosis zoonotic parasite parasites virus viral bacteria bacterial fungal tick borne vaccine reportable"],
  ["surgery", "surgery surgical suture instrument bone bones muscle nerve ligament anatomy fracture"],
  ["exotics", "exotic exotics bird avian parrot reptile snake lizard turtle tortoise rabbit ferret rodent hamster fish amphibian wildlife zoo"],
  ["equine", "horse horses equine foal mare stallion donkey"],
  ["food", "cattle cow cows bovine calf dairy beef goat goats sheep pig pigs swine porcine poultry chicken ruminant"],
  ["small", "dog dogs canine puppy cat cats feline kitten small"],
];

const listed = new Map(Object.entries(PROMPTS).flatMap(([topic, ids]) => ids.split(" ").map((id) => [id, topic as Topic] as const)));

export function topicOf(promptId: string): Topic {
  const words = promptId.split("-");
  return listed.get(promptId) ?? WORDS.find(([, list]) => list.split(" ").some((w) => words.includes(w)))?.[0] ?? "other";
}
