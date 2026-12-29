// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set10 = [
  prompt("pet-rabbit-disease", "A disease or condition of pet rabbits", "Infections, parasites, dental, gut, skin, eye, hormonal, injury and husbandry problems all count. Pathogen names count too.", `
h | GI stasis | gastrointestinal stasis; ileus; gut stasis; stasis; rabbit gastrointestinal syndrome; RGIS; gastric stasis; intestinal stasis; gastrointestinal syndrome; anorexia; not eating; constipation | The rabbit that stops eating and pooping is the emergency everyone knows.
h | Malocclusion | overgrown teeth; dental disease; overgrown incisors; tooth overgrowth; dental malocclusion; overgrown cheek teeth; molar spurs; tooth spurs; acquired dental disease; long teeth; incisor malocclusion; dental spurs; elongated tooth roots; misaligned teeth; cheek teeth spurs; cheek tooth spurs; teeth; loose teeth; periodontal disease; dental problems | Teeth that never stop growing make this an instant answer.
h | Snuffles | pasteurellosis; pasteurella; pasteurella multocida; upper respiratory infection; runny nose; URI; rhinitis; respiratory infection | The old-fashioned name for a snotty rabbit is still the best known.
h | Ear mites | psoroptes; psoroptes cuniculi; ear mite; ear canker; ear mange; psoroptic mange; otoacariasis | Thick, crusty ears are impossible to forget.
h | Hairballs | trichobezoar; hairball; wool block; gastric trichobezoar; fur block; wool blocks; trichobezoars; hair ball | An older idea about blocked rabbits that owners still bring up.
p | Flystrike | myiasis; fly strike; maggots; maggot infestation; blowfly strike; fly-strike | Maggots on a living bunny is a horror that UK vets see every summer.
m | Encephalitozoonosis | encephalitozoon cuniculi; e cuniculi; E. cuniculi; encephalitozoon; EC; microsporidiosis | The brain and kidney parasite behind many tilted heads.
m | Head tilt | wry neck; vestibular disease; torticollis; wryneck; vestibular syndrome; tilted head | A sign with two famous causes, but owners use it as the diagnosis.
m | Pododermatitis | sore hocks; bumblefoot; ulcerative pododermatitis; sore hock; hock sores; hutch sores | Rabbits have no footpads, so wire floors wear their heels raw.
m | Myxomatosis | myxoma virus; myxoma; myxo; myxomatosis virus | Infamous as the virus once used to kill wild rabbits.
m | Rabbit hemorrhagic disease | RHD; RHDV; RHDV2; viral hemorrhagic disease; VHD; rabbit calicivirus; rabbit haemorrhagic disease; RVHD; RHD2; RHDV-2; rabbit hemorrhagic disease virus; rabbit calicivirus disease | A sudden killer that reached the American wild in 2020.
m | Uterine adenocarcinoma | uterine cancer; uterine tumor; uterine carcinoma; uterine neoplasia; endometrial carcinoma; endometrial adenocarcinoma | So common in older unspayed does that it is the reason to spay.
m | Urine sludge | bladder sludge; hypercalciuria; sludgy urine; sludge; calcium sludge; sludgy bladder; bladder sludge syndrome; urinary sludge | Rabbits pass extra calcium in the urine, which can settle like toothpaste.
m | Bladder stones | urolithiasis; urinary stones; cystic calculi; uroliths; calcium carbonate stones; bladder stone; urolith; urinary calculi; cystolithiasis; calcium stones | The hard version of the same calcium problem.
m | Facial abscess | jaw abscess; dental abscess; tooth root abscess; abscess; abscesses; retrobulbar abscess; tooth abscess; mandibular abscess; periapical abscess; odontogenic abscess | Pus as thick as cream cheese makes these hard to cure.
m | Spinal fracture | broken back; back fracture; vertebral fracture; spinal trauma; hind limb paralysis; hindlimb paralysis; fractured spine; vertebral luxation; paralysis; back injury; spinal injury; fractured back; hind limb paresis; hind limb weakness | One strong kick from a badly held rabbit can break its own back.
m | Coccidiosis | eimeria; coccidia; hepatic coccidiosis; eimeria stiedae; intestinal coccidiosis; eimeria stiedai; liver coccidiosis | A young rabbit's parasite that also has a liver form.
m | Fur mites | cheyletiella; cheyletiellosis; walking dandruff; leporacarus; cheyletiella parasitovorax; fur mite; leporacarus gibbus; listrophorus; mites | Dandruff that walks is a party trick under the microscope.
m | Diarrhea | enteritis; diarrhoea; soft stool; loose stool; soft stools; colitis | A plain sign, but in rabbits true diarrhea is serious.
m | Heat stroke | heatstroke; overheating; hyperthermia; heat stress; heat exhaustion | Rabbits cool themselves mostly through their ears, so hot days are risky.
m | Obesity | overweight; fat rabbit; being overweight; excess weight | The pellet-stuffed house rabbit is a daily sight.
z | Rabbit syphilis | treponematosis; treponema; treponema paraluiscuniculi; vent disease; spirochetosis; treponema paraluisleporidarum; venereal spirochetosis; treponema cuniculi; spirochaetosis | Crusty noses and vents from a cousin of the human germ.
z | Dacryocystitis | tear duct infection; blocked tear duct; nasolacrimal duct obstruction; blocked tear ducts; runny eyes; epiphora; nasolacrimal duct disease; tear duct obstruction; nasolacrimal obstruction; weepy eye; white eye discharge | Milky tears usually trace back to a long tooth root.
z | Conjunctivitis | eye infection; pink eye; ocular discharge; bacterial conjunctivitis; red eye | Common and general, so it is seldom named first.
z | Uveitis | lens-induced uveitis; iris abscess; phacoclastic uveitis; phacolytic uveitis; hypopyon | A white lump in the iris is a classic mark of E. cuniculi.
z | Cataract | cataracts; juvenile cataract | Seen in young rabbits infected before birth.
z | Corneal ulcer | corneal ulcers; ulcerative keratitis; keratitis; scratched cornea; scratched eye; corneal abrasion | Hay pokes and head tilt both put the big eyes at risk.
z | Exophthalmos | bulging eye; bulging eyes; proptosis; eye bulging; protruding eye | A bulging eye often means pus behind it.
z | Thymoma | thymic lymphoma; thymomas; thymus tumor; mediastinal mass; thymic tumor | Both eyes bulge when the rabbit is stressed, a clue vets love.
z | Middle ear infection | otitis media; otitis interna; otitis; ear infection; inner ear infection; otitis media-interna; ear base abscess; otitis externa; ear abscess | Lop ears trap wax and pus deep in the skull.
z | Pneumonia | bacterial pneumonia; bronchopneumonia; lung infection; lower respiratory infection | Rabbits hide it until they are breathing hard.
z | Bordetellosis | bordetella; bordetella bronchiseptica | Often carried harmlessly by rabbits but passed to guinea pigs.
z | Staphylococcosis | staph; staphylococcus aureus; staphylococcal infection; staphylococcus; staph infection | Behind many abscesses, sore feet and udder infections.
z | Pseudomonas dermatitis | blue fur disease; pseudomonas; pseudomonas aeruginosa; blue fur | A wet dewlap can turn blue-green from this germ.
z | Moist dermatitis | slobbers; wet dewlap; dewlap dermatitis; drooling; ptyalism; sore dewlap; wet chin; dewlap infection; hypersalivation; slobber | A drooly, soggy chin that points to sore teeth.
z | Urine scald | urine scalding; urinary incontinence; hutch burn; urine burn; perineal dermatitis; incontinence; wet bottom | Skin burned by urine, often in a fat or arthritic rabbit.
z | Uneaten cecotropes | poopy butt; cecotrope problems; intermittent soft cecotropes; cecal dysbiosis; intermittent soft cecotropes syndrome; sticky bottom; dirty bottom; excess cecotropes; cecotroph; dysbiosis; mushy stool; caking; uneaten cecotrophs | Night droppings stuck to the fur are often mistaken for diarrhea.
z | Bloat | gastric dilatation; gastric dilation; intestinal obstruction; GI obstruction; gastric obstruction; gut obstruction; intestinal blockage; gastric dilatation volvulus; blockage; gastrointestinal obstruction; gas; GDV; pellet obstruction | A tight, painful stomach that kills faster than stasis does.
z | Gastric ulcer | gastric ulcers; stomach ulcer; stomach ulcers; gastric ulceration | A quiet companion of stress that is mostly found after death.
z | Enterotoxemia | clostridium spiroforme; clostridial enterotoxemia; clostridium; antibiotic-associated enterotoxemia; clostridium difficile; antibiotic toxicity; antibiotic-associated diarrhea; antibiotic enterotoxemia; clostridial enteritis; clostridial overgrowth | The reason vets never give rabbits oral amoxicillin.
z | Mucoid enteropathy | mucoid enteritis; epizootic rabbit enteropathy; ERE; epizootic enteropathy | Jelly-like stool in just-weaned kits.
z | Cecal impaction | caecal impaction; impaction; impacted cecum; cecoliths | A cecum packed with dry, doughy material.
z | Megacolon | cow pile syndrome; megacolon syndrome; checkered giant megacolon; dysautonomia; rabbit dysautonomia | Linked with spotted rabbits that carry two copies of the English gene.
z | Colibacillosis | e coli; e. coli; escherichia coli; enteropathogenic e coli | A killer of kits around weaning.
z | Rotavirus | rotavirus infection; rotaviral enteritis; astrovirus | A gut virus that strikes when milk antibodies fade.
z | Tyzzer's disease | clostridium piliforme; bacillus piliformis; tyzzers | Sudden diarrhea in stressed young rabbits.
z | Pinworms | passalurus; passalurus ambiguus; rabbit pinworm; oxyurid; pinworm | Little white threads that upset owners more than rabbits.
z | Tapeworm | cittotaenia; tapeworms; cittotaenia variabilis; mosgovoyia | Seen in rabbits that graze outdoors.
z | Cysticercosis | taenia pisiformis; cysticercus pisiformis; cysticercus; taenia serialis; coenurosis; coenurus; tapeworm cysts; coenurus serialis | Here the rabbit carries a dog tapeworm's cysts.
z | Fleas | flea; flea infestation; spilopsyllus cuniculi; ctenocephalides; cat fleas; rabbit flea | Usually caught from the family cat.
z | Ringworm | dermatophytosis; trichophyton mentagrophytes; trichophyton; microsporum; dermatophyte; microsporum canis | A bald patch that spreads to the children.
z | Sarcoptic mange | scabies; sarcoptes; sarcoptes scabiei; mange; notoedres; notoedric mange; burrowing mites | Itchy and crusty, but rarer than the ear mite form.
z | Lice | haemodipsus; haemodipsus ventricosus; louse; pediculosis; rabbit louse | Uncommon in house rabbits, and a sign of poor care.
z | Ticks | tick; tick infestation; tick paralysis; haemaphysalis; haemaphysalis leporispalustris | Outdoor rabbits collect them around the ears.
z | Bot fly larva | cuterebra; warbles; warble; botfly; cuterebriasis; bot fly; cuterebra larva; botfly larva; bots | A single fat maggot breathes through a hole in the skin.
z | Barbering | hair pulling; fur pulling; fur chewing; overgrooming; trichotillomania; hair loss; alopecia; fur loss; pica | Bored or bossy rabbits chew fur off themselves or their friends.
z | Bite wounds | fighting injuries; fight wounds; wounds; dog attack; predator attack; rabbit fight injuries; bite wound; fighting; wound; predator injury | Two unneutered males can do shocking damage.
z | Mastitis | blue breasts; mammary infection; blue breast; septic mastitis; cystic mastitis; cystic mammary disease | A nursing doe's hot, blue udder.
z | Pregnancy toxemia | ketosis; toxemia of pregnancy; pregnancy toxaemia; toxemia; ketoacidosis | Hits fat does in the last week of pregnancy.
z | Hepatic lipidosis | fatty liver; fatty liver disease; fatty liver syndrome; lipidosis | What happens when a fat rabbit goes too long without food.
z | False pregnancy | pseudopregnancy; phantom pregnancy; pseudocyesis | Nest building and fur plucking with no babies to show.
z | Pyometra | uterine infection; endometritis; metritis; mucometra; hydrometra; infected uterus | Another of the uterus problems that spaying prevents.
z | Endometrial hyperplasia | uterine hyperplasia; cystic endometrial hyperplasia; endometrial venous aneurysm; endometrial aneurysm; uterine polyp; uterine polyps; endometrial venous aneurysms | Blood in the urine of a doe may really come from the uterus.
z | Dystocia | difficult birth; stuck kit; fetal death; retained fetus; egg bound; difficult kindling; kindling problems | Rare, because does usually kindle within minutes.
z | Mammary tumor | mammary cancer; mammary carcinoma; mammary adenocarcinoma; breast cancer; mammary gland tumor; mammary dysplasia; mammary tumors | Often goes along with uterine cancer.
z | Testicular tumor | testicular cancer; interstitial cell tumor; seminoma; sertoli cell tumor; granular cell tumor; testicular neoplasia | An old buck with one oversized testicle.
z | Orchitis | testicular infection; epididymitis; scrotal abscess; testicle infection | Fight wounds and Pasteurella are the usual starting points.
z | Lymphoma | lymphosarcoma; leukemia; cutaneous lymphoma; lymphoid leukemia | The leading cancer of younger rabbits.
z | Skin tumor | trichoblastoma; basal cell tumor; lipoma; squamous cell carcinoma; melanoma; trichoblastomas; papilloma; skin cancer; collagen nevus; fibrosarcoma; trichofolliculoma; tumor of the skin | The trichoblastoma is a harmless bump that is seen more than the rest.
z | Kidney disease | renal failure; chronic kidney disease; kidney failure; CKD; renal disease; chronic renal failure; acute kidney injury; interstitial nephritis; nephritis; acute renal failure | E. cuniculi scars the kidneys, usually without a clue at home.
z | Kidney stones | nephrolithiasis; renal calculi; nephroliths; kidney stone; ureteral stone; ureterolith; ureteral stones; renal stones; ureteral obstruction; hydronephrosis | Calcium that settles too early, before it gets to the bladder.
z | Cystitis | UTI; urinary tract infection; bladder infection; hematuria; bloody urine; urinary infection; blood in urine | Often blamed for red urine that turns out to be pigment.
z | Arthritis | osteoarthritis; spondylosis; degenerative joint disease; joint disease; spondylosis deformans; spinal arthritis; hip arthritis | An older rabbit that no longer cleans its rear may simply hurt.
z | Splay leg | splayleg; splay legs; splayed legs; hip dysplasia; splayed leg; hip subluxation; splay-leg | A leg that slides sideways from a young age.
z | Broken leg | fracture; tibial fracture; limb fracture; broken bone; fractured leg; fractures; leg fracture; femoral fracture; fractured tibia | Thin bones and strong muscles are a bad mix.
z | Heart disease | cardiomyopathy; congestive heart failure; heart failure; valvular disease; CHF; dilated cardiomyopathy; mitral valve disease; arrhythmia; atrial fibrillation; tricuspid regurgitation; hypertrophic cardiomyopathy | Pet rabbits now live long enough to get it.
z | Lead poisoning | lead toxicosis; plumbism; lead toxicity; lead; heavy metal toxicosis; lead paint; heavy metal poisoning | House rabbits gnaw on old painted baseboards.
z | Plant poisoning | toxic plant ingestion; poisoning; toxicosis; oxalate toxicosis; plant toxicosis; toxic plants; milkweed | Broad, since rabbits taste most things they pass.
z | Fipronil toxicosis | frontline; fipronil; frontline toxicity; frontline toxicosis | The dog and cat flea product that rabbits must never get.
z | Electrocution | electric cord bite; electrical burn; cord chewing; chewed cord; electric shock; electrical injury; cable chewing; electric cord injury | Rabbits mistake lamp cords for roots.
z | Osteoporosis | metabolic bone disease; nutritional osteodystrophy; calcium deficiency; vitamin D deficiency; nutritional secondary hyperparathyroidism; osteopenia; hypovitaminosis D | Suspected in indoor rabbits with soft jaws and no sun.
z | Septicemia | sepsis; bacterial septicemia; blood infection; blood poisoning; bacteremia | Where a hidden abscess can end up.
z | Coronavirus | rabbit enteric coronavirus; rabbit coronavirus | A breeder's problem in very young kits.
z | Rodenticide poisoning | rodenticide; rat poison; anticoagulant rodenticide; brodifacoum; rat bait | A free-roaming rabbit finds the bait meant for rats.
z | Dislocated hip | hip luxation; hip dislocation; coxofemoral luxation; dislocation; luxated hip | A jump off a couch can pop a joint.
z | Avocado toxicosis | avocado | One of the few foods with solid evidence of harm in rabbits.
z | Overgrown nails | long nails; ingrown nails; overgrown claws; broken nail; torn nail | Soft carpet does not wear claws down, so house rabbits need regular trims.
z | Dehydration | dehydrated | When a rabbit stops drinking, its gut contents dry out and slow down.
z | Cancer | tumor; tumors; neoplasia | Uterine cancer leads the list, so this general word is safe but vague.
z | Parasites | parasite; worms; intestinal parasites; intestinal worms | A group word for the mites, worms and protozoa that rabbits carry.
z | Dermatitis | skin infection; skin disease; bacterial dermatitis; pyoderma | A broad word, since rabbit skin suffers from damp, mites and fur loss alike.
z | Poor diet | malnutrition; low fiber diet; lack of hay; lack of fiber | Too little hay sits behind much of the tooth and gut trouble.
z | Scent gland impaction | dirty scent glands; impacted scent glands; inguinal gland impaction | Smelly brown wax collects in the pockets beside the vent.
z | Septic arthritis | joint infection; osteomyelitis; bone infection | Infected feet can spread germs into the joints and bone.
z | Shock | circulatory shock; hypovolemic shock | A sick rabbit in shock has a slow heart and a cold body.
z | Blindness | loss of vision; vision loss | Often unnoticed, because rabbits map their home by whiskers and smell.
o | Liver lobe torsion | hepatic lobe torsion; twisted liver; liver torsion; twisted liver lobe; torsion of the liver | Looks just like stasis until the blood count falls.
o | Appendicitis | infected appendix; vermiform appendicitis | Rabbits have an appendix, and it can turn septic.
o | Shope fibroma | rabbit fibromatosis; fibromatosis; shope fibroma virus; fibroma; rabbit fibroma virus; rabbit fibroma | Skin lumps of wild cottontails, passed on by biting insects.
o | Oral papillomatosis | rabbit oral papillomavirus; oral papilloma; oral warts; oral papillomavirus; oral papillomas; papillomatosis | Tiny white bumps under the tongue that go away.
o | Rabbitpox | rabbit pox; rabbitpox virus | A laboratory outbreak disease that house rabbits do not see.
o | Herpesvirus infection | leporid herpesvirus; herpes simplex encephalitis; herpes simplex; herpesvirus; leporid herpesvirus 4; herpes encephalitis; human herpes simplex; cold sore virus | A person's cold sore can kill a pet rabbit.
o | Rabies | rabies virus | An outdoor hutch and a raccoon are all it takes.
o | Tularemia | rabbit fever; francisella tularensis; francisella; tularaemia | Called rabbit fever, though it mostly affects wild ones.
o | Listeriosis | listeria; listeria monocytogenes | More often reported in breeding does than in pets.
o | Salmonellosis | salmonella | Surprisingly rare in pet rabbits.
o | Yersiniosis | pseudotuberculosis; yersinia pseudotuberculosis; yersinia | Spread by wild rodents and birds in outdoor runs.
o | Tuberculosis | mycobacteriosis; paratuberculosis; mycobacterium; mycobacterial infection | Pygmy rabbits are the famous sufferers, not pets.
o | Necrobacillosis | schmorl's disease; fusobacterium necrophorum; fusobacterium; schmorls; fusobacteriosis | Rotting sores on the face and feet.
o | Chlamydiosis | chlamydia; chlamydia infection | One of the lesser snuffles suspects.
o | Lyme disease | borreliosis; borrelia; borrelia burgdorferi | Better known in the lab, where rabbits were used to study it.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii; toxo | Cat-soiled hay is the usual source.
o | Cryptosporidiosis | cryptosporidium; cryptosporidium cuniculus; crypto | The rabbit strain once made people sick in England.
o | Baylisascariasis | raccoon roundworm; baylisascaris; baylisascaris procyonis; cerebral larva migrans; larva migrans; neural larva migrans; raccoon roundworm larvae | Raccoon droppings on the lawn cause a hopeless head tilt.
o | Stomach worms | graphidium strigosum; trichostrongylus; obeliscoides; trichostrongylus retortaeformis; obeliscoides cuniculi; roundworms; graphidium | Worms of grazing rabbits, hardly met indoors.
o | Liver fluke | fasciola hepatica; flukes; fascioliasis; fluke | Rabbits on wet pasture can pick up the sheep parasite.
o | Demodectic mange | demodex; demodex cuniculi; demodicosis | A rare hair follicle mite.
o | Harvest mites | chiggers; trombicula; neotrombicula; chigger; trombiculosis; neotrombicula autumnalis; harvest mite | Orange dots on autumn ears.
o | Sebaceous adenitis | exfoliative dermatitis; scaling dermatosis; exfoliative dermatosis | Heavy flaking with a link to thymus tumors.
o | Cutaneous asthenia | ehlers-danlos syndrome; ehlers danlos; dermatosparaxis; skin fragility; ehlers-danlos | Skin that tears like wet paper.
o | Pseudopterygium | aberrant conjunctival overgrowth; conjunctival overgrowth; corneal occlusion syndrome; conjunctival stricture; corneal membrane; precorneal membranous occlusion; conjunctival centripetalization; aberrant conjunctival stricture | A curtain of pink tissue grows over the eye, almost only in rabbits.
o | Cherry eye | harderian gland prolapse; prolapsed third eyelid gland; third eyelid gland prolapse; prolapsed deep gland of the third eyelid; harderian gland hyperplasia | A pink bulge at the inner corner is not just a Bulldog problem.
o | Glaucoma | buphthalmia; inherited glaucoma; congenital glaucoma; buphthalmos; hydrophthalmos | New Zealand White rabbits carry a gene for it.
o | Entropion | rolled eyelid; rolled in eyelids; eyelid entropion; eyelid abnormality | Seen in rabbits bred for wrinkled faces.
o | Corneal lipidosis | lipid keratopathy; corneal dystrophy; hypercholesterolemia; corneal lipid deposits; high cholesterol | Rabbits on fatty food get cloudy, fatty eyes.
o | Atherosclerosis | arteriosclerosis; hardening of the arteries | Rabbits are an old model for human artery disease.
o | Hyperadrenocorticism | adrenal disease; cushings; testosterone-secreting adrenal tumor; adrenocortical tumor; cushings disease; adrenal tumor; hyperandrogenism | A neutered buck that acts like a teenager again.
o | Hyperthyroidism | thyroid tumor; thyroid cancer; thyroid carcinoma; thyroid adenoma; overactive thyroid | A newly noticed problem in thin old rabbits.
o | Diabetes mellitus | diabetes; stress hyperglycemia; high blood sugar; hyperglycemia | High sugar in a rabbit is usually stress and not this.
o | Vitamin A disorder | vitamin A deficiency; vitamin A toxicosis; hypervitaminosis A; hypovitaminosis A | A breeder's feed problem that causes brain defects in kits.
o | Floppy rabbit syndrome | exertional rhabdomyolysis; myopathy; floppy bunny; muscle weakness; floppy rabbit | Limp, weak rabbits have a long list of possible reasons.
o | Epilepsy | seizures; seizure; idiopathic epilepsy; seizure disorder; fits | Said to run in white, blue-eyed rabbits.
o | Disc disease | IVDD; intervertebral disc disease; intervertebral disk disease; slipped disc; herniated disc; spinal cord compression | Backs go wrong without a fall, too.
o | Syringomyelia | | Fluid pockets in the cord, known more from Cavaliers.
o | Pleural effusion | pyothorax; pleuritis; chest abscess; lung abscess; pulmonary abscess; empyema; pleuropneumonia; pericarditis; pericardial effusion | Pasteurella quietly fills the chest with pus.
o | Lung metastasis | pulmonary metastasis; metastatic uterine cancer; lung cancer; metastatic cancer; pulmonary neoplasia; metastasis | The late price of an unspayed uterus.
o | Tracheal stenosis | tracheal injury; post-intubation tracheal stenosis; tracheal stricture; intubation injury; tracheal necrosis; tracheal trauma | A side effect of a difficult breathing tube.
o | Osteosarcoma | bone cancer; bone tumor; bone neoplasia | Reported in the jaw and skull, but not often.
o | Polycystic kidney disease | renal cysts; PKD; kidney cyst; polycystic kidneys; renal cyst | Inherited kidney bubbles found in some laboratory rabbits.
o | Frostbite | ear tip necrosis; frostbitten ears; dry gangrene of the ear; ear gangrene | Ears are the first thing to suffer from cold.
o | Fear and aggression | behavior problems; stress; aggression; depression; boredom; house soiling; urine spraying; behavioral problems; fear; anxiety; spraying; behavioral problem | Behavior trouble is a true reason for vet visits.
o | Anemia | blood loss; immune-mediated hemolytic anemia; iron deficiency anemia; low red blood cells | Usually points back to uterus, liver or lead.
o | Mycoplasmosis | mycoplasma; mycoplasma pulmonis | Found in some snuffly rabbits, with its importance unclear.
o | Moraxella | moraxella catarrhalis; moraxella infection | A nose germ that turns up in snuffles cultures.
o | Giardiasis | giardia; giardia duodenalis | Usually harmless in rabbits, so it is seldom blamed.
o | Plague | yersinia pestis; bubonic plague | Wild rabbits in the American West carry it, and cats catch it from them.
o | Whipworm | trichuris leporis; trichuris | A worm of outdoor rabbits that seldom causes trouble.
o | Vitamin E deficiency | hypovitaminosis E; nutritional muscular dystrophy; muscular dystrophy; white muscle disease; selenium deficiency | Old feed loses vitamin E, and muscles pay the price.
o | Hydrocephalus | water on the brain; dome-shaped head | A domed-head birth defect, tied to vitamin A problems in the doe.
o | Hereditary ataxia | hereditary tremor; ataxia; inherited ataxia; tremor | Wobbly kits known mostly from laboratory lines.
o | Spina bifida | neural tube defect; spinal birth defect | A rare defect of the lower spine.
o | Birth defects | congenital defect; congenital defects; birth defect; deformity | A broad answer for the odd kit that is born wrong.
o | Dwarfism | peanut kit; dwarf gene; hypopituitary dwarfism; double dwarf; peanut | Breeders call a kit with two dwarf genes a peanut, and it does not survive.
o | Kidney tumor | embryonal nephroma; nephroblastoma; renal tumor; renal carcinoma; kidney cancer | Often a harmless surprise, sometimes with thick, extra-red blood.
o | Osteoma | osteomas; benign bone tumor; jaw osteoma | A hard, benign bump on a jaw.
o | Aural hematoma | ear hematoma; ear haematoma | Lop-eared head shakers can burst an ear vessel.
o | Burns | burn; thermal burn; heating pad burn | Heating pads and stoves are the usual suspects.
o | Hypothermia | low body temperature; being chilled | A cold rabbit with stasis is in serious danger.
o | Hypothyroidism | low thyroid; underactive thyroid | Hardly ever proven in rabbits.
o | Soft tissue calcification | metastatic calcification; aortic calcification; aortic mineralization; arterial calcification; vitamin D toxicosis; hypervitaminosis D | Too much vitamin D or failing kidneys turn vessels chalky.
o | Trichiasis | distichiasis; eyelash disorder; ingrown eyelashes | Lashes that scratch the eye, more often in Rex rabbits.
o | Metabolic acidosis | acidosis | Sick rabbits upset their blood salts quickly.
o | Electrolyte imbalance | hyponatremia; hypokalemia; low sodium; low potassium | A low sodium level is a bad sign in a sick rabbit.
o | Rectal papilloma | anorectal papilloma; anal papilloma; anorectal papillomas; rectal papillomas | A bright red, cauliflower-like growth at the anus of an older rabbit.
o | Vaginal prolapse | uterine prolapse; rectal prolapse; prolapse | Uncommon in pets and frightening to find.
o | Paraphimosis | penile prolapse; penis injury | Fighting or infection can leave a buck unable to pull back.
o | Deafness | hearing loss | Ear disease in lop breeds can silently take their hearing.
o | Stroke | cerebral infarction; cerebrovascular accident | Often guessed at when a rabbit tilts its head, but seldom proven.
o | Tail injury | degloving; tail degloving; tail pull injury | Grabbing a rabbit by the tail can strip the skin away.
o | Allergy | allergies; asthma; allergic rhinitis | Dusty hay gets the blame, but true allergy is hard to prove.
o | Yeast overgrowth | yeast; cyniclomyces; cyniclomyces guttulatus; saccharomycopsis | A normal gut yeast that blooms when digestion goes wrong.
o | Hernia | diaphragmatic hernia; inguinal hernia | Reported now and then, usually as a surprise on x-rays.
q | Shope papilloma | jackalope; cottontail rabbit papillomavirus; shope papilloma virus; horned rabbit; shope papillomavirus; CRPV; cutaneous papilloma; jackalope virus; papillomavirus | This virus makes dark, horny growths sprout from a wild rabbit's head and face. Richard Shope discovered it in 1933 after hunters in the Midwest reported rabbits with horns.
x | Hairball vomiting | vomiting; regurgitation; coughing up hairballs; throwing up | Rabbits cannot vomit.
x | Scurvy | vitamin C deficiency; cavian leukemia; chinchilla fur slip | That is a guinea pig or chinchilla problem. Rabbits make their own vitamin C.
x | Distemper | canine distemper; feline leukemia; FIV; FIP; panleukopenia; kennel cough | That is a disease of dogs, cats or ferrets.
x | Red urine | cecotrophy; eating droppings; coprophagy; orange urine; thumping; binky; freeze response; shedding; eating cecotropes; molting; porphyrin; porphyrins | That is normal in rabbits.
`),
  prompt("terrier-breed", "A terrier breed", "Breeds with terrier ancestry or a place in a kennel club's terrier group. Toy, bull and extinct terriers count.", `
h | Jack Russell Terrier | jack russell; JRT; jack russel; jack russell terriers; jacks; jack; jack russel terrier | The small white whirlwind that everyone has met.
h | Yorkshire Terrier | yorkie; yorkies; yorkshire terriers; yorkshire | One of the most popular toy dogs in any waiting room.
h | West Highland White Terrier | westie; westies; west highland terrier; west highland; west highland white | The little white dog known for itchy skin.
h | Boston Terrier | boston; bostons; boston terriers; american gentleman | An American favorite in a tuxedo coat.
h | Bull Terrier | english bull terrier; bully; bull terriers; EBT; white cavalier; english bully | The egg-shaped head is famous from ads.
p | Bedlington Terrier | bedlington; bedlingtons; bedlington terriers; rothbury terrier; gypsy dog | It looks like a lamb, and vets recall it for copper in the liver.
m | Scottish Terrier | scottie; scotty; scotties; scottish terriers; aberdeen terrier; scotty dog; scottie dog | A Monopoly token, and a breed prone to bladder cancer.
m | Cairn Terrier | cairn; cairns; cairn terriers; toto | Toto from the film made it famous.
m | Airedale Terrier | airedale; airedales; king of terriers; airedale terriers; waterside terrier; bingley terrier; waterside | The tallest of the classic terriers, once a war messenger.
m | American Pit Bull Terrier | pit bull; pitbull; APBT; pit bull terrier; pit; pitbulls; pitties; pittie; pitbull terrier; pit bulls; american pitbull terrier; old family red nose; red nose pit bull; blue nose pit bull; blue pit; red nose; blue nose; colby | Everybody knows the pit bull, though some forget that terrier is in the name.
m | Staffordshire Bull Terrier | staffy; staffie; staffordshire; staffy bull; staffies; staffys; SBT; staffordshire bull terriers; stafford; staffordshire terrier; staff | Britain's beloved short, wide, smiling terrier.
m | American Staffordshire Terrier | amstaff; am staff; american staffordshire; american staffy; american staffordshire terriers; amstaffs; am-staff | The show-ring cousin of the pit bull.
m | Border Terrier | border; borders; border terriers | An otter-headed terrier known to neurologists for cramping episodes.
m | Rat Terrier | rat terriers; american rat terrier; rattie; feist; ratting terrier; decker rat terrier; decker | An all-American farm dog, often mistaken for a Jack Russell.
m | Wire Fox Terrier | wire fox; wirehaired fox terrier; wire-haired fox terrier; wire fox terriers; snowy; asta; wirehaired terrier; wire haired fox terrier; wirehair | A record winner at Westminster, and Tintin's dog.
m | Fox Terrier | fox terriers; foxie; foxy; foxies | A half answer, since smooth and wire are now two breeds.
m | Soft Coated Wheaten Terrier | wheaten terrier; wheaten; soft-coated wheaten; wheatie; SCWT; soft coated wheaten; irish soft coated wheaten terrier; wheatens; wheaten terriers | Internists know it for dogs that lose protein.
m | Miniature Schnauzer | mini schnauzer; schnauzer; miniature schnauzers; schnauzers; mini schnauzers; dwarf schnauzer; zwergschnauzer | AKC keeps it in the terrier group, though its roots are German farm dogs.
m | Parson Russell Terrier | parson russell; parson; parson jack russell; parson terrier; PRT; parson jack russell terrier; parsons terrier; parson russell terriers | The longer-legged Russell, named after its hunting parson.
m | Norfolk Terrier | norfolk; norfolks; norfolk terriers | Drop ears tell it from its pricked-ear twin.
m | Norwich Terrier | norwich; norwiches; norwich terriers; cantab terrier; jones terrier | Its ears point up like a witch's hat.
m | Silky Terrier | australian silky terrier; silky; australian silky; sydney silky; silky terriers; silkies; sydney silky terrier; silky toy terrier; sydney terrier | Often taken for an oversized Yorkie.
m | Australian Terrier | aussie terrier; australian terriers; aussie | One of the smallest working terriers, and prone to diabetes.
z | Smooth Fox Terrier | smooth-haired fox terrier; smooth fox; smooth fox terriers; smooth-coated fox terrier; nipper; smooth haired fox terrier; fox terrier smooth | The first Westminster best in show winner was one.
z | Toy Fox Terrier | toy fox; american toy terrier; toy fox terriers; amertoy; TFT; american toy fox terrier | An American miniature that once worked in circuses.
z | Miniature Fox Terrier | mini foxie; mini fox terrier; mini foxy; miniature fox terriers; mini foxie terrier | Australia's little farm companion, better known at home as the mini foxie.
z | Miniature Bull Terrier | mini bull terrier; mini bull; mini bully; miniature bull terriers; mini bull terriers; english miniature bull terrier | A smaller bull terrier known for lenses that slip out of place.
z | Irish Terrier | irish; irish red terrier; irish terriers; red devil; daredevil | The red daredevil of the First World War trenches.
z | Kerry Blue Terrier | kerry blue; irish blue terrier; kerry; kerry blues; kerry blue terriers; kerries | Puppies are born black and fade to blue.
z | Glen of Imaal Terrier | glen of imaal; glen; irish glen of imaal terrier; wicklow terrier; glens; glen of imaal terriers; imaal terrier | A bow-legged Irish terrier that few people have seen.
z | Welsh Terrier | welsh; welsh terriers; welshie | Looks like an Airedale that shrank in the wash.
z | Lakeland Terrier | lakeland; lakie; lakelands; lakeland terriers | A Lake District fox hunter that is easy to confuse with the Welsh.
z | Sealyham Terrier | sealyham; sealy; sealies; sealyham terriers; sealyhams; welsh sealyham | Hitchcock's favorite white terrier is now a very rare breed.
z | Skye Terrier | skye; skyes; skye terriers; greyfriars bobby; isle of skye terrier | Long hair and loyalty, as in the story of Greyfriars Bobby.
z | Cesky Terrier | cesky; bohemian terrier; czech terrier; ceskys; cesky terriers; bohemian terriers | A Czech geneticist made it from Scotties and Sealyhams.
z | Manchester Terrier | manchester; standard manchester terrier; manchesters; manchester terriers; rat catcher; standard manchester | A sleek rat catcher that looks like a tiny Doberman.
z | English Toy Terrier | toy manchester terrier; english toy terrier black and tan; toy manchester; english toy; toy black and tan; ETT; english toy terriers; miniature black and tan terrier | A British rarity with candle-flame ears.
z | Patterdale Terrier | patterdale; patterdales; patterdale terriers; black fell terrier; patt | A tough little working dog that kennel clubs mostly ignore.
z | Fell Terrier | fell; fell terriers; working lakeland; working fell terrier | A type of northern English hunt dog more than a fixed breed.
z | German Hunting Terrier | jagdterrier; deutscher jagdterrier; german jagdterrier; jagd; jagdterriers; german hunt terrier; german jagd terrier; german hunting terriers; jagd terrier | A black-and-tan German hunter whose name is hard to spell.
z | Russell Terrier | english jack russell; russell; russell terriers; russel terrier | The short-legged AKC version of the Jack Russell.
z | Teddy Roosevelt Terrier | teddy; teddies; teddy roosevelt; type b rat terrier; teddy roosevelt terriers; bench-legged feist | A short-legged Rat Terrier named after a president.
z | American Hairless Terrier | hairless terrier; AHT; american hairless; american hairless terriers | All began with one bald Rat Terrier puppy in Louisiana.
z | Biewer Terrier | biewer; biewer yorkie; biewer yorkshire terrier; biewers; biewer terrier a la pom pon; biewer terriers | A tricolor Yorkie from Germany that is now its own breed.
z | Brazilian Terrier | fox paulistinha; terrier brasileiro; paulistinha; brazilian terriers; brazilian fox terrier; fox paulistinho; brazilian | Brazil's national terrier, called Fox Paulistinha at home.
z | Japanese Terrier | nihon terrier; mikado terrier; nippon terrier; oyuki terrier; japanese terriers; nihon teria; nippon | A short-coated lapdog that is rare even in Japan.
z | Black Russian Terrier | BRT; tchiorny terrier; black russian; russian black terrier; stalins dog; black russian terriers; chornyi terrier; blackie | A giant guard dog with Airedale in its mix, so it stretches the word terrier.
z | Tenterfield Terrier | tenterfield; tenterfields; tenterfield terriers | Named after an Australian saddler made famous in a song.
z | Plummer Terrier | plummer; plummers; plummer terriers | Bred by the writer Brian Plummer to hunt rats in packs.
z | Lucas Terrier | lucas; lucas terriers; sporting lucas terrier; sporting lucas; lucases | A small cross of Sealyham and Norfolk lines.
z | Black and Tan Terrier | old english terrier; english black and tan terrier; old english black and tan terrier; rough coated black and tan terrier; black-and-tan terrier; welsh black and tan; black and tan | The old rough ancestor behind many modern terriers.
z | English White Terrier | old english white terrier; white english terrier; english white; white terrier | A Victorian fashion dog that was plagued by deafness and died out.
o | Paisley Terrier | clydesdale terrier; paisley; clydesdale; glasgow terrier; paisley terriers; silky-coated skye terrier | A silky Scottish show dog that helped create the Yorkie.
o | Bull and terrier | bull-and-terrier; half and half; bull and terriers; bull-terrier cross; half-and-half; pit dog | The old fighting cross behind every bull breed terrier.
o | Blue Paul Terrier | blue paul; blue poll; blue pauls | A blue Scottish fighting dog that vanished in the 1800s.
o | Ratonero Bodeguero Andaluz | andalusian terrier; bodeguero; andalusian wine-cellar rat-hunting dog; spanish jack russell; bodeguero andaluz; andalusian ratter; ratonero bodeguero; ratonero; andalusian | A ratter from the sherry cellars of southern Spain.
o | Valencian Terrier | ratonero valenciano; valencian ratter; gos rater valencia; gos rater; perro ratonero valenciano; rater valencia; valencian | Chased rats around the orange groves.
o | Ratonero Mallorquin | majorca ratter; ca rater mallorqui; ca rater; mallorcan ratter; majorcan ratter; mallorquin | The little ratter of Majorca.
o | Chilean Terrier | chilean fox terrier; ratonero chileno; terrier chileno; chilean terriers; fox terrier chileno; chilean | Chile's own breed, starred as Washington in a comic strip.
o | Danish-Swedish Farmdog | dansk-svensk gardshund; danish swedish farm dog; danish-swedish farm dog; DSF | Looks like a terrier but is officially grouped with pinschers.
o | Kromfohrlander | kromi; krom; laensche; kromfohrlaender; kromfohrlander terrier | A German companion dog that began with a Fox Terrier mother.
o | Hunt terrier | hunting terrier; working terrier; earth dog; working terriers; hunt terriers; earthdog; varmint terrier | A job title for terriers that go underground.
o | Treeing Feist | mountain feist; american treeing feist; squirrel dog; american feist; denmark feist; treeing feists; squirrel feist | A Southern squirrel dog with plenty of terrier blood.
o | American Bully | american bullies; XL bully; bully XL; american bully XL; pocket bully; micro bully; exotic bully | A heavy, modern spin-off of the pit bull.
o | Terrier mix | terrier cross; terrier mixes; yorkipoo; morkie; schnoodle; yorkiepoo; jug; jackapoo; jack chi; whoodle; jackshund; chorkie; westiepoo; porkie; bully mix; carkie; JRT mix; jack russell mix; yorkie mix; pit bull mix; pit mix; crossbred terrier; jack rat | A mix and not a breed, but shelters are full of them.
o | Trumpington Terrier | trumpington; cambridge terrier | A lost Cambridge ratter behind the Norwich and Norfolk.
o | Lost regional terrier | shropshire terrier; devon terrier; poltalloch terrier; roseneath terrier; pittenweem terrier; old english ratter; suffolk terrier; pepper and mustard terrier; reedwater terrier; coquetdale terrier; otter terrier; cheshire terrier; roseneath; devon; cheshire; shropshire | Old county and estate terriers were absorbed into modern breeds.
o | Russian Toy | russian toy terrier; moscow toy terrier; moscow toy; russkiy toy | A tiny Russian lapdog that descends from the English Toy Terrier.
o | Gull Terrier | gull terr; pakistani bull terrier; indian bull terrier; gull terrier dog | A white bull-type terrier of Pakistan and India.
q | Dandie Dinmont Terrier | dandie dinmont; dandie; dandies; hindlee terrier; dandie dinmont terriers; dandy dinmont; dandie dinmonts; dandy dinmont terrier | It is named after a fictional farmer in a Walter Scott novel. Few breeds take their name from a character in a book.
x | Tibetan Terrier | dhokhi apso; tibetan; TT; tsang apso | A Tibetan companion dog that Western travelers misnamed. It is not a terrier.
x | Affenpinscher | miniature pinscher; brussels griffon; min pin; standard schnauzer; giant schnauzer; pinscher; doberman pinscher; german pinscher; monkey dog | Good at catching rats, but it is a pinscher, schnauzer or toy type.
x | Dachshund | beagle; corgi; basset hound; wiener dog; whippet; chihuahua; pug; french bulldog; papillon; shih tzu; havanese; lhasa apso; italian greyhound | Small, but not a terrier.
x | Border Collie | australian shepherd; australian cattle dog; scottish deerhound; irish setter; irish wolfhound; bulldog; boxer | That is not a terrier.
x | Maltese | maltese terrier; bichon frise; bichon; coton de tulear; maltese dog | Sometimes called a terrier, but kennel clubs class it as a toy or bichon type.
`),
  prompt("seizure-behavior-drug", "A drug used for seizures or behavior in animals", "Seizure control, anxiety, fear, aggression, compulsions, urine marking or old-age confusion. Supplements and pheromones count, and so do brand names.", `
h | Phenobarbital | phenobarb; pheno; phenobarbitone; epiphen; luminal; fidoquel; soliphen; epityl; phenoleptil; fidoquel-CA1 | The oldest and most trusted seizure pill in dogs and cats.
h | Levetiracetam | keppra; keppra XR; levetiracetam ER; LEV | Neurologists and emergency vets reach for it because it is so gentle.
h | Diazepam | valium; rectal diazepam; diazepam rectal | The injection everyone pictures for a seizing patient.
h | Trazodone | desyrel; traz; trazadone; oleptro | The before-the-vet-visit pill in many cupboards.
h | Fluoxetine | prozac; reconcile; reconcile chewables; sarafem | Prozac for dogs always gets a smile, and there is a licensed version.
p | Potassium bromide | bromide; KBr; k-brovet; libromide; sodium bromide; bromides; K-BroVet-CA1; potassium bromide chews; epilease | A salt from the 1800s that still controls dog seizures but inflames cat lungs.
m | Gabapentin | neurontin; gaba; gabbies | Used mostly for pain and for calming cats, with seizures as its original job.
m | Zonisamide | zonegran; zoni | A twice-a-day human drug that found a home in dogs.
m | Midazolam | versed; intranasal midazolam; nasal midazolam; midazolam nasal | Squirted up the nose, it can stop a seizure on the kitchen floor.
m | Alprazolam | xanax | The thunderstorm pill that many dog owners recognize.
m | Clomipramine | clomicalm; anafranil | The first drug licensed for dogs that panic when left alone.
m | Dexmedetomidine gel | sileo; dexmedetomidine; dexdomitor; oromucosal dexmedetomidine; dexmedetomidine oromucosal gel; dexmed | A gel dabbed on the gums before fireworks.
m | Imepitoin | pexion | One drug for both epilepsy and noise fear.
m | Acepromazine | ace; promace; aceproject; acetylpromazine | An old standby that makes a pet sleepy without taking away the fear.
m | Selegiline | anipryl; l-deprenyl; deprenyl; eldepryl; selgian | Best known as the pill for senile dogs.
m | Pheromone | feliway; adaptil; pheromones; comfort zone; DAP; dog appeasing pheromone; feliway optimum; cat appeasing pheromone; facial pheromone; pheromone diffuser; feline facial pheromone; dog-appeasing pheromone; pheromone collar; feliway multicat; equine appeasing pheromone; pig appeasing pheromone | A scent message rather than a drug, and sold in every pet store.
m | CBD | cannabidiol; cannabis oil; hemp oil; CBD oil; cannabis; cannabinoid; epidiolex; hemp | Owners ask about it weekly, and studies are still catching up.
m | Amitriptyline | elavil | A human antidepressant once common for cats that mark or lick.
m | Pregabalin | lyrica; bonqat | A stronger sibling of gabapentin with a licensed cat liquid.
m | Propofol | diprivan; propoflo; rapinovet | The step up when a seizure will not stop.
m | Lorazepam | ativan | Human hospitals prefer it for seizures, and some vets do too.
m | Buspirone | buspar | A mild pill for a cat bullied by its housemates.
m | SSRI | SSRIs; selective serotonin reuptake inhibitor; serotonin reuptake inhibitor | The class that holds Prozac, and the usual first choice for lasting anxiety.
m | Benzodiazepine | benzodiazepines; benzo; benzos | The Valium family covers both seizures and panic, so the class name works well here.
m | Anticonvulsant | anticonvulsants; antiepileptic; antiepileptic drug; antiseizure drug; anti-seizure medication; AED | It restates half the prompt, but it is a correct class name.
m | Sedative | sedatives; tranquilizer; tranquilizers | A loose word that owners use for anything calming.
z | Paroxetine | paxil; seroxat | A Prozac cousin for anxious pets.
z | Sertraline | zoloft; lustral | Another human antidepressant that vets use when the first one fails.
z | Fluvoxamine | luvox | The serotonin pill that is named last, after its famous relatives.
z | Clonidine | catapres | A blood pressure pill that blunts panic in dogs.
z | Clorazepate | tranxene; clorazepate dipotassium | An add-on seizure pill that few owners have heard of.
z | Clonazepam | klonopin; rivotril | A longer-acting relative of Valium.
z | Oxazepam | serax | A gentle Valium relative tried in anxious cats.
z | Temazepam | restoril | A sleeping pill that seldom reaches pets.
z | Chlordiazepoxide | librium | The very first of the Valium family.
z | Topiramate | topamax | A migraine and seizure pill for hard-to-treat dogs.
z | Felbamate | felbatol | An add-on that does not sedate, but needs liver checks.
z | Primidone | mysoline; mylepsin; neurosyn | An old dog seizure drug that turns into phenobarbital in the body.
z | Phenytoin | dilantin; diphenylhydantoin; fosphenytoin; cerebyx | A human classic that dogs clear too fast to use.
z | Lacosamide | vimpat | A newer human drug used mainly in intensive care.
z | Pentobarbital | nembutal; pentobarbitone; pentobarb | Remembered for euthanasia, yet it can also silence a seizure.
z | Ketamine | ketaset; ketalar; vetalar | Added for seizures that shrug off everything else.
z | Isoflurane | sevoflurane; inhalant anesthesia; gas anesthesia; iso; sevo; inhalant anesthetic | Gas anesthesia is the last resort in a seizure crisis.
z | Alfaxalone | alfaxan; alfaxan multidose | A cat-friendly anesthetic that also quiets seizures.
z | Valproic acid | valproate; depakote; depakene; divalproex; sodium valproate; divalproex sodium | Leaves a dog's body too fast to be useful.
z | Carbamazepine | tegretol | Used by some equine vets for headshaking.
z | Cyproheptadine | periactin | An allergy pill tried for headshaking horses and spraying cats.
z | Doxepin | sinequan | An itchy-dog antidepressant for paws licked raw.
z | Imipramine | tofranil | Used now and then for dogs that pee when excited.
z | Nortriptyline | pamelor; aventyl | A tricyclic that vets rarely name.
z | Mirtazapine | mirataz; remeron | An antidepressant that vets use mostly for appetite.
z | Venlafaxine | effexor | A human antidepressant tried in a few cats and sleepy dogs.
z | Propranolol | inderal | A beta-blocker that calms the racing heart of fear.
z | Tasipimidine | tessie | A newer European liquid for dogs that fear being alone.
z | Alpha-2 agonist | detomidine; detomidine gel; dormosedan; xylazine; dormosedan gel; medetomidine; romifidine; rompun; domitor | Sedates a frightened horse for the farrier or clippers.
z | Reserpine | serpasil; rauwolfia | A long-lasting horse calmer that show stewards test for.
z | Chlorpromazine | thorazine; promazine; sparine | An old antipsychotic that acepromazine replaced.
z | Haloperidol | haldol | A human antipsychotic tried for feather-picking parrots.
z | Melatonin | circadin | A sleep hormone sold for noise fear and old-dog nights.
z | L-theanine | anxitane; theanine; solliquin; composure; suntheanine | The calming part of green tea in a chew.
z | Tryptophan | l-tryptophan; 5-HTP; calming paste; calmex | The turkey amino acid turned calming treat.
z | Medium-chain triglycerides | MCT oil; neurocare diet; MCT; purina neurocare; ketogenic diet; medium chain triglyceride; bright mind; mct diet; coconut oil; medium-chain triglyceride diet | A special fat that feeds the brain and trims some dogs' seizures.
z | Herbal calming product | valerian; valerian root; chamomile; rescue remedy; bach flower; bach flower remedy; herbal remedy; lavender; harmonease; magnolia extract; passionflower; skullcap; zenifel; catnip; silver vine | Gentle, popular and short on proof.
z | Naltrexone | revia | Opioid blockers that have been tried for endless tail chasing and cribbing.
z | Megestrol acetate | ovaban; megestrol; megace | Once stopped cats from spraying, at a high health cost.
z | Deslorelin | suprelorin; deslorelin implant; ovuplant; castration implant | A chemical castration implant used for hormone-fed behavior.
z | Altrenogest | regumate; regu-mate; matrix | Smooths out moody mares by keeping them out of heat.
z | Memantine | namenda | An Alzheimer's drug tried in spinning and tail-chasing dogs.
z | Rufinamide | banzel | A human seizure drug that has been studied in dogs but is little used.
z | Citalopram | celexa; escitalopram; lexapro | A human antidepressant that is risky for a dog's heart in overdose.
z | Oxcarbazepine | trileptal | A cousin of carbamazepine that vets rarely try.
z | Desipramine | norpramin | An old human tricyclic once tested for paw licking.
z | Duloxetine | cymbalta | A human mood and nerve pain drug with little pet use.
z | Pindolol | visken | A beta-blocker that was tried together with antidepressants.
z | Fluphenazine | prolixin; prolixin decanoate; modecate; fluphenazine decanoate | A long-acting shot for show horses that can cause frantic movement.
z | Perphenazine | trilafon; perphenazine enanthate | A long-acting tranquilizer used when wild hoofed animals are moved.
z | Azaperone | stresnil | Pig vets use it to stop newly mixed pigs from fighting.
z | Medroxyprogesterone | depo-provera; medroxyprogesterone acetate; MPA; progestin; progestins | A hormone shot that once calmed roaming, spraying males.
z | Delmadinone | tardak; delmadinone acetate; ypozane; osaterone | An anti-testosterone shot sold in Europe and Australia.
z | Naloxone | narcan | The overdose antidote briefly stops some horses from cribbing.
z | Amantadine | symmetrel | A pain helper that was first a flu drug, and only rarely a behavior one.
z | Lamotrigine | lamictal | Dogs turn it into something that harms the heart.
z | Antidepressant | antidepressants | A broad class that turned out to help anxious dogs and spraying cats.
z | Tricyclic antidepressant | TCA; TCAs; tricyclic; tricyclic antidepressants | The older class behind clomipramine and amitriptyline.
z | Anti-anxiety medication | anxiolytic; anxiolytics; anti-anxiety; anti-anxiety drug; anxiety medication | A goal more than a drug class, since many families fit it.
z | Barbiturate | barbiturates | The old sedative class that includes phenobarbital.
z | MAO inhibitor | MAOI; MAOIs; monoamine oxidase inhibitor | The class of selegiline, and a bad mix with other antidepressants.
z | Steroid | prednisone; dexamethasone; prednisolone; corticosteroid; glucocorticoid; steroids | Controls seizures only when brain inflammation or swelling is the cause.
o | Propentofylline | vivitonin; karsivan | Sold in Europe and Australia to perk up dull old dogs.
o | Nicergoline | fitergol; sermion | A European pill for the aging dog brain.
o | S-adenosylmethionine | SAMe; SAM-e; novifit; denosyl; denamarin; ademetionine | A liver supplement that is also sold for foggy old pets.
o | Brain health supplement | senilife; aktivait; phosphatidylserine; ginkgo; apoaequorin; neutricks; coenzyme q10; DHA; fish oil; prevagen; antioxidant; omega-3; antioxidants; ginkgo biloba | Antioxidant blends aimed at old-dog confusion.
o | Hill's b/d | b/d diet; b/d; hills bd; calming diet; royal canin calm; calm diet; hills b/d | Food as a brain medicine.
o | Probiotic | calming care; bifidobacterium longum; purina calming care; BL999 | A gut germ that is sold to calm nervous dogs.
o | Magnesium | magnesium sulfate; magnesium supplement | Sold in horse calming pastes, with mixed evidence.
o | Calcium gluconate | | Stops the tremors and fits of a nursing dog with low calcium.
o | Methylphenidate | ritalin | Reserved for the rare dog with true hyperactivity.
o | Dextromethorphan | robitussin; DXM | A cough medicine once tried for compulsive licking and cribbing.
o | Antihistamine | atarax; chlorpheniramine; diphenhydramine; benadryl; promethazine; vistaril; trimeprazine; hydroxyzine; antihistamines | Sleepy allergy pills that some people use as a mild calmer.
o | Lithium | lithium carbonate; lithium chloride | A human mood drug that is nearly unheard of in pets.
o | Newer antipsychotic | olanzapine; quetiapine; zyprexa; risperdal; aripiprazole; seroquel; risperidone; atypical antipsychotic | A modern antipsychotic for extreme cases.
o | Tiletamine-zolazepam | telazol; zoletil; tiletamine | For darting an animal nobody can touch.
o | Butorphanol | torbugesic; torbutrol; torb | Calms by injection, although pain and cough are its usual jobs.
o | Zolpidem | ambien | A sleeping pill with an odd effect on pets.
o | Perampanel | fycompa | A modern human seizure drug with only a few veterinary reports.
o | Brivaracetam | briviact | The follow-up to Keppra, hardly used in pets so far.
o | Vigabatrin | sabril | An older human seizure drug that never suited dogs.
o | Cenobamate | xcopri | A recent human epilepsy drug that vets mostly only read about.
o | Tiagabine | gabitril | A short-lived human drug tested in dogs and then left aside.
o | Thiamine | vitamin B1; thiamin; thiamine hydrochloride | Cures seizures in cats that were fed too much raw fish.
o | Dextrose | glucose; IV dextrose; corn syrup; karo syrup; sugar | The right answer when low sugar is behind the seizure.
o | Mannitol | osmitrol | Shrinks a swollen brain after long seizures.
o | Pyridoxine | vitamin B6 | An antidote for a few drug and mushroom poisonings that cause fits.
o | Methocarbamol | robaxin | A muscle relaxer for poison tremors, which people confuse with seizures.
o | Amphetamine | adderall; dextroamphetamine; dexedrine | A stimulant once used to test for true hyperactivity in dogs.
o | Atomoxetine | strattera | A human attention drug with almost no track record in pets.
o | Guanfacine | tenex; intuniv | A close relative of clonidine that few vets have tried.
o | Ganaxolone | ztalmy; allopregnanolone; brexanolone | A new human seizure drug modeled on a natural brain steroid.
o | Triazolam | halcion | A very short-acting human sleeping pill from the Valium family.
o | Etomidate | amidate | An anesthetic that has been used for stubborn seizures in people, but rarely in pets.
o | Thiopental | pentothal; methohexital; sodium thiopental | An older anesthetic barbiturate that can silence the brain in a crisis.
o | Ethosuximide | zarontin | A human drug for absence seizures, a type rarely recognized in pets.
o | Bupropion | wellbutrin; zyban | A human antidepressant that can itself trigger seizures in overdose.
o | Pimozide | orap | An old human antipsychotic with only scattered use in animals.
o | Eslicarbazepine | aptiom | A once-daily human relative of oxcarbazepine.
o | Ezogabine | retigabine; potiga | A potassium channel opener withdrawn from human use.
o | Stiripentol | diacomit | A human add-on for a rare childhood epilepsy.
o | Fenfluramine | fintepla | Once a diet pill, and now a drug for rare childhood seizures.
o | Protriptyline | vivactil | A human tricyclic that was tried for dogs with sleep attacks.
o | Suvorexant | belsomra; lemborexant | A modern human sleeping pill that vets are only beginning to study.
o | Levomepromazine | methotrimeprazine | A human tranquilizer from the same family as acepromazine.
o | Taurine | | An amino acid sold in some calming chews with little proof.
q | Alpha-casozepine | zylkene; zylkene equine; casozepine; hydrolyzed milk protein; hydrolyzed casein; milk protein; lactium; alpha casozepine | This calming supplement is a piece of a cow's milk protein, just ten amino acids long. The digestive enzyme trypsin cuts it loose from casein.
x | Maropitant | cerenia; omeprazole; metronidazole; famotidine; ondansetron | That is a stomach and gut drug, and metronidazole can even cause seizures.
x | Apoquel | oclacitinib; cytopoint; cephalexin; lokivetmab; ilunocitinib; zenrelia | An itch, allergy or skin infection drug.
x | Insulin | furosemide; pimobendan; methimazole; vetmedin; enalapril | That treats a hormone or heart disease.
x | Carprofen | rimadyl; meloxicam; metacam; firocoxib; galliprant; grapiprant; NSAID | An anti-inflammatory painkiller, not a seizure or behavior drug.
`),
  prompt("dog-cat-low-platelet-cause", "A cause of a low platelet count in dogs or cats", "Destruction, use, loss, pooling, poor production or a false low result. Infections, drugs, tumors and inherited traits count.", `
h | Immune-mediated thrombocytopenia | ITP; IMT; IMTP; immune thrombocytopenia; immune mediated thrombocytopenia; autoimmune thrombocytopenia; idiopathic thrombocytopenic purpura; primary ITP; immune-mediated platelet destruction; immune thrombocytopenic purpura | The number one suspect in a bruised Cocker Spaniel.
h | Ehrlichiosis | ehrlichia; ehrlichia canis; canine monocytic ehrlichiosis; e canis; ehrlichia ewingii; ehrlichia chaffeensis; tropical canine pancytopenia; CME | Every tick disease lecture pairs it with low platelets.
h | DIC | disseminated intravascular coagulation; disseminated intravascular coagulopathy; consumptive coagulopathy | Clotting everywhere uses platelets up, as every ICU nurse knows.
h | Blood loss | hemorrhage; bleeding; acute hemorrhage; severe bleeding; acute blood loss; loss; platelet loss | People expect a crash in platelets, although the drop is usually mild.
h | Tick-borne disease | tick disease; tick-borne infection; tick fever; tick borne disease; vector-borne disease; rickettsial disease; rickettsial infection; ticks; tick; tick bite; tick bites | A broad answer that nearly every clinician would give.
p | Inherited macrothrombocytopenia | cavalier king charles spaniel; congenital macrothrombocytopenia; macrothrombocytopenia; hereditary macrothrombocytopenia; giant platelets; cavalier; being a cavalier king charles spaniel; beta-1 tubulin mutation; cavalier thrombocytopenia; giant platelet disorder; idiopathic asymptomatic thrombocytopenia; macrothrombocytes; TUBB1 mutation; cavalier macrothrombocytopenia; cavalier king charles; norfolk terrier | Healthy Cavaliers with few but giant platelets make this a favorite clever answer.
m | Anaplasmosis | anaplasma; anaplasma phagocytophilum; granulocytic anaplasmosis; canine granulocytic anaplasmosis | The deer tick infection that often shows itself through low platelets.
m | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii; spotted fever; rickettsiosis; rickettsia | Damaged vessels use up platelets within days of a tick bite.
m | Babesiosis | babesia; babesia canis; babesia gibsoni; babesia rossi; babesia vogeli | Known for anemia, yet platelets often fall harder.
m | Platelet clumping | pseudothrombocytopenia; platelet clumps; clumped platelets; clumping; lab error; EDTA-dependent pseudothrombocytopenia; false low count; artifact; machine error; platelet aggregation; spurious thrombocytopenia; laboratory error; analyzer error; EDTA | In cats, always check the smear before believing the machine.
m | Hemangiosarcoma | HSA; splenic hemangiosarcoma; ruptured splenic mass; splenic tumor; bleeding splenic mass | The bleeding tumor eats platelets in its leaky vessels.
m | Lymphoma | lymphosarcoma; LSA; bone marrow lymphoma; stage V lymphoma; bone marrow cancer | It may crowd the marrow or stir up the immune system.
m | Leukemia | acute leukemia; lymphoblastic leukemia; myeloid leukemia; acute myeloid leukemia; lymphocytic leukemia; acute lymphoblastic leukemia; AML; ALL; chronic lymphocytic leukemia; blood cancer; lymphoid leukemia; cancer of the bone marrow | Cancer cells leave no room for platelet makers.
m | Chemotherapy | chemo; cytotoxic drugs; chemotherapy drugs; cytotoxic chemotherapy; doxorubicin; carboplatin; cyclophosphamide; vinblastine; chemotherapeutic drugs; myelosuppression; myelosuppressive chemotherapy; vincristine; hydroxyurea; toceranib; palladia; cytarabine; masitinib; chlorambucil; leukeran; busulfan; melphalan; rabacfosadine; tanovea; mitoxantrone; chemotherapy toxicity | Expected about a week after treatment, so cancer vets plan for it.
m | Bone marrow failure | bone marrow disease; bone marrow disorder; marrow failure; bone marrow suppression; decreased production; bone marrow hypoplasia; pancytopenia; decreased platelet production | A general answer about an empty platelet factory.
m | Evans syndrome | evans; concurrent IMHA and ITP; evan's syndrome; combined IMHA and ITP; ITP with IMHA | Red cells and platelets are both under attack.
m | Feline leukemia virus | FeLV; feline leukemia; feline leukaemia virus | The first infection to test for in a cat with few platelets.
m | Sepsis | septicemia; bacterial infection; septic shock; endotoxemia; bacteremia; systemic infection; infection; SIRS; systemic inflammation; bacterial sepsis | Severe infection sweeps platelets into tiny clots.
m | Anticoagulant rodenticide poisoning | rat poison; rodenticide; rodenticide toxicosis; anticoagulant rodenticide; brodifacoum; warfarin; anticoagulant rodenticide toxicosis; bromadiolone; rat bait; vitamin K antagonist; vitamin K antagonist rodenticide; diphacinone | Its main effect is on clotting factors, but heavy bleeding also lowers platelets.
m | Drug reaction | drug-induced thrombocytopenia; drug-induced ITP; medication reaction; idiosyncratic drug reaction; drugs; medication; adverse drug reaction; drug-induced immune thrombocytopenia | A reminder to read the medication list.
m | Estrogen toxicosis | estrogen; diethylstilbestrol; estradiol; DES; estrogens; hyperestrogenism; estrogen toxicity; estrogen-induced bone marrow suppression; estriol | Dog marrow is unusually sensitive to this hormone.
m | Viral infection | virus; viral; viruses; viral disease | A fair group answer, since several dog and cat viruses hit the marrow or vessels.
m | Autoimmune disease | autoimmune; immune mediated disease; autoimmune disorder; immune destruction; destruction; platelet destruction; increased destruction | A sound general answer that ITP makes specific.
m | Increased consumption | consumption; platelet consumption; increased use; platelet use | A textbook heading that covers DIC, clots and vessel disease.
z | Leptospirosis | lepto; leptospira | A kidney disease first, but a low platelet count is a helpful clue.
z | Heartworm disease | heartworm; dirofilaria; dirofilaria immitis; caval syndrome; heartworms; dirofilariasis; heartworm infection | Worms in the lung arteries wear out platelets.
z | Lungworm | angiostrongylus; angiostrongylus vasorum; french heartworm; angiostrongylosis; canine angiostrongylosis | A slug-borne worm that makes European dogs bleed.
z | Leishmaniasis | leishmania; leishmania infantum; leishmaniosis; canine leishmaniosis | A Mediterranean sand fly disease with many faces.
z | Bartonellosis | bartonella; bartonella henselae; bartonella vinsonii | Hard to prove, and often listed with a question mark.
z | Hepatozoonosis | hepatozoon canis; hepatozoon; hepatozoon americanum | Caught by swallowing a tick, and rarely the main cause.
z | Cytauxzoonosis | cytauxzoon felis; bobcat fever; cytauxzoon | A Southern cat killer that often drops platelets.
z | Histoplasmosis | histoplasma; histoplasma capsulatum; systemic fungal infection; fungal infection; disseminated histoplasmosis | A fungus that settles right in the marrow and spleen.
z | Parvovirus | parvo; canine parvovirus; CPV; parvoviral enteritis; CPV-2 | It wipes out white cells first and platelets less often.
z | Canine distemper | distemper; canine distemper virus; CDV; distemper virus | The virus gets inside the cells that make platelets.
z | Infectious canine hepatitis | canine adenovirus 1; ICH; CAV-1; adenovirus; canine adenovirus; canine infectious hepatitis; infectious hepatitis | An almost forgotten virus that attacks vessels and liver.
z | Canine herpesvirus | CHV; canine herpes; CHV-1; canine herpesvirus 1; neonatal herpesvirus; herpesvirus | Newborn puppies bleed in spots before they fade.
z | Feline panleukopenia | panleukopenia; panleuk; feline distemper; feline parvovirus; FPV; feline panleukopenia virus | The name counts white cells, but platelets fall as well.
z | FIV | feline immunodeficiency virus; feline AIDS | Less often to blame than feline leukemia virus.
z | FIP | feline infectious peritonitis; feline coronavirus; FIPV | Its vessel inflammation can use up a cat's platelets.
z | Toxoplasmosis | toxoplasma gondii; toxoplasma; toxo | One of the infections found when cats with few platelets are studied.
z | Salmonellosis | salmonella; salmonella septicemia | Gut bacteria that spill into the blood.
z | Aplastic anemia | aplastic pancytopenia; bone marrow aplasia; marrow aplasia; aplastic bone marrow | The marrow turns to fat, and every cell line falls.
z | Myelofibrosis | bone marrow fibrosis; myelophthisis; marrow fibrosis; osteosclerosis | Scar tissue takes over the platelet factory.
z | Myelodysplastic syndrome | myelodysplasia; MDS; preleukemia; myelodysplastic disease | The marrow is busy but makes poor cells.
z | Multiple myeloma | plasma cell tumor; myeloma; plasma cell myeloma; plasma cell neoplasia | Plasma cells crowd the marrow, and thick blood adds to the bleeding.
z | Histiocytic sarcoma | malignant histiocytosis; hemophagocytic histiocytic sarcoma; disseminated histiocytic sarcoma; HS | Tumor cells that swallow blood cells whole.
z | Megakaryocytic leukemia | megakaryoblastic leukemia; acute megakaryoblastic leukemia; AML-M7; M7 leukemia | A cancer of the platelet makers themselves.
z | Amegakaryocytic thrombocytopenia | amegakaryocytic thrombocytopenic purpura; pure megakaryocyte aplasia; megakaryocyte hypoplasia; megakaryocytic hypoplasia; megakaryocyte aplasia; amegakaryocytic | The immune system goes after the factory and not the product.
z | Metastatic cancer | carcinoma; cancer; metastatic carcinoma; metastasis; neoplasia; metastatic neoplasia; tumor; solid tumor; mammary carcinoma; metastases | Nearly any advanced cancer can lower the count.
z | Mast cell tumor | mastocytosis; systemic mastocytosis; mast cell disease; visceral mast cell tumor; mast cell leukemia | Spreads to the marrow only in the worst cases.
z | Splenomegaly | splenic sequestration; enlarged spleen; hypersplenism; sequestration; splenic pooling; platelet sequestration; splenic congestion; spleen | A swollen spleen can hold on to a big share of the platelets.
z | Splenic torsion | twisted spleen; torsion of the spleen | The trapped spleen fills with blood cells.
z | GDV | gastric dilatation volvulus; bloat; gastric torsion; gastric dilatation-volvulus; twisted stomach | Low platelets there warn of DIC.
z | Pancreatitis | acute pancreatitis; acute necrotizing pancreatitis; necrotizing pancreatitis | Severe inflammation around the pancreas uses platelets up.
z | Heat stroke | heatstroke; hyperthermia; overheating; heat injury; heat stress | The count often keeps dropping for a day or two afterward.
z | Vasculitis | vascular inflammation; immune-mediated vasculitis; blood vessel inflammation; cutaneous vasculitis | Platelets stick wherever a vessel wall is sore.
z | Thrombosis | thromboembolism; blood clot; pulmonary thromboembolism; PTE; aortic thromboembolism; saddle thrombus; clot; portal vein thrombosis; blood clots; pulmonary embolism; vena cava thrombosis | Making a big clot spends a lot of platelets.
z | Trauma | hit by car; HBC; polytrauma; major trauma; blunt trauma; vehicular trauma; trauma-induced coagulopathy | Bleeding and clotting both draw on the supply.
z | Surgery | postoperative; major surgery; recent surgery; post-surgical | A short dip after a big operation is expected.
z | Fluid dilution | hemodilution; IV fluids; massive transfusion; dilution; dilutional thrombocytopenia; fluid therapy; fluid resuscitation; dilutional coagulopathy; blood transfusion; transfusion; dilutional; blood transfusions | A lot of fluid spreads the same platelets thinner.
z | Snake bite | snakebite; rattlesnake bite; envenomation; snake envenomation; pit viper bite; rattlesnake envenomation; copperhead bite; viper bite; pit viper envenomation; rattlesnake; crotalid envenomation; adder bite | Rattlesnake venom can wipe out platelets within hours.
z | Bee stings | bee sting; massive bee envenomation; wasp stings; wasp sting; anaphylaxis; bee envenomation; africanized bees; hymenoptera envenomation; anaphylactic shock | Many stings at once can set off immune destruction.
z | Liver disease | liver failure; hepatic failure; cirrhosis; hepatopathy; hepatitis; chronic hepatitis; portal hypertension; acute liver failure; hepatic disease | The liver makes the hormone that tells marrow to build platelets.
z | Kidney disease | uremia; renal failure; hemolytic uremic syndrome; HUS; kidney failure; chronic kidney disease; renal disease; acute kidney injury | Kidney failure hurts how platelets work more than how many there are.
z | Systemic lupus erythematosus | lupus; SLE; systemic lupus | The great imitator can attack platelets among other targets.
z | Immune-mediated hemolytic anemia | IMHA; AIHA; autoimmune hemolytic anemia; immune mediated hemolytic anemia; hemolytic anemia | Clots and shared antibodies often pull platelets down too.
z | Trimethoprim-sulfa | sulfonamides; TMS; sulfa drugs; sulfa; sulfonamide; sulfadiazine; trimethoprim-sulfamethoxazole; sulfa antibiotics; potentiated sulfonamides; sulfadimethoxine; sulfonamide reaction | The antibiotic most famous for this reaction in dogs.
z | Methimazole | felimazole; methimazole reaction; carbimazole; tapazole; methimazole toxicity; thiamazole | A few hyperthyroid cats lose platelets in the first months.
z | Phenobarbital | phenobarb; primidone; anticonvulsants; phenobarbital reaction | A rare marrow side effect of a common seizure drug.
z | Azathioprine | imuran; azathioprine toxicity | Treats the disease in some dogs and causes it in others.
z | Lomustine | CCNU; ceenu | Drops platelets late, and sometimes for a long time.
z | Beta-lactam antibiotic | cephalexin; cefazolin; penicillin; amoxicillin; cephalosporins; antibiotic; antibiotics; cefovecin; beta-lactam; penicillins; convenia; cefonicid; cephalosporin | Common antibiotics that now and then trigger antibodies.
z | Vaccination | recent vaccination; vaccine reaction; modified live vaccine; modified-live vaccine; vaccines; vaccine; distemper vaccine; vaccine-associated thrombocytopenia; vaccine-induced | A small dip can follow some live vaccines, while a link to full ITP is weak.
z | Greyhound | sighthound; greyhounds; being a greyhound; sighthounds; greyhound breed; sight hound; normal breed variation; breed variation | Normal for the breed, so there is no need to panic.
z | Pyometra | uterine infection; infected uterus; closed pyometra | A pus-filled uterus can tip a dog into sepsis.
z | Endocarditis | bacterial endocarditis; infective endocarditis; heart valve infection | Infected heart valves shower the blood with clots and germs.
z | Hemophagocytic syndrome | hemophagocytic lymphohistiocytosis; HLH; hemophagocytosis | Overexcited cleanup cells eat healthy blood cells.
z | Bone marrow necrosis | myelonecrosis; marrow necrosis | Dead marrow, usually after a drug, infection or tumor.
z | Toxin | toxins; poison; poisoning; toxicity | A broad word that takes in venoms, moldy food and marrow poisons.
z | Inflammation | severe inflammation; inflammatory disease; systemic inflammatory response syndrome | Sick, inflamed vessels grab platelets out of the blood.
z | Genetics | genetic; congenital; inherited; hereditary; inherited thrombocytopenia; congenital thrombocytopenia; breed | Usually points to big-platelet breeds or Greyhounds.
z | Fungal disease | fungal; systemic mycosis; blastomycosis; coccidioidomycosis; cryptococcosis; candidiasis; disseminated fungal disease | Fungi can fill the marrow or inflame vessels, with Histoplasma the usual name.
o | Gray collie syndrome | cyclic hematopoiesis; cyclic neutropenia; canine cyclic neutropenia; gray collie; grey collie syndrome; canine cyclic hematopoiesis | A silver-gray Collie pup whose blood counts rise and fall.
o | Estrogen-secreting tumor | testicular tumor; granulosa cell tumor; ovarian tumor; estrogen producing tumor; testicular cancer; sertoli cell tumor | A testicle that makes estrogen can shut off the marrow.
o | Neonatal alloimmune thrombocytopenia | alloimmune thrombocytopenia; neonatal isoerythrolysis; fetal alloimmune thrombocytopenia; post-transfusion purpura; NAIT; alloimmunization | A mother's antibodies in the milk attack her baby's platelets.
o | Thrombotic microangiopathy | TTP; thrombotic thrombocytopenic purpura; cutaneous and renal glomerular vasculopathy; CRGV; alabama rot; microangiopathy; microangiopathic disease | Alabama rot puts tiny clots in the skin and kidneys.
o | Visceral hemangioma | kasabach-merritt syndrome; hemangioma; splenic hematoma; splenic infarct; splenic infarction; vascular malformation; kasabach merritt; hematoma | Even a harmless vessel tumor may trap platelets.
o | Zinc toxicosis | zinc; penny ingestion; zinc penny; zinc poisoning; pennies; zinc toxicity | Swallowed pennies burst red cells, and platelets can follow.
o | Xylitol toxicosis | xylitol; birch sugar; xylitol poisoning; xylitol-induced liver failure | Liver failure from sugar-free gum brings clotting trouble.
o | Aflatoxicosis | aflatoxin; moldy dog food; aflatoxin poisoning; mycotoxin; mycotoxicosis | Moldy food hurts both the liver and the blood.
o | Recluse spider bite | brown recluse; spider bite; loxosceles; loxoscelism; brown recluse spider bite; loxosceles envenomation | Venom that kills skin sometimes bursts blood cells too.
o | Chloramphenicol | florfenicol; chloramphenicol toxicity | It slows the marrow, mostly in cats.
o | Griseofulvin | griseofulvin toxicity | An old ringworm drug that some cats cannot handle.
o | Gold salts | aurothioglucose; aurothiomalate; auranofin; gold therapy; chrysotherapy; gold | A treatment for pemphigus from another era.
o | NSAID | bute; NSAIDs; aspirin; carprofen; nonsteroidal anti-inflammatory; phenylbutazone toxicity; meclofenamic acid; phenylbutazone | Old reports in dogs blame phenylbutazone for marrow damage.
o | Levamisole | | An old dewormer that can turn the immune system against platelets.
o | Leflunomide | | An immune drug that can slow the marrow it was meant to protect.
o | Colchicine | colchicine toxicosis; colchicine poisoning | Stops dividing cells, first in the gut and then in the marrow.
o | 5-fluorouracil | fluorouracil; efudex; 5-FU; efudex cream | A person's skin cream can poison a dog's marrow.
o | Radiation | radiation therapy; radiation sickness; radiotherapy; total body irradiation; radiation exposure; whole body radiation; iodine-131 overdose | Marrow in the beam stops working.
o | Vitamin B12 deficiency | cobalamin deficiency; vitamin b12 malabsorption; vitamin b12; low b12 | An inherited problem with absorbing B12 can drop several cell lines.
o | Trypanosomiasis | trypanosoma; surra; trypanosoma evansi; african trypanosomiasis; chagas disease; trypanosoma brucei; nagana; trypanosoma congolense | Blood parasites of warm countries, and Chagas disease is one of them.
o | Borreliosis | lyme disease; borrelia; relapsing fever; borrelia turicatae; borrelia hermsii; tick-borne relapsing fever; borrelia burgdorferi | Relapsing fever types fill the blood with spirals and empty it of platelets.
o | Feline hemoplasmosis | mycoplasma haemofelis; hemobartonella; hemoplasma; haemobartonella felis; mycoplasma haemocanis; feline infectious anemia; hemotropic mycoplasma | A red cell parasite first, with platelets hit only sometimes.
o | Severe fever with thrombocytopenia syndrome | SFTS; SFTS virus; SFTSV | An Asian tick virus with the answer in its own name, and cats get very sick.
o | Tularemia | francisella tularensis; francisella | A hunting cat's deadly infection.
o | Peritonitis | septic peritonitis | A leaking gut uses up platelets as the infection spreads.
o | Hypothermia | severe hypothermia; cold exposure; hypothermic | Cold platelets hide in the spleen and liver.
o | Dialysis | extracorporeal circulation; hemodialysis; plasmapheresis; cardiopulmonary bypass; therapeutic plasma exchange; plasma exchange | Platelets stick to the plastic of the machine.
o | Difficult blood draw | poor venipuncture; clotted sample; traumatic venipuncture; clotted blood sample; clot in the tube; bad blood draw; slow blood draw; old blood sample; clotted tube; difficult venipuncture | A struggling cat and a slow syringe are all it takes.
o | Large platelets in cats | overlapping platelet size; feline macroplatelets; big platelets; impedance counter error; large feline platelets; giant feline platelets | Cat platelets can be as big as red cells, so machines miscount them.
o | Idiopathic | unknown; idiopathic thrombocytopenia; no cause found; unknown cause; cryptogenic | An honest answer after every test comes back normal.
o | Mycophenolate | cellcept; mycophenolate mofetil | Used to treat immune disease, and only now and then hard on the marrow.
o | Dapsone | dapsone toxicity | A rarely used skin drug that can upset blood cells.
o | Amiodarone | amiodarone reaction | A heart rhythm drug with a rare blood side effect.
o | Albendazole | albendazole toxicity; albendazole toxicosis; fenbendazole | A dewormer that can shut down the marrow of dogs and cats.
o | Rangeliosis | rangelia vitalii; rangelia; nambiuvu | A South American tick parasite that makes dogs bleed from the ears.
o | Plague | yersinia pestis; septicemic plague; bubonic plague | A flea-borne killer of cats in the American West.
o | Burns | burn; severe burns; burn injury; thermal burns | Large burns set off clotting that swallows platelets.
o | Pneumonia | bacterial pneumonia | A severe lung infection can use up platelets like any other sepsis.
o | Diuretic | thiazide; furosemide; hydrochlorothiazide; diuretics | Better known for this effect in people than in pets.
o | Propylthiouracil | PTU | An old cat thyroid drug dropped because of blood side effects.
q | Anaplasma platys | infectious cyclic thrombocytopenia; cyclic thrombocytopenia; canine infectious cyclic thrombocytopenia; ehrlichia platys; ICT; canine cyclic thrombocytopenia; a platys; anaplasma platys infection | This bacterium lives inside platelets. Early in the infection, the platelet count often falls and recovers in cycles.
x | Von Willebrand disease | vWD; hemophilia; hemophilia A; factor VIII deficiency; thrombasthenia; glanzmann thrombasthenia; vWF deficiency; factor VII deficiency; hemophilia B; scott syndrome; glanzmanns thrombasthenia; von willebrand factor deficiency | Those dogs bleed with a normal platelet count.
x | Thrombocytosis | excitement; splenic contraction; reactive thrombocytosis; splenectomy; epinephrine; exercise; essential thrombocythemia | That raises the platelet count.
x | Petechiae | bruising; nosebleed; ecchymosis; epistaxis; melena; bruises; ecchymoses | That is a result of low platelets, not a cause.
x | Equine infectious anemia | EIA; bovine viral diarrhea; BVD; african swine fever; classical swine fever; porcine circovirus | It can lower platelets in farm animals, but not in dogs or cats.
x | Clopidogrel | plavix; antiplatelet drug | It stops platelets from working well but does not lower their number.
`),
  prompt("horse-external-point", "An external point of the horse", "A named body region you can see or touch from the outside. Traditional horse terms, lay names and mane or tail features count.", `
h | Withers | wither; the withers | The place where a horse is measured, so everyone learns it first.
h | Hock | hocks; tarsus; tarsal joint; hock joint | The big backward-bending joint of the hind leg.
h | Mane | manes | The hair on the neck is the first thing a child draws.
h | Hoof | hooves; hoofs; foot; feet | No foot, no horse, as the old saying goes.
h | Muzzle | snout; muzzles | The soft nose that nuzzles your pocket for a carrot.
p | Chestnut | chestnuts; night eyes; night eye; chestnut callus | A horny patch on the inner leg that sounds like a color, so it feels clever.
m | Fetlock | fetlocks; fetlock joint; ankle; metacarpophalangeal joint; ankles | Racing people call it the ankle.
m | Pastern | pasterns; long pastern; short pastern; pastern joint | The sloping part between fetlock and hoof.
m | Stifle | stifles; stifle joint | The horse's true knee, high on the hind leg.
m | Croup | rump; croups | The top of the hindquarters, named daily by riders.
m | Poll | the poll; polls; nuchal crest | The bump behind the ears that dressage riders talk about.
m | Forelock | fringe; bangs; forelocks; foretop | The horse's bangs, falling forward between the ears.
m | Knee | carpus; knees; carpal joint; front knee; knee joint | It is really a wrist, which every vet likes to point out.
m | Cannon | cannon bone; cannon region; shin; shank; cannons; metacarpus; metatarsus; canon | The straight stretch below knee or hock.
m | Coronet | coronary band; coronet band; coronets; hairline of the hoof; hoof head | The ring where hoof meets hair, watched closely by farriers.
m | Flank | flanks; hollow of the flank; paralumbar fossa | Vets listen here for gut sounds.
m | Barrel | barrels; trunk; body; ribcage; rib cage | The rider's legs wrap around it.
m | Shoulder | shoulders; point of shoulder; point of the shoulder; shoulder blade; scapula | Its slope is a favorite topic of horse judges.
m | Loin | loins; coupling; loin area | The weak spot just behind the saddle.
m | Dock | dock of the tail; tail dock; root of the tail; tail base; tail head; tailhead; base of the tail | The bony part of the tail.
m | Gaskin | second thigh; gaskins; lower thigh | A word used for almost nothing but horses.
m | Tail | tails; skirt of the tail | So obvious that experts forget to say it.
m | Elbow | point of elbow; elbows; elbow joint; point of the elbow; elbow point | It hides right by the girth.
m | Forearm | forearms; upper foreleg; antebrachium | The muscled part between elbow and knee.
z | Crest | crest of the neck; neck crest; cresty neck; crests | The arch of the neck, which turns fat and firm in ponies at risk of founder.
z | Throatlatch | throat latch; throat; throatlash; throat lash | Where the bridle strap buckles, behind the jaw.
z | Jowl | cheek; jowls; cheeks; jaw; round cheek; ganache | The big flat disc of the jaw.
z | Chin groove | curb groove; chin; mentum | Where the curb chain sits.
z | Nostril | nostrils; false nostril; nares; nose | A horse breathes only through these.
z | Lips | lip; lower lip; upper lip; mouth | The upper one can pick a single oat.
z | Eye | eyes; eyelid | Among the largest eyes of any land mammal.
z | Ear | ears; ear tips; pinna | They turn like radar and tell you the mood.
z | Forehead | front of the face; brow | The usual place for a star.
z | Face | bridge of the nose; nasal bone; bridge; bridge of nose | The long front of the head, where a blaze runs.
z | Neck | necks; underside of the neck | Too simple to impress, but correct.
z | Jugular groove | jugular furrow; jugular vein groove; jugular channel; jugular; jugular vein | Every vet's favorite landmark for a needle.
z | Back | saddle area; saddle region; topline; spine; saddle | Where the saddle goes, so every rider knows it.
z | Chest | breast; brisket; pectoral region; breasts; pectorals | The front of the horse between the legs.
z | Girth | heart girth; girth area; girth groove; heartgirth | Measured with a tape to estimate weight.
z | Ribs | rib; rib area; rib region | Feel them to score a horse's fatness.
z | Belly | abdomen; underline; stomach; midline; ventral abdomen | The underside, where a vet looks for swelling.
z | Point of hip | hip; hips; hook; hook bone; point of the hip; tuber coxae; hip bone; hip point; hooks; hip joint | The bony corner that sticks out on a thin horse.
z | Point of buttock | buttock; pin bone; buttocks; pinbone; tuber ischii; seat bone; point of the buttock; pin bones; quarter | The rear edge of the pelvis.
z | Hindquarters | quarters; haunches; haunch; hind quarters; hindquarter; hind end; quarter muscles; rear; rear end | The engine of the horse.
z | Thigh | thighs; upper thigh; haunch muscle | The thick muscle above the stifle.
z | Point of hock | cap of the hock; point of the hock; calcaneus; hock point; tuber calcanei; cap of hock | Where a capped hock swells.
z | Sacroiliac region | point of croup; jumpers bump; tuber sacrale; hunters bump; point of the croup | The peak of the rump, called a jumper's bump when it sticks up.
z | Tendons | flexor tendons; tendon; back tendons; flexor tendon; tendon area; back tendon; suspensory; deep digital flexor tendon; suspensory ligament | Riders feel them for heat every morning.
z | Hoof wall | wall of the hoof; wall; toe; hoof capsule; quarter of the hoof | The hard shell that a farrier trims.
z | Heel | heels; bulb of the heel; heel bulbs; bulbs of the heel; heel bulb; bulbs of heel | The rounded back of the foot.
z | Feather | feathers; feathering; fetlock hair; spats; feathered legs | The bell-bottoms of a Clydesdale.
z | Leg | foreleg; hind leg; hindleg; forelimb; hind limb; front leg; legs; limb; hindlimb; lower leg | A fair answer, though horse people want the exact part.
z | Head | heads; the head | So plain that it is easy to skip.
z | Forehand | forequarters; front end; forequarter; fore quarters; front half | Everything in front of the rider.
z | Sternum | breastbone; sternal region; keel | The bony floor of the chest between the front legs.
z | Temple | temples; supraorbital fossa; salt cellar; hollow; hollow above the eye | The dip above the eye deepens with age and thinness.
z | Upper arm | arm; humerus | It runs from the point of shoulder to the elbow, hidden under muscle.
z | Navel | umbilicus; belly button; umbilical area | Checked in every newborn foal and forgotten in adults.
z | Hamstring | hamstrings | The powerful muscle and tendon line down the back of the thigh.
z | Teeth | tooth; incisors; canine teeth; tushes | Read to tell age, though they sit behind the lips.
z | Tongue | | Seen at every oral exam but missing from most horse charts.
z | Coat | skin; hair; hair coat; haircoat | It covers every other answer on the list.
o | Cheekbone | facial crest ridge; zygomatic arch; crest of the face; facial crest | A ridge under the eye that vets use as a landmark.
o | Bars of the mouth | bars; interdental space; diastema; bars of the jaw; toothless gap | The toothless gap where the bit rests.
o | Whorl | hair whorl; cowlick; hair whorls; trichoglyph; whorls; swirl | Some people read a horse's character from these swirls.
o | Bridle path | bridlepath; clipped mane; path behind the ears | A shaved strip behind the ears for the halter.
o | External genitals | prepuce; penis; scrotum; testicles; testicle; sheath; genitals | An honest answer that riding manuals often leave off.
o | Stifle fold | flank fold; fold of the flank; flank skin fold; flankfold | The loose skin in front of the hind leg.
o | Groin | inguinal region | The hidden soft spots where ticks like to hide.
o | Perineum | anus; vulva; perineal region; under the tail | The part a horse shows you when it walks away.
o | Splint bone area | splint; splints; splint bone; button of the splint; splint bones | Slim bones you can feel beside the cannon.
o | Frog | frog of the hoof | The rubbery V under the foot, seen only when you pick it up.
o | White line | white line of the hoof; laminar zone; white zone | A farrier's guide for where nails may go.
o | Whiskers | vibrissae; whisker; muzzle hair; muzzle whiskers; eyelash; eyelashes; feelers | Feelers that show rings used to demand be shaved.
o | Seat of corn | angle of the bar; angle of the heel; buttress; heel angle; heel buttress | An old farrier term for a sore corner of the sole.
o | Atlas wing | wing of the atlas; atlas; wings of the atlas | A bony ridge that you can feel behind the jaw.
o | Accessory carpal bone | pisiform; back of the knee; back of knee; point of the knee | The bump at the back of the knee.
o | Ergot | ergots; fetlock ergot; ergot of the fetlock | A small horny nub hidden in the hair behind the fetlock.
o | Xiphoid | xiphoid cartilage; end of the breastbone; xiphoid region; sternal curve; tip of the sternum | Press here to make a horse lift its back.
o | Udder | udders; teat; teats; mammary gland; bag | Checked daily when a mare is close to foaling.
o | Armpit | axilla; axillary region; elbow pocket | A soft fold where girth galls and ticks turn up.
o | Sole | sole of the foot; sole of the hoof; underside of the hoof; bottom of the hoof | Seen only when the foot is up, and bruised by stones.
o | Bars of the hoof | bar of the hoof; hoof bars; hoof bar | The wall folds inward here beside the frog.
o | Periople | perioplic ring; perioplic band | The thin waxy band where hair meets hoof.
o | Parotid region | parotid; parotid gland; parotid area | The area behind the jaw where a large salivary gland sits.
o | Navicular area | heel area; navicular region | The back of the hoof where navicular pain hides.
q | Prophet's thumbprint | prophets thumbprint; prophets thumb mark; muscle dimple; thumb print; dimple in the neck; mark of the prophet; prophets thumb; thumbprint; prophet's thumb print; neck dimple; prophet's mark | It is a harmless dimple in the muscle of the neck or shoulder. Legend says the Prophet Muhammad pressed his thumb there to bless his most loyal mares.
x | Dewlap | dewclaw; horns; hump; wattle; paw; paws; comb; antler; pad; claw; dewclaws; stop | Cattle, dogs or other animals have it, but horses do not.
x | Coffin bone | navicular bone; pedal bone; heart; spleen; cecum; lungs; liver; kidney; stomach lining; digital cushion; pancreas | That is inside the horse and cannot be seen or felt from outside.
x | Blaze | star; stocking; snip; sock; stripe; bay; bald face; coronet marking; dapple; dorsal stripe; stockings; socks; white face | That is a color or marking, not a point of the body.
x | Bridle | bit; halter; girth strap; stirrup; reins; saddle pad; noseband; martingale; crupper; browband; cinch | That is a piece of tack.
`),
  prompt("nematode-genus", "A nematode genus that affects animals", "Roundworms in any animal host, including fish and wildlife. Lay names and disease names for a genus count.", `
h | Toxocara | toxocara canis; toxocara cati; roundworm; toxocariasis; ascarid; ascarids; roundworms; toxocara vitulorum; common roundworm of dogs; neoascaris | The puppy roundworm is where every parasitology class begins.
h | Ancylostoma | hookworm; ancylostoma caninum; hookworms; ancylostoma braziliense; ancylostomiasis; canine hookworm; ancylostoma tubaeforme | Hookworm is on every fecal report.
h | Dirofilaria | heartworm; dirofilaria immitis; heartworms; dirofilaria repens; dirofilariasis; heartworm disease; dirofilariosis | The most feared pet worm of all.
h | Trichuris | whipworm; trichuris vulpis; whipworms; trichuris suis; trichuriasis; trichuris ovis | The whip-shaped worm that lives in the dog's cecum.
h | Haemonchus | barber pole worm; haemonchus contortus; barberpole worm; barber's pole worm; haemonchus placei; haemonchosis; barber pole; wireworm | The striped blood drinker known to anyone who keeps goats.
p | Trichinella | trichinella spiralis; trichinosis; trichinellosis; pork worm; trichina; trichina worm; trichinella britovi | The undercooked pork worm is famous far beyond vet school.
m | Ostertagia | ostertagia ostertagi; brown stomach worm; ostertagiosis; brown stomach worms | Hides in the wall of a cow's fourth stomach and wakes up all at once.
m | Strongylus | strongylus vulgaris; large strongyle; bloodworm; large strongyles; strongyles; strongyle; strongylus edentatus; strongylus equinus; bloodworms; large redworm | Once the leading cause of deadly colic in horses.
m | Ascaris | ascaris suum; pig roundworm; ascaris lumbricoides; ascariasis; milk spot worm; large roundworm of pigs | The pig giant that leaves milk spots on the liver.
m | Parascaris | parascaris equorum; parascaris univalens; equine roundworm; foal roundworm; equine ascarid; horse roundworm; parascariasis | A spaghetti-sized worm that can block a foal's gut.
m | Toxascaris | toxascaris leonina; toxascariasis; lion roundworm | The other roundworm of dogs and cats.
m | Uncinaria | uncinaria stenocephala; northern hookworm; northern canine hookworm; sea lion hookworm | The cool-climate hookworm of dogs and foxes.
m | Dictyocaulus | lungworm; dictyocaulus viviparus; cattle lungworm; husk; hoose; lungworms; dictyocaulus arnfieldi; dictyocaulus filaria; bovine lungworm; donkey lungworm; parasitic bronchitis | Gives grazing calves the cough that farmers call husk.
m | Strongyloides | strongyloides stercoralis; threadworm; strongyloidiasis; strongyloides westeri; intestinal threadworm; threadworms; strongyloides papillosus; strongyloides ransomi; strongyloidosis | The threadworm that can complete a life cycle inside one host.
m | Oxyuris | pinworm; oxyuris equi; pinworms; equine pinworm; oxyuriasis | The reason that a horse rubs its tail bald.
m | Aelurostrongylus | aelurostrongylus abstrusus; cat lungworm; feline lungworm; aelurostrongylosis | The cat lungworm with a name that is no fun to spell.
m | Angiostrongylus | french heartworm; angiostrongylus vasorum; rat lungworm; angiostrongylus cantonensis; angiostrongylosis; canine lungworm; parastrongylus | A slug-borne worm that causes bleeding in European dogs.
m | Spirocerca | spirocerca lupi; esophageal worm; spirocercosis; dog esophageal worm; park worm | Grows lumps in a dog's esophagus that can turn into cancer.
m | Trichostrongylus | black scour worm; trichostrongylus axei; trichostrongylus colubriformis; hairworm; bankrupt worm; stomach hair worm; trichostrongylosis; trichostrongylus tenuis | A small gut worm nicknamed the bankrupt worm.
m | Cooperia | cooperia oncophora; cooperia punctata; cattle intestinal worm; cooperiosis; small intestinal worm of cattle | The calf worm now making news for drug resistance.
z | Nematodirus | nematodirus battus; thread-necked worm; nematodiriasis; nematodirosis; nematodirus helvetianus; thin-necked intestinal worm | Waits for spring warmth and then hatches at once onto young lambs.
z | Teladorsagia | teladorsagia circumcincta; ostertagia circumcincta; small brown stomach worm; ovine brown stomach worm | The sheep version of the brown stomach worm.
z | Oesophagostomum | nodular worm; oesophagostomum columbianum; nodule worm; oesophagostomum dentatum; esophagostomum; pimply gut; oesophagostomum radiatum; nodular worms | Turns the gut wall into a string of pimples.
z | Chabertia | chabertia ovina; large-mouthed bowel worm; large mouthed bowel worm | A big-mouthed worm in the colon of sheep.
z | Bunostomum | bunostomum phlebotomum; cattle hookworm; bunostomum trigonocephalum; sheep hookworm; ruminant hookworm; bunostomiasis | The hookworm of cattle and sheep.
z | Cyathostomum | cyathostomin; small strongyle; small strongyles; small redworm; cyathostome; cyathostomins; cyathostomes; cyathostominosis; larval cyathostominosis; small redworms | One of the small strongyles that sleep in a horse's gut wall.
z | Triodontophorus | triodontophorus tenuicollis; non-migratory large strongyle | A horse colon worm that feeds in groups and leaves ulcers.
z | Habronema | summer sores; habronema muscae; stomach worm of horses; habronemiasis; habronema majus; habronema microstoma; equine stomach worm; habronemosis | Misplaced larvae cause the summer sores that horse owners hate.
z | Draschia | draschia megastoma; stomach lump worm | Makes lumps in a horse's stomach.
z | Onchocerca | onchocerca cervicalis; onchocerciasis; neck threadworm; river blindness; onchocerca lupi; onchocerca gutturosa; onchocercosis; neck ligament worm | Lives in the horse's neck ligament, and is a cousin of the river blindness worm.
z | Setaria | setaria equina; setaria digitata; setaria cervi; abdominal worm; peritoneal worm; setaria labiatopapillosa; cerebrospinal setariasis; setariasis | A long white worm floating free in the belly.
z | Thelazia | eyeworm; eye worm; thelazia callipaeda; thelazia californiensis; thelazia lacrymalis; eyeworms; thelaziasis; thelaziosis; oriental eyeworm | A worm that swims across the eye.
z | Physaloptera | stomach worm of dogs and cats; physaloptera rara; physaloptera praeputialis; physalopteriasis; canine stomach worm; physalopterosis; dog stomach worm | One worm in the stomach is enough to make a dog vomit for weeks.
z | Eucoleus | eucoleus aerophilus; nasal worm; eucoleus boehmi; fox lungworm; eucoleus bohmi; capillaria aerophila; capillaria boehmi | A hair-thin worm of the airways and nose.
z | Capillaria | hairworms; capillariasis; hair worm; capillaria obsignata; capillary worm; threadworm of birds; threadworm of chickens; capillarid; capillaria philippinensis; capillary worms | A big group that covers bird crops, fish guts and more.
z | Pearsonema | bladder worm; pearsonema plica; capillaria plica; bladderworm; pearsonema feliscati; urinary capillaria; capillaria feliscati; bladder worms; urinary bladder worm | The bladder worm whose eggs surprise people looking at urine.
z | Calodium | capillaria hepatica; calodium hepaticum; hepatic capillariasis; rat liver worm; liver capillaria; hepaticola | Lays its eggs in the liver, where they wait until the host dies.
z | Aonchotheca | aonchotheca putorii; capillaria putorii; aonchotheca bovis; aonchotheca caudinflata | A small stomach and gut worm of cats, ferrets and cattle.
z | Crenosoma | crenosoma vulpis; fox lungworm of dogs; crenosomosis; crenosoma striatum; hedgehog lungworm | A fox worm that makes Canadian dogs cough.
z | Oslerus | oslerus osleri; tracheal worm; filaroides osleri; canine tracheal worm; tracheal nodule worm | Forms wormy bumps where the windpipe splits.
z | Filaroides | filaroides hirthi; dog lung parenchyma worm; andersonstrongylus; andersonstrongylus milksi; filaroidosis | A tiny lungworm first noticed in research Beagles.
z | Troglostrongylus | troglostrongylus brevior; wildcat lungworm; troglostrongylosis | A wildcat lungworm that now shows up in house cats.
z | Gurltia | gurltia paralysans; cat paralysis worm; feline crural parasitic paraplegia | A South American worm in a cat's spinal veins that weakens the hind legs.
z | Dioctophyme | dioctophyme renale; giant kidney worm; kidney worm; dioctophyma; dioctophyma renale; dioctophymosis; giant kidney worms | A blood-red worm up to three feet long that eats a dog's kidney.
z | Stephanurus | stephanurus dentatus; swine kidney worm; pig kidney worm; stephanuriasis | The kidney worm of outdoor pigs.
z | Metastrongylus | swine lungworm; pig lungworm; metastrongylus apri; metastrongylus elongatus; metastrongylosis; metastrongylus pudendotectus | A pig swallows it together with an earthworm.
z | Hyostrongylus | hyostrongylus rubidus; red stomach worm; swine stomach worm; red stomach worm of pigs | The red stomach worm of thin sows.
z | Muellerius | muellerius capillaris; goat lungworm; hair lungworm; nodular lungworm; muelleriosis; small ruminant lungworm | The common lungworm of goats, carried by snails.
z | Protostrongylus | protostrongylus rufescens; bighorn sheep lungworm; protostrongylus stilesi; red lungworm | Linked to pneumonia in bighorn sheep.
z | Parelaphostrongylus | meningeal worm; parelaphostrongylus tenuis; brainworm; deer worm; brain worm; deer brainworm; P tenuis; meningeal worms; parelaphostrongylosis; pneumostrongylus | Harmless in white-tailed deer, but it cripples llamas and goats.
z | Elaphostrongylus | elaphostrongylus cervi; elaphostrongylus rangiferi; tissue worm of red deer; reindeer brainworm; elaphostrongylosis | The European cousin that troubles reindeer.
z | Elaeophora | elaeophora schneideri; arterial worm; carotid worm; elaeophorosis; sorehead; filarial dermatosis of sheep; clear-eyed blindness | Sits in the neck arteries and causes sorehead in sheep.
z | Gongylonema | gongylonema pulchrum; gullet worm; stitch worm; gongylonema ingluvicola; gongylonemiasis; zipper worm | Sews a neat zigzag in the lining of the gullet.
z | Stephanofilaria | stephanofilaria stilesi; stephanofilariasis; hump sore; stephanofilariosis; belly sore worm | Leaves a crusty patch on the belly of cattle.
z | Parafilaria | parafilaria bovicola; parafilaria multipapillosa; blood sweating worm; parafilariasis; summer bleeding; parafilariosis | Makes cattle and horses appear to sweat blood.
z | Halicephalobus | halicephalobus gingivalis; halicephalobus deletrix; micronema; halicephalobiasis; micronema deletrix; halicephalobosis | A soil worm that very rarely invades a horse's brain.
z | Ollulanus | ollulanus tricuspis; cat stomach worm; feline stomach worm; feline trichostrongyle; ollulanosis | Found in cat vomit, since it never reaches the stool.
z | Heterakis | heterakis gallinarum; cecal worm; poultry cecal worm; caecal worm; cecal worms; chicken cecal worm; heterakis isolonche | The chicken worm that carries blackhead into turkeys.
z | Ascaridia | ascaridia galli; poultry roundworm; chicken roundworm; large roundworm of poultry; ascaridia dissimilis; ascaridia columbae; ascaridiosis; ascaridia platycerci | The big white worm that sometimes turns up in an egg.
z | Syngamus | syngamus trachea; gapeworm; gapes; gape worm; gapeworms; redworm of birds; syngamosis; forked worm | Makes birds gasp, with each pair locked in a Y.
z | Baylisascaris | raccoon roundworm; baylisascaris procyonis; baylisascariasis; baylisascaris schroederi; skunk roundworm; panda roundworm; baylisascaris columnaris; bear roundworm | Raccoon droppings with it can cause brain disease in other animals.
z | Gnathostoma | gnathostoma spinigerum; gnathostomiasis; gnathostomosis; gnathostoma binucleatum | A spiny-headed stomach worm caught from raw fish.
z | Passalurus | passalurus ambiguus; rabbit pinworm; rabbit pin worm | The harmless pinworm of rabbits.
z | Syphacia | syphacia obvelata; rat pinworm; syphacia muris; mouse pinworm; rodent pinworm; rodent pinworms | The pinworm that plagues laboratory mice.
z | Aspiculuris | aspiculuris tetraptera; mouse colon pinworm | The other mouse pinworm, known mostly by lab animal vets.
z | Anisakis | anisakis simplex; herring worm; anisakiasis; anisakid; anisakidosis; whale worm; sushi worm | Adults live in whales, and larvae turn up in sushi.
z | Dracunculus | dracunculus insignis; guinea worm; dracunculus medinensis; dracunculiasis; north american guinea worm; dragon worm; raccoon guinea worm; dracunculosis | Dogs in Chad have complicated the fight to wipe it out.
z | Acanthocheilonema | acanthocheilonema reconditum; dipetalonema reconditum; dipetalonema; skin filaria of dogs; flea-borne filaria | Its larvae in the blood are mistaken for heartworm.
z | Brugia | brugia malayi; brugia pahangi; brugia timori; brugia beaveri | A lymph vessel worm that cats and dogs can carry.
z | Cylicocyclus | cylicocyclus nassatus | Another small strongyle genus that shows up in resistance surveys.
z | Cylicostephanus | cylicostephanus longibursatus | Among the most common horse worms, yet almost nobody can name it.
z | Caenorhabditis | c elegans; caenorhabditis elegans; caenorhabditis bovis | C. elegans made it a lab star, and a cousin infects the ears of African cattle.
o | Probstmayria | probstmayria vivipara; small pinworm of horses; tiny pinworm | A tiny horse pinworm that can multiply without leaving its host.
o | Mammomonogamus | mammomonogamus laryngeus; cattle gapeworm; mammomonogamus ierei; mammomonogamus nasicola; ruminant gapeworm; caribbean cat gapeworm | The gapeworm of cattle and Caribbean cats.
o | Lagochilascaris | lagochilascaris minor; lagochilascaris major; lagochilascariasis | A tropical worm that makes abscesses in the necks of cats.
o | Marshallagia | marshallagia marshalli; marshallagia mongolica | A winter-loving stomach worm of mountain sheep and reindeer.
o | Mecistocirrus | mecistocirrus digitatus | An Asian blood sucker that resembles Haemonchus.
o | Camelostrongylus | camelostrongylus mentulatus; camel stomach worm | A stomach worm of camels, sheep and antelope.
o | Lamanema | lamanema chavezi | Damages the liver of llamas and alpacas.
o | Skrjabinema | skrjabinema ovis; goat pinworm; sheep pinworm; small ruminant pinworm | A harmless pinworm of sheep and goats.
o | Globocephalus | globocephalus urosubulatus; pig hookworm; swine hookworm | A pig hookworm that few farm vets will ever see.
o | Ascarops | ascarops strongylina; thick stomach worm of pigs | A stomach worm that pigs get by eating dung beetles.
o | Cystocaulus | cystocaulus ocreatus; small lungworm of sheep | A small lungworm mostly seen in Mediterranean flocks.
o | Craterostomum | craterostomum acuticaudatum | A minor horse worm for true specialists.
o | Tetrameres | tetrameres americana; globular stomach worm; tetrameres fissispina; globular roundworm | Red, ball-shaped females sit in a bird's glandular stomach.
o | Cheilospirura | cheilospirura hamulosa; gizzard worm; gizzard worm of chickens | Burrows under the tough lining of a chicken's gizzard.
o | Amidostomum | amidostomum anseris; goose gizzard worm; gizzard worm of geese; amidostomosis | Geese on crowded ponds carry it.
o | Oxyspirura | oxyspirura mansoni; mansons eyeworm; poultry eyeworm; chicken eyeworm; oxyspirura petrowi; quail eyeworm; bird eyeworm | The eyeworm of chickens and wild quail.
o | Streptocara | streptocara crassicauda | A waterfowl worm of the gizzard and throat.
o | Eustrongylides | eustrongylides ignotus; big red worm; eustrongylidosis; eustrongylides tubifex | A big red worm that drills through a heron's stomach.
o | Cyathostoma | cyathostoma bronchialis; goose gapeworm; goose tracheal worm; bird of prey gapeworm; cyathostoma americana | A gapeworm of geese and hawks, one letter away from a horse worm.
o | Serratospiculum | serratospiculum seurati; serratospiculum amaculata; falcon air sac worm; serratospiculosis; air sac worm | An air sac worm that falconers dread.
o | Ornithostrongylus | ornithostrongylus quadriradiatus; pigeon hookworm; pigeon strongyle | A blood-red gut worm of pigeons.
o | Subulura | subulura brumpti; subulura suctoria | A cecal worm of tropical poultry that causes little harm.
o | Pseudoterranova | pseudoterranova decipiens; cod worm; seal worm; codworm; sealworm; cod worms | The brown worm that fish processors pick out of cod.
o | Contracaecum | contracaecum osculatum; pelican stomach worm; contracaecum multipapillatum; pelican worm | Lives in the stomach of seals and pelicans.
o | Hysterothylacium | hysterothylacium aduncum; thynnascaris | A fish ascarid that is usually harmless to people.
o | Camallanus | camallanus cotti; camallanus worm; red worm of aquarium fish; camallanosis; camallanus worms; fish red worm | Red threads poking from a guppy's vent.
o | Anguillicola | anguillicola crassus; swim bladder worm; anguillicoloides; eel swim bladder worm; anguillicoloides crassus; eel swimbladder worm; anguillicolosis | An Asian import that wrecks the swim bladder of wild eels.
o | Philometra | philometra carassii; blood red fish worm | Red worms in the fins or ovaries of fish.
o | Otostrongylus | otostrongylus circumlitus; seal lungworm; seal heart and lung worm; seal lung worm | A large lungworm that blocks the airways of young seals.
o | Stenurus | stenurus minor; stenurus globicephalae | Packs the ear sinuses of porpoises.
o | Crassicauda | crassicauda boopis; whale kidney worm; crassicauda grampicola; crassicaudosis | A long kidney worm of the great whales.
o | Rhabdias | rhabdias bufonis; frog lungworm; snake lungworm; rhabdias fuscovenosa; amphibian lungworm | The lungworm of frogs and snakes.
o | Kalicephalus | snake hookworm; snake hookworms; kalicephalus inermis | The hookworm of captive snakes.
o | Ophidascaris | snake roundworm; ophidascaris robertsi; python roundworm; ophidascaris moreliae; snake ascarid | A python roundworm that was once pulled from a woman's brain in Australia.
o | Oswaldocruzia | | A gut worm of frogs, toads and lizards.
o | Pharyngodon | reptile pinworm; bearded dragon pinworm | Most pet tortoises and lizards carry some.
o | Heligmosomoides | heligmosomoides polygyrus; heligmosomoides bakeri; nematospiroides | A mouse worm that immunologists study.
o | Rhabditis | rhabditis bovis; rhabditic otitis | Free-living worms that also infest the ears of tropical cattle.
o | Mansonella | mansonella ozzardi; mansonella perstans; tetrapetalonema | A quiet filaria of people and monkeys.
o | Litomosoides | litomosoides sigmodontis; cotton rat filaria; litomosoides carinii | A lab model filaria from cotton rats.
o | Cercopithifilaria | cercopithifilaria bainae; cercopithifilaria grassii; tick-borne filaria; skin filaria | A tick-borne skin worm of Mediterranean dogs.
o | Soboliphyme | soboliphyme baturini; trichosomoides nasalis | A stomach worm of martens and other weasel relatives.
o | Spirura | spirura rytipleurites | A gullet and stomach worm of cats and small hunters.
o | Splendidofilaria | eulimdana; splendidofilaria fallisensis; duck heartworm | A thin filaria of ducks, crows and quail.
o | Ternidens | ternidens deminutus; false hookworm | The false hookworm of monkeys and people in Africa.
o | Wuchereria | wuchereria bancrofti; elephantiasis worm; lymphatic filariasis | The main cause of elephantiasis in people, and not a pet problem.
o | Physocephalus | physocephalus sexalatus | A beetle-borne pig stomach worm often mentioned beside Ascarops.
o | Neostrongylus | neostrongylus linearis | A snail-borne lungworm of European sheep and goats.
o | Gyalocephalus | gyalocephalus capitatus | A minor horse colon worm, listed mostly in identification keys.
o | Dispharynx | dispharynx nasuta; spiral stomach worm; proventricular worm | Ulcerates the stomach of grouse, pigeons and backyard birds.
o | Acuaria | acuaria skrjabini; acuaria hamulosa | A spiny gizzard worm of finches and poultry.
o | Echinuria | echinuria uncinata; duck stomach worm | Ducks get it by eating water fleas.
o | Epomidiostomum | epomidiostomum uncinatum | A second gizzard worm of ducks and geese.
o | Raphidascaris | raphidascaris acus | A fish ascarid that matures in pike.
o | Philometroides | philometroides cyprini; philometroides nodulosa | Causes red lumps on the skin of carp and suckers.
o | Parafilaroides | parafilaroides decorus; sea lion lungworm | California sea lions catch it by eating fish.
o | Halocercus | halocercus lagenorhynchi; dolphin lungworm | A dolphin lungworm that can pass from mother to calf.
o | Pseudalius | pseudalius inflexus; porpoise lungworm | Tangles in the airways and heart of harbor porpoises.
o | Polydelphis | polydelphis anoura | A python ascarid related to Ophidascaris.
o | Foleyella | foleyella furcata; chameleon filaria; reptile filaria | Long threads that can be seen moving under a chameleon's skin.
o | Macdonaldius | macdonaldius oscheri | A snake blood vessel worm that ulcerates the tail skin of pythons.
o | Tachygonetria | tortoise pinworm; tortoise pinworms | Crowds the colon of tortoises, usually without harm.
o | Angusticaecum | tortoise roundworm; angusticaecum holopterum | The large roundworm of pet tortoises.
o | Sulcascaris | sulcascaris sulcata; sea turtle roundworm | A sea turtle stomach worm carried by scallops and clams.
o | Nippostrongylus | nippostrongylus brasiliensis; rat hookworm; rodent strongyle | A rat gut worm that taught much about immunity.
o | Pelodera | pelodera strongyloides; pelodera dermatitis; rhabditic dermatitis; rhabditis strongyloides; straw itch | A rotten-straw worm that wanders into a dog's skin.
o | Loa | loa loa; african eye worm; loiasis | An eye-crossing filaria of people and other primates in Africa.
o | Loaina | loaina uniformis | A skin filaria of rabbits that vets seldom notice.
o | Umingmakstrongylus | umingmakstrongylus pallikuukensis; muskox lungworm; musk ox lungworm | A musk ox lungworm with an Inuktitut name.
o | Trichosomoides | trichosomoides crassicauda; rat bladder worm | The tiny male lives inside the female.
o | Anatrichosoma | anatrichosoma cutaneum | Tunnels in the skin of monkeys.
o | Mastophorus | mastophorus muris; protospirura; rat stomach worm | A stomach worm of rats, sometimes vomited by cats that eat them.
o | Cylicospirura | cylicospirura felineus; cylicospirura subaequalis | Forms stomach nodules in cats and cougars.
o | Chandlerella | chandlerella quiscali; emu brain worm | A grackle worm that wanders into the brains of emus.
o | Pelecitus | pelecitus scapiceps | Lives near the leg tendons of birds and rabbits.
o | Sarconema | sarconema eurycerca; swan heartworm; goose heartworm | The heartworm of swans and geese, spread by lice.
o | Necator | necator americanus; new world hookworm | The human hookworm, which other animals rarely carry.
o | Enterobius | enterobius vermicularis; human pinworm; chimpanzee pinworm | A human pinworm that dogs and cats get blamed for unfairly.
o | Simondsia | simondsia paradoxa | Swollen females sit in small pits in a pig's stomach wall.
o | Obeliscoides | obeliscoides cuniculi | A stomach worm of North American rabbits.
o | Varestrongylus | varestrongylus eleguneniensis | A small lungworm of deer and their relatives.
o | Porrocaecum | porrocaecum ensicaudatum | A bird roundworm that travels through earthworms.
o | Diplotriaena | | Lives in the air sacs of songbirds.
o | Cosmocerca | | A small gut worm of frogs and toads.
o | Metathelazia | | A lung parasite of small wild carnivores that few vets ever see.
o | Libyostrongylus | libyostrongylus douglassii; wireworm of ostriches; ostrich wireworm | Causes rotten stomach in ostrich chicks.
o | Codiostomum | codiostomum struthionis | A large ceca worm of ostriches.
o | Deletrocephalus | deletrocephalus dimidiatus | A gut worm of rheas, South America's ostrich lookalike.
o | Poteriostomum | | One more of the many small strongyles of horses.
o | Petrovinema | petrovinema poculatum | A small horse strongyle that only specialists name.
o | Dermatoxys | dermatoxys veligera | A rabbit pinworm less famous than Passalurus.
o | Wellcomia | | A pinworm of porcupines and prairie dogs.
o | Trypanoxyuris | | A pinworm of New World monkeys.
o | Pseudocapillaria | | A thread-thin fish gut worm feared by aquarium keepers.
o | Cucullanus | cucullanus cirratus | A gut worm of cod and other fish with a wide slit mouth.
o | Procamallanus | | A fish worm that needs a tiny crustacean to grow up.
o | Spinitectus | | A small fish gut worm covered in rings of spines.
o | Murshidia | | A strongyle of elephants that zoo vets may meet.
o | Quilonia | | Another strongyle found in the elephant's large gut.
o | Grammocephalus | | A hookworm relative that lives in the bile ducts of elephants.
o | Atractis | | A worm of tortoises that can multiply inside one host.
o | Falcaustra | | A gut worm of turtles.
o | Aproctella | | A thin filarial worm of birds.
q | Placentonema | placentonema gigantissima; placentonema gigantissimum; whale placenta worm; sperm whale worm; giant whale nematode | This worm lives in the placenta of sperm whales. It can reach about 28 feet long.
x | Taenia | dipylidium; echinococcus; tapeworm; moniezia; diphyllobothrium; anoplocephala; tapeworms; spirometra; mesocestoides; cestode; raillietina | That is a tapeworm.
x | Fasciola | paragonimus; dicrocoelium; schistosoma; fluke; liver fluke; platynosomum; flukes; trematode; alaria; heterobilharzia; paramphistomum; fascioloides | That is a fluke.
x | Giardia | eimeria; cryptosporidium; isospora; coccidia; toxoplasma; babesia; tritrichomonas; trichomonas; leishmania; sarcocystis; neospora | That is a single-celled parasite.
x | Macracanthorhynchus | thorny-headed worm; acanthocephalan; leech; moniliformis; earthworm; horsehair worm; oncicola; profilicollis; hirudo; tubifex | That is a worm of a different group, not a nematode.
x | Gasterophilus | cuterebra; ctenocephalides; demodex; sarcoptes; ixodes; otodectes; bot fly; flea; mange mite; tick; hypoderma; lice; louse; mite; gastrophilus | That is an insect or an arachnid.
`),
  prompt("equine-eye-disease", "A disease of the equine eye", "The globe, eyelids, tear system, orbit or vision of horses, donkeys and mules. Infections, injuries, tumors, inherited and age changes count.", `
h | Equine recurrent uveitis | ERU; moon blindness; recurrent uveitis; periodic ophthalmia; uveitis; moonblindness; iridocyclitis; anterior uveitis; equine uveitis; moon eye; insidious uveitis; posterior uveitis; panuveitis | Moon blindness is the horse eye disease that everyone learns.
h | Corneal ulcer | corneal ulceration; ulcerative keratitis; eye ulcer; ulcer; corneal ulcers; scratched eye; corneal abrasion; scratched cornea; corneal erosion; corneal scratch | A big eye and a barn full of hay make this a weekly call.
h | Cataract | cataracts; lens opacity; congenital cataract; juvenile cataract; cloudy lens | A word every owner already knows.
h | Conjunctivitis | pink eye; eye infection; pinkeye; bacterial conjunctivitis; red eye; allergic conjunctivitis; follicular conjunctivitis; fly irritation | Fly season keeps this one common.
h | Glaucoma | high eye pressure; secondary glaucoma; ocular hypertension; increased intraocular pressure; buphthalmos; primary glaucoma; hydrophthalmos | Famous in people and dogs, and easy to miss in horses.
p | Fungal keratitis | keratomycosis; fungal ulcer; mycotic keratitis; aspergillus keratitis; fungal corneal ulcer; fungal eye infection; ulcerative keratomycosis; fusarium keratitis; aspergillus; fusarium | Horses are the species for it, so naming it marks you as an eye person.
m | Ocular squamous cell carcinoma | SCC; squamous cell carcinoma; eyelid squamous cell carcinoma; ocular SCC; limbal squamous cell carcinoma; third eyelid squamous cell carcinoma; cancer eye; eyelid cancer; carcinoma of the third eyelid; squamous cell carcinoma of the eye; corneal squamous cell carcinoma; limbal SCC | Pink-skinned Appaloosas, Paints and Haflingers bring it to mind.
m | Congenital stationary night blindness | CSNB; night blindness; equine night blindness; stationary night blindness; nyctalopia; LP-associated night blindness | Tied to the leopard coat gene, a favorite genetics question.
m | Stromal abscess | corneal stromal abscess; corneal abscess; corneal abscesses; stromal abscesses; deep stromal abscess; descemets abscess | A healed scratch with infection sealed inside the cornea.
m | Melting ulcer | keratomalacia; melting corneal ulcer; collagenase ulcer; corneal melting; pseudomonas keratitis; liquefactive necrosis of the cornea; corneal malacia | The cornea turns to jelly in a day, and nobody forgets it.
m | Eyelid laceration | eyelid tear; lid laceration; torn eyelid; eyelid trauma; eyelid injury; cut eyelid; eyelid wound | Bucket hooks and nails make this a stable classic.
m | Blocked tear duct | nasolacrimal duct obstruction; dacryocystitis; tear duct blockage; nasolacrimal obstruction; plugged tear duct; blocked nasolacrimal duct; obstructed tear duct; epiphora; blocked duct | The weepy eye that gets flushed from the nostril end.
m | Retinal detachment | detached retina; retinal detachments; retinal separation | A dreaded end point of uveitis or a head blow.
m | Periocular sarcoid | sarcoid; eyelid sarcoid; ocular sarcoid; equine sarcoid; sarcoids; eyelid sarcoids; sarcoid of the eyelid | A skin tumor that is hard to treat so close to the eye.
m | Blindness | vision loss; sudden blindness; loss of vision; acute blindness; visual impairment | A result more than a diagnosis, but horse owners say it first.
m | Corneal scar | corneal fibrosis; scar; corneal scarring; leukoma; nebula; corneal opacity; macula of the cornea; cloudy cornea; cloudy eye | A white mark that shows up at almost every purchase exam.
m | Ocular trauma | blunt trauma; eye injury; eye trauma; traumatic uveitis; black eye; trauma; blunt eye trauma; ocular injury | Horses throw their heads into things.
m | Keratitis | corneal inflammation; chronic keratitis; inflamed cornea | The broad word for an inflamed cornea, so a vet would ask which kind.
z | Corneal foreign body | foreign body; conjunctival foreign body; foreign body in the eye; plant awn; burdock pappus; splinter in the eye; grass awn; burdock; ocular foreign body | A burdock hair under the lid can keep an ulcer going for weeks.
z | Corneal laceration | corneal perforation; ruptured globe; corneal rupture; iris prolapse; ruptured eye; globe rupture; perforated cornea; perforated ulcer; full-thickness corneal laceration; penetrating eye injury; ruptured cornea | A leaking eye is a midnight emergency.
z | Descemetocele | desmetocele; deep corneal ulcer; descemetoceles | One thin membrane away from a burst eye.
z | Indolent ulcer | nonhealing ulcer; superficial nonhealing ulcer; recurrent erosion; indolent corneal ulcer; SCCED; non-healing corneal ulcer; persistent ulcer; recurrent corneal erosion; spontaneous chronic corneal epithelial defect | A shallow sore of older horses that will not close.
z | Bacterial keratitis | infected ulcer; corneal infection; infected corneal ulcer; pseudomonas; streptococcal keratitis; septic keratitis; infectious keratitis; bacterial ulcer; pseudomonas aeruginosa | Usually comes after a scratch.
z | Immune-mediated keratitis | IMMK; immune mediated keratitis; nonulcerative keratitis; non-ulcerative keratitis; equine immune-mediated keratitis; superficial stromal keratitis | A cloudy, barely painful cornea that UK and US specialists see often.
z | Viral keratitis | herpes keratitis; equine herpesvirus 2; EHV-2; viral punctate keratitis; equine herpesvirus keratitis; herpetic keratitis; punctate keratitis; equine viral keratitis; EHV-2 keratitis; herpesvirus keratitis; viral ulcer; herpes; EHV | Tiny dots on the cornea that respond to antivirals.
z | Eosinophilic keratitis | eosinophilic keratoconjunctivitis; EK; equine eosinophilic keratitis; eosinophilic keratoconjunctivitis syndrome | White gritty plaques that appear in summer.
z | Keratouveitis | peripheral keratitis with uveitis | Cornea and iris flare together, and treatment often disappoints.
z | Corneal edema | corneal oedema; endothelial dystrophy; endotheliitis; blue cornea; bullous keratopathy; corneal endothelial disease; endothelial decompensation | Blue haze, often as a side effect of something deeper.
z | Calcific band keratopathy | band keratopathy; corneal calcification; calcium keratopathy; corneal mineralization; calcific keratopathy; corneal degeneration | Chalky grit in the cornea after long uveitis or steroid drops.
z | Dry eye | keratoconjunctivitis sicca; KCS; neurogenic KCS; neurogenic keratoconjunctivitis sicca; dry eyes; tear deficiency | Everyday for dogs but uncommon in horses.
z | Exposure keratitis | facial paralysis keratitis; exposure keratopathy; lagophthalmos; facial nerve paralysis; exposure ulcer | Follows a facial nerve injury from a tight halter.
z | Habronemiasis | summer sores; habronema; ocular habronemiasis; draschia; periocular habronemiasis; conjunctival habronemiasis; palpebral habronemiasis | Fly-borne larvae make gritty sores at the corner of the eye.
z | Thelaziasis | eyeworm; thelazia; thelazia lacrymalis; eye worm; eyeworms; thelaziosis; eye worms | A worm in the tear duct is mostly harmless and always startling.
z | Onchocerciasis | onchocerca; onchocerca cervicalis; ocular onchocerciasis; onchocercosis | Dewormers have made this larval eye disease rare.
z | Setariasis | setaria; aberrant setaria; setaria digitata; setaria equina; intraocular setaria; worm in the eye; ocular setariasis; snake eye | A live white worm swims in the front of the eye.
z | Leptospirosis | leptospira; leptospira pomona; leptospiral uveitis; leptospira interrogans; lepto; ocular leptospirosis | A leading suspect behind moon blindness.
z | Lens luxation | subluxated lens; lens subluxation; luxated lens; displaced lens; dislocated lens | Rare in horses unless uveitis or a blow came first.
z | Uveal melanoma | iris melanoma; intraocular melanoma; ocular melanoma; melanoma; eyelid melanoma; iridal melanoma; iridic melanoma; uveal melanocytoma; anterior uveal melanoma | Gray horses are the usual owners.
z | Iris cyst | corpora nigra cyst; uveal cyst; granula iridica cyst; iris cysts; cystic corpora nigra; iridic cyst; granula iridica cysts; cyst of the corpora nigra; uveal cysts; hypertrophied corpora nigra; corpora nigra cysts; iris stromal cyst | A dark balloon at the pupil's edge that may make a horse spook.
z | Synechia | posterior synechiae; synechiae; anterior synechia; posterior synechia; iris adhesions; anterior synechiae | Leftover sticky spots from old uveitis.
z | Hyphema | blood in the eye; intraocular hemorrhage; bleeding in the eye; hyphaema; vitreous hemorrhage | A red pool in the eye after a kick.
z | Hypopyon | pus in the eye; endophthalmitis; panophthalmitis; septic uveitis; foal septic uveitis | In a foal, check the joints and lungs too.
z | Phthisis bulbi | shrunken eye; phthisis; shrunken globe; end-stage eye; small shrunken eye | The small, sunken eye that chronic uveitis leaves behind.
z | Chorioretinitis | bullet hole lesions; retinal scars; peripapillary scarring; butterfly lesion; choroiditis; retinitis; chorioretinal scar; focal chorioretinal scars; bullet-hole lesions; butterfly lesions; chorioretinal scars; peripapillary chorioretinitis; peripapillary chorioretinopathy | Bullet-hole scars that are found at purchase exams.
z | Optic neuropathy | optic nerve atrophy; optic atrophy; traumatic optic neuropathy; exudative optic neuritis; optic neuritis; ischemic optic neuropathy; proliferative optic neuropathy; optic nerve damage; optic nerve trauma; papilledema; traumatic optic nerve atrophy; optic nerve disease; exudative optic neuropathy | A horse that flips over backward can go blind from it.
z | Entropion | rolled in eyelid; foal entropion; congenital entropion; eyelid entropion; inverted eyelid; rolled-in eyelids | A weak, dehydrated foal's eyelids roll in.
z | Ectropion | cicatricial ectropion; everted eyelid; rolled out eyelid; eyelid scar | Usually from a badly healed lid cut.
z | Blepharitis | eyelid inflammation; eyelid infection; eyelid swelling; swollen eyelid; eyelid edema; solar blepharitis | Flies, sun and sores all play a part.
z | Microphthalmia | microphthalmos; small eye; anophthalmia; anophthalmos; microphthalmus; nanophthalmos | A foal born with an eye that is too small.
z | Orbital cellulitis | orbital abscess; retrobulbar abscess; cellulitis; retrobulbar disease; orbital infection | Swelling behind the eye pushes it forward.
z | Orbital fracture | supraorbital fracture; periorbital fracture; orbital rim fracture; zygomatic arch fracture; fractured orbit; fractures of the orbit; eye socket fracture; zygomatic fracture | A kick breaks the bony rim more easily than expected.
z | Exophthalmos | bulging eye; protruding eye; proptosis; bulging eyes; traumatic proptosis | A sign that something is growing or swelling behind the globe.
z | Orbital tumor | retrobulbar tumor; orbital neoplasia; paranasal sinus tumor; nasal tumor invading the orbit; orbital neuroendocrine tumor; retrobulbar mass; extra-adrenal paraganglioma; orbital mass | Slow bulging without pain is the usual hint.
z | Lymphoma | ocular lymphoma; periocular lymphoma; lymphosarcoma; eyelid lymphoma; conjunctival lymphoma; third eyelid lymphoma | It can thicken the lids and third eyelid on both sides.
z | Horner's syndrome | horners; sympathetic denervation; horners syndrome | Drooping lashes and patchy sweat give it away.
z | Senile retinopathy | age-related retinal degeneration; retinal degeneration; retinal atrophy; retinal pigment epithelial changes; progressive retinal atrophy; senile retinal degeneration | Brown streaks in the back of an old horse's eye.
z | Vitreous floaters | vitreous degeneration; floaters; asteroid hyalosis; vitreal degeneration; synchysis scintillans; vitreous syneresis; vitreal floaters | Harmless specks that may still make a horse shy.
z | Subconjunctival hemorrhage | conjunctival hemorrhage; scleral hemorrhage; blood on the white of the eye; subconjunctival haemorrhage; scleral bleeding | Common in newborn foals after a tight delivery.
z | Distichiasis | trichiasis; extra eyelashes; distichia; aberrant eyelashes; extra eyelash | Friesians have a tendency to grow lashes in the wrong row.
z | Heterochromic iridocyclitis | HIK; heterochromic iridocyclitis with keratitis; heterochromic iridocyclitis with secondary keratitis | Pigment on the back of the cornea is its calling card.
z | Eye cancer | cancer; ocular cancer; ocular neoplasia; eye tumor; ocular tumor | Squamous cell carcinoma is the usual one, so vets would ask for a name.
z | Corneal vascularization | corneal neovascularization; blood vessels in the cornea | Vessels creep in to heal the cornea, more a response than a disease of its own.
o | Persistent pupillary membrane | PPM; persistent pupillary membranes; iris to cornea strands | Leftover strands from before birth.
o | Dermoid | corneal dermoid; conjunctival dermoid; eyelid dermoid; limbal dermoid | A patch of hairy skin growing on the eye.
o | Aniridia | iris hypoplasia; missing iris | Belgian horses have an inherited form with no iris.
o | Nasolacrimal atresia | nasolacrimal duct atresia; punctal atresia; congenital nasolacrimal atresia; imperforate nasal punctum; nasal punctal atresia; imperforate punctum; nasolacrimal duct agenesis; atresia of the nasal punctum; atresia of nasolacrimal duct | A foal with a tear duct that never opened at the nose.
o | Strabismus | crossed eyes; hypertropia; dorsal strabismus; squint; esotropia; crossed eye | A trait noted in some Appaloosas with night blindness.
o | Ectopic cilia | ectopic cilium | One stray lash can scratch the cornea every day.
o | Corneal dystrophy | friesian corneal dystrophy; bilateral corneal stromal loss; corneal stromal loss; superficial corneal dystrophy | Friesians have a form that melts pits near the edge of the cornea.
o | Megaloglobus | cornea globosa; macrocornea; megalocornea; bulging cornea; keratoglobus | A huge clear cornea seen in silver-coated horses.
o | Linear keratopathy | haabs striae; corneal striae; band opacity; haab's striae; descemets membrane breaks; striate keratopathy; deep corneal striae | Faint lines in the cornea, sometimes with high eye pressure.
o | Equine motor neuron disease retinopathy | EMND; vitamin E deficiency retinopathy; pigment retinopathy; vitamin E deficiency; lipofuscin retinopathy; equine motor neuron disease | A brown honeycomb at the back of the eye from a lack of vitamin E.
o | Central blindness | cortical blindness; cerebral blindness; leukoencephalomalacia; hepatic encephalopathy; hypoxic brain injury; moldy corn disease; brain injury blindness; neonatal maladjustment blindness | The eyes work, but the brain does not see.
o | Toxic blindness | male fern; ivermectin toxicosis; stypandra; locoweed; blind grass; quinine; moxidectin toxicosis; lead poisoning; stypandra glauca; ivermectin blindness | Poisons can blind a horse whose eyes look normal.
o | Photic headshaking | headshaking; photic head shaking; head shaking; trigeminal-mediated headshaking; photosensitive headshaking; photophobia | Sunlight sets off a nerve in the face, and the eye itself is fine.
o | Photosensitization | periocular photosensitization; sunburn | Certain plants or a sick liver make pink lids burn first.
o | Hemangiosarcoma | hemangioma; conjunctival hemangiosarcoma; corneal hemangiosarcoma; ocular hemangiosarcoma; corneal hemangioma; ocular angiosarcoma | A raspberry-red growth that is easy to take for a scar.
o | Eyelid tumor | wart; eyelid wart; mast cell tumor; schwannoma; conjunctival tumor; basal cell tumor; peripheral nerve sheath tumor; warts; eyelid mass; eyelid papilloma; papilloma; eyelid growth | Lid lumps other than the big two are seldom named.
o | Intraocular tumor | teratoid medulloepithelioma; retinoblastoma; astrocytoma; optic disc tumor; medulloepithelioma | The medulloepithelioma is a strange one that starts inside the eye of young horses.
o | Nodular necrobiosis | collagenolytic granuloma; eosinophilic granuloma; conjunctival granuloma | Smooth pink bumps on the lids that turn out not to be cancer.
o | Third eyelid prolapse | haws; prolapsed third eyelid; third eyelid protrusion; nictitating membrane protrusion; protruding third eyelid; haw | An old horseman's word for it is haws, and tetanus is a famous cause.
o | Lens rupture | phacoclastic uveitis; lens capsule rupture; ruptured lens; phacolytic uveitis; lens-induced uveitis | Lens protein leaks out and sets the eye on fire.
o | Retinal dysplasia | retinal folds; congenital retinal detachment; retinal fold | A birth defect found in some Thoroughbred foals.
o | Uveitis from systemic infection | borreliosis; lyme disease; toxoplasmosis; equine viral arteritis; borrelia burgdorferi; EVA; rhodococcus uveitis; brucellosis; borrelia uveitis; rhodococcus equi; strangles; toxoplasma; lyme uveitis | Body-wide infections that sometimes inflame the eye.
o | Moraxella equi | moraxella; moraxella infection; moraxella equi conjunctivitis | A germ better known for its cattle cousin.
o | Halicephalobiasis | halicephalobus; halicephalobus gingivalis | A soil worm that very rarely settles in the eye or orbit.
o | Besnoitiosis | besnoitia; besnoitia bennetti; scleral pearls; besnoitia cysts; scleral conjunctival pearls; ocular pearls | Pearly dots on the white of a donkey's eye reveal it.
o | Enophthalmos | sunken eye; sunken eyes | Seen with dehydration, pain or an old shrunken eye.
o | Orbital fat prolapse | orbital fat prolapses; fat prolapse; subconjunctival fat prolapse | A soft yellow-pink bulge of fat beside the eye.
o | Ocular pseudotumor | pseudotumor; nodular lymphocytic conjunctivitis; conjunctival pseudotumor | A lump of inflamed tissue that looks like cancer until the biopsy.
o | Hydatid cyst | echinococcus; hydatid disease; echinococcosis; orbital hydatid cyst; echinococcus equinus | A tapeworm cyst that has turned up behind the eyes of horses.
o | Actinic keratosis | solar keratosis; squamous cell carcinoma in situ; carcinoma in situ; UV damage; solar elastosis | Sun-damaged pink skin that can turn into cancer.
o | Nystagmus | jerking eyes; flicking eyes | Eyes that flick from side to side usually point to the balance system.
o | Coloboma | iris coloboma; eyelid coloboma; optic nerve coloboma | A notch or gap left in the eye before birth.
o | Optic nerve hypoplasia | small optic nerve; optic nerve aplasia | A foal born with too little optic nerve cannot be helped.
o | Aphakia | | The eye has no lens, either from birth or after surgery.
o | Myopia | nearsightedness; refractive error; hyperopia | Some horses focus poorly, which only a special exam reveals.
o | Ankyloblepharon | fused eyelids | Eyelids that stay fused in a newborn foal, a very rare defect.
o | Episcleritis | scleritis | Inflammation of the white of the eye that horses seldom get.
o | Conjunctival cyst | | A harmless fluid bubble that few horse vets ever see.
o | Stye | chalazion; hordeolum; meibomianitis; tarsal gland infection | A blocked or infected eyelid gland, far more familiar in people.
o | Corpora nigra atrophy | granula iridica atrophy; iris atrophy | The shade above the pupil shrinks, often after years of uveitis.
q | Multiple congenital ocular anomalies | MCOA; silver dapple eye disease; equine multiple congenital ocular anomalies; multiple congenital ocular anomaly syndrome; MCOA syndrome; silver gene eye disease; anterior segment dysgenesis; silver eye syndrome; ciliary body cyst; ciliary body cysts; rocky mountain horse eye disease; PMEL17 mutation; congenital ocular anomalies | The same gene change that gives horses a silver coat also causes these eye defects. Rocky Mountain Horses are known for it.
x | Infectious bovine keratoconjunctivitis | IBK; moraxella bovis; feline herpesvirus; eosinophilic keratitis of cats; corneal sequestrum; feline corneal sequestrum | That affects cattle or cats, not horses.
x | Canine pannus | cherry eye; collie eye anomaly; SARDS; chronic superficial keratitis; german shepherd pannus; pannus; CEA | That is a dog disease.
x | Corpora nigra | blue eye; tapetum; wall eye; heterochromia; third eyelid; glass eye; white sclera; long eyelashes | That is normal in a horse's eye.
x | Laminitis | thrush; navicular disease; colic; heaves; founder; sweet itch; strangles abscess; roaring | That is not an eye disease.
`),
];
