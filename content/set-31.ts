// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set31 = [
  prompt("domesticated-animal", "A domesticated animal species", "Livestock, pets, working animals and other species bred by people for many generations, including farmed fish, birds and insects. Breeds do not count.", `
h | Dog | canis familiaris; canis lupus familiaris; domestic dog; puppy; hound | The first animal people domesticated, well before farming began.
h | Cat | felis catus; domestic cat; house cat; kitten; barn cat; felis silvestris catus | A mouse catcher that more or less invited itself into the granary.
h | Horse | equus caballus; domestic horse; pony; equus ferus caballus; mare; stallion | The namesake answer in a game called Hoofbeats.
h | Cow | cattle; bos taurus; taurine cattle; domestic cattle; bull; ox; oxen; steer; bovine; dairy cow; beef cattle | Descended from the extinct aurochs and now a farm fixture everywhere.
p | Llama | lama glama | An Andean pack animal that people reach for to look less obvious.
m | Pig | sus domesticus; sus scrofa domesticus; swine; hog; domestic pig; pot-bellied pig; sow | Domesticated separately in the Near East and in China.
m | Sheep | ovis aries; domestic sheep; lamb; ewe; ram | Kept for meat long before anyone bred it for wool.
m | Goat | capra hircus; capra aegagrus hircus; domestic goat; doe goat; billy goat | One of the earliest farm animals, bred from the bezoar ibex.
m | Chicken | gallus gallus domesticus; gallus domesticus; hen; rooster; domestic fowl; domestic chicken; broiler; poultry; fowl | The most numerous bird on Earth, descended from junglefowl.
m | Turkey | meleagris gallopavo; domestic turkey; meleagris gallopavo domesticus | Domesticated in Mexico long before any Thanksgiving table.
m | Duck | anas platyrhynchos domesticus; domestic duck; pekin duck; mallard duck; mallard; anas platyrhynchos | Nearly every farm duck traces back to the mallard.
m | Goose | geese; anser anser domesticus; domestic goose; greylag goose; gander; anser anser | A farm bird with two wild ancestors, one European and one Asian.
m | Donkey | equus asinus; ass; burro; equus africanus asinus; domestic donkey; jack; jenny | The African wild ass became the pack animal of ancient Egypt.
m | Rabbit | oryctolagus cuniculus; domestic rabbit; bunny; european rabbit | All pet breeds come from the single European species.
m | Guinea pig | cavia porcellus; cavy; cuy; guinea pigs | Raised for meat in the Andes thousands of years before it was a pet.
m | Alpaca | vicugna pacos; lama pacos | Bred for fine fleece from the wild vicuna.
m | Camel | camelus; one-humped camel; dromedary; camelus dromedarius; dromedary camel; arabian camel | The one-humped kind survives almost entirely as a domestic animal.
m | Honey bee | apis mellifera; western honey bee; european honey bee; bee; honeybee | Livestock with wings, and under veterinary drug rules in the United States.
m | Ferret | mustela furo; mustela putorius furo; domestic ferret | Bred from the polecat to chase rabbits out of burrows.
m | Goldfish | carassius auratus; fancy goldfish | Chinese breeders turned a dull carp into an ornament.
m | Hamster | syrian hamster; golden hamster; mesocricetus auratus; dwarf hamster; phodopus; roborovski hamster; phodopus campbelli; phodopus sungorus; chinese hamster; cricetulus griseus | Pet Syrian hamsters go back to a few animals caught in 1930.
m | Rat | rattus norvegicus; fancy rat; laboratory rat; domestic rat; lab rat; pet rat; rattus norvegicus domestica | Victorian rat catchers bred the odd colored ones as pets.
m | Mouse | mus musculus; mice; fancy mouse; laboratory mouse; lab mouse; house mouse; pet mouse | Mouse fanciers supplied the strains that founded modern genetics.
m | Water buffalo | bubalus bubalis; buffalo; domestic buffalo; river buffalo; swamp buffalo; domestic water buffalo; carabao; asian buffalo | Its milk makes true mozzarella, and it plows many Asian rice fields.
m | Yak | bos grunniens; domestic yak | Carries loads and gives milk at heights that sicken cattle.
m | Pigeon | columba livia domestica; columba livia; rock dove; homing pigeon; rock pigeon; domestic pigeon; racing pigeon; fancy pigeon; squab | City flocks are escaped descendants of domestic birds.
m | Reindeer | rangifer tarandus; caribou; domestic reindeer; rangifer | The only deer with a long history of domestication, still herded by the Sami.
z | Bactrian camel | camelus bactrianus; two-humped camel | Two humps and a winter coat suited the cold Silk Road.
z | Zebu | bos indicus; indicine cattle; humped cattle; bos taurus indicus; zebu cattle | Humped cattle from South Asia had their own separate domestication.
z | Silkworm | bombyx mori; silk moth; domestic silk moth; silkmoth; mulberry silkworm | So changed by breeding that the adult moth can no longer fly.
z | Canary | serinus canaria; serinus canaria domestica; domestic canary | Prized for song and once carried down coal mines.
z | Budgerigar | melopsittacus undulatus; budgie; parakeet; shell parakeet | A green Australian parrot now bred in dozens of colors.
z | Cockatiel | nymphicus hollandicus | Bred in captivity since the 1800s, with many color forms.
z | Guinea fowl | numida meleagris; helmeted guineafowl; guinea hen; domestic guineafowl; guineafowl; keet | An African farm bird valued as a noisy watchman and tick eater.
z | Quail | coturnix japonica; japanese quail; coturnix quail; coturnix; common quail; bobwhite quail; northern bobwhite | Farmed for tiny eggs, and mature at about six weeks.
z | Muscovy duck | cairina moschata; muscovy; cairina moschata domestica | The one farm duck that does not descend from the mallard.
z | Mule | hinny; mules; hinnies | A bred hybrid rather than a true species, but thoroughly domestic.
z | Koi | cyprinus rubrofuscus; carp; common carp; cyprinus carpio; koi carp; nishikigoi; amur carp; domestic carp | Rice-field carp became living ornaments in Japan.
z | Mink | neogale vison; neovison vison; american mink; farmed mink; domestic mink; mustela vison | Fur farms have bred it in many colors since the 1800s.
z | Chinchilla | chinchilla lanigera; long-tailed chinchilla; chinchillas | Most pets descend from a small group brought to California in 1923.
z | Gerbil | meriones unguiculatus; mongolian gerbil; mongolian jird; jird | Laboratories bred it first, and pet shops followed.
z | Ostrich | struthio camelus; common ostrich | Farmed since the 1800s, when hat feathers paid better than meat.
z | Emu | dromaius novaehollandiae | Farmed for oil, leather and lean meat, with a boom in the 1990s.
z | Peafowl | peacock; pavo cristatus; indian peafowl; peahen; blue peafowl; pavo | Strutted in palace gardens for thousands of years.
z | Pheasant | phasianus colchicus; ring-necked pheasant; common pheasant; golden pheasant | Raised by the million for release as a game bird.
z | Betta | betta splendens; siamese fighting fish; betta fish; fighting fish | Selected for aggression in Thailand centuries before it had fancy fins.
z | Guppy | poecilia reticulata; guppies | Hobby breeders have given it endless tails and colors.
z | Trout | rainbow trout; oncorhynchus mykiss; brown trout | Hatcheries have reared selected lines for well over a century.
z | Salmon | atlantic salmon; salmo salar; farmed salmon | Norwegian breeding programs created a fast-growing farm strain from the 1970s.
z | Tilapia | nile tilapia; oreochromis niloticus; oreochromis | A selected farm fish now raised in more than a hundred countries.
z | Catfish | channel catfish; ictalurus punctatus | The leading farmed food fish of the American South.
z | Dove | ringneck dove; barbary dove; streptopelia risoria; ring-necked dove; ring dove; domestic dove | A gentle cage bird bred from the African collared dove.
o | Gayal | mithun; bos frontalis; mithan; drung ox | A hill animal of northeast India and nearby lands, related to the gaur.
o | Bali cattle | banteng; bos javanicus; bos javanicus domesticus; bos domesticus | Indonesia's farm cattle come from the wild banteng, not the aurochs.
o | Society finch | bengalese finch; lonchura striata domestica; lonchura domestica | A cage bird that never existed in the wild.
o | Zebra finch | taeniopygia guttata; taeniopygia castanotis; finch | Bred by hobbyists and by scientists who study birdsong.
o | Java sparrow | lonchura oryzivora; java finch; java rice sparrow; padda oryzivora; rice bird | Better off in cages than at home, where it is now endangered.
o | Lovebird | peach-faced lovebird; agapornis roseicollis; rosy-faced lovebird; agapornis | A small African parrot with many captive-bred colors.
o | Swan goose | chinese goose; anser cygnoides; african goose; anser cygnoides domesticus | The Asian ancestor of knobbed farm geese.
o | Mute swan | swan; cygnus olor | English landowners once marked and ate semi-domestic flocks.
o | Bumblebee | bombus terrestris; bombus impatiens; bumble bee; bombus | Reared in boxes since the 1980s to pollinate greenhouse tomatoes.
o | Stingless bee | melipona; melipona beecheii; mayan stingless bee; xunan kab; meliponine bee; tetragonula | The Maya kept it for honey long before European hives arrived.
o | Eastern honey bee | apis cerana; asian honey bee; indian honey bee | Asia's own hive bee, and the original host of the varroa mite.
o | Eri silkmoth | samia ricini; eri silkworm; samia cynthia ricini | Its cocoon can be spun after the moth has left.
o | Cochineal insect | dactylopius coccus; cochineal | Mexican growers bred this cactus bug for its red dye.
o | Cricket | acheta domesticus; house cricket; crickets | Mass-reared as food for pet reptiles and, lately, for people.
o | Mealworm | tenebrio molitor; yellow mealworm; darkling beetle | Farmed as feed and approved as human food in Europe.
o | Black soldier fly | hermetia illucens; black soldier fly larvae | Turns food waste into protein on an industrial scale.
o | Fruit fly | drosophila melanogaster; drosophila | Over a century of laboratory breeding has produced thousands of strains.
o | Zebrafish | danio rerio; zebra danio | A pet-shop fish that became a standard laboratory animal.
o | Axolotl | ambystoma mexicanum; mexican salamander | Common in tanks worldwide yet almost gone from its home lake.
o | African clawed frog | xenopus laevis; xenopus; frog | Once kept by hospitals as a living pregnancy test.
o | Discus and angelfish | angelfish; discus; symphysodon; pterophyllum; pterophyllum scalare; freshwater angelfish | Farmed cichlids now come in patterns no river ever held.
o | Hedgehog | african pygmy hedgehog; four-toed hedgehog; atelerix albiventris | Pet colonies have been captive bred since the 1980s.
o | Farmed deer | fallow deer; dama dama; red deer; cervus elaphus; elk; deer; sika deer; cervus canadensis | Parks and farms have kept deer for venison and antler for centuries.
o | American bison | bison; bison bison | Ranched in large numbers, though many people still call it wild.
o | Eland | common eland; taurotragus oryx; tragelaphus oryx | Bred for milk and meat in Ukraine and southern Africa.
o | Rhea | greater rhea; rhea americana | South America's farmed flightless bird, kept for meat and leather.
o | Nutria | coypu; myocastor coypus | Farmed for fur until escapees wrecked wetlands.
o | Degu | octodon degus; degus | A Chilean rodent bred for research, then sold as a pet.
o | Sugar glider | petaurus breviceps | A pocket pet bred in captivity for only a few decades.
o | Ball python | python regius; royal python | Breeders sell hundreds of color forms, though its nature is little changed.
o | Corn snake | pantherophis guttatus; red rat snake; elaphe guttata | A gentle American rat snake bred in captivity for many generations.
o | Bearded dragon | pogona vitticeps; central bearded dragon | Australia bans exports, so pets come from captive-bred lines.
o | Leopard gecko | eublepharis macularius | One of the first lizards bred in captivity on a large scale.
o | Garden snail | roman snail; helix pomatia; snail; cornu aspersum; edible snail; helix aspersa; escargot | Romans fattened snails in special pens for the table.
o | Shrimp | pacific white shrimp; litopenaeus vannamei; whiteleg shrimp; penaeus vannamei; prawn | Farm lines have been selected for growth and disease resistance since the 1990s.
o | Oyster | pacific oyster; crassostrea gigas; eastern oyster; magallana gigas; crassostrea virginica | Hatcheries breed fast-growing lines, though most people never think of shellfish as livestock.
o | Platy, swordtail or molly | platy; swordtail; molly; molly fish; xiphophorus; xiphophorus maculatus; xiphophorus hellerii; livebearer | Aquarium livebearers whose red, black and gold strains came from hobby breeding.
o | Medaka | japanese rice fish; oryzias latipes; ricefish; rice fish | A tiny Japanese pond fish with orange strains kept for centuries.
o | Sturgeon | acipenser; white sturgeon; siberian sturgeon; beluga sturgeon; caviar fish | Farms now raise it for caviar because wild stocks crashed.
o | Partridge | chukar; chukar partridge; red-legged partridge; gray partridge; alectoris chukar; alectoris rufa | Game farms raise it for release, much as they do pheasants.
o | Parrot | parrots; pet parrot | Budgies, cockatiels and lovebirds are the kinds longest bred in cages.
o | Diamond dove | geopelia cuneata | A tiny Australian dove with many cage-bred color forms.
o | Egyptian goose | alopochen aegyptiaca; alopochen aegyptiacus | Ancient Egyptians kept it, and today it is mostly ornamental.
o | Cormorant | great cormorant; phalacrocorax carbo; fishing cormorant; japanese cormorant | Chinese fishers raise theirs from eggs, while Japanese fishers train wild-caught birds.
o | Raccoon dog | tanuki; nyctereutes procyonoides; finnraccoon | A wild-looking member of the dog family bred on fur farms.
o | Skunk | striped skunk; mephitis mephitis | Fur farms bred it first, and pet breeders then added new colors.
o | Muskox | musk ox; ovibos moschatus; musk oxen | An Alaskan farm raises it for its soft underwool, called qiviut.
o | Cane rat | grasscutter; greater cane rat; thryonomys swinderianus | West African farmers raise this big rodent for its prized meat.
o | Crested gecko | correlophus ciliatus; rhacodactylus ciliatus | Once thought extinct, it now breeds in living rooms in dozens of patterns.
o | Cockroach | dubia roach; blaptica dubia; hissing cockroach; madagascar hissing cockroach; roach; american cockroach | Bred by the tub as reptile food, and farmed in China by the million.
o | Superworm | zophobas morio; zophobas; superworms | A bigger cousin of the mealworm, raised for reptiles and birds.
o | Waxworm | wax worm; galleria mellonella; wax moth | Bait shops and labs rear this beehive pest on purpose.
o | Softshell turtle | turtle; chinese softshell turtle; pelodiscus sinensis | Farmed by the million in China for soup and medicine.
q | Silver fox | domesticated silver fox; fox; russian domesticated fox; domesticated fox; vulpes vulpes; red fox; siberian fox | Siberian researchers began breeding only the tamest foxes in 1959. Within decades some had floppy ears, spotted coats and shorter tails.
x | Elephant | asian elephant; african elephant; elephas maximus | Working elephants are tamed individuals, many born wild, not a species reshaped by breeding.
x | Zebra | equus quagga; plains zebra | People have harnessed a few, but nobody ever domesticated the species.
x | Wolf | gray wolf; canis lupus | The wolf is the wild relative of the dog. The dog is the domesticated form.
x | Cheetah | acinonyx jubatus | Royal hunters tamed wild-caught cheetahs, which seldom bred in captivity.
x | Lion | tiger; panthera leo; panthera tigris | Captive big cats are still wild animals, however tame one may look.
x | Vicuna | guanaco; wild boar; aurochs; mouflon; bezoar ibex; african wild ass | This is a wild relative or ancestor of a farm animal, not the domestic form.
x | A breed | labrador; labrador retriever; golden retriever; poodle; bengal cat; siamese cat; persian cat; holstein; angus; thoroughbred; quarter horse; arabian horse; german shepherd; merino | That is a breed. Name the species it belongs to.
`),
  prompt("dog-cat-chest-fluid-cause", "A cause of fluid around the lungs (pleural effusion) in dogs or cats", "Anything that makes water, blood, pus, chyle or other fluid collect in the chest cavity, outside the lungs. Fluid types with their own name count.", `
h | Heart failure | congestive heart failure; CHF; right-sided heart failure; heart disease; left-sided heart failure; cardiac failure; biventricular failure; cardiac disease; right heart failure; cardiogenic; congestive; left heart failure | The first thought for a breathless old pet, and a leading cause in cats.
h | Cancer | neoplasia; tumor; malignancy; neoplastic effusion; malignant effusion; chest tumor; intrathoracic neoplasia; thoracic mass; carcinomatosis; neoplastic; pleural carcinomatosis; lung mass; carcinoma; sarcoma; fibrosarcoma; melanoma; leukemia; myeloma; multiple myeloma; lymphangiosarcoma; malignant pleural effusion; mast cell tumor; pancreatic cancer; teratoma; pheochromocytoma | Tumors leak, bleed and block drainage, so this is always on the list.
h | Trauma | hit by car; HBC; chest trauma; blunt trauma; thoracic trauma; high-rise syndrome; rib fracture; broken ribs; penetrating wound; gunshot wound; car accident; vehicular trauma; injury; fall; gunshot; stab wound; lung contusion; pulmonary contusion; CPR; chest compressions | Torn vessels, ducts or diaphragm can each fill the chest after a crash.
h | Pyothorax | pus in the chest; empyema; thoracic empyema; pleural infection; purulent pleuritis; septic pleuritis; chest infection; septic pleural effusion; bacterial pleuritis; bacterial infection; infection; bacteria; pus | Pus in the chest is a classic problem of outdoor cats that fight.
p | Feline infectious peritonitis | FIP; wet FIP; feline coronavirus; effusive FIP; coronavirus; FIPV | The name says belly, but the wet form can fill the chest as well.
m | Chylothorax | chyle; chylous effusion; idiopathic chylothorax; thoracic duct rupture; chyle leak; thoracic duct leak; ruptured thoracic duct; thoracic duct obstruction | Milky fluid from gut lymph is hard to forget after the first tap.
m | Hemothorax | bleeding into the chest; blood in the chest; hemorrhage; bleeding; haemothorax; internal bleeding; hemorrhagic effusion; blood; thymic hemorrhage | Whole blood in the chest sends vets looking for injury, poison or tumor.
m | Low blood protein | hypoalbuminemia; hypoproteinemia; low albumin; decreased oncotic pressure; low protein; low oncotic pressure; hypoalbuminaemia | Without albumin to hold it, water slips out of the vessels.
m | Lymphoma | lymphosarcoma; mediastinal lymphoma; LSA; thymic lymphoma; cranial mediastinal lymphoma | A young cat with a stiff front chest and fluid fits this picture.
m | Rat poison | anticoagulant rodenticide; rodenticide; warfarin; brodifacoum; anticoagulant toxicosis; rodenticide toxicosis; anticoagulant rodenticide toxicosis; bromadiolone; vitamin K antagonist; diphacinone; warfarin toxicosis; brodifacoum toxicosis | Dogs that eat it may bleed into the chest days later.
m | Lung lobe torsion | twisted lung lobe; lung torsion; pulmonary torsion; torsed lung lobe | Deep-chested dogs and pugs can twist a lobe, which then weeps fluid.
m | Diaphragmatic hernia | ruptured diaphragm; diaphragm rupture; diaphragmatic rupture; torn diaphragm; traumatic diaphragmatic hernia; diaphragmatic tear; hernia | A liver trapped in the chest oozes fluid from its surface.
m | Heartworm disease | dirofilaria immitis; heartworm; dirofilariasis; dirofilaria; caval syndrome | Worms strain the right heart and can also lead to chyle in the chest.
m | Clotting disorder | coagulopathy; hemophilia; DIC; disseminated intravascular coagulation; bleeding disorder; coagulation disorder; factor deficiency; hemophilia A; clotting factor deficiency; von willebrand disease; vWD; hemophilia B | When blood cannot clot, a small leak becomes a chest full.
m | Hypertrophic cardiomyopathy | HCM; cardiomyopathy; feline cardiomyopathy; feline hypertrophic cardiomyopathy; HOCM | The common heart muscle disease of cats often announces itself this way.
m | Pneumonia | bacterial pneumonia; parapneumonic effusion; aspiration pneumonia; bronchopneumonia; pleuropneumonia; lung infection; hemorrhagic pneumonia; viral pneumonia; streptococcus zooepidemicus; strep zoo | Infection next to the pleura can spill fluid across it.
m | Bite wound | bite wounds; cat bite; dog bite; dog fight; cat fight; fight wound; dog attack | A tiny puncture can seal over while germs multiply in the chest.
m | Foreign body | grass awn; foxtail; migrating grass awn; plant awn; migrating foreign body; inhaled grass seed; grass seed; stick injury; porcupine quill; esophageal foreign body; swallowed stick | Hunting dogs inhale plant awns that crawl through lung into the pleura.
m | Pancreatitis | acute pancreatitis; severe pancreatitis; pancreatic inflammation; pancreatic pseudocyst; pancreatic abscess | An inflamed pancreas can cause fluid on the far side of the diaphragm.
m | Liver disease | liver failure; cirrhosis; hepatic failure; portal hypertension; hepatic hydrothorax; hepatic disease | A failing liver makes too little albumin, though belly fluid is more usual.
m | Kidney protein loss | protein-losing nephropathy; PLN; nephrotic syndrome; glomerulonephritis; glomerular disease; proteinuria; amyloidosis; renal amyloidosis; glomerulonephropathy | Albumin lost in urine leaves the blood too thin to hold water.
m | Protein-losing enteropathy | PLE; intestinal lymphangiectasia; lymphangiectasia; inflammatory bowel disease; IBD | Yorkies and other dogs that leak protein into the gut can collect chest fluid.
m | Pericardial effusion | cardiac tamponade; pericardial disease; pericarditis; constrictive pericarditis; tamponade; restrictive pericarditis; idiopathic pericardial effusion; pericardial tamponade | A squeezed heart cannot accept returning blood, so fluid backs up.
z | Dilated cardiomyopathy | DCM; diet-associated cardiomyopathy; taurine deficiency; taurine-deficiency cardiomyopathy | Big floppy hearts fail on both sides in Dobermans and similar breeds.
z | Restrictive cardiomyopathy | RCM; endomyocardial fibrosis | Stiff or scarred heart muscle is less known than the thick kind.
z | Thymoma | thymic carcinoma; thymic tumor | A mass in front of the heart blocks lymph and vein drainage.
z | Mesothelioma | pleural mesothelioma | A cancer of the lining itself that can look like ordinary irritated cells.
z | Lung cancer | pulmonary carcinoma; pulmonary adenocarcinoma; primary lung tumor; bronchogenic carcinoma; lung tumor; pulmonary neoplasia; bronchoalveolar carcinoma; lung carcinoma | Tumors that reach the lung surface often shed cells and fluid.
z | Hemangiosarcoma | HSA; heart base hemangiosarcoma; right atrial hemangiosarcoma; ruptured hemangiosarcoma | This fragile vessel tumor can bleed into any body cavity.
z | Metastatic cancer | metastasis; pulmonary metastasis; metastatic carcinoma; mammary carcinoma; metastases; metastatic disease; metastatic mammary carcinoma; lung metastases; metastatic neoplasia; mammary cancer | Mammary cancer in cats is well known for seeding the pleura.
z | Heart base tumor | chemodectoma; aortic body tumor; paraganglioma; heart base mass | Slow growth beside the great vessels can block lymph and veins.
z | Rib tumor | chest wall tumor; osteosarcoma; chondrosarcoma; rib osteosarcoma; rib chondrosarcoma; chest wall mass; osteochondrosarcoma | It grows inward, so the fluid may show before the lump does.
z | Pulmonary thromboembolism | PTE; pulmonary embolism; PE; blood clot in the lung; lung clot; pulmonary thrombosis | A lung clot may cause a small effusion that is easy to overlook.
z | Fluid overload | overhydration; volume overload; excess IV fluids; too much IV fluid; iatrogenic fluid overload; excessive fluids; intravenous fluids; over-hydration; fluid therapy; IV fluids | Generous drips tip some cats with hidden heart disease into trouble.
z | Surgery | recent thoracic surgery; thoracotomy; postoperative effusion; chest surgery; post-surgical; iatrogenic; postoperative; lung lobectomy; thoracic surgery; ductal ligation; chest tube; pacemaker | Some fluid after a chest operation is expected.
z | Vasculitis | leaky blood vessels; increased vascular permeability; vascular leak; immune-mediated vasculitis; blood vessel inflammation; increased capillary permeability; capillary leak syndrome | Inflamed vessels leak protein-rich fluid into several cavities.
z | Sepsis | septic shock; SIRS; systemic inflammatory response syndrome; systemic inflammation; endotoxemia; septicemia | Body-wide inflammation makes vessels leak, and the chest is one outlet.
z | Pleuritis | pleurisy; inflammation of the pleura; pleural inflammation; inflamed pleura; inflammation | The inflamed lining makes fluid and may later scar the lungs.
z | Lung abscess | ruptured lung abscess; pulmonary abscess; ruptured abscess; mediastinal abscess; abscess | When one bursts, a chest full of pus can follow overnight.
z | Esophageal perforation | ruptured esophagus; perforated esophagus; esophageal rupture; esophageal tear; esophageal ulcer | A stuck bone wears through and saliva seeds the chest with germs.
z | Actinomyces and Nocardia | actinomyces; nocardia; actinomycosis; nocardiosis; filamentous bacteria | Look for gritty yellow granules in a hunting dog's chest fluid.
z | Pasteurella | pasteurella multocida | A common mouth germ of cats that rides in on a bite.
z | Fungal infection | fungal disease; blastomycosis; histoplasmosis; coccidioidomycosis; cryptococcosis; valley fever; blastomyces; histoplasma; coccidioides; cryptococcus; mycosis; fungal pneumonia; aspergillosis; candida | Valley fever and its cousins sometimes thicken the pleura or pericardium.
z | Tricuspid valve disease | tricuspid dysplasia; tricuspid regurgitation; tricuspid valve dysplasia; tricuspid insufficiency; tricuspid valve insufficiency | A leaking right-sided valve backs pressure into the great veins.
z | Congenital heart defect | congenital heart disease; pulmonic stenosis; ventricular septal defect; VSD; tetralogy of fallot; atrial septal defect; cor triatriatum dexter; cor triatriatum; heart defect; PDA; patent ductus arteriosus | Puppies and kittens can be born with hearts that fail early.
z | Pulmonary hypertension | cor pulmonale; high lung blood pressure | High lung pressures wear out the right ventricle first.
z | Arrhythmia | atrial fibrillation; tachycardia-induced cardiomyopathy; third-degree AV block; heart block; tachyarrhythmia; bradyarrhythmia; ventricular tachycardia; atrial standstill | A heart too fast or too slow for weeks can fail and back up.
z | Hyperthyroidism | thyrotoxicosis; thyrotoxic cardiomyopathy; overactive thyroid; thyrotoxic heart disease | Old cats with racing thyroids can slide into heart failure.
z | Peritoneopericardial hernia | PPDH; peritoneopericardial diaphragmatic hernia; pericardial hernia; congenital diaphragmatic hernia | Belly organs inside the heart sac may be found by accident on X-rays.
z | Kidney disease | kidney failure; renal failure; uremia; chronic kidney disease; acute kidney injury; CKD; AKI; anuria; oliguria; uremic pleuritis | Failing kidneys retain water, so drips can end up in the chest.
z | Idiopathic | idiopathic effusion; unknown cause; undetermined; idiopathic pleural effusion | Some cases, mostly chylous ones, are never explained.
o | Cranial vena cava thrombosis | cranial vena cava obstruction; cranial vena cava syndrome; vena cava thrombosis; jugular vein thrombosis; central venous catheter; thrombosis; central line thrombosis; venous thrombosis; venous obstruction; caudal vena cava obstruction; blood clot; thrombus; cranial vena cava thrombus; central line; jugular catheter | A clotted central vein blocks the place where lymph should drain.
o | Lymphatic obstruction | blocked lymph vessels; lymphatic blockage; impaired lymphatic drainage; lymphedema; decreased lymphatic drainage; lymphatic disease; lymphangioma; thoracic lymphangiectasia; lymphangitis | Fluid is made normally but has no way out.
o | Misplaced feeding tube | nasogastric tube in the pleural space; feeding tube misplacement; misplaced nasogastric tube; feeding tube complication; nasogastric tube; NG tube; feeding tube | A tube that slips down the airway can deliver food into the chest.
o | Lungworm | angiostrongylus vasorum; angiostrongylosis; aelurostrongylus; aelurostrongylus abstrusus; french heartworm; aelurostrongylosis; angiostrongylus | Bleeding from French heartworm has filled the chests of some dogs.
o | Tuberculosis | mycobacteria; mycobacterium; mycobacteriosis; mycobacterial infection; mycobacterium bovis | Rare now, but reported in pets living with infected people or cattle.
o | Protozoal infection | toxoplasmosis; toxoplasma gondii; toxoplasma; leishmaniasis; babesiosis; neosporosis; cytauxzoonosis; babesia | Toxoplasma and its relatives can inflame the lungs and pleura.
o | Autoimmune disease | immune-mediated disease; systemic lupus erythematosus; lupus; SLE; rheumatoid arthritis; immune-mediated polyserositis; polyserositis | Lupus can inflame every smooth lining the body owns.
o | Thrombocytopenia | ITP; low platelets; immune-mediated thrombocytopenia | Platelet loss usually causes bruises, so a chest bleed is unusual.
o | Snake bite | envenomation; snakebite; rattlesnake bite; brown snake envenomation; snake envenomation; pit viper | Venom that ruins clotting may cause bleeding in the chest.
o | Urine in the chest | urothorax; uroperitoneum; ruptured bladder; urinary obstruction; uroabdomen; ruptured urinary bladder | Reported in a few pets when a leak or hernia let urine move upward.
o | Ascites | abdominal effusion; peritoneal effusion; fluid from the abdomen | Belly fluid can cross the diaphragm through its lymph channels.
o | Acetaminophen toxicosis | tylenol; paracetamol; acetaminophen | Poisoned cats swell in the face and sometimes leak fluid into the chest.
o | Steroids in cats | corticosteroid administration; corticosteroid-associated heart failure; depo-medrol; methylprednisolone acetate; steroid injection; glucocorticoids; steroids; corticosteroids | A long-acting shot has been followed by heart failure in some cats.
o | Lung atelectasis | atelectasis; collapsed lung lobe; lung collapse; negative pleural pressure; pulmonary atelectasis; re-expansion injury | A shrunken lobe leaves space that fluid moves in to fill.
o | Fibrosing pleuritis | trapped lung; pleural fibrosis; restrictive pleuritis | Long-standing chyle scars the pleura, and the scar then weeps too.
o | Lymphomatoid granulomatosis | pulmonary lymphomatoid granulomatosis; pulmonary granulomatosis | Rare nodules around lung vessels can block or bleed.
o | Histiocytic sarcoma | malignant histiocytosis; disseminated histiocytic sarcoma | Bernese mountain dogs lead the list for this lung-loving cancer.
o | Myocarditis | heart inflammation; chagas disease; parvovirus myocarditis; trypanosoma cruzi | Inflamed heart muscle can fail suddenly in a young animal.
o | Acromegaly | feline acromegaly; hypersomatotropism; growth hormone excess | Excess growth hormone thickens a diabetic cat's heart until it fails.
o | Severe anemia | anemia; chronic anemia; high-output heart failure; high output failure | A heart that pumps thin blood overtime may eventually back up.
o | Drug side effect | drug-induced effusion; medication; adverse drug reaction; chemotherapy; doxorubicin; doxorubicin cardiotoxicity; drug reaction | Some cancer treatments injure the heart or vessels months later.
z | Transudate or exudate | Transudate; hydrothorax; pure transudate; modified transudate; exudate; septic exudate; nonseptic exudate; eosinophilic effusion | Sorting the fluid by its protein and cells is the first step in the search.
z | Feline leukemia virus | FeLV; feline leukemia | The virus helps to cause chest lymphoma in young cats.
o | Unclassified cardiomyopathy | UCM; nonspecific cardiomyopathy | A label for feline hearts that fail without fitting the usual types.
o | Arrhythmogenic right ventricular cardiomyopathy | ARVC; boxer cardiomyopathy | Fat and scar replace right heart muscle, best known in Boxers.
z | Mediastinal mass | cranial mediastinal mass; mediastinal tumor; anterior mediastinal mass; thymic branchial cyst; mediastinal cyst; thymic cyst | Lymphoma, thymoma and cysts can all sit in front of the heart.
z | Heart tumor | right atrial mass; cardiac tumor; cardiac neoplasia; cardiac mass | A growth on the heart may bleed or block returning blood.
z | Anaerobic bacteria | bacteroides; fusobacterium; oral bacteria; anaerobes; peptostreptococcus; porphyromonas; mouth bacteria | Mouth germs that hate oxygen give chest pus its foul smell.
z | Other bacteria that cause pyothorax | streptococcus; e coli; escherichia coli; staphylococcus; mycoplasma; klebsiella; strep; staph; pseudomonas | Several everyday germs turn up when chest pus is cultured.
z | Mitral valve disease | endocardiosis; myxomatous mitral valve disease; MMVD; degenerative valve disease; valvular disease; valve disease; heart valve disease; mitral regurgitation; mitral insufficiency | Small old dogs with it usually get wet lungs first, and pleural fluid later.
o | Radiation therapy | radiation; radiation pneumonitis | Treating a chest tumor can inflame lung and pleura months afterward.
o | Mediastinitis | inflammation of the mediastinum | Infection between the lungs can break through into the pleural space.
z | High hydrostatic pressure | increased hydrostatic pressure; venous congestion; elevated venous pressure | The textbook force that pushes water out of overfull vessels.
o | Misplaced catheter | extravascular catheter; catheter misplacement; perforated vein | A central line outside its vein drips straight into the chest.
o | Lung fluke | paragonimus; paragonimiasis; paragonimus kellicotti | Pets catch it by eating raw crayfish, and its lung cysts can burst.
o | Spirocerca lupi | spirocercosis; spirocerca; esophageal worm | This esophageal worm also scars the aorta, which can leak or rupture.
o | Parasites | parasite; migrating parasite; parasitic infection | Worms and flukes that wander through the chest can irritate or bleed it.
o | Tick-borne bacterial infection | ehrlichiosis; rocky mountain spotted fever; ehrlichia canis; ehrlichia; RMSF; rickettsia; tick-borne disease | Ehrlichia and spotted fever germs inflame vessels and lower platelets.
o | Leptospirosis | leptospira; lepto | It injures kidneys, liver and vessel walls, so fluid and blood escape.
o | Peritonitis | septic peritonitis | Inflammation under the diaphragm can send fluid through to the other side.
o | Peritoneal dialysis | dialysis | Fluid run into the belly sometimes finds its way up into the chest.
o | Granuloma | lung granuloma; mediastinal granuloma; thoracic granuloma; granulomatous disease; eosinophilic pulmonary granulomatosis | A lump of long-term inflammation can block lymph flow or weep.
o | Endocarditis | infective endocarditis; bacterial endocarditis | An infected valve can fail fast and flood the circulation behind it.
o | Viral infection | virus; viral disease | In cats the first viruses to think of are coronavirus and leukemia virus.
q | Bile in the chest | bilothorax; bile pleuritis; bile pleural effusion; bilious pleural effusion; ruptured gallbladder; bile duct rupture; gallbladder rupture; bile peritonitis; biliary rupture; ruptured bile duct | Bile can reach the chest through a torn diaphragm. One published cat had it after gunshot wounds and was treated by removing the gallbladder.
x | Pulmonary edema | fluid in the lungs; lung edema; noncardiogenic pulmonary edema | That is fluid inside the lungs. Pleural effusion lies outside them.
x | Pneumothorax | tension pneumothorax; air in the chest | Pneumothorax is air around the lungs, not fluid.
x | Asthma | feline asthma; bronchitis; chronic bronchitis | Airway narrowing makes breathing hard but does not put fluid around the lungs.
x | Kennel cough | tracheal collapse; collapsing trachea | It stays in the airways and does not fill the chest with fluid.
`),
  prompt("chicken-egg-abnormality", "An egg abnormality or laying problem of hens", "A fault in the egg, inside or out, or a problem with laying or the egg-making tract. Infections and feed faults do not count unless laying or eggs are in the name.", `
h | Egg binding | egg bound; egg-bound; dystocia; stuck egg; retained egg; egg impaction; egg retention | The emergency every backyard keeper dreads, with a hen straining over a stuck egg.
h | Soft-shelled egg | soft shell; soft shell egg; rubber egg; soft egg; rubbery egg; leathery egg; soft shells; soft shell syndrome | It feels like a water balloon and usually turns up under the roost.
h | Double yolk | double-yolked egg; double-yolk egg; two yolks; twin yolk; double yolker; multiple yolks; triple yolk; triple-yolked egg | Two yolks released together, most often by young hens just starting out.
h | Cracked egg | cracked shell; broken egg; cracks; hairline crack; broken shell; star crack; checked egg; checks | The fault that costs egg farms money every single day.
p | Lash egg | salpingitis; oviduct infection; oviduct inflammation; caseous salpingitis; lash; pus egg; infected oviduct; oviductitis | Not an egg at all, but layers of cheesy pus from an inflamed oviduct.
m | Shell-less egg | no shell; egg without a shell; shellless egg; missing shell; membrane-only egg; shell-less; naked egg; egg with no shell; membranous egg; membrane only | Only the membranes hold it together when the shell gland fails.
m | Thin shell | thin-shelled egg; eggshell thinning; weak shell; poor shell quality; fragile shell; poor eggshell quality; brittle shell; weak eggshell | Hot hens pant, blood chemistry shifts, and shells get thinner.
m | Blood spot | blood in egg; blood spots; blood in the egg; blood spot egg; bloody egg; bloody yolk; red spot | A small vessel burst as the yolk left the ovary, and the egg is still safe.
m | Meat spot | meat spots; brown spot in egg; tissue in egg | Tiny bits of tissue, seen more often in brown eggs.
m | Egg yolk peritonitis | egg peritonitis; yolk peritonitis; EYP; egg yolk coelomitis; yolk coelomitis; coelomitis; peritonitis; yolk in the belly; salpingoperitonitis | Yolk in the belly breeds bacteria, so the hen swells and fades.
m | Vent prolapse | prolapse; prolapsed vent; prolapsed oviduct; oviduct prolapse; prolapse of the oviduct; cloacal prolapse; blowout; prolapsed cloaca; pickout; uterine prolapse; prolapsed uterus | Large eggs and early laying strain the vent until tissue stays out.
m | Wrinkled egg | wrinkled shell; ridged egg; ridged shell; wrinkles; creased egg; corrugated egg; corrugated shell; ribbed egg; washboard egg; ridges | Often blamed on watery white after infectious bronchitis.
m | Misshapen egg | odd-shaped egg; abnormal shape; deformed egg; misshaped egg; malformed egg; round egg; pointed egg; long egg; irregular shape; funny shape; oblong egg; lopsided egg; odd shaped; torpedo egg; amorphous egg; bulging egg; bulgy egg | Young hens and crowded sheds turn out more odd shapes.
m | Internal laying | internal layer; abdominal laying; internal ovulation; ectopic egg; ectopic ovulation; laying internally; abdominal egg | Yolks miss the funnel and fall into the belly instead.
m | Fairy egg | yolkless egg; no yolk; witch egg; wind egg; cock egg; dwarf egg; tiny egg; pullet egg; oops egg; rooster egg; fart egg; small egg; no-yolker; egg without a yolk; undersized egg; peewee; peewee egg | A bit of loose tissue fools the oviduct into wrapping it like a yolk.
m | Drop in egg production | decreased egg production; low egg production; reduced laying; reduced egg production; poor laying; egg production drop; stopped laying; not laying; cessation of laying; out of lay; off lay; decreased production; low production | Often the first clue that a flock is sick, stressed or short of light.
m | Broodiness | broody hen; broody; brooding; going broody; brooding behavior | A hen set on hatching stops laying and will not leave the nest.
m | Egg eating | egg eater; eating eggs; egg-eating; oophagy | One accidental snack can teach the whole flock a bad habit.
m | Dirty egg | stained egg; soiled egg; manure on shell; poop on egg; dirty shell; fecal contamination; muddy egg; stained shell; nest stain; feces on egg; cage marks; wire marks; fly specks | Usually a nest or droppings problem rather than a fault in the hen.
m | Pale shell | pale egg; loss of shell color; faded shell; shell color loss; depigmented shell; white shell from brown hen; discolored shell; pale brown egg; faded egg; shell discoloration; abnormal shell color; discoloration | Brown layers lose shell pigment with stress, age and some infections.
m | Rough shell | rough egg; pimpled egg; pimples; sandpaper shell; calcium deposits; bumpy egg; sandy shell; pimply egg; calcium bumps; pimpled shell; calcium lumps; sandpaper egg; bumpy shell | Extra grains of calcium stick on while the egg waits in the shell gland.
m | Watery white | thin albumen; runny white; watery albumen; thin white; runny egg white; low Haugh unit; watery egg white; thin egg white; runny albumen | A runny white usually means an old egg, an old hen or past bronchitis.
m | Rotten egg | spoiled egg; black rot; rots; mixed rot; bad egg; sour egg; green rot; bacterial rot; contaminated egg; exploding egg; bacterial contamination; white rot; sour rot; black yolk | Bacteria slip through pores, and gas builds until the egg pops.
z | Slab-sided egg | flat-sided egg; flat side; flattened egg; slab sided; D-shaped egg | Two eggs pressed together in the shell gland, and one was squashed flat.
z | Body-checked egg | body check; body checks; body-check; belted egg; banded egg; waisted egg; repaired crack; equatorial bulge; girdled egg; body checked | A shell cracked inside the hen and was patched over before laying.
z | Speckled shell | speckled egg; white spots on shell; spotted shell; freckled egg; spotted egg; brown speckles; speckles; pigment spots; white-speckled egg; brown spots | Spots of pigment or calcium are harmless and often charming.
z | Mottled shell | mottled egg; translucent shell; translucent spots; glassy shell; mottling; translucent egg; windowed shell; shell translucency | Held to a light, the shell shows clear patches like grease marks.
z | Mottled yolk | yolk mottling; blotchy yolk; patchy yolk; spotted yolk | Blotchy yolks are linked with nicarbazin, gossypol and long storage.
z | Discolored yolk | pale yolk; green yolk; off-color yolk; olive yolk; abnormal yolk color; yolk discoloration; dark yolk; orange yolk; platinum yolk; white yolk | Yolk color follows the feed, and cottonseed can turn it olive.
z | Discolored white | pink white; green white; green albumen; pink egg white; cloudy white; albumen discoloration; cloudy albumen; pink albumen; discolored albumen | Cottonseed fats can turn stored whites pink, while bacteria may turn them green.
z | Chalky shell | white-coated egg; white-banded egg; chalky egg; dusty shell; calcium-coated egg; powdery shell; coated egg; white band; calcium-splashed egg; calcium coating; calcium splash; splashed egg; coated shell | An egg held too long gets an extra dusting of calcium.
z | Oversized egg | giant egg; large egg; jumbo egg; too large egg; huge egg; big egg; extra-large egg; large eggs | A pullet that lays too big an egg may tear or prolapse.
z | Off flavor | off odor; fishy egg; fishy taste; fishy taint; musty egg; tainted egg; bad smell; fishy smell; off-flavored egg; egg taint | Some brown-egg hens cannot break down a fishy compound from canola or fish meal.
z | Blood on the shell | bloodstained egg; blood-stained shell; bloody shell; blood streaks; blood smeared egg; blood on egg; blood-streaked egg | Common in pullets passing their first large eggs.
z | Impacted oviduct | oviduct impaction; blocked oviduct; oviductal impaction; obstructed oviduct; egg-bound oviduct | Trapped eggs and curdled yolk pile up behind the blockage.
z | False layer | false laying; blind layer; false layer syndrome; nonlayer; silent layer | She visits the nest and looks ready, but bronchitis ruined her oviduct as a chick.
z | Cystic right oviduct | right oviduct cyst; oviduct cyst; cystic oviduct; oviductal cyst; persistent right oviduct; double oviduct | Hens normally keep only the left side, so a leftover right duct can fill with fluid.
z | Ovarian cancer | ovarian adenocarcinoma; ovarian tumor; reproductive cancer; ovarian carcinoma; reproductive neoplasia; tumor of the ovary; tumor; cancer | Hens develop it so readily that they serve as a model for women.
z | Egg drop syndrome | EDS; egg drop syndrome 76; EDS-76 | A duck virus that makes healthy-looking hens lay eggs with no color or shell.
z | Cage layer fatigue | Osteoporosis; calcium depletion; caged layer fatigue; caged layer osteoporosis; cage layer osteoporosis; osteomalacia | Shell making robs the skeleton until the hen cannot stand.
z | Oophoritis | ovaritis; ovary infection; ovarian inflammation; misshapen follicles; inflamed ovary; hemorrhagic follicles | An inflamed ovary has misshapen, bleeding yolks that may rupture.
z | Vent pecking | vent cannibalism; vent picking; cannibalism; vent trauma; pickouts; torn vent; cloacal cannibalism; vent injury | Flockmates attack red tissue shown for a moment at laying.
z | Floor laying | floor eggs; floor egg; laying outside the nest; hidden nest; mislaid eggs; ground eggs | Some hens ignore the nest boxes, and their eggs end up dirty.
z | Delayed onset of lay | late laying; delayed sexual maturity; late onset of lay; delayed point of lay; delayed maturity | Poor growth or short days can hold pullets back for weeks.
o | Early onset of lay | early laying; precocious laying; premature laying; early maturity; laying too young | Pullets lit up too soon lay tiny eggs and prolapse more often.
z | Large air cell | enlarged air cell; air cell defect | A big bubble on candling tells an inspector the egg is old.
z | Pinhole | pinholes; toe hole; toe holes; claw hole; hole in the shell; toenail hole; punctured shell; punctured egg | Claws and wire make tiny holes that let germs in.
z | Infertile egg | infertility; clear egg; unfertilized egg; clears; poor fertility; infertile eggs | It matters only to someone hoping for chicks.
z | Early embryo death | poor hatchability; dead embryo; blood ring; dead in shell; embryonic death; low hatchability; dead-in-shell; embryo mortality; reduced hatchability | A red ring on candling shows where a chick stopped growing.
o | Double-shelled egg | double shell; double-shelled egg; two shells; second shell; double-shell egg; double shelled | A finished egg waits, then receives another layer of shell.
o | Sunburst egg | target-shelled egg; starburst egg; white target; target egg; sunburst; target shell | Contact with the next egg leaves a radiating mark on the shell.
o | Tailed egg | egg with a tail; stringy egg; shell-less tail; tail on egg; tubular egg; egg with a string; tailed eggs; tadpole egg | A twist of membrane trails behind like the knot on a balloon.
o | Conjoined eggs | joined eggs; dumbbell egg; siamese eggs; connected eggs; twin eggs; attached eggs; two eggs joined; fused eggs | Two eggs joined by a tube of membrane, a true coop oddity.
o | Worm in egg | roundworm in egg; ascarid in egg; ascaridia galli; parasite in egg | A roundworm that strays up the oviduct can be sealed inside.
o | Flat yolk | weak yolk; fragile yolk; yolk breaks easily; weak vitelline membrane; ruptured yolk; broken yolk; low yolk index; runny yolk | The membrane weakens as an egg ages, so the yolk spreads in the pan.
o | Rubbery yolk | cheesy yolk; hard yolk; bouncy yolk; rubber yolk; stiff yolk; frozen yolk; pasty yolk; tough yolk | Certain cotton and velvetleaf seed fats, or freezing, leave yolks like putty.
o | Sweating egg | sweaty egg; condensation; wet egg; egg sweating | Cold eggs moved into warm air grow a film of water that helps germs enter.
o | Moldy egg | mold; fungal egg; whisker mold; moldy shell | Damp storage lets whiskery growth spread over and into the shell.
o | Glazed shell | glassy egg; shiny shell | An unusually smooth or glassy shell shines instead of looking matte.
o | Erratic laying | irregular laying; erratic oviposition; defective egg syndrome; EODES; erratic oviposition and defective egg syndrome; multiple hierarchies; SDES; short clutches; more than one egg a day; double ovulation; multiple ovulation; laying at night | Overfed broiler breeders grow too many yolks at once.
o | Ruptured oviduct | ruptured uterus; oviduct rupture; torn oviduct; oviduct tear; uterine rupture | A trapped egg can tear through the wall into the belly.
o | Vent gleet | cloacitis; vent infection; nasty chicken syndrome; venereal vent infection; inflamed vent | A smelly, pasty vent makes laying sore and eggs dirty.
o | Crowing hen | sex reversal; hen turning into a rooster; spontaneous sex reversal; ovarian failure; masculinized hen | Loss of the one working ovary can give a hen spurs and a crow.
z | Low blood calcium | calcium tetany; hypocalcemia; hypocalcemic tetany; low calcium; calcium deficiency | The shell takes so much calcium that a hen can collapse overnight.
z | Ovarian regression | follicular atresia; ovarian atrophy; regressed ovary; shrunken ovary | Stress, illness or lost feed makes the yolks shrink and laying stop.
o | Loose air cell | bubbly air cell; tremulous air cell; floating air cell; free air cell; ruptured air cell | Rough handling tears the inner membrane, and the bubble wanders on candling.
z | Stale egg | floating egg; old egg; aged egg | Water and gas escape through the shell, so it floats in a bowl.
z | Fatty liver hemorrhagic syndrome | fatty liver syndrome; FLHS; hepatic lipidosis; ruptured liver | A liver disease of heavy layers that can cut egg numbers, so few file it under laying.
o | Heavy bloom | purple egg; lilac egg; pink egg; purple bloom; plum egg | An extra-thick outer coat turns a brown egg pinkish or purple.
o | Missing bloom | missing cuticle; lack of cuticle; lack of bloom; cuticle defect; bloom defect; no bloom | Without its outer coat, a shell lets water out and germs in.
o | Foreign material in egg | foreign body in egg | Anything that strays up the oviduct can be wrapped inside a shell.
o | Oviduct tumor | oviductal adenocarcinoma; oviduct cancer; leiomyoma; oviductal tumor | Growths range from harmless muscle lumps to cancer that seeds the belly.
o | Ovarian cyst | cystic ovary; ovarian cysts; cystic ovarian disease | Fluid-filled sacs on the ovary may swell a hen that has stopped laying.
o | Stuck yolk | yolk stuck to shell; adherent yolk; yolk stuck to the shell | An egg left lying one way lets the yolk drift and cling to the shell.
o | Chronic egg laying | excessive laying; excessive egg laying; overlaying; laying too many eggs | A term from pet birds for laying that never pauses and drains calcium.
q | Egg within an egg | egg in an egg; egg inside an egg; double egg; ovum in ovo; eggception; russian doll egg; nested egg; matryoshka egg | A finished egg gets pushed back up the oviduct by a reverse contraction. It meets the next yolk, and a second egg forms around it.
x | Molting | molt; moult; forced molt; feather loss; forced molting | A pause in laying during the yearly feather change is normal.
x | Infectious bronchitis | IBV; infectious bronchitis virus; newcastle disease; avian influenza; mycoplasma | A real cause of bad eggs, but this prompt asks for the egg or laying fault.
x | Chalaza | white string; chalazae; stringy white bit | Those white cords are normal and anchor the yolk in the middle.
x | Fertilized egg | fertile egg; bullseye; blastoderm | A fertile egg is normal. It only means that a rooster was around.
x | Pipping | pip | A chick breaking its shell is hatching normally.
`),
  prompt("respiratory-allergy-drug", "A drug for coughs, breathing problems or allergies in animals", "Any medicine or biologic for cough, airway disease, breathing emergencies, allergic reactions or allergic itch. Drugs that only kill bacteria, fungi or parasites do not count.", `
h | Diphenhydramine | benadryl; vetadryl | The home medicine cabinet answer to every bee sting.
h | Prednisone | deltasone; rayos; pred | The cheap steroid behind most allergy and airway plans.
h | Albuterol | salbutamol; ventolin; proventil; proair; torpex; albuterol inhaler; albuterol sulfate; rescue inhaler | The rescue puffer, given to cats and horses through a mask.
h | Apoquel | oclacitinib; oclacitinib maleate; apoquel chewable | The itch tablet that changed dermatology visits in 2013.
h | Epinephrine | adrenaline; epipen; epi | First choice when an allergic reaction turns life threatening.
p | Cytopoint | lokivetmab; CADI; canine atopic dermatitis immunotherapeutic; caninized anti-IL-31 monoclonal antibody | An antibody shot that mops up one itch signal, and vets love naming it.
m | Theophylline | theo-dur; theochron; extended-release theophylline; theo-24; elixophyllin | A tea-leaf relative of caffeine that opens airways.
m | Terbutaline | brethine; bricanyl; terbutaline sulfate | The shot many owners of asthmatic cats keep for a crisis.
m | Prednisolone | pediapred; prednisolone sodium succinate; solu-delta-cortef; prednistab; prednisolone acetate | Cats and horses absorb it far better than its parent, prednisone.
m | Dexamethasone | azium; dexasone; dex; dexamethasone sodium phosphate; dex SP; dexamethasone SP | A strong steroid that horse vets use when heaves flares.
m | Fluticasone | flovent; flovent HFA; fluticasone propionate; flonase; steroid inhaler; inhaled fluticasone | Inhaled through a spacer, it is a mainstay for feline asthma.
m | Hydrocodone | hycodan; tussigon; hydrocodone-homatropine; hydrocodone with homatropine; hydromet; hydrocodone homatropine | The heavy hitter for honking dogs with collapsing windpipes.
m | Butorphanol | torbutrol; torbugesic; dolorex; torb; butorphanol tartrate | Its first US veterinary label was for cough in dogs, not pain.
m | Clenbuterol | ventipulmin; ventipulmin syrup | Approved for horses with airway disease, and abused by athletes for muscle.
m | Cetirizine | zyrtec | An everyday human allergy pill that many vets suggest for pets.
m | Hydroxyzine | atarax; vistaril; hydroxyzine hydrochloride; hydroxyzine pamoate | A prescription antihistamine that the body turns into cetirizine.
m | Chlorpheniramine | chlor-trimeton; chlorphenamine; chlorpheniramine maleate; chlor trimeton; piriton | An old antihistamine often tried first in itchy cats.
m | Cyclosporine | atopica; ciclosporin; cyclosporin; cyclosporine modified; neoral; atopica for cats | A transplant drug that calms allergic skin over several weeks.
m | Furosemide | lasix; salix; frusemide; disal | Pulls fluid off flooded lungs, and racehorses get it for lung bleeding.
m | Oxygen | supplemental oxygen; O2; oxygen therapy; medical oxygen; heliox | A drug by law, and the first thing a gasping patient needs.
m | Dextromethorphan | robitussin DM; robitussin; delsym; DM; mucinex DM | The drugstore cough remedy that helps dogs less than people hope.
m | Guaifenesin | mucinex; glyceryl guaiacolate; GG; guaiphenesin; gecolate; guailaxin | Loosens mucus in people, but horse vets know it as a muscle relaxant.
m | Allergy shots | allergen immunotherapy; ASIT; allergen-specific immunotherapy; hyposensitization; desensitization; allergy vaccine; SLIT; sublingual immunotherapy; allergy drops; SCIT; immunotherapy; allergen extract; allergy injections; sublingual drops | Tiny doses of the culprit teach the immune system to stand down.
m | Zenrelia | ilunocitinib | A once-daily rival to Apoquel that reached US clinics in 2024.
m | Antihistamine | antihistamines; H1 blocker; H1 antagonist; allergy pill; allergy medicine | The broad class, popular with owners though weak for many itchy dogs.
m | Steroid | corticosteroid; glucocorticoid; steroids; cortisone; inhaled steroid; inhaled corticosteroid; glucocorticosteroid; corticosteroids; steroid injection | The class that beats most allergic disease, at the cost of side effects.
m | Bronchodilator | bronchodilators; airway opener; inhaler | The general name for anything that relaxes tight airway muscle.
m | Cough suppressant | antitussive; cough medicine; antitussives; cough syrup | Useful for dry hacking, but unwise when there is mucus to clear.
z | Tripelennamine | recovr; pyribenzamine; tripelennamine hydrochloride; PBZ; re-covr | A barn standby antihistamine labeled for horses and cattle.
z | Loratadine | claritin | A mild human antihistamine, safe only without the decongestant version.
z | Fexofenadine | allegra; telfast | A human pill with some trial support in atopic dogs.
z | Clemastine | tavist; tavegil; clemastine fumarate; tavegyl | Once widely advised, though dogs absorb the tablets poorly.
z | Cyproheptadine | periactin; cyproheptadine hydrochloride | Better known for hungry cats, but also tried in feline asthma.
z | Temaril-P | trimeprazine; trimeprazine with prednisolone; alimemazine; temaril; trimeprazine tartrate; vanectyl-P; vanectyl | One tablet joins an antihistamine to a steroid for itch and cough.
z | Aminophylline | aminophylline injection | An older salt of theophylline that can be given by vein.
z | Ipratropium | atrovent; ipratropium bromide; ipratropium albuterol; combivent; duoneb | Blocks nerve signals that squeeze horse airways.
z | Beclomethasone | qvar; beclovent; vanceril; beclomethasone dipropionate; beclometasone | An older inhaled steroid with good results in heaves.
z | Budesonide | pulmicort; budesonide inhaler; symbicort; entocort | Nebulized for some coughing dogs and asthmatic cats.
z | Ciclesonide | aservo equihaler; aservo; alvesco | It has its own horse inhaler, breathed through one nostril.
z | Maropitant | cerenia; maropitant citrate | An anti-vomiting drug that is also tried for chronic cough in dogs.
z | Codeine | codeine phosphate; codeine sulfate; codeine syrup; tylenol 3 | The original opioid cough stopper, now little used in pets.
z | Acetylcysteine | NAC; n-acetylcysteine; mucomyst; n-acetyl cysteine; acetadote; equimucin | Breaks chemical bonds in thick mucus, and also rescues poisoned livers.
z | Atropine | atropine sulfate | A quick test dose opens a heaving horse's airways within minutes.
z | Glycopyrrolate | robinul; glycopyrronium; glycopyrrolate injection | Dries secretions and relaxes airways with less effect on the brain.
z | N-butylscopolammonium | buscopan; hyoscine butylbromide; butylscopolamine; n-butylscopolammonium bromide; hyoscine; buscopan compositum | A colic drug that also eases severe airway spasm in horses.
z | Triamcinolone | vetalog; kenalog; genesis spray; genesis topical spray; triamcinolone acetonide; triamcinolone spray; panalog | A long-lasting injection or a spray for itchy skin.
z | Methylprednisolone | depo-medrol; medrol; methylprednisolone acetate; depo medrol; solu-medrol; depo | The long-acting cat shot, now used more cautiously because of diabetes.
z | Hydrocortisone | hydrocortisone aceponate; cortavance; hydrocortisone spray; hydrocortisone cream; cortef; solu-cortef | A skin steroid whose spray form breaks down before reaching the blood.
z | Tacrolimus | protopic; tacrolimus ointment | An ointment for stubborn itchy patches on paws and lips.
z | Doxapram | dopram; dopram-V; doxapram hydrochloride | Pushes the brain to breathe, and also helps vets watch the larynx move.
z | Sildenafil | viagra; revatio; sildenafil citrate | Opens lung vessels in dogs that faint from pulmonary hypertension.
z | Montelukast | singulair | Great for many people with asthma, but disappointing in cats.
z | Cromolyn | cromolyn sodium; sodium cromoglycate; cromoglycate; mast cell stabilizer; intal; cromoglicic acid; disodium cromoglycate | Steadies mast cells before trouble starts, so it only prevents.
z | Lidocaine | nebulized lidocaine; xylocaine; inhaled lidocaine; lignocaine | Numbing the airway has been studied for coughing horses and dogs.
z | Atinvicitinib | numelvi; numelvi tablets | A newer JAK blocker aimed more tightly at the itch pathway.
z | Tirnovetmab | befrena | A second antibody against itch signal IL-31, launched in 2026.
z | JAK inhibitor | janus kinase inhibitor; JAK inhibitors | The drug family name for Apoquel and its new rivals.
z | Monoclonal antibody | anti-IL-31 antibody; IL-31 inhibitor; mAb; biologic; anti-IL31 | A lab-made protein that catches one itch messenger.
z | Naloxone | narcan; opioid reversal; opioid antagonist | Restarts breathing after an opioid has slowed it too far.
z | Pentoxifylline | trental; PTX | A blood-flow drug that also trims allergic skin inflammation.
z | Fish oil | omega-3; omega-3 fatty acids; essential fatty acids; EPA; DHA; EPA and DHA; fatty acids; essential fatty acid supplement; docosahexaenoic acid | A slow helper that supports itchy skin and may calm horse airways.
z | Saline nebulization | hypertonic saline; nebulized saline; saline; nebulizer; sterile saline; saline nebulizer; saline nose drops | Wet mist loosens sticky secretions without any drug at all.
z | Diphenoxylate | lomotil; diphenoxylate-atropine; diphenoxylate with atropine; co-phenotrope | A diarrhea drug borrowed to quiet collapsing trachea cough.
z | Acepromazine | ace; promace; acepromazine maleate | Calming a panicking dog with a blocked throat may let air back in.
z | Morphine | nebulized morphine; morphine sulfate | It quiets both the cough center and the feeling of air hunger.
z | Promethazine | phenergan | An older antihistamine that causes sleep as readily as relief.
z | Pyrilamine | mepyramine; pyrilamine maleate; hist-eq; tri-hist; histall | Found in powders tipped over an itchy or coughing horse's feed.
z | Pseudoephedrine | sudafed; ephedrine | Shrinks a stuffy nose, but a few pills can poison a dog.
o | Salmeterol | serevent; advair; salmeterol xinafoate; fluticasone salmeterol; fluticasone/salmeterol | A slow, long-acting opener usually paired with an inhaled steroid.
o | Gabapentin | neurontin | Borrowed from human medicine for coughs driven by jumpy nerves.
o | Tramadol | ultram | A small study in coughing dogs explored this pain pill.
o | Dembrexine | sputolysin; dembrexine hydrochloride; sputolosin | European horses get this powder to thin their mucus.
o | Potassium iodide | SSKI; iodide; calcium iodide; sodium iodide | An old expectorant that works by irritating the stomach.
o | Isoproterenol | isoprenaline; isuprel | An early airway opener that also sent the heart racing.
o | Isoflupredone | predef 2X; predef; isoflupredone acetate | A cattle steroid that some vets also use for horses with heaves.
o | Betamethasone | betamethasone valerate; betasone | A strong steroid tucked into many skin sprays and ear products.
o | Doxepin | silenor | An antidepressant that is also a very strong antihistamine.
o | Palmitoylethanolamide | PEA; redonyl; ultramicronized palmitoylethanolamide | A fatty compound sold to settle the skin's mast cells.
o | Surfactant | pulmonary surfactant; lucinactant; beractant; poractant; surfactant therapy | Coats the tiny air sacs of premature foals so they can open.
o | Flunixin | banamine; flunixin meglumine; resflor | Cools fever and lung inflammation in calves with shipping fever.
o | Caffeine | caffeine citrate; coffee | A breathing stimulant for newborns and a chemical cousin of theophylline.
o | Magnesium sulfate | MgSO4; magnesium | A backup muscle relaxer for tight airways that resist everything else.
o | Nitric oxide | inhaled nitric oxide; iNO | A gas that opens lung vessels, studied in anesthetized horses with low oxygen.
o | Pimobendan | vetmedin | Heart support that eases breathing when fluid backs up into the lungs.
o | Interferon | interferon omega; virbagen omega; feline interferon; recombinant interferon; interferon gamma; interferon-gamma; interdog | Used in Japan and Europe for allergic dogs, but rarely in the US.
o | Mycophenolate | cellcept; mycophenolate mofetil | Immune brakes for the rare allergy that ignores everything else.
o | Menthol | camphor; vicks; volatile oil; vicks vaporub | Strong-smelling vapors that feel clearing, though proof of benefit is thin.
o | Doxylamine | unisom; doxylamine succinate | A sleep-aid antihistamine that some vets have used for allergy.
o | Dimenhydrinate | dramamine; gravol | A motion sickness tablet that is really a form of diphenhydramine.
o | Meclizine | antivert; bonine | An antihistamine used far more often for dizzy pets than itchy ones.
o | Brompheniramine | dimetapp | A close cousin of chlorpheniramine from human cold syrups.
z | Torsemide | torasemide; upcard; isemid | A stronger, longer-acting cousin of furosemide for wet lungs.
z | Decongestant | nasal decongestant; decongestants; phenylpropanolamine | The class shrinks swollen nasal vessels but can poison pets easily.
o | Phenylephrine | neo-synephrine; phenylephrine hydrochloride | Sprayed up a swollen horse nose to shrink it before a tube passes.
o | Oxymetazoline | afrin; oxymetazoline hydrochloride | A human nose spray sometimes borrowed for badly stuffed-up cats.
o | Levocetirizine | xyzal | The active half of cetirizine, sold separately for people.
o | Desloratadine | clarinex | What the body turns loratadine into, sold as its own drug.
o | Oxtriphylline | choledyl; choline theophyllinate | A nearly forgotten salt of theophylline from older drug books.
o | Tiotropium | spiriva; tiotropium bromide | A longer-lasting relative of ipratropium, made for human lung disease.
z | Anticholinergic | anticholinergics; antimuscarinic; parasympatholytic; muscarinic antagonist | This class blocks the nerve signal that narrows airways and wets them.
o | Formoterol | foradil; formoterol fumarate | Long acting like salmeterol, but it starts to work within minutes.
o | Pimecrolimus | elidel | A cream cousin of tacrolimus with the same calming effect on skin.
z | Tadalafil | cialis | Lasts longer than sildenafil in opening tight lung vessels.
o | Zafirlukast | accolate | A twice-daily human leukotriene blocker once tried in asthmatic cats.
o | Leukotriene blocker | leukotriene inhibitor; leukotriene antagonist; leukotriene receptor antagonist; zileuton | This class matters in human asthma, but cats do not seem to need it.
o | Nedocromil | nedocromil sodium; tilade | A mast cell steadier related to cromolyn, made for human inhalers.
o | Olopatadine | patanol; pataday | Allergy eye drops that block histamine and steady mast cells.
z | Sedative | tranquilizer; sedatives; sedation | Fear makes a struggling airway worse, so calming the patient helps.
o | Trazodone | desyrel; oleptro | Keeps a coughing or blocked-up dog quiet, though it treats neither cause.
m | Opioid | opioids; narcotic; opiate | The class behind the strongest cough suppressants.
o | Methadone | methadone hydrochloride | Another opioid for pets that are panicking from air hunger.
o | Pregabalin | lyrica; bonqat | A newer cousin of gabapentin, tried in people for stubborn nerve-driven cough.
m | Expectorant or mucolytic | expectorant; mucolytic; mucolytics; expectorants; mucus thinner | These classes thin or loosen mucus so it can be coughed out.
o | Bromhexine | bisolvon; bromhexine hydrochloride | A mucus thinner sold for farm animals and pets outside the US.
o | Ambroxol | mucosolvan | The body makes this mucus thinner out of bromhexine.
o | Ethylenediamine dihydroiodide | EDDI; organic iodide; ethylenediamine dihydriodide | An iodine feed additive long given to cattle and horses for mucus.
o | Ammonium chloride | ammonium carbonate | An old cough mixture salt, now better known for acidifying urine.
o | Levalbuterol | xopenex; levosalbutamol | The active mirror-image half of albuterol, sold on its own.
o | Metaproterenol | orciprenaline; alupent | An older airway opener between isoproterenol and albuterol.
o | Pirbuterol | maxair; pirbuterol acetate | An inhaled airway opener studied in horses with heaves.
o | Fenoterol | berotec | A fast airway opener used in Europe but never sold in the US.
o | Flumethasone | flucort; flumethasone acetate | A potent older steroid labeled for horses, dogs and cats.
o | Mometasone | mometasone furoate; mometamax; elocon | A strong skin steroid found in some once-daily ear drops.
o | Fluocinolone | synotic; fluocinolone acetonide | A skin and ear steroid, mixed with DMSO in one dog product.
z | Topical steroid | steroid spray; steroid cream; topical corticosteroid; desoximetasone; topical steroids | Creams and sprays treat an itchy patch while sparing the rest of the body.
o | Amitriptyline | elavil | A mood drug that blocks histamine and was tested in itchy dogs.
o | Tricyclic antidepressant | clomipramine; TCA; clomicalm; tricyclic | Several drugs in this mood-altering class also block histamine.
o | Meloxicam | metacam | Added to antibiotics to ease fever in calves with pneumonia.
o | Ketoprofen | ketofen; anafen | Another fever and inflammation drug for cattle with pneumonia.
o | NSAID | NSAIDs; nonsteroidal anti-inflammatory; nonsteroidal anti-inflammatory drug; anti-inflammatory | This class helps feverish lungs in cattle but does little for asthma.
z | Respiratory stimulant | breathing stimulant; analeptic; respiratory stimulants | The class name for drugs that prod the brain to breathe.
o | Nitroglycerin | nitro; nitroglycerin paste; nitrobid | Widens veins so less fluid backs up into the lungs.
o | Milrinone | primacor | A human intensive care drug that opens lung vessels.
o | Azathioprine | imuran | An older immune brake that is dangerous for cats.
o | Methotrexate | trexall | A cancer drug tried at low doses for stubborn allergic skin disease.
o | Eucalyptus oil | eucalyptus | A strong-smelling leaf oil in many horse breathing products.
z | Beta agonist | beta-2 agonist; beta2 agonist; beta-2 agonists; beta-adrenergic agonist | The class of albuterol and clenbuterol, and the quickest to open airways.
z | Methylxanthine | xanthine; methylxanthines | The chemical family that joins theophylline, caffeine and chocolate.
o | Etamiphylline | millophyline; millophylline; millophyline-V; etamiphylline camsylate | A theophylline relative once sold in Ireland and Britain for coughing pets.
o | Masitinib | masivet; kinavet | A mast cell tumor drug that also reduced itch in a dog allergy trial.
o | Pramoxine | pramocaine; relief shampoo; pramoxine shampoo | A numbing agent in shampoos and sprays that quiets itch for a while.
o | Oatmeal shampoo | colloidal oatmeal; oatmeal; oatmeal bath; medicated shampoo; anti-itch shampoo | A gentle rinse that soothes itch briefly and washes allergens away.
o | Famotidine | pepcid | A stomach acid drug sometimes added to the treatment of severe allergic reactions.
o | Kennel cough vaccine | bordetella vaccine; bordetella; vaccine; nobivac intra-trac; parainfluenza vaccine; intranasal vaccine | A biologic that prevents or softens an infectious cough.
o | H2 blocker | cimetidine; ranitidine; H2 antagonist | Blocks the second kind of histamine receptor, so it is only a helper in allergic shock.
o | Dyphylline | diprophylline; lufyllin | A theophylline relative from human medicine that is seldom used in animals.
q | Stanozolol | winstrol; winstrol-V; anabolic steroid | The anabolic steroid of sports doping scandals. In a small study of dogs with collapsing trachea, most coughed less or stopped.
x | Antibiotics | doxycycline; antibiotic; amoxicillin; enrofloxacin; azithromycin; draxxin; tulathromycin; florfenicol | These fight infection only, and this scope leaves out drugs that just kill germs.
x | Propranolol | atenolol; beta blocker; beta-blocker | Beta blockers can tighten airways and make asthma worse.
x | Dewormer | fenbendazole; ivermectin; moxidectin; panacur; ivermectin paste | It kills lungworms and mites but does not treat cough or allergy itself.
x | Itraconazole | fluconazole; antifungal; ketoconazole | Antifungals kill fungi, which this scope leaves out.
`),
  prompt("horse-muscle", "A muscle of the horse", "Any named muscle or muscle group, from ears to tail. Tendons and ligaments do not count unless the structure is really a muscle.", `
h | Gluteal muscles | gluteus medius; middle gluteal; gluteal; glutes; gluteals; gluteus; glute; middle gluteal muscle; medial gluteal; glut; rump muscle; butt muscle; buttocks; rump | The big engine of the rump, and the usual place to feel for tying up.
h | Triceps | triceps brachii; long head of the triceps; lateral head of the triceps; medial head of the triceps; tricep | The fleshy mass above the elbow that keeps the front leg from buckling.
m | Heart | cardiac muscle; myocardium; heart muscle | It weighs about as much as a small dog and never takes a day off.
h | Pectorals | pectoral; pecs; pectoral muscles; chest muscle; pectoralis; superficial pectoral; descending pectoral; transverse pectoral; pectoralis descendens; pectoralis transversus; pectoralis major; superficial pectoral muscle | The chest muscles you see between the front legs.
p | Cutaneous trunci | panniculus; panniculus carnosus; cutaneous muscle; fly shaker; cutaneous muscle of the trunk; skin muscle; fly-shaking muscle; cutaneus trunci; cutaneous maximus; fly twitch muscle; cutaneous | The sheet under the skin that twitches away a fly.
m | Biceps femoris | gluteobiceps; biceps of the thigh | The outer edge of the hindquarter, with a fold you can see in fit horses.
m | Semitendinosus | semi-tendinosus | Its long back edge is a common injection site and a common tear site.
m | Semimembranosus | semi-membranosus; semimembranous | A deep partner of the hamstrings, and the usual spot for a muscle biopsy.
m | Hamstrings | hamstring; hamstring muscles; caudal thigh muscles | Reining and sliding stops test this group behind the thigh.
m | Quadriceps | quadriceps femoris; quads; quad | Four heads pull on the patella to straighten the stifle.
m | Biceps brachii | biceps; bicep | A tendon through its core lets a standing horse brace the shoulder.
m | Longissimus dorsi | longissimus; long back muscle; longissimus thoracis; longissimus lumborum; topline muscle; back muscle; longissimus thoracis et lumborum; loin muscle; back muscles; topline | The saddle sits right on it, so sore backs start here.
m | Trapezius | trap; trapezius cervicis; trapezius thoracis; trapezius cervicalis; cervical trapezius; thoracic trapezius; traps | A thin triangle at the withers that wastes under a bad saddle.
m | Latissimus dorsi | lat; lats; latissimus | A broad fan from the back to the upper arm that pulls the body forward.
m | Brachiocephalicus | brachiocephalic; cleidobrachialis; cleidomastoideus; cleidocephalicus; brachiocephalic muscle; cleidomastoid | It runs from head to arm above the jugular groove and swings the leg forward.
m | Masseter | cheek muscle; masseter muscle; jaw muscle; chewing muscle | The flat round cheek of a horse is almost all chewing muscle.
m | Diaphragm | thoracic diaphragm | The main breathing muscle, and one that can tear at foaling.
m | Deltoid | deltoideus; delts | A flat shoulder muscle whose rough attachment you can feel on the humerus.
m | Supraspinatus | supraspinatus muscle | It wastes away in sweeny, leaving the shoulder blade ridge sharp.
m | Infraspinatus | infraspinatus muscle | It lies behind the shoulder blade ridge and steadies the joint from outside.
m | Superficial digital flexor | SDF; superficial digital flexor muscle; superficial flexor; flexor digitorum superficialis; SDFM; superficial digital flexor of the forelimb | Everyone knows its tendon, but the muscle belly sits above the knee.
m | Deep digital flexor | DDF; deep digital flexor muscle; deep flexor; flexor digitorum profundus; DDFM | Its tendon runs under the navicular bone to the coffin bone.
m | Common digital extensor | extensor digitorum communis; CDE; common extensor; EDC | Pulls the toe forward from a belly on the front of the forearm.
m | Extensor carpi radialis | ECR; radial carpal extensor | The most obvious bulge on the front of the forearm.
m | Sternocephalicus | sternomandibularis; sternocephalic; sternomandibular; sternomastoideus; cribbing muscle; sternomastoid | The lower border of the jugular groove, and one target of old cribbing surgery.
m | Gastrocnemius | calf muscle; gastroc; gaskin; gaskin muscle | Its tendon makes most of the cord that ends at the point of hock.
m | Abdominal muscles | abs; abdominals; belly muscles; core muscles; abdominal wall; abdominal muscle; core | They carry a huge gut and lift the back for collection.
m | Intercostals | intercostal muscles; external intercostal; internal intercostal; rib muscles; intercostal | The muscles between ribs, met by anyone who drains a chest.
m | Splenius | splenius capitis; splenius cervicis | The large triangle on the side of the neck, used in dressage outlines.
m | Rhomboid | rhomboideus; rhomboids; rhomboideus cervicis; rhomboideus thoracis | It lies under the crest and ties the shoulder blade to the neck.
m | Serratus ventralis | serratus; ventral serrate; serratus ventralis cervicis; serratus ventralis thoracis; thoracic sling; ventral serratus; serratus cervicis; serratus thoracis | With no collarbone, the horse hangs its chest in this muscular sling.
z | Superficial gluteal | gluteus superficialis; gluteus maximus; superficial gluteal muscle | Smaller than its human cousin, it helps to flex the hip.
z | Deep gluteal | gluteus profundus; gluteus minimus; gluteus accessorius; accessory gluteal; accessory gluteus | A small muscle over the hip joint with a bursa vets sometimes inject near.
z | Deep pectoral | pectoralis profundus; ascending pectoral; pectoralis ascendens; pectoralis minor; pectoralis profundus muscle; deep pectorals | Dead weight hangs on it whenever a horse lies on its chest.
z | Subclavius | subclavian; subclavius muscle | Large in horses, it climbs the front edge of the shoulder blade.
z | Brachialis | brachialis muscle | It wraps around the humerus beside the radial nerve and bends the elbow.
z | Teres major | teres major muscle | A flat strap that flexes the shoulder from behind.
z | Teres minor | teres minor muscle | A small helper at the back of the shoulder joint.
z | Subscapularis | subscapularis muscle; subscapular | Hidden between the shoulder blade and the ribs.
z | Coracobrachialis | coracobrachialis muscle | A little shoulder muscle crossed by the musculocutaneous nerve.
z | Anconeus | anconeus muscle | A small muscle tucked under the triceps against the elbow joint.
z | Tensor fasciae antebrachii | tensor fascia antebrachii; tensor fasciae antebrachii muscle | A thin sheet on the inside of the triceps that few owners ever hear about.
z | Lateral digital extensor | extensor digitorum lateralis; lateral extensor; LDE | Stringhalt surgery removes part of it in the hind leg.
z | Long digital extensor | extensor digitorum longus; long extensor | The hind-leg partner of the common extensor, starting at the femur.
z | Extensor carpi obliquus | abductor pollicis longus; abductor digiti i longus; oblique carpal extensor; extensor carpi obliquus muscle | A thumb muscle left over in an animal with no thumb.
z | Ulnaris lateralis | extensor carpi ulnaris; lateral ulnar; ulnaris lateralis muscle | Named as an extensor in people, but it flexes the horse's knee.
z | Flexor carpi radialis | radial carpal flexor; FCR | Runs down the inside of the forearm to the back of the knee.
z | Flexor carpi ulnaris | ulnar carpal flexor; FCU | Surgeons cut its tendon in some foals with bent knees.
z | Gracilis | gracilis muscle | A wide sheet covering the inside of the thigh.
z | Sartorius | sartorius muscle | A narrow strap over the femoral vessels inside the thigh.
z | Pectineus | pectineus muscle | A small inner-thigh muscle beside the femoral canal.
z | Adductor | adductors; adductor magnus; adductor muscle; adductor brevis; groin muscle; adductor femoris | Slipping on ice can split a horse and tear these.
z | Tensor fasciae latae | TFL; tensor fascia lata; tensor fasciae latae muscle | The front edge of the flank, running from the point of hip toward the stifle.
z | Rectus femoris | rectus femoris muscle | The one quadriceps head that also crosses the hip.
z | Vastus muscles | Vastus lateralis; vastus medialis; vastus intermedius; vastus; vasti; vastus muscles | Vets exercise the inner vastus to help a patella that sticks.
z | Popliteus | popliteal muscle; popliteus muscle | Unlocks and rotates the stifle from behind.
z | Cranial tibial | tibialis cranialis; tibialis anterior; tibialis cranialis muscle; anterior tibial | Its split tendon includes the cunean, once cut for bone spavin.
z | Iliopsoas | psoas major; psoas; iliacus; hip flexor; hip flexors; psoas muscle | The deep hip flexor hides under the spine, reached by a hand in the rectum.
z | Psoas minor | psoas minor muscle | It tilts the pelvis and gives butchers part of the tenderloin.
z | Obturator | external obturator; internal obturator; obturator externus; obturator internus | It covers the pelvic floor hole that nerves pass through at foaling.
z | Gemellus | gemelli; gemellus muscle | Tiny hip rotators most students learn once and forget.
z | Rectus abdominis | rectus abdominus; straight abdominal muscle | The long belly strap whose rupture lets a pregnant mare's belly drop.
z | External abdominal oblique | external oblique; obliquus externus abdominis; abdominal oblique; oblique; obliques | Heaves can bulk it up into a visible line along the ribs.
z | Transversus abdominis | transverse abdominal; transverse abdominis; transversus abdominus | The deepest belly layer, numbed in modern nerve blocks.
z | Multifidus | multifidi; multifidus muscle; multifidus cervicis; multifidus thoracis; multifidus lumborum | Carrot stretches are aimed at this deep spine stabilizer.
z | Iliocostalis | iliocostalis thoracis; longissimus costarum; iliocostalis lumborum | A narrow back muscle along the angles of the ribs.
z | Spinalis | spinalis dorsi; spinalis thoracis; spinalis et semispinalis; spinalis cervicis | It fills the hollow beside the withers where saddles pinch.
z | Quadratus lumborum | quadratus lumborum muscle; QL | A muscle under the loin that helps to brace the back.
z | Semispinalis capitis | semispinalis; complexus; semispinalis cervicis | The largest lifter of the horse's heavy head.
z | Longus colli | longus colli muscle | It runs beneath the neck bones and can tear when a horse flips over backward.
z | Scalenus | scalene; scalenes; scalenus medius; scalenus ventralis; scalene muscle | The brachial plexus nerves pass between its parts.
z | Omotransversarius | omotransversarius muscle | A strap from shoulder to neck that travels with the brachiocephalicus.
z | Omohyoid | omohyoideus; omohyoideus muscle | It slides between jugular vein and carotid artery, a safety cushion for needles.
z | Sternohyoid | sternothyroid; sternothyrohyoideus; strap muscles; sternohyoideus; sternothyroideus; sternothyrohyoid | Cutting it is one treatment for a palate that flips up in racehorses.
z | Cricoarytenoideus dorsalis | CAD; dorsal cricoarytenoid; CAD muscle; posterior cricoarytenoid; cricoarytenoideus dorsalis muscle | When it loses its nerve supply, the horse becomes a roarer.
z | Temporalis | temporal muscle; temporal; temporalis muscle | It fills the hollow above the eye and shrinks in some nerve diseases.
z | Pterygoid | pterygoideus; medial pterygoid; lateral pterygoid; pterygoids | It grinds the lower jaw from side to side.
z | Orbicularis oculi | eyelid muscle; orbicularis oculi muscle | It clamps a sore eye shut until a nerve block frees it.
z | Orbicularis oris | lip muscle; orbicularis oris muscle | The lip ring that lets a horse sort grain from pills.
z | Buccinator | buccinator muscle | It pushes hay from the cheek back between the teeth.
z | Levator labii superioris | levator labii superioris proprius; levator labii maxillaris; upper lip muscle; levator of the upper lip | It lifts the lip in the flehmen face.
z | Levator nasolabialis | levator nasolabialis muscle; levator labii superioris alaeque nasi; nasolabial levator | Lies over the infraorbital nerve, so vets push it aside for a block.
z | Tongue | tongue muscles; genioglossus; hyoglossus; styloglossus; lingual muscles; lingual muscle | A bundle of muscle in which vets sometimes give an emergency injection.
z | Tail muscles | Coccygeus; tail muscle; tail muscles; sacrocaudalis; sacrocaudalis dorsalis; sacrocaudalis ventralis; sacrococcygeus; tail head muscle; sacrocaudalis dorsalis medialis; intertransversarii caudae; coccygeal muscle | Vets sample tail-head muscle to look for motor neuron disease.
z | Cremaster | cremaster muscle | It pulls a stallion's testis up on a cold day or at a cold hand.
z | Retractor penis | retractor penis muscle; penile muscle | Some sedatives relax it so well that the penis may not go back in.
z | External anal sphincter | anal sphincter; anal sphincter muscle; internal anal sphincter | Weakness here is one clue to cauda equina disease.
z | Soleus | soleus muscle | A thin remnant in horses that joins the common calcaneal tendon.
o | Digastric | digastricus; occipitomandibularis; digastricus muscle; occipitomandibular | It opens the mouth and touches the guttural pouch.
o | Zygomaticus | zygomatic; zygomaticus muscle | Draws back the corner of the mouth in a grimace.
o | Dilator naris | caninus; dilator naris lateralis; lateralis nasi; dilator naris apicalis; nostril muscle; dilatator naris; transversus nasi; levator nasi; canine muscle; nasalis | Flares the nostrils of a galloping or gasping horse.
o | Depressor labii inferioris | depressor labii mandibularis; lower lip muscle; depressor of the lower lip | A droopy lower lip shows its nerve is hurt or the horse is dozing.
o | Levator anguli oculi medialis | worry wrinkle muscle; inner brow raiser; corrugator supercilii | It pulls up the inner brow and makes the worried wrinkles used in pain scoring.
o | Levator palpebrae superioris | levator palpebrae; upper eyelid lifter | Sedation droops the upper lid by relaxing this lifter.
o | Extraocular muscles | retractor bulbi; dorsal rectus; ventral rectus; medial rectus; lateral rectus; dorsal oblique; ventral oblique; eye muscles; superior oblique; inferior oblique; eye muscle; rectus muscles of the eye; extrinsic eye muscles | One of them pulls the eye back so the third eyelid can sweep across.
o | Ciliary and iris muscles | Ciliary muscle; iris sphincter; iris dilator; pupillary sphincter; iris; pupillary dilator | Spasm of this inner eye muscle is what makes uveitis so painful.
o | Ear muscles | auricular muscles; auricular; scutuloauricularis; parotidoauricularis; cervicoauricularis; auricularis; ear muscle; scutularis | Sixteen or so small muscles swivel each ear like a dish.
o | Cricothyroid | cricothyroideus | Tightens the vocal folds and has a different nerve from its neighbors.
o | Thyrohyoid | thyrohyoideus; thyrohyoid muscle | Surgeons copy its pull with stitches in the tie-forward operation.
o | Soft palate muscles | Palatinus; palatopharyngeus; tensor veli palatini; levator veli palatini; soft palate muscle; palate muscles; soft palate | It keeps the soft palate down where a nose-breather needs it.
o | Serratus dorsalis | dorsal serrate; serratus dorsalis cranialis; serratus dorsalis caudalis; dorsal serratus | A thin breathing helper lying over the ribs.
o | Poll muscles | Obliquus capitis caudalis; obliquus capitis cranialis; rectus capitis dorsalis; rectus capitis dorsalis major; rectus capitis dorsalis minor; caudal oblique; poll muscle; rectus capitis lateralis; obliquus capitis; poll muscles; rectus capitis | Short muscles just behind the skull that nod and turn the head.
o | Longissimus capitis | longissimus atlantis; longissimus cervicis; longissimus capitis et atlantis | A long slip from the upper neck to the skull behind the ear.
o | Intertransversarii | intertransversarii cervicis; interspinales; interspinalis; rotatores; intertransversales; intertransversarius | Short slips between vertebrae that act more like position sensors.
o | Cutaneous colli | cutaneus colli; platysma; cutaneous muscle of the neck | A thin skin muscle at the base of the neck, over the jugular groove.
o | Caudal tibial | tibialis caudalis; tibialis posterior | One of three heads that build the hind deep flexor tendon.
o | Extensor digitorum brevis | short digital extensor; extensor digitalis brevis | A small muscle over the front of the hock that is easy to miss.
o | Articularis muscles | Articularis genus; articularis coxae; iliocapsularis; articularis humeri; capsularis coxae; capsularis; articularis | Tiny muscles that keep a joint capsule from getting pinched.
o | Arrector pili | arrectores pilorum; erector pili; hair muscle; piloerector; goosebump muscle | Fluffs up the winter coat to trap warm air.
o | Smooth muscle | intestinal smooth muscle; bronchial smooth muscle; uterine muscle; myometrium; bladder muscle; detrusor; gut muscle; bronchial muscle; stomach muscle; stomach; bladder; uterus | Colic is often a story of this gut muscle cramping or going still.
z | Peroneus tertius | fibularis tertius; peroneus tertius muscle; third peroneal | All tendon in the horse. When it snaps, the hock straightens while the stifle stays bent.
o | Hyoid muscles | mylohyoid; mylohyoideus; geniohyoid; geniohyoideus; stylohyoid; stylohyoideus; ceratohyoid; ceratohyoideus; hyoideus transversus; occipitohyoideus | Small muscles that sling and move the bones under the tongue.
o | Malaris |  | A thin slip below the eye that pulls down the lower lid.
o | Mentalis | chin muscle | It gives a horse the soft round knob of its chin.
o | Cricoarytenoideus lateralis | lateral cricoarytenoid | It closes the larynx and often wastes early in roarers.
o | Vocalis | ventricularis; thyroarytenoid; thyroarytenoideus; vocal muscle | Together with the ventricularis, it lies beside the pouch removed in roarer surgery.
o | Arytenoideus transversus | arytenoideus; transverse arytenoid | A single muscle that draws the two arytenoid cartilages together.
z | Laryngeal muscles | laryngeal muscle; larynx muscles; intrinsic laryngeal muscles | One opens the airway, and the others close or tense it.
o | Pharyngeal muscles | stylopharyngeus; stylopharyngeus caudalis; pharyngeal constrictor; cricopharyngeus; thyropharyngeus; hyopharyngeus; throat muscles | They squeeze food toward the esophagus and hold the throat open.
o | Small rib cage muscles | levatores costarum; transversus thoracis; rectus thoracis; retractor costae | Little breathing helpers that lift, pull or narrow the ribs.
o | Cutaneous faciei | cutaneus faciei; facial skin muscle; frontalis; facial muscles | A thin sheet under the skin of the face that tugs the lips back.
o | Cutaneous omobrachialis | cutaneus omobrachialis | The shoulder part of the fly-shaking sheet.
o | Medial digital flexor | flexor digitorum medialis; flexor digitorum longus; flexor digiti i longus | Its slim tendon crosses the inside of the hock before joining the deep flexor.
o | Lateral digital flexor | flexor hallucis longus; flexor digitorum lateralis; flexor digitorum lateralis pedis | Its tendon runs over the sustentaculum in the tarsal sheath.
o | Urethralis | urethral muscle; urethral sphincter; external urethral sphincter | The voluntary muscle around the urethra that helps hold urine.
o | Bulbospongiosus |  | It squeezes the last urine and semen along the urethra.
o | Ischiocavernosus |  | It presses on the root of the penis to stiffen an erection.
o | Levator ani | pelvic diaphragm | A thin sling beside the rectum that steadies it as manure passes.
o | Longus capitis | rectus capitis ventralis | Its tearing at the skull base may bleed into the guttural pouch.
o | Quadratus femoris |  | A short strap from the pelvis that helps extend the hip.
z | Internal abdominal oblique | internal oblique; obliquus internus abdominis | Surgeons split its fibers along their length in a flank incision.
z | Epaxial muscles | epaxials; erector spinae; epaxial | The collective name for the muscles above the spine that carry the topline.
z | Hypaxial muscles | sublumbar muscles; hypaxial; hypaxials | The collective name for muscles beneath the spine, which round the back.
m | Neck muscles | neck muscle; neck; cervical muscles | Horsemen judge condition and training by them, and vets inject them.
o | Lumbricals | lumbricales; lumbrical; lumbricales muscles | Tiny threads of muscle beside the flexor tendons near the fetlock.
z | Forearm muscles | forearm; extensors; flexors; extensor muscles; flexor muscles; digital extensors; digital flexors | Horses carry no muscle bellies below the knee, so these do the work.
o | Piriformis | piriform muscle | Largely fused with the middle gluteal in horses, so it is easily missed.
o | Stapedius | stapedius muscle | A speck of muscle that dampens the smallest bone in the ear.
o | Tensor tympani | tensor tympani muscle | It tightens the eardrum when sounds get loud.
o | Incisivus | incisive muscle; incisivus superior; incisivus inferior | Small slips that press the lips against the front teeth.
o | Hyoepiglotticus | hyoepiglottic muscle; hyoepiglottic | It pulls the epiglottis forward and down so air rushes past.
q | Interosseous muscle | suspensory ligament; interosseous; interosseous medius; interosseus; middle interosseous; third interosseous; suspensory; interosseus medius; interosseous iii | This is the suspensory ligament, a muscle that evolution turned into a spring. It still holds some muscle fibers, and Standardbreds have more than Thoroughbreds.
x | Peroneus longus | peroneus brevis; fibularis longus; fibularis brevis | Dogs and people have it, but the horse does not.
x | Brachioradialis | supinator; pronator quadratus; supinator muscle | Horses cannot turn the forearm palm up, and this muscle is missing.
x | Check ligament | accessory ligament; nuchal ligament; annular ligament; plantar ligament; patellar ligament | That is a ligament. It never contracts.
x | Achilles tendon | deep digital flexor tendon; superficial digital flexor tendon; DDFT; SDFT; tendon; calcaneal tendon | A tendon only passes along the pull of a muscle.
`),
  prompt("honeybee-disease-pest", "A disease, parasite, pest or other threat to honey bee colonies", "Anything that sickens, robs, kills or weakens a honey bee colony, including germs, predators, chemicals, weather and management problems.", `
h | Varroa mite | varroa; varroa destructor; varroosis; mites; varroatosis; mite; varroa jacobsoni; varroa mites; mite infestation; varroa mite infestation | The mite behind most colony losses, and every beekeeper's first word.
h | Pesticides | pesticide; insecticide; pesticide poisoning; insecticides; pesticide exposure; insecticide poisoning; pesticide spray; organophosphates; pyrethroids; agricultural chemicals; carbamates; carbaryl; fipronil; bee poisoning; sevin; permethrin; crop spraying; mosquito spraying | A pile of dead foragers at the door is the classic sign.
h | Bear | bears; black bear; brown bear; ursus americanus; honey bear | It wants the brood even more than the honey.
h | Wasps | wasp; yellowjacket; yellow jacket; vespula; yellowjackets; european wasp; german wasp; paper wasp | Late-summer raiders that finish off weak hives.
p | Colony collapse disorder | CCD; colony collapse; disappearing disease; vanishing bees; colony loss | The headline mystery of 2006, in which worker bees simply vanished.
m | American foulbrood | AFB; paenibacillus larvae; foulbrood; american foul brood; foul brood; bacillus larvae; paenibacillus | Its spores last for decades, so burning the hive is common.
m | European foulbrood | EFB; melissococcus plutonius; european foul brood; melissococcus | Twisted yellow larvae die young, often in a stressful spring.
m | Nosema | nosemosis; nosema ceranae; nosema apis; vairimorpha ceranae; vairimorpha; nosema disease; vairimorpha apis; microsporidia | A gut parasite related to fungi that weakens bees after winter.
m | Small hive beetle | aethina tumida; SHB; hive beetle; hive beetles; beetle | Its larvae slime the combs until the bees walk out.
m | Wax moth | greater wax moth; galleria mellonella; lesser wax moth; wax moths; achroia grisella; waxworm; wax worms; galleria; moth | Tunnels through old comb in hives already too weak to fight.
m | Tracheal mite | acarapis woodi; acarine disease; acariosis; acarapisosis; tracheal mites; isle of wight disease; acarine; honey bee tracheal mite | It lives in the breathing tubes and once emptied British hives.
m | Chalkbrood | ascosphaera apis; chalk brood; ascosphaerosis; ascosphaera | Larvae turn into hard white mummies that rattle in the comb.
m | Deformed wing virus | DWV; deformed wings; crumpled wings; kakugo virus; varroa destructor virus; VDV-1 | Varroa injects it, and bees hatch with useless crumpled wings.
m | Northern giant hornet | murder hornet; asian giant hornet; vespa mandarinia; giant hornet; murder hornets; japanese giant hornet; hornet; hornets | A few can behead a whole colony in hours, though US finds were wiped out.
m | Starvation | hunger; running out of honey; lack of food; winter starvation; food shortage; starving; low stores; honey shortage; taking too much honey; overharvesting; overharvesting honey | Dead bees head-first in empty cells tell the story in early spring.
m | Cold weather | winter; freezing; cold; winter loss; winterkill; chilled brood; harsh winter; cold stress; overwintering loss; freezing temperatures | A cluster that gets too small cannot stay warm.
m | Queen loss | queenless; queenlessness; dead queen; queen failure; failing queen; queenless colony; loss of the queen; missing queen; drone-laying queen; laying workers; laying worker; poor queen; drone layer; old queen; infertile queen; queen supersedure | Without new eggs, a colony has only weeks to fix the problem.
m | Skunk | skunks; striped skunk; mephitis mephitis | It scratches at the hive at night and eats the guards one by one.
m | Mice | mouse; rodents; rodent; field mouse | They nest in warm winter hives and chew the comb.
m | Ants | ant; fire ants; argentine ants; carpenter ants; army ants; fire ant; argentine ant | Usually a nuisance, but some kinds can make a colony flee.
m | Habitat loss | loss of forage; lack of flowers; monoculture; poor forage; habitat destruction; loss of habitat; urbanization; lack of forage; monocropping; mowing; lawn mowing | Fields of a single crop feed bees for two weeks and starve them after.
m | Neonicotinoids | neonicotinoid; imidacloprid; clothianidin; neonics; thiamethoxam; neonic; acetamiprid; dinotefuran | Seed coatings that end up in pollen and cloud a forager's memory.
m | Climate change | global warming | Shifting bloom times and dry summers cut into honey stores.
m | Robbing | robber bees; robbing bees; other bees; robbing by other bees; honey robbing; honey theft | Strong hives plunder weak ones and carry diseases home.
z | Sacbrood | sacbrood virus; SBV; sac brood; thai sacbrood virus; chinese sacbrood | The dead larva lifts out of its cell like a small bag of water.
z | Stonebrood | aspergillus; aspergillosis; stone brood; aspergillus flavus; aspergillus fumigatus; aspergillus niger | A rare mold of larvae that can also infect the beekeeper.
z | Black queen cell virus | BQCV; black queen cell | Young queens die and their cells darken.
z | Chronic bee paralysis virus | CBPV; chronic bee paralysis; hairless black syndrome; bee paralysis; black robber; paralysis; paralysis virus | Shiny, hairless, trembling bees get dragged out by their sisters.
z | Israeli acute paralysis virus | IAPV; israeli acute paralysis | An early suspect when colonies began to vanish.
z | Kashmir bee virus | KBV; kashmir virus | Quiet until varroa stirs it up, then quickly deadly.
z | Viruses | virus; bee virus; viral infection; viral disease; bee viruses | More than twenty are known, and many ride on mites.
z | Bacterial infection | bacteria; bacterial disease; septicemia; pseudomonas; serratia marcescens; serratia; pseudomonas aeruginosa; bacterial septicemia; pseudomonas apiseptica | Germs in the blood make a dead bee fall apart at the joints.
z | Fungal disease | fungus; fungi; fungal infection; mold; brood fungus; yeast | Damp, chilled hives give molds their chance.
z | Dysentery | bee dysentery; diarrhea; bee diarrhea; bee poop; lack of cleansing flights | Bees shut in too long finally soil their own doorstep.
z | Tropilaelaps mite | tropilaelaps; tropilaelaps clareae; tropilaelaps mercedesae; tropi mite; tropilaelaps mites; tropilaelapsosis | An Asian mite that breeds faster than varroa and is spreading west.
z | Yellow-legged hornet | vespa velutina; asian hornet; asian yellow-legged hornet; yellow legged hornet | It hovers at the hive door and picks off foragers, now in Georgia too.
z | European hornet | vespa crabro; bald-faced hornet; vespa | Bigger than a yellowjacket, it hunts by day and at lights at night.
z | Bee louse | braula coeca; braula; braulosis; bee lice; braula fly | A wingless fly that rides on the queen and begs food from her mouth.
z | Parasitic mite syndrome | bee parasitic mite syndrome; BPMS; PMS; snotty brood | Sick, melted-looking brood in a hive overrun by mites and viruses.
z | Africanized bees | africanized honey bees; killer bees; african bees; africanized bee; africanized honey bee; killer bee; apis mellifera scutellata | Small swarms can take over a gentle colony and replace its queen.
z | Herbicides | herbicide; glyphosate; roundup; weed killer; weedkiller | They may disturb gut bacteria, and they remove the weeds bees eat.
z | Fungicides | fungicide; captan; chlorothalonil; boscalid; fungicide exposure | Sprayed on blooming almonds, they were long thought harmless to bees.
z | Miticides | miticide; amitraz; coumaphos; fluvalinate; tau-fluvalinate; varroa treatment; acaricide; miticide residue; formic acid; oxalic acid; miticide resistance; wax contamination; apivar; thymol | The cure builds up in wax and can harm queens and drones.
z | Raccoon | raccoons | Clever paws lift lids and drag out frames.
z | Birds | bird; bee-eater; bee-eaters; woodpecker; kingbird; honey buzzard; green woodpecker; woodpeckers; great tit; summer tanager; purple martin; honeyguide; swallows | Woodpeckers drill winter hives, and bee-eaters snap foragers from the air.
z | Spiders | spider; crab spider; orb weaver; black widow | Ambush hunters take single foragers, rarely enough to hurt a hive.
z | Toads, frogs and lizards | Toad; toads; cane toad; frog; frogs; lizard; lizards; bullfrog; gecko; bufo; reptiles | One toad parked by a low entrance can eat bees all night.
z | Cattle and livestock | cow; cows; cattle; livestock; horse; horses; knocked over hive; hive tipped over; sheep | An itchy cow rubs on a hive and over it goes.
z | People | vandalism; humans; hive theft; theft; vandals; human; thieves; beekeeper; beekeeper error; bee rustling; poor management; hive thieves; inexperienced beekeeper; poor beekeeping; neglect | Truckloads of hives are stolen each year at almond bloom.
z | Moisture | damp; condensation; poor ventilation; wet hive; humidity; dampness; excess moisture; moisture in the hive | Wet bees die in cold that dry bees survive.
z | Migratory beekeeping stress | transport stress; trucking; long-distance transport; stress; migratory beekeeping; transportation; shipping stress; overcrowded apiaries; moving hives | Hives trucked across a continent share germs at every stop.
z | Swarming | swarm; overcrowding; swarming loss | Half the workers leave with the old queen, and so does the honey crop.
z | Inbreeding | low genetic diversity; lack of genetic diversity; poor genetics; shot brood; diploid drones; genetics; loss of genetic diversity | Too few drone fathers leaves gaps in the brood and a weaker colony.
z | Air pollution | pollution; ozone; diesel exhaust; diesel fumes; smog; exhaust fumes; smoke; environmental pollution | Fumes break down flower scents that foragers follow.
o | Lake Sinai virus | LSV; lake sinai viruses | Found in South Dakota and common, though its harm is still unclear.
o | Cloudy wing virus | CWV; cloudy wings; cloudy wing | Heavily infected bees have wings that look like fogged glass.
o | Slow bee paralysis virus | SBPV; slow paralysis virus; slow paralysis | Front legs weaken first, and varroa helps it spread.
o | Other named bee viruses | invertebrate iridescent virus; apis iridescent virus; tobacco ringspot virus; filamentous virus; apis mellifera filamentous virus; bee virus x; bee virus y; arkansas bee virus; iridescent virus; aphid lethal paralysis virus; big sioux river virus; egypt bee virus; iridovirus; IIV-6; moku virus; kelp fly virus | Researchers keep finding viruses whose effects are uncertain.
o | Amoeba disease | malpighamoeba mellificae; amoebiasis; malpighamoeba; amebiasis; amoeba; ameba disease; malpighamoebiasis; amebic disease | It clogs the bee's version of kidneys.
o | Trypanosomes | crithidia mellificae; crithidia; lotmaria passim; lotmaria; trypanosome; trypanosomatid; flagellates; flagellate | Gut protozoa that turn up in weakening winter colonies.
o | Spiroplasma | spiroplasmosis; spiroplasma melliferum; spiroplasma apis; may disease; may sickness | Corkscrew bacteria picked up from spring flowers.
o | Powdery scale disease | powdery scale; paenibacillus larvae pulvifaciens; bacillus pulvifaciens | A rarely seen brood disease whose dried larvae crumble to dust.
o | Idiopathic brood disease | idiopathic brood disease syndrome; IBDS; brood disease; crud brood; neglected brood; bald brood; dead brood; spotty brood | Brood dies in a way that fits no known infection.
o | Poisonous nectar | california buckeye; buckeye; death camas; toxic nectar; poisonous plants; toxic plants; toxic pollen; locoweed; aesculus californica; yellow jessamine; poisonous plant; rhododendron; purple brood; karaka; summer titi; plant poisoning; leatherwood; carolina jessamine; nectar poisoning | A few flowers poison the very bees that pollinate them.
o | Parasitic flies | Thick-headed fly; conopid fly; conopid flies; flesh fly; senotainia; senotainia tricuspis; parasitic fly; tachinid fly; parasitic flies; conopid; physocephala; sarcophagid; tachinid | Its maggot grows inside a living forager.
o | Death's-head hawkmoth | hawkmoth; acherontia atropos; death's head moth; deaths head hawk moth; acherontia; hawk moth | It squeaks and smells enough like a bee to slip in for honey.
o | Large hive beetle | oplostomus fuligineus; african large hive beetle; oplostomus | An African scarab too armored for guards to stop.
o | Pollen mite | melittiphis; melittiphis alvearius; pollen mites | It eats stored pollen, and beginners mistake it for something worse.
o | Cockroaches and other lodgers | Cockroaches; cockroach; earwig; earwigs; roaches; silverfish; roach; termites | Lodgers under the lid that do little harm to a strong hive.
o | Bad feed | HMF; hydroxymethylfurfural; high fructose corn syrup; contaminated syrup; fermented honey; overheated syrup; bad syrup; molasses; fermented syrup; hfcs; honeydew | Overheated syrup forms a compound that shortens bee lives.
z | Parasites | parasite; parasitic infection; parasitic disease | The broad word covers mites, flies and gut germs that live off bees.
z | Predators | predator; predation; natural enemies | Everything from bears to toads sees a hive as a meal.
o | Shrew | shrews; pygmy shrew | A pygmy shrew slips past mouse guards and eats clustered bees from the inside.
z | Rats | rat | They gnaw stored combs and nest beneath hives.
m | Poor nutrition | malnutrition; nutritional stress; pollen shortage; protein deficiency; lack of pollen; dearth; nectar dearth; amino acid deficiency; poor diet | Without varied pollen, nurse bees cannot make good food for larvae.
m | Bad weather | weather; extreme weather; storm; hurricane; rain; wind; hail; flood; flooding | Long wet spells keep foragers indoors, and storms can topple hives.
z | Heat | heat stress; overheating; heat wave; hot weather | Bees fan and haul water to stop wax and brood from cooking.
z | Drought | lack of water; dehydration | Flowers stop making nectar well before they wilt.
z | Fire | wildfire; bushfire | Flames take the hives, and then the flowers that would feed survivors.
z | Acute bee paralysis virus | ABPV; acute bee paralysis; acute paralysis virus | Mites inject it, and bees tremble and die within days.
z | Oriental hornet | vespa orientalis | It ravages hives around the Mediterranean and the Middle East each autumn.
o | Cape honey bee | cape bee; apis mellifera capensis; usurpation; social parasite | Its workers slip into other colonies and clone themselves until the hive collapses.
z | Opossum | possum; opossums; virginia opossum | It eats dead bees out front and sometimes scratches up live guards.
z | Badger | honey badger; badgers; ratel; european badger | The thick-skinned honey badger is a serious hive wrecker in Africa.
o | Other mammals that raid hives | pine marten; marten; hedgehog; armadillo; monkey; monkeys; chimpanzee; primates; coyote | Chimpanzees use sticks as tools to reach honey inside a nest.
z | Predatory insects | praying mantis; dragonfly; robber fly; mantis; mantid; assassin bug; ambush bug; robber flies; dragonflies | They catch foragers in flight or on flowers, mostly one at a time.
o | Beewolf | philanthus; bee wolf; philanthus triangulum; bee pirate; palarus; palarus latifrons | A digger wasp that stings bees and buries them as food for its young.
z | Absconding | abscond | Unlike swarming, the whole colony walks out and leaves an empty hive.
o | Heavy metals | lead; arsenic; cadmium; heavy metal poisoning | Foragers near smelters bring these home on pollen.
o | Gregarines | gregarine; apicystis bombi; apicystis | Single-celled gut parasites that cling to the lining of adult bees.
o | Half-moon syndrome | half moon syndrome; half-moon disorder | Curled larvae look like foulbrood, but no germ is found.
o | Secondary brood bacteria | paenibacillus alvei; enterococcus; enterococcus faecalis; brevibacillus laterosporus | They grow in larvae already killed by European foulbrood and give the smell.
o | Other beetles | cetonia; rose chafer; flower beetle; sap beetle; dermestid beetle; larder beetle; blister beetle; oil beetle; meloe | Some scavenge in the hive, and oil beetle larvae hitch rides on bees.
o | Euvarroa | euvarroa sinhai | A smaller relative of varroa that lives on the dwarf honey bee of Asia.
o | Antibiotics | antibiotic; oxytetracycline; tylosin; tetracycline; terramycin; antibiotic overuse | They treat foulbrood but also upset the gut bacteria bees rely on.
o | Indian meal moth | plodia interpunctella; indianmeal moth; dried fruit moth; pantry moth | A pantry pest that tunnels through stored pollen and comb.
o | Mermithid worm | mermithid; mermithid nematode; mermis; nematode; roundworm | A long thread-like worm that has now and then been found inside bees.
o | Twisted-wing parasite | strepsiptera; stylops | A bizarre insect that lives with its head poking out of its host.
o | Drifting | drifting bees; drift | Foragers that enter the wrong hive can carry mites and foulbrood along.
o | Spring dwindling | spring dwindle; dwindle; dwindling; dwindling disease | Old winter bees die faster than young ones hatch.
q | Zombie fly | apocephalus borealis; zombie bees; zombees; phorid fly; phorid; zombie bee fly; zombee; zombie bee | This tiny fly lays eggs inside a bee. The bee may leave the hive at night, gather near lights, walk in circles and die, and then maggots crawl out.
x | White-nose syndrome | pseudogymnoascus destructans; white nose fungus | That fungus kills hibernating bats, not bees.
x | Propolis | royal jelly; pollen; beeswax; honey | Bees make or gather this for the good of the hive.
x | Queen excluder | hive tool; bee smoker; smoker | That is ordinary beekeeping equipment.
x | Cell phones | radio waves; electromagnetic radiation; cell phone radiation; cell phone towers; 5G; electromagnetic; electromagnetic fields; EMF | A popular rumor, but studies have not tied phones to colony losses in the field.
x | Bumblebee | mason bee; carpenter bee; leafcutter bee; bumble bee | Wild bees share flowers and some germs, but they are neighbors, not a pest of hives.
`),
  prompt("hibernating-animal", "An animal that hibernates or goes into a similar dormant state", "Includes winter sleep, torpor (even for one night), brumation in reptiles, summer estivation and the winter rest of insects. Species and groups both count.", `
h | Bear | black bear; american black bear; brown bear; grizzly bear; ursus americanus; ursus arctos; bears; grizzly; asiatic black bear; ursus; himalayan black bear | Everyone's first answer, although it cools only a few degrees.
h | Groundhog | woodchuck; marmota monax; punxsutawney phil; whistle pig; ground hog | A true deep sleeper with its own holiday.
h | Bat | bats; microbat; little brown bat; myotis lucifugus; insectivorous bat; myotis | Whole caves of them hang cold and still all winter.
h | Hedgehog | european hedgehog; erinaceus europaeus; hedgehogs; erinaceus; four-toed hedgehog; african pygmy hedgehog; long-eared hedgehog; atelerix albiventris; west european hedgehog | Pet hedgehogs that get cold may try it too, and that is dangerous.
p | Wood frog | rana sylvatica; lithobates sylvaticus; frozen frog; alaskan wood frog | The celebrity that freezes nearly solid and hops away in spring.
m | Ground squirrel | arctic ground squirrel; urocitellus parryii; thirteen-lined ground squirrel; ictidomys tridecemlineatus; spermophilus; golden-mantled ground squirrel; squirrel; richardson's ground squirrel; european ground squirrel; belding's ground squirrel; columbian ground squirrel; souslik; suslik; gopher; california ground squirrel; urocitellus; citellus; antelope ground squirrel | The arctic kind can cool its belly below freezing without icing up.
m | Chipmunk | eastern chipmunk; tamias striatus; siberian chipmunk; tamias; chipmunks; neotamias; eutamias; lodgepole chipmunk; least chipmunk | It wakes every few days to raid its underground pantry.
m | Marmot | alpine marmot; marmota; marmota marmota; yellow-bellied marmot; hoary marmot; marmots; vancouver island marmot; bobak marmot; marmota flaviventris; himalayan marmot; olympic marmot | Families huddle together underground for more than half the year.
m | Dormouse | hazel dormouse; edible dormouse; fat dormouse; muscardinus avellanarius; glis glis; garden dormouse; dormice; forest dormouse; eliomys quercinus; african dormouse; common dormouse; graphiurus; japanese dormouse; glirulus japonicus | The sleepy guest at Alice's tea party was true to life.
m | Turtle | box turtle; painted turtle; turtles; chrysemys picta; snapping turtle; terrapene carolina; eastern box turtle; slider; pond turtle; red-eared slider; terrapene; blanding's turtle; terrapin; wood turtle; spotted turtle; european pond turtle; map turtle; mud turtle; chelydra serpentina | Some spend winter under pond ice, taking in oxygen through skin and rear end.
m | Tortoise | desert tortoise; hermann's tortoise; greek tortoise; gopherus agassizii; testudo; russian tortoise; mediterranean tortoise; spur-thighed tortoise; horsfield's tortoise; testudo hermanni; testudo graeca; gopher tortoise; marginated tortoise; testudo horsfieldii; sulcata tortoise; sulcata; african spurred tortoise | Owners once boxed them up in the shed, and vets still see the results.
m | Snake | garter snake; rattlesnake; snakes; thamnophis; timber rattlesnake; corn snake; rat snake; adder; viper; copperhead; kingsnake; thamnophis sirtalis; vipera berus; grass snake; prairie rattlesnake; bullsnake; red-sided garter snake; hognose snake; gopher snake; milk snake; crotalus; pit viper; king snake; black racer; cottonmouth; water moccasin; asp; python; ball python; water snake | Thousands of Manitoba garter snakes share one winter den.
m | Frog | tree frog; leopard frog; bullfrog; spring peeper; frogs; common frog; gray tree frog; rana; chorus frog; green frog; northern leopard frog; pseudacris crucifer; hyla versicolor; rana temporaria; american bullfrog; pacman frog; horned frog; hyla | Water frogs lie on the pond floor and breathe through their skin.
m | Skunk | striped skunk; mephitis mephitis; skunks | It dozes for weeks in a shared den but never goes very cold.
m | Hummingbird | hummingbirds; anna's hummingbird; ruby-throated hummingbird; trochilidae; rufous hummingbird; calypte anna; black metaltail | It would starve overnight if it did not turn its engine down.
m | Lizard | lizards; bearded dragon; tegu; skink; blue-tongued skink; pogona vitticeps; gecko; leopard gecko; argentine black and white tegu; argentine tegu; blue-tongue skink; texas horned lizard; horned lizard; wall lizard; gila monster; collared lizard; slow worm; chuckwalla; eublepharis macularius; common lizard; uromastyx; fence lizard; shingleback; glass lizard; sand lizard; heloderma; viviparous lizard; iguana; desert iguana; water dragon; australian water dragon | New owners of bearded dragons often panic when the first winter nap starts.
m | Prairie dog | white-tailed prairie dog; black-tailed prairie dog; cynomys; cynomys leucurus; cynomys ludovicianus; gunnison's prairie dog; utah prairie dog | White-tailed ones sleep all winter, while black-tailed ones mostly do not.
m | Hamster | syrian hamster; golden hamster; mesocricetus auratus; djungarian hamster; european hamster; common hamster; cricetus cricetus; siberian hamster; dwarf hamster; turkish hamster; phodopus sungorus; phodopus; cricetus; mesocricetus brandti | Cold pet hamsters are sometimes buried by mistake.
m | Raccoon | raccoons; procyon lotor; common raccoon | Northern raccoons den up and doze through bad weeks, a light form of dormancy.
z | Badger | american badger; taxidea taxus; european badger; meles meles; badgers; japanese badger; asian badger; meles | American badgers slip into short bouts of torpor in the coldest weeks.
z | Common poorwill | poorwill; phalaenoptilus nuttallii; poor-will; phalaenoptilus | The one bird known to hibernate for weeks, tucked among rocks.
z | Lungfish | african lungfish; protopterus; protopterus annectens; south american lungfish; lepidosiren; protopterus aethiopicus | It waits out drought in a mucus cocoon under dried mud.
z | Ladybug | ladybird; lady beetle; ladybird beetle; ladybugs; coccinellidae; asian lady beetle; ladybirds | Clusters spend winter in window frames and mountain rocks.
z | Snail or slug | Snail; land snail; roman snail; garden snail; helix pomatia; snails; helix; cornu aspersum; milk snail; giant african land snail; otala; achatina; slug; helix aspersa | It seals its door with dried slime or chalk and waits.
z | Bumblebee | bumble bee; queen bumblebee; bombus; bumblebee queen; bombus terrestris; bumblebees | Only the young queens survive winter, alone in the soil.
z | Toad | toads; american toad; common toad; spadefoot toad; spadefoot; bufo; western toad; cane toad; fire-bellied toad; bufo bufo; scaphiopus; couch's spadefoot; anaxyrus americanus; oriental fire-bellied toad | Spadefoots dig in backward and may wait most of a year for rain.
z | Salamander or newt | Salamander; newt; tiger salamander; newts; salamanders; ambystoma; siberian salamander; siren; greater siren; spotted salamander; fire salamander; great crested newt; hellbender; salamandrella keyserlingii; ambystoma tigrinum; california tiger salamander; lesser siren; amphiuma | Siberian salamanders have thawed out alive after long freezes.
z | Alligator or crocodile | Alligator; american alligator; crocodile; alligator mississippiensis; crocodiles; crocodilian; chinese alligator; nile crocodile; freshwater crocodile; caiman; australian freshwater crocodile | Alligators poke their snouts through pond ice to keep a breathing hole.
z | Echidna | short-beaked echidna; tachyglossus aculeatus; spiny anteater; tachyglossus; monotreme | An egg-laying mammal that sometimes sleeps right through a wildfire.
z | Jumping mouse | meadow jumping mouse; woodland jumping mouse; zapus hudsonius; zapus; napaeozapus insignis; birch mouse; sicista betulina; western jumping mouse; zapus princeps; sicista; preble's meadow jumping mouse; napaeozapus | It may stay underground for eight months or more.
z | Mouse | deer mouse; peromyscus; house mouse; white-footed mouse; mus musculus; laboratory mouse; mice; peromyscus maniculatus; pocket mouse; perognathus; spiny mouse; acomys; harvest mouse; little pocket mouse; golden spiny mouse; kangaroo mouse; peromyscus leucopus; perognathus longimembris; grasshopper mouse; wood mouse; apodemus | Short of food, a mouse can drop into torpor within hours.
z | Mourning cloak | nymphalis antiopa; mourning cloak butterfly; camberwell beauty | It winters as an adult under bark and flies on the first warm day.
z | Mosquito | culex; mosquitoes; anopheles; culex pipiens; aedes; house mosquito | Females loaf in cellars and culverts until spring.
z | Queen wasp | wasp; yellowjacket; paper wasp; hornet; wasps; vespula; polistes; yellow jacket; wasp queen; polistes exclamans; vespa | The rest of the nest dies, and next year depends on one sleeping female.
z | Stink bug | brown marmorated stink bug; halyomorpha halys; stinkbug; shield bug; western conifer seed bug | It picks your attic as its log.
z | Insects | insect; beetle; beetles; diapause; bugs; bug; bark beetle; colorado potato beetle; ground beetle; lacewing; alfalfa weevil; fungus beetle; bolitotherus; bolitotherus cornutus; cricket; weevil; fly; housefly; flies; bedbug; grasshopper; firefly; praying mantis; termite | Most have a dormant stage called diapause to skip the hard season.
z | Tick | ticks; deer tick; black-legged tick; ixodes; ixodes scapularis; dog tick | It hides in leaf litter and wakes on any warm winter day.
z | Lemur | mouse lemur; gray mouse lemur; microcebus; microcebus murinus; dwarf lemur; greater dwarf lemur; crossley's dwarf lemur; cheirogaleus crossleyi; cheirogaleus major; cheirogaleus; goodman's mouse lemur | Several small lemurs of Madagascar shut down in the dry season.
z | Tenrec | common tenrec; lesser hedgehog tenrec; tenrec ecaudatus; echinops telfairi; tenrecs; greater hedgehog tenrec; setifer setosus; tailless tenrec | One tropical kind can sleep for up to nine months without waking.
z | Pygmy possum | mountain pygmy possum; burramys parvus; eastern pygmy possum; cercartetus nanus; burramys; cercartetus; western pygmy possum; possum; little pygmy possum; cercartetus concinnus | An Australian marsupial that sleeps under alpine snow.
z | Polar bear | ursus maritimus; pregnant polar bear | Only pregnant females settle into a winter den, while the others hunt.
z | Reptiles | reptile; crocodilians | Cold-blooded animals slow right down with the weather.
z | Fish | koi; carp; goldfish; pond fish; crucian carp; common carp; bass; carassius auratus; cyprinus carpio; cunner; largemouth bass; bluegill; mummichog; tautogolabrus adspersus; catfish; tench | Koi rest near the pond bottom and stop eating in cold water.
o | Sugar glider | petaurus breviceps; gliding possum; squirrel glider | Wild ones use short torpor on cold wet nights, and a limp cold pet needs a vet.
o | Dunnart | fat-tailed dunnart; sminthopsis; sminthopsis crassicaudata; stripe-faced dunnart; sminthopsis macroura | Mouse-sized marsupials that warm back up by basking in the sun.
o | Monito del monte | dromiciops gliroides; colocolo opossum; dromiciops; little mountain monkey | A tiny Chilean marsupial, last of a very old line, that hibernates in moss nests.
o | Opossum of Patagonia | patagonian opossum; lestodelphys halli; mouse opossum; gracilinanus; thylamys; gracile opossum; thylamys elegans; elegant fat-tailed mouse opossum; marmosa; fat-tailed mouse opossum; lestodelphys | The southernmost marsupial stores fat in its tail for cold spells.
o | Fruit bat | blossom bat; common blossom bat; syconycteris australis; megabat; tube-nosed bat; nyctimene; megaloglossus; nyctimene albiventer; paranyctimene; nectar bat; glossophaga | Small tropical nectar feeders can chill for part of a day.
o | Other named bats | big brown bat; eptesicus fuscus; tricolored bat; pipistrelle; indiana bat; horseshoe bat; perimyotis subflavus; long-eared bat; northern long-eared bat; rhinolophus; hoary bat; red bat; noctule; myotis sodalis; eastern red bat; greater horseshoe bat; pipistrellus; lasiurus; silver-haired bat; free-tailed bat; greater mouse-eared bat; myotis myotis; pallid bat; lasiurus borealis; common pipistrelle; gray bat; barbastelle; noctule bat; townsend's big-eared bat; nyctalus noctula; daubenton's bat; myotis septentrionalis; pipistrellus pipistrellus; lasiurus cinereus; mexican free-tailed bat; brazilian free-tailed bat | Winter bat counts track the damage done by white-nose fungus.
o | Swift | common swift; white-throated swift; apus apus; swiftlet; apus; alpine swift; tachymarptis melba | Chicks left hungry in bad weather cool down and wait for their parents.
o | Nightjar or frogmouth | Nightjar; whip-poor-will; frogmouth; tawny frogmouth; common nighthawk; nighthawk; owlet-nightjar; caprimulgus; freckled nightjar; eastern whip-poor-will; australian owlet-nightjar; european nightjar; podargus strigoides; lesser nighthawk; aegotheles cristatus; chordeiles minor; whippoorwill | Relatives of the poorwill that take shorter and shallower rests.
o | Chickadee | black-capped chickadee; poecile atricapillus; tit; willow tit; great tit | It shivers less and cools several degrees on winter nights.
o | Pigeon or dove | dove; pigeon; mourning dove; columba livia; inca dove; fruit dove; diamond dove; columbina inca | Hungry birds can let their night temperature slide.
o | Shrew | white-toothed shrew; crocidura; lesser white-toothed shrew; crocidura suaveolens; etruscan shrew; desert shrew; suncus etruscus; crocidura russula; greater white-toothed shrew; notiosorex; pygmy shrew; suncus; crocidura leucodon; notiosorex crawfordi; asian house shrew | Among the smallest mammals, some white-toothed kinds chill daily to save fuel.
o | Golden mole | cape golden mole; amblysomus hottentotus; hottentot golden mole; amblysomus | A blind South African digger with an easily switched thermostat.
o | Pichi armadillo | Armadillo; pichi; zaedyus pichiy; dwarf armadillo; zaedyus | Only the small Patagonian kind is known to sleep through winter.
o | Aardwolf | proteles cristata; proteles; proteles cristatus | Lean winter months without termites push this small hyena into light torpor.
o | Gerbil | jird; fat-tailed gerbil; pygmy gerbil; pachyuromys; gerbillus; fat-tailed jird | Desert rodents use torpor when seeds run short.
o | Slow loris | pygmy slow loris; nycticebus pygmaeus; pygmy loris; nycticebus; xanthonycticebus pygmaeus; loris | An Asian primate found to sleep for days in Vietnam's winter.
o | Swamp or mud turtles | Swamp turtle; western swamp turtle; pseudemydura umbrina; pseudemydura; australian snake-necked turtle; long-necked turtle; yellow mud turtle; kinosternon flavescens; chelodina | An endangered Australian that sits out dry summers underground.
o | Water-holding frog | cyclorana platycephala; cyclorana; ranoidea platycephala; african bullfrog; burrowing frog; pyxicephalus adspersus; pixie frog; pyxicephalus; litoria platycephala; pyxie frog; green-striped burrowing frog; california red-legged frog; cyclorana alboguttata | It wraps itself in shed skin and carries its own water supply.
o | Salamanderfish | lepidogalaxias salamandroides; lepidogalaxias | A little Australian fish that burrows when its pool dries up.
o | Crabs and crayfish | Crayfish; crab; crawfish; blue crab; freshwater crab; land crab; crawdad; callinectes sapidus; christmas island red crab; austrothelphusa; lobster; austrothelphusa transversa; fiddler crab | Blue crabs bury in Chesapeake mud until the water warms.
o | Earthworm | worm; nightcrawler; night crawler; earthworms; lumbricus terrestris; worms | Coiled in a slimy ball below the frost line or the dry layer.
o | Tardigrade | water bear; tardigrades; moss piglet | It dries into a speck called a tun and can wait for years.
o | Ants | Honey ant; ant; carpenter ant; prenolepis imparis; false honey ant; winter ant; fire ant; camponotus; honey ant | Winter ants actually seal the nest in summer.
o | Extinct mammal relatives | lystrosaurus; thrinaxodon; therapsid; thrinaxodon liorhinus | Tusk growth marks hint that some rested long before true mammals.
o | Sea cucumber | japanese sea cucumber; apostichopus japonicus; stichopus japonicus | It sleeps through warm summer water and even shrinks its gut.
z | Wild bees | bee; bees; solitary bee; mason bee; carpenter bee; wild bee; native bee | Wild bees lie dormant all winter, while honey bees stay awake.
z | Raccoon dog | tanuki; nyctereutes procyonoides; common raccoon dog | The only member of the dog family known to hibernate.
o | Numbat | myrmecobius fasciatus; banded anteater | This striped termite eater can spend fifteen winter hours a day in torpor.
o | Tuatara | sphenodon; sphenodon punctatus | New Zealand reptile that hunts in the cold yet still rests through winter.
o | Scorpion | scorpions; bark scorpion | Some kinds sit out the cold under bark or stones without feeding.
o | Spider | spiders; tarantula; tarantulas; wolf spider | Many wait out winter in leaf litter, and tarantulas plug their burrows.
o | Other small marsupial hunters | antechinus; kowari; mulgara; dasyurid; planigale; ningaui; quoll; eastern quoll; western quoll; northern quoll; dasyuroides byrnei; yellow-footed antechinus; dasycercus; kultarr | Relatives of the dunnart that save energy with daily torpor.
o | Feathertail glider | acrobates pygmaeus | The smallest gliding mammal can stay torpid for days on end.
o | Honey possum | tarsipes rostratus | A nectar drinker so small that a cold, hungry night calls for torpor.
z | Butterfly | butterflies; monarch butterfly; monarch; small tortoiseshell; peacock butterfly; brimstone butterfly; brimstone; red admiral; comma butterfly; danaus plexippus; aglais io; aglais urticae | Monarchs cluster in Mexican firs, while others tuck into sheds and tree holes.
z | Moth or caterpillar | moth; caterpillar; woolly bear; woolly bear caterpillar; isabella tiger moth; bogong moth; agrotis infusa; moths; pupa; chrysalis; cocoon | Woolly bears freeze through winter, while bogong moths sleep away the summer.
z | Boxelder bug | box elder bug; firebug | Red and black crowds bask on warm walls before slipping indoors.
z | Cluster fly | pollenia; attic fly | Sluggish flies that stagger out of attic walls on sunny winter days.
z | Amphibians | amphibian | Frogs, toads and salamanders sit out winter in mud, ponds and leaf litter.
o | Swallow or martin | swallow; swallows; house martin; white-backed swallow; martin; woodswallow; delichon urbicum | The old tale of sleeping swallows holds some truth, for a few use torpor.
z | Birds | bird; small songbird; songbird | Dozens of kinds use nightly torpor, though only one is known to hibernate for weeks.
o | Mousebird | speckled mousebird; colius; colius striatus | African birds that dangle in clusters and cool down at night.
o | Sunbird or manakin | sunbird; manakin; malachite sunbird | Tiny tropical birds that turn down their heat on cool nights.
o | Kookaburra | laughing kookaburra; dacelo novaeguineae | Wild ones were tracked cooling by about nine degrees on winter nights.
o | Scops owl | owl; african scops owl; otus senegalensis | A tiny African owl is among the few owls known to use torpor.
o | Elephant shrew | sengi; elephantulus; macroscelides; round-eared sengi | Not a true shrew, this long-nosed African can cool almost to 5 degrees Celsius.
o | Jerboa | dipus sagitta; allactaga; northern three-toed jerboa; jaculus; jaculus orientalis; lesser egyptian jerboa; jaculus jaculus | A hopping desert rodent, some kinds of which hibernate in deep burrows.
o | Kangaroo rat | dipodomys | Lab-kept ones have gone torpid when their seeds were cut back.
o | Bushbaby | galago; galago moholi; african lesser bushbaby; bush baby | An African night primate that uses torpor only when really pressed.
o | Antarctic cod | notothenia coriiceps; antarctic yellowbelly rockcod; black rockcod; antarctic fish | A polar fish that sits nearly still through winter and barely eats.
o | Mudfish and other drought survivors | mudfish; killifish; mangrove rivulus; neochanna; new zealand mudfish; swamp eel; climbing perch; mudminnow | They outlast dry spells in damp mud, logs or leaf litter.
o | Eel | european eel; american eel; anguilla; anguilla rostrata; anguilla anguilla | It buries itself in mud and goes limp when water gets very cold.
o | Parasitic roundworms | roundworm larva; hypobiosis; ostertagia; ostertagia ostertagi; small strongyle; cyathostomin; haemonchus contortus; encysted small strongyles; roundworm; nematode | Ostertagia and small strongyle larvae pause inside the gut wall until spring.
o | Leech | leeches | Some burrow into mud and wait when a pond dries or freezes.
o | Brine shrimp | artemia; sea monkey; sea monkeys | Its dried eggs pause for years, which is how sea monkeys ship.
o | Rotifer | bdelloid rotifer; rotifers | Some have revived after thousands of years in Siberian permafrost.
o | Water flea or copepod | water flea; daphnia; copepod; calanus; copepods | Ocean copepods sink deep and pause, living on stored fat.
z | Rodents | rodent | Ground squirrels, marmots, dormice and hamsters make this the leading group of sleepers.
z | Marsupials | marsupial | Pygmy possums hibernate, and many small hunters use daily torpor.
z | Mammals | mammal | Hibernators turn up in many branches, from egg layers to primates.
q | Fat-tailed dwarf lemur | cheirogaleus medius; western fat-tailed dwarf lemur | A primate that hibernates in the tropics. It sleeps in tree holes for about seven months, living on fat stored in its tail.
x | Penguin | emperor penguin; penguins | It fasts and huddles through the Antarctic winter but stays awake and warm.
x | Gray squirrel | tree squirrel; eastern gray squirrel; fox squirrel; red squirrel; sciurus carolinensis | Tree squirrels stay active all winter and live on buried nuts.
x | Beaver | north american beaver; muskrat; castor canadensis; eurasian beaver; castor fiber | It stays awake in the lodge and swims under the ice to its food pile.
x | Wolf | gray wolf; moose; deer; caribou; reindeer; elk; coyote; red fox; white-tailed deer; fox; arctic fox | It stays active and keeps feeding through the coldest months.
x | Rabbit | snowshoe hare; hare; cottontail; pika; american pika; arctic hare; european rabbit | It feeds all winter and has no dormant season.
x | Virginia opossum | opossum; north american opossum; didelphis virginiana | It suffers frostbitten ears because it cannot sleep the winter away.
x | Honey bee | honeybee; apis mellifera | Honey bees stay awake all winter, shivering in a cluster to keep warm.
x | Mole | eastern mole; european mole; talpa europaea | It digs deeper and keeps hunting worms all winter.
x | Giant panda | panda; panda bear; sun bear; sloth bear; spectacled bear; andean bear | These find food all year, so they do not den up for winter.
`),
];
