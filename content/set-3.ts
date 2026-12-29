// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set3 = [
  prompt("dog-vomiting-cause", "A cause of vomiting in dogs", "Problems in or outside the gut count, and so do specific toxins, drugs and infections.", `
h | Dietary indiscretion | garbage gut; eating garbage; garbage ingestion; ate something bad; eating trash; garbage; trash; table scraps; people food; human food; dietary indiscretion gastroenteritis; garbage toxicosis; overeating; eating too fast; eating too much; spoiled food; fatty food; rich food; food bloat; high fat meal; high-fat meal; fatty meal; rancid food; ate too fast; ate too much; bad food; scavenging; gorging | Raiding the trash is the everyday explanation for a vomiting dog that is otherwise well.
h | Foreign body | gastrointestinal foreign body; GI foreign body; foreign body obstruction; foreign body ingestion; linear foreign body; ate a sock; sock; swallowed object; toy; foreign object; intestinal foreign body; gastric foreign body; corn cob; bone; string; bones; bone ingestion; hairball; rocks; ball; toys; hairballs; trichobezoar; socks; ate a toy; stick; sticks; stone; stones; underwear; peach pit | Dogs swallow socks, toys and corn cobs, so an object stuck in the gut is an early worry.
h | Pancreatitis | inflammation of the pancreas; pancreatic inflammation; inflamed pancreas; necrotizing pancreatitis; acute pancreatitis; chronic pancreatitis; pancreatic disease | Vomiting after a fatty meal with a painful abdomen makes this a classic exam and clinic answer.
h | Parvovirus | parvo; canine parvovirus; CPV; parvoviral enteritis; canine parvoviral enteritis | The vomiting, unvaccinated puppy is one of the first cases every student learns.
h | Toxin ingestion | toxin; toxins; poison; poisoning; toxicity; toxicosis; intoxication; poisons | Irritants, plants and drugs can all trigger vomiting, so toxins head most history questions.
h | Gastroenteritis | acute gastroenteritis; upset stomach; enteritis; stomach bug; viral gastroenteritis; bacterial gastroenteritis; infectious gastroenteritis; gastrointestinal upset; GI upset; stomach flu; stomach upset | Inflammation of the stomach and bowel is the usual working label for sudden vomiting.
p | Addison's disease | hypoadrenocorticism; addisons; addisonian crisis; hypoadrenal crisis; hypocortisolism; adrenal insufficiency | The great pretender mimics ordinary gut upset, so clinicians love to name it.
m | Kidney disease | nephritis; glomerulonephritis; nephropathy; kidney; kidney failure; renal failure; renal disease; uremia; chronic kidney disease; CKD; azotemia; chronic renal failure; uremic gastritis; renal insufficiency | Uremic toxins act on the vomiting center and irritate the stomach, a core metabolic cause.
m | Acute kidney injury | AKI; acute renal failure; acute kidney failure | A sudden rise in uremic toxins brings vomiting fast, often after a toxin or infection.
m | Liver disease | hepatic lipidosis; hepatic necrosis; inflammation of the liver; liver cancer; hepatocellular carcinoma; liver tumor; copper hepatopathy; copper storage disease; liver failure; hepatitis; hepatic disease; hepatic failure; acute liver failure; chronic hepatitis; cirrhosis; hepatopathy; liver problems | The liver clears toxins that would otherwise reach the vomiting center, so failure causes nausea.
m | Gastrointestinal obstruction | obstruction; GI obstruction; bowel obstruction; intestinal obstruction; blockage; intestinal blockage; mechanical obstruction; gastric outflow obstruction; pyloric obstruction; pyloric outflow obstruction; gastric outlet obstruction | Anything that blocks outflow stretches the gut and triggers vomiting, whatever the blockage is made of.
m | Motion sickness | car sickness; carsickness; car ride; car rides; travel sickness; seasickness | Car travel stimulates the vestibular system, which owners know better than most diseases.
m | Food allergy | food hypersensitivity; dietary allergy; food intolerance; adverse food reaction; food sensitivity; food allergies; dietary sensitivity; lactose intolerance; allergy; allergies; food responsive enteropathy; dietary intolerance | Adverse food reactions are ruled out early in chronic vomiting, usually with a diet trial.
m | Diet change | food change; sudden diet change; new food; abrupt diet change; change in food; change in diet; changing foods; switching food | A sudden switch in food upsets many dogs, though it is easy to overlook as a true cause.
m | Inflammatory bowel disease | IBD; chronic enteropathy; chronic inflammatory enteropathy; lymphoplasmacytic enteritis; eosinophilic enteritis; eosinophilic gastroenteritis; steroid responsive enteropathy; antibiotic responsive enteropathy; lymphocytic plasmacytic enteritis; eosinophilic gastritis | A leading explanation for chronic, intermittent vomiting once simpler causes are excluded.
m | Intestinal parasites | parasites; worms; intestinal worms; parasitism; GI parasites; internal parasites; gastrointestinal parasites; endoparasites | Worms are standard rule-outs in puppies, though diarrhea often comes to mind first.
m | Pyometra | uterine infection; infected uterus; closed pyometra; open pyometra; stump pyometra | Bacterial toxins from an infected uterus cause vomiting, so an intact female is a strong clue.
m | Gastric dilatation-volvulus | GDV; bloat; gastric torsion; stomach torsion; gastric dilation volvulus; gastric dilatation volvulus; gastric dilation; gastric dilatation; twisted stomach; gastric volvulus; dilated stomach | Known best for unproductive retching, so some people hesitate to call it a cause of vomiting.
m | Cancer | neoplasia; tumor; malignancy; stomach cancer; gastric cancer; intestinal tumor; gastric neoplasia; intestinal neoplasia; gastric tumor; intestinal cancer; GI neoplasia; GI cancer; mass; stomach tumor; gastrointestinal neoplasia; GI tumor | Tumors of the stomach, bowel or distant organs become more likely in older dogs with chronic signs.
m | Intussusception | intestinal intussusception; gastroduodenal intussusception; pylorogastric intussusception | One bowel segment telescopes into another, typically in a young dog with recent enteritis.
m | NSAIDs | NSAID; NSAID toxicity; NSAID toxicosis; NSAID ulcer; carprofen; rimadyl; meloxicam; ibuprofen; aspirin; naproxen; nonsteroidal anti-inflammatory drugs; ibuprofen toxicosis; aspirin toxicosis; deracoxib; advil; aleve; metacam; NSAID overdose; naproxen toxicosis; galliprant; grapiprant; previcox; firocoxib; piroxicam | These drugs weaken the stomach's protective prostaglandins, and vomiting is a familiar early warning.
m | Drugs | medication; medications; drug side effect; drug reaction; medicine; medication side effect; adverse drug reaction; drug; meds; drug toxicity; side effects | Almost any medicine can cause vomiting, so the drug history is a routine question.
m | Chocolate toxicosis | chocolate; theobromine; methylxanthine toxicosis; methylxanthines | Its methylxanthines usually cause vomiting before the better-known heart and tremor signs.
m | Diabetic ketoacidosis | DKA; ketoacidosis; ketosis | Ketones and acidosis cause nausea, turning a drinking, thirsty diabetic into a vomiting one.
m | Gastric ulcer | gastric ulcers; stomach ulcer; stomach ulcers; ulcer; ulcers; GI ulcer; gastroduodenal ulceration; gastrointestinal ulceration; duodenal ulcer; GI ulceration; gastric ulceration; ulceration; perforated ulcer; gastric perforation; gastric erosion; peptic ulcer; peptic ulcers; stomach perforation | Think of it when there is blood or coffee-ground material in the vomit.
m | Hemorrhagic gastroenteritis | HGE; AHDS; acute hemorrhagic diarrhea syndrome; clostridium perfringens; clostridium; clostridial enteritis; clostridial enterotoxicosis | Bloody diarrhea is the headline sign, but vomiting often starts first.
m | Vestibular disease | peripheral vestibular disease; idiopathic vestibular disease; vertigo; old dog vestibular disease; old dog vestibular syndrome; central vestibular disease; inner ear disease; inner ear infection; otitis interna; ear infection; otitis; otitis media | A tilted, dizzy dog feels seasick because the balance system feeds the vomiting pathway.
m | Bilious vomiting syndrome | bilious vomiting; empty stomach; reflux gastritis; duodenogastric reflux; bile reflux; bile; hunger; bilious reflux | The early-morning yellow foam on an empty stomach is a familiar story from owners.
m | Gastritis | acute gastritis; chronic gastritis; stomach inflammation; inflamed stomach; gastric inflammation; lymphocytic gastritis | Inflammation of the stomach itself is a frequent biopsy or presumptive diagnosis.
z | Grape or raisin toxicosis | grapes; raisins; grape toxicosis; raisin toxicosis; grape; raisin; tartaric acid | Kidney injury gets the attention, yet vomiting is usually the first sign.
z | Xylitol toxicosis | xylitol; sugar free gum; birch sugar | Low blood sugar and liver failure are better known, but early vomiting is common.
z | Ethylene glycol toxicosis | antifreeze; ethylene glycol; antifreeze toxicosis | Antifreeze irritates the stomach early and causes uremic vomiting later.
z | Onion or garlic toxicosis | onion; garlic; onions; allium; onion toxicosis; garlic toxicosis; allium toxicosis | People link these to anemia, but the raw plants also irritate the gut.
z | Zinc toxicosis | zinc; pennies; penny; coins; penny ingestion; zinc oxide; diaper cream | A swallowed penny irritates the stomach before the hemolysis that makes it famous.
z | Lead toxicosis | lead; heavy metals; heavy metal toxicosis | Gut signs can come before the neurologic ones that most people remember.
z | Organophosphate toxicosis | organophosphate; organophosphates; carbamate; carbamates; cholinesterase inhibitor; insecticide; insecticides; pesticide; pesticides | Vomiting is part of the SLUDGE signs of cholinergic excess.
z | Rodenticide | rat poison; rat bait; mouse poison | The answer depends on the product, because anticoagulant baits mainly cause bleeding.
z | Vitamin D toxicosis | cholecalciferol; cholecalciferol rodenticide; vitamin D; hypervitaminosis D | It drives calcium up and injures the kidneys, two separate routes to vomiting.
z | Zinc phosphide | phosphide; aluminum phosphide; mole bait; gopher bait | Stomach acid turns this bait into phosphine gas, which is irritating and dangerous to staff too.
z | Sago palm toxicosis | sago palm; cycad; cycad palm; cycas | Liver failure is the feared result, but gut signs usually appear first.
z | Poisonous plants | toxic plants; plants; plant toxicosis; plant; houseplants; oleander; azalea; rhododendron; tulip; daffodil; philodendron; dieffenbachia; lily of the valley; foxglove; castor bean; toxic plant; aloe vera; lily; lilies; tulips; tulip bulbs; daffodils; poinsettia; english ivy; hosta; pothos; hyacinth; cyclamen; kalanchoe; autumn crocus; amaryllis; yew; hydrangea | Many garden and house plants irritate the stomach, though few people name plants as a group.
z | Mushroom toxicosis | mushrooms; mushroom; amanita; death cap; poisonous mushrooms | Many toxic species start with gut upset, sometimes before liver failure in amanita cases.
z | Blue-green algae | cyanobacteria; blue green algae toxicosis; algae; microcystin; cyanobacteria toxicosis | Think of ponds in warm weather, where microcystins damage the liver after early vomiting.
z | Toad toxicosis | toad; toads; bufo toad; bufo; cane toad; rhinella marina; licking a toad | Heavy drooling is the usual picture, and vomiting can follow a mouthful of toad toxin.
z | Marijuana toxicosis | marijuana; THC; cannabis; weed; edibles | Wobbliness and urine dribbling are better remembered, yet some dogs vomit.
z | Caffeine toxicosis | caffeine; coffee | It belongs to the same drug family as chocolate's theobromine but is named less often.
z | Alcohol toxicosis | alcohol; ethanol; ethanol toxicosis; bread dough; yeast dough | Rising bread dough makes ethanol in the stomach, a source many people forget.
z | Household cleaners | cleaning products; bleach; detergent; caustic ingestion; corrosives; soap; cleaning product; laundry pod; laundry pods; caustics | Soaps and corrosives irritate the stomach lining directly.
z | Iron toxicosis | iron; iron supplements; multivitamin; multivitamins; vitamins | Iron tablets corrode the gut lining and cause vomiting within hours.
z | Acetaminophen toxicosis | acetaminophen; tylenol; paracetamol | Better known as a cat poison, but large amounts cause vomiting and liver injury in dogs.
z | Fertilizer | bone meal; blood meal; compost; fertilizers; plant food | Bone and blood meal taste good to dogs, who can eat enough to upset or block the stomach.
z | Gorilla Glue | polyurethane glue; glue; expanding glue; wood glue; polyurethane adhesive | Polyurethane glue swells into a hard mass inside the stomach.
z | Mycotoxins | moldy food; tremorgenic mycotoxins; penitrem a; mold; aflatoxin; aflatoxicosis; moldy trash | Moldy food is remembered for tremors, but vomiting often comes first.
z | Metaldehyde toxicosis | metaldehyde; slug bait; snail bait | Slug bait is famous for shaking and overheating, with vomiting as an early sign.
z | Macadamia nuts | macadamia; macadamia nut; macadamia nut toxicosis | Hind limb weakness is the odd classic sign, and vomiting often accompanies it.
z | Salt toxicosis | salt; hypernatremia; play dough; seawater; salt water; saltwater; sodium toxicosis | Seawater and homemade play dough irritate the gut and raise blood sodium.
z | Antibiotics | antibiotic; doxycycline; metronidazole; amoxicillin-clavulanate; clavamox; erythromycin; amoxicillin; cephalexin; azithromycin | Doxycycline, erythromycin and others commonly upset the stomach, but the cure is rarely suspected.
z | Chemotherapy | chemo; doxorubicin; cisplatin; chemotherapy drugs; vincristine; chemotherapeutics; toceranib; palladia; carboplatin; cyclophosphamide | Cisplatin and doxorubicin are well-known emetic drugs in cancer care.
z | Opioids | opioid; morphine; hydromorphone; oxymorphone; narcotics; opiates; opiate; apomorphine | Morphine and apomorphine stimulate the chemoreceptor trigger zone, familiar from premedication.
z | Alpha-2 agonists | xylazine; dexmedetomidine; alpha 2 agonist; medetomidine; dexdomitor | Xylazine is better known for making cats vomit, but dogs do it too.
z | Digoxin | digoxin toxicity; digitalis; cardiac glycosides; digoxin toxicosis; cardiac glycoside | Poor appetite and vomiting are early hints that the dose is too high.
z | Emetics | emetic; hydrogen peroxide; ropinirole; clevor; induced vomiting; emesis induction; inducing vomiting; ipecac; syrup of ipecac; ipecac syrup; peroxide | Vomiting on purpose is easy to forget when you are listing diseases.
z | Anesthesia | general anesthesia; postoperative nausea; anesthetic; surgery; postoperative nausea and vomiting | Nausea around surgery is common, but it is seldom listed among causes.
z | Distemper | canine distemper; canine distemper virus; CDV; distemper virus | Neurologic and respiratory signs dominate memory, though the virus also attacks the gut.
z | Infectious canine hepatitis | canine adenovirus; adenovirus; canine adenovirus 1; ICH; CAV-1; CAV1 | Vaccination has made this adenovirus infection rare in many countries.
z | Coronavirus | canine coronavirus; canine enteric coronavirus; CCoV | The dog's own enteric coronavirus is usually mild and overshadowed by parvovirus.
z | Viral infection | virus; viral enteritis; viruses; rotavirus; norovirus; infection; canine rotavirus; viral disease | It is the general answer behind parvovirus, distemper and other named viruses.
z | Leptospirosis | lepto; leptospira; leptospira interrogans | Vomiting comes from the kidney and liver injury, so it is one step removed from the infection.
z | Salmonellosis | salmonella; food poisoning; raw food; raw diet; bacterial infection; bacteria; bacterial enteritis; raw meat | Raw diets raise the question, though diarrhea is usually more prominent.
z | Giardiasis | giardia | Mostly a diarrhea answer, but vomiting is reported in some dogs.
z | Roundworms | roundworm; toxocara; toxocara canis; toxascaris; ascarids; toxascaris leonina; ascarid | A heavily infected puppy may vomit up whole worms.
z | Hookworms | hookworm; ancylostoma; ancylostoma caninum | Blood loss is the usual association, so vomiting is an uncommon reason to name them.
z | Whipworms | whipworm; trichuris; trichuris vulpis; pseudo-addisons; pseudo-hypoadrenocorticism | Large bowel diarrhea is typical, and severe cases can imitate Addison's disease.
z | Tapeworms | tapeworm; dipylidium; taenia | Usually harmless passengers, but segments and mild gut upset are possible.
z | Coccidiosis | coccidia; cystoisospora; isospora | A puppy diarrhea answer first, with vomiting in heavier infections.
z | Helicobacter | helicobacter gastritis; helicobacter infection | Common in healthy dogs too, so its role in chronic gastritis is still debated.
z | Peritonitis | septic peritonitis; bile peritonitis; septic abdomen; uroperitoneum; uroabdomen; ruptured bladder; gastrointestinal perforation; GI perforation; intestinal perforation | An inflamed, leaking abdomen causes both vomiting and shock.
z | Sepsis | septicemia; endotoxemia; septic shock; bacteremia; SIRS | Inflammatory mediators act on the brain, so the source may lie far from the gut.
z | Urinary obstruction | urethral obstruction; blocked bladder; ureteral obstruction; urolithiasis; bladder stones; kidney stones; urinary blockage; urinary stones; postrenal azotemia | A blocked dog vomits because urea and potassium build up.
z | Pyelonephritis | kidney infection | Kidney infection can bring fever and vomiting, unlike a simple bladder infection.
z | Prostatitis | prostatic disease; prostatic abscess; prostate infection | Acute infection in an intact male is painful enough to cause vomiting.
z | Gallbladder mucocele | gall bladder mucocele; mucocele; gallbladder rupture | Vague vomiting in a Shetland Sheepdog should bring this thick-bile disorder to mind.
z | Bile duct obstruction | extrahepatic bile duct obstruction; EHBDO; EHBO; biliary obstruction | Jaundice is the sign people look for, but vomiting is common alongside it.
z | Gallbladder disease | gall bladder disease; biliary disease | This general answer covers infection, stones and mucocele.
z | Gallstones | cholelithiasis; gallstone; choledocholithiasis | Many are found by chance in dogs, so they come up less than in people.
z | Cholecystitis |  | Infection of the gallbladder can end in rupture and bile peritonitis.
z | Cholangitis | cholangiohepatitis | Inflamed bile ducts are more a cat diagnosis, which hides it on a dog list.
z | Portosystemic shunt | PSS; liver shunt; shunt; hepatic encephalopathy | Neurologic signs and small stature get more attention than the intermittent vomiting.
z | Lymphoma | lymphosarcoma; LSA; gastrointestinal lymphoma; GI lymphoma; intestinal lymphoma; alimentary lymphoma; gastric lymphoma | The gut form is less familiar than swollen lymph nodes, but it often causes vomiting.
z | Mast cell tumor | MCT; mast cell disease; mastocytosis; mastocytoma | Histamine from the tumor raises stomach acid, so a skin lump can cause ulcers.
z | Brain tumor | intracranial disease; brain disease; CNS disease; intracranial neoplasia; increased intracranial pressure; meningioma; neurologic disease; central nervous system disease; brain cancer; raised intracranial pressure; hydrocephalus | Raised pressure inside the skull can trigger vomiting without any gut disease.
z | Meningitis |  | Neck pain and fever lead the list, with vomiting a less expected companion.
z | Encephalitis | meningoencephalitis; GME; MUE; MUO | Inflammation near the brainstem can disturb the vomiting and balance centers.
z | Head trauma | traumatic brain injury; TBI; trauma; concussion; head injury; hit by car | Vomiting after a blow to the head suggests rising pressure or vestibular injury.
z | Colitis |  | Straining and mucus are typical, but a minority of dogs with colitis vomit as well.
z | Constipation | obstipation | Severe straining and fecal retention can make a dog vomit, which many people miss.
z | Heat stroke | heatstroke; hyperthermia; heat exhaustion; overheating; heat injury | Overheating damages the gut lining, often causing vomiting and bloody diarrhea.
z | Stress | anxiety; excitement; fear; nervousness; psychogenic vomiting | Fear and excitement act through higher brain centers, so no gut lesion is found.
z | Mesenteric volvulus | intestinal volvulus; mesenteric torsion; intestinal torsion; torsion; volvulus; twisted intestine; colonic torsion; colonic volvulus | The whole bowel twists on its root, a rare and usually fatal emergency.
z | Pyloric stenosis | pyloric hypertrophy; chronic hypertrophic pyloric gastropathy; CHPG; hypertrophic gastropathy; antral hypertrophy; hypertrophic pyloric gastropathy; pyloric mucosal hypertrophy; pylorospasm; antral pyloric hypertrophy syndrome; hypertrophic gastritis | Small, flat-faced breeds are typical, with vomiting well after a meal.
z | Delayed gastric emptying | gastroparesis; gastric hypomotility; motility disorder; gastric motility disorder; GI motility disorder; gastric stasis | Vomiting food many hours after eating is the clue to this underused diagnosis.
z | Ileus | intestinal pseudo-obstruction; functional obstruction; functional ileus; adynamic ileus; paralytic ileus; pseudo-obstruction | The gut stops moving without a physical blockage, often after surgery or severe enteritis.
z | Hypercalcemia | high calcium; high blood calcium | High calcium slows the gut and acts on the brain, but thirst is better remembered.
z | Hyperparathyroidism | primary hyperparathyroidism | Many affected dogs seem well, so vomiting is a less obvious result of its high calcium.
z | Electrolyte imbalance | electrolyte abnormalities; hyponatremia; hypokalemia; hyperkalemia; metabolic acidosis; acidosis; low potassium; electrolyte disturbance; metabolic disease | Abnormal sodium or potassium slows the gut, though it can also result from vomiting.
z | Vaccine reaction | anaphylaxis; allergic reaction; vaccine; vaccination; anaphylactic shock; hypersensitivity reaction | The gut is a target of anaphylaxis in dogs, so sudden vomiting can be the first sign.
z | Hernia | diaphragmatic hernia; incarcerated hernia; strangulated hernia; umbilical hernia; inguinal hernia; intestinal strangulation; intestinal entrapment; perineal hernia | Bowel trapped in a hernia causes obstruction, wherever the hernia lies.
z | Splenic torsion | splenic disease; spleen torsion; twisted spleen; splenic mass | A twisted spleen mostly affects large, deep-chested dogs and causes vague belly signs.
z | Eating grass | grass; ate grass; grass eating; grass ingestion | Owners often report it, although many dogs that eat grass never vomit.
z | Battery ingestion | battery; batteries; button battery; disc battery; swallowed battery; chewed battery | Leaking alkali burns the mouth and stomach, and the casing can also cause a blockage.
z | Nicotine toxicosis | nicotine; tobacco; cigarettes; cigarette butts; vape; vape juice; nicotine gum; nicotine patch | Nicotine acts on the brain's vomiting trigger within minutes, but few people think past cigarettes.
z | Corticosteroids | steroids; steroid; prednisone; prednisolone; dexamethasone; corticosteroid; glucocorticoids | Stomach irritation and ulcers are possible, especially when combined with an NSAID.
z | Campylobacteriosis | campylobacter; campylobacter jejuni | Best known for diarrhea in puppies and for spreading to people.
z | Heartworm disease | heartworm; heartworms; dirofilaria; dirofilaria immitis; caval syndrome | Coughing is the expected sign in dogs, while unexplained vomiting is more of a cat clue.
z | Urinary tract infection | UTI; bladder infection; cystitis | A simple bladder infection rarely causes vomiting unless it climbs to the kidneys.
z | Bee sting | insect sting; wasp sting; bee stings; insect bite; sting; hornet sting | Many stings, or an allergic reaction to one, can cause sudden vomiting.
z | Diabetes mellitus | diabetes; diabetic; sugar diabetes | Uncomplicated diabetics seldom vomit, so this usually means ketoacidosis or pancreatitis as well.
o | Hiatal hernia | sliding hiatal hernia; hiatus hernia | Stomach slides through the diaphragm, a problem seen in Bulldogs and other flat-faced breeds.
o | Gastroesophageal reflux | GERD; acid reflux; esophagitis; reflux; reflux esophagitis; heartburn; gastroesophageal reflux disease | It more often causes regurgitation, but reflux and vomiting feed each other.
o | Stomach worm | physaloptera; stomach worms; gastric parasites; gastric worms; physaloptera rara | Physaloptera hides in the stomach, and even one or two worms can cause chronic vomiting.
o | Ollulanus | ollulanus tricuspis | This tiny stomach worm mainly infects cats and is only rarely reported in dogs.
o | Spirocercosis | spirocerca; spirocerca lupi | Worm nodules grow in the esophagus, so regurgitation is more typical than vomiting.
o | Heterobilharziasis | heterobilharzia; heterobilharzia americana; schistosomiasis; canine schistosomiasis | A blood fluke from Gulf Coast wetlands that inflames the bowel and can raise calcium.
o | Salmon poisoning disease | salmon poisoning; neorickettsia helminthoeca; salmon; raw salmon; nanophyetus | It needs a Pacific Northwest fish, a fluke and a rickettsia, so location keeps it obscure.
o | Pythiosis | pythium; pythium insidiosum; gastrointestinal pythiosis; oomycosis; oomycete | A water mold thickens the stomach or bowel wall in young, large dogs near warm wetlands.
o | Histoplasmosis | histo; histoplasma; fungal infection; fungal disease | This fungus prefers the bowel in dogs, but few people link it to vomiting.
o | Rocky Mountain spotted fever | RMSF; rickettsia | Fever and blood vessel injury dominate, with vomiting among the less specific signs.
o | Ehrlichiosis | ehrlichia | Bleeding and low platelets come to mind long before stomach signs.
o | Tick-borne disease | tick borne disease | A broad answer, since vomiting is only a side feature of most tick infections.
o | Babesiosis | babesia | Anemia is the main event, though complicated cases can affect the gut and pancreas.
o | Leishmaniasis | leishmania; leishmaniosis | Vomiting usually reflects kidney failure in advanced cases.
o | Adenocarcinoma | gastric carcinoma; gastric adenocarcinoma; intestinal adenocarcinoma | The most common stomach cancer in dogs, but the exact tumor type is rarely named first.
o | Leiomyosarcoma |  | This smooth muscle cancer of the gut wall can also cause low blood sugar.
o | Leiomyoma | gastric leiomyoma | A benign smooth muscle tumor that can block the stomach outlet in older dogs.
o | Gastrointestinal stromal tumor | GIST | Many were once labeled smooth muscle tumors, until KIT staining separated them.
o | Hemangiosarcoma | HSA; splenic hemangiosarcoma | Collapse is the famous sign, but a bleeding splenic mass may first cause vague vomiting.
o | Hemoabdomen | ruptured spleen; splenic rupture; hemoperitoneum | Blood in the abdomen is irritating, yet pale gums and collapse steal the attention.
o | Ovarian or uterine torsion | uterine torsion; ovarian torsion | These rare twists cause severe abdominal pain in intact females.
o | Dystocia |  | Prolonged labor can make a bitch vomit, though a stuck puppy is the obvious problem.
o | Testicular torsion | torsed testicle | A retained testicle, often enlarged by a tumor, twists inside the abdomen.
o | Metritis |  | Infection soon after whelping causes systemic illness and is easily confused with pyometra.
o | Pregnancy | morning sickness; pregnant | Some bitches have a brief spell of poor appetite and vomiting about mid-pregnancy.
o | Hyperthyroidism | thyroid storm | A cat disease first; in dogs it usually means a thyroid carcinoma or excess hormone tablets.
o | Exocrine pancreatic insufficiency | EPI | Weight loss and bulky stools define it, and vomiting is only occasional.
o | Small intestinal bacterial overgrowth | SIBO; dysbiosis; gut dysbiosis | The older name survives, but most clinicians now speak of dysbiosis.
o | Congestive heart failure | heart failure; CHF; heart disease | Poor gut circulation and heart drugs both contribute, but coughing is what people recall.
o | Radiation sickness | radiation; radiation therapy | Fast-dividing gut cells are easily injured when the abdomen is irradiated.
o | Abdominal epilepsy | autonomic epilepsy; limbic epilepsy; seizures; epilepsy; seizure | A rare seizure disorder in which gut signs respond to anticonvulsants.
o | Sialadenosis | phenobarbital responsive sialadenosis; hypersialosis; phenobarbital-responsive hypersialosis; salivary gland necrosis; necrotizing sialometaplasia; sialadenitis; salivary gland infarction; phenobarbital responsive vomiting | Swollen salivary glands with gulping and vomiting can respond to phenobarbital.
o | Dysautonomia | canine dysautonomia; autonomic dysfunction; key-gaskell syndrome | Failure of the autonomic nerves stops gut movement, mostly in young rural dogs of the Midwest.
o | Immune-mediated hemolytic anemia | IMHA; hemolytic anemia; anemia | Vomiting is a surprisingly common extra sign in dogs known for being pale.
o | Snake bite | snakebite; snake envenomation; rattlesnake bite; snake venom | Local swelling is expected, while vomiting signals that venom is acting throughout the body.
o | Spider bite | black widow spider bite; black widow | Black widow venom causes muscle pain and cramping, with vomiting in some cases.
o | Envenomation | venom | The general answer that covers snakes, spiders and stinging insects.
o | Pancreatic abscess | pancreatic pseudocyst | A rare complication to consider when pancreatitis fails to improve.
o | Pancreatic cancer | pancreatic tumor; pancreatic carcinoma; pancreatic adenocarcinoma | It imitates pancreatitis and is usually advanced by the time it is found.
o | Ivermectin toxicosis | ivermectin; moxidectin; macrocyclic lactone; dewormer; dewormers; deworming; spinosad; comfortis; flea medicine; flea pill; flea and tick medication | Parasite drugs are given so routinely that their vomiting side effect is easy to overlook.
o | Amitraz toxicosis | amitraz; tick collar; mitaban | Chewing a tick collar can bring vomiting along with a slow heart and high blood sugar.
o | Essential oils | tea tree oil; melaleuca oil; pennyroyal oil; potpourri | Natural products seem harmless, so owners may not mention them.
o | Antidepressant toxicosis | SSRI; SSRIs; antidepressant; antidepressants; fluoxetine; 5-HTP; serotonin syndrome; trazodone | Excess serotonin acts on the gut as well as the brain.
o | High triglycerides | hyperlipidemia; hypertriglyceridemia; hyperlipemia; lipemia | Miniature Schnauzers are the classic breed, with vomiting even when no pancreatitis is proven.
o | Gastric polyp | gastric polyps; stomach polyp; polyp; polyps | A benign growth can hang over the stomach outlet, but most are found by accident.
o | Cryptosporidiosis | cryptosporidium; crypto | Mostly a cause of watery diarrhea in young or weakened dogs.
o | E. coli infection | E coli; escherichia coli; colibacillosis | It lives in healthy dogs too, so proving that it caused the illness is hard.
o | Pericardial effusion | cardiac tamponade; tamponade | Dogs with sudden tamponade often vomit before they collapse, which can mislead the first history.
o | Intestinal adhesions | adhesions; intestinal stricture; stricture; scar tissue | Scarring after surgery can narrow or trap the bowel months later.
q | Gastrinoma | zollinger-ellison syndrome; zollinger ellison; gastrin-secreting tumor; hypergastrinemia; APUDoma | This rare pancreatic tumor pours out gastrin, so the stomach makes too much acid and ulcerates.
x | Megaesophagus | regurgitation; regurgitating; vascular ring anomaly; persistent right aortic arch | That causes regurgitation, a passive event without abdominal effort, rather than vomiting.
x | Maropitant | cerenia; ondansetron; zofran; metoclopramide; famotidine | That is used to stop vomiting.
`),
  prompt("cat-breed", "A cat breed", "Any breed on a cat registry or breed list counts, including rare, new and extinct ones.", `
h | Siamese | siamese cat; modern siamese; meezer; seal point siamese; blue point siamese; chocolate point siamese; lilac point siamese; flame point siamese | Its blue eyes, dark points and loud voice make it one of the most recognized cats.
h | Persian | persian cat; traditional persian; doll face persian; teacup persian; chinchilla; chinchilla persian; silver persian; peke-face persian; long haired persian; persian longhair | The flat face and long coat are instantly familiar, and vets link it to polycystic kidneys.
h | Maine Coon | maine coon cat; coon cat; maine coons; mainecoon; main coon; maine cat | A giant, friendly American cat that vets also know for heart disease.
h | Bengal | bengal cat | Its spotted, wild-looking coat from leopard cat ancestry makes it a common first thought.
h | Ragdoll | ragdoll cat; rag doll; ragdolls; rag doll cat | Known for going limp when picked up, it is one of the most popular pedigreed cats.
p | Sphynx | hairless cat; hairless; sphinx; canadian sphynx; canadian hairless; sphynx cat; sphinx cat; sphynxes; sphinx hairless | The hairless cat is the breed everyone reaches for when they want an unusual one.
m | Scottish Fold | scottish fold longhair; highland fold; fold; scottish fold cat; coupari; scottish folds | The folded ears come from a cartilage defect that also causes painful joint disease.
m | Russian Blue | archangel cat; archangel blue; russian | A plush silver-blue coat and green eyes make this quiet cat easy to recall.
m | Abyssinian | aby; abyssinian cat; abys | Its ticked coat is distinctive, and vets connect it with several inherited diseases.
m | Himalayan | colorpoint persian; himmy; himalayan cat; colourpoint persian; himalayan persian | A Persian with Siamese points, so some registries treat it as a Persian color division.
m | Manx | manx cat; tailless cat | Taillessness makes it memorable, along with the spinal defects that can come with the gene.
m | British Shorthair | british blue; brit; british short hair; BSH | The round-faced blue version is well known, more so in Britain than in America.
m | American Shorthair | american short hair; ASH | Easily confused with the ordinary domestic shorthair, but this one has a pedigree.
m | Norwegian Forest Cat | norwegian forest; wegie; skogkatt; norsk skogkatt; norwegian; forest cat; norwegian forest cats | A big, long-coated Scandinavian cat that is often mistaken for a Maine Coon.
m | Birman | sacred cat of burma; sacred birman | White gloves on a pointed cat set it apart, but many people mix it up with the Burmese.
m | Burmese | burmese cat; american burmese; european burmese | A solid, glossy brown cat remembered by vets for low-potassium muscle disease.
m | Devon Rex | devon; poodle cat | Huge ears and a short wavy coat give it a pixie look.
m | Cornish Rex | cornish | Its tightly waved coat lacks guard hairs, giving a greyhound-like outline.
m | Munchkin | munchkin cat; dwarf cat; sausage cat; munchkin longhair; munchkins | Short legs from a dwarfing gene make it famous and controversial.
m | Savannah | savannah cat; ashera; ashera cat | A cross with the serval that is subject to ownership laws in some places.
m | Siberian | siberian forest cat; siberian cat; moscow semi-longhair | Russia's long-haired cat is often promoted as easier on allergy sufferers.
m | Bombay | bombay cat | Bred in Kentucky to look like a miniature black panther.
m | Exotic Shorthair | exotic; exotic short hair; exotic longhair; exotics | Essentially a short-haired Persian, sharing the flat face and its breathing problems.
z | Oriental Shorthair | oriental; oriental short hair; OSH; foreign shorthair | A Siamese body in hundreds of color patterns, but less known outside cat shows.
z | Oriental Longhair | british angora; mandarin | The long-coated sister of the Oriental Shorthair is easy to forget.
z | Rex | rex cat | A general name for several curly-coated breeds, most often the Cornish and Devon.
z | Tonkinese | tonk; tonkinese cat | A Siamese and Burmese cross with aqua eyes, familiar mainly to cat enthusiasts.
z | Balinese | balinese cat; longhaired siamese; long-haired siamese | A long-haired Siamese that has no actual connection to Bali.
z | Egyptian Mau | mau | One of the few naturally spotted domestic cats, and noted for its speed.
z | Turkish Angora | angora; ankara cat; ankara kedisi | This old, silky breed was once merged into Persian breeding programs.
z | Turkish Van | van; van cat; turkish vankedisi; swimming cat | Color on the head and tail only, plus a reputation for liking water.
z | Somali | somali cat; longhaired abyssinian; long-haired abyssinian | The long-haired Abyssinian is named for a neighbor of Abyssinia rather than its origin.
z | Ocicat | oci | It looks like an ocelot but was bred entirely from domestic cats.
z | Ragamuffin | ragamuffin cat; liebling | A Ragdoll offshoot that comes in more colors and is overshadowed by its parent.
z | Japanese Bobtail | japanese bobtail longhair | The beckoning lucky cat figurine is often said to depict this breed.
z | American Bobtail | american bobtail shorthair | A shaggy, short-tailed American breed that is easily confused with the Pixie-bob.
z | Bobtail |  | A general name covering the American, Japanese, Kurilian and other short-tailed breeds.
z | American Curl | curl; american curl longhair | Its ears curl backward, the opposite of the Scottish Fold's.
z | American Wirehair | wirehair | One barn kitten in New York founded this springy-coated breed in 1966.
z | British Longhair | lowlander; british long hair; highland straight | The fluffy version of the British Shorthair is not recognized separately everywhere.
z | Chartreux | chartreuse cat; carthusian cat | France's blue cat is often mistaken for a Russian Blue or British Shorthair.
z | Havana Brown | havana; swiss mountain cat; chestnut foreign shorthair | A rich chocolate cat developed from Siamese breeding, and now quite rare.
z | Selkirk Rex | selkirk; selkirk rex longhair | The curly breed with a sheep-like coat started with a Montana shelter kitten.
z | LaPerm | la perm; dalles laperm; laperm shorthair | Curly-coated and developed from an Oregon barn cat, it is less known than other rexes.
z | Snowshoe | snowshoe cat; silver laces | White feet on a Siamese-patterned cat explain the name, but it remains uncommon.
z | Singapura | singapura cat; drain cat; kucinta | One of the smallest cat breeds, named for the Malay word for Singapore.
z | Korat | si-sawat | This silver-tipped blue cat from Thailand is a traditional symbol of good luck.
z | Cymric | longhaired manx; manx longhair; long-haired manx | A long-haired Manx whose name comes from the Welsh word for Wales.
z | Javanese | colorpoint longhair | Its name has been used for different long-haired Siamese-type cats, which adds confusion.
z | Colorpoint Shorthair | colorpoint; color point shorthair | Siamese-type cats in point colors beyond the four traditional ones.
z | Pixie-bob | pixie bob; pixiebob; pixie-bob longhair | Looks like a bobcat, but genetic testing has not supported wild ancestry.
z | Burmilla | burmilla longhair | It began with an accidental mating between a Burmese and a Chinchilla Persian in 1981.
z | Nebelung | longhaired russian blue | A long-haired cat of Russian Blue type whose name recalls the German word for mist.
z | Toyger | toyger cat | Bred to resemble a toy tiger, using striped domestic cats and Bengals.
z | Peterbald | petersburg sphynx | A slender, often hairless breed developed in St. Petersburg.
z | Chausie | jungle cat hybrid | A jungle cat hybrid that is less familiar than the Bengal or Savannah.
z | European Shorthair | european; celtic shorthair | Continental Europe's native house cat, developed into a formal breed in Scandinavia.
o | Donskoy | don sphynx; don hairless; russian hairless; russian donskoy | Its hairlessness is dominant, unlike the recessive gene of the Sphynx.
o | Sokoke | sokoke forest cat; khadzonzo; african shorthair | This tabby comes from a coastal forest in Kenya and is rarely seen elsewhere.
o | Khao Manee | diamond eye; khao plort; diamond eye cat | A white Thai cat, often with odd-colored eyes, that was little seen abroad until recently.
o | Kurilian Bobtail | kuril islands bobtail; kurilian; kuril bobtail; curilsk bobtail | A pompom-tailed cat from islands north of Japan.
o | Australian Mist | spotted mist | Developed in Sydney from Burmese, Abyssinian and domestic cats.
o | Minuet | napoleon; minuet cat; napoleon cat | Formerly called the Napoleon, it combines Munchkin legs with a Persian coat.
o | Thai | wichien maat; wichienmaat; old-style siamese; traditional siamese; applehead siamese; old style siamese | The older, rounder-headed type of Siamese has its own name in some registries.
o | Highlander | highlander shorthair; highland lynx | Curled ears and a short tail give this new American breed a wild look.
o | Serengeti | serengeti cat | It imitates a serval's long legs and spots without using serval blood.
o | Neva Masquerade | colorpoint siberian; siberian colorpoint | The colorpoint form of the Siberian counts as a separate breed in some registries.
o | Asian | asian shorthair; malayan; asian group | A British group of cats of Burmese type in non-Burmese colors.
o | Tiffanie | asian semi-longhair; asian longhair | The semi-longhaired member of the British Asian group.
o | Chantilly-Tiffany | chantilly; tiffany; foreign longhair; chantilly tiffany | A silky chocolate cat of uncertain origin that is now considered extinct.
o | German Rex | prussian rex | Its curl comes from the same gene as the Cornish Rex, but it kept a separate name.
o | Bambino | bambino cat | A hairless, short-legged cross of the Sphynx and Munchkin.
o | Dwelf |  | It combines short legs, hairlessness and curled ears from three different breeds.
o | Elf | elf cat | This cross pairs the bare skin of the Sphynx with the curled ears of the American Curl.
o | Kinkalow |  | A cross that joins Munchkin legs to American Curl ears.
o | Skookum | lamerm | A short-legged curly cat made by crossing the Munchkin and LaPerm.
o | Lambkin | lambkin dwarf; nanus rex | A dwarf cat with a lamb-like coat inherited from the Selkirk Rex.
o | Genetta | genetta cat | An experimental dwarf cat bred to resemble the African genet.
o | Minskin |  | Short legs and sparse hair on the points, developed in Boston from several breeds.
o | Ukrainian Levkoy | levkoy | Nearly hairless with folded ears, it is mainly known in Ukraine and Russia.
o | Aegean | aegean cat | Greece's own cat breed descends from the island cats of the Cyclades.
o | Arabian Mau |  | A desert cat of the Arabian Peninsula that is easily confused with the Egyptian Mau.
o | Aphrodite's Giant | cyprus cat; aphrodite giant; aphrodite; cypriot cat; saint helens cat; cyprus aphrodite; cyprus; cyprus shorthair | A large cat developed from the natural cats of Cyprus.
o | Brazilian Shorthair | pelo curto brasileiro | Brazil's first internationally recognized breed grew out of its street cats.
o | Dragon Li | chinese li hua; li hua; li hua mao; chinese li hua mao; china li hua | A broken-striped brown tabby regarded as China's native breed.
o | California Spangled | california spangled cat; spangle | A spotted cat famously launched through a Neiman Marcus Christmas catalog.
o | Caracat | caracal hybrid | A rare hybrid of the caracal and Abyssinian.
o | Foreign White |  | A white cat of Siamese type, and in Britain part of the Oriental family.
o | Foldex | exotic fold; foldex cat | A Canadian cross between the Exotic Shorthair and Scottish Fold.
o | Kanaani | kanaani cat; canaani | Developed in Israel to resemble the African wildcat.
o | Karelian Bobtail |  | A short-tailed cat from the Lake Ladoga region, separate from the Kurilian.
o | Mekong Bobtail | thai bobtail | A kinked, short-tailed colorpoint cat developed in Russia from Southeast Asian cats.
o | Korean Bobtail |  | A naturally short-tailed cat of Korea that is little known abroad.
o | Korn Ja | konja | A small, slim black cat of Thailand, described in old cat poems.
o | Suphalak | thong daeng | A reddish-brown Thai cat so rare that it was once feared lost.
o | Thai Lilac | thai blue point; thai lilac point | A lilac-colored relative of the Korat, recognized separately by some registries.
o | Toybob | toy bob; skif-thai-toy-don | One of the smallest cats, a kinked-tailed miniature breed from Russia.
o | Oriental Bicolor | oriental bicolour | An Oriental cat with white markings that some registries list separately.
o | Ojos Azules |  | Blue eyes in a cat of any color set it apart, but breeding ended over genetic defects.
o | Raas | raas cat; busok | A solid-colored cat from the small Indonesian island of the same name.
o | Russian White | russian black; russian tabby | White, black and tabby versions of the Russian Blue were developed in Australia.
o | York Chocolate | york | A long-haired brown cat from a New York farm that has nearly disappeared.
o | Jianzhou cat | jianzhou | A natural Chinese breed that takes its name from a city in Sichuan.
o | Sam Sawet |  | A solid-colored version of the traditional Thai cat.
o | Seychellois | seychellois shorthair; seychellois longhair | A mostly white, pointed cat of Oriental type created in Britain.
o | Bramble | bramble cat | A rough-coated experimental cross involving the Peterbald and Bengal.
o | Desert Lynx |  | A bobcat-like experimental cat that contributed to the Highlander.
o | Jungle Curl |  | An experimental hybrid with curled ears and jungle cat ancestry.
o | Cheetoh | cheetoh cat | A large, spotted cross of the Bengal and Ocicat.
o | Ussuri | ussuri cat; ussuri ginger cat | A Russian cat from the Amur region, said to have leopard cat ancestry.
o | Tennessee Rex |  | A curly coat with a satin sheen appeared in Tennessee kittens in 2004.
o | Ural Rex |  | A wavy-coated Russian breed from the Yekaterinburg area.
o | Cashmere | cashmere bengal; longhair bengal | The long-haired Bengal is recognized under this name by some registries.
o | Mandalay | mandalay cat | Developed in New Zealand from accidental crosses of Burmese and domestic cats.
o | Safari | safari cat; geoffroy's cat hybrid | A rare hybrid of the domestic cat and South America's Geoffroy's cat.
o | Scottish Straight |  | The straight-eared littermates of Scottish Folds are registered separately in some places.
o | Mexican Hairless | aztec cat; new mexican hairless | An extinct hairless cat known mainly from a pair in New Mexico around 1902.
o | American Polydactyl | polydactyl; polydactyl cat; hemingway cat | Extra toes are a trait in many cats, but one experimental breed was built around them.
o | Alpine Lynx | american lynx | A white, bobtailed experimental breed intended to look like a lynx.
o | American Ringtail | ringtail | This cat curls its tail over its back, unlike almost any other breed.
o | Australian Tiffanie |  | Developed separately from the British cat that has a nearly identical name.
o | Classicat | jungala | A New Zealand cat of Ocicat type with a swirled classic tabby coat.
o | Kucing Malaysia | malaysian cat | Malaysia's own developing breed, whose name simply means Malaysian cat.
o | Mojave Spotted | mojave spotted cat | A spotted, extra-toed experimental cat with Bengal and desert cat ancestry.
o | Owyhee Bob | mountain bob | A colorpoint experimental breed made by mixing Siamese and Manx cats.
o | Pantherette |  | Intended to look like a small black leopard, using dark Bengal lines.
o | Tasman Manx |  | Curly coats that appeared in Manx cats of Australia and New Zealand.
o | Bristol | bristol cat | A round-eared American experimental breed that disappeared after most of its cats proved infertile.
o | Ceylon | ceylon cat; celonese | A ticked natural breed of Sri Lanka that was taken up by Italian breeders.
o | Anatolian | anatoli; anatolian cat; anatolian shorthair; turkish shorthair | A short-haired relative of the Turkish Van that few registries list.
q | Lykoi | werewolf cat; wolf cat; lykoi cat; werewolf | Changes in the Hairless gene give this cat its patchy roan coat and werewolf nickname.
x | Domestic shorthair | DSH; domestic longhair; DLH; domestic; domestic mediumhair; DMH; moggy; mixed breed; house cat; domestic short hair; domestic long hair; domestic medium hair; alley cat; barn cat | That means a cat of mixed or unknown ancestry, not a breed.
x | Tabby | calico; tortoiseshell; tortie; tuxedo; orange tabby; black cat; tuxedo cat; tabby cat; calico cat; ginger; torbie; orange; orange cat; white cat; bicolor; tortie point; flame point; seal point; blue point; smoke; tortoise shell; tiger cat | That is a coat color or pattern seen in many breeds.
x | Bobcat | lynx; serval; ocelot; caracal; tiger; lion; cheetah; leopard; jaguar; cougar; wildcat; african wildcat; panther; sand cat; leopard cat | That is a wild cat species, not a domestic breed.
`),
  prompt("animal-antibiotic", "An antibiotic used in animals", "Any drug that acts against bacteria, in any animal or by any route. Generic names, brand names and drug classes count.", `
h | Amoxicillin | amoxi; amoxi-tabs; amoxi-drop; amoxil; biomox; amoxicillin trihydrate; robamox; amox | The pink liquid most owners recognize, and a first-line choice for many simple infections.
h | Amoxicillin-clavulanate | clavamox; augmentin; amoxi-clav; synulox; clavulanic acid; amoxicillin clavulanic acid; co-amoxiclav; clavulanate; amoxiclav; noroclav; clavacillin; amoxicillin and clavulanic acid; clav; potentiated amoxicillin; amoxicillin clavulanate potassium; clavulin; clavaseptin; kesium; amox-clav; amox clav | Clavamox is on nearly every small animal pharmacy shelf.
h | Penicillin | penicillin G; procaine penicillin; pen G; procaine penicillin G; penicillin G procaine; benzathine penicillin; PPG; penicillins; pen; penicillin V; potassium penicillin; bicillin; penicillin G benzathine; K pen; penicillin G potassium; dual pen; benzylpenicillin | The original antibiotic is still injected daily in horses and livestock.
h | Doxycycline | doxy; vibramycin; doxirobe; ronaxan; vibravet; doxycycline hyclate | The go-to name for tick-borne disease, so it comes to mind quickly.
p | Enrofloxacin | baytril; enro; enroflox; baytril otic; baytril 100; enroflox 100; enrofloxacin otic; enroquin; quellaxcin; enromed | Baytril was developed for animals, which makes it the signature veterinary antibiotic.
m | Cephalexin | keflex; rilexine; cefalexin; rilexine chewables; therios; cefaseptin; ceporex | A workhorse for dog skin infections, usually given as capsules or chews.
m | Metronidazole | flagyl; metro; metrogel | Long tied to diarrhea and anaerobic infections in small animal practice.
m | Cefovecin | convenia | Convenia is the long-acting injection chosen when a cat will not take pills.
m | Clindamycin | antirobe; cleocin; clinda; clintabs; clindrops; clinsol | Think of tooth abscesses, bone infection and toxoplasmosis.
m | Oxytetracycline | LA-200; LA200; liquamycin; terramycin; duramycin; oxytet; biomycin; noromycin; tetradure; LA 300; bio-mycin; noromycin 300; oxytetracycline hydrochloride | Farm vets know it as LA-200, a staple injection in cattle.
m | Tetracycline | tetracyclines; tetracycline hydrochloride; panmycin; achromycin | The parent name of the class is known to all, though its relatives are used more.
m | Gentamicin | gent; garamycin; gentocin; genta; gentamycin; garasol; gentaved; gentamicin sulfate; mometamax; otomax; genesis; gentamicin spray; easotic; tri-otic; vetro-gen; gentaglyde; gentamicin otic | Common in ear, eye and equine use, with kidney damage as the famous drawback.
m | Trimethoprim-sulfa | TMS; SMZ-TMP; TMP-SMX; trimethoprim-sulfamethoxazole; trimethoprim sulfadiazine; tribrissen; bactrim; SMZs; equisul; equisul-SDT; septra; ditrim; uniprim; sulfatrim; SMZ TMP; sulfamethoxazole-trimethoprim; TMPS; TMP sulfa; trimethoprim sulfa; TMZ; SMZ; potentiated sulfonamide; potentiated sulfonamides; tucoprim; co-trimoxazole; trimethoprim-sulfadoxine; trivetrin; borgal; di-trim; SXT; TMP-SMZ; TMP-SDZ; TMP | Usually shortened to TMS or SMZ, it is a horse practice favorite given by mouth.
m | Ceftiofur | naxcel; excenel; excede; spectramast; ceftiflex; excenel RTU; spectramast LC; spectramast DC; ceftiofur crystalline free acid; CCFA; ceftiofur sodium; ceftiofur hydrochloride | Naxcel and Excede are familiar in food animals and horses but not in small animal clinics.
m | Marbofloxacin | zeniquin; marbo; marbocyl; aurizon; forcyl; marboquin | A once-daily veterinary relative of enrofloxacin, sold as Zeniquin.
m | Ampicillin | polyflex; amp; ampi; ampicillin trihydrate; ampicillin sodium; omnipen; penbritin; princillin | An injectable hospital standby that is often overshadowed by amoxicillin.
m | Azithromycin | zithromax; azithro; z-pak; z pack | Better known as the human Z-Pak, but used in cats and foals too.
m | Chloramphenicol | chlor; chloromycetin; viceton; duricol; anacetin | Remembered for the glove warning, because it can rarely cause aplastic anemia in people.
m | Tylosin | tylan; tylosin tartrate; tylosin phosphate; tylovet | A livestock drug that small animal vets also use for chronic diarrhea.
m | Florfenicol | nuflor; aquaflor; claro; osurnia; resflor; norfenicol; florvio; paqflor; nuflor gold; resflor gold | Nuflor treats cattle pneumonia, and the drug also appears in long-acting dog ear products.
m | Tulathromycin | draxxin; increxxa; draxxin KP; tulissin; tulaven; macrosyn; arovyn; tulieve; rexxolide; draxxin 25 | Draxxin is a single-shot treatment for respiratory disease in cattle and pigs.
m | Cefazolin | ancef; kefzol; cephazolin | The standard intravenous dose before surgery, so surgeons think of it first.
m | Cephalosporins | cephalosporin; cephs; third generation cephalosporin; first generation cephalosporin; fourth generation cephalosporin; second generation cephalosporin | This class name covers everything from cephalexin to ceftiofur.
m | Fluoroquinolones | fluoroquinolone; quinolone; quinolones | The class is known for cartilage injury in young animals and eye toxicity in cats.
m | Sulfonamides | sulfa; sulfa drugs; sulfas; sulfonamide; sulfa drug; triple sulfa; sulphonamides | Among the oldest synthetic antibacterials, remembered in dogs for dry eye and allergic reactions.
m | Neomycin | neo; biosol; neomix; neomycin sulfate; neo-poly-dex; neomed; neo-sol; tresaderm; neo-predef; neopredef; forte topical; tritop | Mostly seen in creams, ear drops and livestock drinking water.
z | Ciprofloxacin | cipro; ciloxan | A human drug that dogs absorb unpredictably by mouth, so vets often choose others.
z | Orbifloxacin | orbax; posatex | A veterinary fluoroquinolone that many know only from the Posatex ear product.
z | Pradofloxacin | veraflox; pradalex | A newer veterinary drug with better reach against anaerobes than older fluoroquinolones.
z | Danofloxacin | advocin; A180; advocin 180 | A cattle fluoroquinolone that small animal vets rarely meet.
z | Difloxacin | dicural | Once sold for dogs as Dicural, it has faded from most pharmacies.
z | Ofloxacin | ocuflox | Usually met as an eye drop for corneal ulcers.
z | Levofloxacin | levaquin | A human fluoroquinolone that appears only occasionally on veterinary prescriptions.
z | Moxifloxacin | vigamox | A later-generation eye drop saved for difficult corneal infections.
z | Cefpodoxime | simplicef; cefpoderm; cefpodoxime proxetil; vantin; cefpo | Simplicef offers once-daily dosing for dogs, a point easily forgotten beside cephalexin.
z | Cefadroxil | cefa-tabs; cefa-drops; cefatabs; duricef; cefa-cure | Very similar to cephalexin, but its veterinary brands have come and gone.
z | Cephapirin | cefa-lak; cefa-dri; today; tomorrow; metricure; cefalak; cefapirin; today and tomorrow | Dairy vets know it as the mastitis tubes named Today and Tomorrow.
z | Cefquinome | cobactan; cephaguard | A fourth-generation cephalosporin made for animals, but not approved in the United States.
z | Ceftriaxone | rocephin | A human hospital drug with occasional use in foals and small animals.
z | Cefoxitin | mefoxin | Chosen before bowel surgery because it covers anaerobes better than cefazolin.
z | Cefotaxime | claforan | Reaches the brain and spinal fluid, which makes it an option for neonatal meningitis.
z | Ceftazidime | fortaz | Reptile vets value its long dosing interval and activity against Pseudomonas.
z | Lincomycin | lincocin; lincomix; linco; L-S 50; lincomycin-spectinomycin; linco-spectin; linco spectin | Safe enough in pigs and dogs, but dangerous to the gut of horses and rabbits.
z | Lincosamides | lincosamide | The class name behind clindamycin, lincomycin and pirlimycin.
z | Pirlimycin | pirsue | Found only in mastitis tubes, so few outside dairy practice would name it.
z | Erythromycin | gallimycin; erythro; erythro-200; erythromast | Now remembered as much for moving the gut along as for killing bacteria.
z | Clarithromycin | biaxin | Paired with rifampin for Rhodococcus pneumonia in foals.
z | Tilmicosin | micotil; pulmotil; hymatil; pulmotil AC; tilcomed | Micotil is notorious because accidental injection can kill a person.
z | Gamithromycin | zactran | A single-dose cattle macrolide sold as Zactran and often confused with its rivals.
z | Tildipirosin | zuprevo | Zuprevo is another one-shot cattle macrolide with a hard-to-spell generic name.
z | Tylvalosin | aivlosin; acetylisovaleryltylosin | A swine macrolide given in feed or water, sold as Aivlosin.
z | Macrolides | macrolide | A class many can list by example but fewer name directly.
z | Rifampin | rifampicin; rifadin | It turns urine and tears orange and is nearly always paired with another drug.
o | Rifamycins | rifamycin | This is the family name for rifampin and its relatives.
o | Rifaximin |  | Stays mostly in the gut and is sold for animals in some countries.
z | Amikacin | amiglyde; amiglyde-V; amikin; caniglide; amikacin sulfate; amifuse E | An aminoglycoside favored in foals, joints and resistant Gram-negative infections.
z | Aminoglycosides | aminoglycoside | The class is best remembered for injuring kidneys and hearing.
z | Streptomycin | strep; dihydrostreptomycin; pen-strep; pen strep; penstrep | Historic partner of penicillin in combined injections, and now much less used.
z | Tobramycin | tobrex; tobra | Usually an eye drop in animals, though it can be given by injection.
z | Kanamycin | kantrim; amforol; kantrex | An older aminoglycoside once common in veterinary products and now rarely stocked.
z | Spectinomycin | adspec; spectam; spectogard; spectoguard | Often combined with lincomycin for livestock, so it seldom gets named alone.
z | Apramycin | apralan | Developed for scours in pigs and poultry, and seldom seen elsewhere.
z | Chlortetracycline | aureomycin; CTC; pennchlor; chlormax; aureo; aureo S 700 | The first tetracycline discovered lives on mostly as a livestock feed medication.
z | Minocycline | minocin; mino; arestin | It gained attention as a substitute when doxycycline ran short.
z | Tiamulin | denagard; tiamutin; tiamulin hydrogen fumarate | A pig drug that can be deadly when mixed with ionophore feeds.
z | Sulfadimethoxine | albon; di-methox; dimethox; SDM; sulfasol; sulfamed-G; bactrovet | Albon is better known for treating coccidia than for bacterial infections.
z | Ormetoprim-sulfadimethoxine | primor; rofenaid; sulfadimethoxine-ormetoprim; ormetoprim; romet; romet-30 | Primor works like trimethoprim-sulfa but is a less familiar combination.
z | Sulfamethazine | sulmet; sustain III; sulfadimidine; sulfa-max; supra sulfa; sulfamezathine | A cattle bolus drug with a long history of residue concerns in pigs.
z | Sulfadiazine | silver sulfadiazine; silvadene; SSD; SSD cream; silver sulfadiazine cream; flamazine; thermazene | Most familiar as silver sulfadiazine, the white burn and wound cream.
z | Sulfasalazine | azulfidine; salazopyrin | Used mainly for colitis, because gut bacteria split it into a sulfa and an anti-inflammatory.
z | Triple antibiotic ointment | triple antibiotic; BNP; BNP ointment; neo poly bac ointment; trioptic; trioptic-P; trioptic-S; vetropolycin; triple antibiotic eye ointment; neo-poly-bac; BNP with hydrocortisone; neosporin | Combines bacitracin, neomycin and polymyxin B in a familiar first aid tube.
z | Bacitracin | BMD; bacitracin methylenedisalicylate; bacitracin zinc; albac; baciferm; zinc bacitracin; bacitracin zinc ointment | Too toxic to inject routinely, so it stays in ointments and animal feeds.
z | Polymyxin B | polymyxin; polymixin B; surolan; polymyxins; polysporin; polymixin; poly B; polytrim; maxitrol | Found in eye and ear products, and used in horses to bind endotoxin.
z | Mupirocin | bactroban; muricin; mupirocin ointment; centany | An ointment reserved for staph skin infections, including some resistant ones.
z | Fusidic acid | fusidate; fucithalmic; isathal; fucidin; fuciderm; canaural; sodium fusidate; isaderm | Common in eye and skin products abroad but not marketed in the United States.
z | Imipenem | primaxin; imipenem-cilastatin | A last-line hospital drug, so good stewardship keeps it uncommon.
z | Meropenem | merrem | Easier to give than imipenem, but still reserved for culture-proven resistant infections.
z | Carbapenems | carbapenem | The class name signals drugs of last resort in human medicine.
o | Glycopeptides | glycopeptide | Vancomycin's class is rarely discussed in animal practice.
z | Beta-lactams | beta lactam; beta-lactam; b-lactam; beta lactam antibiotics | A broad umbrella for penicillins, cephalosporins and carbapenems.
z | Vancomycin | vanco; vancocin | Famous in people, but discouraged in animals to protect its usefulness.
z | Nitrofurantoin | macrodantin; macrobid; furadantin | It concentrates in urine, which limits it to bladder infections.
z | Ampicillin-sulbactam | unasyn; sulbactam | Unasyn is an injectable relative of amoxicillin-clavulanate used in hospitals.
z | Ticarcillin | timentin; ticar; ticarcillin-clavulanate; ticillin | Once infused into mares' uteruses, but supply has since dwindled.
z | Piperacillin | zosyn; piperacillin-tazobactam; pip-tazo; pip tazo; tazobactam | Used with tazobactam for severe hospital infections, mostly from human stock.
z | Cloxacillin | orbenin; dry-clox; boviclox; orbenin DC; dari-clox; dariclox; dry clox; cloxacillin benzathine; ampiclox | A dry cow mastitis tube is where most vets meet it.
z | Dicloxacillin | dynapen | Resists staph penicillinase, but cephalexin has largely replaced it.
o | Oxacillin | antistaphylococcal penicillin | Best known today from lab reports that screen for methicillin resistance.
z | Virginiamycin | stafac; V-max; vmax; founderguard; founder guard; eskalin | A feed drug that some horse vets use to reduce hindgut acidosis.
z | Monensin | rumensin; coban | Cattle feeders know it well, while horse owners know it as a deadly feed error.
z | Ionophores | ionophore | Feed additives that act on gut bacteria and coccidia, so many forget they are antibiotics.
z | Lasalocid | bovatec; avatec | An ionophore for cattle and poultry that is overshadowed by monensin.
o | Narasin | skycis; monteban | A poultry and pig feed ionophore known mostly to production vets.
o | Salinomycin | sacox; bio-cox | A poultry coccidia drug that is highly toxic to horses.
o | Laidlomycin | cattlyst | An ionophore approved only for feedlot cattle, so it is easily missed.
o | Maduramicin |  | A poultry-only ionophore that few people outside that industry meet.
z | Carbadox | mecadox; quinoxaline | A pig feed drug under long FDA scrutiny over cancer-causing residues.
z | Panalog | animax; quadritop; derma-vet; dermalone; entederm; panolog; nystatin-neomycin-thiostrepton-triamcinolone | An old four-ingredient ear and skin ointment, valued as much for its steroid as its antibiotics.
o | Ronidazole | belga; ronida; ridzol | Its niche is a single parasite, Tritrichomonas in cats, so it is rarely called an antibiotic.
o | Tinidazole | tindamax; fasigyn | A longer-acting cousin of metronidazole borrowed from human medicine.
o | Ornidazole |  | This nitroimidazole is used in some countries but is seldom seen in North America.
o | Nitroimidazoles | nitroimidazole | The class of metronidazole, banned from use in US food animals.
o | Dimetridazole | emtryl | An old turkey blackhead treatment that was withdrawn over residue concerns.
o | Nitrofurans | nitrofuran | A class prohibited in US food animals because of cancer concerns.
o | Furazolidone | furox; topazone | Once a common gut and poultry drug, and now mostly a memory.
o | Nitrofurazone | furacin; furazone; fura-zone; NFZ; nitrofurazone ointment; NFZ puffer | The yellow wound dressing horse owners call Furacin.
o | Avilamycin | kavault; surmax; inteprity | Approved to reduce diarrhea in weaned pigs and used only in feed.
o | Bambermycins | bambermycin; flavomycin; gainpro; flavophospholipol; moenomycin | A feed antibiotic with no human equivalent, known mainly to nutritionists.
o | Novobiocin | albadry; albadry plus; albamix; albamycin; delta albaplex | Appears in older mastitis tubes and on lab disks that identify staph.
o | Hetacillin | hetacin; hetacin-K | Turns into ampicillin in the body, and is found only in a mastitis tube.
o | Hygromycin B | hygromix; hygromycin | A feed antibiotic that was used mainly against worms in pigs and chickens.
o | Valnemulin | econor | A pig drug from the same family as tiamulin, licensed in Europe.
o | Pleuromutilins | pleuromutilin | Tiamulin's class was used in animals decades before people.
o | Retapamulin | altabax | A human skin ointment that vets only rarely prescribe.
o | Colistin | polymyxin E; colistimethate; first guard; colistimethate sodium | Critical for resistant human infections, so farm use is increasingly restricted.
o | Spiramycin | rovamycin; stomorgyl | Sold with metronidazole for dental infections in Europe but not in the United States.
o | Linezolid | zyvox | A last-resort human drug for resistant staph and enterococci.
o | Fosfomycin | monurol | An old drug brought back for stubborn urinary infections in dogs.
o | Paromomycin | humatin; parofor; gabbrovet; aminosidine | More often mentioned for cryptosporidia and leishmania than for bacteria.
o | Framycetin | neomycin B; soframycin | Hidden in ear drops abroad, and nearly the same drug as neomycin.
o | Thiamphenicol |  | A chloramphenicol relative without the aplastic anemia risk, used in some countries.
o | Phenicols | phenicol; amphenicol; amphenicols | The small class of chloramphenicol and florfenicol, whose name is not widely used.
o | Cefoperazone | pathocef | Encountered abroad as a mastitis tube.
o | Cefuroxime | spectrazol; cefuroxime axetil | A second-generation cephalosporin that vets meet mainly in eye surgery and mastitis tubes.
o | Cefotetan | cefotan | A relative of cefoxitin, used less often for anaerobic infections.
o | Cephamycins | cephamycin | The precise name for cefoxitin's group, usually lumped with cephalosporins.
o | Cefepime | maxipime | A fourth-generation human drug studied in foals and dogs.
o | Cephalonium | cefalonium; cepravin | A dry cow and eye ointment antibiotic sold in the United Kingdom.
o | Cefixime | suprax | An oral human cephalosporin with little everyday veterinary use.
o | Cephalothin | cefalotin | One of the first cephalosporins, now remembered mainly on susceptibility panels.
o | Aztreonam | azactam; monobactam | The only common monobactam, very rarely needed in animals.
o | Penethamate | mamyzin; penethamate hydriodide | A penicillin salt designed to concentrate in the udder.
o | Carbenicillin | geocillin | An early drug against Pseudomonas that newer penicillins replaced.
o | Sulfaquinoxaline | sul-Q-nox; sulquin; SQ | A poultry coccidia sulfa that can also cause bleeding by blocking vitamin K.
o | Sulfachlorpyridazine | vetisulid; prinzone; sulfachloropyridazine | A calf scours sulfa that few people have used.
o | Sulfathiazole |  | An early sulfa that survives mostly in older combination products.
o | Sulfamerazine |  | Once approved for trout, which makes it a fish medicine footnote.
o | Sulfamethoxazole |  | The human half of SMZ-TMP is rarely named by itself.
o | Sulfadoxine |  | Paired with trimethoprim in livestock injections sold outside the United States.
o | Trimethoprim | proloprim; primsol | Almost always given with a sulfa, so its solo name is easily missed.
o | Sarafloxacin | saraflox | A poultry fluoroquinolone withdrawn in the United States over resistance.
o | Ibafloxacin | ibaflin | A European veterinary fluoroquinolone that never became widely known.
o | Norfloxacin | noroxin | An early human fluoroquinolone that newer ones have largely replaced.
o | Gatifloxacin | zymar | This human eye drop is used only occasionally in animals.
o | Oxolinic acid |  | An early quinolone still used for farmed fish in some countries.
o | Tigecycline | tygacil; glycylcycline | A tetracycline relative reserved for resistant human infections.
o | Josamycin |  | An old macrolide group with regional veterinary use in Asia and Europe.
o | Amphomycin |  | A forgotten ingredient of an older kanamycin skin ointment.
o | Daptomycin | cubicin | A last-line human drug tried only in exceptional animal cases.
o | Avoparcin |  | A growth promoter banned in Europe after links to vancomycin-resistant bacteria.
o | Teicoplanin |  | Vancomycin's close cousin has almost no veterinary role.
o | Dapsone | sulfone | An antibacterial sulfone that vets use more for unusual skin disease.
o | Methenamine | methenamine hippurate; hiprex; methenamine mandelate | Releases formaldehyde in acidic urine, so some call it an antiseptic instead.
o | Isoniazid | INH | A tuberculosis drug more familiar to vets as a cause of seizures.
o | Ertapenem | invanz | A long-acting human carbapenem with almost no veterinary track record.
o | Methicillin | meticillin | No longer used as a drug, but its name survives in MRSA.
o | Nafcillin | nafpenzal | A staph penicillin that dairy vets may recognize from an old mastitis tube.
o | Flucloxacillin | floxacillin | A British staple for human staph infections, seldom met in American practice.
o | Olaquindox |  | A pig growth promoter related to carbadox and banned in the European Union.
o | Semduramicin | aviax | A chicken-only coccidia ionophore known mainly to poultry vets.
o | Ipronidazole |  | An old turkey blackhead drug from the metronidazole family, now off the market.
o | Cefaclor | ceclor | A human oral cephalosporin that is rarely reached for in animals.
o | Cephradine | cefradine; velosef | An early oral relative of cephalexin that has mostly disappeared.
o | Cephaloridine | cefaloridine | An early injectable cephalosporin dropped because of kidney damage.
o | Cefacetrile | cephacetrile | A cephalosporin used in mastitis tubes in some countries.
o | Cefdinir | omnicef | A human pediatric favorite that vets seldom prescribe.
o | Ceftaroline | teflaro | A human cephalosporin notable for reaching MRSA, so animal use is discouraged.
o | Sulfanilamide |  | An early sulfa remembered for a 1937 poisoning disaster that led to stronger US drug law.
o | Sulfaethoxypyridazine |  | An older cattle and pig sulfa that has largely dropped out of use.
o | Sulfabromomethazine |  | A forgotten cattle bolus sulfa from the middle of the last century.
o | Sulfisoxazole | gantrisin; sulfafurazole | A fast-acting human sulfa that also appears on lab susceptibility panels.
o | Sulfacetamide | bleph-10 | An eye drop sulfa from human medicine.
o | Sulfamethizole |  | An older urinary sulfa that was once combined with tetracycline for pets.
o | Nalidixic acid | neggram | The first quinolone, from which the fluoroquinolones descend.
o | Flumequine |  | An early quinolone used in farm animals and fish in some countries.
o | Kitasamycin | leucomycin | A macrolide feed drug used for pigs and poultry in parts of Asia.
o | Oleandomycin |  | An old macrolide once added to poultry and pig feed.
o | Carbomycin |  | One of the earliest macrolides, formerly used in chickens.
o | Efrotomycin |  | An obsolete feed additive for pigs that few people have heard of.
o | Ethambutol | myambutol | A human tuberculosis drug sometimes borrowed for mycobacteria in birds.
o | Pyrazinamide |  | A human tuberculosis drug that animals almost never receive.
o | Doripenem |  | A human carbapenem that never found a real place in animal care.
o | Gramicidin | tyrothricin; neosporin ophthalmic | It replaces bacitracin in some triple antibiotic eye drops.
o | Nisin | wipe out; nisin wipes | A natural peptide used in teat wipes for dairy cows and better known as a food preservative.
q | Thiostrepton |  | Few can name it, yet it is one of the four ingredients in Animax and similar ear and skin ointments, beside nystatin, neomycin and triamcinolone.
x | Ketoconazole | fluconazole; itraconazole; terbinafine; miconazole; clotrimazole; nystatin; griseofulvin; amphotericin B; lime sulfur | That treats fungal infection, not bacteria.
x | Ivermectin | fenbendazole; praziquantel; pyrantel; panacur; ponazuril; toltrazuril; amprolium | That treats parasites, not bacteria.
x | Chlorhexidine | povidone iodine; betadine; iodine; hydrogen peroxide; bleach; alcohol; benzoyl peroxide; chlorhex; vetericyn; hypochlorous acid; manuka honey | That is an antiseptic or disinfectant, not an antibiotic.
x | Acyclovir | famciclovir; remdesivir; oseltamivir; molnupiravir; GS-441524 | That is an antiviral.
`),
  prompt("horse-lameness-cause", "A cause of lameness in horses", "Any limb, the back or pelvis. Bone, joint, soft tissue, muscle, nerve and hoof problems all count.", `
h | Laminitis | founder; acute laminitis; chronic laminitis; support limb laminitis; laminar inflammation; inflammation of the laminae; coffin bone rotation; rotation of the coffin bone; sinking coffin bone; sinker; distal phalanx rotation; endocrinopathic laminitis; rotated coffin bone; dropped sole; founders; foundered; chronic founder; white line separation | The painful, warm-footed horse leaning back on its heels is the picture most people start with.
h | Hoof abscess | foot abscess; abscess; subsolar abscess; sole abscess; pus in the foot; gravel; hoof abscesses; foot infection; hoof infection; solar abscess; submural abscess; abscessed foot | It can make a sound horse three-legged overnight, so it is an early check for sudden severe lameness.
h | Arthritis | osteoarthritis; degenerative joint disease; DJD; OA; joint disease; joint inflammation; arthritic joint; traumatic arthritis; joint pain; osteoarthrosis | Wear in overworked joints is an everyday reason for a stiff or lame horse.
h | Fracture | fractures; broken leg; broken bone; condylar fracture; slab fracture; pelvic fracture; cannon bone fracture; coffin bone fracture; P3 fracture; olecranon fracture; splint bone fracture; sesamoid fracture; chip fracture; bone fracture; pastern fracture; navicular fracture; carpal fracture; third metacarpal fracture; proximal phalanx fracture; tibial fracture; radius fracture; femoral fracture; carpal slab fracture; knee chip; bone chip; P1 fracture; radial fracture; navicular bone fracture; humeral fracture; scapular fracture; avulsion fracture; tibial tuberosity fracture; distal phalanx fracture; carpal chip fracture; osteochondral fracture; breakdown injury; catastrophic breakdown; osteochondral fragment; fractured leg; patellar fracture; talus fracture; tarsal fracture; accessory carpal bone fracture; coffin fracture; proximal sesamoid fracture; tibia fracture; vertebral fracture; tibial crest fracture; hock fracture; shoulder fracture; elbow fracture; hip fracture; ulnar fracture; fractured pelvis; fractured cannon bone; compound fracture; cannon fracture; long pastern fracture; short pastern fracture; P2 fracture; middle phalanx fracture; fractured splint bone; biaxial sesamoid fracture; third carpal bone fracture; fracture fragment | Racehorse breakdowns keep broken bones near the front of everyone's mind.
p | Navicular syndrome | navicular; navicular disease; podotrochlosis; podotrochlitis; podotrochlear syndrome; caudal heel pain; heel pain; palmar foot pain; navicular bursitis; navicular degeneration; caudal heel syndrome; palmar heel pain; navicular bone degeneration; podotrochleosis | The famous front-foot diagnosis in Quarter Horses is what many reach for to sound knowledgeable.
m | Stone bruise | sole bruise; bruised sole; hoof bruise; bruised foot; bruising; foot bruise; corn; corns; bruise; subsolar bruise; hoof bruising; bruised hoof | Rocky ground and thin soles explain many short, mild lamenesses that owners simply wait out.
m | Suspensory desmitis | suspensory ligament injury; suspensory ligament desmitis; suspensory injury; proximal suspensory desmitis; PSD; suspensory ligament strain; torn suspensory; suspensory; suspensory branch desmitis; high suspensory; suspensory tear; suspensory ligament tear; suspensory desmopathy; proximal suspensory desmopathy; suspensory strain; inflammation of the suspensory ligament | Sport horse vets see this constantly, but it takes some anatomy to name.
m | Bowed tendon | tendonitis; tendinitis; tendon injury; superficial digital flexor tendonitis; SDFT tendonitis; bow; tendon strain; tendon tear; SDF tendonitis; deep digital flexor tendonitis; DDFT tendonitis; SDFT injury; DDFT injury; tendinopathy; bowed tendons; superficial digital flexor tendinitis; SDF tear; DDF tendonitis; deep digital flexor tendinopathy; SDFT lesion; tendon; tendonosis; tendinosis; torn tendon; DDFT tear; SDFT tear; superficial digital flexor tendinopathy; deep digital flexor tendinitis; SDF tendinitis; flexor tendonitis; flexor tendinitis; strained tendon; DDFT; SDFT; superficial digital flexor tendon injury; deep digital flexor tendon injury | A swollen flexor tendon behind the cannon is a classic racetrack injury.
m | Osteochondrosis | OCD; osteochondritis dissecans; developmental orthopedic disease; DOD; osteochondrosis dissecans; stifle OCD; hock OCD | Faulty cartilage development mostly shows up as swollen joints in young, fast-growing horses.
m | Bone spavin | hock arthritis; spavin; distal tarsal osteoarthritis; distal hock joint arthritis; tarsitis; jack spavin; hock osteoarthritis; tarsal osteoarthritis; osteoarthritis of the hock; arthritis of the hock; juvenile spavin; occult spavin; distal tarsitis; hock pain; sore hocks | Horsemen know this old name for arthritis in the lower hock joints.
m | Ringbone | pastern arthritis; high ringbone; pastern osteoarthritis; proximal interphalangeal joint osteoarthritis; PIPJ osteoarthritis; articular ringbone; arthritis of the pastern | New bone around the pastern or coffin joint feels like a ring, which gives it its name.
m | Septic arthritis | joint infection; joint ill; septic joint; infected joint; infectious arthritis; navel ill; synovial sepsis; bacterial arthritis; polyarthritis; septic synovitis; septic foal; neonatal septic arthritis | An emergency that rivals a fracture for severe lameness, especially in newborn foals.
m | Puncture wound | nail in foot; street nail; penetrating wound; nail in hoof; nail puncture; stepped on a nail; foot puncture; hoof puncture; penetrating hoof wound; penetrating injury; penetrating foreign body; septic navicular bursitis; foreign body; solar puncture; nail | A nail near the frog can reach the navicular bursa, so depth matters more than size.
m | Splints | popped splint; splint; splint bone exostosis; metacarpal exostosis; splint bone inflammation; blind splint; splint bone exostoses; splint exostosis; splint periostitis | Young horses in early training form this bony lump beside the cannon bone.
m | Poor shoeing | hot nail; close nail; nail bind; bad shoeing; shoeing problem; improper shoeing; quicked; improper trimming; poor trimming; farrier error; nail prick; trimmed too short; bad farrier; lost shoe; thrown shoe; sprung shoe; overtrimming; loose shoe; shoeing; shoeing problems; farrier problem | A nail driven too close hurts within days, yet farrier problems are not on every disease list.
m | Trauma | injury; kick; kick wound; laceration; wound; kicked; blunt trauma; wounds; wire cut; heel bulb laceration; lacerations; contusion; pasture injury; hematoma; degloving injury; degloving wound; soft tissue trauma | Horses kick and tangle with fences, which makes injury a broad but valid answer.
m | Tying up | exertional rhabdomyolysis; rhabdomyolysis; azoturia; monday morning disease; RER; recurrent exertional rhabdomyolysis; myositis; myopathy; muscle disease; ER; tying-up; muscle cramps; set fast; muscle cramping; myofibrillar myopathy; MFM; MIM; GBED; equine rhabdomyolysis syndrome; muscle inflammation | Cramped hindquarter muscles look like lameness, although people file it under muscle disease.
m | Muscle strain | pulled muscle; muscle injury; muscle tear; torn muscle; muscle soreness; muscle pain; sore muscles; strain; gluteal strain; gluteal myositis | Common in sport horses but hard to prove, so it is often a diagnosis of exclusion.
m | Stringhalt | australian stringhalt; springhalt; equine reflex hypertonia; string halt | The sudden, exaggerated snatch of the hind limb is odd enough to be memorable.
m | Upward fixation of the patella | locking stifle; locked stifle; UFP; intermittent upward fixation of the patella; delayed patellar release; patellar locking; sticky stifle; locked patella; locking patella; stifle lock; sticking stifle; delayed patella release; IUFP; upward fixation of patella; upward patellar fixation; dorsal patellar fixation; patellar fixation | The mechanism that lets horses doze standing can catch and lock the hind limb.
m | White line disease | seedy toe; onychomycosis; hoof wall separation; stall rot; hollow foot; hoof wall separation disease | Crumbling behind the hoof wall is common, but it causes pain only once support is lost.
m | Thrush | frog infection; hoof thrush; frog rot; sulcus infection | Everyone knows the smell, yet it causes lameness only when deep tissue is reached.
m | Hoof crack | quarter crack; toe crack; hoof cracks; sand crack; cracked hoof; quarter cracks; heel crack; hoof wall crack; split hoof; grass crack; bar crack | Many cracks are harmless, so people may not think of the painful, unstable ones.
m | Cellulitis | lymphangitis; big leg; limb swelling; staph cellulitis; ulcerative lymphangitis; fat leg disease; fat leg; monday morning leg; skin infection; septic cellulitis; milk leg; leg infection | A suddenly huge, hot, painful limb may be mistaken for a broken one.
m | Hoof imbalance | poor hoof balance; long toe low heel; underrun heels; conformation; poor conformation; broken back hoof pastern axis; negative palmar angle; negative plantar angle; unbalanced hooves; sheared heels; contracted heels; contracted heel; conformational defects; conformational fault; collapsed heels; low heels | Shape and balance strain joints over time, an underlying cause rather than a dramatic diagnosis.
m | Stifle injury | meniscal tear; stifle disease; cruciate ligament injury; meniscus tear; stifle arthritis; stifle osteoarthritis; meniscal injury; cranial cruciate ligament rupture; patellar ligament desmitis; middle patellar ligament desmitis; gonitis; gonarthrosis; patellar ligament injury; collateral ligament injury of the stifle; chondromalacia; stifle pain; stifle lameness; sore stifle; torn meniscus; cruciate tear; stifle strain; osteoarthritis of the stifle; meniscal damage; ACL tear; stifle soreness | This complex joint is a frequent hind limb source but needs imaging to pin down.
m | Back pain | sore back; back soreness; back problems; back injury; spinal disease; thoracolumbar pain; cold back | It shows as a stiff, short stride and is often blamed on the saddle.
m | Infection | bacterial infection; infected wound; infected leg | A general answer that covers infected joints, bones, tendon sheaths and feet.
z | Sacroiliac disease | SI joint pain; sacroiliac desmitis; sacroiliac injury; sacroiliac joint disease; hunter's bump; sacroiliac strain; sacroiliac pain; sacroiliac osteoarthritis; SI pain; SI disease; SI joint injury; sacroiliac luxation; sacroiliac ligament injury; sacroiliac dysfunction; pelvic pain; sacroiliac joint injury; sacroiliitis | Poor performance and a weak canter are vaguer clues than an obvious limp.
z | Kissing spines | overriding dorsal spinous processes; impinging dorsal spinous processes; ORDSP; kissing spine; supraspinous ligament desmitis; overriding spinous processes; baastrup disease; facet arthritis | Back pain alters hind limb action, but most people think of rideability first.
z | Subchondral bone cyst | bone cyst; subchondral cystic lesion; osseous cyst-like lesion; stifle cyst; medial femoral condyle cyst; osseous cyst like lesion; SCL; OCLL; SBC; subchondral cyst; cystic lesion; bone cysts; stifle bone cyst; subchondral bone disease; subchondral bone pain; subchondral bone cysts; subchondral bone injury; subchondral lucency; cyst; pedal bone cyst | Found under joint cartilage, classically on the inside of a young horse's stifle.
z | Bucked shins | dorsal metacarpal disease; shin soreness; sore shins; bucked shin; stress fracture; stress fractures; saucer fracture; fatigue fracture; dorsal cortical fracture; bone stress injury; metacarpal periostitis; periostitis; maladaptive bone remodeling; stress reaction; dorsal metacarpal periostitis; shin splints; tibial stress fracture; humeral stress fracture; pelvic stress fracture; metacarpal stress fracture; cannon stress fracture; bucked shin complex | A young Thoroughbred's cannon bone reacts to speed work before it has adapted.
z | Carpitis | knee arthritis; popped knee; carpal osteoarthritis; carpal synovitis; carpal arthritis; osteoarthritis of the carpus | Inflamed knees and fetlocks are mostly racetrack language.
z | Synovitis | joint effusion; capsulitis; joint swelling; swollen joint; synovitis capsulitis; villonodular synovitis; windpuffs; wind puffs; windgalls; wind galls; articular windgalls; chronic proliferative synovitis; proliferative synovitis; articular effusion | Joint lining inflammation comes before arthritis, so many people skip straight to the later stage.
z | Tenosynovitis | digital sheath tenosynovitis; tendon sheath infection; annular ligament syndrome; septic tenosynovitis; thoroughpin; annular ligament constriction; tendon sheath inflammation; palmar annular ligament desmitis; carpal canal syndrome; carpal sheath tenosynovitis; tarsal sheath tenosynovitis; carpal tunnel syndrome; annular ligament desmitis; tendon sheath effusion; digital flexor tendon sheath tenosynovitis; manica flexoria tear; carpal sheath effusion; infected tendon sheath; plantar annular ligament desmitis | The sheath around a tendon swells separately from the tendon, a distinction easily missed.
z | Check ligament desmitis | inferior check ligament desmitis; accessory ligament desmitis; check ligament injury; ALDDFT desmitis; check ligament strain; check ligament; accessory ligament of the deep digital flexor tendon desmitis; superior check ligament desmitis; proximal check ligament desmitis; distal check ligament desmitis; check ligament tear; inferior check desmitis | Swelling here is easily mistaken for a flexor tendon injury.
z | Desmitis | ligament injury; collateral ligament injury; collateral ligament desmitis; sprain; coffin joint collateral ligament desmitis; impar ligament injury; distal sesamoidean ligament desmitis; ligament sprain; torn ligament; ligament tear; desmopathy; ligament strain; collateral ligament desmopathy; straight sesamoidean ligament desmitis; oblique sesamoidean ligament desmitis; impar ligament desmitis; ligament rupture; intersesamoidean ligament desmitis; soft tissue injury; collateral ligament desmitis of the coffin joint; sprained ligament; impar ligament; collateral ligament | MRI revealed many small ligament injuries in the foot that once went unnamed.
z | Bursitis | bicipital bursitis; trochanteric bursitis; whorlbone disease; capped hock; capped elbow; calcaneal bursitis; shoe boil; olecranon bursitis; cunean bursitis; septic bursitis; intertubercular bursitis; carpal hygroma; hygroma; infected bursa; cunean tendon bursitis; fistulous withers; brucella; brucellosis; supraspinous bursitis | Swollen bursae over elbow and hock often look worse than they feel.
z | Pedal osteitis | septic pedal osteitis; osteitis of the coffin bone; coffin bone osteitis; pedal bone osteitis; coffin bone infection; distal phalanx osteitis; sequestrum of the coffin bone; infected coffin bone; coffin bone sequestrum; coffin bone inflammation | Inflammation of the coffin bone is a radiographic diagnosis with a debated meaning.
z | Osteomyelitis | bone infection; sequestrum; septic osteitis; physeal infection; septic physitis; bone sequestrum; osteitis; bone sequestra; infected bone; sequestra; septic osteomyelitis | Dead or infected bone keeps a leg wound draining long after it should have healed.
z | Physitis | epiphysitis; growth plate inflammation; physeal dysplasia; growth plate disease; big knees; growing pains; growth plate injury; physeal fracture; salter-harris fracture; salter harris fracture; inflammation of the growth plate | Hourglass-shaped fetlocks or knees point to trouble in a growing foal.
z | Flexural deformity | contracted tendons; contracted tendon; tendon contracture; flexural deformities; knuckling; flexural limb deformity; contracture; congenital contracted tendons; contracted foal syndrome; flexor contracture; arthrogryposis; tendon laxity; flexor tendon laxity; cocked ankles; knuckled over; ballerina foal; DDFT contracture | Mostly a foal problem, in which the limb cannot straighten fully.
z | Sidebone | side bone; sidebones; ossified collateral cartilages; ossification of the collateral cartilages; ossified lateral cartilage; side bones; ossification of the ungual cartilages; ossified cartilages | Usually a harmless finding, so it should be blamed only after other causes are excluded.
z | Canker | hoof canker; hypertrophic pododermatitis; proliferative pododermatitis; pododermatitis; equine canker; chronic hypertrophic pododermatitis | Cauliflower-like frog tissue is most associated with draft horses.
z | Keratoma | keratomas; hoof tumor; horn tumor; hoof keratoma; keratinous tumor | A benign horn mass inside the hoof can press on the coffin bone and cause repeat abscesses.
z | Osteochondral disease of the palmar metacarpus | traumatic osteochondrosis; POD; palmar osteochondral disease; palmar osteochondral disease of the fetlock; overload arthrosis; palmar metacarpal disease | Repeated racing load bruises the bone at the back of the fetlock.
z | Curb | long plantar ligament desmitis; plantar ligament desmitis; curby hock; plantar ligament injury; plantar desmitis | Swelling below the point of the hock may cause lameness early and only a blemish later.
z | Sesamoiditis | sesamoid bone inflammation; proximal sesamoiditis; sesamoid osteitis; inflammation of the sesamoids | Inflamed ligament attachments behind the fetlock are seen most in young racehorses.
z | Joint luxation | dislocation; luxation; subluxation; hip luxation; patellar luxation; coxofemoral luxation; dislocated hip; dislocated joint; fetlock luxation; shoulder luxation; lateral patellar luxation; pastern subluxation; luxated patella; dislocated patella; tarsal luxation; pastern luxation; hip dislocation; dislocated shoulder; dislocated fetlock; hock luxation; stifle luxation | Horses more often break bones than dislocate joints, except in ponies and foals.
z | Hip disease | hip dysplasia; hip arthritis; coxitis; hip osteoarthritis; round ligament rupture; coxofemoral arthritis; coxofemoral osteoarthritis; hip pain; coxofemoral joint disease; hip injury | Deep muscle hides this joint, and it is an uncommon source in full-size horses.
z | Shoulder disease | shoulder osteoarthritis; shoulder lameness; shoulder OCD; shoulder dysplasia; shoulder arthritis; glenoid dysplasia; shoulder pain; shoulder injury; scapulohumeral osteoarthritis | Owners often blame the shoulder, but true shoulder lameness is unusual.
z | Fibrotic myopathy | ossifying myopathy; scarred hamstring; hamstring injury; semitendinosus tear; semitendinosus injury; muscle fibrosis; fibrotic hamstring; semitendinosus fibrosis | Scar tissue in the hamstrings makes the foot slap down, a mechanical rather than painful gait.
z | Peroneus tertius rupture | ruptured peroneus tertius; reciprocal apparatus rupture; rupture of the peroneus tertius; torn peroneus tertius; fibularis tertius rupture; peroneus tertius tear | The hock extends while the stifle stays bent, a sign that no other injury copies.
z | Gastrocnemius rupture | ruptured gastrocnemius; achilles tendon rupture; gastrocnemius disruption; gastrocnemius tendinitis; gastrocnemius tear; gastrocnemius tendonitis; common calcaneal tendon rupture | A dropped hock follows, most often in foals after a difficult birth.
z | Common digital extensor tendon rupture | ruptured common digital extensor tendon; ruptured extensor tendon; extensor tendon rupture; extensor tendon laceration; rupture of the common digital extensor tendon; common digital extensor rupture | Newborn foals show a soft swelling over the knee and may knuckle forward.
z | Biceps brachii tendinitis | bicipital tendonitis; biceps tendonitis; bicipital tendinitis; biceps tendinitis; biceps brachii tendonitis; biceps tendinopathy | The tendon over the point of the shoulder is an unusual source of forelimb pain.
z | Nerve injury | radial nerve paralysis; radial nerve injury; femoral nerve paralysis; peripheral nerve injury; radial paralysis; brachial plexus injury; neuropathy; nerve damage; peroneal nerve paralysis; radial nerve paresis; brachial plexus avulsion; femoral neuropathy; neuropathic pain; radial neuropathy; nerve paralysis; tibial nerve injury; sciatic nerve injury; radial nerve damage; radial nerve palsy; neuritis | Paralysis looks like lameness, but the limb fails from weakness rather than pain.
z | Shivers | shivering; equine shivering; shiverers | Trembling, lifted hind limbs when backing are typical in tall horses.
z | Equine protozoal myeloencephalitis | EPM; sarcocystis neurona; protozoal myelitis | Asymmetric weakness can pass for an obscure lameness until a neurologic exam is done.
z | Lyme disease | borreliosis; borrelia burgdorferi; borrelia | Shifting lameness is often blamed on it, although proof is difficult in horses.
z | Aortoiliac thrombosis | aorto-iliac thrombosis; iliac thrombosis; saddle thrombus; femoral artery thrombosis; thromboembolism; vascular thrombosis; aortic iliac thrombosis; arterial thrombosis; thrombosis; aortoiliofemoral thrombosis; aortoiliacofemoral thrombosis | Lameness appears with exercise and fades with rest because blood flow falls short.
z | Clostridial myositis | clostridial myonecrosis; malignant edema; gas gangrene; injection site abscess; muscle abscess; injection reaction; injection site reaction; internal abscess; clostridial infection; clostridium; vaccine reaction; myonecrosis; infectious myositis | Infection deep in muscle often follows an injection or a wound.
z | Anesthetic myopathy | postanesthetic myopathy; triceps myopathy; post-anesthetic myopathy; compartment syndrome; myoneuropathy; post anesthetic neuropathy; postanesthetic neuropathy; downer myopathy | Heavy muscles can be damaged while a horse lies on an operating table.
z | Scratches | pastern dermatitis; mud fever; greasy heel; grease heel; cracked heels; equine pastern dermatitis; dew poisoning; heel dermatitis; chronic progressive lymphedema; mud rash | Skin sores on the pastern seem trivial but become painful when cracked and infected.
z | Solar overload | sore feet; flat feet; thin soles; thin sole; sole pain; foot soreness; foot pain; hoof pain; barefoot soreness; sole pressure; flat footed; sore footed | A flat, thin-soled foot hurts on hard ground without any abscess or fracture.
z | Cancer | neoplasia; tumor; hemangiosarcoma; synovial hemangioma; squamous cell carcinoma of the hoof; soft tissue sarcoma | Bone tumors are far rarer in horses than in dogs, so this ranks low.
z | Degenerative suspensory ligament desmitis | DSLD; ESPA; equine systemic proteoglycan accumulation; dropped fetlocks | Slow, two-sided suspensory breakdown is best known in Peruvian Pasos.
z | Polysaccharide storage myopathy | PSSM; PSSM1; PSSM2; EPSM; polysaccharide storage myopathy type 1 | Quarter Horses and drafts store abnormal muscle sugar and tie up with light work.
z | Hyperkalemic periodic paralysis | HYPP; impressive syndrome | The famous Impressive line disease causes trembling and weakness more than a true limp.
z | Selenium or vitamin E deficiency | selenium deficiency; white muscle disease; vitamin E deficiency; nutritional myopathy; nutritional myodegeneration; nutritional muscular dystrophy | Stiff, weak foals in selenium-poor regions are the usual patients.
z | Wobbler syndrome | wobblers; wobbler; cervical stenotic myelopathy; cervical vertebral stenotic myelopathy; CVSM; cervical vertebral malformation; CSM; equine wobbler syndrome; CVM; cervical cord compression | A compressed neck cord causes clumsy limbs that riders may describe as lameness.
z | Neurologic disease | spinal cord disease; ataxia; spinal ataxia; spinal cord injury; incoordination; neurological disease | Weakness and poor coordination are easily confused with pain until a neurologic exam is done.
z | Neck arthritis | neck pain; cervical arthritis; cervical facet arthritis; cervical osteoarthritis; articular process joint osteoarthritis; neck osteoarthritis; sore neck; arthritis of the neck | Pinched nerves low in the neck can cause a puzzling forelimb lameness.
z | Club foot | clubfoot; club feet; club-foot | An upright hoof usually reflects contracture of the deep flexor tendon unit in a growing horse.
z | Angular limb deformity | angular limb deformities; valgus; varus; crooked legs; knock knees; carpal valgus; fetlock varus | Crooked foal legs load joints unevenly, often without pain at first.
z | Osselets | fetlock arthritis; fetlock osteoarthritis; fetlock synovitis; fetlockitis; ankle arthritis; fetlock osselets; fetlock joint arthritis; osteoarthritis of the fetlock; green osselets; fetlock pain | Racetrack slang for an inflamed, thickened front of the fetlock.
z | Bog spavin | tarsocrural effusion; hock swelling; hock effusion; swollen hock | A soft hock swelling is a sign of joint trouble inside and may not cause any limp.
z | Pigeon fever | corynebacterium pseudotuberculosis; dryland distemper; pectoral abscess; triceps abscess; axillary abscess; false strangles | Deep abscesses in the chest or axilla can make a western horse very lame.
z | Tendon rupture | ruptured tendon; severed tendon; tendon laceration; cut tendon | The angle of the fetlock or toe shows which tendon has failed.
z | Osteosarcoma | bone cancer; bone tumor; bone neoplasia | Dogs get this often, but horses rarely do, and usually in the jaw instead of a limb.
z | Melanoma | hoof melanoma; melanomas | Gray horses carry many skin melanomas, but few of them ever cause lameness.
z | Hoary alyssum toxicosis | hoary alyssum; berteroa incana | A weed in midwestern hay that causes fever, swollen legs and sometimes laminitis.
z | Bone bruise | bone contusion; bone marrow lesion; bone edema; bone marrow edema; bone oedema | Routine radiographs miss it, so it went largely unrecognized before MRI.
z | Elbow disease | elbow arthritis; elbow osteoarthritis; elbow injury; elbow pain; arthritis of the elbow | The elbow is a rare source of lameness and one of the last joints most people block.
z | Osteoarthritis of the coffin joint | coffin joint arthritis; coffin joint osteoarthritis; distal interphalangeal joint osteoarthritis; DIPJ osteoarthritis; coffin joint synovitis; coffin joint inflammation; coffin joint pain; low ringbone | Blocks of the foot overlap, so it is easily confused with navicular pain.
o | Quittor | necrosis of the collateral cartilage; infected collateral cartilage; collateral cartilage infection; chondral necrosis; necrosis of the ungual cartilage; cartilage necrosis | Pus drains above the coronary band from infected cartilage, once common in work horses.
o | Osteochondroma | supracarpal exostosis; carpal exostosis; radial osteochondroma; hereditary multiple exostosis; exostosis; multiple cartilaginous exostoses; distal radial physeal exostosis; bone spur; bone spurs; osteophytes; hereditary multiple exostoses; radial exostosis | A bony spur above the knee pokes the flexor tendon inside its sheath.
o | Hypertrophic osteopathy | marie's disease; hypertrophic pulmonary osteopathy; HPO; hypertrophic osteoarthropathy | New bone on the limbs can be driven by a mass far away in the chest.
o | Enostosis-like lesion | enostosis; bone islands; panosteitis; enostosis-like lesions | Hot spots within long bones came to light mainly through nuclear bone scans.
o | Coronary band dystrophy | coronitis; coronary band injury; coronary band disease; hoof avulsion; hoof wall avulsion; pemphigus foliaceus; coronary band inflammation; coronary band laceration; hoof slough; sloughed hoof; coronary band abscess; overreach injury; overreach | Damage where the hoof grows is easy to overlook when attention goes to the sole.
o | Fluorosis | fluoride toxicosis; chronic fluoride toxicosis; fluoride poisoning | Excess fluoride adds painful new bone and mottles the teeth.
o | Selenium toxicosis | selenosis; alkali disease; chronic selenium poisoning; excess selenium | The hoof can crack around its full width in areas with selenium-rich plants.
o | Nutritional secondary hyperparathyroidism | big head; bran disease; big head disease; hyperparathyroidism; miller's disease; osteodystrophia fibrosa; bighead; NSH; calcium deficiency; nutritional hyperparathyroidism; fibrous osteodystrophy | Too much phosphorus weakens the skeleton, with swollen facial bones as the better-known sign.
o | Silicate associated osteoporosis | bone fragility disorder; bone fragility syndrome; osteoporosis; silicosis; silicate-associated osteoporosis; SAO; bone fragility; pulmonary silicosis | Horses inhaling certain California dusts can develop bowed shoulder blades and fragile bones.
o | Black walnut toxicosis | black walnut; black walnut shavings; black walnut bedding; juglans nigra | Bedding that contains this wood causes laminitis within a day or so.
o | Anaplasmosis | anaplasma; anaplasma phagocytophilum; equine granulocytic anaplasmosis; ehrlichiosis | Fever and swollen legs dominate, but some infected horses are stiff and reluctant to move.
o | Grain overload | carbohydrate overload; endotoxemia; retained placenta; corticosteroids; steroid laminitis; steroid-induced laminitis; grass founder; lush pasture | It harms the feet by setting off laminitis, so it sits one step back from the limp.
o | Endocrine disease | equine metabolic syndrome; EMS; PPID; cushing's disease; pituitary pars intermedia dysfunction; insulin dysregulation; insulin resistance; hyperinsulinemia; hyperinsulinemic laminitis; equine cushing's disease; metabolic syndrome; obesity; cushings | High insulin damages the laminae, a link that is easy to forget when the horse is simply sore.
o | Purpura hemorrhagica | equine infarctive hemorrhagic syndrome; vasculitis; infarctive purpura; limb edema; streptococcal myositis; immune mediated vasculitis | Inflamed vessels swell the legs, most famously some weeks after strangles.
o | Tetanus | lockjaw; clostridium tetani | Early stiffness may be read as lameness before the third eyelid gives it away.
o | Inguinal or testicular pain | orchitis; testicular torsion; schirrous cord; castration infection; castration complication; infected castration; funiculitis; scirrhous cord; mastitis | Soreness between the hind limbs shortens the stride without any limb disease.
o | Mechanical lameness | adhesions; scar tissue; scarring; ankylosis; non-painful lameness; gait restriction; adhesion; joint fusion; arthrofibrosis | Some horses limp because motion is restricted, not because anything hurts.
o | Tick or insect bite | snake bite; snakebite; spider bite; rattlesnake bite; insect bite; bee sting; envenomation; tick bite | A bitten limb swells and hurts, but it is rarely put on a lameness list.
o | Calcinosis circumscripta | tumoral calcinosis; calcinosis | Firm mineral lumps near the stifle seldom hurt but occasionally affect movement.
o | Atypical myopathy | seasonal pasture myopathy; maple seed toxicosis; box elder toxicosis; box elder; hypoglycin A | Box elder or sycamore maple seeds destroy muscle, so weakness and dark urine overshadow lameness.
o | Immune-mediated myositis | IMM; MYHM; immune myositis; myosin heavy chain myopathy | Topline muscle melts away quickly in Quarter Horses that carry an MYH1 variant.
o | Equine motor neuron disease | EMND | Shifting weight and trembling come from dying motor nerves after a long lack of vitamin E.
o | Luxation of the superficial digital flexor tendon | superficial digital flexor tendon luxation; SDFT luxation; slipped hock tendon; SDF luxation; displaced SDFT | The tendon slips off the point of the hock and snaps back and forth.
o | Equine viral arteritis | EVA; viral arteritis | Swollen, sore legs come with fever and red eyes, so few file it under lameness.
q | Sweeney | suprascapular neuropathy; suprascapular nerve injury; suprascapular nerve paralysis; sweeny; shoulder sweeney; slipped shoulder; suprascapular nerve damage; shoulder atrophy; suprascapular paralysis; shoulder slip; suprascapular nerve; suprascapular nerve palsy | Damage to the suprascapular nerve wastes the shoulder muscles. It was once linked to ill-fitting harness collars in draft horses.
x | Roaring | recurrent laryngeal neuropathy; laryngeal hemiplegia; heaves; choke; EIPH | That affects the airway or throat, not the way a horse moves.
x | Cribbing | windsucking; weaving; stall walking | That is a stall habit, not a cause of lameness.
x | Chestnut | chestnuts; frog; night eyes | That is a normal part of the horse's leg or foot.
`),
  prompt("dog-skull-bone", "A bone of the dog's skull", "Single bones, not regions. The lower jaw, hyoid bones and middle ear bones count too.", `
h | Mandible | lower jaw; jawbone; jaw; mandibles; dentary; lower jawbone; dentary bone; mandibular bone; inferior mandible | The movable lower jaw is the one skull bone almost everybody can name.
h | Maxilla | upper jaw; maxillary bone; maxillary; upper jawbone; maxillae; superior maxilla | It holds most of the upper teeth, so dental work keeps it in mind.
h | Frontal bone | frontal; os frontale; forehead bone; frontals; frontal bones; forehead; eyebrow bone; brow bone | The forehead bone houses the frontal sinus, which is familiar from human anatomy as well.
h | Occipital bone | occipital; occiput; os occipitale; supraoccipital; basioccipital; exoccipital; supraoccipital bone; basioccipital bone; exoccipital bone; occipital condyle; external occipital protuberance | The bump at the back of a hound's head makes this one easy to remember.
h | Temporal bone | temporal; os temporale; temporals; temporal bones | Its name and place beside the ear match human anatomy.
h | Parietal bone | parietal; os parietale; parietals; parietal bones | The paired roof of the braincase carries over directly from human anatomy.
p | Zygomatic bone | zygomatic; zygoma; cheekbone; cheek bone; jugal; malar; os zygomaticum; zygomatic arch; jugal bone; malar bone; cheek | The flaring cheek arch is the showy answer for anyone who took anatomy.
m | Nasal bone | nasal; nose bone; os nasale; nasals; nasal bones | Its long roof over the nose is obvious in a Collie and nearly missing in a Pug.
m | Incisive bone | incisive; premaxilla; premaxillary bone; os incisivum; premaxillary; intermaxillary bone; premaxillae; incisive bones; intermaxilla | It carries the upper incisors, but people without veterinary anatomy call it the premaxilla.
m | Palatine bone | palatine; os palatinum; hard palate; palate bone; palatine bones; palatines | Most people recall the hard palate before the bone that forms its back third.
m | Lacrimal bone | lacrimal; tear bone; os lacrimale; lachrymal bone; lacrimals; lachrymal; lacrimal bones | A small bone at the inner corner of the orbit where the tear duct begins.
m | Sphenoid bone | sphenoid; os sphenoidale; alisphenoid; orbitosphenoid; sphenoids; alisphenoid bone; orbitosphenoid bone; sphenoid bones | It sits hidden in the skull base, so people recall it from human lists.
m | Ethmoid bone | ethmoid; os ethmoidale; cribriform plate; ethmoturbinates; ethmoid turbinates; ethmoidal bone; ethmoturbinate; ethmoidal labyrinth; turbinates; ethmoidal conchae; ethmoids; cribriform | Its delicate scrolls carry scent lining, but they are only seen in a sectioned skull.
z | Vomer | vomer bone; os vomer | A single, plow-shaped midline bone inside the nose that is hidden from the outside.
z | Pterygoid bone | pterygoid; os pterygoideum; pterygoids; hamulus; pterygoid hamulus; pterygoid bones | In dogs it is a separate thin plate, while in people it is part of the sphenoid.
z | Hyoid bone | hyoid; hyoid apparatus; hyoid bones; os hyoideum | People know a single hyoid in humans, but the dog has a chain of small bones.
z | Tympanic bulla | bulla; auditory bulla; tympanic bone; tympanic; tympanic part of the temporal bone; bullae; tympanic bullae; tympanic portion | Technically part of the temporal bone, but ear surgeons speak of it by its own name.
z | Petrous temporal bone | petrosal; petrosal bone; petrous; petrous part of the temporal bone; petrous bone; petrous portion; pars petrosa; petrous portion of the temporal bone | The densest part of the temporal bone encloses the inner ear.
z | Interparietal bone | interparietal; os interparietale; interparietal process | It fuses with the occipital early in life, so adult skulls hardly show it.
z | Malleus | hammer; the hammer; malleus bone | The hammer attaches to the eardrum and can be glimpsed through an otoscope.
z | Incus | anvil; the anvil; incus bone | The anvil links the other two ear bones and is easily forgotten as part of the skull.
z | Auditory ossicles | ossicles; ear bones; middle ear bones; ossicle; auditory ossicle; ear ossicles; ear bone | The three ear bones as a group rarely come up in a list of skull bones.
z | Nasal concha | ventral nasal concha; turbinate; concha; turbinate bone; ventral concha; maxilloturbinate; dorsal nasal concha; nasoturbinate; nasal turbinate; conchae; nasal conchae; middle nasal concha; nasal turbinates; ventral turbinate; inferior nasal concha; dorsal turbinate | The thin scrolls that warm the air are easy to forget as bone because they are covered in lining.
z | Squamous temporal bone | squamosal; squamosal bone; squamous part of the temporal bone; squamous bone; squamous; squamous temporal | The flat, outer part of the temporal bone forms the side wall of the braincase.
z | Mastoid | mastoid process; mastoid part of the temporal bone; mastoid bone | A large landmark behind the human ear, but only a small area of the temporal bone in dogs.
o | Basisphenoid | basisphenoid bone; os basisphenoidale | The back half of the sphenoid holds the pituitary gland in its saddle.
o | Presphenoid | presphenoid bone; os presphenoidale | The front half of the sphenoid carries the optic canals.
o | Basihyoid | basihyoid bone; basihyoideum; body of the hyoid | It is the only unpaired hyoid bone and the easiest one to feel at the base of the tongue.
o | Stylohyoid | stylohyoid bone; stylohyoideum; stylohyal | It hangs the tongue apparatus from near the ear, better known in horses because of the guttural pouch.
o | Epihyoid | epihyoid bone; epihyoideum; epihyal | One link in the middle of the hyoid chain that mostly anatomists remember.
o | Ceratohyoid | ceratohyoid bone; keratohyoid; ceratohyoideum; keratohyoid bone; ceratohyal | A short link that joins the hanging hyoid chain to the basihyoid.
o | Thyrohyoid | thyrohyoid bone; thyrohyoideum; thyrohyal | This piece runs back to join the larynx, so the voice box moves with the tongue.
o | Tympanohyoid | tympanohyoid cartilage; tympanohyoideum; tympanohyal | It is really the short cartilage that anchors the hyoid chain to the skull.
q | Stapes | stirrup; the stirrup; stapes bone; stirrup bone | Shaped like a stirrup, this tiny middle ear bone passes vibrations to the inner ear's oval window.
x | Atlas | axis; C1; C2; cervical vertebra; atlas bone | That is a neck vertebra. The skull rests on the atlas.
x | Sagittal crest | orbit; coronoid process; foramen magnum; nuchal crest; stop; muzzle; condylar process; angular process; infraorbital foramen; frontal sinus; cranium; braincase; snout; calvarium; calvaria; skull cap; facial bones; zygomatic process; retroarticular process; occipital protuberance | That is a landmark or region, not a bone by itself.
x | Canine tooth | tooth; teeth; carnassial; molar; incisor; premolar; carnassial tooth; incisors; molars | Teeth sit in the skull, but they are not bones.
x | Temporomandibular joint | TMJ; mandibular symphysis; suture; sagittal suture; coronal suture | That is a joint between bones.
`),
  prompt("plant-toxic-to-cats", "A plant that is poisonous to cats", "House, garden, wild and kitchen plants all count, including those that cause only mild stomach upset.", `
h | Lily | lilies; true lily; lilium; wood lily; red lily; true lilies; madonna lily; turk's cap lily; lily pollen; regal lily; formosa lily | Even pollen can destroy a cat's kidneys, so this is the plant every clinic warns about.
h | Poinsettia | euphorbia pulcherrima; christmas flower; christmas star; poinsettias | Its fearsome holiday reputation outruns the usually mild mouth and stomach irritation.
h | Philodendron | heartleaf philodendron; philodendrons; split leaf philodendron; tree philodendron; lacy tree philodendron; fiddle-leaf philodendron; horsehead philodendron; cordatum; sweetheart plant; selloum; panda plant; red emerald; red princess; saddle leaf; philodendron pertusum; variegated philodendron; fruit salad plant; fiddle-leaf; violin philodendron; philodendron selloum; philodendron hederaceum; fiddle leaf | A popular houseplant whose calcium oxalate crystals sting the mouth.
p | Sago palm | cycad; cycas; cycas revoluta; coontie palm; coontie; cardboard palm; zamia; cycads; fern palm; cardboard cycad; sago; king sago; cycad palm; japanese sago palm; florida arrowroot | Famous for liver failure in dogs, so people proudly offer it for cats as well.
m | Pothos | devil's ivy; golden pothos; epipremnum; epipremnum aureum; taro vine; ivy arum; marble queen; satin pothos; silk pothos; hunter's robe; scindapsus; scindapsus aureus | The plant that will not die sits in countless homes within a cat's reach.
m | Dieffenbachia | dumb cane; dumbcane; charming dieffenbachia; giant dumb cane; spotted dumb cane; tropic snow; exotica; exotica perfection; gold dieffenbachia; variable dieffenbachia; mother in law plant; mother-in-law plant | Its crystals can swell the mouth enough to silence a person, which explains the name dumb cane.
m | Daylily | day lily; hemerocallis; day lilies; daylilies; orange day lily; stella d'oro | It is not a true lily, yet it causes the same kidney failure in cats.
m | Lily of the valley | convallaria majalis; convallaria; mayflower; conval lily; lily-of-the-valley | Despite the name, it harms the heart rather than the kidneys.
m | Tulip | tulips; tulipa; tulip bulb; tulip bulbs | The bulb holds most of the irritant, although cats usually meet the cut flower.
m | Daffodil | narcissus; jonquil; paperwhite; paper white; daffodils; paperwhites; narcissi; daffodil bulb | Bulbs are the worst part, but even the vase water draws concern.
m | Azalea | azaleas | Grayanotoxins upset the gut and heart, better known in goats than in cats.
m | Oleander | nerium oleander; nerium; oleanders | Every part contains heart toxins, a familiar hazard in warm climates.
m | Aloe | aloe vera; barbados aloe; true aloe; medicine plant; aloe barbadensis; aloe vera plant; curacao aloe | People expect a soothing plant to be safe, but the latex upsets the gut.
m | English ivy | ivy; hedera helix; hedera; branching ivy; glacier ivy; needlepoint ivy; sweetheart ivy; california ivy; hahn's self branching english ivy; common ivy; ivies | Saponins in the leaves upset the stomach, though many owners assume it is harmless.
m | Peace lily | spathiphyllum; mauna loa peace lily; mauna loa; peace lilies | It irritates the mouth but does not cause the kidney failure of true lilies.
m | Marijuana | cannabis; cannabis sativa; pot; weed; hashish; hemp; indian hemp; THC; cannabis plant; marijuana plant; mary jane | Dogs are the usual patients, but cats also become wobbly and sleepy.
m | Onion | allium; allium cepa; onions; onion plant; red onion; onion powder; shallot; shallots; scallion; scallions; green onion; spring onion; ornamental onion; ramps; wild onion | Cat red blood cells are especially prone to oxidant damage from this family.
m | Garlic | allium sativum; garlic powder; wild garlic; elephant garlic; stinking rose; garlic bulb | Usually thought of as a food, although it is a more potent plant than onion.
m | Chives | allium schoenoprasum; chive; garlic chives | A kitchen windowsill herb that shares the red cell toxins of onions.
m | Hydrangea | hortensia; hydrangeas; hills of snow; seven bark; hydrangea arborescens; hydrangea macrophylla | Its leaves contain cyanide-forming compounds, but stomach upset is the usual result.
m | Foxglove | digitalis; digitalis purpurea; foxgloves; purple foxglove | The original source of the heart drug digitalis is better known to doctors than cat owners.
m | Amaryllis | hippeastrum; barbados lily; fire lily; naked lady; belladonna lily; saint joseph lily; cape belladonna; lily of the palace; ridderstjerne; amaryllis belladonna; naked lady lily | A gift bulb at Christmas brings it into many homes.
m | Snake plant | mother-in-law's tongue; mother in law's tongue; sansevieria; golden bird's nest; golden birds nest; sansevieria trifasciata; dracaena trifasciata; snake plants; saint george's sword | A trendy, hard-to-kill houseplant whose saponins cause mild gut upset.
m | Jade plant | crassula; baby jade; jade tree; crassula ovata; jade; crassula argentea; dwarf rubber plant; chinese rubber plant; japanese rubber plant; lucky plant | This common succulent is toxic for reasons that are still unknown.
m | Monstera | swiss cheese plant; ceriman; cutleaf philodendron; hurricane plant; mexican breadfruit; monstera deliciosa; window leaf plant; windowleaf; mother-in-law; swiss cheese; split leaf monstera | A fashionable plant that carries the same mouth-burning crystals as philodendron.
m | Chrysanthemum | mum; mums; daisy; chrysanthemums; daisies; pyrethrum; pyrethrum daisy; pot mum | Some species are the natural source of pyrethrins, which cats handle poorly.
m | Mistletoe | american mistletoe; phoradendron; viscum; european mistletoe; viscum album; phoradendron flavescens | Another holiday plant whose usual effect in cats is stomach upset.
m | Holly | english holly; american holly; ilex; european holly; oregon holly; inkberry; winterberry; ilex opaca; ilex aquifolium; christmas holly; holly berries | Spiny leaves and berries irritate the gut, yet cats seldom eat much.
m | Yew | taxus; japanese yew; english yew; american yew; pacific yew; western yew; canada yew; anglo-japanese yew; canadian yew; yew tree; taxus baccata; yew berries | Taxine can stop the heart suddenly, a hazard linked more with livestock.
m | Rhubarb | rhubarb leaves; pie plant; rheum rhabarbarum; rheum | Only the stalks are eaten by people, since the leaves are rich in oxalates.
m | Tomato plant | tomato; green tomato; tomato leaves; tomato vine; solanum lycopersicum; tomatoes; lycopersicon | The green parts, not the ripe fruit, contain the troublesome alkaloids.
m | Nightshade | deadly nightshade; belladonna; atropa belladonna; black nightshade; european bittersweet; climbing nightshade; bittersweet nightshade; solanum; woody nightshade; solanum dulcamara; blue nightshade; atropa; solanum nigrum; soda apple; bitter nightshade | A plant with a wicked name that few people can actually identify.
m | Hyacinth | hyacinthus; garden hyacinth; hyacinths; hyacinthus orientalis; hyacinth bulb | Bulb crystals irritate skin so much that growers know them for hyacinth itch.
m | Crocus | spring crocus | Spring crocus causes mild stomach upset, so it is less dangerous than its autumn namesake.
m | Easter lily | easter lilies; lilium longiflorum; trumpet lily | It appears in homes every spring and can cause fatal kidney injury in cats.
m | Tiger lily | tiger lilies; lilium lancifolium; lilium tigrinum | One of the true lilies, with the same kidney danger as the florist types.
m | Asiatic lily | asian lily; asiatic lilies; oriental lily; stargazer lily; stargazer; casablanca lily; rubrum lily; japanese show lily | The classic bouquet lily is the usual source of indoor exposure.
m | Autumn crocus | colchicum; meadow saffron; colchicum autumnale; fall crocus | It contains deadly colchicine, unlike the much milder spring crocus.
m | Rhododendron | rhododendrons; rosebay; rhododendron ponticum | It belongs to the same genus as azalea, but the big shrub is a garden rather than houseplant risk.
z | Kalanchoe | mother of millions; devil's backbone; chandelier plant; flaming katy; kalanchoe blossfeldiana; bryophyllum; cathedral bells; mother of thousands; florist kalanchoe; kalanchoe tubiflora; kalanchoe daigremontiana | A supermarket succulent that contains heart toxins few owners expect.
z | Dracaena | dragon tree; madagascar dragon tree; ribbon plant; dracaena marginata; song of india; striped dracaena; gold dust dracaena; warneckei dracaena; janet craig plant; red-marginated dracaena; malaysian dracaena; florida beauty; spotted dracaena; pleomele; straight-margined dracaena; warneckii; lemon lime dracaena; dracaena reflexa; red-margined dracaena; dracaena deremensis | Cats that nibble it may drool, vomit and show wide pupils.
z | Cyclamen | sowbread; cyclamen persicum | Its tuber is the most dangerous part of this pretty winter gift plant.
z | Caladium | angel wings; fancy leaf caladium; fancy-leaved caladium; stoplight; seagull; pink cloud; texas wonder; candidum; caladium hortulanum; exposition | Fancy heart-shaped leaves sold as a houseplant or bedding hide mouth-burning crystals.
z | Calla lily | zantedeschia; arum lily; calla; pig lily; white arum; garden calla; florist's calla; zantedeschia aethiopica; calla lilies | It is not a true lily, so the danger is a burning mouth rather than kidney failure.
z | Gloriosa lily | glory lily; climbing lily; flame lily; gloriosa superba; superb lily; gloriosa | This climber contains colchicine and damages many organs.
z | Peruvian lily | alstroemeria; lily of the incas; alstromeria; inca lily | A florist favorite that causes only mild stomach upset and not the kidney damage of true lilies.
z | Clivia | kaffir lily; clivia lily; clivies; cape clivia; clivia miniata; bush lily | Related to amaryllis, with the same vomiting-inducing alkaloid.
z | Begonia | begonias; rex begonia; elephant-ear begonia; iron cross begonia; metallic leaf begonia; mapleleaf begonia; peace begonia; pink pearl; wax begonia; angel wing begonia; tuberous begonia | The underground tubers hold most of its soluble oxalates.
z | Geranium | pelargonium; scented geranium; geraniums; geranium leaf; citronella plant; mosquito plant | A window box staple that causes vomiting and skin irritation in cats.
z | Carnation | carnations; dianthus; pinks; sweet william; dianthus caryophyllus; wild carnation; eastern star | Found in nearly every bouquet, but its mild irritation is seldom mentioned.
z | Gladiolus | gladiola; gladioli; gladiolas; sword lily; glads | The corm is the irritating part of this tall cut flower.
z | Iris | flag; water flag; snake lily; butterfly iris; spuria iris; irises; flag iris; blue flag; yellow flag; iris bulb; bearded iris | Its rhizomes irritate the gut, though gardeners rarely think of it as poisonous.
z | Schefflera | umbrella tree; umbrella plant; octopus tree; australian ivy palm; starleaf; brassaia; brassaia actinophylla; dwarf umbrella tree; schefflera arboricola | An office favorite with crystals that burn the lips and tongue.
z | Ficus | weeping fig; fig; fiddle leaf fig; ficus benjamina; fig tree; climbing fig | The milky sap bothers skin and mouth, and cats like to dig in its pot.
z | Chinese evergreen | aglaonema; aglaonema modestum; painted drop tongue | Tolerant of dark rooms, this houseplant shares the arum family's mouth-burning crystals.
z | Arrowhead vine | nephthytis; syngonium; arrow-head vine; african evergreen; trileaf wonder; green gold naphthysis; syngonium podophyllum; arrowhead plant; goosefoot plant | Many people own this vine without knowing its name.
z | Anthurium | flamingo flower; flamingo lily; tail flower; pigtail plant; laceleaf; painter's palette; oilcloth flower; painter's pallet; flamingo plant; anthurium scherzerianum | Waxy red flowers hide yet another plant with calcium oxalate needles.
z | Asparagus fern | emerald fern; emerald feather; lace fern; plumosa fern; sprengeri fern; foxtail fern; asparagus densiflorus; racemose asparagus; shatavari; asparagus setaceus | It is not a true fern, and its berries irritate the gut.
z | Eucalyptus | eucalyptus leaves; gum tree; silver dollar eucalyptus; eucalyptus oil; eucalypt | Koalas thrive on the same oils that make cats drool and vomit.
z | Lavender | lavandula; english lavender; common lavender; lavender oil; lavandula angustifolia | Seen as calming, but its linalool can upset a cat's stomach.
z | Mint | mentha; garden mint; peppermint; spearmint; mentha spicata; mint plant | Essential oils are the problem, and pennyroyal is the worst of the group.
z | Chamomile | camomile; roman chamomile; garden chamomile; mayweed; poison daisy; stinking chamomile; anthemis; ground apple; true chamomile; german chamomile; dog fennel | A soothing tea for people that can cause vomiting and allergic reactions in cats.
z | Parsley | italian parsley; hamburg parsley; petroselinum crispum; curly parsley; spring parsley; turnip-rooted parsley | It takes a large amount to cause light sensitivity, so few would suspect it.
z | Oregano | greek oregano; marjoram; origanum; origanum vulgare; knotted marjoram; pot marjoram; sweet marjoram; dittany | A pizza herb whose oils mildly irritate a cat's gut.
z | Lemon | lemons; lemon tree; citrus; lemon peel; citrus limon; citrus plant; citrus tree; citrus fruit; lemon oil | Cats dislike the smell of the oils that make citrus harmful.
z | Orange | oranges; orange tree; calamondin; calamondin orange; bergamot; bergamot orange; citrus sinensis; tangerine; mandarin; orange peel; clementine | Its peel and leaves hold the essential oils, while the flesh is much less risky.
z | Lime | limes; lime tree; citrus aurantifolia; key lime | Essential oils and psoralens put this fruit tree on poison lists.
z | Grapefruit | grapefruits; citrus paradisii; grapefruit tree; pomelo | People associate it with drug interactions rather than with cats.
z | Milkweed | asclepias; butterfly weed; common milkweed; milk weed | Planted for monarch butterflies, it contains heart toxins.
z | Morning glory | ipomoea; morning glories; morning glory seeds | Swallowing a lot of seeds may cause agitation and strange behavior.
z | Clematis | virgin's bower; leatherflower; leather flower | A popular garden climber that irritates the mouth and gut.
z | Hosta | plantain lily; funkia; hostas; hosta plantaginea | Shade gardeners plant it everywhere without knowing its saponins upset pets.
z | Buttercup | ranunculus; crowfoot; figwort; butter cress; buttercups; burwort; ranunculus acris | Its blistering juice is remembered more in grazing animals.
z | Periwinkle | vinca; running myrtle; madagascar periwinkle; catharanthus; catharanthus roseus; vinca rosea; vinca minor | The same plant group gave medicine vincristine.
z | Wisteria | wisterias; wistaria | Its seeds and pods cause vomiting, sometimes with blood.
z | Castor bean | castor oil plant; ricinus; ricinus communis; castor bean plant; castor plant; african wonder tree; mole bean plant; castor beans | Ricin is notorious, but the seed coat must be broken to release it.
z | Hellebore | christmas rose; lenten rose; easter rose; helleborus; helleborus niger; black hellebore | It blooms in winter and slows the heart when eaten.
z | Larkspur | delphinium; larkspurs; delphiniums | A cattle killer on western ranges that also grows in home flower beds.
z | Lantana | lantana camara; shrub verbena; yellow sage; red sage | A colorful warm-climate shrub that injures the liver.
z | Boxwood | buxus; box; box tree; boxwood hedge; box hedge; boxwood tree | Clipped hedges taste bitter, which limits how much any pet will eat.
z | Privet | ligustrum; common privet; privet hedge; amur; wax-leaf; wax leaf; japanese privet; ligustrum vulgare | Another hedge plant, with berries that irritate the gut.
z | Burning bush | euonymus; spindle tree; wahoo; spindle; euonymus alatus; winged euonymus | Grown for its red fall color, it can affect the heart in large amounts.
z | Yucca | yuccas; yucca plant; spineless yucca; adam's needle | Its saponins cause vomiting, though many cats only chew the tips.
z | Gardenia | cape jasmine; gardenias; gardenia jasminoides | Its heavy scent hides mildly irritating compounds.
z | Peony | peonies; paeonia; paeonia officinalis | Bark, not petals, holds most of the paeonol that upsets the stomach.
z | Primrose | primula; primroses; primula vulgaris; english primrose | A spring pot plant that causes only mild vomiting.
z | Dahlia | dahlias | Its cause of skin and stomach irritation has never been identified.
z | Shamrock | shamrock plant; oxalis; wood sorrel; good luck plant; lucky clover; purple shamrock | Saint Patrick's Day pots are rich in soluble oxalates.
z | Desert rose | adenium; adenium obesum; desert azalea; impala lily; kudu lily; mock azalea; sabi star | This swollen-stemmed succulent carries oleander-like heart toxins.
z | Spider lily | lycoris; hymenocallis; crinum; red spider lily; crinum lily; surprise lily | Another false lily, with amaryllis-type alkaloids in the bulb.
z | Snowdrop | snowdrops; galanthus; galanthus nivalis | One of the first spring bulbs, it contains the same alkaloids as daffodil.
z | Bird of paradise | strelitzia; crane flower; strelitzia reginae; bird of paradise flower; bird's tongue flower; white bird of paradise | Its fruit and seeds are the usual problem, not the showy bloom.
z | Poinciana | barbados pride; peacock flower; dwarf poinciana; pride of barbados; caesalpinia; brazilwood; caesalpinia pulcherrima; poinciana gilliesii; caesalpinia gilliesii | It shares the bird of paradise nickname with an unrelated plant.
z | Croton | codiaeum; variegated croton; apple leaf croton; codiaeum variegatum; miniature croton; joseph's coat croton | Bright leaves make it a common houseplant with irritating sap.
z | Pencil cactus | euphorbia tirucalli; sticks of fire; firestick plant; milk bush; fire stick; firesticks; pencil tree | Its milky sap can injure eyes and skin.
z | Crown of thorns | euphorbia milii; christ plant; crown-of-thorns | Thorns and sticky white sap discourage most cats from a second bite.
z | Euphorbia | spurge; candelabra cactus; gopher purge; euphorbias; snow on the mountain; cypress spurge; false cactus; euphorbia lathyris | Poinsettia's wider family is known for irritating white sap.
z | Potato plant | potato; green potato; green potatoes; solanum tuberosum; potatoes; potato leaves; raw potato | Green skin and sprouts are the warning signs of solanine.
z | Tobacco | nicotiana; tree tobacco; tobacco plant; nicotiana tabacum; nicotiana glauca; flowering tobacco; mustard tree | More pets are poisoned by cigarettes than by the growing plant.
z | Apple | apple seeds; crabapple; crab apple; malus; apple tree; apples; crabapples; apple leaves | Seeds, stems and leaves contain cyanide-forming compounds, but the flesh does not.
z | Cherry | black cherry; choke cherry; chokecherry; sweet cherry; cherries; cherry tree; prunus; cherry pits; prunus serotina; prunus virginiana | Wilted leaves and crushed pits release cyanide.
z | Peach | peach tree; peaches; peach pit; prunus persica; nectarine | The pit and leaves matter, not the ripe fruit.
z | Apricot | plum; apricot tree; plum tree; prunus armeniaca; prunus domestica; apricots; plums; apricot pits; plum pits | Stone fruit pits contain the same cyanide source as cherry pits.
z | Leek | leeks; allium ampeloprasum; allium porrum | People forget that this mild vegetable belongs to the onion family.
z | Jerusalem cherry | winter cherry; natal cherry; solanum pseudocapsicum; ornamental pepper; christmas cherry | Orange holiday berries look edible but carry nightshade toxins.
z | Mushrooms | mushroom; wild mushrooms; amanita; death cap; toadstool; toadstools; amanita phalloides; amanita muscaria; fly agaric; wild mushroom; mushroom toxicosis | They are fungi, not true plants, yet clinics group them with toxic garden finds.
z | Baby's breath | gypsophila; babys breath; gypsophila paniculata; maiden's breath | References disagree, but Pet Poison Helpline lists it as a mild stomach irritant for cats.
z | Spider plant | chlorophytum; airplane plant; chlorophytum comosum; spider ivy; saint bernard's lily | The ASPCA calls it nontoxic, but the Merck Veterinary Manual includes it among toxic houseplants.
o | Nandina | heavenly bamboo; sacred bamboo; nandina domestica | Red berries of the sacred bamboo can form cyanide, a risk better known in birds.
o | Rosary pea | precatory bean; abrus; abrus precatorius; crab's eye; prayer beads; jequirity bean; prayer bean | One chewed seed holds abrin, among the strongest plant poisons known.
o | Yesterday, today and tomorrow | brunfelsia; lady of the night; kiss-me-quick; franciscan rain tree; paraguayan jasmine; morning-noon-and-night; yesterday today tomorrow; brunfelsia pauciflora; yesterday-today-tomorrow | The flowers change color over three days, and the plant can cause tremors and seizures.
o | Water hemlock | cicuta; cowbane; poison parsnip; cicuta maculata; spotted water hemlock | Regarded as one of North America's most violently toxic plants, but cats rarely meet it.
o | Poison hemlock | conium; conium maculatum; hemlock; poison parsley; spotted hemlock; deadly hemlock; winter fern; california fern; nebraska fern | Known for killing Socrates, and mostly a livestock risk today.
o | Monkshood | aconite; wolfsbane; aconitum; wolf's bane; monk's hood | Its aconitine affects nerves and heart, but cats seldom chew it.
o | Angel's trumpet | brugmansia; angels trumpet; jungle trumpet | Hanging tropical blooms contain tropane alkaloids that cause wide pupils and agitation.
o | Yellow oleander | thevetia; thevetia peruviana; lucky nut; be-still tree; cascabela thevetia | A separate shrub from common oleander, with similar heart toxins.
o | Star of Bethlehem | ornithogalum; ornithogalum umbellatum; star-of-bethlehem | A small white garden bulb with digitalis-like compounds.
o | Pieris | andromeda; japanese pieris; lily of the valley bush; andromeda japonica; japanese andromeda; pieris japonica; fetterbush; lily-of-the-valley bush | An evergreen shrub that shares grayanotoxins with azaleas.
o | Mountain laurel | kalmia; sheep laurel; lambkill; bog laurel; calico bush; spoonwood; ivy bush; pale laurel; kalmia latifolia; laurel; kalmia angustifolia; mountain ivy; bog kalmia | Lambkill, a nickname for one species, shows which animals usually suffer.
o | Dog hobble | leucothoe; dog laurel; black laurel; fetter bush; sierra laurel | An obscure southern shrub with the same toxins as azalea.
o | Staggerbush | lyonia; maleberry; staggerberry | Named for its effect on livestock and nearly unknown to cat owners.
o | Bay laurel | bay leaf; laurus nobilis; bay tree; bay leaves; laurel tree; tree laurel; sweet bay; bay | Whole leaves are a kitchen staple that can upset or even block the gut.
o | Horse chestnut | buckeye; aesculus; ohio buckeye; conker; conkers; horse chestnuts; aesculus hippocastanum; fetid buckeye | Shiny brown seeds tempt children and dogs more than cats.
o | Black locust | robinia; locust; robinia pseudoacacia; locust tree | Mostly a horse poison, because horses chew its bark.
o | Chinaberry | melia; bead tree; chinaberry tree; persian lilac; pride-of-india; texas umbrella tree; white cedar; melia azedarach; china ball tree; paradise tree; japanese bead tree; pride of india | Fallen yellow fruit from this southern shade tree causes gut and nerve signs.
o | Buddhist pine | podocarpus; yew pine; southern yew; podocarpus macrophyllus | A tidy potted conifer that people mistake for true yew.
o | Bittersweet | american bittersweet; celastrus; celastrus scandens; climbing bittersweet; false bittersweet; oriental bittersweet; shrubby bittersweet; waxwork | Autumn wreaths made with its orange berries bring this vine indoors.
o | Lobelia | cardinal flower; indian pink; lobelia cardinalis | Its alkaloids act somewhat like nicotine.
o | Mayapple | may apple; podophyllum; american mandrake; mandrake; indian apple; umbrella leaf; wild lemon; hog apple; raccoonberry; duck's foot; indian apple root; podophyllum peltatum | A woodland plant whose toxin is used by doctors to treat warts.
o | Skunk cabbage | symplocarpus; polecat weed; swamp cabbage; symplocarpus foetidus; meadow cabbage; skunk weed | Its smell and wetland home keep most pets away.
o | Jack-in-the-pulpit | arisaema; jack in the pulpit; indian turnip; arisaema triphyllum; three-leaved indian turnip; bog onion; devil's dear; starch wort; wild turnip; dragon root; pepper turnip; brown dragon; memory root | An odd woodland arum with the same mouth-burning crystals as dumb cane.
o | Lords and ladies | cuckoo pint; arum; arum maculatum; cuckoo-pint; adam and eve; wake robin; lord-and-ladies; adam-and-eve; bobbins; starch root; italian arum; cuckoo plant; cuckoopint | Bright berries on bare stalks make this European hedgerow plant dangerous.
o | Black calla | solomon's lily; wild calla; wild arum; arum palaestinum; arum palestinum | A dark-flowered arum that few people have heard of.
o | Ragwort | groundsel; senecio; golden ragwort; jacobaea; cineraria; dusty miller | Slow liver damage is a grazing animal problem, but houseplant relatives reach cats.
o | Dogbane | apocynum; indian hemp dogbane; bitter root; dogbane hemp; bitterroot; apocynum androsaemifolium | A milkweed relative with heart toxins and a misleading name.
o | St. John's wort | saint john's wort; klamath weed; hypericum; hypericum perforatum | Pale skin burns in sunlight after animals eat it.
o | Bishop's weed | ammi majus; greater ammi; false queen anne's lace; bishops weed | Another plant that makes light-colored skin react to the sun.
o | Hogweed | giant hogweed; cow parsnip; heracleum; heracleum maximum; heracleum mantegazzianum | Its sap causes blistering burns when skin is exposed to sunlight.
o | Buckwheat | fagopyrum | Large amounts make pale skin sensitive to light, which few people know.
o | Yarrow | achillea; milfoil; achillea millefolium; dog daisy; soldier's woundwort; thousand seal; old man's pepper; devil's nettle | A traditional healing herb that can cause vomiting and drooling.
o | Tarragon | french tarragon; estragon; artemisia dracunculus; mugwort; wormwood; artemisia | A cooking herb that is only a mild irritant to cats.
o | Lemongrass | lemon grass; oil grass; cymbopogon; cymbopogon citratus; citronella grass; citronella | Cats enjoy grassy leaves, but its oils can upset their stomachs.
o | Lemon verbena | aloysia; lemon beebrush; aloysia citrodora | An herbal tea shrub with irritating essential oils.
o | Caraway | carum carvi; meridian fennel; persian cumin | A spice cabinet seed that few people would call poisonous.
o | Lovage | levisticum; maggi plant; smellage; levisticum officinale | This old European herb acts mainly as a diuretic.
o | Borage | starflower; borago officinalis; borago | Blue-flowered herb, often grown for bees, that mildly upsets the gut.
o | Coleus | spanish thyme; indian borage; bread and butter plant; east indian thyme; country borage; coleus ampoinicus; stinging thyme; cuban oregano; maratha; militini | Colorful foliage hides oils that can cause vomiting and diarrhea.
o | Epazote | wormseed; mexican tea; chenopodium ambrosioides; jerusalem oak; feather geranium; ambrosia mexicana; jesuit's tea; paico; dysphania ambrosioides; chenopodium botrys | Its oil was once given to expel worms.
o | Purslane | portulaca; moss rose; rock moss; portulaca oleracea; wild portulaca; pusley; portulaca grandiflora | A garden succulent with soluble oxalates that can weaken muscles.
o | Sorrel | dock; rumex; garden sorrel; common sorrel; curly dock; spinach dock; spinach-dock; narrow-leaved dock; rumex scutatus | Its sour taste comes from oxalates.
o | Watercress | nasturtium officinale; brunnenkress | Its mustard-like compounds can irritate the stomach.
o | Fleabane | horseweed; erigeron; showy daisy; seaside daisy; erigeron speciosus | A small wild daisy with only mild effects.
o | Tradescantia | inch plant; wandering jew; tahitian bridal veil; variegated inch plant; speedy henry; wandering dude; spiderwort; variegated laurel; tradescantia fluminensis; tradescantia zebrina; gibasis geniculata; purple heart plant | Repeated contact is best known for causing itchy skin.
o | Ti plant | cordyline; hawaiian ti; good luck ti; cordyline terminalis; baby doll ti plant; palm lily; grass palm; giant dracaena; hawaiian ti plant; cordyline australis; ti-plant; cabbage palm; cordyline fruticosa | A Hawaiian symbol of luck that makes cats vomit much as dracaena does.
o | Chenille plant | copperleaf; acalypha; firestorm; red cattail; cat's tail; foxtail; bristly copperleaf; red hot cat's tail; acalypha hispida; chenille; match-me-if-you-can | Fuzzy red tassels attract playful cats to a plant with irritating sap.
o | Coffee tree | wild coffee; polyscias; geranium-leaf aralia; ming aralia; polyscias guilfoylei; geranium leaf aralia | Not a source of coffee, but an indoor aralia that irritates skin and gut.
o | Coffee | coffee plant; coffea; java bean; java beans; coffee beans; coffea arabica; tea; caffeine | Its beans carry enough caffeine to cause tremors, yet people file it under drinks.
o | Angelica tree | devil's walking stick; hercules' club; hercules club; prickly ash; aralia spinosa; prickly elder | A spiny native shrub that few cats would ever climb.
z | ZZ plant | zamioculcas; zamioculcas zamiifolia; zz; zanzibar gem; zuzu plant; eternity plant; zz plants | Nearly impossible to kill, this office plant is an arum relative with calcium oxalate in its leaves.
z | Jimsonweed | datura; jimson weed; devil's trumpet; thorn apple; datura stramonium; moonflower; jamestown weed; thornapple | Its seed pods hold atropine-like alkaloids that people know mainly from human poisonings.
z | String of pearls | string of pearls plant; senecio rowleyanus; curio rowleyanus | A trendy trailing succulent that few owners connect with toxic ragworts.
z | Tansy | tansy ragwort; common tansy; tanacetum | The name covers different yellow-button weeds, both of them poisonous.
z | Taro | colocasia; colocasia esculenta; malanga; eddo | Cooked corms feed millions of people, but raw leaves sting a cat's mouth.
z | Elephant ear | elephant ears; elephant's ear; elephant ear plant; alocasia; alocasia polly; african mask plant; alocasia amazonica | Several big-leaved plants share this name and the same irritating crystals.
z | Rubber plant | rubber tree; indian rubber plant; ficus elastica; rubber tree plant; rubber fig | Its milky sap is a mild irritant, and a harmless peperomia is sold under a similar name.
z | Lucky bamboo | dracaena sanderiana; ribbon dracaena | It is a dracaena and not a bamboo, which hides the risk.
z | Corn plant | cornstalk plant; dracaena fragrans; mass cane; janet craig | An office dracaena that has nothing to do with edible corn.
z | Marsh marigold | caltha; caltha palustris; kingcup | A buttercup relative of wet ground with the same blistering sap.
z | Pennyroyal | mentha pulegium; hedeoma; squaw mint | This mint was once used against fleas, and its oil can destroy the liver.
z | Eggplant | aubergine; eggplant leaves; solanum melongena | The ripe fruit is mild, but leaves and stems carry nightshade alkaloids.
z | Cigarettes | cigarette; cigarette butts; nicotine | A processed form of the tobacco plant that indoor cats are more likely to meet.
z | Grape | grapes; raisin; raisins; grapevine; vitis | Kidney injury is proven in dogs, while cats are warned off mainly as a precaution.
o | Autograph tree | clusia; clusia rosea; clusia major; balsam apple; pitch apple | People scratch their names into its thick leaves, unaware of the irritating sap.
o | Silver dollar plant | silver jade plant; chinese jade; crassula arborescens; silver dollar; silver jade | A gray-leaved cousin of the jade plant with the same unknown toxin.
o | Ranger's button | white heads; sphenosciadium; ranger's buttons; sphenosciadium capitellatum | An alpine wildflower that causes sun sensitivity and is rarely seen near homes.
o | Daphne | daphne mezereum; spurge laurel; mezereon; daphne odora | Sweet-smelling flowers precede very irritating berries.
o | Bleeding heart | dicentra; corydalis; dutchman's breeches; bleeding hearts; lamprocapnos | A cottage garden plant with alkaloids that can cause weakness or tremors.
o | Pokeweed | poke; pokeberry; phytolacca; phytolacca americana; pokeberries; poke salad; poke weed | Purple berries tempt birds, while the root is the most toxic part.
o | Golden chain tree | laburnum; laburnum anagyroides; golden chain | Hanging yellow flowers turn into pods full of a nicotine-like poison.
o | Lupine | bluebonnet; lupin; lupinus; texas bluebonnet; lupines; lupins | A famous birth defect cause in cattle and only rarely a cat problem.
o | Poppy | poppies; papaver; opium poppy; california poppy; papaver somniferum | Opium-type alkaloids act very differently in cats than in people.
o | Jessamine | carolina jessamine; yellow jessamine; gelsemium; gelsemium sempervirens; evening trumpetflower | This southern vine is often confused with harmless true jasmine.
o | Elderberry | elder; sambucus; elderberries; elder tree; sambucus nigra | Ripe cooked berries are food, but leaves and stems can release cyanide.
o | Virginia creeper | parthenocissus; parthenocissus quinquefolia; boston ivy; woodbine | Mistaken for poison ivy, it actually irritates through its oxalates.
o | Baneberry | actaea; doll's eyes; white baneberry; red baneberry | White berries with black dots look like eyes on this woodland plant.
o | Scotch broom | cytisus scoparius; broom; cytisus; scots broom | An invasive roadside shrub that can affect the heart.
o | Sweet pea | lathyrus; sweet peas; lathyrus odoratus; everlasting pea | Large amounts can cause weakness and stumbling, although grazing animals are at greater risk.
o | Allamanda | golden trumpet; yellow allamanda; allamanda cathartica | A tropical vine whose species name refers to its laxative effect.
o | Agapanthus | african lily; lily of the nile; african blue lily; blue african lily; agapanthus orientalis | It has lily in its nicknames, but it only irritates the mouth and gut.
o | Agave | century plant; american aloe; agave americana; agaves | Sharp spines and irritating sap both cause injury.
o | Aucuba | japanese laurel; spotted laurel; japanese aucuba; gold dust plant; aucuba japonica | A shade shrub with gold-flecked leaves that upsets the stomach.
o | Ornamental chili | chili pepper; pepper plant; capsicum; cherry pepper; hot pepper; chilli; capsicum annuum; chili; chili plant; hot peppers | Capsaicin burns a cat's mouth just as it does ours.
o | Beech | beech tree; fagus; beech nuts; beechnuts; beech trees | Few people know that its nuts can upset the stomach.
o | Hops | humulus lupulus; humulus; hop plant; hops plant | Home brewers fear overheating in dogs, and the helpline warns about pets in general.
o | Flax | linum; linseed; flax plant; flaxseed; linum usitatissimum | The seeds hold small amounts of cyanide-forming compounds.
o | Four o'clock | mirabilis; mirabilis jalapa; marvel of peru; four oclock; four o'clock flower | Flowers open in late afternoon, and its seeds and roots irritate the gut.
o | Stinging nettle | nettle; urtica; urtica dioica; nettles; stinging nettles | Tiny hairs inject irritants on contact, without any need to eat it.
o | Poison ivy | poison oak; poison sumac; toxicodendron; toxicodendron radicans; sumac | Eating it can upset the stomach, but fur protects the skin and owners usually get the rash.
o | Star fruit | carambola; starfruit; averrhoa carambola; averrhoa | A soluble oxalate fruit that threatens the kidneys if enough is eaten.
o | Horse bean | horsebean; jack bean; horsebeans; canavalia ensiformis; canavalia | Raw beans of this vine contain natural toxins, and it is seldom grown in homes.
o | Locoweed | astragalus; oxytropis; loco weed; milkvetch | A range plant that slowly damages the nerves of grazing animals.
o | Glorybower | clerodendrum; glory chain; bleeding heart vine; glory bower | Only some members of this flowering group irritate the gut and skin.
o | Marigold | marigolds; tagetes; french marigold | Tagetes sap can mildly irritate, although the pot marigold, Calendula, is considered safe.
o | Bluebell | hyacinthoides; bluebells; english bluebell; spanish bluebell | A woodland spring bulb that appears on British lists more than American ones.
o | Squill | scilla; siberian squill; squills; sea squill | These small blue bulbs contain heart-active compounds related to those in bluebells.
o | Fritillary | fritillaria; snake's head fritillary; crown imperial | Cats Protection puts this checkered spring bulb on its toxic list, but few gardeners know.
o | Juniper | juniperus; juniper berries; savin | Gin's flavoring berries can irritate the gut and kidneys.
o | Anemone | windflower; pasque flower; anemones | A buttercup relative with the same blistering sap.
o | Columbine | aquilegia; granny's bonnet | Another buttercup relative that UK cat charities advise caution with.
o | Honeysuckle | lonicera | Its berries, not the sweet nectar, are what cause stomach upset.
o | Cherry laurel | prunus laurocerasus; portuguese laurel; laurel hedge | A common British hedge that releases cyanide when its leaves are crushed.
o | Cotoneaster | cotoneasters | Red berries feed birds in winter but can upset a pet's stomach.
o | Cestrum | day-blooming jessamine; night-blooming jasmine; night blooming jasmine | A nightshade relative wrongly called jasmine.
o | Heliotrope | heliotropium | Its alkaloids harm the liver slowly, chiefly in livestock.
o | Black-eyed Susan | rudbeckia | Cheerful daisy-like flowers that UK cat charities list under caution.
o | Sneezeweed | helenium | This border daisy irritates the gut and is known mainly to sheep vets.
o | Ground cherry | physalis; chinese lantern; cape gooseberry; peruvian ground cherry | The papery lantern hides a nightshade berry that is toxic when unripe.
o | Butcher's broom | ruscus | A stiff evergreen shrub that seldom appears outside British plant lists.
o | Fishtail palm | caryota; caryota mitis | Unlike most true palms kept indoors, it contains irritating crystals.
o | Moreton Bay chestnut | castanospermum; lucky bean plant; australian chestnut; black bean tree | Sold as a novelty seedling with two big seeds, few owners recognize it as toxic.
o | Wintergreen | gaultheria; checkerberry | Its oil is rich in salicylates, which cats clear very slowly.
o | Tea tree | melaleuca; tea tree oil; melaleuca alternifolia; melaleuca oil | People meet the concentrated oil rather than the plant, and small amounts can poison a cat.
o | Bloodroot | sanguinaria; sanguinaria canadensis | A white woodland flower with red sap, once used in herbal salves.
o | Death camas | zigadenus; toxicoscordion; meadow death camas; mountain death camas | A western sheep killer that house cats almost never encounter.
o | Oak | acorn; acorns; oak tree; quercus; oak leaves | Tannins harm cattle and horses most, so pets come to mind late.
q | Catnip | nepeta; nepeta cataria; catmint; catswort; cat mint; cat nip | The ASPCA lists it as toxic to cats. Eating it can cause vomiting and diarrhea, and it leaves some cats sleepy and others wound up.
x | African violet | rose; roses; orchid; orchids; sunflower; snapdragon; zinnia; christmas cactus; phalaenopsis; african violets; sunflowers; moth orchid; haworthia; hibiscus; petunia | The ASPCA lists it as nontoxic to cats.
x | Boston fern | parlor palm; areca palm; peperomia; prayer plant; money tree; calathea; swedish ivy; bamboo palm; cast iron plant; venus fly trap; maranta | The ASPCA lists it as nontoxic to cats.
x | Basil | thyme; sage; rosemary; cilantro; dill; coriander; garden sage; common sage | The ASPCA lists it as nontoxic to cats.
x | Red maple | maple; maple tree | It destroys red blood cells in horses. The ASPCA lists it as nontoxic to cats.
x | Bamboo | ponytail palm; kentia palm; cactus; prickly pear; echeveria; hens and chickens; impatiens; pansy; marigold calendula; calendula | The ASPCA lists it as nontoxic to cats.
`),
  prompt("marsupial", "A marsupial", "Living or extinct. Group names, species names and scientific names count.", `
h | Kangaroo | kangaroos; roo; macropus; joey | The best known marsupial of all, thanks to its hop and pouch.
h | Koala | koala bear; koalas; phascolarctos cinereus; phascolarctos | Often called a bear, which makes it the first marsupial many children learn.
h | Opossum | possum; opossums; possums; didelphis | The marsupial American vets actually treat, so it is an early answer in the United States.
h | Wallaby | wallabies; notamacropus | Think of a small kangaroo and you have this answer.
p | Tasmanian devil | tassie devil; tasmanian devils; sarcophilus harrisii; devil; sarcophilus | A cartoon and a contagious facial cancer make it the clever favorite.
m | Wombat | wombats | Famous for cube-shaped droppings and a pouch that opens backward.
m | Sugar glider | sugar gliders; petaurus breviceps; krefft's glider; petaurus notatus; savanna glider; biak glider; northern glider; new guinea glider; petaurus; sugar bear; sugar possum; honey glider; sugar bears | The marsupial most often seen as an exotic pet.
m | Red kangaroo | macropus rufus; osphranter rufus; osphranter | The largest living marsupial, but many people stop at plain kangaroo.
m | Virginia opossum | north american opossum; didelphis virginiana; american opossum | The only marsupial native north of Mexico.
m | Quokka | quokkas; setonix brachyurus; setonix | Smiling selfies from Rottnest Island made this small wallaby famous.
m | Bandicoot | bandicoots; perameles; isoodon | A video game star helped the name spread far beyond Australia.
m | Wallaroo | common wallaroo; euro; hill kangaroo; wallaroos; osphranter robustus; black wallaroo; eastern wallaroo; bernard's wallaroo | Its size falls between a kangaroo and a wallaby, and so does its name.
m | Thylacine | tasmanian tiger; tasmanian wolf; thylacinus cynocephalus; thylacinus | The last known one died in a Hobart zoo in 1936.
m | Tree kangaroo | tree kangaroos; tree-kangaroo; dendrolagus | A kangaroo that climbs is surprising enough to stick in memory.
z | Numbat | banded anteater; myrmecobius fasciatus; walpurti; numbats; myrmecobius | It eats termites by day and lacks a true pouch.
z | Bilby | greater bilby; bilbies; rabbit-eared bandicoot; macrotis; macrotis lagotis; easter bilby; lesser bilby; yallara; macrotis leucura | Australia promotes a chocolate Easter version instead of a rabbit.
z | Quoll | quolls; native cat; dasyurus; bronze quoll; new guinean quoll | These spotted hunters were once called native cats.
z | Tiger quoll | spotted-tailed quoll; spotted quoll; spot-tailed quoll; dasyurus maculatus | The largest meat-eating marsupial on the Australian mainland.
z | Cuscus | cuscuses; phalanger; ground cuscus; silky cuscus; mountain cuscus; blue-eyed cuscus; ornate cuscus; stein's cuscus; telefomin cuscus; woodlark cuscus; gebe cuscus; rothschild's cuscus; southern common cuscus; northern common cuscus; eastern common cuscus; common cuscus; strigocuscus; sulawesi dwarf cuscus; banggai cuscus; dwarf cuscus | A slow, woolly tree dweller found mainly in New Guinea and nearby islands.
z | Spotted cuscus | spilocuscus; common spotted cuscus; spilocuscus maculatus; admiralty island cuscus; black-spotted cuscus; blue-eyed spotted cuscus; waigeou cuscus | Males and females can differ so much in color that they look unrelated.
z | Potoroo | potoroos; potorous; long-nosed potoroo; long-footed potoroo; broad-faced potoroo; potorous tridactylus; potorous longipes | A small, truffle-eating relative of the kangaroo.
z | Bettong | bettongs; bettongia; rat-kangaroo; rat kangaroo; eastern bettong; tasmanian bettong; northern bettong; bettongia gaimardi; little bettong; nullarbor dwarf bettong; desert bettong | It can carry nest material curled in its tail.
z | Pademelon | pademelons; thylogale; tasmanian pademelon; red-necked pademelon; red-legged pademelon; dusky pademelon; brown's pademelon; mountain pademelon; calaby's pademelon; rufous-bellied pademelon; thylogale billardierii | The name of this small forest wallaby has nothing to do with melons.
z | Glider | gliders; gliding possum; flying phalanger; flying possum; volplaning possum | A general name for several possums that sail between trees on skin flaps.
z | Greater glider | southern greater glider; petauroides volans; petauroides; northern greater glider; central greater glider | A eucalyptus leaf specialist, much larger than the sugar glider.
z | Yellow-bellied glider | fluffy glider; petaurus australis | It bites V-shaped notches in bark to drink sap.
z | Squirrel glider | petaurus norfolcensis | It looks like an oversized sugar glider, and the two are often confused.
z | Mahogany glider | petaurus gracilis | A rare Queensland species that was overlooked for about a century.
z | Rock wallaby | rock-wallaby; rock wallabies; petrogale; brush-tailed rock-wallaby; black-flanked rock-wallaby; allied rock-wallaby; cape york rock-wallaby; eastern short-eared rock-wallaby; short-eared rock-wallaby; godman's rock-wallaby; herbert's rock-wallaby; mareeba rock-wallaby; mount claro rock-wallaby; sharman's rock-wallaby; proserpine rock-wallaby; purple-necked rock-wallaby; rothschild's rock-wallaby; unadorned rock-wallaby; black-footed rock-wallaby; petrogale penicillata; petrogale lateralis; wilkins' rock-wallaby | Rough foot pads grip the cliffs that this group calls home.
z | Yellow-footed rock-wallaby | ring-tailed rock-wallaby; petrogale xanthopus | Its ringed tail and orange limbs make it the most colorful of the rock wallabies.
z | Red-necked wallaby | notamacropus rufogriseus; macropus rufogriseus | A common zoo and pet wallaby with wild colonies in Britain.
z | Swamp wallaby | black wallaby; wallabia bicolor; wallabia | Females can conceive again before giving birth.
z | Tammar wallaby | tammar; dama wallaby; notamacropus eugenii; macropus eugenii | Researchers know it well as a model for marsupial reproduction.
z | Eastern grey kangaroo | eastern gray kangaroo; macropus giganteus; great grey kangaroo; great gray kangaroo; forester kangaroo | A familiar roadside kangaroo of eastern Australia.
z | Western grey kangaroo | western gray kangaroo; macropus fuliginosus | It overlaps with the eastern species, so many people fail to separate them.
z | Grey kangaroo | gray kangaroo | The shorter name covers both the eastern and western species.
z | Brushtail possum | brush-tailed possum; brushtail; trichosurus; brushtailed possum; common brushtail possum; trichosurus vulpecula; common brushtail; coppery brushtail possum; northern brushtail possum | A city rooftop pest in Australia and a costly invader in New Zealand.
z | Ringtail possum | ring-tailed possum; ringtail; western ringtail possum; pseudocheirus; green ringtail possum; lemuroid ringtail possum; herbert river ringtail possum; daintree river ringtail possum; coppery ringtail possum; golden ringtail possum; d'albertis's ringtail possum; plush-coated ringtail possum; reclusive ringtail possum; lowland ringtail possum; masked ringtail possum; painted ringtail possum; pygmy ringtail possum; vogelkop ringtail possum; weyland ringtail possum; pseudochirulus; pseudochirops; hemibelideus | Its curled tail grips branches, and it builds a round nest called a drey.
z | Water opossum | yapok; chironectes; chironectes minimus | The only truly aquatic marsupial has webbed hind feet and a sealable pouch.
z | Dunnart | dunnarts; sminthopsis; fat-tailed dunnart; stripe-faced dunnart; slender-tailed dunnart; common dunnart; julia creek dunnart; sandhill dunnart; white-footed dunnart; hairy-footed dunnart; lesser hairy-footed dunnart; kangaroo island dunnart; carpentarian dunnart; butler's dunnart; chestnut dunnart; gilbert's dunnart; grey-bellied dunnart; gray-bellied dunnart; kakadu dunnart; little long-tailed dunnart; long-tailed dunnart; ooldea dunnart; red-cheeked dunnart; sooty dunnart; white-tailed dunnart; sminthopsis crassicaudata | A mouse-sized hunter with one of the shortest pregnancies of any mammal.
z | Antechinus | antechinuses; marsupial mouse; brown antechinus; yellow-footed antechinus; dusky antechinus; agile antechinus; swamp antechinus; atherton antechinus; black-tailed antechinus; buff-footed antechinus; cinnamon antechinus; fawn antechinus; mainland dusky antechinus; silver-headed antechinus; subtropical antechinus; tasman peninsula dusky antechinus; tropical antechinus; antechinus flavipes; antechinus stuartii | Every male dies after one frantic breeding season.
z | Marsupial mole | notoryctes; southern marsupial mole; northern marsupial mole; itjaritjari; kakarratul; notoryctes typhlops; notoryctes caurinus | This blind, golden desert digger evolved separately from true moles.
z | Common wombat | bare-nosed wombat; vombatus ursinus; vombatus | Mange is a serious problem for this widespread species.
z | Hairy-nosed wombat | lasiorhinus; southern hairy-nosed wombat; northern hairy-nosed wombat; yaminon; lasiorhinus latifrons; lasiorhinus krefftii | The northern species is among the world's rarest large mammals.
z | Short-tailed opossum | monodelphis; laboratory opossum; gray short-tailed opossum; grey short-tailed opossum; monodelphis domestica; brazilian short-tailed opossum; emilia's short-tailed opossum; handley's short-tailed opossum; long-nosed short-tailed opossum; osgood's short-tailed opossum; peruvian short-tailed opossum; pygmy short-tailed opossum; sepia short-tailed opossum; one-striped opossum; ihering's three-striped opossum; northern three-striped opossum; three-striped opossum; amazonian red-sided opossum; hooded red-sided opossum; northern red-sided opossum; yellow-sided opossum; reig's opossum; ronald's opossum; southern red-sided opossum | The gray species was the first marsupial to have its genome sequenced.
z | Mouse opossum | mouse opossums; marmosa; marmosa murina; linnaeus's mouse opossum; robinson's mouse opossum; mexican mouse opossum; red mouse opossum; alston's mouse opossum; woolly mouse opossum; guajira mouse opossum; heavy-browed mouse opossum; quechuan mouse opossum; rufous mouse opossum; tyler's mouse opossum; bare-tailed woolly mouse opossum; little woolly mouse opossum; tate's woolly mouse opossum; white-bellied woolly mouse opossum; grayish mouse opossum; greyish mouse opossum; kalinowski's mouse opossum; tlacuatzin; micoureus; brazilian mouse opossum | Tiny, big-eyed and mostly pouchless, it lives in Central and South American trees.
z | Common opossum | didelphis marsupialis; southern opossum; black-eared opossum; big-eared opossum; didelphis aurita | The Virginia opossum's tropical cousin of Central and South America.
z | Honey possum | tarsipes rostratus; noolbenger; tarsipes | It lives on nectar and pollen, and its sperm are the longest of any mammal.
z | Feathertail glider | feather-tailed glider; pygmy glider; acrobates; pygmy gliding possum; feather-tailed possum; acrobates pygmaeus; distoechurus | The world's smallest gliding mammal weighs little more than a coin.
z | Hare-wallaby | hare wallaby; hare-wallabies; lagorchestes; spectacled hare-wallaby; eastern hare-wallaby; lake mackay hare-wallaby; banded hare-wallaby; munning; lagostrophus fasciatus; merrnine; lagostrophus | Its speed and habit of crouching in a shallow nest recall a hare.
z | Nail-tail wallaby | nailtail wallaby; onychogalea; nail-tailed wallaby; bridled nail-tail wallaby; flashjack; bridled nailtail wallaby; onychogalea fraenata; northern nail-tail wallaby; crescent nail-tail wallaby | A small spur at the tail tip gives it the name, and its purpose is unknown.
z | Agile wallaby | sandy wallaby; notamacropus agilis; river wallaby; macropus agilis | The common wallaby of Australia's tropical north, also found in New Guinea.
z | Whiptail wallaby | pretty-faced wallaby; notamacropus parryi | White cheek stripes earned it the nickname pretty-faced wallaby.
z | Parma wallaby | notamacropus parma; white-throated wallaby | Thought extinct until a population turned up on a New Zealand island in 1965.
z | Eastern quoll | dasyurus viverrinus; eastern native cat | It vanished from the mainland in the 1960s and survived in Tasmania.
z | Western quoll | chuditch; dasyurus geoffroii | Once spread across much of Australia, it is now mostly confined to the southwest.
z | Northern quoll | dasyurus hallucatus | The smallest Australian quoll has crashed in numbers where cane toads arrived.
z | Bennett's wallaby | bennetts | The Tasmanian form of the red-necked wallaby is the one most often kept as a pet.
z | Common ringtail possum | common ringtail; pseudocheirus peregrinus | It nests in Australian backyards and eats its own soft droppings to get more from leaves.
o | Brush wallaby | western brush wallaby; black-gloved wallaby; notamacropus irma; black-striped wallaby; toolache wallaby; notamacropus dorsalis; notamacropus greyi | Several medium-sized wallabies that few people outside Australia can name.
o | Antilopine kangaroo | antilopine wallaroo; osphranter antilopinus | Its fine coat was likened to an antelope's.
o | Monjon | petrogale burbidgei | The smallest rock wallaby lives in the remote Kimberley.
o | Nabarlek | petrogale concinna; little rock-wallaby | It can keep growing extra molars throughout life, like a manatee.
o | Dorcopsis | forest wallaby; dorcopsulus; gray dorcopsis; grey dorcopsis; black dorcopsis; brown dorcopsis; white-striped dorcopsis; macleay's dorcopsis; small dorcopsis | New Guinea forest wallabies that rarely appear in Western zoos.
o | Dingiso | bondegezou; dendrolagus mbaiso | A black and white tree kangaroo first described by scientists in 1995.
o | Tenkile | scott's tree-kangaroo; dendrolagus scottae | A critically endangered tree kangaroo from Papua New Guinea's Torricelli Mountains.
o | Matschie's tree-kangaroo | huon tree-kangaroo; dendrolagus matschiei | The tree kangaroo most often seen in North American zoos.
o | Goodfellow's tree-kangaroo | dendrolagus goodfellowi; ornate tree-kangaroo; golden-mantled tree-kangaroo; dendrolagus pulcherrimus | Two golden stripes run down its chestnut back.
o | Lumholtz's tree-kangaroo | dendrolagus lumholtzi; bennett's tree-kangaroo; dendrolagus bennettianus; australian tree-kangaroo | Australia itself has only two tree kangaroo species, both in Queensland.
o | Doria's tree-kangaroo | dendrolagus dorianus; grizzled tree-kangaroo; ifola; lowlands tree-kangaroo; seri's tree-kangaroo; ursine tree-kangaroo; wondiwoi tree-kangaroo; vogelkop tree-kangaroo | One of several New Guinea climbers that differ mainly in range and color.
o | Musky rat-kangaroo | hypsiprymnodon moschatus; hypsiprymnodon | This primitive relative bounds on four feet instead of hopping on two.
o | Rufous rat-kangaroo | rufous bettong; aepyprymnus rufescens; aepyprymnus | A reddish nest builder of eastern Australia's grassy woods.
o | Desert rat-kangaroo | caloprymnus; caloprymnus campestris; oolacunta | Declared lost, found again in 1931, and then lost once more.
o | Mulgara | mulgaras; dasycercus; brush-tailed mulgara; little mulgara; northern mulgara; southern mulgara | A desert hunter that stores fat in its carrot-shaped tail.
o | Kowari | brushy-tailed marsupial rat; dasyuroides byrnei; dasyuroides; byrne's marsupial mouse | A bold desert predator with a black, brush-tipped tail.
o | Dibbler | southern dibbler; parantechinus apicalis; parantechinus; northern dibbler | Rediscovered in 1967 after being thought extinct.
o | Phascogale | tuan; phascogales; wambenger; brush-tailed phascogale; red-tailed phascogale; northern brush-tailed phascogale; phascogale tapoatafa; red-tailed wambenger | A tree-climbing hunter whose tail hairs flare like a bottlebrush.
o | Planigale | planigales; common planigale; long-tailed planigale; narrow-nosed planigale; paucident planigale; new guinean planigale; cracking-clay pilbara planigale; orange-headed pilbara planigale; giles' planigale; planigale ingrami | A flattened skull lets it hunt inside cracks in dry clay.
o | Ningaui | wongai ningaui; southern ningaui; pilbara ningaui | A tiny spiky-haired insect eater described only in the 1970s.
o | Kultarr | antechinomys laniger; antechinomys; jerboa-marsupial; wuhl-wuhl | Long hind legs make it look as if it hops, but it bounds on all fours.
o | Kaluta | little red kaluta; dasykaluta; dasykaluta rosamondae; pseudantechinus rosamondae | A small russet hunter of the Pilbara's spinifex country.
o | Dasyure | new guinean dasyure; myoictis; murexia; speckled dasyure; three-striped dasyure; wallace's dasyure; tate's three-striped dasyure; woolley's three-striped dasyure; black-tailed dasyure; broad-striped dasyure; habbema dasyure; long-nosed dasyure; short-furred dasyure; neophascogale | Little-studied hunters of New Guinea's forests.
o | Marsupial shrew | phascolosorex; narrow-striped marsupial shrew; red-bellied marsupial shrew | It resembles a shrew only in size and shape.
o | False antechinus | pseudantechinus; alexandria false antechinus; fat-tailed false antechinus; ningbing false antechinus; rory cooper's false antechinus; sandstone false antechinus; woolley's false antechinus; fat-tailed pseudantechinus | A fat-tailed look-alike of the better known antechinus.
o | Leadbeater's possum | fairy possum; gymnobelideus leadbeateri; gymnobelideus | The state animal of Victoria depends on hollow old mountain ash trees.
o | Mountain pygmy possum | burramys; burramys parvus; mountain pygmy-possum | First known from a fossil, then found alive in a ski hut in 1966.
o | Pygmy possum | pygmy possums; cercartetus; pygmy-possum; eastern pygmy possum; western pygmy possum; little pygmy possum; tasmanian pygmy possum; long-tailed pygmy possum; cercartetus nanus | A thumb-sized nectar feeder that becomes torpid in the cold.
o | Striped possum | dactylopsila trivirgata; dactylopsila; common striped possum | Skunk stripes, a strong odor and one long finger for digging out grubs.
o | Scaly-tailed possum | wyulda; ilangnalya; wyulda squamicaudata | A bare, rasp-like tail sets this Kimberley possum apart.
o | Rock-haunting ringtail possum | rock ringtail possum; petropseudes; petropseudes dahli; rock possum | It shelters in rock piles rather than tree hollows.
o | Bear cuscus | ailurops; sulawesi bear cuscus; talaud bear cuscus; bear phalanger; ailurops ursinus | A large leaf eater of Sulawesi, unusually far west for a marsupial.
o | Woolly opossum | caluromys; bare-tailed woolly opossum; brown-eared woolly opossum; derby's woolly opossum; caluromys derbianus | A thick-furred canopy dweller of Central and South America.
o | Black-shouldered opossum | caluromysiops; caluromysiops irrupta | Dark bands run from its shoulders down to its front feet.
o | Four-eyed opossum | philander; metachirus; gray four-eyed opossum; grey four-eyed opossum; brown four-eyed opossum; anderson's four-eyed opossum; deltaic four-eyed opossum; mcilhenny's four-eyed opossum; southeastern four-eyed opossum; philander opossum | Pale spots above the eyes give it the name.
o | Slender opossum | slender mouse opossum; marmosops; andean slender mouse opossum; bishop's slender opossum; brazilian slender opossum; creighton's slender opossum; delicate slender opossum; dusky slender opossum; gray slender opossum; grey slender opossum; handley's slender opossum; junin slender opossum; narrow-headed slender opossum; neblina slender opossum; panama slender opossum; pantepui slender opossum; pinheiro's slender opossum; spectacled slender opossum; tschudi's slender opossum; white-bellied slender opossum | A diverse South American group that only specialists tell apart.
o | Lutrine opossum | little water opossum; lutreolina; thick-tailed opossum; lutreolina crassicaudata; big lutrine opossum; massoia's lutrine opossum | Long-bodied and weasel-like, it swims well but lacks webbed feet.
o | Bushy-tailed opossum | glironia; glironia venusta | A furry tail makes it an exception among mostly bare-tailed opossums.
o | Patagonian opossum | lestodelphys halli; lestodelphys | It lives farther south than any other marsupial.
o | White-eared opossum | didelphis albiventris; andean white-eared opossum; guianan white-eared opossum; didelphis pernigra | A South American relative of the Virginia opossum with pale ears.
o | Fat-tailed mouse opossum | fat-tailed opossum; thylamys; common fat-tailed mouse opossum; elegant fat-tailed mouse opossum; thylamys elegans; argentine fat-tailed mouse opossum; buff-bellied fat-tailed mouse opossum; dry chaco fat-tailed opossum; dwarf fat-tailed mouse opossum; karimi's fat-tailed mouse opossum; mesopotamian fat-tailed opossum; paraguayan fat-tailed mouse opossum; tate's fat-tailed mouse opossum; white-bellied fat-tailed mouse opossum; yaca | Fat stored in its tail carries it through lean seasons.
o | Gracile opossum | gracile mouse opossum; gracilinanus; cryptonanus; agile gracile opossum; brazilian gracile opossum; aceramarca gracile opossum; emilia's gracile opossum; northern gracile opossum; wood sprite gracile opossum; agricola's gracile opossum; chacoan gracile opossum; guahiba gracile opossum; red-bellied gracile opossum; unduavi gracile opossum; chacoan pygmy opossum; chacodelphys | Among the smallest American opossums, and seldom seen by anyone.
o | Shrew opossum | rat opossum; caenolestid; caenolestes; incan caenolestid; long-nosed caenolestid; paucituberculata; dusky shrew opossum; andean caenolestid; incan shrew opossum; rhyncholestes; lestoros; northern caenolestid | A small Andean order of its own that is easily mistaken for a rodent.
o | Pig-footed bandicoot | chaeropus; northern pig-footed bandicoot; southern pig-footed bandicoot; chaeropus ecaudatus | This extinct animal ran on hoof-like toes.
o | Barred bandicoot | eastern barred bandicoot; perameles gunnii; western barred bandicoot; marl; perameles bougainville; shark bay bandicoot; southwestern barred bandicoot; nullarbor barred bandicoot; desert bandicoot; liverpool plains striped bandicoot; south-eastern striped bandicoot | Pale stripes mark its rump, and foxes nearly wiped it out on the mainland.
o | Long-nosed bandicoot | perameles nasuta | A nocturnal digger that leaves cone-shaped holes in eastern Australian lawns.
o | Brown bandicoot | southern brown bandicoot; isoodon obesulus; northern brown bandicoot; golden bandicoot; isoodon macrourus; isoodon auratus | A short-nosed, rounded digger that can persist in suburban gardens.
o | Spiny bandicoot | echymipera; common echymipera; long-nosed echymipera; clara's echymipera; david's echymipera; menzies' echymipera; common spiny bandicoot; seram bandicoot; rhynchomeles; mouse bandicoot; microperoryctes; striped bandicoot; arfak pygmy bandicoot; papuan bandicoot; giant bandicoot; raffray's bandicoot; peroryctes | New Guinea's coarse-haired bandicoots are little known elsewhere.
o | Diprotodon | diprotodon optatum | The largest marsupial ever was a rhinoceros-sized plant eater.
o | Marsupial lion | thylacoleo; thylacoleo carnifex; wakaleo | Its bolt-cutting premolars were unlike those of any living carnivore.
o | Short-faced kangaroo | procoptodon; giant short-faced kangaroo; procoptodon goliah; sthenurus; simosthenurus; sthenurine; giant kangaroo | Ice Age giants that may have walked rather than hopped.
o | Marsupial tapir | palorchestes; palorchestes azael | An extinct, clawed oddity with unusual fixed-angle elbows.
o | Macropod | macropodidae; macropodiformes; diprotodont; diprotodontia; diprotodontian | A scientific group name for kangaroos, wallabies and their relatives.
o | Dasyurid | dasyuridae; dasyuromorph; dasyuromorphia; carnivorous marsupial | The meat-eating family of quolls, devils and dunnarts is rarely named as a whole.
o | Marsupial sabertooth | thylacosmilus; thylacosmilus atrox; sparassodont; sparassodonta; saber-toothed marsupial; borhyaena | Often called a marsupial, although many scientists now place it just outside the living group.
o | Zygomaturus | nototherium; euryzygoma; diprotodontid | A bull-sized plant eater related to Diprotodon and known only to fossil fans.
o | Phascolonus | giant wombat; phascolonus gigas; ramsayia | An extinct giant relative of the living wombats that few people can name.
o | Boodie | burrowing bettong; bettongia lesueur | The only member of the kangaroo group that lives in burrows.
o | Woylie | brush-tailed bettong; bettongia penicillata; brush-tailed rat-kangaroo | This truffle digger recovered once and then crashed again.
o | Gilbert's potoroo | ngilgyte; potorous gilbertii | Among the rarest mammals in Australia, it was rediscovered in 1994.
o | Mala | rufous hare-wallaby; lagorchestes hirsutus | Fenced sanctuaries keep this small desert wallaby from vanishing.
o | Ampurta | crest-tailed mulgara | Its recovery followed the crash of rabbits and their predators in the desert.
o | Bobuck | mountain brushtail possum; short-eared possum; mountain possum | A heavier, forest-dwelling relative of the city brushtail.
o | Quenda | southwestern brown bandicoot; isoodon fusciventer | Perth gardeners know this digging bandicoot by its Noongar name.
o | Triok | trioks; great-tailed triok; long-fingered triok; tate's triok | New Guinea's striped, long-fingered possums are obscure even to zoo staff.
q | Monito del monte | colocolo opossum; dromiciops; dromiciops gliroides; little monkey of the mountain; chumaihuen | Native to Chile and Argentina, it is more closely related to Australian marsupials than to other American ones.
x | Platypus | echidna; duck-billed platypus; spiny anteater; monotreme | It lays eggs, so it is a monotreme.
x | Tasmanian native hen | kiwi; emu; cassowary; kookaburra | That is a bird.
x | Dingo | rabbit; flying squirrel; chinchilla; hare; bat; flying fox; anteater; sloth; kangaroo rat; jerboa; kangaroo mouse; rat; mouse; hedgehog; pangolin; armadillo; shrew; mole | That is a placental mammal.
x | Lemur | tarsier; bushbaby | That is a primate.
`),
];
