// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set2 = [
  prompt("small-animal-parasite", "A parasite of dogs or cats", "Internal or external. Common or scientific names count.", `
h | Flea | fleas; ctenocephalides; ctenocephalides felis; cat flea
h | Tick | ticks; ixodes; dermacentor; rhipicephalus; amblyomma
h | Heartworm | heartworms; dirofilaria; dirofilaria immitis
h | Roundworm | roundworms; toxocara; toxocara canis; toxocara cati; ascarid; ascarids
p | Toxoplasma | toxoplasma gondii; toxo; toxoplasmosis
m | Hookworm | hookworms; ancylostoma; ancylostoma caninum; uncinaria
m | Whipworm | whipworms; trichuris; trichuris vulpis
m | Tapeworm | tapeworms; dipylidium; dipylidium caninum; taenia
m | Giardia | giardiasis; giardia duodenalis
m | Ear mite | ear mites; otodectes; otodectes cynotis
m | Demodex | demodex canis; demodectic mange; demodicosis
m | Sarcoptes | scabies; sarcoptic mange; sarcoptes scabiei
m | Coccidia | isospora; cystoisospora; coccidiosis
z | Lice | louse; trichodectes; linognathus; felicola
z | Cheyletiella | walking dandruff; cheyletiellosis
z | Notoedres | notoedres cati; feline scabies
z | Cuterebra | bot fly; botfly; botfly larva
z | Tritrichomonas | tritrichomonas foetus; tritrichomonas blagburni; trichomonas
z | Babesia | babesiosis
z | Leishmania | leishmaniasis; leishmaniosis
z | Cryptosporidium | crypto
z | Feline lungworm | aelurostrongylus; aelurostrongylus abstrusus; lungworm
z | Strongyloides | threadworm; strongyloides stercoralis
z | Echinococcus | echinococcus granulosus; echinococcus multilocularis
z | Neospora | neospora caninum
z | Harvest mite | chigger; chiggers; harvest mites; trombicula; neotrombicula
o | Physaloptera | stomach worm; stomach worms
o | Spirocerca lupi | spirocerca; esophageal worm
o | Cytauxzoon | cytauxzoon felis
o | Hepatozoon | hepatozoon canis; hepatozoon americanum
o | Paragonimus | lung fluke; paragonimus kellicotti
o | Eucoleus | capillaria; eucoleus aerophilus; eucoleus boehmi
o | Angiostrongylus vasorum | angiostrongylus; french heartworm
o | Tongue worm | linguatula; linguatula serrata
o | Eyeworm | thelazia; eye worm; thelazia callipaeda; onchocerca lupi
o | Alaria | alaria canis
o | Nanophyetus | nanophyetus salmincola; salmon poisoning fluke
o | Heterobilharzia | heterobilharzia americana; schistosome
o | Platynosomum | platynosomum fastosum; cat liver fluke; lizard poisoning
o | Baylisascaris | baylisascaris procyonis; raccoon roundworm
o | Trypanosoma cruzi | trypanosoma; chagas disease
o | Nasal mite | nasal mites; pneumonyssoides; pneumonyssoides caninum
o | Lynxacarus | lynxacarus radovskyi; cat fur mite
o | Mesocestoides |
o | Spirometra | zipper worm; sparganum
q | Giant kidney worm | dioctophyme; dioctophyme renale; dioctophyma renale; kidney worm | Dioctophyme renale can grow to around a metre and usually destroys the right kidney.
x | Ringworm | dermatophyte; microsporum; dermatophytosis | Ringworm is a fungus, not a worm.
`),
  prompt("horse-colic", "A cause of colic in horses", "Any cause of abdominal pain counts.", `
h | Gas colic | gas; spasmodic colic; tympany; gas distension
h | Impaction | impaction colic; large colon impaction; pelvic flexure impaction; feed impaction; constipation
p | Strangulating lipoma | lipoma; pedunculated lipoma; strangulating pedunculated lipoma
m | Large colon volvulus | colon torsion; large colon torsion; colon volvulus; twisted gut; torsion; volvulus; twist; LCV
m | Sand colic | sand; sand impaction; sand enteropathy
m | Enterolith | enteroliths; enterolithiasis; intestinal stone
m | Gastric ulcers | gastric ulcer; ulcers; EGUS; equine gastric ulcer syndrome
m | Parasites | worms; parasitism; parasite burden
m | Colitis | enterocolitis; diarrhea
m | Dehydration | not drinking; lack of water
m | Diet change | feed change; sudden feed change; change in feed
z | Nephrosplenic entrapment | left dorsal displacement; LDD; NSE; renosplenic entrapment; left dorsal displacement of the large colon
z | Right dorsal displacement | RDD; right dorsal displacement of the large colon
z | Epiploic foramen entrapment | EFE; epiploic foramen
z | Intussusception |
z | Small strongyles | cyathostomes; cyathostominosis; cyathostomins; larval cyathostominosis
z | Large strongyles | strongylus vulgaris; verminous arteritis; bloodworms; strongyles
z | Tapeworms | tapeworm; anoplocephala; anoplocephala perfoliata
z | Ascarid impaction | parascaris; ascarids; roundworms; parascaris equorum
z | Meconium impaction | meconium; retained meconium
z | Grain overload | carbohydrate overload
z | Cecal impaction | cecal rupture
z | Ileal impaction | coastal bermuda hay
z | Gastric impaction |
z | Proximal enteritis | DPJ; duodenitis proximal jejunitis; anterior enteritis
z | Inguinal hernia | scrotal hernia
z | Umbilical hernia |
z | Mesenteric rent | mesenteric tear
z | Peritonitis |
z | Uterine torsion |
z | Right dorsal colitis | NSAID toxicity; bute toxicity; phenylbutazone; NSAIDs
z | Potomac horse fever | PHF; neorickettsia risticii
z | Salmonellosis | salmonella
z | Blister beetle toxicosis | blister beetle; blister beetles; cantharidin
z | Cribbing | crib biting; windsucking
o | Diaphragmatic hernia |
o | Fecalith | bezoar; trichobezoar
o | Gallstones | cholelithiasis; choledocholithiasis; biliary stones
o | Urinary stones | urolithiasis; bladder stone; bladder stones; kidney stones
o | Equine grass sickness | grass sickness; equine dysautonomia
o | Intestinal lymphoma | lymphoma
o | Mesodiverticular band | meckels diverticulum
o | Gastrosplenic ligament entrapment | gastrosplenic entrapment
o | Ovulation | mid cycle pain
q | Lethal white foal syndrome | lethal white; lethal white overo syndrome; overo lethal white syndrome; aganglionosis; ileocolonic aganglionosis | Affected foals inherit two copies of an EDNRB mutation and are born without working nerves in part of the gut.
x | Tying up | rhabdomyolysis; exertional rhabdomyolysis; laminitis; pleuropneumonia; choke | It can look like colic, but the pain is not abdominal.
`),
  prompt("cattle-infectious", "An infectious disease of cattle", "Bacterial, viral, parasitic, fungal or prion.", `
h | Mastitis |
h | Bovine viral diarrhea | BVD; BVDV; bovine viral diarrhea virus
h | Bovine respiratory disease | BRD; shipping fever; pneumonia; bovine respiratory disease complex
h | Foot and mouth disease | FMD; hoof and mouth disease; foot and mouth
p | Bovine spongiform encephalopathy | BSE; mad cow disease; mad cow
m | Johne's disease | johnes; paratuberculosis; mycobacterium paratuberculosis
m | Blackleg | clostridium chauvoei
m | Anthrax | bacillus anthracis
m | Brucellosis | bangs disease; brucella; brucella abortus
m | Bovine tuberculosis | tuberculosis; TB; bovine TB; mycobacterium bovis
m | Infectious bovine rhinotracheitis | IBR; red nose; bovine herpesvirus 1; BHV1
m | Pinkeye | pink eye; infectious bovine keratoconjunctivitis; IBK; moraxella bovis
m | Foot rot | footrot; interdigital necrobacillosis
m | Leptospirosis | lepto; leptospira
m | Salmonellosis | salmonella
m | Rabies |
m | Ringworm | dermatophytosis; trichophyton
m | Bovine leukosis | BLV; enzootic bovine leukosis; bovine leukemia virus
m | Digital dermatitis | hairy heel warts; heel warts; mortellaro; hairy heel wart
m | Calf scours | scours; neonatal calf diarrhea; rotavirus
z | Anaplasmosis | anaplasma; anaplasma marginale
z | Babesiosis | texas fever; cattle tick fever; babesia
z | Trichomoniasis | trich; tritrichomonas foetus; trichomonosis
z | Vibriosis | campylobacteriosis; vibrio; campylobacter
z | Neosporosis | neospora; neospora caninum
z | Lumpy jaw | actinomycosis; actinomyces bovis
z | Wooden tongue | actinobacillosis
z | Listeriosis | listeria; circling disease
z | Tetanus | lockjaw; clostridium tetani
z | Botulism | clostridium botulinum
z | Winter dysentery | bovine coronavirus; coronavirus
z | Coccidiosis | coccidia; eimeria
z | Cryptosporidiosis | crypto; cryptosporidium
z | Bovine respiratory syncytial virus | BRSV
z | Parainfluenza 3 | PI3; parainfluenza
z | Papillomatosis | warts; bovine papillomavirus
z | Bluetongue | blue tongue
z | Mycoplasma bovis | mycoplasma
z | Lumpy skin disease | LSD
z | Vesicular stomatitis | VSV
z | Histophilosis | histophilus; histophilus somni; TEME
z | Enterotoxemia | clostridium perfringens; overeating disease
z | Q fever | coxiella; coxiella burnetii
z | Epizootic hemorrhagic disease | EHD
o | Malignant catarrhal fever | MCF
o | Contagious bovine pleuropneumonia | CBPP
o | Theileriosis | east coast fever; theileria
o | Heartwater | cowdriosis; ehrlichia ruminantium
o | Rift Valley fever | RVF
o | Hemorrhagic septicemia | pasteurella multocida
o | Nagana | trypanosomiasis; african trypanosomiasis
o | Malignant edema | clostridium septicum
o | Bacillary hemoglobinuria | clostridium haemolyticum
o | Black disease | infectious necrotic hepatitis; clostridium novyi
o | Akabane disease | akabane virus
o | Schmallenberg virus | schmallenberg
o | Dermatophilosis | rain rot; rain scald
o | Besnoitiosis | besnoitia
o | Pseudorabies | mad itch; aujeszkys disease
o | Bovine ephemeral fever | three day sickness; ephemeral fever
q | Rinderpest | cattle plague | Declared eradicated in 2011. Smallpox is the only other disease wiped out worldwide.
x | Milk fever | hypocalcemia; ketosis; grass tetany; hypomagnesemia; acidosis | That is metabolic, not infectious.
x | Hardware disease | traumatic reticuloperitonitis; bloat; displaced abomasum; LDA | That starts with a mechanical or digestive problem, not an infection.
`),
  prompt("seizure-cause", "A cause of seizures in dogs or cats", "Inside or outside the brain. Specific toxins count.", `
h | Epilepsy | idiopathic epilepsy
h | Brain tumor | meningioma; glioma; intracranial neoplasia; brain cancer
h | Hypoglycemia | low blood sugar; low blood glucose
h | Toxin ingestion | toxins; toxin; poison; poisoning
p | Canine distemper | distemper; CDV; distemper virus
m | Xylitol toxicosis | xylitol
m | Chocolate toxicosis | chocolate; theobromine; caffeine
m | Head trauma | traumatic brain injury; TBI; trauma; hit by car
m | Hepatic encephalopathy | liver failure; liver disease; HE
m | Portosystemic shunt | liver shunt; PSS
m | Permethrin toxicosis | permethrin; pyrethrin; pyrethroid; pyrethrins
m | Hydrocephalus |
m | Encephalitis | meningoencephalitis; GME; MUE; MUO; NME; meningitis; pug dog encephalitis
m | Hypocalcemia | eclampsia; low calcium
m | Stroke | cerebrovascular accident; CVA
m | Insulinoma |
m | Ethylene glycol toxicosis | ethylene glycol; antifreeze
m | Feline infectious peritonitis | FIP
m | Toxoplasmosis | toxoplasma
m | Rabies |
z | Metaldehyde toxicosis | metaldehyde; slug bait; snail bait
z | Strychnine toxicosis | strychnine; gopher bait
z | Bromethalin toxicosis | bromethalin
z | Lead toxicosis | lead
z | Hyponatremia | low sodium
z | Hypernatremia | high sodium; salt toxicosis
z | Organophosphate toxicosis | organophosphate; organophosphates; carbamates
z | Cryptococcosis | cryptococcus
z | Neosporosis | neospora
z | Thiamine deficiency | vitamin B1 deficiency
z | Uremic encephalopathy | uremia; kidney failure; renal failure
z | Polycythemia | erythrocytosis
z | Hypertension | high blood pressure; hypertensive encephalopathy
z | Lissencephaly |
z | Tremorgenic mycotoxins | moldy food; penitrem a; mycotoxins
z | Insulin overdose | insulin
z | Hypoxia | low oxygen; cardiac arrest
z | Heat stroke | heatstroke; hyperthermia
z | Amphetamine toxicosis | amphetamines; amphetamine; adderall
o | Lafora disease | myoclonic epilepsy
o | Isoniazid toxicosis | isoniazid
o | 5-fluorouracil toxicosis | 5-fluorouracil; fluorouracil; 5-FU; 5FU
o | Feline ischemic encephalopathy | cuterebra; cuterebra migration
o | L-2-hydroxyglutaric aciduria | L2HGA
o | Neuronal ceroid lipofuscinosis | NCL; batten disease
o | Water intoxication | water toxicity
o | Sago palm toxicosis | sago palm; cycad
o | GM1 gangliosidosis | gangliosidosis; GM2 gangliosidosis; lysosomal storage disease
o | Hippocampal necrosis | feline hippocampal necrosis; LGI1 encephalitis
q | Feline audiogenic reflex seizures | tom and jerry syndrome; audiogenic seizures; FARS; audiogenic reflex seizures | Older cats can seize at sounds such as crinkling foil. The press named it Tom and Jerry syndrome.
x | Syncope | fainting; vestibular disease; narcolepsy | It can be mistaken for a seizure, but it is a different event.
`),
  prompt("suture-pattern", "A suture pattern", "The pattern, not the material or the knot.", `
h | Simple interrupted | interrupted
h | Simple continuous | continuous; running; simple running
p | Ford interlocking | ford; interlocking; lock stitch; locking stitch; blanket stitch; continuous lock
m | Cruciate | cross mattress; cruciate mattress; X mattress
m | Horizontal mattress |
m | Vertical mattress |
m | Purse string |
m | Subcuticular | intradermal; subcuticular continuous; buried subcuticular
m | Cushing |
m | Lembert |
m | Connell |
z | Utrecht |
z | Halsted |
z | Parker-Kerr |
z | Gambee |
z | Far-near-near-far | near far far near; far far near near
z | Chinese finger trap | finger trap; roman sandal
z | Walking suture | walking; walking sutures
z | Mayo mattress | vest over pants; mayo
z | Stent | tie over; tie over bandage; bolster
o | Locking loop | kessler; modified kessler
o | Three-loop pulley | 3 loop pulley
o | Bunnell | bunnell mayer
o | Krackow |
o | Schmieden |
o | Czerny |
o | Quilled | quill
q | Buhner | buhner stitch; buhner suture | A deep stitch around the vulva, placed with a long needle to hold back vaginal prolapse in cows.
x | Surgeon's knot | square knot; granny knot; miller's knot; aberdeen knot | That is a knot.
x | Vicryl | PDS; monocryl; nylon; silk; prolene; catgut; chromic gut; ethilon | That is a suture material.
`),
  prompt("small-animal-heart", "A heart condition in dogs or cats", "Congenital, acquired or a rhythm problem.", `
h | Congestive heart failure | CHF; heart failure
h | Mitral valve disease | MMVD; myxomatous mitral valve disease; DMVD; endocardiosis; mitral regurgitation; mitral insufficiency; degenerative mitral valve disease
h | Heartworm disease | heartworms; HWD
h | Hypertrophic cardiomyopathy | HCM; HOCM
h | Dilated cardiomyopathy | DCM
p | Tetralogy of Fallot | tetralogy; TOF
m | Arrhythmia | dysrhythmia
m | Cardiomyopathy |
m | Patent ductus arteriosus | PDA
m | Atrial fibrillation | afib; a fib; AF
m | Pericardial effusion | cardiac tamponade; tamponade
m | Pulmonic stenosis | pulmonary stenosis
m | Subaortic stenosis | SAS; aortic stenosis
m | Endocarditis | bacterial endocarditis; infective endocarditis; vegetative endocarditis
m | Ventricular tachycardia | vtach; v tach; VT
m | Atrioventricular block | AV block; heart block; third degree AV block; complete heart block
m | Ventricular septal defect | VSD
m | Hemangiosarcoma | HSA; right atrial mass; cardiac hemangiosarcoma
z | Sick sinus syndrome | SSS
z | Arrhythmogenic right ventricular cardiomyopathy | ARVC; boxer cardiomyopathy
z | Atrial septal defect | ASD
z | Restrictive cardiomyopathy | RCM
z | Myocarditis |
z | Tricuspid valve dysplasia | tricuspid dysplasia; TVD
z | Mitral valve dysplasia | mitral dysplasia
z | Heart base tumor | chemodectoma; aortic body tumor
z | Aortic thromboembolism | ATE; saddle thrombus; FATE
z | Pulmonary hypertension |
z | Supraventricular tachycardia | SVT
z | Ventricular premature complexes | VPC; VPCs; PVC; PVCs; premature ventricular contractions
z | Atrial standstill |
z | Peritoneopericardial diaphragmatic hernia | PPDH
z | Persistent right aortic arch | PRAA; vascular ring anomaly
z | Taurine deficiency | taurine deficiency cardiomyopathy
z | Doxorubicin cardiotoxicity | doxorubicin
z | Caval syndrome | vena cava syndrome
z | Bundle branch block | right bundle branch block; left bundle branch block
z | Cor pulmonale |
z | Tricuspid regurgitation | tricuspid insufficiency
z | Ventricular fibrillation | vfib; v fib
o | Ebstein's anomaly | ebstein anomaly
o | Endocardial fibroelastosis |
o | Eisenmenger's syndrome | eisenmenger syndrome
o | Double-chambered right ventricle | DCRV
o | Double outlet right ventricle | DORV
o | Constrictive pericarditis |
o | Truncus arteriosus | persistent truncus arteriosus
o | Transposition of the great arteries | transposition of the great vessels; TGA
o | Aortopulmonary window |
o | Accessory pathway | wolff parkinson white; WPW; orthodromic atrioventricular reciprocating tachycardia
o | Left atrial rupture | left atrial tear; atrial rupture
o | Transient myocardial thickening | TMT
q | Cor triatriatum | cor triatriatum dexter; cor triatriatum sinister | A membrane divides one atrium, so the heart appears to have three. In dogs it is usually the right atrium.
x | Heart murmur | murmur; gallop; cough | That is a clinical finding, not the condition behind it.
`),
  prompt("surgical-instrument", "An instrument used in veterinary surgery", "Any species. Eponyms count.", `
h | Scalpel | scalpel blade; scalpel handle; blade; bard parker
h | Scissors | surgical scissors
h | Forceps | thumb forceps; tweezers
h | Needle holder | needle holders; needle driver; needle drivers
h | Hemostat | hemostats; hemostatic forceps; clamp
p | Emasculator | emasculators
m | Kelly forceps | kelly; kelly hemostat; kellys
m | Mosquito forceps | mosquito; mosquito hemostat; halsted mosquito
m | Carmalt | carmalts; rochester carmalt; carmalt forceps
m | Towel clamp | towel clamps; backhaus; backhaus towel clamp
m | Metzenbaum scissors | metzenbaum; metzenbaums; metz
m | Mayo scissors | mayos; mayo
m | Retractor | retractors
m | Spay hook | snook hook; snook; covault hook
m | Adson forceps | adson; brown adson; adson brown
m | Allis tissue forceps | allis; allis forceps
m | Electrocautery | bovie; cautery; electrosurgery
z | Babcock forceps | babcock; babcocks
z | Gelpi retractor | gelpi; gelpis
z | Weitlaner retractor | weitlaner
z | Balfour retractor | balfour
z | Army-Navy retractor | army navy
z | Senn retractor | senn
z | Mayo-Hegar | mayo hegar needle holder
z | Olsen-Hegar | olsen hegar needle holder
z | DeBakey forceps | debakey; debakeys
z | Doyen forceps | doyen; doyens
z | Rat tooth forceps | rat tooth
z | Periosteal elevator | elevator; freer; freer elevator
z | Rongeurs | rongeur
z | Curette | bone curette
z | Osteotome | chisel
z | Mallet |
z | Bone saw | oscillating saw; sagittal saw
z | Poole suction tip | poole; suction; suction tip
z | Frazier suction tip | frazier
z | Burdizzo | emasculatome
z | Iris scissors | iris
z | Surgical laser | laser; CO2 laser
z | Vessel sealer | ligasure; harmonic scalpel
z | Trocar | trocar and cannula
z | Elastrator | bander
o | Ecraseur | chain ecraseur
o | Trephine | michele trephine
o | Finochietto retractor | finochietto; rib spreader
o | Castroviejo | castroviejo needle holder
o | Satinsky clamp | satinsky
o | Gigli wire | gigli saw; gigli
o | Hohmann retractor | hohmann
o | Kerrison rongeur | kerrison
o | Jacobs chuck |
o | Verbrugge forceps | verbrugge
o | Kern bone-holding forceps | kern
o | Potts scissors | potts
o | Groove director | grooved director
o | Rochester-Pean | pean; pean forceps
o | Fetotome | embryotome
q | Henderson castration tool | henderson; henderson tool | It fits a power drill and twists the spermatic cord until it seals and separates.
x | Stethoscope | otoscope; thermometer; endoscope | That is mainly a diagnostic tool.
x | Suture | needle; sutures; staples | That is a consumable. Name an instrument.
`),
];
