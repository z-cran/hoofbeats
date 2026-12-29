// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set32 = [
  prompt("pet-supplement", "A nutritional supplement or nutraceutical given to animals", "Any vitamin, mineral, herb, oil, amino acid or similar product added to the diet of pets, horses, livestock or exotic animals. Brand names count.", `
h | Glucosamine | glucosamine hydrochloride; glucosamine sulfate; joint supplement; joint supplements; glucosamine chondroitin; glucosamine and chondroitin; glucosamine HCl; joint chews; phycox; synovi G4; synovi; cosequin; dasuquin; joint maxx; flexadin plus | The joint chew ingredient in half the kitchen cabinets of dog owners.
h | Fish oil | omega-3; omega-3 fatty acids; DHA; EPA; omega 3s; salmon oil; welactin; EPA and DHA; essential fatty acids; menhaden oil; fatty acids; nordic naturals; omega fatty acids; docosahexaenoic acid; eicosapentaenoic acid; EFA; sardine oil; anchovy oil; pollock oil; squid oil; calamari oil | The oily pump bottle for skin, joints, heart and kidneys.
h | Probiotics | probiotic; fortiflora; proviable; lactobacillus; enterococcus faecium; visbiome; good bacteria; bifidobacterium; bacillus coagulans; saccharomyces boulardii; acidophilus; yogurt; direct-fed microbial; probios; direct-fed microbials; lactic acid bacteria; calming care; purina calming care; probiotic yogurt; prostora; probiocin | Friendly bacteria sprinkled on food whenever stools go soft.
h | Multivitamin | vitamins; vitamin; multivitamins; vitamin supplement; vitamin mineral supplement; pet-tabs; pet tabs; vitamin and mineral supplement; platinum performance; lixotinic; pet-tinic; pet tinic; clovite | The catch-all pill, though complete diets rarely need it.
p | CBD | cannabidiol; hemp; CBD oil; hemp oil; hemp extract; cannabis; CBD treats | Hemp extracts draw endless owner questions and very uneven quality.
m | Taurine | taurine supplement | Added to every cat food after shortages caused blindness and heart failure.
m | Chondroitin | chondroitin sulfate | Nearly always sold beside glucosamine, and often taken from animal cartilage.
m | MSM | methylsulfonylmethane; methyl sulfonyl methane; dimethyl sulfone | A sulfur compound scooped onto the feed of many stiff horses.
m | Lysine | l-lysine; viralys; enisyl-F; enisyl | Long given to cats with herpes, although studies now argue against it.
m | Salt block | salt; mineral block; mineral lick; trace mineral salt; salt lick; sodium chloride; himalayan salt; himalayan salt block; loose salt | The simplest supplement on any farm, licked as needed.
m | Vitamin E | alpha-tocopherol; tocopherol; d-alpha-tocopherol; natural vitamin E; elevate; nano-E | Hay loses it, so horses without pasture may run short.
m | Selenium | selenium yeast; sodium selenite; selenium vitamin E; vitamin E and selenium | Vital in tiny amounts and poisonous in slightly larger ones.
m | Calcium | calcium carbonate; calcium powder; calcium supplement; tums; bone meal; calcium with D3; oyster shell; cuttlebone; cuttlefish bone; eggshell; calcium citrate; limestone; calcium drench; crushed oyster shell; eggshell powder; calcium gluconate; rep-cal; bovikalc; calcium chloride; calcium lactate | Dusted on crickets for lizards and given in shells to hens.
m | Vitamin C | ascorbic acid; ascorbate; ester-c | Guinea pigs cannot make it, so theirs must come from food.
m | Vitamin B12 | cobalamin; B12; cyanocobalamin; methylcobalamin; hydroxocobalamin | Cats with gut disease often run low on it.
m | B vitamins | vitamin B complex; vitamin B; B complex; riboflavin; pyridoxine; vitamin B6; pantothenic acid; B-vitamin; vitamin B2 | A yellow liquid often added to help appetite.
m | Vitamin D | vitamin D3; cholecalciferol; D3 | Reptiles without the right light depend on it, but excess is toxic.
m | Vitamin A | retinol; retinyl palmitate | Pet turtles fed only lettuce or meat develop puffy eyes without it.
m | SAMe | s-adenosylmethionine; denosyl; denamarin; s-adenosyl-l-methionine; SAM-e; SAM e; ademetionine; novifit; zentonil | A liver helper that must be given on an empty stomach.
m | Milk thistle | silymarin; silybin; marin; silibinin; silybum marianum | A thistle extract used for sore livers and mushroom poisoning.
m | Pumpkin | canned pumpkin; pumpkin puree; pumpkin powder | The kitchen fiber fix for both hard and loose stools.
m | Psyllium | metamucil; psyllium husk; sandclear; sand clear | It gels in water and is fed to horses on sandy ground.
m | Iron | red cell; ferrous sulfate; iron supplement; geritol | Needed by piglets, but overused in racehorses that already have plenty.
m | Biotin | vitamin B7; hoof supplement; farrier's formula; vitamin H | Months of it can improve weak hoof horn in some horses.
m | Electrolytes | electrolyte; electrolyte powder; potassium chloride; electrolyte paste; oral electrolytes; pedialyte; electrolyte supplement | Endurance horses sweat away more salt than hay can replace.
m | Turmeric | curcumin; golden paste; curcuma; curcuma longa | A spice paste for sore joints that is poorly absorbed.
m | Green-lipped mussel | perna canaliculus; green lipped mussel powder; perna mussel; mussel; antinol; glycoflex; perna | New Zealand shellfish with joint-friendly fats.
m | Coconut oil |  | Trendy for coats, while its refined fats are studied in epilepsy and aging.
m | Zinc | zinc methionine; zinc sulfate; zinc gluconate; zinc oxide | Some huskies cannot absorb enough and need it for life.
m | Magnesium | magnesium oxide; mag-ox; magnesium citrate; quiessence; magnesium supplement | Given to calm horses and to protect cows from grass tetany.
m | Copper | copper sulfate; copper bolus; copper oxide; copasure; copper oxide wire particles; copper supplement | Goats need it, but the same dose may kill a sheep.
m | Prebiotics | prebiotic; inulin; FOS; mannan oligosaccharide; fructooligosaccharides; MOS | Food for good gut germs rather than the germs themselves.
z | L-carnitine | carnitine; levocarnitine; acetyl-l-carnitine | Used in some dogs with heart muscle disease.
z | Coenzyme Q10 | CoQ10; ubiquinol; ubiquinone; co-q10 | A cell energy helper popular for old hearts.
z | Hyaluronic acid | HA; hyaluronan; lubrisyn; sodium hyaluronate; conquer gel | A slippery joint gel that horse owners squirt on feed.
z | Collagen | undenatured type II collagen; UC-II; flexadin; collagen peptides; type II collagen; gelatin; hydrolyzed collagen; undenatured collagen; type 2 collagen | A small amount may teach the immune system to spare cartilage.
z | Avocado soybean unsaponifiables | ASU; avocado/soybean unsaponifiables; avocado soy unsaponifiables; cosequin ASU; dasuquin advanced; avocado soybean | The ingredient behind the more costly joint chews.
z | Boswellia | frankincense; boswellia serrata; indian frankincense | A tree resin added to many stiff-dog chews.
z | Devil's claw | harpagophytum; harpagophytum procumbens; harpagoside | A root for sore horses that show rules forbid.
z | Yucca | yucca schidigera; yucca extract | Fed for aches and to tame the smell of barn ammonia.
z | L-theanine | theanine; anxitane; composure; suntheanine; solliquin | A calming amino acid from green tea.
z | Alpha-casozepine | zylkene; milk protein hydrolysate; casein hydrolysate; hydrolyzed milk protein; casozepine | A milk peptide sold in capsules for nervous dogs and cats.
z | Melatonin | melatonin implant | Used for noise fears and for some seasonal hair loss.
z | Tryptophan | l-tryptophan | The brain makes serotonin from it, so it appears in calming pastes.
z | Calming herbs | lavender; passionflower; skullcap; calming supplement; calming chews; calming treats; lemon balm | A mix of plants promoted for fireworks, travel and vet visits.
z | Brewer's yeast | nutritional yeast; saccharomyces cerevisiae; yeast culture; yeast; diamond v; live yeast | Tasty B vitamins, once believed to keep fleas away.
z | Garlic | garlic powder; allium sativum | Fed against flies, though enough of it damages red blood cells.
z | Kelp | seaweed; norwegian kelp; ascophyllum nodosum; plaqueoff | An iodine-rich seaweed that can upset the thyroid in excess.
z | Flaxseed | linseed; flax; flaxseed oil; flax oil; ground flax; linseed oil | A plant source of omega fats popular in horse feed.
z | Vegetable oil | corn oil; canola oil; wheat germ oil; soybean oil; sunflower oil; olive oil; safflower oil | Extra fat adds weight to a horse without more grain.
z | Evening primrose oil | GLA; gamma-linolenic acid; borage oil | A less famous oil for itchy, flaky skin.
z | Cranberry | cranberry extract; crananidin | Aimed at bladder infections, with mixed proof in dogs.
z | Digestive enzymes | pancreatic enzymes; pancreatin; viokase; bromelain; pancrelipase; pancreazyme; prozyme; papain; enzyme supplement; enzymes; pancrezyme; pancreatic enzyme | Dogs without a working pancreas cannot live well without them.
z | Phosphate binder | epakitin; aluminum hydroxide; chitosan; lanthanum carbonate; renalzin; naraquin | Sprinkled on food to hold back phosphorus in failing kidneys.
z | Azodyl | kidney probiotic; renal probiotic | Capsules of gut bacteria meant to soak up kidney waste.
z | Potassium | potassium gluconate; tumil-K; potassium citrate; renakare; renal K; potassium supplement | Cats with weak kidneys may lose it and droop at the neck.
z | Quercetin | bioflavonoids; bioflavonoid; dermaquin | A plant pigment promoted as a natural allergy fighter.
z | Resveratrol |  | The red-wine compound, sold for stiff older horses in spite of thin evidence.
z | Antioxidants | antioxidant; antioxidant supplement; ocu-glo; lutein; astaxanthin; bilberry; zeaxanthin; blueberries; blueberry | Blends of these are aimed at aging eyes and brains.
z | Medicinal mushrooms | turkey tail; reishi; polysaccharide peptide; mushroom; mushrooms; I'm-yunity; coriolus versicolor; lion's mane; shiitake; maitake; cordyceps; chaga; mushroom supplement; trametes versicolor | Turkey tail was studied in dogs with bleeding spleen tumors.
z | Yunnan Baiyao | yunnan paiyao; yunnan bai yao; notoginseng | A Chinese herbal powder many vets keep for bleeding tumors.
z | Bone broth | broth; meat broth | A tasty topper that adds more smell than nutrition.
z | Apple cider vinegar | vinegar; ACV | A folk favorite poured in troughs with little science behind it.
z | Alfalfa | alfalfa pellets; alfalfa meal | A calcium-rich legume that may help to buffer horse stomachs.
z | High-calorie supplement | corn syrup; karo syrup; glucose; dextrose; nutri-cal; nutrical; high-calorie gel; calf-manna; calf manna; protein tub; lick tub; weight gain supplement; protein block | Gels, syrups and tubs that pack in energy for thin or picky animals.
z | Sodium bicarbonate | baking soda; bicarbonate; bicarb; rumen buffer; buffer; sodium sesquicarbonate; antacid | Dairy cows eat it in quantity to keep the rumen from souring.
z | Clay | bentonite clay; bentonite; kaolin; montmorillonite; smectite; mycotoxin binder; zeolite; toxin binder; kaolin pectin; biosponge | Clays bind some feed toxins and help to firm stools.
z | Herbs | herb; herbal supplement; chinese herbs; herbal medicine; botanicals; herbal remedy; rosemary; parsley; nettle; fenugreek; oregano oil; oregano; thyme; burdock; bacopa; gotu kola; catnip; cinnamon; st john's wort; peppermint; corydalis; capsaicin; cayenne; arnica; elderberry; astragalus; goldenseal; rose hips; sage; fennel | Natural does not mean safe, and labels do not always match contents.
z | Phosphatidylserine | senilife; aktivait; brain supplement; cognitive supplement; phosphatidyl serine | A brain-cell fat in products for confused old dogs.
o | Nicotinamide riboside | NAD booster; NMN; nicotinamide mononucleotide; NAD+; senolytic; leap years | A new wave of longevity powders for aging dogs.
o | Glandular extracts | glandular supplement; freeze-dried liver; desiccated liver; organ meat; placenta; liver; thyroid glandular | Dried animal tissues sold on the idea that like helps like.
o | Dimethylglycine | DMG; vetri-DMG; pangamic acid; vitamin B15 | A small molecule promoted for stamina and immunity.
o | Palmitoylethanolamide | PEA; redonyl | A fatty compound used for itchy skin and sore nerves.
o | Vitamin K | vitamin K1; phytonadione; menadione; phylloquinone; vitamin K3; vitamin K2 | Leafy forage supplies plenty, though rat poison victims need it as a drug.
o | Bovine lactoferrin | lactoferrin | A milk protein tried in cats with sore mouths.
o | Fulvic acid | humic acid; humate; humates; fulvic minerals; shilajit | Dark soil extracts sold as a natural mineral source.
o | Rumen bolus | mineral bolus; trace mineral bolus; fresh cow bolus | A heavy capsule sits in the first stomach and releases minerals for months.
o | Milk replacer | esbilac; KMR; foal-lac; kitten milk replacer; puppy milk replacer; powdered milk | Baby formula also works as a rich topper for thin patients.
z | Creatine | creatine monohydrate | A gym-bag powder now sold for muscle in horses and sporting dogs.
z | Amino acids | amino acid supplement; branched-chain amino acids; BCAA; threonine; leucine; glycine; proline; citrulline; tyrosine; l-tyrosine; histidine; GABA; beta-alanine; ornithine | Horses on poor hay may build better muscle with a few added.
z | Protein supplement | whey protein; whey; protein powder; topline supplement; muscle builder; pea protein; soybean meal; dried whey | Sold for toplines, although total diet matters more than the tub.
z | Chromium | chromium picolinate; chromium propionate | Marketed for sugar control in cresty, easy-keeping horses.
o | Manganese | manganese sulfate | A trace mineral that growing cartilage needs, so many joint chews include it.
z | Slippery elm | ulmus rubra; slippery elm bark | Soothing slime from tree bark for sore stomachs.
z | Aloe vera | aloe; aloe vera juice | A plant juice given to horses with touchy stomachs.
z | Red raspberry leaf | raspberry leaf; raspberry leaves; mare supplement; moody mare supplement | A herb fed to mares that turn cranky in season.
z | Chasteberry | vitex; chaste tree berry; vitex agnus-castus; monk's pepper | Tried in older horses with Cushing's disease and shaggy coats.
z | Echinacea |  | The purple coneflower, sold to fight off colds.
z | Colostrum | bovine colostrum; colostrum replacer; colostrum powder; colostrum supplement; immunoglobulin | First milk in a bag can save a calf or lamb that missed its own.
o | Cetyl myristoleate | CMO; cetylated fatty acids | An obscure joint fat first found in mice that resisted arthritis.
o | Willow bark | white willow bark; white willow; meadowsweet | Herbal pain relief related to aspirin, so it is risky for cats.
o | Microlactin | duralactin; hyperimmune milk protein | A dried milk protein from specially immunized cows, sold for sore joints.
o | Conjugated linoleic acid | CLA | A fat from grazing animals that was tried for trimming overweight pets.
z | Egg | eggs; raw egg; egg powder | An old trick for a shiny coat, though raw whites tie up biotin.
z | Phosphorus | dicalcium phosphate; monosodium phosphate | Balanced against calcium when a ration is built for a growing foal.
o | Rhubarb extract | rubenal; rheum officinale | A plant tablet marketed for cats and dogs with failing kidneys.
z | Krill oil | krill | Tiny Antarctic crustaceans give an omega-3 oil with a natural red color.
z | Cod liver oil | halibut liver oil | Unlike plain fish oil, it also brings vitamins A and D, which can add up.
z | Algal oil | algae oil; algae omega-3; algae DHA | A fish-free source of DHA, since fish get theirs from algae in the first place.
m | Mineral supplement | minerals; trace minerals; trace mineral; loose minerals; trace mineral supplement; mineral mix | Forage often falls short of copper, zinc or selenium, depending on the soil.
z | Thiamine | vitamin B1; B1; thiamin | Cats and fish-eating animals run short when raw fish enzymes destroy it.
z | Folic acid | folate; vitamin B9; folacin | Given with B12 when tests show that a diseased small intestine absorbs poorly.
z | Niacin | vitamin B3; niacinamide; nicotinamide; nicotinic acid | Cats cannot make enough of it from tryptophan and need it in food.
z | Beta-carotene | beta carotene; carotene | Cattle and horses turn it into vitamin A, but cats cannot.
m | Fiber | fiber supplement; fibre; dietary fiber; wheat bran; bran | Soluble and insoluble kinds do different jobs in the gut.
z | MCT oil | medium-chain triglycerides; MCT; medium chain triglyceride oil; medium chain triglycerides | Studied as an extra source of brain fuel for dogs with epilepsy.
z | Beet pulp | sugar beet pulp; shredded beet pulp | Fermentable fiber left after sugar is taken out, often soaked for horses.
z | Synbiotic | synbiotics | One product that holds both live bacteria and the fiber they feed on.
z | 5-HTP | 5-hydroxytryptophan; griffonia | One step closer to serotonin than tryptophan, and risky for dogs in overdose.
z | Valerian | valerian root; valeriana officinalis | A root used for calming that can excite cats much as catnip does.
z | Chamomile | german chamomile; chamomile tea | A mild daisy-like herb found in many calming chews.
z | Ashwagandha | withania somnifera | An Ayurvedic root now turning up in stress chews for dogs.
z | Ginseng | panax ginseng; american ginseng | A root sold as a pick-me-up for tired older animals.
z | Spirulina | chlorella; algae; blue-green algae supplement | A pond-green powder fed to horses, fish and fancy poultry.
z | Iodine | iodized salt; potassium iodide; EDDI; ethylenediamine dihydroiodide | The thyroid needs it, and newborn livestock get goiters without enough.
z | Chia seeds | chia; chia seed; salvia hispanica | They swell into a gel when wet and carry plant omega-3 fat.
z | Camelina oil | camelina | A stable plant oil that some horse owners choose over flax.
z | Hemp seed oil | hemp seeds; hemp seed; hemp hearts | Pressed from the seed, so it holds healthy fat and almost no CBD.
z | Rice bran | rice bran oil; gamma oryzanol; stabilized rice bran | A fatty, calorie-dense topper for horses that need more weight.
o | Omega-6 fatty acids | omega-6; linoleic acid; omega 6 | Skin needs them, but most pet foods already contain plenty.
z | D-mannose | mannose | A simple sugar meant to keep E. coli from sticking to the bladder.
o | Rutin | rutoside | A plant bioflavonoid tried in cats and dogs with chylothorax.
o | Green tea extract | EGCG; green tea | Rich in catechins, although concentrated extracts have harmed dog livers.
o | Grape seed extract | pycnogenol; pine bark extract; polyphenols; proanthocyanidins; OPC | Plant polyphenols sold as antioxidants, quite separate from toxic grapes and raisins.
z | Alpha-lipoic acid | lipoic acid; ALA; thioctic acid | An antioxidant for dogs that is far more toxic to cats.
z | Fresh greens | kale; carrots; greens; cat grass; wheatgrass; barley grass; vegetables; carrot | Leafy extras add vitamins to the diets of guinea pigs, reptiles and birds.
z | Molasses | molasses tub; blackstrap molasses; molasses block | Sticky and sweet, it hides bitter medicine and carries minerals in cattle tubs.
z | Honey | manuka honey | A sugary home remedy that is better proven on wounds than in the bowl.
z | Propylene glycol | glycol drench | An energy drench for dairy cows with ketosis, but unsafe for cats.
z | Diatomaceous earth | DE; food grade diatomaceous earth | Fossil algae powder fed as a natural wormer without good proof.
z | Activated charcoal | charcoal; medicinal charcoal | Better known for poisonings, though some chews use it against gas.
z | Ginkgo | ginkgo biloba; gingko | A tree leaf extract found in some products for aging dog brains.
z | Choline | choline chloride; rumen-protected choline; cholodin | Protected forms help fresh dairy cows clear fat from the liver.
o | Lecithin | phosphatidylcholine; soy lecithin; sunflower lecithin | A fat blend that supplies choline and mixes oil into feed.
o | Inositol | myo-inositol | A sugar-like nutrient studied in tail-chasing and other compulsive dogs.
z | Eggshell membrane | natural eggshell membrane; movoflex; NEM | The thin skin inside a shell, dried and sold for stiff joints.
o | Velvet antler | deer antler velvet; antler velvet; elk velvet antler | Soft growing antler is dried and powdered for older dogs.
o | Cartilage | shark cartilage; bovine cartilage; chicken cartilage | A crude source of chondroitin and collagen.
z | Betaine | trimethylglycine; TMG | A methyl donor from sugar beets, fed to pigs, poultry and hot horses.
o | Spray-dried plasma | plasma protein; bovine serum globulin; entero health; serum-derived bovine immunoglobulin | Antibody-rich protein that helps newly weaned pigs keep eating.
z | Chelated minerals | organic minerals; chelated mineral; proteinate; mineral proteinate | Minerals bound to amino acids in the hope of better absorption.
z | Rumen-protected fat | bypass fat; megalac; rumen protected fat; calcium salts of fatty acids | A fat that slips past the rumen to give milking cows more energy.
z | Fresh cow drench | cow drench; drench | Water, energy and minerals pumped in soon after calving.
z | Goat milk | goat's milk; raw goat milk; goats milk | A fashionable raw topper that still contains lactose.
z | Kefir | fermented milk; kefir milk | Fermented milk with many live bacteria and yeasts.
o | HMB | beta-hydroxy beta-methylbutyrate; hydroxymethylbutyrate | A leucine product used to protect muscle in sick or hard-working animals.
z | Arginine | l-arginine | Cats need it at every meal to clear ammonia, and complete foods supply it.
z | Methionine | DL-methionine; l-methionine; rumen-protected methionine | The first amino acid to run short in many poultry rations.
z | Glutamine | l-glutamine | A gut-cell fuel added to some recovery diets.
z | Cobalt | cobalt bolus; cobalt sulfate; cobalt pellet | Rumen microbes use it to build vitamin B12.
o | Silicon | silica; orthosilicic acid; silicon supplement; sodium zeolite A | Studied in young racehorses in the hope of stronger bone.
o | Boron | boron supplement | A minor mineral in some bone and joint mixes.
o | Molybdenum | sodium molybdate | It ties up copper, which can protect sheep and harm cattle.
o | Marshmallow root | althaea officinalis | A slimy root sold for coughs and sore stomachs, with no candy in it.
o | Licorice | licorice root; deglycyrrhizinated licorice; DGL | Sold for stomach ulcers, though the whole root can raise blood pressure.
z | Ginger | ginger root; zingiber officinale | A kitchen root tried for car sickness and nausea.
o | Sea buckthorn | sea buckthorn berries; sea buckthorn berry | An orange berry pulp tested in horses with stomach ulcers.
z | Beta-glucan | beta glucans; beta-glucans; beta-1,3-glucan | A yeast or mushroom fiber promoted for training the immune system.
o | Bee products | bee pollen; propolis; royal jelly | Hive goods sold for allergies and immunity without much proof.
z | Immune supplement | immune booster; transfer factor; nucleotides; immune support | A broad label whose promises run well ahead of the evidence.
o | Aminavast | aminoavast; kidney support supplement; renal support supplement | A mix of peptides and amino acids sold for cats with weak kidneys.
o | Flower essence | bach flower; rescue remedy; bach flower remedies; bach flower remedy | Highly diluted drops sold for calm, with no good evidence behind them.
o | Zesty Paws | zesty paws bites | A brand of soft chews found in most big pet stores.
o | Nutramax | nutramax laboratories | The company behind Cosequin, Dasuquin and Denamarin.
o | The Missing Link | missing link; missing link ultimate | A flax-based powder with vitamins and fiber, sold for decades.
z | Hawthorn | hawthorn berry; crataegus | A traditional heart herb sometimes offered to dogs with murmurs.
z | Dandelion | dandelion root; dandelion leaf | A lawn weed used in folk medicine as a mild water pill.
z | Sulfur | elemental sulfur; flowers of sulfur | Rumen bugs need some for amino acids, but too much damages cattle brains.
z | Propionate | sodium propionate; calcium propionate; calcium propionate drench | Fed to fresh cows, since the liver turns it into glucose.
q | Apoaequorin | neutricks; jellyfish protein; jellyfish; prevagen | This protein first came from a glowing jellyfish. It was sold for confused old dogs, though critics found the evidence weak.
x | Carprofen | rimadyl; meloxicam; NSAID; metacam; galliprant; gabapentin; benadryl; diphenhydramine; trazodone; prednisone; aspirin | That is a drug, not a food supplement.
x | Xylitol | birch sugar; chocolate; grapes; raisins; onion powder | This is dangerous to dogs and never a supplement for them.
x | Adequan | polysulfated glycosaminoglycan; PSGAG; pentosan polysulfate | Although it is for joints, it is an approved injectable drug.
x | Dewormer | ivermectin; heartgard; bravecto; flea medicine | Parasite medicine is a drug, not a nutrient.
x | Monensin | rumensin; ionophore; lasalocid; bovatec | This is a feed drug for livestock, not a nutrient, and it can kill horses.
`),
  prompt("cat-tumor", "A tumor or cancer of cats", "Any cancer or benign growth that occurs in cats, by type, cell or site. Broad groups count.", `
h | Lymphoma | lymphosarcoma; LSA; malignant lymphoma; lymph node cancer; lymphoid cancer; multicentric lymphoma; mediastinal lymphoma; nasal lymphoma; renal lymphoma; large cell lymphoma; high-grade lymphoma; B-cell lymphoma; T-cell lymphoma; hodgkin's-like lymphoma; spinal lymphoma; laryngeal lymphoma; hodgkin's; hodgkin's lymphoma; hodgkin lymphoma; hodgkin-like lymphoma; feline lymphoma; peripheral nodal lymphoma | The most common cancer of cats, and it can grow almost anywhere.
h | Breast cancer | mammary cancer; mammary carcinoma; mammary adenocarcinoma; mammary tumor; mammary gland tumor; mammary gland carcinoma; mammary gland adenocarcinoma; mammary mass; mammary adenoma; mammary | Usually malignant in cats, which is a strong reason to spay early.
h | Skin cancer | skin tumor; cutaneous tumor; skin mass; skin lump; skin; cutaneous cancer | A broad guess that owners offer when they feel a lump.
h | Squamous cell carcinoma | SCC; oral squamous cell carcinoma; oral SCC; cutaneous squamous cell carcinoma; squamous cell; nasal planum squamous cell carcinoma; sublingual squamous cell carcinoma; ear tip cancer | Sun-burned white ears and sore mouths are its two favorite places.
p | Injection-site sarcoma | vaccine-associated sarcoma; feline injection site sarcoma; FISS; vaccine sarcoma; vaccine-induced sarcoma; vaccine site sarcoma; VAS; ISS; injection site fibrosarcoma; vaccine-associated fibrosarcoma; vaccine tumor | The reason cat vaccines are now given low on a leg or in the tail.
m | Fibrosarcoma | feline fibrosarcoma | It sends roots along tissue planes, so narrow surgery fails.
m | Mast cell tumor | MCT; mastocytoma; mastocytosis; cutaneous mast cell tumor; visceral mast cell tumor; splenic mast cell tumor; systemic mastocytosis; intestinal mast cell tumor; mast cell | On the skin it is often mild, but in the spleen it is serious.
m | Small cell lymphoma | low-grade alimentary lymphoma; low-grade intestinal lymphoma; small cell intestinal lymphoma; LGAL; enteropathy-associated T-cell lymphoma; low-grade lymphoma; small cell | It imitates inflammatory bowel disease, and many cats live for years with it.
m | Melanoma | iris melanoma; diffuse iris melanoma; ocular melanoma; malignant melanoma; feline diffuse iris melanoma; melanocytoma; uveal melanoma; eye melanoma; cutaneous melanoma; oral melanoma | A slowly darkening iris is the version cat vets watch most closely.
m | Osteosarcoma | bone cancer; OSA; bone tumor; osteogenic sarcoma; parosteal osteosarcoma; extraskeletal osteosarcoma; juxtacortical osteosarcoma | Slower to spread in cats than in big dogs, so amputation may cure it.
m | Thyroid tumor | thyroid adenoma; thyroid carcinoma; thyroid cancer; thyroid adenocarcinoma; functional thyroid adenoma; adenomatous hyperplasia; thyroid nodule | Behind the hyperthyroidism of thin old cats lies a benign growth.
m | Basal cell tumor | basal cell carcinoma; trichoblastoma; basal cell; BCC; benign basal cell tumor | A firm, often dark skin lump that is usually harmless.
m | Lipoma | fatty tumor; fatty lump; infiltrative lipoma; benign fatty tumor; angiolipoma | Soft fat lumps are much rarer in cats than in dogs.
m | Meningioma | intracranial meningioma | The most common brain tumor of cats and often a neat one to remove.
m | Hemangiosarcoma | HSA; angiosarcoma; splenic hemangiosarcoma; visceral hemangiosarcoma; cutaneous hemangiosarcoma; blood vessel cancer | Far less common than in dogs, and more often found in skin.
m | Lung cancer | pulmonary carcinoma; pulmonary adenocarcinoma; lung tumor; bronchogenic carcinoma; bronchoalveolar carcinoma; lung carcinoma; primary lung tumor; pulmonary tumor; bronchial adenocarcinoma; lung | Many cats show weight loss or lameness before a cough.
m | Leukemia | lymphoblastic leukemia; myeloid leukemia; acute lymphoblastic leukemia; chronic lymphocytic leukemia; CLL; ALL; AML; acute myeloid leukemia; erythroleukemia; lymphocytic leukemia; blood cancer; bone marrow cancer | Cancer in blood and marrow, once driven largely by feline leukemia virus.
m | Nasal tumor | nasal carcinoma; nasal adenocarcinoma; nose cancer; nasal cancer; sinonasal carcinoma; nasal cavity tumor; sinonasal tumor; nasal | One-sided snot and a changing face are the clues.
m | Soft tissue sarcoma | sarcoma; STS; spindle cell sarcoma; spindle cell tumor; undifferentiated sarcoma; anaplastic sarcoma; malignant fibrous histiocytoma; undifferentiated pleomorphic sarcoma; MFH | A family of connective tissue cancers that grow back if trimmed too close.
m | Carcinoma | adenocarcinoma; undifferentiated carcinoma; epithelial tumor | The general name for cancers of lining and gland cells.
m | Benign tumor | adenoma; benign growth; benign mass | Harmless lumps exist in cats, though less often than owners hope.
z | Nasopharyngeal polyp | inflammatory polyp; ear polyp; aural polyp; middle ear polyp; nasal polyp; aural inflammatory polyp; polyp; feline inflammatory polyp | A stalked benign growth of young cats, more inflamed tissue than true tumor.
z | Ceruminous gland tumor | ceruminous gland adenocarcinoma; ceruminous gland adenoma; ceruminous adenocarcinoma; ceruminous cystomatosis; ceruminous gland carcinoma; ceruminoma | Dark nodules deep in the ear can be mistaken for wax.
z | Multiple myeloma | myeloma; myeloma-related disorder; plasma cell myeloma; MRD | Antibody-making cells run wild and thicken the blood.
z | Bowen's disease | bowenoid in situ carcinoma; squamous cell carcinoma in situ; BISC; carcinoma in situ; multicentric squamous cell carcinoma in situ; bowenoid carcinoma | Crusty dark patches linked to a cat papillomavirus.
z | Feline sarcoid | equine-type sarcoid; sarcoid; fibropapilloma; feline fibropapilloma | Young cats that live near cattle get it from a papillomavirus.
z | Apocrine tumor | sweat gland tumor; apocrine adenocarcinoma; apocrine cystadenoma; apocrine hidrocystoma; hidrocystoma; apocrine gland adenoma; apocrine adenoma; apocrine cyst; sweat gland adenocarcinoma; apocrine gland adenocarcinoma; sweat gland carcinoma; sweat gland adenoma | Bluish cysts around Persian eyelids are one gentle form.
z | Sebaceous adenoma | sebaceous gland tumor; sebaceous carcinoma; sebaceous epithelioma; meibomian gland tumor; sebaceous gland adenoma; sebaceous hyperplasia; sebaceous adenocarcinoma; sebaceous gland carcinoma | Oily little warty bumps, seen more in Persians.
z | Hair follicle tumor | trichoepithelioma; pilomatricoma; dilated pore of winer; trichofolliculoma; tricholemmoma; malignant trichoepithelioma; pilar tumor; pilomatrixoma | One kind looks like an enormous blackhead.
z | Hemangioma | vascular tumor; cutaneous hemangioma; blood vessel tumor; hepatic hemangioma; splenic hemangioma | The harmless twin of a dangerous blood vessel cancer.
z | Pancreatic cancer | pancreatic adenocarcinoma; pancreatic carcinoma; exocrine pancreatic carcinoma; pancreatic tumor; exocrine pancreatic adenocarcinoma; pancreatic adenoma; pancreatic; exocrine pancreatic cancer | It can cause thin, shiny skin and symmetrical belly hair loss.
z | Liver cancer | hepatocellular carcinoma; hepatic tumor; liver tumor; hepatocellular adenoma; hepatoma; HCC; hepatobiliary tumor; liver | Much of the cancer found in a cat's liver has spread there from somewhere else.
z | Biliary cystadenoma | bile duct adenoma; biliary adenoma; cystadenoma; hepatobiliary cystadenoma; bile duct cystadenoma; biliary cyst | A bubbly benign liver mass typical of older cats.
z | Intestinal adenocarcinoma | small intestinal adenocarcinoma; intestinal cancer; intestinal carcinoma; intestinal tumor; bowel cancer | Siamese cats are prone to this ring-shaped bowel blocker.
z | Kidney cancer | renal carcinoma; renal cell carcinoma; renal adenocarcinoma; renal tumor; kidney tumor; nephroblastoma; renal adenoma; transitional cell carcinoma of the kidney; kidney | Lymphoma is the usual kidney cancer, so primary ones surprise people.
z | Bladder cancer | transitional cell carcinoma; TCC; urothelial carcinoma; UC; bladder tumor; urinary bladder cancer; urethral carcinoma | Bloody urine in an old cat may not be simple cystitis.
z | Pituitary tumor | pituitary adenoma; pituitary macroadenoma; somatotroph adenoma; pituitary carcinoma; pituitary macrotumor; growth hormone-secreting tumor; pituitary somatotroph adenoma; corticotroph adenoma | A growth hormone type makes diabetes hard to control and faces broad.
z | Adrenal tumor | adrenocortical tumor; adrenal adenoma; adrenal carcinoma; aldosteronoma; adrenocortical carcinoma; aldosterone-secreting tumor; adrenocortical adenoma; aldosterone-producing tumor; adrenal gland tumor | Excess aldosterone can blind a cat through high blood pressure.
z | Thymoma | thymic carcinoma; thymic tumor | It can trigger scaly skin or muscle weakness far from the chest.
z | Chondrosarcoma | cartilage tumor; cartilage cancer; chondroma | A cartilage cancer of skull, limb or shoulder blade.
z | Osteochondroma | osteochondromatosis; multiple cartilaginous exostoses; feline osteochondromatosis | Multiple cartilage-capped bone bumps have been tied to feline leukemia virus.
z | Histiocytic sarcoma | malignant histiocytosis; histiocytosis; disseminated histiocytic sarcoma; histiocytic disease | A rare immune-cell cancer that may start in skin, joint or spleen.
z | Post-traumatic ocular sarcoma | feline post-traumatic ocular sarcoma; ocular sarcoma; trauma-associated sarcoma; feline ocular post-traumatic sarcoma; FPTOS; intraocular sarcoma | An old eye injury can turn cancerous years later.
z | Odontogenic tumor | feline inductive odontogenic tumor; ameloblastoma; epulis; peripheral odontogenic fibroma; inductive fibroameloblastoma; dental tumor; odontoma; acanthomatous ameloblastoma; amyloid-producing odontogenic tumor; feline inductive odontogenic fibroma; giant cell epulis; gum tumor | One kind grows only in the jaws of young cats.
z | Salivary gland tumor | salivary gland adenocarcinoma; salivary adenocarcinoma; salivary carcinoma; salivary gland carcinoma; salivary gland cancer | A firm lump under the jaw may be more than a swollen node.
z | Ovarian tumor | granulosa cell tumor; ovarian cancer; dysgerminoma; teratoma; ovarian carcinoma; granulosa-theca cell tumor; sex cord-stromal tumor | Rare now, because most pet cats are spayed.
z | Uterine cancer | uterine adenocarcinoma; uterine tumor; endometrial adenocarcinoma; endometrial carcinoma; uterine leiomyoma; endometrial cancer; uterine carcinoma | An uncommon cancer that can also grow in a stump left after spaying.
z | Fibroma | fibromatosis; dermatofibroma; fibrous tumor; collagenous nevus | A harmless knot of fibrous tissue.
z | Metastatic cancer | metastasis; metastatic tumor; carcinomatosis; secondary tumor; metastatic carcinoma; metastases | The lump may be only a colony of a cancer hiding elsewhere.
z | Peripheral nerve sheath tumor | nerve sheath tumor; schwannoma; neurofibrosarcoma; neurofibroma; PNST; malignant peripheral nerve sheath tumor; MPNST; nerve tumor | Often found on the head and slow to spread.
o | Insulinoma | islet cell tumor; insulin-secreting tumor; pancreatic islet cell tumor | A ferret favorite that has been reported in only a small number of cats.
o | Parathyroid adenoma | parathyroid tumor; parathyroid carcinoma; parathyroid gland tumor | A rare reason for high blood calcium in an old cat.
o | Chemodectoma | aortic body tumor; heart base tumor; paraganglioma; carotid body tumor; nonchromaffin paraganglioma; aortic body adenoma; aortic body carcinoma | A slow tumor by the great vessels, far better known in bulldogs and boxers.
o | Glioma | astrocytoma; oligodendroglioma; glioblastoma; gliomatosis cerebri | Meningioma leaves little room for this deeper brain cancer.
o | Leiomyosarcoma | smooth muscle tumor; intestinal leiomyosarcoma | Cancer of the smooth muscle that moves food along.
o | Rhabdomyosarcoma | muscle tumor; muscle cancer | A rare cancer of striated muscle that can appear in young animals.
o | Myxosarcoma | feline myxosarcoma; myxoid sarcoma; myxofibrosarcoma | A slimy sarcoma whose jelly makes its edges hard to find.
o | Liposarcoma | fat cancer; malignant fatty tumor | The rare malignant form of a fat lump.
o | Lymphangiosarcoma | feline ventral abdominal angiosarcoma; ventral abdominal lymphangiosarcoma; lymphatic tumor; kaposi-like sarcoma; feline ventral abdominal lymphangiosarcoma | A bruise-like patch on the lower belly that weeps and spreads.
o | Giant cell tumor | giant cell sarcoma; giant cell tumor of soft parts; giant cell tumor of bone | Named for monster cells with dozens of nuclei.
o | Mesothelioma | pleural mesothelioma; peritoneal mesothelioma | A lining cancer that fills the chest or belly with fluid.
o | Merkel cell carcinoma | merkel cell tumor; cutaneous neuroendocrine carcinoma | Studied lately for a link with a cat papillomavirus.
o | Anal sac adenocarcinoma | anal sac carcinoma; anal gland tumor; anal gland cancer; anal sac tumor; apocrine gland anal sac adenocarcinoma; anal sac gland carcinoma; AGASACA; anal gland carcinoma | It looks like a stubborn abscess and is far rarer than in dogs.
o | Cutaneous lymphoma | epitheliotropic lymphoma; mycosis fungoides; skin lymphoma; tarsal lymphoma; cutaneous epitheliotropic lymphoma; lymphocytosis of the skin; cutaneous lymphocytosis; subcutaneous lymphoma; cutaneous T-cell lymphoma; sezary syndrome | Itchy, scaly plaques can turn out to be lymph cells in the skin.
o | Large granular lymphocyte lymphoma | LGL lymphoma; LGL; large granular lymphoma; granular round cell tumor; granulated round cell tumor; large granular lymphocytic lymphoma | A fast gut cancer of cells packed with purple grains.
o | Myelolipoma | splenic myelolipoma; hepatic myelolipoma | A benign mix of fat and marrow found in liver or spleen.
o | Testicular tumor | sertoli cell tumor; interstitial cell tumor; seminoma; leydig cell tumor; testicular cancer; sertoli-leydig cell tumor | Hardly ever seen, since tomcats are neutered young.
o | Laryngeal tumor | laryngeal carcinoma; laryngeal cancer; throat cancer; throat tumor; laryngeal squamous cell carcinoma; pharyngeal tumor | A cat that loses its meow deserves a look at the voice box.
o | Feline gastrointestinal eosinophilic sclerosing fibroplasia | GESF; FGESF; eosinophilic sclerosing fibroplasia | A hard gut mass of scar and eosinophils that imitates cancer.
o | Eccrine carcinoma | paw pad tumor; footpad tumor; eccrine adenocarcinoma | Sweat glands of cats sit in the paw pads, and so does this tumor.
z | Round cell tumor | round cell; discrete cell tumor | A microscope group for lymphoma, mast cell tumor and their loose-celled kin.
o | Prostate cancer | prostatic carcinoma; prostatic adenocarcinoma; prostate tumor | Reported in only a few male cats, usually after trouble passing urine.
o | Toe tumor | toe cancer; digital tumor; nail bed tumor; digital squamous cell carcinoma | A swollen toe with a crooked nail deserves an X-ray and a biopsy.
m | Oral tumor | mouth cancer; oral cancer; mouth tumor; tongue cancer; tongue tumor; jaw tumor; jaw cancer; oral mass; mandibular tumor | Bad breath, drool and a loose tooth may hide one of these.
m | Intestinal lymphoma | alimentary lymphoma; GI lymphoma; gastrointestinal lymphoma; gastric lymphoma; enteric lymphoma | The gut is now the usual place for lymphoma to grow in cats.
m | Brain tumor | brain cancer; intracranial tumor; brain; intracranial neoplasia | New seizures or odd behavior in an old cat raise the question.
z | Splenic tumor | spleen tumor; splenic cancer; splenic mass; spleen | In cats, mast cells or lymphoma are more likely here than a bleeding sarcoma.
z | Myeloproliferative disorder | myeloproliferative disease; polycythemia vera; myeloproliferative neoplasm; essential thrombocythemia; CML; chronic myeloid leukemia | One line of marrow cells multiplies and crowds the blood.
o | Myelodysplastic syndrome | MDS; myelodysplasia; preleukemia; erythremic myelosis | A messy marrow that makes poor cells and may turn into leukemia.
z | Ear tumor | ear canal tumor; ear cancer; ear canal cancer; pinna tumor; aural tumor | An ear infection on one side that never clears deserves a closer look.
z | Plasmacytoma | plasma cell tumor; extramedullary plasmacytoma; EMP; cutaneous plasmacytoma | A single lump of plasma cells outside the marrow.
z | Papilloma | wart; viral papilloma; oral papilloma; cutaneous papilloma; papillomatosis; warts | True warts are uncommon in cats compared with puppies.
o | Viral plaque | feline viral plaque; pigmented viral plaque | A flat scaly patch from papillomavirus that may progress to in situ cancer.
o | Skin cyst | follicular cyst; epidermal inclusion cyst; cyst; dermoid cyst; infundibular cyst; sebaceous cyst | A keratin-filled benign lump that feels like a pea under the skin.
z | Bile duct carcinoma | cholangiocarcinoma; cholangiocellular carcinoma; biliary carcinoma; bile duct cancer; biliary adenocarcinoma | Cats grow more of these than cancers of the liver cells themselves.
o | Gallbladder tumor | gallbladder carcinoma; gallbladder cancer | An unusual find that can turn a cat yellow.
z | Stomach cancer | gastric adenocarcinoma; gastric carcinoma; gastric cancer; gastric tumor; stomach tumor | Lymphoma is the usual stomach tumor of cats, and carcinoma is rare.
z | Colon cancer | colonic adenocarcinoma; colorectal cancer; colon carcinoma; rectal tumor; colon tumor; large intestinal tumor; colorectal carcinoma | Straining and fresh blood in an old cat are the usual clues.
z | Pheochromocytoma | phaeochromocytoma; adrenal medullary tumor | An adrenaline-making tumor of the adrenal core, rarely found in cats.
z | Mediastinal mass | cranial mediastinal mass; mediastinal tumor; chest tumor; thoracic tumor | In a young cat that is short of breath, lymphoma heads the list.
o | Osteoma | benign bone tumor | A slow, smooth bump of dense bone, usually on the skull or jaw.
o | Feline progressive histiocytosis | progressive histiocytosis; FPH; feline histiocytic disease; cutaneous histiocytosis | Hairless bumps on the head and legs that slowly spread over years.
o | Histiocytoma | cutaneous histiocytoma | The button tumor of puppies is only rarely described in cats.
o | Pulmonary Langerhans cell histiocytosis | langerhans cell histiocytosis; PLCH; feline pulmonary langerhans cell histiocytosis | Immune cells crowd the lungs of old cats until breathing fails.
z | Eye tumor | eye cancer; ocular tumor; intraocular tumor; intraocular cancer | A change in eye color or pupil shape can be the first hint.
o | Eyelid tumor | eyelid cancer; eyelid mass | Squamous cell carcinoma is the usual one, mostly in pale older cats.
o | Iridociliary adenoma | ciliary body adenoma; ciliary body tumor; iridociliary tumor; iridociliary epithelial tumor; ciliary body adenocarcinoma | A growth of the cells that make eye fluid, unlikely to spread.
z | Mammary hyperplasia | mammary fibroadenomatous hyperplasia; fibroadenomatous hyperplasia; fibroepithelial hyperplasia; feline mammary hypertrophy; mammary hypertrophy; mammary fibroadenoma | Young queens can swell alarmingly under progesterone, yet it is benign.
o | Vaginal tumor | vaginal cancer; vulvar tumor; vaginal leiomyoma | Seldom seen, since most cats are spayed.
o | Perivascular wall tumor | hemangiopericytoma | Common on dog legs but only occasionally reported in cats.
o | Gastrinoma | zollinger-ellison syndrome; gastrin-secreting tumor | A pancreas tumor that drives stomach acid and causes ulcers.
o | Neuroendocrine tumor | neuroendocrine carcinoma; carcinoid; intestinal carcinoid; hepatic neuroendocrine carcinoma; pancreatic neuroendocrine tumor; glucagonoma; APUDoma; NET | Hormone-type cells in the gut, liver or pancreas can turn cancerous.
z | Heart tumor | cardiac tumor; heart cancer; cardiac lymphoma; cardiac cancer | Lymphoma is one of the likelier cancers to reach a cat's heart.
o | Myxoma | benign myxoid tumor | The soft, jelly-like benign cousin of myxosarcoma.
o | Ependymoma | ventricular tumor | It arises from the lining of the fluid spaces in the brain.
o | Choroid plexus tumor | choroid plexus papilloma; choroid plexus carcinoma | A tumor of the tissue that makes spinal fluid.
z | Spinal cord tumor | spinal tumor; spine tumor; vertebral tumor; spinal cancer | Lymphoma tops this list in younger cats with weak hind legs.
o | Medulloblastoma | primitive neuroectodermal tumor; PNET | A cerebellar tumor of young animals that upsets balance.
o | Olfactory neuroblastoma | esthesioneuroblastoma; neuroblastoma | It begins in the smell nerves high in the nose.
o | Leiomyoma | benign smooth muscle tumor | A smooth, round, benign lump in the wall of gut or uterus.
o | Gastrointestinal stromal tumor | GIST | It springs from the pacemaker cells of the gut.
o | Rhabdomyoma | auricular rhabdomyoma; aural rhabdomyoma | A benign muscle tumor reported on the ears of white cats.
o | Lymphangioma | benign lymphatic tumor | A spongy benign tangle of lymph vessels.
o | Tracheal tumor | tracheal carcinoma; tracheal adenocarcinoma; windpipe tumor; tracheal cancer | Noisy breathing in an old cat that does not have asthma may be this.
o | Tonsillar carcinoma | tonsillar squamous cell carcinoma; tonsillar SCC; tonsil cancer; tonsil tumor; tonsillar tumor | Far less usual in cats than cancer beneath the tongue.
o | Esophageal cancer | esophageal carcinoma; esophageal tumor; esophageal squamous cell carcinoma | A rare reason for an older cat to bring food straight back up.
o | Feline restrictive orbital myofibroblastic sarcoma | FROMS; orbital pseudotumor; restrictive orbital myofibroblastic sarcoma | It locks the eye in place and was once thought to be only inflammation.
o | Orbital tumor | retrobulbar tumor; retrobulbar mass; orbital cancer | A bulging eye that will not push back is the classic sign.
o | Synovial sarcoma | synovial cell sarcoma; joint cancer; joint tumor; synovial tumor | Cancer of the joint lining is even rarer in cats than in dogs.
o | Hibernoma | brown fat tumor | A tumor of brown fat reported in the belly of a Siamese cat.
o | Cutaneous horn | paw pad horn; keratin horn; cornu cutaneum | A hard spike of keratin, often on a paw pad and usually harmless.
o | Actinic keratosis | solar keratosis; actinic dermatitis | Sun-damaged crusts on white ears that can turn into squamous cell carcinoma.
q | Lung-digit syndrome | feline lung-digit syndrome; digital metastasis; lung digit syndrome; metastatic digital carcinoma; pulmonary carcinoma metastasis to toes; digit metastasis; lung cancer spread to the toes | A lung cancer that announces itself in the feet. Cats may limp on swollen toes before anyone suspects a chest tumor.
x | Transmissible venereal tumor | TVT; CTVT; sticker sarcoma | It passes between dogs and other canids, not to cats.
x | Rodent ulcer | eosinophilic granuloma; indolent ulcer; eosinophilic plaque; eosinophilic granuloma complex; eosinophilic ulcer | It is an inflammatory sore, usually allergic, and not a tumor.
x | Abscess | hairball; feline acne; cat bite abscess | A pocket of pus can feel like a lump but is an infection.
x | FeLV | feline leukemia virus; FIV; feline papillomavirus | A virus can cause cancer, but it is not itself a tumor.
x | Hyperthyroidism | acromegaly; conn's syndrome; conn's; hyperaldosteronism; hypersomatotropism; cushing's disease | That is a hormone disease a tumor can cause, not the tumor itself.
`),
  prompt("horse-swollen-leg-cause", "A cause of a swollen leg in horses", "Anything that makes one or more legs of a horse swell, from the hoof up, including joints, tendons, skin and whole-body illness.", `
h | Injury | trauma; kick; bruise; contusion; kick injury; blunt trauma; blow; kicked by another horse; bump; knock; bruising; soft tissue injury; bone bruise; bruised bone | Horses kick, bump and cut their thin-skinned legs all the time.
h | Tendon injury | tendonitis; bowed tendon; tendinitis; strained tendon; bow; torn tendon; superficial digital flexor tendinitis; tendon strain; SDFT injury; deep digital flexor tendinitis; tendon rupture; low bow; high bow; ruptured tendon; tendon tear; DDFT injury; tendon; tendinopathy; tendon laceration; extensor tendon laceration; flexor tendon laceration; cut tendon | The curved bulge behind the cannon bone explains the name bowed tendon.
h | Cellulitis | bacterial cellulitis; staph infection; staphylococcal cellulitis; staphylococcus; skin infection; phlegmon; soft tissue infection; bacterial infection; infection; leg infection; streptococcus; septic cellulitis; MRSA; bacterial skin infection | A hot leg twice its normal size can appear overnight.
h | Fracture | broken leg; broken bone; cannon bone fracture; stress fracture; condylar fracture; pastern fracture; splint bone fracture; sesamoid fracture; P1 fracture; coffin bone fracture; long pastern fracture; carpal chip fracture; chip fracture; slab fracture; tibial fracture; radius fracture; bone fracture | Sudden swelling with no weight on the leg means X-rays right away.
p | Stocking up | filled legs; standing in a stall; stall rest; stocked up; inactivity; lack of exercise; standing around; confinement; lack of movement; being stalled; dependent edema; stable confinement; immobility; standing too long; disuse | Cool, painless puffiness that a short walk will usually clear.
m | Lymphangitis | big leg disease; monday morning disease; fat leg; sporadic lymphangitis; ulcerative lymphangitis; monday morning leg; weed; big leg; elephant leg; infected lymph vessels | One hind leg balloons and may never slim down fully again.
m | Suspensory ligament injury | suspensory desmitis; proximal suspensory desmitis; suspensory branch desmitis; suspensory injury | Swelling near the fetlock branches or high under the knee is the clue.
m | Septic arthritis | joint infection; infected joint; joint ill; septic joint; navel ill; bacterial arthritis; synovial sepsis; foal joint ill; polyarthritis in foals; synovial infection | A foal with a fat hot joint is an emergency.
m | Arthritis | osteoarthritis; degenerative joint disease; DJD; OA; joint disease; traumatic arthritis; bone spur; osteophyte | Worn joints fill with fluid and grow bony lumps.
m | Hoof abscess | foot abscess; sole abscess; pus in the foot; subsolar abscess; gravel; abscess; hoof infection | Trouble in the foot can send swelling up as far as the hock.
m | Snake bite | rattlesnake bite; snakebite; envenomation; copperhead bite; snake envenomation; viper bite; pit viper; rattlesnake; pit viper bite | Venom swells a leg quickly, though the nose is bitten more often.
m | Insect or spider bite | bug bite; bee sting; spider bite; insect bite; wasp sting; fly bites; tick bite; fire ants; stable flies; sting; bee stings; black flies; insect bites; insect sting; mosquito bites; brown recluse | Several stings on one leg can make it puff for a day.
m | Pastern dermatitis | scratches; mud fever; greasy heel; grease heel; cracked heels; equine pastern dermatitis; dew poisoning; rain rot; dermatophilosis; dermatitis; mud rash; grease; dermatophilus; skin disease; heel mange; pastern folliculitis | Sore, crusty heels let germs in and fluid build up.
m | Splints | popped splint; splint; splint bone injury; popped splints; splint bone inflammation; interosseous desmitis; exostosis | A hard lump pops up on the inner side of the cannon of a young horse in work.
m | Windpuffs | windgalls; wind puffs; tendon sheath effusion; tenosynovitis; wind galls; digital sheath effusion; tendon sheath swelling; digital sheath tenosynovitis; galls; tendon sheath inflammation | Soft pockets above the fetlock are mostly a sign of mileage.
m | Bog spavin | tarsocrural effusion; hock effusion; hock swelling; swollen hock | The hock bulges softly at the front, often from bone chips or strain.
m | Low blood protein | hypoproteinemia; hypoalbuminemia; low albumin; protein loss; protein-losing enteropathy; low protein; malnutrition; starvation; oncotic pressure; PLE | With little albumin in the blood, fluid sinks to the legs and belly.
m | Heart failure | congestive heart failure; heart disease; right-sided heart failure; CHF; cardiac disease; heart valve disease; valvular disease; pericarditis; cardiac failure; endocarditis | A failing pump lets fluid settle in legs, chest and belly.
m | Vasculitis | blood vessel inflammation; photoactivated vasculitis; pastern leukocytoclastic vasculitis; inflamed blood vessels; immune-mediated vasculitis; leukocytoclastic vasculitis | Leaky vessels swell the legs, and white pasterns are at special risk.
m | Bandage problems | tight bandage; bandage bow; bandage too tight; poor bandaging; bandaging; tight wraps; bad wrap; leg wraps; bandage sores; tourniquet; pressure sores; cast; cast sores; bandage bow injury; bandage | An uneven wrap can hurt the very tendon it was meant to protect.
m | Pregnancy | late pregnancy; pregnant mare; heavy in foal; gestation | A heavy foal slows fluid return, so late mares often puff up behind.
m | Overwork | overexercise; hard work; concussion; excessive exercise; hard ground; fatigue; overuse; strenuous exercise; poor conditioning; exertion; exercise | Legs that did too much on hard ground may fill by evening.
z | Purpura hemorrhagica | purpura; purpura haemorrhagica | An immune storm after strangles that swells all four legs sharply.
z | Equine viral arteritis | EVA; viral arteritis; equine arteritis virus; arteritis; arterivirus | This virus attacks vessel walls and can also be passed on by stallions.
z | Anaplasmosis | equine granulocytic ehrlichiosis; ehrlichiosis; anaplasma phagocytophilum; EGE; equine granulocytic anaplasmosis; anaplasma; tick-borne disease; tick disease; EGA | Fever, wobbling and thick legs during tick season point to it.
z | Equine infectious anemia | EIA; swamp fever; coggins positive; equine infectious anaemia; coggins | The disease behind the Coggins test can bring swelling under belly and legs.
o | Piroplasmosis | equine piroplasmosis; babesiosis; theileria equi; babesia caballi; babesia; theileria | A tick-borne blood parasite kept out of the US by import testing.
z | Viral infection | respiratory virus; virus; fever | Several viruses leave horses stocked up as the fever settles.
z | Black walnut | black walnut shavings; juglans nigra; walnut shavings; black walnut bedding; juglone; black walnut toxicosis; black walnut toxicity; black walnut poisoning | Fresh shavings in the stall can swell legs and start laminitis in hours.
z | Laminitis | founder; coffin bone rotation; foundered | The foot hurts most, but lower legs may fill at the same time.
z | Curb | plantar ligament desmitis; plantar ligament sprain; long plantar ligament desmitis; curby hocks | A bump on the back of the hock, seen best from the side.
z | Capped hock | calcaneal bursitis; capped hocks | Stall kickers and hard floors make a soft cap over the point of the hock.
z | Thoroughpin | tarsal sheath effusion; tarsal sheath tenosynovitis; tarsal sheath swelling | Press this swelling above the hock and it bulges on the other side.
z | Bucked shins | sore shins; dorsal metacarpal disease; shin splints; shin soreness; dorsal metacarpal periostitis; periostitis | Two-year-old racehorses get a tender curve on the front of the cannon.
z | Osteochondrosis | OCD; osteochondritis dissecans; osteochondrosis dissecans; stifle OCD | A loose flap of cartilage makes a young horse's joint fill.
z | Physitis | epiphysitis; growth plate inflammation; developmental orthopedic disease; inflamed growth plate; DOD; big ankles | Fast-growing foals show hourglass-shaped fetlocks and knobby knees.
z | Kidney disease | kidney failure; renal failure; glomerulonephritis; protein-losing nephropathy; chronic kidney disease; nephrotic syndrome; PLN | Protein lost in urine is one of the rarer reasons for puffy legs.
z | Liver disease | liver failure; hepatic failure; ragwort; pyrrolizidine alkaloids; cirrhosis; hepatitis; hepatic disease | A sick liver makes less albumin, so fluid drifts downward.
z | Colitis | diarrhea; enterocolitis; colitis X; coronavirus; clostridial colitis | Protein pours out through the inflamed gut, and legs fill days later.
z | Parasites | cyathostominosis; small strongyles; worms; encysted small strongyles; strongyles; larval cyathostominosis; heavy worm burden; cyathostomes; strongylus vulgaris; large strongyles; intestinal parasites | Thousands of larvae leaving the gut wall let protein leak away.
z | Lawsonia | lawsonia intracellularis; equine proliferative enteropathy; proliferative enteropathy; EPE; lawsoniosis | Weanlings with pot bellies, puffy legs and very low protein fit this.
z | Pigeon fever | corynebacterium pseudotuberculosis; dryland distemper; corynebacterium; dryland strangles; external abscess; pigeon breast | The chest abscess is famous, but the germ can also infect leg lymph vessels.
z | Bone infection | osteomyelitis; septic osteitis; infected bone; septic physitis; pedal osteitis; osteitis | Infected bone hurts, swells and may drain for months.
z | Chronic progressive lymphedema | CPL | Feathered draft legs grow thick folds that never go away.
z | Tumor | cancer; melanoma; lymphoma; squamous cell carcinoma; neoplasia; osteosarcoma; lymphosarcoma; hemangiosarcoma; mass; fibroma | Growths on the leg are less common than infection but do occur.
z | Blood clot | thrombophlebitis; vein thrombosis; thrombosis; aortoiliac thrombosis; jugular thrombophlebitis; phlebitis; deep vein thrombosis; venous obstruction; venous thrombosis; thrombus; saddle thrombus; dvt | A blocked vein or lymph route leaves fluid with nowhere to go.
z | Clostridial myositis | gas gangrene; clostridium; malignant edema; clostridium perfringens; myositis; clostridial infection; clostridial myonecrosis; myonecrosis; clostridium septicum; muscle infection | Air-filled swelling after an injection is a race against time.
z | Injection reaction | joint injection; joint flare; vaccine reaction; injection site reaction; IV regional perfusion; injection; injection site abscess; drug reaction; vaccination; vaccine; vaccine site swelling | Shots, blisters and strong rubs can all make a leg flare up.
z | Joint dislocation | dislocation; luxation; subluxation; joint luxation; fetlock luxation; patellar luxation; pastern luxation; luxated joint; joint instability; dislocated fetlock | A joint out of line swells quickly and looks crooked.
z | Surgery | postoperative swelling; post-surgical swelling; surgical swelling | Some swelling below a fresh incision is expected for a few days.
z | Rich feed | feed allergy; alfalfa; too much grain; grain overload; high-protein feed; overfeeding; alsike clover; high-sugar feed; diet; excess protein; feed change; moldy hay; high sodium; rich grass; spring grass; clover; feeding too much | Rich feed with little work is an old stable explanation for filled legs.
z | Burn | burns; thermal burn; fire | Barn fires and scalds damage small vessels, so the skin swells and weeps.
o | Lyme disease | borrelia burgdorferi; lyme arthritis; borrelia; borreliosis | Often blamed in the Northeast, but hard to prove in a stiff horse.
o | Glanders | farcy; burkholderia mallei; cutaneous glanders | Knotted lymph cords on a leg once condemned whole cavalry stables.
o | Pythiosis | pythium insidiosum; swamp cancer; florida horse leeches; phycomycosis; kunkers; pythium | A water mold from warm swamps eats into the lower leg.
o | Hypertrophic osteopathy | marie's disease; marie bamberger disease; hypertrophic pulmonary osteopathy; HO; hypertrophic pulmonary osteoarthropathy; marie-bamberger disease | A mass in the chest makes new bone form on all four legs.
o | Immune-mediated joint swelling | immune-mediated disease; immune-mediated polysynovitis; polysynovitis; polyarthritis; systemic lupus erythematosus; immune-mediated polyarthritis; autoimmune disease; reactive arthritis; lupus; immune-mediated joint disease | Several joints puff up at once, though no germs are found in the fluid.
o | Severe body-wide illness | pleuropneumonia; sepsis; endotoxemia; septicemia; pneumonia; shipping fever; pleuritis; peritonitis; SIRS; internal abscess; chronic infection; systemic illness; systemic infection; toxemia; anemia; internal illness | Sick horses that stand still and lose protein fill up in the legs.
o | Quittor | collateral cartilage infection; necrosis of the collateral cartilage | Infection by the coronary band swells the pastern and may drain for weeks.
o | Foreign body | thorn; splinter; blackthorn; wood splinter; cactus spine; foreign object; thorns | A buried thorn or splinter can cause much more swelling than its size suggests.
o | Calcinosis circumscripta | tumoral calcinosis | A hard, chalk-filled ball usually found on the outside of the stifle.
o | Toxic plant or chemical | poisonous plant; toxin; poisoning; oak; plant poisoning | Toxins can harm the feet, heart or gut and leave the legs thick.
o | Nerve injury | radial nerve paralysis; nerve damage; radial nerve injury | A leg that cannot move normally loses the pumping that clears its fluid.
h | Edema | fluid retention; pitting edema; fluid buildup; inflammation | The word for the puffiness itself, proved by the dent a thumb leaves.
z | Tying up | rhabdomyolysis; exertional rhabdomyolysis; muscle disease; PSSM; polysaccharide storage myopathy; atypical myopathy | Damaged thigh and rump muscles can turn hard and swollen after work.
o | Ruptured extensor tendon | ruptured common digital extensor; common digital extensor rupture; extensor tendon rupture; extensor tendon injury; extensor tenosynovitis | Foals with this tendon torn have a soft puff over the front of the knee.
o | Slipped tendon at the hock | flexor tendon luxation; SDFT luxation; luxated superficial digital flexor tendon; slipped tendon; slipped hock; displaced superficial digital flexor tendon; SDFT displacement | The flexor tendon slides off the point of the hock, which can look capped.
o | Gastrocnemius rupture | gastrocnemius tear; ruptured gastrocnemius | The hock drops and the thigh swells, most often in a foal after a hard birth.
o | Supporting limb overload | support limb; compensating for another leg; contralateral limb overload; supporting limb laminitis; favoring the other leg | A good leg that bears all the weight will swell from the extra load.
m | Wound | cut; laceration; puncture wound; kick wound; penetrating wound; overreach; overreach injury; interference; wire cut; barbed wire; wire injury; rope burn; rope injury; infected wound; string cut; bite wound; abrasion | Skin here has little padding, so even a small hole can reach a joint.
z | Hematoma | seroma; blood blister; hemorrhage | A kicked vessel leaks into a soft, sudden lump.
m | Ligament sprain | ligament injury; ligament sprain; sprain; strain; torn ligament; ligament strain; sprained ligament; ligament tear; sprained fetlock; desmitis | A misstep overstretches the tough bands around a joint.
z | Check ligament injury | check ligament desmitis; inferior check ligament desmitis; accessory ligament desmitis; check ligament strain | Look for firm swelling high on the back of the cannon.
z | Collateral ligament injury | collateral ligament desmitis; collateral desmitis | The side straps of a joint tear when the foot twists.
z | Annular ligament constriction | annular ligament desmitis; annular ligament syndrome; annular ligament injury; annular ligament | A notch appears behind the fetlock where a tight band pinches the sheath.
z | Degenerative suspensory ligament desmitis | DSLD; suspensory breakdown; degenerative suspensory; ESPA; equine systemic proteoglycan accumulation; dropped fetlocks | Peruvian Pasos are well known for fetlocks that thicken and slowly sink.
z | Breakdown injury | suspensory apparatus failure; suspensory apparatus breakdown; traumatic disruption of the suspensory apparatus | The whole fetlock support fails at racing speed.
z | Septic tenosynovitis | infected tendon sheath; tendon sheath infection; septic tendon sheath; septic bursitis; septic bursa | A puncture near the pastern can infect the sheath and cripple the horse.
m | Swollen joint | joint effusion; joint swelling; synovitis; capsulitis; joint inflammation; swollen fetlock; traumatic synovitis | Extra joint fluid gives a soft, bouncy bulge.
m | Ringbone | high ringbone; low ringbone; pastern arthritis | New bone circles the pastern and leaves a hard ridge.
z | Osselets | green osselets; fetlock arthritis | Thick, hard fetlocks are an old complaint of young racehorses.
z | Carpitis | popped knee; big knee; carpal arthritis; knee arthritis | A racehorse with a puffy knee may have this or a bone chip.
z | Blood in the joint | hemarthrosis; joint hemorrhage; bleeding into a joint | The joint fills fast and hurts a great deal.
z | Sesamoiditis | sesamoid inflammation | The small bones behind the fetlock become sore and the area thickens.
o | Villonodular synovitis | proliferative synovitis; pigmented villonodular synovitis; chronic proliferative synovitis | A firm lump at the front of a racehorse's fetlock from repeated pounding.
m | Allergic reaction | hives; urticaria; allergy; anaphylaxis; insect hypersensitivity; hypersensitivity | Hives on the body may come with legs that puff the same day.
z | Leg mites | chorioptic mange; chorioptes; feather mites; mites; mange; chorioptes bovis | Feathered draft horses stamp, itch and thicken below the knee.
z | Photosensitization | photosensitivity; sunburn; photodermatitis | White legs burn and swell when plant pigments or liver trouble sensitize the skin.
m | Bone spavin | hock arthritis; distal tarsitis; spavin; distal hock arthritis | Arthritis in the lower hock joints leaves a bony lump on the inside.
z | Monensin poisoning | monensin toxicosis; ionophore toxicosis; ionophore; monensin; rumensin | Cattle feed can ruin a horse's heart, and legs may fill as it fails.
z | Muscle strain | torn muscle; muscle tear; pulled muscle; muscle injury | A torn thigh or forearm muscle can leak fluid down the leg.
z | Long trailer ride | trailering; transport; shipping; hauling; travel | Hours of standing still on a truck leave the legs filled.
z | Strangles | streptococcus equi; streptococcus equi equi; strep equi; strangles vaccination | The leg trouble mostly comes weeks later, when the immune system reacts.
o | African horse sickness | AHS; african horse sickness virus | A midge-borne virus that makes vessels leak, best known for swelling the head.
z | Equine herpesvirus | EHV-1; EHV; herpesvirus; herpes virus; equine herpesvirus 1; equine herpes; herpes; rhinopneumonitis; EHV-4; rhino | Hind legs may fill during the fever, before any wobbling begins.
z | Equine influenza | equine flu; flu; influenza | A coughing, feverish horse that stands around may also stock up.
o | Getah virus | getah | A mosquito-borne virus in Asia that brings fever, rash and swollen hind legs.
z | Capped elbow | shoe boil; olecranon bursitis; elbow hygroma | The heel of the shoe rubs the elbow when the horse lies down.
z | Carpal hygroma | hygroma; swollen knee; knee hygroma | Repeated knocks to the knee raise a large, soft pouch.
z | Bursitis | bicipital bursitis; false bursa; bursa; trochanteric bursitis; inflamed bursa | A cushion over bone fills with fluid after rubbing or a blow.
z | Bone cyst | subchondral bone cyst; osseous cyst-like lesion; subchondral cystic lesion | A hollow under the joint surface, often in the stifle.
z | Bone chip | joint chip; chip in the joint; osteochondral fragment; joint mice | A loose fragment keeps a joint puffy until it is removed.
z | Salmonella | salmonellosis; salmonella infection | Severe diarrhea strips protein from the blood, and legs fill.
z | Potomac horse fever | neorickettsia; neorickettsia risticii; PHF; equine monocytic ehrlichiosis; neorickettsia findlayensis | Mayflies carry it, and diarrhea may arrive with laminitis.
z | NSAID toxicity | bute toxicity; phenylbutazone toxicosis; right dorsal colitis; phenylbutazone; bute; NSAIDs | Too much bute ulcerates the colon, and protein leaks away.
z | Inflammatory bowel disease | IBD; granulomatous enteritis; infiltrative bowel disease | A thickened gut wall absorbs little and lets albumin escape.
z | Summer sores | habronemiasis; cutaneous habronemiasis; habronema | Fly-borne stomach worm larvae keep a leg wound raw and gritty.
o | Onchocerciasis | onchocerca; onchocerca reticulata; neck threadworm; onchocerca infection | Thread-like worms have been found in thickened suspensory ligaments.
z | Bone sequestrum | sequestrum; dead bone fragment | A dead sliver of bone keeps a cut swollen and draining.
z | Lymphedema | lymphatic disease; poor lymphatic drainage; lymphatic obstruction; blocked lymphatics; poor circulation; lymphostasis | When lymph cannot drain, protein-rich fluid stays and hardens the leg.
z | Proud flesh | exuberant granulation tissue; granulation tissue; excess granulation tissue | Lower leg wounds may heal with a pink, bulging mass.
z | Sarcoid | equine sarcoid; fibroblastic sarcoid | The most common skin tumor of horses can grow large on a leg.
z | Compartment syndrome | compartmental syndrome; post-anesthetic myopathy | Pressure in a tight muscle case cuts off its own blood supply.
z | Blistering | blister; pin firing; firing; caustic blister; blistering agent; liniment reaction; topical irritant; chemical burn; contact dermatitis; leg paint | Harsh leg paints and hot irons were once used on purpose to inflame.
z | Stifle injury | meniscal tear; cruciate ligament injury; swollen stifle; meniscal injury; gonitis; upward fixation of the patella; upward patellar fixation; locking stifle; patellar ligament injury | Fluid pouches out at the front of the largest joint in the leg.
m | Castration | gelding surgery; post-castration edema; castration swelling; recent castration; scirrhous cord | Swelling from gelding should stay near the sheath but may run down the legs.
o | Frostbite | cold injury; freezing | Frozen skin swells as it thaws and may later slough.
o | Epizootic lymphangitis | histoplasma farciminosum; histoplasma capsulatum var farciminosum; histoplasma | A fungus still common in working horses of Ethiopia causes beaded leg cords.
o | Sporotrichosis | sporothrix schenckii; sporothrix; rose gardener's disease | A fungus from thorns and soil climbs the leg in a line of nodules.
z | Fungal infection | mycetoma; zygomycosis; basidiobolus; conidiobolus; basidiobolomycosis; fungus | Warm wet regions give soil fungi a way into leg wounds.
z | Rhodococcus | rhodococcus equi; R equi; rattles | Foals with this pneumonia may have several puffy joints that are not infected.
z | Pemphigus foliaceus | pemphigus | Crusts often start on the face and legs, and the lower limbs may swell.
o | Sidebone | ossified collateral cartilage; sidebones | Cartilage above the hoof turns to bone, mostly in heavy horses.
z | Coronary band inflammation | coronitis; coronary band injury | The soft rim above the hoof puffs up when it is hurt or infected.
o | Vesicular stomatitis | VSV; VS; vesicular stomatitis virus | Blisters can form at the coronary band as well as in the mouth.
z | Hoof crack | quarter crack; sand crack | A deep crack that reaches the coronary band can let infection in.
o | Canker | hoof canker; equine canker | Frog tissue overgrows into foul, cauliflower-like flesh.
z | Hot nail | quicked nail; nail bind; close nail; shoeing; poor shoeing; bad trim; farrier error; quicking; nail prick | A horseshoe nail placed too close lames the horse within days.
z | Street nail | nail in the hoof; nail in the foot; stepped on a nail; hoof puncture | A nail through the frog can reach the navicular bursa.
o | Synovial cyst | ganglion; synovial hernia; ganglion cyst; tendon sheath cyst | A pocket of joint lining pushes out under the skin.
z | Selenium poisoning | selenium toxicosis; selenosis; alkali disease; selenium | Hair and hooves loosen at the coronary band, which becomes sore and puffy.
q | Hoary alyssum | berteroa incana; hoary alyssum toxicosis; alyssum | A white-flowered weed in hay that can swell the legs and raise a fever within about a day. Only about half of the horses that eat it show signs.
x | Navicular disease | navicular; navicular syndrome; podotrochlosis; caudal heel pain | It makes the heels sore and shortens the stride, without a swollen leg.
x | Stringhalt | EPM; equine protozoal myeloencephalitis; wobbler syndrome; wobblers; shivers | It changes the way a horse moves, not the size of its leg.
x | Chestnut | night eyes; ergot; ergots | Chestnuts and ergots are normal horny growths.
x | Roaring | laryngeal hemiplegia; heaves | That is a breathing problem, not a leg problem.
`),
  prompt("difficult-birth-cause", "A cause of a difficult birth in any animal", "Anything in the mother, the young or the surroundings that can cause dystocia in pets, livestock, horses, wildlife or egg layers.", `
h | Big baby | oversized fetus; large fetus; fetal oversize; big calf; fetopelvic disproportion; oversized calf; fetal-maternal disproportion; large calf; baby too big; big puppy; cephalopelvic disproportion; fetomaternal disproportion; oversized puppy; absolute fetal oversize; too large fetus; high birth weight; large birth weight; relative fetal oversize; feto-pelvic disproportion; fetal macrosomia; fetal gigantism; huge baby; giant calf | A calf too large for its young mother is the classic reason to pull.
h | Breech | breech presentation; breech birth; backwards; backward calf; posterior presentation; coming backwards; tail first; true breech; backward presentation; butt first; caudal presentation | Only a tail shows, because both hind legs point the wrong way.
h | Malpresentation | malposition; abnormal position; fetal malposition; abnormal presentation; malposture; fetal malpresentation; wrong position; bad position; malpositioned fetus; abnormal posture; incorrect presentation; fetal maldisposition; maldisposition; abnormal fetal position; mispositioned fetus; fetal malposture | The general name for any baby lined up badly.
h | Uterine inertia | weak contractions; primary uterine inertia; secondary uterine inertia; inertia; no contractions; tired uterus; uterine fatigue; uterine exhaustion; uterine atony; weak labor; lack of contractions; poor uterine contractions | The leading cause in dogs, when the womb never starts or gives up.
p | Flat-faced breed | brachycephalic breed; english bulldog; bulldog; brachycephaly; breed; brachycephalic; french bulldog; boston terrier; pug; bulldog puppies; pekingese; persian cat; breed conformation; bulldog breed; french bulldogs | Broad heads and narrow hips explain why so many arrive by surgery.
m | Narrow pelvis | small pelvis; small birth canal; small pelvic canal; pelvic size; pelvic canal stenosis; pelvic stenosis; immature pelvis; narrow birth canal; pelvic narrowing; small pelvic area; inadequate pelvic size; narrow pelvic canal; pelvic deformity | Ranchers measure heifers to spot this before breeding.
m | First-time mother | heifer; primiparous; first calf heifer; young mother; bred too young; first litter; immature dam; first-calf heifer; first pregnancy; primipara; immaturity; maiden mare; young heifer; small dam; early breeding; small mother; first foal; young age; too young; young dam | Heifers need help far more often than older cows do.
m | Uterine torsion | twisted uterus; torsion of the uterus; uterine twist; torsion | The birth canal is twisted shut, and dairy cows are frequent victims.
m | Leg back | retained forelimb; carpal flexion; shoulder flexion; foreleg back; front leg back; leg turned back; knee flexion; elbow flexion; elbow lock; retained limb; foot-nape posture; foot nape; bent leg; carpal flexion posture; limb malposture; one leg back; bilateral carpal flexion; elbow flexion posture; shoulder flexion posture; retained leg; retained front leg | One foot and a nose means a leg must be found.
m | Head back | head turned back; head and neck flexion; neck flexion; lateral head deviation; head deviation; wry neck; torticollis; lateral deviation of the head; retained head; bent neck; head to the side; neck bent back; lateral neck flexion | Two front feet and no nose is a worrying sign in a mare.
m | Low calcium | hypocalcemia; milk fever; eclampsia; calcium deficiency; low blood calcium; parturient paresis; puerperal tetany | Muscle cannot squeeze without calcium, so labor fades.
m | Twins | multiple births; multiple fetuses; tangled twins; twin; triplets; twin lambs; simultaneous presentation; two at once; tangled lambs; multiple lambs; twin pregnancy; twinning; two calves | Legs of two lambs may arrive together in one confusing bundle.
m | Dead fetus | fetal death; stillborn; dead calf; stillbirth; dead puppy; fetal demise; dead foal; emphysematous fetus; dead baby; maceration; macerated fetus; intrauterine death; decomposed fetus; dead lamb; fetal maceration; retained dead fetus | A live baby helps to place itself, and a dead one cannot.
m | Obesity | overweight; fat cow; fat dam; overconditioned; overconditioning; excess pelvic fat; fat; fat heifer; obese dam; perivaginal fat; pelvic fat; overweight mother; overfeeding; fat in the pelvis; overfed | Fat narrows the canal and tires the mother sooner.
m | Incomplete cervical dilation | ringwomb; cervix not dilated; failure of cervical dilation; closed cervix; undilated cervix; ring womb; cervical stenosis; failure of the cervix to dilate; non-dilated cervix; incomplete dilation of the cervix; incomplete dilation; cervical fibrosis; cervical dystocia; cervix | Sheep people call it ringwomb, and the tight ring will not give.
m | Single puppy | singleton; single pup syndrome; small litter; singleton puppy; one puppy; single large fetus; single kitten; one pup; small litter size | One pup may be too large and send too weak a signal for labor.
m | Large litter | overstretched uterus; big litter; uterine overdistension; too many puppies; large litter size; overdistended uterus | A womb stretched too far cannot squeeze well.
m | Pelvic fracture | previous pelvic fracture; healed pelvic fracture; broken pelvis; old pelvic fracture; pelvic injury; pelvic trauma; prior pelvic fracture; pelvic callus | A cat once hit by a car may have a canal that healed crooked.
m | Birth defect | fetal deformity; fetal malformation; congenital defect; fetal abnormality; fetal monster; deformed fetus; congenital abnormality; malformed fetus; fetal anomaly; deformed calf; monster; genetic defect; fetal defect; congenital malformation; amelia; perosomus elumbis; amorphous globosus; anencephaly; amorphus globosus; acardiac monster; perosomus; fetal tumor; polymelia; extra legs; teratoma | Misshapen babies do not fit the usual path.
m | Hydrocephalus | water on the brain; domed head; fetal hydrocephalus; hydrocephalic fetus; hydrocephalic calf; swollen fetal head | The swollen skull simply will not pass.
m | Prolonged pregnancy | overdue; post-term pregnancy; prolonged gestation; long gestation; overdue calf; past due date; post-mature fetus; extended gestation; postmaturity; late birth | Extra days inside mean extra pounds on the baby.
m | Bull choice | sire selection; calving ease; wrong bull; large sire; bull; sire; genetics; crossbreeding; charolais; large breed sire; breeding to a large male; sire breed; hereditary; large breed bull; bull selection; poor sire selection; heritability | A sire with poor calving ease passes on heavy, wide calves.
z | Hip lock | hiplock; stifle lock; hip-lock; stuck at the hips; hips locked | The front half is out, but the calf's hips catch on the mother's pelvis.
z | Transverse presentation | sideways fetus; transverse lie; sideways; dorsotransverse presentation; ventrotransverse presentation; sideways foal; transverse; bicornual pregnancy; lying crosswise; bicornual presentation; dorso-transverse presentation; transverse bicornual presentation | A foal lying crosswise in both horns is one of the worst finds.
z | Upside down | upside-down calf; dorsopubic position; dorso-pubic position; abnormal rotation; ventral position; dorsoilial position; upside-down fetus; upside down fetus; dorsopubic; dorsoilial | The baby faces the wrong way up and its feet point to the sky.
z | Hip flexion | hock flexion; hind legs back; retained hind limb; hock flexion posture; bilateral hip flexion; hind leg back; hind limb malposture; flexed hocks; flexed hips; retained hind leg | The hind legs tuck forward, and pulling only wedges the baby tighter.
z | Red bag delivery | premature placental separation; premature separation of the placenta; red bag; abruptio placentae; placental abruption; redbag | A velvety red sac at the vulva means the foal is losing its oxygen.
z | Stress | disturbance; nervous mother; fear; anxiety; interrupted labor; nervousness; noise; nervous voluntary inhibition; psychological inhibition; voluntary inhibition of labor; moving during labor; being disturbed; new surroundings; environmental stress; nervous; scared; fright; nervous dam | A worried first-time dog can hold labor back.
z | Uterine rupture | ruptured uterus; torn uterus; uterine tear; uterine perforation | If the womb tears, the baby can slip into the belly.
z | Abdominal wall weakness | prepubic tendon rupture; ruptured prepubic tendon; abdominal hernia; abdominal wall rupture; ventral hernia; inability to strain; weak abdominal muscles; weak abdominal press; abdominal wall hernia; ruptured abdominal muscles | The mother needs strong belly muscles to push.
z | Vaginal obstruction | vaginal septum; vaginal stricture; vaginal mass; vulvar stenosis; vaginal tumor; persistent hymen; vaginal band; vestibulovaginal stenosis; vulvar stricture; tight vulva; dorsoventral vaginal septum; small vulva; vaginal scar tissue; vaginal stenosis; vulvar atresia; narrow vulva; vaginal polyp; small vaginal opening; scar tissue; hymen; vestibulovaginal stricture; vaginal cyst | Bands, scars or tumors in the vagina narrow the last stretch.
z | Uterine malformation | uterus unicornis; congenital uterine abnormality; uterus didelphys; uterine anomaly; uterine horn aplasia; uterine defect; segmental aplasia; double cervix | Being born with an odd-shaped womb is uncommon but real.
z | Low oxytocin | oxytocin deficiency; lack of oxytocin | Without this hormone the womb gets no strong command to squeeze.
z | Poor nutrition | malnutrition; thin cow; poor body condition; underfeeding; poor condition; thin dam; protein deficiency; emaciation; mineral deficiency; vitamin deficiency | Underfed heifers grow small pelvises and tire early.
z | Systemic illness | sick mother; maternal illness; fever; septicemia; toxemia; endotoxemia; dehydration; systemic disease; infection; anemia; illness; colic; maternal disease; sepsis | A mother fighting infection or pain may not push at all.
z | Old age | older mother; advanced maternal age; aging; geriatric; aged dam; old dam; older bitch; age; old bitch; elderly mother; maternal age; aged mare | Muscle tone fades with years and births.
z | Lack of exercise | poor muscle tone; confinement; inactivity; tie stall; poor fitness; sedentary; captivity; lack of fitness | Tied or caged mothers lose the fitness that labor demands.
z | Fused pelvis in guinea pigs | pubic symphysis fusion; fused pubic symphysis; fused symphysis; guinea pig bred late; late first breeding; late breeding; symphysis not separated; failure of pelvic separation; pubic symphysis failure; first bred after six months; pelvic fusion; failure of the pubic symphysis to separate; fused pelvis; guinea pig pelvic symphysis | A sow not bred young may find that her pelvis no longer spreads.
z | Egg binding | egg bound; retained egg; dystocia in birds; retained eggs; egg retention; postovulatory egg stasis; egg-bound; egg stuck in the pelvis | Pet cockatiels and hens strain over an egg that will not come.
z | No nesting site | lack of a nest; no nest; lack of nesting site; no nest box; improper substrate; lack of nesting substrate; inadequate nesting site; lack of digging area; poor nesting area | A gecko or turtle may keep her eggs if she has nowhere to dig.
o | Anasarca | water puppy; hydrops fetalis; walrus puppy; fetal anasarca; edematous fetus; fetal edema; waterlogged puppy; swollen fetus; walrus pup; fetal hydrops; lethal congenital edema | Bulldog breeders know these swollen puppies as water babies.
o | Hydrops | hydrallantois; hydramnios; hydrops allantois; hydrops amnii; excess fetal fluid; hydroallantois; polyhydramnios; uterine dropsy; excess amniotic fluid; hydrops uteri | Barrels of extra fluid stretch the womb until it cannot contract.
o | Arthrogryposis | joint contracture; ankylosed joints; contracted foal; contracted calf; limb contracture; congenital joint contractures; contracted tendons; contracted foal syndrome; stiff joints; ankylosis; arthrogryposis multiplex; arthrogryposis multiplex congenita; curly calf; rigid limbs; ankylosed calf; fused joints | Legs fixed stiff or bent cannot be folded to fit the canal.
o | Conjoined twins | two-headed calf; siamese twins; double monster; two headed calf; dicephalus; conjoined fetuses; polycephaly; dicephalic calf; conjoined; two heads; diprosopus | Two heads or extra legs turn a routine calving into surgery.
o | Bulldog calf | achondroplasia; dwarfism; chondrodysplasia; dexter bulldog calf; chondrodysplastic calf; dwarf calf; achondroplastic calf; dwarf | Crossing two short-legged Dexter cattle risks this squat, lethal calf.
o | Large offspring syndrome | cloned calf; cloning; IVF calf; in vitro fertilization; assisted reproduction; embryo transfer; abnormal offspring syndrome; IVF; clone; in vitro produced embryo | Some lab-made embryos grow far beyond a normal birth size.
o | Interspecies cross | hybrid; hybrid pregnancy; mismatched breeding; crossing species; hybrid fetus; large male small female; small dam bred to large sire; mismatched mating; large sire on small dam; accidental mating | Bison bulls put to beef cows have led to hard calvings.
o | Spotted hyena anatomy | spotted hyena; hyena; pseudopenis; narrow clitoral birth canal; hyena pseudopenis; spotted hyena pseudopenis; giving birth through the clitoris; clitoral birth | First-time spotted hyenas deliver through a long clitoris that must tear.
o | Umbilical cord problem | short umbilical cord; cord around the neck; umbilical cord torsion; umbilical cord entanglement; cord entanglement; long umbilical cord; twisted umbilical cord; cord wrapped around leg; cord compression; umbilical cord | A twisted or snagged cord can hold back or kill a foal.
o | Rushed help | premature assistance; early intervention; pulling too soon; improper assistance; human interference; excessive traction; poor technique; forced extraction; premature traction; inappropriate intervention | Pulling before the canal is open makes a normal birth hard.
o | Pelvic mass | pelvic exostosis; pelvic tumor; osteochondroma; pelvic bone tumor; pelvic abscess; pelvic hematoma; hematoma; tumor | Anything that grows inward steals space from the baby.
o | Ectopic pregnancy | extrauterine pregnancy; abdominal pregnancy; extrauterine fetus; tubal pregnancy | A fetus outside the womb has no way out.
z | Big head | large head; large fetal head; wide shoulders; broad head; broad shoulders | The skull or shoulders may jam even when the rest of the baby is small.
z | Small or toy breed | small breed; toy breed; chihuahua; yorkshire terrier; toy dog; small dog | Tiny dams often carry one or two pups that are big for them.
o | Scottish terrier | scottie; terrier pelvis | This breed can have a pelvis that is flattened from top to bottom.
m | Head down | nape presentation; poll presentation; vertex posture; ventral head deviation; vertex presentation; nape posture; breast-head posture | The baby butts the pelvis with its forehead or neck instead of its nose.
z | Mummified fetus | mummy; fetal mummification; mummification; papyraceous fetus; mummified calf | A dried, leathery baby sends no signal for labor to start.
z | Double muscling | muscular hypertrophy; belgian blue; double muscled; double-muscled calf; culard; double-muscled; heavy muscling; myostatin mutation; piedmontese | Belgian Blue calves are so muscular that most are born by surgery.
z | Shoulder lock | shoulder dystocia; shoulders stuck; shoulder-lock | The head is out, but the shoulders wedge at the brim of the pelvis.
z | Obstruction | obstructive dystocia; birth canal obstruction; stuck; stuck puppy; blockage; stuck calf; blocked birth canal | The womb pushes well, but something bars the way.
z | Dog-sitting position | dog sitting; hurdling posture; dog sitting posture; ventrovertical presentation; dog sitting presentation; hurdling | The front half comes normally while hind feet catch under the pelvis.
z | Fescue toxicosis | ergot; fescue; tall fescue; ergotism; endophyte; endophyte-infected fescue; ergovaline; ergot alkaloids | Mares grazing it may go overdue with a thick placenta and a big foal.
z | Placentitis | thickened placenta; thickened chorioallantois; placental infection | Infection thickens the membranes, so they may not tear where they should.
z | Hernia | inguinal hernia; diaphragmatic hernia; uterine hernia; hysterocele; ruptured diaphragm; perineal hernia; herniated uterus | A womb that slips through a hernia cannot push its pup into the canal.
z | Vaginal prolapse | prolapse; vaginal hyperplasia; vaginal edema; cervicovaginal prolapse; vaginal fold prolapse | Swollen vaginal tissue bulges into the path just before birth.
z | Caslick's | caslick; caslick not opened; caslick's procedure; sutured vulva; stitched vulva; episioplasty | A stitched vulva that nobody reopened can block a mare.
o | Uterine adhesions | uterine scar tissue; previous c-section; previous cesarean; adhesions; prior c-section; uterine scarring | Scars from an earlier surgery can stick the womb to its neighbors.
o | Uterine tumor | uterine leiomyoma; uterine mass; uterine fibroid; uterine cancer | A lump in the wall may block a horn or weaken its squeeze.
z | Hormone imbalance | hormone deficiency; hormonal imbalance; endocrine disorder; hypothyroidism; hormonal; hormonal problem; low relaxin; failure of prostaglandin release; low cortisol; lack of prostaglandin | Labor is a relay of hormones, and one weak link stalls it.
o | Oxytocin misuse | oxytocin overuse; too much oxytocin; oxytocin overdose | Given into a blocked canal, it may clamp or tear the womb.
o | Progesterone supplementation | progesterone; high progesterone; altrenogest; regumate; failure of progesterone to fall | Progesterone keeps the womb quiet, so labor waits while it stays high.
z | Exhaustion | maternal exhaustion; weakness; weak mother; low energy; tired; fatigue; debility; tired mother | Hours of pushing leave no strength for the next baby.
z | Low blood sugar | hypoglycemia; low glucose | A dam short of fuel may stop contracting partway through a litter.
z | Pregnancy toxemia | ketosis; negative energy balance; hepatic lipidosis | Ewes carrying several lambs become too weak and dull to push.
z | Selenium deficiency | vitamin E deficiency; white muscle disease | Weak muscle in the ewe or cow can slow labor.
z | Low magnesium | magnesium deficiency; hypomagnesemia; grass tetany | Muscle and calcium control both suffer when it runs low.
o | Iodine deficiency | goiter; low iodine | Lambs and calves with goiter may be weak, dead or carried too long.
z | Uterine infection | metritis; endometritis; chorioamnionitis; infected uterus | An infected womb contracts poorly and may hold a dead baby.
z | Heat stress | hyperthermia; overheating; hot weather | A dam that is too hot runs out of energy to push.
z | Pain | lameness; injury; back pain | A mother that hurts may refuse to strain.
o | Fetal virus infection | schmallenberg virus; akabane virus; schmallenberg; akabane; bluetongue; cache valley virus; cache valley; BVD; bovine viral diarrhea; bluetongue virus; zika | Viruses that strike early in pregnancy can leave stiff or misshapen young.
o | Lupine poisoning | lupine; lupine toxicosis; crooked calf disease; crooked calf; poison hemlock; teratogenic plants | Certain lupines eaten in early pregnancy leave calves with rigid, twisted legs.
z | Large or misshapen egg | large egg; oversized egg; double-yolked egg; malformed egg; soft-shelled egg; misshapen egg; shell-less egg; thin-shelled egg; broken egg | Soft shells give the oviduct nothing firm to push against.
o | Follicular stasis | preovulatory stasis; preovulatory follicular stasis; retained follicles | Lizard follicles that never ovulate fill the belly, much like stuck eggs.
o | Oviduct disease | salpingitis; oviduct infection; oviduct impaction; oviduct prolapse; oviductal tumor; oviductitis; cystic oviduct | An inflamed egg tube cannot move an egg along.
z | Poor husbandry | low humidity; incorrect temperature; low temperature; improper temperature; poor environment; cold; wrong temperature; improper heat; bad environment | Reptiles kept too cold or dry often hold their eggs.
z | Metabolic bone disease | lack of UVB; lack of UV light; nutritional secondary hyperparathyroidism; no UVB; vitamin D deficiency | Without enough UVB light and calcium, reptile muscle and bone both fail.
z | Bladder problem | full bladder; distended bladder; bladder prolapse; bladder retroversion; bladder eversion; retroflexed bladder; vaginal cystocele | A swollen or turned-out bladder can sit right in the birth canal.
o | Bladder stones | bladder stone; urolith; cloacal stone | A big stone in a tortoise or rabbit can block eggs or young.
z | Constipation | impacted rectum; full rectum; impaction; fecal impaction; full rectum in the pelvis; distended rectum | Packed manure presses down from the roof of the canal.
o | Sacral displacement | sacroiliac luxation; sacroiliac subluxation; lumbosacral displacement; sacroiliac injury | When the sacrum drops, the roof of the canal comes down with it.
o | Rickets or osteomalacia | rickets; osteomalacia; soft bones | Soft bone lets the pelvis bend and narrow.
z | Premature birth | premature labor; prematurity; premature; preterm birth; abortion | Early young may be limp and badly placed, and the dam is not ready.
z | Induced labor | inducing labor; induction; induction of parturition; induction of labor; early induction | Labor started before the cervix softens can go badly, above all in mares.
z | Medication | drugs; clenbuterol; tocolytics; tocolytic; sedation; drug side effect; terbutaline | Muscle-relaxing drugs such as clenbuterol can quiet the womb.
o | Fetal ascites | ascitic fetus; ascites; swollen belly in the fetus; dropsy | A belly full of fluid may need draining before the baby fits.
q | Schistosomus reflexus | inside-out calf; schistosoma reflexus; schistosomus; schistosome calf; inside out calf | A rare calf whose spine folds back on itself while its organs lie exposed. The person helping may find loose fetal organs in the birth canal instead of feet.
x | Retained placenta | retained afterbirth; retained fetal membranes; uterine prolapse; prolapsed uterus | It happens after the birth, often because of a hard one.
x | Mastitis | udder infection; sore teats | It affects the udder and nursing, and does not block the birth.
x | False pregnancy | pseudopregnancy; phantom pregnancy | There is no baby to deliver.
x | Cesarean section | c-section; caesarean; fetotomy; calf jack | That is how a hard birth may be resolved, not what caused it.
`),
  prompt("anesthesia-complication", "A complication of anesthesia or sedation", "Anything that can go wrong in any animal because of sedatives, anesthetics or being unconscious, during the procedure or in recovery. Equipment problems count too.", `
h | Death | anesthetic death; mortality; dying; perianesthetic death; sudden death; dead; death on the table; dies | The rare outcome behind every signature on a consent form.
h | Low blood pressure | hypotension; low BP; decreased blood pressure; vasodilation; intraoperative hypotension; poor perfusion; hypoperfusion; decreased perfusion; low cardiac output; decreased cardiac output; decreased tissue perfusion; circulatory collapse; cardiovascular collapse | Gas anesthetics open vessels, so this is an everyday problem.
h | Hypothermia | low body temperature; cold; getting cold; low temperature; heat loss; low temp | Small, shaved, wet patients on metal tables cool fast.
h | Apnea | not breathing; respiratory arrest; stops breathing; breathing stops; cessation of breathing; breath holding; post-induction apnea; induction apnea; apnoea; no breathing; propofol apnea; apneic | A fast push of propofol commonly causes a pause in breathing.
p | Malignant hyperthermia | MH; porcine stress syndrome; halothane reaction; pig stress syndrome; malignant hyperpyrexia; ryanodine receptor defect | Heavily muscled pigs with one gene can cook from within on gas.
m | Bradycardia | slow heart rate; low heart rate; slow heart; decreased heart rate; vagal bradycardia; vagal response; vasovagal response; vagal reflex; oculocardiac reflex; vagal stimulation; vasovagal | Opioids, dexmedetomidine and tugging on an eye all slow the heart.
m | Tachycardia | fast heart rate; high heart rate; rapid heart rate; sinus tachycardia; increased heart rate; elevated heart rate | A racing heart asks whether the patient hurts, bleeds or is too light.
m | Arrhythmia | abnormal heart rhythm; heart block; ventricular premature complexes; VPCs; ventricular arrhythmia; AV block; cardiac arrhythmia; ventricular fibrillation; ventricular tachycardia; dysrhythmia; irregular heartbeat; second-degree AV block; PVCs; premature ventricular contractions; atrial fibrillation; VPC; vfib; third-degree AV block; vtach; accelerated idioventricular rhythm; v fib; v tach; fibrillation | Extra beats are common in dogs with bloat or a spleen tumor.
m | Low oxygen | hypoxia; hypoxemia; desaturation; cyanosis; blue gums; low SpO2; low oxygen saturation; oxygen desaturation; low blood oxygen; low PaO2; asphyxia; suffocation; diffusion hypoxia; hypoxaemia; oxygen failure | Blue gums come late, so the pulse oximeter gives the earlier warning.
m | Hypoventilation | respiratory depression; hypercapnia; slow breathing; high CO2; hypercarbia; high carbon dioxide; respiratory acidosis; shallow breathing; elevated ETCO2; CO2 retention; inadequate ventilation; low respiratory rate; bradypnea; respiratory failure; breathing problems; high ETCO2 | Sleepy lungs move less air, and carbon dioxide climbs.
m | Aspiration pneumonia | aspiration; inhaled vomit; aspirated stomach contents; inhaling vomit; pneumonia; pulmonary aspiration; aspiration of rumen contents; aspirating | The reason patients skip breakfast before surgery.
m | Vomiting | nausea; emesis; throwing up; postoperative nausea; retching; postoperative vomiting; PONV; nausea and vomiting | Several premeds upset the stomach before sleep even begins.
m | Regurgitation | gastroesophageal reflux; reflux; GERD; acid reflux; GER; silent reflux; passive regurgitation; ruminal regurgitation; gastro-oesophageal reflux; esophageal reflux | Acid can wash up silently while the patient sleeps.
m | Prolonged recovery | slow recovery; delayed recovery; slow to wake; not waking up; delayed awakening; slow wake up; oversedation; prolonged sedation; slow to wake up; excessive sedation; won't wake up; prolonged sleep; failure to wake up; delayed emergence; coma; drowsiness | Cold, thin or liver-sick patients may take far longer to rouse.
m | Rough recovery | dysphoria; emergence delirium; excitement; agitation; delirium; bad recovery; thrashing; emergence excitement; vocalizing; crying; howling; paradoxical excitement; whining; disinhibition; violent recovery; restlessness; confusion; anxiety; stormy recovery; aggression; opioid dysphoria; hyperexcitability; disorientation; emergence agitation; paddling; vocalization; hallucinations; excited recovery; ketamine dysphoria; excitation | Some patients wake up paddling, yelling and knowing nobody.
m | Overdose | anesthetic overdose; too deep; excessive depth; too much anesthetic; drug overdose; excessive anesthetic depth; relative overdose; deep anesthesia; excessive depth of anesthesia | Breathing, pressure and reflexes all fade together.
m | Allergic reaction | anaphylaxis; drug reaction; hypersensitivity; allergy; histamine release; anaphylactic shock; hives; anaphylactic reaction; adverse drug reaction; urticaria; drug allergy; facial swelling; anaphylactoid reaction; idiosyncratic reaction | Rare, but some opioids and antibiotics release histamine quickly.
m | Seizures | seizure; convulsions; convulsion | Certain drugs, myelograms and low sugar can set them off.
m | Waking up during surgery | awareness; too light; inadequate depth; light anesthesia; insufficient anesthesia; intraoperative awareness; waking up; anesthesia awareness; movement during surgery; waking up early; sudden arousal; inadequate anesthesia; moving during surgery; patient movement | A dexmedetomidine-sedated dog may look asleep and still bite.
m | Airway obstruction | blocked airway; brachycephalic airway obstruction; upper airway obstruction; brachycephalic obstructive airway syndrome; choking | Bulldogs are most at risk in the minutes after the tube comes out.
m | Esophageal intubation | wrong tube placement; misplaced endotracheal tube; tube in the esophagus; intubating the esophagus; improper intubation | A flat CO2 tracing tells you the tube went down the wrong pipe.
m | Post-anesthetic myopathy | myopathy; muscle damage; postanesthetic myopathy; compartment syndrome; equine myopathy; muscle necrosis; myositis; rhabdomyolysis; compartmental syndrome; muscle injury; triceps myopathy; postanesthetic myositis; myoglobinuria | A big horse on a hard table can crush its own muscle.
m | Nerve damage | nerve paralysis; neuropathy; radial nerve paralysis; facial nerve paralysis; pressure on a nerve; peripheral neuropathy; nerve injury; facial paralysis; femoral nerve paralysis; halter paralysis; postanesthetic neuropathy; nerve paresis; brachial plexus injury; femoral neuropathy; paralysis; neuropraxia | A halter buckle left on can leave a drooping lip.
m | Recovery fracture | broken leg in recovery; fracture; catastrophic fracture; fracture during recovery; broken leg; limb fracture; long bone fracture | Horses rush to stand before their legs are ready.
m | Corneal ulcer | eye ulcer; corneal abrasion; corneal damage; corneal ulceration; corneal drying; exposure keratitis; eye injury; eye damage; scratched cornea; keratitis; postoperative corneal ulcer | An eye that does not blink dries out and scratches easily.
m | Kidney injury | acute kidney injury; kidney failure; renal failure; AKI; acute renal failure; kidney damage; renal injury; renal hypoperfusion; nephrotoxicity; azotemia; kidney disease | Low pressure starves kidneys, and signs may show days later.
m | Bleeding | hemorrhage; blood loss; hematoma | It may show first as a rising heart rate and falling pressure.
m | Hyperthermia | high body temperature; overheating; fever; post-opioid hyperthermia; opioid-induced hyperthermia; high temperature; elevated body temperature; hyperpyrexia; heat stroke; high temp; opioid hyperthermia | Cats given opioids, and huskies under drapes, can run hot.
z | Low blood sugar | hypoglycemia; low blood glucose; hypoglycaemia | Tiny puppies burn through their fuel while fasting.
z | Tracheal tear | tracheal rupture; subcutaneous emphysema; ruptured trachea; tracheal damage; pneumomediastinum; tracheal injury; tracheal necrosis; torn trachea; tracheal stricture; overinflated cuff; cuff overinflation; tracheal stenosis; air under the skin; traumatic intubation; intubation trauma; arytenoid damage; tracheal laceration | Puffed skin after a cat's dental suggests the cuff was overfilled or twisted.
z | Pneumothorax | barotrauma; closed pop-off valve; tension pneumothorax; volutrauma; closed APL valve; ruptured lung; overinflated lungs; pop-off valve closed; closed pop off valve; excessive airway pressure; stuck pop-off valve; closed popoff valve; lung injury; ventilator-induced lung injury; lung overinflation; pulmonary barotrauma; closed pop off; pop off valve; pop-off valve; pop off valve closed; APL valve closed | One valve left shut turns the breathing circuit into a balloon pump.
z | High blood pressure | hypertension; elevated blood pressure; vasoconstriction; increased blood pressure; high BP; peripheral vasoconstriction; hypertensive crisis | Dexmedetomidine squeezes vessels first, so pressure rises before it falls.
z | Rebreathing carbon dioxide | exhausted soda lime; rebreathing; exhausted CO2 absorbent; CO2 rebreathing; stuck one-way valve; faulty unidirectional valve; exhausted sodasorb; increased dead space; one-way valve failure; expired soda lime; dead space; rebreathing CO2; exhausted absorbent | Used-up granules let the patient inhale its own waste gas.
z | Equipment failure | oxygen tank ran out; empty oxygen tank; anesthesia machine failure; machine failure; vaporizer malfunction; leak; empty vaporizer; circuit leak; ventilator failure; running out of oxygen; oxygen runs out; leaky cuff; equipment malfunction; power failure; monitor failure; oxygen supply failure; wrong gas; machine leak; ran out of oxygen; vaporizer failure; vaporizer problem; mechanical failure; cuff leak | Checking the machine first prevents a good share of disasters.
z | Human error | medication error; wrong dose; drug error; wrong drug; dosing error; miscalculation; poor monitoring; calculation error; inadequate monitoring; drug calculation error; mislabeled syringe; lack of monitoring | A decimal point in the wrong place is a real hazard.
z | Pulmonary edema | negative pressure pulmonary edema; fluid in the lungs; noncardiogenic pulmonary edema; postobstructive pulmonary edema; neurogenic pulmonary edema | Sheep given xylazine can flood their lungs within minutes.
z | Ileus | postoperative ileus; constipation; GI stasis; gut stasis; gastrointestinal stasis; decreased gut motility; gastrointestinal ileus; reduced gut motility | Rabbits and horses have guts that hate to be paused.
z | Bloat | ruminal tympany; gastric distension; ruminal bloat; tympany; GDV; gastric dilatation; aerophagia; rumen bloat; gas distension; free gas bloat; stomach distension; gastric dilation | Cows laid on their sides cannot burp.
z | Esophageal stricture | esophageal damage; oesophageal stricture | Two weeks after a routine spay, a pet can no longer keep food down.
z | Blood clot | thromboembolism; pulmonary embolism; thrombosis; aortic thromboembolism; embolism; saddle thrombus; pulmonary thromboembolism; PTE | A clot can lodge in the lungs or block the aorta without warning.
z | Heart failure | congestive heart failure; CHF; decompensated heart disease; myocardial depression; worsening heart disease; decreased contractility; reduced contractility; takotsubo; cardiac decompensation; cardiac failure | Hidden cat heart disease may show itself after sedation and fluids.
z | Electrolyte imbalance | hypokalemia; electrolyte abnormality; low potassium; acid-base imbalance; hyponatremia; alkalosis | Fasting, fluids and disease shift sodium and potassium together.
z | Extravasation | perivascular injection; drug outside the vein; thiopental slough; tissue slough; tissue necrosis; skin slough; leaking catheter; perivascular necrosis; blown vein; blown catheter; skin sloughing; infiltrated catheter; extravascular injection | Old barbiturates burned the skin when they missed the vein.
z | Accidental artery injection | intracarotid injection; intra-arterial injection; carotid artery injection; carotid injection; intraarterial injection; accidental intra-arterial injection; injection into the carotid | A jugular shot that hits the carotid drops a horse instantly.
z | Burns | burn; thermal burn; heating pad burn; hot water bottle burn; thermal injury; electrocautery burn; warming burn; hot pad burn; heat pad burns; skin burn; electrical burn; clipper burn | A cold sleeping patient cannot move away from a hot pad.
z | Local anesthetic toxicity | lidocaine toxicity; bupivacaine toxicity; local anesthetic systemic toxicity; LAST; lidocaine overdose; bupivacaine overdose; local anesthetic overdose; bupivacaine cardiotoxicity | Too much numbing drug causes twitching, seizures, then heart collapse.
z | Epidural complication | high spinal; epidural hematoma; epidural abscess; total spinal; meningitis; epidural infection; high epidural | Placed too high, the block can reach the breathing nerves.
z | Liver injury | halothane hepatitis; hepatotoxicity; hepatic necrosis; liver failure; diazepam liver failure; hepatic failure; liver damage; hepatic injury; delayed drug metabolism; hepatic lipidosis | Halothane was one suspect before newer gases replaced it.
z | Brain damage | cerebral hypoxia; brain injury; neurologic deficits; cerebral ischemia; hypoxic brain injury; cognitive dysfunction; neurologic damage; postoperative cognitive dysfunction; behavior change; behavioral change | Minutes without oxygen can leave a patient changed.
z | Deafness | hearing loss; loss of hearing; postanesthetic deafness; post-anesthetic deafness | Reported after some dental and ear cleaning procedures, and usually permanent.
z | Serotonin syndrome | serotonin toxicity; meperidine interaction; MAOI interaction | Certain opioids clash with behavior medicines such as selegiline.
z | Priapism | paraphimosis; penile prolapse; penile paralysis; paralyzed penis; acepromazine penile paralysis; prolapsed penis; persistent penile prolapse | A tranquilized stallion is the textbook case, and breeding farms worry about it.
z | Pain | postoperative pain; hyperalgesia; opioid-induced hyperalgesia; wind-up pain; inadequate analgesia; breakthrough pain; poor pain control; sympathetic response; windup; wind-up | Waking without enough pain relief raises heart rate and slows healing.
z | Shivering | postoperative shivering; shaking | It burns oxygen just when a groggy patient can least spare it.
z | Salivation | hypersalivation; drooling; excess secretions; increased secretions; bronchorrhea; airway secretions; respiratory secretions; excess saliva; ptyalism; bronchial secretions; excessive salivation; excess salivation | Ketamine and ruminant spit can both drown an unprotected airway.
o | Hemorrhagic myelopathy | spinal cord malacia; poliomyelomalacia; myelomalacia; hemorrhagic myelomalacia; spinal cord ischemia; postanesthetic myelopathy | A young draft horse on its back may never regain its hind legs.
o | Airway fire | fire; surgical fire; explosion; endotracheal tube fire; laser fire; operating room fire; laser ignition; oxygen fire | Lasers and pure oxygen are a bad mix near a plastic tube.
o | Heinz body anemia | propofol heinz body; heinz bodies; hemolysis; oxidative injury; oxidative damage; hemolytic anemia; propofol toxicity | Repeated propofol can stress the red cells of some cats.
o | Carbon monoxide poisoning | carbon monoxide; dried out soda lime; desiccated soda lime; carboxyhemoglobin; desiccated absorbent | Absorbent that dries out over a weekend can react with some gases.
o | Nitrous oxide gas expansion | nitrous oxide toxicity; nitrous oxide; expansion of trapped gas; nitrous oxide complication | This gas swells any trapped air pocket, so it is unsafe in bloat.
o | Bite through the tube | biting the endotracheal tube; chewed endotracheal tube; bitten tube; swallowed endotracheal tube; chewed tube; bit through tube | A waking dog can chomp off and swallow the lower half.
o | Abortion | premature labor; miscarriage; fetal death; pregnancy loss | Xylazine can make a pregnant cow's womb contract.
o | Capture myopathy | exertional rhabdomyolysis; stress myopathy; capture stress; exertional myopathy | A darted antelope can die of its own exertion days later.
o | Infection | contaminated propofol; sepsis; bacterial contamination; surgical site infection; bacteremia; wound infection; nosocomial infection; contaminated drugs; hospital-acquired infection; septicemia; immunosuppression; pleuropneumonia; catheter infection | Lipid drugs left open overnight feed bacteria very well.
o | Wooden chest | chest wall rigidity; opioid chest rigidity; wooden chest syndrome; rigid chest; fentanyl rigidity | A fast dose of fentanyl can rarely lock the chest wall, even in dogs.
o | Laminitis | founder | Poor blood flow during a long case can reach a horse's feet.
o | HYPP attack | HYPP; hyperkalemic periodic paralysis; hyperkalemic periodic paralysis episode; HYPP episode; periodic paralysis | Impressive-line Quarter Horses may twitch and collapse under gas.
o | Adrenal suppression | adrenocortical suppression; etomidate adrenal suppression; cortisol suppression | One induction drug quietly switches off cortisol for hours.
o | Genetic drug sensitivity | MDR1; MDR1 mutation; greyhound sensitivity; pseudocholinesterase deficiency; ABCB1 mutation; breed sensitivity; sighthound sensitivity; boxer acepromazine sensitivity; boxer sensitivity | Collies can sleep too deeply on ordinary amounts of acepromazine.
z | Hyperventilation | respiratory alkalosis; hypocapnia; tachypnea; panting; rapid breathing; low CO2 | Fast breathing may mean pain or light sleep, or a ventilator set too high.
o | Residual paralysis | prolonged neuromuscular blockade; residual neuromuscular blockade; muscle weakness; weakness; prolonged paralysis; recurarization; incomplete reversal | A muscle blocker that has not fully worn off leaves the patient too weak to breathe well.
o | Pressure sores | skin ulcers; decubital ulcers; pressure ulcer; decubitus ulcer; bed sores; bedsores | Hours on one side squeeze skin and tissue over the bony points.
o | Addisonian crisis | adrenal crisis | A dog with undiagnosed Addison's disease may collapse under the stress of surgery.
h | Cardiac arrest | cardiopulmonary arrest; heart stops; asystole; CPA; arrest; pulseless electrical activity; PEA; heart stopped; flatline; code | The heart stops pumping, and chest compressions must start at once.
o | Organ failure | multiple organ failure; MODS; multiple organ dysfunction | Long low pressure can shut down several organs in turn.
m | Atelectasis | collapsed lung; lung atelectasis; ventilation-perfusion mismatch; V/Q mismatch; lung collapse; shunt; VQ mismatch | Air sacs on the lower side flatten, above all in horses on their backs.
z | Muscle twitching | twitching; myoclonus; muscle tremors; propofol twitching; tremors; fasciculations; muscle rigidity; opisthotonos; catalepsy; muscle spasms; stiffness | Propofol, alfaxalone and ketamine can all make limbs jerk or stiffen.
z | Laryngospasm | laryngeal spasm; larynx spasm | A cat's voice box may snap shut when it is touched, so it gets lidocaine first.
z | Bronchospasm | bronchoconstriction; asthma attack; airway constriction | Asthmatic cats are at special risk when the tube irritates the airway.
z | Nasal edema | nasal congestion; nasal swelling; nasopharyngeal edema | A horse's low-hanging head fills the nose, and horses cannot breathe by mouth.
z | Laryngeal edema | laryngeal swelling; upper airway swelling; airway swelling; airway edema; swollen airway; stridor; swollen throat | Rough or repeated intubation can puff up the throat.
o | Tongue swelling | swollen tongue; tongue injury; tongue necrosis; macroglossia | A tie or gag that squeezes too long can cut off its blood.
o | Laryngeal paralysis | arytenoid paralysis; bilateral laryngeal paralysis | It has blocked the airway of horses soon after they were extubated.
z | Blocked endotracheal tube | kinked endotracheal tube; mucus plug; kinked tube; obstructed endotracheal tube; plugged tube; clogged tube; tube obstruction | Dried mucus or a sharp neck bend can shut the only airway.
z | Endobronchial intubation | one-lung intubation; bronchial intubation; one lung intubation; tube too deep; mainstem intubation | A tube pushed too far ventilates only one lung.
z | Accidental extubation | extubation; tube dislodgement; premature extubation; disconnection; circuit disconnection; unplanned extubation; tube falls out | Turning a patient without unhooking the circuit can pull the tube.
z | Difficult intubation | failed intubation; cannot intubate; difficult airway; hard to intubate; intubation failure | Rabbits, guinea pigs and swollen bulldogs can defeat skilled hands.
z | Shock | hypovolemic shock; hypovolemia; low blood volume; circulatory shock | Too little volume and open vessels starve the tissues.
z | Anemia | hemodilution; low hematocrit; low PCV; dilutional anemia; decreased PCV | Fluids and a relaxed spleen lower the red cell count even without bleeding.
z | Splenic enlargement | splenomegaly; splenic sequestration; splenic engorgement; enlarged spleen; splenic congestion | Acepromazine and thiopental let the spleen soak up red cells.
z | Coagulopathy | clotting problem; poor clotting; bleeding disorder | Cold blood clots slowly, and so does diluted blood.
z | Injury in recovery | falling; trauma; falls; recovery injury; self-trauma; injury; injury during recovery; injury in recovery; falling off the table; dislocation; self trauma; fall; laceration | A groggy patient can tumble off a table or crash into a wall.
z | Dry eye | dry eyes; decreased tear production; reduced tear production; reduced tears; KCS; low tear production | Tear flow can stay low for a day, so lubricant is routine.
z | Tracheal irritation | tracheitis; sore throat; laryngitis; postoperative cough; coughing; cough; irritated throat; hoarseness; laryngeal damage; laryngeal trauma | A mild cough for a day or two after intubation is familiar to owners.
z | Fluid overload | volume overload; overhydration; excessive fluids; too much fluid; hypervolemia; pleural effusion; fluid in the chest | Small cats and hidden heart disease leave little room for error.
z | Colic | post-anesthetic colic; cecal impaction; postanesthetic colic; impaction colic; impaction | Horses may stop passing manure and develop a packed gut.
z | Loss of appetite | anorexia; inappetence; not eating; decreased appetite; off food | A skipped meal is common, but in rabbits it is a warning.
z | Diarrhea | loose stool; soft stool | Stress, drugs and a changed routine can loosen stools for a day.
z | Esophagitis | esophageal burn; reflux esophagitis; esophageal ulcer; esophageal inflammation | Acid left in the gullet burns it while the patient sleeps.
z | Air embolism | gas embolism; venous air embolism; air bubble; air in the vein | Air pulled into a vein can lock the heart's pump.
z | Stroke | ischemic stroke; cerebral infarction; brain infarct; cerebrovascular accident | A sudden loss of brain blood flow can explain one-sided signs on waking.
z | Myocardial ischemia | heart attack; myocardial infarction; cardiac ischemia; myocardial injury | Low oxygen, low pressure and a racing heart starve the muscle.
z | High potassium | hyperkalemia; elevated potassium | Greyhounds and big cats have had sudden rises under anesthesia.
z | Acidosis | metabolic acidosis; lactic acidosis; acidemia; high lactate | Poorly fed tissues make acid when blood flow falls.
z | High blood sugar | hyperglycemia; high glucose | Dexmedetomidine and xylazine block insulin for a while.
z | Low calcium | hypocalcemia; low ionized calcium | Citrate in transfused blood can bind it and weaken the heart.
z | Phlebitis | thrombophlebitis; vein inflammation; catheter complication; IV catheter complication; catheter problems; inflamed vein | A sore, ropy vein may follow a long-used catheter.
z | Pain on injection | injection pain; painful injection; stinging injection; propofol pain | Propofol and etomidate can sting as they enter a small vein.
z | Methemoglobinemia | methemoglobin; benzocaine; benzocaine toxicity; brown blood; benzocaine toxicosis | Benzocaine throat spray turned cat blood chocolate brown.
z | Urinary retention | unable to urinate; urine retention; full bladder; cannot urinate; overfull bladder | Opioids, above all in the spine, keep the bladder from emptying.
z | Hair not regrowing | hair regrowth failure; delayed hair regrowth; post-clipping alopecia; hair loss at the epidural site; hair not growing; hair loss; hair not growing back | The clipped patch over an epidural may stay bald for months.
z | Spinal cord injury | spinal cord damage; schiff-sherrington; spinal injury; cord damage | Relaxed muscles no longer guard an unstable spine during moving.
z | Increased intracranial pressure | raised intracranial pressure; high intracranial pressure; elevated intracranial pressure; brain herniation; cerebral edema; high ICP; brain swelling | High carbon dioxide widens brain vessels in a skull with no spare room.
z | Increased intraocular pressure | increased eye pressure; high intraocular pressure; high IOP; elevated intraocular pressure; glaucoma | Coughing, vomiting or a tight neck lead can threaten a fragile eye.
z | Ataxia | stumbling; wobbly; incoordination; drunk gait; wobbliness; cerebellar dysfunction | A drunken walk home is common after sedatives.
z | Drug interaction | drug interactions; drug-drug interaction | Two safe drugs may be unsafe together, so the medication list matters.
z | Compound A | compound A toxicity; sevoflurane breakdown product | Sevoflurane makes it in contact with some absorbents, and it harmed rat kidneys.
z | Dental damage | broken tooth; tooth damage; tooth fracture; broken teeth; chipped tooth; loose tooth; avulsed tooth | A laryngoscope or a hard bite on the tube can chip a tooth.
z | Foreign body aspiration | inhaled tube fragment; aspirated endotracheal tube; endotracheal tube foreign body; foreign body tube fragment; tooth aspiration; inhaled foreign body | Part of a tube, a tooth or a gauze can end up in the airway.
z | Retained throat pack | throat pack; forgotten gauze; retained gauze; forgotten throat pack | Gauze left in the throat chokes a patient once the tube is out.
o | Depressed newborns | fetal depression; neonatal depression; sleepy puppies; fetal hypoxia; fetal respiratory depression; neonatal respiratory depression; depressed puppies | Drugs given for a cesarean also reach the pups.
o | Resedation | renarcotization; recycling of opioids; renarcotisation; re-sedation; relapse into sedation; renarcosis | The reversal wears off first, and a darted animal goes down again.
o | Dart injury | darting injury; dart wound; dart trauma | A dart can break a bone or punch into the chest.
z | Limb swelling | edema; swelling; dependent edema; swollen leg; swollen paw; leg swelling | A tight tape or tie leaves a paw like a balloon.
z | Bruising | bruise; ecchymosis; petechiae | Fragile veins and hard surfaces both leave marks.
o | Propofol infusion syndrome | PRIS | Long propofol infusions can cause heart, muscle and acid problems.
z | Increased urination | diuresis; urination; polyuria; urine accident; urinating; urinary incontinence | Dexmedetomidine and xylazine make animals produce a flood of urine.
o | Oxygen toxicity | hyperoxia; oxygen poisoning | Many hours of nearly pure oxygen inflame the lungs.
z | Dehydration | fluid loss; fluid deficit; insensible losses | Open bellies and dry gas quietly remove water.
o | Loss of airway reflexes | loss of reflexes; loss of swallowing reflex; loss of gag reflex; loss of protective reflexes; dysphagia | Without a swallow or cough, spit and stomach fluid run into the lungs.
q | Blindness from a mouth gag | blindness; cortical blindness; blind cat; vision loss; loss of vision; temporary blindness; postanesthetic blindness; post-anesthetic blindness; post-anesthetic cortical blindness; central blindness; postanesthetic cortical blindness | Holding a cat's mouth wide open can pinch the artery that feeds its brain. In one study, 16 of 20 cats blind after anesthesia had had a mouth gag.
x | Unconsciousness | loss of consciousness; sleep; amnesia; sedation | Going to sleep is the goal, not a complication.
x | Analgesia | pain relief; numbness; anesthesia | Freedom from pain is what the drugs are for.
x | Muscle relaxation | relaxed muscles; relaxed jaw | Loose muscles are an expected and useful effect.
x | Intubation | endotracheal tube; IV catheter; intravenous catheter | Placing a tube or catheter is a routine safety step.
x | Staff injury | injury to staff; human exposure; waste gas exposure; waste gas; bite; needle stick; staff exposure | That harms the people in the room, not the animal under anesthesia.
`),
  prompt("amino-acid", "An amino acid", "The building blocks of protein, plus other amino acids found in the body, food, plants, toxins or medicines. Standard three-letter codes count, but single letters do not.", `
h | Lysine | l-lysine; lys | Pet owners know it from the powder once sold for sneezing cats.
h | Tryptophan | l-tryptophan; trp | Blamed every year for the nap after turkey dinner.
h | Arginine | l-arginine; arg | One meal without it can make a cat dangerously ill.
h | Glutamine | l-glutamine; gln | A favorite fuel of gut cells and of gym shakers.
p | Taurine | l-taurine; 2-aminoethanesulfonic acid | Cats go blind or into heart failure without it, though chemists call it a sulfonic acid.
m | Methionine | l-methionine; met; DL-methionine | The starting amino acid of protein building, and a urine acidifier in pets.
m | Leucine | l-leucine; leu | The strongest muscle-building signal among the branched-chain group.
m | Isoleucine | l-isoleucine; ile | Leucine's twin in weight, but bent in a different place.
m | Valine | l-valine; val | A branched-chain member that runs short in some sow diets.
m | Threonine | l-threonine; thr | Gut mucus is full of it, and pig feeds often add it.
m | Phenylalanine | l-phenylalanine; phe; DL-phenylalanine | Black cats need plenty of it to keep their coats from turning reddish.
m | Histidine | l-histidine; his | The body turns it into histamine, the itch messenger.
m | Glycine | gly; aminoacetic acid | The smallest of all, and every third link in collagen.
m | Alanine | l-alanine; ala | It carries nitrogen from muscle to liver, which gives the enzyme ALT its name.
m | Cysteine | l-cysteine; cys | Its sulfur bonds make hair, hoof and horn tough.
m | Tyrosine | l-tyrosine; tyr | The raw material for thyroid hormone, adrenaline and melanin.
m | Proline | l-proline; pro | It puts a kink in protein chains and fills collagen.
m | Serine | l-serine; ser | Many enzymes do their cutting with this one.
m | Glutamic acid | glutamate; l-glutamate; glu; l-glutamic acid; monosodium glutamate; MSG; glutamic | The brain's main go signal and the savory taste of broth.
m | Aspartic acid | aspartate; l-aspartate; asp; l-aspartic acid; aspartic | The enzyme AST on a blood panel is named for it.
m | Asparagine | l-asparagine; asn | Lymphoma cells beg for it, which is why asparaginase kills them.
z | GABA | gamma-aminobutyric acid; gamma aminobutyric acid; 4-aminobutyric acid | The brain's main brake, and the target system of many seizure drugs.
z | Ornithine | l-ornithine | Part of the urea cycle, which cats cannot run without a steady supply.
z | Citrulline | l-citrulline | Named for watermelon, and a blood marker of healthy gut lining.
z | Homocysteine | l-homocysteine; hcy | High levels in greyhounds and other dogs hint at low folate or B12.
z | Cystine | l-cystine | Two cysteines joined together that can form bladder stones in dogs.
z | Carnitine | l-carnitine; levocarnitine; acetyl-l-carnitine | Counted loosely as an amino acid, it ferries fat into the cell's furnace.
z | Theanine | l-theanine | The calming ingredient in green tea and in several pet chews.
z | Hydroxyproline | 4-hydroxyproline; hyp; trans-4-hydroxyproline | Found mostly in collagen, so it reveals how much a sausage contains.
z | Selenocysteine | sec; L-selenocysteine | Called the 21st amino acid, it carries selenium in key enzymes.
z | Branched-chain amino acid | BCAA; branched chain amino acids; BCAAs | The group name for leucine, isoleucine and valine.
z | Essential amino acid | essential amino acids; EAA; limiting amino acid | A category rather than one molecule, meaning that food must supply it.
z | SDMA | symmetric dimethylarginine; dimethylarginine | This altered arginine is an early kidney test in dogs and cats.
z | Thyroxine | T4; levothyroxine; l-thyroxine | Thyroid hormone is an amino acid loaded with iodine.
z | L-DOPA | levodopa; DOPA; dihydroxyphenylalanine; L-3,4-dihydroxyphenylalanine | A tyrosine product one step away from dopamine.
z | 5-HTP | 5-hydroxytryptophan; oxitriptan; hydroxytryptophan | Dogs that eat the sleep supplement can get serotonin poisoning.
z | Beta-alanine | b-alanine; 3-aminopropanoic acid | Muscle uses it to make carnosine, an acid buffer that racehorses hold in plenty.
z | N-acetylcysteine | acetylcysteine; NAC | A modified cysteine that rescues cats from acetaminophen.
z | Betaine | trimethylglycine; TMG; glycine betaine | Glycine with three extra methyl groups, named for sugar beets.
o | Pyrrolysine | pyl; l-pyrrolysine | Number 22, used by microbes that make methane.
o | Homoserine | l-homoserine | Serine with an extra carbon, used by bacteria and plants to make threonine.
o | Cystathionine | l-cystathionine | A stepping stone that carries sulfur from methionine to cysteine.
o | 3-Methylhistidine | methylhistidine; 1-methylhistidine; 3-methyl-histidine | It leaks out when muscle breaks down, so scientists measure it.
o | Gamma-carboxyglutamic acid | gla; gamma-carboxyglutamate; carboxyglutamic acid; carboxyglutamate | Clotting proteins need it, and rat poison stops it from forming.
o | Diaminopimelic acid | DAP; DAPA; meso-diaminopimelic acid | Found in bacterial walls, so nutritionists use it to track rumen microbes.
o | Aminolevulinic acid | delta-aminolevulinic acid; 5-aminolevulinic acid; delta aminolevulinic acid | The first step toward heme, and it builds up in lead poisoning.
o | Hypoglycin A | hypoglycin; methylenecyclopropylglycine; hypoglycine; MCPG | Box elder seeds carry it and can destroy a grazing horse's muscles.
o | Mimosine | leucenol; l-mimosine | A leucaena toxin that makes grazing animals lose their hair.
o | Indospicine | l-indospicine | Dogs in Australia have died from it after eating camel or horse meat.
o | Canavanine | l-canavanine | An arginine impostor found in raw jack beans and alfalfa sprouts.
o | S-methylcysteine sulfoxide | SMCO; s-methyl cysteine sulfoxide; s-propyl cysteine sulfoxide; methylcysteine sulfoxide; brassica anemia factor | Too much kale turns it into a chemical that bursts cattle red cells.
o | BMAA | beta-methylamino-l-alanine; beta-n-methylamino-l-alanine; methylaminoalanine | A toxin of cycads and blue-green algae suspected in nerve disease.
o | Domoic acid | domoate | Poisoned sea lions wash ashore after eating fish loaded with this algal toxin.
o | Djenkolic acid | jengkolic acid | Its needle-like crystals can block the kidneys after a meal of djenkol beans.
o | Penicillamine | d-penicillamine; cuprimine; dimethylcysteine | A sulfur amino acid that drags extra copper out of dogs.
o | Tranexamic acid | TXA | A synthetic lysine look-alike that keeps clots from dissolving.
o | Gabapentin |  | Built to resemble GABA, although it does not act on GABA receptors.
o | Glyphosate |  | The weed killer is a tweaked form of glycine.
o | Kynurenine | l-kynurenine | A breakdown product on the road from tryptophan to niacin.
o | Aminoisobutyric acid | AIB; 2-aminoisobutyric acid | Space rocks have delivered this one to Earth.
o | Hypotaurine |  | One step before taurine, on a pathway that runs weakly in cats.
o | PABA | para-aminobenzoic acid; 4-aminobenzoic acid; p-aminobenzoic acid | Sulfa drugs work by posing as this bacterial raw material.
o | Pyroglutamic acid | pyroglutamate; 5-oxoproline; oxoproline; pidolic acid | A glutamate curled into a ring, common at the ends of proteins.
o | Hypusine |  | A lysine rebuilt in place and needed for cells to divide.
o | Selenomethionine | l-selenomethionine | The main form of selenium in selenium yeast, with selenium in the place of sulfur.
o | Melphalan |  | This myeloma drug hides a cell poison inside a phenylalanine frame.
o | Argininosuccinic acid | argininosuccinate | The urea cycle makes it just before arginine.
o | Aminoadipic acid | 2-aminoadipic acid | It appears as the body takes lysine apart.
o | Desmosine | isodesmosine | It ties protein strands together in stretchy or tough tissue.
o | Phosphoserine | phosphotyrosine; phosphothreonine | Adding a phosphate group like this switches many proteins on or off.
o | Eflornithine | difluoromethylornithine; DFMO | An altered ornithine used in people against sleeping sickness.
z | Creatine | creatine monohydrate; phosphocreatine | Counted loosely, this gym favorite is described as a non-protein amino acid compound.
z | Hydroxylysine | 5-hydroxylysine; hyl | Collagen uses it as a hook for sugars and cross-links.
o | Asymmetric dimethylarginine | ADMA | SDMA's twin blocks nitric oxide and is studied in heart and kidney disease.
z | Triiodothyronine | T3; liothyronine; reverse T3; rT3 | The more active thyroid hormone, one iodine lighter than thyroxine.
o | Diiodotyrosine | iodotyrosine; monoiodotyrosine; DIT; MIT; iodinated tyrosine | Thyroid cells join two of these to build their hormone.
z | Dimethylglycine | DMG; n,n-dimethylglycine | Betaine becomes this after giving up one methyl group.
z | Sarcosine | n-methylglycine; methylglycine | Glycine with one methyl group, named from the Greek for flesh.
z | Nonessential amino acid | nonessential amino acids; non-essential amino acid; NEAA; dispensable amino acid | The body can build this kind for itself.
z | Conditionally essential amino acid | conditionally essential amino acids; semi-essential amino acid | Needed from food only at certain times, such as growth or illness.
o | Homoarginine | l-homoarginine | Arginine with one more carbon, found in grass pea.
o | Norleucine | l-norleucine; nle | Labs add it as a reference marker when they measure amino acids.
o | Norvaline | l-norvaline; nva | A straight-chain look-alike of valine sold in some workout powders.
o | Allothreonine | alloisoleucine; allo-threonine; allo-isoleucine | A version with one center flipped compared with the usual form.
o | Lanthionine | lysinoalanine; dehydroalanine; methyllanthionine | Heat and alkali form such cross-links in processed protein.
o | D-Amino acid | d-serine; d-alanine; d-aspartate; d-glutamate; d-amino acids; d-aspartic acid; d-methionine; d-glutamic acid; d-lysine | Mirror-image forms are rare in animals and common in bacteria.
o | Alliin | s-allylcysteine sulfoxide; s-allyl cysteine sulfoxide | Crushed garlic turns this odorless compound into pungent allicin.
o | ODAP | oxalyldiaminopropionic acid; lathyrus toxin; BOAA; beta-ODAP | A grass pea toxin that causes stiff, weak legs in people who live on the seeds.
o | Kainic acid | kainate | A seaweed compound once used against worms and now used to model seizures.
o | Ibotenic acid | ibotenate | The fly agaric toxin that can leave dogs drooling, twitching and comatose.
o | Quisqualic acid | quisqualate | It comes from seeds of the Rangoon creeper and excites nerve cells.
o | Azetidine-2-carboxylic acid | azetidine carboxylic acid; AZE; azetidine | A proline impostor found in lily of the valley and sugar beets.
o | Pipecolic acid | piperidine-2-carboxylic acid | Proline with a bigger ring, made when lysine breaks down.
o | Caramboxin |  | The star fruit toxin that causes seizures in people with failing kidneys.
o | Aminocaproic acid | epsilon-aminocaproic acid; EACA; amicar | Used in some retired greyhounds that ooze after surgery.
o | Pregabalin | bonqat; lyrica | A cat-approved form eases fear on the drive to the clinic.
o | Baclofen | lioresal | A muscle relaxant that acts on GABA-B receptors and is dangerous to pets.
o | Vigabatrin | gamma-vinyl GABA | An epilepsy drug that blocks the breakdown of GABA.
o | Glufosinate | phosphinothricin | A weed killer that imitates glutamate and blocks glutamine making.
o | Beta-aminoisobutyric acid | BAIBA | Muscle releases this one during exercise.
o | Alpha-aminobutyric acid | aminobutyric acid; homoalanine; 2-aminobutyric acid | GABA's cousin, with the nitrogen attached at the other end.
o | Isovaline |  | Best known from the Murchison meteorite.
o | Methylaminoisobutyric acid | MeAIB | A lab probe for one amino acid transport system.
o | Cysteic acid | cysteine sulfonic acid | Oxidized cysteine that shows up in bleached or sun-damaged hair.
o | Cysteine sulfinic acid | cysteinesulfinic acid | A stop on the way from cysteine to taurine.
o | Homotaurine | tramiprosate | A taurine with one extra carbon that was tested for Alzheimer's disease.
o | Anthranilic acid | 2-aminobenzoic acid | A ring-shaped step on the way to tryptophan in bacteria.
o | Saccharopine |  | Lysine and a glutamate piece joined together on the way to being burned.
o | Pyridinoline | deoxypyridinoline | A collagen cross-link that spills into urine when bone breaks down.
o | Formylmethionine | n-formylmethionine; fmet | Bacteria start their proteins with it, and white cells home in on it.
o | Methyldopa | alpha-methyldopa; aldomet; l-methyldopa | A blood pressure drug built on the frame of DOPA.
o | Azaserine |  | A Streptomyces product that blocks enzymes that use glutamine.
o | Acivicin |  | Another microbial mimic of glutamine, once tested against cancer.
o | Methionine sulfoximine | MSO; MSX | Bleached flour contained it and gave dogs running fits in the 1940s.
o | Ergothioneine |  | A sulfur-bearing histidine product that animals must get from fungi in food.
o | Statine |  | It helps the natural inhibitor pepstatin jam pepsin.
o | Trimethyllysine | n-trimethyllysine | The altered lysine from which the body makes carnitine.
o | Diaminobutyric acid | 2,4-diaminobutyric acid; DABA; diaminopropionic acid | A short lysine relative found in some bacteria and pea plants.
o | Ethionine |  | Methionine with a longer tail, used in labs to injure the liver.
o | Thyronine |  | The bare frame of thyroid hormone before iodine is counted.
z | S-adenosylmethionine | SAMe; SAM; SAM-e; ademetionine; denosyl | Methionine carrying an adenosine, and the body's main methyl donor.
q | Felinine | cat urine amino acid | Cats have an amino acid named for them. Tomcats pour it into their urine, where it breaks down into the smell that marks a doorway.
x | Glucosamine | MSM; urea; uric acid | It contains nitrogen or sulfur, but it is not classed as an amino acid.
x | Glutathione | aspartame; carnosine; anserine; peptide; dipeptide; insulin; tripeptide; amanitin | This is a chain of amino acids, not a single one.
x | Cytosine | adenine; guanine; thymine; uracil | That is a letter of DNA or RNA, easy to mix up with cysteine or threonine.
x | Thiamine | biotin; niacin; choline; vitamin b1; folic acid | That is a vitamin or a vitamin-like nutrient, not an amino acid.
x | Serotonin | dopamine; histamine; melatonin; epinephrine; adrenaline; tyramine; agmatine; norepinephrine; muscimol | It is an amine that has lost the acid part of an amino acid.
x | Collagen | keratin; albumin; protein; gelatin; casein; whey | That is a whole protein built from many amino acids.
x | Linoleic acid | omega-3; arachidonic acid; fatty acid; DHA; lactic acid; EPA; ascorbic acid; citric acid | It is an acid, but it has no amino group.
x | HMB | beta-hydroxy beta-methylbutyrate; methionine hydroxy analog; HMTBA; hydroxy acid | It has a hydroxyl group in the place of the amino group.
`),
  prompt("vet-record-abbreviation", "An abbreviation used in veterinary medical records or prescriptions", "Any short form a vet, tech or pharmacist might write in a chart, on a label or in an order, for any species. Names of organizations do not count.", `
h | BID | b.i.d.; twice a day; twice daily; bis in die; every 12 hours; q12h; q12; q 12 h; two times a day; BDS; BD | Found on more pill bottles than any other code.
h | SID | s.i.d.; qd; q.d.; q24h; q24; once a day; once daily; semel in die; every 24 hours; q 24 h | A veterinary habit that often puzzles human pharmacists.
h | PO | p.o.; by mouth; orally; per os; oral; given by mouth | Latin for by mouth, the route owners manage best.
h | IV | i.v.; intravenous; into the vein; intravenously | Straight into the vein, familiar from every hospital show.
h | Rx | prescription | The pharmacy sign comes from a Latin word meaning take.
p | ADR | ain't doing right; ain't doin' right; ain't doin right | The profession's favorite joke is also a real chart entry.
m | TID | t.i.d.; three times a day; three times daily; q8h; q8; every 8 hours; ter in die; q 8 h; TDS | Three doses a day is where owner cooperation starts to slip.
m | QID | q.i.d.; four times a day; four times daily; q6h; q6; every 6 hours; quater in die; q 6 h; QDS | Common for eye drops and unpopular with everyone.
m | PRN | p.r.n.; as needed; pro re nata; when needed | It leaves the timing to someone's judgment.
m | NPO | n.p.o.; nothing by mouth; nil per os; NBM; nil by mouth | The sign on the cage the night before surgery.
m | SQ | SC; subq; sub-q; subcutaneous; under the skin; subcut; subcutaneously; s/q; s/c | Loose scruff skin makes this the easy vaccine route.
m | IM | i.m.; intramuscular; into the muscle; intramuscularly | Into the muscle, and perhaps a sore spot tomorrow.
m | Dx | diagnosis; diagnoses | The box that everyone wants filled in quickly.
m | DDx | differential diagnosis; differentials; diff dx; ddx list; differential; differential diagnoses | The list of suspects, ideally longer than one.
m | Tx | treatment; trt | Two letters for everything done to help.
m | Hx | history; medical history; past history; PMH; past medical history | What the owner says, and half of every diagnosis.
m | Sx | surgery; symptoms | Usually surgery on a vet chart, but signs in some hospitals.
m | Fx | fracture; fractured | A broken bone in two keystrokes.
m | HBC | hit by car; RTA; road traffic accident; hit by a car | An emergency classic, called RTA in Britain.
m | BAR | bright, alert, and responsive; bright alert responsive | The best three letters at the top of an exam.
m | QAR | quiet, alert, and responsive; quiet alert responsive | A little subdued, perhaps only shy or sore.
m | WNL | within normal limits | Cynics say it stands for we never looked.
m | TPR | temperature, pulse, respiration; temperature pulse respiration | The three numbers every tech student learns first.
m | SOAP | subjective, objective, assessment, plan; subjective objective assessment plan; SOAP note | The four-part skeleton of a daily note.
m | CBC | complete blood count; FBC; full blood count; hemogram | A count of red cells, white cells and platelets.
m | UTI | urinary tract infection | Frequent squatting on walks starts this train of thought.
m | DSH | domestic shorthair; domestic short hair | How most cats are described when nobody knows the breed.
m | DLH | domestic longhair; domestic long hair | The fluffier label for a cat of no special breed.
m | FeLV | feline leukemia virus | One half of the blood test run on many new kittens.
m | FIV | feline immunodeficiency virus | The fighting tomcat's virus, passed on by deep bites.
m | V/D | vomiting and diarrhea; vomiting/diarrhea; V&D; NVD; N/V/D | Phone notes list both, often after a slashed zero for none.
m | GDV | gastric dilatation-volvulus; gastric dilatation volvulus; gastric dilation volvulus; gastric dilation and volvulus; gastric dilatation and volvulus | A deep-chested dog with dry heaves needs no longer note.
m | MM | mucous membranes; mucous membrane color; MMC; mucous membrane; mms | Gum color says a lot about blood flow in one glance.
m | CRT | capillary refill time | Press the gum, let go and count.
m | HR | heart rate; p | A resting cat at 200 may only be cross.
m | RR | respiratory rate; respiration rate; breaths per minute; brpm | Best counted before anyone touches the patient.
m | ECG | EKG; electrocardiogram; electrocardiography | Both spellings are right, and the K comes from German.
m | FNA | fine needle aspirate; fine needle aspiration; fine needle biopsy; FNAB | The quick poke that starts most lump discussions.
m | MN | M/N; male neutered; neutered male; castrated male; CM; MC; male castrated; NM; M/C; C/M | The signalment of a boy who has had his surgery.
m | FS | F/S; spayed female; female spayed; SF; S/F; FN; female neutered; neutered female; F/N | The matching code for a spayed girl.
m | MI | M/I; intact male; ME; male intact; male entire; entire male | An unneutered male in shorthand.
m | FI | F/I; intact female; FE; female intact; female entire; unspayed female; entire female | An unspayed female, which keeps pyometra on the list.
m | UA | U/A; urinalysis; urine analysis | A cup of urine that answers a dozen questions.
m | BP | blood pressure; SBP; systolic blood pressure; NIBP; noninvasive blood pressure; DBP; diastolic blood pressure | Old cats have it checked for the sake of eyes and kidneys.
m | BW | body weight; bloodwork; blood work; wt | It can mean weight or bloodwork, so context decides.
m | BCS | body condition score; BS | A nine-point scale that puts fat politely into a number.
m | CHF | congestive heart failure; heart failure | The pump is losing, so lungs or belly fill with fluid.
m | CKD | chronic kidney disease; CRF; chronic renal failure; CRD; chronic renal disease | The long goodbye of many old cats, formerly written CRF.
m | OHE | OVH; ovariohysterectomy; OVE; ovariectomy | A formal way to write spay.
m | IBD | inflammatory bowel disease | Easily confused with human IBS when read quickly.
m | PCV | packed cell volume; HCT; hematocrit; crit | One tiny spun tube tells how much red blood is left.
m | URI | upper respiratory infection; URTI; upper respiratory tract infection; FURTD | A sneezing shelter cat in three letters.
m | GI | gastrointestinal; GIT; gastrointestinal tract | Everything from mouth to tail.
m | STAT | statim | One of the few that gets shouted aloud.
m | CPR | cardiopulmonary resuscitation; CPCR; cardiopulmonary cerebral resuscitation | A box on the admission form that asks a hard question.
m | DNR | do not resuscitate; DNAR; do not attempt resuscitation | A decision to have in writing before it is needed.
m | PE | physical exam; physical examination; Px; pulmonary embolism | Usually the exam, though it can also mean a lung clot.
m | PTS | put to sleep; euthanasia; euth; humane euthanasia; EU | A gentle phrase kept short in a sad line.
m | DM | diabetes mellitus; degenerative myelopathy | Diabetes or a shepherd's spinal disease, depending on the page.
m | PU/PD | PUPD; polyuria polydipsia; polyuria/polydipsia; polyuria and polydipsia; increased drinking and urination | A four-letter door to a very long list of causes.
m | mg | milligram; milligrams; myasthenia gravis | A thousandth of a gram on a label, or myasthenia gravis in a neurology note.
m | mL | milliliter; milliliters | The safer way to write what many still call a cc.
m | OA | osteoarthritis; DJD; degenerative joint disease | The creaky truth behind many old dog slowdowns.
m | BUN | blood urea nitrogen | A kidney number that also climbs with a bleeding gut.
m | Vx | vaccine; vaccination; vacc; vaccinated; vaccinations | Reception writes it on every puppy booking.
m | Bx | biopsy; histopath | A piece of tissue sent off for the final word.
m | DVM | doctor of veterinary medicine; VMD; veterinariae medicinae doctor | University of Pennsylvania graduates put the letters in another order.
z | AS | left ear; auris sinistra; aortic stenosis; subaortic stenosis; SAS | Left ear on the drops, though heart doctors read it differently.
z | AD | right ear; auris dextra; atopic dermatitis; canine atopic dermatitis | Right ear, or an itchy allergic dog.
z | AU | both ears; auris utraque; each ear | Both ears, usually beside a yeast count.
z | OD | o.d.; right eye; oculus dexter; overdose | Right eye on the drops, but once misread as once daily.
z | OS | o.s.; left eye; oculus sinister | The left eye, from the word that also gave us sinister.
z | OU | o.u.; both eyes; oculus uterque; oculi uterque; each eye | Two eyes, one label.
z | EOD | QOD; q.o.d.; every other day; q48h; q48; every 48 hours; alternate days | Pharmacists dislike it because it can read as once a day.
z | AC | before meals; ante cibum; before food | Written for medicines that work best on an empty stomach.
o | PC | p.c.; after meals; post cibum; after food; with food | Written for medicines that upset an empty stomach.
z | HS | h.s.; at bedtime; hora somni; bedtime; QHS | The last dose of the day, from the Latin for the hour of sleep.
z | QH | q.h.; every hour; q1h; hourly | Orders for the sickest patients in the ward may read like this.
z | gtt | drop; drops; gutta; guttae; gt; gtts | Two t letters that count eye drops.
z | tab | tablet; tablets; tabs | Watch for a half or a quarter written beside it.
z | ad lib | ad libitum | Free access to hay or water, from the Latin for at pleasure.
z | Sig | signa; signetur; sig. | Tells the pharmacist what to print for the owner.
o | QS | q.s.; quantity sufficient; quantum sufficit; as much as is sufficient; sufficient quantity | Add enough to reach the volume, an instruction for compounders.
z | AM | morning; in the morning; every morning; qAM | The morning half of the pill box.
z | IP | i.p.; intraperitoneal; into the abdomen | Into the belly, a common route for tiny pocket pets.
z | IO | intraosseous; into the bone; intraosseously | The backup route when a kitten has no visible vein.
z | IN | intranasal; into the nose; intranasally | How one kennel cough vaccine goes in.
z | ID | intradermal; into the skin; infectious disease; identification; intradermally | Allergy testers raise little bumps this way.
o | IT | intrathecal; intratracheal; into the spinal canal; intratumoral | Ambiguous enough that careful people spell it out.
o | IA | intra-articular; into the joint; intra-arterial; intraarticular | The horse vet's route for a sore hock.
o | OTM | TM; oral transmucosal; transmucosal; buccal | Buprenorphine squirted in a cat's cheek made this one common.
z | PR | p.r.; per rectum; rectally; rectal; into the rectum | How diazepam gets into a seizing dog at home.
z | CRI | constant rate infusion; continuous rate infusion | A pump keeps pain relief level all night.
z | IVF | IV fluids; intravenous fluids; in vitro fertilization | A bag and a pump here, not a fertility clinic.
z | LRS | lactated ringer's solution; lactated ringers; lactated ringer's; hartmanns | The balanced fluid hanging from half the poles in the ward.
z | NaCl | sodium chloride; saline; normal saline; 0.9% NaCl; NSS | Table salt in water, in a bag with a price tag.
z | IVC | intravenous catheter; IV catheter; IVCs | A bandaged foreleg with a plug at the end.
z | NSAID | nonsteroidal anti-inflammatory drug; nonsteroidal anti-inflammatory; NSAIDs | Ask what else the dog is taking before adding one.
z | Abx | antibiotics; antibiotic; ABs | Something to prescribe thoughtfully and finish as directed.
z | CC | chief complaint; presenting complaint; c/c; reason for visit; cubic centimeter; cubic centimeters | The owner's worry in one line, unless it is a volume.
o | HPI | history of present illness; history of presenting illness | The story of this problem, not of the whole life.
z | NAF | no abnormal findings | A short way to say that all looked well.
z | R/O | RO; rule out; rule-out; rule outs | A suspect that the next test should clear or convict.
z | DOA | dead on arrival | Nothing could be done, and the chart is very short.
z | HWT | heartworm test | Checked once a year on a few drops of blood.
z | FVRCP | feline viral rhinotracheitis, calicivirus, panleukopenia; feline viral rhinotracheitis calicivirus panleukopenia; HCP | The core cat shot, and a mouthful when spelled out.
z | DHPP | DAPP; DA2PP; DHLPP; DHPPL; distemper combo; distemper, hepatitis, parvovirus, parainfluenza; distemper hepatitis parvovirus parainfluenza; distemper hepatitis parainfluenza parvovirus | The puppy shot goes by at least five spellings.
z | RV | rabies vaccine; rabies virus; rabies; right ventricle; rabies vaccination; RVV | A legal requirement tucked into two letters.
z | CPV | canine parvovirus; parvo; parvovirus; CPV-2 | A word every shelter dreads in one short code.
z | CDV | canine distemper virus; canine distemper; distemper | The virus behind gooey eyes and later twitching.
z | FIP | feline infectious peritonitis; FCoV; feline coronavirus | Nearly always fatal until antiviral drugs arrived.
z | HCM | hypertrophic cardiomyopathy; HOCM; hypertrophic obstructive cardiomyopathy | Thick heart muscle in a cat that may look perfectly well.
z | DCM | dilated cardiomyopathy | The Doberman's heart disease, and a pet food controversy.
z | MMVD | myxomatous mitral valve disease; MVD; mitral valve disease; DMVD; degenerative mitral valve disease; CVD; chronic valvular disease | The murmur of old Cavaliers and other small dogs.
z | PDA | patent ductus arteriosus | A vessel that should have closed at birth hums like a machine.
z | VSD | ventricular septal defect | A hole between the lower chambers, loudest when it is small.
z | HM | heart murmur; murmur | Usually followed by a grade out of six.
z | VPC | ventricular premature complex; PVC; premature ventricular contraction; ventricular premature complexes; ventricular premature contraction | A wide, early beat that makes the monitor beep.
z | AFib | atrial fibrillation; AF; a-fib | Sounds like shoes in a dryer and is common in giant dogs.
z | AVB | AV block; atrioventricular block; AV; atrioventricular | The spark stalls between the upper and lower heart.
z | NSR | normal sinus rhythm | The heartbeat everyone hopes to see on the screen.
z | IMHA | immune-mediated hemolytic anemia; AIHA; autoimmune hemolytic anemia | The immune system turns on its own red cells.
z | ITP | IMTP; IMT; immune-mediated thrombocytopenia; idiopathic thrombocytopenic purpura | Pinpoint bruises and hardly a platelet on the slide.
o | IMPA | immune-mediated polyarthritis; immune-mediated polyarthropathy | A feverish dog walking on eggshells may have it.
z | DIC | disseminated intravascular coagulation | Students know the darker version, death is coming.
z | CCL | cranial cruciate ligament; ACL; CrCL; anterior cruciate ligament; CCLR; cranial cruciate ligament rupture; CCLD; cranial cruciate ligament disease; RCCL | The dog version of a football knee.
z | TPLO | tibial plateau leveling osteotomy; tibial plateau levelling osteotomy | A costly operation that saws and turns the shin bone.
o | TTA | tibial tuberosity advancement | The rival knee surgery that moves the front of the shin.
z | FHO | femoral head ostectomy; femoral head and neck ostectomy; FHNE; femoral head and neck excision | Removing the ball of the hip sounds worse than it is.
z | THR | total hip replacement; THA; total hip arthroplasty | A metal and plastic hip for a big dog's worn one.
z | MPL | medial patellar luxation; luxating patella; patellar luxation; medial patella luxation | The kneecap slips inward, and small dogs skip a step.
z | IVDD | intervertebral disc disease; intervertebral disk disease; IVD; IVDE; intervertebral disc extrusion | The dachshund's four letters.
o | FCE | fibrocartilaginous embolism; FCEM; fibrocartilaginous embolic myelopathy | A yelp at play, then sudden one-sided weakness.
z | HD | hip dysplasia; CHD; canine hip dysplasia | A loose hip on the X-ray of a big young dog.
z | OCD | osteochondritis dissecans; osteochondrosis dissecans; OC; osteochondrosis | Loose joint cartilage here, not hand washing.
z | ROM | range of motion | Rehab notes track it one bend at a time.
z | RF, LF, RH, LH | right front; LF; left front; RH; right hind; LH; left hind; right forelimb; left forelimb; right hindlimb; left hindlimb; right hind limb; left hind limb; right pelvic limb; left pelvic limb; right thoracic limb; left thoracic limb; RPL; RTL; LTL; RF | Four corners of the animal, two letters each.
z | NWB | non-weight-bearing; NWBL; non-weight-bearing lameness | The leg is carried, not merely sore.
z | rDVM | referring veterinarian; referring vet; pDVM; primary care veterinarian; primary veterinarian | The family vet, as written by a specialty hospital.
z | RVT | registered veterinary technician | California, Texas and others use this version of the title.
z | DACVIM, DACVS and other board letters | ACVIM; DACVS; DACVECC; DACVR; DACVO; DACVD; diplomate of the american college of veterinary internal medicine; DACVAA; DABVP; diplomate of the american college of veterinary surgeons; DACVIM; DACT; DACVP; DACVB; DAVDC | A long tail of letters marks a board-certified specialist.
z | OE | otitis externa | Floppy-eared spaniels come back often with this one.
z | KCS | keratoconjunctivitis sicca | Sticky green eyes that simply lack tears.
z | STT | schirmer tear test | A paper strip, one minute, and a number in millimeters.
z | PLR | pupillary light reflex; pupillary light response | Shine a light and watch both pupils.
o | PRA | progressive retinal atrophy; PRCD; progressive rod-cone degeneration | An inherited night blindness that slowly takes the day too.
o | SARDS | sudden acquired retinal degeneration syndrome; SARD; sudden acquired retinal degeneration | Blind within days, yet the back of the eye looks normal.
z | FUO | fever of unknown origin; PUO; pyrexia of unknown origin; FUD; fever of undetermined origin | An honest admission after days of tests.
z | PLN | protein-losing nephropathy; peripheral lymph nodes; peripheral lymph node | A leaking kidney on the lab page, or the lymph nodes on the exam page.
o | PLE | protein-losing enteropathy | Albumin escapes through the gut wall.
z | EPI | exocrine pancreatic insufficiency; epinephrine | A starving shepherd with huge stools, or a crash cart drug.
o | cPL | cPLI; Spec cPL; canine pancreatic lipase; PLI; pancreatic lipase immunoreactivity; fPL; feline pancreatic lipase; fPLI | Ordered when a schnauzer raids the holiday ham.
z | HGE | hemorrhagic gastroenteritis; AHDS; acute hemorrhagic diarrhea syndrome | Raspberry jam stool, now renamed by the specialists.
z | FB | foreign body; GIFB; gastrointestinal foreign body; LFB; linear foreign body | Socks, corn cobs and hair ties all end up under this.
z | LSA | lymphosarcoma; lymphoma | The older name for lymphoma lives on in its code.
z | HSA | hemangiosarcoma | A bleeding spleen in a golden retriever brings it to mind.
z | OSA | osteosarcoma | Bone cancer, usually written beside a giant breed.
z | MCT | mast cell tumor | The lump that swells and shrinks from one day to the next.
z | SCC | squamous cell carcinoma; somatic cell count | A cancer to a cat vet and a milk number to a dairy vet.
z | TCC | transitional cell carcinoma; UC; urothelial carcinoma | Bladder cancer, with Scottish terriers at the front of the line.
z | STS | soft tissue sarcoma | A lump with roots that calls for a wide cut.
o | Mets | metastasis; metastases; met check | The reason chest films come before big cancer surgery.
z | AKI | acute kidney injury; ARF; acute renal failure | Lilies, grapes and antifreeze bring these three letters.
z | Creat | creatinine; crea; cr | Read beside BUN, and low in dogs with little muscle.
z | SDMA | symmetric dimethylarginine | The newer kidney marker that may rise early.
z | ALT | alanine aminotransferase; SGPT | It leaks from injured liver cells in dogs and cats.
z | ALP | alkaline phosphatase; ALKP; SAP; alk phos | Steroids send this enzyme soaring in dogs.
z | Tbili | total bilirubin; bili; bilirubin; TBIL; T bili | A yellow patient explains this number before the lab does.
z | BG | blood glucose; blood sugar; glucose; glu | The number an insulin-treated cat lives by, checked with one drop.
z | DKA | diabetic ketoacidosis | Diabetes that has turned sour and needs intensive care.
z | TP | total protein; TPP; total plasma protein | Read from a drop on the refractometer.
z | T4 | thyroxine; total T4; TT4; fT4; free T4 | One letter and a number that sorts racing cats from sluggish dogs.
z | HAC | hyperadrenocorticism; PDH; pituitary-dependent hyperadrenocorticism | Cushing's disease dressed up for the chart.
o | LDDST | low-dose dexamethasone suppression test; LDDS | An all-day blood test for a pot-bellied dog.
z | USG | urine specific gravity; SG; specific gravity | One drop shows whether kidneys can still concentrate.
o | UPC | urine protein-creatinine ratio; urine protein creatinine ratio; UPCR; urine protein to creatinine ratio | It measures how much protein the kidneys let slip.
z | C&S | C/S; culture and sensitivity; culture and susceptibility; UCS | Lab time that tells which antibiotic should work.
o | MRSP | methicillin-resistant staphylococcus pseudintermedius | Gloves on, since the skin infection resists the usual pills.
z | US | U/S; ultrasound; AUS; abdominal ultrasound | Expect a shaved, gel-smeared belly.
z | AFAST | FAST; FAST scan; focused assessment with sonography for trauma; abdominal focused assessment with sonography for trauma | A quick hunt for free fluid in an emergency.
z | CXR | chest x-ray; thoracic radiographs; chest radiographs; TXR; chest films | Three views is the usual order.
z | VD | ventrodorsal; ventral-dorsal; ventral dorsal | The patient lies on its back with the beam coming from the belly.
z | CT | computed tomography; CAT; computerized tomography | A cat scan, and yes, the joke is worn out.
z | MRI | magnetic resonance imaging; MR scan | The slow, loud scan neurologists prefer.
z | CSF | cerebrospinal fluid; CSF tap | Clear fluid drawn with a very steady hand.
z | CNS | central nervous system | Neurologists start by saying where the trouble sits.
z | CP | conscious proprioception; proprioception; proprioceptive deficits | Turn the paw over and see how soon the dog rights it.
o | DPP | deep pain perception; deep pain; DP; deep pain positive; deep pain negative | The toe pinch that tells a paralyzed dog's odds.
z | CN | cranial nerve; cranial nerves | Followed by a Roman numeral from one to twelve.
o | GME | granulomatous meningoencephalomyelitis | An immune brain disease of small dogs that a biopsy can prove.
z | ETCO2 | end-tidal carbon dioxide; end-tidal CO2; EtCO2 | The best single check that the breathing tube is in the right place.
z | SpO2 | oxygen saturation; pulse ox; pulse oximetry; pulse oximeter; SO2; peripheral oxygen saturation | The clip on the tongue reports it.
z | ETT | ET tube; endotracheal tube; ET; endotracheal | The breathing tube, sized by weight, then by feel.
z | IPPV | PPV; intermittent positive pressure ventilation; positive pressure ventilation | Someone or something is squeezing the bag.
z | MAP | mean arterial pressure; mean blood pressure | The pressure figure anesthetists guard most closely.
z | ASA | american society of anesthesiologists | A one-to-five risk grade that shares its letters with aspirin.
z | O2 | oxygen; oxygen therapy; supplemental oxygen | The first order for any patient that arrives blue.
z | GA | general anesthesia | Two letters for the whole business of sleep and tubes.
z | LDA | left displaced abomasum; left displacement of the abomasum | A ping on a cow's left side writes this for you.
z | BRD | bovine respiratory disease; BRDC | The feedlot's most expensive three letters.
z | BVD | bovine viral diarrhea; BVDV; bovine viral diarrhea virus | A gut and womb virus that hides in the herd through infected calves.
o | CMT | california mastitis test | A paddle, a purple liquid, and gel where there should be milk.
z | EPM | equine protozoal myeloencephalitis | The opossum's gift to the wobbly horse.
z | EIA | equine infectious anemia; coggins; coggins test | The virus behind the Coggins paper.
z | EHV | equine herpesvirus; EHV-1; EHV-4 | Cough, abortion and wobbling all come from this virus family.
z | EMS | equine metabolic syndrome | A cresty neck, touchy feet and too much insulin.
o | EIPH | exercise-induced pulmonary hemorrhage | Lasix is given before races because of it.
o | RAO | recurrent airway obstruction; SEA | Older names for equine asthma that remain in many files.
z | NGT | NG tube; nasogastric tube; NG; nasogastric | A colicky horse meets it before anything else.
o | EWT | EWT/WNV; eastern western tetanus; eastern and western encephalomyelitis and tetanus | The spring shot at the barn, all in one syringe.
z | COHAT | comprehensive oral health assessment and treatment; prophy | A dental cleaning's grown-up name.
o | FORL | feline odontoclastic resorptive lesion; FORLs; ORL | An older code for cat teeth that dissolve themselves.
z | S/R | suture removal; SR | The quick happy visit ten to fourteen days later.
z | E-collar | elizabethan collar; EC; e collar | The cone of shame in polite form.
z | R&A | resection and anastomosis; intestinal resection and anastomosis | A dead piece of bowel comes out and the ends are joined.
z | SSI | surgical site infection | The weekly rounds statistic no surgeon wants to raise.
z | O | client; owners; owner | Half of a phone log concerns this person.
o | LM | LMOM; left message; LVM; left voicemail | Phone tag leaves a long trail in the record.
z | QOL | quality of life; HRQOL | The hardest talk in the building begins with it.
z | TGH | to go home | Good news in three letters for medicines and patients alike.
z | RTC | return to clinic; recheck; rck | See you in two weeks.
z | VCPR | veterinarian-client-patient relationship; veterinary-client-patient relationship; veterinarian client patient relationship | The legal bond required before any prescription.
o | VFD | veterinary feed directive | A vet must sign it before certain drugs go into livestock feed.
o | CVI | certificate of veterinary inspection | Paperwork for crossing state lines with a horse.
z | OTC | over the counter; over-the-counter | Bought without a prescription, and often not mentioned until asked.
o | EDUD | eating, drinking, urinating, defecating; eating drinking urinating defecating; E/D/U/D; eating and drinking; E/D | Overnight nurses log these four things for every patient.
z | EENT | eyes, ears, nose, throat; eyes ears nose throat; HEENT; ENT; ear nose throat; EENMT | The exam template starts at the front and walks backward.
o | H/L | heart and lungs | One stethoscope covers both.
o | MS | musculoskeletal; M/S; ortho; mental status | Bones and muscles in a box on the exam form.
z | PT | prothrombin time; physical therapy; patient | A clotting time that rises first with rat bait, or physical therapy in rehab.
o | BMBT | buccal mucosal bleeding time | A tiny lip cut and a stopwatch before a Doberman's surgery.
z | vWD | von willebrand disease; vWF; von willebrand factor | The Doberman's bleeding trait has an odd lowercase letter.
z | FFP | fresh frozen plasma | Yellow bags that bring clotting factors to a poisoned dog.
z | RBC | red blood cell; red blood cells | The oxygen carriers, counted by the million.
z | WBC | white blood cell; white blood cells | The defense force, up in infection and down with parvo.
z | PLT | platelet; platelets; plts; platelet count | Cats' tend to clump and fool the machine.
o | HPF | high power field | How many you see through the strong lens.
z | Chem | chemistry; chemistry panel; biochemistry; chem panel; biochem | The tube that follows the blood count to the analyzer.
z | Lytes | electrolytes; magnesium | The salts of the blood, checked together before surgery.
o | ABG | arterial blood gas; blood gas | Oxygen, acid and carbon dioxide from one small syringe of artery blood.
z | mEq | milliequivalent; milliequivalents; mEq/L | Potassium is ordered in these, very carefully.
z | FAD | flea allergy dermatitis; FBH; flea bite hypersensitivity | A bald rump in August is the giveaway.
o | CAFR | cutaneous adverse food reaction; AFR; adverse food reaction; FA | Diagnosed by weeks of a boring diet.
o | DTM | dermatophyte test medium; dermatophyte test media | Plucked hairs on an orange gel that may turn red.
o | EGC | eosinophilic granuloma complex; eosinophilic granuloma | Fat lips and raw plaques in itchy cats.
z | SLE | systemic lupus erythematosus | The great imitator, suspected more often than proven.
z | BOAS | brachycephalic obstructive airway syndrome; BAS; brachycephalic airway syndrome; BAOS; brachycephalic airway obstruction syndrome | Snorting pug charts open with it.
z | Lar par | laryngeal paralysis; LP; GOLPP; geriatric onset laryngeal paralysis polyneuropathy; larpar | An old Labrador with a raspy pant on a hot day.
o | CIRDC | canine infectious respiratory disease complex; CIRD; canine infectious respiratory disease; ITB; infectious tracheobronchitis | Kennel cough for people who like precision.
o | ARDS | acute respiratory distress syndrome; ALI; acute lung injury; NCPE; noncardiogenic pulmonary edema | Lungs flooded by severe inflammation rather than by the heart.
o | SIRS | systemic inflammatory response syndrome | Fever, fast heart and odd white cells add up to this.
z | ICU | intensive care unit | Where the beeping never stops.
o | TBI | traumatic brain injury | Raise the head, watch the pupils, and score again in an hour.
z | PSS | portosystemic shunt; EHPSS; extrahepatic portosystemic shunt; IHPSS; intrahepatic portosystemic shunt | A vein that skips the liver leaves a stunted, spacey pup.
o | HL | hepatic lipidosis; FHL; feline hepatic lipidosis | A fat cat that stops eating is at real risk.
z | FLUTD | feline lower urinary tract disease; FUS; feline urologic syndrome | Stress and sore bladders share this cat label.
z | UO | urethral obstruction; urinary obstruction; urinary tract obstruction | A male cat who cannot pee is an emergency.
o | UCath | urinary catheter; u-cath; ucath | A thin tube that must stay put in an unwilling patient.
z | RER | resting energy requirement | Feeding math starts from this number.
o | TPN | total parenteral nutrition; parenteral nutrition | Food through a vein when the gut is out of service.
o | E-tube | esophagostomy tube | A feeding tube in the neck that cats tolerate surprisingly well.
z | O&P | ova and parasites; ova and parasite; fecal; fecal float | A hunt for eggs under the microscope.
o | FEC | fecal egg count | Goat and horse people count eggs before reaching for dewormer.
z | 4DX | 4Dx snap; tick panel; heartworm lyme ehrlichia anaplasma test | A few drops of blood check for heartworm and three tick infections.
o | PCR | polymerase chain reaction | It copies tiny bits of germ DNA until they can be seen.
o | RMSF | rocky mountain spotted fever | A tick fever found far beyond the Rockies.
o | Dt | due to; d/t; 2/2; secondary to; b/c | Two letters that claim to know the cause.
z | s/p | status post | It means the operation is already behind the patient.
z | Bilat | bilateral; bilaterally; b/l | Symmetry matters, so both sides get a mention.
o | Incr | increased; inc | Usually written as an arrow that points up.
z | w/ | with; c; w; cum | Old charts used a c with a line on top.
z | BAL | bronchoalveolar lavage; bal wash | Salt water goes into the lung and comes back with cells to study.
z | tsp | teaspoon; teaspoons | About 5 milliliters, although kitchen spoons vary.
o | HTS | hypertonic saline; HSS | A small, very salty bag for shock or a swollen brain.
o | MIC | minimum inhibitory concentration | The smallest drug level that stops a germ in the lab.
o | HYPP | hyperkalemic periodic paralysis | A Quarter Horse muscle disorder that goes back to one famous sire.
o | HOD | hypertrophic osteodystrophy | Feverish puppies of giant breeds with sore bones near the joints.
o | UAP | ununited anconeal process | Three letters for one chip in a shepherd's elbow.
o | SRMA | steroid-responsive meningitis-arteritis; steroid responsive meningitis arteritis | A young beagle or boxer with fever and a rigid neck.
o | DDSP | dorsal displacement of the soft palate | A gurgling racehorse fades near the wire.
o | DSLD | degenerative suspensory ligament desmitis; ESPA | Peruvian Pasos whose fetlocks slowly sink.
o | SIBO | small intestinal bacterial overgrowth | Too many bacteria in the upper gut, a label used less now.
o | MDR1 | multidrug resistance gene; ABCB1; multidrug resistance 1 | The collie gene that makes some common drugs risky.
o | EUA | exam under anesthesia; examination under anesthesia | Used when the patient will not open its mouth politely.
o | IRIS | international renal interest society; IRIS stage | Stages one to four of kidney disease, from a society's scheme.
o | OP | organophosphate; organophosphate toxicosis | A poison code in one hospital and a blank stare in the next.
o | MDB | minimum database; min database; min data | The basic lab tests run before anything clever.
o | HypoA | hypoadrenocorticism | The sick dog that perks up after steroids and salt water.
z | ISO | isoflurane; inhalant | The usual gas on the anesthesia sheet.
o | MAC | minimum alveolar concentration | The gas level at which half of patients hold still.
z | PPID | pituitary pars intermedia dysfunction | An old horse whose winter coat never sheds.
z | UMN | upper motor neuron | Stiff legs with brisk reflexes point here.
o | ELDU | extra-label drug use | Using a drug in a way that its label does not describe, within legal limits.
o | ELISA | enzyme-linked immunosorbent assay; enzyme linked immunosorbent assay | The color-change chemistry inside many clinic snap tests.
z | FHV | feline herpesvirus; FHV-1; FVR; feline viral rhinotracheitis | The weepy-eye virus that most infected cats carry for life.
z | FCV | feline calicivirus; calicivirus; calici | Mouth ulcers and sneezing in a cat bring this virus to mind.
z | FPV | feline panleukopenia; panleuk; feline panleukopenia virus; panleukopenia | The cat version of parvo, feared in kitten rooms.
o | GFR | glomerular filtration rate | The true measure of kidney filtering, though few clinics test it directly.
z | Alb | albumin | The protein that keeps fluid inside vessels.
o | A:G ratio | A/G ratio; AGR; albumin to globulin ratio; albumin globulin ratio | A low one adds suspicion of FIP in a sick young cat.
z | IOP | intraocular pressure | High in glaucoma and low in uveitis.
z | ACTH | ACTH stim; ACTH stimulation test; adrenocorticotropic hormone | Blood is drawn before and after a hormone shot to test the adrenals.
o | UCCR | urine cortisol creatinine ratio; urine cortisol to creatinine ratio | Urine caught at home helps to rule out Cushing's disease.
o | WDT | withdrawal time; withdrawal | The waiting period between the last dose and milk or meat sale.
o | FCGS | feline chronic gingivostomatitis | A mouth so sore that pulling the teeth may be the best option.
o | TLI | trypsin-like immunoreactivity | A low result means that the pancreas makes too few enzymes.
z | HE | hepatic encephalopathy | Toxins that the liver should clear fog the brain.
o | PTA | prior to arrival | It marks what was given or happened before the patient came in.
z | Pre-op | preoperative; preop | Bloodwork, fasting and a consent form belong to this stage.
o | ACT | activated clotting time | A warmed tube is tilted until the blood sets.
o | PF | pemphigus foliaceus | Crusts on the face, ears and feet from a misdirected immune system.
o | PEG | percutaneous endoscopic gastrostomy; G-tube; gastrostomy tube; PEG tube | A feeding tube placed through the body wall with help from a scope.
m | V+ | vomiting; v; vom | A plus sign after the letter means that it happened.
m | D+ | diarrhea; d; dia | Often paired with a stool score from one to seven.
m | C/S/V/D | CSVD; coughing, sneezing, vomiting, diarrhea; coughing sneezing vomiting diarrhea | Four questions for the phone, all answered with one crossed-out zero.
m | VS | vital signs | Some charts use this in place of listing each number.
m | DMH | domestic medium hair; domestic mediumhair | Neither sleek nor fluffy, this cat falls in between.
z | BPM | beats per minute | The unit after a heart rate, and sometimes a breathing rate.
z | SRR | sleeping respiratory rate; RRR; resting respiratory rate | Owners count it at home to catch heart failure early.
m | kg | kilogram; kilograms | Nearly every dose starts from this unit.
z | lb | lbs | Divide by 2.2, and always write which unit you used.
z | mcg | microgram; micrograms; ug | Written this way because a handwritten Greek letter looks like an m.
z | g | gram; grams; gm | A thousand milligrams, or roughly a quarter teaspoon of sugar.
z | mg/kg | milligrams per kilogram; mpk | The usual way to write how strong a dose is.
o | dL | deciliter; mg/dL; milligrams per deciliter | A tenth of a liter, seen after American glucose results.
o | mcL | microliter; uL | Blood cells are counted in this tiny volume.
z | ASAP | as soon as possible | Quick, but still a step below an emergency.
z | Q4H | q4; every 4 hours; q.4h. | A long night for whoever is on treatments.
z | Q2H | q2; every 2 hours | Often seen on orders for turning a patient that cannot stand.
z | q | quaque | This one letter means every and starts many dosing codes.
z | cap | capsule; caps; capsules | The form that bitter powders hide in.
z | PM | evening; in the evening; qPM; every evening; post meridiem; postmortem; post mortem | Evening on a label, but a necropsy in a pathology note.
o | SL | sublingual; under the tongue | One route for drugs that the gut would destroy.
z | CVC | central venous catheter; caudal vena cava; central line | A long line into a big vein, or the vein itself on a scan.
z | NSF | no significant findings; NSAF; no significant abnormal findings; NSFO; no significant finding | An exam or a report with nothing that matters.
z | NAD | no abnormalities detected; no abnormality detected; no acute distress; no apparent distress | It may describe normal findings or a calm patient.
z | HW | heartworm; HWD; heartworm disease | The mosquito-borne worm behind a yearly blood test.
z | HWP | heartworm prevention; heartworm preventive; heartworm preventative | The monthly dose that owners forget in winter.
z | HWN | heartworm negative | The result everybody hopes for.
z | MR | mitral regurgitation | Blood leaks backward through the left valve and makes a murmur.
o | TR | tricuspid regurgitation; tooth resorption | A leaking right heart valve, or a cat tooth that is dissolving.
o | ASD | atrial septal defect | A gap between the two upper heart chambers.
z | PS | pulmonic stenosis | A narrow valve in bulldogs that may be opened with a balloon.
o | PRAA | persistent right aortic arch | A ring of vessels that squeezes a puppy's gullet at weaning.
z | SVT | supraventricular tachycardia | A run of fast beats that starts above the ventricles.
o | VHS | vertebral heart score; vertebral heart scale | The heart measured in backbones on a chest film.
o | RSA | respiratory sinus arrhythmia; sinus arrhythmia | A dog's pulse that speeds up with each breath in is normal.
z | LPL | lateral patellar luxation | The kneecap slips outward, more often in big dogs.
o | PROM | passive range of motion | Somebody else bends the joint while the patient rests.
z | WB | weight bearing | How the patient uses the leg on its first steps after surgery.
z | TTWB | toe-touching weight bearing; toe-touching | The paw taps the ground but carries almost nothing.
z | LVT | licensed veterinary technician; LVMT; licensed veterinary medical technician | The title used in New York, Virginia and several other states.
z | CVT | certified veterinary technician | The title used in Colorado, Pennsylvania and some other states.
o | VTS | veterinary technician specialist | A technician who has passed an academy's exam in one field.
o | RVN | registered veterinary nurse | The British title for a qualified nurse.
m | BVSc | BVMS; BVetMed; MRCVS; bachelor of veterinary science | A vet degree from Britain, Australia or India rather than the United States.
z | OM | otitis media | Infection behind the eardrum may tilt the head.
o | OI | otitis interna | When the inner ear is involved, balance goes too.
z | PERRL | PERRLA; pupils equal, round, and reactive to light; pupils equal round reactive to light | Five or six letters that say the pupils look and act right.
z | LN | lymph node; lymph nodes; LNs; PLNs | Felt at the jaw, shoulder and knee on each exam.
z | AST | aspartate aminotransferase; SGOT | It rises with muscle damage as well as liver damage.
z | GGT | gamma-glutamyl transferase | Useful for bile trouble and for checking colostrum in calves.
z | BGC | blood glucose curve | A day of tiny blood drops shows how the insulin is doing.
o | CGM | continuous glucose monitor; continuous glucose monitoring; FGMS; libre | A stick-on sensor that spares a cat a day of needles.
o | NPH | neutral protamine hagedorn; isophane insulin | An intermediate-acting insulin used a lot in dogs.
o | PZI | protamine zinc insulin | A long-acting insulin with a label for cats.
z | TS | total solids | The refractometer reads all dissolved solids, which is close to protein.
z | PCV/TS | packed cell volume and total solids; PCV/TP | Two answers from one glass tube in five minutes.
z | TSH | thyroid-stimulating hormone | High in many, but not all, truly hypothyroid dogs.
o | T3 | triiodothyronine | The active thyroid hormone, less useful as a test than its parent.
o | HDDST | HDDS; high-dose dexamethasone suppression test | The stronger version once used to sort out types of Cushing's.
z | MRSA | methicillin-resistant staphylococcus aureus | The staph better known from human hospitals can reach horses and pets.
o | MDR | multidrug-resistant; MDRO; multidrug-resistant organism | A bug that shrugs off three or more drug classes.
z | Echo | echocardiogram; echocardiography | A moving picture of the valves and walls.
o | TFAST | thoracic focused assessment with sonography for trauma | The chest version looks for air or fluid around the lungs.
o | POCUS | point-of-care ultrasound | A quick scan by the cage instead of a full study.
z | Rads | radiographs; x-ray; XR; x-rays; xrays | Slang from the old name for the films.
z | AXR | abdominal x-ray; abdominal radiographs; abdominal radiograph | A belly film for the dog that ate a sock.
z | DV | dorsoventral | The beam enters at the back, kinder to a patient struggling for air.
z | Lat | lateral; right lateral; left lateral; RL; LL | The patient lies on its side for this one.
o | AP | anterior-posterior; craniocaudal; CrCd; CdCr; caudocranial | The front-to-back view of a leg.
o | PNS | peripheral nervous system | All the wiring outside the brain and spinal cord.
o | LOC | loss of consciousness; level of consciousness | It can mean a faint or a grade of alertness, so context matters.
o | MUO | MUE; meningoencephalitis of unknown origin; meningoencephalitis of unknown etiology; meningoencephalomyelitis of unknown etiology; MUA | The honest name for brain inflammation without a biopsy.
o | NME | necrotizing meningoencephalitis | Once called pug dog encephalitis.
o | CO2 | carbon dioxide | The gas a patient must breathe out, tracked during surgery.
o | FiO2 | fraction of inspired oxygen | Room air is 21 percent, and a cage can double that.
o | TIVA | total intravenous anesthesia | Sleep kept up through a drip instead of gas.
z | RDA | right displaced abomasum; right displacement of the abomasum | On this side it can twist, which makes it an emergency.
z | DA | displaced abomasum | A cow's fourth stomach fills with gas and floats out of place.
o | IBR | infectious bovine rhinotracheitis | Red nose in cattle is caused by a herpesvirus.
o | BRSV | bovine respiratory syncytial virus | A lung virus that hits calves hard.
o | PI | persistently infected | A calf infected before birth sheds BVD virus for life.
o | EHM | equine herpesvirus myeloencephalopathy | The neurologic form that can close a show barn overnight.
o | IAD | inflammatory airway disease | An older name for mild equine asthma in young racehorses.
z | COPD | chronic obstructive pulmonary disease | An outdated label for heaves in horses.
o | EEE | eastern equine encephalitis; eastern equine encephalomyelitis | A mosquito virus that kills most horses that show signs.
o | WNV | west nile virus | Birds carry it, mosquitoes pass it on, and horses stumble.
o | WEE | western equine encephalitis; western equine encephalomyelitis | The western cousin has become very rare.
z | PD | periodontal disease; polydipsia | Graded one to four in a dental chart, though it also means thirst.
z | PU | perineal urethrostomy; polyuria | Surgery for a cat that keeps blocking, or simply too much urine.
z | Ex lap | exploratory laparotomy; XL; exlap; exploratory | Opening the belly to look when images do not settle it.
z | CB | call back; LMTCB; left message to call back; callback | A reminder that the owner is waiting by the phone.
o | TC | telephone call; T/C; phone call to owner | Marks a talk that did not take place in the exam room.
z | DC | discontinue; d/c; discharge; discharged | Risky, since it can mean stop the drug or send the patient home.
z | FU | f/u; follow-up; follow up | A plan to look again instead of hoping.
z | BM | bowel movement | Post-op notes wait eagerly for the first one.
o | CV | cardiovascular; cardio | The heart line of a body system exam.
o | Resp | respiratory; respiration | The lungs line of the exam, or the breathing rate.
z | PTT | aPTT; activated partial thromboplastin time; partial thromboplastin time | A clotting test for the intrinsic path.
o | Coags | coagulation panel; coag; coagulation profile | The tubes drawn before a biopsy when a bleed is feared.
z | pRBC | pRBCs; packed red blood cells; packed cells | Red cells without most of the plasma.
o | FWB | fresh whole blood; whole blood | Straight from a donor, with working platelets.
z | Hgb | hemoglobin; hb | About a third of the hematocrit number.
z | MCV | mean corpuscular volume | Small cells hint at a liver shunt or iron loss.
o | MCHC | mean corpuscular hemoglobin concentration; MCH; mean corpuscular hemoglobin | It says how pale the red cells are.
z | Retic | reticulocyte; reticulocytes; retics; reticulocyte count | Young red cells prove that the marrow is answering.
o | NRBC | nucleated red blood cell; nucleated red blood cells | Red cells that left the marrow too soon.
o | PMN | polymorphonuclear; polymorphonuclear cell; polymorph | A long word for a cell with a lobed nucleus.
z | Neut | neutrophil; neutrophils; neuts; segs; bands; seg | First at the scene of a bacterial infection.
o | Diff | differential count; white cell differential | A hundred white cells sorted by hand on a slide.
o | LPF | low power field | The wide view used to count casts in urine.
o | TNTC | too numerous to count | When there are so many cells that nobody bothers.
z | Na | sodium | Low together with high potassium, it suggests Addison's.
z | K | potassium | The one that stops the heart of a blocked cat.
z | Cl | chloride; corpus luteum | Chloride on a lab panel, corpus luteum in a cow, or caseous lymphadenitis in a goat.
z | Ca | calcium; iCa; ionized calcium; cancer; carcinoma | An element on the lab page or cancer in the history.
z | Phos | phosphorus; phosphate | It climbs as kidneys fail.
o | VBG | venous blood gas | Easier to draw than an artery and often good enough.
o | HCO3 | bicarbonate; bicarb; TCO2 | The body's main acid buffer.
o | BE | base excess; base deficit | A calculated figure for acid trouble that is not from the lungs.
z | Lac | lactate | High when tissues are short of blood, as in a twisted stomach.
o | AG | anion gap; antigen | A sum that hints at hidden acids, such as from antifreeze.
z | IU | international unit; international units; units; U | A slip with this one is why insulin orders spell out units.
o | mmol | millimole; mmol/L; millimoles | European glucose results use it.
z | mmHg | millimeters of mercury | The unit behind each blood pressure and eye pressure.
o | mOsm | milliosmole; milliosmoles | It measures how concentrated a fluid is.
o | DLE | discoid lupus erythematosus | A dog's nose loses its color and cobblestones.
o | RD | respiratory distress; resp distress; SOB; shortness of breath; dyspnea | Oxygen first and questions later.
o | MODS | multiple organ dysfunction syndrome; MOF; multiple organ failure | Two or more organs falter in a critical patient.
z | ER | emergency room; emergency | Where the family vet sends you after closing time.
z | ECC | emergency and critical care; CCU; critical care unit | The specialty that runs on coffee and calm.
o | HT | head trauma; hyperthyroid; hyperthyroidism | A knock on the skull, or a thyroid cat in some clinics.
o | MGCS | modified glasgow coma scale; GCS; glasgow coma scale | A brain score from three to eighteen.
o | ICP | intracranial pressure | When it climbs, blood pressure rises and the heart slows.
z | FIC | feline idiopathic cystitis; feline interstitial cystitis | The stress bladder of cats, diagnosed by ruling out the rest.
z | UOP | urine output | Measured in milliliters per kilogram per hour.
o | MER | maintenance energy requirement; DER; daily energy requirement | What the pet needs on a normal day at home.
z | kcal | kilocalorie; kilocalories | Printed on each bag of pet food in tiny type.
o | PPN | partial parenteral nutrition; peripheral parenteral nutrition | A weaker vein feed that covers part of the need.
z | NOPS | no ova or parasites seen; NPS; no parasites seen; no ova parasites seen | Good news from the fecal lab.
o | EPG | eggs per gram | The number that a horse's worm count is given in.
o | FECRT | fecal egg count reduction test | It shows whether the dewormer still works.
z | mo | month; months; m/o; month old | Used for kittens and for rechecks.
z | wk | week; weeks; wo; week old; wks | Puppy vaccines are planned in these.
z | min | minute; minutes; mins | Used after CPR times and recheck pressures.
z | YO | y/o; year old; years old; yr; yrs; year | Every case presentation starts with an age.
z | Post-op | postoperative; postop | The stretch when pain and appetite are watched.
z | L | left | One wrong letter here can mean the wrong leg.
z | R | right | A circled one points to the patient's own right, not yours.
o | Uni | unilateral; unilat | Only one side is affected.
o | Decr | decreased; dec; decrease | Usually written as an arrow that points down.
o | Approx | approximately | Used when the owner is guessing.
o | Mod | moderate | The middle grade between mild and marked.
z | w/o | without; sine; s | The Latin version is an s with a bar over it.
o | TTW | transtracheal wash | A needle through the windpipe samples a horse's lungs.
o | ETW | endotracheal wash; endotracheal tube wash; tracheal wash | Saline through a sterile tube fetches cells from the airway.
z | tbsp | tablespoon; tablespoons | Three teaspoons, or about 15 milliliters.
z | oz | ounce; ounces | It may measure weight or volume, which causes mix-ups.
o | PSSM | polysaccharide storage myopathy | A Quarter Horse and draft muscle disease in which sugar is stored wrongly.
o | Pano | panosteitis | Shifting leg pain in a growing shepherd.
z | ED | elbow dysplasia | A group name for several faults in one joint.
o | FCP | fragmented coronoid process; FMCP; fragmented medial coronoid process; MCD; medial coronoid disease | A chip on the inside of a young Labrador's elbow.
o | CE | chronic enteropathy; ARE; antibiotic-responsive enteropathy; ARD; antibiotic-responsive diarrhea; FRE; food-responsive enteropathy | Gut trouble of three weeks or more, sorted by what makes it better.
o | AR | anticoagulant rodenticide; anticoagulant rodenticide toxicosis | Rat bait that lets a dog bleed several days later.
o | Tox | toxicity; toxin | Short for poisoning on an emergency board.
z | LMN | lower motor neuron | Limp legs with weak reflexes point here.
o | IFA | indirect fluorescent antibody; immunofluorescence assay | Glowing antibodies on a slide, used in tick and EPM tests.
o | Sevo | sevoflurane | The faster and less smelly gas.
z | Glob | globulin; globulins | High in a cat with FIP or long-lasting infection.
z | TVT | transmissible venereal tumor; CTVT | A dog tumor that spreads by mating.
o | SLO | symmetric lupoid onychodystrophy; symmetrical lupoid onychodystrophy | A healthy dog starts losing one claw after another.
z | D5W | dextrose 5% in water; 5% dextrose in water; dextrose | Sugar water that leaves free water behind.
z | KCl | potassium chloride | Added to fluid bags, but never pushed fast.
o | RTG | ready to go | Meds are filled and the patient is waiting for its ride.
o | AMA | against medical advice | Written when an owner takes a sick pet home anyway.
z | susp | suspension | Shake it before each dose.
z | oint | ointment; ung; unguentum | Greasy medicine for eyes and skin.
z | disp | dispense | It tells the pharmacy how many to hand over.
z | c/o | complains of; complaining of | Borrowed from human charts, since pets rarely complain in words.
o | Ab | antibody; antibodies; abdomen | An immune protein in the lab, or the belly in an exam.
o | NMF | no masses felt; no masses found | A note about a belly that felt soft and ordinary.
z | GERD | gastroesophageal reflux disease; GER; gastroesophageal reflux | Heartburn in a dog that gulps and licks at night.
o | HO | hypertrophic osteopathy; HPO | New bone on the legs caused by a mass in the chest.
z | CDS | cognitive dysfunction syndrome; CD; CCD; canine cognitive dysfunction; cognitive dysfunction | An old dog that is lost in its own kitchen.
o | ANA | antinuclear antibody; antinuclear antibodies | A blood test for lupus that needs careful reading.
z | CK | creatine kinase; CPK; creatine phosphokinase | A muscle enzyme that soars when a horse ties up.
o | LRT | lower respiratory tract; LRTI; lower respiratory tract infection | The airway below the voice box.
z | AI | artificial insemination | How most dairy calves get their start.
o | PG | prostaglandin; PGF2a; pregnant | A shot that brings cows into heat, or a note that one is in calf.
o | GnRH | gonadotropin-releasing hormone | The first shot in many cattle breeding schedules.
z | TMR | total mixed ration | Every bite of a dairy cow's dinner is meant to be the same.
o | DIM | days in milk | A dairy cow's calendar starts at calving.
o | RP | retained placenta; RFM; retained fetal membranes | Checked in fresh cows a day after calving.
o | MF | milk fever | A down cow just after calving gets this on the board.
z | IR | insulin resistance; insulin resistant | Insulin is there, but the tissues hardly listen.
z | TB | thoroughbred; tuberculosis | A racehorse breed, or a disease cattle are tested for.
o | NEFA | nonesterified fatty acids; non-esterified fatty acids | High before calving, it warns that a cow is burning fat.
o | BHB | beta-hydroxybutyrate; BHBA; ketones | The ketone that cow-side meters read.
z | NE | norepinephrine; nasoesophageal; NE tube; nasoesophageal tube | A pressure-raising drug or a thin feeding tube.
z | TMS | trimethoprim sulfa; SMZ; SMZ-TMP; TMP-SMX; sulfamethoxazole trimethoprim; trimethoprim-sulfa | A sulfa combination known to all horse owners.
o | NKA | no known allergies; NKDA; no known drug allergies | One line that prevents a dangerous repeat.
o | EtOH | alcohol; ethanol; ethyl alcohol | Rubbed on skin, or raided from the liquor cabinet.
z | LA | large animal | Barns, boots and long sleeves.
z | SA | small animal | Mostly dogs and cats.
o | NMB | neuromuscular blocker; neuromuscular blockade; new methylene blue | A paralyzing drug in surgery or a blue stain in the lab.
o | MMM | masticatory muscle myositis | A dog that cannot open its own jaw.
o | TECA | total ear canal ablation; TECA-LBO; TECA-BO; total ear canal ablation and lateral bulla osteotomy | The last resort for an ear ruined by infection.
o | DMB | dry matter basis; DM basis; dry matter | It lets you compare canned food with kibble fairly.
o | NR | no refills; no response; nonresponsive | It sits at the end of a prescription, or by a failed reflex.
z | FBO | foreign body obstruction | The corn cob has stopped moving.
o | BAER | brainstem auditory evoked response | The hearing test for Dalmatian puppies.
z | GSD | german shepherd dog; german shepherd | A big-eared regular on the hip list.
z | Lab | labrador retriever; labrador; laboratory | A yellow dog, or the room with the analyzers.
o | BLV | bovine leukemia virus; bovine leukosis virus | A widespread cattle virus that only sometimes causes tumors.
o | CAE | caprine arthritis encephalitis; CAEV; caprine arthritis encephalitis virus | A goat virus passed on in milk that swells the knees.
o | PRRS | porcine reproductive and respiratory syndrome; PRRSV | The costliest virus in American pig barns.
o | DI | diabetes insipidus; CDI; NDI | Buckets of urine as pale as water, with normal sugar.
o | PTH | parathyroid hormone; PTHrP; parathyroid hormone-related protein | Drawn when calcium is high and nobody knows why.
o | PBFD | psittacine beak and feather disease; psittacine beak and feather | A circovirus that ruins a parrot's plumage.
o | DOCP | desoxycorticosterone pivalate; percorten; zycortal | The monthly shot for Addison's dogs.
o | MLV | modified live virus; modified live vaccine | A weakened vaccine that is not meant for pregnant animals.
o | EMG | electromyography; electromyogram | Needles listen to muscles at rest.
o | CVP | central venous pressure | It reflects the pressure of blood coming back to the heart.
z | OR | operating room; OT; operating theater | Cap and mask from this door on.
z | ATE | aortic thromboembolism; FATE; feline aortic thromboembolism; saddle thrombus | A cat with cold, painful back legs and no pulse there.
o | PTX | pneumothorax; pneumo | Air around the lungs after a fall or a fight.
o | PTE | pulmonary thromboembolism | A clot in the lung after sudden, puzzling breathlessness.
z | FeLV/FIV | FIV/FeLV; combo test; feline combo test; retroviral test | One small test looks for both cat retroviruses.
z | Pred | prednisone; prednisolone | The steroid that makes dogs drink, pee and raid the trash.
z | Dex | dexamethasone; dexdomitor; dexmedetomidine; dex SP | A strong steroid in one hospital and a sedative in another.
z | Ace | acepromazine; ACP | A tranquilizer that brings the third eyelid up.
o | Torb | torbugesic; butorphanol; torbutrol | A mild opioid that is also a good cough stopper.
o | Bup | buprenorphine; buprenex | Cat owners squirt it into the cheek.
o | Hydro | hydromorphone; hydrocodone | A strong opioid that often makes dogs vomit.
o | KBr | potassium bromide | An old seizure drug that takes months to level out.
o | PB | phenobarbital; phenobarb; pheno | Seizure control that needs regular blood checks.
o | GBP | gabapentin; gaba | Given before the visit so that the cat arrives mellow.
o | EPO | erythropoietin; darbepoetin | The kidney hormone that tells marrow to make red cells.
o | ICH | infectious canine hepatitis; CAV; canine adenovirus; CAV-1; CAV-2 | Vaccine has made this liver virus and its blue eye rare.
o | CCV | canine coronavirus; canine enteric coronavirus | A mostly mild gut virus of puppies.
o | CIV | canine influenza virus; canine influenza; CIV H3N2 | Dog flu that sweeps through boarding kennels.
o | Lepto | leptospirosis; L4 | A wildlife urine bug that harms the liver and kidneys.
o | Bord | bordetella; bordetella bronchiseptica; kennel cough vaccine | The cough vaccine that boarding kennels ask for.
o | FMD | foot-and-mouth disease; FMDV; foot and mouth disease | Three letters that could shut down cattle trade.
o | h | hour; hours; hrs | Latin hora gives the last letter of q12h.
o | CLA | caseous lymphadenitis | Contagious abscesses beneath the jaw or skin of sheep and goats.
o | FME | full mouth extraction; FMX; full mouth extractions; full mouth x-rays; FMR; full mouth radiographs | Every tooth comes out, which helps some cats with raging gums.
q | BDLD | big dog little dog; big dog, little dog; big dog little dog attack | It stands for big dog, little dog. Four letters tell the emergency room to look past two small punctures for crushed tissue underneath.
x | LOL | laughing out loud; BRB; OMG; BTW; TTYL | Text slang does not belong in a medical record.
x | AVMA | AAHA; AKC; ASPCA; USDA; FDA; CDC; AAEP; CFA; AAFCO; EPA; DEA; WOAH; OFA; american veterinary medical association; american animal hospital association; american kennel club | That is an organization, not a charting abbreviation.
x | FAQ | RSVP; ETA; DIY; TGIF; frequently asked questions | An everyday abbreviation with no special use in a medical chart.
`),
];
