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
  small: "dog-hypercalcemia dog-toxic-food seizure-cause small-animal-heart household-toxin polyuria-polydipsia-cause terrier-breed hound-breed gundog-breed human-medicine-dangerous-pets dog-coat-color-pattern working-dog-breed dog-job-sport",
  equine: "horse-colic horse-tack-equipment horse-gait-movement",
  food: "ruminant camelid-disease mastitis-organism livestock-forage-crop",
  infectious: "zoonosis dog-tick-borne small-animal-parasite cattle-infectious nematode-genus arthropod-animal-health animal-protozoan animal-disease-fungus tapeworm-fluke-genus tick-species foodborne-illness-cause",
  exotics: "marsupial marine-mammal primate-species guinea-pig-disease hoofed-nonruminant wild-cat-species wild-canid venomous-animal extinct-animal small-pet-mammal mustelid-species shark-ray-species deer-species antelope-species waterfowl-species wildlife-disease honeybee-disease-pest hibernating-animal rat-mouse-hamster-disease",
  drugs: "sedation-anesthesia-drug antidote-decontamination eye-medication disinfectant-antiseptic iv-fluid-blood-product skin-ear-medication drug-administration-route",
  surgery: "horse-forelimb-bone suture-pattern surgical-instrument eye-part digestive-tract-part animal-joint brain-part named-artery named-vein body-cell-type hernia-displaced-organ animal-reproductive-tract-part patient-tube-device orthopedic-implant-stabilization heart-part respiratory-tract-part animal-body-gland kidney-urinary-tract-part small-animal-nerve-block anesthesia-complication",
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
