// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set19 = [
  prompt("dog-cat-fever-cause", "A cause of fever or a high body temperature in dogs or cats", "Infection, inflammation, cancer, drugs, toxins and overheating all count.", `
h | Infection | infectious disease; sickness; illness | The broadest correct answer, and the first category most people consider.
h | Bacterial infection | bacteria; bacterial disease; bacterial; bacterial infections | Fever and bacteria are taught together from the first year onward.
h | Viral infection | virus; viral disease; viruses; viral | Everyone has had a fever with a virus, so it comes to mind at once.
h | Heat stroke | heatstroke; heat stress; heat exhaustion; hot car; overheating; hot weather; heat; heat injury; hot environment; hyperthermia; environmental heat; heat prostration; environmental hyperthermia | Not a true fever, but the classic emergency with a very high temperature.
p | Feline infectious peritonitis | FIP; FCoV; FIPV | The most common single diagnosis in a study of 106 cats with fever.
m | Pyometra | pyo; uterine infection; infected uterus; stump pyometra | A sick, unspayed female is a familiar picture, although some have a normal temperature.
m | Abscess | cat bite abscess; cat fight abscess; abscesses; fight wound; cat bite; bite wound; bite wounds; cat fight; dog bite; bite abscess; infected bite; abscessation | Outdoor cats with bite wounds are everyday fever cases in practice.
m | Pneumonia | lung infection; aspiration pneumonia; bacterial pneumonia; bronchopneumonia; pneumonitis | Easily recalled because the cough and breathing signs point straight to it.
m | Sepsis | septicemia; bacteremia; blood infection; septic shock; endotoxemia; SIRS; systemic inflammatory response syndrome; septic; endotoxin | Bacteria in the bloodstream are an obvious route to fever, though cats may turn cold.
m | Parvovirus | parvo; canine parvovirus; CPV; parvoviral enteritis; parvo enteritis; canine parvo | Feverish, vomiting puppies make this a quick association for clinic staff.
m | Cancer | neoplasia; tumor; malignancy; paraneoplastic syndrome; neoplastic disease; tumor necrosis; necrotic tumor; neoplastic; malignant neoplasia; metastatic cancer; metastasis; carcinoma; sarcoma; paraneoplastic fever; tumor fever; mast cell tumor; bone tumor | Tumors release fever-causing signals, an effect most people learn after infection.
m | Immune-mediated disease | autoimmune disease; immune mediated; autoimmune; IMD; immune disease; immune-mediated inflammatory disease; autoimmunity; noninfectious immune-mediated disease | The largest group in several studies of dogs with unexplained fever.
m | Immune-mediated polyarthritis | IMPA; polyarthritis; immune mediated arthritis; erosive polyarthritis; nonerosive polyarthritis; idiopathic polyarthritis; immune mediated joint disease; arthritis; polyarthropathy | A leading diagnosis in dogs with unexplained fever, even when the joints look normal.
m | Tick-borne disease | tick borne infection; tick disease; vector-borne disease; tick; ticks; tick bite; tick fever | A natural thought in tick country, where fever often comes with low platelets.
m | Inflammation | inflammatory disease; noninfectious inflammatory disease; sterile inflammation; inflammatory; granulomatous disease; granulomatosis; granuloma; granulomatous inflammation | Inflammatory signals reset the body's thermostat, with or without a germ.
m | Exercise | exertion; overexertion; exertional hyperthermia; exertional heat stroke; running; physical activity | Working muscles make heat, so a hard run raises temperature without a true fever.
m | Pancreatitis | acute pancreatitis; pancreatic abscess | Sterile inflammation can cause fever, though vomiting usually gets the attention.
m | Vaccination | vaccine; vaccines; vaccine reaction; vaccine reactions; post vaccination reaction; shots | Short-lived fever a day or so after shots is a common owner question.
m | Seizures | seizure; status epilepticus; epilepsy; cluster seizures; convulsions; seizing | Sustained muscle activity produces heat, so temperature is checked after long seizures.
m | Canine distemper | distemper; CDV; distemper virus | Vets learn its two-phase fever, but vaccination makes the disease less common.
m | Feline panleukopenia | panleukopenia; feline distemper; panleuk; FPV; feline parvovirus; FPLV; panleukopenia virus | Unvaccinated kittens with fever and vomiting bring this one to mind.
m | Stress | anxiety; excitement; fear; nervousness; being at the vet | A frightened cat at the clinic can read high with nothing wrong.
m | Lyme disease | lyme; borreliosis; borrelia; borrelia burgdorferi | Lame, feverish dogs in tick areas make this familiar to owners too.
m | Leptospirosis | lepto; leptospira | Early fever is easy to miss because kidney and liver signs take over.
m | Ehrlichiosis | ehrlichia; ehrlichia canis; ehrlichia ewingii; canine monocytic ehrlichiosis | The acute stage brings fever, and in-clinic tick tests keep the name current.
m | Anaplasmosis | anaplasma; anaplasma phagocytophilum | Fever and lethargy are typical, but Lyme disease gets most of the publicity.
m | Drug reaction | drugs; drug fever; medication; medications; adverse drug reaction; drug induced fever; drug-induced hyperthermia; drug hypersensitivity; allergic reaction | Worth remembering when a fever starts or persists during treatment.
m | Fungal infection | fungus; fungal disease; systemic mycosis; deep mycosis; systemic fungal infection; fungi; mycosis; mycoses; fungal | Deep mycoses cause fever, especially in endemic regions.
m | Malignant hyperthermia | MH | A rare anesthetic crisis that is taught to everyone who monitors patients.
m | Toxin | toxins; poisoning; poison; toxicity; toxin ingestion; intoxication; toxicosis; toxins and drugs | Poisons raise temperature by causing tremors, seizures or a racing metabolism.
m | Endocarditis | bacterial endocarditis; infective endocarditis; vegetative endocarditis; heart valve infection; endocardial infection; bacterial valve infection; valvular endocarditis | A new murmur with fever is the exam clue students are taught.
m | Upper respiratory infection | URI; cat flu; respiratory infection; feline upper respiratory infection; upper respiratory tract infection; URTI; tonsillitis | Sneezing, feverish shelter cats make this a quick feline answer.
m | Kidney infection | pyelonephritis; pyelonephrosis; upper urinary tract infection; renal infection | Bacteria in the kidney cause fever, unlike most simple bladder infections.
m | Meningitis or encephalitis | meningitis; meningoencephalitis; encephalitis; bacterial meningitis; brain infection; MUO; MUE; GME; granulomatous meningoencephalitis; meningoencephalitis of unknown origin; brain inflammation; meningoencephalomyelitis; CNS infection; CNS inflammation; inflammatory brain disease; myelitis | Neck pain with fever is a strong clue, but brain disease is not a first guess.
z | Fever of unknown origin | FUO; pyrexia of unknown origin; PUO; idiopathic; unknown; immune-mediated fever; undiagnosed; idiopathic fever | Clinicians use this label when a full workup still finds no cause.
z | Parasites | parasitic infection; parasite; protozoal infection; protozoa; parasitic disease; blood parasites; protozoan; protozoal; heartworm; heartworm disease | Some blood parasites cause fever, while common gut worms usually do not.
z | Rocky Mountain spotted fever | RMSF; rickettsia; rickettsia rickettsii; rickettsial disease | The word fever is in its name, yet people outside tick areas skip it.
z | Feline leukemia virus | FeLV; feline leukemia | Mostly causes fever through the secondary disease it allows, so it is less obvious.
z | Feline immunodeficiency virus | FIV; feline AIDS | Fever may mark early infection, a stage that often passes unnoticed.
z | Feline calicivirus | calicivirus; calici; FCV; virulent systemic calicivirus | Mouth ulcers are the better known sign, though limping kittens can be feverish.
z | Feline herpesvirus | herpesvirus; feline viral rhinotracheitis; FVR; FHV-1; FHV; herpes; rhinotracheitis | Usually filed under sneezing and eye disease rather than fever.
z | Toxoplasmosis | toxoplasma; toxo; toxoplasma gondii | Most cats never look ill, so clinical disease with fever is easy to forget.
z | Kennel cough | canine infectious respiratory disease complex; CIRDC; infectious tracheobronchitis; bordetella; bordetellosis; bordetella bronchiseptica; canine infectious tracheobronchitis | Usually mild without fever, but complicated cases can run a temperature.
z | Influenza | canine influenza; dog flu; flu; H3N2; H3N8; bird flu; avian influenza; H5N1; swine flu | Dog flu outbreaks come and go, and cats have caught avian strains.
z | Infectious canine hepatitis | canine adenovirus; canine adenovirus 1; CAV-1; adenovirus; ICH | Core vaccination has made this adenovirus rare in many countries.
z | Hemotropic mycoplasma | feline infectious anemia; mycoplasma haemofelis; hemobartonellosis; hemobartonella; hemoplasma; hemoplasmosis; mycoplasma; mycoplasmosis | These bacteria live on red cells, so people think anemia before fever.
z | Babesiosis | babesia; piroplasmosis | Fever and red cell destruction are typical, but it varies greatly by region.
z | Bartonellosis | bartonella; bartonella henselae; cat scratch disease; cat scratch fever | Cat scratch fever names the human disease, and most infected cats seem well.
z | Brucellosis | brucella; brucella canis | Dogs often have no fever at all, so breeding losses are the usual clue.
z | Steroid-responsive meningitis-arteritis | SRMA; beagle pain syndrome; steroid responsive meningitis; necrotizing vasculitis; juvenile polyarteritis syndrome; aseptic meningitis; corticosteroid responsive meningitis; steroid responsive | A classic in young dogs with neck pain, especially beagles and boxers.
z | Immune-mediated hemolytic anemia | IMHA; AIHA; autoimmune hemolytic anemia; hemolysis; hemolytic anemia; immune hemolytic anemia | Red cell destruction can cause fever, but pale or yellow gums dominate the picture.
z | Immune-mediated thrombocytopenia | ITP; IMTP; IMT; immune thrombocytopenia | Bleeding spots draw attention away from any fever.
z | Systemic lupus erythematosus | lupus; SLE | Often mentioned as a great imitator, but seldom confirmed.
z | Rheumatoid arthritis | rheumatoid | An erosive joint disease that is far less common than nonerosive polyarthritis.
z | Lymphoma | lymphosarcoma; LSA; lymphoid neoplasia; lymphatic cancer | One of the tumors most often named in fever workups.
z | Leukemia | acute leukemia; lymphocytic leukemia; myeloid leukemia | Abnormal marrow cells may cause fever directly or by lowering infection defenses.
z | Pyothorax | chest infection; thoracic empyema; empyema; pus in the chest | Pus in the chest is a known cat problem, but breathing effort is the main sign.
z | Peritonitis | septic peritonitis; septic abdomen; bile peritonitis; abdominal infection | A painful belly with fever suggests it, though shock can hide the temperature.
z | Discospondylitis | diskospondylitis; spinal infection; vertebral osteomyelitis; disc infection | Back pain plus fever in a large dog should raise this infection of the disc space.
z | Osteomyelitis | bone infection; bone inflammation; infected bone | Bone infection is remembered mostly after open fractures and implants.
z | Septic arthritis | joint infection; infected joint; septic joint; infectious arthritis | A single hot, swollen joint is a clue, but polyarthritis is thought of first.
z | Prostatitis | prostatic abscess; prostate infection; prostatic infection | Intact male dogs are the ones to consider, which narrows recall.
z | Mastitis | mammary infection | Nursing mothers are a small group, so it comes up mainly around whelping.
z | Metritis | postpartum metritis; endometritis | Bad discharge and fever after whelping point to it, but pyometra overshadows it.
z | Hypertrophic osteodystrophy | HOD; metaphyseal osteopathy | Growing giant breeds with sore, swollen leg bones can run high fevers.
z | Panosteitis | pano; panostitis; growing pains | Shifting lameness is the hallmark, and only some young dogs are feverish.
z | Shar-Pei fever | familial shar-pei fever; swollen hock syndrome; shar-pei recurrent fever syndrome; shar-pei autoinflammatory disease; SPAID; amyloidosis; autoinflammatory disease; amyloid | One breed has its own inherited fever syndrome, with swollen hocks and amyloid risk.
z | Eclampsia | milk fever; puerperal tetany; hypocalcemia; postpartum hypocalcemia | Low calcium in nursing mothers causes tremors, and those tremors generate heat.
z | Upper airway obstruction | airway obstruction; laryngeal paralysis; brachycephalic obstructive airway syndrome; BOAS; brachycephalic airway syndrome; brachycephaly; brachycephalic; being brachycephalic | Dogs cool themselves by panting, so a blocked airway quickly leads to overheating.
z | Blastomycosis | blasto; blastomyces | Known best around the Great Lakes and the Mississippi and Ohio river valleys.
z | Histoplasmosis | histo; histoplasma | Affects cats as well as dogs, but its vague signs make it easy to miss.
z | Coccidioidomycosis | valley fever; cocci; coccidioides | Southwestern vets name valley fever quickly, while others rarely see it.
z | Cryptococcosis | crypto; cryptococcus | More often linked to a swollen feline nose than to a high temperature.
z | Cytauxzoonosis | cytauxzoon; cytauxzoon felis; bobcat fever | A severe tick-borne disease of cats, familiar mostly in the south-central United States.
z | Salmonellosis | salmonella; songbird fever | Called songbird fever in cats that catch sick birds at winter feeders.
z | Liver or gallbladder infection | hepatitis; liver infection; hepatobiliary disease; bacterial cholangiohepatitis; cholangiohepatitis; cholangitis; cholecystitis; liver abscess; liver disease; gallbladder infection; cholangiohepatitis complex; triaditis; infected gallbladder; hepatic abscess | Bacteria can climb the bile ducts, but jaundice is remembered before fever.
z | Gastroenteritis | enteritis; GI infection; bacterial enteritis; colitis; stomach bug; viral enteritis | Vomiting and diarrhea take center stage, with fever a secondary finding.
z | Wound infection | infected wound; surgical site infection; incision infection; skin infection; cellulitis; pyoderma; deep pyoderma; hospital acquired infection; nosocomial infection; soft tissue infection; post-operative infection; surgical wound infection; purulent wound; fasciitis | So ordinary that people reach for more exotic answers first.
z | Urinary tract infection | UTI; bladder infection; bacterial cystitis; urosepsis; blocked cat | Simple bladder infections seldom cause fever, so careful clinicians hesitate here.
z | Foreign body | migrating foreign body; grass awn; foxtail; grass seed; migrating grass awn; grass awns; foxtails; migrating plant material; plant awn | Migrating plant awns can cause fevers that return every time antibiotics stop.
z | Opioids in cats | opioids; opioid; hydromorphone; morphine; buprenorphine; fentanyl; methadone; butorphanol; opioid-induced hyperthermia | Cats can overheat after opioids, the opposite of what many expect.
z | Antidepressants | SSRI; SSRIs; serotonin syndrome; fluoxetine; prozac; venlafaxine; effexor; antidepressant; sertraline; 5-HTP; serotonin toxicity; mirtazapine; trazodone | Too much serotonin causes agitation, tremors and overheating.
z | Stimulant toxicosis | amphetamine; amphetamines; adderall; ADHD medication; methamphetamine; meth; cocaine; methylphenidate; ritalin; stimulants; stimulant; pseudoephedrine; MDMA; ecstasy; caffeine; caffeine toxicosis | Pets that swallow ADHD pills or street drugs can become dangerously hot.
z | Metaldehyde toxicosis | metaldehyde; slug bait; snail bait; shake and bake syndrome | Its nickname, shake and bake, describes the tremors and the heat.
z | Tremors | tremor; muscle tremors; tetany; muscle activity; muscle fasciculations; increased muscle activity; shaking; shivering | Shaking muscles act like a furnace, whatever started the shaking.
z | Blood transfusion reaction | transfusion reaction; transfusion; blood transfusion; febrile nonhemolytic transfusion reaction | Staff monitor for it closely, but only during transfusions.
z | Rabies | rabies virus | People think of behavior change and paralysis long before temperature.
z | Hyperthyroidism | thyroid storm; thyrotoxicosis; hyperthyroid; overactive thyroid; levothyroxine; levothyroxine overdose | A racing metabolism can nudge a cat's temperature up, though weight loss leads.
z | Anesthesia-related overheating | warming devices; heating pad; heat support; iatrogenic hyperthermia; iatrogenic; overwarming; heated cage; bair hugger; tight bandage; surgical drapes; warming; external warming | Thick-coated dogs under drapes and warmers can get too hot, not just too cold.
z | Phlebitis | infected IV catheter; IV catheter; thrombophlebitis; catheter infection; catheter site infection; catheter; vein inflammation; infected catheter | An infected catheter vein is a hospital-made cause that is easily overlooked.
z | Post-surgical inflammation | surgery; recent surgery; postoperative fever; trauma; tissue trauma; injury | Mild fever in the first day or two after surgery may be sterile.
o | Steatitis | pansteatitis; yellow fat disease; panniculitis; nodular panniculitis; sterile nodular panniculitis | Inflamed fat is a rare source of fever, sometimes linked to diet in cats.
o | Juvenile cellulitis | puppy strangles; sterile granulomatous dermatitis and lymphadenitis | Puppies with swollen faces and large lymph nodes may be feverish and depressed.
o | Pemphigus foliaceus | pemphigus; PF; bullous pemphigoid; pemphigus vulgaris | Crusts are the obvious sign, but badly affected patients can also run a fever.
o | Vasculitis | polyarteritis nodosa; immune-mediated vasculitis; blood vessel inflammation | Inflamed vessels cause fever, yet the diagnosis usually waits for a biopsy.
o | Polymyositis | myositis; masticatory muscle myositis; MMM; masticatory myositis; muscle inflammation | Muscle pain and weakness with high CK hide this inflammatory cause.
o | Lymphadenitis | sterile lymphadenitis; necrotizing lymphadenitis; kikuchi disease; lymph node infection; swollen lymph nodes; lymph node abscess | Sterile inflamed nodes can mimic infection or lymphoma.
o | Severe skin reactions | toxic epidermal necrolysis; TEN; erythema multiforme; stevens johnson syndrome; sterile neutrophilic dermatosis; sweets syndrome | Widespread skin death, often drug-related, is rare but makes patients very ill.
o | Bone marrow disease | bone marrow disorder; bone marrow disorders; myelodysplasia; myelodysplastic syndrome; myelofibrosis; bone marrow necrosis | Accounted for 22 percent of cases in one study of 101 feverish dogs.
o | Neutropenia | leukopenia; chemotherapy; febrile neutropenia; low white blood cell count; low white cell count; chemo; immunosuppression | Fever in a chemotherapy patient is an emergency because defenses are low.
o | Cyclic hematopoiesis | grey collie syndrome; gray collie syndrome; cyclic neutropenia | Gray collie puppies lose neutrophils in cycles and get feverish infections each time.
o | Multiple myeloma | myeloma | Appears on published fever lists, but bone pain and high protein come first.
o | Histiocytic sarcoma | malignant histiocytosis; hemophagocytic syndrome; histiocytosis; histiocytic disease; disseminated histiocytic sarcoma | Bernese mountain dog fans may think of it, but few connect it with fever.
o | Liver tumor | hepatic neoplasia; hepatocellular carcinoma; liver cancer; hepatoma; hepatic tumor; hepatic carcinoma; carcinoma of the liver | Large masses can outgrow their blood supply and release fever signals.
o | Hemangiosarcoma | HSA; splenic hemangiosarcoma; splenic tumor | Sudden bleeding is the usual story, so its link to fever is seldom raised.
o | Tularemia | rabbit fever; francisella; francisella tularensis | Cats catch it from rabbits or ticks, and lab staff must be warned about samples.
o | Plague | yersinia pestis; bubonic plague | Swollen, abscessed nodes in a western US cat with flea or rodent exposure are the clue.
o | Salmon poisoning | salmon poisoning disease; neorickettsia helminthoeca; neorickettsia | Known in the Pacific Northwest, where dogs eat raw fish carrying infected flukes.
o | Leishmaniosis | leishmaniasis; leishmania; leishmania infantum | Common around the Mediterranean, but fever is inconsistent and slow to develop.
o | Hepatozoonosis | hepatozoon; hepatozoon americanum; american canine hepatozoonosis; hepatozoon canis; american hepatozoonosis | Dogs get it by eating ticks, and the American form causes high fever and muscle pain.
o | Neosporosis | neospora; neospora caninum | Better known for stiff-legged puppies than for fever.
o | Chagas disease | trypanosomiasis; trypanosoma cruzi; american trypanosomiasis; trypanosoma | Sudden heart trouble in Texas dogs is the usual reminder.
o | Rangeliosis | rangelia; rangelia vitalii | A South American blood parasite that few people elsewhere have met.
o | Relapsing fever | tick-borne relapsing fever; borrelia turicatae; borrelia hermsii | Soft ticks spread this spirochete, and dogs in Texas and Florida have been affected.
o | Tuberculosis | TB; mycobacteriosis; mycobacterium; mycobacterial infection; mycobacterium bovis; mycobacterial disease | Dogs and cats can catch it, but many people think only of cattle and humans.
o | Nocardiosis | nocardia | A soil bacterium that causes draining wounds and chest infection.
o | Actinomycosis | actinomyces; actinomyces infection | Often rides in on plant awns, with thick pus and slow healing.
o | Aspergillosis | systemic aspergillosis; aspergillus; disseminated aspergillosis | The body-wide form is seen mostly in German shepherds, unlike the nasal form.
o | Campylobacteriosis | campylobacter | Usually just diarrhea, so fever is an afterthought.
o | Streptococcal toxic shock | toxic shock syndrome; streptococcal toxic shock syndrome; necrotizing fasciitis; flesh eating bacteria; strep; streptococcus; streptococcal infection | Fast and devastating in dogs, but uncommon.
o | L-form bacterial infection | L form bacteria; L-form | Bacteria without cell walls cause fever and draining sores that ignore many antibiotics.
o | Tetanus | lockjaw; clostridium tetani | Rigid muscles create heat, though the stiff stance is what people recall.
o | Tooth root abscess | dental abscess; dental disease; dental infection; tooth abscess; tooth infection; stomatitis; oral infection; periodontal disease; dental abscessation; tooth root infection | Facial swelling is the usual hint, and fever is not always present.
o | Myocarditis | heart infection | Heart muscle infection is rare and usually recognized by rhythm problems.
o | Pericarditis | septic pericarditis | Pus around the heart is far rarer than ordinary pericardial effusion.
o | Orchitis | epididymitis; testicular infection; orchiepididymitis; scrotal infection; infected testicle | Only intact males qualify, and brucellosis should be considered.
o | Splenic torsion | organ torsion; liver lobe torsion | Pain and shock usually speak louder than temperature.
o | Splenic abscess | | Seldom diagnosed, and often mistaken for a tumor on ultrasound.
o | Tetracycline | tetracyclines; doxycycline; oxytetracycline; antibiotics | This antibiotic family is a textbook cause of drug fever in cats.
o | Sulfa drugs | sulfonamides; trimethoprim sulfa; TMS; sulfadiazine; sulfamethoxazole; trimethoprim-sulfamethoxazole; potentiated sulfonamides; sulfonamide hypersensitivity; sulfa | Hypersensitivity can bring fever, sore joints and low platelets in dogs.
o | Penicillins | penicillin; cephalosporins; beta lactams; beta-lactam antibiotics; amoxicillin; cephalosporin | Ironically, an antibiotic given for fever can sometimes cause one.
o | Amphotericin B | amphotericin | Infusion reactions are well described, but few clinics use the drug.
o | Anesthetic gas | isoflurane; sevoflurane; halothane; succinylcholine; inhalant anesthetics | Isoflurane and its relatives are the main triggers of malignant hyperthermia.
o | Ketamine | | Rigid muscles after ketamine can raise a patient's temperature during recovery.
o | Strychnine toxicosis | strychnine; gopher bait | Violent spasms cause overheating, but this poison is now tightly restricted.
o | Permethrin toxicosis | permethrin; pyrethrins; pyrethroids; pyrethrin; pyrethroid; pyrethroid toxicosis; pyrethrin toxicosis; flea product | Cats given dog flea products shake until they overheat.
o | Tremorgenic mycotoxins | moldy food; mycotoxins; penitrem A; compost; moldy compost; roquefortine | Compost and moldy leftovers can cause hours of shaking and heat.
o | Chocolate toxicosis | chocolate; theobromine; methylxanthines; methylxanthine | Hyperactivity and tremors can push temperature up in larger exposures.
o | Bromethalin toxicosis | bromethalin | High-dose cases can seize and overheat, though weakness is better known.
o | Pheochromocytoma | | Surges of adrenaline-like hormones can cause panting and warmth.
o | Hypothalamic lesion | brain tumor; hypothalamus; hypothalamic disease; brain lesion; brain injury; intracranial disease; head trauma; central fever; neurogenic fever | Damage to the brain's thermostat is neat physiology but a rare diagnosis.
o | Exercise-induced collapse | EIC; border collie collapse | Affected Labradors wobble after hard play and often have a high temperature.
o | Snake bite | snakebite; rattlesnake bite; envenomation; snake envenomation; viper bite | Tissue injury can cause fever, but swelling and pain are noticed first.
o | Insect or spider bite | bee sting; bee stings; spider bite; insect sting; insect bite; wasp sting | Most stings cause local swelling, so fever from one is unusual.
o | Burns | burn; burn injury | Loss of skin and later infection both affect temperature control.
o | Smoke inhalation | house fire | A house fire can overheat the patient as well as injure the lungs.
o | Portosystemic shunt | PSS; liver shunt | Gut bacteria can slip past the liver, causing on-and-off fever.
o | Blood clot | thrombosis; thromboembolism; pulmonary thromboembolism; PTE; infarction; ischemic necrosis; thromboembolic disease; aseptic necrosis | Dying tissue beyond a clot releases fever signals, which few people consider.
o | Aspirin overdose | aspirin; aspirin toxicosis; salicylate; salicylate toxicosis; salicylates; acetylsalicylic acid | The fever pill turns on its user, since large doses make cells burn fuel as heat.
o | Toad poisoning | bufo toad; bufo toxicosis; toad toxicosis; cane toad; colorado river toad; toad venom; marine toad; bufotoxin; toad | Seizures after mouthing a toad push the temperature up, mainly in Florida and Arizona.
o | Q fever | coxiella; coxiella burnetii; coxiellosis | It is named for fever, yet infected pets usually stay well.
o | Coronavirus | covid; covid-19; sars-cov-2; canine coronavirus; feline coronavirus | Mild cases in pets draw little notice beside the feline disease it can become.
o | Pseudorabies | aujeszky's disease; mad itch | Hunting dogs that eat feral pork are the rare victims.
o | Rat bite fever | streptobacillus moniliformis; streptobacillus | A human illness from pet rats that is hardly ever proven in dogs or cats.
o | Yersiniosis | yersinia; yersinia pseudotuberculosis; yersinia enterocolitica | A bird-hunting cat's gut infection that lives in the shadow of plague.
o | Sporotrichosis | sporothrix; sporothrix schenckii; sporothrix brasiliensis; rose gardener's disease | Draining sores on a tomcat show long before anyone takes a temperature.
o | Lung lobe torsion | torsed lung lobe; lung torsion | Pugs and Afghans get it, and the breathing trouble steals the attention.
o | Ear infection | otitis; otitis media; otitis interna; otitis externa | Sore ears are seen daily, but only deep infections tend to raise the temperature.
o | Canine herpesvirus | canine herpes; CHV-1; canine herpesvirus 1; canid herpesvirus 1 | Newborn pups with it are usually cold, so it is an unlikely thought.
o | Dinitrophenol or similar chemical | dinitrophenol; DNP; pentachlorophenol; chlorophenoxy herbicide; uncoupler; nitrophenol | Old weight-loss and wood-preserving chemicals make cells turn fuel straight into heat.
o | Colchicine | colchicine toxicosis; autumn crocus | A gout drug that can suppress marrow after a stolen pill bottle.
q | Hops toxicosis | hops; brewing hops; beer hops; spent hops; homebrew hops; home brewing hops | Dogs that eat brewing hops, even the spent ones from a homebrew kit, can develop a malignant hyperthermia-like crisis. In the first published case series, most of the dogs were Greyhounds.
x | Hypothyroidism | hypothermia; hypothyroid; low thyroid | Too little thyroid hormone tends to lower body temperature.
x | Warm, dry nose | dry nose; warm nose; hot nose; warm ears | Old folklore. A dry nose neither causes nor proves a fever.
x | NSAIDs | carprofen; meloxicam; anti-inflammatories; antipyretics; rimadyl; robenacoxib; onsior | These lower a fever.
`),
  prompt("skin-lesion-term", "A term for a skin lesion", "Words describing what the skin looks like to the eye, not a diagnosis or a microscope finding.", `
h | Papule | papules; bump; bumps; pimple; pimples; papular; zit; tubercle; maculopapule; papular rash; maculopapular rash; papulopustule | Usually the first term in any list of primary lesions.
h | Pustule | pustules; pustular; whitehead | Pyoderma is so common that pus-filled bumps are seen every day.
h | Ulcer | ulcers; ulceration; ulcerated; ulcerative; sore; open sore; decubital ulcer; pressure sore; bedsore; decubitus ulcer; ulcerative lesion; ulcerated lesion | A familiar word far beyond dermatology.
h | Macule | macules; macular; spot | Paired with papule in every lecture on lesion types.
h | Nodule | nodules; nodular; lump; lumps | Anyone who has palpated a lump has used this word.
h | Scab | crust; crusts; crusting; crusted; crusty; scabs; scabbing; crusted lesion; crusty lesion | Crusts are visible to owners and vets alike.
p | Epidermal collarette | collarette; epidermal collarettes; collarettes; epidermal collar; ring of scale | The show-off term for the ring of scale a burst pustule leaves behind.
m | Vesicle | vesicles; blister; blisters; vesicular; blistering | Small blisters are easy to define but break quickly in pets.
m | Bulla | bullae; bullous; large blister | The large version of a vesicle, so it is often learned but seldom seen intact.
m | Plaque | plaques; plaque-like lesion | Flat-topped raised lesions are well known, partly from eosinophilic plaques.
m | Patch | patches | Everyday English hides the fact that it is a formal term for a large macule.
m | Wheal | hive; hives; urticaria; wheals; welt; welts; weal; urticarial; urticarial lesion; whealing | The proper name for a hive, familiar from allergy testing.
m | Scale | scales; dandruff; scaling; dander; flakes; flaking; scaliness; scaly; scurf; seborrhea | Owners call it dandruff, and dermatologists chart it constantly.
m | Erosion | erosions; erosive; eroded; erosive lesion | Shallower than an ulcer, a distinction students are tested on.
m | Excoriation | excoriations; scratch; self-trauma; scratches; scratch marks; excoriated | Every itchy patient has some, although the word is hard to spell.
m | Alopecia | hair loss; baldness; bald patch; bald spot; alopecic | The standard record entry for hair loss.
m | Lichenification | lichenified; elephant skin; lichenified skin; thickened skin; skin thickening; lichenoid; lichenoid lesion; lichen | Thick, elephant-like skin marks long-standing itch or infection.
m | Erythema | redness; reddening; erythematous; red skin; erythroderma; inflamed skin; hyperemia; flare; skin flush | Redness appears in nearly every skin exam note.
m | Comedo | comedone; comedones; blackhead; blackheads; comedos | Blackheads are familiar from chin acne and Cushing's cases.
m | Hyperpigmentation | melanosis; darkening; dark skin; darkened skin; hyperpigmented; pigmentation; pigment change; pigmentary change; black skin; discoloration; stain; saliva staining | Darkened skin is common in chronic allergy, but it is a color change, not a bump.
m | Cyst | cysts; cystic; cystic lesion | Known to everyone, though true cysts must be told apart from solid lumps.
m | Mass | tumor; growth; masses; growths; neoplasm; tumors; neoplastic lesion; tumour; swelling mass | The safest word to write before a biopsy report comes back.
m | Scar | cicatrix; scarring; scars; scar tissue; fibrosis | So ordinary that people forget it is listed among secondary lesions.
m | Rash | exanthem; eruption; skin rash; dermatitis-like rash | The word owners use most, though it is vague to a dermatologist.
m | Abscess | abscesses; abscessed; abscessation | Common in cats, but often thought of as an infection and not a lesion type.
m | Fissure | fissures; crack; cracks; cracked skin; cracking; fissuring; fissured | Cracked footpads and pasterns are the usual examples.
m | Petechia | petechiae; petechial hemorrhage; petechial hemorrhages; pinpoint hemorrhage; petechiation | Pinpoint bleeding is a red flag that every technician learns.
m | Ecchymosis | ecchymoses; bruise; bruising; contusion; ecchymotic hemorrhage; bruises; hemorrhage | The formal word for a bruise, usually learned alongside petechia.
z | Purpura | purpuric; vibices; vibex | An umbrella term for bleeding into the skin, heard more in human medicine.
z | Callus | calluses; callosity; callous; elbow callus; tyloma | Pressure points on giant dogs show it, but few call it a lesion.
z | Follicular cast | follicular casts; hair cast; hair casts; keratin collar; follicular casting; keratin cast | Keratin clinging to hair shafts suggests sebaceous adenitis or demodicosis.
z | Hyperkeratosis | hyperkeratotic; keratosis; thick footpads; keratoses; hyperkeratotic lesion; nasal hyperkeratosis; digital hyperkeratosis; thickened footpads | Thick, feathery nose and footpad keratin is a familiar senior dog finding.
z | Hypopigmentation | depigmentation; leukoderma; pigment loss; loss of pigment; hypopigmented; depigmented; achromia; hypomelanosis; hypopigmented lesion; nasal depigmentation; vitiligo | Loss of color is less common than darkening, so it is recalled second.
z | Papilloma | wart; warts; verruca; papillomatous; verrucous; warty; verrucae | Warts are familiar, but the name leans toward a diagnosis.
z | Hematoma | blood blister; aural hematoma; hematomas | Ear flap swellings make this one well known, just not as a skin lesion.
z | Laceration | cut; tear; skin tear; lacerations; wound; cuts; wounds | More of an emergency room word than a dermatology one.
z | Abrasion | scrape; graze; abrasions; road rash; scuff | Road-injured pets have them, but itch cases rarely do.
z | Draining tract | sinus tract; fistula; sinus; draining tracts; fistulous tract; fistulae; draining sinus; draining lesion; fistulas; draining wound | A strong hint of a foreign body, deep infection or unusual organism.
z | Furuncle | boil; furunculosis; boils; carbuncle; furuncles | Deep, ruptured follicles are described by the condition name furunculosis more often.
z | Eschar | eschars; necrotic scab; eschar formation | The thick black crust of dead skin, best known from burns.
z | Necrosis | gangrene; slough; sloughing; necrotic skin; skin slough; dead skin; sloughed skin; gangrenous; necrotic lesion; ulceronecrotic | Dead skin is alarming, and more often called slough at the cageside.
z | Edema | swelling; pitting edema; swollen skin; puffiness | Pits with finger pressure, and usually thought of as a systemic sign.
z | Angioedema | angioneurotic edema | The puffy face of an allergic reaction, seen after stings and vaccines.
z | Skin tag | acrochordon; skin tags; polyp; fibrovascular papilloma; pedunculated mass; polyps | Owners ask about them often, though records may use a fancier name.
z | Burrow | burrows; mite burrow; mite tunnel; tunnel | Mites make them, but fur hides them in pets.
z | Granuloma | granulomas; lick granuloma; granulomatous; granulomatous lesion; granulomatosis; pyogranuloma; pyogranulomatous lesion; granulomatous inflammation | Firm inflammatory nodules, often named in lick granuloma.
z | Exudate | exudation; oozing; weeping; weeping lesion; pus; purulent exudate; discharge; moist lesion; exudative; exudative lesion | Describes what comes out of a lesion, so it is easy to leave off the list.
z | Hot spot | hotspot; acute moist dermatitis; pyotraumatic dermatitis; hot spots | A lay favorite, although it names a condition as much as a lesion.
z | Eosinophilic granuloma complex lesion | eosinophilic plaque; indolent ulcer; rodent ulcer; eosinophilic granuloma; linear granuloma; lip ulcer; eosinophilic dermatitis lesion; eosinophilic lesion | Cats own this trio of plaque, granuloma and lip ulcer.
z | Miliary dermatitis | miliary lesions; miliary crusts | Tiny seed-like crusts felt along an allergic cat's back.
z | Hypotrichosis | thinning hair; hair thinning; thin coat; thin hair; sparse hair | Thinner hair than normal, a finer distinction than simple alopecia.
z | Target lesion | target lesions; bullseye lesion; bullseye rash; bulls-eye; erythema migrans; targetoid lesion; iris lesion; bullseye | Rings within rings suggest erythema multiforme, a rare diagnosis.
z | Annular lesion | ring lesion; annular; ring; circular lesion; ring-shaped lesion; circinate; ring lesions | Ring shapes are a pattern word that specialists use more than others.
z | Greasy skin | oily skin; oiliness; seborrhea oleosa; greasy scale; greasiness; waxy debris; sebum; seborrheic; seborrheic skin; greasy; oily | Owners notice the smell and feel before anyone names the lesion.
o | Skin atrophy | thin skin; thinning; cutaneous atrophy; skin thinning; epidermal atrophy; dermal atrophy; atrophy; atrophic skin; atrophic | Thin, wrinkled skin points toward excess steroids.
o | Maceration | macerated skin; macerated | Skin softened by constant moisture, as in deep folds or under wet bandages.
o | Telangiectasia | telangiectasis; spider vein; spider veins; telangiectasias; phlebectasia; poikiloderma | Visible small vessels are rare in pets and hard to spell.
o | Induration | hardened skin; indurated; sclerosis; hard skin | Describes how hardened skin feels, so visual thinkers skip it.
o | Exfoliation | desquamation; peeling; exfoliative; skin peeling; peeling skin | Sheets of peeling skin are dramatic but uncommon.
o | Lentigo | freckle; freckles; lentigines; age spot; lentigo simplex; age spots; lentigenes | Harmless black freckles on an orange cat's lips and nose.
o | Leukotrichia | whitening of hair; poliosis; white hairs; hair depigmentation | White hairs after injury or inflammation are remembered mostly by horse people.
o | Calcinosis cutis | mineralization; calcinosis; skin mineralization | Gritty calcium deposits, a striking clue to Cushing's disease.
o | Umbilication | umbilicated lesion; umbilicated | A central dimple in a bump, typical of some pox lesions.
o | Keloid | hypertrophic scar; keloids | Thick overgrown scars are mainly a human term.
o | Exuberant granulation tissue | proud flesh; granulation tissue; granulation | Horse people know proud flesh, but small animal staff seldom think of it.
o | Hygroma | elbow hygroma | A fluid-filled elbow swelling in large dogs, more pressure injury than skin disease.
o | Seroma | fluid pocket | Surgeons think of this fluid pocket near incisions, not in dermatology.
o | Emphysema | subcutaneous emphysema; crepitus; subcutaneous air; emphysematous | Crackling air under the skin is felt more than seen.
o | Striae | stretch marks; stria; stretch mark | Stretch marks appear in human Cushing's patients far more than in pets.
o | Livedo reticularis | livedo; reticulated pattern; mottling; mottled skin; reticular; reticulated | A net-like mottling that few veterinary clinicians ever chart.
o | Milia | milium | Tiny white keratin cysts, sometimes seen around healing areas.
o | Follicular plugging | plugged follicles; follicular keratosis; plugged follicle; follicular hyperkeratosis | A close-up version of the comedo that dermatologists mention.
o | Cyanosis | cyanotic skin; blue skin | Blue skin is a color sign of low oxygen and not usually called a lesion.
o | Jaundice | icterus; yellow skin; jaundiced skin | Yellow skin signals liver or red cell trouble and is often looked for in gums and eyes.
o | Pallor | pale skin; blanching | Pale skin usually turns thoughts to anemia or shock.
o | Serpiginous tract | serpiginous; serpiginous lesion; serpiginous track; serpentine lesion | Snake-like lines suggest a migrating larva or mite.
o | Crater | crateriform lesion; crateriform; punched-out ulcer; punched out ulcer; pit | Describes a punched-out hole, but is not part of standard lesion lists.
o | Phlegmon | | An old surgical word for spreading, unwalled pus.
o | Vegetation | vegetative lesion; vegetating lesion; fungating mass; fungating lesion; proliferative lesion | Cauliflower-like growths are described this way in older texts.
o | Puncture | puncture wound; punctures; bite wound; puncture wounds; puncture lesion | Small bite holes hide deep damage, but they are filed under trauma.
o | Burn | scald; scalding; burns; thermal burn | The cause is so obvious that people forget it is a visible lesion.
o | Nevus | nevi; mole; moles; hamartoma; birthmark; organoid nevus; vascular nevus; hamartomatous nevus | Birthmarks and moles are routine in people and rarely discussed in animals.
o | Epilation | epilated hair; epilating; easily epilated hair | Hair that pulls out easily is an exam finding, not usually called a lesion.
o | Avulsion | degloving; degloving injury; skin flap | Skin torn from its bed, as in tail and leg degloving injuries.
o | Hyperhidrosis | excess sweating; sweating | Horses sweat visibly, but dogs and cats do so little.
o | Moth-eaten coat | moth eaten; moth-eaten alopecia; moth-eaten hair coat; patchy hair loss | Patchy hair loss from folliculitis in short-coated dogs earns this nickname.
o | Xanthoma | xanthomas; xanthomatosis; cutaneous xanthoma | Yellow fat deposits that point to a lipid problem and are seldom seen.
o | Hypertrichosis | hirsutism; excess hair; long hair coat | Too much hair is a finding as well, although lost hair gets all the attention.
o | Intertrigo | skin fold dermatitis; fold dermatitis | Sore folds on flat faces are common, but the proper word is not.
o | Onycholysis | nail separation; onychomadesis; onychorrhexis; nail sloughing | Claws have their own vocabulary that few people outside dermatology learn.
o | Actinic change | actinic; actinic keratosis; solar keratosis; solar elastosis | Rough, sun-damaged patches on white skin are an early warning that is easy to miss.
o | Hyperplasia | epidermal hyperplasia; acanthosis | A word from the biopsy report more than from the exam room.
q | Cutaneous horn | skin horn; cornu cutaneum; cutaneous horns; nail horn; horn; paw pad horn | A hard column of keratin that can stick out like an extra claw. Cats sometimes grow several at once on their footpads.
x | Pruritus | itch; itching; pruritis; itchiness; pain; pododermatitis | That is a sign or a diagnosis, not a visible type of lesion.
x | Acantholysis | spongiosis; parakeratosis; dyskeratosis; ballooning degeneration; acantholytic cells | That is seen under the microscope.
x | Ringworm | mange; allergy; atopic dermatitis; dermatitis; pyoderma; atopy; dermatophytosis; impetigo; scabies | That is a diagnosis. Name what the lesion looks like.
`),
  prompt("equine-reproductive-problem", "A reproductive problem of mares or stallions", "Infertility, pregnancy, foaling, udder, genital and venereal problems all count.", `
h | Dystocia | difficult birth; difficult foaling; foal stuck; malpresentation; malposition; difficult labor; stuck foal; malposture; fetal malposition; malpresented foal; foaling difficulty; breech foal; breech; dog sitting; dog-sitting position; retained foal | A true emergency that every foaling attendant fears.
h | Retained placenta | retained fetal membranes; RFM; retained afterbirth; retained foetal membranes | Foaling staff are taught to act if it has not passed within about three hours.
h | Infertility | subfertility; sterility; poor fertility; barren mare; failure to conceive; barren; reduced fertility; barrenness; repeat breeder; infertile; subfertile; sterile | The umbrella complaint behind most breeding exams.
h | Abortion | pregnancy loss; miscarriage; fetal loss; fetal death; slipped foal; aborted foal; early term loss; salmonella abortus equi; salmonella abortion | Easy to name, even before listing the many causes.
p | Contagious equine metritis | CEM; taylorella; taylorella equigenitalis | A famous reportable venereal disease that is rare in the United States.
m | Twin pregnancy | twins; twinning; twin | Horses seldom carry twins safely, so early ultrasound looks for them.
m | Endometritis | uterine infection; metritis; bacterial endometritis; fungal endometritis; chronic endometritis; endometrial infection; infected uterus; endometrial inflammation; uterine inflammation | A leading reason mares fail to conceive or lose early pregnancies.
m | Placentitis | ascending placentitis; bacterial placentitis; placental infection; nocardioform placentitis; fungal placentitis; placental inflammation; mycotic placentitis; leptospiral placentitis | Early udder development and discharge in late pregnancy give it away.
m | Uterine torsion | twisted uterus; torsion of the uterus | Late-pregnancy colic should bring it to mind, though true gut colic is more common.
m | Uterine prolapse | prolapsed uterus; prolapse | Dramatic but much less common in mares than in cows.
m | Uterine tear | uterine rupture; ruptured uterus; torn uterus; uterine laceration | Happens during foaling and may show up only as illness days later.
m | Uterine artery rupture | periparturient hemorrhage; broad ligament hematoma; uterine artery hemorrhage; postpartum hemorrhage; broad ligament hemorrhage; ruptured uterine artery; bleeding after foaling; hemorrhage; foaling hemorrhage; bleeder mare; middle uterine artery | Older mares may bleed internally soon after foaling.
m | Mastitis | udder infection | Horse udders are small and well hidden, so it is rarer than in dairy cows.
m | Pyometra | pyo; pus in the uterus | Unlike dogs, mares with a pus-filled uterus may look perfectly well.
m | Cryptorchidism | cryptorchid; retained testicle; rig; undescended testicle; ridgling; retained testis; high flanker; undescended testicles; cryptorchid stallion; retained testes; ridgeling | The so-called rig is a well-known behavior and surgery puzzle.
m | Equine herpesvirus abortion | EHV-1; equine herpesvirus 1; rhinopneumonitis; herpesvirus; EHV; equine herpesvirus; herpes; rhino; EHV-4; equine rhinopneumonitis; virus abortion; viral abortion | Vaccination of pregnant mares keeps EHV-1 in mind.
m | Equine viral arteritis | EVA; equine arteritis virus; EAV | Carrier stallions shed it in semen, so breeders test for it.
m | Red bag delivery | red bag; premature placental separation; placental separation; premature separation of the chorioallantois; placenta previa; red bagging; placental abruption | A velvety red sac at the vulva means the foal is losing oxygen.
m | Ovarian tumor | granulosa cell tumor; GCT; ovarian cancer; granulosa theca cell tumor; GTCT; teratoma; ovarian teratoma; cystadenoma; granulosa cell tumour; ovarian neoplasia; ovarian mass; gctt | Granulosa cell tumors can make a mare act like a stallion.
m | Paraphimosis | penile paralysis; penile prolapse; prolapsed penis; paralyzed penis; phallocampsis; dropped penis | Swelling or sedative-related paralysis can leave the penis hanging out.
m | Anestrus | not cycling; failure to cycle; lack of heat; seasonal anestrus; not coming into heat; acyclicity; winter anestrus; no estrous cycle | Winter shutdown is normal, so people hesitate to call it a problem.
m | Fescue toxicosis | tall fescue; fescue; endophyte; ergovaline; ergot; ergot alkaloids; fescue grass; endophyte infected fescue; ergotism; fescue poisoning in mares | Broodmare owners in tall fescue country learn to pull mares off it before foaling.
m | Poor milk production | agalactia; no milk; lack of milk; dysgalactia; hypogalactia; lactation failure; failure of lactation | Noticed when a hungry foal keeps nursing, often tied to fescue.
m | Prolonged gestation | overdue; prolonged pregnancy; dysmature foal; overdue foal; post-term pregnancy | Mare pregnancies vary widely, so a late foal is not always abnormal.
m | Rectovaginal tear | rectovaginal fistula; perineal laceration; third degree perineal laceration; RV tear; rectovestibular tear; perineal tear; foaling injury; rectovestibular fistula; perineal lacerations | A foal's hoof can cut through both walls in a first-time mother.
m | Windsucking | pneumovagina; poor perineal conformation; poor vulvar conformation; vaginal wind sucking; poor conformation; vulvar conformation | Air drawn into the vagina is why Caslick surgery exists, but the name confuses people.
m | Venereal disease | STD; sexually transmitted disease; STI; sexually transmitted infection; venereal infection | The general category is less often typed than the specific infections.
z | Coital exanthema | equine coital exanthema; EHV-3; genital horsepox; equine herpesvirus 3; equine venereal balanitis; genital herpes | Painful genital blisters from EHV-3 heal, so it gets little attention.
z | Dourine | trypanosoma equiperdum | Eradicated from many countries, but remembered from foreign disease lectures.
z | Persistent breeding-induced endometritis | mating-induced endometritis; persistent mating-induced endometritis; PMIE; PBIE; PBE; post breeding endometritis; delayed uterine clearance; breeding-induced endometritis; uterine fluid; fluid in the uterus; susceptible mare | Some mares cannot clear the normal inflammation that follows breeding.
z | Early embryonic death | early embryonic loss; embryonic loss; EED; early pregnancy loss; embryonic death; early embryo loss | Older mares lose many pregnancies before anyone knew they were pregnant.
z | Hydrops | hydrallantois; hydramnios; hydrops allantois; hydrops amnion; hydroallantois; hydrops uteri | Rapid belly growth from excess fetal fluid is rare in horses.
z | Prepubic tendon rupture | ruptured prepubic tendon; body wall tear; abdominal wall hernia; ventral hernia; body wall rupture; abdominal wall defect; body wall defect; prepubic desmorrhexis | The belly wall gives way in heavily pregnant mares.
z | Umbilical cord torsion | cord torsion; twisted umbilical cord; twisted cord; umbilical cord abnormality; long umbilical cord | Extra-long cords can twist, a noted cause of abortion in Thoroughbreds.
z | Premature birth | prematurity; premature foal; preterm birth; preterm labor; premature delivery; preterm foal; dysmaturity | Usually discussed as a foal problem, so it slips off mare lists.
z | Stillbirth | stillborn foal; stillborn; dead foal; still birth | The outcome is obvious, but people list causes such as dystocia instead.
z | Mummified fetus | fetal mummification; mummification; mummy | Often found when one twin died earlier in pregnancy.
z | Macerated fetus | fetal maceration | Retained fetal bones are an uncommon finding in mares.
z | Retained corpus luteum | persistent corpus luteum; prolonged diestrus; persistent CL; prolonged luteal phase; retained CL; pseudopregnancy; false pregnancy | A lingering yellow body stops the mare from coming back into heat.
z | Ovulation failure | anovulatory follicle; hemorrhagic anovulatory follicle; HAF; persistent anovulatory follicle; anovulation; luteinized unruptured follicle; failure to ovulate; abnormal ovulation; autumn follicle; anovulatory hemorrhagic follicle | Follicles that fill with blood and never ovulate frustrate breeding managers.
z | Transitional estrus | prolonged estrus; irregular cycles; persistent estrus; spring transition; vernal transition; irregular estrous cycles; prolonged heat; silent heat; irregular heat cycles; transitional | Spring brings long, erratic heats before regular cycles start.
z | Low progesterone | luteal insufficiency; progesterone deficiency; luteal deficiency | Often suspected and supplemented, although hard to prove.
z | Endometrial fibrosis | endometriosis; endometrosis; uterine fibrosis; periglandular fibrosis; chronic degenerative endometrial disease; old age; aging mare | Uterine biopsy grades this wear and tear of older mares.
z | Endometrial cysts | uterine cysts; uterine cyst; endometrial cyst; lymphatic cysts | Can be mistaken for an early embryo on ultrasound.
z | Urine pooling | urovagina; vesicovaginal reflux; urometra; vaginal urine pooling; pooling urine; urine pool | Sunken conformation lets urine flow forward and irritate the uterus.
z | Cervical tear | cervical laceration; cervical incompetence; cervical damage; cervical adhesions; torn cervix; cervical fibrosis; incompetent cervix; cervical injury | Easily missed unless someone feels the cervix during diestrus.
z | Vaginitis | vulvitis; vulvovaginitis; vestibulitis; vaginal infection; vaginal inflammation; vulvar infection | Less often the main problem than infection deeper in the tract.
z | Vaginal varicosities | varicose veins; vaginal varicose veins; vaginal bleeding; varicose veins in the vagina | A common harmless source of blood in late pregnancy that alarms owners.
z | Vaginal tear | vaginal laceration; vaginal rupture; vaginal trauma; breeding injury; mating injury | Can happen during live cover, especially with a size mismatch.
z | Uterine adhesions | uterine scarring; vaginal adhesions; pyometra from adhesions; transluminal adhesions; adhesions | Scar bands may follow harsh infusions or difficult foalings.
z | Leptospirosis | lepto; leptospira | Better known for eye disease in horses than for late-term abortion.
z | Lactation tetany | eclampsia; hypocalcemia; transit tetany; hypocalcemic tetany | Low calcium in heavy-milking mares, seen most in draft types.
z | Testicular torsion | torsion of the spermatic cord; spermatic cord torsion; twisted testicle; torsed testicle | Causes colic in a stallion, so the scrotum must be checked.
z | Orchitis | epididymitis; testicular infection; testicular inflammation; orchiepididymitis | Uncommon, but heat and swelling can ruin sperm production.
z | Testicular degeneration | testicular hypoplasia; testicular atrophy; small testicles; testicular fibrosis; testicular degeneration of aging; heat damaged testicle | A major reason older stallions lose fertility, though owners rarely know the term.
z | Testicular tumor | seminoma; testicular cancer; sertoli cell tumor; leydig cell tumor; interstitial cell tumor; testicular teratoma | Unusual in horses because most males are gelded young.
z | Inguinal hernia | scrotal hernia; inguinal ring hernia; scrotal herniation | Gut in the scrotum is a stallion colic emergency.
z | Hydrocele | hematocele; varicocele; scrotal swelling; scrotal edema; scrotal hydrocele | Fluid around the testis can warm it and affect sperm.
z | Blood in the semen | hemospermia; hematospermia; bloody semen; urethral rent; urethral tear; urethral defect; blood in semen | Red-tinged semen harms fertility and may come from a urethral defect.
z | Urine in the semen | urospermia | A frustrating bladder control fault that spoils otherwise good collections.
z | Low sperm count | oligospermia; azoospermia; poor semen quality; low sperm motility; asthenospermia; teratospermia; oligozoospermia; poor sperm quality; asthenozoospermia; abnormal sperm; teratozoospermia; bad sperm; no sperm; necrospermia; low sperm number; poor sperm morphology; poor motility; overuse | The usual lab finding, but people think of mares when fertility fails.
z | Plugged ampullae | ampullary blockage; spermiostasis; blocked ampullae; sperm accumulation; sperm accumulation syndrome; ampullary obstruction | Stored-up old sperm can block the ducts of rarely used stallions.
z | Seminal vesiculitis | vesicular gland infection; vesicular adenitis; seminal vesicle infection; vesiculitis; accessory sex gland infection | A stubborn gland infection that sheds bacteria and cells into semen.
z | Low libido | poor libido; lack of libido; breeding behavior problem; loss of libido; behavioral problem; breeding shyness; lack of interest; poor sexual behavior; aggression; stallion aggression; masturbation | Behavior, pain and past punishment can all put a stallion off.
z | Ejaculatory failure | ejaculatory dysfunction; ejaculation failure; anejaculation; retrograde ejaculation; failure to ejaculate; inability to ejaculate; premature ejaculation | The stallion mounts and thrusts, but nothing is delivered.
z | Erectile dysfunction | impotence; erection failure; inability to breed; impotentia coeundi; impotency | Often related to pain, fear or injury, and seldom mentioned.
z | Priapism | persistent erection | Linked to acepromazine in pharmacology lectures, though it is rare.
z | Phimosis | | The opposite of paraphimosis, and much less often seen in horses.
z | Penile trauma | penile hematoma; penile injury; kick injury; breeding accident; penile laceration; penis injury; stallion ring injury; kick to the penis; kick; kicked penis | A kick from an unwilling mare is the usual story.
z | Penile tumor | penile squamous cell carcinoma; squamous cell carcinoma; SCC; penile cancer; penile sarcoid; preputial tumor; penile papilloma; genital melanoma; penile SCC; melanoma; sarcoid | Squamous cell carcinoma in pale-skinned older males is the main example.
z | Balanitis | balanoposthitis; posthitis; penile infection; penis infection; sheath infection; preputial infection | Inflamed penis tissue, usually found while looking for something else.
z | Smegma bean | bean; dirty sheath; smegma | Geldings are known for it, but it can trouble stallions as well.
z | Sheath swelling | swollen sheath; preputial edema; swollen prepuce | Has many harmless causes, so it is not always a breeding problem.
z | Habronemiasis | summer sores; summer sore; habronema; cutaneous habronemiasis | Fly-spread larvae cause sores on the penis in warm climates.
z | Toxic metritis | septic metritis; metritis laminitis septicemia; postpartum metritis; laminitis after foaling; septic uterus; postpartum laminitis | Septic mares can founder within days of foaling.
z | Delayed uterine involution | uterine involution failure; poor uterine involution; subinvolution | A slow return to normal size hides behind the diagnosis of endometritis.
z | Foal rejection | maternal rejection; rejecting the foal; savaging | A behavior problem, seen more in first-time mothers and some Arabians.
z | Neonatal isoerythrolysis | NI; isoerythrolysis; foal jaundice | The mare's antibodies attack the foal's red cells, so it is usually filed under foals.
z | Fetal abnormality | congenital defect; hydrocephalus; contracted foal; congenital anomaly; congenital fetal abnormality; fetal malformation; contracted tendons; contracted foal syndrome; fetal anomaly; fetal deformity | Bent limbs or malformed heads can block delivery.
z | Disorder of sexual development | intersex; hermaphrodite; hermaphroditism; DSD; pseudohermaphrodite; pseudohermaphroditism; testicular feminization | Some apparent mares carry a Y chromosome and never cycle normally.
o | Clitoral enlargement | clitoral hypertrophy; clitoromegaly; clitoral infection; clitoritis | May follow hormone exposure or signal intersex.
o | Turner syndrome | gonadal dysgenesis; 63,X; X monosomy; XO; 63 XO; monosomy X; 63X; chromosomal abnormality; chromosome abnormality; karyotype abnormality; XY sex reversal; small ovaries; 63xo; chromosomal abnormalities | One missing X chromosome gives a small mare with tiny ovaries.
o | Persistent endometrial cups | endometrial cups; retained endometrial cups | Leftover pregnancy tissue keeps a mare from cycling after a loss.
o | Oviduct blockage | blocked oviduct; oviductal obstruction; salpingitis; blocked oviducts; oviductal masses; blocked fallopian tube; oviductal blockage | Hard to prove, so it is suspected when everything else looks normal.
o | Ovarian hematoma | | A large blood-filled ovary that usually shrinks on its own.
o | Ovarian abscess | oophoritis; ovarian infection | Very rare, sometimes after needle procedures on the ovary.
o | Ovarian cyst | paraovarian cyst; fossa cyst; ovarian cysts; paraovarian cysts; epithelial inclusion cyst | Small cysts near the ovary are common in older mares and usually harmless.
o | Persistent hymen | imperforate hymen; intact hymen | Found at a maiden mare's first breeding exam.
o | Mucometra | mucocolpos | Mucus trapped behind a blocked cervix or hymen.
o | Uterine tumor | uterine leiomyoma; leiomyoma; uterine cancer; uterine leiomyosarcoma | Benign smooth muscle growths occur but seldom affect fertility.
o | Uterine foreign body | glass marble; marble; broken swab; retained uterine swab | Marbles were placed on purpose to suppress heat, then sometimes forgotten.
o | Mammary tumor | mammary cancer; mammary carcinoma; breast cancer; mammary adenocarcinoma | Much rarer in mares than in dogs and cats, but usually malignant.
o | Precocious lactation | premature lactation; premature udder development; dripping milk; galactorrhea; waxing early; leaking milk | Early milk is a warning sign of placentitis or twins.
o | Klebsiella infection | klebsiella; klebsiella pneumoniae | Some capsule types spread during breeding.
o | Pseudomonas infection | pseudomonas; pseudomonas aeruginosa | May live on a stallion's penis without causing him any trouble.
o | Streptococcal infection | streptococcus zooepidemicus; strep zoo; streptococcus; strep | Streptococcus zooepidemicus is the classic isolate from infected mares.
o | E. coli infection | e coli; ecoli; escherichia coli | A common gut bacterium that reaches the uterus when the seals fail.
o | Brucellosis | brucella | Horse people link it with fistulous withers more than breeding loss.
o | Potomac horse fever | neorickettsia risticii; PHF; neorickettsia | Diarrhea and laminitis overshadow the abortions it can cause months later.
o | Uterine body pregnancy | body pregnancy | The embryo settles in the wrong spot and usually runs out of room.
o | Vaginal prolapse | prolapsed vagina | A cow and ewe problem that is unusual in mares.
o | Cervical prolapse | | Sometimes follows hard straining after foaling.
o | Bladder prolapse | bladder eversion; everted bladder; prolapsed bladder | Severe straining can turn the bladder inside out through the short urethra.
o | Bladder rupture | ruptured bladder | Usually thought of in foals, but foaling mares can suffer it too.
o | Vulvar hematoma | perineal hematoma; vaginal hematoma | Swelling after delivery that may be mistaken for a prolapse.
o | Rectal prolapse | prolapsed rectum | Straining during labor can push rectum out along with everything else.
o | Rectal tear | | A dreaded complication of palpation, not of breeding itself.
o | Uterine inertia | weak contractions | Weak labor is often secondary to exhaustion from a long dystocia.
o | Uterine biofilm | biofilm; antimicrobial resistant endometritis; latent streptococcal infection; dormant bacteria | Bacteria protected by slime help explain infections that keep returning.
o | Anabolic steroid effects | anabolic steroids; testosterone; steroid use; altrenogest effects | Past use in show or race stallions can shrink the testes.
o | Ovarian torsion | | A heavy ovarian tumor may twist, but this is very rare.
o | Uterine horn intussusception | uterine horn invagination; uterine horn eversion; inverted uterine horn; uterine horn prolapse | An inverted horn tip causes colic after foaling and is easily missed.
o | Hormonal disease | cushing's disease; PPID; EMS; equine metabolic syndrome; insulin resistance; insulin dysregulation; pituitary pars intermedia dysfunction; equine cushing's disease | Old or overweight mares may cycle poorly, but feet and coat bring them to the vet.
o | Nymphomania | constant heat; mare aggression; stallion-like behavior | Owners complain of it often, though a true ovarian cause is uncommon.
o | Epididymal blockage | sperm granuloma; spermatocele; epididymal cyst | Trapped sperm swell the tail of the epididymis, which few exams record.
q | Mare reproductive loss syndrome | MRLS; eastern tent caterpillar; tent caterpillars; tent caterpillar; caterpillars; caterpillar; eastern tent caterpillars | This wave of abortions is linked to pregnant mares swallowing eastern tent caterpillars while grazing. Exactly how the caterpillars do it is still unsettled.
x | Transmissible venereal tumor | TVT; brucella canis | That is a problem of dogs.
x | Freemartin | freemartinism; trichomoniasis; tritrichomonas foetus | That is a problem of cattle.
x | Cystic ovarian disease | cystic ovaries; cystic ovarian follicles; PCOS; polycystic ovaries | Mares are not known to get the cystic ovarian disease seen in cows.
`),
  prompt("dog-abnormal-bleeding", "A cause of abnormal bleeding in dogs", "Bruising, nosebleeds or bleeding anywhere counts, whether from a clotting problem or a local disease.", `
h | Rat poison | anticoagulant rodenticide; rodenticide; warfarin; brodifacoum; bromadiolone; rat bait; anticoagulant rodenticide toxicosis; difethialone; coumarin; difenacoum; diphacinone; chlorophacinone; rodenticide toxicosis; coumadin; mouse poison; mouse bait; dicoumarol; D-con; anticoagulant ingestion; anticoagulant poisoning; warfarin toxicosis; brodifacoum toxicosis; dicumarol; sweet clover; moldy sweet clover | The classic question for any dog that bleeds without a reason.
h | Thrombocytopenia | low platelets; low platelet count; lack of platelets; platelet deficiency; decreased platelets; platelet destruction; thrombocytopenic; low platelets count | Platelets are the first thing checked on a smear, so they come to mind fast.
h | Trauma | injury; hit by car; HBC; wound; laceration; car accident; being hit by a car; bite wounds; cut; traumatic hemorrhage; bite wound; dog fight; dog bite | Injury is the plainest reason for blood, though the clotting may be normal.
h | Hemophilia | haemophilia; clotting factor deficiency; factor deficiency; coagulation factor deficiency; inherited coagulopathy; hemophiliac; congenital coagulopathy; inherited bleeding disorder | The best-known inherited bleeding disorder in any species.
p | Von Willebrand disease | VWD; vWF deficiency; von willebrand factor deficiency; von willebrands | The famous Doberman disease, and the most common inherited bleeding defect of dogs.
m | Disseminated intravascular coagulation | DIC; consumptive coagulopathy | Clotting factors are used up in very sick patients, hence the grim nickname.
m | Immune-mediated thrombocytopenia | ITP; IMTP; IMT; immune thrombocytopenia; idiopathic thrombocytopenic purpura; evans syndrome; immune-mediated platelet destruction; autoimmune thrombocytopenia; lupus; SLE; systemic lupus erythematosus | Bruised gums and belly in an otherwise bright dog are typical.
m | Liver disease | liver failure; hepatic failure; cirrhosis; hepatopathy; acute liver failure; hepatic disease; hepatitis; chronic hepatitis; liver dysfunction; hepatic insufficiency; hepatic cirrhosis; liver cirrhosis; portosystemic shunt; liver shunt; PSS | The liver makes most clotting factors, a fact learned early.
m | Hemophilia A | factor VIII deficiency; factor 8 deficiency; factor VIII; factor 8 | The factor VIII type accounts for most hemophilia in dogs.
m | Hemophilia B | factor IX deficiency; factor 9 deficiency; christmas disease; factor IX; factor 9 | Factor IX deficiency looks the same at the bedside but is less common.
m | Coagulopathy | clotting disorder; bleeding disorder; clotting problem; coagulation disorder; blood clotting disorder; hypocoagulability; clotting defect; secondary hemostatic defect; clotting factor defect; prolonged clotting; clotting dysfunction; impaired clotting; primary hemostatic disorder; secondary hemostatic disorder | A correct general term, waiting for a specific cause.
m | NSAIDs | aspirin; NSAID; nonsteroidal anti-inflammatory drugs; NSAID toxicosis; ibuprofen; naproxen; carprofen; meloxicam; anti-inflammatories; phenylbutazone; indomethacin; aspirin toxicosis; ibuprofen toxicosis | They cause ulcers and blunt platelets, so they bleed in two ways.
m | Vitamin K deficiency | lack of vitamin K; low vitamin K; vitamin K antagonism | The step that rat poison blocks, though diet alone rarely causes it.
m | Ehrlichiosis | ehrlichia; ehrlichia canis; canine monocytic ehrlichiosis; ehrlichia ewingii | Nosebleeds in a dog from tick country suggest this infection.
m | Hemangiosarcoma | HSA; splenic tumor; ruptured spleen; splenic hemangiosarcoma; splenic rupture; bleeding spleen; ruptured splenic mass; splenic mass; splenic hemorrhage; hemoabdomen; splenic hematoma; cardiac hemangiosarcoma; ruptured hemangiosarcoma | Sudden collapse from a bleeding spleen is a familiar tragedy.
m | Cancer | tumor; neoplasia; malignancy; bleeding tumor; ruptured tumor; neoplastic; metastasis; carcinoma; sarcoma; paraneoplastic coagulopathy; lung cancer; lung tumor | Tumors bleed directly and can also upset clotting.
m | Tick-borne disease | tick disease; ticks; tick borne infection; tick fever; tick | Several tick infections lower platelets, so the group is easy to name.
m | Gastric ulcer | stomach ulcer; GI ulcer; ulcers; gastrointestinal ulceration; ulcer; gastric ulcers; bleeding ulcer; GI bleeding; gastrointestinal bleeding; gastroduodenal ulceration; perforated ulcer; gastroduodenal ulcer; duodenal ulcer; ulceration | Black stool points here more than bruising does.
m | Rocky Mountain spotted fever | RMSF; rickettsia; rickettsia rickettsii | The spots are tiny bleeds from damaged vessels.
m | Surgery | surgical complication; recent surgery; spay; slipped ligature; surgical bleeding; postoperative bleeding; ligature failure; neuter; spay complication; ligature slip | A loose tie on a vessel is feared after every spay.
m | Nasal tumor | nasal cancer; nasal carcinoma; nasal adenocarcinoma; nose tumor; nasal neoplasia; nasal osteosarcoma; nasal chondrosarcoma; nasal neoplasm; intranasal tumor; carcinoma of the nose; nasal mass | A one-sided nosebleed in an old dog raises this concern.
m | Parvovirus | parvo; canine parvovirus; CPV; viral enteritis | Bloody diarrhea is well known, but the bleeding comes from a ruined gut lining.
m | Hookworms | hookworm; ancylostoma; ancylostoma caninum; intestinal parasites; parasites; worms; intestinal worms | Blood-feeding worms can drain a puppy, though the loss is often hidden.
m | Anaplasmosis | anaplasma; anaplasma phagocytophilum | Platelets drop, but outright bleeding is less common than with ehrlichiosis.
z | Platelet dysfunction | thrombocytopathy; thrombocytopathia; platelet function disorder; platelet function defect; thrombopathia; canine thrombopathia; dysfunctional platelets; thrombopathy; platelet disorder; thrombasthenic; thrombopathic; abnormal platelet function; platelet defect; basset hound thrombopathia | The count is normal while the platelets fail, which makes it easy to overlook.
z | Acute hemorrhagic diarrhea syndrome | AHDS; HGE; hemorrhagic gastroenteritis; hemorrhagic enteritis | Raspberry-jam stool in a small dog is the classic picture.
z | Heat stroke | heatstroke; heat injury; hyperthermia | Extreme heat triggers widespread clotting failure.
z | Snake bite | snakebite; envenomation; snake envenomation; rattlesnake bite; pit viper; snake venom; venom; viper bite; rattlesnake; copperhead bite; brown snake; brown snake bite; venom-induced consumptive coagulopathy | Some venoms use up clotting proteins within minutes.
z | Kidney disease | uremia; renal failure; kidney failure; CKD; chronic kidney disease; renal disease; AKI; uremic; uremic platelet dysfunction; uremic ulcers | Waste products make platelets less sticky.
z | Vasculitis | blood vessel inflammation; inflamed blood vessels; vascular inflammation; vasculopathy; vasculitic | Leaky vessels bleed even when platelets and factors are fine.
z | Bone marrow disease | bone marrow failure; aplastic anemia; bone marrow disorder; myelosuppression; bone marrow suppression; myelophthisis; pancytopenia; myelodysplasia; aplastic pancytopenia; myelofibrosis | A failing marrow stops making platelets.
z | Leukemia | acute leukemia | Cancer cells crowd out platelet production.
z | Lymphoma | lymphosarcoma; lymphoid cancer; LSA | May affect marrow, spleen or platelet survival, so bleeding is a side effect.
z | Leptospirosis | lepto; leptospira | Severe cases can bleed into the lungs or skin.
z | Sepsis | septicemia; bacteremia; septic shock; septic | Often leads to low platelets and clotting failure.
z | Estrogen toxicosis | estrogen; sertoli cell tumor; hyperestrogenism; diethylstilbestrol; DES; estradiol; estrogens | Testicular tumors or hormone drugs can shut down the marrow.
z | Chemotherapy | chemo; lomustine; CCNU; cytotoxic drugs; chemotherapy drugs; doxorubicin | Platelets dip after some drugs, which oncology staff track with blood counts.
z | Clopidogrel | plavix; antiplatelet drugs; antiplatelet drug; antiplatelets | Given on purpose to prevent clots, so bleeding is an expected risk.
z | Heparin | low molecular weight heparin; dalteparin; enoxaparin; LMWH; anticoagulants; blood thinners; blood thinner; anticoagulant; anticoagulant drugs | Hospital clot prevention that must be monitored closely.
z | Rivaroxaban | apixaban; xarelto; eliquis; factor Xa inhibitor; direct oral anticoagulants; DOAC | Newer clot preventers are increasingly prescribed but not yet a reflex answer.
z | High blood pressure | hypertension; systemic hypertension; high BP; hypertensive; hypertensive epistaxis | Can burst small vessels in the nose or eye.
z | Fungal rhinitis | nasal aspergillosis; aspergillosis; sinonasal aspergillosis; aspergillus; nasal fungal infection; fungal infection; rhinosporidiosis; mycotic rhinitis; fungal sinusitis; cryptococcosis; cryptococcus | Aspergillus erodes the nasal bones of long-nosed dogs.
z | Rhinitis | nasal inflammation; lymphoplasmacytic rhinitis; nasal infection; idiopathic rhinitis; sinusitis; rhinosinusitis | Inflamed nasal tissue may ooze after sneezing fits.
z | Foreign body | nasal foreign body; foxtail; grass awn; grass seed; foreign object; foxtails; foreign bodies | Grass awns cause sudden violent sneezing and blood.
z | Dental disease | periodontal disease; gingivitis; oral disease; tooth root abscess; oronasal fistula; broken tooth; gum disease; tooth extraction; tooth abscess; loose tooth | Sore gums bleed on chewing, but owners rarely call it abnormal.
z | Oral tumor | oral melanoma; oral mass; mouth tumor; mouth cancer; oral cancer; oral squamous cell carcinoma; carcinoma of the mouth | Blood on toys or in saliva may be the first clue.
z | Heavy flea infestation | fleas; flea infestation; lice; sucking lice | Fleas remove blood without visible bleeding, so few list them.
z | Whipworms | whipworm; trichuris; trichuris vulpis | Fresh blood and mucus in stool are typical, but tests can miss the eggs.
z | Transmissible venereal tumor | TVT; transmissible venereal tumour; TVT tumor; venereal tumor | Free-roaming dogs may drip blood from the genitals or nose.
z | Prostatic disease | prostatitis; benign prostatic hyperplasia; BPH; prostate disease; prostate cancer; enlarged prostate; prostatic abscess; prostate problems | Blood dripping from an intact male's penis surprises many owners.
z | Bladder infection | UTI; cystitis; urinary tract infection; hemorrhagic cystitis; hematuria; bacterial cystitis | Red urine is common, but people think of clotting before the bladder.
z | Bladder stones | uroliths; urolithiasis; urinary stones; bladder stone; kidney stones; struvite stones; calcium oxalate stones | Rubbing stones make urine bloody, mostly at the end of the stream.
z | Bladder cancer | transitional cell carcinoma; TCC; urothelial carcinoma; bladder tumor; carcinoma of the bladder; urothelial tumor | Often mistaken for repeated infections in terriers.
z | Pyometra | uterine infection; metritis; uterine bleeding | Bloody or brown discharge can be the first hint of an infected uterus.
z | Dilutional coagulopathy | hemodilution; massive transfusion; fluid overload; excess IV fluids; dilution; synthetic colloids; hetastarch; hydroxyethyl starch; colloids; acute traumatic coagulopathy | Large fluid volumes water down clotting factors during resuscitation.
z | Infectious canine hepatitis | canine adenovirus; adenovirus; CAV-1; canine adenovirus 1; ICH; canine hepatitis | Vaccination has made this liver and vessel infection rare.
z | Lungworm | angiostrongylus; angiostrongylosis; angiostrongylus vasorum; french heartworm; angiostrongylus vasorum infection | Well known to British vets, because it can cause unexplained bleeding.
z | Leishmaniosis | leishmaniasis; leishmania; leishmania infantum | Nosebleeds are a clue in dogs that have lived near the Mediterranean.
z | Babesiosis | babesia; piroplasmosis | Platelets may fall sharply, though anemia is the main concern.
z | Multiple myeloma | myeloma; hyperglobulinemia; hyperviscosity syndrome; hyperviscosity; plasma cell tumor; plasma cell myeloma; gammopathy; monoclonal gammopathy | Thick, protein-rich blood coats platelets and stops them working.
z | Factor VII deficiency | factor 7 deficiency; factor VII; factor 7 | Mild in beagles and often found only on presurgical tests.
z | Mast cell tumor | MCT; mast cell cancer; degranulation; heparin release; mastocytoma; mast cell neoplasia; mast cell disease | These tumors release heparin and histamine, causing bleeding and ulcers.
z | Blood vessel abnormality | ruptured blood vessel; ruptured vessel; aneurysm; arteriovenous malformation; AV fistula; arteriovenous fistula; vascular malformation; eroded blood vessel | Malformed or eroded vessels bleed despite normal lab results.
z | Aural hematoma | ear hematoma; ear infection; ear trauma; otitis | Head shaking breaks a vessel in the ear flap, a local bleed.
z | Colitis | inflammatory bowel disease; IBD; intestinal inflammation; chronic enteropathy; inflamed colon; large bowel inflammation; proctitis; rectal polyps; rectal polyp | Streaks of fresh blood on stool are common and usually minor.
z | Broken nail | torn nail; quicked nail; torn toenail; nail trim; cut nail; broken toenail; broken dewclaw; quicking the nail | Makes a surprising mess, yet the clotting is normal.
z | Hyperadrenocorticism | cushings; cushing's disease; thin skin; steroids; corticosteroids; cushings syndrome; prednisone; glucocorticoids; cushingoid; steroid excess | Fragile skin and vessels bruise after a simple blood draw.
z | Hypoadrenocorticism | addisons; addison's disease; addisonian crisis | Can cause severe gut bleeding, a lesser-known face of the great pretender.
z | Acquired hemophilia | factor inhibitor; anti-factor antibodies; clotting factor antibodies | Antibodies against a clotting factor are rarely reported in dogs.
z | Postpartum hemorrhage | subinvolution of placental sites; SIPS; whelping; postpartum bleeding; dystocia; placental sites | Prolonged bloody discharge after whelping suggests slow healing of placental sites.
z | Fibrinogen deficiency | factor I deficiency; hypofibrinogenemia; afibrinogenemia; dysfibrinogenemia; factor 1 deficiency; low fibrinogen; fibrinogen | Missing the final clot protein is reported in only a few breeds.
z | Hyperfibrinolysis | fibrinolysis; excess fibrinolysis; excessive fibrinolysis; clot breakdown | Clots form but dissolve too soon, and routine tests can miss it.
o | Factor X deficiency | factor 10 deficiency; stuart prower deficiency; factor X | Severe forms can kill newborn pups in affected families.
o | Factor XI deficiency | factor 11 deficiency; hemophilia C; plasma thromboplastin antecedent deficiency; factor XI | Bleeding may appear a day or so after surgery, as in Kerry blue terriers.
o | Prothrombin deficiency | factor II deficiency; factor 2 deficiency; hypoprothrombinemia; prothrombin disorder; factor ii | One of the rarest inherited factor problems, reported in boxers.
o | Vitamin K-dependent factor deficiency | combined factor deficiency; gamma-glutamyl carboxylase deficiency; inherited vitamin K-dependent coagulopathy | An inherited enzyme fault that lowers several factors at once.
o | Glanzmann thrombasthenia | glanzmann's thrombasthenia; glanzmanns; glanzmann; thrombasthenia | Known in otterhounds and Great Pyrenees, whose platelets cannot link together.
o | Scott syndrome | canine scott syndrome; platelet procoagulant deficiency | German shepherds with it have platelets that cannot support the clotting cascade.
o | Bernard-Soulier syndrome | bernard soulier; glycoprotein Ib deficiency | Giant platelets that cannot stick, described in cocker spaniels.
o | P2Y12 receptor defect | P2Y12 mutation; P2RY12; P2Y12 receptor disorder; P2Y12 deficiency; P2Y12; P2Y12 receptor | Greater Swiss mountain dogs with it may bleed badly after spaying.
o | Leukocyte adhesion deficiency type III | kindlin-3 deficiency; LAD III; LAD-III; kindlin 3 | German shepherd pups with it have both infections and bleeding.
o | Cyclic hematopoiesis | gray collie syndrome; grey collie syndrome; cyclic neutropenia | Gray collies lose platelets as well as white cells in cycles.
o | Anaplasma platys infection | anaplasma platys; infectious cyclic thrombocytopenia; cyclic thrombocytopenia; canine infectious cyclic thrombocytopenia | This organism lives inside platelets and makes counts rise and fall.
o | Bile duct obstruction | biliary obstruction; extrahepatic biliary obstruction; EHBO; fat malabsorption; cholestasis; malabsorption; exocrine pancreatic insufficiency; EPI; lymphangiectasia; gallbladder mucocele; cholestatic disease | Without bile, vitamin K is not absorbed.
o | Pancreatitis | | Severe inflammation can trigger clotting failure.
o | Canine distemper | distemper; CDV | May lower platelets, but nerve and lung signs dominate.
o | Canine herpesvirus | herpesvirus; CHV; canine herpes; canine herpesvirus 1 | Newborn pups die with pinpoint bleeding in the kidneys.
o | Heartworm disease | heartworm; heartworms; caval syndrome; dirofilaria; dirofilaria immitis | Coughing blood or clotting trouble marks severe cases.
o | Rangeliosis | rangelia; rangelia vitalii; nambiuvu | Its Brazilian name refers to bleeding ears.
o | Hepatozoonosis | hepatozoon | Usually painful muscles come first, with bleeding uncommon.
o | Bartonellosis | bartonella | Has been linked with nosebleeds, but testing is difficult.
o | Histoplasmosis | histo; systemic fungal disease | Gut and marrow infection may cause bloody stool or low platelets.
o | Aflatoxicosis | aflatoxin; aflatoxins; moldy dog food; moldy corn; moldy food; mold toxins | Contaminated dog food recalls remind people that mold can destroy the liver.
o | Xylitol toxicosis | xylitol; birch sugar; sugar free gum | Liver failure from this sweetener may lead to bleeding days later.
o | Sago palm toxicosis | sago palm; cycad; cycad palm | A single seed can cause liver failure and bruising.
o | Blue-green algae toxicosis | blue green algae; microcystin; cyanobacteria | Some lake toxins destroy the liver within days.
o | Mushroom toxicosis | amanita; death cap; amatoxin; poisonous mushrooms; mushrooms; mushroom; wild mushrooms | Death caps cause delayed liver failure with bleeding.
o | Acetaminophen toxicosis | acetaminophen; tylenol; paracetamol | Liver injury in dogs can reduce clotting factors.
o | Fish oil | omega-3 fatty acids; omega 3s; omega 3 | Effects on platelets are mostly theoretical at usual intakes.
o | Sulfonamides | sulfa drugs; trimethoprim sulfa; sulfaquinoxaline; drug reaction; drugs; medication; chloramphenicol; penicillin; sulfa | Immune reactions to these drugs can destroy platelets.
o | Phenobarbital | phenytoin; anticonvulsants | Rarely suppresses the marrow, a reason blood counts are checked.
o | Ehlers-Danlos syndrome | cutaneous asthenia; dermatosparaxis; collagen disorder; collagen defect | Weak collagen lets vessels and skin tear easily.
o | Telangiectasia | hereditary hemorrhagic telangiectasia; vascular ectasia; angiodysplasia; colonic vascular ectasia | Welsh corgis can form blood-filled vessels in the kidneys.
o | Essential thrombocythemia | thrombocythemia; polycythemia vera; polycythemia | Too many platelets can still bleed if they work poorly.
o | Hypothermia | cold; severe hypothermia | Cold platelets and enzymes slow down, a worry in trauma care.
o | Acidosis | metabolic acidosis | Part of the lethal trauma triad with cold and clotting failure.
o | Transfusion reaction | post-transfusion purpura; mismatched transfusion | Antibodies formed after transfusion can rarely destroy platelets.
o | Leech bite | leech; leeches; leech infestation | Leech saliva keeps blood flowing, and leeches can lodge in the nose.
o | Idiopathic renal hematuria | benign renal hematuria; essential renal hematuria; idiopathic renal hemorrhage; renal hematuria | Red urine from one or both kidneys with no cause found.
o | Adrenal tumor rupture | adrenal tumor; pheochromocytoma; adrenal hemorrhage; adrenal mass; adrenocortical carcinoma | A sudden bleed behind the abdomen that few suspect.
o | Liver tumor | hepatocellular carcinoma; hepatoma; ruptured liver tumor; hepatic tumor; carcinoma of the liver; hepatic neoplasia | Large liver masses can split and bleed into the abdomen.
o | Splenic torsion | torsed spleen | A twisted spleen may bleed or trigger clotting failure.
o | Liver lobe torsion | liver laceration | Rare, and usually found at surgery for a sick abdomen.
o | Gastric dilatation-volvulus | GDV; bloat; gastric dilatation volvulus; gastric torsion | Torn stomach vessels bleed, though the bloat itself steals attention.
o | Vaccine-associated thrombocytopenia | vaccine; vaccination; vaccine reaction | A suspected trigger of immune platelet loss in a few dogs.
o | Burns | burn; severe burns | Serious burns disturb clotting throughout the body.
o | Neonatal alloimmune thrombocytopenia | maternal antibodies; neonatal isoerythrolysis | Antibodies in colostrum attack platelets, far better known in piglets and foals.
o | Skin tumor | papilloma; wart; skin mass; mammary tumor; ruptured cyst; melanoma | Ulcerated lumps ooze, but this is local bleeding only.
o | Nasal mites | pneumonyssoides caninum; nasal mite; pneumonyssoides | Reverse sneezing is the usual sign, with a nosebleed only now and then.
o | Urethral prolapse | prolapsed urethra; penile injury; penile trauma; penile bleeding | A bleeding penis tip in a young bulldog looks alarming and is rarely guessed.
o | Vaginitis | vaginal tumor; vaginal polyp; vaginal bleeding; vaginal trauma | Blood at the vulva is usually put down to heat.
o | Anal sac disease | anal gland; anal gland abscess; anal sac abscess; ruptured anal gland | A burst gland leaves blood under the tail that owners mistake for gut bleeding.
o | Anaphylaxis | anaphylactic shock; severe allergic reaction | Bee stings can cause belly bleeding, a finding emergency vets described only lately.
o | Ginkgo | ginkgo biloba; herbal supplements; ginseng | A memory herb that may dull platelets, though proof in dogs is thin.
o | Cephalosporins | cephalosporin; cefazolin; antibiotics; ceftriaxone | A rare effect of common antibiotics, seldom blamed.
o | Intussusception | telescoped bowel | Jelly-like bloody stool is typical in babies and less reliable in puppies.
q | Delayed postoperative hemorrhage | greyhound bleeding disorder; greyhound; being a greyhound; delayed postoperative bleeding; greyhound postoperative bleeding; DEPOH; greyhound fibrinolysis; greyhound fibrinolytic syndrome; greyhounds | Some Greyhounds with normal clotting tests begin to bleed a day or two after routine surgery. In one trial, about 30 percent of untreated Greyhounds did so after being spayed or neutered.
x | Factor XII deficiency | factor 12 deficiency; hageman factor deficiency; hageman deficiency; hageman trait; factor XII; hageman; hageman factor | It prolongs the aPTT, but affected animals do not bleed abnormally.
x | Bromethalin | bromethalin toxicosis; neurotoxic rodenticide | This rodenticide attacks the nervous system, not clotting.
x | Tranexamic acid | aminocaproic acid; yunnan baiyao; vitamin K; vitamin K1; TXA; phytonadione; plasma | That is given to help control bleeding.
x | Heat cycle | heat; estrus; being in heat; in heat; proestrus; heat bleeding; in season | Bloody discharge in heat is normal, not abnormal bleeding.
x | Lyme disease | borreliosis; borrelia | It can lower platelets a little, but it is not known for making dogs bleed.
x | Cavalier macrothrombocytopenia | congenital macrothrombocytopenia; macrothrombocytopenia; inherited macrothrombocytopenia; cavalier king charles spaniel | Platelets are few but large, and these dogs clot normally.
x | Prekallikrein deficiency | prekallikrein; fletcher factor deficiency | It prolongs the aPTT, but affected dogs rarely bleed.
`),
  prompt("animal-protozoan", "A protozoan that affects animals", "Any animal, including birds, fish and insects. The disease it causes counts too.", `
h | Giardia | giardiasis; giardia duodenalis; giardia lamblia; giardia intestinalis; giardia canis; giardia muris; beaver fever; giardia psittaci | Every clinic tests for it, and people catch it on camping trips.
h | Toxoplasma | toxoplasma gondii; toxoplasmosis; toxo; t gondii | The cat litter warning in pregnancy makes it famous.
h | Coccidia | coccidiosis; coccidian; coccidium | Puppies, kittens and chicks with diarrhea keep this word in daily use.
p | Trypanosoma | trypanosome; trypanosomiasis; trypanosomes; trypanosomosis | The textbook flagellate behind sleeping sickness, nagana and Chagas disease.
m | Eimeria | eimeria tenella; eimeria bovis; eimeria zuernii; eimeria leuckarti; eimeria stiedai; eimeria maxima; eimeria acervulina; eimeria necatrix; eimeria caviae; hepatic coccidiosis; eimeria ninakohlyakimovae; eimeria macusaniensis; eimeria brunetti; eimeria stiedae; eimeria alabamensis; eimeria crandallis; eimeria ovinoidalis; eimeria adenoeides; eimeria meleagrimitis; eimeria truncata; renal coccidiosis | Farm and poultry people think of it whenever coccidiosis comes up.
m | Cystoisospora | isospora; cystoisospora felis; isospora suis; cystoisospora suis; isospora felis; isospora canis; cystoisospora canis; cystoisospora ohioensis; cystoisospora rivolta; piglet coccidiosis; isospora belli; cystoisospora belli | The correct modern name for dog and cat coccidia, often still called Isospora.
m | Cryptosporidium | cryptosporidiosis; crypto; cryptosporidium parvum; cryptosporidium felis; cryptosporidium canis; cryptosporidium serpentis; cryptosporidium baileyi; cryptosporidium varanii; cryptosporidium saurophilum; cryptosporidium andersoni; cryptosporidium hominis; cryptosporidium meleagridis; cryptosporidium bovis; cryptosporidium ryanae; cryptosporidium avium | Calf scours and human water outbreaks both feature it.
m | Babesia | babesiosis; piroplasmosis; texas fever; redwater; babesia canis; babesia gibsoni; babesia bovis; babesia bigemina; babesia caballi; cattle tick fever; redwater fever; equine piroplasmosis; babesia felis; babesia divergens; babesia conradae; babesia vogeli; babesia rossi; babesia ovis; babesia microti; piroplasm; babesia vulpes; babesia duncani; piroplasms; babesia ovata; babesia motasi; babesia infection; tick fever in cattle; texas cattle fever | Pairs inside red cells are a favorite blood smear image.
m | Sarcocystis | sarcocystis neurona; equine protozoal myeloencephalitis; EPM; sarcocystosis; s neurona; rice breast disease; sarcocystis falcatula; sarcocystis cruzi; equine protozoal myelitis; sarcosporidiosis; sarcocystis calchasi; frenkelia; sarcocystis canis; sarcocystis tenella; sarcocystis rileyi | Known to equine vets as the main cause of EPM.
m | Neospora | neospora caninum; neosporosis; neospora hughesi | Dairy vets link it with abortion and dogs on the farm.
m | Tritrichomonas | tritrichomonas foetus; trich; tritrichomonas blagburni; tritrichomonas suis; bovine trichomoniasis; bovine trichomonosis; tritrichomoniasis; tritrichomonas muris; tritrichomonas gallinarum | Does double duty: bull infertility and chronic cat diarrhea.
m | Trichomonas | trichomoniasis; canker; frounce; trichomonas gallinae; trichomonosis; trichomonad; trichomonads; trichomonas stableri; trichomonas tenax | Pigeon and falcon keepers know canker and frounce.
m | Leishmania | leishmaniasis; leishmaniosis; leishmania infantum; leishmania donovani; leishmania chagasi; leishmania major; visceral leishmaniasis; leishmania braziliensis; leishmania mexicana; leishmania martiniquensis; leishmania tropica; kala-azar; kala azar | Sand flies spread it, so it depends on where you practice.
m | Plasmodium | malaria; avian malaria; plasmodium relictum; plasmodium gallinaceum; plasmodium knowlesi; plasmodium falciparum; plasmodium vivax; plasmodium berghei; plasmodium cynomolgi | Everyone knows malaria, but few remember that birds get it too.
z | Ich | ichthyophthirius; ichthyophthirius multifiliis; white spot disease; freshwater ich; ick; white spot; ichthyophthiriasis; ichthyophthiriosis | White spots on aquarium fish, a hobbyist's first disease.
z | Cytauxzoon | cytauxzoon felis; cytauxzoonosis; bobcat fever | A deadly cat parasite of the south-central states, unknown to many elsewhere.
z | Hepatozoon | hepatozoonosis; hepatozoon canis; hepatozoon americanum; american canine hepatozoonosis; hepatozoon felis; hepatozoon catesbianae | Unusual because dogs swallow the tick instead of being bitten.
z | Theileria | theileriosis; east coast fever; theileria parva; theileria annulata; theileria equi; theileria orientalis; tropical theileriosis; ikeda; babesia equi; theileria lestoquardi; oriental theileriosis; theileria haneyi; corridor disease; malignant ovine theileriosis; theileria ovis; theileria luwenshuni | Cattle vets in Africa know it best, though a strain is spreading in the US.
z | Trypanosoma cruzi | chagas disease; t cruzi; american trypanosomiasis; chagas | Kissing bugs bring it to dogs in Texas.
z | Trypanosoma brucei | nagana; african trypanosomiasis; trypanosoma congolense; trypanosoma vivax; tsetse fly disease; sleeping sickness; african sleeping sickness; trypanosoma simiae; african animal trypanosomiasis; trypanosoma suis | Tsetse flies limit cattle keeping across parts of Africa.
z | Trypanosoma evansi | surra | Causes surra in camels and horses, spread by biting flies.
z | Trypanosoma equiperdum | dourine | The only trypanosome passed on mainly by mating.
z | Entamoeba | entamoeba histolytica; amoebiasis; amebiasis; entamoeba invadens; entamoeba ranarum; entamoeba suis; entamoeba bovis; entamoeba coli; amebic dysentery; entamoeba gingivalis | A human dysentery parasite that also kills captive snakes.
z | Amoeba | ameba; amoebae; amebas; amoebas; amebae | The school microscope animal, not usually thought of as a parasite.
z | Haemoproteus | haemoproteus columbae; hemoproteus; haemoproteosis; pigeon malaria; haemoproteus meleagridis | Common in pigeon blood and often harmless.
z | Leucocytozoon | leucocytozoonosis; leukocytozoon; leucocytozoon simondi; leucocytozoon smithi; leucocytozoon caulleryi; leucocytozoon sabrazesi | Black flies carry it to ducks and turkeys.
z | Balantidium | balantidium coli; balantidiasis; balantioides coli; balantioides; neobalantidium; neobalantidium coli; balantidiosis | A giant ciliate that is usually a quiet passenger in pigs.
z | Trichodina | trichodiniasis; trichodinosis; trichodinella; tripartiella; trichodinids; trichodinid | Spins like a tiny saucer on fish skin and gills.
z | Spironucleus | hexamita; hexamitiasis; hole in the head disease; hexamita meleagridis; spironucleus muris; hole-in-the-head; spironucleus meleagridis; hexamitosis; spironucleosis; spironucleus vortens; spironucleus salmonis | Linked with hole-in-the-head disease of cichlids.
z | Besnoitia | besnoitiosis; besnoitia besnoiti; besnoitia bennetti; besnoitia darlingi; besnoitia tarandi; besnoitia caprae | Forms sand-like cysts in the skin and eyes of cattle and donkeys.
z | Acanthamoeba | acanthamoebiasis; acanthamoeba castellanii | Better known from contact lens infections than from dogs.
z | Naegleria | naegleria fowleri; brain eating amoeba; brain eating ameba; naegleriasis; primary amebic meningoencephalitis | The headline-making brain-eating ameba has rarely been found in animals.
z | Balamuthia | balamuthia mandrillaris | An uncommon soil ameba that has infected dogs and great apes.
z | Pentatrichomonas | pentatrichomonas hominis | Often confused with Tritrichomonas in puppy and kitten stool.
z | Cryptocaryon | cryptocaryon irritans; marine ich; saltwater ich; marine white spot; marine white spot disease; cryptocaryonosis; cryptocaryoniasis | The saltwater version of ich.
z | Chilodonella | chilodonelliasis; chilodonella piscicola; chilodonella cyprini; chilodonella hexasticha; chilodonellosis | A heart-shaped ciliate that troubles stressed, cool-water fish.
z | Amyloodinium | velvet disease; amyloodinium ocellatum; marine velvet; velvet; coral reef fish disease; amyloodiniosis; saltwater velvet; dinoflagellate; dinoflagellates | Marine velvet can kill a reef tank in days.
z | Encephalitozoon | encephalitozoon cuniculi; e cuniculi; encephalitozoonosis; EC | Rabbit vets test for it, although it is now grouped with fungi.
o | Microsporidia | microsporidian; microsporidiosis; microsporidium | Long taught as protozoa, then moved next to the fungi.
o | Enterocytozoon | enterocytozoon bieneusi | A gut microsporidian better known in immunocompromised people.
z | Cyclospora | cyclosporiasis; cyclospora cayetanensis | Famous for berry and herb recalls, and occurs in some primates.
o | Piscinoodinium | freshwater velvet; oodinium; gold dust disease; rust disease; piscinoodinium pillulare | Freshwater velvet dusts fish with a gold sheen.
o | Ichthyobodo | costia; costiasis; ichthyobodo necator; ichthyobodosis; ichthyobodiasis | Aquarists may still call it by its old name, Costia.
o | Brooklynella | brooklynella hostilis; clownfish disease; brooklynellosis; brooklynelliasis | Nicknamed clownfish disease because new clownfish often carry it.
o | Scuticociliate | uronema; uronema marinum; uronemosis; scuticociliates; scuticociliatosis; miamiensis; miamiensis avidus; philasterides; philasterides dicentrarchi; mesanophrys; paranophrys; anophryoides; bumper car disease; orchitophrya; anophryoides haemophila; uronema nigricans | These marine ciliates can eat their way into fish tissue.
o | Tetrahymena | guppy disease; guppy killer; tetrahymena corlissi; tetrahymena pyriformis | A free-living lab favorite that turns killer in guppies.
o | Neoparamoeba | neoparamoeba perurans; amoebic gill disease; paramoeba; paramoeba perurans; AGD; amebic gill disease; gill amoeba | Costs salmon farmers dearly as amebic gill disease.
o | Cryptobia | cryptobia salmositica; trypanoplasma; cryptobiosis; cryptobia iubilans; trypanoplasma borreli; cryptobiasis | Fish carry it on the gills or in the blood.
o | Epistylis | red sore disease; heteropolaria; epistylus; vorticella | Stalked colonies on fish are often mistaken for ich or fungus.
o | Ambiphrya | ambiphyra; scyphidia | A barrel-shaped hitchhiker on pond-raised catfish.
o | Apiosoma | | A vase-shaped ciliate that sits on fish skin in dirty water.
o | Hammondia | hammondia hammondi; hammondia heydorni | Its eggs look like Toxoplasma or Neospora, which confuses labs.
o | Klossiella | klossiella equi; klossiella muris; klossiella cobayae | A kidney parasite of horses, usually an accidental finding.
o | Rangelia | rangelia vitalii; rangeliosis; nambiuvu | Lives inside vessel cells of South American dogs.
o | Atoxoplasma | atoxoplasmosis; systemic isosporosis; systemic coccidiosis; atoxoplasma serini; isospora serini | Canary and finch breeders know it as going light in young birds.
o | Caryospora | caryospora cheloniae; caryospora bigenetica | Sea turtle rescuers and falconers are the likeliest to name it.
o | Cochlosoma | cochlosoma anatis; cochlosomiasis; cochlosomosis | Finch fanciers and turkey growers meet this flagellate.
o | Tetratrichomonas | tetratrichomonas gallinarum | A harmless-looking poultry relative of Trichomonas.
o | Chilomastix | chilomastix mesnili; chilomastix gallinarum | Usually a bystander in the gut, so it is rarely reported.
o | Buxtonella | buxtonella sulcata | A cattle ciliate that resembles Balantidium.
o | Blastocystis | blastocystis hominis; blastocystosis | Turns up in many species while experts debate whether it matters.
o | Dientamoeba | dientamoeba fragilis | Related to Histomonas, and mostly discussed in human medicine.
o | Parahistomonas | parahistomonas wenrichi | The mild cousin of the blackhead organism in poultry.
o | Haemogregarina | hemogregarine; hemogregarines; haemogregarines; hemogregarina | Common in turtle blood and passed on by leeches.
o | Karyolysus | | A mite-borne blood parasite of lizards.
o | Hemolivia | | Ticks carry it to tortoises and lizards.
o | Schellackia | | Found in lizard blood cells by patient parasitologists.
o | Lankesterella | lainsonia | Infects frogs and some birds, and few outside research know it.
o | Goussia | goussia carpelli; goussia subepithelialis | A fish coccidian that can cause gut disease in carp.
o | Hyaloklossia | | A kidney coccidian of frogs that very few people know.
o | Tyzzeria | tyzzeria perniciosa | A duck coccidian overshadowed by Eimeria.
o | Wenyonella | | Another duck coccidian, known mainly to poultry pathologists.
o | Perkinsus | dermo; perkinsus marinus; perkinsus olseni; perkinsosis; dermo disease | Oyster growers fear it as dermo.
o | Bonamia | bonamiosis; bonamia ostreae; bonamia exitiosa | Ruined many European flat oyster beds.
o | Haplosporidium | MSX; haplosporidium nelsoni; haplosporidiosis; msx disease | The MSX parasite of eastern oysters.
o | Marteilia | marteilia refringens; marteiliosis; QX disease; marteilia sydneyi | Infects oyster digestive glands and is listed internationally.
o | Crithidia | crithidia bombi; crithidia mellificae | Shared between bumblebees on flowers.
o | Lotmaria | lotmaria passim | A honey bee gut flagellate described only in 2015.
o | Ophryocystis elektroscirrha | OE; ophryocystis; monarch butterfly parasite | Weakens monarch butterflies, and is well known to butterfly gardeners.
o | Malpighamoeba | malpighamoeba mellificae; amoeba disease of bees | Attacks the honey bee's version of kidneys.
o | Gregarine | gregarines; gregarina; mattesia; apicystis; apicystis bombi; monocystis | Fills insect and shrimp guts, usually without much harm.
o | Nosema | nosema apis; nosema ceranae; nosemosis; nosema disease; pebrine; nosema bombycis; vairimorpha | Beekeepers know it, though it now sits with the fungi.
o | Pleistophora | neon tetra disease; pleistophora hyphessobryconis | The culprit in neon tetra disease.
o | Glugea | | Forms pearl-like cysts in stickleback and smelt.
o | Loma | loma salmonae | A gill microsporidian of salmon and cod.
o | Endolimax | endolimax nana | Mostly harmless, but one species is reported from farmed sole.
o | Iodamoeba | iodamoeba buetschlii; iodamoeba butschlii | Named for its iodine-staining spot and found in pigs.
o | Vahlkampfia | | An environmental ameba sometimes found in reptile or eye samples.
o | Hartmannella | hartmannellosis; vermamoeba | Occasionally blamed for ameba disease in animals.
o | Sappinia | | A dung ameba with two nuclei, almost never a cause of disease.
o | Nyctotherus | nyctotheroides | A ciliate common in tortoise droppings and often left untreated.
o | Opalina | opalinid; opalinids | Lives in frog guts without a mouth of its own.
o | Monocercomonas | monocercomonas colubrorum | A flagellate often seen in snake stool.
o | Monocercomonoides | | Famous among biologists for having no mitochondria.
o | Retortamonas | | A tiny gut flagellate noted in passing on fecal exams.
o | Enteromonas | | Small, harmless and easily missed under the microscope.
o | Proteromonas | | Lives in the gut of lizards and amphibians.
o | Octomitus | octomitus pulcher | A rodent gut flagellate that laboratory animal vets may see.
o | Aggregata | aggregata octopiana | A coccidian that weakens octopuses.
o | Hematodinium | bitter crab disease; hematodinium perezi; bitter crab syndrome | Gives crab meat a bitter taste.
m | Ciliate | ciliates; ciliophora | A whole group moved by tiny hairs, easier to name than any one member.
m | Flagellate | flagellates; mastigophora; flagellated protozoa | A shape seen on many wet mounts, handy when the exact name is lost.
m | Apicomplexan | apicomplexa; apicomplexans; sporozoa; sporozoan; apicomplexan parasite | The formal family of coccidia and malaria is a favorite of parasitology teachers.
o | Troglodytella | troglodytella abrassarti | A chimpanzee gut ciliate that only primate vets are likely to meet.
q | Histomonas | histomonas meleagridis; blackhead; histomoniasis; blackhead disease; histomonosis; infectious enterohepatitis | The cause of blackhead in turkeys. It hides inside the eggs of the cecal worm, and earthworms can carry that worm to the next bird.
x | Anaplasma | ehrlichia; mycoplasma; rickettsia; mycoplasma haemofelis; bartonella; lyme disease; borrelia; anaplasmosis; ehrlichiosis | That is a bacterium.
x | Ringworm | pneumocystis; candida; malassezia; cryptococcus; aspergillus; blastomyces; histoplasma; saprolegnia | That is a fungus or fungus-like organism.
x | Roundworm | tapeworm; hookworm; heartworm; whipworm; fluke; toxocara; worm; mite; tick; flea; dirofilaria | That is a many-celled parasite. Protozoa are single cells.
x | Whirling disease | myxobolus; myxobolus cerebralis; hoferellus; myxozoan; myxozoa; henneguya; ceratomyxa; myxosporean; tetracapsuloides | That is a myxozoan, now known to be a tiny animal related to jellyfish.
x | Paramecium | euglena; stentor | That lives freely in pond water and does not infect animals.
`),
  prompt("patient-tube-device", "A tube, catheter or device placed in or on a patient", "Any species. Things that stay in place for care, monitoring or treatment, whether briefly or for life.", `
h | IV catheter | intravenous catheter; IV; peripheral catheter; cephalic catheter; peripheral IV catheter; IVC; over the needle catheter; saphenous catheter; angiocath; IV line; cannula; intravenous cannula; IV cannula; intravenous line; catheter; intravenous access; venous catheter; indwelling catheter; IV access; mila; mila catheter | Placed many times a day in any busy hospital.
h | Endotracheal tube | ET tube; ETT; breathing tube; endotracheal; trach tube for anesthesia; cuffed endotracheal tube; murphy tube; murphy endotracheal tube; intubation tube; cuffed ET tube; wire reinforced endotracheal tube; reinforced tube; stylet; ETT stylet | The first thing in the airway for almost every general anesthetic.
h | Urinary catheter | u cath; ucath; indwelling urinary catheter; UCath; urethral catheter; bladder catheter; closed urinary collection system; urinary collection system; urine catheter | Blocked cats made it a daily tool.
h | Feeding tube | enteral feeding tube; feeding tubes; enteral tube | The general answer that covers several more specific tubes.
p | Pacemaker | cardiac pacemaker; artificial pacemaker; transvenous pacemaker; temporary pacemaker; epicardial pacemaker; pacing wire; pacing lead; lead wire; defibrillator | A memorable answer, because dogs really do receive human-style pacemakers.
m | Foley catheter | foley; balloon catheter; silicone foley | The balloon-tipped tube that everyone knows by name.
m | Chest tube | thoracostomy tube; thoracic drain; chest drain; thoracic tube; mila chest tube; thoracic catheter; pleural drain; thoracostomy; small bore chest tube | Drains air or pus, and is a core emergency skill.
m | Nasogastric tube | NG tube; NGT; nasogastric; nasogastric feeding tube; NG | Horse colic and sick small pets both call for one.
m | Esophagostomy tube | E tube; esophageal feeding tube; esophagostomy feeding tube; O tube; esophageal tube; oesophagostomy tube; etube; esophagostomy | A favorite for cats with fatty liver, because owners can use it at home.
m | Gastrostomy tube | G tube; stomach feeding tube; gastrostomy; low profile gastrostomy tube; button gastrostomy tube; pezzer tube; mushroom tip catheter; button gastrostomy; low profile gastrostomy; gastrostomy button | Used for long-term feeding, but less often than an esophageal tube.
m | Tracheostomy tube | trach tube; trach; tracheotomy tube; tracheostomy; temporary tracheostomy tube; trache tube; shiley tube | Dramatic and lifesaving, though rarely placed.
m | Central line | central venous catheter; CVC; jugular catheter; triple lumen catheter; multilumen catheter; long line; central catheter; jugular line; double lumen catheter; long term catheter; long stay catheter; seldinger catheter; triple lumen; double lumen | Critical care staff rely on it for sampling and strong solutions.
m | Arterial catheter | arterial line; art line; a line; A-line; dorsal pedal arterial catheter; art-line; intraarterial catheter | Gives beat-by-beat blood pressure in sick anesthesia patients.
m | Nasoesophageal tube | NE tube; nasoesophageal feeding tube; nasoesophageal; NO tube; naso-oesophageal tube | Placed without anesthesia, but easily confused with the longer version.
m | Stomach tube | orogastric tube; gastric lavage tube; OG tube; gastric tube; lavage tube; drench tube | Passed for bloat and lavage and then removed.
m | Microchip | chip; RFID chip; identification chip; ID chip; transponder; pet microchip | So routine that people forget it counts as an implanted device.
m | Nasal cannula | nasal oxygen catheter; nasal oxygen cannula; oxygen cannula; nasal prongs; nasal oxygen tube; nasal catheter; high flow nasal cannula; nasal oxygen prongs; nasal oxygen; HFNC; nasal oxygen line; oxygen catheter; nasopharyngeal catheter | Delivers oxygen through soft prongs or a line in the nose.
m | PEG tube | percutaneous endoscopic gastrostomy tube; PEG | Named for its endoscopic placement, familiar from human medicine too.
m | Penrose drain | penrose; passive drain | The soft rubber strip in cat abscesses.
m | Surgical drain | jackson pratt drain; JP drain; active drain; drain; closed suction drain; wound drain; jackson pratt; blake drain; active suction drain; abdominal drain; drains; peritoneal drain; suction drain; hemovac | Bulb and grenade drains follow many large mass removals.
m | Red rubber catheter | red rubber; red rubber tube; red rubber feeding tube | A cheap multipurpose tube found in every drawer.
m | Tomcat catheter | tom cat catheter; open-end tomcat catheter; slippery sam; polypropylene catheter; tomcat; slippery sam catheter; MILA tomcat catheter | Its name says exactly which patient it was made for.
m | Intraosseous catheter | IO catheter; intraosseous needle; intraosseous; IO; IO line | The answer when a tiny or collapsed patient has no usable vein.
m | Butterfly catheter | butterfly needle; winged infusion set; butterfly; winged catheter; scalp vein set; vacutainer butterfly | Technicians use it for quick blood draws and short infusions.
m | E-collar | elizabethan collar; cone; cone of shame; ecollar; buster collar; recovery collar; inflatable collar; donut collar; donut | The cone is on so many pets that it hardly seems like a device.
m | Stent | stents | General term for a scaffold that holds a passage open.
m | Bandage | robert jones bandage; wrap; modified robert jones; bandages; dressing; tie-over bandage; wet-to-dry bandage; robert jones; belly band; tail bandage; donut bandage; diaper | Everyday wound care, but often thought of as a dressing and not a device.
m | Splint or cast | cast; splint; casts; splints; spica splint; fiberglass cast; sling; ehmer sling; velpeau sling; velpeau | Limb support is common, yet people focus on tubes here.
m | Pulse oximeter | pulse ox; SpO2 probe; pulse oximeter probe; pulse ox probe; pulseox | Clips to the tongue in nearly every anesthetic.
m | ECG leads | ECG; EKG; ECG electrodes; electrodes; EKG leads; ECG clips; EKG clips; telemetry; ECG pads; ECG patches; electrocardiogram leads; telemetry unit; defibrillator pads; defibrillation pads | Clips and pads are attached during anesthesia and in intensive care.
m | Blood pressure cuff | BP cuff; doppler probe; doppler; doppler crystal; blood pressure monitor; oscillometric cuff; cuff | Wrapped on a limb or tail for routine monitoring.
m | Orthopedic implant | bone plate; orthopedic plate; TPLO plate; bone plates; plate; plate and screws; bone screw; intramedullary pin; IM pin; pin; screws; screw; implant; external fixator; bone pin; external fixation; ex fix; ESF; interlocking nail; metal plate; pins; bone screws; k wire; surgical implant; implants; cerclage wire; external skeletal fixator; TTA cage; TTA plate; suture anchor; tightrope | Plates and pins stay for life but are filed under surgery.
z | Tracheal stent | intraluminal tracheal stent; tracheal rings; extraluminal rings; extraluminal tracheal rings; prosthetic tracheal rings | Known for small dogs whose windpipe has collapsed.
z | Subcutaneous ureteral bypass | SUB; SUB device; ureteral bypass | Transformed care of cats with blocked ureters.
z | Ureteral stent | double pigtail stent; ureter stent; double J stent; JJ stent | Coils in the kidney and bladder to keep urine moving.
z | Urethral stent | | Used mainly to relieve blockage from cancer.
z | PICC line | peripherally inserted central catheter; PICC | More familiar in human hospitals, but used in dogs too.
z | Epidural catheter | epidural; epidural needle; spinal catheter; spinal needle | Allows repeated pain relief in the back half of the body.
z | Wound soaker catheter | soaker catheter; wound infusion catheter; diffusion catheter; pain catheter; nerve block catheter; local anesthetic catheter; perineural catheter; wound catheter | Leaks local anesthetic through tiny holes along its length.
z | Laryngeal mask airway | LMA; laryngeal mask; V-gel; vgel; supraglottic airway device; supraglottic airway; SGAD; v gel; igel | Popular in rabbits and cats, where intubation is tricky.
z | Jejunostomy tube | J tube; jejunal feeding tube; jejunostomy; intestinal feeding tube; enterostomy tube; duodenostomy tube; GJ tube; gastrojejunostomy tube | Placed when the stomach must be bypassed.
z | Nasojejunal tube | NJ tube; nasojejunal; nasoduodenal tube; ND tube | Threads past the stomach, which takes patience to place.
z | Vascular access port | VAP; port; port-a-cath; subcutaneous port; portacath; chemo port; vascular port | Hidden under the skin for repeated treatments or blood donation.
z | Cystostomy tube | suprapubic catheter; suprapubic tube; tube cystostomy; bladder tube | Drains the bladder through the body wall when the urethra cannot be used.
z | Nephrostomy tube | locking loop pigtail catheter; nephrostomy catheter | Drains a kidney directly for a short time.
z | Peritoneal dialysis catheter | PD catheter; abdominal catheter; peritoneal catheter | A last-resort kidney support tool in some hospitals.
z | Dialysis catheter | hemodialysis catheter; dialysis line; mahurkar; mahurkar catheter | Large double-channel line found only at specialty centers.
z | Pigtail catheter | pigtail | The curled tip helps it stay in a body cavity.
z | Continuous glucose monitor | CGM; freestyle libre; libre; glucose sensor; flash glucose monitor; dexcom; libre sensor; interstitial glucose monitor; FreeStyle Libre sensor | Human diabetes sensors are now common on dogs and cats.
z | Holter monitor | holter; event monitor; heart monitor; ambulatory ECG; loop recorder; implantable loop recorder; reveal device; event recorder; ambulatory ECG monitor | A vest-mounted recorder used to catch hidden heart rhythm problems.
z | Esophageal stethoscope | | A simple anesthesia tool that newer monitors have pushed aside.
z | Temperature probe | esophageal temperature probe; thermometer; rectal temperature probe; rectal thermometer; temp probe; rectal probe; thermistor probe | Used so often that nobody thinks to name it.
z | Capnograph adapter | capnograph; ETCO2 adapter; capnometer; end tidal CO2 adapter; ETCO2; CO2 sensor | Sits at the end of the breathing tube to read carbon dioxide.
z | Wound vac | negative pressure wound therapy; NPWT; vacuum assisted closure; VAC; wound vacuum; vacuum bandage | Pulls fluid from large wounds under a sealed foam dressing.
z | Subpalpebral lavage system | SPL; subpalpebral lavage; subpalpebral catheter; eye lavage; ocular lavage system; SPL catheter; SPLS; lavage system; nasolacrimal catheter; nasolacrimal cannula | Equine staff use it to medicate a painful eye safely.
z | Bandage contact lens | contact lens; soft contact lens; corneal shield; collagen shield; therapeutic contact lens | Protects a healing cornea and falls out easily.
z | Artificial lens | intraocular lens; lens implant; IOL | Replaces the natural lens after cataract surgery.
z | Eye prosthesis | intraocular prosthesis; orbital prosthesis; ocular prosthesis; eye implant; prosthetic eye; glass eye; intrascleral prosthesis; orbital implant | Keeps a natural look after the inside of the eye is removed.
z | Hip replacement | total hip replacement; THR; hip implant; artificial hip; prosthetic hip; joint replacement; hip prosthesis; joint prosthesis; total elbow replacement; total knee replacement; elbow replacement | A major implant that people classify as an operation.
z | Rumen cannula | rumen fistula; rumen port; cow window; fistula cannula; ruminal cannula; cannulated cow; rumenotomy cannula | The window into a cow, unforgettable from open house days.
z | Rumen trocar | trocar; red devil trocar; corkscrew trocar; rumen bloat trocar; trocar and cannula | Vents gas in an emergency bloat.
z | Rumen magnet | cow magnet; magnet; reticulum magnet; reticular magnet | Swallowed to trap wire and stay in the cow for life.
z | CIDR | intravaginal progesterone device; PRID; controlled internal drug release; progesterone insert; intravaginal sponge; intravaginal device; intravaginal insert; progesterone sponge; vaginal sponge; intravaginal progesterone | A T-shaped hormone insert for timing heat in livestock.
z | Rumen bolus | intraruminal bolus; slow release bolus; reticulorumen bolus; smart bolus; rumen temperature bolus; bolus | Heavy capsule that sits in the rumen and releases minerals or drugs.
z | Teat cannula | teat tube; teat dilator; teat insert; teat plug; teat stent; milk tube | Drains or treats a single quarter of the udder.
z | Deslorelin implant | suprelorin; hormone implant; ovuplant; hormonal implant; growth implant; ear implant; contraceptive implant; drug implant; subcutaneous implant; antibiotic beads; deslorelin | A slow-release implant used for fertility control.
z | Fentanyl patch | transdermal patch; medication patch; lidocaine patch; duragesic; drug patch | Sticks to shaved skin for lasting pain relief.
z | Ear tag | ear tags; RFID tag; EID tag; electronic ear tag; insecticide ear tag; id tag; nose ring; bull ring | Livestock wear them all their lives, but they feel like labels.
z | Tracking collar | GPS collar; radio collar; GPS tracker; activity monitor | Worn by wildlife and working dogs, so clinic staff rarely think of it.
z | Leg band | bird band | Identifies birds, and vets sometimes have to remove tight ones.
z | Muzzle | basket muzzle; halter; head halter; lead rope | Protects staff more than the patient, so it is easy to leave out.
z | Mouth gag | speculum; mouth speculum; bite block; mcpherson speculum; bite stick; oral speculum | Holds the mouth open for equine dentistry.
z | Tourniquet | esmarch bandage; esmarch; torniquet | On and off within minutes, so it seems too brief to count.
z | Infusion pump | syringe pump; fluid pump; insulin pump; CRI pump; elastomeric pump; IV pump | Runs the drip, though the pump itself usually sits beside the patient.
z | IV line set | IV set; IV fluid line; fluid line; extension set; drip set; T port; T-connector; T-port; injection cap; IV drip; fluid set | The plastic between bag and catheter gets overlooked.
z | Rectal tube | rectal catheter; fecal catheter; fecal collection tube; enema tube; fecal management system; rectal foley; flexiseal | Manages severe diarrhea or trapped gas in intensive care.
z | Ventriculoperitoneal shunt | VP shunt; shunt; brain shunt; CSF shunt | Carries fluid from the brain to the abdomen in hydrocephalus.
z | Oxygen mask | face mask; anesthesia mask; facemask; mask | Held on the face in emergencies, but quickly replaced by better options.
z | Foal feeding tube | indwelling foal tube; neonatal feeding tube; milk feeding tube | Lets weak foals receive milk without repeated tubing.
z | Ameroid constrictor | ameroid ring; ameroid; cellophane band; cellophane banding; shunt constrictor | Swells slowly to close an abnormal liver vessel.
o | Pressure transducer | arterial pressure transducer | Turns arterial pressure into a wave on the monitor.
o | Double-lumen endobronchial tube | bronchial blocker; arndt blocker; robertshaw tube; endobronchial tube; endobronchial blocker; bronchial tube; double-lumen endotracheal tube; one-lung ventilation tube; carlens tube | Ventilates one lung for advanced chest surgery.
o | Nasotracheal tube | nasopharyngeal tube; nasopharyngeal airway; nasal tube; nasal trumpet; nasal airway | Handy for foals and for oral surgery in horses.
o | Cole tube | cole endotracheal tube; uncuffed endotracheal tube; uncuffed ET tube | A cuffless shouldered tube best remembered by exotics anesthetists.
o | Swan-Ganz catheter | pulmonary artery catheter; swan ganz; PA catheter; right heart catheter; cardiac catheter; angiographic catheter; pulmonary arterial catheter; thermodilution catheter | Floats through the heart to measure pressures, mainly in research and referral.
o | Balloon dilation catheter | balloon valvuloplasty catheter; angioplasty balloon; valvuloplasty balloon; balloon dilator | Stretches narrowed valves or strictures.
o | Balloon dilation feeding tube | BE tube; esophageal balloon tube | Lets owners stretch an esophageal stricture at home.
o | Esophageal stent | | Rarely used because it tends to migrate.
o | Embolization coil | thrombogenic coil; coil; coils; gianturco coil; coil embolization; transvenous coil | A tiny metal thread that makes a vessel clot off.
o | Vascular plug | amplatzer vascular plug; vascular occluder | Closes abnormal vessels through a catheter.
o | Urethral sphincter occluder | hydraulic occluder; artificial urethral sphincter; hydraulic urethral occluder; AUS; urethral occluder; artificial sphincter | An inflatable cuff for incontinence that drugs cannot control.
o | Tympanostomy tube | ear tube; myringotomy tube; grommet; ventilation tube; grommets; ear tubes; tympanostomy tubes; tympanostomy | Drains the middle ear, mostly in Cavaliers with glue ear.
o | Capsule endoscope | ALICAM; capsule endoscopy; pill camera; capsule endoscopy camera; smart pill; pillcam | A swallowable camera that photographs the gut on its way through.
o | Intracranial pressure monitor | ICP monitor | Found almost only in advanced neurology units.
o | Ventricular drain | intraventricular catheter; external ventricular drain; cerebral drain; ommaya; ommaya reservoir | Relieves pressure inside the brain for a short time.
o | EEG electrodes | EEG; EMG needle; EMG electrodes; EEG leads | Record brain waves when seizures are suspected but not obvious.
o | Nasopharyngeal stent | choanal stent; NPS stent | Holds open a scarred passage behind the nose.
o | Biliary stent | choledochal stent; bile duct stent; cholecystostomy tube; gallbladder drain; T-tube; biliary drain | Restores bile flow past a blocked duct.
o | Pancreatic stent | | Rarely placed, usually during duct surgery.
o | Mitral valve clamp | mitral clamp; transcatheter edge-to-edge repair; TEER; V-clamp | Pinches a leaking valve through a tiny chest opening.
o | Artificial heart valve | heart valve prosthesis; prosthetic valve; annuloplasty ring; prosthetic heart valve; heart valve | Technically possible in dogs, but done at very few centers.
o | Pulmonary valve stent | | Treats a tight outflow tract when a balloon is not enough.
o | Glaucoma shunt | gonioimplant; ahmed valve; glaucoma valve; aqueous shunt; glaucoma drainage device | Drains fluid to lower eye pressure.
o | Cyclosporine implant | episcleral implant; suprachoroidal implant; sustained release eye implant | Quiets recurrent uveitis in horses for years.
o | Glass marble in a mare | uterine marble; intrauterine device; IUD; marble; intrauterine marble; glass ball; uPOD; iUPOD | An old trick for suppressing heat that has fallen out of favor.
o | Uterine catheter | uterine lavage catheter; insemination pipette; bivona catheter; embryo flush catheter; AI pipette; uterine flush catheter; embryo transfer catheter; insemination catheter; artificial insemination catheter | Delivers semen, embryos or flush fluid and is then removed.
o | Guttural pouch catheter | chambers catheter; guttural pouch lavage catheter; indwelling guttural pouch catheter | Used to rinse strangles pus from a space only equids and a few others have.
o | Sinus catheter | sinus lavage catheter; sinus trephine catheter | Flushes a horse's infected sinus through a small bone hole.
o | Transtracheal catheter | transtracheal oxygen catheter; tracheal catheter; intratracheal catheter; transtracheal wash catheter; tracheal oxygen catheter | Gives oxygen or collects a sample below an upper airway problem.
o | Cecostomy tube | cecostomy catheter | Very rarely used to decompress or treat the hindgut.
o | Cecal trocar | | Relieves severe gas in a colicky horse.
o | Colostomy bag | colostomy tube; ostomy bag; colostomy appliance | Common in people, almost unheard of in pets.
o | Vaginal prolapse retainer | vaginal retainer; paddle; bearing retainer; prolapse harness; vaginal spoon; vaginal paddle; prolapse spoon; pessary | A plastic paddle that shepherds use in ewes.
o | Hobbles | hobble; cow hobbles | Stop a weak cow's legs from splaying.
o | Lifting harness | hip clamp; hip clamps; hip lifters; cow lift; hip lifter; support harness; help em up harness; harness; leash | Helps down cows and weak dogs to stand.
o | Prosthetic limb | prosthesis; prosthetic leg; artificial limb; exoprosthesis; ITAP | A growing field, but most amputees do well on three legs.
o | Orthopedic brace | orthotic; orthosis; stifle brace; brace; knee brace; carpal brace; hock brace | Used when surgery is not possible or wanted.
o | Wheelchair | cart; dog wheelchair; mobility cart; wheel cart | A beloved sight online, but it is worn and not implanted.
o | Dental crown | tooth crown | Protects a working dog's repaired canine tooth.
o | Orthodontic appliance | orthodontic brace; braces; dental braces; bite plate | Moves teeth that dig into the palate.
o | Dental implant | dental splint | Possible but controversial in animals.
o | Palatal obturator | obturator; feeding obturator; palate obturator | Plugs a hole in the roof of the mouth.
o | Testicular implant | neuticles; prosthetic testicle; prosthetic testicles; testicular prosthesis; neuticle; fake testicles | Cosmetic only, and known mainly as a curiosity.
o | Therapeutic horseshoe | horseshoe; shoe; egg bar shoe; glue on shoe; heart bar shoe; hospital plate; treatment plate | Farriers think of it immediately, vets less so.
o | Hoof block | cow block; wooden block; claw block | Glued under a cow's healthy claw to rest the sore one.
o | Hoof boot | hoof cast; boots; boot; dog boots | Holds a poultice or protects a damaged foot.
o | Rumen fistula ring | rumenostomy ring; rumenostomy | Keeps a surgical rumen opening patent in chronic bloat.
o | Pleuroport | pleural access port; pleural port; subcutaneous pleural port; pleuralport; thoracic omentalization port | A buried port for draining the chest again and again.
o | Inhaler spacer | aerokat; aerosol spacer; spacer; inhaler mask; nebulizer mask; aerodawg; inhaler; equihaler; nebulizer; flexineb | Lets asthmatic cats breathe in their medicine.
o | Goggles | doggles; glasses | Worn for laser treatment or eye protection.
o | Warming device | bair hugger; forced air warmer; warming blanket; heating blanket; hot dog warmer | Blows warm air around patients under anesthesia.
o | Cautery grounding pad | grounding pad; ground plate; patient return electrode | Completes the circuit so that cautery does not burn the patient.
o | Surgical staples | staples; skin staples; vascular clip; hemoclip; hemoclips; vascular clips; staple; suture; sutures; stitches; surgical suture | Close skin and vessels, but are usually counted as supplies.
o | Pericardial catheter | pericardial drain; pericardial tube | Left in place after draining fluid around the heart, mostly in specialty hospitals.
o | Esophageal balloon | blakemore; sengstaken-blakemore tube; blakemore tube; esophageal feeding balloon | A human tube for bleeding veins that vets rarely need.
o | Gastric balloon | gastric band; intragastric balloon; lap band | Weight-loss hardware from people that has been tried in dogs only for study.
m | Recovery suit | body suit; t-shirt; surgical suit; bodysuit; onesie; surgical recovery suit; medical pet shirt | A cloth cover that many owners now ask for in place of the cone.
o | Oxygen hood | oxygen cage; oxygen collar; oxygen tent; crowe collar | It surrounds the patient instead of touching it, so people forget it.
o | Umbilical catheter | umbilical vein catheter; umbilical venous catheter; umbilical artery catheter; umbilical clamp | Used in newborn foals and pups for a few hours of life at most.
o | Subcutaneous insulin port | insuflon; indwelling subcutaneous catheter | A small teflon port that spares a cat repeated needle sticks.
o | Identification band | ID band; ID collar; neck band; patient collar; cage collar; paper collar; collar | Every hospital patient wears one, which is why nobody thinks to say it.
o | Gold bead implant | gold beads; acupuncture beads; acupuncture needle; acupuncture needles | Tiny beads at acupuncture points have true believers and thin evidence.
o | Twitch | nose twitch; humane twitch; lip chain; stocks; nose tongs | It holds a horse still for a minute, so it barely feels like a device.
o | Seton | seton suture; seton drain | An old-fashioned thread left through a wound or a horse's sinus to keep it draining.
q | Amplatz canine duct occluder | ACDO; duct occluder; amplatz; amplatzer; PDA occluder; amplatz occluder; canine duct occluder; canine ductal occluder; ductal occluder; PDA plug | A small nitinol mesh plug shaped to fit a dog's patent ductus arteriosus. It is threaded in through an artery and seals the vessel without open-chest surgery.
x | Stethoscope | otoscope; ophthalmoscope; endoscope; ultrasound; ultrasound probe; bronchoscope; laryngoscope; xray; ventilator; anesthesia machine | That is equipment used on a patient, not something placed and left on it.
x | Scalpel | forceps; scissors; needle holder; syringe; hemostat | That is an instrument or supply, not a tube, catheter or device left in place.
`),
  prompt("extinct-animal", "An extinct animal", "Anything that has died out, from trilobites to modern subspecies. Species that survive only in zoos do not count.", `
h | Dodo | dodo bird; raphus cucullatus | The Mauritius bird everyone names first; "dead as a dodo" keeps it famous.
h | Tyrannosaurus rex | t rex; trex; tyrannosaurus; tyrannosaur; tyrannosaurs | The best-known predator that ever lived, thanks to museums and movies.
h | Mammoth | woolly mammoth; wooly mammoth; mammoths; columbian mammoth; mammuthus; pygmy mammoth; steppe mammoth; mammuthus primigenius; imperial mammoth | An ice age icon, so well known that people talk about bringing it back.
h | Dinosaur | dinosaurs; dino; non-avian dinosaurs; theropod; sauropods | The general answer comes quickly, though birds are living dinosaurs.
p | Thylacine | tasmanian tiger; tasmanian wolf; thylacinus; marsupial wolf; thylacinus cynocephalus | The clever pick: a striped marsupial predator whose last known captive died in 1936.
m | Saber-toothed cat | sabertooth tiger; sabertooth; smilodon; saber tooth tiger; saber-toothed tiger; sabertooth cat; sabre-toothed tiger; saber tooth; homotherium; scimitar cat; sabre-toothed cat; saber tooth cat; sabre tooth tiger; sabre tooth; sabre tooth cat; machairodus; megantereon; xenosmilus; dinofelis; false sabertooth cat | Smilodon and its long canines are familiar from museums and cartoons.
m | Pterodactyl | pterodactylus; pterosaur; pterosaurs; flying reptile; pterodactyls | A childhood favorite, although it was a flying reptile and not a dinosaur.
m | Passenger pigeon | ectopistes migratorius; martha | Once counted in billions, and gone when Martha died in the Cincinnati Zoo in 1914.
m | Steller's sea cow | sea cow; hydrodamalis gigas; hydrodamalis; giant sea cow | Vets who like marine mammals recall this giant dugong relative, hunted out by 1768.
m | Dire wolf | aenocyon dirus; dire wolves; canis dirus; aenocyon | Television and gene-editing headlines made this ice age canid widely known.
m | Megalodon | megalodon shark; otodus megalodon; carcharocles megalodon; giant shark | The giant shark of films is known mostly from its huge teeth.
m | Giant ground sloth | ground sloth; megatherium; giant sloth; megalonyx; eremotherium; paramylodon; mylodon; shasta ground sloth; harlans ground sloth; nothrotheriops; thalassocnus; glossotherium; jeffersons ground sloth; marine sloth; scelidotherium; ground sloths; sea sloth | Museum halls made Megatherium familiar, but it takes a moment to recall.
m | Mastodon | american mastodon; mammut; mastodons; mammut americanum | Often confused with the mammoth, so it tends to come second.
m | Great auk | pinguinus impennis; giant auk | The original penguin of the North Atlantic, last seen alive in the 1840s and 1850s.
m | Moa | giant moa; dinornis; moas; upland moa; bush moa; crested moa; heavy-footed moa; eastern moa; broad-billed moa; south island giant moa; north island giant moa; mantells moa | New Zealand's giant wingless birds are standard fare for bird lovers.
m | Carolina parakeet | conuropsis carolinensis; carolina parrot; louisiana parakeet | The eastern United States had its own parrot until the early 1900s.
m | Elephant bird | aepyornis; vorombe; vorombe titan; mullerornis; giant elephant bird; aepyornis maximus | Madagascar's giant laid the largest known eggs of any bird.
m | Aurochs | auroch; bos primigenius; wild ox | The wild ancestor of domestic cattle, so livestock people know it well.
m | Woolly rhinoceros | woolly rhino; wooly rhino; coelodonta; coelodonta antiquitatis | Shares the mammoth's frozen steppe but gets less attention.
m | Trilobite | trilobites; isotelus; phacops; olenellus; elrathia; paradoxides; walliserops | Among the first fossils many people collect, yet easy to forget is an animal.
m | Ammonite | ammonites; ammonoid; ammonoids; parapuzosia; baculites; nipponites | A coiled fossil relative of squid, common in gift shops.
m | Triceratops | | Three horns make it one of the first dinosaurs children learn.
m | Velociraptor | | Movies made it famous, though the real animal was turkey-sized.
m | Stegosaurus | | Back plates and a spiked tail make it instantly recognizable.
m | Brontosaurus | | A beloved name that scientists dropped for a century and then revived.
m | Brachiosaurus | | The high-browsing giant many remember from the first Jurassic Park.
m | Allosaurus | | The top Jurassic predator, but always second to T. rex.
m | Ankylosaurus | | Armor plates and a tail club stick in the memory.
m | Apatosaurus | | Its long tangle with the name Brontosaurus keeps it well known.
m | Diplodocus | | A whip-tailed giant whose skeleton casts toured the world's museums.
m | Iguanodon | | One of the first dinosaurs ever named, recognized by its thumb spikes.
m | Pachycephalosaurus | | Remembered as the dome-headed dinosaur, if you can spell it.
m | Parasaurolophus | | The long hollow crest makes it a favorite among duckbills.
m | Spinosaurus | | A sail-backed fish eater that is now one of the best-known predators.
z | Irish elk | giant elk; megaloceros; irish giant deer; giant deer; megaloceros giganteus | Famous for antlers over three meters wide, though neither solely Irish nor an elk.
z | Cave bear | ursus spelaeus | Its bones fill European caves, but it trails the mammoth in memory.
z | Cave lion | american lion; ice age lion; eurasian cave lion; panthera spelaea; panthera atrox; steppe lion; american cave lion; european cave lion | Ice age big cats of Eurasia and America, overshadowed by Smilodon.
z | Cave hyena | | Lived alongside cave bears in Europe and is rarely mentioned.
z | Short-faced bear | arctodus; giant short-faced bear; arctodus simus; arctotherium | A towering American ice age bear that fossil fans enjoy naming.
z | Archaeopteryx | archeopteryx | The classic feathered link between dinosaurs and birds from biology class.
z | Plesiosaur or pliosaur | plesiosaur; pliosaur; marine reptile; plesiosaurus; elasmosaurus; plesiosaurs; kronosaurus; liopleurodon; pliosaurus; pliosaurs; elasmosaur; cryptoclidus; styxosaurus; albertonectes; predator x | Long-necked marine reptiles come to mind through Loch Ness stories.
z | Ichthyosaur | ichthyosaurus; ichthyosaurs; shonisaurus; ophthalmosaurus; temnodontosaurus; shastasaurus; cymbospondylus; ichthyotitan; stenopterygius | Dolphin-shaped marine reptiles, made famous by Mary Anning's finds.
z | Mosasaur | mosasaurus; tylosaurus; mosasaurs; platecarpus; plotosaurus; prognathodon; globidens | A giant marine lizard that a film franchise brought back to attention.
z | Pteranodon | | The crested, toothless pterosaur that many people draw when they say pterodactyl.
z | Quetzalcoatlus | hatzegopteryx; arambourgiania | One of the largest flying animals ever, with a name that is hard to spell.
z | Dimetrodon | edaphosaurus; sphenacodon | The sail-backed toy box "dinosaur" was actually closer to mammals.
z | Titanoboa | gigantophis; vasuki; vasuki indicus; wonambi; madtsoia | A record-sized snake from Colombia, known mainly to reptile fans.
z | Caribbean monk seal | west indian seal; west indian monk seal; neomonachus tropicalis | The last confirmed sighting was in 1952, and few people know the Caribbean had a seal.
z | Golden toad | incilius periglenes; monteverde golden toad; monteverde toad | A bright orange Costa Rican toad last seen in 1989, known to amphibian people.
z | Gastric-brooding frog | platypus frog; rheobatrachus; southern gastric-brooding frog; northern gastric-brooding frog; stomach brooding frog | It raised its young in its stomach, which makes it hard to forget once heard.
z | Baiji | yangtze river dolphin; chinese river dolphin; lipotes vexillifer; lipotes; yangtze dolphin | China's river dolphin has not been reliably seen since the early 2000s.
z | Pinta Island or Floreana tortoise | pinta island tortoise; lonesome george; pinta tortoise; pinta giant tortoise; abingdon island tortoise; chelonoidis abingdonii; floreana giant tortoise; floreana tortoise; floreana island tortoise | Lonesome George, the last Pinta Island tortoise, died in 2012.
z | Bali tiger | | One of the island tigers, lost during the twentieth century.
z | Javan tiger | java tiger | Vanished later than the Bali tiger, and the two are often mixed up.
z | Caspian tiger | hyrcanian tiger; persian tiger; turan tiger | Few people picture tigers living as far west as Turkey.
z | Barbary lion | cape lion; atlas lion; nubian lion | The North African lion of old zoos and heraldry, lost from the wild.
z | Tarpan | wild european horse; eurasian wild horse; equus ferus ferus | Horse people know this wild European horse better than others do.
z | Western black rhinoceros | western black rhino; west african black rhinoceros; west african black rhino | Declared extinct in 2011 while other black rhinos survive.
z | Pyrenean ibex | bucardo; portuguese ibex | Briefly brought back by cloning in 2003, but the kid died within minutes.
z | Falkland Islands wolf | warrah; falkland island wolf; falklands wolf; falkland islands fox; antarctic wolf; dusicyon australis; dusicyon; dusicyon avus; falkland fox; falkland island fox | The only native land mammal of the Falklands, and the first canid lost in modern times.
z | Sea mink | neogale macrodon | Fur hunters wiped out this large New England mink before scientists described it.
z | Japanese or Hokkaido wolf | japanese wolf; hokkaido wolf; honshu wolf; ezo wolf | Lost around 1900, partly through rabies and persecution.
z | Extinct gray wolf subspecies | newfoundland wolf; texas gray wolf; texas red wolf; kenai peninsula wolf; florida black wolf; sicilian wolf; southern rocky mountain wolf; banks island wolf; cascade mountains wolf; mogollon mountain wolf; florida wolf; beothuk wolf; kenai wolf; gregorys wolf | Several regional wolves are gone, but most people think only of wolves in general.
z | Heath hen | tympanuchus cupido cupido | A prairie chicken of the American east coast that ended on Martha's Vineyard.
z | Extinct rail or crake | laysan rail; extinct rail; wake rail; wake island rail; tahiti rail; hawaiian rail; laysan crake; bar-winged rail; dieffenbachs rail; chatham rail; hawkins rail; red rail; rodrigues rail; ascension crake; kosrae crake; tahiti crake; saint helena crake; saint helena rail; reunion rail; ascension island crake; st helena rail; chatham islands rail; red hen; antillean cave rail; sharpes rail; tongatapu rail; eua rail; vavau rail; norfolk island rail; new zealand giant crake; new caledonian rail | Many flightless island rails died out after rats and cats arrived.
z | Ivory-billed or imperial woodpecker | ivory-billed woodpecker; imperial woodpecker; ivory bill; lord god bird; ivorybill; campephilus principalis; cuban ivory-billed woodpecker; campephilus imperialis | Birders still argue over whether the ivorybill is truly gone.
z | Bachman's or Semper's warbler | bachman's warbler; sempers warbler; vermivora bachmanii | Small songbirds that only keen birders can name.
z | Extinct duck or goose | labrador duck; camptorhynchus labradorius; pink-headed duck; finschs duck; amsterdam wigeon; auckland island merganser; auckland merganser; mariana mallard; mauritius sheldgoose; reunion pochard; mascarene teal; crested shelduck; st paul island duck; reunion sheldgoose; reunion shelduck; mauritius shelduck; saint paul island duck | The Labrador duck is the usual example, and waterfowl fans may know others.
z | Haast's eagle | harpagornis; hieraaetus moorei; giant eagle | A giant New Zealand eagle that hunted moa and died out with them.
z | Huia | heteralocha acutirostris | The male and female had strikingly different beaks, a favorite in bird courses.
z | Terror bird | phorusrhacid; titanis; phorusrhacos; kelenken; phorusrhacidae; terror birds; titanis walleri | Tall, flightless South American predators, popular in documentaries.
z | Glyptodon | glyptodont; doedicurus; glyptodonts; glyptotherium; panochthus; holmesina; pampathere | A car-sized armadillo relative that is easy to picture but hard to name.
z | Diprotodon | giant wombat; diprotodontid; zygomaturus; phascolonus; nototherium; giant wombats | Australia's rhino-sized wombat relative was the largest marsupial ever.
z | Marsupial lion | thylacoleo; thylacoleo carnifex | A wombat relative with bolt-cutter teeth, known to fans of Australian fossils.
z | Giant kangaroo | procoptodon; short-faced kangaroo; giant short-faced kangaroo; sthenurus; protemnodon; simosthenurus; procoptodon goliah; propleopus | People guess it existed, but few can produce the name Procoptodon.
z | Megalania | varanus priscus; giant goanna | A giant goanna that dwarfed today's Komodo dragon.
z | Giant beaver | castoroides; castoroides ohioensis; trogontherium | As big as a black bear, and a surprise to most people.
z | Gigantopithecus | gigantopithecus blacki; giant ape | The largest known ape, often dragged into Bigfoot debates.
z | Neanderthal or other extinct human | neanderthal; extinct human; caveman; hominin; hominid; neandertal; homo neanderthalensis; neanderthals; homo erectus; homo habilis; australopithecus; lucy; homo floresiensis; denisovan; hobbit human; homo naledi; paranthropus; ardipithecus; homo heidelbergensis; australopithecine; denisovans; sahelanthropus; homo luzonensis | People forget that extinct humans count as animals.
z | Prehistoric horse | eohippus; hyracotherium; dawn horse; mesohippus; merychippus; pliohippus; hipparion; miohippus; hippidion; orohippus; epihippus; dinohippus; parahippus; yukon horse; giant horse; mexican horse; haringtonhippus; ancient horse; anchitherium; syrian wild ass; syrian onager | Horse evolution is taught with Eohippus, but few think of it here.
z | Extinct bison | bison antiquus; prehistoric bison; ancient bison; steppe bison; long-horned bison; bison latifrons; giant bison; bison priscus; antique bison; caucasian wisent; carpathian wisent; caucasian bison; western bison; caucasian european bison | Cave paintings show the steppe bison, but the living bison hides it from memory.
z | Bubal hartebeest | red hartebeest of north africa; bubal antelope | A North African antelope known to the ancient Egyptians.
z | Bluebuck | blue antelope; blaubok; blue buck; hippotragus leucophaeus; blaauwbok | The first large African mammal lost in historic times, around 1800.
z | Schomburgk's deer | rucervus schomburgki | A Thai swamp deer with basket-like antlers, gone by the 1930s.
z | Extinct elk or moose relative | eastern elk; merriams elk; merriam elk; toronto subway deer; stag-moose; cervalces; cervalces scotti | Eastern elk once roamed the Appalachians, which surprises many people.
z | Eastern cougar | eastern puma | US officials declared this puma population extinct in 2018.
z | Extinct brown bear | california grizzly bear; california grizzly; mexican grizzly; mexican grizzly bear; atlas bear; ungava brown bear; california golden bear; atlas brown bear; ungava bear | California's flag shows a grizzly that no longer lives there.
z | Extinct bat | christmas island pipistrelle; sturdees pipistrelle; lord howe long-eared bat; christmas island pipistrelle bat; guam flying fox; small mauritian flying fox; dark flying fox; dusky flying fox; large palau flying fox; large samoan flying fox; lesser mascarene flying fox; small samoan flying fox | Island bats disappear quietly, so they rarely come to mind.
z | Bramble Cay melomys | bramble cay mosaic-tailed rat; melomys rubicola | A reef island rodent considered the first mammal lost to climate change.
z | Extinct wallaby | toolache wallaby; eastern hare wallaby; crescent nail-tail wallaby; lake mackay hare-wallaby; crescent nailtail wallaby; central hare wallaby; toolache | Foxes and land clearing cost Australia several small wallabies.
z | Lesser bilby | yallara | Its larger cousin survives, so this one is easily overlooked.
z | Extinct bandicoot | pig-footed bandicoot; desert bandicoot; southern pig-footed bandicoot; northern pig-footed bandicoot | The pig-footed bandicoot walked on hoof-like toes and still few recall it.
z | Desert rat-kangaroo or bettong | desert rat-kangaroo; desert bettong; oolacunta; broad-faced potoroo; nullarbor dwarf bettong | Rediscovered in 1931 and lost again within a few years.
z | Extinct New Zealand wren | bushwren; stephens island wren; bush wren; lyalls wren; stephens island rockwren; long-billed wren; stout-legged wren; tibbles wren | The Stephens Island wren is remembered for the lighthouse keeper's cat story.
z | Kauai oo or other Hawaiian honeyeater | kauai oo; oahu oo; hawaii oo; bishops oo; kauai oo bird; kioea; moho braccatus | A recording of the last male singing to no mate went around the world.
z | Hawaiian honeycreeper | poo-uli; poouli; mamo; hawaii mamo; black mamo; ula-ai-hawane; greater koa finch; lesser koa finch; kona grosbeak; akialoa; kakawahie; kauai akialoa; nukupuu; maui nukupuu; greater amakihi; laysan honeycreeper; maui akepa; oahu akepa; kauai nukupuu; oahu alauahio; lanai hookbill; oahu nukupuu; laysan apapane; oahu akialoa; kona finch | Avian malaria carried by mosquitoes helped destroy many of these birds.
z | Extinct macaw | cuban macaw; cuban red macaw; glaucous macaw; ara tricolor | The red Cuban macaw was gone by the late 1800s.
z | Extinct parrot or parakeet | paradise parrot; extinct parrot; psephotellus pulcherrimus; norfolk kaka; mascarene parrot; broad-billed parrot; rodrigues parrot; newtons parakeet; seychelles parakeet; black-fronted parakeet; society parakeet; martinique amazon; guadeloupe amazon; puerto rican parakeet; lord howe parakeet; norfolk island kaka; macquarie parakeet; guadeloupe parakeet; mascarene grey parakeet; raiatea parakeet; chatham kaka; macquarie island parakeet; sinu parakeet; oceanic eclectus | Island and Australian parrots were lost to hunting, predators and habitat change.
z | Rodrigues solitaire | solitaire; pezophaps; pezophaps solitaria; reunion ibis; reunion solitaire | The dodo's close cousin from the next island, always in its shadow.
z | Extinct owl | laughing owl; whekau; cuban giant owl; ornimegalonyx; mauritius owl; rodrigues scops owl; mauritius scops owl; reunion scops owl; siau scops owl; giant owl; rodrigues owl; reunion owl; pernambuco pygmy owl; puerto rican barn owl; new caledonian boobook | New Zealand's laughing owl is the one birders usually remember.
z | Spectacled cormorant | pallas's cormorant; stellers cormorant | Discovered on Steller's expedition and eaten to extinction within about a century.
z | Extinct shorebird | eskimo curlew; slender-billed curlew; tahiti sandpiper; javan lapwing; canary islands oystercatcher; north island snipe; south island snipe; christmas sandpiper; tahitian sandpiper; moorea sandpiper; canarian oystercatcher; canary islands black oystercatcher; christmas island sandpiper; white-winged sandpiper | The Eskimo curlew once migrated in huge flocks before market hunting.
z | Extinct emu or ostrich | kangaroo island emu; king island emu; tasmanian emu; arabian ostrich; dwarf emu; syrian ostrich; middle eastern ostrich | Dwarf island emus were lost soon after sailors reached them.
z | Extinct island flycatcher or songbird | guam flycatcher; san cristobal flycatcher; chatham bellbird; chatham fernbird; chatham islands bellbird; red sea cliff swallow; mangarevan whistler; rucks blue flycatcher; maupiti monarch; eiao monarch; nuku hiva monarch; ua pou monarch; guam broadbill; lord howe gerygone; tana river cisticola; san cristobal vermilion flycatcher; rodrigues bulbul; white-eyed river martin | Guam's birds were wiped out largely by the introduced brown tree snake.
z | Extinct quail or scrubfowl | new zealand quail; koreke; himalayan quail; raoul island scrubfowl | New Zealand's native quail was gone by about 1875.
z | Piopio or South Island kokako | piopio; north island piopio; south island piopio; new zealand thrush; south island kokako; turnagra | New Zealand songbirds that few people outside the country have heard of.
z | Extinct white-eye | bridled white-eye; robust white-eye; white-chested white-eye; marianne white-eye; norfolk white-eye; lord howe white-eye; marianne island white-eye; guam bridled white-eye | Tiny island songbirds known mostly to specialists.
z | Extinct starling | hoopoe starling; reunion starling; kosrae starling; tasman starling; mysterious starling; rodrigues starling; mauke starling; norfolk starling; lord howe starling; crested starling; kosrae island starling; pohnpei starling; raiatea starling | It is hard to believe any starling is rare when the common one is everywhere.
z | Extinct thrush, finch or fody | grand cayman thrush; bonin thrush; bonin grosbeak; kamao; olomao; bonin islands thrush; cozumel thrasher; kittlitzs thrush; bermuda towhee; slender-billed grackle; st kitts bullfinch; reunion fody | Small brown island birds slip away with little notice.
z | Extinct reed warbler | reed warbler of the Pacific; nightingale reed warbler; pagan reed warbler; mangareva reed warbler; aguiguan reed warbler; garretts reed warbler; moorea reed warbler; aldabra brush warbler; aldabra warbler | Several Pacific islands lost their own warbler species.
z | Extinct grebe | atitlan grebe; colombian grebe; alaotra grebe; giant grebe; giant pied-billed grebe; rusty grebe; delacours little grebe; andean grebe | Introduced fish and nets doomed grebes on lakes such as Atitlán.
z | Guadalupe caracara or other seabird or raptor | guadalupe caracara; guadalupe storm petrel; reunion kestrel; saint helena petrel; jamaican petrel; quelili; bermuda hawk; imbers petrel; olsons petrel; painted vulture; mascarene booby | Ranchers deliberately exterminated this Mexican island raptor.
z | Extinct dove or pigeon | tahitian ground dove or island pigeon; mauritius blue pigeon; bonin wood pigeon; spotted green pigeon; choiseul pigeon; liverpool pigeon; ryukyu wood pigeon; norfolk ground dove; tanna ground dove; mauritius wood pigeon; choiseul crested pigeon; reunion blue pigeon; red-moustached fruit dove; negros fruit dove; thick-billed ground dove; rodrigues pigeon; mauritian wood pigeon; providence blue pigeon; mauritian turtle dove; sulu bleeding-heart; saint helena dove; viti levu giant pigeon; henderson ground dove | The passenger pigeon hogs the attention, leaving the island species forgotten.
z | Extinct cuckoo or coua | snail-eating coua; delalandes coua; saint helena cuckoo; st helena cuckoo | Madagascar's snail-eating coua is a true birder's answer.
z | Saint Helena hoopoe | giant hoopoe; st helena hoopoe; bermuda flicker; saint helena | A giant hoopoe known only from bones.
z | Extinct night heron or bittern | bermuda night heron; reunion night heron; mauritius night heron; ascension night heron; rodrigues night heron; new zealand bittern; new zealand little bittern | Island herons that lost their fear of people did not last long.
z | Extinct swamphen or gallinule | white swamphen; lord howe swamphen; samoan woodhen; makira woodhen; tristan moorhen; north island takahe; mascarene coot; reunion swamphen; marquesas swamphen; new caledonian gallinule; white gallinule; samoan moorhen; lord howe gallinule | The white swamphen of Lord Howe Island was killed off within decades of discovery.
z | Extinct hummingbird or nightjar | brace's emerald; goulds emerald; turquoise-throated puffleg; jamaican poorwill; new caledonian nightjar; vauries nightjar; new caledonian owlet-nightjar; new zealand owlet-nightjar | Known from a handful of old skins, so only specialists recall them.
z | Extinct goose or giant duck | moa-nalo; giant hawaii goose; new zealand goose; cnemiornis; bermuda flightless duck; laws diving goose; chendytes; flightless sea duck; turtle-jawed moa-nalo; california flightless sea duck | Hawaii's moa-nalo were goose-sized ducks that grazed like tortoises.
z | Teratorn | argentavis; teratornis; giant teratorn; pelagornis; argentavis magnificens; pelagornis sandersi; teratorns; osteodontornis; merriams teratorn; incredible teratorn; aiolornis | Condor-like giants, including one of the largest birds ever to fly.
z | Hesperornis or other toothed bird | hesperornis; ichthyornis; enantiornis; enantiornithine; vegavis; gansus; gargantuavis | Birds with teeth from the age of dinosaurs, known to fossil fans.
z | Gastornis or dromornithid | gastornis; mihirung; diatryma; dromornis; genyornis; thunderbird; demon duck; bullockornis; dromornithid; stirtons thunderbird; demon duck of doom; dromornis stirtoni; thunder bird | Huge ground birds nicknamed thunderbirds and demon ducks.
z | Giant penguin | palaeeudyptes; kumimanu; chatham penguin; anthropornis; waimanu; icadyptes; inkayacu; chatham island penguin; plotopterid; copepteryx; kairuku; colossus penguin | Fossil penguins as heavy as a person are a fun fact, not a first thought.
z | Horned dinosaur | ceratopsian; ceratopsid; achelousaurus; albertaceratops; anchiceratops; aquilops; archaeoceratops; arrhinoceratops; avaceratops; bagaceratops; centrosaurus; chaoyangsaurus; chasmosaurus; einiosaurus; graciliceratops; leptoceratops; liaoceratops; microceratus; microceratops; nedoceratops; pachyrhinosaurus; pentaceratops; protoceratops; psittacosaurus; styracosaurus; torosaurus; udanoceratops; yinlong; zuniceratops; regaliceratops; kosmoceratops; nasutoceratops; wendiceratops; diabloceratops; ajkaceratops; medusaceratops; sinoceratops | Triceratops had many frilled cousins with less famous names.
z | Duck-billed dinosaur | hadrosaur; duckbill; aralosaurus; bactrosaurus; brachylophosaurus; corythosaurus; edmontosaurus; eolambia; gilmoreosaurus; gryposaurus; hadrosaurus; hypacrosaurus; jaxartosaurus; kritosaurus; lambeosaurus; lophorhothon; maiasaura; nipponosaurus; prosaurolophus; protohadros; saurolophus; secernosaurus; shantungosaurus; tanius; telmatosaurus; tsintaosaurus; olorotitan; charonosaurus; barsboldia; trachodon; anatotitan | Maiasaura, the good mother lizard, is the duckbill with the best story.
z | Other armored dinosaur | ankylosaur; nodosaur; armored dinosaur; cedarpelta; edmontonia; emausaurus; euoplocephalus; gargoyleosaurus; gastonia; gobisaurus; hylaeosaurus; minmi; nodosaurus; panoplosaurus; pinacosaurus; polacanthus; saichania; sauropelta; scelidosaurus; shamosaurus; silvisaurus; spicomellus; struthiosaurus; talarurus; tarchia; tsagantegia; borealopelta; zuul; akainacephalus; animantarx; stegouros; kunbarrasaurus; antarctopelta | Nodosaurs and their kin had plates and spikes but often no tail club.
z | Other long-necked dinosaur | sauropod; titanosaur; long-necked dinosaur; long neck; aegyptosaurus; alamosaurus; amargasaurus; ampelosaurus; amygdalodon; antarctosaurus; aragosaurus; argentinosaurus; austrosaurus; barapasaurus; barosaurus; bellusaurus; brachytrachelopan; camarasaurus; cetiosauriscus; cetiosaurus; chinshakiangosaurus; chubutisaurus; datousaurus; dicraeosaurus; dreadnoughtus; erketu; euhelopus; europasaurus; giraffatitan; haplocanthosaurus; isisaurus; janenschia; jobaria; kotasaurus; lapparentosaurus; ligabuesaurus; lusotitan; magyarosaurus; malawisaurus; mamenchisaurus; maxakalisaurus; nemegtosaurus; neuquensaurus; nigersaurus; omeisaurus; opisthocoelicaudia; paralititan; patagosaurus; patagotitan; pelorosaurus; puertasaurus; quaesitosaurus; rebbachisaurus; rhoetosaurus; saltasaurus; shunosaurus; sonidosaurus; supersaurus; vulcanodon; yuanmousaurus; sauroposeidon; futalognkosaurus; rapetosaurus; diamantinasaurus; savannasaurus; australotitan; bajadasaurus; bruhathkayosaurus; amphicoelias; seismosaurus; ultrasauros; titanosaurus; turiasaurus | Argentinosaurus and Patagotitan compete for the title of largest land animal.
z | Other tyrannosaur | tyrannosaurid; albertosaurus; alectrosaurus; alioramus; daspletosaurus; dryptosaurus; eotyrannus; gorgosaurus; guanlong; proceratosaurus; tarbosaurus; yutyrannus; nanotyrannus; lythronax; teratophoneus; nanuqsaurus; bistahieversor; moros; suskityrannus; qianzhousaurus; dilong | Albertosaurus and Tarbosaurus live in the shadow of their famous cousin.
z | Other giant meat-eating dinosaur | carnosaur; carcharodontosaurid; megalosaur; allosaurid; acrocanthosaurus; afrovenator; becklespinax; carcharodontosaurus; concavenator; deltadromeus; dubreuillosaurus; eustreptospondylus; fukuiraptor; gasosaurus; giganotosaurus; mapusaurus; marshosaurus; megalosaurus; metriacanthosaurus; monolophosaurus; neovenator; piatnitzkysaurus; poekilopleuron; saurophaganax; sinraptor; torvosaurus; tyrannotitan; yangchuanosaurus; megaraptor; australovenator; meraxes; siats; shaochilong | Giganotosaurus may have been longer than T. rex, yet fewer people know it.
z | Other raptor dinosaur | raptor; dromaeosaur; dromaeosaurid; achillobator; atrociraptor; bambiraptor; buitreraptor; deinonychus; dromaeosaurus; microraptor; pyroraptor; shanag; sinornithosaurus; unenlagia; utahraptor; austroraptor; dakotaraptor; halszkaraptor; rahonavis; mahakala; zhenyuanlong; changyuraptor; balaur; tsaagan; linheraptor; saurornitholestes; acheroraptor | Utahraptor and Deinonychus are closer in size to the movie raptors than Velociraptor was.
z | Troodon or relative | troodontid; troodon; borogovia; saurornithoides; sinovenator; stenonychosaurus; urbacodon; mei; zanabazar | Often called the brainiest dinosaur because of its large brain for its size.
z | Oviraptor or relative | oviraptorid; oviraptor; avimimus; caudipteryx; chirostenotes; citipati; conchoraptor; gigantoraptor; hagryphus; heyuannia; khaan; nomingia; protarchaeopteryx; rinchenia; anzu; corythoraptor; incisivosaurus; ingenia | Named an egg thief unfairly: it was probably guarding its own nest.
o | Giant hutia or Caribbean monkey | giant hutia; amblyrhiza; blunt-toothed giant hutia; josephoartigasia; phoberomys; giant rodent; josephoartigasia monesi; jamaican monkey; xenothrix; hispaniola monkey; hispaniolan edible rat; puerto rican hutia; imposter hutia; montane hutia; samana hutia; cuban coney; cuban monkey; giant guinea pig; heptaxodon; heptaxodontid; little swan island hutia | The Caribbean lost most of its land mammals after people arrived.
o | Caribbean or Galapagos rice rat | extinct rice rat; rice rat of the Caribbean; jamaican rice rat; nevis rice rat; saint lucia giant rice rat; martinique giant rice rat; st vincent pygmy rice rat; megalomys; st vincent colilargo; st lucia giant rice rat; nelsons rice rat; galapagos giant rat; megaoryzomys; desmarests pilorie; darwins galapagos mouse; indefatigable galapagos mouse; vespuccis rodent; vespucis rodent | Island rice rats vanished as ships brought black rats.
o | Extinct island rat, mouse or shrew | maclear's rat; bulldog rat; christmas island shrew; oriente cave rat; torres cave rat; coryphomys; tenerife giant rat; canariomys; buhlers rat; pembertons deer mouse; bunkers woodrat; anthonys woodrat; pallid beach mouse; gull island vole; candango mouse; insular cave rat; tacoma pocket gopher; goffs pocket gopher; san martin island woodrat; san martin woodrat; angel island mouse | Maclear's rat of Christmas Island was wiped out by a disease from ship rats.
o | Extinct Australian rodent | lesser stick-nest rat; extinct hopping mouse; white-tipped stick-nest rat; big-eared hopping mouse; short-tailed hopping mouse; long-tailed hopping mouse; darling downs hopping mouse; great hopping mouse; white-footed rabbit-rat; blue-gray mouse; blue-grey mouse; capricorn rabbit rat; plains rat | Hopping mice and stick-nest rats fell to cats and foxes.
o | Extinct pika or giant rabbit | sardinian pika; giant rabbit; minorcan giant rabbit; giant pika; sardinian rabbit; nuralagus; nuralagus rex; prolagus | Minorca's giant rabbit was too heavy to hop well.
o | Extinct solenodon or nesophontes | nesophontes; puerto rican nesophontes; marcanos solenodon; giant solenodon; west indies shrew; solenodon marcanoi; cuban nesophontes; haitian nesophontes; atalaye nesophontes | Venomous-toothed insect eaters of the Caribbean islands.
o | Extinct gazelle | red gazelle; saudi gazelle; queen of sheba's gazelle; yemen gazelle; arabian gazelle | Hunting removed several Arabian and North African gazelles.
o | Kouprey or other wild ox or pig | possibly extinct wild ox; forest ox; bos sauveli; indo-chinese warty pig; vietnam warty pig; cebu tamaraw; Kouprey | A wild ox of Cambodia not reliably seen for decades, and probably gone.
o | Giant lemur | archaeoindris; megaladapis; koala lemur; sloth lemur; palaeopropithecus; archaeolemur; hadropithecus; large sloth lemur; subfossil lemur; babakotia; giant sloth lemur | Some of Madagascar's lost lemurs were gorilla-sized.
o | Dwarf hippopotamus or other lost Malagasy mammal | malagasy hippopotamus; dwarf hippo; dwarf hippopotamus; malagasy dwarf hippopotamus; malagasy hippo; dwarf hippo of madagascar; giant fossa; cyprus dwarf hippopotamus; pygmy hippo of cyprus; hippopotamus gorgops; plesiorycteropus; malagasy aardvark; cretan dwarf hippopotamus; bibymalagasy; lemerles dwarf hippopotamus; cryptoprocta spelea; madagascan dwarf hippopotamus; european hippopotamus | Hippos once lived on Madagascar, which surprises most people.
o | Japanese sea lion | zalophus japonicus | Hunted for oil and organs, with the last sightings around the 1950s to 1970s.
o | Extinct otter | japanese river otter; japanese otter; megalenhydris; megalenhydris barbaricina; siamogale | Japan declared its own river otter extinct in 2012.
o | Prehistoric whale | basilosaurus; atlantic gray whale; ambulocetus; pakicetus; livyatan; dorudon; livyatan melvillei; perucetus; rodhocetus; maiacetus; cetotherium; ancient whale; walking whale; zeuglodon; indohyus; squalodon; perucetus colossus | Early whales such as Ambulocetus had legs, a favorite of evolution lectures.
o | Extinct elephant relative | dwarf elephant; straight-tusked elephant; sicilian dwarf elephant; deinotherium; gomphothere; stegodon; palaeoloxodon; platybelodon; gomphotherium; cuvieronius; cyprus dwarf elephant; moeritherium; stegotetrabelodon; north african elephant; notiomastodon; amebelodon; anancus; syrian elephant; cuviers gomphothere; gomphotheres; deinotheres; asian straight-tusked elephant; shovel-tusked elephant; barytherium; phosphatherium | Mammoths and mastodons crowd out the tusked oddities.
o | Elasmotherium or other extinct rhinoceros | elasmotherium; paraceratherium; siberian unicorn; indricotherium; giant unicorn; baluchitherium; teleoceras; hyracodon; indricothere; stephanorhinus; mercks rhinoceros; mercks rhino; giant hornless rhinoceros; narrow-nosed rhinoceros; trigonias; menoceras; subhyracodon; amynodon; metamynodon; chilotherium; steppe rhinoceros | One species may have inspired unicorn stories, and another rivaled the largest elephants.
o | Brontothere or uintathere | brontotherium; uintatherium; megacerops; titanothere; brontothere; arsinoitherium; embolotherium; coryphodon; brontops; eobasileus; titanotheres; brontotheres; dinoceratan | Horned, rhino-like giants of early mammal history.
o | Chalicothere | chalicotherium; moropus; ancylotherium; anisodon; giant tapir; tapirus augustus; chalicotheres | A horse relative with claws that seems made up.
o | Macrauchenia or toxodon | macrauchenia; toxodon; litoptern; thoatherium; notoungulate; toxodont; astrapotherium; pyrotherium; diadiaphorus; notoungulates | Darwin collected bones of these odd South American hoofed mammals.
o | Entelodont | andrewsarchus; oreodont; hell pig; daeodon; archaeotherium; entelodon; dinohyus; terminator pig; hell pigs; entelodonts; kubanochoerus; metridiochoerus; platygonus; flat-headed peccary; long-nosed peccary; giant peccary; mesonyx; mylohyus; mesonychid; giant warthog; merycoidodon; anoplotherium; anthracothere; oreodonts; anthracotherium | The nickname hell pig helps fossil fans remember it.
o | Extinct camel | camelops; western camel; aepycamelus; giraffe camel; titanotylopus; syrian camel; poebrotherium; giant camel; stenomylus; alticamelus; paracamelus; oxydactylus; hemiauchenia; palaeolama; large-headed llama; yesterdays camel; gigantocamelus; procamelus; american camel | Camels began in North America, but few remember that.
o | Sivatherium | samotherium; giraffid; giant giraffe; prolibytherium; discokeryx; shansitherium; palaeotragus; bramatherium | A giraffe relative built like a moose, known to fossil enthusiasts.
o | Extinct antelope, goat or horned grazer | synthetoceras; myotragus; hoplitomeryx; syndyoceras; protoceras; pelorovis; giant long-horned buffalo; shrub ox; balearic cave goat; euceratherium; giant buffalo; harringtons mountain goat; woodland muskox; bootherium; soergelia; helmeted muskox; rusingoryx; megalotragus; ilingoceros; balearic islands cave goat; giant wildebeest; syncerus antiquus; giant african buffalo; majorcan goat; candiacervus; candiacervus ropalophorus; eucladoceros; cranioceras | Many ice age grazers have no common name to remember.
o | Bear dog or other early carnivore | bear dog; bone-crushing dog; hyaenodon; amphicyon; borophagus; epicyon; hesperocyon; creodont; daphoenodon; sarkastodon; megistotherium; hemicyon; creodonts; oxyaena; patriofelis; borophagine; simbakubwa; amphicyonid; dog bear; agriotherium; tomarctus; ekorus | Neither bears nor dogs, these predators confuse even fossil fans.
o | Extinct big cat or false sabertooth | american cheetah; miracinonyx; giant cheetah; european jaguar; giant jaguar; barbourofelis; nimravid; thylacosmilus; panthera gombaszoegensis; hoplophoneus; nimravus; dinictis; eusmilus; proailurus; pseudaelurus; giant hyena; pachycrocuta; american hyena; chasmaporthetes; miacis; marsupial sabertooth; pachycrocuta brevirostris; acinonyx pardinensis; marsupial saber-tooth | America had its own cheetah-like cat, which may be why pronghorns run so fast.
o | Desmostylus or early sea mammal | desmostylus; paleoparadoxia; desmostylian; enaliarctos; puijila; pezosiren; protosiren; gomphotaria; allodesmus; acrophoca; valenictus; desmostylia; kolponomos | Marine mammals with no close living match are easy to miss.
o | Mammal ancestor or early mammal | lystrosaurus; cynodont; early mammal; cynognathus; thrinaxodon; gorgonops; gorgonopsid; inostrancevia; dicynodont; moschops; placerias; therapsid; cotylorhynchus; estemmenosuchus; lycaenops; titanophoneus; dicynodon; diictodon; anteosaurus; kannemeyeria; dinogorgon; synapsid; lisowicia; titanosuchus; ophiacodon; morganucodon; juramaia; repenomamus; castorocauda; multituberculate; gondwanatherium; purgatorius; megazostrodon; volaticotherium; adalatherium; ptilodus; didelphodon; eomaia; pelycosaur; steropodon; exaeretodon; kayentatherium; secodontosaurus; dicynodonts; taeniolabis | Lystrosaurus and its kin came before dinosaurs, so they rarely come up.
o | Extinct primate or small early mammal | darwinius; extinct primate; plesiadapis; notharctus; aegyptopithecus; proconsul; dryopithecus; adapis; ida; oreopithecus; sivapithecus; theropithecus oswaldi; giant gelada; dinopithecus; archicebus; oreopithecus bambolii; leptictidium; onychonycteris; icaronycteris; epigaulus; ceratogaulus; horned gopher; fruitafossor; palaeocastor; deinogalerix; giant hedgehog | Fossil primates such as Proconsul are more familiar to anthropologists.
o | Extinct koala, echidna or other Australian oddity | giant koala; giant echidna; ekaltadeta; palorchestes; megalibgwilia; zaglossus hacketti; phascolarctos stirtoni; giant platypus; obdurodon; litokoala; nimbacinus; nullarbor cuscus; marsupial tapir; thylacinus potens; nambaroo; sparassodont; borhyaena; balbaroo; alkwertatherium; hulitherium; giant long-beaked echidna; argyrolagus; giant tree kangaroo; bohra | Australia's Riversleigh fossils include meat-eating kangaroos.
o | Prehistoric crocodile | deinosuchus; sarcosuchus; supercroc; purussaurus; kaprosuchus; quinkana; postosuchus; dakosaurus; phytosaur; metriorhynchus; rutiodon; simosuchus; mekosuchus; boarcroc; machimosaurus; protosuchus; desmatosuchus; rauisuchid; giant crocodile; rhamphosuchus; aetosaur; ornithosuchus; saurosuchus; phytosaurs; stagonolepis; poposaurus; effigia; anatosuchus; armadillosuchus; prestosuchus; baurusuchus; geosaurus; voay; voay robustus; crocodylus thorbjarnarsoni; baru; steneosaurus; teleosaurus; nundasuchus; batrachotomus; sebecus; sebecid; terrestrisuchus; hesperosuchus; carnufex | Fossil crocodiles longer than a bus fascinate reptile fans.
o | Other pterosaur | rhamphorhynchus; dimorphodon; dsungaripterus; anhanguera; tapejara; nyctosaurus; ornithocheirus; pterodaustro; tropeognathus; eudimorphodon; thalassodromeus; tupandactylus; cearadactylus; anurognathus; sordes; criorhynchus; germanodactylus; sharovipteryx; caiuajara; peteinosaurus; jeholopterus; darwinopterus; zhejiangopterus; dearc; geosternbergia; ctenochasma; longisquama; coelurosauravus; weigeltisaurus; istiodactylus; pterosauria; thalassodromeus sethi; cryodrakon; tupuxuara; scaphognathus; icarosaurus; kuehneosaurus; preondactylus; coloborhynchus; nemicolopterus | Most people stop at pterodactyl, leaving dozens of named pterosaurs.
o | Extinct turtle or tortoise | archelon; reunion giant tortoise; mauritius giant tortoise; rodrigues giant tortoise; giant sea turtle; stupendemys; meiolania; protostega; carbonemys; proganochelys; odontochelys; henodus; megalochelys; placodus; colossochelys; giant tortoise of rodrigues; domed mauritius giant tortoise; atlas tortoise; domed rodrigues giant tortoise; saddle-backed rodrigues giant tortoise; horned turtle; saddle-backed mauritius giant tortoise; psephoderma; placodont; eunotosaurus; ninjemys; pappochelys; placochelys; megalochelys atlas; protosphargis; santa fe tortoise; santa fe giant tortoise; carbonemys cofrinii | Archelon was the largest known sea turtle.
o | Other marine or Triassic reptile | nothosaurus; tanystropheus; mesosaurus; pachypleurosaur; keichousaurus; hupehsuchus; mixosaurus; ceresiosaurus; nothosaur; atopodentatus; champsosaurus; thalattosaur; drepanosaurus; hyperodapedon; rhynchosaur; megalancosaurus; hovasaurus; champsosaur; askeptosaurus; nothosaurs; euparkeria; proterosuchus; erythrosuchus; trilophosaurus; scleromochlus; lagosuchus; marasuchus; silesaurus; asilisaurus; lagerpeton; shringasaurus; garjainia; rhynchosaurs | Tanystropheus had a neck longer than its body and tail together.
o | Pareiasaur or early reptile | scutosaurus; hylonomus; pareiasaurus; pareiasaur; captorhinus; petrolacosaurus; procolophon; bradysaurus; paleothyris; araeoscelis; hypsognathus; labidosaurus; pareiasaurs; spinoaequalis; youngina; elginia; milleretta | Bulky Permian reptiles that lived before the first dinosaurs.
o | Extinct gecko, skink or iguana | rodrigues giant day gecko; delcourts giant gecko; kawekaweau; navassa iguana; jamaican giant galliwasp; martinique curly-tailed lizard; navassa curly-tailed lizard; christmas island forest skink; navassa rhinoceros iguana; martinique giant ameiva; guadeloupe ameiva; forest skink; delcourts gecko; phelsuma gigas; hoplodactylus delcourti; mauritian giant skink; leiolopisma mauritiana; giant day gecko of rodrigues; cape verde giant skink; tonga ground skink; tonga giant skink; eastwoods long-tailed seps; eastwoods longtailed seps; giant galliwasp; chioninia coctei; cocteaus skink; phelsuma edwardnewtoni; cape verde skink; christmas island whiptail skink | Island lizards vanish without headlines.
o | Extinct snake | round island burrowing boa; bolyeria; saint croix racer; barbados racer; round island boa; st croix racer; najash; tetrapodophis; hoffstetters worm snake; pachyrhachis; dinilysia; sanajeh; haasiophis; paleophis; palaeophis; laophis | The Round Island burrowing boa was last seen in 1975.
o | Tiktaalik or early tetrapod | tiktaalik; ichthyostega; acanthostega; panderichthys; tulerpeton; elginerpeton; ventastega; fishapod; parmastega; pederpes; crassigyrinus; whatcheeria | The famous fish with wrists marks the move onto land.
o | Prehistoric amphibian | diplocaulus; labyrinthodont; eryops; koolasuchus; mastodonsaurus; prionosuchus; seymouria; eogyrinus; metoposaurus; beelzebufo; temnospondyl; diadectes; branchiosaurus; proterogyrinus; amphibamus; cacops; triadobatrachus; karaurus; platyhystrix; frog from hell; dendrerpeton; paracyclotosaurus; gerrothorax; cyclotosaurus; siderops; temnospondyls; devil toad; andrias scheuchzeri; triassurus; gerobatrachus; frogamander; ophiderpeton; eocaecilia; lysorophus; urocordylus; prosalirus; metoposaurs; vieraella; ichthyostegid; trematosaurus | Some ancient amphibians were as large as crocodiles.
o | Extinct frog, toad or salamander | southern day frog; mount glorious day frog; mount glorious torrent frog; sharp-snouted day frog; sharp-nosed torrent frog; splendid poison frog; oophaga speciosa; yunnan lake newt; taudactylus diurnus; sharp-snouted torrent frog; chiriqui harlequin frog; vegas valley leopard frog; ainsworths salamander; cynops wolterstorffi; mountain mist frog; jalpa false brook salamander; rabbs fringe-limbed treefrog; rabbs tree frog; toughie; mount glorious frog | Chytrid fungus drove several recent frog extinctions.
o | Dunkleosteus or other placoderm | dunkleosteus; placoderm; dinichthys; bothriolepis; titanichthys; coccosteus; placoderms; gemuendina; dunkleosteus terrelli; materpiscis; pterichthyodes; arthrodire; gorgonichthys; groenlandaspis | An armored fish with shearing bony jaws instead of teeth.
o | Extinct shark | helicoprion; stethacanthus; hybodus; cladoselache; cretoxyrhina; edestus; ptychodus; whorl-tooth shark; ginsu shark; buzzsaw shark; xenacanthus; megalolamna; eagle shark; spiral-tooth shark; aquilolamna; scissor-tooth shark; orthacanthus; falcatus; squalicorax; otodus; akmonistion; anvil shark; cobelodus; listracanthus; spiny shark; acanthodes; acanthodian; whorl toothed shark; spiny sharks; iniopteryx; ornithoprion; cosmopolitodus; otodus obliquus; leptostyrax; bandringa; cladodont | Megalodon overshadows oddities such as the buzzsaw-jawed Helicoprion.
o | Prehistoric fish | leedsichthys; pikaia; conodont; xiphactinus; haikouichthys; myllokunmingia; hyneria; rhizodus; ostracoderm; cephalaspis; pteraspis; mcconaughtichthys; knightia; drepanaspis; metaspriggina; hemicyclaspis; ichthyodectes; bonnerichthys; pachycormus; astraspis; arandaspis; birkenia; anaspid; thelodus; megapiranha; thelodont; sacabambaspis; xiphactinus audax; megalocoelacanthus; mawsonia; protosphyraena; enchodus; lepidotes; rhizodont; dipterus; eusthenopteron; osteolepis; saber-toothed salmon; sabertooth salmon; oncorhynchus rastrosus; spike-toothed salmon; tullimonstrum; tully monster; conodonts; spiketooth salmon; rebellatrix; furacacauda; foreyia; ostracoderms; cheirolepis; graptolite; graptolites; palaeospondylus; dapedium; diplomystus; gyrodus; pholidophorus | Living fish are so familiar that fossil ones get skipped.
o | Recently extinct fish | chinese paddlefish; psephurus; psephurus gladius; harelip sucker; silver trout; thicktail chub; new zealand grayling; blue walleye; tecopa pupfish; yangtze paddlefish; blue pike; phantom shiner; clear lake splittail; san marcos gambusia; deepwater cisco; upokororo; scioto madtom; amistad gambusia; ash meadows killifish; las vegas dace; pahrump ranch poolfish; alvord cutthroat trout; yellowfin cutthroat; yellowfin cutthroat trout; chinese swordfish; techirghiol stickleback; utah lake sculpin; snake river sucker; lake titicaca orestias; titicaca orestias; shortnose cisco; longjaw cisco; java stingaree; javanese stingaree; maravillas red shiner; whiteline topminnow; bodensee kilch; houting; north sea houting; beysehir bleak; pahranagat spinedace; gravenche; galapagos damselfish; azurina eupalama; independence valley tui chub; grass valley speckled dace; banff longnose dace; durango shiner; raycraft ranch killifish; monkey spring pupfish; ukrainian migratory lamprey; tecopa springs pupfish; danube delta gudgeon | The Chinese paddlefish was declared extinct only in the 2020s.
o | Extinct insect or snail | rocky mountain locust; xerces blue; meganeura; xerces blue butterfly; saint helena earwig; rocky mountain grasshopper; saint helena giant earwig; st helena earwig; levuana moth; american chestnut moth; madeiran large white; griffinfly; giant dragonfly; xerces butterfly; antioch dunes shieldback katydid; melanoplus spretus; st helena giant earwig; meganeuropsis; madeiran large white butterfly; meganeuropsis permiana; glaucopsyche xerces; rhyniognatha; urania sloanus; sloanes urania; urania sloana; sloanes urania moth; giant earwig; titanomyrma; titanoptera; palaeodictyoptera; achatinella apexfulva; eelgrass limpet; mazothairos; gigatitan; stenodictya; eelgrass limpet lottia alveus | Swarms of Rocky Mountain locusts once darkened the sky, then vanished by about 1902.
o | Sea scorpion | eurypterid; eurypterus; pterygotus; jaekelopterus; eurypterids; sea scorpions; megalograptus; megarachne; stylonurus; hibbertopterus; slimonia; pulmonoscorpius; brontoscorpio; carcinosoma; mixopterus; giant scorpion; pentecopterus; erettopterus; adelophthalmus | Eurypterids include the largest arthropods known from the sea.
o | Arthropleura | giant millipede; euphoberia; pneumodesmus | A millipede relative longer than a person.
o | Cambrian animal | anomalocaris; hallucigenia; opabinia; wiwaxia; marrella; burgess shale animal; aegirocassis; peytoia; odontogriphus; sanctacaris; radiodont; hurdia; aysheaia; leanchoilia; waptia; sidneyia; anomalocaridid; lyrarapax; titanokorys; amplectobelua; canadaspis; cambroraster; dinocaridid; kerygmachela; nectocaris; yohoia; stanleycaris; ottoia; radiodonts; mollisonia; habelia; burgessia; plenocaris; olenoides; fuxianhuia; isoxys; pambdelurion; kylinxia; microdictyon; dinomischus; odaraia; canadia; pikaia gracilens; canadian burgess shale; emeraldella; naraoia; perspicaris; vetulicola; vetulicolian; timorebestia; siphusauctum; herpetogaster; eldonia; tuzoia; surusicaris; lobopodian; luolishania; collinsium | Anomalocaris and Hallucigenia are stars of the Burgess Shale.
o | Ediacaran animal | dickinsonia; charnia; spriggina; kimberella; tribrachidium; yorgia; ediacaran biota; parvancorina; cloudina; ediacaran; rangea; charniodiscus; swartpuntia; fractofusus; bradgatia; ikaria; ikaria wariootia; auroralumina; haootia; cyclomedusa; funisia; ernietta; arkarua; ediacara; pteridinium; namacalathus | Soft-bodied life from before the Cambrian, known to geology students.
o | Belemnite or other extinct mollusk | belemnite; orthoceras; cameroceras; belemnites; orthocone; giant orthocone; endoceras; megateuthis; belemnitella; tusoteuthis; hyolith; hyoliths; cameroceras trentonense; rudist; rudists; inoceramus; gryphaea; orthocerid; lituites; platyceramus; plectronoceras; vampyronassa; goniatite; goniatites; ceratite; tentaculites; proteroctopus; rudist clam; scaphites; exogyra; bellerophon; ceratites; devils toenails; helcion giganteus; devils toenail; syllipsimopodi; bactrites; cyrtoceras; actinoceras; belemnoidea; keuppia; palaeoctopus; plesioteuthis; trachyteuthis; eutrephoceras; aturia | Bullet-shaped belemnites turn up on beaches, but few know what they were.
o | Extinct coral, sea lily or shellfish | blastoid; horn coral; extinct coral; blastoids; edrioasteroid; carpoid; tabulate coral; rugose coral; cystoid; pentremites; tabulate corals; rugosa; rugose corals; stromatoporoid; archaeocyathid; edrioasteroids; favosites; honeycomb coral; archaeocyatha; helicoplacus; archaeocyath; seirocrinus; stylophoran; halysites; chain coral; archaeocyathids; hexagonaria; petoskey stone; cystoids; fusulinid; cornulites; homalozoa; scyphocrinites; eocrinoid; mucrospirifer; spirifer; productid; strophomenid; archimedes; archimedes bryozoan; pentamerus; gigantoproductus; ctenocystis; stromatoporoids; paracrinoid; cothurnocystis; uintacrinus; protaster; rhombiferan; lithostrotion | Hobby fossil hunters find these often without naming them.
o | Dome-headed dinosaur | pachycephalosaur; dracorex; goyocephale; homalocephale; micropachycephalosaurus; prenocephale; stegoceras; stygimoloch; tylocephale | Stygimoloch and Dracorex may simply be young Pachycephalosaurus.
o | Other plant-eating ornithopod | ornithopod; agilisaurus; atlascopcosaurus; camptosaurus; dryosaurus; equijubus; fukuisaurus; gasparinisaura; hypsilophodon; jinzhousaurus; leaellynasaura; lurdusaurus; muttaburrasaurus; orodromeus; oryctodromeus; ouranosaurus; parksosaurus; probactrosaurus; rhabdodon; tenontosaurus; thescelosaurus; valdosaurus; yandusaurus; zalmoxes; zephyrosaurus; dysalotosaurus; haya; mantellisaurus; altirhinus; enigmacursor; lesothosaurus; heterodontosaurus; lycorhinus; pegomastax; fruitadens; tianyulong; kulindadromeus; stenopelix; scutellosaurus; eocursor; hexinlusaurus | Two-legged grazers such as Hypsilophodon rarely get the spotlight.
o | Other plated dinosaur | stegosaur; chungkingosaurus; dacentrurus; hesperosaurus; huayangosaurus; kentrosaurus; tuojiangosaurus; miragaia; wuerhosaurus; lexovisaurus | Kentrosaurus carried shoulder and tail spikes, but Stegosaurus gets the fame.
o | Early long-necked dinosaur | prosauropod; aardonyx; ammosaurus; anchisaurus; coloradisaurus; guaibasaurus; jingshanosaurus; lufengosaurus; massospondylus; melanorosaurus; mussaurus; pantydraco; plateosaurus; riojasaurus; thecodontosaurus; yimenosaurus; yunnanosaurus; saturnalia; panphagia; buriolestes; ledumahadi; efraasia | Plateosaurus is the usual textbook example of these forerunners of the giants.
o | Other fish-eating theropod | spinosaurid; baryonyx; irritator; suchomimus; ichthyovenator; siamosaurus; oxalaia; ceratosuchops; riparovenator | Baryonyx had crocodile-like jaws and a giant thumb claw.
o | Carnotaurus or other abelisaur | abelisaurid; abelisaurus; aucasaurus; carnotaurus; ceratosaurus; elaphrosaurus; indosuchus; majungasaurus; masiakasaurus; noasaurus; rajasaurus; rugops; skorpiovenator; limusaurus; eoabelisaurus; ekrixinatosaurus; genyodectes | Bull-horned Carnotaurus had arms even tinier than those of T. rex.
o | Early meat-eating dinosaur | coelophysoid; chindesaurus; coelophysis; cryolophosaurus; dilophosaurus; eoraptor; herrerasaurus; liliensternus; lophostropheus; podokesaurus; procompsognathus; sarcosaurus; segisaurus; staurikosaurus; tawa; daemonosaurus; eodromaeus; gojirasaurus; nyasasaurus | Coelophysis and the crested Dilophosaurus came long before T. rex.
o | Therizinosaurus or relative | therizinosaur; therizinosaurus; beipiaosaurus; erlikosaurus; nanshiungosaurus; nothronychus; segnosaurus; falcarius | A plant eater with claws the length of an arm.
o | Ostrich-like dinosaur | ornithomimid; ostrich mimic; anserimimus; archaeornithomimus; deinocheirus; dromiceiomimus; gallimimus; garudimimus; harpymimus; ornithomimus; pelecanimimus; struthiomimus; beishanlong; nqwebasaurus | Gallimimus stampedes in a famous film scene, but its name is slippery.
o | Small feathered or insect-eating dinosaur | compsognathid; alvarezsaurid; compy; alvarezsaurus; anchiornis; coelurus; compsognathus; confuciusornis; juravenator; mononykus; ornitholestes; shuvuuia; sinocalliopteryx; sinosauropteryx; scipionyx; yi; epidexipteryx; scansoriopteryx; ambopteryx; haplocheirus; patagonykus; albertonykus; linhenykus; aurornis; xiaotingia; jeholornis; sapeornis | Compsognathus was about the size of a chicken.
o | Extinct dog breed | salish wool dog; woolly dog; wool dog; turnspit dog; turnspit; talbot hound; tweed water spaniel; st johns water dog; hawaiian poi dog; paisley terrier | A lost breed is not a lost species, but the woolly dogs of the Salish really are gone.
o | Zanzibar leopard | panthera pardus adersi | Hunted as a witch's helper and declared gone, though rumored camera footage lingers.
q | Quagga | equus quagga quagga; quaggas; half-striped zebra | A plains zebra with stripes only on its front half. The last one died in Amsterdam in 1883, and it later became the first extinct animal to have its DNA studied. In this game, it is also the best answer you can give.
x | Coelacanth | latimeria; west indian ocean coelacanth | Thought to have died out with the dinosaurs until a live one turned up in 1938.
x | Tasmanian devil | kakapo; takahe; vaquita; javan rhino; sumatran rhino; amur leopard; sumatran tiger; numbat; mountain gorilla; orangutan; saola; black rhino; white rhino; giant panda; polar bear; panda; tiger; tuatara; platypus; california condor; whooping crane; bald eagle; american bison; blue whale; sea otter; red wolf; mexican wolf; mexican gray wolf; okapi; pangolin; pygmy hippo; elephant; rhino; rhinoceros; siberian tiger; cheetah; snow leopard; manatee; axolotl; bengal tiger; north atlantic right whale; northern white rhino; northern white rhinoceros; galapagos giant tortoise; galapagos tortoise | Still with us, although some of these are in serious trouble.
x | Père David's deer | pere davids deer; scimitar-horned oryx; spixs macaw; guam kingfisher; hawaiian crow; wyoming toad; przewalski's horse; przewalskis horse; black-footed ferret; arabian oryx; guam rail; european bison; socorro dove; black softshell turtle; alagoas curassow; panamanian golden frog; panama golden frog; alala; scimitar oryx; kihansi spray toad; black footed ferret; wisent; takhi | Lost from the wild for a time, but saved by captive breeding.
x | Dragon | unicorn; jackalope; sea serpent; bigfoot; loch ness monster; kraken; phoenix; griffin; yeti; chupacabra | A fine animal, but it never existed.
`),
];
