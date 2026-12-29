// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set1 = [
  prompt("dog-hypercalcemia", "A cause of high blood calcium in dogs", "Any mechanism counts, including toxins.", `
h | Lymphoma | lymphosarcoma; LSA; T cell lymphoma; B cell lymphoma; multicentric lymphoma; mediastinal lymphoma; malignant lymphoma; lymph node cancer | The most common pathologic cause in dogs, especially T-cell lymphoma, so it leads every list.
h | Cancer | malignancy; neoplasia; neoplasm; tumor; tumors; hypercalcemia of malignancy; humoral hypercalcemia of malignancy; HHM; paraneoplastic; paraneoplastic syndrome; paraneoplastic hypercalcemia; malignant tumor; carcinoma; adenocarcinoma; sarcoma; PTHrP; PTHrP secreting tumor; metastatic cancer; metastasis; metastatic disease | The broad answer most people give first, since tumors can secrete PTH-related protein.
p | Addison's disease | hypoadrenocorticism; addisons; adrenal insufficiency; addisonian crisis; hypocortisolism; low cortisol | The classic exam favorite: about a third of dogs with Addison's have high calcium.
m | Primary hyperparathyroidism | hyperPTH; hyperparathyroidism; PHPT; parathyroid adenoma; parathyroid tumor; parathyroid carcinoma; parathyroid adenocarcinoma; parathyroid hyperplasia; parathyroid disease; parathyroid gland tumor; parathyroid nodule; parathyroid cancer; excess PTH; excess parathyroid hormone; familial hyperparathyroidism | Well known to vets as the parathyroid cause, with Keeshonden genetically predisposed.
m | Anal sac adenocarcinoma | AGASACA; ASAC; ASGC; anal gland adenocarcinoma; anal gland carcinoma; anal gland tumor; anal gland cancer; anal sac carcinoma; anal sac tumor; anal sac cancer; anal sac neoplasia; apocrine gland anal sac adenocarcinoma; apocrine gland adenocarcinoma; apocrine gland carcinoma; apocrine gland tumor; apocrine gland adenocarcinoma of the anal sac; apocrine anal sac adenocarcinoma; adenocarcinoma of the anal sac; carcinoma of the anal sac; anal sac gland carcinoma; perianal tumor | The second tumor after lymphoma, and the reason for a rectal exam in these dogs.
m | Chronic kidney disease | CKD; renal failure; kidney failure; chronic renal failure; chronic kidney failure; renal disease; kidney disease; CRF; renal insufficiency; CKD mineral and bone disorder; chronic renal disease; renal dysplasia; familial nephropathy | Commonly taught, though most dogs with kidney disease keep a normal ionized calcium.
m | Vitamin D toxicosis | vit D; hypervitaminosis D; vitamin D; vitamin D overdose; vitamin D excess; excess vitamin D; vitamin D supplements; vitamin D supplementation; over supplementation of vitamin D; vitamin D3; too much vitamin D; calcitriol; calcitriol overdose; dihydrotachysterol; ergocalciferol | The best-known toxic route, because vitamin D raises both calcium and phosphorus.
m | Osteosarcoma | osteolytic sarcoma; osteogenic sarcoma; OSA; bone cancer; bone tumor; bone tumors; bone neoplasia; primary bone tumor; osteolytic tumor; osteolytic osteosarcoma; lytic bone tumor; osteolytic neoplasia; osteolytic cancer | A reasonable guess for a bone-destroying tumor, although it rarely raises calcium in practice.
m | Granulomatous disease | granulomatosis; granulomatous inflammation; granuloma; granulomas; granulomatous; pyogranulomatous disease; pyogranulomatous inflammation; pyogranuloma; granulomatous infection; granulomatous lymphadenitis; granulomatous dermatitis; pyogranulomatous dermatitis; sterile granuloma; inflammatory disease; inflammation; chronic inflammation | A standard textbook category: activated macrophages make their own active vitamin D.
m | Toxins | toxin; toxicity; poisoning; poison; toxicosis; intoxication; toxin ingestion | The general answer behind vitamin D, rodenticide, grape and plant exposures.
m | Fungal infection | fungal disease; systemic mycosis; systemic fungal infection; systemic fungal disease; mycosis; deep mycosis; fungus; fungal granuloma; fungal osteomyelitis | A well-taught infectious route, familiar where soil fungi are common.
z | Cholecalciferol rodenticide | cholecalciferol; cholecalciferol rat bait; rat poison; rat bait; mouse bait; mouse poison; rodenticide; vitamin D rodenticide; cholecalciferol bait; quintox | One bait type among several, so people often think of bleeding baits instead.
z | Multiple myeloma | myeloma; plasma cell tumor; plasma cell myeloma; plasma cell neoplasia; plasmacytoma | Known for lytic bone lesions, and its high protein can also raise total calcium.
z | Acute kidney injury | AKI; acute renal failure; acute kidney failure; ARF; acute renal injury | Less often named than chronic disease, and it can be the result as well as the cause.
z | Dehydration | hemoconcentration; hypovolemia; volume contraction | Mild and temporary, so it is easy to leave off a serious-sounding list.
z | Normal growth | growth; growing; puppy; puppies; young dog; being a puppy; young age; immature dog; juvenile; growing puppy; being young | Healthy puppies run a little higher, which is easy to forget when hunting disease.
z | Blastomycosis | blasto; blastomyces; blastomyces dermatitidis | The systemic fungus with the clearest published link to high calcium in dogs.
z | Infection | infectious disease; chronic infection; bacterial infection | A fair general answer, but only granuloma-forming or bone infections usually do it.
z | Osteolytic bone disease | osteolysis; osteolytic lesion; osteolytic lesions; osteolytic disease; bone lysis; lytic bone lesion; lytic bone lesions; bone destruction; bone resorption; skeletal lesions; bone disease; skeletal disease; osteolytic | Textbook lists include it, but bone destruction alone is an uncommon cause in dogs.
z | Osteomyelitis | bone infection; bacterial osteomyelitis; septic osteomyelitis; osseous infection | Listed under skeletal causes, but few people connect a bone infection with calcium.
z | Bone metastasis | skeletal metastasis; bone metastases; skeletal metastases; metastatic bone disease; metastatic bone tumor; metastatic bone cancer; tumor metastasis to bone | Familiar from human medicine, yet uncommon as a cause in dogs.
z | Calcium supplementation | calcium supplements; calcium supplement; calcium gluconate; calcium carbonate; excess calcium; excess dietary calcium; IV calcium; intravenous calcium; calcium overdose; calcium chloride; antacids; iatrogenic; calcium infusion; too much calcium; calcium injection | Simple and often iatrogenic, so it hides behind the diseases people list first.
z | Laboratory error | lab error; spurious; spurious result; artifact; sample error; sample contamination; pseudohypercalcemia; detergent contamination; false elevation; sampling error; prolonged tourniquet | Always worth ruling out by repeating the test, but it is not a disease.
z | Lipemia | hyperlipidemia; hyperlipemia; lipemic sample; high triglycerides; high lipids | Fat in the sample can falsely raise the reading, a detail lab staff know best.
z | Leukemia | lymphoid leukemia; lymphocytic leukemia; acute lymphoblastic leukemia; ALL; chronic lymphocytic leukemia; CLL; lymphoblastic leukemia; acute leukemia | Related to lymphoma but less common, with single cases of ALL and CLL reported.
z | Parasitic infection | parasites; parasite; worms; parasitism | Unexpected as a category, yet lungworm and flukes are both documented in dogs.
z | Mammary carcinoma | mammary tumor; mammary cancer; mammary gland carcinoma; mammary gland tumor; mammary adenocarcinoma; mammary adenoma; breast cancer; mammary neoplasia; mammary gland adenocarcinoma | A common tumor in intact females that only occasionally raises calcium.
z | Soft tissue sarcoma | soft tissue tumor; pulmonary sarcoma; lung sarcoma | Sarcomas appear in hypercalcemic case series, but far less often than lymphoma.
z | Melanoma | malignant melanoma; oral melanoma | A familiar dog tumor with an unfamiliar trick: one reported case made PTH-related protein.
z | Squamous cell carcinoma | SCC; epidermoid carcinoma; skin cancer | Better known for doing this in cats, but canine cases are reported.
z | Thyroid carcinoma | thyroid tumor; thyroid cancer; thyroid adenocarcinoma; thyroid neoplasia | Its neighbor the parathyroid gets the attention, but this tumor has been reported too.
o | Transitional cell carcinoma | TCC; urothelial carcinoma; bladder cancer; bladder tumor; UC; bladder carcinoma | Known for bloody urine, so few people link this bladder tumor to calcium.
o | Nasal carcinoma | nasal tumor; nasal adenocarcinoma; nasal cancer | Reported since the 1980s, but nosebleeds are what people remember about it.
o | Lung cancer | lung tumor; pulmonary carcinoma; pulmonary adenocarcinoma; primary lung tumor; lung carcinoma; bronchogenic carcinoma | A classic human association that appears only sporadically in dogs.
o | Pancreatic carcinoma | pancreatic cancer; pancreatic tumor; pancreatic adenocarcinoma; exocrine pancreatic carcinoma; exocrine pancreatic adenocarcinoma | Rests on a single published dog with an exocrine pancreatic tumor.
o | Renal carcinoma | kidney tumor; kidney cancer; renal cell carcinoma; renal tumor; renal angiomyxoma; renal adenocarcinoma | People name kidney failure, not the uncommon kidney tumor that can do the same.
o | Liver or bile duct tumor | hepatocellular carcinoma; liver cancer; liver tumor; cholangiocellular carcinoma; bile duct carcinoma; cholangiocarcinoma; hepatoma; hepatic neoplasia; HCC | Mentioned in a few case series, so it is rarely the first tumor suspected.
o | Adrenal tumor | adrenal carcinoma; adrenocortical carcinoma; adrenal gland tumor; adrenal cancer; adrenal adenocarcinoma | Easily mixed up with Addison's, and listed only in one hypercalcemia case series.
o | Ovarian tumor | ovarian carcinoma; ovarian cancer; ovarian adenocarcinoma | One reported ovarian carcinoma makes this a very deep cut.
o | Testicular tumor | sertoli cell tumor; testicular cancer | Known for feminizing signs, with high calcium only recently reported.
o | Salivary gland tumor | salivary carcinoma; salivary gland carcinoma; mandibular salivary carcinoma; salivary adenocarcinoma | Joined the list recently through a single mandibular gland case.
o | Vaginal or penile tumor | vaginal carcinoma; vaginal leiomyoma; penile carcinoma; penile adenocarcinoma; vaginal tumor; penile tumor; leiomyoma | Isolated case reports only, even though some of these growths are benign.
o | Oral ameloblastoma | ameloblastoma; acanthomatous ameloblastoma; keratinizing ameloblastoma; amyloid producing odontogenic tumor | A usually benign jaw tumor that made PTH-related protein in one dog.
o | Histiocytic sarcoma | malignant histiocytosis; disseminated histiocytic sarcoma | A Bernese favorite, listed among round cell tumors seen with high calcium.
o | Thymoma | thymic carcinoma; thymic tumor; thymic epithelial tumor; mediastinal mass; cranial mediastinal mass; mediastinal tumor | It sits where mediastinal lymphoma does, so lymphoma usually takes the credit.
o | Histoplasmosis | histo; histoplasma; histoplasma capsulatum | High calcium was a poor prognostic sign in one study of affected dogs.
o | Coccidioidomycosis | valley fever; cocci; coccidioides; coccidioides immitis; coccidioides posadasii | A granuloma-forming desert fungus that belongs with the fungal group but is seldom singled out.
o | Aspergillosis | aspergillus; systemic aspergillosis; disseminated aspergillosis; aspergillus terreus | Only the uncommon body-wide form fits, not the familiar nasal one.
o | Pythiosis | pythium; pythium insidiosum; swamp cancer; lagenidium; lagenidiosis; paralagenidium; oomycosis; oomycete infection | A water mold infection of the Gulf states that forms large granulomas.
o | Mycobacterial infection | mycobacterium; mycobacterium avium; mycobacteriosis; tuberculosis; TB; atypical mycobacteria; mycobacterium avium complex | Human tuberculosis is a classic cause, but the dog reports are few.
o | Grape or raisin toxicosis | grape toxicosis; raisin toxicosis; grape; raisin; grapes; raisins; currants | People remember the kidney failure and forget that calcium often climbs with it.
o | Hypertrophic osteodystrophy | HOD; metaphyseal osteopathy | A painful growth disorder of large-breed puppies that hides at the end of the list.
o | Schistosomiasis | heterobilharzia; heterobilharziasis; heterobilharzia americana; schistosome; schistosomes; canine schistosomiasis; blood fluke; flukes | Southern raccoon territory: fluke eggs trigger granulomas in the liver and gut.
o | Angiostrongylosis | angiostrongylus; angiostrongylus vasorum; french heartworm; lungworm | Three British cases put this lungworm on the list.
o | Calcinogenic plants | day blooming jessamine; day-blooming jasmine; cestrum; cestrum diurnum; toxic plants; houseplants; house plants; toxic houseplants; toxic houseplant; solanum malacoxylon; solanum glaucophyllum; calcinogenic plant; trisetum; golden oat grass; plants | A few plants, such as day-blooming jessamine, contain active vitamin D compounds.
o | Thiazide diuretics | thiazides; thiazide; thiazide diuretic; hydrochlorothiazide; HCTZ; chlorothiazide; hydrodiuril | They make the kidneys keep calcium, the opposite of what furosemide does.
o | Disuse osteoporosis | osteoporosis; immobilization; prolonged immobilization; recumbency; prolonged recumbency; bone loss; disuse | Bone breaks down when a limb is not used, but this is mostly a textbook cause.
o | Panniculitis | sterile nodular panniculitis; steatitis; pansteatitis; granulomatous steatitis; injection site reaction; injection site granuloma; injection reaction; injection reactions; vaccine reaction; nodular panniculitis | An inflamed-fat granuloma that most people would never connect with calcium.
o | Hypervitaminosis A | vitamin A toxicosis; vitamin A; excess vitamin A; too much vitamin A; vitamin A overdose | Vitamin D gets named first, but textbook drug lists also include vitamin A.
o | Tertiary hyperparathyroidism | renal secondary hyperparathyroidism; secondary hyperparathyroidism; renal hyperparathyroidism; secondary renal hyperparathyroidism | Long kidney disease can leave the parathyroids working on their own.
o | Hypothermia | severe hypothermia; low body temperature | Appears on textbook lists as a transient cause and in the old mnemonics.
o | Hyperproteinemia | hyperalbuminemia; high protein; high albumin; hyperglobulinemia; increased albumin; high total protein | More protein carries more bound calcium, so total rises while ionized may not.
o | Recent meal | postprandial; eating; nonfasted sample; non fasting; postprandial sample; not fasting; recent feeding | A harmless post-meal bump that a fasted repeat sample clears up.
o | Hyperthyroidism | thyrotoxicosis; levothyroxine overdose; thyroid disease | On small animal lists, though dogs seldom become hyperthyroid.
o | Hypothyroidism | congenital hypothyroidism | A single-author report makes this common disease an uncommon calcium answer.
o | Cushing's disease | hyperadrenocorticism; cushings; calcinosis cutis; resolution of calcinosis cutis; HAC | Calcium can rise as calcinosis cutis dissolves after treatment.
o | Retained fetus | endometritis; uterine infection; pyometra; metritis; retained fetus and endometritis | One dog's calcium normalized after its uterus was dealt with, a memorable case report.
o | Immune-mediated polyarthritis | IMPA; polyarthritis; immune mediated disease; immune mediated arthritis | A 2016 report traced high calcium to excess active vitamin D from this joint disease.
o | Lactulose | lactulose administration | Listed from one case series, with cause and effect not proven.
o | Cannabis toxicosis | marijuana; THC; cannabis; weed; marijuana toxicosis; THC toxicosis | High calcium turned up in a large review of dogs that ate marijuana.
o | Calcium-sensing receptor mutation | CASR mutation; familial hypocalciuric hypercalcemia; FHH; CASR; calcium receptor mutation; genetic | Well known in people, with a single dog reported in 2026.
o | Fish oil supplement | salmon oil; cod liver oil; fish oil; salmon oil supplementation; omega 3 supplement | Some fish oils carry vitamin D, and a salmon oil case was reported.
q | Calcipotriene | calcipotriol; psoriasis cream; dovonex; vitamin D cream; tacalcitol; psoriasis medication; vitamin D analogue; vitamin D analog; psoriasis ointment; taclonex; enstilar; antipsoriasis cream; topical vitamin D | This vitamin D analogue is found in human psoriasis cream. A chewed tube can be an emergency.
x | Eclampsia | milk fever; puerperal tetany; lactation; nursing | Eclampsia is low blood calcium.
x | Hypoparathyroidism | low parathyroid hormone | Too little parathyroid hormone lowers calcium.
x | Idiopathic hypercalcemia | idiopathic; IHC | Idiopathic hypercalcemia is a diagnosis in cats. Dogs nearly always have a findable cause.
x | Furosemide | lasix; loop diuretic; loop diuretics | Loop diuretics increase calcium loss in the urine. Thiazides are the diuretics that raise it.
x | Ethylene glycol | ethylene glycol toxicosis; antifreeze | Antifreeze lowers calcium, because its breakdown product binds calcium into oxalate crystals.
`),
  prompt("zoonosis", "A zoonotic disease", "Spread by contact, food or a vector. The pathogen's name counts.", `
h | Rabies | rabies virus; lyssavirus; hydrophobia | The first one everybody learns, and nearly always fatal once signs begin.
h | Ringworm | dermatophytosis; dermatophyte; dermatophytes; microsporum; microsporum canis; trichophyton; trichophyton mentagrophytes; trichophyton verrucosum; tinea; tinea corporis; nannizzia | Clinic staff catch this skin fungus from kittens often enough to name it right away.
h | Salmonellosis | salmonella; salmonella enterica; salmonella typhimurium; salmonella dublin; salmonella enteritidis; nontyphoidal salmonella | A household name from eggs, poultry and pet reptiles.
h | Toxoplasmosis | toxoplasma; toxo; toxoplasma gondii | Known to every pregnant cat owner, even though undercooked meat is a common source.
h | Influenza | flu; influenza A; zoonotic influenza | The general answer, covering strains that jump from birds and pigs.
p | Plague | bubonic plague; pneumonic plague; septicemic plague; yersinia pestis; black death; black plague | The history-book favorite, still carried by rodent fleas in the western United States.
m | Lyme disease | borreliosis; borrelia burgdorferi; borrelia; lyme borreliosis; lymes disease; borrelia mayonii; borrelia afzelii; borrelia garinii | A famous tick disease, though people sometimes doubt it counts since the pet is not the source.
m | Leptospirosis | lepto; leptospira; weils disease; leptospira interrogans; leptospires | A top concern for vets because infected dog and cattle urine can infect people.
m | Cat scratch disease | cat scratch fever; bartonella; bartonellosis; bartonella henselae | The song title helps, but fewer people recall the fleas behind it.
m | Brucellosis | brucella; undulant fever; malta fever; brucella abortus; brucella canis; brucella melitensis; brucella suis; bangs disease; mediterranean fever | Large animal vets know it well from accidental vaccine exposure and raw milk.
m | Anthrax | bacillus anthracis; woolsorters disease | Famous as a weapon, but naturally a disease of grazing animals.
m | Avian influenza | bird flu; avian flu; H5N1; HPAI; highly pathogenic avian influenza; H7N9; avian influenza virus; fowl plague | Regularly in the news since H5N1 reached poultry and dairy cattle.
m | Swine influenza | swine flu; H1N1; pig flu; variant influenza; H3N2v; swine influenza virus | The 2009 pandemic made it famous, and pig shows still produce cases.
m | Psittacosis | parrot fever; chlamydia psittaci; avian chlamydiosis; ornithosis; chlamydophila psittaci; chlamydiosis; chlamydia; chlamydophila | Bird people name it quickly, while others need a moment.
m | Campylobacteriosis | campylobacter; campylobacter jejuni; campylobacter enteritis; campylobacter coli | A very common food-borne infection that also travels with diarrheic puppies.
m | Cryptosporidiosis | crypto; cryptosporidium; cryptosporidium parvum | Vet students know it from handling scouring calves.
m | Giardiasis | giardia; beaver fever; giardia duodenalis; giardia lamblia; giardia intestinalis | A familiar parasite, although most dog and cat strains rarely infect people.
m | Scabies | sarcoptic mange; mange; sarcoptes; sarcoptes scabiei; canine scabies; mites; mite; mite infestation; acariasis | Dog mange mites make owners itch, but do not settle in for long.
m | Tuberculosis | TB; bovine tuberculosis; mycobacterium bovis; bovine TB; mycobacterium; mycobacterium caprae | Raw milk made the bovine form a major public health problem before pasteurization.
m | West Nile virus | west nile; west nile fever; WNV; west nile encephalitis; west nile disease | Horses and people are both dead-end hosts, with birds as the source.
m | COVID-19 | covid; coronavirus; SARS-CoV-2; covid 19; sars cov 2 | The best-known recent example of a virus with animal origins.
m | Ebola | ebola virus; ebola virus disease; ebola hemorrhagic fever | Widely known for its outbreaks, which are linked to contact with wildlife.
m | Mpox | monkeypox; monkeypox virus; mpox virus | Better known since 2022, though African rodents are the likely reservoir.
m | Toxocariasis | roundworm; roundworms; toxocara; visceral larva migrans; ocular larva migrans; toxocara canis; toxocara cati; larva migrans; VLM; OLM | The public health reason for deworming puppies and kittens early.
m | Hookworm | hookworms; cutaneous larva migrans; ancylostoma; ancylostoma caninum; ancylostoma braziliense; ancylostoma ceylanicum; uncinaria; creeping eruption; hookworm infection; CLM; ground itch | Beach-goers get the itchy tracks, while vets remember the dog behind them.
m | E. coli infection | e coli; ecoli; e coli o157; escherichia coli; e coli O157 H7; EHEC; STEC; shiga toxin e coli; colibacillosis; enterohemorrhagic e coli; hemolytic uremic syndrome | Everyone knows the food-poisoning strain, but not always that cattle carry it.
m | Staph infection | MRSA; methicillin resistant staphylococcus aureus; staph; staphylococcal infection; staphylococcus aureus; staphylococcus; MRSP; livestock associated MRSA; staphylococcus pseudintermedius | Livestock and horses can carry it, but people usually think of hospitals.
m | Tapeworm infection | tapeworm; tapeworms; cestodes; cestodiasis; beef tapeworm; taenia saginata; hymenolepiasis; hymenolepis; dwarf tapeworm; rat tapeworm; mesocestoides; bertiella; raillietina | The general answer, covering several species that people swallow by accident.
m | Bite wound infection | pasteurellosis; pasteurella; pasteurella multocida; cat bite infection; dog bite infection; cat bite abscess | Pasteurella from cat bites is a job hazard, but it is rarely thought of as a disease name.
z | Q fever | coxiella; coxiella burnetii; coxiellosis; query fever | Birthing goats and sheep spread it, which mostly farm vets remember.
z | Tularemia | rabbit fever; francisella; francisella tularensis; deer fly fever | Rabbit hunters and Arkansas vets know it, while others need prompting.
z | Hantavirus | hantavirus pulmonary syndrome; hanta; HPS; hemorrhagic fever with renal syndrome; sin nombre virus; seoul virus; HFRS; hantaan virus; puumala virus; hantavirus infection; andes virus | Mouse droppings are the danger, so it rarely comes to mind for pets.
z | Listeriosis | listeria; listeria monocytogenes; circling disease | Known from cheese recalls and silage, but seldom named as a zoonosis.
z | Rift Valley fever | RVF; rift valley fever virus | An African livestock disease that is mostly met in textbooks elsewhere.
z | Hendra virus | hendra; hendra virus infection; henipavirus; equine morbillivirus | An Australian horse disease from flying foxes that has killed people treating horses.
z | Nipah virus | nipah; NiV; nipah virus infection; nipah virus encephalitis | Pigs and fruit bats link this South and Southeast Asian virus to people.
z | Echinococcosis | hydatid disease; echinococcus; hydatid cyst; hydatidosis; alveolar echinococcosis; echinococcus granulosus; echinococcus multilocularis; alveolar hydatid disease; cystic echinococcosis; fox tapeworm | A tiny dog tapeworm that forms large cysts in people.
z | Cysticercosis | taeniasis; taenia; pork tapeworm; taenia solium; neurocysticercosis | Pork tapeworm larvae in the brain are memorable once learned.
z | Trichinellosis | trichinosis; trichinella; trichinella spiralis | Once the reason to cook pork through, now more often from bear and other game.
z | Orf | contagious ecthyma; sore mouth; soremouth; scabby mouth; contagious pustular dermatitis; orf virus; parapoxvirus | Sheep and goat handlers know the finger sores well.
z | Sporotrichosis | sporothrix; sporothrix schenckii; sporothrix brasiliensis; rose gardeners disease | Known as a rose gardener's disease, but infected cats spread it readily.
z | Leishmaniasis | leishmania; leishmaniosis; leishmania infantum; kala azar; visceral leishmaniasis; cutaneous leishmaniasis | Sand flies move it from dogs to people around the Mediterranean and in Brazil.
z | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii; spotted fever | Dogs can act as an early warning, since they share ticks with their owners.
z | Chagas disease | american trypanosomiasis; trypanosoma cruzi; chagas; kissing bug disease | Kissing bugs carry it, and most people file it under South America.
z | Rat bite fever | streptobacillus moniliformis; streptobacillus; spirillum minus; sodoku; haverhill fever | The name gives it away, yet few think of pet rats.
z | MERS | middle east respiratory syndrome; MERS-CoV; camel flu; MERS coronavirus | Camels carry this coronavirus, which is easily overshadowed by COVID-19.
z | SARS | severe acute respiratory syndrome; SARS-CoV; SARS coronavirus | The 2003 outbreak was traced through civets in live animal markets.
z | Variant CJD | BSE; mad cow disease; mad cow; vCJD; bovine spongiform encephalopathy; variant creutzfeldt jakob disease; new variant CJD; prion disease; prion; prions; bovine prion disease | A prion rather than a germ, so people hesitate to call it an infection.
z | Eastern equine encephalitis | EEE; triple E; eastern equine encephalomyelitis; eastern encephalitis; equine encephalitis; EEEV | A mosquito disease that horse owners vaccinate against.
z | Western equine encephalitis | WEE; western equine encephalomyelitis; western encephalitis; WEEV | The quieter sibling of EEE, now seldom seen in North America.
z | Venezuelan equine encephalitis | VEE; venezuelan equine encephalomyelitis; VEEV | Horses amplify this one, unlike the eastern and western types.
z | Babesiosis | babesia; babesia microti; babesia divergens; babesia duncani; piroplasmosis | Mice and ticks bring it to people, while vets think of dogs and cattle.
z | Anaplasmosis | anaplasma; anaplasma phagocytophilum; human granulocytic anaplasmosis; HGA; human granulocytic ehrlichiosis | It shares its tick with Lyme disease and is usually named second.
z | Ehrlichiosis | ehrlichia; ehrlichia chaffeensis; human monocytic ehrlichiosis; ehrlichia ewingii; HME | Deer and lone star ticks maintain it, though vets know the dog version best.
z | Cryptococcosis | cryptococcus; cryptococcus neoformans; cryptococcus gattii | Linked to pigeon droppings, but usually filed as a fungal disease rather than a zoonosis.
z | Histoplasmosis | histo; histoplasma; histoplasma capsulatum; cave disease | Bat and bird droppings feed this soil fungus, so its zoonotic status is easy to doubt.
z | Blastomycosis | blastomyces; blasto; blastomyces dermatitidis | Dogs and owners usually share a soil source, with rare spread through bites.
z | Coccidioidomycosis | valley fever; cocci; coccidioides; coccidioides immitis; coccidioides posadasii | Listed in zoonosis tables, although nearly all cases come from desert dust.
z | Yersiniosis | yersinia; yersinia enterocolitica; yersinia pseudotuberculosis; pseudotuberculosis | Overshadowed by its cousin, the plague bacterium.
z | Yellow fever | yellow fever virus; jungle yellow fever; sylvatic yellow fever | Monkeys keep the jungle cycle going, which most travelers never learn.
z | Japanese encephalitis | JE; japanese B encephalitis; JEV; japanese encephalitis virus | Pigs and wading birds amplify it across Asia.
z | Zika virus | zika; zika fever; zika virus disease | Discovered in a rhesus monkey, but now known for human outbreaks.
z | Schistosomiasis | bilharzia; schistosoma; schistosoma japonicum; snail fever; blood fluke | Cattle and other animals share the Asian species with people.
z | Hepatitis E | hepatitis E virus; HEV; hep E | Undercooked pork and game are sources that surprise most people.
z | Foot and mouth disease | FMD; hoof and mouth disease; foot-and-mouth disease; foot-and-mouth disease virus; FMDV | Human cases are rare and mild, so many vets would hesitate.
z | African sleeping sickness | african trypanosomiasis; trypanosomiasis; trypanosoma brucei; sleeping sickness; trypanosoma brucei rhodesiense; trypanosoma; rhodesiense sleeping sickness; human african trypanosomiasis | Tsetse flies move the East African form from cattle and game to people.
z | Vibriosis | vibrio; vibrio vulnificus; vibrio parahaemolyticus; cholera; vibrio cholerae | Shellfish and seawater are the source, so it feels more like food poisoning.
z | Clostridioides difficile infection | C diff; clostridium difficile; clostridioides difficile; clostridium perfringens; clostridial disease | Animals and people share some strains, but it is known as a hospital germ.
z | Malaria | simian malaria; plasmodium knowlesi; plasmodium; monkey malaria; knowlesi malaria | Most malaria is human-only, but the knowlesi type comes from macaques.
z | Leprosy | hansens disease; mycobacterium leprae | Armadillos in the southern United States can pass it on.
z | Streptococcal infection | streptococcus; streptococcus suis; strep; streptococcus equi zooepidemicus; strep zoo; streptococcus zooepidemicus; streptococcus iniae; streptococcus canis; strep zooepidemicus | Pig and horse strep species can cause meningitis, but most strep is human.
z | Myiasis | screwworm; new world screwworm; cochliomyia hominivorax; maggots; botfly; bot fly; fly strike; screwworm myiasis; human botfly; dermatobia hominis; flystrike | A flesh-eating maggot that attacks livestock, pets and people alike.
z | Tick-borne encephalitis | TBE; TBEV; tickborne encephalitis; russian spring summer encephalitis; tick borne encephalitis virus | Hikers in Europe get vaccinated for it, while Americans rarely meet it.
z | Kennel cough | bordetella; bordetella bronchiseptica; bordetellosis | Mostly a dog problem, with rare infections in people who have weak immunity.
z | Heartworm | dirofilariasis; dirofilaria; dirofilaria immitis; dirofilaria repens; heartworm disease; filariasis | People are accidental hosts, usually with nothing more than a lung nodule.
z | Fish tapeworm | diphyllobothriasis; diphyllobothrium; diphyllobothrium latum; broad tapeworm; dibothriocephalus | Raw freshwater fish is the source, so few think of it as animal-borne.
z | Strongyloidiasis | strongyloides; strongyloides stercoralis; threadworm | Dog strains can infect people, but human strains get the attention.
o | Glanders | burkholderia mallei; farcy | A horse disease with a wartime past, long gone from North America.
o | Melioidosis | burkholderia pseudomallei; pseudoglanders; whitmores disease | A tropical soil infection that most vets only meet as the cousin of glanders.
o | Capnocytophaga infection | capnocytophaga; capnocytophaga canimorsus | A normal dog-mouth germ that can cause fatal sepsis in people without a spleen.
o | Cowpox | cowpox virus; catpox | It gave us the first vaccine, yet European cats and rodents now spread it most.
o | Herpes B virus | B virus; monkey B virus; herpes B; herpesvirus simiae; cercopithecine herpesvirus 1; macacine herpesvirus 1; monkey herpes; herpes B virus infection | Macaque handlers fear it, but few others have heard of it.
o | Crimean-Congo hemorrhagic fever | CCHF; crimean congo fever; CCHFV; crimean congo | Ticks and livestock spread this deadly virus from Africa to Asia.
o | Baylisascariasis | baylisascaris; raccoon roundworm; baylisascaris procyonis; neural larva migrans | Raccoon latrines hide the eggs, a danger that mostly wildlife vets mention.
o | Newcastle disease | newcastle disease virus; virulent newcastle disease; avian paramyxovirus 1; NDV | A poultry disaster that gives people nothing worse than pink eye.
o | Lassa fever | lassa; lassa virus; lassa hemorrhagic fever | A West African rat carries it, but people remember Ebola first.
o | Marburg virus disease | marburg; marburg virus; marburg hemorrhagic fever; marburg fever | Named after a German city where imported monkeys infected laboratory workers.
o | Pseudocowpox | milkers nodule; milkers nodules; bovine papular stomatitis; paravaccinia; milkers nodes; pseudocowpox virus; BPS | Milkers get finger nodules from this common teat virus.
o | Dipylidiasis | flea tapeworm; dipylidium; dipylidium caninum; dog tapeworm; cucumber seed tapeworm | A child has to swallow an infected flea, which few parents imagine.
o | Fascioliasis | liver fluke; fasciola; fasciola hepatica; liver flukes; fasciola gigantica; fasciolosis; sheep liver fluke | Watercress carries it from sheep pastures to people.
o | Fish-borne liver or intestinal fluke | clonorchiasis; clonorchis; clonorchis sinensis; opisthorchiasis; opisthorchis; chinese liver fluke; metorchis; metorchiasis; heterophyiasis; metagonimiasis; fluke; flukes; trematodes; fasciolopsiasis; echinostomiasis; dicrocoeliasis; dicrocoelium dendriticum; nanophyetiasis; nanophyetus; nanophyetus salmincola | Raw fish spreads this group, well known in Asia but not in most clinics.
o | Lung fluke | paragonimiasis; paragonimus; paragonimus westermani; paragonimus kellicotti | Raw crab and crayfish carry it, so it rarely crosses a vet's mind.
o | Anisakiasis | anisakis; herring worm; sushi worm; pseudoterranova | The sushi parasite, better known to chefs than to vets.
o | Angiostrongyliasis | angiostrongylus; angiostrongylus cantonensis; rat lungworm; rat lungworm disease; eosinophilic meningitis | Rats and slugs carry this worm, known mostly in Hawaii and Southeast Asia.
o | Eyeworm | thelazia; thelaziasis; thelazia callipaeda; oriental eyeworm; onchocerca lupi; thelazia gulosa; onchocerciasis; onchocercosis | Flies drop these tiny worms into the eyes of dogs, cattle and people.
o | Other nematode infection | gnathostomiasis; gnathostoma; gongylonemiasis; gongylonema; capillariasis; capillaria; hepatic capillariasis; trichuriasis; whipworm; trichuris; trichuris vulpis; dioctophymosis; giant kidney worm; trichostrongyliasis; trichostrongylus; ascariasis; ascaris suum; pig roundworm; guinea worm; dracunculiasis; oesophagostomum; brugia; dracunculus | Rare roundworm infections that fill the end of zoonosis tables.
o | Sparganosis | spirometra; sparganum | A migrating tapeworm larva from frogs, snakes or bad water that few can name.
o | Coenurosis | taenia multiceps; taenia serialis; coenuriasis; coenurus; gid; taenia crassiceps | Sheepdog tapeworm larvae that form cysts in the brain, and only rarely in people.
o | Sarcocystosis | sarcocystis; sarcosporidiosis | Undercooked beef and pork can carry it, usually with mild or no signs.
o | Microsporidiosis | encephalitozoon; encephalitozoon cuniculi; e cuniculi; encephalitozoonosis; microsporidia; enterocytozoon bieneusi | Rabbit owners know the organism, but not that it can infect people.
o | Balantidiasis | balantidium coli; balantidium; balantidiosis; neobalantidium | A large pig gut protozoan that appears mainly on parasitology exams.
o | Tongue worm | linguatula; linguatula serrata; linguatulosis; pentastomiasis; armillifer; halzoun; pentastomid | Not a worm at all, but an odd crustacean relative from dogs' noses.
o | Fish tank granuloma | mycobacterium marinum; fish handlers disease; fish tuberculosis; swimming pool granuloma; fish TB | Aquarium keepers get it on their hands, so it is seldom on pet lists.
o | Lymphocytic choriomeningitis | LCMV; LCM; lymphocytic choriomeningitis virus; arenavirus | Pet hamsters and mice can carry it, a real risk in pregnancy.
o | Powassan virus | powassan; powassan encephalitis; deer tick virus; powassan virus disease | A tick virus of North America that is rare but gaining attention.
o | Colorado tick fever | CTF; colorado tick fever virus; mountain tick fever | A western mountain virus from wood ticks and small rodents.
o | Severe fever with thrombocytopenia syndrome | SFTS; SFTSV; SFTS virus | Cats in Japan and Korea have passed this tick virus to their vets.
o | Louping ill | ovine encephalomyelitis; louping ill virus | A British sheep and grouse virus that vets and shepherds rarely catch.
o | Relapsing fever | tick-borne relapsing fever; TBRF; borrelia hermsii; borrelia miyamotoi; hard tick relapsing fever; borrelia turicatae | Cabin rodents and soft ticks keep this Lyme relative going.
o | South American hemorrhagic fever | argentine hemorrhagic fever; bolivian hemorrhagic fever; junin virus; machupo virus; guanarito virus; sabia virus; viral hemorrhagic fever | Field rodents spread these relatives of Lassa fever.
o | Vesicular stomatitis | VSV; vesicular stomatitis virus | It mimics foot and mouth in livestock and flu in the people handling them.
o | Encephalomyocarditis | EMCV; encephalomyocarditis virus; EMC | A rodent and pig heart virus with a doubtful, rarely mentioned human link.
o | Pseudorabies | aujeszkys disease; aujeszky disease; suid herpesvirus 1; pseudorabies virus | Long called harmless to people, until recent encephalitis reports from China.
o | Corynebacterium infection | corynebacterium; corynebacterium ulcerans; corynebacterium pseudotuberculosis; caseous lymphadenitis; CL; cheesy gland | Goat abscess material and raw milk have both infected people.
o | Dermatophilosis | rain rot; rain scald; dermatophilus; dermatophilus congolensis | Horse people treat it often but seldom catch it.
o | Malassezia infection | malassezia; malassezia pachydermatis | A dog skin yeast once carried into a newborn nursery on staff hands.
o | Rhodococcus infection | rhodococcus equi; rhodococcus; rhodococcosis; prescottella equi | A foal pneumonia germ that can hit people with weak immune systems.
o | Tungiasis | tunga penetrans; sand flea; jiggers; chigoe flea; tunga | A burrowing tropical flea shared by pigs, dogs and bare feet.
o | Seal finger | mycoplasma phocacerebrale; mycoplasma; sealpox | A sealer's hand infection that marine mammal staff still learn about.
q | Erysipeloid | erysipelothrix; erysipelothrix rhusiopathiae; erysipelas; swine erysipelas; diamond skin disease | People catch it through cuts while handling fish or pigs. In pigs, the same bacterium causes diamond skin disease.
x | Canine parvovirus | parvo; parvovirus; CPV | Canine parvovirus does not infect people. The human parvovirus is a different virus.
x | Feline leukemia | FeLV; FIV; feline immunodeficiency virus; feline AIDS; feline leukemia virus | Feline retroviruses are not known to infect people.
x | Canine distemper | distemper; canine distemper virus; feline panleukopenia; panleukopenia; feline distemper; feline infectious peritonitis; FIP | This virus is not known to cause disease in people.
x | African swine fever | ASF; classical swine fever; hog cholera; PRRS | This pig virus does not infect people.
x | Smallpox | measles; hand foot and mouth disease; chickenpox; mumps; polio; HFMD | This spreads between people, with no animal reservoir today.
x | Pinworms | pinworm; enterobius; enterobiasis; head lice; lice | People catch these from other people, not from pets.
x | HIV | AIDS; HIV AIDS | HIV began with a jump from primates but now spreads only between people.
z | Other animal mites | cheyletiella; cheyletiellosis; walking dandruff; notoedres; notoedric mange; feline scabies; dermanyssus; red mite; chicken mite; tropical rat mite | Rabbit, cat and poultry mites also bite people, but scabies takes the credit.
z | Rickettsial infection | rickettsia; rickettsiosis; spotted fever rickettsiosis; tick typhus; rickettsia felis; flea-borne spotted fever; rickettsialpox; boutonneuse fever; mediterranean spotted fever; african tick bite fever; rickettsia conorii; rickettsia parkeri; rickettsia africae | The family name for a long list of tick, flea and mite fevers.
z | Helicobacter infection | helicobacter; helicobacter suis; helicobacter heilmannii | Most people think of the human ulcer germ, not the pig and pet species.
o | Typhus | murine typhus; endemic typhus; flea-borne typhus; rickettsia typhi; scrub typhus; orientia tsutsugamushi; sylvatic typhus; flea typhus; rickettsia prowazekii | Rats, opossums and their fleas carry the murine form in Texas and California.
o | St. Louis encephalitis | saint louis encephalitis; st louis encephalitis virus; SLEV | A bird and mosquito virus mostly forgotten since West Nile arrived.
o | Other mosquito-borne virus | murray valley encephalitis; usutu virus; usutu; la crosse encephalitis; la crosse virus; california encephalitis; ross river virus; ross river fever; sindbis virus; barmah forest virus; chikungunya; arbovirus; wesselsbron virus; wesselsbron | Regional viruses that cycle in birds or mammals and rarely get named individually.
o | Kyasanur Forest disease | KFD; monkey fever; kyasanur forest virus | Dying monkeys give the warning in southern India.
o | Omsk or Alkhurma hemorrhagic fever | omsk hemorrhagic fever; alkhurma virus; alkhurma hemorrhagic fever | Two tick viruses linked to Siberian muskrats and Arabian livestock.
o | Heartland virus | heartland virus disease; bourbon virus; bourbon virus disease | Two recently found viruses linked to lone star ticks in the central United States.
o | Other animal poxvirus | vaccinia; vaccinia virus; buffalopox; camelpox; tanapox; yaba virus; orthopoxvirus; vaccinia virus infection | Vaccinia spilled into dairy herds and back to milkers, a story few know.
o | Nontuberculous mycobacteria | mycobacteriosis; atypical mycobacteria; mycobacterium avium; mycobacterium avium complex; MAC; NTM; atypical mycobacteriosis | Mostly picked up from soil and water, so its zoonotic link is easy to miss.
o | Enzootic abortion of ewes | chlamydia abortus; ovine chlamydiosis; enzootic abortion; chlamydia felis; ovine enzootic abortion; EAE | Pregnant women are kept away from lambing pens largely because of this one.
o | Arcobacter infection | arcobacter; aliarcobacter; arcobacter butzleri | A Campylobacter relative found in poultry that rarely makes anyone's list.
x | Classic CJD | creutzfeldt jakob disease; CJD | Classic CJD does not come from animals. Only the variant form is linked to cattle.
`),
  prompt("ruminant", "A ruminant", "Common species names. True ruminants only.", `
h | Cow | cattle; cows; bovine; bovid; ox; oxen; bull; steer; heifer; calf; bos taurus; dairy cow; beef cow; beef cattle; dairy cattle; bali cattle | The animal everyone pictures chewing cud, so it comes out first.
h | Sheep | ovine; ewe; ram; lamb; ovis aries; wether; domestic sheep | The second farm ruminant on nearly every list.
h | Goat | caprine; goats; doe; buck; kid; nanny goat; billy goat; capra hircus; pygmy goat; nigerian dwarf goat; domestic goat | A farm staple that shares most of its textbooks with sheep.
h | Deer | cervid; stag; hind; fawn; cervidae; hart | The first wild ruminant most people think of.
p | Giraffe | giraffes; giraffa; giraffa camelopardalis; reticulated giraffe; masai giraffe | The clever pick everyone lands on, with four stomach chambers and a very long trip for cud.
m | White-tailed deer | whitetail; whitetail deer; white tail deer; odocoileus virginianus; key deer | The everyday North American deer, so locals name it readily.
m | Elk | wapiti; cervus canadensis; american elk | Well known to hunters, and famous for bugling in fall.
m | Moose | alces alces; eurasian elk; european elk; alces | The largest deer, though people often forget it is a deer at all.
m | Bison | american bison; bison bison; american buffalo; wood bison; plains bison | A close cattle relative that North Americans remember quickly.
m | Buffalo | buffaloes | A loose name covering the American bison and the true buffaloes.
m | Water buffalo | asian water buffalo; asian buffalo; bubalus bubalis; carabao; wild water buffalo; murrah buffalo; river buffalo; swamp buffalo | The source of mozzarella milk and a farm animal across Asia.
m | Cape buffalo | african buffalo; syncerus caffer; forest buffalo; african cape buffalo | One of the safari Big Five, so wildlife fans know it.
m | Antelope | antelopes | A catch-all for dozens of African and Asian species.
m | Reindeer | caribou; rangifer tarandus; rangifer | The only deer in which females regularly grow antlers, and a holiday favorite.
m | Gazelle | thomsons gazelle; gazelles; grants gazelle; dama gazelle; dorcas gazelle; goitered gazelle; goitred gazelle; mountain gazelle; spekes gazelle; soemmerrings gazelle; cuviers gazelle; rhim gazelle; arabian gazelle; chinkara; red-fronted gazelle; mongolian gazelle; tibetan gazelle; goa; przewalskis gazelle; indian gazelle; mongalla gazelle; persian gazelle; slender-horned gazelle; addra gazelle; sand gazelle; heuglins gazelle | A familiar safari group, usually pictured fleeing a cheetah.
z | Yak | domestic yak; wild yak; bos grunniens; bos mutus | A shaggy Himalayan cattle relative that comes up after the farm species run out.
z | Pronghorn | pronghorn antelope; antilocapra americana; american antelope | Often called an antelope, yet it is the last of its own family.
z | Wildebeest | gnu; blue wildebeest; black wildebeest; connochaetes; white-tailed gnu; brindled gnu; white-bearded wildebeest | Famous for the great migration, but filed in most minds as simply prey.
z | Impala | aepyceros melampus; black-faced impala | A leaping African antelope that many people think of as a car.
z | Ibex | alpine ibex; nubian ibex; siberian ibex; iberian ibex; spanish ibex; capra ibex; walia ibex; asiatic ibex; pyrenean ibex | A cliff-climbing wild goat known from nature films.
z | Wild goat | bezoar goat; bezoar ibex; capra aegagrus; cretan wild goat | The ancestor of domestic goats, and easy to overlook for that reason.
z | Kudu | greater kudu; lesser kudu; tragelaphus strepsiceros | Spiral horns make it memorable, mainly to safari and hunting fans.
z | Eland | common eland; giant eland; lord derby eland; taurotragus oryx; derby eland | The biggest antelope, sometimes farmed for its milk and meat.
z | Oryx | gemsbok; arabian oryx; scimitar oryx; scimitar-horned oryx; beisa oryx; east african oryx; fringe-eared oryx; oryx gazella | Straight-horned desert dweller, with the Arabian species saved by zoos.
z | Bighorn sheep | bighorn; ovis canadensis; rocky mountain bighorn; desert bighorn; rocky mountain bighorn sheep; desert bighorn sheep | Known in the American West for its head-butting rams.
z | Dall sheep | thinhorn sheep; stone sheep; ovis dalli; dalls sheep | The white mountain sheep of Alaska, familiar mainly to northerners.
z | Mountain goat | rocky mountain goat; oreamnos americanus | Not a true goat, but it ruminates like one.
z | Springbok | springbuck; antidorcas marsupialis | South Africa's rugby emblem, better known to sports fans.
z | Zebu | brahman; bos indicus; brahma; brahman cattle; humped cattle; indicine cattle; bos taurus indicus | The humped cattle of hot climates, often overlooked as a separate answer.
z | Musk ox | muskox; muskoxen; ovibos moschatus | An Arctic survivor that is closer to goats than to cattle.
z | Nyala | lowland nyala; mountain nyala; tragelaphus angasii | A striped southern African antelope that safari regulars know.
z | Bongo | mountain bongo; tragelaphus eurycerus | A striped forest antelope that people meet in zoos rather than the wild.
z | Bushbuck | harnessed bushbuck; cape bushbuck; imbabala; tragelaphus scriptus; kewel | Common across Africa but shy, so few visitors remember it.
z | Chamois | rupicapra rupicapra; pyrenean chamois; alpine chamois; rupicapra | Many people know the polishing cloth but not the mountain animal.
z | Mouflon | ovis gmelini; european mouflon; wild sheep; ovis musimon | The wild ancestor of domestic sheep.
z | Waterbuck | defassa waterbuck; kobus ellipsiprymnus; common waterbuck | A marsh-loving antelope with a white ring on its rump.
z | Mule deer | black-tailed deer; blacktail deer; odocoileus hemionus; blacktail; columbian black-tailed deer | A western American deer named for its big ears.
z | Red deer | cervus elaphus; scottish red deer; barbary stag; central asian red deer; hangul | Europe's elk-like deer, farmed widely in New Zealand.
z | Roe deer | capreolus capreolus; siberian roe deer; roebuck; roe | A small European deer that American players seldom mention.
z | Fallow deer | dama dama; european fallow deer; persian fallow deer | The spotted park deer of European estates.
z | Sika deer | cervus nippon; sika; japanese deer; nara deer; spotted deer of japan | The bowing deer of Nara, Japan.
z | Axis deer | chital; axis axis; spotted deer; indian spotted deer | An Indian spotted deer now roaming Texas and Hawaii.
z | Muntjac | barking deer; reeves muntjac; muntjak; indian muntjac; giant muntjac; muntiacus; red muntjac; leaf muntjac; leaf deer | A small Asian deer with tusks that has invaded British woodland.
z | Sambar | sambar deer; rusa unicolor; sambur | A large Asian deer and favorite tiger prey.
z | Rusa deer | javan rusa; timor deer; rusa timorensis; rusa; philippine deer; visayan spotted deer; philippine spotted deer; philippine sambar | An Indonesian deer farmed in Australia and Mauritius.
z | Dik-dik | kirks dik-dik; gunthers dik-dik; salts dik-dik; dikdik; madoqua | A rabbit-sized antelope that is hard to forget after one safari.
z | Hartebeest | red hartebeest; cokes hartebeest; kongoni; alcelaphus buselaphus; lelwel hartebeest; lichtensteins hartebeest | A long-faced grazer known mostly from documentaries.
z | Duiker | blue duiker; common duiker; bush duiker; yellow-backed duiker; grey duiker; gray duiker; bay duiker; zebra duiker; jentinks duiker; red duiker; forest duiker; maxwells duiker; black duiker; red-flanked duiker; duikers; cephalophus | Small forest antelopes whose name means diver in Afrikaans.
z | Gaur | indian bison; bos gaurus; seladang | The largest wild cattle species, though few outside Asia can name it.
z | Sable antelope | sable; giant sable; giant sable antelope; hippotragus niger | A striking black antelope with swept-back horns.
z | Roan antelope | roan; hippotragus equinus | The sable's paler relative, usually named right after it.
z | Reedbuck | bohor reedbuck; southern reedbuck; mountain reedbuck; redunca | A whistling grassland antelope that rarely makes highlight reels.
o | Okapi | okapia johnstoni; forest giraffe | The giraffe's only close relative, unknown to Western science until 1901.
o | Saola | asian unicorn; pseudoryx nghetinhensis; vu quang ox | Described only in 1992 and so rare it is called the Asian unicorn.
o | Blackbuck | indian antelope; antilope cervicapra | An Indian antelope with corkscrew horns, now common on Texas ranches.
o | Addax | white antelope; addax nasomaculatus; screwhorn antelope | A nearly extinct Saharan antelope that zoo staff know best.
o | Banteng | bos javanicus; tembadau | A wild cattle species with white stockings from Southeast Asia.
o | Gayal | mithun; bos frontalis; mithan; drung ox | A semi-wild cattle species kept in the hills of India and Bangladesh.
o | Anoa | lowland anoa; mountain anoa; bubalus depressicornis; dwarf buffalo; midget buffalo | A goat-sized buffalo found only on Sulawesi and nearby islands.
o | Tamaraw | mindoro dwarf buffalo; bubalus mindorensis | A small buffalo from a single Philippine island.
o | Markhor | capra falconeri; screw horn goat | Pakistan's national animal, a goat with corkscrew horns.
o | Tur | west caucasian tur; east caucasian tur; caucasian tur | A wild goat found only in the Caucasus Mountains.
o | Tahr | himalayan tahr; nilgiri tahr; arabian tahr; hemitragus jemlahicus; thar | A shaggy mountain goat relative that became a pest in New Zealand.
o | Takin | golden takin; budorcas taxicolor; mishmi takin; sichuan takin; bhutan takin | Bhutan's national animal looks like a cross between a goat and a moose.
o | Serow | japanese serow; sumatran serow; mainland serow; himalayan serow; red serow; taiwan serow; formosan serow; capricornis | A goat-like forest animal that is a national treasure in Japan.
o | Goral | himalayan goral; chinese goral; long-tailed goral; red goral; naemorhedus | A small Asian mountain grazer that even zoo visitors walk past.
o | Bharal | blue sheep; himalayan blue sheep; pseudois nayaur; naur | The snow leopard's main meal, and not quite a sheep.
o | Argali | marco polo sheep; ovis ammon; altai argali | The largest wild sheep, with horns that can curl past a full circle.
o | Urial | arkar; ovis vignei; shapo | A bearded wild sheep from central and south Asia.
o | Snow sheep | siberian bighorn; siberian bighorn sheep; ovis nivicola | A Siberian cousin of the bighorn that few people know.
o | Nilgai | blue bull; boselaphus tragocamelus; nilgau; bluebuck of india | India's largest antelope, now wild in south Texas.
o | Four-horned antelope | chousingha; tetracerus quadricornis | The only living wild mammal that normally grows four horns.
o | Tibetan antelope | chiru; pantholops hodgsonii | Poached for shahtoosh wool, which made it known to conservationists.
o | Saiga | saiga antelope; saiga tatarica | A bulbous nose and sudden mass die-offs keep it in vet news.
o | Gerenuk | waller's gazelle; giraffe gazelle; litocranius walleri | A long-necked antelope that feeds standing on its hind legs.
o | Dibatag | clarkes gazelle; ammodorcas clarkei | A Horn of Africa antelope that is easily confused with the gerenuk.
o | Beira | dorcatragus megalotis; beira antelope | A little-known rock-dwelling antelope from Somalia and Djibouti.
o | Klipspringer | oreotragus oreotragus; oreotragus | It walks on the tips of its hooves on bare rock.
o | Pudu | southern pudu; northern pudu; pudu puda | The world's smallest deer, a zoo favorite.
o | Brocket deer | brocket; red brocket; gray brocket; grey brocket; mazama; pygmy brocket; dwarf brocket; brown brocket | Small Latin American forest deer with simple spikes for antlers.
o | Marsh deer | blastocerus dichotomus; swamp deer of south america | South America's largest deer, at home in the Pantanal.
o | Pampas deer | ozotoceros bezoarticus | A grassland deer whose range shrank as farming spread.
o | Huemul | south andean deer; taruca; north andean deer; hippocamelus bisulcus; hippocamelus; guemal | It stands on Chile's coat of arms, but few people outside know it.
o | Barasingha | swamp deer; rucervus duvaucelii | An Indian swamp deer whose name refers to twelve antler points.
o | Eld's deer | thamin; brow-antlered deer; sangai; panolia eldii; dancing deer | Its bow-shaped antlers are well known only where it lives.
o | Hog deer | indian hog deer; axis porcinus; bawean deer; calamian deer; axis kuhlii | A low-slung Asian deer that runs through brush like a pig.
o | Tufted deer | elaphodus cephalophus | A fanged Chinese deer that nearly hides its antlers under a tuft.
o | White-lipped deer | thorolds deer; cervus albirostris; przewalskia albirostris | A high-altitude deer of the Tibetan Plateau.
o | Musk deer | siberian musk deer; moschus; alpine musk deer; forest musk deer; moschus moschiferus | It has fangs and no antlers, and belongs to its own family.
o | Bontebok | blesbok; damaliscus pygargus; blesbuck | Saved from extinction on South African farms.
o | Topi | tsessebe; korrigum; tiang; damaliscus lunatus; sassaby | Known for standing guard on termite mounds.
o | Hirola | hunters hartebeest; beatragus hunteri; hunters antelope | One of Africa's rarest antelopes, with only a few hundred left.
o | Sitatunga | marshbuck; tragelaphus spekii | Long splayed hooves let it walk on swamp plants.
o | Lechwe | red lechwe; nile lechwe; kafue lechwe; black lechwe; kobus leche | A floodplain antelope that runs through shallow water.
o | Kob | ugandan kob; kobus kob; white-eared kob | It stands on Uganda's coat of arms.
o | Puku | kobus vardonii | A golden Zambian antelope that even safari fans mix up with impala.
o | Aoudad | barbary sheep; ammotragus lervia; arrui | A North African species that thrives in west Texas.
o | European bison | wisent; bison bonasus; zubr | It was extinct in the wild and came back from a handful of zoo animals.
o | Pere David's deer | elaphurus davidianus; milu; pere davids | It survived only in captivity until it was returned to China.
o | Water deer | chinese water deer; hydropotes inermis; korean water deer; vampire deer | Tusks instead of antlers, which makes it unforgettable once seen.
o | Steenbok | steinbok; raphicerus campestris | A tiny African antelope that hides instead of running.
o | Grysbok | cape grysbok; sharpes grysbok; raphicerus melanotis | A shy steenbok cousin that few people ever see.
o | Oribi | ourebia ourebi | A small grassland antelope, known mostly to guides.
o | Suni | nesotragus moschatus; livingstones suni | One of the smallest antelopes, hidden in coastal thickets.
o | Royal antelope | neotragus pygmaeus; batess pygmy antelope; pygmy antelope; dwarf antelope; bates pygmy antelope | The smallest antelope of all, no taller than a rabbit.
o | Rhebok | grey rhebok; gray rhebok; pelea capreolus; reebok; vaal rhebok; vaal ribbok | The animal behind the shoe brand, which few people realize.
o | Kouprey | bos sauveli; forest ox | Cambodia's national animal, not confirmed alive for decades.
o | Aurochs | auroch; bos primigenius; urus | The extinct wild ancestor of cattle, last seen in Poland in 1627.
o | Beefalo | cattalo; zubron; yakalo; dzo; yak hybrid; geep; cow bison hybrid | A bison and cattle cross that shows the two are close relatives.
q | Chevrotain | mouse deer; water chevrotain; mousedeer; mouse-deer; tragulus; tragulidae; java mouse-deer; lesser mouse deer; greater mouse deer; indian chevrotain; tragulid; moschiola; hyemoschus aquaticus | This tiny ruminant has a poorly developed omasum, so its stomach has three clear chambers instead of four.
x | Camel | llama; alpaca; vicuna; guanaco; camelid; dromedary; bactrian camel; camels; llamas; alpacas; lama; dromedary camel | Camelids chew cud but are pseudoruminants, with a three-compartment stomach.
x | Horse | donkey; zebra; mule; pony; equine; equid; rhino; rhinoceros; tapir; elephant | This animal ferments its feed in the hindgut and does not chew cud.
x | Pig | hog; hippo; hippopotamus; peccary; swine; boar; warthog; wild boar; javelina; babirusa; porcine | Even-toed, but not a ruminant.
x | Rabbit | hare; koala; guinea pig; hyrax; capybara | It ferments food in the hindgut, so it is not a ruminant.
x | Kangaroo | wallaby; colobus monkey; sloth; hoatzin | It ferments food in the foregut, but it is not a true ruminant.
`),
  prompt("dog-tick-borne", "A tick-borne disease of dogs", "The pathogen's name counts.", `
h | Lyme disease | borreliosis; borrelia; borrelia burgdorferi; lyme borreliosis; lymes disease; lyme nephritis; canine borreliosis | The disease most owners and vets think of the moment they see a deer tick.
p | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii; spotted fever; spotted fever rickettsiosis | The famous name that makes everyone think of the Rockies, although most cases are elsewhere.
m | Ehrlichiosis | ehrlichia; canine monocytic ehrlichiosis; CME; ehrlichia canis; ehrlichia ewingii; ehrlichia chaffeensis; e canis; e ewingii; tropical canine pancytopenia; canine granulocytic ehrlichiosis; granulocytic ehrlichiosis; monocytic ehrlichiosis; canine ehrlichiosis; panola mountain ehrlichia; ehrlichia muris; canine hemorrhagic fever; tracker dog disease | On the standard in-clinic tick panel, so practicing vets name it early.
m | Anaplasmosis | anaplasma; anaplasma phagocytophilum; a phagocytophilum; granulocytic anaplasmosis; canine granulocytic anaplasmosis; canine anaplasmosis | Shares its tick and its test kit with Lyme disease, so the two travel together in memory.
m | Babesiosis | babesia; babesia canis; babesia gibsoni; babesia vogeli; babesia rossi; babesia conradae; babesia vulpes; babesia microti; theileria annae; piroplasmosis; piroplasma; canine babesiosis; canine piroplasmosis; biliary fever; babesia coco | Known for hemolytic anemia, especially in greyhounds and pit bull types.
z | Tick fever | tick-borne fever | A loose name used for several of these, including spotted fever and ehrlichiosis.
z | Rickettsial disease | rickettsiosis; rickettsia; rickettsial infection; rickettsioses; rickettsia parkeri; rickettsia massiliae | The group name that covers spotted fever and its relatives.
z | Tick paralysis | tick toxicosis; tick bite paralysis; ixodes holocyclus; paralysis tick; tick envenomation | A toxin rather than a germ, so people forget it counts, except in Australia.
z | Hepatozoonosis | hepatozoon; hepatozoon canis; hepatozoon americanum; american canine hepatozoonosis; old world hepatozoonosis; ACH | Dogs get it by swallowing the tick, which is the fact that makes it memorable.
z | Tularemia | francisella; francisella tularensis; rabbit fever | Ticks can carry it, but most people think of rabbits, and dogs resist it well.
z | Bartonellosis | bartonella; bartonella vinsonii; bartonella henselae; bartonella vinsonii berkhoffii; bartonella rochalimae | Usually filed under fleas and cats, with ticks as a suspected route in dogs.
z | Q fever | coxiella; coxiella burnetii; coxiellosis; query fever | Ticks can carry it, but birthing livestock get nearly all the attention.
o | Cyclic thrombocytopenia | infectious cyclic thrombocytopenia; anaplasma platys; canine infectious cyclic thrombocytopenia; infectious canine cyclic thrombocytopenia; CICT; ICCT; a platys; canine cyclic thrombocytopenia; ehrlichia platys | Anaplasma platys makes platelets fall in waves, but few remember its disease name.
o | Tick-borne encephalitis | TBE; TBEV; tick-borne encephalitis virus; tickborne encephalitis; tick-borne meningoencephalitis | A European and Asian virus that people think of as a hiker's problem.
o | Mediterranean spotted fever | rickettsia conorii; boutonneuse fever; canine mediterranean spotted fever | Dogs with fever from this brown dog tick infection are described mainly in Italy.
o | Relapsing fever | tick-borne relapsing fever; TBRF; borrelia turicatae; borrelia hermsii; borrelia persica; borrelia miyamotoi; relapsing fever borreliosis; borrelia hispanica | A Lyme relative carried by soft ticks, best known to vets in Texas and Florida.
o | Hemotropic mycoplasmosis | mycoplasma haemocanis; hemoplasmosis; hemotropic mycoplasma; hemoplasma; haemobartonellosis; haemobartonella canis; mycoplasma; candidatus mycoplasma haematoparvum; hemotrophic mycoplasma; hemobartonellosis; haemobartonella; hemoplasmas | Usually silent unless the spleen is gone, so it rarely gets onto a list.
o | Louping ill | louping ill virus; ovine encephalomyelitis | A British sheep disease that occasionally reaches working dogs on infected moors.
o | Severe fever with thrombocytopenia syndrome | SFTS; SFTS virus; SFTSV | An East Asian virus better known for cats, though dogs are infected as well.
o | Filarial worm infection | cercopithifilaria; cercopithifilaria bainae; cercopithifilariosis; acanthocheilonema dracunculoides | Skin-dwelling worms spread by brown dog ticks, known mostly to parasitologists.
q | Rangeliosis | rangelia; rangelia vitalii; nambiuvu; bleeding plague | Found in South America. The name nambiuvu means "bleeding ears", after its best-known sign.
x | Cytauxzoonosis | cytauxzoon; cytauxzoon felis; bobcat fever | Tick-borne, but a disease of cats.
x | Heartworm | heartworm disease; dirofilaria; dirofilariasis; dirofilaria immitis | Mosquitoes spread heartworm.
x | Leishmaniasis | leishmania; leishmaniosis; leishmania infantum | Sand flies are the proven vector, not ticks.
x | Plague | yersinia pestis; tapeworm; dipylidium; flea tapeworm; murine typhus | Fleas spread this, not ticks.
x | Salmon poisoning | salmon poisoning disease; neorickettsia helminthoeca; neorickettsia | Dogs get this from flukes in raw salmon, not from ticks.
x | Chagas disease | trypanosoma cruzi; american trypanosomiasis | Kissing bugs spread this, not ticks.
x | West Nile virus | west nile; west nile fever; eastern equine encephalitis; EEE | Mosquitoes spread this, not ticks.
`),
  prompt("horse-forelimb-bone", "A bone in a horse's forelimb", "From the shoulder down. Numbered names count.", `
h | Cannon bone | third metacarpal; third metacarpal bone; metacarpal; metacarpals; metacarpus; metacarpal bone; metacarpal bones; MC3; MCIII; MC III; metacarpal 3; metacarpal III; large metacarpal; large metacarpal bone; shin bone; shin | The long lower-leg bone that every rider can point to.
h | Radius | radial bone; forearm; forearm bone | The big forearm bone, and a first pick for anyone who learned any anatomy.
p | Navicular bone | distal sesamoid; distal sesamoid bone; navicular; podotrochlear bone | Famous for navicular disease, so everyone reaches for it.
m | Humerus | humeral bone; arm bone; upper arm bone | Shared with every mammal, but hidden under muscle, so riders skip it.
m | Scapula | shoulder blade; scapular bone | Easy anatomy, though some players wonder whether the shoulder counts as the limb.
m | Ulna | olecranon; olecranon process; point of the elbow | Reduced and fused to the radius in horses, leaving mainly the point of the elbow.
m | Coffin bone | distal phalanx; third phalanx; P3; PIII; pedal bone; os pedis; phalanx III; phalanx 3; distal phalangeal bone | Laminitis makes this hoof bone familiar to every horse owner.
m | Long pastern bone | long pastern; proximal phalanx; first phalanx; P1; PI; phalanx I; phalanx 1; os compedale | A common fracture site in racehorses, known by three different names.
m | Short pastern bone | short pastern; middle phalanx; second phalanx; P2; PII; phalanx II; phalanx 2; os coronale; coronary bone | The small bone between the pasterns, often named only after its longer neighbor.
m | Carpal bone | carpal bones; carpal; carpals; knee bone; carpus bone; cuboidal bone; cuboidal bones | The general name for the small knee bones, each of which is worth naming.
m | Splint bone | splint bones; second metacarpal; fourth metacarpal; MC2; MC4; MCII; MCIV; MC II; MC IV; small metacarpal; small metacarpal bone; metacarpal 2; metacarpal 4; metacarpal II; metacarpal IV; second metacarpal bone; fourth metacarpal bone; medial splint bone; lateral splint bone; splint; splints | Riders know a horse can pop a splint, but not everyone thinks of it as a bone.
m | Sesamoid bone | sesamoid; sesamoids; sesamoid bones; proximal sesamoid; proximal sesamoid bone; proximal sesamoid bones; proximal sesamoids; medial sesamoid; lateral sesamoid; medial proximal sesamoid; lateral proximal sesamoid; fetlock sesamoid | The paired bones behind the fetlock, notorious in racetrack breakdowns.
m | Phalanx | phalanges; digit bone; phalangeal bone; digital bone; pastern bone; pastern bones | A fair general name for the pastern and coffin bones.
z | Accessory carpal bone | accessory carpal; pisiform; pisiform bone; accessory carpal bones; os carpi accessorium | The knob at the back of the knee, easy to feel but rarely named.
z | Radial carpal bone | radial carpal; scaphoid; scaphoid bone; os carpi radiale; intermedioradial carpal bone | A frequent chip fracture site, so racetrack vets name it first in the knee.
z | Third carpal bone | third carpal; C3; capitate; capitate bone; carpal 3; carpal III; os carpale III | Slab fractures in racehorses make it the best-known lower knee bone.
z | Intermediate carpal bone | intermediate carpal; lunate; lunate bone; os carpi intermedium; semilunar bone | It sits in the middle of the upper knee row and is remembered third.
z | Ulnar carpal bone | ulnar carpal; triquetrum; cuneiform bone; os carpi ulnare; triquetral; triquetral bone | The quiet outer knee bone that seldom makes the lameness reports.
o | Second carpal bone | second carpal; C2; trapezoid; trapezoid bone; carpal 2; carpal II; os carpale II | A small inner knee bone that people reach only by counting.
o | Fourth carpal bone | fourth carpal; C4; hamate; hamate bone; unciform bone; carpal 4; carpal IV; os carpale IV | The last regular bone in the lower knee row, and the last one remembered.
q | First carpal bone | first carpal; C1; trapezium; trapezium bone; carpal 1; carpal I; os carpale I | Only some horses have this pea-sized bone. On radiographs it can be mistaken for a chip fracture.
x | Clavicle | collarbone; collar bone | Horses have no functional clavicle. Muscle slings the trunk between the forelimbs.
x | Femur | tibia; fibula; patella; talus; calcaneus; metatarsal; metatarsus; third metatarsal; pelvis; tarsal bone; tarsus; hock; stifle; kneecap; hip; central tarsal bone; MT3; ilium; gaskin | That one is in the hindlimb.
x | Fetlock | elbow; shoulder; coffin joint; pastern joint; fetlock joint; joint | That is a joint or region. Name one bone.
x | First metacarpal | fifth metacarpal; MC1; MC5; metacarpal 1; metacarpal 5; fifth carpal bone | Horses have only the second, third and fourth metacarpals.
x | Hoof | hoof wall; frog; suspensory ligament; tendon; deep digital flexor tendon; ergot; chestnut; lateral cartilage; collateral cartilage; sole | That is soft tissue or horn, not a bone.
x | Rib | ribs; sternum; vertebra; withers; spine | That belongs to the trunk, not the limb.
`),
  prompt("sedation-anesthesia-drug", "A drug used to sedate or anesthetize animals", "Any species. Generic and brand names count.", `
h | Propofol | propoflo; diprivan; rapinovet; propoflo 28; propovet; milk of amnesia; purofol | The white induction drug every clinic keeps in the drawer.
h | Ketamine | ketaset; vetalar; ketalar; ketaved; ket; vetaket; ketathesia; narketan; vetamine; special k | Used in nearly every species, from kittens to horses.
h | Isoflurane | iso; isoflo; isothesia; forane; aerrane; isospire; isovet; fluriso | The gas on almost every anesthesia machine.
h | Dexmedetomidine | dexdomitor; dexmed; sileo; dex; precedex; dexmedetomidine hydrochloride; dexmedesed; DKT; kitty magic | The go-to reversible sedative for dogs and cats.
h | Gas anesthetic | inhalant anesthetic; inhalant; anesthetic gas; gas; inhalant anesthesia; inhaled anesthetic; volatile anesthetic; inhalational anesthetic | The general name for isoflurane and its relatives.
p | Etorphine | M99; immobilon; large animal immobilon; etorphine hydrochloride; captivon; elephant tranquilizer | The dart drug from the movies, so potent that a splash can kill the handler.
m | Acepromazine | ace; ACP; promace; acepromazine maleate; atravet; acetylpromazine; aceproject; aceprotabs; plegicil | An old standby that calms patients without giving any pain relief.
m | Midazolam | versed; midaz; midazolam hydrochloride; dormicum | A common partner drug that relaxes sick patients gently.
m | Diazepam | valium; ketval; ket val; diastat | People think of seizures first, but it is a classic partner for ketamine.
m | Benzodiazepine | benzodiazepines; benzo; benzos | The class that includes midazolam and diazepam.
m | Alpha-2 agonist | alpha 2; alpha-2 agonists; alpha 2 adrenergic agonist; alpha 2 adrenoceptor agonist; alpha2 agonist | The class behind xylazine and the medetomidine family.
m | Opioid | opioids; opiate; narcotic; narcotics; opiates | A class used for pain that also adds sedation to a premedication.
m | Barbiturate | barbiturates | The class that ruled induction before propofol and still does euthanasia.
m | Local anesthetic | local anesthetics; local anesthesia; local; topical anesthetic; nerve block | Numbs one area, so some players forget that it also anesthetizes.
m | Tranquilizer | tranquilizers; phenothiazine; phenothiazines; sedative; sedatives | A general word, most often meaning acepromazine and its class.
m | Xylazine | rompun; anased; xyla-ject; xylazine hydrochloride; tranq; sedazine; tranquived; chanazine; nerfasin; xylamed; bomazine; cervizine | The farm and horse standard, now also in the news as a street drug contaminant.
m | Butorphanol | torb; torbugesic; torbutrol; dolorex; stadol; butorphanol tartrate; torphasol; butorphic; alvegesic | A mild opioid better at sedating than at treating strong pain.
m | Sevoflurane | sevo; sevoflo; ultane; petrem; sevohale; sevocalm | Faster on and off than isoflurane, but usually named second.
m | Tiletamine-zolazepam | telazol; zoletil; tiletamine; zolazepam; tiletamine and zolazepam; tiletamine zolazepam; TKX; tilzolan; tiletamine hydrochloride; TTDex | A two-drug powder for shelter, wildlife and fractious patients.
m | Lidocaine | lignocaine; xylocaine; lidocaine hydrochloride; lidoderm; lidocaine patch | The everyday local anesthetic, also dripped into horses with colic.
z | Alfaxalone | alfaxan; alfax; alphaxalone; alfaxan multidose; saffan; alphaxalone alphadolone; alfadolone; althesin | A propofol alternative that can also be given into muscle in cats.
z | Detomidine | dormosedan; dormosedan gel; detomidine hydrochloride; equimidine; detomidine gel; medesedan; domosedan; detogesic | The strong horse sedative, also sold as a gel for under the tongue.
z | Medetomidine | domitor; dorbene; medetomidine hydrochloride; sedator; sedastart | The older mixture that dexmedetomidine was refined from.
z | Romifidine | sedivet; romifidine hydrochloride | A horse sedative chosen when less wobble is wanted.
z | Medetomidine-vatinoxan | zenalpha; medetomidine and vatinoxan; medetomidine vatinoxan | A newer dog sedative with a partner drug that protects heart function.
z | Trazodone | desyrel; oleptro; trazodone hydrochloride | Sent home as a pill before vet visits, so people forget it is a sedative.
z | Gabapentin | gaba; neurontin; gabapentin capsules | A nerve pain drug that became the favorite pre-visit capsule for cats.
z | Pregabalin | bonqat; lyrica | Its veterinary version is labeled for cat travel and vet visit anxiety.
z | Etomidate | amidate; hypnomidate | Kept for patients with serious heart disease, so many clinics never stock it.
z | Guaifenesin | GG; GGE; glyceryl guaiacolate; guaifenesin drip; triple drip; gecolate; glycerol guaiacolate; guaiacol glyceryl ether; guailaxin; GKX | A human cough remedy that relaxes horses in the triple drip.
z | Fentanyl | duragesic; recuvyra; fentanyl patch; sublimaze; fentanyl citrate; innovar vet | Used in surgery by drip or patch, but filed in most minds as pain relief.
z | Hydromorphone | hydro; dilaudid; hydromorphone hydrochloride | A common dog premedication that is known mainly as a painkiller.
z | Morphine | morphine sulfate; duramorph; mscontin | The original opioid, now mostly replaced in premedication.
z | Methadone | comfortan; semfortan; dolophine; methadone hydrochloride; synthadon | A favorite hospital opioid that rarely makes dogs vomit.
z | Oxymorphone | numorphan; opana; P/M oxymorphone | Once a standard small animal premedication, now often hard to get.
z | Meperidine | pethidine; demerol; pethidine hydrochloride | A short-acting opioid that older textbooks used for premedication.
z | Buprenorphine | bup; simbadol; buprenex; vetergesic; zorbium; buprenorphine hydrochloride; buprecare; temgesic; bupredyne; ethiqa | Known as a cat pain drug, with only mild sedation.
z | Bupivacaine | nocita; marcaine; liposomal bupivacaine; sensorcaine; bupivacaine liposome | A long-acting nerve block drug that gets named after lidocaine.
z | Mepivacaine | carbocaine; carbocaine-V; polocaine; intra-epicaine; mepivacaine hydrochloride; scandicain | Horse vets use it daily for lameness blocks, while others rarely see it.
z | Ropivacaine or levobupivacaine | ropivacaine; naropin; levobupivacaine; ropivacaine hydrochloride | Bupivacaine relatives chosen for longer nerve blocks.
z | Procaine | novocaine; novocain; adrenacaine; procaine hydrochloride | A name everyone knows from the dentist, and a labeled farm animal local.
z | Topical eye anesthetic | proparacaine; proxymetacaine; ophthaine; alcaine; tetracaine; amethocaine; oxybuprocaine; benoxinate; eye numbing drops; ophthetic; proparacaine eye drops | The drops that numb an eye, so people file them as eye medicine.
z | EMLA cream | EMLA; prilocaine; lidocaine prilocaine; lidocaine and prilocaine; lidocaine prilocaine cream; numbing cream; LMX | Skin-numbing cream for catheter placement in cats and rabbits.
z | Nitrous oxide | laughing gas; N2O; nitrous | Known from the dentist, but few veterinary clinics use it today.
z | Thiopental | pentothal; thiopentone; sodium pentothal; thiopental sodium; sodium thiopental; thiopentone sodium; thiovet | The classic induction drug before propofol, no longer made in the United States.
z | Pentobarbital | pentobarbitone; nembutal; sodium pentobarbital; pentobarbital sodium; somnotol; euthasol; sagatal | Known today for euthanasia, though it was once the main anesthetic.
z | Phenobarbital | phenobarbitone; luminal | A seizure drug first, although sedation is its best-known side effect.
z | Halothane | fluothane; halothane vet | The gas that older vets trained on before isoflurane replaced it.
z | Desflurane | suprane | Needs a special heated vaporizer, so few veterinary practices have it.
z | Clonidine | catapres | A human blood pressure pill that behavior vets use for fearful dogs.
z | Human anti-anxiety benzodiazepine | alprazolam; xanax; lorazepam; ativan; clonazepam; oxazepam; klonopin; temazepam; clorazepate | A human anti-anxiety pill sometimes used before fireworks or vet visits.
z | Chlorpromazine or promazine | chlorpromazine; largactil; thorazine; promazine; sparine; propiopromazine; propionylpromazine; combelen; tranvet | Older relatives of acepromazine that have mostly left the shelf.
o | Tricaine | MS-222; MS222; tricaine methanesulfonate; tricaine mesylate; tricaine-S; finquel; syncaine; MS 222; TMS; tricaine s | Dissolved in water to anesthetize fish and frogs, so mostly aquatic vets know it.
o | Carfentanil | wildnil; carfentanyl | An ultra-potent dart drug for elk and other megafauna, no longer marketed.
o | Thiafentanil | thianil; A3080; thiafentanil oxalate | A newer dart opioid for hoofed wildlife that few outside zoos have met.
o | Azaperone | stresnil; BAM; butorphanol azaperone medetomidine; suicalm; NalMed-A; bam kit | A pig calmer that also appears in wildlife dart mixtures.
o | Droperidol | inapsine; droperidol fentanyl | Half of an old dog sedative mix with fentanyl that is long gone from clinics.
o | Long-acting neuroleptic | haloperidol; haldol; perphenazine; zuclopenthixol; clopixol; trilafon; acunil; clopixol acuphase; long acting tranquilizer; LAN | Keeps newly caught antelope calm for days, a trick mostly known in wildlife work.
o | Remifentanil | ultiva | A drip opioid that disappears within minutes, seen mostly in referral hospitals.
o | Sufentanil or alfentanil | sufentanil; alfentanil; sufenta; alfenta | Stronger cousins of fentanyl that are mostly found in research and referral settings.
o | Nalbuphine or pentazocine | nalbuphine; nubain; pentazocine; talwin; NalMed | Older opioids, with nalbuphine now finding new life in wildlife sedation.
o | Other ultra-short barbiturates | methohexital; brevital; methohexitone; thiamylal; surital; brietal; biotal; secobarbital; hexobarbital | Fast-acting drugs once popular for sighthounds.
o | Chloral hydrate | chloropent; equithesin; chloral | A century-old horse sedative that survives mainly in textbooks.
o | Magnesium sulfate | mag sulfate; epsom salt; epsom salts; magnesium sulphate | Once mixed with chloral hydrate for horses, an idea long abandoned.
o | Alpha-chloralose or urethane | alpha-chloralose; chloralose; urethane; inactin; thiobutabarbital | Used in non-survival laboratory work and to catch nuisance birds.
o | Methoxyflurane | metofane; penthrane; penthrox | A slow, sweet-smelling gas that left clinics decades ago.
o | Enflurane | ethrane | Overtaken by isoflurane so quickly that few vets ever used it.
o | Ether | diethyl ether; ethyl ether | The gas that launched modern anesthesia, dropped because it explodes.
o | Chloroform | trichloromethane | A Victorian anesthetic for people and horses, abandoned for its toxicity.
o | Carbon dioxide | CO2; sodium bicarbonate; alka seltzer; baking soda | Bubbled through water, it can sedate fish, an unexpected use for a familiar gas.
o | Benzocaine | anbesol; orajel; ethyl aminobenzoate; benzoak; cetacaine | A human teething gel ingredient that doubles as a fish anesthetic.
o | Phenoxyethanol, metomidate or quinaldine | 2-phenoxyethanol; phenoxyethanol; metomidate; aquacalm; quinaldine; quinaldine sulfate; quinate; marinil | Fish-tank anesthetics that only aquatic vets and biologists tend to know.
o | Tasipimidine | tessie | A newer liquid for dogs that fear noise or being left alone.
o | Imepitoin | pexion | A seizure drug that is also labeled for noise fear in some countries.
o | Melatonin | melatonin chews | A sleep supplement given before stressful visits, with weak evidence for sedation.
o | Diphenhydramine | benadryl; diphenhydramine hydrochloride; antihistamine | An allergy pill that owners try for its drowsiness, often with little effect.
o | Reserpine | serpasil | A long-acting horse calmer known mostly for appearing on banned drug lists.
o | Tramadol | ultram | A pain pill whose sedation is usually a side effect.
q | Clove oil | eugenol; isoeugenol; oil of cloves; aqui-S; aquis; aquis 20E; cloves | Its active ingredient, eugenol, has been used to anesthetize fish.
x | Atipamezole | antisedan; naloxone; flumazenil; yohimbine; tolazoline; reversal agent; naltrexone; vatinoxan; revertor; narcan; tolazine; diprenorphine; revivon | That blocks or reverses sedation rather than causing it.
x | Maropitant | cerenia; ondansetron; zofran | That is an antiemetic.
x | Succinylcholine | sux; suxamethonium; atracurium; rocuronium; vecuronium; pancuronium; cisatracurium; neuromuscular blocker; paralytic; curare; neuromuscular blocking agent | That paralyzes muscle but leaves the patient awake and feeling pain.
x | Meloxicam | metacam; carprofen; rimadyl; NSAID; NSAIDs; flunixin; banamine; bute; phenylbutazone; robenacoxib; onsior; firocoxib | That treats pain and inflammation without sedating.
x | Atropine | glycopyrrolate; robinul; epinephrine; adrenaline; doxapram; dopram; ephedrine | That supports the patient during anesthesia but does not sedate.
`),
  prompt("dog-toxic-food", "A food or drink that can poison dogs", "Kitchen and pantry items, including ingredients.", `
h | Chocolate | cocoa; dark chocolate; cocoa powder; bakers chocolate; baking chocolate; milk chocolate; chocolate chips; brownies; theobromine; chocolate cake; chocolate candy; cacao; cocoa beans; candy bar; chocolate bar; hot chocolate; semisweet chocolate; cacao nibs; cocoa nibs; candy; methylxanthines; methylxanthine; brownie; nutella; easter eggs; chocolate chip cookies | The first thing every dog owner learns, with darker chocolate being worse.
h | Grapes | grape; raisins; raisin; currants; sultanas; zante currants; trail mix; grape juice; currant; sultana; raisin bread; fruitcake; mince pie; mince pies; dried grapes; christmas cake; christmas pudding; hot cross buns; fruit cake; dried currants | Well known since kidney failure cases were recognized around 2000.
h | Onion | onions; onion powder; spring onion; red onion; cooked onion; raw onion; allium; alliums; green onion; green onions; onion soup mix; scallion; scallions; onion rings; spring onions; onion soup; gravy with onion; allium vegetables | A common answer, although many people do not know the powder is potent.
p | Xylitol | birch sugar; sugar free gum; sugarless gum; sugar-free candy; sugar free candy; artificial sweetener; artificial sweeteners; sweetener; sugar substitute; gum; chewing gum; sugar-free peanut butter; peanut butter with xylitol; xylitol gum; sugar free sweets; sugar free mints; sugar free food; E967; mints; sweeteners; wood sugar; sugar-free products; sugar free chocolate; sugar free cookies | The sweetener every vet warns about, since it crashes blood sugar and harms the liver.
m | Macadamia nuts | macadamia; macadamias; macadamia nut; nuts; nut; australian nut; macadamia nut cookies; tree nuts; macadamia butter; queensland nut | A favorite trivia fact, because weakness after eating them is known only in dogs.
m | Garlic | garlic powder; garlic bread; garlic salt; garlic clove; garlic cloves; aged garlic | Stronger than onion by weight, yet some owners still feed it for fleas.
m | Alcohol | ethanol; beer; wine; liquor; spirits; whiskey; vodka; eggnog; alcoholic drinks; booze; cocktails; hard liquor; cider; cooking wine; vanilla extract; gin; rum; champagne; red wine; rum cake; alcoholic beverages; alcoholic drink; hard seltzer; sloe gin; sloe berries; brandy; vanilla essence | Obvious once said, but many people think only of solid food.
m | Coffee | caffeine; tea; coffee beans; coffee grounds; energy drinks; espresso; energy drink; soda; cola; matcha; green tea; black tea; coffee pods; tea bags; coke; caffeinated drinks; caffeinated beverages; red bull; tea leaves; chocolate covered espresso beans; guarana; yerba mate; iced tea; instant coffee | Same drug family as chocolate, which is how most people work it out.
m | Avocado | persin; avocados; guacamole; avocado pit; avocado seed; alligator pear | Often listed, though birds are far more sensitive and dogs mostly risk swallowing the pit.
m | Moldy food | moldy cheese; moldy bread; mycotoxins; tremorgenic mycotoxins; blue cheese; mold; garbage; spoiled food; rotten food; compost; moldy nuts; mycotoxin; penitrem a; roquefortine; roquefort cheese; roquefort; stilton; trash; moldy pasta; food waste; moldy dairy; aflatoxin; moldy cream cheese; stilton cheese; moldy grain; leftovers gone bad; bin food; aflatoxins; roquefortine C | Garbage raiders get tremors from the mold, which people know but call an upset stomach.
z | Raw yeast dough | bread dough; raw bread dough; yeast dough; dough; pizza dough; yeast; raw dough; bakers yeast; sourdough; sourdough starter; rising dough; unbaked bread; uncooked dough; unbaked dough; uncooked bread dough; cinnamon roll dough | It rises in the stomach and brews alcohol, a surprise double hazard.
z | Chives | chive | An onion relative that people forget because it is only a garnish.
z | Leeks | leek; ramps; wild garlic; wild leek; wild onion; ramsons | In the onion family too, but seldom singled out.
z | Shallots | shallot | Another onion cousin that comes up once onion and garlic are gone.
z | Salt | table salt; salt dough; sodium chloride; play dough; homemade play dough; sodium; rock salt; soy sauce; sea salt; salt dough ornaments; seawater; sea water; salty food; salty snacks; playdough; salty foods; salt water; himalayan salt; potato chips | A pantry staple that is only dangerous in bulk, as in salt dough ornaments.
z | Mushrooms | wild mushrooms; mushroom; amanita; death cap; toadstool; toadstools; amanita phalloides; magic mushrooms; amanita muscaria; fly agaric; destroying angel; false morel; psilocybin mushrooms; poisonous mushrooms | Foraged ones can destroy the liver, while plain store mushrooms are not the problem.
z | Cannabis edibles | cannabis; marijuana; THC; edibles; pot brownies; weed; cannabis butter; THC gummies; weed brownies; pot; marijuana edibles; cannabutter; gummies; hashish; hash; marijuana brownies; weed gummies | A fast-growing reason for emergency visits, but not everyone counts it as food.
z | Rhubarb | rhubarb leaves; rhubarb leaf; pie plant | Gardeners know the leaves are poisonous, but few link that to dogs.
z | Cherry pits | cherries; cherry; apricot pits; peach pits; apple seeds; stone fruit pits; plum pits; peach; apricot; plum; apple; fruit pits; apple cores; nectarine pits; stone fruit; stone fruits; pits; peach pit; cherry pit; cherry stones; plum stones; peach stones; apricots; peaches; plums; apple core; fruit seeds; fruit stones; pear seeds; apple pips; apricot kernels; cyanide; prunes; cherry stone; apple seed; nectarine | Chewed pits release cyanide, although a blocked gut is the more usual trouble.
z | Hops | hop; brewing hops; spent hops; hops plant; beer hops; home brewing hops | Home brewers should know this one, since it can push a dog's temperature dangerously high.
z | Rotten apples | rotten fruit; fermented fruit; fermented apples; rotting fruit; windfall apples; fermented foods | Fallen fruit ferments into alcohol, and one dog's death was traced to it.
o | Citrus fruits | citrus; lemon; lemons; lime; limes; orange; oranges; grapefruit; lemon peel; orange peel; citrus peel; citrus fruit; lemon juice; citrus peels; mandarin; tangerine | On the ASPCA plant list for its oils, though dogs usually hate the taste.
o | Nutmeg | mace; myristicin; pumpkin pie spice; pumpkin spice | A baking spice that can cause hallucinations when a dog eats a lot.
o | Raw salmon | salmon; raw trout; raw fish; trout; raw pacific salmon; uncooked salmon; salmon carcass; steelhead; fish | Pacific Northwest vets know it well, because a fluke in the fish carries the disease.
o | Bitter almonds | bitter almond | The cyanide classic of murder mysteries, rarely found in a modern pantry.
o | Green potatoes | green potato; potato; raw potato; solanine; potatoes; potato peels; sprouted potatoes; potato skins; raw potatoes; potato leaves; potato plant; potato sprouts; potato peel | Green skin and sprouts hold a natural toxin that few cooks think about.
o | Green tomatoes | green tomato; tomato leaves; tomatine; tomato; tomatoes; unripe tomatoes; tomato plant; tomato plants; unripe tomato | Only the unripe fruit and leaves count, because ripe tomatoes are safe.
o | Star fruit | starfruit; carambola; star-fruit | On poison hotline lists because of its oxalates, but uncommon in most kitchens.
o | Black walnuts | black walnut; walnuts; moldy walnuts; walnut; pecans; pecan; moldy pecans; hickory nuts; english walnuts; walnut hulls | Mold on fallen nuts can cause tremors, so it is known mostly where the trees grow.
o | Baking soda | baking powder; sodium bicarbonate; bicarbonate of soda; leavening agents; bicarb; leavening | A leavening agent that can upset body salts if a dog raids the bag.
o | Cinnamon | cinnamon sticks; cinnamon powder; cinnamon oil; cinnamon essential oil | On a poison hotline list, although it takes a large amount of powder or some oil.
q | Tamarind | cream of tartar; tartaric acid; tamarind paste; tamarinds; potassium bitartrate; tamarind pods; homemade playdough with cream of tartar | Tamarind is rich in tartaric acid, a leading suspect in why grapes damage dogs' kidneys.
x | Peanut butter | peanuts; peanut; almond butter; cashews; cashew; almonds | Not a poison in itself. The danger is a jar sweetened with xylitol.
x | Bones | cooked bones; chicken bones; corn cob; corn on the cob; corn cobs; bone; rawhide; turkey bones | An injury or obstruction risk, but not a poison.
x | Milk | dairy; cheese; ice cream; lactose; cream; yogurt; butter; dairy products; milk products | Many adult dogs digest lactose poorly, so it can upset the gut, but it is not a poison.
x | Fatty food | bacon; fat; grease; ham; fried food; fat trimmings; turkey skin; bacon grease; sausage; hot dogs; fast food; junk food; gravy; meat drippings | It can upset the stomach or set off pancreatitis, but it is not a poison.
x | White chocolate | carob | It contains almost no theobromine, so chocolate poisoning is very unlikely.
x | Raw eggs | egg; eggs; raw meat; egg whites; raw chicken; raw egg; egg white; raw egg whites | The worry is bacteria or a vitamin problem over time, not a toxin in the food.
x | Coconut | coconut milk; popcorn; honey; shrimp; pineapple; blueberries; carrots; bread; rice; banana; strawberries; watermelon; coconut oil; mango; bananas | Plain and in small amounts, this is not considered poisonous to dogs.
x | Broccoli | spinach; asparagus; mustard greens; cabbage; cauliflower; kale; brussels sprouts | Large servings may upset the stomach, but it is not treated as a dog poison.
`),
];
