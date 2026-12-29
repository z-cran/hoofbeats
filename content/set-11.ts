// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set11 = [
  prompt("household-toxin", "A household item toxic to pets", "Not food and not plants. Medicines, cleaners, garage and garden products, and small objects all count.", `
h | Antifreeze | ethylene glycol; engine coolant; coolant; radiator fluid | Its sweet taste and deadly kidney damage make this the textbook household poison
h | Rat poison | rodenticide; mouse bait; rat bait; mouse poison; anticoagulant rodenticide; warfarin; brodifacoum; decon; d-con; bromethalin; cholecalciferol; mouse trap poison; rodenticides; bromadiolone; diphacinone; tomcat bait; rat bait station; rodent bait; mouse and rat poison; long acting anticoagulant; difethialone; chlorophacinone; mouse trap bait; rat baits; mouse killer; rat killer; rodent poison | Made to kill mammals, so pets are an obvious accidental victim
h | Bleach | chlorine bleach; clorox; sodium hypochlorite; laundry bleach | Under nearly every sink, and the label warns everyone about it
h | Cleaning products | household cleaners; cleaning supplies; cleaners; cleaner; chemicals; disinfectant; disinfectants; pine sol; pine oil; lysol; cleaning chemicals; all purpose cleaner; cleaning solution; vinegar cleaner; cleaning spray; carpet cleaner; bathroom cleaner; floor cleaner; mr clean; cleaning fluids | The broad answer that covers the whole cupboard under the sink
h | Human medication | medications; medication; medicine; pills; drugs; human medicine; prescription drugs; human medications; prescription medication; meds; medicines; tablets; owner's medication; over the counter medication; vitamins and medication; antibiotics; statins; cholesterol medication; antipsychotics; seroquel; erectile dysfunction pills; viagra; lithium | Dropped pills and chewed bottles are a classic reason for poison calls
p | Pennies | penny; coins; zinc; zinc coins; zinc penny; coin; metal; loose change | US pennies minted since 1982 are mostly zinc, which destroys red blood cells
m | Ibuprofen | advil; motrin; NSAIDs; NSAID; painkillers; anti-inflammatories | Common in purses and nightstands, and it ulcerates the stomach and injures kidneys
m | Acetaminophen | tylenol; paracetamol; tylenol pm; excedrin; nyquil and tylenol; panadol | Vet staff know it as the painkiller that is deadly to cats
m | Aspirin | salicylates; salicylate; pepto bismol; bismuth subsalicylate; salicylic acid; wart remover | An old standby painkiller, and cats clear it very slowly
m | Naproxen | aleve | Less often named than ibuprofen, but its long half-life in dogs is dangerous
m | Batteries | battery; button battery; button batteries; alkaline battery; disc battery; lithium battery; AA battery | Leaking alkali and electric current burn the mouth and esophagus
m | Laundry detergent pods | laundry pods; detergent; laundry detergent; tide pods; detergent pods; dishwasher pods; dishwasher detergent; dishwasher tablets; laundry soap; dish soap; dish detergent; washing powder; dishwashing liquid | Pressurized concentrate bursts when bitten and can be inhaled
m | Fabric softener | dryer sheets; dryer sheet; fabric softener sheets; cationic detergent; fabric softener sheet | Cationic detergents burn the mouth, unlike most ordinary soaps
m | Slug bait | snail bait; metaldehyde; slug pellets; slug and snail bait; snail pellets | Metaldehyde is known for the shake and bake picture of tremors and overheating
m | Insecticides | insecticide; pesticides; pesticide; bug spray; ant bait; ant traps; roach bait; roach motel; roach traps; ant poison; fly bait; insect spray; organophosphates; carbamates; raid; ant trap; wasp spray; methomyl; imidacloprid; bug killer; ant killer; bug bomb; fogger; insect fogger; flea bomb; bug poison; roach killer; wasp killer; roach poison; pest control products | A broad garden and kitchen group, from ant bait to organophosphates
m | Dog flea products | permethrin; dog flea medicine; dog flea treatment; flea medicine; flea collar; flea and tick medication; pyrethrins; k9 advantix; flea treatment; pyrethrin; flea spray; tick collar; amitraz; flea meds; spot on flea treatment; flea drops; flea and tick drops; flea shampoo; flea and tick medicine; frontline plus | Permethrin made for dogs causes tremors in cats, a well-known mix-up
m | Cigarettes | nicotine; tobacco; cigarette; vape; vape juice; e-cigarettes; nicotine gum; nicotine patch; e-liquid; cigars; chewing tobacco; e-cigarette; cigarette butts; vapes; nicotine patches; ecigarette; nicotine pouches | Nicotine acts fast, and vape liquid has made exposures more concentrated
m | Essential oils | tea tree oil; essential oil; melaleuca oil; pennyroyal oil; oil diffuser; diffuser; wintergreen oil; peppermint oil; eucalyptus oil; cinnamon oil | Diffusers made this a familiar warning, especially tea tree oil and cats
m | Mothballs | moth balls; naphthalene; paradichlorobenzene; moth crystals; moth ball | Naphthalene can damage red cells, though fewer homes keep mothballs now
m | Fertilizer | bone meal; blood meal; plant food; fertiliser; lawn fertilizer; rose food | Organic types smell like food because they contain bone or blood meal
m | Gasoline | petrol; motor oil; kerosene; diesel; gas; fuel; engine oil; petroleum distillates; lamp oil; lighter fluid; hydrocarbons; tiki torch fuel; petroleum products; torch fuel; charcoal lighter fluid; diesel fuel; WD-40; tiki torch fluid; lamp fuel | Garage hydrocarbons are most dangerous when inhaled into the lungs
m | Herbicides | weed killer; roundup; glyphosate; herbicide; paraquat; weedkiller; 2,4-D; weed and feed; crabgrass killer | Many people suspect the lawn first, although most products act as irritants
m | Lead paint | lead; paint chips; fishing sinker; fishing weights; lead weights; lead sinkers; old paint; curtain weights; paint | Old houses keep lead poisoning alive, especially during renovation
m | Toilet bowl cleaner | toilet cleaner; toilet tablets; toilet bowl tablets; toilet water | Dogs drink from the bowl, so tank tablets come to mind quickly
m | Drain cleaner | drano; lye; oven cleaner; caustic soda; sodium hydroxide; alkalis; acids; corrosives; alkali; rust remover; hydrofluoric acid; drain opener; liquid plumber; corrosive; descaler; drain-o; draino; liquid-plumr | Strong alkali causes deep burns that can scar the esophagus
m | Paint thinner | turpentine; mineral spirits; solvents; acetone; solvent; paint remover; nail polish remover; paint stripper; white spirit; nail polish | Solvents irritate skin and lungs, and usually sit on a garage shelf
m | Marijuana | cannabis; THC; weed; pot; edibles; hashish | Now a common finding in wobbly, dribbling dogs
z | Rubbing alcohol | isopropyl alcohol; isopropanol; hand sanitizer; mouthwash; hand gel; perfume; alcohol; cologne; aftershave; hand sanitiser | Absorbed through skin as well as swallowed, and found in sanitizer and mouthwash
z | Windshield washer fluid | windshield wiper fluid; methanol; windscreen wash; de-icer; washer fluid; deicer; antifreeze windshield fluid; wood alcohol; screenwash | Contains methanol, and is often forgotten next to antifreeze
z | Gorilla Glue | glue; expanding glue; wood glue; polyurethane glue; adhesive; expanding foam; diisocyanate glue; polyurethane adhesive; epoxy; caulk; spray foam; insulation foam; construction adhesive | It expands in the stomach into a hard mass that often needs surgery
z | Vitamin D supplement | vitamin D; vitamins; multivitamins; prenatal vitamins; supplements; vitamin; vitamin D3; multivitamin; calcium supplements; vitamin d pills; fish oil with vitamin d; niacin | Seems harmless, but excess raises calcium and damages kidneys
z | Iron supplements | iron; iron pills; oxygen absorber; oxygen absorbers; iron tablets; iron supplement | Prenatal vitamins and oxygen absorbers are overlooked sources of iron
z | Hand warmers | hand warmer; heat packs; foot warmers | The powder inside is iron, which few people realize
z | Antidepressants | prozac; effexor; SSRI; SSRIs; venlafaxine; antidepressant; zoloft; fluoxetine; sertraline; bupropion; lexapro | Cats seem to like venlafaxine capsules, and overdose causes serotonin syndrome
z | ADHD medication | adderall; ritalin; amphetamines; methylphenidate; vyvanse; amphetamine; adhd meds | Stimulants cause racing heart and tremors, but owners may not mention them
z | Heart medication | blood pressure medication; beta blockers; calcium channel blockers; amlodipine; heart medicine; blood pressure pills; metoprolol; diltiazem; digoxin; beta blocker; ACE inhibitors; lisinopril; blood pressure medicine; blood pressure meds; heart pills | A few pills can drop a small pet's blood pressure dangerously
z | Cold medicine | pseudoephedrine; sudafed; cough syrup; cough medicine; decongestant; decongestants; dextromethorphan; phenylephrine; flu medicine; nyquil; cold and flu medicine; antihistamines; benadryl; allergy medicine; dayquil | The decongestant in it, not the cold remedy label, is the main danger
z | Sleeping pills | ambien; zolpidem; sleep aids; lunesta; sleep medication; sleep aid; melatonin | Some dogs become agitated rather than sleepy after zolpidem
z | Opioids | opioid; oxycodone; fentanyl patch; fentanyl; hydrocodone; codeine; tramadol; narcotics; vicodin; morphine; heroin; suboxone | Discarded fentanyl patches still hold enough drug to harm a pet
z | Illicit drugs | cocaine; methamphetamine; LSD; ecstasy; MDMA; street drugs; recreational drugs; meth; illegal drugs; magic mushrooms | Real cases occur, though people hesitate to say so in an exam room
z | Asthma inhaler | albuterol; inhaler; inhalers; salbutamol; albuterol inhaler; steroid inhaler | A punctured canister delivers many albuterol doses in one bite
z | Eye drops | visine; nasal spray; imidazoline; afrin; oxymetazoline; tetrahydrozoline; decongestant spray; nose spray | Imidazoline drops seem trivial, yet they slow the heart and sedate deeply
z | Thyroid medication | levothyroxine; thyroid pills | Often recalled late because dogs tolerate far more than people do
z | Diabetes medication | insulin; glipizide; oral hypoglycemics; diabetic medication; sulfonylurea; glyburide; metformin | Sulfonylurea tablets can cause low blood sugar lasting a day or more
z | Birth control pills | birth control; estrogen; oral contraceptives; contraceptives; hormone cream; estrogen cream; estradiol | The foil pack attracts chewing, but estrogen is the ingredient of concern
z | 5-fluorouracil cream | 5-fluorouracil; 5-FU; efudex; fluorouracil; 5FU; chemotherapy cream; fluorouracil cream | Tiny amounts of this skin cancer cream can cause fatal seizures in dogs
z | Psoriasis cream | calcipotriene; dovonex; calcipotriol | It contains a vitamin D analogue, which surprises people who expect a steroid
z | Minoxidil | rogaine; hair loss treatment; hair growth foam; regaine; hair loss medication | Cats have died after small skin exposures to this hair loss product
z | Zinc oxide cream | diaper rash cream; sunscreen; diaper cream; desitin; zinc oxide; calamine lotion; sudocrem; sun cream; nappy cream; diaper ointment | Dogs lick up diaper cream, which usually causes vomiting
z | Toothpaste | fluoride; fluoride toothpaste; xylitol toothpaste | Fluoride and sometimes xylitol make a bathroom staple a hazard
z | Xylitol | sugar free gum; gum; sugarless gum; sugar free mints; birch sugar | Better known as a food hazard, but gum sits in many handbags
z | Ice melt | rock salt; road salt; ice melter; de-icing salt; salt; deicing salt; ice melting salt; water softener salt; calcium chloride; grit salt | A seasonal hazard, picked up on paws and licked off
z | Homemade play dough | play dough; salt dough; salt dough ornament; playdough; play doh; salt dough ornaments; modeling clay; homemade playdough | The salt in it, not the flour, causes the poisoning
z | Liquid potpourri | potpourri; potpourri oil; simmer pot oil; wax melts; scented oil; air freshener; plug in air freshener; reed diffuser; febreze | Cats lap or step in simmer pots and get cationic detergent burns
z | Overheated nonstick pans | teflon; nonstick cookware; PTFE; nonstick pan; teflon pan; nonstick pans; non-stick pan; non stick cookware; teflon fumes; non-stick pans; self cleaning oven fumes; PTFE fumes; frying pan | Bird vets think of this first, since the fumes kill birds quickly
z | Carbon monoxide | car exhaust; furnace fumes; exhaust fumes; gas leak | An odorless gas, so it is easily left off a list of items
z | Matches | matchbook; matchbox; match; match heads; potassium chlorate; match box; matchsticks | The match heads can contain chlorates, which oxidize hemoglobin
z | Fireworks | firecrackers; sparklers; firework; sparkler; flares | People think of noise fears first, not the metals inside them
z | Glow sticks | glow stick; glow jewelry; glowsticks; dibutyl phthalate; glow necklace | Cats bite them and foam at the mouth from the bitter liquid
z | Ammonia | windex; glass cleaner; window cleaner | An old-fashioned cleaner that irritates eyes and airways
z | Gopher bait | mole bait; zinc phosphide; strychnine; mole poison; gopher poison; phosphide; aluminum phosphide; vole bait; phosphides; mole worms | Less familiar than rat bait, and may contain phosphide or strychnine
z | Pool chemicals | pool chlorine; chlorine; chlorine tablets; pool shock; pool cleaner; muriatic acid; hydrochloric acid; hot tub chemicals; chlorine tabs; pool tablets | Only homes with a pool have concentrated chlorine and acid around
z | Borax | boric acid; slime | Sold as a gentle natural cleaner, so its toxicity gets overlooked
z | Caffeine pills | caffeine; diet pills; energy pills; pre workout; weight loss pills; preworkout | Concentrated tablets carry far more risk than a sip of coffee
z | Muscle relaxants | baclofen; cyclobenzaprine; flexeril; carisoprodol; muscle relaxer; muscle relaxant; methocarbamol; soma; tizanidine; muscle relaxers | Baclofen can put a dog in a coma, but few owners know the name
z | Topical pain cream | flurbiprofen; diclofenac gel; voltaren; bengay; icy hot; lidocaine cream; pain relief cream; muscle rub; lidocaine; voltaren gel; methyl salicylate; diclofenac; lidocaine patch | Cats have died after licking treated skin of an owner
z | Pet medications | pet medicine; carprofen; rimadyl; flavored pet medication; dog arthritis pills; heartworm pills; heartworm medication; ivermectin; deramaxx; dewormer; horse dewormer; horse wormer; chewable pet medicine; ivermectin paste; galliprant; pet meds; joint supplements; joint supplement; glucosamine | Flavored chewables tempt dogs to eat the whole bottle
z | Swimming pool algaecide | algaecide; copper sulfate; root killer | Copper compounds are strong irritants that few people store
z | Wood preservative | treated wood; arsenic; pressure treated wood ash; creosote; deck sealer; wood stain; deck sealant; pressure treated wood; pressure treated lumber | Older treated lumber contained arsenic, and burning concentrates it in ash
z | Compost | compost pile; garbage; trash; moldy trash; mycotoxins | Molds in rotting food make toxins that cause tremors
z | Zinc hardware | nuts and bolts; galvanized metal; galvanized cage; zipper; bolts; galvanized wire; board game pieces; nut and bolt; monopoly piece; jewelry; washers | Galvanized nuts and cage parts cause the same hemolysis as pennies
z | Cosmetics | makeup; hair dye; lotion; hair relaxer; perm solution; lipstick; shampoo; deodorant; soap; hair removal cream; moisturizer; hair products; body lotion; bar soap; hair color; lip balm; chapstick; dandruff shampoo; body wash | Most makeup only upsets the stomach, so people rank it low
z | Fire starter logs | fire starter log; firestarter; duraflame log; artificial log; fire log; firelighters; firestarter logs | Usually more of a blockage risk, though some contain heavy metals
z | Ant and wasp dust | carbaryl; sevin dust; sevin | Carbaryl dust is a carbamate, once a garden shed staple
z | Rose insecticide | disulfoton; systemic rose food | Disulfoton mixed with rose food draws dogs because of the bone meal
z | Anti-anxiety medication | xanax; alprazolam; benzodiazepines; benzodiazepine; valium; diazepam; klonopin; clonazepam; ativan; lorazepam; anxiety medication; buspirone; sedatives | Benzodiazepines make some dogs frantic instead of calm
z | Smoke | secondhand smoke; cigarette smoke; smoke inhalation; wildfire smoke; fumes; fire smoke | Cats groom tobacco residue off their coats and birds have delicate lungs
z | Super glue | superglue; cyanoacrylate; krazy glue; instant glue; nail glue | It bonds lips and fur in seconds but does not swell like Gorilla Glue
o | Isoniazid | tuberculosis medication | A tuberculosis drug that causes severe seizures, but few homes have it
o | Propylene glycol | pet safe antifreeze; RV antifreeze | Sold as the safer antifreeze, yet it can still cause acidosis
o | Cocoa mulch | cocoa bean mulch; cocoa bean hulls; mulch; cocoa shell mulch | A garden product with the same stimulants as chocolate
o | Fireplace color crystals | fire color packets; copper chloride; mystical fire; colored fire packets; fire color crystals; campfire color packets | The pretty flames come from copper salts, which corrode the gut
o | Camphor | vicks; vicks vaporub; vapor rub; tiger balm | Hidden in chest rubs, and it can cause seizures
o | Mercury thermometer | mercury; thermometer; fluorescent bulb; compact fluorescent light bulb; light bulb; fluorescent lamp | Glass thermometers are rare now, and swallowed liquid mercury is poorly absorbed
o | Alpha-lipoic acid | lipoic acid; ALA; alpha lipoic acid supplement | This antioxidant is far more toxic to cats than to dogs
o | 5-HTP | 5-hydroxytryptophan; griffonia | A sleep and mood supplement that can trigger serotonin syndrome in dogs
o | Herbal supplements | ephedra; ma huang; herbal supplements; guarana; herbal supplement; kratom; st johns wort; saint johns wort | Herbal products feel natural, so owners may not report them
o | DEET | insect repellent; mosquito repellent; bug repellent | Made for people and bugs, and cats are especially sensitive to it
o | Lava lamp | lava lamp fluid; snow globe; snow globe liquid; bubble light; snowglobe | A novelty item, but some snow globes contain ethylene glycol
o | Photographic developer | photo developer; developer solution; hydroquinone | Hydroquinone was a real darkroom hazard before digital cameras
o | Phenol disinfectant | phenol; phenols; dettol; creolin; cresol; coal tar; phenolic cleaner; tar | Cats handle phenols poorly, and coal tar products contain them
o | Quaternary ammonium cleaner | benzalkonium chloride; quats; antibacterial wipes; disinfectant wipes; disinfecting wipes; clorox wipes; quaternary ammonium; lysol wipes; benzethonium chloride | Cats groom these cleaners off their paws and develop mouth ulcers
o | Hydrogen peroxide | peroxide; benzoyl peroxide; acne cream; hair bleach; oxygen bleach; oxiclean; hydrogen peroxide 3 percent | Known for making dogs vomit, so its own stomach damage is overlooked
o | Phosphate enema | fleet enema; enema | Safe for many people, but it can kill a cat through electrolyte shifts
o | Loperamide | imodium; antidiarrheal | Collies with the MDR1 mutation can be deeply sedated by it
o | Gabapentin liquid | pregabalin; lyrica; gabapentin | Human liquid forms may contain xylitol, a detail vets learn early
o | Cancer medication | cancer medication; chemotherapy drugs; chemo pills; chemotherapy; methotrexate | Oral cancer drugs are rarer at home but harm marrow and gut
o | Steroid and other skin creams | steroid cream; cortisone cream; hydrocortisone cream; steroids; tacrolimus; retinol; hydrocortisone; tretinoin; prednisone; tacrolimus cream; retinoid cream; skin cream | Skin creams get licked off, and few people list them by name
o | Triple antibiotic ointment | neosporin; antibiotic ointment; bacitracin; polymyxin | Rarely, cats have had severe allergic reactions to it
o | Phenazopyridine | azo; pyridium; urinary pain relief pills | This urinary pain reliever can oxidize feline hemoglobin
o | Benzocaine spray | benzocaine; orajel; teething gel; dibucaine; hemorrhoid cream; preparation H | Numbing sprays can cause methemoglobinemia, especially in cats
o | Antacids | tums; antacid; calcium carbonate | Mild in small amounts, but calcium types can overload a small pet
o | Citronella | citronella candle; citrus oil; d-limonene; limonene; citronella oil; citrus oil extract; orange oil; citronella candles | Citrus oils in candles and sprays bother cats most
o | Shoe polish | aniline dye; nitrobenzene; furniture polish; boot polish; wood polish; floor polish; floor wax; metal polish | Older formulas had aniline or nitrobenzene, which most people never consider
o | Grout or cement | cement; concrete; grout; quicklime; mortar; plaster; plaster of paris; lime; tile grout | Wet cement is strongly alkaline and burns skin and paws
o | Dry cleaning solvent | carbon tetrachloride; dry cleaning fluid; perchloroethylene; degreaser | Chlorinated solvents are hard on the liver but uncommon at home today
o | Aerosol sprays | waterproofing spray; scotchgard; hair spray; stain repellent spray; hairspray; shoe protector spray; aerosol; aerosols; fluoropolymer spray | Waterproofing mist can injure lungs, a risk most people miss
o | Fluoroacetate | 1080; compound 1080; sodium fluoroacetate | A tightly restricted predator poison, so few pets ever meet it
o | Ammunition | bullets; lead shot; lead pellets; gunpowder; explosives; C-4; lead bullets; shotgun pellets | Lead pellets kept in the stomach dissolve slowly and can poison
o | Lead objects | solder; wine foil; lead foil; ceramic glaze; toys with lead paint; mini blinds; linoleum; roofing lead; leaded glass; vinyl blinds; stained glass | Craft supplies and curtain weights are easily missed lead sources
o | Bubble bath | bath bombs; bath bomb; bath salts; bath oil; bubble solution; shower gel; bath salt | Bath salts are mostly salt, so a bath-drinking dog can get into trouble
o | Silver polish | jewelry cleaner; cyanide; silver cleaner; tarnish remover | Some older polishes contained cyanide salts, a detail few recall
o | Ice pack | cold pack; ice packs; instant cold pack; ammonium nitrate; cooling mat; gel pack | Gel is usually mild, but some instant packs hold ammonium nitrate
o | Chlorine and ammonia gas | chloramine gas; mixed cleaners; chlorine gas; chloramine | Mixing two cleaners makes a gas that harms owners and pets alike
o | Laxatives | laxative; ex lax; epsom salt; epsom salts; stool softener; senna | Bathroom staples that can cause severe diarrhea and electrolyte trouble
o | Seizure medication | lamotrigine; anticonvulsants; phenobarbital; epilepsy medication; lamictal | Lamotrigine is especially dangerous to the heart, but few owners think of these tablets
o | Brake fluid | hydraulic fluid; transmission fluid; power steering fluid | Some contain glycols related to antifreeze, a garage hazard few people mention
q | Paintballs | paintball; paint balls; polyethylene glycol; glycerin; paint ball; glycerol | Their fillers pull water into the gut and can send blood sodium dangerously high. They can also cause a false positive on an antifreeze test.
x | Silica gel packets | silica gel; silica; desiccant packet; do not eat packet; silica packet; silica gel packet | Silica gel is close to nontoxic. Iron-based oxygen absorbers are the packets to worry about.
x | String | yarn; hair ties; socks; dental floss; rubber bands; toys; bones; plastic bag; ribbon; needle and thread; thread; toy; sewing needle; magnets; magnet; tinsel; water beads; water bead; plastic; cotton balls | That can block or cut the gut, but it is not a poison.
x | Chocolate | grapes; raisins; onions; garlic; macadamia nuts; grape | That is a food.
x | Lilies | lily; poinsettia; sago palm; aloe vera; pothos; tulips; philodendron | That is a plant.
x | Crayons | chalk; pencils; pens; ink; candle; candles; markers; kids glue; cat litter; toner; printer ink; printer toner | Most of these are low in toxicity, although a big piece can cause a blockage.
x | Alcoholic drinks | beer; wine; vodka drink; liquor; coffee; tea; energy drinks; energy drink; bread dough; vodka; whiskey | That is a food or drink, and this prompt leaves those out.
`),
  prompt("cattle-noninfectious", "A noninfectious disease of cattle", "Metabolic, digestive, toxic, nutritional, inherited or injury. Beef or dairy, any age.", `
h | Ketosis | acetonemia; hyperketonemia; type 2 ketosis; negative energy balance; subclinical ketosis; nervous ketosis | Every dairy student learns this energy crash of early lactation
h | Milk fever | hypocalcemia; parturient paresis; low calcium; subclinical hypocalcemia; periparturient hypocalcemia | The classic down cow just after calving, short of calcium
h | Bloat | ruminal tympany; rumen tympany; frothy bloat; free gas bloat; pasture bloat; feedlot bloat; bloating; ruminal bloat; pasture bloat of cattle; legume bloat; bloat of cattle | Trapped rumen gas is the cattle emergency everyone can picture
h | Displaced abomasum | LDA; RDA; DA; left displaced abomasum; right displaced abomasum; abomasal displacement; twisted stomach; left displaced abomasums; displaced stomach; LDA RDA; left displacement of the abomasum; right displacement of the abomasum; abomasum displacement; displacement of the abomasum | The famous left-sided ping makes this a dairy practice staple
p | Hardware disease | traumatic reticuloperitonitis; TRP; traumatic reticulitis; swallowed wire; reticuloperitonitis | A swallowed wire piercing the reticulum is the story everyone remembers
m | Ruminal acidosis | acidosis; grain overload; lactic acidosis; SARA; subacute ruminal acidosis; rumen acidosis; carbohydrate engorgement; carbohydrate overload; acute ruminal acidosis; grain poisoning; ruminitis from acidosis; chemical rumenitis; subacute rumen acidosis; acid gut | Too much grain too fast is a core feedlot and dairy lesson
m | Grass tetany | hypomagnesemia; hypomagnesemic tetany; grass staggers; winter tetany; low magnesium; lactation tetany; wheat pasture poisoning | Well known to beef producers when cows graze lush spring pasture
m | Fatty liver | hepatic lipidosis; fat cow syndrome; fatty liver disease; fatty liver syndrome | Goes hand in hand with ketosis in overconditioned fresh cows
m | Laminitis | founder; coriosis | Usually linked with horses first, but common in grain-fed cattle
m | Abomasal volvulus | RVA; right abomasal volvulus; abomasal torsion; abomasal volvulus and displacement | Follows a right displacement, so it is often lumped with it
m | Retained placenta | retained fetal membranes; RFM; retained afterbirth; RP | A routine postpartum problem that people may file under reproduction
m | Prolapsed uterus | uterine prolapse; uterus prolapse; prolapse; calf bed out | Memorable to anyone who has pushed one back in
m | Cystic ovaries | cystic ovarian disease; cystic ovary disease; COD; ovarian cysts; follicular cysts; luteal cysts; follicular cyst; ovarian cyst; luteal cyst | A leading fertility complaint, though not everyone calls it a disease
m | Dystocia | difficult calving; difficult birth; calving difficulty | Daily work in calving season, more event than disease
m | Hoof lesions | sole ulcer; sole ulcers; white line disease; toe ulcer; corkscrew claw; sole hemorrhage; claw lesions; lameness; thin soles; rusterholz ulcer; claw horn disruption lesions; vertical fissure; sandcrack; hoof crack; foot lesions; toe abscess; sole abscess; hoof abscess; axial fissure; bruised sole; overgrown hooves; hoof overgrowth; claw disease; hoof disease | Sole ulcers and white line disease cause much of dairy lameness
m | White muscle disease | nutritional myodegeneration; vitamin E deficiency; selenium deficiency; nutritional muscular dystrophy; vitamin E and selenium deficiency; nutritional myopathy | Selenium-poor regions make this a well-taught calf disease
m | Downer cow syndrome | downer cow; downer; bovine secondary recumbency | The pressure damage that follows when a cow cannot stand
m | Infertility | anestrus; repeat breeder; repeat breeding; silent heat; subfertility; low fertility | A herd-level complaint with many causes, so people name a specific one instead
z | Abomasal ulcer | abomasal ulcers; abomasal ulceration; bleeding ulcer | Black tarry manure is the clue, but displacement comes to mind sooner
z | Vagal indigestion | hoflunds syndrome; vagus indigestion; chronic indigestion syndrome | Known for the papple-shaped abdomen, and harder to explain than bloat
z | Simple indigestion | indigestion; rumen atony; ruminal stasis; off feed | So mild and common that people forget to name it
z | Polioencephalomalacia | PEM; polio; thiamine deficiency; cerebrocortical necrosis; vitamin B1 deficiency; CCN; sulfur toxicosis | Often tied to thiamine or sulfur, and remembered for sudden blindness
z | Nitrate toxicosis | nitrate; nitrates; nitrite toxicosis | Drought-stressed forage turns the blood chocolate brown
z | Urea toxicosis | urea; nonprotein nitrogen toxicosis; ammonia toxicosis; NPN toxicosis | Feed mixing errors release ammonia faster than the rumen can use it
z | Lead toxicosis | lead; plumbism; battery ingestion | Calves licking old batteries remain a classic farm poisoning
z | Cyanide toxicosis | cyanide; prussic acid toxicosis; hydrocyanic acid toxicosis; sorghum poisoning; hydrogen cyanide poisoning | Wilted or frosted sorghum releases it, giving cherry red blood
z | Bracken fern toxicosis | bracken fern; bracken; enzootic hematuria; bovine enzootic hematuria | Known for bloody urine and bladder tumors after long grazing
z | Fescue toxicosis | fescue foot; fescue; summer slump; fescue lameness; summer syndrome | A regional problem where infected tall fescue grows
z | Ergotism | ergot; ergot poisoning; ergot alkaloids | Old history books mention it, and it costs cattle ears, tails and feet
z | Moldy sweet clover toxicosis | sweet clover poisoning; moldy sweet clover; sweet clover; dicoumarol poisoning; dicumarol | This bleeding disease led to the discovery of warfarin
z | Fog fever | acute bovine pulmonary edema and emphysema; ABPEE; acute interstitial pneumonia; AIP; atypical interstitial pneumonia; pulmonary emphysema; acute bovine pulmonary emphysema; tryptophan toxicosis; ARDS; acute bovine pulmonary edema; pulmonary edema | Strikes adult beef cattle moved onto lush regrowth pasture
z | Urolithiasis | urinary stones; water belly; urinary calculi; bladder stones; bladder stone; urethral obstruction; waterbelly; blocked steer; obstructive urolithiasis; kidney stones | Blocked steers are familiar, but goats and wethers usually get the credit
z | Vena cava syndrome | caudal vena cava thrombosis; caudal vena caval thrombosis; caudal vena cava syndrome; caudal vena cava thrombosis syndrome; vena caval thrombosis; metastatic pneumonia | A liver abscess erodes into the vessel, causing sudden nosebleeds
z | Bovine respiratory allergy | allergic rhinitis; farmers lung; hypersensitivity pneumonitis; extrinsic allergic alveolitis; enzootic nasal granuloma; allergy; atopic rhinitis | Infection dominates cattle lung disease, so allergy is overlooked
z | Uterine torsion | twisted uterus; torsion of the uterus | Diagnosed by the spiral felt in the vagina during a hard calving
z | Vaginal prolapse | cervicovaginal prolapse; prolapsed vagina | Seen before calving, unlike the uterine prolapse most people name
z | Freemartinism | freemartin; free martin | A sterile heifer born with a bull twin, better known as trivia
z | Cecal dilation and volvulus | cecal volvulus; cecal dilation; cecal dilatation; cecal torsion; cecal dislocation | Pings on the right side, but far less common than displacement
z | Copper deficiency | hypocuprosis; low copper; peat scours | Faded coats and spectacles around the eyes are the giveaway
z | Copper toxicosis | copper; excess copper | Usually considered a sheep disease, though calves are also sensitive
z | Vitamin A deficiency | hypovitaminosis A; night blindness | Cattle off green feed too long can go night blind
z | Udder edema | edema of the udder; cake; caked udder; mammary edema | Heifers get it around first calving, so farmers see it as normal
z | Heat stress | heat stroke; hyperthermia; heatstroke; overheating | Familiar every summer, yet easy to forget as a disease
z | Hypokalemia | low potassium; hypokalemic myopathy | Follows long anorexia and leaves cows too weak to hold up their heads
z | Pregnancy toxemia | protein energy malnutrition; twin lamb disease of cows | Mostly known in ewes, but fat beef cows carrying twins get it
z | Obturator nerve paralysis | calving paralysis; obturator paralysis; nerve paralysis; sciatic nerve injury; peroneal nerve paralysis; radial nerve paralysis; peroneal paralysis; nerve injury | A hard calving damages the nerve and the cow does the splits
z | Cancer eye | ocular squamous cell carcinoma; bovine ocular squamous cell carcinoma; squamous cell carcinoma; OSCC | Sunlight and pale eyelids explain why Herefords are the poster breed
z | Photosensitization | photosensitivity; photosensitisation; facial eczema; sporidesmin; sunburn | White skin peels while dark skin stays normal, a striking picture
z | Oak toxicosis | acorn toxicosis; oak; acorns; oak bud poisoning | Acorn years and spring buds bring tannin damage to the kidneys
z | Salt toxicosis | water deprivation; sodium ion toxicosis; hypernatremia; water deprivation sodium ion toxicosis; salt | Frozen waterers are the usual setup, and pigs are better known for it
z | Ionophore toxicosis | monensin toxicosis; ionophores; rumensin; lasalocid; ionophore | Horses are the famous victims, but overdosed cattle get heart damage
z | Lightning strike | lightning; electrocution | Common on insurance claims, rarely on a list of diseases
z | Starvation | malnutrition; undernutrition; emaciation; weight loss | So basic that clinicians reach for something more specific
z | Choke | esophageal obstruction; esophageal choke | A swallowed potato or apple can stop gas escaping and cause bloat
z | Umbilical hernia | hernia; omphalocele | Seen often in Holstein calves, but thought of as surgical
z | Contracted tendons | flexural deformity; flexural limb deformity; flexor tendon contracture; carpal contracture | Knuckled newborn calves are familiar, though foals come to mind first
z | Dehydration |  | Usually considered a result of another disease rather than the answer
z | Hip luxation | hip dislocation; coxofemoral luxation; dislocated hip | Slippery floors and calving weakness cause it, mostly in dairy cows
z | Cruciate ligament rupture | cranial cruciate ligament rupture; stifle injury; stifled; gonitis | Associated with dogs, but heavy bulls and cows tear it too
z | Osteoarthritis | arthritis; degenerative joint disease; DJD | Older bulls get it, but cattle are often culled before anyone names it
z | Fracture | broken leg; fractures; broken bone | Every calf puller has seen one, yet it feels like an accident
z | Teat injury | teat laceration; teat trauma; teat obstruction; teat spider | Stepped-on teats are a real dairy problem that few would list
z | Iodine deficiency | goiter | Goitrous weak calves are now uncommon because of iodized salt
z | Phosphorus deficiency | hypophosphatemia; pica; postparturient hemoglobinuria; low phosphorus | Cattle chew bones to compensate, a sign known as pica
z | Rickets | osteomalacia; vitamin D deficiency | Rare on modern rations, so it sounds like a history lesson
z | Interdigital hyperplasia | corn; corns; interdigital fibroma | Farmers call it a corn, and it often gets mixed with foot rot
z | Rumenitis | ruminal parakeratosis; ruminal ulcers; ruminal drinking; rumen parakeratosis; ruminitis; rumen drinkers; ruminal drinkers; rumen drinking; ruminal drinker | Acid damage that shows up at slaughter more than on the farm
z | Cobalt deficiency | vitamin B12 deficiency; cobalt | Rumen microbes need cobalt to make vitamin B12
z | Organophosphate toxicosis | organophosphate; organophosphates; insecticide poisoning; carbamate toxicosis; OP toxicosis | Pour-on and dip errors were once a frequent cause
z | Poisonous plants | plant toxicosis; toxic plants; plant poisoning; toxin; poisoning; toxicosis | The general answer before anyone recalls a plant by name
z | Mycotoxicosis | mycotoxins; aflatoxicosis; aflatoxin; moldy feed; trichothecene toxicosis; vomitoxin; zearalenone; mold poisoning | Moldy feed gets blamed often but is hard to prove
z | Metabolic disease | metabolic disorder; metabolic disorders; nutritional deficiency; mineral deficiency; vitamin deficiency; trace mineral deficiency; nutritional disease | The category name for the fresh-cow troubles most people list one by one
z | Trauma | injury; injuries; wound; laceration | Chutes, horns and slick floors cause plenty, but it feels too general to say
o | Metabolic acidosis | drunken calf syndrome; D-lactic acidosis; acidemia | Drunken, dehydrated calves show it, usually after diarrhea
o | Molybdenosis | teart; molybdenum toxicosis | Excess molybdenum blocks copper use, and few outside affected regions know it
o | Selenium toxicosis | alkali disease; blind staggers; selenosis; selenium | Known for hoof damage on the northern Great Plains
o | Larkspur toxicosis | larkspur; delphinium | A leading range poison in the western mountains, unknown elsewhere
o | Locoism | locoweed; locoweed toxicosis; loco; milkvetch | The word loco is famous, but horses usually get the story
o | Lupine toxicosis | crooked calf disease; crooked calf syndrome; lupine; lupinosis | Cows that graze it early in pregnancy have crooked calves
o | Pine needle abortion | ponderosa pine; pine needles; ponderosa pine toxicosis; pine needle toxicosis; abortion from pine needles | Ponderosa pine country knows it, and most others have never heard of it
o | Water hemlock toxicosis | water hemlock; cicuta; cowbane | Violently toxic, but cattle rarely survive long enough to be seen
o | Poison hemlock toxicosis | poison hemlock; conium; hemlock | Famous for killing Socrates, less so for deforming calves
o | Yew toxicosis | yew; taxus; japanese yew | Cattle fed garden trimmings can be found dead with no warning
o | Pyrrolizidine alkaloidosis | ragwort; seneciosis; tansy ragwort; senecio; pyrrolizidine alkaloid toxicosis; groundsel | Liver damage appears months after the ragwort was eaten
o | Perilla mint toxicosis | perilla mint; perilla; purple mint; perilla ketone toxicosis | A shady-lot weed that damages lungs in late summer
o | Moldy sweet potato toxicosis | moldy sweet potato; moldy sweet potatoes; 4-ipomeanol toxicosis; sweet potato | A very specific mold toxin that causes acute lung injury
o | White snakeroot toxicosis | white snakeroot; trembles; tremetol; snakeroot | Its toxin passes in milk and killed many American settlers
o | Milkweed toxicosis | milkweed | Cattle avoid it unless it is dried in hay
o | Oleander toxicosis | oleander | A few leaves of this heart poison are enough, but only in warm regions
o | Blue-green algae toxicosis | blue green algae; cyanobacteria; algae; harmful algal bloom | Linked with dogs and ponds, though cattle drink there too
o | Gossypol toxicosis | gossypol; cottonseed; cottonseed toxicosis | A cottonseed pigment that adult rumens mostly detoxify
o | Fluorosis | fluoride toxicosis | Industrial fallout once caused it, leaving mottled teeth and lame cows
o | Arsenic toxicosis | arsenic | Old dips and ash piles still cause the occasional case
o | Onion toxicosis | onions; onion; heinz body anemia | Cull onions are cheap feed, but they rupture red blood cells
o | Kale anemia | kale; rape poisoning; brassica anemia; brassica toxicosis | Brassica crops can cause it, mainly where kale is grazed
o | Toxic gas inhalation | hydrogen sulfide; manure gas; hydrogen sulfide poisoning; pit gas; silo gas; nitrogen dioxide | Agitating a manure pit can kill cattle and people in minutes
o | Ryegrass staggers | perennial ryegrass toxicosis; annual ryegrass toxicosis; paspalum staggers; dallisgrass staggers | Best known in New Zealand and Australia, less so in America
o | Senna toxicosis | senna; coffee weed; cassia; coffeeweed; sicklepod | Damages muscle, so it gets mistaken for selenium deficiency
o | Slaframine toxicosis | slobbers; slaframine | Moldy clover makes stock drool, mostly noticed in horses
o | Enzootic calcinosis | calcinosis; vitamin D toxicosis; solanum glaucophyllum; enteque seco | A plant with vitamin D activity calcifies arteries, mainly overseas
o | Snakebite | snake bite; snake envenomation | Curious cattle get bitten on the nose, but few people list it
o | Zinc deficiency | parakeratosis; hereditary parakeratosis; adema disease; hereditary zinc deficiency; bovine hereditary zinc deficiency; zinc responsive dermatosis | Crusty skin is the clue, and an inherited form affects some Friesians
o | Manganese deficiency | congenital joint laxity and dwarfism | Causes dwarfed, loose-jointed calves, and is rarely proven
o | Iron deficiency | iron deficiency anemia; milk anemia; anemia of veal calves | Happens mainly in calves kept on milk alone
o | Fat necrosis | abdominal fat necrosis; lipomatosis; mesenteric fat necrosis | Hard abdominal fat lumps can be mistaken for a calf on palpation
o | High mountain disease | brisket disease; altitude sickness; high altitude disease; pulmonary hypertension; bovine high mountain disease; feedlot heart disease; right heart failure; heart failure; bovine congestive heart failure; congestive heart failure; CHF; BCHF | Swollen briskets above high pasture, now also seen in feedlot cattle
o | Traumatic pericarditis | pericarditis; hardware pericarditis | What happens when hardware disease travels on to the heart
o | Peritonitis |  | Usually an outcome of wires, ulcers or surgery, so it is named second
o | Intussusception | telescoping bowel | Raspberry jam manure is the clue, but it is uncommon in cattle
o | Mesenteric root volvulus | mesenteric torsion; intestinal volvulus; small intestinal volvulus; mesenteric volvulus; twisted gut; intestinal obstruction | Kills so quickly that it is often found after death
o | Hemorrhagic bowel syndrome | HBS; jejunal hemorrhage syndrome; JHS; bloody gut | The cause is still debated, which keeps it off many lists
o | Abomasal impaction | impaction; abomasal emptying defect; omasal impaction; rumen impaction | Coarse winter roughage and too little water set it up
o | Abomasal bloat | abomasal tympany; abomasitis | Affects young milk-fed calves, while most people picture rumen bloat
o | Atresia ani | atresia coli; intestinal atresia; atresia | A calf born without an opening, seen rarely but never forgotten
o | Dilated cardiomyopathy | cardiomyopathy; bovine dilated cardiomyopathy | Known in dogs, but some Holstein and Simmental lines inherit it
o | Ventricular septal defect | VSD; congenital heart defect; congenital heart disease; heart defect | The most reported heart defect in cattle, yet rarely named
o | Bovine neonatal pancytopenia | bleeding calf syndrome; BNP; blood sweating | Colostrum antibodies raised by a vaccine wiped out calves' marrow
o | Failure of passive transfer | FPT; failure of transfer of passive immunity; hypogammaglobulinemia; FTPI; colostrum deficiency | A colostrum failure that people see as a risk, not a disease
o | Neonatal asphyxia | weak calf syndrome; hypoxia; dummy calf; perinatal asphyxia | The slow, weak newborn after a long calving
o | Hypothermia | frostbite; cold stress | Winter calves lose ear tips to it, but it seems like weather
o | Bovine leukocyte adhesion deficiency | BLAD; leukocyte adhesion deficiency | Traced to one influential Holstein bull and now mostly bred out
o | Complex vertebral malformation | CVM | A Holstein gene defect that mainly shows up as abortion
o | Chediak-Higashi syndrome | chediak higashi | Pale coats and bleeding, remembered from pathology class
o | Dwarfism | chondrodysplasia; bulldog calf; bulldog calves; dexter bulldog calf; achondroplasia; chondrodysplastic dwarfism | Dexter bulldog calves are the best-known form
o | Arthrogryposis multiplex | curly calf syndrome; arthrogryposis; AM | Curly calf shook the Angus business in 2008
o | Tibial hemimelia | TH | A lethal Shorthorn defect known mostly to breeders
o | Mulefoot | syndactyly; mule foot | Holstein calves born with one fused toe per foot
o | Osteopetrosis | marble bone disease | Solid, brittle bones in some Red Angus calves
o | Hydrocephalus | neuropathic hydrocephalus; water on the brain | Domed calves are rare, and dogs come to mind first
o | Spastic paresis | elso heel; post leg | One hind leg swings straight back like a pendulum
o | Spastic syndrome | crampy; crampiness; inherited periodic spasticity; periodic spasticity; stretches | Older bulls tremble and stretch on rising, often blamed on age
o | Citrullinemia |  | A Holstein urea cycle defect that kills calves within days
o | Maple syrup urine disease | MSUD | Better known in human babies, but Hereford calves get it
o | Mannosidosis | alpha mannosidosis; beta mannosidosis; lysosomal storage disease; glycogen storage disease; pompe disease | A storage disease of Angus and Galloway that testing has made rare
o | Weaver syndrome | bovine progressive degenerative myeloencephalopathy; weaver; progressive degenerative myeloencephalopathy | Brown Swiss with a weaving walk, a breed-specific gem
o | Cerebellar abiotrophy | cerebellar hypoplasia | Calves develop a high-stepping stagger weeks after birth
o | Congenital erythropoietic porphyria | porphyria; pink tooth; protoporphyria; bovine congenital erythropoietic porphyria | Teeth and urine glow under ultraviolet light, but cases are rare
o | Inherited fragile skin | epitheliogenesis imperfecta; epidermolysis bullosa; dermatosparaxis | Skin missing or peeling at a touch, seen in a handful of calf families
o | Hypotrichosis | alopecia; baldy calf syndrome; hair loss | Nearly hairless calves of several breeds, more curiosity than caseload
o | Cleft palate |  | Milk from a calf's nose is the clue to this birth defect
o | Hydrops | hydrallantois; hydrops allantois; hydramnios; hydrops amnii | A huge round abdomen late in pregnancy, rare but dramatic
o | Fetal mummification | mummified fetus; mummy; fetal maceration | A cow that never calves may carry a shrunken, dry fetus
o | Broken penis | penile hematoma; hematoma of the penis; persistent frenulum; corkscrew penis; screw claw penis; penile deviation; preputial prolapse; preputial injury | A breeding-season accident that ends many bull careers
o | Sporadic lymphoma | sporadic bovine leukosis; lymphoma; lymphosarcoma; cancer; tumor; neoplasia; thymic lymphoma | Most cattle lymphoma is viral, so this exception is tricky
o | Pheochromocytoma | adrenal tumor | An adrenal tumor usually discovered by a pathologist
o | Granulosa cell tumor | ovarian tumor; granulosa theca cell tumor | More familiar in mares, but it is a well-known ovarian tumor of cows
o | Amyloidosis | renal amyloidosis | Kidney protein loss in chronically inflamed cows, seldom suspected
o | Kidney failure | renal failure; acute kidney injury; kidney disease; nephrosis; glomerulonephritis; nephritis | Usually follows another illness, so few name it on its own
o | Milk allergy | anaphylaxis; allergic reaction; urticaria; hives; hypersensitivity | Cows can react to their own casein at drying off
o | Tracheal stenosis | honker cattle; honkers; honker syndrome; tracheal edema; tracheal edema syndrome | Feedlot cattle that honk like geese in hot weather
o | Tail tip necrosis | tail necrosis; slatted floor syndrome | Linked with crowding on slatted floors in fattening cattle
o | Hygroma | carpal hygroma; bursitis; hock lesions; tarsal cellulitis; capped hock; hock bursitis; swollen hock | Swollen hocks and knees come from hard stalls
o | Osteochondrosis | OCD; osteochondritis dissecans; epiphysitis | Fast-growing bulls get it, though horses are the usual example
o | Gastrocnemius rupture | rupture of the gastrocnemius; torn gastrocnemius; muscle rupture; ruptured achilles tendon | The cow drops onto its hocks, an unforgettable posture
o | Muscle crush syndrome | compartment syndrome; exertional myopathy; capture myopathy | The hidden damage of lying too long on hard ground
o | Injection site lesion | injection site reaction; hematoma | A beef quality problem that meat packers notice before vets do
o | Water intoxication | water toxicity; cold water hemolysis | Thirsty calves that gulp water can burst their red cells
o | Congenital eye defects | cataracts; strabismus; hereditary strabismus; cataract; blindness | Some calves are born with it, often after infection in the womb
o | Hip dysplasia |  | Reported in fast-growing beef bulls, though dogs own the name
o | Polydactyly | extra toes; extra claws; extra dewclaws | Extra toes catch the eye at calving but seldom matter to the calf
o | Botulism | clostridium botulinum; botulinum toxin | A poisoning by toxin already in the feed, although a bacterium made it
o | Deficiency of uridine monophosphate synthase | DUMPS; uridine monophosphate synthase deficiency | A Holstein gene defect that kills embryos, now screened out of bulls
o | Patent urachus | persistent urachus; urachal defect | Urine drips from a calf's navel, though foals are the usual patients
o | Schistosomus reflexus | schistosoma reflexum; schistosoma reflexus; inside out calf | An inside-out calf found at a difficult birth, dramatic but rare
o | Blood in milk | bloody milk; hemolactia; pink milk | Small vessels leak just after calving, usually brief and harmless
o | Hairballs | hairball; trichobezoar; bezoar; bezoars; trichobezoars | Often an incidental find in calves that lick each other
o | Liver disease | liver failure; hepatopathy; hepatotoxicity; hepatic disease | A broad answer, since toxic plants and fat are the usual culprits
o | Genetic disease | inherited disease; genetic defect; birth defect; birth defects; congenital defect; congenital defects | The umbrella over many breed-specific calf defects
q | Bovine bonkers | ammoniated feed toxicosis; bovine bonkers syndrome; bonkers; crazy cow syndrome; ammoniated hay toxicosis; ammoniated forage toxicosis; 4-methylimidazole toxicosis | Cattle fed good-quality hay treated with ammonia can suddenly stampede, twitch and seize. Bovine bonkers is the name vets really use.
x | Liver abscess | liver abscesses; hepatic abscess; liver abscessation | Bacteria cause the abscess itself. The rumen acidosis that lets them in counts.
x | Bovine viral diarrhea | BVD; IBR; shipping fever; BRD; blackleg; anthrax; rabies | That is an infectious disease.
x | Johne's disease | johnes; paratuberculosis; salmonellosis; coccidiosis; tuberculosis; brucellosis; footrot; foot rot; listeriosis; leptospirosis; actinomycosis; lumpy jaw; wooden tongue; anaplasmosis; pseudocowpox; trichomoniasis; bovine leukosis; cryptosporidiosis; neosporosis | That is an infectious disease.
x | Digital dermatitis | hairy heel warts; pinkeye; ringworm; warts | That is an infectious disease.
x | Mad cow disease | BSE; bovine spongiform encephalopathy | Prions spread it through contaminated feed, so it counts as infectious.
x | Mastitis | metritis; scours; calf scours; calf diarrhea; pneumonia; endometritis; pyometra | That is usually caused by infection.
`),
  prompt("chicken-breed", "A chicken breed", "Standard breeds, landraces, bantams, and commercial or backyard hybrids. Color varieties count for their breed.", `
h | Leghorn | white leghorn; livorno; brown leghorn; leghorns; italian chicken; leggern | The white egg layer behind most supermarket eggs, plus a cartoon rooster
h | Rhode Island Red | RIR; rhode island reds; rhode island; red hen; rhode island red chicken; production red; production reds | A state name and a backyard favorite make this an instant answer
h | Plymouth Rock | barred rock; white rock; barred plymouth rock; buff rock; rock; barred rocks; white plymouth rock; partridge rock; plymouth rocks; silver penciled rock | Most people know the striped barred variety from farm pictures
h | Silkie | silky; silkies; silkie bantam; chinese silkie; bearded silkie; white silkie; silkie chicken; showgirl; satin silkie | Fluffy, hairlike feathers and black skin make it unforgettable
p | Ayam Cemani | cemani; ayam cemani chicken; black indonesian chicken | The all-black Indonesian bird, down to its bones, is everyone's clever pick
m | Orpington | buff orpington; orpingtons; lavender orpington; black orpington; english orpington; blue orpington | The big buff hen is a hobby-farm staple
m | Wyandotte | silver laced wyandotte; golden laced wyandotte; wyandottes; blue laced red wyandotte; gold laced wyandotte; white wyandotte | Laced feathers make it a common choice in hatchery catalogs
m | Brahma | light brahma; dark brahma; brahmas; buff brahma; brahma chicken; brama; brahma bantam; bantam brahma | A feather-footed giant that went viral for its size
m | Cochin | cochins; cochin china; cochin bantam; partridge cochin; buff cochin | The original fluffy-footed bird behind the Victorian hen craze
m | Australorp | black australorp; australorps; australian orpington | Australia's black layer, known for old egg-laying records
m | Ameraucana | americauna; ameraucanas; americana; blue ameraucana; americana chicken; amerucana; ameracauna; ameraucana bantam | Blue eggs made it famous, though its spelling trips people up
m | Araucana | araucanas; rumpless araucana; south american rumpless; mapuche chicken; araucana rumpless | The tailless, ear-tufted South American source of blue eggs
m | Easter Egger | easter eggers; easter egg chicken; olive egger; olive eggers | A colored-egg cross sold in most feed stores each spring
m | Polish | poland; polish crested; polish chicken; white crested black polish; poland chicken; paduan; crested polish; white crested polish; tolbunt; tolbunt polish | The wild head crest is easy to picture, even if the name slips
m | Sussex | speckled sussex; light sussex; coronation sussex | A long-standing British table and laying hen
m | Marans | maran; black copper marans; cuckoo marans; french marans; copper marans; copper maran | Lays chocolate-brown eggs that hobby keepers prize
m | Cornish | cornish rock; cornish cross; cornish game; indian game; cornish hen; cornish game hen; cornish rock cross; rock cornish; cornish x rock; jubilee indian game | The broad-breasted parent of nearly every meat chicken
m | Jersey Giant | black jersey giant; jersey giants; jersey black giant; white jersey giant | The name says it, and it is among the heaviest breeds
m | Bantam | bantams; banty; true bantam; bantam chicken; bantie | A size class rather than one breed, but many people answer with it
z | New Hampshire | new hampshire red; new hampshire reds | Bred out of the Rhode Island Red, which usually gets named instead
z | Welsummer | welsumer; welsummers | The Corn Flakes rooster, though few people know its Dutch name
z | Barnevelder | double laced barnevelder; barnevelders | A Dutch brown-egg layer known mainly to keepers
z | Faverolles | salmon faverolles; faverolle; french faverolles; faverolles chicken | Bearded, muffed and five-toed, and hard for many to spell
z | Hamburg | silver spangled hamburg; hamburgh; hollands hoen; golden spangled hamburg; silver spangled hamburgh; moonies; mooney | Spangled show bird that few keep for eggs
z | Dominique | dominicker; pilgrim fowl; dominiques; dominecker | America's oldest breed, usually mistaken for a Barred Rock
z | Delaware | delawares; indian river | Once ruled the broiler trade before the Cornish cross took over
z | Buckeye | buckeyes | Created by an Ohio woman, Nettie Metcalf, and known to heritage fans
z | Houdan | french houdan | An old French bird with both a crest and five toes
z | Sebright | sebright bantam; golden sebright; silver sebright; sebrights | A tiny laced bantam whose cocks are hen-feathered
z | Andalusian | blue andalusian | Genetics classes use its blue feathers to teach incomplete dominance
z | Minorca | black minorca; menorca | A Mediterranean layer with very large white ear lobes
z | Ancona | mottled ancona | Mottled Italian layer that also shares its name with a duck
z | Rhode Island White | rhode island whites | Assumed to be a color of the Red, but it is its own breed
z | Java | black java; mottled java; auburn java | An early American breed that helped create the Plymouth Rock
z | Langshan | croad langshan; croad | A tall Chinese breed sometimes confused with the Cochin
z | Dorking | silver gray dorking; silver grey dorking; red dorking | Five-toed and ancient, often linked with Roman Britain
z | Phoenix | german phoenix; phoenix chicken | Germany's long-tailed answer to Japanese ornamental fowl
z | Yokohama | red shouldered yokohama; yokohamas | Long tails and a port city name help fanciers recall it
z | Sumatra | black sumatra | Glossy black island fowl whose cocks often grow several spurs
z | Old English Game | old english game bantam; OEGB; old english game fowl; game fowl; gamecock; game cock; gamefowl; fighting cock; oxford old english game; carlisle old english game | The fighting cock of British history, now a show bird
z | Modern Game | modern game bantam | All legs and neck, bred for shows after cockfighting was banned
z | American Game | american game fowl; american game bantam; kelso; hatch gamefowl; kelso gamefowl | Well known in game fowl circles and seldom outside them
z | Aseel | asil; asil gamefowl; asil chicken; reza asil | An ancient fighting breed of India and Pakistan
z | Shamo | oh shamo; o shamo; ko shamo; japanese game; chu shamo | Japan's upright fighter, whose name comes from Siam
z | Malay | malay game; malay chicken | One of the tallest breeds, with a fierce, overhanging brow
z | Serama | malaysian serama; seramas | Often called the smallest chicken, so bantam fans know it
z | Naked Neck | turken; transylvanian naked neck; transylvanian naked neck chicken; churkey; naked neck chicken; naked necks | Bare skin on the neck looks odd, but the breed handles heat well
z | Frizzle | frizzled chicken; frizzles; frizzle chicken; sizzle | Feathers curl outward; some registries call it a breed, others a trait
z | Belgian d'Uccle | mille fleur d'uccle; belgian bearded d'uccle; barbu d'uccle; d'uccle; bearded d'uccle; mille fleur; booted d'uccle; millie fleur | The thousand-flower bantam is loved, but the name is hard to recall
z | Belgian d'Anvers | barbu d'anvers; belgian bearded d'anvers; antwerp belgian; quail d'anvers; d'anvers; antwerp bearded bantam | A bearded Antwerp bantam that loses out to its feather-footed cousin
z | Japanese Bantam | chabo; japanese bantams; black tailed white japanese | Very short legs come from a gene that is lethal in double dose
z | Booted Bantam | dutch booted bantam; sabelpoot; booted; dutch booted | Named for the long feathers on its feet
z | Rosecomb | rosecomb bantam; rosecombs | Named for its comb, which makes it sound like a description
z | Dutch Bantam | hollandse kriel; dutch | A small, neat bird from the Netherlands, easy to overlook
z | Pekin Bantam | pekin; pekin chicken | British keepers know it, while Americans think of the duck
z | Sultan | sultans; sultan chicken; serai taook | Turkish palace bird with crest, beard, foot feathers and five toes
z | Campine | silver campine; golden campine | Belgian barred bird whose cocks have hen-like plumage
z | Lakenvelder | lakenfelder; golden lakenvelder | White body with black hackle and tail, but a tricky name
z | Appenzeller Spitzhauben | spitzhauben; appenzeller; silver spitzhauben; appenzeller spitzhaube | A Swiss hen named for a pointed lace bonnet
z | Egyptian Fayoumi | fayoumi; bigawi; fayoumis | Studied for its natural resistance to some poultry diseases
z | Chantecler | partridge chantecler; white chantecler; canadian chantecler | A Canadian monk bred it with tiny combs to resist frostbite
z | Crevecoeur | creve coeur; crevecoeurs | A black French bird that needs its difficult spelling
z | La Fleche | devil bird; la fleche chicken | Its V-shaped comb looks like devil horns
z | White-Faced Black Spanish | spanish; black spanish; white faced spanish; clownface; spanish chicken | A huge white face makes it striking, but it is now rare
z | Sicilian Buttercup | buttercup; buttercups; flowerbird | It has a cup-shaped comb unlike any other breed
z | Redcap | derbyshire redcap; derbyshire redcaps | An English bird with an oversized rose comb
z | Bresse | bresse gauloise; american bresse; poulet de bresse; white bresse; bresse chicken | Chefs know it better than vets, thanks to its protected name
z | Cream Legbar | crested cream legbar; legbar; cream crested legbar; gold legbar; silver legbar; cream legbars | Chicks can be sexed by color at hatch, and the eggs are blue
z | Bielefelder | bielefelder kennhuhn; bielefelders | A modern German breed with color-sexed chicks
z | Swedish Flower Hen | skansk blommehona; blommehona; swedish flower; skane flower hen | Almost lost in the 1980s and now a trendy backyard bird
z | Icelandic | icelandic chicken; viking chicken; icelandics; icelandic hen; settlement chicken | Kept in Iceland since the first settlers, so sheep and horses overshadow it
z | Russian Orloff | orloff; orlov; russian orlov; spangled orloff | A bearded cold-weather bird named for a Russian count
z | Cubalaya | cubalayas | Cuba's own breed, with a wide tail carried low
z | Catalana | catalana del prat; buff catalana; prat; prat leonada | A buff Spanish bird rarely seen in American yards
z | Penedesenca | black penedesenca; penedesenca negra; crele penedesenca | Catalan hen that lays very dark brown eggs despite white ear lobes
z | Golden Comet | gold comet; comet; golden comets | A hybrid brown-egg layer, so purists may leave it out
z | Red Star | cinnamon queen; cinnamon queens; golden buff; red sex link; sex link; sexlink; red sexlink; sex-linked chicken; red stars; golden sex link | Sold under many trade names, all sexable by color at hatch
z | ISA Brown | isa browns; isa; isa brown chicken | The brown layer of many commercial farms, known by its company initials
z | Black Sex Link | black star; black sexlink; black rock; black stars | A Rhode Island Red and Barred Rock cross sold to backyard keepers
z | Lohmann Brown | lohmann; lohmann white; lohmann lsl; lohmann brown lite; lohmann tierzucht | Poultry vets meet it daily, but hobbyists seldom do
z | Hy-Line | hy line brown; hyline; hy line w36; hyline brown; hy line w80; w-36 | A genetics company name that only industry people reach for
z | Ross 308 | ross; ross 708; ross broiler; ross 308 AP; aviagen ross | A leading broiler strain, familiar from production medicine
z | Cobb 500 | cobb; cobb 700; cobb broiler; cobb500 | Known to anyone who has worked in broiler houses
z | Freedom Ranger | red ranger; red rangers; freedom rangers; rainbow ranger; kosher king; big red broiler | Slower-growing meat bird chosen by pasture farmers
z | Broiler hybrid | broiler; broilers; meat bird; meat chicken; commercial broiler; layer hybrid; commercial layer | More a job than a breed, but a fair answer in this scope
o | Other broiler strains | hubbard; hubbard broiler; hubbard classic; hubbard flex; arbor acres; sasso; peterson | Broiler company names rarely come up outside the industry
o | Shaver | shaver white; shaver brown; red shaver; shaver red sex link; shaver starcross | Donald Shaver's Canadian layer once reached farms worldwide
o | Other commercial layer strains | bovans; bovans brown; bovans white; dekalb white; dekalb; hisex; hisex brown; hisex white; novogen; novogen brown; babcock; babcock brown; tetra; tetra tint; tetra brown; babolna tetra; nick chick; H&N brown nick; warren; warrens | Commercial layer strains like this appear in flock records, not picture books
o | Holland | barred holland; hollands | An American breed despite the name, and critically rare
o | Lamona | lamonas | Developed by the USDA in Maryland and nearly gone
o | California Gray and Austra White crosses | California Gray; california grey; california white; austra white; austrawhite; california whites | Bred to give white eggs on a heavier bird, then mostly used in crosses
o | Iowa Blue | iowa blues | A regional breed kept going by a small club
o | Hatchery colored-egg hybrids | Whiting True Blue; whiting true green; starlight green egger; prairie bluebell egger; prairie bluebell; sapphire gem; sapphire gems; starlight; asian blue; azure blue | Hatchery creations named for eggs or color, so few know them all
o | Other garden hybrids | Mystic Marans; midnight majesty marans; mystic maran; speckledy; speckledy hen; bluebell; blue bell; fenton blue; skyline; amber link; amberlink; white star; cotswold legbar; columbian blacktail | Modern garden hybrids sold under pretty trade names
o | Nankin | nankin bantam; nankins | One of the oldest true bantams, yet almost nobody keeps it
o | Vorwerk | vorwerk chicken; vorwerks | Named after its breeder, not the vacuum cleaner company
o | Isbar | silverudd blue; silverudds blue; silverudd isbar; silverudd | A Swedish monk's project that lays green eggs
o | Kadaknath | kali masi; kadaknath chicken; karaknath | India's black-fleshed bird, overshadowed by the Ayam Cemani
o | Onagadori | tosa onagadori; long tailed fowl; japanese long tailed chicken; onagadori chicken | Its tail can grow for years to a length of several meters
o | Hmong | hmong chicken; black hmong | A black-skinned mountain chicken from northern Vietnam
o | Svart Hona | bohuslan dals svarthona; svarthona; bohuslan dals svart hona; swedish black hen; swedish black chicken | Sweden's black-skinned bird, a deep cut after the Cemani
o | Swedish landrace breeds | hedemora; hedemorahona; orust; orusthona; orust chicken; asbo; asbohona; gotland; gotlandshona; oland; olandshons; oland dwarf; olandsk dvarghona; swedish dwarf; svensk dvarghona; oland hen | Village flocks saved by a national gene bank and little known abroad
o | Schijndelaar | schijndelaar chicken | A Dutch crested bird that lays blue-green eggs
o | Dutch Owlbeard | owlbeard; nederlandse uilebaard; uilebaard; owlbeards; dutch owl beard | Seen in Dutch Golden Age paintings but scarcely elsewhere
o | Breda | kraaikop; breda fowl; guelderland; breda chicken; guelders | It has almost no comb at all, just a small hollow
o | Brabanter | brabancon; brabancons | A forward-pointing crest sets apart this old Low Countries bird
o | North Holland Blue | noord hollandse blauwe; noord hollands hoen; north holland blues | Once the meat chicken of Amsterdam markets
o | Kraienkoppe | twentse; twents hoen; twentse chicken; kraienkopp | Dutch-German border bird with a hawk-like look
o | Dutch regional breeds | friesian; fries hoen; frisian; frisian chicken; assendelft; assendelfts hoen; chaams; chaamse hoen; chaamse hoenders; drenthe; drents hoen; drentse hoen; eikenburger; eikenburgerkriel; groninger meeuw; groninger; hollandse kuifhoen | The Netherlands kept many province breeds that rarely travel
o | Altsteirer | styrian hen; styrian; steirer | Austria's old farm hen, with a small tuft behind the comb
o | Sulmtaler | sulmtal; sulmtalers | A corn-fattened table bird from one Austrian valley
o | Bergische Kraher | bergische crower; bergische kraeher; bergische schlotterkamm; bergische schlotterkamme; long crower | Germany's long-crowing rooster, with a drawn-out call
o | German regional breeds | east frisian gull; ostfriesische mowen; ostfriesische moewen; german langshan; deutsche langschan; thuringian; thuringer barthuhn; thuringian bearded; thuringer; westphalian; westfalische totleger; westphalian chicken; totleger; augsburger; deutsches reichshuhn; german reichshuhn; reichshuhn; deutsche sperber; german sperber; dresdner; german creeper; kruper; krueper; niederrheiner; lower rhine; ramelsloher; rheinlander; rhinelander; sachsenhuhn; saxonian; sundheimer; vogtlander; deutsche zwerghuhn; german bantam; ruhla bantam; amrock; amrocks; strupphuhn; pfalzer kampfer; palatine game; german salmon | Local German breeds are standard at home yet seldom named abroad
o | Braekel | brakel; brakel chicken | A Belgian layer closely related to the better-known Campine
o | Malines | mechels hoen; mechelen; coucou de malines; mechelse koekoek; mechelse kalkoenkop; mechelen chicken | A heavy cuckoo-patterned bird from the Belgian city of Mechelen
o | Belgian regional breeds | watermael bantam; barbu de watermael; watermaal bearded bantam; watermael; barbu d'everberg; belgian d'everberg; barbu de boitsfort; barbu de grubbe; bassette liegeoise; bassette; combattant de bruges; brugse vechter; bruges game; belgian game; bruges fighter; combattant de liege; luikse vechter; liege fighter; liege game; combattant de tirlemont; tirlemont game; coucou d'izegem; coucou des flandres; flanders cuckoo; famennoise; fauve de hesbaye; herve; huttegem; ardennaise; ardenner; ardennes; naine belge; naine du tournaisis; poule de zottegem; zottegem; zingem; poule d'aarschot; aarschot | Belgium has an extraordinary number of town breeds, few known outside it
o | Spanish regional breeds | asturian painted hen; pita pinta; pita pinta asturiana; asturian painted; castilian; castellana negra; black castilian; castellana; empordanesa; euskal oiloa; basque hen; basque chicken; basque; extremena azul; extremaduran blue; indio de leon; leon indio; pardo de leon; coq de leon; mallorquina; murciana; galina de mos; mos; pedresa; pineira; pitiusa; ibizan; combatiente espanol; spanish game; utrerana; valenciana de chulilla; chulilla; cara blanca; menorquina; villafranquina | Fly tiers know the Leon birds, but most Spanish breeds stay local
o | Portuguese regional breeds | amarela; preta lusitanica; pedres portuguesa; branca | Portugal recognizes four native breeds that few people elsewhere meet
o | Italian regional breeds | bianca di saluzzo; bionda piemontese; ermellinata di rovigo; mericanel della brianza; mericanel; millefiori di lonigo; millefiori piemontese; modenese; mugellese; padovana; padua; pepoi; polverara; robusta lionata; robusta maculata; romagnola; siciliana; valdarno; valdarnese; valdarnese bianca | Leghorn aside, Italy's local breeds are mostly known to Italian cooks
o | French regional breeds | barbezieux; blanzac; bourbonnaise; bourbourg; caumont; caussade; charollaise; combattant du nord; french game; contres; cotentine; coucou de france; coucou de rennes; rennes cuckoo; coucou picarde; cou-nu du forez; forez naked neck; courtes pattes; estaires; gasconne; gascon; gatinaise; gauloise doree; gauloise; golden gauloise; gallic rooster; geline de touraine; gournay; hergnies; janze; javanaise; landaise; le mans; le merlerault; merlerault; meusienne; limousine; coq de peche; lyonnaise; mantes; noire du berry; noire de challans; challans; pavilly; poule d'alsace; alsacienne; alsace; poule de caux; caux; poule des courrieres; provencale; aquitaine | Almost every French region has one, and few leave home
o | Norwegian Jaerhon | jaerhon; norwegian jaerhone; jaerhone; jaer | Norway's only native breed, with chicks sexable by color
o | Finnish Landrace | maatiaiskana; finnish landrace chicken; alho; hornio; iitti; ilmajoki; jalasjarvi; jussila; kiuruvesi; lindell; luumaki; piikkio; savitaipale; tyrnava; finnish chicken | A set of village strains, each named for where it was found
o | Danish Landrace | danish hen; landhone; danish landhen; danish landrace chicken; danish chicken | An old farm type that is rare outside Denmark
o | Japanese long-crowing breeds | totenko; totenko dori; tomaru; koeyoshi | Roosters judged on how long they can hold a single crow
o | Japanese regional breeds | hinai-dori; hinai jidori; hinai; nagoya; nagoya cochin; nagoyashu; satsumadori; satsuma dori; satsuma; ehime jidori; gifu jidori; ingie; ingii dori; ise jidori; iwate jidori; jitokko; kawachi yakko; kumamoto; kuro kashiwa; mie jidori; mikawa; minohiki; miyaji dori; nankin shamo; ohiki; okinawa hige jidori; sado hige jidori; shibattori; shokoku; shoukoku; tokara jidori; tosa jidori; tosa kojidori; jidori; tosa kukin; tosa cochin; ukokkei; utaicharn; utai chahn; uzurao; yakido; yamato shamo; yamato gunkei; yamato | Many are national treasures in Japan but unfamiliar elsewhere
o | Turkish breeds | Denizli; denizli crower; denizli horozu; denizli rooster; gerze; hacikadin; abaza | The long-crowing Denizli rooster is a local emblem, and the others are little known
o | Kosovo Longcrower | kosova long crowing; drenica; kosovo long crowing rooster; kosova long crowing rooster; kosovo crower; longcrower | A black Balkan rooster kept for crowing contests
o | Russian and Ukrainian breeds | Yurlov Crower; yurlov; jurlower; poltava; ukrainian ushanka; pavlov; pavlovskaya; ushanka; adler silver; zagorsk salmon | Known at home for crowing, crests or cold hardiness, and seldom met abroad
o | Vietnamese breeds | ga noi; ga noi chicken; vietnamese game; ga ac; ga ho; ho chicken; ga mia; mia; ga ri; ri chicken; ga tau vang; tau vang; ga tre; tre; phu luu te; phu lu te; te chicken | Ga means chicken, which helps once you know one of them
o | Thai Game | gai chon; pradu hang dam; pradu hang dum; thai gamefowl; thai native chicken; lueang hang khao; betong | Thailand's national fighting stock, known to keepers of game fowl
o | Taiwan Country Chicken | taiwan country breed; taiwanese game; taiwan native chicken; hua tung; ju chi | A colored meat bird that outsells white broilers on some tables
o | Ayam Kampung | kampung; ayam kampong; village chicken; kampong chicken; indigenous chicken; native chicken; free range local chicken; ayam kampung chicken | The village chicken of Indonesia and Malaysia, more type than breed
o | Indonesian song and game breeds | Ayam Pelung; pelung; ayam bekisar; bekisar; ayam ketawa; ketawa; laughing chicken; ayam bangkok; ayam kedu; kedu; sentul | Indonesian song roosters, some of which sound as if they are laughing
o | Indio Gigante | brazilian giant; indian giant; brazilian giant chicken; gigante negro | A Brazilian game type bred to stand over three feet tall
o | South African breeds | boschveld; boschvelder; potchefstroom koekoek; koekoek; venda; ovambo; boschveld chicken; ovambo chicken | Hardy village stock from the southern African bush
o | Rural development crossbreeds | Kuroiler; kuroilers; rainbow rooster; giriraja; vanaraja; gramapriya; cari gold; dhanraja; krishna j; noiler | Bred for backyard scavenging, and used widely in rural development
o | Indian regional breeds | ankaleshwar; busra; danki; daothigir; ghagus; kalasthi; kashmir faverolla; miri; nicobari; punjab brown; tellicherry; sindhi; misri; lyallpur silver black; desi; desi murgi; desi chicken; chittagong; harringhatta black; mewari; uttara | India registers many village breeds that vets elsewhere never see
o | Egyptian breeds | bandara; alexandria; baladi; baladi beheri; dandarawi; dokki 4; dokki; gimmizah; golden montazah; montazah; inshas; mandarah; matrouh; silver montazah; sinai; bahig; baheij | Most were developed at Egyptian research farms rather than by hobbyists
o | Chinese regional breeds | beijing you; beijing fatty; beijing oil chicken; baier yellow; baier buff; bian; chahua; chongren partridge; dagu; dongxiang; dongxiang green; dongxiang blue eggshell; dulong; erh mei; gushi; hetian; huiyang bearded; jining bairi; jiuyuan black; langya; langyu; lindian; luxi game; luxi fighting; luyuan; piao; pudong; qingyuan partridge; qingyuan; sanhuang; three yellow; shouguang; taihe silkie; taihe; tibetan; tibetan chicken; turpan; turpan game; wenchang; wuding; xianju; xiaoshan; xinghua; xishuangbanna game; xishuangbanna fighting; youxi; huaixiang; yellow feather chicken | China lists over a hundred local breeds, but Silkie gets the attention
o | Philippine breeds | banaba; bolinao; camarines; darag; paraoakan; parawakan; paroakan; joloano | Island natives known mainly to Filipino farmers
o | Korean Native | korean native chicken; chunggye; jangmigye; ogye; yeonsan ogye; korean ogol | Korea's farm breeds include its own black chicken, the Ogye
o | Burmese | burmese bantam; pama game | Tiny short-legged birds once thought lost in Britain
o | Middle Eastern and Central Asian breeds | khasaki; kulangi; sabzwari; pusty; marandi; black azerbaijan; mazandaran; cypriot; lari | Regional landraces that appear mostly in livestock surveys
o | Balkan breeds | tirana; tropoja; yerevanian; croatian hen; hrvatica; medimurje; medimurska kokos; black shumen; shumen; starozagorska red; stara zagora red; banat naked neck; sombor kaporka; sombor; svrljig black; svrljig; styrian barred; slovenian barred hen; slovenian brown hen; slovenian silver hen | Named for their towns, and scarce even in their own countries
o | Greek breeds | chios fighting; chios; kalamata; alonissos; lesvos fillianes; trikala | Local flocks of the islands and mainland, seldom written about
o | Central European breeds | yellow hungarian; hungarian yellow; hungarian yellow chicken; yellow hungarian chicken; white hungarian; speckled hungarian; hungarian speckled; oravka; sumava; sumavanka; czech gold brindled hen; czech gold brindle chicken; czech hen; czech; green-legged partridge; zielononozka kuropatwiana; green legged partridge fowl; polish green legged partridge; polbar; green legged partridge chicken | Kept by gene banks, though Poland's green-legged hen has fans
o | Other Swiss breeds | Appenzeller Barthuhn; appenzeller bearded; appenzeller bearded hen; schweizer; swiss hen; schweizerhuhn; swiss | The Spitzhauben gets the fame, while Switzerland's other breeds stay home
o | Scots Dumpy | scottish dumpy; bakies; creeper; scotch dumpy; crawlers | Very short legs give it a waddle and an odd name
o | Scots Grey | scots gray; scotch grey; scottish grey; scotch gray | A steel-barred farm bird that rarely leaves Scotland
o | Marsh Daisy | marsh daisies | A pretty Lancashire name for one of Britain's rarest breeds
o | Ixworth | ixworths | Named for its Suffolk village and bred as a white table bird
o | Norfolk Grey | norfolk gray; black maria | First shown under the name Black Maria, which did not last
o | Old English Pheasant Fowl | pheasant fowl; yorkshire pheasant; old english pheasant | Sounds like a different species, so it is seldom offered
o | Lincolnshire Buff | lincolnshire buffs | Went into the making of the Buff Orpington, then nearly vanished
o | Autosexing breeds | rhodebar; welbar; wybar; brussbar; cambar; dorbar; brockbar; rhodebars; buffbar | A British series whose names all end in bar
o | Other Australian breeds | Australian Game; australian langshan; australian pit game; pit game; aussie game | Fanciers in Australia keep them, though the Australorp gets the fame
o | Rumpless breeds | Manx Rumpy; persian rumpless; rumpless game; manx rumpy chicken; rumpless; tailless; rumpless chicken | They lack tail bones, much as a Manx cat does
o | Saipan | saipan jungle fowl; saipan junglefowl | A tall Pacific game bird kept by a few enthusiasts
o | Other obscure American breeds | Winnebago; pyncheon; delaware blue hen; blue hen; blue hen of delaware; bucks county | Local American names that turn up mostly in old lists and state symbols
o | Maltese Black | maltese; malta black | Malta's native black layer, kept alive by a few breeders
q | Dong Tao | dragon chicken; ga dong tao; vietnamese dragon chicken; dong tao chicken; dragon leg chicken | This rare Vietnamese breed has huge, scaly legs. The hens are so heavy-footed that they often break their own eggs.
x | Guinea fowl | guineafowl; guinea hen; quail; pheasant; peafowl; peacock; turkey; duck; goose | That is a different species, not a chicken breed.
x | Pekin duck | mallard; khaki campbell; muscovy; indian runner; rouen; cayuga; aylesbury | That is a duck.
x | Bourbon Red | bronze; broad breasted bronze; narragansett; broad breasted white; royal palm | That is a turkey breed.
x | Rooster | hen; cockerel; pullet; capon; chick | That is a word for age or sex, not a breed.
x | Red junglefowl | jungle fowl; junglefowl; gallus gallus; red jungle fowl; gray junglefowl | That is the wild ancestor of chickens, not a breed.
`),
  prompt("animal-cancer-drug", "A chemotherapy or cancer drug used in animals", "Any drug given to treat the cancer itself, in any species. Generic and brand names count.", `
h | Doxorubicin | adriamycin; doxo; dox; hydroxydaunorubicin; adria; doxorubicin hydrochloride; doxorubicin HCl; hydroxydoxorubicin | The red devil of the CHOP protocol, and every nurse handles it with care
h | Vincristine | oncovin; vinc; vincristine sulfate | Used in lymphoma and transmissible venereal tumors, so students learn it early
h | Prednisone | prednisolone; pred; steroids; corticosteroids; steroid; glucocorticoids | On every shelf, and it kills lymphoma cells as well as calming inflammation
h | Cyclophosphamide | cytoxan; CTX; neosar | The C in CHOP, remembered for causing sterile cystitis
p | Toceranib | palladia; toceranib phosphate | The first cancer drug the FDA approved specifically for dogs
m | Lomustine | CCNU; ceenu; gleostine | Known by its initials, and watched closely for liver damage in dogs
m | Carboplatin | carbo; paraplatin | Standard after amputation for bone cancer, and safe in cats unlike cisplatin
m | Cisplatin | platinol | Famous for the rule that it kills cats
m | Chlorambucil | leukeran | The gentle oral partner to prednisolone for feline small cell lymphoma
m | L-asparaginase | asparaginase; elspar; L-asp; L-spar; oncaspar; pegaspargase; crisantaspase; erwinaze; erwinia asparaginase | An enzyme that starves lymphoma cells, often a first-day rescue drug
m | Vinblastine | velban; velbe; vinblastine sulfate | Paired with prednisone for mast cell tumors, but easily confused with vincristine
m | Mitoxantrone | novantrone | The blue substitute when the heart cannot take doxorubicin
m | Piroxicam | feldene | An arthritis drug that surprised everyone by shrinking bladder tumors
m | Methotrexate | MTX | Better known in people, and now a minor player in vet protocols
m | Cytarabine | cytosine arabinoside; ara-C; cytosar; cytosar-U | Many know it for treating brain inflammation more than cancer
m | Hydroxyurea | hydroxycarbamide; hydrea; droxia | The usual choice for polycythemia vera, which few clinics see
m | Melphalan | alkeran | Recalled mainly alongside multiple myeloma
m | CHOP | CHOP protocol; madison wisconsin protocol; COP; wisconsin protocol; CHOP chemotherapy; L-CHOP; COAP | A protocol rather than one drug, but the letters come to mind first
z | 5-fluorouracil | 5-FU; 5FU; fluorouracil; efudex | Known more as a deadly toxin in dogs and cats than as a treatment
z | Rabacfosadine | tanovea; tanovea CA1 | A lymphoma drug for dogs with a brand name better known than its generic
z | Verdinexor | laverdia; laverdia CA1 | An oral lymphoma pill that blocks nuclear export, still new to many
z | Masitinib | masivet; kinavet; kinavet CA1; masitinib mesylate | A mast cell drug overshadowed by its rival Palladia
z | Imatinib | gleevec; glivec; imatinib mesylate | The human leukemia breakthrough, borrowed at times for mast cell tumors
z | Mitotane | lysodren; o,p'-DDD; op DDD | Remembered for Cushing's disease, though it destroys adrenal tumor cells
z | Paclitaxel | taxol; paccal vet; paccal vet CA1 | A breast cancer mainstay whose standard solvent causes severe reactions in dogs
z | Gemcitabine | gemzar | Tried against several carcinomas in pets with modest results
z | Bleomycin | blenoxane | Injected into some oral tumors, and notorious for lung scarring
z | Actinomycin D | dactinomycin; cosmegen | Usually appears in rescue protocols after lymphoma relapses
z | Dexamethasone | dex | Thought of as an anti-inflammatory first, despite its role in rescue protocols
z | Vinorelbine | navelbine | The least familiar vinca, chosen mainly for lung tumors
z | Procarbazine | matulane | Known as the P in the MOPP rescue protocol
z | Temozolomide | temodar; temodal | Crosses into the brain, so neurologists think of it before others do
z | Dacarbazine | DTIC; DTIC-dome | A rescue drug remembered for strong nausea
z | Ifosfamide | ifex | Needs a protective drug, mesna, so it is used less often
z | Epirubicin | ellence; pharmorubicin | A close relative of doxorubicin used more outside the United States
z | Tyrosine kinase inhibitor | TKI; TKIs; kinase inhibitor; tyrosine kinase inhibitors | The class name for Palladia and its relatives
z | Melanoma vaccine | oncept; canine melanoma vaccine; tyrosinase DNA vaccine | It treats existing melanoma, so some hesitate to call it a drug
z | Deracoxib | deramaxx | A pain reliever with a second life against bladder tumors
z | Firocoxib | previcox | Usually filed under arthritis, but studied with chemotherapy for bladder cancer
z | Meloxicam | metacam | So common for pain that its use in low-dose cancer protocols is missed
z | NSAIDs | NSAID; COX-2 inhibitor; cox inhibitor; COX2 inhibitor | Many carcinomas make COX-2, which makes these useful beyond pain
z | Carmustine | BCNU | The intravenous cousin of lomustine, seldom stocked
z | Mechlorethamine | mustargen; nitrogen mustard; chlormethine; mustine | Grew out of mustard gas research, but now rarely used
z | MOPP | MOPP protocol; LOPP | A four-drug rescue plan recalled by its catchy letters
z | Imiquimod | aldara | A cream for early skin cancer and sarcoids that boosts local immunity
z | Docetaxel | taxotere | A taxane sibling that few general practices use
z | Capecitabine | xeloda | An oral drug that becomes 5-fluorouracil, tested in dogs with carcinoma
z | Pamidronate | aredia; bisphosphonates; bisphosphonate | Known for calcium and bone pain rather than tumors
z | Zoledronate | zoledronic acid; zometa | Strengthens bone around osteosarcoma, mostly in specialty hospitals
z | Alkylating agents | alkylating agent; platinum drugs; vinca alkaloids; vinca alkaloid; anthracycline; anthracyclines; antimetabolites; antimetabolite; taxanes; mitotic inhibitors; antitumor antibiotics; cytotoxic drugs; cytotoxic chemotherapy; mitotic inhibitor | Class names are easy marks for students who forget a drug
z | Monoclonal antibodies | monoclonal antibody; mAb; checkpoint inhibitor; anti PD-1; PD-1 inhibitor; canine lymphoma monoclonal antibody; lymphoma monoclonal antibody; anti-CD20 | Players know them from arthritis shots, less so from oncology
z | Immunotherapy | cancer vaccine; autologous cancer vaccine; tumor vaccine; adoptive t cell therapy; ELIAS cancer immunotherapy; elias | Turning the immune system on the tumor is a newer idea than chemotherapy
z | Chemotherapy | chemo; chemotherapy drug; chemotherapy drugs; chemo drug; cytotoxic drug; antineoplastic; anticancer drug; chemotherapeutic | The catch-all word is right, but it names no single drug
o | Streptozotocin | streptozocin; zanosar | Targets insulin-producing cells, with kidney damage as the price
o | Idarubicin | idamycin | Oral anthracycline once tested in cats and then largely dropped
o | Gilvetmab |  | A PD-1 checkpoint antibody made for dogs, still confined to oncology
o | Blontuvetmab | blontress | An antibody for canine B-cell lymphoma that never reached wide use
o | Tamtuvetmab | tactress | The T-cell partner to blontuvetmab, and even less remembered
o | Interferon | recombinant feline interferon omega; interferon omega; virbagen omega; interferon alpha | An immune signal protein, thought of for viruses before tumors
o | Interleukin-2 | IL-2; oncept IL-2; feline interleukin-2; recombinant canarypox IL-2; aldesleukin | Sold in some countries for feline injection-site sarcoma
o | Lapatinib | tykerb | Targets HER2, and is used for some dogs with bladder cancer
o | Sorafenib | nexavar | A human liver cancer drug that has been trialed in dogs
o | Dasatinib | sprycel | Studied against canine histiocytic sarcoma, mostly in specialist hands
o | Trametinib | mekinist | A MEK blocker tried for oral tumors in dogs
o | Sirolimus | rapamycin | The anti-aging trial drug, also tested after osteosarcoma surgery
o | Thalidomide | thalomid | Its history of birth defects hides its use against tumor blood vessels
o | Etoposide | VP-16 | Common in people, but its solvent causes trouble in dogs
o | Nimustine | ACNU | A nitrosourea used mostly in Japan, so few others know it
o | Satraplatin |  | An oral platinum tested in dogs that never caught on
o | Lobaplatin |  | Another platinum trialed for canine bone cancer and seldom seen since
o | Oxaliplatin | eloxatin | Familiar from human colon cancer, with only early studies in dogs
o | Azacitidine | azacytidine; vidaza | Works by removing DNA methylation, and was tested in canine bladder cancer
o | Decitabine |  | So far a laboratory drug in canine tumors more than a clinic one
o | Mitomycin C | mitomycin | Eye specialists use it on corneal and conjunctival tumors
o | Isotretinoin | accutane; retinoids; acitretin; etretinate; retinoid; tretinoin; ATRA; all-trans retinoic acid; bexarotene; targretin | An acne drug that has helped some dogs with skin lymphoma
o | Tamoxifen | nolvadex | Famous in women, but it causes pyometra and other effects in bitches
o | Bortezomib | velcade | A myeloma drug with only scattered reports in pets
o | Metformin |  | A diabetes tablet being explored as a cheap add-on
o | Propranolol |  | A heart drug tested alongside chemotherapy for hemangiosarcoma
o | Losartan |  | A blood pressure pill combined with Palladia for spread bone cancer
o | Carprofen | rimadyl | Everyone knows it for joints, not for its effects on tumor enzymes
o | Mavacoxib | trocoxil | A monthly arthritis tablet that has slowed tumor cells in the laboratory
o | Strontium-90 | strontium; strontium-89; strontium plesiotherapy; Sr-90 | A radioactive probe for small surface tumors, a radiation answer more than a drug
o | Samarium-153 | samarium; samarium lexidronam; quadramet | A bone-seeking isotope given to dogs with bone tumors at a few centers
o | Iodine-131 | radioactive iodine; I-131; radioiodine | Most people link it with overactive thyroids, but it treats thyroid cancer too
o | Triamcinolone | vetalog; intralesional triamcinolone | Injected into mast cell tumors to shrink them, a trick few mention
o | BCG | bacillus calmette guerin; mycobacterial cell wall extract; immunocidin | A tuberculosis vaccine that oncologists inject into equine sarcoids
o | Desmopressin | DDAVP | Tested around mammary surgery to limit spread, with mixed results
o | Liposomal doxorubicin | doxil; pegylated liposomal doxorubicin | A gentler-on-the-heart version that can make paws sore
o | Cannabidiol | CBD | Owners ask about it often, though most evidence is still early
o | Aminolevulinic acid | ALA; 5-ALA; photodynamic therapy; 5-aminolevulinic acid | A light-activated drug used for shallow skin tumors
o | Electrochemotherapy drugs | electrochemotherapy; calcium electroporation; intralesional chemotherapy; intralesional cisplatin | Electric pulses help bleomycin or cisplatin enter cells, a newer technique
o | Metronomic chemotherapy | metronomic chemo; low dose continuous chemotherapy; metronomic cyclophosphamide | Small daily doses aim at the tumor's blood supply rather than its cells
o | Busulfan | myleran; busulfex | An older leukemia tablet listed in textbooks but rarely dispensed for pets
o | Topotecan | hycamtin; irinotecan; topoisomerase inhibitor | A topoisomerase blocker common in people and little studied in pets
o | Cimetidine | tagamet | A stomach drug tried for its immune effects against melanoma in gray horses
o | Bloodroot | xxterra; sanguinarine; bloodroot salve | An herbal paste applied to equine sarcoids, familiar mainly to horse vets
q | Tigilanol tiglate | stelfonta; tigilanol; EBC-46; blushwood | Injected straight into mast cell tumors in dogs. It comes from the seeds of the blushwood tree, found in Queensland, Australia.
x | Maropitant | cerenia; ondansetron; zofran; metoclopramide; mirtazapine; capromorelin | That treats side effects such as nausea or poor appetite, not the cancer.
x | Filgrastim | neupogen; G-CSF; dexrazoxane; zinecard; mesna | That protects against side effects of chemotherapy. It does not treat the cancer.
x | Trilostane | vetoryl; methimazole; diazoxide; octreotide | That controls the excess hormone rather than killing the tumor.
x | Oclacitinib | apoquel; lokivetmab; cytopoint; bedinvetmab; librela | That treats itch or arthritis pain, not cancer.
x | Radiation therapy | radiation; radiotherapy; surgery; stereotactic radiation; hyperthermia; cryotherapy | That treats cancer but it is not a drug.
`),
  prompt("animal-joint", "A joint", "Any species. Named joints, lay names and structural types of joint all count.", `
h | Hip | coxofemoral; coxofemoral joint; hip joint; ball and socket hip; acetabulofemoral; coxal joint; hip joint of the pelvis; coxa; hips | Hip dysplasia puts this joint on everyone's mind
h | Stifle | knee; stifle joint; knee joint; knees; stifles | The joint behind countless cruciate surgeries
h | Elbow | cubital joint; elbow joint; cubital; elbows | Elbow dysplasia and palpation class make this an early answer
h | Shoulder | glenohumeral; scapulohumeral; shoulder joint; scapulohumeral joint; glenohumeral joint; humeral joint; humeral; shoulders | A lay word that needs no anatomy course
p | Temporomandibular joint | TMJ; jaw; jaw joint; temporomandibular; TMJ joint; mandibular joint | The one joint everybody knows by its initials
m | Hock | tarsus; tarsal joint; ankle; hock joint; ankle joint; tarsal; hocks; tarsal joints | Horse people say it daily, though it is really several joints
m | Carpus | carpal joint; wrist; carpal; wrist joint; horse's knee | What riders call the knee is really this wrist-like joint
m | Fetlock | metacarpophalangeal; metatarsophalangeal; MCP; MTP; metacarpophalangeal joint; metatarsophalangeal joint; fetlock joint; knuckle; MCP joint; MTP joint; MCPJ; knuckles; MTPJ | The horse world's ankle look-alike, and a classic site of racing injury
m | Pastern joint | pastern; proximal interphalangeal; PIP; PIPJ; proximal interphalangeal joint; PIP joint; proximal interphalangeal joints | Ringbone brings it to mind, but mostly for equine people
m | Coffin joint | coffin; distal interphalangeal; DIP; DIPJ; distal interphalangeal joint; DIP joint; pedal joint; navicular joint; podotrochlear joint | Sits inside the hoof, so horse vets block it often
m | Sacroiliac joint | sacroiliac; SI joint; SI | Backache sufferers and performance horse vets both know it
m | Atlantoaxial joint | atlantoaxial; AA joint; C1-C2; no joint; atlas axis; atlas and axis | The no joint, taught with unstable toy breed necks
m | Atlantooccipital joint | atlantooccipital; atlanto-occipital; AO joint; atlanto-occipital joint; yes joint | The yes joint, also where spinal fluid is collected
m | Ball and socket joint | ball and socket; spheroid joint; spheroidal joint; enarthrosis | Everyone learned this type in school biology
m | Hinge joint | hinge; ginglymus | Another school favorite, with the elbow as the model
m | Synovial joint | synovial; diarthrosis; diarthrodial joint; freely movable joint; movable joint | The textbook term for any freely moving joint
z | Lumbosacral joint | lumbosacral; LS joint; L7-S1; lumbosacral junction | Nerve compression in older shepherds makes it clinically familiar
z | Femoropatellar joint | femoropatellar; patellofemoral joint; patellofemoral | One of the compartments of the stifle, named when precision matters
z | Femorotibial joint | femorotibial; tibiofemoral; medial femorotibial; lateral femorotibial; medial femorotibial joint; lateral femorotibial joint; tibiofemoral joint | Most people stop at stifle before splitting it up
z | Tarsocrural joint | tarsocrural; tibiotarsal; talocrural; tibiotarsal joint; talocrural joint; tibiotalar joint; tibiotalar; upper hock joint | The high-motion hock joint, and the usual place for OCD swelling
z | Tarsometatarsal joint | tarsometatarsal; TMT; TMT joint | Injected for bone spavin, so mainly an equine answer
z | Distal intertarsal joint | distal intertarsal; DIT; centrodistal; centrodistal joint; DIT joint | A small, flat hock joint where spavin often starts
z | Proximal intertarsal joint | proximal intertarsal; PIT; talocalcaneal-centroquartal; talocalcaneocentral; PIT joint | Communicates with the big hock joint, a detail equine surgeons use
z | Intertarsal joint | intertarsal; intertarsal joints; lower hock joint; lower hock joints; lower hock | A collective term for the small hock joints
z | Radiocarpal joint | radiocarpal; antebrachiocarpal; antebrachiocarpal joint; ulnocarpal joint; ulnocarpal; upper knee joint | Racehorse chip fractures often occur here
z | Middle carpal joint | middle carpal; midcarpal; mid carpal joint; midcarpal joint | The other busy level of the equine knee
z | Carpometacarpal joint | carpometacarpal; CMC; CMC joint | It scarcely moves in horses, so it attracts little attention
z | Intercarpal joint | intercarpal; intercarpal joints | Broad name for the spaces between the small carpal bones
z | Humeroradial joint | humeroradial; radiohumeral; radiohumeral joint | Part of the elbow that carries most of the weight
z | Humeroulnar joint | humeroulnar | The hinge portion of the elbow, usually swallowed by the general name
z | Radioulnar joint | radioulnar; proximal radioulnar joint; distal radioulnar joint; proximal radioulnar; distal radioulnar | Lets a cat turn its paw, and is fused in horses
z | Facet joint | articular process joint; zygapophyseal joint; facet; APJ; facet joints; zygapophyseal; articular facet joint | Arthritic in many horse necks, but often forgotten beside the disc
z | Intervertebral joint | intervertebral; intervertebral disc; intervertebral disk; intervertebral symphysis; vertebral joint; disc; spine; intervertebral disc joint; intercentral joint; neck; neck joint; back; vertebrae; cervical joint; vertebral column; thoracolumbar joint; thoracolumbar; cervicothoracic joint; cervicothoracic; cervical; lumbar joint; vertebral | People think of the disc as a cushion rather than a joint
z | Interphalangeal joint | interphalangeal; toe joint; IP joint; finger joint; digital joint; phalangeal joint; toe; toes; finger; digit | The general form of the pastern and coffin joints
z | Costovertebral joint | costovertebral; rib joint; costovertebral joints; rib; ribs | Where each rib head meets the spine, easily overlooked
z | Costochondral joint | costochondral; costochondral junction | Swells into beads in puppies and calves with rickets
z | Pubic symphysis | pelvic symphysis; symphysis pubis; ischial symphysis | In guinea pigs it must separate before a first litter
z | Mandibular symphysis | intermandibular joint; mandibular symphyseal joint; intermandibular; jaw symphysis | Cats that fall from heights often split it
z | Suture | cranial suture; skull suture; sutures; sagittal suture; coronal suture; lambdoid suture | Skull seams count as joints, which surprises many
z | Pivot joint | pivot; trochoid joint; trochoid | The atlas turning on the axis is the usual example
z | Saddle joint | saddle; sellar joint; sellar | A shape from anatomy class, best known from the human thumb
z | Condylar joint | condylar; condyloid joint; bicondylar joint; condyloid | Knuckle-like surfaces, a term used more in books than on rounds
z | Plane joint | gliding joint; arthrodial joint; plane; gliding; arthrodia | Flat surfaces that only slide, as between small carpal bones
z | Ellipsoidal joint | ellipsoid joint; ellipsoidal; ellipsoid | The oval cousin of the ball and socket
z | Fibrous joint | fibrous; synarthrosis; synarthrodial joint; immovable joint; fixed joint | One of the three structural classes, less glamorous than synovial
z | Cartilaginous joint | cartilaginous; amphiarthrosis; amphiarthrodial joint; slightly movable joint | The middle class of joints, between fibrous and synovial
z | Synchondrosis | growth plate; physis; epiphyseal plate; primary cartilaginous joint | Growth plates are temporary joints, a fact that is easy to miss
z | Syndesmosis | syndesmoses | Bones tied by ligament, as between splint bone and cannon bone
z | Sternoclavicular joint | sternoclavicular; SC joint | People have one, but most domestic mammals do not
z | Acromioclavicular joint | acromioclavicular; AC joint | A human sports injury, meaningless in a clavicle-free horse
o | Costotransverse joint | costotransverse | The second attachment of a rib, below the notice of most
o | Sternocostal joint | sternocostal; costosternal; chondrosternal; costosternal joint; chondrosternal joint; sternochondral joint; rib cage joint | Where rib cartilage meets the breastbone
o | Intersternebral joint | intersternebral; sternal joint; sternebral joint; manubriosternal joint | Joins the segments of the sternum, seen on chest films but not named
o | Interchondral joint | interchondral | Links the cartilages of the last ribs along the costal arch
o | Tibiofibular joint | tibiofibular; proximal tibiofibular joint; distal tibiofibular joint; proximal tibiofibular; distal tibiofibular | Small, stiff, and overshadowed by the stifle and hock beside it
o | Intermetacarpal joint | intermetacarpal; metacarpal joint; metacarpal | Splints form where these bones bind together
o | Intermetatarsal joint | intermetatarsal | The hind limb version, named even less
o | Femorofabellar joint | femorofabellar; fabellofemoral joint | Tiny contact between femur and fabella that few remember
o | Metacarposesamoidean joint | metacarposesamoid joint; sesamoid joint; sesamoidean joint; metacarposesamoidean | The sesamoids glide here behind the fetlock
o | Temporohyoid joint | temporohyoid; temporohyoid articulation; tympanohyoid | When it fuses in horses, facial paralysis and head tilt can follow
o | Intrahyoid joint | intrahyoid; ceratohyoid joint; hyoid joint; ceratobasihyoid joint; stylohyoid joint; stylohyoid | Small links that let the tongue base and larynx swing
o | Cricoarytenoid joint | cricoarytenoid | Moves the vocal fold, so it matters in roaring horses
o | Cricothyroid joint | cricothyroid | Tilts the larynx to tension the vocal folds
o | Incudomalleolar joint | incudomallear joint; ear ossicle joint; malleoincudal joint; incudomalleolar; incudomallear; malleus incus joint; ossicle joint | Hidden in the middle ear between hammer and anvil
o | Incudostapedial joint | incudostapedial | The tiniest link in the chain that carries sound
o | Subtalar joint | talocalcaneal joint; talocalcaneal; subtalar | Common in human foot clinics and rarely said in animals
o | Transverse tarsal joint | calcaneoquartal joint; calcaneoquartal; calcaneocuboid joint; calcaneocuboid; talonavicular joint; talonavicular; talocentral joint; chopart joint | Human surgeons call it Chopart's joint, a name vets seldom borrow
o | Accessory carpal joint | accessoriocarpoulnar joint; pisiform joint | Fits the bone that sticks out behind the wrist
o | Scapulothoracic joint | scapulothoracic; synsarcosis | Muscle alone holds the forelimb to the chest, a joint without bone contact
o | Sacrococcygeal joint | sacrococcygeal; sacrocaudal joint; sacrocaudal | The epidural landmark of cattle, named by feel more than title
o | Coccygeal joint | caudal vertebral joint; intercoccygeal joint; tail joint; tail; coccygeal; caudal; caudal joint; caudal vertebrae | Every tail wag uses many, yet tails are forgotten
o | Symphysis | secondary cartilaginous joint | Fibrocartilage type of joint, with the pelvis as the usual example
o | Lumbar intertransverse joint | intertransverse joint; intertransverse; intertransverse lumbar joint | A peculiarity of horses, whose lumbar processes articulate
o | Uncovertebral joint | joint of luschka; luschka joint; uncovertebral | A human neck feature that appears on few vet syllabuses
o | Craniofacial hinge | nasofrontal hinge; craniofacial joint; beak hinge; frontonasal hinge | Lets a parrot raise its upper beak
o | Quadratomandibular joint | quadrate joint; quadratomandibular; quadrate articular joint | The jaw joint of birds and reptiles, where mammals use the TMJ
o | Temporozygomatic suture | zygomaticotemporal joint; zygomatic suture; temporozygomatic joint | The seam in the cheekbone arch, known mostly to skull enthusiasts
o | Schindylesis | schindylesis joint | A ridge fitting into a groove, a term from advanced anatomy
o | Simple joint | compound joint; composite joint | Classified by the number of bones involved, which few people use
o | Neurocentral synchondrosis | neurocentral joint; spheno-occipital synchondrosis; sphenooccipital synchondrosis | Joins the arch to the vertebral body in young animals
o | Coracoid joints | coracoid joint; coracoid; coracosternal joint; sternocoracoid joint; sternocoracoidal joint; coracoscapular joint | Birds brace the shoulder against the breastbone with this extra bone
q | Gomphosis | dentoalveolar joint; tooth socket; peg and socket joint; dentoalveolar syndesmosis; tooth joint; gomphoses; peg in socket joint | A tooth in its socket counts as a fibrous joint, held in place by the periodontal ligament.
x | Navicular bone | patella; kneecap; femur; radius; tibia; humerus; sesamoid | That is a bone, not a joint.
x | Meniscus | menisci; cruciate ligament; ACL; synovium; synovial fluid; articular cartilage | That is part of a joint, or sits next to one.
x | Withers | croup; poll; pin bones | That is a region, not a joint.
x | Bursa | bursae; tendon sheath | It can sit beside a joint, but it is a separate sac.
`),
  prompt("small-animal-urinary-disease", "A urinary tract disease of dogs or cats", "Kidneys, ureters, bladder or urethra. Infections, stones, tumors and birth defects count.", `
h | Urinary tract infection | UTI; bladder infection; bacterial cystitis; cystitis; sporadic bacterial cystitis; lower urinary tract infection; recurrent bacterial cystitis; bacteriuria; subclinical bacteriuria | The everyday reason for a urine culture
h | Chronic kidney disease | CKD; chronic renal failure; kidney disease; kidney failure; renal failure; CRF; chronic renal disease; renal disease; renal insufficiency; chronic kidney failure; end stage renal disease; azotemia; uremia; nephropathy; chronic nephropathy; chronic kidney insufficiency | Nearly every senior cat consult raises it
h | Urolithiasis | bladder stones; urinary stones; bladder stone; cystolith; cystoliths; uroliths; urinary calculi; cystic calculi; urolith; stones; cystolithiasis; bladder calculi | Bladder stones are easy to picture and easy to see on films
h | Urethral obstruction | blocked cat; blocked tom; UO; urinary obstruction; urinary blockage; urethral plug; urethral plugs; feline urethral obstruction; blocked; urinary tract obstruction; blocked bladder; blocked urethra; obstructive uropathy | The blocked tomcat is an emergency nobody forgets
p | Feline idiopathic cystitis | FIC; pandora syndrome; feline interstitial cystitis; interstitial cystitis; idiopathic cystitis; sterile cystitis; stress cystitis | Pandora syndrome is the favorite clever name for this stress-linked disease
m | Feline lower urinary tract disease | FLUTD; FUS; feline urologic syndrome; lower urinary tract disease | An umbrella term that students learn as four letters
m | Acute kidney injury | AKI; acute renal failure; ARF; acute kidney failure; acute on chronic kidney disease | Comes to mind with toxins, though chronic disease usually comes first
m | Pyelonephritis | kidney infection; bacterial pyelonephritis; upper urinary tract infection; pyonephrosis; pyonephros | The upper tract version of infection, harder to prove than cystitis
m | Transitional cell carcinoma | TCC; urothelial carcinoma; bladder cancer; bladder tumor; UC; bladder carcinoma; prostatic urothelial carcinoma; bladder mass; urinary tract cancer; urethral carcinoma; urethral tumor | The bladder cancer linked with Scottish Terriers
m | Struvite stones | struvite; triple phosphate stones; struvite urolithiasis; magnesium ammonium phosphate; struvite crystals; struvites; infection stones | In dogs these usually mean infection, a favorite exam point
m | Calcium oxalate stones | calcium oxalate; oxalate stones; calcium oxalate urolithiasis; CaOx; calcium oxalate crystals; oxalate urolithiasis | The stone that diet will not dissolve, so removal is the usual fix
m | Ectopic ureter | ectopic ureters; ureteral ectopia; EU | The young, constantly dribbling female dog is the classic case
m | Urinary incontinence | USMI; urethral sphincter mechanism incompetence; incontinence; spay incontinence; hormone responsive incontinence; urine leakage; leaking urine; urinary leakage | Spayed large-breed dogs that leak while asleep make this familiar
m | Glomerulonephritis | GN; glomerular disease; immune complex glomerulonephritis; glomerulonephropathy; protein losing nephropathy; PLN; membranoproliferative glomerulonephritis; membranous nephropathy; ICGN; nephritis; proteinuria; protein losing kidney disease | Found by chasing protein in the urine, so it takes a second thought
m | Polycystic kidney disease | PKD; polycystic kidneys; ADPKD; renal cysts; kidney cysts; renal cyst | Persian cats and a genetic test keep it well known
m | Ureteral obstruction | ureterolith; ureteral stones; ureterolithiasis; ureteroliths; ureteral stone; ureter obstruction; big kidney little kidney syndrome; ureteral stricture; circumcaval ureter | Big kidney, little kidney on ultrasound is the catchy clue
m | Kidney stones | nephrolith; nephrolithiasis; nephroliths; renal calculi; renal stones; kidney stone | Common on films of older cats, but overshadowed by bladder stones
m | Urinary tract tumor | urinary tumor; urinary neoplasia; urinary cancer; cancer; tumor; neoplasia; ureteral tumor; ureter tumor | The general answer people give before they recall a tumor's name
z | Hydronephrosis | hydroureter; hydroureteronephrosis | A result of blockage downstream, so people name the cause instead
z | Fanconi syndrome | proximal renal tubulopathy; jerky associated fanconi syndrome | Basenjis and jerky treats are the two clues to recall
z | Uroabdomen | ruptured bladder; bladder rupture; uroperitoneum; urethral tear; urethral rupture; urethral trauma; bladder trauma; ruptured urethra; ureteral rupture; ureteral tear; ureteral trauma; urine peritonitis | Thought of as trauma, especially after a car accident
z | Urate stones | ammonium urate; urate urolithiasis; urate; ammonium urate stones; ammonium biurate; hyperuricosuria; uric acid stones; urate crystals; purine stones | Dalmatians and liver shunts share this stone
z | Cystine stones | cystinuria; cystine urolithiasis; cystine; cystine crystals | Intact male dogs of certain breeds form them, which narrows recall
z | Renal dysplasia | juvenile nephropathy; juvenile renal disease; kidney dysplasia; juvenile renal dysplasia; familial nephropathy | Suspected when a puppy has kidney failure
z | Renal lymphoma | kidney lymphoma; lymphoma | The usual reason for big lumpy kidneys in a cat
z | Kidney tumor | renal carcinoma; renal tumor; kidney cancer; renal cell carcinoma; renal neoplasia; renal adenocarcinoma | Rare next to bladder cancer, so it is an afterthought
z | Nephroblastoma | wilms tumor | A tumor of young animals known from children as Wilms tumor
z | Amyloidosis | renal amyloidosis; kidney amyloidosis; glomerular amyloidosis | Shar-Peis and Abyssinians are the breeds to remember
z | Urethral stricture | urethral stenosis | Scar tissue after stones or catheters narrows the outflow
z | Urethritis | granulomatous urethritis; proliferative urethritis; lymphoplasmacytic urethritis | Inflammation here can mimic a tumor in female dogs
z | Urethral prolapse | prolapsed urethra | A red bead at the tip of a young Bulldog's penis
z | Urachal diverticulum | vesicourachal diverticulum; patent urachus; persistent urachus; urachal remnant; urachal cyst; urachal anomaly | A leftover fetal pocket that can harbor infection
z | Leptospirosis | lepto; leptospira | Listed under infectious disease first, although kidneys take the damage
z | Lyme nephritis | lyme disease | A rapid, often fatal complication that Labradors seem prone to
z | Ethylene glycol toxicosis | antifreeze; ethylene glycol; ethylene glycol nephropathy | Filed under poisons, but it kills by destroying tubules
z | Lily nephrotoxicity | lily toxicosis; lilies | Cat owners know the plant better than the kidney lesion
z | Polypoid cystitis | bladder polyp; bladder polyps; inflammatory polyp | Benign bladder polyps that can pass for carcinoma
z | Urinary retention | detrusor atony; bladder atony; atonic bladder; neurogenic bladder; detrusor areflexia; reflex dyssynergia; functional urethral obstruction; detrusor urethral dyssynergia; urethral spasm; urethrospasm; micturition disorder; overactive bladder; detrusor instability; urge incontinence; LMN bladder; UMN bladder | The big bladder that will not empty, often after spinal injury
z | Nephrotic syndrome |  | Four findings together, including edema, which few patients show
z | Acute tubular necrosis | ATN; nephrotoxicity; tubular necrosis; toxic nephropathy; aminoglycoside toxicosis; kidney toxicity; nephrotoxicosis | The microscopic term for many toxic kidney injuries
z | Interstitial nephritis | chronic interstitial nephritis; tubulointerstitial nephritis; tubulointerstitial disease; acute interstitial nephritis | What pathologists see in most old cat kidneys
z | Glomerulosclerosis | focal segmental glomerulosclerosis; FSGS | Needs a kidney biopsy, so few clinics diagnose it
z | Renal infarct | renal infarction; kidney infarct; renal thrombosis | A wedge-shaped scar on ultrasound, common in cats with heart disease
z | Hematuria | idiopathic renal hematuria; renal hematuria; essential renal hematuria; benign renal hematuria; blood in urine; blood in the urine; bloody urine | A sign to most people, but idiopathic renal bleeding is a real disease
z | Bladder worm | capillaria plica; pearsonema; urinary capillariasis; pearsonema plica; capillaria feliscati; bladder worms; urinary capillaria; capillaria; capillariasis | Its eggs turn up in urine sediment and surprise the technician
z | Giant kidney worm | dioctophyma renale; dioctophyme renale; dioctophymosis; dioctophyma; kidney worm | Famous in parasitology jars and rare in practice
z | Pelvic bladder | intrapelvic bladder | A short urethra and low bladder seen in some leaky female dogs
z | Crystalluria | crystals; urinary crystals; crystals in the urine; mucoid plugs; bladder sludge; urinary sludge; urinary sand; bladder sand | Often just a finding, and many samples form crystals while cooling
z | Trauma | kidney trauma; renal trauma; kidney laceration | Not the first thought for urinary disease, though dogs hit by cars prove it
z | Perineal hernia with bladder entrapment | bladder retroflexion; retroflexed bladder; bladder herniation; bladder entrapment | The bladder flips backward into the hernia and cannot empty
z | Fungal urinary tract infection | fungal UTI; fungal cystitis; candiduria; candida; candida cystitis; funguria; aspergillosis | Candida appears mostly after antibiotics, diabetes or catheters
z | Hypertensive nephropathy | hypertensive kidney disease | High pressure scars the kidney, but the eye damage gets noticed
z | Hypercalcemic nephropathy | nephrocalcinosis; vitamin D toxicosis; cholecalciferol toxicosis; kidney calcification | Calcium deposits injure tubules, usually noted after the calcium result
z | Grape toxicosis | raisin toxicosis; grapes; raisins; grape and raisin toxicosis; tartaric acid; tartaric acid toxicosis | Dogs can lose kidney function after eating them, a poison before it is a urinary disease
o | Cyclophosphamide cystitis | sterile hemorrhagic cystitis; hemorrhagic cystitis; cyclophosphamide induced cystitis; SHC; chemical cystitis; radiation cystitis | Oncology nurses know this drug side effect best
o | Encrusting cystitis | encrusted cystitis; corynebacterium urealyticum; corynebacterium urealyticum cystitis | A urease-producing bacterium coats the bladder wall with mineral
o | Renal tubular acidosis | RTA; distal renal tubular acidosis; proximal renal tubular acidosis | Normal-gap acidosis with alkaline urine, a boards question more than a case
o | Renal glucosuria | primary renal glucosuria; renal glycosuria; glucosuria | Sugar in the urine with normal blood sugar puzzles people
o | Nephrogenic diabetes insipidus | NDI; diabetes insipidus | The kidney ignores vasopressin, usually because of another disease
o | Perinephric pseudocyst | perirenal pseudocyst; perinephric pseudocysts; perirenal pseudocysts; perinephric cyst; capsular cyst | A fluid sac around an old cat's kidney that looks like a big kidney
o | Renal agenesis | unilateral renal agenesis; missing kidney; one kidney; renal aplasia; single kidney | A missing kidney is often found by chance at spay time
o | Renal hypoplasia | small kidney | A kidney that never grew, hard to tell from a scarred one
o | Horseshoe kidney | fused kidney; ectopic kidney; renal ectopia | Fused kidneys in cats are usually an incidental imaging surprise
o | Ureterocele | ureteroceles; ectopic ureterocele | A balloon in the end of the ureter, often with an ectopic one
o | Vesicoureteral reflux | VUR; reflux | Normal in many puppies, so it is rarely called a disease
o | Xanthine stones | xanthine; xanthinuria; xanthine urolithiasis | A side effect of allopurinol, and also inherited in some dogs
o | Silica stones | silica; silica urolithiasis; silicate stones; jackstone; jackstones | Shaped like toy jacks, but not often submitted
o | Calcium phosphate stones | calcium phosphate; apatite; brushite; hydroxyapatite; calcium phosphate urolithiasis | Usually reported as part of a mixed stone
o | Dried solidified blood stones | dried solidified blood calculi; DSB stones; blood stones | Feline stones made of old blood that do not show on films
o | Primary hyperoxaluria | hyperoxaluria; oxalate nephropathy; oxalate nephrosis | An inherited disorder in Coton de Tulear dogs and some cats
o | Hereditary nephritis | alport syndrome; X-linked hereditary nephropathy; samoyed hereditary glomerulopathy; samoyed nephropathy | Collagen defects in Samoyeds and spaniels mirror human Alport syndrome
o | Cutaneous and renal glomerular vasculopathy | CRGV; alabama rot; hemolytic uremic syndrome; thrombotic microangiopathy; cutaneous renal glomerular vasculopathy | The dreaded Alabama rot, familiar in Britain more than America
o | Renal cystadenocarcinoma | renal cystadenocarcinoma and nodular dermatofibrosis; RCND; nodular dermatofibrosis | German Shepherds with skin nodules hide these kidney tumors
o | Renal telangiectasia | corgi renal telangiectasia | Pembroke Corgis with bloody urine are the textbook example
o | Leishmaniasis | leishmaniosis; leishmania; leishmania nephropathy | Kidney failure is what often kills infected dogs around the Mediterranean
o | Renal abscess | kidney abscess; perinephric abscess; perirenal abscess | An uncommon complication of kidney infection
o | Malakoplakia | malacoplakia | A strange plaque of stuffed macrophages, reported mainly as case studies
o | Botryoid rhabdomyosarcoma | rhabdomyosarcoma; bladder rhabdomyosarcoma; embryonal rhabdomyosarcoma | A grape-like bladder tumor of young, large dogs
o | Bladder leiomyosarcoma | leiomyosarcoma; leiomyoma; bladder leiomyoma | Smooth muscle tumors are the exception in a carcinoma-dominated bladder
o | Bladder squamous cell carcinoma | squamous cell carcinoma | People expect this tumor on skin rather than in the bladder
o | Renal hemangiosarcoma | hemangiosarcoma | The spleen gets the attention, but this one can start in the kidney
o | Urethrorectal fistula | rectourethral fistula; urethral fistula; urethrovaginal fistula | Urine from the anus is the clue, with Bulldogs overrepresented
o | Hypospadias |  | The opening sits underneath the penis, noted in Boston Terriers
o | Urethral duplication | duplicated urethra; ectopic urethra; urethral hypoplasia; urethral diverticulum | So rare that it lives in case reports
o | Bladder exstrophy | bladder agenesis; bladder hypoplasia | A bladder born inside out, seldom seen by any one vet
o | Bladder torsion | urinary bladder torsion; bladder necrosis | Described in only a handful of animals
o | Eosinophilic cystitis |  | A microscopic label for one kind of inflamed bladder
o | Follicular cystitis |  | Lymphoid bumps give the bladder a cobblestone look
o | FIP nephritis | feline infectious peritonitis; FIP; pyogranulomatous nephritis | Cat people think of belly fluid before kidney granulomas
o | Feline morbillivirus infection | feline morbillivirus | Discovered in Hong Kong cats in 2012 and still debated
o | Encephalitozoonosis | encephalitozoon; encephalitozoon cuniculi | Rabbits are the usual host, but puppies can get kidney disease from it
o | Melamine toxicosis | melamine; melamine nephropathy; pet food nephrotoxicity | The 2007 pet food recall taught everyone, and then it faded
o | Pigmenturic nephropathy | myoglobinuric nephropathy; hemoglobinuric nephropathy; pigment nephropathy; myoglobinuria | Hemoglobin or myoglobin overloads tubules after another crisis
o | Papillary necrosis | renal papillary necrosis; NSAID nephropathy; NSAID toxicosis | Linked with pain relievers used in a dehydrated patient
o | Hepatorenal syndrome | cardiorenal syndrome | Organ cross-talk that comes up mostly in intensive care
o | Compound stones | mixed stones; compound uroliths; suture associated stones; suture calculi | Layers of different minerals complicate any plan to dissolve them
o | Hypokalemic nephropathy | kaliopenic nephropathy | Low potassium harms feline kidneys, though the reverse is better known
o | Urethral foreign body | bladder foreign body; grass awn in the bladder; migrating grass awn; urinary foreign body | Grass awns and broken catheters end up here more often than expected
o | Podocytopathy | minimal change disease; minimal change nephropathy | A filter-cell injury that shows only under an electron microscope
q | Emphysematous cystitis | emphysematous UTI; gas in the bladder wall; gas forming cystitis; emphysematous pyelonephritis | Bacteria such as E. coli make gas that collects in the bladder wall, where it can show up on radiographs. Diabetes is a known risk factor.
x | Prostatitis | benign prostatic hyperplasia; BPH; prostatic abscess; prostate disease; prostate cancer; prostatic carcinoma; prostatic disease; prostate infection | The prostate belongs to the reproductive tract.
x | Pyometra | vaginitis; pyo | That is a reproductive tract infection.
x | Diabetes mellitus | cushings disease; addisons disease | An endocrine disease. It changes the urine but does not start in the urinary tract.
x | Dysuria | pollakiuria; stranguria; polyuria; pyuria; straining to urinate; inappropriate urination; periuria; PU/PD; oliguria; anuria; hyposthenuria; isosthenuria; pigmenturia | That is a clinical sign. Name the disease behind it.
`),
  prompt("bird-of-prey", "A bird of prey", "A group (such as eagle) or a species, by day or by night. Hawks, eagles, falcons, kites, vultures, owls and their relatives.", `
h | Hawk | hawks | The word covers most daytime raptors people see on poles
h | Eagle | eagles | The national emblem effect makes this instant
h | Owl | owls | Nocturnal, but a raptor all the same, and everyone knows one
h | Falcon | falcons | Falconry, sports teams and jets keep the name in mind
h | Bald eagle | american bald eagle; haliaeetus leucocephalus; bald eagles | On the US seal, so Americans say it first
h | Red-tailed hawk | redtail; red tail hawk; buteo jamaicensis; red tailed; redtail hawk; red tail; red tails | Its scream is dubbed over eagles in movies
p | Peregrine falcon | peregrine; falco peregrinus; duck hawk | Everyone remembers it as the fastest animal on Earth
m | Osprey | pandion haliaetus; fish hawk; sea hawk; seahawk; ospreys | The fish-only hunter with a wing-tip aircraft named after it
m | Golden eagle | aquila chrysaetos | Second eagle on the list for most people after the bald
m | Great horned owl | bubo virginianus; hoot owl; horned owl | The ear-tufted owl of storybooks and wildlife clinics
m | Barn owl | tyto alba; common barn owl; american barn owl; western barn owl | The heart-shaped face is unmistakable
m | Snowy owl | bubo scandiacus; nyctea scandiaca; arctic owl | Harry Potter's Hedwig made it a household bird
m | Vulture | vultures; old world vulture; new world vulture | Some hesitate because it scavenges, but it belongs with the raptors
m | Turkey vulture | turkey buzzard; cathartes aura; TV | Wobbly soaring along highways makes it familiar
m | American kestrel | sparrow hawk; falco sparverius | North America's smallest falcon, often seen on wires
m | Kestrel | common kestrel; eurasian kestrel; falco tinnunculus; european kestrel | Hovers beside European roads, and is a common falconry bird
m | Harris's hawk | harris hawk; parabuteo unicinctus; bay winged hawk | Hunts in family groups, so falconers love it
m | Cooper's hawk | accipiter cooperii; astur cooperii; coopers | The usual suspect when songbirds vanish from a feeder
m | Condor |  | Huge wings and a famous rescue story
m | California condor | gymnogyps californianus | Lead poisoning and captive breeding made it a conservation icon
m | Kite |  | The toy was named for the bird, which often distracts people
m | Buzzard | common buzzard; eurasian buzzard; buteo buteo | In Europe this is a hawk, while Americans mean a vulture
m | Harrier |  | Low-gliding marsh hunter better known as a jump jet
z | Merlin | pigeon hawk; falco columbarius | A small falcon that competes with a wizard for its name
z | Goshawk | northern goshawk; american goshawk; eurasian goshawk; accipiter gentilis | The fierce forest hunter celebrated in H is for Hawk
z | Sharp-shinned hawk | sharpie; sharp shin; accipiter striatus | A jay-sized look-alike of the Cooper's Hawk
z | Sparrowhawk | eurasian sparrowhawk; accipiter nisus; northern sparrowhawk | A European garden ambusher, also an old name for the kestrel
z | Red-shouldered hawk | buteo lineatus | A noisy woodland hawk that blue jays love to imitate
z | Broad-winged hawk | buteo platypterus | Famous for swirling autumn kettles, but shy when nesting
z | Swainson's hawk | buteo swainsoni | Flies from the prairies to Argentina and back each year
z | Ferruginous hawk | buteo regalis | The largest North American buteo, known mostly on the plains
z | Rough-legged hawk | rough legged buzzard; buteo lagopus | An Arctic breeder with feathered legs, seen south only in winter
z | Northern harrier | marsh hawk; circus hudsonius | Birders know the white rump, others know it as marsh hawk
z | Hen harrier | circus cyaneus | At the center of British grouse moor disputes
z | Black vulture | american black vulture; coragyps atratus | The turkey vulture's bolder partner in the southern states
z | Andean condor | vultur gryphus | On several South American coats of arms, but far from home here
z | King vulture | sarcoramphus papa | A bright, bare head makes it a zoo favorite
z | Griffon and white-backed vultures | Griffon vulture; eurasian griffon; eurasian griffon vulture; gyps fulvus; griffon; ruppells griffon; himalayan griffon; white rumped vulture; indian vulture; slender billed vulture; white backed vulture; african white backed vulture; himalayan vulture; ruppells vulture; ruppells griffon vulture; gyps; indian white rumped vulture; long billed vulture | Asia lost huge numbers of related vultures to diclofenac in cattle
z | Barred owl | strix varia | Its call sounds like who cooks for you
z | Burrowing owl | athene cunicularia | Lives in prairie dog holes and is active in daylight
z | Screech owl | eastern screech owl; western screech owl; megascops asio; whiskered screech owl; tropical screech owl; pacific screech owl; vermiculated screech owl; black capped screech owl; megascops; middle american screech owl; tawny bellied screech owl; cinnamon screech owl; puerto rican owl; puerto rican screech owl; bare shanked screech owl; balsas screech owl | It trills more than it screeches, and hides in backyard trees
z | Saw-whet owl | northern saw whet owl; aegolius acadicus; saw whet | Tiny, tame-looking, and once found in a Rockefeller Christmas tree
z | Great grey owl | great gray owl; strix nebulosa | All feathers and little weight, hunting by sound through snow
z | Spotted owl | northern spotted owl; strix occidentalis | The bird at the heart of Pacific Northwest logging battles
z | Elf owl | micrathene whitneyi | The smallest owl by weight, nesting in saguaro cactus
z | Long-eared owl | asio otus | Roosts so quietly that even birders miss it
z | Short-eared owl | asio flammeus | Hunts open fields by day, against the owl stereotype
z | Tawny owl | strix aluco; brown owl | Gave Britain its twit twoo
z | Little owl | athene noctua; athene; owlet; spotted owlet; forest owlet; white browed owl | Athena's bird on the Greek one-euro coin
z | Pygmy owl | northern pygmy owl; ferruginous pygmy owl; eurasian pygmy owl; mountain pygmy owl; andean pygmy owl; cuban pygmy owl; austral pygmy owl; amazonian pygmy owl; glaucidium; pearl spotted owlet; african barred owlet; asian barred owlet; collared owlet; jungle owlet; least pygmy owl | A sparrow-sized owl with false eyes on the back of its head
z | Eagle owl | eurasian eagle owl; bubo bubo; european eagle owl; indian eagle owl; pharaoh eagle owl; cape eagle owl; arabian eagle owl; spotted eagle owl; frasers eagle owl; verreauxs eagle owl; shelleys eagle owl; barred eagle owl; spot bellied eagle owl; dusky eagle owl; philippine eagle owl; milky eagle owl; bubo; lesser horned owl; magellanic horned owl; akun eagle owl | Among the largest owls, and often kept in European falconry displays
z | Hawk owl | northern hawk owl; surnia ulula | A northern owl shaped and behaving like a hawk
z | Boreal owl | tengmalms owl; aegolius funereus | Deep spruce forests keep it out of sight and mind
z | Scops owl | eurasian scops owl; otus scops; indian scops owl; collared scops owl; oriental scops owl; african scops owl; sunda scops owl; japanese scops owl; pallid scops owl; cyprus scops owl; ryukyu scops owl; sokoke scops owl; mountain scops owl; giant scops owl; philippine scops owl; rajah scops owl; seychelles scops owl; white faced scops owl; northern white faced owl; southern white faced owl; white faced owl; arabian scops owl; andaman scops owl | A large Old World group of tiny, well-camouflaged owls
z | Fish owl | fishing owl; buffy fish owl; brown fish owl; tawny fish owl; pels fishing owl; rufous fishing owl; vermiculated fishing owl; malay fish owl | Bare legs and quiet rivers set these specialists apart
z | Blakiston's fish owl | blakistons eagle owl | Often called the largest owl, living along icy streams of far eastern Asia
z | Barking owl |  | An Australian owl that really sounds like a dog
z | Boobook | australian boobook; southern boobook; morepork; mopoke; ruru; northern boobook; brown boobook; brown hawk owl; tasmanian boobook; humes boobook; ninox; southern boobook owl; morepork owl | Australians and New Zealanders say it, and others giggle
z | Gyrfalcon | gyr falcon; falco rusticolus; gyr | The largest falcon, once reserved for kings
z | Prairie falcon | falco mexicanus | A dry-country falcon that lives in the peregrine's shadow
z | Lanner falcon | lanner; falco biarmicus | Falconers and African birders name it readily
z | Saker falcon | saker; falco cherrug | Prized in Arab falconry, but unfamiliar to most Americans
z | Aplomado falcon |  | A reintroduced Texas grassland falcon
z | Hobby | eurasian hobby; falco subbuteo; african hobby; oriental hobby; australian hobby; little falcon | Catches dragonflies in flight, though the name sounds like a pastime
z | Caracara | crested caracara; northern crested caracara; southern crested caracara; mexican eagle; black caracara; red throated caracara; yellow headed caracara; mountain caracara; carunculated caracara; white throated caracara; guadalupe caracara; carancho | A long-legged falcon relative that walks and scavenges
z | Harpy eagle | harpia harpyja; harpy | Talons the size of bear claws and a mythological name
z | Philippine eagle | monkey eating eagle; pithecophaga jefferyi; haribon | The national bird of the Philippines, with a shaggy crest
z | Steller's sea eagle | haliaeetus pelagicus | Among the heaviest eagles, and one famously wandered to New England
z | Sea eagle | fish eagle; white bellied sea eagle; pallass fish eagle; madagascar fish eagle; lesser fish eagle; grey headed fish eagle; gray headed fish eagle; sanfords sea eagle; haliaeetus | A group name covering the bald eagle's relatives
z | White-tailed eagle | white tailed sea eagle; erne; haliaeetus albicilla; ern | Returned to Scotland after being wiped out there
z | African fish eagle | haliaeetus vocifer; icthyophaga vocifer; african sea eagle | Its yelping call is the soundtrack of African safaris
z | Wedge-tailed eagle | aquila audax; wedgie; eaglehawk | Australia's biggest raptor, often on roadkill
z | Martial eagle | polemaetus bellicosus | Africa's largest eagle, able to take small antelope
z | Bateleur | bateleur eagle; terathopius ecaudatus | A short-tailed African eagle named after tumblers and tightrope walkers
z | Red kite | milvus milvus | A British comeback story, and fork-tailed in flight
z | Black kite | milvus migrans; yellow billed kite; pariah kite; black eared kite | One of the most numerous raptors, though Americans rarely meet it
z | Swallow-tailed kite | elanoides forficatus; american swallow tailed kite | A graceful Florida summer visitor
z | Mississippi kite | ictinia mississippiensis | Swoops at people near its nests on Plains golf courses
z | Snail kite | everglade kite; everglades kite; everglade snail kite | Its thin hooked beak is made for apple snails
z | White-tailed kite | elanus leucurus | Hovers over western grassland like a pale kestrel
z | Secretary bird | secretarybird; sagittarius serpentarius | Long legs make people doubt it, but it stomps snakes for a living
z | Accipiter | accipiters | The genus name birders use for short-winged forest hawks
z | Buteo | buteos | The scientific name behind the broad-winged soaring hawks
z | Chicken hawk | chickenhawk; hen hawk | An old farm name shared by red-tailed, Cooper's and sharp-shinned hawks
o | Imperial eagle | eastern imperial eagle; spanish imperial eagle | Symbol of empires, now threatened in the wild
o | Hawk-eagle | ornate hawk eagle; black hawk eagle; black and white hawk eagle; changeable hawk eagle; crested hawk eagle; mountain hawk eagle; javan hawk eagle; blyths hawk eagle; wallaces hawk eagle; african hawk eagle; cassins hawk eagle; ayres's hawk eagle; philippine hawk eagle; flores hawk eagle; legges hawk eagle; sulawesi hawk eagle; spizaetus; nisaetus | A tropical group whose double name sounds invented
o | Snake eagle | serpent eagle; short toed snake eagle; short toed eagle; brown snake eagle; black chested snake eagle; crested serpent eagle; western banded snake eagle; southern banded snake eagle; beaudouins snake eagle; madagascar serpent eagle; congo serpent eagle; circaetus; philippine serpent eagle; sulawesi serpent eagle | Specialist reptile hunters of the Old World
o | Verreaux's eagle | black eagle of africa; aquila verreauxii | Lives almost entirely on rock hyraxes
o | Egyptian vulture | neophron percnopterus; pharaohs chicken | One of the few birds that uses tools, throwing stones at ostrich eggs
o | Cinereous vulture | monk vulture; eurasian black vulture; aegypius monachus | Largest Old World vulture, but overshadowed by griffons
o | Cape vulture | cape griffon | Restricted to southern Africa and often killed by power lines
o | Honey buzzard | european honey buzzard; pernis apivorus; crested honey buzzard; oriental honey buzzard; barred honey buzzard; pernis; long tailed honey buzzard | Raids wasp nests for grubs rather than honey
o | Marsh harrier | western marsh harrier; eurasian marsh harrier; eastern marsh harrier; african marsh harrier; swamp harrier; montagus harrier; pallid harrier; black harrier; pied harrier; spotted harrier; cinereous harrier; long winged harrier; circus; papuan harrier; swamp hawk; kahu | A reedbed hunter that birders name before the public does
o | Chimango caracara | chimango | A common South American scavenger few outsiders can name
o | Striated caracara | johnny rook | Falkland Islanders tell stories of it stealing hats
o | Hawaiian hawk | io | Hawaii's only native hawk, known locally as the io
o | Other kestrels | nankeen kestrel; australian kestrel; lesser kestrel; mauritius kestrel; seychelles kestrel; rock kestrel; fox kestrel; greater kestrel; grey kestrel; spotted kestrel; banded kestrel; madagascar kestrel; malagasy kestrel; reunion kestrel; dickinsons kestrel | The Mauritius kestrel recovered from just four known wild birds
o | Bay owl | oriental bay owl; congo bay owl; sri lanka bay owl; itombwe owl | A strange-faced Asian relative of the barn owl
o | Masked and sooty owls | Masked owl; australian masked owl; sooty owl; greater sooty owl; lesser sooty owl; ashy faced owl; golden masked owl; sulawesi masked owl; tyto; red owl; madagascar red owl; eastern barn owl; andaman masked owl | Barn owl cousins from Australia, Madagascar and nearby islands
o | Wood owl | african wood owl; brown wood owl; mottled wood owl; spotted wood owl; ural owl; mottled owl; black and white owl; black banded owl; rusty barred owl; rufous banded owl; rufous legged owl; chaco owl; desert owl; himalayan owl; maghreb owl; strix; fulvous owl; cinereous owl; omani owl; humes owl | The earless forest group that includes the tawny and barred owls
o | Falconet | black thighed falconet; falconets; collared falconet; pied falconet; philippine falconet; white fronted falconet; pygmy falcon; african pygmy falcon; spot winged falconet; microhierax | Tiny falcons, some sparrow-sized, that few people know exist
o | Forest falcon | forest falcons; collared forest falcon; barred forest falcon; lined forest falcon; plumbeous forest falcon; buckleys forest falcon; cryptic forest falcon; slaty backed forest falcon; micrastur | Secretive American falcons that hunt like goshawks
o | Shikra | accipiter badius; little banded goshawk | A small city hawk well known in India and Africa
o | Besra |  | An Asian forest hawk mostly known to birders
o | Laughing falcon |  | A snake eater with a black bandit mask and a cackling voice
o | Other small hovering kites | Black-shouldered kite; black winged kite; letter winged kite; elanus; pearl kite; scissor tailed kite | Pale grassland kites and their kin, spread over Africa, Asia, Australia and the Americas
o | Baza | cuckoo hawk; cuckoo falcon; black baza; pacific baza; jerdons baza; crested hawk; crested baza; african cuckoo hawk; madagascar cuckoo hawk; aviceda | Crested insect eaters that even birders pause over
o | African harrier-hawk | gymnogene; harrier hawk; madagascar harrier hawk | Double-jointed legs let it reach into nest holes
o | Other buzzards | long legged buzzard; jackal buzzard; augur buzzard; upland buzzard; eastern buzzard; himalayan buzzard; mountain buzzard; forest buzzard; madagascar buzzard; socotra buzzard; cape verde buzzard; red necked buzzard; lizard buzzard; grasshopper buzzard; white eyed buzzard; grey faced buzzard; rufous winged buzzard; black breasted buzzard; black chested buzzard eagle; black chested buzzard; steppe buzzard | Stands in here for the many regional buzzards of the Old World
o | Other goshawks and sparrowhawks | crested goshawk; brown goshawk; grey goshawk; gray goshawk; red goshawk; african goshawk; gabar goshawk; black goshawk; black sparrowhawk; ovambo sparrowhawk; ovampo sparrowhawk; japanese sparrowhawk; chinese sparrowhawk; levant sparrowhawk; collared sparrowhawk; little sparrowhawk; rufous breasted sparrowhawk; madagascar sparrowhawk; bicolored hawk; gundlachs hawk; meyers goshawk; dorias hawk; hensts goshawk; variable goshawk; pied goshawk; fiji goshawk; tiny hawk; white bellied goshawk; grey bellied hawk; long tailed hawk; chilean hawk | Australia's red goshawk is among its rarest birds of prey
o | Lappet-faced and other solitary vultures | nubian vulture; torgos tracheliotos; white headed vulture; hooded vulture; red headed vulture; indian black vulture; lappet faced vulture; lappet faced | Big-billed or shy scavengers that griffons outnumber at a carcass
o | Yellow-headed vulture | lesser yellow headed vulture; greater yellow headed vulture; savannah vulture | Hunts carrion by smell in the American tropics
o | Chanting goshawk | pale chanting goshawk; dark chanting goshawk; eastern chanting goshawk | A pale African hawk that walks after its prey
o | Powerful owl |  | Australia's largest owl, which eats possums
o | Laughing owl | whekau | Extinct in New Zealand since the early 1900s
o | Other eared owls | Stygian owl; striped owl; marsh owl; jamaican owl; abyssinian owl; madagascar owl; fearful owl; asio; madagascar long eared owl | Relatives of the long-eared owl from the tropics and islands
o | Flammulated owl |  | A moth-eating western owl that migrates south for winter
o | New Zealand falcon | karearea; bush falcon | A fierce falcon found nowhere outside New Zealand
o | Palm-nut vulture | vulturine fish eagle | A mostly vegetarian raptor that eats oil palm fruit
o | Haast's eagle | hokioi | The extinct giant of New Zealand that hunted moa
o | Grass owl | african grass owl; eastern grass owl; australasian grass owl | A long-legged barn owl relative that nests on the ground
o | Other tropical American owls | Spectacled owl; crested owl; band bellied owl; tawny browed owl; maned owl; pulsatrix; buff fronted owl; unspotted saw whet owl; bare legged owl; cuban bare legged owl | Forest owls of Latin America that most people meet only in zoos
o | Other falcons | Red-footed falcon; amur falcon; eleonoras falcon; sooty falcon; taita falcon; bat falcon; orange breasted falcon; red necked falcon; laggar falcon; laggar; brown falcon; black falcon; grey falcon; gray falcon; red headed falcon; barbary falcon; white rumped falcon | Long-distance migrants and regional falcons like this seldom reach beginners' lists
o | Other American hawks and kites | Black hawk; common black hawk; great black hawk; zone tailed hawk; gray hawk; grey hawk; white tailed hawk; short tailed hawk; roadside hawk; galapagos hawk; savanna hawk; white hawk; crane hawk; black collared hawk; hawaiian buteo; ridgways hawk; hook billed kite; double toothed kite; plumbeous kite; gray lined hawk; variable hawk; red backed hawk; mantled hawk; cuban black hawk; rufous tailed hawk; semiplumbeous hawk; harriss buzzard; cuban kite; grey headed kite; gray headed kite | Mostly tropical hawks that reach the US only along the southern border
o | Other eagles | Spotted eagle; greater spotted eagle; lesser spotted eagle; indian spotted eagle; tawny eagle; steppe eagle; booted eagle; bonellis eagle; little eagle; long crested eagle; crowned eagle; african crowned eagle; black eagle; wahlbergs eagle; gurneys eagle; crested eagle; solitary eagle; crowned solitary eagle; black and chestnut eagle; rufous bellied eagle; pygmy eagle; papuan eagle; new guinea harpy eagle; aquila; chaco eagle | Old World and tropical eagles blur together for all but keen birders
o | Other kites | Brahminy kite; whistling kite; square tailed kite; bat hawk; slender billed kite; haliastur; red backed sea eagle; rufous thighed kite; milvus; whistling eagle | The brahminy kite is sacred in Hindu tradition, but the rest are little known
o | Rufous owl |  | A red-brown rainforest owl of northern Australia and New Guinea
q | Bearded vulture | lammergeier; lammergeyer; gypaetus barbatus; ossifrage; bone breaker; lammergier | Most of its diet is bone. It drops big bones onto rocks to crack them, then swallows the pieces.
x | Crow | raven; magpie; jay; blue jay; rook | A corvid, not a raptor.
x | Shrike | butcher bird; loggerhead shrike; butcherbird; roadrunner | It kills other animals but is not a raptor.
x | Nighthawk | common nighthawk; nightjar; frogmouth; tawny frogmouth; potoo | Nightjars and frogmouths eat insects and are not raptors.
x | Pelican | heron; stork; marabou stork; kookaburra; seagull; gull; albatross; skua; kingfisher; marabou | It catches or scavenges animals but is not classed as a bird of prey.
x | Raptor | raptors; birds of prey | That is just another name for a bird of prey. Name a kind.
`),
];
