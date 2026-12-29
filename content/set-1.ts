// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set1 = [
  prompt("dog-hypercalcemia", "A cause of high blood calcium in dogs", "Any mechanism counts, including toxins.", `
h | Lymphoma | lymphosarcoma; LSA
h | Cancer | malignancy; neoplasia; tumor; hypercalcemia of malignancy; paraneoplastic syndrome
p | Addison's disease | hypoadrenocorticism; addisons
m | Primary hyperparathyroidism | hyperparathyroidism; parathyroid adenoma; parathyroid tumor
m | Anal sac adenocarcinoma | AGASACA; anal gland adenocarcinoma; anal gland tumor; anal gland cancer; anal sac carcinoma; anal sac tumor; apocrine gland anal sac adenocarcinoma
m | Chronic kidney disease | CKD; renal failure; kidney failure; chronic renal failure; renal disease
m | Vitamin D toxicosis | hypervitaminosis D; vitamin D; vitamin D overdose; too much vitamin D
z | Cholecalciferol rodenticide | cholecalciferol; rat poison; rat bait; rodenticide; vitamin D rodenticide
z | Multiple myeloma | myeloma
z | Acute kidney injury | AKI; acute renal failure
z | Dehydration | hemoconcentration
z | Normal growth | growth; puppy; young dog; being a puppy; young age
z | Blastomycosis | blasto
z | Fungal infection | fungal disease; systemic mycosis
z | Granulomatous disease | granulomatous inflammation; granulomatosis; granuloma; granulomas
z | Osteolytic bone disease | osteolysis; osteomyelitis; bone lysis; bone metastasis; bone cancer; bone tumor; osteosarcoma; osteolytic sarcoma; osteolytic tumor; osteolytic lesions; lytic bone lesions; osteolytic disease; metastatic bone tumor
z | Calcium supplementation | calcium supplements; calcium gluconate; excess calcium
z | Laboratory error | lab error; spurious; lipemia; artifact
z | Leukemia |
o | Histoplasmosis | histo
o | Coccidioidomycosis | valley fever; cocci
o | Thymoma |
o | Grape or raisin toxicosis | grape toxicosis; raisin toxicosis; grapes; raisins
o | Hypertrophic osteodystrophy | HOD
o | Schistosomiasis | heterobilharzia; heterobilharziasis; heterobilharzia americana
o | Angiostrongylosis | angiostrongylus; angiostrongylus vasorum; french heartworm
o | Day-blooming jessamine | cestrum; cestrum diurnum
o | Thiazide diuretics | thiazides; thiazide; hydrochlorothiazide
o | Mammary carcinoma | mammary tumor; mammary cancer
q | Calcipotriene | calcipotriol; psoriasis cream; dovonex; vitamin D cream | This vitamin D analogue is found in human psoriasis cream. A chewed tube can be an emergency.
x | Eclampsia | milk fever; puerperal tetany | Eclampsia is low blood calcium.
x | Hypoparathyroidism | | Too little parathyroid hormone lowers calcium.
`),
  prompt("zoonosis", "A zoonotic disease", "Spread by contact, food or a vector. The pathogen's name counts.", `
h | Rabies | rabies virus
h | Ringworm | dermatophytosis; microsporum; microsporum canis
h | Salmonellosis | salmonella
h | Toxoplasmosis | toxoplasma; toxo; toxoplasma gondii
p | Plague | bubonic plague; yersinia pestis; black death
m | Lyme disease | borreliosis; borrelia burgdorferi
m | Leptospirosis | lepto; leptospira
m | Cat scratch disease | cat scratch fever; bartonella; bartonellosis; bartonella henselae
m | Brucellosis | brucella; undulant fever
m | Anthrax | bacillus anthracis
m | Avian influenza | bird flu; avian flu; H5N1
m | Swine influenza | swine flu; H1N1
m | Psittacosis | parrot fever; chlamydia psittaci; avian chlamydiosis
m | Campylobacteriosis | campylobacter
m | Cryptosporidiosis | crypto; cryptosporidium
m | Giardiasis | giardia
m | Scabies | sarcoptic mange; mange; sarcoptes
m | Tuberculosis | TB; bovine tuberculosis; mycobacterium bovis
m | West Nile virus | west nile; west nile fever; WNV
m | COVID-19 | covid; coronavirus; SARS-CoV-2
m | Ebola | ebola virus; ebola virus disease
m | Mpox | monkeypox
m | Toxocariasis | roundworm; roundworms; toxocara; visceral larva migrans; ocular larva migrans
m | Hookworm | hookworms; cutaneous larva migrans; ancylostoma
m | E. coli infection | e coli; ecoli; e coli o157
z | Q fever | coxiella; coxiella burnetii; coxiellosis; query fever
z | Tularemia | rabbit fever; francisella; francisella tularensis
z | Hantavirus | hantavirus pulmonary syndrome; hanta
z | Listeriosis | listeria
z | Rift Valley fever | RVF
z | Hendra virus | hendra
z | Nipah virus | nipah
z | Echinococcosis | hydatid disease; echinococcus; hydatid cyst
z | Cysticercosis | taeniasis; taenia; pork tapeworm
z | Trichinellosis | trichinosis; trichinella
z | Orf | contagious ecthyma; sore mouth; soremouth
z | Sporotrichosis | sporothrix
z | Leishmaniasis | leishmania; leishmaniosis
z | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii
z | Chagas disease | american trypanosomiasis; trypanosoma cruzi
z | Rat bite fever | streptobacillus moniliformis
z | MERS | middle east respiratory syndrome
z | Variant CJD | BSE; mad cow disease; mad cow; vCJD; bovine spongiform encephalopathy
z | Eastern equine encephalitis | EEE; triple E
z | Babesiosis | babesia
z | Anaplasmosis | anaplasma
z | Ehrlichiosis | ehrlichia
o | Glanders | burkholderia mallei
o | Capnocytophaga infection | capnocytophaga; capnocytophaga canimorsus
o | Cowpox |
o | Herpes B virus | B virus; monkey B virus; herpes B
o | Crimean-Congo hemorrhagic fever | CCHF; crimean congo fever
o | Baylisascariasis | baylisascaris; raccoon roundworm
o | Newcastle disease | newcastle disease virus
o | Lassa fever | lassa
o | Marburg virus disease | marburg; marburg virus
o | Pseudocowpox | milkers nodule; milkers nodules
o | Dipylidiasis | flea tapeworm; dipylidium; dipylidium caninum
o | Fascioliasis | liver fluke; fasciola; fasciola hepatica
o | Anisakiasis | anisakis
o | Fish tank granuloma | mycobacterium marinum
q | Erysipeloid | erysipelothrix; erysipelothrix rhusiopathiae | People catch it through cuts while handling fish or pigs. In pigs, the same bacterium causes diamond skin disease.
x | Canine parvovirus | parvo; parvovirus | Canine parvovirus does not infect people.
x | Feline leukemia | FeLV; FIV | Feline retroviruses are not known to infect people.
`),
  prompt("ruminant", "A ruminant", "Common species names. True ruminants only.", `
h | Cow | cattle; bovine; ox; bull; steer; heifer; calf; bos taurus
h | Sheep | ovine; ewe; ram; lamb
h | Goat | caprine; goats
h | Deer |
p | Giraffe |
m | White-tailed deer | whitetail; whitetail deer
m | Elk | wapiti
m | Moose |
m | Bison | american bison; buffalo
m | Water buffalo | asian water buffalo
m | Cape buffalo | african buffalo
m | Antelope |
m | Reindeer | caribou
m | Gazelle | thomsons gazelle
z | Yak |
z | Pronghorn | pronghorn antelope
z | Wildebeest | gnu
z | Impala |
z | Ibex | alpine ibex
z | Kudu | greater kudu
z | Eland | common eland
z | Oryx | gemsbok; arabian oryx
z | Bighorn sheep | bighorn
z | Mountain goat |
z | Springbok |
z | Zebu | brahman; bos indicus
z | Musk ox | muskox
z | Nyala |
z | Bongo |
z | Chamois |
z | Mouflon |
z | Waterbuck |
z | Mule deer |
z | Red deer |
z | Roe deer |
z | Fallow deer |
z | Sika deer |
z | Axis deer | chital
z | Muntjac | barking deer
z | Dik-dik |
z | Hartebeest |
z | Duiker |
z | Gaur | indian bison
o | Okapi |
o | Saola |
o | Blackbuck |
o | Addax |
o | Banteng |
o | Anoa |
o | Markhor |
o | Tahr | himalayan tahr
o | Takin |
o | Serow |
o | Goral |
o | Nilgai |
o | Saiga | saiga antelope
o | Gerenuk |
o | Klipspringer |
o | Pudu |
o | Musk deer |
o | Bontebok | blesbok
o | Topi |
o | Sitatunga |
o | Lechwe |
o | Aoudad | barbary sheep
o | European bison | wisent
o | Pere David's deer |
o | Water deer | chinese water deer
o | Steenbok |
o | Oribi |
o | Kouprey |
q | Chevrotain | mouse deer; water chevrotain | This tiny ruminant has a poorly developed omasum, so its stomach has three clear chambers instead of four.
x | Camel | llama; alpaca; vicuna; guanaco; camelid; dromedary; bactrian camel | Camelids chew cud but are pseudoruminants, with a three-compartment stomach.
x | Horse | donkey; zebra; mule | Equids are hindgut fermenters.
x | Pig | hog; hippo; hippopotamus; peccary | Even-toed, but not a ruminant.
x | Rabbit | hare | Rabbits are hindgut fermenters.
`),
  prompt("dog-tick-borne", "A tick-borne disease of dogs", "The pathogen's name counts.", `
h | Lyme disease | borreliosis; borrelia; borrelia burgdorferi
p | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii; rickettsia
m | Ehrlichiosis | ehrlichia; canine monocytic ehrlichiosis; ehrlichia canis; ehrlichia ewingii
m | Anaplasmosis | anaplasma; anaplasma phagocytophilum
m | Babesiosis | babesia; babesia canis; babesia gibsoni; piroplasmosis
z | Tick paralysis |
z | Hepatozoonosis | hepatozoon; hepatozoon canis; hepatozoon americanum; american canine hepatozoonosis
z | Tularemia | francisella; francisella tularensis
z | Bartonellosis | bartonella
o | Cyclic thrombocytopenia | infectious cyclic thrombocytopenia; anaplasma platys
o | Tick-borne encephalitis | TBE
o | Mediterranean spotted fever | rickettsia conorii; boutonneuse fever
o | Relapsing fever | tick-borne relapsing fever; borrelia turicatae; borrelia hermsii
o | Louping ill | louping ill virus
q | Rangeliosis | rangelia; rangelia vitalii; nambiuvu | Found in South America. The name nambiuvu means "bloody ears", after its best-known sign.
x | Cytauxzoonosis | cytauxzoon; cytauxzoon felis; bobcat fever | Tick-borne, but a disease of cats.
x | Heartworm | heartworm disease; dirofilaria | Mosquitoes spread heartworm.
x | Leishmaniasis | leishmania; leishmaniosis | Sand flies are the usual vector.
x | Plague | yersinia pestis | Fleas spread plague.
`),
  prompt("horse-forelimb-bone", "A bone in a horse's forelimb", "From the shoulder down. Numbered names count.", `
h | Cannon bone | third metacarpal; third metacarpal bone; metacarpal; metacarpus; MC3; MCIII; metacarpal 3; metacarpal III
h | Radius |
p | Navicular bone | distal sesamoid; distal sesamoid bone
m | Humerus |
m | Scapula | shoulder blade
m | Ulna | olecranon
m | Coffin bone | distal phalanx; third phalanx; P3; PIII; pedal bone
m | Long pastern bone | long pastern; proximal phalanx; first phalanx; P1
m | Short pastern bone | short pastern; middle phalanx; second phalanx; P2
z | Splint bone | second metacarpal; fourth metacarpal; MC2; MC4; small metacarpal
z | Proximal sesamoid bone | proximal sesamoid; sesamoid; sesamoids
z | Accessory carpal bone | accessory carpal; pisiform
z | Radial carpal bone | radial carpal
z | Third carpal bone | third carpal; C3
z | Intermediate carpal bone | intermediate carpal
o | Ulnar carpal bone | ulnar carpal
o | Second carpal bone | second carpal; C2
o | Fourth carpal bone | fourth carpal; C4
q | First carpal bone | first carpal; C1 | Only some horses have this pea-sized bone. On radiographs it can be mistaken for a chip fracture.
x | Clavicle | collarbone | Horses have no functional clavicle. Muscle slings the trunk between the forelimbs.
x | Femur | tibia; fibula; patella; talus; calcaneus; metatarsal; pelvis | That one is in the hindlimb.
x | Carpus | knee; fetlock; carpal; carpal bones; pastern | That is a joint or region. Name one bone.
`),
  prompt("sedation-anesthesia-drug", "A drug used to sedate or anesthetize animals", "Any species. Generic and brand names count.", `
h | Propofol | propoflo; diprivan
h | Ketamine | ketaset; vetalar
h | Isoflurane | iso; isoflo
p | Etorphine | M99; immobilon
m | Dexmedetomidine | dexdomitor; dexmed
m | Acepromazine | ace; ACP; promace
m | Midazolam | versed; midaz
m | Diazepam | valium
m | Xylazine | rompun; anased
m | Butorphanol | torb; torbugesic; torbutrol
m | Sevoflurane | sevo; sevoflo
m | Tiletamine-zolazepam | telazol; zoletil; tiletamine; zolazepam
m | Lidocaine | lignocaine
z | Alfaxalone | alfaxan; alfax
z | Detomidine | dormosedan
z | Medetomidine | domitor
z | Romifidine | sedivet
z | Trazodone |
z | Gabapentin | bonqat
z | Etomidate |
z | Guaifenesin | GG; GGE
z | Fentanyl |
z | Hydromorphone | hydro
z | Morphine |
z | Methadone |
z | Buprenorphine | bup; simbadol; buprenex
z | Bupivacaine | nocita
z | Nitrous oxide | laughing gas
z | Thiopental | pentothal; thiopentone
z | Pentobarbital | pentobarbitone; nembutal
z | Desflurane |
z | Halothane |
o | Tricaine | MS-222; MS222; tricaine methanesulfonate; tricaine mesylate
o | Carfentanil |
o | Thiafentanil |
o | Azaperone | stresnil
o | Remifentanil |
o | Medetomidine-vatinoxan | zenalpha; vatinoxan
o | Chloral hydrate |
o | Methoxyflurane |
o | Benzocaine |
q | Clove oil | eugenol; isoeugenol; oil of cloves | Its active ingredient, eugenol, has been used to anesthetize fish.
x | Atipamezole | antisedan; naloxone; flumazenil; yohimbine; tolazoline | That is a reversal agent.
x | Maropitant | cerenia | That is an antiemetic.
`),
  prompt("dog-toxic-food", "A food or drink that can poison dogs", "Kitchen and pantry items, including ingredients.", `
h | Chocolate | cocoa; dark chocolate; cocoa powder; bakers chocolate
h | Grapes | grape; raisins; raisin; currants; sultanas
h | Onion | onions; onion powder
p | Xylitol | birch sugar; sugar free gum; sugarless gum
m | Macadamia nuts | macadamia; macadamias; macadamia nut
m | Garlic | garlic powder
m | Alcohol | ethanol; beer; wine; liquor
m | Coffee | caffeine; tea; coffee beans; coffee grounds; energy drinks
m | Avocado | persin
z | Raw yeast dough | bread dough; raw bread dough; yeast dough; dough; pizza dough; yeast
z | Chives | chive
z | Leeks | leek
z | Shallots | shallot
z | Salt | table salt; salt dough; sodium chloride; play dough
z | Moldy food | moldy cheese; moldy bread; mycotoxins; tremorgenic mycotoxins; blue cheese
z | Mushrooms | wild mushrooms; mushroom; amanita; death cap
z | Cannabis edibles | cannabis; marijuana; THC; edibles; pot brownies; weed
z | Rhubarb | rhubarb leaves
z | Cherry pits | cherries; apricot pits; peach pits; apple seeds; stone fruit pits
z | Hops |
o | Nutmeg |
o | Raw salmon | salmon; raw trout; raw fish
o | Bitter almonds | bitter almond
o | Green potatoes | green potato; potato; raw potato; solanine
o | Green tomatoes | green tomato; tomato leaves; tomatine
o | Star fruit | starfruit; carambola
o | Black walnuts | black walnut; walnuts; moldy walnuts
q | Tamarind | cream of tartar; tartaric acid | Tamarind is rich in tartaric acid, a leading suspect in why grapes damage dogs' kidneys.
x | Peanut butter | peanuts | Safe unless it is sweetened with xylitol.
x | Bones | cooked bones; chicken bones | An injury and obstruction risk, but not a poison.
`),
];
