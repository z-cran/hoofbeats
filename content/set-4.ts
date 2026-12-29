// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set4 = [
  prompt("small-animal-anemia", "A cause of anemia in dogs or cats", "Blood loss, red cell destruction or poor production. Specific diseases, toxins, drugs and parasites count.", `
h | Blood loss | hemorrhage; bleeding; acute blood loss; chronic blood loss; internal bleeding; hemorrhagic anemia; blood loss anemia; exsanguination; acute hemorrhage; external hemorrhage; chronic hemorrhage | The most direct route to a low red cell count, so most lists begin here.
h | Immune-mediated hemolytic anemia | IMHA; autoimmune hemolytic anemia; AIHA; hemolytic anemia; autoimmune disease; hemolysis; immune mediated disease; immune mediated destruction; immune mediated hemolysis; red blood cell destruction; RBC destruction; red cell destruction; intravascular hemolysis; extravascular hemolysis; erythrocyte destruction; immune-mediated anemia; IMHA in cats; autoimmune anemia | The yellow, weak dog with clumping blood is a classic emergency.
h | Chronic kidney disease | CKD; kidney disease; kidney failure; renal failure; chronic renal failure; renal disease; erythropoietin deficiency; low erythropoietin; EPO deficiency; lack of erythropoietin; decreased erythropoietin; renal insufficiency; chronic kidney failure; CRF | Failing kidneys make too little erythropoietin, a link every old cat owner eventually hears about.
h | Fleas | flea infestation; flea anemia; flea bite anemia; flea; severe flea infestation; flea burden; flea bites; ctenocephalides; ectoparasites; external parasites | Kittens can be drained by heavy infestations, making this the easiest parasite to name.
p | Onion toxicosis | onion; onions; allium; allium toxicosis; onion or garlic toxicosis; chives; leeks; onion powder; shallots | The kitchen poison that damages red cells is everyone's favorite trivia answer.
m | Hookworms | hookworm; ancylostoma; ancylostoma caninum; ancylostomiasis; uncinaria; hookworm infection; ancylostoma tubaeforme; hookworm disease | These worms suck blood from the gut and can kill young puppies.
m | Parasites | parasitism; intestinal parasites; worms; blood sucking parasites; endoparasites; gastrointestinal parasites; parasite; internal parasites; hemoparasites; blood parasites; parasitic infection; blood parasite; GI parasites | A broad answer that takes in fleas, ticks, hookworms and organisms in the blood.
m | Anticoagulant rodenticide | rat poison; rat bait; warfarin; brodifacoum; rodenticide; vitamin K deficiency; bromadiolone; difethialone; anticoagulant toxicity; mouse poison; vitamin K antagonist; diphacinone; rodenticide toxicity; anticoagulant rodenticide toxicity; chlorophacinone; vitamin K antagonism; anticoagulants | Bleeding is the visible problem, and anemia follows from it.
m | Feline leukemia virus | FeLV; feline leukemia; FeLV infection; feline leukemia virus infection; feline retrovirus; retrovirus; FeLV-C | It can shut down marrow production, so it belongs on every anemic cat's list.
m | Feline hemotropic mycoplasmosis | hemobartonella; mycoplasma haemofelis; feline infectious anemia; FIA; hemobartonellosis; mycoplasma hemofelis; hemoplasma; hemotropic mycoplasma; hemoplasmosis; mycoplasma; mycoplasmosis; haemobartonella felis; M haemofelis; mycoplasma haemocanis; candidatus mycoplasma haemominutum; hemotropic mycoplasmosis; mycoplasma haemominutum; haemobartonella | Older vets still call this red cell parasite Haemobartonella.
m | Trauma | hit by car; HBC; injury; wounds; laceration; fracture; high rise syndrome; polytrauma; accident | A visible cause of bleeding, though anemia may lag behind the accident.
m | Hemangiosarcoma | HSA; splenic hemangiosarcoma | The bleeding splenic mass is a familiar large-dog emergency.
m | Cancer | neoplasia; tumor; malignancy; tumors; malignant neoplasia; bleeding tumor; paraneoplastic anemia; carcinoma | Tumors bleed, invade marrow and suppress production, so the word covers several mechanisms.
m | Gastrointestinal bleeding | GI bleeding; gastric ulcer; stomach ulcer; GI ulcer; ulcers; gastrointestinal hemorrhage; melena; ulcer; gastric ulcers; GI hemorrhage; gastrointestinal ulceration; GI ulceration; duodenal ulcer; bleeding ulcer; gastroduodenal ulceration; hematemesis; perforated ulcer; GI blood loss; GI bleed; gastric ulceration | Slow bleeding into the gut can go unseen until the gums are pale.
m | Iron deficiency | iron deficiency anemia; low iron; iron; IDA; lack of iron | Usually the result of long-term bleeding rather than a poor diet.
m | Babesiosis | babesia; babesia canis; babesia gibsoni; babesia vogeli; babesia felis; piroplasmosis; babesia conradae; babesia rossi; piroplasm; babesia vulpes; theileria | This tick-borne red cell parasite is common worldwide and linked to fighting dogs in the United States.
m | Bone marrow disease | bone marrow failure; bone marrow disorder; myelophthisis; marrow failure; myelodysplasia; myelodysplastic syndrome; bone marrow suppression; myelosuppression; nonregenerative anemia; decreased red blood cell production; decreased production; bone marrow neoplasia; myelofibrosis; myelonecrosis; bone marrow cancer; decreased RBC production; ineffective erythropoiesis; dysmyelopoiesis | The factory itself fails, which people reach after bleeding and hemolysis.
m | Zinc toxicosis | zinc; pennies; penny; penny ingestion; coins; coin ingestion; zinc oxide; galvanized metal; zinc foreign body | A swallowed post-1982 US penny is a well-loved exam cause of hemolysis.
m | Aplastic anemia | aplastic pancytopenia; pancytopenia; aplastic marrow; bone marrow aplasia; marrow aplasia; marrow hypoplasia; bone marrow hypoplasia | All cell lines fail together as fat replaces the marrow.
m | Chronic disease | anemia of chronic disease; anemia of inflammation; chronic inflammation; inflammation; inflammatory disease; anemia of inflammatory disease; chronic illness; chronic infection; anemia of chronic inflammation; AID; infection; abscess | It causes the most common mild anemia, so mild that it is often ignored.
m | Thrombocytopenia | immune-mediated thrombocytopenia; IMTP; ITP; low platelets; low platelet count; immune thrombocytopenia; autoimmune thrombocytopenia; immune mediated thrombocytopenia; idiopathic thrombocytopenic purpura | Low platelets are usually noticed as bruises before the bleeding lowers red cells.
m | Surgery | surgical hemorrhage; surgical blood loss; spay complication; postoperative bleeding; intraoperative hemorrhage; bleeding after spay; ligature failure; surgical bleeding; dropped pedicle | An obvious bleed that people forget to count as a cause.
m | Ticks | tick infestation; tick; heavy tick burden; tick-borne disease; tick borne disease; tick bites; vector-borne disease | They take blood and spread red cell parasites, giving two paths to anemia.
m | Feline immunodeficiency virus | FIV; FIV infection; feline AIDS | Mild anemia may appear, but it is less closely linked than leukemia virus.
m | Acetaminophen toxicosis | acetaminophen; tylenol; paracetamol; acetaminophen toxicity; paracetamol toxicity | Cats show muddy brown gums first, with Heinz body hemolysis close behind.
m | Hemoabdomen | hemoperitoneum; abdominal bleeding; bleeding into the abdomen; abdominal hemorrhage | Blood pooling in the belly drops red cells fast, usually after trauma or a ruptured mass.
m | Splenic rupture | ruptured spleen; ruptured splenic mass; splenic mass; splenic tumor; spleen tumor; spleen cancer; bleeding spleen; bleeding splenic mass; ruptured splenic tumor; splenic hematoma | A bleeding spleen is a classic reason for sudden collapse in an older large dog.
z | Ehrlichiosis | ehrlichia; ehrlichia canis; canine monocytic ehrlichiosis | Long infections can exhaust the marrow, although low platelets get more attention.
z | Anaplasmosis | anaplasma; anaplasma phagocytophilum; anaplasma platys | Any anemia is generally mild and secondary to a disease known for low platelets.
z | Cytauxzoonosis | cytauxzoon; cytauxzoon felis; bobcat fever | A rapidly fatal tick disease of cats in the south-central and southeastern United States.
z | Leishmaniasis | leishmania; leishmaniosis; leishmania infantum | Chronic inflammation and kidney damage lower red cells, mostly in endemic regions.
z | Leptospirosis | lepto; leptospira | Bleeding and inflammation contribute, but kidney and liver failure lead the story.
z | Heartworm disease | heartworm; heartworms; caval syndrome; dirofilaria; dirofilaria immitis; vena cava syndrome; dirofilariasis | Worms tangled in the right heart shear passing red cells.
z | Angiostrongylosis | angiostrongylus; angiostrongylus vasorum; lungworm; french heartworm | This European lungworm causes unexplained bleeding.
z | Whipworms | whipworm; trichuris; trichuris vulpis; whipworm infection | Heavy burdens cause bloody diarrhea, but hookworms are the greater blood thieves.
z | Lice | louse; pediculosis; linognathus; sucking lice; linognathus setosus; louse infestation | Only the sucking species drinks enough blood to matter, mostly in neglected pups.
z | Coccidiosis | coccidia; isospora; cystoisospora | Bloody diarrhea in a heavily infected puppy may cause some blood loss.
z | Parvovirus | parvo; canine parvovirus | Gut bleeding explains most of it, although low white cells are the better-known change.
z | Feline infectious peritonitis | FIP; feline coronavirus; coronavirus | Severe inflammation often leaves cats with a mild anemia that does not regenerate.
z | Lymphoma | lymphosarcoma; LSA; lymphoid neoplasia | It can bleed, invade marrow or trigger immune hemolysis.
z | Leukemia | acute leukemia; lymphoblastic leukemia; myeloid leukemia; ALL; AML; chronic lymphocytic leukemia; CLL; leukaemia; acute lymphoblastic leukemia; myeloproliferative disease; acute myeloid leukemia; erythroleukemia; erythremic myelosis; lymphoproliferative disease | Cancer cells crowd normal red cell precursors out of the marrow.
z | Multiple myeloma | myeloma; plasma cell tumor; plasma cell neoplasia; myeloma-related disorder | This plasma cell cancer lives in the marrow and also interferes with clotting.
z | Histiocytic sarcoma | hemophagocytic histiocytic sarcoma; malignant histiocytosis; hemophagocytic syndrome; hemophagocytosis; histiocytic neoplasia; hemophagocytic lymphohistiocytosis; hemophagocytic histiocytosis | One form literally eats red blood cells.
z | Mast cell tumor | MCT; mastocytosis; mast cell disease; splenic mast cell tumor; visceral mast cell disease | Histamine from the tumor causes stomach ulcers that bleed.
z | Gastrointestinal tumor | intestinal cancer; stomach cancer; leiomyosarcoma; leiomyoma; intestinal adenocarcinoma; GIST; gastric carcinoma; GI neoplasia; intestinal tumor; gastric adenocarcinoma; intestinal neoplasia; gastrointestinal neoplasia; colon cancer | Older pets may show iron deficiency before anyone finds the bleeding mass.
z | Estrogen toxicosis | sertoli cell tumor; estrogen; hyperestrogenism; estrogen toxicity; diethylstilbestrol; DES; bone marrow estrogen toxicity; estrogens; estradiol; granulosa cell tumor; testicular tumor | High estrogen poisons canine marrow, sometimes from a tumor in a retained testicle.
z | Pure red cell aplasia | PRCA; red cell aplasia; precursor-targeted immune mediated anemia; PIMA; nonregenerative immune mediated hemolytic anemia; precursor targeted immune mediated anemia; erythroid aplasia; nonregenerative IMHA; erythroid hypoplasia | Only red cell precursors are missing while platelets and white cells carry on.
z | Hypothyroidism | underactive thyroid; low thyroid; hypothyroid | A slow metabolism needs less oxygen, giving a mild anemia often seen as a clue in dogs.
z | Addison's disease | hypoadrenocorticism; addisons; adrenal insufficiency | Dehydration can hide the anemia until fluids are given.
z | Hyperthyroidism | overactive thyroid | The disease rarely lowers red cells, but its common drug occasionally does.
z | Diabetes | diabetes mellitus; diabetic ketoacidosis; DKA; ketoacidosis | Cats in ketoacidosis are prone to Heinz bodies.
z | Liver disease | liver failure; hepatic disease; hepatic lipidosis; cirrhosis; hepatopathy; hepatitis; copper hepatopathy; portosystemic shunt; liver shunt; hepatic failure; PSS; copper storage disease | Poor clotting, ulcers and changed red cells all contribute quietly.
z | Hypophosphatemia | low phosphorus; refeeding syndrome; low phosphate; low blood phosphorus; refeeding | Starved cells lose energy and burst, typically after insulin or sudden refeeding.
z | Blood transfusion reaction | transfusion reaction; incompatible transfusion; mismatched transfusion; hemolytic transfusion reaction; incompatible blood transfusion; acute hemolytic transfusion reaction | Giving a type B cat type A blood can be fatal.
z | Neonatal isoerythrolysis | NI; isoerythrolysis; fading kitten syndrome; feline neonatal isoerythrolysis; neonatal icterus; hemolytic disease of the newborn | Type A kittens nursing a type B queen drink antibodies against their own cells.
z | Oxidant drug or chemical | phenazopyridine; methionine; DL-methionine; vitamin K3; phenol; menadione; local anesthetic; urinary acidifier | Oxidants injure hemoglobin, and cats are especially easy to harm.
z | Heinz body anemia | heinz bodies; heinz body hemolytic anemia; oxidative damage; oxidative injury; eccentrocytes; oxidant; oxidant injury; oxidative stress; heinz body formation; oxidants; oxidative hemolysis; eccentrocytosis; oxidizing agents; heinz body | This describes how oxidants destroy red cells, not which oxidant was eaten.
z | Lead toxicosis | lead; plumbism; lead poisoning; heavy metal toxicosis; heavy metals; heavy metal poisoning | Nerve and gut signs come first, though basophilic stippling is a favorite smear clue.
z | Copper toxicosis | copper; acute copper toxicity; copper poisoning | Best known as a sheep problem, although released liver copper can hemolyze dog cells too.
z | Snake bite | snakebite; envenomation; snake envenomation; rattlesnake bite; coral snake bite; coral snake envenomation; snake venom; viper bite | Venoms can both burst red cells and stop clotting.
z | Bee sting envenomation | bee sting; wasp sting; bee stings; bee envenomation; massive bee envenomation; wasp stings | Insect venom is an unusual trigger for spherocytes and hemolysis.
z | Disseminated intravascular coagulation | DIC; consumptive coagulopathy | Clots use up platelets while fibrin strands slice red cells.
z | Coagulopathy | clotting disorder; bleeding disorder; coagulation disorder; coagulation factor deficiency; clotting factor deficiency; bleeding disorders | Any failure to clot can lead to blood loss, so this is a broad route.
z | Hemophilia | hemophilia A; hemophilia B; factor VIII deficiency; factor IX deficiency; haemophilia; factor VII deficiency; factor XI deficiency; christmas disease | Inherited factor loss mostly shows in male puppies as swelling and bleeding.
z | Von Willebrand disease | VWD; vWD; von willebrands; von willebrand factor deficiency; von willebrands disease; von willebrand | Dobermans make it memorable, but anemia usually needs surgery or injury too.
z | Platelet disorder | thrombocytopathia; thrombopathia; platelet dysfunction; glanzmann thrombasthenia; thrombocytopathy; platelet function defect; glanzmanns thrombasthenia | The platelet number is normal, but the platelets do not work.
z | NSAIDs | NSAID; aspirin; ibuprofen; NSAID toxicity; naproxen; meloxicam; carprofen; NSAID ulcer; ibuprofen toxicity; NSAID toxicosis; aspirin toxicity; nonsteroidal anti-inflammatory drugs | Ulcers can bleed quietly for days before the stool turns black.
z | Chemotherapy | chemo; doxorubicin; cyclophosphamide; cytotoxic drugs; lomustine; CCNU; hydroxyurea; carboplatin; chlorambucil; chemotherapeutics; vincristine | Marrow cells divide quickly and are easily damaged, although red cells fall more slowly than white cells.
z | Drug reaction | drugs; drug-induced hemolysis; drug-induced anemia; medication; drug toxicity; medications; drug; antibiotics; phenylbutazone; drug induced immune mediated hemolytic anemia; amphotericin B; levamisole; penicillin; penicillins | Some drugs provoke immune destruction, while others quietly suppress the marrow.
z | Vaccine reaction | vaccine; vaccination; recent vaccination; vaccines; vaccine-associated IMHA | A link with immune hemolysis is suspected but remains debated.
z | Toxins | toxin; poison; poisoning; toxicity; toxin ingestion; poisons; toxicosis; intoxication | This correct umbrella answer covers onions, zinc and rodenticide.
z | Poor nutrition | malnutrition; starvation; nutritional deficiency; poor diet; malabsorption; protein deficiency; undernutrition; vegetarian diet; vegan diet; cachexia; nutritional anemia; inanition; diet | Commercial diets make true dietary anemia unusual in pets.
z | Vitamin B12 deficiency | cobalamin deficiency; B12 deficiency; low B12; imerslund-grasbeck syndrome; hypocobalaminemia; selective cobalamin malabsorption; pernicious anemia; vitamin deficiency; vitamin E deficiency; megaloblastic anemia; low cobalamin; vitamin B deficiency; vitamin B6 deficiency; imerslund grasbeck syndrome | Some Giant Schnauzers and Border Collies inherit poor cobalamin absorption.
z | Splenic torsion | twisted spleen; torsion of the spleen; torsed spleen; spleen torsion | Trapped and damaged red cells can lower the count in deep-chested dogs.
z | Hypersplenism | splenomegaly; enlarged spleen; splenic sequestration; splenic disease; splenitis | An enlarged spleen may remove healthy cells too eagerly.
z | Sepsis | septicemia; bacterial infection; bacteremia; septic shock | Inflammation, clotting trouble and short red cell survival combine.
z | Hematuria | urinary tract bleeding; idiopathic renal hematuria; hemorrhagic cystitis; cystitis; blood in urine; urinary bleeding; renal hematuria; essential renal hematuria | Blood in urine looks alarming but rarely causes serious anemia.
z | Epistaxis | nosebleed; nasal bleeding; nose bleed; nasal tumor; bloody nose; nasal hemorrhage; nasal aspergillosis; nosebleeds | A prolonged nosebleed can remove more blood than owners expect.
z | Hemorrhagic gastroenteritis | HGE; AHDS; acute hemorrhagic diarrhea syndrome; hematochezia; bloody diarrhea | Blood concentration often comes first, so anemia appears only after fluids.
z | Hemothorax | hemopericardium; pulmonary hemorrhage; hemomediastinum; bleeding into the chest; hematoma; bleeding into the body cavities; body cavity hemorrhage; hemoptysis | Blood hidden in a body cavity leaves no trail on the floor.
z | Blood donation | excessive blood sampling; repeated blood sampling; phlebotomy; blood sampling; blood collection; iatrogenic blood loss; iatrogenic anemia; blood draws; frequent blood draws | Tiny hospitalized patients can lose a meaningful volume to lab tests.
z | Fluid overload | hemodilution; IV fluids; overhydration; dilutional anemia; fluid therapy; excess fluids; dilution; intravenous fluids | Dilution lowers the measured count without losing any cells.
z | Uterine or vaginal bleeding | metritis; heat cycle; estrus; proestrus; dystocia; proestrual bleeding; prostatic hemorrhage | Heavy bleeding during heat, whelping or uterine infection adds up in small patients.
z | Garlic toxicosis | garlic; garlic ingestion; garlic powder | Gram for gram it is stronger than onion, although onion gets named first.
z | Panleukopenia | feline panleukopenia; feline distemper; feline parvovirus; FPV | White cells crash first, so anemia is a quieter part of this cat disease.
z | Lupus | systemic lupus erythematosus; SLE; lupus erythematosus | Joint, skin and kidney signs can hide the immune attack on red cells.
z | Evans syndrome | evans' syndrome | Immune destruction hits red cells and platelets in the same patient.
z | Methylene blue | new methylene blue | A treatment for methemoglobin in some species can itself damage cat red cells.
z | Propylene glycol | propylene glycol toxicosis | Once common in semi-moist cat food, it was banned from cat diets because of Heinz bodies.
z | Methimazole | thiamazole; felimazole; methimazole side effect; PTU; propylthiouracil; felanorm; tapazole | This thyroid drug occasionally triggers blood disorders, so cats on it need lab checks.
z | Sulfonamides | sulfa drugs; sulfa; TMS; trimethoprim-sulfa; trimethoprim sulfa; sulfonamide | Immune reactions to these antibiotics can involve blood cells as well as joints.
z | Cephalosporins | cephalosporin; cefovecin; cephalexin | High or long exposure has caused immune-type blood destruction, though routine courses rarely do.
z | Azathioprine | imuran; immunosuppressive drugs | A drug used to treat immune anemia can suppress the marrow it was meant to help.
z | Radiation | radiation therapy; radiotherapy; whole body radiation | Marrow in the treated field stops making cells, but most plans avoid large marrow areas.
z | Bladder tumor | transitional cell carcinoma; urothelial carcinoma; TCC; bladder cancer | Bloody urine is the visible clue, but the loss is usually slow.
z | Pyometra | uterine infection; infected uterus | Toxins and inflammation slow the marrow, although the high white count gets the attention.
z | Postpartum hemorrhage | uterine hemorrhage; subinvolution of placental sites; SIPS; subinvoluted placental sites; vaginal bleeding; postpartum bleeding; vaginal hemorrhage | Bleeding that goes on for weeks after whelping suggests placental sites that failed to heal.
z | Inflammatory bowel disease | IBD; chronic enteropathy; colitis | Slow bleeding, poor absorption and inflammation can all play a part.
z | Folate deficiency | folic acid deficiency; low folate; vitamin B9 deficiency | Red cell precursors need folate to divide, but true deficiency is unusual in pets.
z | Copper deficiency | low copper | Marrow needs copper to use iron, so an unbalanced homemade diet could matter.
z | Endocarditis | bacterial endocarditis; infective endocarditis; vegetative endocarditis | An infected heart valve causes long-lasting inflammation and can break up red cells.
z | Spider bite | brown recluse; brown recluse spider bite; loxoscelism; brown recluse bite | Recluse venom can burst red cells, not just kill skin.
z | Hemangioma | splenic hemangioma; hemangiomas | A benign blood vessel tumor can still ooze or rupture.
o | Pregnancy | physiologic anemia; normal in puppies; physiological anemia of pregnancy; young age; physiologic anemia of the neonate; neonatal anemia; physiologic anemia of pregnancy; puppies; neonate; growth; physiologic neonatal anemia; pediatric anemia | Extra plasma lowers the count normally before whelping and in the first weeks of life.
o | Pyruvate kinase deficiency | PK deficiency; PK; pyruvate kinase; PKLR deficiency; PK def | Vets test Abyssinian cats and Basenjis for this inherited energy failure in red cells.
o | Phosphofructokinase deficiency | PFK deficiency; PFK; phosphofructokinase; PFKD | English Springer Spaniels can hemolyze after hard panting or exercise.
o | Hereditary red cell defect | inherited hemolytic anemia; osmotic fragility; hereditary stomatocytosis; increased osmotic fragility; hereditary elliptocytosis; hereditary spherocytosis; spectrin deficiency; stomatocytosis; elliptocytosis; hereditary hemolytic anemia; genetic disease; red blood cell membrane defect; congenital hemolytic anemia; inherited disease; spherocytosis; congenital anemia; nonspherocytic hemolytic anemia; hereditary; hereditary anemia | Membrane problems occur in several breeds, but few have a familiar name.
o | Congenital porphyria | porphyria; erythropoietic porphyria; feline porphyria; congenital erythropoietic porphyria | Pink or brown teeth that glow under ultraviolet light give this one away in cats.
o | Congenital dyserythropoiesis | congenital dyserythropoietic anemia; poodle macrocytosis; dyserythropoiesis; dyserythropoietic anemia | English Springer Spaniels have a rare form linked with muscle and heart disease.
o | Hemolytic uremic syndrome | HUS; alabama rot; cutaneous and renal glomerular vasculopathy; CRGV; thrombotic microangiopathy; idiopathic cutaneous and renal glomerular vasculopathy | Kidney vessel clots break up red cells, and Greyhounds supplied many early reports.
o | Microangiopathic hemolytic anemia | microangiopathic hemolysis; fragmentation hemolysis; red cell fragmentation; mechanical hemolysis; mechanical fragmentation; schistocytes; vasculitis; fragmentation anemia; shear injury; microangiopathy; traumatic hemolysis; schistocytosis | Damaged vessels work like tiny cheese wires on passing cells.
o | Gastrointestinal angiodysplasia | angiodysplasia; vascular ectasia; colonic vascular ectasia; arteriovenous malformation; arteriovenous fistula; AV fistula; vascular malformation; intestinal vascular ectasia | Fragile gut vessels bleed on and off, and standard imaging may miss them.
o | Histoplasmosis | histoplasma; systemic mycosis; blastomycosis; fungal infection; fungal disease; histo; cryptococcosis; disseminated fungal infection; systemic fungal infection; histoplasma capsulatum | This fungus settles in the marrow and gut, where it lowers red cell production.
o | Hepatozoonosis | hepatozoon; hepatozoon canis; hepatozoon americanum | Tissue and blood parasites cause anemia mostly through long-lasting inflammation.
o | Rangeliosis | rangelia vitalii; rangelia; nambiuvu | A South American tick infection causes hemolysis and bleeding ears.
o | Schistosomiasis | heterobilharzia; heterobilharzia americana; spirocercosis; spirocerca lupi; heterobilharziasis; spirocerca; canine schistosomiasis | Less familiar worms can cause slow blood loss into the bowel or esophagus.
o | Bartonellosis | bartonella; bartonella henselae; bartonella vinsonii | It lives in red cells, but proof that it causes anemia is limited.
o | Heat injury | heat stroke; heatstroke; hyperthermia; overheating | Extreme body heat damages red cells and can trigger widespread clotting.
o | Erythropoietin antibodies | anti-erythropoietin antibodies; darbepoetin; epoetin; epoetin alfa; recombinant erythropoietin; anti-EPO antibodies; epogen; erythropoietin therapy; aranesp; anti EPO antibodies | A treatment for kidney anemia can backfire when the body attacks the hormone.
o | Liver rupture | ruptured liver; ruptured hematoma; hepatic amyloidosis; ruptured liver tumor; liver tumor; hepatocellular carcinoma; amyloidosis; hepatic rupture; hepatic hemorrhage; liver laceration | Fragile livers in some Siamese and Abyssinian families can suddenly bleed.
o | Benzocaine | benzocaine spray; cetacaine; topical anesthetic | Numbing sprays and creams can oxidize hemoglobin, a surprise in a helpful product.
o | Mothballs | naphthalene; moth balls; mothball | Older naphthalene products are the hemolytic kind, unlike some newer mothballs.
o | Propofol | repeated propofol; propofol infusion | Repeated daily use in cats has been linked with Heinz bodies, though single use is routine.
o | Chloramphenicol |  | Known for a rare human marrow disaster, it also slows red cell production in cats.
o | Phenobarbital | phenobarbitone; primidone | Marrow reactions are uncommon but matter because dogs take it for life.
o | Griseofulvin |  | This older ringworm drug can shut down marrow, especially in cats with FIV.
o | Fenbendazole | albendazole; benzimidazoles; benzimidazole | A routine dewormer has a rarely reported marrow side effect.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii | Eye, lung and nerve signs lead, with mild anemia in the background.
o | Trypanosomiasis | trypanosoma; trypanosoma evansi; surra; nagana; chagas disease; trypanosoma congolense | Tsetse and biting flies spread the anemic forms, mostly outside North America.
o | Tularemia | francisella tularensis; francisella; rabbit fever | A cat that hunts rabbits may fall ill with fever long before anyone checks its red cells.
o | Burns | burn; severe burns; thermal burn | Heat damages passing red cells, and lost production adds to it later.
o | Water intoxication | water toxicity; hypotonic fluids; near drowning; hypotonic saline; freshwater drowning | Very dilute plasma makes red cells swell and burst.
q | Skunk spray | skunk; skunk musk; skunked; sprayed by a skunk; skunk spray toxicosis | Sulfur compounds in the musk can oxidize red cells. A 2005 case report described Heinz body anemia in a sprayed dog.
x | Dehydration | hemoconcentration; polycythemia; erythrocytosis; polycythemia vera; splenic contraction | That raises the red cell percentage instead of lowering it.
x | Pale gums | pallor; weakness; lethargy; tachycardia; pale mucous membranes; collapse; exercise intolerance; low PCV; low hematocrit | That is a sign or measurement of anemia, not a cause.
`),
  prompt("horse-breed", "A horse breed", "Ponies, miniature breeds and extinct breeds count. Coat colors alone do not.", `
h | Thoroughbred | TB; OTTB; english thoroughbred; off the track thoroughbred; thoroughbred horse; english thoroughbred horse; off the track thoroughbred horse | The racehorse of the Kentucky Derby is often the first breed named.
h | American Quarter Horse | quarter horse; QH; AQHA; quarter; foundation quarter horse | It has the largest breed registry in the world.
h | Arabian | arab; arabian horse; purebred arabian; egyptian arabian; polish arabian; straight egyptian; arab horse; purebred arabian horse; egyptian arabian horse; polish arabian horse; straight egyptian horse | A dished face and high tail make it easy to picture.
h | Clydesdale | clyde; clydes; clydesdales; clydesdale horse; clyde horse | Beer commercials made this feathered Scottish draft a household name.
h | Shetland Pony | shetland; sheltie pony; shetlands; shetland ponies; shetland horse | Small, sturdy and stubborn, it is many children's first ride.
p | Akhal-Teke | akhal teke; akhalteke; golden horse; teke; akhal-teke horse; akhal teke horse; akhalteke horse; teke horse | Its metallic coat makes this desert breed the clever favorite.
m | Appaloosa | appy; appaloosas; ApHC; appaloosa horse; appy horse; aphc horse | Spots bred by the Nez Perce keep it well known.
m | American Paint Horse | paint; paint horse; APHA; american paint | Quarter Horse type plus white patches makes this a common American answer.
m | Mustang | mustangs; wild mustang; BLM mustang; cerbat mustang; sulphur springs mustang; sulphur mustang; mustang horse; wild mustang horse; blm mustang horse; cerbat mustang horse; sulphur springs mustang horse; sulphur mustang horse | The free-roaming horse of the American West is well known, though some call it a population.
m | Morgan | morgan horse; justin morgan; justin morgan horse | One founding stallion named Figure started this American breed.
m | Standardbred | STB; american standardbred; standardbreds; standardbred horse; american standardbred horse | Harness racing depends on this trotter and pacer.
m | Tennessee Walking Horse | tennessee walker; TWH; walking horse; walker; tennessee walker horse; walker horse | Its smooth running walk is famous, and so is the soring controversy.
m | American Saddlebred | saddlebred; saddlebred horse; american saddle horse; kentucky saddler; ASB; american saddlebred horse; kentucky saddler horse | High-stepping show horses keep this Kentucky breed in view.
m | Percheron | percherons; percheron horse; percheron draft; percheron draft horse | A gray or black French draft that is popular in American hitches.
m | Belgian | belgian draft; belgian draught; belgian heavy horse; belgian horse; american belgian draft; american belgian; belgian heavy draft; american belgian horse; belgian draft horse; belgian draught horse | A blond farm horse seen at pulling contests across North America.
m | Shire | shire horse; shires | It holds records for both height and weight.
m | Friesian | friesian horse; frisian; friesians; friesan; frisian horse; friesan horse | The flowing black mane makes it a movie regular.
m | Andalusian | pura raza espanola; PRE; pure spanish horse; spanish horse; PRE horse; andalusians; andalusian horse; pura raza espanola horse; pure spanish; pure spanish bred | The classic Spanish horse of kings and paintings.
m | Lipizzaner | lipizzan; lippizaner; lipizzaners; lipizan; lippizan; lipizzaner stallion; lipizzaner horse; lipizzan horse; lippizaner horse; lipizan horse; lippizan horse; lipizzaner stallion horse | The white stallions of Vienna made it famous.
m | Hanoverian | hanovarian; hannoverian; hannoveraner; hanoverians; hanoverian horse; hanovarian horse; hannoverian horse; hannoveraner horse | This German warmblood appears often at Olympic level.
m | Dutch Warmblood | KWPN; dutch warm blood; dutch warm blood horse | A leading sport breed, although many riders simply say warmblood.
m | Icelandic Horse | icelandic; icelandic pony; icelandics; islandpferd; islandpferd horse | Horses that leave Iceland may never return, and many have an extra gait called the tolt.
m | Miniature Horse | american miniature horse; mini; miniature; mini horse; minis; toy horse; AMHR; AMHA | Minis are common pets and therapy animals.
m | Welsh Pony | welsh; welsh mountain pony; welsh pony and cob; section A; welsh section B; section B; welsh horse | Pretty and athletic, it fills pony classes everywhere.
m | Haflinger | haflingers; avelignese; haflinger horse; avelignese horse; haflinger pony | A golden mountain horse with a pale mane is hard to forget.
m | Norwegian Fjord | fjord; fjord horse; fjord pony; norwegian fjord horse; fjords; fjording; fjordhest; fjording horse; fjordhest horse | Its upright mane with a dark stripe is unmistakable.
m | Paso Fino | paso; paso fino horse; pasos; colombian paso fino; paso horse; colombian paso fino horse | A rapid, smooth four-beat gait gives the breed its name.
m | Gypsy Vanner | gypsy cob; irish cob; tinker; gypsy horse; vanner; coloured cob; tinker horse; colored cob; gypsy vanner horse; romani cob; vanner horse | A small, heavily feathered cob bred by the Romani people.
m | Connemara Pony | connemara; connemara ponies; connemara horse | Ireland's sturdy jumping pony is known well beyond its home.
m | Przewalski's Horse | przewalski; mongolian wild horse; takhi; asian wild horse; equus ferus przewalskii; dzungarian horse; prezwalski horse; przwalski; przewalski horse; takhi horse; equus ferus przewalskii horse; przwalski horse | It is a wild horse rather than a true breed, but breed lists usually include it.
m | Warmblood | warmblood horse; european warmblood; warm blood; sport horse; sporthorse; american warmblood; heavy warmblood; warmbloods; warm blood horse | A general sport horse type that many owners would write on a form.
m | Draft Horse | draft; draught horse; draft cross; heavy horse; draught; cold blood; coldblood; draft breed; cold blood horse | It names a whole type of horse rather than one breed.
m | Welsh Cob | section D; welsh section D; welsh pony of cob type; section C; Welsh Cob horse; section D horse; welsh section D horse; welsh pony of cob type horse; section C horse | The largest Welsh section is a powerful trotter often shown apart from the ponies.
z | Trakehner | trakehners; east prussian horse; east prussian; trakehner horse | A light German warmblood that survived a wartime winter flight from East Prussia.
z | Holsteiner | holstein horse; holsteiners; holsteiner horse | Often a jumper, it shares its home region with the dairy cow.
z | Oldenburg | oldenburger; oldenburgs; german oldenburg; GOV; oldenburg horse; oldenburger horse; german oldenburg horse | A German sport breed that is less familiar outside show barns.
z | Westphalian | westfalen; westfalian; westphalen; westphalian horse; westfalen horse; westfalian horse; westphalen horse | It ranks among Germany's biggest studbooks but gets less notice abroad.
z | Selle Francais | french saddle horse; cheval de selle francais; selle francais horse; anglo-norman; SF; anglo-norman horse | French show jumpers made it known to competitors rather than to the public.
z | Swedish Warmblood | SWB | A dressage breed usually hidden behind its Dutch and German rivals.
z | Danish Warmblood | dansk varmblod; dansk varmblod horse | A modern sport horse with a crown and wave brand.
z | Belgian Warmblood | BWP; belgian sport horse | People hear Belgian and think of the draft instead.
z | Irish Draught | irish draft; irish draught horse; RID | It is the farm horse behind many great Irish hunters.
z | Irish Sport Horse | irish hunter; ISH; irish sporthorse; irish hunter horse | A Thoroughbred and Irish Draught mix that dominates eventing.
z | Cleveland Bay | cleveland bays; chapman horse; cleveland bay horse | England's oldest horse breed is always bay with black points.
z | Hackney | hackney horse; hackney pony | A flashy carriage horse from a time before cars.
z | Suffolk Punch | suffolk; suffolk horse; suffolk sorrel; suffolk draft; suffolk punch horse; suffolk sorrel horse | Always chestnut, this English farm draft is now critically rare.
z | American Cream Draft | american cream; cream draft; american cream draft horse; american cream horse | The only surviving draft breed developed in the United States.
z | Rocky Mountain Horse | rocky mountain; mountain horse | Gaited chocolate-colored horses from Kentucky, in spite of the western name.
z | Missouri Fox Trotter | fox trotter; missouri foxtrotter; missouri fox trotting horse; foxtrotter; missouri foxtrotting horse | An Ozark trail horse with a gait that walks in front and trots behind.
z | Peruvian Paso | peruvian horse; peruvian; peruvian paso horse; peruvian pasos | Its front legs swing outward like a swimmer's arms.
z | Lusitano | pura sangue lusitano; lusitanos; portuguese horse; lusitano horse; pura sangue lusitano horse | Portugal's bullfighting horse is easily confused with the Andalusian.
z | American Curly | bashkir curly; curly horse; american bashkir curly; curly; north american curly horse; bashkir; american curly horse; bashkir curly horse; american bashkir curly horse | A curly coat that may bother some allergy sufferers less.
z | Pony of the Americas | POA; pony of america | Spotted ponies created in Iowa for young riders.
z | Chincoteague Pony | assateague pony; assateague; chincoteague; misty of chincoteague; assateague horse; chincoteague horse; misty of chincoteague horse | A yearly swim and a children's book keep these island ponies known.
z | Welara | welara pony; arabian welsh cross; welara horse | Its name blends its two parents, Welsh and Arabian.
z | Azteca | azteca horse; aztecas | Mexico's own breed mixes Andalusian, Quarter Horse and Criollo blood.
z | Latin American ranch horse | cuban criollo; costa rican saddle horse; campeiro; petiso argentino; llanero; cuban criollo horse; campeiro horse; petiso argentino horse; llanero horse | Regional criollo horses from other Latin American countries are rarely named.
z | Brazilian saddle horse | mangalarga paulista; pampa; pampa horse; mangalarga paulista horse | Brazil's smooth-gaited saddle horses are little known elsewhere.
z | Falabella | falabella miniature; falabella horse; falabellas; falabella miniature horse | An Argentine family created this tiny horse.
z | Exmoor Pony | exmoor; exmoor horse | A mealy-nosed moorland pony with a very old look.
z | Dartmoor Pony | dartmoor; dartmoor hill pony; dartmoor horse | It grazes the moor where Sherlock Holmes hunted a hound.
z | New Forest Pony | new forest; new forester; new forest horse; new forester horse | It roams freely in a forest set aside by William the Conqueror.
z | Fell Pony | fell; fell horse | This dark northern English pony is easily mixed up with the Dales.
z | Dales Pony | dales | A former lead mine pack pony from the Pennines.
z | Highland Pony | highland; garron; highland garron; highland horse; garron horse; highland garron horse | Scottish estates used it to carry deer off the hills.
z | Extinct British or colonial horse | canadian pacer; old english black; irish hobby; canadian pacer horse; old english black horse; irish hobby horse | Extinct British and colonial breeds survive only in the blood of others.
z | Knabstrupper | knabstrup; knapstrupper; knabstrupper horse; knabstrup horse; knapstrupper horse | A spotted Danish breed that people mistake for an Appaloosa.
z | Finnhorse | finnish horse; finn horse; suomenhevonen; finnish universal; suomenhevonen horse; finnish universal horse | Finland's single national breed does farm, racing and riding work.
z | Ardennes | ardennais; ardennes horse; ardenner; swedish ardennes; north swedish ardennes; pfalz-ardenner; ardenner horse; pfalz-ardenner horse | One of Europe's oldest draft types is overshadowed by the Belgian.
z | Canadian Horse | cheval canadien; canadian; canadien; little iron horse; cheval canadien horse; canadien horse | Descended from horses sent by Louis XIV, it is Canada's national horse.
z | Australian Stock Horse | stock horse; stockhorse; ASH; aussie stock horse | A tough cattle horse that few people outside Australia know.
z | Brumby | brumbies; coffin bay pony; australian brumby; brumby horse; australian brumby horse | Australia's feral horse is its answer to the mustang.
z | Waler | australian waler; waler horse; australian waler horse | It carried Australian cavalry in the First World War.
z | Colonial Spanish horse | chickasaw horse; santa cruz island horse; cumberland island horse; baca-chica; baca-chica horse; colonial spanish; spanish colonial horse | Small colonial Spanish horses linger along the American southeast coast.
z | West African or Barb-type horse | arab-barb; west african barb; m'bayar; m'par; fleuve; fouta; foutanke; fleuve horse; mossi horse; songhai horse; hausa horse; bornu; djerma; arab-barb horse; west african barb horse; m'bayar horse; m'par horse; fouta horse; foutanke horse; bornu horse; djerma horse | Barb-type horses of West Africa have local names few outsiders know.
z | Caspian | caspian horse; caspian pony | A tiny ancient-looking horse rediscovered in Iran in 1965.
z | Kathiawari | kathiawari horse; kathiyawari; kathiyawari horse | Its ears curve inward too, so it is often confused with the Marwari.
z | Orlov Trotter | orlov; orloff trotter; russian trotter; orlov horse | Count Orlov's Russian trotter ruled harness tracks before the Standardbred.
z | Camargue | camargue horse; camarguais; camarguaise; camarguaise horse | White horses galloping through French marshes are more famous than their name.
z | Mongolian Horse | mongol horse; mongolian; mongolian pony; mongol pony; abaga; chinese mongolian horse; xilingol; xilingol horse; wushen; ujumqin; baicha iron hoof; abaga horse; wushen horse; ujumqin horse; baicha iron hoof horse | The mounts of Genghis Khan remain central to life on the steppe.
z | Southern gaited horse | tennessee pacer; virginia highlander; gaited horse; tennessee pacer horse; virginia highlander horse | Southern gaited horses stand in the shadow of the Tennessee Walker.
z | Cob | cob horse; norman cob; welsh cob type; cobs | A stout type of riding horse that is sometimes a breed name.
z | Sable Island Horse | sable island pony; sable island | Wild horses live on a sandbar off Nova Scotia.
z | Rare Canadian pony | canadian rustic pony | Rare Canadian ponies survived thanks to a handful of keepers.
z | Alpine draft horse | abtenauer; abtenauer horse | Alpine draft horses that sometimes come with leopard spots.
z | Freiberger | franches-montagnes; franches montagnes; swiss mountain horse; freiberg; einsiedler; swiss warmblood; freiberger horse; freiberg horse; einsiedler horse | Switzerland's light draft still serves in its army.
z | Western American horse | nez perce horse; moyle; moyle horse; blazer horse; american indian horse; indian pony | Western American horses with small registries are easily overlooked.
z | Merens | merens horse; ariegeois; ariege pony; ariegeois pony; merens pony; cheval de merens | A black pony from the Pyrenees that resembles a small Friesian.
z | Brabant | brabancon; belgian brabant; ardennes brabant; Brabant horse; brabancon horse; belgian brabant horse; ardennes brabant horse | The heavier, older European type of Belgian is less common in North America.
z | Kiger Mustang | kiger; Kiger Mustang horse; kiger horse | Dun Oregon mustangs with strong Spanish features have their own registry.
z | Pryor Mountain Mustang | pryor mountain; Pryor Mountain Mustang horse; pryor mountain horse | This Montana and Wyoming herd is known for Spanish-type colors.
z | Spanish Mustang | Spanish Mustang horse | Conservationists bred this type from the most Spanish-looking wild herds.
z | Zangersheide | Z horse; zangersheide warmblood; Zangersheide horse; zangersheide warmblood horse | A Belgian stud farm built its own jumping studbook around famous sires.
z | Kentucky Mountain Saddle Horse | kentucky mountain horse; kentucky mountain; mountain pleasure horse | A gaited cousin of the Rocky Mountain Horse that accepts more colors.
z | Anglo-Arabian | anglo-arab; anglo arab; AQPS; Anglo-Arabian horse; anglo-arab horse; anglo arab horse | Thoroughbred speed meets Arabian stamina in this old cross.
z | Shagya Arabian | shagya; shagya-arabian; Shagya Arabian horse; shagya horse; shagya-arabian horse | A larger Arabian type bred for the cavalry of Austria-Hungary.
z | Hispano-Arabe | hispano-arab; hispano arabe; Hispano-Arabe horse; hispano-arab horse; hispano arabe horse | Spain's Andalusian and Arabian cross is used for working with bulls.
z | Half-Arabian | half arabian; part-arabian; half-arab; part arab; part-bred arabian; Half-Arabian horse; half arabian horse; part-arabian horse; half-arab horse; part arab horse; part-bred arabian horse | Partbred Arabians have their own registry and show classes.
z | Morab | Morab horse | The name joins its two parents, Morgan and Arabian.
z | Quarab | Quarab horse | Quarter Horse or Paint blood is blended with Arabian in this riding breed.
z | Pintabian | Pintabian horse | A nearly pure Arabian bred to keep a pinto coat.
z | Walkaloosa | Walkaloosa horse | Appaloosa spots with a smooth walking gait.
z | National Show Horse | NSH | An American cross of the Arabian and Saddlebred made for the show ring.
z | Criollo | argentine criollo; caballo criollo; crioulo; Criollo horse; argentine criollo horse; caballo criollo horse; crioulo horse | The tough cow horse of the pampas is famous for endurance rides.
z | Chilean Horse | chilean; chilean corralero; corralero; chilean horse; chilean corralero horse; corralero horse | Chile's stock horse stars in the national sport of rodeo.
z | Mangalarga Marchador | marchador; mangalarga; Mangalarga Marchador horse; marchador horse; mangalarga horse | Brazil's national horse travels in a smooth four-beat gait.
z | Campolina | Campolina horse | A tall Brazilian gaited breed with a strongly curved profile.
z | Brazilian Sport Horse | brasileiro de hipismo; BH; brasileiro de hipismo horse | Brazil's own warmblood was developed for show jumping.
z | Norfolk Trotter | norfolk roadster; yorkshire trotter; Norfolk Trotter horse; norfolk roadster horse; yorkshire trotter horse | This extinct road horse lives on in the Hackney and Standardbred.
z | Yorkshire Coach Horse | yorkshire coach; yorkshire coach horse | Fashionable carriages once needed this tall bay horse, and cars ended its career.
z | Narragansett Pacer | narragansett; Narragansett Pacer horse; narragansett horse | An extinct early American breed remembered as a comfortable saddle horse.
z | Galloway | galloway pony; Galloway horse | People hear cattle first, but it was also an extinct pony of Scotland and northern England.
z | Marsh Tacky | carolina marsh tacky; tacky; Marsh Tacky horse; carolina marsh tacky horse; tacky horse | South Carolina's state heritage horse worked the coastal swamps.
z | Florida Cracker Horse | florida cracker; cracker horse; cracker; florida cracker horse | A small cow horse of Spanish descent used by Florida's cattle hunters.
z | Banker Horse | banker pony; banker; outer banks horse; corolla wild horse; corolla; ocracoke pony; shackleford pony; shackleford banks horse; banker horse; corolla horse | Wild horses of North Carolina's Outer Banks trace back to colonial stock.
z | Choctaw Horse | choctaw; choctaw pony; choctaw horse | The horse that went with the tribe on its forced move west is now critically rare.
z | Spanish Barb | barb mustang; Spanish Barb horse; barb mustang horse | A colonial American breed whose name points back to North Africa.
z | Spanish Jennet | jennet; jennet horse; ginete; Spanish Jennet horse; ginete horse | The smooth medieval saddle horse behind many gaited breeds is long gone.
z | Barb | barb horse; berber horse; north african barb; berber; Barb horse; north african barb horse | North Africa's hardy horse shaped the Spanish breeds.
z | Racking Horse | racking; racking horse | Alabama's official state horse has a fast, single-foot gait.
z | Spotted Saddle Horse | spotted saddle; spotted saddle horse | A gaited pinto from Tennessee that is easily taken for a Paint.
z | Konik | polish konik; polish primitive horse; koniks; Konik horse; polish konik horse; koniks horse | This small gray-dun Polish horse grazes nature reserves across Europe.
z | Tarpan | eurasian wild horse; Tarpan horse | The extinct wild horse of Europe ended in captivity in the early 1900s.
z | Heck Horse | heck; heck horse | Two German brothers bred it in an attempt to bring back the tarpan.
z | Newfoundland Pony | newfoundland; newfoundland horse | A hardy island pony that once hauled fishing nets and firewood.
z | Ojibwe Horse | lac la croix; lac la croix indian pony; ojibwe pony; ojibwe spirit horse; spirit horse; ojibwa horse; ojibwe; lac la croix horse; ojibwe horse | Only a few mares remained when this forest pony was rescued in the 1970s.
z | Noriker | norico; pinzgauer horse; oberlander; Noriker horse; norico horse; oberlander horse | An Alpine draft horse that sometimes has leopard spots.
z | South German Coldblood | suddeutsches kaltblut; South German Coldblood horse; suddeutsches kaltblut horse | Bavaria's heavy horse still pulls festival wagons.
z | Nokota | Nokota horse | Wild horses from the North Dakota badlands became the state's honorary equine.
z | Tiger Horse |  | American breeders wanted a gaited horse with leopard spots.
z | Colorado Ranger | colorado rangerbred; rangerbred; Colorado Ranger horse; colorado rangerbred horse; rangerbred horse | A spotted ranch breed traced to two stallions given to General Grant.
z | Eriskay Pony | eriskay; eriskay horse | A gray pony from the Hebrides that once carried peat and seaweed.
z | Kerry Bog Pony | kerry bog; kerry bog horse | Ireland's tiny peat carrier nearly vanished before its rescue in the 1990s.
z | Gotland Pony | gotland; gotland russ; russ; skogsruss; gotland horse; gotland russ horse; russ horse; skogsruss horse | Sweden's native pony has lived half wild on a Baltic island.
z | Faroe Pony | faroese horse; faroe horse; faroe; faroese | Only a small number survive on these North Atlantic islands.
z | Gelderlander | gelderland; Gelderlander horse; gelderland horse | An older Dutch carriage horse that helped found the modern warmblood.
z | Breton | trait breton; postier breton; breton draft; Breton horse; trait breton horse; postier breton horse; breton draft horse | Brittany's compact draft is one of the more numerous French heavy breeds.
z | Comtois | comtois draft; Comtois horse; comtois draft horse | A chestnut mountain draft with a flaxen mane from eastern France.
z | French Trotter | trotteur francais; French Trotter horse; trotteur francais horse | France's harness racer has its own long tradition at Vincennes.
z | Pottok | pottok pony; basque pony; Pottok horse | A small Basque mountain pony that lives semi-wild on the slopes.
z | Jutland | jutland horse; jydsk; Jutland horse; jydsk horse | A Danish draft known for pulling brewery wagons in Copenhagen.
z | Frederiksborger | frederiksborg; Frederiksborger horse; frederiksborg horse | Denmark's royal riding horse supplied courts all over Europe.
z | Black Forest Horse | black forest; black forest coldblood; black forest chestnut; schwarzwalder kaltblut; schwarzwalder fuchs; black forest horse; black forest coldblood horse; black forest chestnut horse; schwarzwalder kaltblut horse; schwarzwalder fuchs horse | Dark chestnut coats and pale manes make this German logger striking.
z | Rhinelander | rheinland; rhineland; rhenish warmblood; Rhinelander horse; rheinland horse; rhineland horse; rhenish warmblood horse | This German sport horse shares its studbook area with the Westphalian.
z | Zweibrucker | zweibrucken; Zweibrucker horse; zweibrucken horse | A small German warmblood studbook with roots in a ducal stud.
z | Bavarian Warmblood | bavarian; Bavarian Warmblood horse; bavarian horse | Bavaria's sport horse grew out of the old Rottal farm horse.
z | Brandenburger | brandenburg; Brandenburger horse; brandenburg horse | A warmblood from the state around Berlin.
z | Mecklenburger | mecklenburg; Mecklenburger horse; mecklenburg horse | A northern German warmblood that spent decades in East Germany.
z | Hessian Warmblood | hessen; hessian; Hessian Warmblood horse; hessen horse; hessian horse | A regional German sport horse now folded into a larger registry.
z | Wurttemberger | wurttemberg; Wurttemberger horse; wurttemberg horse | Its home is Germany's old Marbach stud.
z | Murgese | Murgese horse | A black horse from the limestone hills of Puglia in southern Italy.
z | Maremmano | maremma; Maremmano horse; maremma horse | Italian cowboys ride it to work cattle in Tuscany.
z | Sorraia | Sorraia horse | A dun primitive horse of Portugal that some connect with ancient wild stock.
z | Garrano | garrano pony; Garrano horse | Wolves still hunt this wild-living pony in northern Portugal.
z | Alter Real | alter; Alter Real horse; alter horse | Portugal's royal riding school used this bay line of the Lusitano.
z | Menorquin | minorcan; Menorquin horse; minorcan horse | Black stallions rear through festival crowds on Menorca.
z | Carthusian | cartujano; carthusian spanish horse; Carthusian horse; cartujano horse | Monks kept this branch of the Andalusian pure.
z | Nonius | Nonius horse | A big bay Hungarian farm and carriage horse named for one French stallion.
z | Furioso | furioso-north star; north star; furioso north star; Furioso horse; furioso-north star horse; north star horse; furioso north star horse | Two English stallions gave this Hungarian riding horse its double name.
z | Gidran | Gidran horse | A chestnut Anglo-Arabian type from Hungary's state stud.
z | Kladruber | kladrub; kladruby horse; Kladruber horse; kladrub horse | Gray and black Czech carriage horses still serve ceremonies.
z | Don | russian don; don cossack horse; Don horse; russian don horse | Cossacks rode this hardy golden chestnut breed.
z | Budyonny | budenny; budennovsky; budyonnovsky; Budyonny horse; budenny horse; budennovsky horse; budyonnovsky horse | Soviet planners built this cavalry horse from Don and Thoroughbred lines.
z | Tersk | tersky; terskii; Tersk horse; tersky horse; terskii horse | A silvery Russian horse of Arabian type once popular in circuses.
z | Yakutian | yakut; yakut pony; Yakutian horse; yakut horse | Its shaggy coat lets it live outdoors in Siberian winters.
z | Kabardin | kabarda; kabardian; Kabardin horse; kabarda horse; kabardian horse | A Caucasus mountain horse known for sure footing.
z | Karabakh | Karabakh horse | Azerbaijan's golden mountain horse influenced several Russian breeds.
z | Turkoman | turkmene; turkmenian; turkmen; Turkoman horse; turkmene horse; turkmenian horse; turkmen horse | The extinct desert racer is an ancestor of the Akhal-Teke.
z | Yomud | iomud; Yomud horse; iomud horse | The Akhal-Teke overshadows this smaller desert relative.
z | Hokkaido Pony | dosanko; hokkaido; hokkaido washu; dosanko horse; hokkaido horse; hokkaido washu horse | Japan's most numerous native horse has a natural ambling gait.
z | Kiso | kiso pony; Kiso horse | The only native horse of Japan's main island.
z | Timor Pony | timor; timor horse | Small Indonesian ponies helped stock early Australia.
z | Kaimanawa | kaimanawa wild horse; Kaimanawa horse; kaimanawa horses | New Zealand's feral herd is far less known than the Brumby.
z | Australian Pony | australian riding pony | Welsh and Shetland blood went into this children's mount.
z | American Shetland | american shetland pony; american shetland-type pony; American Shetland horse | A leggier, flashier version of the original Shetland.
z | Quarter Pony | american quarter pony; quarter ponies | It is Quarter Horse type in a smaller package.
z | Polo Pony | argentine polo pony; polo argentino; argentine polo horse; polo argentino horse | It is a type of horse, not a pony, usually with Thoroughbred blood.
o | Dutch regional horse | NRPS | Older Dutch horses were largely replaced by the modern warmblood.
o | Boulonnais | boulonnais horse; white marble horse | A French draft so fine-skinned that people compare it to marble.
o | French regional draft | percheron-bourbonnais; bourbonnais; cob normand; french draft | Regional French drafts are known mainly to farmers and enthusiasts.
o | French regional horse or pony | auvergne; french saddle pony; poney francais de selle; auvergne horse; barraquand; vercors horse; french riding pony; poney francais de selle horse; barraquand horse | Lesser French riding horses and ponies rarely travel beyond France.
o | Danish regional horse | danish sport pony | Smaller Danish types rarely appear outside national shows.
o | German draft horse | saxon thuringian coldblood; saxony-thuringian heavy; schwarzwald horse; saxony-thuringian heavy horse | German drafts are overshadowed by the nation's sport horses.
o | German regional horse | saxon warmblood; altwurttemberger; arenberg-nordkirchen; german warmblood; rottaler; beberbeck; german sport horse; leutstettener; german classic pony; altwurttemberger horse; arenberg-nordkirchen horse; rottaler horse; beberbeck horse; leutstettener horse | Many German regions kept their own studbooks beside the famous names.
o | Italian regional horse | italian trotter; calabrese; purosangue orientale; siciliano; siciliano indigeno; samolaco; esperia pony; sarcidano; pentro; calabrese horse; cavallo romano della maremma laziale; indigenous sicilian; pentro horse; purosangue orientale horse; siciliano horse; siciliano indigeno horse; samolaco horse; sarcidano horse; cavallo romano della maremma laziale horse; indigenous sicilian horse | Italy has dozens of local horses, yet few riders can name even one.
o | Portuguese regional horse | portuguese sport horse; terceira pony; luso-arabe; luso-arabe horse | Portugal's sport crosses and island ponies are far less known than the Lusitano.
o | Spanish regional horse | marismeno; jaca navarra; spanish trotter; monchino; potoka; iberian horse; spanish sport horse; caballo de deporte espanol; basque mountain horse; navarrin; zapatero; spanish-norman; balearic horse; marismeno horse; jaca navarra horse; monchino horse; potoka horse; caballo de deporte espanol horse; navarrin horse; zapatero horse; spanish-norman horse | Spain's regional horses are eclipsed by the Andalusian.
o | Czech or Slovak horse | slovak warmblood; czech coldblood; norik of muran; bohemian-moravian belgian; czechoslovakian small riding pony; silesian noriker; muran noriker; norik of muran horse; bohemian-moravian belgian horse; silesian noriker horse; muran noriker horse | Smaller Czech and Slovak breeds are little known beyond the region.
o | Hucul | hutsul; hucul pony; hutul; carpathian pony; hutsul horse; hutsul pony; huzul; huculska; carpathian horse; hucul horse; hutul horse; huzul horse; huculska horse | A tough Carpathian mountain pony known mostly in eastern Europe.
o | Polish regional horse | sokolski; polish warmblood; polish coldblood; mazury; pozan; polish draft; sztumski; sokolka; poznan; masuren; polish heavy; polish halfbred horse; polish half-bred horse; felin pony; sokolski horse; mazury horse; pozan horse; sztumski horse; sokolka horse; poznan horse; masuren horse; polish heavy horse | Polish riding and draft breeds rarely appear on English lists.
o | Balkan regional horse | medimurje; croatian coldblood; slovenian coldblood; ljutomer trotter; serbian mountain pony; croatian warmblood; danube delta horse; romanian sporthorse; romanian saddle horse; medimurje horse; domestic mountain pony; romanian draft; danube horse; danubian; danubian horse; pleven; pleven horse; east bulgarian; bulgarian sport horse; rila horse; romanian warmblood; east bulgarian horse | Balkan breeds are mostly unknown beyond their own valleys.
o | Greek or Albanian horse | pindos pony; andravida; messara; peneia pony; zakynthos; thessalian; pindos; peneia; pinia; albanian; albanian horse; cretan horse; zakynthos horse; messara horse; albanian pony; andravida horse; rodope pony; georgaludiko; thessalian pony; thessalian horse; peneia horse; pinia horse; georgaludiko horse | Mainland and island horses of Greece and Albania are seldom named elsewhere.
o | Scandinavian work horse | northlands pony; norwegian warmblood; north swedish trotter; oland horse | Scandinavian work horses sit in the shadow of the Fjord.
o | Baltic regional horse | estonian draft; lithuanian heavy draft; estonian heavy draft; lithuanian heavy draught; lithuanian riding horse; estonian sport horse | Baltic horses are small in number and in fame.
o | Russian or Ukrainian horse | kustanair; strelets; strelets arab; kushum; novoolexandrian draught; novoaleksandrovsk draught; chernomor; kustanai; byelorussian harness; belarus harness horse; byelorussian harness horse; chernomor horse; voronezh coach horse; bityug; russian sport horse; kustanair horse; strelets arab horse; kushum horse; kustanai horse; bityug horse | Lesser Russian and Ukrainian breeds seldom left the region.
o | Siberian or Volga horse | bashkir horse; kalmyk; tuva; buryat; narym; priob; pechora; mezen; transbaikal; narym pony; kalmyk horse; buryat horse; zabaikal; new altai; ob horse; tuvan horse; bashkir pony; tushetian; tushuri; megrelian; tuva horse; tushetian horse; kuznet; minusin; karelian pony; narym horse; priob horse; pechora horse; mezen horse; transbaikal horse; zabaikal horse; new altai horse; tushuri horse; megrelian horse; kuznet horse; minusin horse | Many small native horses of Siberia and the Volga have only local fame.
o | Caucasian or Central Asian horse | karachai; anglo-kabarda; azerbaijan; azeri horse; qatgani; delibozi; deliboz; karachay; uzunyayla; anadolu pony; anadolu; karacabey; kurdish horse; kurdi; kurd horse; dareshuri; persian arabian; dareshouri; darashouri; turkish arab; hinis; canik; malakan; cukurova; tawleed; iranian horse; oriental horse; steppe horse; mugalzhar; karachai horse; anglo-kabarda horse; azerbaijan horse; qatgani horse; delibozi horse; deliboz horse; karachay horse; uzunyayla horse; anadolu horse; karacabey horse; kurdi horse; dareshuri horse; persian arabian horse; dareshouri horse; darashouri horse; turkish arab horse; canik horse; malakan horse; cukurova horse; mugalzhar horse | Horses of this wide region carried traders and armies for centuries.
o | Chinese regional horse | Guizhou Pony; heihe; datong; balikun; lijiang pony; chaidamu; sanhe; guizhou; baise; chakouyi; baise horse; lijiang; heihe horse; datong horse; balikun horse; chaidamu horse; ningqiang; yunnan pony; yunnan; jinzhou; jianchang; debao pony; debao; chinese pony; jielin; tieling; heilongjiang; keerqin; guangxi; sichuan pony; buohai; wenshan; zhongdian; sanhe horse; erlunchun; yanqi; shandan horse; shandan; guanzhong; guanzhong horse; yushu; yushu horse; guizhou horse; tengchong; tengchong horse; chakouyi horse; lijiang horse; ningqiang horse; yunnan horse; jinzhou horse; jianchang horse; debao horse; jielin horse; tieling horse; heilongjiang horse; keerqin horse; guangxi horse; buohai horse; wenshan horse; zhongdian horse; erlunchun horse; yanqi horse | China has many local horses that few outsiders can name.
o | Japanese or Korean native horse | nambu horse; dosanko pony | Japan and Korea protect a few small native horses.
o | Southeast Asian pony | gayoe; philippine horse; philippine pony; thai pony; vietnamese hmong horse; hmong horse; makassar pony; kuningan; baros pony; thai native horse; padang pony; vietnamese pony; cambodian pony; shan myinn; gayo; gayoe horse; kuningan horse; shan myinn horse; gayo horse | Southeast Asian and Indian island ponies rarely reach western stables.
o | South Asian country horse | indian half-bred; baluchi; hirzai; indian country-bred; bhutan pony; baluchi horse; kajlan; waziri; kakka; kachchhi-sindhi; hirzai horse; chummarti; nepalese pony; bhote ghoda; bhutani; nepali horse; morna; harna; heerzai; makra; jumli horse; indian half-bred horse; indian country-bred horse; kajlan horse; waziri horse; kakka horse; kachchhi-sindhi horse; chummarti horse; bhote ghoda horse; bhutani horse; morna horse; harna horse; heerzai horse; makra horse | Himalayan and Pakistani horses work steep trails far from show rings.
o | African regional horse | oromo; kundudo; selale; cape horse; calvinia; bale; borana; horro; kafa; ogaden; bhirum pony; western sudan pony; sudan country-bred; poney du logone; namaqua; south african warmblood; poney mousseye; sudanese country-bred; logone pony; kundudo horse; kirdi pony; kirdi; saan horse; somali pony; tawleed horse; tswana horse; kotokoli; koto-koli; gobir; bandiagara; torodi; bagzan; yagha; oromo horse; selale horse; calvinia horse; bale horse; borana horse; horro horse; kafa horse; ogaden horse; sudan country-bred horse; poney du logone horse; namaqua horse; poney mousseye horse; sudanese country-bred horse; kirdi horse; kotokoli horse; koto-koli horse; gobir horse; bandiagara horse; torodi horse; bagzan horse; yagha horse | African horses besides the Barb seldom make it onto lists.
o | Australian or New Zealand riding type | new zealand warmblood; australian draught; australian draft; new zealand sport horse; australian saddle pony; nz warmblood; australian miniature pony | Local riding types attract little notice abroad.
o | Other pony type | american walking pony; belgian riding pony; american sport pony; riding pony; british riding pony; miniature shetland; pony; british show pony; american miniature pony; show pony; miniature shetland horse | Newer pony registries and types blur into the older breeds.
o | Other sport horse registry | friesian heritage horse; austrian warmblood; luxembourg warmblood; finnish warmblood; italian warmblood; canadian sport horse; british sports horse; norwegian sport horse; swiss sport horse; lithuanian warmblood; estonian warmblood; british sport horse; warmblood cross; canadian sport | National and crossbred sport registries tend to merge in people's minds.
o | Camarillo White Horse | camarillo; american white; american creme; american albino; american white horse; american creme and white; camarillo horse; american creme horse; american albino horse; american creme and white horse | A small California family line became known in parades.
o | Latin American gaited horse | colombian horse | Smooth-moving small horses from Latin America get little attention.
o | AraAppaloosa | araappaloosa; arappaloosa; araloosa; ara-appaloosa; AraAppaloosa horse; araappaloosa horse; arappaloosa horse; araloosa horse; ara-appaloosa horse | Breeders crossed Arabians back into the spotted Appaloosa.
o | Abaco Barb | abaco; abaco spanish colonial horse; Abaco Barb horse; abaco horse | A Bahamian island herd of Spanish type that is now considered lost.
o | Single-Footing Horse | singlefoot; north american single-footing horse; single footer; singlefoot horse; single footer horse | Riders value a quick, even gait where one foot lands at a time.
o | Lundy Pony | lundy; lundy horse | A breeding experiment on an island in the Bristol Channel created it.
o | Groningen Horse | groningen; groninger; groningen horse; groninger horse | The heavier Dutch parent of the warmblood was saved from its last stallion.
o | Dutch Draft | dutch draught; dutch heavy draft; Dutch Draft horse; dutch draught horse; dutch heavy draft horse | A massive farm horse closely related to the Brabant.
o | Dutch Harness Horse | tuigpaard; tuigpaard horse | A high-stepping driving horse that is easily mistaken for a Hackney.
o | Poitevin | mulassier; poitevin mulassier; poitou horse; Poitevin horse; mulassier horse; poitevin mulassier horse | It was kept mainly to breed large mules with the Poitou donkey.
o | Auxois | auxois draft; Auxois horse; auxois draft horse | A Burgundy draft that shares blood with the Ardennes.
o | Trait du Nord | ardennais du nord; Trait du Nord horse; ardennais du nord horse | A heavy horse from northern France related to the Ardennes and Brabant.
o | Nivernais | Nivernais horse | A black French draft that was absorbed into the Percheron.
o | Henson | henson horse; Henson horse | A dun riding horse created in the marshes of the Somme in the 1970s.
o | Castillonnais | Castillonnais horse | A dark riding horse from the foothills of the Pyrenees.
o | Landais Pony | landais; landais horse | A rare pony from the forests and marshes of southwest France.
o | Corsican Horse | corsican; paganacciu; corsican horse; paganacciu horse | A mountain horse of Corsica that gained recognition only recently.
o | Schleswig Coldblood | schleswiger; schleswig; schleswig draft; Schleswig Coldblood horse; schleswiger horse; schleswig horse; schleswig draft horse | This medium draft from the Danish and German border resembles the Jutland.
o | Rhenish German Coldblood | rhenish; rhineland heavy draft; rhenish german draft; Rhenish German Coldblood horse; rhenish horse; rhineland heavy draft horse; rhenish german draft horse | A Rhineland farm horse bred from Belgian drafts.
o | East Friesian | ostfriesen; alt-oldenburger; East Friesian horse; ostfriesen horse; alt-oldenburger horse | The sheep breed is better known than this heavy German carriage horse.
o | Dulmen Pony | dulmen; dulmener; dulmen horse; dulmener horse | Wild ponies in Westphalia are rounded up once every year.
o | Senner | senne; Senner horse; senne horse | One of the oldest German riding breeds is close to extinction.
o | German Riding Pony | deutsches reitpony; german sport pony | A small German warmblood type made for young riders.
o | Aegidienberger | Aegidienberger horse | An Icelandic and Peruvian Paso cross with an easy gait.
o | Lehmkuhlen Pony | lehmkuhlener; lehmkuhlener horse | A very rare pony from northern Germany.
o | Bardigiano | bardigiano pony; Bardigiano horse | A bay mountain pony from the northern Apennines.
o | Salernitano | salerno; persano; Salernitano horse; salerno horse; persano horse | It was once a favored horse of the Italian cavalry.
o | Sella Italiano | italian saddle horse; italian saddlebred; Sella Italiano horse; italian saddlebred horse | Italy's modern sport horse gathers many regional lines.
o | Italian Heavy Draft | italian heavy draught; tpr; rapid heavy draft; Italian Heavy Draft horse; italian heavy draught horse; tpr horse; rapid heavy draft horse | A fast-trotting chestnut draft from the Venetian plains.
o | Giara Horse | giara; giara pony; giara horse | Small horses roam wild on a high plateau in Sardinia.
o | Neapolitan | napoletano; naples horse; Neapolitan horse; napoletano horse | An extinct Renaissance horse that helped found the Lipizzaner.
o | Monterufolino | monterufoli; monterufoli pony; Monterufolino horse; monterufoli horse | A tiny black Tuscan pony that was nearly lost.
o | Sanfratellano | Sanfratellano horse | A dark horse from the Nebrodi mountains of Sicily.
o | Tolfetano | tolfa; Tolfetano horse; tolfa horse | A hill horse from the country north of Rome.
o | Ventasso | ventasso horse; Ventasso horse | A light riding horse from the Emilian Apennines.
o | Catria | catria horse; Catria horse | A sturdy mountain horse from central Italy.
o | Mallorquin | majorcan; Mallorquin horse; majorcan horse | A rare black horse from the island of Mallorca.
o | Asturcon | asturian; asturian pony; Asturcon horse; asturian horse | A small black pony of northern Spain that was known to the Romans.
o | Losino | Losino horse | A black pony from the hills of Burgos in Spain.
o | Galician Pony | galician; faco galego; galician horse; faco galego horse | Village roundups each summer trim the manes of these wild ponies.
o | Retuerta | Retuerta horse | Marsh horses of Donana park are among Europe's oldest types.
o | Hispano-Breton | Hispano-Breton horse | Breton drafts crossed with local mares gave Spain this mountain horse.
o | Burguete | Burguete horse | A heavy horse of Navarre that is raised on mountain pasture.
o | Warlander | Warlander horse | A modern cross of the Friesian and Andalusian.
o | Kisber Felver | kisber; hungarian half-bred; Kisber Felver horse; kisber horse; hungarian half-bred horse | An elegant Hungarian sport horse with much Thoroughbred blood.
o | Hungarian Warmblood | hungarian sport horse; hungarian; Hungarian Warmblood horse; hungarian horse | It is Hungary's modern competition horse.
o | Murakozer | murakoz; mura horse; Murakozer horse; murakoz horse | A draft from the Mur River region that nearly disappeared.
o | Kinsky | equus kinsky; Kinsky horse; equus kinsky horse | A golden Bohemian sport horse created by a noble family.
o | Czech Warmblood | bohemian warmblood; Czech Warmblood horse; bohemian warmblood horse | The main riding horse of the Czech Republic.
o | Malopolski | malopolska; Malopolski horse; malopolska horse | A light Anglo-Arabian type from southern Poland.
o | Wielkopolski | wielkopolska; Wielkopolski horse; wielkopolska horse | Trakehner lines run strongly in this Polish warmblood.
o | Silesian | silesian horse; slaski; Silesian horse; slaski horse | Poland's heavy carriage horse is often black and very tall.
o | Bosnian Mountain Horse | bosnian pony; bosnian; bosnian horse | A pack pony that crossed the steep trails of the western Balkans.
o | Posavac | posavina horse; croatian posavina; Posavac horse; croatian posavina horse | A stout Croatian horse that grazes the Sava floodplains.
o | Skyros Pony | skyros; skyrian horse; skyrian; skyros horse | A tiny, rare Greek island pony compared with those on the Parthenon frieze.
o | Dole Gudbrandsdal | dole; dolehest; doele; Dole Gudbrandsdal horse; dole horse; dolehest horse; doele horse | This dark Norwegian farm horse resembles the Fell Pony.
o | North Swedish Horse | north swedish; nordsvensk; north swedish horse; nordsvensk horse | A forest worker so agile that it is also raced in harness.
o | Nordland | nordlandshest; lyngshest; lyngen horse; lyngen; Nordland horse; nordlandshest horse; lyngshest horse | Norway's smallest native horse comes from its far north.
o | Coldblood Trotter | scandinavian coldblood trotter; dole trotter; Coldblood Trotter horse; scandinavian coldblood trotter horse; dole trotter horse | Norway and Sweden race this heavier native trotter.
o | Estonian Native | estonian; estonian horse; estonian pony; klepper; estonian klepper; Estonian Native horse; klepper horse; estonian klepper horse | A small horse kept going by farmers on Estonia's islands.
o | Tori | tori horse; Tori horse | An Estonian farm horse descended from one Norfolk-type stallion.
o | Latvian | latvian warmblood; Latvian horse; latvian warmblood horse | A Latvian riding and harness breed with many German ancestors.
o | Zemaitukas | samogitian; zemaitukai; zhmud; Zemaitukas horse; samogitian horse; zemaitukai horse; zhmud horse | Lithuania's old war pony was nearly wiped out twice.
o | Vladimir Heavy Draft | vladimir; vladimir draft; Vladimir Heavy Draft horse; vladimir horse; vladimir draft horse | Shires and Clydesdales helped create this bay Russian draft.
o | Russian Heavy Draft | russian draft; Russian Heavy Draft horse; russian draft horse | A small, quick Russian draft that is also kept for milk.
o | Soviet Heavy Draft | soviet draft; Soviet Heavy Draft horse; soviet draft horse | Belgian blood gave the former Soviet Union its big farm horse.
o | Orlov-Rostopchin | rostopchin; russian saddle horse; russian riding horse; Orlov-Rostopchin horse; rostopchin horse | A black Russian saddle horse rebuilt from a handful of animals.
o | Ukrainian Riding Horse | ukrainian saddle horse; ukrainian warmblood; ukrainian warmblood horse | A sport horse founded after the Second World War.
o | Vyatka | Vyatka horse | A small forest horse from Russia's Kirov region.
o | Altai | altai pony; Altai horse | Mountain herders of southern Siberia rely on it.
o | Karabair | Karabair horse | Uzbek riders use it for the rough game of kokpar.
o | Lokai | Lokai horse | Tajikistan's mountain riding horse sometimes has a curly coat.
o | Kazakh | jabe; adaev; Kazakh horse; jabe horse; adaev horse | Nomads of the steppe kept it for riding, meat and milk.
o | Kyrgyz | kirgiz; novokirghiz; Kyrgyz horse; kirgiz horse; novokirghiz horse | A highland horse for herders at great altitude.
o | Nisean | Nisean horse | Ancient Persia's royal horse vanished in the Middle Ages.
o | Ferghana | heavenly horse; dayuan horse; blood-sweating horse; Ferghana horse | China once went to war to obtain these heavenly horses.
o | Guoxia | guoxia pony; chinese guoxia; Guoxia horse; chinese guoxia horse | China's tiny fruit tree pony was thought extinct until 1981.
o | Yili | ili horse; ili; Yili horse | Russian trotters and Kazakh ponies went into this Xinjiang breed.
o | Tibetan Pony | tibetan; tibet pony; tibetan horse | High-altitude genes help it work where the air is thin.
o | Riwoche | riwoche pony; Riwoche horse | A small dun Tibetan horse that amazed explorers in 1995.
o | Hequ | hequ horse; Hequ horse; nangchen horse | It comes from the grasslands near the bend of the Yellow River.
o | Misaki | misaki pony; Misaki horse | Wild horses at a southern Japanese cape are a national monument.
o | Yonaguni | yonaguni pony; Yonaguni horse | It lives on Japan's westernmost island.
o | Noma | noma pony; Noma horse | Japan's smallest native horse once carried goods on hill farms.
o | Miyako | miyako pony; Miyako horse | This Okinawan island pony is down to a few dozen.
o | Tokara | tokara pony; Tokara horse | A small dark pony from islands south of Kyushu.
o | Taishu | taishuh; tsushima horse; Taishu horse; taishuh horse | It takes its name from the old province on Tsushima.
o | Jeju Horse | jeju; jeju pony; cheju; jeju horse; cheju horse | Korea protects this small island horse as a natural monument.
o | Java Pony | java; java horse | It pulls taxis and carts in the Indonesian heat.
o | Sumba Pony | sumba; sandalwood pony; sandalwood; sumba horse; sandalwood horse | Riders throw spears from its back in a yearly festival.
o | Sumbawa Pony | sumbawa; sumbawa horse | Children race these small ponies on Sumbawa.
o | Batak Pony | batak; deli pony; deli; batak horse; deli horse | A Sumatran pony improved with Arabian blood.
o | Bali Pony | bali; bali horse | A primitive-looking pack pony of Bali.
o | Manipuri Pony | manipuri; manipuri horse | The first polo ponies came from this northeastern Indian state.
o | Burmese Pony | burma pony; burmese; shan pony; shan; burmese horse; shan horse | Hill tribes of the Shan states bred this pack pony.
o | Spiti | spiti pony; Spiti horse | A small Himalayan pack horse named for a cold desert valley.
o | Bhutia | bhotia; bhotia pony; bhutia pony; Bhutia horse; bhotia horse | It carries loads in Sikkim and Darjeeling.
o | Zaniskari | zanskari; zaniskari pony; Zaniskari horse; zanskari horse | Ladakh's mountain horse works at extreme altitude.
o | Deccani | bhimthadi; Deccani horse; bhimthadi horse | Maratha cavalry rode this small horse of the Deccan plateau.
o | Unmol | unmol horse; Unmol horse | Its name means priceless in the languages of Punjab.
o | Boerperd | cape boerperd; boer horse; historical boerperd; Boerperd horse; cape boerperd horse; historical boerperd horse | South Africa's farm and commando horse served in the Boer War.
o | Nooitgedacht Pony | nooitgedacht; nooitgedachter; nooitgedacht horse; nooitgedachter horse | A government farm in South Africa created it from Basuto stock.
o | Basuto Pony | basotho pony; basuto; lesotho pony; basuto horse | Lesotho's riders depend on this tough mountain pony.
o | Vlaamperd | Vlaamperd horse | A black South African carriage horse based on Friesian imports.
o | Namib Desert Horse | namib horse; namib | Feral horses drink from one well in a Namibian desert.
o | Dongola | dongola pony; Dongola horse | A Nile valley horse with a strongly curved face.
o | Abyssinian | ethiopian horse; Abyssinian horse | Some individuals of this Ethiopian horse have swirled coats.
o | British Spotted Pony | spotted pony; british spotted; british spotted horse | Spots in all patterns define this small British breed.
o | Friesian Sporthorse | friesian cross; friesian sport horse; friesian cross horse | Friesians are crossed with lighter breeds for dressage and driving.
o | Arabo-Friesian | arabo friesian; Arabo-Friesian horse; arabo friesian horse | Dutch breeders added Arabian blood for endurance.
o | Moriesian | Moriesian horse | A planned cross of the Morgan and Friesian.
o | Georgian Grande | georgian; Georgian Grande horse; georgian horse | Saddlebreds crossed with drafts revive an older, heavier look.
o | Drum Horse | drumhorse; american drum horse | It is modeled on the huge horses that carry kettledrums in royal parades.
o | Spotted Draft Horse | spotted draft; north american spotted draft; north american spotted draft horse; pinto draft; spotted draft horse; pinto draft horse | Pinto color on a heavy frame appeals to American hitch drivers.
o | Cayuse | cayuse pony; cayuse indian pony; Cayuse horse | An old northwestern American pony whose name became slang for any small horse.
o | Canadian Warmblood | Canadian Warmblood horse | Many imported European lines feed this national studbook.
o | British Warmblood | British Warmblood horse | Britain's studbook for modern dressage and jumping horses.
o | Australian Warmblood | australian sport horse; Australian Warmblood horse | European sires on local mares founded this sport registry.
o | Galiceno | galiceno pony; Galiceno horse | Mexico's small gaited horse is an early Spanish descendant.
o | Puerto Rican Paso | puerto rican paso fino; pure puerto rican paso fino; Puerto Rican Paso horse; puerto rican paso fino horse; pure puerto rican paso fino horse | The island's own strain of paso horse has a separate standard.
o | Trocha | colombian trocha; colombian criollo; trote y galope; Trocha horse; colombian trocha horse; colombian criollo horse; trote y galope horse | A Colombian gait that gave its name to a class of horse.
q | Marwari | marwari horse; marwadi; malani; marwari horses; marwadi horse; malani horse | This Indian breed has ears that curve inward until the tips nearly meet, and exports have been restricted for decades.
x | Palomino | buckskin; bay; chestnut; pinto; grullo; roan; gray; grey; cremello; perlino; sorrel; dun; black; skewbald; piebald; white horse | That is a coat color or pattern found in many breeds.
x | Mule | hinny; donkey; zebra; burro; zonkey; ass; jackass; mammoth donkey; miniature donkey; mammoth jack | That is a different equid or a hybrid, not a horse breed.
`),
  prompt("pig-infectious-disease", "An infectious disease of pigs", "Viral, bacterial, parasitic or fungal. The pathogen's name counts.", `
h | African swine fever | ASF; ASFV; african swine fever virus; warthog fever | Outbreaks across Asia and Europe have made this deadly virus front-page news.
h | Porcine reproductive and respiratory syndrome | PRRS; PRRSV; blue ear disease; mystery swine disease; blue ear; blue-eared pig disease; mystery pig disease; PRRS virus; porcine arterivirus | It is the most talked-about production disease in North American herds.
h | Swine influenza | swine flu; H1N1; influenza; flu; influenza A; swine influenza virus; H3N2; hog flu; influenza A virus; IAV-S; H1N2; IAV; SIV | A 2009 human pandemic made its name known to everyone.
h | Foot and mouth disease | FMD; hoof and mouth disease; foot and mouth; FMDV; aphthous fever; hoof and mouth; foot-and-mouth disease virus | The blistering disease that shuts down trade is known far beyond pig practice.
p | Erysipelas | diamond skin disease; erysipelothrix; erysipelothrix rhusiopathiae; swine erysipelas; diamond skin; diamonds | Raised diamond-shaped skin marks make it a favorite exam photograph.
m | Classical swine fever | hog cholera; CSF; CSFV; swine fever; classical swine fever virus; european swine fever; cholera | The United States eradicated it in the 1970s, so many know only the old name hog cholera.
m | Porcine epidemic diarrhea | PED; PEDV; porcine epidemic diarrhea virus; PED virus | A wave of piglet deaths in 2013 put it on the American map.
m | Transmissible gastroenteritis | TGE; TGEV; transmissible gastroenteritis virus; porcine respiratory coronavirus; PRCV; transmissible gastroenteritis of swine | The older coronavirus cause of watery diarrhea is now overshadowed by PED.
m | Pseudorabies | aujeszky's disease; aujeszkys; PRV; suid herpesvirus 1; mad itch; pseudorabies virus; ADV; aujeszky's; porcine herpesvirus; suid alphaherpesvirus 1 | Despite the name, this herpesvirus is unrelated to rabies and still infects feral swine.
m | Porcine circovirus | PCV2; circovirus; PMWS; postweaning multisystemic wasting syndrome; porcine circovirus associated disease; PCVAD; porcine circovirus type 2; circovirus disease; PCV3; porcine circovirus disease; PCVD; postweaning wasting; porcine circovirus 2 | Vaccination works so well that wasting pigs are now less common.
m | Swine dysentery | brachyspira; brachyspira hyodysenteriae; bloody scours; bloody diarrhea; brachyspira hampsonii; black scours | Mucus and blood in finishing pigs point to this spirochete of the colon.
m | Enzootic pneumonia | mycoplasma hyopneumoniae; mycoplasma; mycoplasma pneumonia; mycoplasmal pneumonia; mycoplasmosis; m hyo; porcine enzootic pneumonia; MHP | A dry, lingering cough in growing pigs is so common that it is almost expected.
m | Atrophic rhinitis | bordetella; bordetella bronchiseptica; toxigenic pasteurella multocida; progressive atrophic rhinitis; bordetellosis; twisted snout | Crooked snouts make it memorable, although modern herds see far less of it.
m | Salmonellosis | salmonella; salmonella choleraesuis; paratyphoid; salmonella typhimurium; swine paratyphoid; septicemic salmonellosis | Pigs get both gut and bloodstream forms, and it matters for food safety.
m | Colibacillosis | E. coli; ecoli; escherichia coli; E coli infection; postweaning diarrhea; e coli diarrhea; coliform; white scours; ETEC; weaner diarrhea; e coli scours; enteric colibacillosis; post-weaning diarrhea | Diarrhea in newborn and freshly weaned pigs usually brings this germ to mind.
m | Trichinellosis | trichinosis; trichinella; trichinella spiralis | Generations were told to cook pork well because of this muscle worm.
m | Brucellosis | brucella; brucella suis; swine brucellosis | It causes abortion and infertility, and feral hogs can pass it to hunters.
m | Leptospirosis | lepto; leptospira; leptospira pomona; leptospira bratislava; leptospira interrogans | Late abortions and weak piglets are the usual herd signs.
m | Porcine parvovirus | parvovirus; parvo; SMEDI; PPV; porcine parvovirus infection; mummified fetuses; stillbirth mummification embryonic death and infertility; porcine parvo | It causes mummified piglets rather than diarrhea, unlike the dog virus.
m | Pneumonia | bacterial pneumonia; respiratory disease; porcine respiratory disease complex; PRDC; bronchopneumonia; viral pneumonia; swine respiratory disease | A broad answer, since most cases involve several germs at once.
m | Mange | sarcoptic mange; scabies; sarcoptes; sarcoptes scabiei; demodectic mange; demodex; mites; demodex phylloides; mange mites; sarcoptes scabiei var suis | Itchy, crusty ears are typical, and pet pigs are frequent patients.
m | Tetanus | lockjaw; clostridium tetani | Dirty castration wounds are the usual route in young pigs.
m | Internal parasites | worms; parasites; gastrointestinal parasites; intestinal worms; parasitism; intestinal parasites; endoparasites; helminths; nematodes | A general answer that covers several common worms.
m | Infectious diarrhea | diarrhea; scours; piglet scours; piglet diarrhea; neonatal diarrhea; neonatal scours; enteritis; infectious enteritis; bacterial enteritis; viral enteritis; gastroenteritis; colitis | Scours in young pigs has many infectious causes, so this is the broad answer.
z | Actinobacillus pleuropneumonia | APP; porcine pleuropneumonia; actinobacillus pleuropneumoniae; pleuropneumonia; contagious pleuropneumonia; haemophilus pleuropneumoniae; swine pleuropneumonia | Finishing pigs may die suddenly with bloody froth at the nose.
z | Glasser's disease | glaesserella parasuis; haemophilus parasuis; HPS; glassers; glasser disease; glaesser's disease; polyserositis; haemophilus; fibrinous polyserositis; glaesserella; glaesser disease; glassers disease; H parasuis; porcine polyserositis | The germ's name change left many people unsure what to call it.
z | Streptococcus suis infection | strep suis; streptococcus suis; S suis; streptococcosis; strep; strep suis meningitis; streptococcal infection; streptococcus | Paddling nursery pigs suggest it, and it can cause deafness in people.
z | Porcine proliferative enteropathy | ileitis; lawsonia; lawsonia intracellularis; porcine intestinal adenomatosis; proliferative enteropathy; proliferative hemorrhagic enteropathy; garden hose gut; PPE; proliferative ileitis; porcine proliferative enteritis; PHE; PIA | Pig farmers just say ileitis, so the formal name can slip away.
z | Greasy pig disease | exudative epidermitis; staphylococcus hyicus; staph hyicus; greasy pig; staphylococcus | A dark, greasy skin coat on young pigs gives it a perfect nickname.
z | Edema disease | shiga toxin E. coli; bowel edema; gut edema; STEC; edema disease of swine; e coli edema disease; enterotoxemic colibacillosis | Puffy eyelids and staggering follow weaning, caused by an E. coli toxin.
z | Clostridial enteritis | clostridium perfringens; clostridium perfringens type C; clostridium; clostridial disease; necrotic enteritis; clostridium perfringens type A; enterotoxemia; clostridial enterotoxemia; necrotizing enteritis; clostridial infection | Bloody diarrhea in piglets only days old is the severe form.
z | Vesicular stomatitis | VSV; VS; vesicular stomatitis virus | It looks the same as foot-and-mouth disease until a lab says otherwise.
z | Swine vesicular disease | SVD; SVDV; swine vesicular disease virus | Another blistering look-alike, seen in Europe and now rarely reported.
z | Seneca Valley virus | senecavirus; senecavirus A; SVA; seneca valley virus disease; SVV; swine idiopathic vesicular disease; seneca virus | Blisters on market hogs trigger foreign disease investigations in the United States.
z | Rotavirus | rotaviral enteritis; rotavirus infection; porcine rotavirus; rotavirus A; rotavirus C; rotavirus diarrhea | Common in piglets everywhere, though other causes of scours get named first.
z | Porcine deltacoronavirus | PDCoV; deltacoronavirus; swine deltacoronavirus; coronavirus; swine coronavirus; porcine coronavirus; coronaviral enteritis; porcine delta coronavirus | It resembles PED but is usually less severe.
z | Hemagglutinating encephalomyelitis | vomiting and wasting disease; porcine hemagglutinating encephalomyelitis; PHEV; hemagglutinating encephalomyelitis virus; vomiting and wasting syndrome | Most herds are quietly immune, so the disease appears only now and then.
z | Nipah virus | nipah; barking pig syndrome; porcine respiratory and encephalitis syndrome; nipah virus infection; henipavirus | Malaysian pig farms linked bats to fatal human encephalitis in 1998 and 1999.
z | Japanese encephalitis | JE; JEV; japanese encephalitis virus; japanese B encephalitis | Pigs amplify the virus for mosquitoes, as Australia learned in 2022.
z | Ascariasis | roundworm; ascaris; ascaris suum; roundworms; milk spot liver; large roundworm; milk spots; ascarids; ascarid; ascarid infection | Wandering larvae scar the liver with white milk spots.
z | Whipworm | trichuris; trichuris suis; whipworms; trichuriasis; trichurosis | Bloody diarrhea from this worm can be mistaken for swine dysentery.
z | Coccidiosis | isospora suis; cystoisospora suis; coccidia; eimeria; neonatal coccidiosis; isospora; cystoisospora | Suspect it in one- to two-week-old piglets whose scours ignore antibiotics.
z | Cryptosporidiosis | cryptosporidium; crypto; cryptosporidium parvum; cryptosporidium suis | It is more familiar as a calf scours germ.
z | Toxoplasmosis | toxoplasma; toxoplasma gondii; toxo | Most infected pigs look normal, while undercooked pork remains a human risk.
z | Cysticercosis | taenia solium; pork tapeworm; pork measles; tapeworm; taenia; cysticercus cellulosae; porcine cysticercosis; tapeworms | Pigs carry the larval cysts and people carry the adult tapeworm.
z | Lungworm | metastrongylus; lungworms; metastrongylosis; metastrongylus apri; metastrongylus elongatus | Pigs must eat an earthworm to catch it, so indoor herds rarely do.
z | Lice | hog louse; haematopinus suis; louse; pediculosis; haematopinus; swine louse | The hog louse is big enough to see across a pen.
z | Ringworm | dermatophytosis; microsporum nanum; trichophyton; microsporum; dermatophyte; trichophyton verrucosum | Brown, spreading rings seldom itch and are easy to miss on dirty pigs.
z | Swinepox | swine pox; pox; poxvirus; swinepox virus; swine poxvirus; pig pox; suipoxvirus | Lice help spread this usually mild skin virus.
z | Anthrax | bacillus anthracis | Pigs resist it better than cattle and may show only a swollen throat.
z | Tuberculosis | TB; mycobacterium avium; mycobacterium bovis; mycobacteriosis; swine tuberculosis; avian tuberculosis; mycobacterium | It usually turns up at slaughter as abnormal neck lymph nodes.
z | Pasteurellosis | pasteurella; pasteurella multocida; pneumonic pasteurellosis; septicemic pasteurellosis | This germ tends to finish the job another lung infection started.
z | Listeriosis | listeria; listeria monocytogenes | Much more a ruminant diagnosis than a pig one.
z | Yersiniosis | yersinia; yersinia enterocolitica; yersinia pseudotuberculosis | Pigs carry it in the throat, mainly a food safety concern.
z | Campylobacteriosis | campylobacter; campylobacter coli; campylobacter jejuni | Most pigs carry it without illness, so it rarely gets called a pig disease.
z | Hepatitis E | HEV; hepatitis E virus; swine hepatitis E | Infected pigs look healthy, but undercooked liver can sicken people.
z | Methicillin-resistant staph | MRSA; livestock-associated MRSA; staphylococcus aureus; staph; LA-MRSA; staph infection; MRSA CC398; ST398; methicillin-resistant staphylococcus aureus | Pig farmers can carry a livestock strain in their noses.
z | Abscess | trueperella; arcanobacterium pyogenes; trueperella pyogenes; tail biting infection; abscesses; pyemia; jowl abscess; streptococcus porcinus; actinomyces pyogenes; actinomycosis; actinobacillosis; pyobacillosis; tail biting abscess; streptococcal lymphadenitis; porcine strangles; strangles; actinomyces; arcanobacterium; cervical lymphadenitis; cervical abscess | Tail bites and fight wounds let bacteria seed the spine and joints.
z | Arthritis | joint ill; infectious arthritis; septic arthritis; polyarthritis; streptococcal arthritis; navel ill; streptococcus dysgalactiae | Lameness has many infectious causes, but most people think of the lungs and gut first.
z | Mastitis | mastitis metritis agalactia; MMA; postpartum dysgalactia syndrome; PPDS; mastitis-metritis-agalactia; coliform mastitis; postparturient dysgalactia syndrome; farrowing fever | Hot, hard udders after farrowing leave piglets hungry.
z | Cystitis and pyelonephritis | actinobaculum suis; eubacterium suis; cystitis; pyelonephritis; actinotignum suis; corynebacterium suis; porcine cystitis-pyelonephritis complex; urinary tract infection; UTI; actinobaculum | Sow bladder infections can kill suddenly and are easily overlooked.
z | Actinobacillus suis infection | actinobacillus suis; actinobacillus equuli; actinobacillus; A suis | It kills healthy-looking pigs quickly and may resemble erysipelas.
z | Eperythrozoonosis | mycoplasma suis; eperythrozoon suis; eperythrozoon; ictero-anemia; hemotropic mycoplasma; mycoplasma haemosuis; eperythrozoon parvum; infectious anemia of pigs | This red cell parasite has been renamed, so textbooks disagree on its title.
z | Ear necrosis | necrotic ear syndrome; ear tip necrosis; porcine ear necrosis syndrome; fusobacterium necrophorum; necrotic rhinitis; bull nose; necrobacillosis; bullnose; oral necrobacillosis; fusobacterium | Bacteria invade bitten or damaged tissue on the ears and snout.
z | Rabies | rabies virus; lyssavirus | Pigs are susceptible like any mammal but are seldom reported.
z | Giardiasis | giardia; giardia duodenalis | Pigs can shed it without illness, so it stays off most lists.
z | Aspergillosis | aspergillus | Moldy bedding is the source of this uncommon fungal infection.
z | Fungal infection | mycosis; fungal disease; zygomycosis; mucormycosis | Pig fungal disease mostly means ringworm, so internal forms are easy to forget.
z | Mycoplasma hyorhinis | m hyorhinis; mycoplasmal polyserositis; mycoplasma polyserositis | It inflames chest linings and joints in nursery pigs, a different disease from enzootic pneumonia.
z | Mycoplasma hyosynoviae | m hyosynoviae; mycoplasma arthritis; mycoplasmal arthritis | Sudden lameness in finishing pigs is its usual sign.
z | Clostridioides difficile infection | clostridium difficile; clostridioides difficile; C difficile; c diff | In pigs it mostly affects newborns during the first week of life.
z | Malignant edema | clostridium septicum; gas gangrene; clostridial myositis | Bacteria from soil enter wounds or injection sites and swell the tissue.
z | Swine acute diarrhea syndrome | SADS; SADS-CoV; swine enteric alphacoronavirus | A bat-related coronavirus that struck piglets in southern China in 2016 and 2017.
z | Porcine dermatitis and nephropathy syndrome | PDNS | Purple skin patches and swollen kidneys can look like classical or African swine fever.
z | Meningitis | bacterial meningitis; streptococcal meningitis; strep meningitis | Paddling piglets with fever are usually blamed on Streptococcus suis.
z | Metritis | endometritis; uterine infection | Bad-smelling discharge after farrowing may come with poor milk supply.
z | Osteomyelitis | spinal abscess; discospondylitis; vertebral abscess; bone infection | Bitten tails can seed the spine and leave a pig unable to stand.
o | Nodular worm | oesophagostomum; oesophagostomiasis; oesophagostomum dentatum; nodular worms | Small bumps in the bowel wall mark where its larvae rest.
o | Threadworm | strongyloides; strongyloides ransomi; strongyloidosis; threadworms | Piglets can get larvae in their first milk.
o | Kidney worm | stephanurus; stephanurus dentatus; swine kidney worm; stephanuriasis | It is a worm of warm climates and outdoor pigs with a wandering life cycle.
o | Thorny-headed worm | macracanthorhynchus; macracanthorhynchus hirudinaceus; acanthocephalan; thorny headed worm; spiny-headed worm | Beetle grubs carry this hook-nosed worm to rooting pigs.
o | Stomach worm | hyostrongylus; hyostrongylus rubidus; red stomach worm; ascarops; physocephalus; thin sow syndrome; stomach worms; hyostrongylosis; gnathostoma; simondsia | Thin outdoor sows are the usual hosts.
o | Balantidiasis | balantidium; balantidium coli; balantioides coli; neobalantidium coli; ciliate | Pigs carry this large ciliate harmlessly most of the time.
o | Sarcocystosis | sarcocystis; sarcocystis suihominis; sarcosporidiosis; sarcocystis miescheriana | Its muscle cysts are usually noticed only under a microscope.
o | Trypanosomiasis | trypanosoma; trypanosoma suis; trypanosoma simiae; nagana | Insect- and tick-borne blood parasites affect pigs mainly in the tropics.
o | Porcine teschovirus | teschen disease; talfan disease; teschovirus; teschovirus encephalomyelitis; PTV; enterovirus encephalomyelitis; polioencephalomyelitis; porcine enterovirus; enterovirus; sapelovirus; porcine teschovirus encephalomyelitis; porcine sapelovirus; talfan; teschen | Two villages far apart gave their names to its severe and mild forms.
o | Encephalomyocarditis | EMC; EMCV; encephalomyocarditis virus; encephalomyocarditis virus infection | Rodents spread this virus, which can stop a young pig's heart.
o | Atypical porcine pestivirus | congenital tremor; APPV; shaking pigs; myoclonia congenita; dancing pigs; shaker pigs; congenital tremors; pestivirus; shaking pig disease; shaking pig syndrome; shaking piglets | The virus behind newborn shaker pigs was identified only in recent years.
o | Bungowannah virus | porcine myocarditis syndrome; bungowannah; porcine myocarditis; pestivirus F | Named after an Australian property, it caused stillbirths there in 2003.
o | Porcine cytomegalovirus | inclusion body rhinitis; cytomegalovirus; PCMV; suid herpesvirus 2; porcine roseolovirus | It gained attention when it was found in the first pig heart transplanted into a person.
o | Vesicular exanthema of swine | VES; vesicular exanthema; VESV; san miguel sea lion virus; vesicular exanthema virus | Eradicated in the 1950s, it probably came from marine animals.
o | Menangle virus | menangle; menangle virus infection | Bat viruses surprised Australian and Philippine pig producers.
o | Porcine sapovirus | sapovirus; norovirus; torovirus; kobuvirus; porcine kobuvirus; caliciviral enteritis; calicivirus | Modern gene testing finds many gut viruses with unclear importance.
o | Bovine viral diarrhea | BVD; BVDV; border disease; ruminant pestivirus; bovine viral diarrhea virus | Pigs housed near cattle can catch it and confuse swine fever tests.
o | Spirochetal colitis | porcine intestinal spirochetosis; brachyspira pilosicoli; intestinal spirochetosis; porcine colonic spirochetosis; colonic spirochetosis; spirochaetosis; treponema; ear spirochetosis | A milder relative of swine dysentery causes loose, cement-like manure.
o | Chlamydiosis | chlamydia; chlamydia suis; chlamydophila; chlamydia abortus; chlamydial infection | Pigs often carry it with few signs.
o | Q fever | coxiella; coxiella burnetii; coxiellosis | Ruminants matter far more, but pigs can be infected.
o | Melioidosis | burkholderia pseudomallei; burkholderia; pseudomonas pseudomallei | Tropical soil bacteria leave surprise abscesses at slaughter.
o | Enterococcal enteritis | enterococcus; enterococcus durans; enterococcus hirae; enterococcus villorum | Bacteria carpet the piglet gut, yet the damage looks slight.
o | Botulism | clostridium botulinum | Pigs are unusually resistant to this toxin.
o | Candidiasis | thrush; candida; candida albicans | Yeast takes hold mainly in weak piglets on antibiotics.
o | Pneumocystis pneumonia | pneumocystis; pneumocystis carinii; pneumocystosis; pneumocystis suis | An opportunist seen mostly when another disease has weakened immunity.
o | Myiasis | screwworm; new world screwworm; fly strike; maggots; screwworms; flystrike; cochliomyia hominivorax; cochliomyia; chrysomya | Fly larvae in wounds threaten outdoor pigs in warm regions.
o | Fascioliasis | liver fluke; fasciola hepatica; fasciola; alaria; sparganosis; schistosomiasis | Flukes and tapeworm cysts in pigs are mostly slaughterhouse discoveries.
o | Reston virus | reston ebola; reston ebolavirus; ebola reston; ebola; ebola virus; ebolavirus | Philippine pigs surprised the world in 2008 by carrying this ebolavirus.
o | Rinderpest | cattle plague; rinderpest virus | Cattle were its main victims, but some Asian pigs could be infected before it was eradicated.
o | Getah virus | getah | A mosquito-borne virus that has killed piglets in parts of Asia.
o | Torque teno virus | torque teno sus virus; TTV; TTSuV; anellovirus; torque teno | It is found in most herds, and its importance is still unclear.
o | Tularemia | francisella tularensis; francisella | Feral swine show evidence of exposure more often than domestic pigs show disease.
o | Echinococcosis | hydatid disease; echinococcus; echinococcus granulosus; hydatid cyst; hydatidosis | Pigs carry hydatid cysts from a dog tapeworm, mostly found at slaughter.
o | Babesiosis | babesia; babesia trautmanni; piroplasmosis | A tick-borne red cell parasite of pigs in Africa and southern Europe.
o | Nocardiosis | nocardia | Soil bacteria rarely cause abscesses in pigs.
o | Porcine astrovirus | astrovirus | Gene tests find it in healthy and sick pigs alike, and one type affects the brain.
o | Porcine adenovirus | adenovirus | It is common and usually silent, so few people name it.
o | Reovirus | orthoreovirus | Its name sums up how often it is found without a disease to match.
o | Clostridium novyi | clostridium novyi infection; sudden sow death; black liver | Sows die suddenly and bloat fast, with a liver full of gas bubbles.
q | Blue eye disease | porcine rubulavirus; blue eye; porcine orthorubulavirus; la piedad michoacan mexico virus; LPMV; rubulavirus; la piedad michoacan paramyxovirus | Reported only in Mexico, this paramyxovirus can turn a pig's corneas cloudy blue.
x | Porcine stress syndrome | PSS; malignant hyperthermia; gastric ulcers; splay leg; salt poisoning; iron deficiency; mulberry heart disease; water deprivation; pityriasis rosea; stomach ulcers; splayleg; vitamin E deficiency; sodium ion toxicosis | That is genetic, nutritional or management-related, not an infection.
x | Equine infectious anemia | canine parvovirus; marek's disease; feline leukemia; coggins | That belongs to another species.
`),
  prompt("animal-pain-drug", "A drug used for pain in animals", "Any species. Painkillers, local anesthetics, arthritis drugs and add-on pain drugs count, by generic, brand or class name.", `
h | Carprofen | rimadyl; novox; vetprofen; carprieve; quellin; rovera; levafen; carprovet; norocarp; canidryl | Rimadyl is the brand many dog owners know by heart.
h | Meloxicam | metacam; loxicom; orocam; meloxidyl; mobic; rheumocam; meloxicam SR; inflacam; petcam; loxicom oral; ostilox | It is used across many species, from dogs to dairy cows and rabbits.
h | Gabapentin | neurontin; gaba; bonqat; gabapentinoid; gabapentinoids | It has become the routine add-on for nerve pain and calm vet visits.
h | Buprenorphine | simbadol; buprenex; bup; vetergesic; zorbium; buprecare; buprenorphine SR; ethiqa XR; ethiqa; temgesic; butrans; buprenodale; bupredyne | Squirted into a cat's cheek pouch, it is a feline favorite.
h | Morphine | duramorph; morphine sulfate; astramorph; infumorph; MS contin | The original opioid remains the yardstick for all the others.
p | Ketamine | ketaset; vetalar; ketavet; ketamine CRI; NMDA antagonist; ketalar; NMDA receptor antagonist | Known as an anesthetic, it is the clever choice because small amounts also dampen pain pathways.
m | Phenylbutazone | bute; butazolidin; equipalazone; phenylbutazone paste; butatron; equizone; phenylbute; butequine | Horse people reach for bute the way others reach for aspirin.
m | Flunixin | banamine; flunixin meglumine; prevail; finadyne; banamine transdermal; flunazine; vetameg; flunixamine; finadyne transdermal | It is the go-to drug for colic pain in horses.
m | Firocoxib | previcox; equioxx; firox | A COX-2 selective drug sold separately for dogs and horses.
m | Deracoxib | deramaxx; doxidyl; deracoxib chewable | It was the first coxib approved for dogs in the United States, but it now competes with many others.
m | Robenacoxib | onsior; robenacoxib injection | One of the few anti-inflammatories cleared for cats, although only for a few days in the United States.
m | Grapiprant | galliprant; piprant; EP4 antagonist; EP4 receptor antagonist; piprants | It blocks one prostaglandin receptor instead of the COX enzymes.
m | Bedinvetmab | librela; beransa; bedinvetmab injection | The monthly dog arthritis injection is better known by its brand than its generic name.
m | Frunevetmab | solensia | Solensia brought monthly antibody injections to arthritic cats.
m | Tramadol | ultram; tramadol hydrochloride; tralieve; tramadog; ultracet | Once handed out freely, it lost favor after weak results in dogs with arthritis.
m | Fentanyl | fentanyl patch; duragesic; recuvyra; sublimaze; fentanyl CRI; fentanyl citrate; innovar | A potent opioid used as a patch or an infusion.
m | Hydromorphone | dilaudid; hydro; dilaudid HP | A common hospital opioid in the United States, known for causing panting and vomiting in dogs.
m | Methadone | comfortan; semfortan; synthadon; dolophine; insistor | It rarely causes vomiting and also blocks NMDA receptors.
m | Butorphanol | torbugesic; torbutrol; torb; torphadine; dolorex; stadol; torbugesic-SA; torphasol; butorphic; alvegesic | Better for sedation than for strong pain, and brief in dogs.
m | Lidocaine | lignocaine; xylocaine; lidocaine patch; lidoderm; EMLA; EMLA cream; lidocaine CRI; lido; lidocaine and prilocaine; lignavet; maxilene | It numbs tissue directly and can also be infused for gut pain in horses.
m | Bupivacaine | nocita; marcaine; sensorcaine; liposomal bupivacaine; exparel; bupivicaine | A slower but much longer block than lidocaine, with a multi-day liposomal form.
m | NSAIDs | NSAID; nonsteroidal anti-inflammatory drugs; nonsteroidal; anti-inflammatory; anti-inflammatories; COX inhibitor; COX-2 inhibitor; coxib; coxibs; nonsteroidal anti-inflammatory; non-steroidal anti-inflammatory drug; COX 2 inhibitor; cox inhibitors | The broad class behind most everyday pain relief in animals.
m | Opioids | opioid; opiate; narcotic; opiates; narcotics; mu agonist; pure mu agonist; full mu agonist; mu opioid; opioid analgesic; opioid agonist; mu opioid agonist | This class name covers morphine, methadone and their relatives.
m | Local anesthetics | local anesthetic; nerve block; local anesthesia; local block; lidocaine block; regional anesthesia; epidural; local; nerve blocks; sodium channel blocker | They stop the pain signal before it leaves the tissue.
m | Aspirin | acetylsalicylic acid; ASA; salicylate; buffered aspirin; aspirin bolus; salicylates | Old, cheap and unapproved, but still given to cattle.
m | Amantadine | symmetrel | An old influenza drug now used beside anti-inflammatories for long-term pain.
m | Anti-NGF antibody | monoclonal antibody; monoclonal antibodies; NGF monoclonal antibody; anti-nerve growth factor antibody; anti-NGF monoclonal antibody; anti NGF; NGF antibody; nerve growth factor antibody; anti-nerve growth factor; mAb; nerve growth factor; NGF inhibitor | This class blocks a pain-signaling growth factor and brought monthly injections to arthritic pets.
m | Adequan | polysulfated glycosaminoglycan; PSGAG; adequan canine; adequan equine | This joint injection is a household name with horse owners, though it is not a painkiller itself.
m | Glucosamine | glucosamine and chondroitin; chondroitin; cosequin; dasuquin; chondroitin sulfate | The joint supplement most owners have already tried before they ask a vet.
z | Etodolac | etogesic; lodine | This early veterinary anti-inflammatory drifted from memory as newer drugs appeared.
z | Ketoprofen | ketofen; anafen; orudis; ketoprofen tartrate | Common in livestock and in Canadian small animal practice.
z | Piroxicam | feldene | Remembered mainly for its role in bladder cancer in dogs.
z | Tolfenamic acid | tolfedine; tolfine; fenamate | Sold for dogs, cats and cattle in many countries, but not in the United States.
z | Cimicoxib | cimalgex | A European dog coxib that few North American vets have used.
z | Mavacoxib | trocoxil | Its monthly dosing in dogs makes it unusual, and it is not sold in the United States.
z | Enflicoxib | daxocox | A weekly dog coxib that is familiar mostly in Europe.
z | Celecoxib | celebrex | A human coxib with only occasional animal use.
z | Dipyrone | metamizole; zimeta; metamizol; novalgin; vetalgin; buscopan compositum | Zimeta is approved for fever in horses, and other countries use it widely for pain.
z | Acetaminophen | tylenol; paracetamol; pardale-V; pardale | Useful in some dogs but deadly to cats, so many vets hesitate to name it.
z | Codeine | acetaminophen with codeine; tylenol 3; tylenol with codeine; codeine phosphate; tylenol 4 | Dogs convert little of it to morphine, which limits its value by mouth.
z | Meperidine | pethidine; demerol | An older opioid that stings on injection and wears off quickly.
z | Oxymorphone | numorphan; opana; P/M oxymorphone | It was once a veterinary mainstay, and then hydromorphone took its place.
z | Nalbuphine | nubain; nalbuphine ER; nalbuphine sebacate | A mild opioid that is not federally controlled in the United States.
z | Pregabalin | lyrica | A stronger, better absorbed relative of gabapentin.
z | Dexmedetomidine | dexdomitor; sileo; dexmed | Its pain relief is overshadowed by deep sedation.
z | Xylazine | rompun; anased; sedazine; xylazine hydrochloride | It relieves colic pain briefly while it sedates the horse.
z | Detomidine | dormosedan; dormosedan gel | A longer-lasting horse sedative that also covers gut pain.
z | Romifidine | sedivet | Horses wobble less with it, but few list it for pain.
z | Mepivacaine | carbocaine; carbocaine-V; intra-epicaine; polocaine; polocaine-V; scandonest | The equine lameness block of choice because it irritates tissue less.
z | Maropitant | cerenia; NK1 antagonist; neurokinin 1 antagonist | An antiemetic whose possible effect on gut pain is still being studied.
z | Disease-modifying joint drug | polyglycan; DMOAD; disease modifying osteoarthritis drug; disease-modifying osteoarthritis drugs; chondroprotectant | Joint-protecting injections ease arthritis pain without being true painkillers.
z | Hyaluronic acid | hyaluronan; legend; hyaluronate; sodium hyaluronate; hyvisc; hyalovet; hyaluronate sodium; hylartin V | Injected into horse joints, it cushions and calms inflammation.
z | Corticosteroids | dexamethasone; prednisone; prednisolone; steroid; steroids; cortisone; betamethasone; joint injection; corticosteroid; glucocorticoid; glucocorticoids; intra-articular steroid; prednisone tablets; intra-articular corticosteroids | They ease pain by quieting inflammation, so people file them elsewhere.
z | Tricyclic antidepressant | Nortriptyline; tricyclic antidepressants; TCA; TCAs; imipramine; clomipramine | The wider class is known mainly for behavior problems in pets.
z | SNRI antidepressant | venlafaxine; SNRI; SNRIs; serotonin norepinephrine reuptake inhibitor | Human nerve pain drugs of this type have limited animal evidence.
z | Diclofenac | surpass; diclofenac cream; diclofenac sodium; voltaren; topical diclofenac | Surpass is a horse joint cream, while the drug devastated vultures that ate treated cattle in South Asia.
z | Bisphosphonate | bisphosphonates | The class slows bone breakdown, so its pain relief comes indirectly.
z | Cannabidiol | CBD; cannabis; CBD oil; cannabinoid; cannabinoids; marijuana; medical cannabis; hemp; hemp oil | Owners ask about it constantly, although evidence and approvals lag behind.
z | Butylscopolamine | buscopan; n-butylscopolammonium bromide; hyoscine butylbromide; N-butylscopolammonium; hyoscine; antispasmodic; n-butylscopolammonium; hyoscine-N-butylbromide | It relaxes the gut and so relieves spasmodic colic.
z | Methocarbamol | robaxin; muscle relaxant; robaxin-V; muscle relaxants | It treats painful muscle spasm rather than pain signals themselves.
z | Sufentanil | sufenta | It is far stronger than fentanyl and seldom stocked by vets.
z | Naproxen | equiproxen; aleve; naprosyn | It was once sold for horses, but dogs are dangerously sensitive to it.
z | Meclofenamic acid | arquel; meclofenamate; meclofenamate sodium | An old arthritis powder for horses that has largely disappeared.
z | Tepoxalin | zubrin | A quick-dissolving dog tablet that blocked two inflammatory pathways before it was withdrawn.
z | Ropivacaine | naropin | A bupivacaine relative with less risk to the heart.
z | Topical eye anesthetic | oxybuprocaine; topical anesthetic; ophthalmic anesthetic; benoxinate | These eye drops numb the cornea for an exam but are not sent home.
z | Procaine | novocaine; novocain; procaine hydrochloride; adrenacaine; chloroprocaine | The first widely used injectable local anesthetic survives in some livestock products.
z | Other local anesthetic | dibucaine; cinchocaine | Dibucaine turns up mainly in euthanasia mixtures and hemorrhoid creams, so few link it with animal pain.
z | Tri-Solfen | trisolfen; tri solfen; numnuts; numocaine; wound gel anesthetic; topical wound anesthetic | An Australian spray gel eases lamb and calf procedures.
z | Pentosan polysulfate | pentosan; zycosan; cartrophen; pentosan polysulfate sodium; cartrophen vet | A beech wood product that treats arthritis, with a US horse approval only in recent years.
z | Amitriptyline | elavil | An old human antidepressant borrowed for nerve pain and painful cat bladders.
z | Medetomidine | domitor; zenalpha | It is the older mixture that contains dexmedetomidine as its active half.
z | Alpha-2 agonists | alpha-2 agonist; alpha 2; alpha 2 agonist; alpha-2 adrenergic agonist; alpha-2; alpha-2s | Sedation is the headline effect of the class, so its pain relief is overlooked.
z | Triamcinolone | vetalog; kenalog | Horse vets inject it into joints more often than they talk about it as pain relief.
z | Methylprednisolone | depo-medrol; depomedrol; depo medrol | A long-lasting steroid used in low-motion joints of horses.
z | Tiludronate | tildren | A bone drug given by vein to horses with navicular pain.
z | Clodronate | osphos; disodium clodronate | A bone drug injected into the muscle of horses with navicular syndrome.
z | Pamidronate | aredia | Dogs with bone cancer have received this infusion to ease pain and slow bone loss.
z | Zoledronate | zoledronic acid; zometa | A newer and stronger bone drug that is replacing pamidronate for cancer pain.
z | Remifentanil | ultiva | It is broken down in the blood within minutes, so it stays in the operating room.
z | Proparacaine | proxymetacaine; alcaine; ophthaine; proparacaine drops | Eye drops numb the cornea for an exam but are never sent home.
z | Tetracaine | amethocaine | An eye and skin numbing agent less often stocked than proparacaine.
z | Benzocaine | americaine | A numbing spray and fish anesthetic that is risky for cats.
z | Ketorolac | toradol; acular | Human emergency rooms know it well, while animals mostly get it as an eye drop.
z | Omega-3 fatty acids | omega 3; omega-3s; fish oil; EPA; DHA; omega 3 fatty acids | Fish oil has better arthritis evidence in dogs than most other supplements.
z | Stem cells | stem cell therapy; stem cell | Horses with tendon injuries made this treatment famous, but its place in pain relief is debated.
z | Platelet-rich plasma | PRP; platelet rich plasma | It is made from the patient's own blood and injected into joints or tendons.
o | Meloxicam transmucosal spray | OroCAM spray; meloxicam oral spray; revitacam; oral transmucosal meloxicam; transmucosal meloxicam | A mouth spray version offers a rare alternative to tablets and liquid.
o | Ibuprofen | advil; motrin | It appears in research and in calves, but small animals are easily poisoned.
o | Eye-drop NSAID | bromfenac; flurbiprofen; nepafenac; ocufen; prolensa; ilevro | In animals, this group is used mostly as anti-inflammatory eye drops.
o | Memantine | namenda | These lesser-known NMDA blockers have been tried when amantadine was not enough.
o | Magnesium sulfate | magnesium; magnesium infusion | It also blocks NMDA receptors, mostly as part of an anesthetic infusion.
o | Tapentadol | nucynta | A newer human opioid that is still mainly a research subject in dogs.
o | Pentazocine | talwin; talwin-V | It was once approved for horse colic pain and is now rarely stocked.
o | Capsaicin | capsaicin cream; chili pepper extract; equiblock | Compounds from hot peppers first irritate and then quiet pain fibers.
o | Botulinum toxin | botox; onabotulinumtoxinA; botulinum toxin A | Studies have tested it in arthritic dog joints and laminitic horses.
o | Nerve-destroying injection | Ammonium sulfate; ethyl alcohol; P-Bloc; alcohol nerve block; neurolytic; cobra venom; ethanol; cobratoxin; snake venom; phenol block | Nerve-destroying injections in horses are controversial and restricted in competition.
o | Clonidine | tizanidine epidural; guanfacine; alpha-2 epidural | A human relative of the vet sedatives that has rarely been used in epidurals.
o | Drug combination | neuroleptanalgesia; neuroleptanalgesic; kitty magic; triple dart; doggie magic; DKT; dexmedetomidine ketamine butorphanol; HLK; MLK; morphine lidocaine ketamine; FLK; fentanyl lidocaine ketamine; multimodal analgesia; constant rate infusion; CRI | Clinic nicknames describe drug combinations rather than one medicine.
o | Joint supplement | joint supplements; nutraceuticals; methylsulfonylmethane; UC-II; turmeric; curcumin; ASU | These supplements blur the line between food and drug, and results are mixed.
o | Dimethyl sulfoxide | DMSO; domoso | A garlic-smelling solvent put on swollen horse legs for decades.
o | Nitrous oxide | laughing gas | An inhaled gas gives mild pain relief on top of anesthesia.
o | Radioactive bone agent | samarium-153; samarium; strontium-89; radiation therapy; quadramet; samarium-153-EDTMP | Radioactive bone seekers have eased cancer pain at a few centers.
o | Toxin-derived painkiller | Ziconotide; prialt; omega-conotoxin; conotoxin; tetrodotoxin; neosaxitoxin; saxitoxin | Cone snail and pufferfish toxins have been studied as non-opioid painkillers.
o | Izenivetmab | lenivia | A dog antibody given every three months, approved in Canada and Europe in 2025.
o | Relfovetmab | portela | A longer-acting cat arthritis antibody that is still new to most clinics.
o | Duloxetine | cymbalta | Human nerve pain patients take it, but dogs absorb it poorly.
o | Alfentanil | alfenta | A brief human opioid that vets rarely stock.
o | Prilocaine | citanest | It is half of EMLA cream and seldom used alone.
o | Tricaine | tricaine methanesulfonate; MS-222; MS222 | Fish vets dissolve it in water to anesthetize a patient.
o | Articaine | septocaine | Dentists use it widely, but veterinary use is limited.
o | Levobupivacaine | chirocaine | A purified form of bupivacaine that is gentler on the heart.
o | Vedaprofen | quadrisol | A horse and dog anti-inflammatory known mainly in Europe.
o | Suxibuzone | danilon | The body turns it into phenylbutazone, and horses accept its taste better.
o | Eltenac |  | It was studied in horses with toxic shock and is seldom available.
o | Hydrocodone | hycodan; vicodin; tussigon; hydrocodone with acetaminophen; vicoprofen | Dogs usually receive it for cough rather than pain.
o | Oxycodone | percocet; oxycontin | A famous human painkiller with little routine animal use.
o | Etorphine | M99; immobilon | Zoo and wildlife teams use it to drop giants, so pain relief is rarely mentioned.
o | Carfentanil | wildnil | It is so potent that tiny amounts immobilize an elephant.
o | Thiafentanil | thianil; thiafentanyl | A wildlife capture opioid that is little known outside zoos.
o | Green-lipped mussel | green lipped mussel; perna | A New Zealand shellfish extract appears in many joint chews.
o | Radiosynoviorthesis | tin-117m; synovetin; synovetin OA | A radioactive particle is injected into arthritic dog elbows.
o | IRAP | autologous conditioned serum; interleukin-1 receptor antagonist protein; ACS; pro-stride | Horse blood is incubated so that it makes an anti-inflammatory protein for the joint.
o | Polyacrylamide hydrogel | arthramid; noltrex | A joint gel for horses that acts as a cushion instead of a drug.
o | Resiniferatoxin | RTX | A cactus-like plant makes this extreme relative of capsaicin, tested in dogs with bone cancer.
o | Dextromethorphan |  | A cough syrup drug that blocks the same receptor as ketamine but works poorly in dogs.
o | Mexiletine | mexitil | An oral relative of lidocaine that is far better known for heart rhythm.
o | Cincophen | prednoleucotropin; PLT | An old arthritis drug for dogs that fell out of favor because of stomach ulcers.
o | Parecoxib | dynastat; valdecoxib | A human injectable coxib that has been studied in several animal species.
q | Sarapin | pitcher plant extract; sarracenia purpurea; pitcher plant; sarracenia; sarracenia extract | This pitcher plant extract is injected around nerves in horses, although controlled studies have found little effect.
x | Naloxone | narcan; atipamezole; antisedan; naltrexone; yohimbine; tolazoline; flumazenil | That reverses drugs, and it can take pain relief away.
x | Propofol | alfaxalone; isoflurane; etomidate; thiopental; midazolam; pentobarbital | It causes unconsciousness or sedation but does not provide useful pain relief.
x | Acepromazine | ace; trazodone; PromAce; aceprom | It calms or sedates but gives no dependable pain relief.
`),
  prompt("hormone-name", "A hormone", "Any hormone made by a mammal's body. Full names and abbreviations count.", `
h | Insulin | proinsulin; c-peptide | Diabetes makes this the first hormone most people can name.
h | Estrogen | oestrogen; estrogens | The main female sex hormone is part of everyday language.
h | Testosterone | testosterone hormone | The best known male hormone also explains stallion and tomcat behavior.
h | Cortisol | hydrocortisone; glucocorticoid; stress hormone; glucocorticoids; corticosteroid; corticosteroids | The stress hormone sits at the center of Cushing's and Addison's disease.
h | Adrenaline | epinephrine; epi | The fight-or-flight surge is felt by everyone and stocked in every crash cart.
p | Oxytocin | love hormone; pitocin; OT; cuddle hormone | Milk letdown, labor and the love hormone nickname make it the crowd favorite.
m | Progesterone | P4; progestin; progestogen; progestagen | It maintains pregnancy and is measured to time breeding in dogs.
m | Thyroxine | T4; thyroid hormone; levothyroxine; tetraiodothyronine; free T4; total T4; thyroid hormones; L-thyroxine; thyroid | It is part of routine senior blood work, especially in cats.
m | Triiodothyronine | T3; liothyronine; reverse T3 | The more active thyroid hormone is less often measured, so its longer name is easy to miss.
m | Growth hormone | GH; somatotropin; bovine somatotropin; BST; somatotrophin; rBST; HGH; STH | It is linked with giant size and with acromegaly in diabetic cats.
m | Glucagon | | Insulin's opposite raises blood sugar but gets far less attention.
m | Parathyroid hormone | PTH; parathormone; parathyrin | It raises blood calcium, which makes it central to many lab puzzles.
m | Aldosterone | mineralocorticoid; mineralocorticoids | It saves sodium and gets rid of potassium, so Addison's cases bring it to mind.
m | Antidiuretic hormone | ADH; vasopressin; AVP; arginine vasopressin; lysine vasopressin; anti-diuretic hormone | Its lack causes the dramatic thirst of central diabetes insipidus.
m | Luteinizing hormone | LH; lutropin; luteinising hormone | Its surge triggers ovulation, the key event in breeding management.
m | Follicle-stimulating hormone | FSH; follitropin; follicle stimulating hormone | It grows ovarian follicles and is used for embryo transfer in cattle.
m | Thyroid-stimulating hormone | TSH; thyrotropin; thyrotrophin; thyroid stimulating hormone | A high value supports a diagnosis of hypothyroidism in dogs.
m | Adrenocorticotropic hormone | ACTH; corticotropin; adrenocorticotropin; corticotrophin; adrenocorticotrophic hormone | The stimulation test for Addison's disease keeps its initials familiar.
m | Melatonin | N-acetyl-5-methoxytryptamine | Darkness releases it, setting sleep and the breeding season in sheep and mares.
m | Prolactin | PRL; luteotropic hormone; LTH; lactogenic hormone; luteotropin | It drives milk production and mothering, including in false pregnancy.
m | Norepinephrine | noradrenaline; NE; norad | Better known as a nerve messenger, it also comes from the adrenal gland.
m | Erythropoietin | EPO; hematopoietin | Healthy kidneys make it to order more red cells, a point that kidney patients illustrate.
m | Estradiol | oestradiol; E2; 17 beta estradiol; estradiol-17beta; estradiol 17 beta | The strongest natural estrogen is the one most often measured.
m | Cortisone |  | It is the inactive partner of cortisol, though people use the names loosely.
z | Gonadotropin-releasing hormone | GnRH; gonadorelin; LHRH; luteinizing hormone releasing hormone; gonadoliberin; gonadotropin releasing hormone; gonadotrophin releasing hormone | One short hypothalamic message controls the whole reproductive axis.
z | Calcitonin | thyrocalcitonin | This calcium-lowering hormone from thyroid C cells is easily forgotten beside parathyroid hormone.
z | Calcitriol | 1,25-dihydroxyvitamin D; active vitamin D; vitamin D; vitamin D3; cholecalciferol; 1,25-dihydroxycholecalciferol; calcifediol; 25-hydroxyvitamin D | The kidney turns a vitamin into this true hormone.
z | Prostaglandin F2 alpha | prostaglandin; PGF2a; dinoprost; prostaglandins; PGF; PGF2 alpha; PGF2-alpha; prostaglandin F2a | It acts mostly near where it is made, but in cows it signals the end of the cycle.
z | Somatostatin | growth hormone inhibiting hormone; GHIH; SRIF; somatotropin release-inhibiting factor; growth hormone-inhibiting hormone | It switches off other hormones, a quiet job that few people recall.
z | Gastrin | | It tells the stomach to make acid, and tumors that overproduce it cause ulcers.
z | Secretin | | The first substance ever called a hormone makes the pancreas release bicarbonate.
z | Cholecystokinin | CCK; pancreozymin; CCK-PZ | Fat in the gut releases it, and the gallbladder contracts.
z | Leptin | | Fat cells send this fullness signal, which rises in obese pets.
z | Ghrelin | hunger hormone; acyl ghrelin | It creates hunger, and the appetite drug capromorelin copies it.
z | Insulin-like growth factor 1 | IGF-1; IGF1; somatomedin C; somatomedin; IGF; insulin-like growth factor; IGF-2; IGF-I; IGF 2 | Variation in its gene helps explain small and large dog breeds.
z | Corticotropin-releasing hormone | CRH; CRF; corticotropin releasing factor; corticoliberin; corticotropin releasing hormone; cortisol releasing hormone; ACTH releasing hormone | It is the brain's first step in the stress response.
z | Thyrotropin-releasing hormone | TRH; thyroliberin; protirelin; thyrotropin releasing hormone | Horse vets inject it to test for pituitary disease.
z | Growth hormone-releasing hormone | GHRH; somatocrinin; GHRF; somatoliberin; growth hormone releasing hormone | One of several hypothalamic signals whose long name simply describes its job.
z | Dopamine | prolactin-inhibiting hormone; prolactin inhibiting factor; PIH; prolactin inhibiting hormone | Best known as a brain chemical, it is also the hormone that holds prolactin down.
z | Equine chorionic gonadotropin | eCG; PMSG; pregnant mare serum gonadotropin; pregnant mare's serum gonadotropin; pregnant mare serum gonadotrophin | Endometrial cups in pregnant mares make this well-known livestock breeding drug.
z | Human chorionic gonadotropin | hCG; chorionic gonadotropin; human chorionic gonadotrophin | It is the target of home pregnancy tests, which is why those kits do not work in dogs.
z | Inhibin | inhibin B; inhibin A | The ovary and testis use it to hold back follicle-stimulating hormone.
z | Anti-Mullerian hormone | AMH; mullerian inhibiting substance; MIS; mullerian inhibiting hormone; MIH; anti-muellerian hormone; mullerian inhibiting factor; MIF | A blood test for it can show whether an ovary was left behind after a spay.
z | Melanocyte-stimulating hormone | MSH; alpha-MSH; melanotropin; intermedin; melanocyte stimulating hormone; alpha MSH; melanocortin | It rises in horses with pituitary disease and follows the seasons.
z | Atrial natriuretic peptide | ANP; ANF; atrial natriuretic factor; atriopeptin; proANP | A stretched heart releases it to shed salt and water.
z | B-type natriuretic peptide | BNP; NT-proBNP; brain natriuretic peptide; natriuretic peptide; proBNP; natriuretic peptides | Vets use a blood test for its fragment to help tell heart failure from lung disease.
z | Angiotensin | Angiotensin II; angiotensin 2; angiotensin I; angiotensinogen; angiotensin 1 | It tightens vessels and triggers aldosterone, and renin starts the chain.
z | Incretin | incretins | Weight-loss drugs in people made this group of gut hormones famous.
z | Corticosterone | | The main stress hormone of rodents and birds replaces cortisol in those species.
z | Estrone | oestrone; estrone sulfate; E1 | A weaker estrogen whose sulfate form can help confirm pregnancy in mares and sows.
z | Estriol | oestriol; E3 | A weak estrogen that vets also know as a tablet for leaky bladders in spayed dogs.
z | Renin | prorenin | The kidney releases this enzyme-like signal when blood pressure falls.
z | Androgens | androgen; male hormones | The family name for testosterone and its relatives.
z | Androstenedione | androstenediol; androsterone; A4 | A weaker androgen that also serves as a building block for estrogen.
z | Dihydrotestosterone | DHT | This stronger form of testosterone drives prostate growth.
z | DHEA | dehydroepiandrosterone; DHEA-S | An adrenal and ovarian steroid that people know from supplement bottles.
z | GLP-1 | glucagon-like peptide 1; glucagon-like peptide-1; glucagon-like peptide; GLP 1; GLP | Weight-loss drugs that copy it made this gut hormone famous.
z | GIP | gastric inhibitory peptide; glucose-dependent insulinotropic peptide; glucose-dependent insulinotropic polypeptide | A partner of GLP-1 that boosts insulin after a meal.
z | Prostaglandin E2 | PGE2; prostaglandin E; PGE; dinoprostone | It softens the cervix, protects the stomach and raises fever.
o | Motilin | | It times the housekeeping waves that sweep the empty gut.
o | Pancreatic polypeptide | PP | A lesser hormone of the pancreatic islets with a quiet role in appetite.
o | Amylin | islet amyloid polypeptide; IAPP | It leaves with insulin, and its deposits are found in the pancreas of diabetic cats.
o | Vasoactive intestinal peptide | VIP; vasoactive intestinal polypeptide | It relaxes gut muscle and acts as both nerve signal and hormone.
o | Fat tissue hormone | adipokine; adipokines; visfatin; omentin | Fat tissue is an endocrine organ, and low adiponectin is linked with equine laminitis risk.
o | Fibroblast growth factor 23 | FGF23; FGF-23; phosphatonin; FGF-21; FGF21 | It rises early in kidney disease to push out phosphorus.
o | Parathyroid hormone-related protein | PTHrP; parathyroid hormone related peptide; PTH-rP; PTH related protein; parathyroid hormone-related peptide | Tumors borrow this normal protein and raise blood calcium.
o | Kisspeptin | metastin; gonadotropin-inhibitory hormone; GnIH; RFRP-3; neurokinin B | This recently found signal wakes the reproductive axis at puberty.
o | Orexin | hypocretin; orexin A; orexin B; hypocretin 1; hypocretin-1 | Faults in its receptor cause narcolepsy in some Dobermans.
o | Placental lactogen | bovine placental lactogen; somatomammotropin; human placental lactogen; chorionic somatomammotropin; HPL; ovine placental lactogen | The placenta makes it to steer the mother's metabolism.
o | Activin | activin A | It does the opposite of inhibin, though few remember its name.
o | Thrombopoietin | TPO; megapoietin | The liver makes it so the marrow will produce platelets.
o | Hepcidin | | This liver hormone locks iron away during inflammation.
o | Adrenomedullin | adrenomedullin; urotensin; urotensin II | A blood vessel relaxer first found in an adrenal tumor.
o | Serotonin | 5-HT; 5-hydroxytryptamine; 5HT | Most of it is made in the gut, although people know it as a mood chemical.
o | Enkephalin | enkephalin; lipotropin; dynorphin; enkephalins | A short natural opioid made by nerves and the adrenal gland.
o | Pro-opiomelanocortin | POMC; CLIP; corticotropin-like intermediate peptide; proopiomelanocortin; corticotropin-like intermediate lobe peptide | A gene fault in this parent hormone makes many Labradors hungrier.
o | Deoxycorticosterone | desoxycorticosterone; 11-deoxycorticosterone; DOC; DOCP; desoxycorticosterone pivalate | A long-acting form replaces aldosterone in dogs with Addison's disease.
o | Steroid hormone precursor | allopregnanolone; 11-deoxycortisol; 5-alpha dihydroprogesterone; DHP | Steroid building blocks matter mostly in special adrenal hormone panels.
o | Osteocalcin | undercarboxylated osteocalcin | Bone sends its own hormonal messages, a surprise to many.
o | Thymosin | thymopoietin; thymulin; thymic hormone; thymosin alpha 1; thymosin beta 4 | The thymus uses it to help T cells mature.
o | Guanylin | uroguanylin; xenin | A little-known gut signal that affects salt and water balance.
o | Interferon tau | IFN-tau; IFNT; interferon-tau; trophoblastin; ovine trophoblast protein 1 | The early calf or lamb embryo uses it to say that pregnancy has begun.
o | Catecholamine | catecholamines; metanephrine; normetanephrine; metanephrines | This family name covers adrenaline and its relatives.
o | Gonadotropin | gonadotropins; gonadotrophin; menotropin; hMG; gonadotrophins; pituitary gonadotropin | A shared name for the pituitary and placental hormones that drive the gonads.
o | Insulin-like peptide 3 | INSL3; insulin-like factor 3; relaxin-like factor; RLF | It guides the testicles down and can hint at a retained one.
o | Sex steroid | steroid hormone; sex hormone; steroid; sex hormones; steroids; steroid hormones; sex steroids | A family answer built from cholesterol that covers several better-known names.
o | Equilin | equilenin | Only horses and their relatives make this pregnancy estrogen in quantity.
o | GLP-2 | glucagon-like peptide 2; glucagon-like peptide-2 | It tells the gut lining to grow, unlike its famous sibling.
o | Neuropeptide Y | NPY | One of the brain's strongest hunger signals.
o | Peptide YY | PYY | The lower gut releases it after a meal to say enough.
o | Agouti-related peptide | AgRP | A brain signal that promotes eating by opposing melanocortins.
o | Adiponectin |  | Low levels in horses are linked with a higher risk of laminitis.
o | Resistin |  | A fat tissue signal named for its supposed role in insulin resistance.
o | Endothelin | endothelin-1; ET-1 | Vessel walls release this very strong constrictor.
o | Bradykinin | kinin; kallidin | A local vessel-widening peptide whose breakdown is slowed by ACE inhibitors.
o | Histamine |  | Mast cells make it famous for allergy, but it also signals stomach cells to make acid.
o | Endorphin | endorphins; beta-endorphin; beta endorphin | The pituitary makes this natural opioid from the same parent protein as ACTH.
o | Pregnenolone |  | Most steroid hormones begin with this first step from cholesterol.
o | 17-hydroxyprogesterone | 17-OHP; 17 hydroxyprogesterone; 17-OH progesterone; 17-alpha-hydroxyprogesterone | It rises in some dogs with unusual adrenal disease, so it appears on special panels.
o | Substance P | tachykinin; neurokinin | A pain and vomiting signal that the drug maropitant blocks.
o | Neurotensin |  | A gut and brain peptide released after a fatty meal.
o | Bombesin | gastrin-releasing peptide; GRP | First found in frog skin, its mammal version makes the stomach release gastrin.
o | Urocortin |  | It is a relative of the brain's stress-releasing hormone.
o | Oxyntomodulin | enteroglucagon | A gut relative of glucagon that reduces appetite.
o | Irisin |  | A muscle signal linked to exercise and named for a Greek messenger goddess.
o | Myostatin | GDF-8 | It holds muscle growth back, and a gene fault gives double muscling in some whippets and cattle.
o | Klotho | alpha-klotho | A kidney protein that FGF23 needs and that fades as kidneys age.
o | Sclerostin |  | Bone cells use it to slow bone building.
o | Follistatin |  | It ties up activin and so quietly lowers FSH.
o | Asprosin |  | A recently described fasting signal from fat that asks the liver for glucose.
o | Obestatin |  | It comes from the same parent protein as ghrelin, but its role is disputed.
o | Galanin |  | A nerve and gut peptide involved in feeding.
o | Calcitonin gene-related peptide | CGRP | A strong vessel widener now targeted by human migraine drugs.
o | Erythroferrone | ERFE | Red cell precursors use it to lower hepcidin when they need more iron.
o | Growth differentiation factor 15 | GDF15; GDF-15 | A stress signal that causes nausea and loss of appetite.
o | Leukotriene | leukotrienes; thromboxane; prostacyclin; PGI2; eicosanoid; eicosanoids | These fatty-acid messengers act locally, so many people do not count them.
q | Relaxin | relaxin-2 | In dogs and cats it comes mainly from the placenta, so finding it in blood indicates pregnancy rather than false pregnancy.
x | Hemoglobin | albumin; globulin; collagen; fibrinogen; ferritin | That is a structural, blood or storage protein, not a hormone.
x | Amylase | lipase; trypsin; pepsin; lactase; protease; chymotrypsin | That is a digestive enzyme.
x | Acetylcholine | GABA; glutamate | That is a neurotransmitter, not a classic hormone.
x | Pheromone | pheromones; feliway; adaptil; androstenone | A pheromone signals another animal, while a hormone acts inside the same body.
x | Ecdysone | auxin; juvenile hormone; gibberellin; ethylene; cytokinin; vasotocin; mesotocin; abscisic acid | That is a hormone of insects, plants or other nonmammals.
`),
  prompt("dog-blindness-cause", "An eye condition that can blind a dog", "Conditions of the eye, optic nerve or visual pathway count, including whole-body diseases that damage them.", `
h | Cataract | cataracts; lens opacity; cataractous lens; cataract formation; mature cataract; hypermature cataract; cloudy lens; juvenile cataract; hereditary cataract; senile cataract; lens opacification | A white, cloudy lens is the change owners notice and name first.
h | Glaucoma | high intraocular pressure; elevated IOP; increased intraocular pressure; ocular hypertension; primary glaucoma; secondary glaucoma; angle closure glaucoma; closed angle glaucoma; goniodysgenesis; buphthalmos; pectinate ligament dysplasia; open angle glaucoma; high IOP; elevated intraocular pressure; congenital glaucoma; hydrophthalmos; acute glaucoma; glaucomatous; glaucoma secondary; glaucoma secondary to uveitis | Eye pressure tests make this painful cause widely known.
h | Progressive retinal atrophy | PRA; retinal atrophy; progressive rod-cone degeneration; PRCD; progressive retinal degeneration; retinitis pigmentosa; rod-cone dysplasia; night blindness; GPRA; generalized progressive retinal atrophy; early retinal degeneration; photoreceptor dysplasia; PRCD-PRA; nyctalopia; photoreceptor degeneration; rod-cone degeneration; cone-rod dystrophy; XLPRA; rod cone dysplasia | It is the classic inherited blindness that breeders test for.
h | Corneal ulcer | corneal ulceration; ulcerative keratitis; corneal ulcers; scratched eye; corneal abrasion; melting ulcer; descemetocele; corneal erosion; indolent ulcer; keratomalacia; SCCED; perforated ulcer; corneal perforation; eye ulcer; deep corneal ulcer; ruptured cornea; stromal ulcer; boxer ulcer; ulcer; bacterial keratitis; infected corneal ulcer | Most owners of flat-faced dogs have met this one, although deep ulcers are the real threat to sight.
h | Retinal detachment | detached retina; retinal separation; retinal tear; rhegmatogenous retinal detachment; exudative retinal detachment; serous retinal detachment; bullous retinal detachment; giant retinal tear; retinal detachments | People know it from human medicine, and it can blind a dog overnight.
p | Sudden acquired retinal degeneration syndrome | SARDS; SARD; sudden acquired retinal degeneration; sudden acquired retinal degenerative syndrome; silent retina syndrome; sudden retinal degeneration; metabolic toxic retinopathy; sudden blindness | Its memorable initials and overnight blindness in a normal-looking eye make it the clever pick.
m | Uveitis | anterior uveitis; iridocyclitis; panuveitis; posterior uveitis; intraocular inflammation; iritis; intermediate uveitis; hypopyon; immune-mediated uveitis; aqueous flare; uveitides; iris bombe; posterior synechia; synechiae; lymphocytic uveitis; pars planitis; cyclitis | Inflammation inside the eye leads to glaucoma, cataract and scarring.
m | Keratoconjunctivitis sicca | dry eye; KCS; dry eye syndrome; dry eye disease; lack of tears; tear film deficiency; keratitis sicca; xerophthalmia; neurogenic KCS; neurogenic dry eye; quantitative tear deficiency; dry eyes; lacrimal gland adenitis | Lack of tears is common, but many forget that untreated corneas can become opaque.
m | Lens luxation | luxated lens; lens subluxation; dislocated lens; primary lens luxation; PLL; anterior lens luxation; posterior lens luxation; ectopia lentis; lens dislocation; subluxated lens; lens instability | Terriers are prone to a slipped lens that sends eye pressure soaring.
m | Proptosis | proptosed eye; globe proptosis; prolapsed eye; prolapse of the eye; popped out eye; eye out of socket; proptosed globe; proptosed; proptosis of the globe; globe luxation; traumatic proptosis; ocular proptosis; eyeball prolapse | Pugs and other flat-faced dogs make this alarming emergency memorable.
m | Pannus | chronic superficial keratitis; uberreiter's syndrome; german shepherd keratitis; CSK; degenerative pannus; degenerative keratitis; uberreiter | German Shepherds in sunny, high places are the textbook patients.
m | Eye trauma | ocular trauma; eye injury; globe rupture; ruptured globe; ruptured eye; penetrating eye injury; corneal laceration; cat scratch; perforated globe; traumatic injury; corneal foreign body; eye perforation; lens rupture; lens capsule rupture; blunt trauma; blunt ocular trauma; trauma; penetrating trauma; cat claw injury; corneal foreign bodies; gunshot; scleral rupture; lens trauma; intraocular foreign body; penetrating globe injury; foreign body; eye foreign body; injury | A claw, stick or blow can end sight in a moment.
m | Optic neuritis | optic nerve inflammation; inflammation of the optic nerve; retrobulbar neuritis; papillitis; optic nerve disease; isolated optic neuritis; I-ON; immune-mediated optic neuritis | The eye looks calm while the inflamed nerve behind it stops carrying the picture.
m | Diabetic cataract | diabetes; diabetes mellitus; diabetic cataracts; sugar cataract; diabetic retinopathy; diabetic; osmotic cataract; sugar cataracts | Most diabetic dogs develop cataracts, unlike diabetic cats.
m | Hypertensive retinopathy | high blood pressure; systemic hypertension; hypertension; hypertensive chorioretinopathy; hypertensive choroidopathy; ocular hypertensive disease; target organ damage; hypertensive ocular disease | High blood pressure is better known for blinding cats but does the same to dogs.
m | Collie eye anomaly | CEA; choroidal hypoplasia; collie eye; collie eye defect | Breeders of herding dogs know it, but only severe cases lose sight.
m | Hyphema | hyphaema; blood in the eye; intraocular hemorrhage; bleeding in the eye; bleeding inside the eye; anterior chamber hemorrhage; ocular hemorrhage; eight ball hyphema; intraocular bleeding | Blood in front of the pupil can block sight and trigger glaucoma.
m | Eye tumor | ocular tumor; intraocular tumor; uveal melanoma; eye cancer; ocular melanoma; intraocular melanoma; iris melanoma; ciliary body adenoma; ciliary body adenocarcinoma; iridociliary adenoma; iridociliary epithelial tumor; intraocular neoplasia; ocular neoplasia; anterior uveal melanoma; melanoma; intraocular lymphoma; ocular lymphoma; limbal melanoma; melanocytoma; choroidal melanoma; uveal melanocytoma; epibulbar melanoma; intraocular sarcoma; medulloepithelioma; ocular cancer; eye neoplasia; retinoblastoma; ocular neoplasm; ciliary body tumor; cancer; tumor; neoplasia | Growths inside the eye destroy it slowly or raise its pressure.
z | Entropion | eyelid entropion; rolled in eyelid; inverted eyelid; inward rolling eyelids; inward turned eyelid; eyelid deformity | Rolled-in lids rub the cornea for years, so the risk to sight is easy to miss.
z | Pigmentary keratitis | corneal pigmentation; pigmentary keratopathy; corneal melanosis; superficial pigmentary keratitis; pug keratitis; brachycephalic ocular syndrome; pigment on cornea; pigmented cornea; brachycephalic ocular disease | Dark pigment creeps across a Pug's cornea like a curtain.
z | Trichiasis | nasal fold trichiasis; eyelash rubbing; ingrown eyelash; medial trichiasis | Misplaced hairs threaten sight only through repeated corneal damage.
z | Keratitis | corneal inflammation; interstitial keratitis; corneal vascularization; neovascularization of the cornea; fungal keratitis; keratomycosis; mycotic keratitis; punctate keratitis; superficial punctate keratitis; corneal abscess; stromal abscess; stromal keratitis; vascular keratitis; nonulcerative keratitis; keratoconjunctivitis; herpetic keratitis; canine herpesvirus keratitis | This broad name for a sore, inflamed cornea covers many specific causes.
z | Corneal edema | endothelial dystrophy; corneal endothelial dystrophy; corneal endothelial degeneration; bullous keratopathy; endothelial decompensation; cloudy cornea; corneal opacity; corneal hydrops; corneal endothelial dysfunction; opaque cornea; corneal endothelial decompensation | When the cornea's water pump fails, the window turns blue-gray.
z | Corneal scar | corneal scarring; corneal fibrosis; corneal leukoma; leukoma; corneal nebula; symblepharon; nebula; macula of cornea; corneal macula; scar tissue | Healed injuries leave white marks that rarely come to mind as a cause.
z | Corneal dystrophy | corneal degeneration; lipid keratopathy; calcific keratopathy; band keratopathy; corneal lipidosis; calcium deposits; calcareous degeneration; corneal calcification; corneal lipid deposits; crystalline corneal dystrophy; arcus lipoides corneae; lipid dystrophy; calcific corneal degeneration | Fat or calcium deposits usually spare vision, so severe cases surprise people.
z | Chorioretinitis | retinitis; choroiditis; retinochoroiditis; retinal inflammation; posterior segment inflammation; active chorioretinitis; retinal scar; chorioretinal scar; chorioretinopathy | Inflammation at the back of the eye goes unseen without an ophthalmoscope.
z | Retinal dysplasia | oculoskeletal dysplasia; OSD; retinal folds; geographic retinal dysplasia; multifocal retinal dysplasia; dwarfism with retinal dysplasia; retinal fold; vitreoretinal dysplasia; DRD | Springers and Labradors inherit it, but only severe forms cause blindness.
z | Optic nerve hypoplasia | micropapilla; optic nerve aplasia; small optic nerve; underdeveloped optic nerve; ONH; optic nerve colobomas | A puppy born with too few nerve fibers may never see.
z | Optic nerve atrophy | optic atrophy; optic neuropathy; optic nerve degeneration; optic nerve damage; optic nerve injury; traumatic optic neuropathy; optic nerve trauma; optic nerve avulsion; optic nerve compression; ischemic optic neuropathy | The end stage of glaucoma, injury or compression has a name of its own.
z | Meningoencephalitis of unknown origin | GME; granulomatous meningoencephalitis; MUE; MUO; meningoencephalomyelitis; meningoencephalitis; encephalitis; necrotizing encephalitis; necrotizing meningoencephalitis; NME; pug encephalitis; meningoencephalitis of unknown etiology; granulomatous meningoencephalomyelitis; brain inflammation; NLE; ocular GME; necrotizing leukoencephalitis | Brain inflammation can take vision before any seizure appears.
z | Brain tumor | intracranial tumor; meningioma; optic chiasm tumor; optic nerve tumor; optic nerve meningioma; brain cancer; glioma; intracranial neoplasia; brain neoplasia; optic chiasm lesion; optic nerve glioma; brain mass; chiasmal tumor; intracranial mass | A mass pressing on the optic chiasm blinds both eyes at once.
z | Cortical blindness | central blindness; cerebral blindness; brain damage; forebrain disease; occipital lobe lesion; forebrain lesion | The eyes work, but the brain cannot process what they send.
z | Orbital disease | orbital abscess; orbital cellulitis; retrobulbar abscess; retrobulbar tumor; retrobulbar mass; exophthalmos; orbital tumor; orbital neoplasia; extraocular myositis; extraocular polymyositis; masticatory myositis; masticatory muscle myositis; tooth root abscess; exophthalmia; retrobulbar cellulitis; zygomatic mucocele; orbital fracture; orbital mass; retrobulbar disease; zygomatic sialocele; orbital myositis; orbital inflammation; cavernous sinus syndrome | Trouble behind the eye stretches the nerve and dries the cornea.
z | Canine distemper | distemper; CDV; distemper virus; canine distemper virus; distemper optic neuritis; distemper chorioretinitis | It leaves scars on the retina as well as damage in the brain.
z | Blastomycosis | blasto; fungal endophthalmitis; blastomyces; blastomyces dermatitidis; ocular blastomycosis; fungal uveitis; fungal chorioretinitis; mycotic endophthalmitis | Eyes are a favorite target of this fungus of North American river valleys.
z | Ivermectin toxicosis | ivermectin; avermectin toxicosis; macrocyclic lactone toxicosis; moxidectin toxicosis; ivermectin retinopathy; ivermectin blindness; MDR1 toxicity; ivermectin overdose | Merck lists this drug's effect on the retina and brain as a cause of sudden blindness.
z | Asteroid hyalosis | vitreous degeneration; vitreal degeneration; synchysis scintillans; vitreous opacity; vitreous floaters; vitritis; hyalitis; vitreous syneresis; vitreal syneresis | Floating specks rarely matter, but a degenerating vitreous can let the retina tear.
z | Persistent hyperplastic primary vitreous | PHPV; PHTVL; persistent hyperplastic tunica vasculosa lentis; persistent fetal vasculature; persistent hyaloid artery; persistent hyperplastic tunica vasculosa lentis and primary vitreous | Fetal vessels that never disappear leave an opaque plaque behind the lens.
z | Microphthalmia | microphthalmos; anophthalmia; small eye; multiple ocular anomalies; anophthalmos; merle ocular dysgenesis; double merle eye defects; multiple congenital ocular anomalies; microphakia; merle ocular dysgenesis syndrome; double merle; nanophthalmos; missing eyes; congenital eye malformation; aphakia; cryptophthalmos | Double merle puppies may be born with tiny eyes that do not see.
z | Persistent pupillary membrane | PPM; persistent pupillary membranes; PPMs; iris to cornea strands | Basenjis are known for these leftover strands, which only sometimes block sight.
z | Pigmentary uveitis | golden retriever pigmentary uveitis; golden retriever uveitis; GRPU; pigmentary and cystic glaucoma; ocular melanosis; cairn terrier melanosis; iris cysts; uveal cysts; iridociliary cysts; pigmentary glaucoma; melanocytic glaucoma; cairn terrier ocular melanosis; uveal cyst; pigmentary and cystic glaucoma of golden retrievers; iris cyst; abnormal pigment deposition | Older Golden Retrievers can lose vision to it despite looking healthy.
z | Lens-induced uveitis | phacolytic uveitis; phacoclastic uveitis; LIU; lens protein uveitis; septic lens implantation syndrome; phacoanaphylactic uveitis; phacoanaphylaxis | Leaking cataract proteins inflame the eye, a complication owners seldom hear about.
z | Ectropion | everted eyelid; droopy eyelid; eyelid ectropion | Droopy lids expose the cornea in hounds and Saint Bernards but rarely cost them sight.
z | Distichiasis | distichia; extra eyelashes; abnormal eyelashes | Extra lashes are common in Cocker Spaniels and usually too soft to harm vision.
z | Ectopic cilia | ectopic cilium | One hidden hair under the lid can dig an ulcer that will not heal.
z | Eyelid tumor | eyelid mass; meibomian gland adenoma; meibomian adenoma | Lid growths rub the cornea, although most in dogs are benign.
z | Coloboma | optic nerve coloboma; optic disc coloboma; optic disk coloboma; scleral ectasia; staphyloma; posterior staphyloma | A gap in the back of the eye matters only when it is large or bleeds.
z | Hydrocephalus | congenital hydrocephalus; water on the brain | Stretched brain tissue can leave a dome-headed puppy unable to see.
z | Stroke | cerebrovascular accident; cerebral infarct; brain infarct; CVA; ischemic stroke | A clot in the visual part of the brain usually affects one side of sight.
z | Hepatic encephalopathy | liver shunt; portosystemic shunt; liver failure | Blood toxins can cause blindness that comes and goes with meals.
z | Seizure | seizures; post-ictal blindness; postictal blindness; epilepsy; status epilepticus | Temporary blindness for minutes to days after a fit often frightens owners.
z | Hypoxia | hypoxic brain injury; cerebral hypoxia; brain hypoxia; anesthetic hypoxia; cardiac arrest; lack of oxygen | Survivors of cardiac arrest may wake up blind because the visual cortex needs constant oxygen.
o | Heatstroke | heat stroke; hyperthermia; heat exhaustion; overheating; heat injury | Severe overheating can swell and injure the brain, including the part that sees.
z | Head trauma | traumatic brain injury; brain injury; TBI; head injury | Vision can fail through damage to the brain or the optic nerves.
z | Increased intracranial pressure | cerebral edema; raised intracranial pressure; brain swelling | Pressure on the brain can harm sight before other signs are obvious.
z | Pituitary tumor | pituitary macroadenoma; pituitary macrotumor; pituitary mass | It sits just beside the optic nerves, yet hormone signs usually come first.
z | Fungal infection | systemic mycosis; systemic fungal infection; ocular fungal infection; systemic mycoses; deep mycosis; fungal disease | Several body-wide fungi settle in the eye after entering through the lungs.
z | Ehrlichiosis | ehrlichia; ehrlichia canis; canine monocytic ehrlichiosis; tropical canine pancytopenia | Bleeding or thick protein-rich blood can detach the retina.
z | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii | Inflamed vessels leak into the retina, though fever leads the story.
z | Sepsis | septicemia; bacteremia; bacterial endophthalmitis; septic uveitis; bacterial uveitis | Bacteria in the blood can seed the inside of the eye.
z | Thrombocytopenia | immune-mediated thrombocytopenia; ITP; IMT; IMTP; low platelets; evans syndrome | Bruises on the skin and blood in the eye share the same cause.
z | Rodenticide toxicosis | anticoagulant rodenticide toxicosis; rodenticide toxicosis; rat poison; anticoagulant rodenticide | Uncontrolled bleeding can fill the eye, though chest bleeding is more often feared.
z | Vitreous hemorrhage | vitreal hemorrhage; bleeding into the vitreous | Blood behind the lens hides the retina and clears very slowly.
z | Retinal hemorrhage | retinal hemorrhages; retinal bleeding | Small bleeds are warning signs of high blood pressure or a clotting problem.
z | Endophthalmitis | panophthalmitis; intraocular infection | Infection fills the eye with pus and usually ends its sight.
z | Exposure keratitis | exposure keratopathy; lagophthalmos; exposure keratopathy syndrome; exposure keratitis syndrome | Bulging eyes that do not close during sleep dry out in the center.
z | Blue eye | hepatitis blue eye; canine adenovirus keratitis | An immune reaction to adenovirus clouds the cornea, and most cases clear.
o | Leishmaniasis | leishmania; leishmania infantum; ocular leishmaniasis; leishmaniosis; leishmania uveitis | In Mediterranean regions, this sand fly infection commonly reaches the eye.
o | Rickettsial disease | tick-borne disease; tick borne disease; tick fever | The broad tick-borne group is remembered for fever and bruising, not for eyes.
o | Cryptococcosis | cryptococcus; crypto; cryptococcus neoformans | This yeast likes the brain and optic nerve, so sudden blindness may be its first sign.
o | Protothecosis | prototheca; algal infection; prototheca zopfii; disseminated protothecosis | An alga without chlorophyll can cause bloody diarrhea and sudden blindness.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii | These protozoa affect canine eyes far less often than people assume.
o | Eye worms and larvae | ocular onchocerciasis; onchocerca lupi; onchocerca; thelazia; ophthalmomyiasis; ocular larva migrans; eyeworm; toxocara larva; intraocular heartworm; heartworm; thelaziasis; intraocular dirofilaria; angiostrongylus; dirofilaria; toxocariasis; ophthalmomyiasis interna; onchocerciasis; angiostrongylosis; toxocara; eyeworms; intraocular parasite; eye worm | A parasite in or around the eye is a surprising reason for vision loss.
o | Brucellosis | brucella; brucella canis; canine brucellosis; tuberculosis | A breeding-kennel infection may show itself first as uveitis in one eye.
o | Infectious canine hepatitis | canine adenovirus 1; CAV-1; adenovirus; ICH; canine hepatitis; CAV1 | Viral damage can leave the cornea hazy long after a dog recovers.
o | Hyperviscosity syndrome | hyperviscosity; hyperglobulinemia; hyperproteinemia; paraproteinemia; macroglobulinemia | Blood that is too thick swells and breaks retinal vessels.
o | Hyperlipidemia | lipemia; lipemic aqueous; hyperlipemia; lipemic uveitis; lipid laden aqueous; lipid aqueous; lipemia retinalis; high triglycerides | Milky fat leaking into the eye can cloud vision almost overnight.
o | Coagulopathy | bleeding disorder; clotting disorder; von willebrand disease | Poor clotting can fill the eye with blood.
o | Lymphoma | multicentric lymphoma; lymphosarcoma; LSA; metastatic tumor; metastatic neoplasia; metastasis; hemangiosarcoma; metastatic cancer; uveal metastasis; intraocular metastasis; systemic histiocytosis; histiocytic sarcoma | Cancer from elsewhere can spread into the uvea and look like inflammation.
o | Congenital stationary night blindness | CSNB; briard retinal dystrophy; retinal dystrophy; RPE65 mutation; leber congenital amaurosis; RPE65; hereditary retinal dystrophy; RPE65 deficiency; LCA; hereditary retinal dystrophy of briards; briard night blindness; canine leber congenital amaurosis | Gene therapy that restored sight in Briards paved the way for a human treatment.
o | Achromatopsia | cone degeneration; day blindness; hemeralopia; cone dystrophy; dayblindness; CD; cone disease; cone dysplasia | Affected dogs are blind in daylight but manage well at dusk.
o | Retinal pigment epithelial dystrophy | central progressive retinal atrophy; CPRA; RPED; canine multifocal retinopathy; CMR; bestrophinopathy; best disease; canine bestrophinopathy; retinal pigment epithelial cell dystrophy | The support layer of the retina fails, a slower process than ordinary retinal atrophy.
o | Immune-mediated retinopathy | IMR; cancer-associated retinopathy; CAR; autoimmune retinopathy; melanoma-associated retinopathy; paraneoplastic retinopathy; immune mediated retinitis; immune-mediated retinitis | It mimics SARDS, and specialists still debate where one ends and the other begins.
o | Neuronal ceroid lipofuscinosis | NCL; batten disease; storage disease; lysosomal storage disease; ceroid lipofuscinosis; gangliosidosis; lipofuscinosis; mucopolysaccharidosis; GM2 gangliosidosis; GM1 gangliosidosis; MPS; CLN2; CLN5; neuronal ceroid-lipofuscinosis; CLN; fucosidosis; galactosialidosis; tay-sachs disease | Waste builds up in brain and retina, bringing blindness and behavior change.
o | Nodular granulomatous episcleritis | episcleritis; scleritis; NGE; necrotizing scleritis; episclerokeratitis; nodular episcleritis; collie granuloma; granulomatous scleritis; fibrous histiocytoma; nodular fasciitis; proliferative keratoconjunctivitis; episcleral granuloma; nodular episclerokeratitis | Collies grow these pink lumps at the edge of the cornea.
o | Corneal tumor | corneal squamous cell carcinoma; corneal dermoid; dermoid; corneal epithelial inclusion cyst; corneal hemangiosarcoma; corneal cyst; conjunctival melanoma; squamous cell carcinoma; conjunctival hemangiosarcoma; corneal neoplasia; epithelial inclusion cyst; corneal inclusion cyst; limbal dermoid; corneal papilloma; conjunctival hemangioma; corneal mass | Growths on the eye's surface are rare in dogs and can cover the pupil.
o | Chemical burn | chemical injury; alkali burn; acid burn; thermal burn; caustic injury; corneal burn; shampoo burn; ocular burn; chemical keratitis; chlorhexidine injury; chlorhexidine keratitis; burns; chemical burns | Alkalis such as lye melt deep into the cornea.
o | Phthisis bulbi | phthisis; shrunken eye; shrunken globe; end-stage eye; phthisical eye; phthisical globe | A badly damaged eye finally shrinks and stops making fluid.
o | Drug or toxin retinopathy | ethambutol; toxic retinopathy; closantel; quinine toxicosis; lead poisoning; lead toxicosis; drug toxicity; zinc pyrithione; ethylene glycol; metronidazole; rafoxanide; hydroxypyridinethione; retinal toxicity; isoxazoline; toxin; ketoconazole cataract; dinitrophenol; toxicity; diphenylthiocarbazone; retinotoxicity | Certain chemicals injure the retina or optic nerve, but few owners would suspect them.
o | Radiation-induced eye disease | radiation injury; electric cataract; electrical cataract; radiation damage; electrocution; electric shock cataract | Energy from radiation or electric shock can injure the lens and retina.
o | Nutritional cataract | puppy milk replacer cataract; milk replacer cataract; arginine deficiency; nutritional cataracts; milk replacer; nutritional deficiency; malnutrition | Orphan puppies raised on unbalanced formula sometimes develop lens changes.
o | Dysautonomia | key-gaskell syndrome; neurogenic keratitis | Failure of the automatic nerves dries the eyes and fixes the pupils wide open.
o | Retinal vascular occlusion | retinal infarct; retinal ischemia; retinal artery occlusion; central retinal artery occlusion; retinal thrombosis; retinal degeneration; ischemic retinopathy; blood loss retinopathy; retinopathy; retinal necrosis; retinal vasculitis | The retina dies within minutes to hours without blood flow.
o | Cherry eye | prolapsed third eyelid gland; third eyelid gland prolapse; prolapsed gland of the third eyelid; prolapse of the nictitans gland; prolapsed nictitans gland | The pink lump itself spares vision, but dry eye can follow if the gland stops working.
o | Histoplasmosis | histoplasma; ocular histoplasmosis | A lung and gut fungus that only sometimes reaches the eye.
o | Coccidioidomycosis | valley fever; coccidioides | Desert dust carries this fungus, and one painful eye may be the only sign.
o | Aspergillosis | aspergillus; disseminated aspergillosis | Young German Shepherds with the body-wide form can develop severe eye inflammation.
o | Anaplasmosis | anaplasma | A tick infection in which eye disease is reported but uncommon.
o | Leptospirosis | lepto; leptospira | It is a famous cause of horse uveitis and an uncommon one in dogs.
o | Bartonellosis | bartonella | A link with canine uveitis is suspected but hard to prove.
o | Lyme disease | lyme; borreliosis | Eye inflammation is a rare suggestion on the list for this joint and kidney disease.
o | Neosporosis | neospora; neospora caninum | Paralysis in puppies is typical, with retinal damage as a lesser feature.
o | Canine herpesvirus | canine herpesvirus 1; CHV-1; herpesvirus; canine herpes | Infected newborns that survive can have damaged retinas.
o | Facial nerve paralysis | facial paralysis; facial nerve paresis; facial palsy | An eye that cannot blink dries out and ulcerates.
o | Trigeminal neuropathy | trigeminal nerve paralysis; neurotrophic keratitis; neuroparalytic keratopathy; neuroparalytic keratitis | A cornea without feeling can ulcerate without any squinting.
o | Polycythemia | erythrocytosis; polycythemia vera | Overly thick, dark blood stretches and breaks retinal vessels.
o | Multiple myeloma | myeloma; monoclonal gammopathy | Its thick protein-filled blood can cause retinal bleeding before the cancer is found.
o | Taurine deficiency | taurine deficiency retinopathy | This is a famous cat problem and only an occasional suspicion in dogs.
o | Vitamin E deficiency | vitamin E retinopathy; vitamin E deficiency retinopathy | Hunting dogs fed poor scraps developed a brown, failing retina.
o | Vitamin A deficiency | hypovitaminosis A; low vitamin A | Commercial diets have made this night blindness almost historical.
o | Hypocalcemia | hypocalcemic cataract; hypoparathyroidism | Low calcium produces small, scattered lens dots that seldom block sight fully.
o | Radiation cataract | radiation-induced cataract; radiation retinopathy; radiation keratitis | Treating a nasal tumor can cost a nearby eye its sight months later.
q | Uveodermatologic syndrome | VKH; vogt-koyanagi-harada syndrome; vogt-koyanagi-harada-like syndrome; UDS; VKH-like syndrome; uveodermatological syndrome; harada disease; vogt koyanagi harada; VKH syndrome; vogt-koyanagi-harada disease; vogt-koyanagi-harada like syndrome; harada syndrome; canine uveodermatologic syndrome; oculocutaneous syndrome | The immune system attacks pigment cells, so the dog, most often an Akita, can lose its sight while its nose and lips turn pale.
x | Nuclear sclerosis | lenticular sclerosis; nuclear lenticular sclerosis; normal aging lens; aging lens; senile lens change; lens sclerosis; old age; aging; old age eyes | This normal bluish haze of old age does not blind a dog.
x | Heterochromia | heterochromia iridis; odd-colored eyes; two different colored eyes; blue iris; iris freckle; iris nevus; iris freckles | A difference in iris color alone does not affect sight.
x | Iris atrophy | senile iris atrophy; iris degeneration; horner's syndrome; anisocoria; horner; horners | It changes the pupil or lids, but the dog can still see.
x | Feline herpesvirus | FHV-1; FHV; corneal sequestrum; feline corneal sequestrum; feline infectious peritonitis; FIP; enrofloxacin retinopathy; enrofloxacin toxicity; eosinophilic keratitis | That is a cause of eye trouble in cats, not dogs.
x | Conjunctivitis | pink eye; red eye; allergic conjunctivitis; eye infection; epiphora; tear staining; blocked tear duct | It affects the surface lining or tears and does not blind a dog by itself.
`),
  prompt("pet-snake", "A snake kept as a pet", "Species, group and common morph names count. Includes specialist and permit-only species, but not animals that only look like snakes.", `
h | Ball python | royal python; python regius; ball; banana ball python; piebald ball python; royal; pied ball python; ball pythons; spider ball python; pastel ball python; BP; banana python; ball python morph | Calm, small and sold in endless colors, it is the default pet python.
h | Corn snake | cornsnake; red rat snake; pantherophis guttatus; corn; elaphe guttata; okeetee corn snake; corn snakes; red ratsnake; anery corn snake; amelanistic corn snake; miami corn snake; palmetto corn snake; okeetee; candy cane corn snake; okeetee corn; candycane corn snake; albino corn snake | The classic beginner snake, orange and easygoing.
h | Boa constrictor | boa; red-tailed boa; redtail boa; common boa; colombian boa; boa imperator; BCI; BCC; columbian red tail boa; boas; colombian red-tailed boa; red tail boa; central american boa; argentine boa; imperial boa; boa constrictor imperator; true red-tailed boa; suriname boa; peruvian red-tailed boa; red tailed boa constrictor | One of few animals widely known by its scientific name.
h | King snake | kingsnake; lampropeltis; king snakes; kingsnakes | Its habit of eating other snakes makes the name easy to recall.
h | Python | pythons; pythonidae; python species; aussie python; australian python; indonesian python | The group name is the first word many people say.
h | Garter snake | gartersnake; thamnophis; garden snake; common garter snake; garter; thamnophis sirtalis; gardener snake; garter snakes; eastern garter snake; plains garter snake; black-necked garter snake; florida blue garter snake; wandering garter snake; thamnophis radix | Many children catch one in the yard before they ever see a pet shop snake.
p | Hognose snake | western hognose; hognose; hoggie; heterodon nasicus; hog-nosed snake; western hognose snake; heterodon; hognosed snake; mexican hognose; southern hognose; plains hognose; southern hognose snake; hoggy | An upturned snout and dramatic death act make it the clever favorite.
m | Milk snake | milksnake; lampropeltis triangulum; eastern milk snake; milk snakes; lampropeltis polyzona; andean milk snake; black milk snake; tricolor milk snake; mexican milk snake; central american milk snake; pale milk snake; lampropeltis gentilis | Its red, black and pale bands copy the coral snake.
m | California kingsnake | california king snake; cal king; lampropeltis californiae; california king; banana california king; lampropeltis getula californiae; calking; californian king snake; californian kingsnake | Bold black and white bands make this the best known kingsnake.
m | Rat snake | ratsnake; pantherophis; elaphe; rat snakes; ratsnakes | A whole group of climbers is easy to forget beside its corn snake member.
m | Black rat snake | pantherophis obsoletus; black ratsnake; pantherophis alleghaniensis; eastern rat snake; western rat snake; eastern ratsnake; western ratsnake; black snake; pilot black snake; chicken snake; white-sided rat snake; central rat snake; midland rat snake; elaphe obsoleta | This native American climber is as familiar in barns as in tanks.
m | Burmese python | python bivittatus; burm; albino burmese python; python molurus bivittatus; burmese; burms; albino burmese; albino python | Released pets now live wild in the Everglades.
m | Reticulated python | retic; malayopython reticulatus; python reticulatus; dwarf retic; retics; super dwarf retic; super dwarf reticulated python; dwarf reticulated python; regal python | The world's longest snake is kept mainly by experienced owners.
m | Carpet python | morelia spilota; coastal carpet python; irian jaya carpet python; morelia; inland carpet python; murray darling python; jaguar carpet python; murray darling carpet python; darwin carpet python; southwestern carpet python; morelia imbricata; papuan carpet python; bredls | Woven rug patterns inspired the name of this lively Australian.
m | Green tree python | morelia viridis; GTP; chondro; chondropython; chondropython viridis; green python; chondros; morelia azurea; emerald tree python | It drapes over a branch in neat coils and glows bright green.
m | Bull snake | bullsnake; pituophis catenifer sayi; bull snakes; bullsnakes | Loud hissing and tail shaking make people take it for a rattlesnake.
m | Gopher snake | pituophis; pituophis catenifer; sonoran gopher snake; san diego gopher snake; gophersnake; pacific gopher snake; great basin gopher snake; cape gopher snake; baja gopher snake; santa cruz gopher snake | A western rodent hunter often kept in its rare color forms.
m | Pine snake | pinesnake; pituophis melanoleucus; northern pine snake; florida pine snake; black pine snake; louisiana pine snake; pituophis ruthveni; mexican pine snake; pituophis deppei; southern pine snake; northern pinesnake; pituophis lineaticollis | This eastern relative of the bull snake digs its own burrows.
m | Rosy boa | lichanura trivirgata; lichanura; rosy; rosy boas; coastal rosy boa; desert rosy boa; lichanura orcutti; mexican rosy boa; three-lined boa; mexican rosy | A slow, gentle desert boa from the American Southwest and Mexico.
m | Sand boa | eryx; sand boas; rough-scaled sand boa; russell's sand boa; russian sand boa; eryx conicus; eryx johnii; indian sand boa; gongylophis; arabian sand boa; tartar sand boa; eryx jayakari; saharan sand boa; javelin sand boa; brown sand boa; eryx miliaris; egyptian sand boa; red sand boa; dwarf sand boa; eryx jaculus; eryx tataricus | It spends its day buried with only its eyes showing.
m | Emerald tree boa | corallus caninus; ETB; emerald boa; corallus batesii; amazon basin emerald tree boa; basin emerald | It looks strikingly like the green tree python from another continent.
m | Rainbow boa | colombian rainbow boa; epicrates; epicrates maurus; argentine rainbow boa; peruvian rainbow boa; paraguayan rainbow boa; caatinga rainbow boa; epicrates alvarezi; epicrates crassus; epicrates assisi | Tiny ridges on its scales split light into shimmering colors.
m | Anaconda | eunectes; anacondas; paraguayan anaconda; dark-spotted anaconda; bolivian anaconda | Movie fame makes it easy to name, yet few homes can hold one.
m | Blood python | python brongersmai; short-tailed python; sumatran short-tailed python; python curtus; blood pythons; short tail python; STP; red blood python; black blood python; malaysian blood python; python kyaiktiyo | A short, very heavy python named for its red color, not its diet.
m | Kenyan sand boa | KSB; gongylophis colubrinus; eryx colubrinus; east african sand boa; kenyan | The most common sand boa in captivity stays small and hides all day.
m | Brazilian rainbow boa | epicrates cenchria; BRB | Deep orange and black with rainbow gloss makes it the favorite of its group.
m | Green anaconda | eunectes murinus | The world's heaviest snake is beyond nearly any private home.
z | Children's python | antaresia; antaresia childreni; small-blotched python; childrens python; antaresia papuensis | John George Children gave it his name, so it is not a child's snake.
z | Woma python | woma; aspidites ramsayi; ramsay's python; sand python; womas | It lacks the heat pits found on most other pythons.
z | Black-headed python | aspidites; aspidites melanocephalus; BHP; black headed python; black-headed | Its dark head may warm quickly in the sun while the body stays hidden.
z | Angolan python | anchieta's dwarf python; python anchietae; angola python; anchieta's python | A bead-headed relative of the ball python that commands a high price.
z | White-lipped python | leiopython albertisii; d'albertis python; leiopython; white lipped python; northern white-lipped python; southern white-lipped python; bothrochilus albertisii | A glossy New Guinea snake known for biting first and spitting up fur later.
z | Olive python | liasis olivaceus; pilbara olive python; liasis; pilbara python | It is often confused with a deadly Australian brown snake.
z | Water python | macklot's python; liasis mackloti; liasis fuscus; savu python; brown water python; freckled python; dunn's python; white-eyed python; liasis savuensis; wetar python; liasis dunni; liasis mackloti savuensis; savu island python | It hunts near floodplains and shimmers when the light hits its scales.
z | Scrub python | Scrub python; amethystine python; simalia amethistina; moluccan python; amethyst python; simalia; halmahera python; tanimbar python; tanimbar scrub python; barneck scrub python; southern scrub python; oenpelli python; simalia clastolepis; simalia nauta; simalia tracyae; simalia oenpelliensis; simalia kinghorni; australian scrub python; seram python; morelia amethistina; merauke scrub python; kinghorn's python | This long, slim and fast python suits experts more than beginners.
z | Dumeril's boa | acrantophis dumerili; madagascar ground boa; acrantophis madagascariensis; acrantophis; dumerils boa; madagascar boa; dumeril boa; malagasy ground boa; madagascan ground boa | A leaf-patterned ground boa from Madagascar that few shops carry.
z | Amazon tree boa | corallus hortulanus; garden tree boa; ATB; corallus hortulana; corallus; annulated tree boa; ringed tree boa; cook's tree boa; common tree boa; corallus annulatus; black-tailed tree boa; tree boa; tree boas; corallus cookii; corallus ruschenbergerii; caribbean tree boa; corallus grenadensis | Every baby in one litter may be a different color, and all may bite.
z | Rubber boa | charina bottae; charina; northern rubber boa; southern rubber boa; charina umbratica; two-headed snake | It feels like soft rubber and can live in cool northern forests.
z | Gray-banded kingsnake | Gray-banded kingsnake; grey-banded kingsnake; lampropeltis alterna; alterna; gray-banded king snake; grey-banded king snake; gray banded king; blair's kingsnake; blair's king snake | Collectors search desert roads at night for its variable patterns.
z | Mountain kingsnake | arizona mountain kingsnake; california mountain kingsnake; lampropeltis pyromelana; lampropeltis zonata; arizona mountain king snake; california mountain king snake; mountain king snake; sonoran mountain kingsnake; chihuahuan mountain kingsnake; pyro; pyros; sonoran mountain king snake; lampropeltis knoblochi; huachuca mountain kingsnake; lampropeltis multifasciata; lampropeltis webbi; knobloch's mountain kingsnake; lampropeltis ruthveni; ruthven's kingsnake; queretaro kingsnake; queretaro king snake; ruthven's king snake; webb's kingsnake; san pedro mountain kingsnake; utah mountain kingsnake | Red, black and white rings circle this shy canyon snake.
z | Indigo snake | eastern indigo snake; drymarchon; cribo; drymarchon couperi; drymarchon corais; texas indigo snake; yellow-tailed cribo; eastern indigo; black-tailed cribo; indigo; blacktail cribo; yellowtail cribo; texas indigo; drymarchon melanurus; unicolor cribo; mexican red-tailed indigo; red-tailed cribo | North America's longest native snake is protected, so permits limit pet ownership.
z | Water snake | nerodia; watersnake; northern water snake; diamondback water snake; banded water snake; florida water snake; brown water snake; watersnakes; nerodia sipedon; nerodia fasciata; common water snake; diamond-backed watersnake; green water snake; nerodia rhombifer; northern watersnake; banded watersnake; nerodia taxispilota; plain-bellied water snake; nerodia erythrogaster; salt marsh snake; redbelly water snake; blotched water snake; florida banded water snake; brown watersnake; florida green water snake; nerodia clarkii; plain-bellied watersnake; nerodia floridana; nerodia cyclopion | Musky and quick to bite, it is often mistaken for a cottonmouth.
z | Ribbon snake | ribbonsnake; thamnophis sauritus; thamnophis proximus; western ribbon snake; eastern ribbon snake; ribbon snakes; thamnophis saurita; blue-striped ribbon snake; orange-striped ribbon snake; peninsula ribbon snake; eastern ribbonsnake; western ribbonsnake | A thinner version of the garter snake with bright stripes.
z | Rough green snake | green snake; opheodrys aestivus; opheodrys; rough greensnake; greensnake; green grass snake; green snakes | It eats insects instead of mice, a relief for squeamish owners.
z | House snake | african house snake; brown house snake; boaedon; lamprophis; cape house snake; boaedon capensis; boaedon fuliginosus; lamprophis fuliginosus; african brown house snake; aurora house snake; african house snakes; lamprophis aurora; olive house snake; lamprophis capensis; black house snake; boaedon lineatus; striped house snake; lamprophis fuscus; spotted house snake; fisk's house snake; yellow-bellied house snake | An easy African beginner snake that American shops tend to overlook.
z | Beauty snake | taiwan beauty snake; elaphe taeniura; vietnamese blue beauty; orthriophis taeniurus; blue beauty snake; vietnamese blue beauty snake; beauty rat snake; blue beauty; chinese beauty snake; ridley's beauty snake; orthriophis; elaphe taeniura friesi; taiwanese beauty snake; elaphe taeniura callicyanous; cave racer; yunnan beauty snake; ryukyu beauty snake; blue beauty rat snake; taiwan beauty; cave dwelling rat snake; taiwan beauty rat snake | A long, elegant Asian rat snake that lives up to its name.
z | Korean or steppe rat snake | korean rat snake; elaphe anomala; korean ratsnake; elaphe quadrivirgata; japanese four-lined rat snake; steppe rat snake; elaphe dione; dione's rat snake; dione rat snake; steppes rat snake; elaphe bimaculata; twin-spotted rat snake; chinese twin-spotted rat snake | These cold-hardy Asian rat snakes are better known to keepers than to the public.
z | Japanese forest rat snake | japanese forest rat snake; euprepiophis conspicillata; elaphe conspicillata | A small, secretive Japanese species that few keepers outside Asia have seen.
z | Green or Baja rat snake | baja rat snake; bogertophis rosaliae; green rat snake; senticolis triaspis; santa rosalia rat snake | These borderland climbers attract specialists rather than beginners.
z | Rhino rat snake | rhinoceros rat snake; gonyosoma boulengeri; vietnamese long-nosed snake; rhynchophis boulengeri; rhinoceros ratsnake; rhino ratsnake; royal tree snake; green bush rat snake; black-tailed ratsnake; celebes black-tailed rat snake; gonyosoma prasinum; rhinoceros snake; rhino snake; gonyosoma jansenii; gonyosoma frenatum; black-tailed rat snake; jansen's rat snake; green bush ratsnake; long-nosed rat snake; unicorn rat snake; green unicorn; gonyosoma janseni | A scaly horn on the nose turns this green climber into a tiny unicorn.
z | European rat snake | zamenis; four-lined snake; persian rat snake; ladder snake; elaphe quatuorlineata; european ratsnake; zamenis persicus; four-lined rat snake; persian ratsnake; zamenis scalaris; blotched rat snake; elaphe sauromates; italian aesculapian snake; zamenis lineatus; bulgarian rat snake; transcaucasian rat snake; zamenis hohenackeri; rhinechis scalaris; blotched snake; eastern four-lined rat snake; steppe four-lined rat snake | Other rat snakes of southern Europe seldom reach shops elsewhere.
z | False water cobra | hydrodynastes gigas; brazilian smooth snake; hydrodynastes; FWC; brazilian water cobra; false cobra; south american water cobra; falsie | A mild rear-fanged venom comes with this hooded South American swimmer.
z | Coachwhip | coachwhip snake; masticophis; masticophis flagellum; whip snake; whipsnake; red racer; whipsnakes; eastern coachwhip; western coachwhip; coluber flagellum; striped whipsnake | Nervous energy and speed make it a poor choice for handling.
z | Long-nosed or false coral snake | Pueblan-like tricolor snake; false coral snake; oxyrhopus; erythrolamprus; long-nosed snake; rhinocheilus; rhinocheilus lecontei; long nosed snake | These harmless banded snakes gain protection from their resemblance to coral snakes.
z | Hog Island boa | hog island boas | An island form of boa that was nearly wiped out in the wild by the pet trade.
z | Great Plains rat snake | pantherophis emoryi; emory's rat snake; emoryi; great plains ratsnake | A gray-brown relative that lacks the corn snake's bright orange.
z | Checkered garter snake | thamnophis marcianus; checkered garter | A dark checkerboard back makes this western garter easy to recognize.
z | San Francisco garter snake | san francisco garter | Its beauty is matched by strict legal protection in the United States.
z | Red-sided garter snake | red-sided garter; red sided garter; california red-sided garter snake | Huge spring gatherings in Manitoba made this garter famous.
z | Eastern hognose snake | eastern hognose; heterodon platirhinos | This toad eater is harder to feed than its western cousin.
z | Scarlet kingsnake | scarlet king snake; lampropeltis elapsoides | A small coral snake mimic that often eats only lizards.
z | Honduran milk snake | honduran milksnake; tangerine honduran; honduran | One of the largest milk snakes comes in bright tangerine forms.
z | Pueblan milk snake | pueblan milksnake; campbell's milk snake; apricot pueblan; pueblan | Wide, even bands made this Mexican form a favorite of breeders.
z | Sinaloan milk snake | sinaloan milksnake; sinaloan; nelson's milk snake | Broad red bands set this Mexican milk snake apart.
z | Texas rat snake | leucistic texas rat snake; texas ratsnake | It has a cranky reputation, except for the popular all-white form.
z | Yellow rat snake | yellow ratsnake; everglades rat snake; everglades ratsnake; pantherophis quadrivittatus | Four dark stripes run down this southeastern climber.
z | Gray rat snake | grey rat snake; gray ratsnake; pantherophis spiloides; white oak snake | Adults keep the blotches that its black relatives lose.
z | Diamond python | diamond carpet python; morelia spilota spilota | A black and yellow carpet python from cool southeastern Australia.
z | Bredl's python | centralian carpet python; centralian python; morelia bredli; bredli; centralian; bredls python | A red-brown python from the dry center of Australia.
z | Jungle carpet python | black and gold jungle carpet python; jungle carpet | Bold black and yellow bands make this the showiest carpet python.
z | Yellow anaconda | eunectes notaeus | A smaller anaconda that is still too strong for most keepers.
z | Borneo short-tailed python | borneo python; python breitensteini; borneo short tail; borneo blood python | A shorter, browner relative of the blood python.
z | Spotted python | antaresia maculosa; eastern small-blotched python | A small and hardy Australian that is often sold as a Children's python.
z | Stimson's python | antaresia stimsoni; large-blotched python | A small python of Australia's arid interior.
z | Pygmy python | antaresia perthensis; anthill python | The world's smallest python shelters in termite mounds.
z | African rock python | python sebae; afrock; african python; afrocks; southern african rock python; python natalensis; natal rock python; rock python | Africa's largest snake has a temper that puts most keepers off.
z | Indian python | python molurus; indian rock python; asian rock python | The Burmese python's paler relative is protected by international trade rules.
z | Boelen's python | simalia boeleni; black python; morelia boeleni; boelens python | Purple-black scales and rarity make this the dream snake of python collectors.
z | Eastern kingsnake | chain kingsnake; lampropeltis getula; common kingsnake; eastern king snake; common king snake; chain king snake | White chain links on black give this eastern American its other name.
z | Florida kingsnake | florida king snake; brooks kingsnake; lampropeltis floridana; brooks king snake; peanut butter kingsnake; peanut butter florida king | Yellow-flecked scales make it look dusted with pollen.
z | Mexican black kingsnake | MBK; mexican black king snake; lampropeltis nigrita; mexican black king | Solid glossy black makes this kingsnake a rising star.
z | Desert kingsnake | desert king snake; lampropeltis splendida | It rolls over and plays dead when frightened.
z | Speckled kingsnake | speckled king snake; lampropeltis holbrooki; salt and pepper snake | Every dark scale carries one pale dot.
z | Prairie kingsnake | mole kingsnake; prairie king snake; mole king snake; lampropeltis calligaster | Its plain blotches often get it mistaken for a copperhead.
z | Black kingsnake | black king snake; lampropeltis nigra; eastern black kingsnake | An Appalachian kingsnake with only faint traces of pattern.
z | Mexican kingsnake | lampropeltis mexicana; mexican king snake; thayeri kingsnake; san luis potosi kingsnake; nuevo leon kingsnake; variable kingsnake; thayer's kingsnake; variable king snake; lampropeltis thayeri; greeri; thayeri; durango mountain kingsnake; durango mountain king snake; lampropeltis greeri; san luis potosi king snake; lampropeltis leonis | Babies from one clutch may be banded, blotched or almost black.
z | Smooth green snake | opheodrys vernalis; liochlorophis vernalis; smooth greensnake | A small insect eater of northern meadows that rarely settles in captivity.
z | Russian rat snake | amur rat snake; elaphe schrenckii; amur ratsnake; russian ratsnake; siberian rat snake | Black with yellow bands, it copes well with cool rooms.
z | Japanese rat snake | elaphe climacophora; japanese ratsnake; aodaisho | A blue-green climber whose white form is a lucky symbol in Japan.
z | King rat snake | elaphe carinata; king ratsnake; stinking goddess; taiwan king rat snake; keeled rat snake | It eats other snakes and releases a powerful smell.
z | Mandarin rat snake | mandarin ratsnake; euprepiophis mandarinus; euprepiophis; elaphe mandarina; mandarin | Yellow diamonds on black and gray make it one of the prettiest rat snakes.
z | Hundred flower rat snake | hundred flower snake; moellendorff's rat snake; moellendorff's ratsnake; elaphe moellendorffi; 100 flower rat snake; 100 flower snake; orthriophis moellendorffi | This big Asian species is admired but often difficult to feed.
z | Trans-Pecos rat snake | bogertophis subocularis; bogertophis; trans-pecos ratsnake; suboc; subocs | Large dark eyes give this gentle desert snake a cartoon look.
z | Fox snake | foxsnake; pantherophis vulpinus; eastern fox snake; western fox snake; pantherophis gloydi; eastern foxsnake; western foxsnake; pantherophis ramspotti | It is named for a musky smell that recalls a fox.
z | Baird's rat snake | baird's ratsnake; pantherophis bairdi; bairds rat snake; elaphe bairdi | Adults of this quiet Texas species turn a metallic gray-orange.
z | Red-tailed green rat snake | red tailed rat snake; red-tailed rat snake; gonyosoma oxycephalum; green tree rat snake; red-tailed green ratsnake; red-tailed racer; gonyosoma | A lean Southeast Asian climber that inflates its neck in defense.
z | Leopard rat snake | leopard snake; zamenis situla; leopard ratsnake; elaphe situla; european leopard rat snake | Red spots edged in black make this small Mediterranean snake a collector's prize.
z | Aesculapian snake | zamenis longissimus; aesculapian rat snake; elaphe longissima | It is often linked with the serpent on the medical staff of Asclepius.
z | Black racer | racer; coluber constrictor; blue racer; coluber; racers; eastern racer; yellow-bellied racer; north american racer; buttermilk racer; southern black racer | Fast and nervous, it is common outdoors and rare in cages.
z | Tricolor hognose snake | tricolor hognose; xenodon pulcher; lystrophis; lystrophis pulcher; tri-color hognose; tricolored hognose; tri-colored hognose; tricolored hognose snake; xenodon semicinctus; lystrophis semicinctus; south american hognose; argentine hognose | An upturned nose and coral snake colors come together in this South American.
z | Giant Malagasy hognose | malagasy hognose; leioheterodon; giant hognose; leioheterodon madagascariensis; madagascar giant hognose; madagascar hognose; madagascan hognose; giant madagascan hognose; malagasy giant hognose; madagascar giant hognose snake; malagasy giant hognose snake; speckled hognose; blonde hognose; leioheterodon modestus; leioheterodon geayi | A large digger from Madagascar shares only the nose shape with American hognoses.
o | Ground boa | pacific ground boa; candoia; solomon island ground boa; solomon islands tree boa; halmahera ground boa; isabel ground boa; candoia carinata; candoia paulsoni; pacific boa; solomon island tree boa; bevel-nosed boa; solomon islands ground boa; candoia bibroni; fiji boa; pacific tree boa; bibron's boa; pacific island boa; pacific boas; new guinea tree boa; keel-scaled boa; paulson's boa; santa isabel boa; solomon island boa; solomon islands boa | Pacific island boas of the genus Candoia are small, variable and seldom seen in shops.
o | Caribbean boa | jamaican boa; puerto rican boa; haitian boa; bahamian boa; chilabothrus; hispaniolan boa; dominican red mountain boa; turks island boa; chilabothrus striatus; chilabothrus inornatus; bahama boa; dominican mountain boa; vine boa; chilabothrus subflavus; ford's boa; chilabothrus strigilatus; dominican boa; abaco island boa; bimini boa; virgin islands boa; chilabothrus gracilis; chilabothrus fordii | Island boas are often protected, so captive-bred animals are scarce.
o | Madagascar tree boa | sanzinia; sanzinia madagascariensis; malagasy tree boa; mandarin tree boa; sanzinia volontany; sanzinia tree boa; madagascan tree boa; mandarin boa; green madagascar tree boa; nosy komba tree boa; volontany | Babies start out red and turn green as they grow.
o | Calabar python | calabar ground boa; calabaria; calabaria reinhardtii; burrowing python; calabar burrowing python; calabar boa; calabar burrowing boa; west african ground python; calabar ground python; african burrowing python | It hides its head and offers its head-shaped tail to attackers.
o | Bismarck ringed python | bothrochilus boa; ringed python; bothrochilus; new ireland ringed python; bismarck ringed; bismarck python; bismark ringed python; new guinea ringed python; bismarck ring python | Hatchlings wear bright orange and black rings that fade with age.
o | Timor python | malayopython timoriensis; python timoriensis; lesser sunda python; lesser sundas python; timor pythons | These uncommon pythons are bred by only a few specialists.
o | Dwarf boa | Dwarf boa; tropidophis; wood snake; ungaliophis; bromeliad boa; trachyboa; eyelash boa; cuban dwarf boa; west african boa; isthmian dwarf boa; banana boa; exiliboa; oaxacan dwarf boa; caribbean dwarf boa; cuban wood snake; tropidophis melanurus; dwarf boas; ungaliophis panamensis; ungaliophis continentalis; northern eyelash boa; southern eyelash boa; trachyboa boulengeri; haitian dwarf boa; wood snakes; bromeliad dwarf boa | Some of these tiny boa-like snakes bleed from the eyes in defense or change color at night.
o | Sunbeam snake | xenopeltis; xenopeltis unicolor; asian sunbeam snake; sunbeam; iridescent earth snake; sunbeam snakes; xenopeltis hainanensis; hainan sunbeam snake | Its dark scales flash every color when it comes out from the soil.
o | Elephant trunk snake | acrochordus; file snake; javan file snake; acrochordus javanicus; arafura file snake; wart snake; elephant's trunk snake; acrochordus granulatus; acrochordus arafurae; elephant trunk snakes; little file snake; javan wart snake; aquatic file snake; little wart snake; marine file snake; asian file snake | Loose, baggy skin holds slippery fish and is nearly helpless on land.
o | Asian water snake | homalopsis; puff-faced water snake; homalopsis buccata; mask-faced water snake; rainbow water snake; asian water snake; enhydris; puff faced water snake; masked water snake; enhydris enhydris; bocourt's water snake; subsessor bocourti; puff-faced watersnake; dog-faced water snake; cerberus | Rear-fanged fish eaters from Asian marshes need a tank more than a cage.
o | Parrot snake | oxybelis aeneus; oxybelis fulgidus; long-nosed whip snake; long nosed whip snake; gunther's vine snake; malayan vine snake; parrot snake; leptophis; leptophis ahaetulla; oriental whipsnake; jade vine snake | A slim green American tree snake that opens its mouth wide when threatened.
o | Bronzeback | bronzeback; dendrelaphis; common tree snake; painted bronzeback; green tree snake; bronzeback tree snake; dendrelaphis punctulatus; dendrelaphis pictus; bronze-backed tree snake; bronzeback snake; australian green tree snake; australian tree snake | A slender Asian or Australian tree snake that lives on lizards and frogs.
o | Cat-eyed tree snake | cat snake; green cat-eyed snake; dog-toothed cat snake; boiga cyanea; boiga cynodon; cat snakes; green cat snake; cat-eyed snake; leptodeira; blunt-headed tree snake; imantodes; green palm snake; imantodes cenchoa; toad-headed cat snake; blanding's tree snake; toxicodryas; boiga nigriceps; blunthead tree snake; toxicodryas blandingii; black-headed cat snake; philodryas psammophidea; night snake; hypsiglena; fiery cat snake; telescopus; annulated cat-eyed snake; egyptian cat snake; northern cat-eyed snake; banded cat-eyed snake; toxicodryas pulverulenta; leptodeira septentrionalis; leptodeira annulata; boiga drapiezii; white-spotted cat snake; philodryas olfersii | Large eyes help these mildly venomous climbers hunt after dark.
o | Tiger rat snake | spilotes pullatus; spilotes; tropical rat snake; phrynonax; puffing snake; bird snake; pseustes; tiger ratsnake; spilotes sulphureus; phrynonax poecilonotus; phrynonax shropshirei; yellow-bellied puffing snake; giant bird snake; puffing snakes; pseustes sulphureus; thunder and lightning snake; bird-eating snake; tropical chicken snake; caninana; tropical ratsnake; phrynonax polylepis; mexican rat snake; pseudelaphe flavirufa; pseudelaphe; night rat snake; yucatan rat snake; central american rat snake | This big tropical climber puffs up its neck when it feels threatened.
o | Oriental rat snake | philippine rat snake; red-headed rat snake; oriental rat snake; ptyas; ptyas mucosa; dhaman; asian rat snake; greater green snake; ptyas major; ptyas korros; keeled ratsnake; ptyas carinata; indian rat snake; black-banded trinket snake; indonesian rat snake; chinese rat snake; oriental ratsnake; common rat snake; indian ratsnake; coelognathus flavolineatus; coelognathus erythrurus; coelognathus subradiatus; chinese green snake; bella rat snake; archelaphe bella; bella ratsnake; coelognathus enganensis; archelaphe; samar rat snake | Several tropical Asian rat snakes, some of them very long, reach collectors only rarely.
o | Beaked or sand snake | spalerosophis atriceps; royal ratsnake; blue-striped beaked snake; blackhead royal snake; black-headed royal snake; beaked snake; rhamphiophis; rufous beaked snake; rhamphiophis oxyrhynchus; rhamphiophis rostratus; western beaked snake; red-spotted diadem snake; moila snake; malpolon; montpellier snake; moila moilensis; rhagerhis moilensis; hissing sand snake; malpolon monspessulanus; rhagerhis; sand snake; psammophis; red spotted royal snake | Dry-country species from Africa and Asia rarely leave specialist collections.
o | Small North American snake | worm snake; carphophis; earth snake; virginia valeriae; lined snake; tropidoclonion; shovelnose snake; chionactis; ground snake; sonora; sonora semiannulata; scarlet snake; cemophora; cemophora coccinea; glossy snake; arizona elegans; patch-nosed snake; salvadora; western shovelnose snake; crayfish snake; regina; queen snake; regina septemvittata; swamp snake; kirtland's snake; liodytes; flathead snake; tantilla; western ground snake; salvadora hexalepis; pine woods snake; striped crayfish snake; pine woods littersnake; crowned snake; black-headed snake; sharp-tailed snake; hook-nosed snake; lyre snake; trimorphodon; lyresnake | Small backyard American snakes are found more often than bought.
o | Old World water or whip snake | Dice snake; viperine snake; natrix tessellata; natrix maura; smooth snake; coronella; coronella austriaca; keelback; rhabdophis; asian keelback; checkered keelback; fowlea piscator; red-necked keelback; rhabdophis subminiatus; xenochrophis; tiger keelback; rhabdophis tigrinus; yamakagashi; asiatic water snake; keelbacks; xenochrophis piscator; southern smooth snake; coronella girondica; european water snake; natrix astreptophora; horseshoe whip snake; hemorrhois; dahl's whip snake; hemorrhois hippocrepis; coin-marked snake; hemorrhois nummifer; coin snake; platyceps; platyceps najadum; balkan whip snake; european whip snake; hierophis; green whip snake; hierophis viridiflavus; western whip snake; caspian whip snake; dolichophis; large whip snake; dolichophis caspius; dolichophis jugularis; red-bellied racer; balkan racer; eirenis | Laws protect many of these European or Asian species from collection.
o | Dragon snake | xenodermus javanicus; xenodermus; javan dragon snake; javan tubercle snake; javan mudsnake; dragonsnake; rough-backed litter snake; dragon snakes | Ridges along its back look like a tiny dragon, but it rarely thrives in captivity.
o | Snail-eating snake | Slug-eating snake; pareas; sibon; dipsas; slug eater; duberria; snail eater; snail sucker; slug snake; duberria lutrix; asian slug snake; dipsas indica; snail-sucker; pareas carinatus; keeled slug-eating snake; snail-eater; snail-eating thirst snake; aplopeltura; blunt-headed slug snake; sibynomorphus; slug eating snake; sibon nebulatus; cloudy snail-eating snake; thirst snake; snail eating snake; slug snakes | Special jaws pull snails from their shells.
o | Mussurana or relative | Mussurana; clelia; clelia clelia; boiruna; black mussurana; musurana; boiruna maculata; clelia snake; pseudoboa; pseudoboa neuwiedii; helicops; pseudoboa coronata | It eats pit vipers and resists much of their venom.
o | African bush or file snake | African bush snake; philothamnus; spotted bush snake; green bush snake; african file snake; mehelya; cape file snake; limaformosa; spotted green snake; variegated bush snake; twig snake; thelotornis; gonionotophis; limaformosa capensis; bush snake; cape wolf snake; lycophidion; herald snake; crotaphopeltis hotamboeia; crotaphopeltis; red-lipped herald; red-lipped snake; emerald snake; hapsidophrys; mehelya capensis; african green snake; red-lipped herald snake; african wolf snake; forest file snake; hapsidophrys smaragdina | The shy tree and night snakes of Africa range from harmless to deadly.
o | Cobra | monocled cobra; naja; indian cobra; naja kaouthia; spitting cobra; cobras; egyptian cobra; naja naja; forest cobra; cape cobra; albino monocled cobra; snouted cobra; red spitting cobra; spectacled cobra; black-necked spitting cobra; mozambique spitting cobra; rinkhals; naja haje; naja nivea; naja melanoleuca; suphan cobra; coral cobra; shield-nosed cobra; aspidelaps; water cobra; chinese cobra; naja siamensis; naja pallida; naja atra; naja annulata; indochinese spitting cobra; banded water cobra; tree cobra; philippine cobra; hemachatus; black forest cobra | Licensed keepers do own them, but no sensible person calls them a house pet.
o | Rattlesnake | crotalus; western diamondback rattlesnake; diamondback rattlesnake; rattler; crotalus atrox; timber rattlesnake; sidewinder; crotalus horridus; pygmy rattlesnake; sistrurus; rattlesnakes; prairie rattlesnake; rock rattlesnake; mojave rattlesnake; eastern diamondback rattlesnake; massasauga; crotalus lepidus; crotalus viridis; crotalus cerastes; eastern diamondback; western diamondback; crotalus adamanteus; speckled rattlesnake; red diamond rattlesnake; aruba island rattlesnake; pigmy rattlesnake; blacktail rattlesnake; black-tailed rattlesnake; canebrake rattlesnake; neotropical rattlesnake; diamondback; tiger rattlesnake; panamint rattlesnake; southern pacific rattlesnake; ridge-nosed rattlesnake; twin-spotted rattlesnake; south american rattlesnake; sistrurus miliarius; banded rock rattlesnake; mottled rock rattlesnake | Some states allow permits for it, though antivenom is no household item.
o | Viper | pit viper; vipers; cantil; trimeresurus; white-lipped pit viper; wagler's pit viper; tropidolaemus wagleri; tropidolaemus; saharan horned viper; horned viper; cerastes; cerastes cerastes; saw-scaled viper; echis; mangrove viper; temple viper; mangrove pit viper; adder; vipera; european adder; russell's viper; daboia; fea's viper; bushmaster; lachesis; fer-de-lance; bothrops; desert horned viper; spider-tailed horned viper; carpet viper; hundred pacer; deinagkistrodon; mangshan pit viper; protobothrops; protobothrops mangshanensis; island pit viper; sunda island pit viper; ottoman viper; nose-horned viper; vipera ammodytes; jumping viper; bamboo pit viper; mang mountain pit viper; vipera berus; trimeresurus insularis; habu; malayan pit viper; calloselasma; mangshan viper; hognose viper; hognosed viper; hog-nosed pit viper; blue insularis; white-lipped tree viper; trimeresurus albolabris; mcgregor's pit viper; field's horned viper; pseudocerastes; pseudocerastes urarachnoides | Collectors with permits keep them behind locked doors, not as companions.
o | Venomous elapid | taipan; krait; elapid; bungarus; inland taipan; oxyuranus; australian elapid; king brown snake; red-bellied black snake; tiger snake; pseudechis; sea krait; laticauda; mulga snake; coastal taipan; collett's snake; pseudechis colletti; banded krait; collett's black snake; notechis; eastern brown snake; venomous snake; hot snake; common krait; malayan krait; bungarus fasciatus; notechis scutatus; oxyuranus microlepidotus; spotted black snake; blue krait; many-banded krait; hot snakes; lowland copperhead; elapids; death adder; acanthophis | Dangerous front-fanged snakes belong only with trained, licensed keepers.
o | Blind or pipe snake | Blind snake; brahminy blind snake; flowerpot snake; indotyphlops braminus; thread snake; typhlops; ramphotyphlops; leptotyphlops; blindsnake; threadsnake; texas blind snake; brahminy blindsnake; flower pot snake; slender blind snake; brahminy; pipe snake; cylindrophis; red-tailed pipe snake; asian pipe snake; texas thread snake; rena; rena dulcis; flowerpot blind snake; blind snakes; pipe snakes; cylindrophis ruffus; shield-tailed snake; uropeltis; coral pipe snake; anilius; american pipe snake; anilius scytale | It arrives free in potting soil and looks like a shiny worm.
o | Kukri snake | oligodon; taiwan kukri snake; kukri; kukri snakes; reed snake; calamaria; banded kukri snake; oligodon formosanus; chinese kukri snake; brown kukri snake; oligodon octolineatus; striped kukri snake; eight-striped kukri snake; pipe-reed snake | Curved teeth shaped like a Nepalese knife let it slit reptile eggs.
o | Colubrid | colubrids; colubridae; constrictor; constrictors; boidae; boid; boids; non-venomous snake; nonvenomous snake; harmless snake | This family name covers most of the common pet species.
o | Viper boa | candoia aspera; viper boas; new guinea ground boa | It is stubby and looks venomous but is a harmless New Guinea ground boa.
o | Cuban boa | chilabothrus angulifer; epicrates angulifer | The largest boa of the Caribbean hunts bats at cave mouths.
o | Mexican burrowing python | neotropical sunbeam snake; loxocemus; mexican python; loxocemus bicolor; mexican burrowing snake; new world python | It is not a true python, and it digs with a pointed snout to steal eggs.
o | Tentacled snake | erpeton; erpeton tentaculatum; tentacle snake; fishing snake; tentacled snakes | Two soft feelers on its face sense fish moving in murky water.
o | Vine snake | asian vine snake; ahaetulla; ahaetulla prasina; green vine snake; oxybelis; vine snakes; asian green vine snake; oriental whip snake; mexican vine snake; brown vine snake; ahaetulla nasuta; indian vine snake; oriental vine snake; asian vine snakes | Pencil-thin lizard hunters live among leaves and refuse most mice.
o | Flying snake | chrysopelea; paradise flying snake; paradise tree snake; ornate flying snake; golden tree snake; chrysopelea ornata; chrysopelea paradisi; gliding snake; golden flying snake; flying snakes; golden gliding snake | It flattens its body and glides between trees.
o | Mangrove snake | boiga; boiga dendrophila; mangrove cat snake; gold-ringed cat snake; mangrove snakes | Yellow rings on glossy black advertise a mildly venomous bite.
o | Brown tree snake | boiga irregularis | It is notorious for wiping out the forest birds of Guam.
o | Baron's racer | philodryas baroni; barons racer; baron's green racer; argentine racer; philodryas | A slender green or blue South American with a soft horn on its nose.
o | Radiated rat snake | coelognathus radiatus; copperhead rat snake; radiated ratsnake; copperhead racer | It plays dead or gapes in an S-shaped pose.
o | Trinket snake | coelognathus helena; common trinket snake; trinket snakes; coelognathus | An active South Asian rat snake with a patterned neck.
o | Bamboo rat snake | oreocryptophis porphyraceus; oreocryptophis; red bamboo rat snake; red mountain rat snake; bamboo ratsnake; thai red mountain rat snake; thai bamboo rat snake; elaphe porphyracea; oreocryptophis porphyraceus coxi | Thin black stripes on orange mark this cool-climate mountain species.
o | Mole snake | pseudaspis cana; pseudaspis; mole snakes | South Africa's bulky, live-bearing mole hunter lives underground.
o | Diadem snake | royal snake; spalerosophis; spalerosophis diadema; diadem ratsnake; diadem rat snake; royal diadem snake; royal rat snake; clifford's diadem snake | A desert rat eater named for the crown mark on its head.
o | Ringneck snake | diadophis; diadophis punctatus; ring-necked snake; ring-neck snake; ringneck; ring necked snake; ringnecked snake; prairie ringneck snake; ring neck snake | A bright collar and coiled orange tail are its warning display.
o | Brown snake | dekay's brown snake; storeria dekayi; dekay's snake; northern brown snake; dekays snake; dekay's brownsnake; texas brown snake; storeria; dekay snake | City gardens hide this tiny eater of slugs and worms.
o | Red-bellied snake | storeria occipitomaculata; redbelly snake; red-belly snake | It is a finger-length slug hunter of northern woods.
o | Mud snake | farancia; farancia abacura; rainbow snake; farancia erytrogramma | It feeds almost entirely on eel-like salamanders, so few people can keep it.
o | Gaboon viper | bitis gabonica; west african gaboon viper; east african gaboon viper | The longest fangs of any snake belong behind a permit and a locked door.
o | Eyelash viper | bothriechis schlegelii; eyelash pit viper; bothriechis; palm viper | Raised scales over the eyes and bright yellow forms attract licensed keepers.
o | Copperhead | agkistrodon contortrix; agkistrodon; copperheads; northern copperhead | A native American pit viper that some licensed hobbyists do keep.
o | Puff adder | bitis arietans; bitis | This heavy African viper is a leading cause of snake bites there.
o | Cottonmouth | water moccasin; agkistrodon piscivorus | Its white open mouth is a warning that even experts respect.
o | Bush viper | atheris; atheris squamigera; african bush viper; variable bush viper; hairy bush viper; spiny bush viper | Keeled, spiky scales give this small tree viper a dragon look.
o | Rhinoceros viper | rhino viper; bitis nasicornis | Nose horns and a painted pattern hide a very dangerous animal.
o | King cobra | ophiophagus hannah; ophiophagus | The longest venomous snake eats mainly other snakes.
o | Coral snake | micrurus; micrurus fulvius; eastern coral snake; texas coral snake; arizona coral snake; asian coral snake; blue malayan coral snake; calliophis; blue coral snake | Harmless mimics are kept far more often than the real thing.
o | Mamba | green mamba; black mamba; dendroaspis; eastern green mamba; western green mamba; jameson's mamba; dendroaspis angusticeps; dendroaspis polylepis | It is fast, alert and strictly for venom professionals.
o | Boomslang | dispholidus typus; dispholidus | This shy African tree snake has rear fangs and deadly slow-acting venom.
o | Wolf snake | lycodon; common wolf snake; lycodon aulicus; lycodon capucinus | An Asian gecko eater that is named for its long front teeth.
o | Grass snake | natrix natrix; european grass snake; natrix; natrix helvetica; barred grass snake; ringed snake | Europe's yellow-collared swimmer is legally protected in many countries.
q | African egg-eating snake | egg-eating snake; egg eater; egg eating snake; dasypeltis; common egg eater; dasypeltis scabra; african egg eater; east african egg-eating snake; rhombic egg eater; dasypeltis gansi; dasypeltis fasciata; gans' egg-eating snake; egg-eater; common egg-eater; egg eaters; dasypeltis medici; rhombic egg-eater; dasypeltis atra; indian egg-eating snake; elachistodon; indian egg eater; dasypeltis inornata; southern brown egg eater; montane egg-eating snake | It lives entirely on bird eggs, cracks them against bony projections on its spine, and spits out the crushed shell.
x | Glass lizard | legless lizard; slow worm; sheltopusik; scheltopusik; ophisaurus; european legless lizard; glass snake; slowworm; joint snake; pseudopus apodus; anguis fragilis; eastern glass lizard; pygopod; burton's legless lizard; anguis | It looks like a snake but is a lizard, and many kinds have eyelids that blink.
x | Caecilian | cecilian; rubber eel; typhlonectes; amphiuma; aquatic caecilian; siren; caecilians; lesser siren | That is a legless or nearly legless amphibian, not a snake.
x | Worm lizard | amphisbaenian; amphisbaena; bipes; mexican mole lizard; mole lizard; ajolote lizard; amphisbaenia; florida worm lizard | This burrowing reptile belongs to a separate group from snakes.
`),
];
