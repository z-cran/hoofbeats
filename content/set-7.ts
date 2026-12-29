// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set7 = [
  prompt("dog-hair-loss-cause", "A cause of hair loss in dogs", "Patchy or widespread, itchy or not. Inherited conditions, infections, drugs and self-trauma all count.", `
h | Fleas | flea; flea infestation; flea bites; ctenocephalides | The first thing most people check, since dogs scratch and chew the coat away.
h | Allergies | allergy; allergic dermatitis; allergic skin disease; hypersensitivity; allergic; hypersensitivity dermatitis; skin allergies; skin allergy; allergic alopecia | An everyday reason dogs scratch, lick and lose hair, so nearly everyone says it.
h | Mange | mites; mite infestation; mite | The classic parasitic cause, and the word owners reach for first.
h | Ringworm | dermatophytosis; dermatophyte; dermatophytes; microsporum; microsporum canis; trichophyton; tinea; fungal infection; fungal skin infection; fungus; fungal; kerion | The best-known skin infection that leaves round bald patches.
p | Cushing's disease | hyperadrenocorticism; cushings; cushingoid; HAC; hypercortisolism; hypercortisolemia; pituitary dependent hyperadrenocorticism; PDH; adrenal tumor; adrenal gland tumor; pituitary tumor; high cortisol; excess cortisol; adrenal disease; hyperadrenalism; pituitary disease; canine cushings | The textbook endocrine answer: a potbellied dog with a thin, symmetrical coat.
m | Hypothyroidism | low thyroid; underactive thyroid; thyroid disease; thyroid; thyroiditis; lymphocytic thyroiditis; hypothyroid | A core endocrine cause, remembered for the bald "rat tail" and a dull coat.
m | Demodectic mange | demodex; demodicosis; demodex canis; demodex mites; red mange; demodex injai; demodectic mites; follicular mange; demodectic alopecia | Well known in puppies, whose patchy bald spots often start on the face and forelegs.
m | Sarcoptic mange | scabies; sarcoptes; sarcoptes scabiei; canine scabies; sarcoptic mites | Familiar to clinicians, though the intense itch comes to mind before the hair loss.
m | Flea allergy dermatitis | FAD; flea allergy; flea bite hypersensitivity; flea bite allergy; flea saliva allergy | Common knowledge in practice, with hair loss centered on the rump and tail base.
m | Atopic dermatitis | atopy; environmental allergies; environmental allergy; seasonal allergies; canine atopic dermatitis; pollen allergy; house dust mite allergy; inhalant allergy; CAD | A routine diagnosis, but people think of itching first and hair loss second.
m | Food allergy | food allergies; cutaneous adverse food reaction; adverse food reaction; food hypersensitivity; food intolerance; food | A standard item on the itchy dog list, less often named for bald patches.
m | Alopecia X | black skin disease; hair cycle arrest; growth hormone responsive alopecia; castration responsive alopecia; adrenal sex hormone imbalance; adult onset growth hormone deficiency; pseudo cushings; hyposomatotropism | Well known through Pomeranians and other plush-coated breeds with dark, bald trunks.
m | Pyoderma | bacterial skin infection; skin infection; staph infection; staphylococcus; staph; bacterial folliculitis; folliculitis; superficial pyoderma; deep pyoderma; staphylococcus pseudintermedius; bacterial infection; staph pyoderma; furunculosis; impetigo; bacterial dermatitis; bacterial pyoderma; infection; dermatitis; hair follicle infection; infected skin; bacteria; canine acne; acne | Bacterial folliculitis gives a moth-eaten coat, which clinicians see often.
m | Hot spot | hot spots; acute moist dermatitis; pyotraumatic dermatitis; moist dermatitis | Seen every summer, though many think of the wet sore more than the lost hair.
m | Overgrooming | licking; excessive licking; excessive grooming; over grooming; self trauma; scratching; chewing; itching; pruritus; itch; compulsive licking; self mutilation; barbering; OCD; obsessive compulsive disorder; compulsive disorder | Licking and scratching break hairs off, a simple mechanism that is easy to name.
m | Stress | anxiety; boredom; behavioral; behavioral problem; psychogenic alopecia; separation anxiety | Owners suggest it often, usually meaning a dog that licks from anxiety.
m | Normal shedding | shedding; molting; blowing coat; seasonal shedding; excessive shedding; shedding undercoat | Everyone has seen it, but it thins the coat rather than leaving true bald patches.
m | Yeast dermatitis | malassezia; yeast infection; yeast; malassezia dermatitis; malassezia pachydermatis | Greasy, smelly, thinning skin is familiar, usually as a complication of allergy.
m | Hormonal imbalance | endocrine disease; endocrinopathy; endocrine disorder; hormones; hormonal; endocrine alopecia | A sensible general answer that covers several specific endocrine diseases.
m | Genetics | genetic; hereditary; inherited; breed; hereditary alopecia; genetic disease; breed predisposition; inherited alopecia; congenital; genetic alopecia; breed related alopecia | A broad answer that covers the many breed-linked coat disorders.
m | Parasites | parasite; ectoparasites; external parasites | A general answer; most players name the flea or mite instead.
m | Poor nutrition | malnutrition; nutritional deficiency; protein deficiency; poor diet; starvation; diet; fatty acid deficiency; essential fatty acid deficiency; vitamin deficiency; protein malnutrition; biotin deficiency; copper deficiency | Easy to reason out because hair is mostly protein, but uncommon on complete diets.
z | Seasonal flank alopecia | flank alopecia; canine recurrent flank alopecia; cyclic flank alopecia; recurrent flank alopecia; CRFA | Known to those who see Boxers and Airedales with matching bald flanks each winter.
z | Color dilution alopecia | CDA; color mutant alopecia; blue doberman syndrome; colour dilution alopecia; dilute coat color; blue coat color; blue dog alopecia; color dilute alopecia; dilute alopecia | Tied to blue and fawn coats, so it comes to mind mainly with Dobermans.
z | Pattern baldness | canine pattern baldness; pattern alopecia; canine pattern alopecia; bald thigh syndrome; pinnal alopecia; dachshund pinnal alopecia | A breed quirk of Dachshunds and similar short-coated dogs that is easy to overlook.
z | Follicular dysplasia | hair follicle dysplasia | A biopsy term for abnormal follicles that general lists often leave out.
z | Sebaceous adenitis | SA; granulomatous sebaceous adenitis; inflammation of the sebaceous glands | Remembered by those who see Standard Poodles and Akitas with scaly, thinning coats.
z | Sertoli cell tumor | testicular tumor; estrogen secreting tumor; testicular cancer; testicular neoplasia; feminizing syndrome; cryptorchid testicular tumor; sertoli tumor; testicular mass; retained testicle; cryptorchidism; sertoli cell neoplasia; tumor of the testicle | A favorite exam link: a testicular tumor makes estrogen and the coat falls out.
z | Hyperestrogenism | estrogen excess; excess estrogen; high estrogen; ovarian cyst; ovarian cysts; sex hormone imbalance; sex hormone dermatosis; ovarian tumor; granulosa cell tumor; estrogen; ovarian remnant; estrogen toxicity | Fewer people think of ovarian cysts or estrogen excess than of the thyroid.
z | Chemotherapy | chemo; doxorubicin; chemotherapy induced alopecia; adriamycin; cytotoxic drugs | Obvious in people, but most dogs keep their coats unless the hair grows continuously, as in Poodles.
z | Radiation therapy | radiation; radiotherapy; radiation dermatitis; radiation burn | Hair loss in the treated field is expected, but few dogs receive radiation.
z | Steroids | glucocorticoids; prednisone; corticosteroids; steroid injection; iatrogenic cushings; iatrogenic hyperadrenocorticism; topical steroids; triamcinolone; long term steroid use; steroid use; prednisolone; betamethasone; dexamethasone | Iatrogenic Cushing's thins the coat, though people think of steroids as the treatment.
z | Lice | louse; pediculosis; trichodectes; linognathus; trichodectes canis; linognathus setosus | Uncommon on well-kept dogs, so it trails fleas and mites.
z | Cheyletiellosis | cheyletiella; walking dandruff; cheyletiella mites; cheyletiella yasguri | Walking dandruff is remembered for scale more than for hair loss.
z | Chiggers | chigger; harvest mites; harvest mite; trombiculosis; trombiculiasis; trombicula | A seasonal, regional mite problem that many clinics never see.
z | Ear mites | otodectes; otodectes cynotis; ear mite | Head and ear scratching rubs hair away, but the ears get all the attention.
z | Tick bite | ticks; tick; tick bites | Can leave a small bald spot, which people rarely count as hair loss.
z | Contact dermatitis | contact allergy; irritant contact dermatitis; chemical irritation; allergic contact dermatitis; contact hypersensitivity; shampoo; harsh shampoo | Affects sparsely haired skin, so it is a less obvious cause of baldness.
z | Pressure sore | pressure sores; bed sore; bed sores; decubital ulcer; elbow callus; callus; decubitus ulcer; pressure; hygroma; calluses | Elbow calluses are bald and common, yet people forget they count.
z | Friction | rubbing; collar; tight collar; harness; poorly fitting collar; collar rub; harness rub; rubbing from collar; kennel rub; crate rubbing | A tight collar or harness wears hair away, an easy cause to miss in plain sight.
z | Lick granuloma | acral lick dermatitis; acral lick granuloma; ALD | Known for the thick, hairless plaque on the lower leg of a dog that keeps licking.
z | Scarring | scar; scar tissue; scars; cicatricial alopecia; scarring alopecia | Destroyed follicles never regrow hair, a simple mechanism few people name.
z | Trauma | wound; wounds; injury; bite wound; bite wounds; hair pulling; traumatic alopecia; bites | Wounds and their scars are so obvious that few players think to type them.
z | Burns | burn; thermal burn; scald; chemical burn; heating pad burn; sunburn; sun damage; solar dermatitis | Heating pads and scalds destroy follicles, but this rarely tops a skin list.
z | Post-clipping alopecia | clipping; shaving; surgical clip; post clip alopecia; post shaving alopecia; grooming; clipper burn; hair cut; haircut | Groomers know it: a shaved plush coat may take many months to return.
z | Pregnancy or lactation | pregnancy; lactation; nursing; whelping; postpartum; postpartum shedding; pregnant; telogen defluxion after whelping; false pregnancy | Breeders know the coat drop after whelping better than clinicians do.
z | Telogen effluvium | telogen defluxion; effluvium; severe illness; systemic illness; fever; illness; chronic illness; systemic disease | Follicles reset together after severe illness, and the hair falls weeks later.
z | Alopecia areata | | Famous in people but rare in dogs, where immune cells attack the hair bulb.
z | Autoimmune disease | autoimmune; immune mediated disease; immune-mediated skin disease; autoimmune skin disease; autoimmune disorder; immune mediated alopecia; immune mediated dermatitis; immune mediated | A fair general answer that covers pemphigus, lupus and others.
z | Pemphigus foliaceus | pemphigus; PF | Remembered for facial crusts and pustules, with hair loss as a side effect.
z | Lupus | systemic lupus erythematosus; SLE; cutaneous lupus erythematosus; cutaneous lupus; lupus erythematosus | Usually linked with a sore, depigmented nose rather than a thin coat.
z | Cutaneous lymphoma | mycosis fungoides; epitheliotropic lymphoma; cutaneous T cell lymphoma; CTCL; cutaneous epitheliotropic lymphoma; skin lymphoma; epitheliotropic T cell lymphoma; lymphoma | An uncommon cancer that can look like stubborn allergy in an older dog.
z | Skin cancer | cancer; neoplasia; skin tumor; tumor; mast cell tumor; mastocytoma; tumors; squamous cell carcinoma; histiocytoma; cutaneous neoplasia; skin mass; malignancy | A tumor can replace the hair above it, but people expect a lump, not a bald patch.
z | Insect bites | insect bite; fly strike; insect bite hypersensitivity; mosquito bites; fly bites; stable flies; bug bites; insect sting | Fly-bitten ear tips lose hair, though this is mostly an outdoor-dog problem.
z | Leishmaniasis | leishmania; leishmaniosis; leishmania infantum | Routine in the Mediterranean, where hair loss around the eyes raises suspicion.
z | Seborrhea | seborrheic dermatitis; keratinization disorder; primary seborrhea | Known for flakes and grease, with hair loss a lesser feature.
z | Zinc-responsive dermatosis | zinc deficiency; zinc responsive dermatitis | Linked with Huskies and Malamutes that crust and lose hair around the eyes.
z | Diabetes mellitus | diabetes | A poor coat can accompany it, but thirst and weight loss dominate.
z | Old age | aging; age; senile alopecia; senior | Coats do thin with age, though most vets look for a disease first.
z | Injection site reaction | injection; injection site alopecia; post injection panniculitis; injection reaction | A small bald spot can follow a shot, which is easy to forget.
z | Drug reaction | adverse drug reaction; medication reaction; drug eruption; medication; cutaneous drug reaction; medications; drug side effect | Reactions vary so widely that hair loss is seldom the first one named.
z | Congenital hypotrichosis | hypotrichosis; congenital alopecia; ectodermal dysplasia; x-linked ectodermal dysplasia; ectodermal defect | Puppies born with sparse coats are uncommon outside certain lines.
z | Hairless breed | chinese crested; xoloitzcuintli; mexican hairless; american hairless terrier; being a hairless breed; peruvian inca orchid; FOXI3 mutation; xolo; hairless breeds | A clever answer: these dogs carry a FOXI3 variant and are bred to be bald.
z | Stud tail | tail gland hyperplasia; supracaudal gland hyperplasia; preen gland hyperplasia; violet gland hyperplasia | An overactive scent gland leaves a greasy bald oval on top of the tail.
z | Skin fold dermatitis | intertrigo; skin fold infection; lip fold dermatitis; tail fold dermatitis | Damp folds lose hair to rubbing and infection, but people notice the smell first.
z | Spot-on product reaction | topical flea product; flea medication; flea medication reaction; spot-on; topical flea medication; flea drops | A bald patch can appear exactly where the flea drops were applied.
z | Overbathing | over bathing; bathing too much; too many baths; dry skin | Stripping the oils dries the skin, though this is more often blamed than proven.
z | Spay coat | spaying; neutering; spay; neuter; post-spay coat change | Neutering tends to change coat texture more than cause bald spots.
o | Dermatomyositis | familial canine dermatomyositis | Largely a disease of Collies and Shelties, with scarring on the face and tail tip.
o | Black hair follicle dysplasia | black hair follicular dysplasia; BHFD | Only the black patches of the coat are lost, which few people have seen.
o | Rabies vaccine panniculitis | rabies vaccine; vaccine reaction; rabies vaccine vasculitis; rabies vaccine induced vasculitis; vaccination; rabies vaccine alopecia; post rabies vaccination alopecia; vaccine | A bald patch can appear months after the shot, so the link is often missed.
o | Vasculitis | cutaneous vasculitis; ischemic dermatopathy; ear margin vasculitis | Poor blood supply kills follicles, a mechanism mostly dermatologists consider.
o | Juvenile cellulitis | puppy strangles; canine juvenile cellulitis; juvenile sterile granulomatous dermatitis and lymphadenitis | Puppy strangles is known for a swollen face, and the scarring baldness comes later.
o | Traction alopecia | barrettes; hair bows; hair ties; bows; tight topknot; topknot | Caused by tight bows and barrettes, so groomers think of it before vets do.
o | Anagen effluvium | anagen defluxion | Growth-phase hairs break off within days of a severe insult, unlike the slower telogen form.
o | Thallium poisoning | thallium; thallium toxicity | An old rodenticide poisoning that most clinicians know only from books.
o | Mercury poisoning | mercury; mercury toxicity | Merck lists it as a rare toxic cause, but almost no one sees it now.
o | Pituitary dwarfism | congenital growth hormone deficiency; growth hormone deficiency; congenital hyposomatotropism; pituitary dwarf | German Shepherd puppies stay small, keep a woolly coat, then go bald.
o | Hepatocutaneous syndrome | superficial necrolytic dermatitis; necrolytic migratory erythema; SND; metabolic epidermal necrosis | Better known for crusted, painful footpads in dogs with liver disease.
o | Hookworm dermatitis | hookworms; hookworm; ancylostoma; uncinaria | Larvae in dirty kennels inflame the feet, but hookworms mean anemia to most people.
o | Pelodera dermatitis | pelodera; pelodera strongyloides; rhabditic dermatitis | A soil worm from damp, dirty bedding that attacks skin touching the ground.
o | Erythema multiforme | | An immune reaction with target-like lesions that few people connect with hair loss.
o | Uveodermatologic syndrome | VKH; vogt koyanagi harada; VKH like syndrome | Known for blindness and a whitening face in Akitas, with hair loss far behind.
o | Lethal acrodermatitis | LAD; acrodermatitis | A fatal inherited disease of Bull Terrier puppies that few clinicians meet.
o | Acanthosis nigricans | | Dark, thick armpit skin in Dachshunds, usually recalled for its color.
o | Ichthyosis | | Golden Retrievers are the known breed, but the sign is scale rather than baldness.
o | Exfoliative cutaneous lupus erythematosus | ECLE; lupoid dermatosis; hereditary lupoid dermatosis | A hereditary lupus of German Shorthaired Pointers, unfamiliar outside dermatology.
o | Distemper | canine distemper; CDV | Skin signs such as pustules and hard pads are overshadowed by the brain and lungs.
o | Hyperprogesteronism | progesterone; adrenal sex hormone secreting tumor; progesterone secreting tumor | Some adrenal tumors make progesterone instead of cortisol, so standard Cushing's tests can mislead.
o | Mucinosis | follicular mucinosis; cutaneous mucinosis | Mostly a biopsy finding, with Shar-Pei skin the usual example.
o | Vitamin A-responsive dermatosis | vitamin A deficiency | Reported mainly in Cocker Spaniels, which develop plugged, scaly follicles.
o | Pseudopelade | lymphocytic folliculitis; lymphocytic mural folliculitis | An immune attack on follicles that is confirmed only by biopsy.
o | Ischemia | poor circulation; vascular disease | Follicles need blood flow, but few people reason from circulation to coat.
o | Hair shaft disorder | pili torti; trichorrhexis nodosa; spiculosis; hair shaft abnormality | Twisted or brittle hairs snap off, which needs a microscope to spot.
o | Discoid lupus erythematosus | DLE; collie nose | Erodes and scars the nose, so hair loss is rarely the reason it is named.
o | Calcinosis cutis | calcium deposits in the skin | Cushing's or steroid use lays gritty calcium in the skin, and the plaques go bald.
o | Frostbite | cold injury | Frozen ear tips and tails can slough and heal as bald scars.
o | Sporotrichosis | sporothrix; deep fungal infection | A thorn-borne fungus makes draining nodules that lose their hair.
o | Panniculitis | sterile nodular panniculitis; sterile panniculitis | Inflamed fat under the skin drains and scars, and the hair may not return.
o | Poor absorption of food | malabsorption; IBD; inflammatory bowel disease; exocrine pancreatic insufficiency; intestinal disease | A gut that cannot absorb protein leaves the coat thin and dull.
o | Skin cyst | cyst; abscess; sebaceous cyst; follicular cyst; draining abscess | A lump under the skin can stretch and thin the hair above it.
q | Owner's hormone cream | estrogen cream; hormone replacement therapy; HRT; HRT cream; HRT gel; topical estrogen; estradiol spray; topical hormone exposure; hormone cream; estrogen spray; evamist; testosterone gel; topical hormones; estrogen exposure | Dogs that lick or rub against skin treated with hormone gel, cream or spray can lose hair and develop swollen mammary glands.
x | Feline symmetrical alopecia | fur mowing; feline acquired symmetrical alopecia; feline endocrine alopecia; feline paraneoplastic alopecia | That is a hair loss pattern of cats.
x | Sweet itch | queensland itch; culicoides hypersensitivity | That is a skin disease best known in horses.
x | Feline leukemia | FeLV; FIV | Those viruses infect cats, not dogs.
`),
  prompt("horse-toxic-plant", "A plant that can poison horses", "Any country. Wild plants, trees, crops and ornamentals, by common or scientific name.", `
h | Red maple | acer rubrum; maple; swamp maple; soft maple; scarlet maple; wilted red maple leaves; maple leaves; maple tree; wilted maple leaves; red maple leaves; dried maple leaves; acer | The signature horse poisoning: wilted leaves destroy red blood cells.
h | Ragwort | tansy ragwort; senecio; senecio jacobaea; groundsel; stinking willie; common ragwort; jacobaea vulgaris; senecio vulgaris; common groundsel; threadleaf groundsel; golden ragwort; fireweed; senecio madagascariensis; senecio poisoning; tansy | Famous for slow, irreversible liver damage, and every horse owner is warned about it.
h | Yew | taxus; japanese yew; english yew; american yew; western yew; pacific yew; yew tree; taxus baccata; taxus cuspidata; ground hemlock; canada yew | Notorious because a few mouthfuls of hedge clippings can stop the heart.
h | Oleander | nerium oleander; nerium | Known across warm states as an ornamental that can kill with a few leaves.
p | Black walnut | juglans nigra; walnut; black walnut shavings; walnut shavings; black walnut tree; juglans; walnut tree | The trick answer everyone loves: horses founder from standing on the shavings.
m | Locoweed | loco weed; astragalus; oxytropis; milkvetch; milk vetch; crazyweed; crazy weed; loco; swainsonine; point loco; timber milkvetch | The name itself describes the strange behavior, so it sticks in memory.
m | Bracken fern | bracken; pteridium aquilinum; brake fern; pteridium; fern; ferns; eagle fern; austral bracken | Taught as the thiamine-destroying fern that makes horses stagger.
m | Yellow star thistle | star thistle; centaurea solstitialis; yellow starthistle; centaurea; thistle; st barnabys thistle; barnabys thistle | Remembered as the cause of "chewing disease", which damages the brain.
m | Nightshade | deadly nightshade; solanum; black nightshade; belladonna; atropa belladonna; solanum nigrum; climbing nightshade; woody nightshade; bittersweet nightshade; silverleaf nightshade; solanum dulcamara; european bittersweet; nightshades; bitter nightshade | A household name for poison, though bitter taste keeps most horses away.
m | Poison hemlock | hemlock; conium maculatum; conium; deadly hemlock; spotted hemlock; poison parsley | Famous from Socrates, and common along ditches and fence lines.
m | Water hemlock | cicuta; cicuta maculata; cowbane; cicuta douglasii; cicuta virosa; poison parsnip; spotted water hemlock | Known as one of the most violently toxic plants in North America.
m | Oak | acorns; acorn; quercus; oak leaves; oak tree; oak buds; oaks | Acorns and buds are a familiar worry, though cattle are affected more often.
m | Buttercup | buttercups; ranunculus; crowfoot; creeping buttercup; tall buttercup | Common in pasture and widely feared, though it mostly just blisters the mouth.
m | Rhododendron | azalea; azaleas; rosebay; rhododendrons | A well-known garden poison that horse people may link with goats first.
m | Johnson grass | johnsongrass; sorghum halepense; sorghum; sudan grass; sudangrass; sorghum sudangrass; milo; sorghum bicolor; sudex | Known for cyanide, and for cystitis and wobbliness in horses on sorghum pasture.
m | Wild cherry | cherry; black cherry; chokecherry; prunus; cherry tree; prunus serotina; choke cherry; wilted cherry leaves; cherry leaves; pin cherry; bird cherry; prunus virginiana; cherry trees; sweet cherry | Wilted leaves release cyanide, a fact most pasture guides repeat.
m | Tall fescue | fescue; endophyte infected fescue; festuca; festuca arundinacea; fescue grass; endophyte infected tall fescue | Broodmare managers know it well for long pregnancies and little milk.
m | Alsike clover | clover; trifolium hybridum; alsike | Horse-specific liver and sun-sensitivity trouble makes it a pasture-guide regular.
m | Foxglove | digitalis; digitalis purpurea; foxgloves | The source of digitalis, so the heart risk is easy to work out.
m | Milkweed | asclepias; asclepias syriaca; common milkweed; whorled milkweed; butterfly weed; red cotton bush; balloon cotton bush | Known from hay warnings and monarch butterflies alike.
m | Castor bean | ricinus communis; castor oil plant; ricin; castor bean plant; castor beans; ricinus; castor plant | Ricin is famous, though few horses ever meet the plant.
m | Jimsonweed | jimson weed; datura; datura stramonium; thorn apple; devils trumpet; thornapple; moonflower; angels trumpet; brugmansia | Widely known as a hallucinogenic weed that can also slow a horse's gut.
z | Sycamore maple | acer pseudoplatanus; sycamore; sycamore seeds; european sycamore; sycamore tree; sycamore seedlings; helicopter seeds | Very familiar in Britain as the cause of atypical myopathy, less so in America.
z | Silver maple | acer saccharinum | Usually overlooked because red maple gets all the warnings.
z | Sugar maple | acer saccharum; hard maple; rock maple | Few people realize that this maple's leaves are also listed as toxic to horses.
z | White snakeroot | snakeroot; ageratina altissima; eupatorium rugosum; richweed; ageratina | Better known for the milk sickness that killed early American settlers.
z | Russian knapweed | knapweed; centaurea repens; rhaponticum repens; acroptilon repens | Causes the same brain damage as star thistle but is named far less.
z | Black locust | robinia pseudoacacia; locust; false acacia; robinia; locust tree | Bark-chewing horses are the classic victims, yet many forget this tree.
z | Hoary alyssum | berteroa incana; hoary false alyssum | Known in the upper Midwest for swollen legs after eating infested hay.
z | Horsetail | equisetum; field horsetail; equisetum arvense; scouring rush; marestail; mares tail; scouringrush | Its thiamine-destroying enzyme resembles bracken's, but the plant gets less attention.
z | St. John's wort | hypericum; hypericum perforatum; klamath weed; goatweed; st johnswort; saint johns wort | People know it as a herbal remedy, not as a cause of sunburned horses.
z | Pokeweed | phytolacca; phytolacca americana; poke; pokeberry; pokeberries; poke berry | A common eastern weed with purple berries that horses rarely choose to eat.
z | Lantana | lantana camara; yellow sage; shrub verbena | Mostly remembered as a liver poison of cattle and sheep.
z | Larkspur | delphinium; larkspurs; delphiniums; staggerweed | Every rancher knows it for cattle, so horses come to mind second.
z | Monkshood | aconite; aconitum; wolfsbane; aconitum napellus | Legendary as a poison, but mostly a garden and mountain plant.
z | Lupine | lupin; lupinus; lupines; lupins; bluebonnet; bluebonnets | Famous for crooked calves, so few people connect it with horses.
z | Horse chestnut | buckeye; aesculus; aesculus hippocastanum; ohio buckeye; conkers; conker; buckeyes; aesculus glabra | The name sounds safe for horses, which hides the danger.
z | Mountain laurel | kalmia; kalmia latifolia; laurel; sheep laurel; lambkill; calico bush; spoonwood; bog laurel | A relative of rhododendron with the same toxins and less fame.
z | Cherry laurel | prunus laurocerasus; laurel cherry; carolina cherry laurel; prunus caroliniana; carolina laurel cherry | A hedge that releases cyanide, usually overshadowed by wild cherry.
z | Privet | ligustrum; ligustrum vulgare; privet hedge; common privet | Such an ordinary hedge that people forget it is poisonous.
z | Boxwood | box; buxus; buxus sempervirens; box hedge; boxwood hedge | Hedge trimmings thrown over the fence are the usual route to trouble.
z | Laburnum | golden chain tree; golden chain; laburnum anagyroides; golden rain | On every British list, but rare around American pastures.
z | Avocado | persea americana; avocado tree; persin; avocado leaves | Known as a bird and dog question, though it can swell a horse's head and udder.
z | Red clover | trifolium pratense; slobbers; slobbers clover; black patch clover; slaframine | A mold on it causes "slobbers", which is memorable but seems too mild to name.
z | White clover | trifolium repens | Sometimes blamed for slobbers, but alsike and red clover are named first.
z | Sweet clover | melilotus; moldy sweet clover; sweetclover; yellow sweet clover; white sweet clover; melilotus officinalis; melilotus alba | Moldy hay blocks clotting, a lesson usually taught with cattle.
z | Death camas | zigadenus; toxicoscordion; deathcamas; meadow death camas; toxicoscordion venenosum | A range plant known mainly for killing sheep in spring.
z | Houndstongue | hounds tongue; cynoglossum officinale; cynoglossum | Its burs are familiar, but its liver toxins in hay are not.
z | Fiddleneck | amsinckia; tarweed; amsinckia intermedia | A western grain-field weed with ragwort-type toxins and less recognition.
z | Rattlebox | crotalaria; rattlepod; crotalaria spectabilis; rattlepods; showy crotalaria; showy rattlebox | Known in the Southeast for liver and lung damage, and for seeds that rattle.
z | Horse nettle | horsenettle; solanum carolinense; carolina horsenettle; bull nettle | The name is a hint, yet most people say nightshade instead.
z | Potato | potatoes; green potatoes; solanum tuberosum; potato plant; green potato | Green tubers and vines contain solanine, but few think of a crop as poisonous.
z | Tomato | tomato plant; tomato leaves; tomatoes; tomato vines | The leafy vines are the risk, which surprises most gardeners.
z | Onion | onions; wild onion; allium; wild onions; allium cepa; allium canadense | Its red-cell damage is well known in dogs and easy to forget in horses.
z | Garlic | allium sativum; wild garlic | Often fed as a supplement, so many owners do not see it as a poison.
z | Meadow saffron | autumn crocus; colchicum; colchicum autumnale; crocus | Contains colchicine, familiar to toxicologists more than to horse owners.
z | Ivy | english ivy; hedera helix; hedera; common ivy | Ornamental and common, but rarely blamed for illness in horses.
z | Lily of the valley | convallaria majalis; convallaria | A heart poison better known from cat and dog lists.
z | Sago palm | cycad; cycads; cycas revoluta; zamia; coontie; cardboard palm; cycas | A dog emergency in most minds, although it is listed for horses too.
z | Tobacco | nicotiana; tree tobacco; nicotiana glauca; nicotiana tabacum; wild tobacco; nicotine | Nicotine makes the risk logical, but only horses near fields are exposed.
z | Cocklebur | xanthium; xanthium strumarium; cockleburs; burweed | Its seedlings are the toxic stage, a detail usually taught with pigs.
z | Dogbane | hemp dogbane; apocynum; indian hemp; apocynum cannabinum | A milkweed look-alike with heart toxins that few people can identify.
z | Spurge | euphorbia; leafy spurge; spurges; euphorbia esula | Its irritating milky sap is known to gardeners more than to vets.
z | Morning glory | ipomoea; morning glories; weir vine; poison morning glory | Some species make Australian livestock stagger, but most people see only a garden vine.
z | Catsear | cats ear; flatweed; hypochaeris radicata; false dandelion; hypochoeris radicata; hairy catsear; hypochaeris | Linked with Australian stringhalt, a connection known mostly to equine specialists.
z | Paterson's curse | salvation jane; echium plantagineum; echium; vipers bugloss; pattersons curse; purple vipers bugloss; echium vulgare; riverina bluebell | Infamous in Australia for killing horses, and little known elsewhere.
z | Peach tree | peach; peaches; prunus persica; peach pits; peach leaves; peach pit | Shares the cyanide risk of cherry, but the fruit seems harmless.
z | Plum tree | plum; plums; prunus domestica | Another Prunus species that few people think to name separately.
z | Apricot tree | apricot; apricots; prunus armeniaca | The pits are known for cyanide, while the leaves are forgotten.
z | Mustard | brassica; wild mustard; charlock; tansy mustard; mustards; black mustard; field mustard | A crop-field weed that irritates the gut, so it rarely leads a list.
z | Pigweed | amaranth; amaranthus; redroot pigweed; amaranthus retroflexus | Can accumulate nitrates, a danger discussed mostly for cattle.
z | Perennial ryegrass | ryegrass; lolium perenne; ryegrass staggers; rye grass; lolium | A fungus inside it causes staggers, so people blame the disease, not the grass.
z | Annual ryegrass | lolium rigidum; annual ryegrass toxicity | Bacteria in its seed heads cause fatal staggers, mainly in Australia and South Africa.
z | Moldy corn | corn; maize; moldy corn poisoning; fumonisin; zea mays | The mold toxin liquefies brain tissue, and people often forget it starts with a plant.
z | Bitterweed | bitter sneezeweed; sneezeweed; helenium; helenium amarum | Better known for harming sheep and tainting milk.
z | Kikuyu grass | kikuyu; pennisetum clandestinum; cenchrus clandestinus | Its oxalates tie up calcium, so horses can develop "bighead".
z | Setaria | setaria sphacelata; foxtail grass; oxalate grass; tropical grasses; oxalate containing grasses; foxtail; setaria grass; foxtail millet | A tropical grass that causes bighead in horses but not in cattle.
z | Buffel grass | buffelgrass; cenchrus ciliaris | A desert pasture grass with the same calcium problem as setaria.
z | Marijuana | cannabis; cannabis sativa; weed; hemp; hashish | People think of dogs eating edibles, not horses near a crop.
z | Buckwheat | fagopyrum; fagopyrum esculentum | Causes sun sensitivity, but it is seldom grown where horses graze.
z | Rhubarb | rheum; rheum rhabarbarum; rhubarb leaves | Its toxic leaves are kitchen knowledge that few apply to horses.
z | Sweet pea | lathyrus; everlasting pea; singletary pea; caley pea; perennial pea; flat pea; grass pea; sweetpea | Its seeds cause lathyrism, an old disease that few vets have seen.
z | Vetch | hairy vetch; vicia; vicia villosa; common vetch | Usually linked with a skin and organ disease of cattle.
z | Sagebrush | artemisia; sand sage; big sagebrush; artemisia filifolia; sagebrush staggers; fringed sagebrush | A western shrub that makes hungry horses act "locoed".
z | Rayless goldenrod | jimmyweed; jimmy weed; burroweed; isocoma pluriflora; haplopappus heterophyllus; rayless goldenweed; isocoma | Shares tremetol with white snakeroot but grows only in the Southwest.
z | Goldenrod | solidago | Listed in older references, though most people know it only for hay fever.
z | Beech | beech mast; fagus; beechnuts; beech tree; beech nuts; fagus sylvatica | Beech mast is a recognized hazard in Britain and Europe, but seldom taught in America.
z | Daffodil | narcissus; daffodils; jonquil; daffodil bulbs; paperwhite | The bulbs are toxic, though dog owners hear this more often.
z | Tulip | tulips; tulipa; tulip bulbs | Another spring bulb that is usually discussed for dogs and cats.
z | Hyacinth | hyacinthus | Its bulbs contain irritating crystals, but horses seldom reach them.
z | Iris | flag iris; yellow flag; irises; yellow flag iris | A garden and wetland plant that few people suspect.
z | Wisteria | | Gardeners know the pods are toxic, but it is rarely near a pasture.
z | Hydrangea | hydrangeas; hortensia | Contains cyanide compounds, a surprise in such a common shrub.
z | Holly | ilex; english holly; american holly; winterberry; inkberry | Known for toxic berries in children and pets, not in horses.
z | Mistletoe | american mistletoe; phoradendron | Everyone knows it is poisonous, but only around the holidays.
z | Aloe | aloe vera; aloe barbadensis | A soothing gel for people, which hides its laxative sap.
z | Chinaberry tree | chinaberry; melia azedarach; white cedar; bead tree; persian lilac | A southern shade tree better known for poisoning pigs.
z | Nandina | heavenly bamboo; sacred bamboo; nandina domestica | Its berries carry cyanide, a fact spread mainly by bird lovers.
z | Yellow jessamine | gelsemium; carolina jessamine; carolina jasmine; gelsemium sempervirens; yellow jasmine; jessamine | A southeastern vine that causes weakness, mostly known locally.
z | Day-blooming jessamine | cestrum; cestrum diurnum; green cestrum; night-blooming jessamine; cestrum parqui; day blooming jasmine; king of the day | Contains a vitamin D compound that hardens arteries, an elegant but rare problem.
z | Bindweed | field bindweed; convolvulus; convolvulus arvensis; hedge bindweed | Every gardener fights it, but few know it can upset a horse's gut.
z | Ground ivy | creeping charlie; glechoma hederacea; glechoma; gill over the ground | A lawn weed that is toxic mainly in large amounts, often baled in hay.
z | Dock | sorrel; rumex; curly dock; sheep sorrel; docks; sour dock | Its oxalates matter only when a horse eats a lot of it.
z | Lily | lilies | The word covers calla, gloriosa and atamasco lilies, while Easter and tiger lilies mainly endanger cats.
o | Poinsettia | euphorbia pulcherrima | Its fearsome reputation is exaggerated, and it belongs to the holidays.
o | Dumb cane | dieffenbachia; dumbcane | A houseplant, so horses hardly ever encounter it.
o | Philodendron | | Familiar from cat lists, but not a plant found in barns.
o | Caladium | elephants ear; elephant ear; colocasia; alocasia; elephant ears; taro | Grown for its leaves in warm gardens, and seldom linked with horses.
o | Lords and ladies | arum; cuckoo pint; arum maculatum; wake robin; lords-and-ladies; cuckoo plant | A British hedgerow plant that burns the mouth on contact.
o | Calla lily | arum lily; zantedeschia | Not a true lily, and better known from weddings than toxicology.
o | Peace lily | spathiphyllum | Another houseplant whose crystals irritate, listed by the ASPCA for horses.
o | Gloriosa lily | glory lily; flame lily; gloriosa superba; climbing lily | Holds colchicine like meadow saffron, but it is a tropical exotic.
o | Atamasco lily | rain lily; zephyranthes; zephyr lily; zephyranthes atamasca | Tied to "staggers" in the Southeast, where it blooms in wet meadows.
o | Amaryllis | naked lady; belladonna lily; hippeastrum | A holiday bulb that few people would picture in a paddock.
o | Hellebore | christmas rose; lenten rose; helleborus | A winter garden flower with heart toxins, seldom within a horse's reach.
o | False hellebore | veratrum; corn lily; veratrum californicum; skunk cabbage | Famous for one-eyed lambs, so horses come to mind last.
o | Clematis | virgins bower; old mans beard | A climbing vine whose sap irritates the mouth, known mainly to gardeners.
o | Cyclamen | sowbread | The tuber is the toxic part, and it usually sits in a pot.
o | Begonia | begonias | Irritating oxalates sit in its tubers, but nobody plants it in pasture.
o | Geranium | geraniums; pelargonium | On the ASPCA horse list, though serious cases are not what it is known for.
o | Chrysanthemum | chrysanthemums; mums; mum; daisy | The source of pyrethrins, usually remembered for insects and cats.
o | Peony | peonies; paeonia | A mild gut irritant that surprises people who grow it.
o | Periwinkle | vinca; vinca major | Better known as the source of vincristine than as a hazard for horses.
o | Lobelia | cardinal flower; indian pink | Used in herbal medicine, so its toxicity is easy to miss.
o | Kalanchoe | mother of millions; bryophyllum; mother-in-law plant | A heart poison of livestock where it has escaped into the wild.
o | Jade plant | crassula | An indoor succulent, so few people connect it with horses.
o | Yucca | | Often sold as a horse supplement, which makes its toxic listing surprising.
o | Dracaena | dragon tree; corn plant | Known as a dog and cat problem because it grows in living rooms.
o | Desert rose | adenium; adenium obesum; impala lily; desert azalea | Contains heart toxins like oleander, but it is a specialist's container plant.
o | Yellow oleander | thevetia; cascabela thevetia; be still tree; thevetia peruviana | The lesser-known relative of oleander, planted mainly in the tropics.
o | Rosary pea | abrus precatorius; precatory bean; jequirity bean; crabs eye; abrus; gidee gidee | Its red and black seeds carry abrin, and horses are unusually sensitive.
o | Coffee senna | senna occidentalis; coffeeweed; sicklepod; senna; cassia; coffee weed; senna obtusifolia; cassia occidentalis | A southern crop weed that destroys muscle, known mostly to toxicologists.
o | Perilla mint | perilla; beefsteak plant; perilla frutescens; purple mint | Known for deadly lung damage in cattle, and rarely named for horses.
o | Corn cockle | agrostemma githago; corncockle; agrostemma | Once a common grain contaminant, now nearly gone from clean seed.
o | False indigo | wild indigo; baptisia | A native garden plant that few people know is toxic.
o | Mayapple | american mandrake; podophyllum; podophyllum peltatum | A woodland plant whose toxin became a wart treatment.
o | Bouncing bet | soapwort; saponaria | An old soap plant whose saponins irritate the gut.
o | Burning bush | euonymus; spindle tree; wahoo; spindle | A popular fall-color shrub that few owners think to check.
o | Kochia | kochia scoparia; summer cypress; bassia scoparia; mexican fireweed | Planted as drought forage, so its toxic side is easily missed.
o | American bittersweet | celastrus scandens; bittersweet; climbing bittersweet | Sold in fall wreaths, which hides its toxic berries.
o | Bleeding heart | dicentra; corydalis; fitweed; dutchmans breeches; fumitory | A shade-garden flower that UGA lists for tremors and convulsions.
o | Sensitive fern | onoclea sensibilis; meadow fern | Bracken gets the blame when people think of ferns and horses.
o | Male fern | dryopteris; dryopteris filix-mas | Historically a dewormer, now mostly a footnote in toxicology.
o | Nardoo | marsilea; marsilea drummondii; nardoo fern | An Australian fern that destroys thiamine, unknown to most northern vets.
o | Birdsville indigo | indigofera; indigofera linnaei; creeping indigo; indigofera spicata; indigofera hendecaphylla; birdsville disease; grove disease | Causes a dragging-toe disease in outback horses, and a relative does so in Florida.
o | Darling pea | swainsona; swainson pea; darling peas | Australia's answer to locoweed, with the same toxin.
o | Crofton weed | ageratina adenophora; eupatorium adenophorum; mexican devil; mistflower | Scars horses' lungs in Australia, a problem few people elsewhere have heard of.
o | Heliotrope | heliotropium; blue heliotrope; common heliotrope; heliotropium europaeum | A liver poison that matters most in Australia and the Mediterranean.
o | Stinging tree | gympie gympie; dendrocnide; gympie stinger; gympie; dendrocnide moroides | Its hairs cause such pain that horses become frantic.
o | Rubber vine | cryptostegia; cryptostegia grandiflora | An invasive heart poison of tropical Queensland.
o | Black bean tree | castanospermum australe; moreton bay chestnut; black bean | Its large seeds are eaten mainly in Australian droughts.
o | Cooktown ironwood | erythrophleum; ironwood; erythrophleum chlorostachys | Tiny amounts kill, but only northern Australian vets are likely to know it.
o | Whitewood | atalaya; atalaya hemiglauca | An outback tree linked with heart failure and dark urine in horses.
o | Georgina gidgee | acacia georginae; gidyea; gidgee; georgina gidyea | Contains fluoroacetate, the poison also used in 1080 bait.
o | Heartleaf poison bush | gastrolobium; poison bush; heart leaf poison bush | A western Australian shrub with natural fluoroacetate.
o | Corkwood | duboisia; pituri | An Australian source of atropine-like drugs, and of impaction colic.
o | Cape tulip | homeria; moraea; cape tulips | A pretty South African heart poison that spread to Australian pasture.
o | Onion weed | trachyandra; guildford grass; onion grass; romulea; branched onion weed; trachyandra divaricata | Horses stagger after long grazing on it in Western Australia.
o | Capeweed | arctotheca calendula; cape weed; arctotheca | Covers southern Australian pastures and is linked with stringhalt and nitrates.
o | Mallow | malva; marshmallow weed; malva parviflora; cheeseweed | A yard weed that causes staggers only when eaten in quantity.
o | Pheasant's eye | adonis; adonis microcarpa | Contaminates hay in Australia with heart toxins.
o | Stagger weed | stachys arvensis; field woundwort | The name gives away the sign, but few people know the plant.
o | Dead nettle | henbit; lamium; lamium amplexicaule | A harmless-looking weed that Australian lists tie to staggers.
o | Blind grass | stypandra; stypandra glauca | Damages the optic nerve, exactly as its name says.
o | Blown grass | flood plain staggers; agrostis avenacea; lachnagrostis filiformis | Its infected seed heads cause flood plain staggers.
o | Annual beard grass | polypogon; polypogon monspeliensis | Can carry the same bacterial toxin as annual ryegrass.
o | Paspalum | dallis grass; dallisgrass; paspalum staggers; bahia grass; paspalum dilatatum | An ergot on its seed heads causes staggers, so the fungus is the true culprit.
o | Bermuda grass | bermudagrass; cynodon dactylon; couch grass; bermuda grass staggers | A staple hay, so few people recall the tremors sometimes linked to it.
o | Kleingrass | panicum; fall panicum; switchgrass; panicum coloratum; panicum virgatum; klein grass | Its saponins injure the liver, a problem known mostly in Texas.
o | Canary grass | phalaris; phalaris aquatica; reed canary grass; phalaris staggers | Causes staggers that are nearly always taught as a sheep disease.
o | Sleepy grass | sleepygrass; stipa robusta; achnatherum robustum; drunken horse grass; achnatherum; stipa | Sedates horses for days, a story told mainly in New Mexico.
o | Leucaena | leucaena leucocephala; lead tree; mimosine; koa haole | Makes horses shed mane and tail hair because of mimosine.
o | Jatropha | physic nut; jatropha curcas; bellyache bush | A biofuel shrub whose seeds contain a ricin-like toxin.
o | Tung oil tree | tung; aleurites; tung nut; vernicia fordii; tung tree | Grown for paint oil on the Gulf Coast, so exposure is local.
o | Kentucky coffee tree | gymnocladus dioicus; kentucky coffeetree; gymnocladus | Its sprouts and pods are toxic, but few people recognize the tree.
o | Photinia | red tip photinia; red tip | A common hedge that hides cyanide in its red young leaves.
o | Pieris | andromeda; japanese pieris; lily of the valley bush; pieris japonica | A garden relative of rhododendron that carries the same toxins.
o | Fetterbush | leucothoe; dog hobble; lyonia; maleberry; staggerbush; dog laurel | One more grayanotoxin shrub, known mostly to botanists.
o | Ponderosa pine | pine; pinus ponderosa; pine needles; western yellow pine | Its needles are known for causing cattle abortions, not horse illness.
o | Juniper | juniperus; eastern red cedar; juniperus virginiana | Appears on older lists, though horses seldom browse it.
o | Eucalyptus | gum tree | People think of koalas and cough drops before poisoning.
o | Elderberry | elder; sambucus; elder tree | Raw parts contain cyanide compounds, but most people know it as a syrup.
o | Hemlock water dropwort | water dropwort; oenanthe crocata; dead tongue; oenanthe | Often called Britain's most poisonous plant, and hardly known in America.
o | Henbane | black henbane; hyoscyamus; hyoscyamus niger | Better known from witchcraft and Shakespeare than from pastures.
o | Bryony | white bryony; black bryony; bryonia | A European hedge vine that appears mainly in British toxic plant guides.
o | Giant hogweed | hogweed; cow parsnip; heracleum | Feared for burning human skin, so its horse listing is a surprise.
o | Bishop's weed | ammi majus; ammi; greater ammi; false queen annes lace | Causes sun sensitivity, and most people mistake it for Queen Anne's lace.
o | Spring parsley | cymopterus; cymopterus watsonii | A western range plant that sensitizes skin to sunlight, mostly in sheep.
o | Wild parsnip | parsnip; pastinaca sativa | Its sap plus sunlight blisters skin, which people know from hiking.
o | Dodder | cuscuta | A leafless parasitic vine that few people would think a horse eats.
o | Gumweed | grindelia; curly cup gumweed | A selenium accumulator that horses usually avoid.
o | Horseradish | armoracia rusticana | Its mustard oils irritate, and the horse in the name is misleading.
o | Wild radish | raphanus; raphanus raphanistrum; radish; jointed charlock | A grain-field weed that rarely causes trouble in small amounts.
o | Yellow rocket | wintercress; barbarea; winter cress; barbarea vulgaris; yellowrocket | A mustard relative that can upset the gut when baled in hay.
o | Field pennycress | pennycress; thlaspi arvense; stinkweed | An early-spring weed that irritates only when plentiful.
o | Rabbitbrush | rubber rabbitbrush; chrysothamnus; ericameria | A desert shrub listed in older American references.
o | Cutleaf coneflower | goldenglow; golden glow; rudbeckia laciniata; coneflower; rudbeckia | A garden favorite whose toxicity is known mostly from old livestock reports.
o | Buffalo bur | buffalobur; solanum rostratum | A spiny nightshade relative that people usually lump with nightshade.
o | Jerusalem cherry | solanum pseudocapsicum; winter cherry; natal cherry | A holiday houseplant with nightshade-type toxins.
o | Groundcherry | physalis; chinese lantern; ground cherry | A nightshade relative whose papery lanterns look harmless.
o | Brunfelsia | yesterday today and tomorrow; yesterday today tomorrow; lady of the night; kiss me quick | Known for seizures in dogs, but it is on the ASPCA horse list as well.
o | Lamb's quarters | chenopodium; lambsquarters; fat hen; chenopodium album; goosefoot | Edible for people, but it can store nitrates and oxalates.
o | Purslane | portulaca; portulaca oleracea; moss rose | A salad green for people that holds oxalates.
o | Yarrow | achillea millefolium; milfoil; achillea | A medicinal herb that few people would call toxic.
o | Chamomile | mayweed; stinking chamomile; anthemis cotula; dog fennel; poison daisy | A calming tea in the kitchen, but on the ASPCA list for horses.
o | Comfrey | symphytum | A folk remedy that contains the same type of liver toxin as ragwort.
o | Borage | starflower; borago officinalis | Grown for oil and salads, with only a mild toxic listing.
o | Ranger's button | sphenosciadium; white heads; sphenosciadium capitellatum | A western mountain plant that only local vets are likely to recognize.
o | Lychee | litchi; lychee tree | Shares hypoglycin with box elder, and has been blamed for horse deaths.
o | Purple sesbane | sesbania; daubentonia; bladderpod; sesbane | A Gulf Coast ornamental whose seeds are the danger.
o | Asparagus fern | emerald fern; asparagus densiflorus | A patio plant that the ASPCA lists for horses as well as pets.
o | Gladiolus | gladiola; gladioli | A cut flower whose underground corm is the irritating part.
o | Bird of paradise | strelitzia; peacock flower | A tropical ornamental with irritating seeds and pods.
o | Schefflera | umbrella tree | A houseplant that irritates the mouth, far from most paddocks.
o | Weeping fig | fig; ficus; ficus benjamina; rubber plant; indian rubber plant | An indoor tree whose sap irritates skin and gut.
o | Apple seeds | apple tree; crabapple; crab apple; apple; apples | Horses love apples, so few people recall the cyanide in the pips.
o | Citrus tree | lemon tree; orange tree; lime tree; grapefruit; lemon; citrus; orange; lime; citrus fruit | Its oils and skins are on the ASPCA list, though the juice is not a worry.
o | Primrose | primula | A garden flower with a mild effect that is easy to overlook.
o | Bitter root | bitterroot; apocynum androsaemifolium | A dogbane that few people can tell from its relatives.
o | Hosta | hostas; plantain lily | Deer eat it freely, which makes the horse listing unexpected.
o | Fleabane | horseweed; erigeron; showy daisy | A daisy-like weed that almost no one suspects.
o | Milk thistle | variegated thistle; silybum marianum; silybum | Sold as a liver tonic, yet it can hold toxic levels of nitrate.
o | Poppy | poppies; papaver | Opium makes the risk logical, but field exposure is unusual.
o | Pangola grass | digitaria; digitaria eriantha | A tropical grass whose oxalates rob horses of calcium.
o | Signal grass | brachiaria; para grass; urochloa | Grown for tropical cattle, where horses can develop bighead.
o | Pothos | devils ivy; golden pothos; epipremnum | Grows in offices rather than pastures, so few would offer it.
o | Swiss cheese plant | monstera; monstera deliciosa; ceriman; cutleaf philodendron | Contains mouth-burning crystals, but it stays indoors in most climates.
o | Snake plant | sansevieria; mother in laws tongue | Nearly every office has one, but almost no stable does.
o | Brassica crops | canola; rape; rapeseed; oilseed rape; kale; cabbage; turnip; turnips | Cattle on kale are the usual example, so horses are forgotten.
o | Chives | allium schoenoprasum | Belongs to the onion family, but grows in kitchen gardens.
o | Leek | leeks | Another onion relative that horses hardly ever meet.
o | Parsley | petroselinum | Only large amounts are a concern, so most owners consider it safe.
o | Mint | mentha | Horses get peppermints as treats, so this ASPCA listing surprises people.
o | Oregano | origanum | Sold in horse supplements, yet listed as a gut irritant.
o | Lavender | lavandula | Used to calm horses by scent, but listed as toxic when eaten.
o | Lemongrass | lemon grass | A kitchen herb that is only a mild concern.
o | Tarragon | french tarragon | A French cooking herb few would think to list.
o | Caraway | | Known for rye bread rather than for upsetting horses.
o | Lovage | | An old herb garden plant with a mild ASPCA listing.
o | Lemon verbena | | A tea herb that rarely grows where horses graze.
o | Epazote | mexican tea; wormseed | A Mexican cooking herb once used, riskily, as a dewormer.
o | Coleus | spanish thyme | A colorful shade plant that is listed mostly for pets.
o | Bay laurel | bay tree; laurus nobilis; bay leaf | A soup leaf that is easily confused with the more toxic laurels.
o | Carnation | carnations; dianthus; sweet william | A florist's flower that causes only mild signs.
o | Gardenia | cape jasmine; gardenias | Loved for its scent, and seldom suspected.
o | Inch plant | tradescantia; wandering jew | A trailing houseplant that irritates skin.
o | Chinese evergreen | aglaonema | Another indoor plant with mouth-burning crystals.
o | Flamingo flower | anthurium; flamingo lily | A glossy florist's plant that horses would hardly ever see.
o | Jack-in-the-pulpit | arisaema; indian turnip | A woodland wildflower with needle-like crystals in every part.
o | Oxalis | shamrock; wood sorrel; shamrock plant; good luck plant | Its sour taste is oxalate, but a horse must eat plenty.
o | Flax | linseed; linum | Fed as a supplement, though the raw seeds contain cyanide compounds.
o | Stinging nettle | nettle; nettles; urtica; urtica dioica; stinging nettles | Horses stung all over can look distressed and unsteady, which few people know.
o | Clivia | kaffir lily; clivia lily | A shade lily grown in pots that is rarely linked with livestock.
o | Persimmon | american persimmon; diospyros virginiana | Its fruit can form a stony mass in a horse's stomach, a neat southern fact.
o | Prince's plume | stanleya; stanleya pinnata; selenium accumulators; selenium accumulator; selenium accumulating plants; two-grooved milkvetch | Soaks up selenium from western soil, which can cost horses their mane, tail and hooves.
o | Dahlia | dahlias | On the ASPCA horse list, though mild skin or stomach upset is the usual result.
o | Pencil cactus | euphorbia tirucalli; sticks of fire | Not a true cactus, and its milky sap burns the mouth.
o | Ti plant | hawaiian ti plant; cordyline | A tropical garden plant that only warm-climate horses could reach.
o | Baby's breath | gypsophila | A bouquet filler that surprises people when they see it on a toxic list.
o | African rue | syrian rue; peganum harmala; peganum | A bright green weed of dry western range that weakens the hind legs.
q | Box elder | boxelder; acer negundo; box elder seeds; ash-leaved maple; ashleaf maple; manitoba maple; box elder maple; boxelder tree | Its seeds contain hypoglycin A, which stops muscle from burning fat. The result is seasonal pasture myopathy, which kills most affected horses.
x | Blister beetle | blister beetles; cantharidin | An insect that contaminates alfalfa hay, not a plant.
x | Monensin | ionophore; ionophores; rumensin | A feed additive, not a plant.
x | Blue-green algae | cyanobacteria; algae | Toxic to horses, but these are bacteria, not plants.
x | Timothy | timothy grass; timothy hay; orchard grass; orchardgrass | A standard safe hay grass for horses.
`),
  prompt("blood-smear-finding", "An abnormality seen on a blood smear", "Any species. Cells, inclusions, organisms, patterns and artifacts count.", `
h | Spherocytes | spherocyte; spherocytosis; microspherocytes; microspherocyte | Taught to every student as the smear clue for immune-mediated hemolytic anemia.
h | Agglutination | autoagglutination; red cell agglutination; RBC agglutination; clumped red cells; RBC clumping; agglutinations; autoagglutinations; clumped red cell; agglutinated red cells; agglutinates; hemagglutination; agglutinated RBCs; erythrocyte agglutination | Visible to the naked eye on the slide, so it is remembered early.
h | Heinz bodies | heinz body; heinz; heinz body formation; heinz body anemia | Linked with onions and acetaminophen, two poisonings everyone learns.
h | Schistocytes | schistocyte; schizocytes; fragmented red cells; red cell fragments; RBC fragments; fragmentocytes; schistocytosis; helmet cells; helmet cell; schizocyte; triangulocytes; fragmented red cell; fragmentocyte; triangulocyte; fragmentation; red cell fragmentation; schizocytosis; fragmented erythrocytes | Broken red cells are the standard hint of DIC or turbulent blood flow.
p | Howell-Jolly bodies | howell jolly body; howell jolly; HJ bodies; HJ body; HJB | The eponym everyone enjoys saying: a leftover bit of nucleus in a red cell.
m | Polychromasia | polychromatophils; polychromatophil; polychromatophilia; polychromatic red cells; polychromatic cells; polychromatic red cell; polychromatic cell; polychromatic erythrocytes; polychromatophilic red cells; polychromatophilic erythrocytes; polychromatic RBC | The basic sign of marrow response, though people often say reticulocytes instead.
m | Anisocytosis | aniso; variation in red cell size; anisos | On most lab reports, but it is a description that few find memorable.
m | Left shift | band neutrophils; bands; band neutrophil; immature neutrophils; band cells; band cell; neutrophil bands; bandemia; band; degenerative left shift; regenerative left shift; immature neutrophil | Core knowledge about bands, though some think of it as a blood count result.
m | Toxic neutrophils | toxic change; toxic neutrophil; toxicity; neutrophil toxicity; toxic left shift; toxicities | Seen often in sick patients, and a finding only the microscope gives.
m | Nucleated red blood cells | nRBC; nRBCs; metarubricytes; metarubricyte; nucleated RBC; rubricytosis; rubricytes; normoblasts; nucleated red cells; rubricyte; normoblastosis; erythroblasts; metarubricytosis; normoblast; nucleated red blood cell; nucleated red cell; erythroblast | Techs correct white cell counts for them, so they know them well.
m | Rouleaux | rouleaux formation; rouleau; stacked red cells; rouleauxes; rouleaus; stacked red cell | Stacked red cells are normal in horses, so people hesitate to call it abnormal.
m | Acanthocytes | acanthocyte; spur cells; spur cell; acanthocytosis | Known, but easily confused with the more even spikes of echinocytes.
m | Echinocytes | echinocyte; burr cells; burr cell; crenation; crenated cells; crenated red cells; crenated; echinocytosis; crenated RBCs; type III echinocytes; berry cells; crenations; crenated cell; crenated red cell; crenateds; type iii echinocyte; berry cell; crenation of red cells; crenated erythrocytes; echinocytic change | Very common, and usually dismissed as a drying or storage artifact.
m | Target cells | target cell; codocytes; codocyte; mexican hat cells; bar cells; mexican hat cell; bar cell | The bullseye look is easy to remember, but its meaning is vague.
m | Hypochromasia | hypochromia; hypochromic; hypochromic red cells; hypochromic cells; pale red cells; central pallor; increased central pallor; hypochromic RBC; hypochromics; hypochromic red cell; hypochromic cell; pale red cell; hypochromic microcytic | The pale cells of iron deficiency are well known to those who read smears.
m | Basophilic stippling | stippling; basophilic stippled red cells; stippled cells; punctate basophilia; stippled red cells; basophilic stippled red cell; stippled cell; stippled red cell | Paired with lead poisoning in every textbook.
m | Thrombocytopenia | low platelets; low platelet count; decreased platelets; few platelets; lack of platelets; low platelet estimate; reduced platelets; low platelet; decreased platelet; few platelet; lack of platelet; reduced platelet | Estimating platelets is a main reason to look at a smear at all.
m | Platelet clumps | platelet clumping; clumped platelets; platelet clump; platelet aggregates; pseudothrombocytopenia; platelet aggregation; clumped platelet; feather edge clumps | A daily nuisance in cats that makes the analyzer count falsely low.
m | Poikilocytosis | poikilocytes; poikilocyte; abnormally shaped red cells; abnormally shaped red cell | A catch-all term for odd shapes that most people replace with a specific one.
m | Macrocytes | macrocytosis; macrocyte; macrocytic cells; large red cells; macrocytic cell; large red cell | Often read from the MCV on the analyzer instead of the smear.
m | Microcytes | microcytosis; microcyte; microcytic cells; small red cells; microcytic cell; small red cell | Associated with iron deficiency and shunts, but usually found by the analyzer.
m | Blood parasites | blood parasite; hemoparasites; hemoparasite; parasites; parasite; hemotropic parasite; protozoa; parasitemia; piroplasms; piroplasm; hemotropic parasites | A fair general answer that most people narrow to one organism.
m | Babesia | babesiosis; babesia canis; babesia gibsoni; babesia caballi; babesia bigemina; babesia bovis | The paired teardrops inside red cells are a favorite exam photo.
m | Mycoplasma haemofelis | hemobartonella; hemotropic mycoplasma; mycoplasma; hemoplasma; mycoplasma haemocanis; haemobartonella felis; hemoplasmas; mycoplasma suis; mycoplasma wenyonii; eperythrozoon; feline infectious anemia; mycoplasma ovis; haemobartonella; candidatus mycoplasma haemominutum; eperythrozoons; hemotropic mycoplasmosis; hemobartonellosis; mycoplasma hemofelis; mycoplasma hemocanis; mycoplasmosis; hemoplasmosis | Known to feline vets as tiny dots on red cells, and easily confused with stain.
m | Reactive lymphocytes | reactive lymphocyte; atypical lymphocytes; atypical lymphocyte; immunocytes; immunocyte; activated lymphocytes; downey cells; activated lymphocyte; downey cell | Common in young or stimulated animals, but hard to define with confidence.
m | Blast cells | blasts; blast; lymphoblasts; lymphoblast; leukemic cells; leukemia; circulating blasts; neoplastic cells; myeloblasts; myeloblast; lymphoma cells; neoplastic lymphocytes; tumor cells; cancer cells; leukemic blasts; monoblasts; megakaryoblasts; blast cell; leukemic cell; neoplastic cell; lymphoma cell; neoplastic lymphocyte; tumor cell; cancer cell; monoblast; megakaryoblast | The finding nobody wants to miss, because it suggests leukemia.
m | Neutrophilia | high neutrophils; increased neutrophils; elevated neutrophils; high neutrophil; increased neutrophil; elevated neutrophil | Usually taken from the cell count, with the smear as confirmation.
m | Eosinophilia | high eosinophils; increased eosinophils; eosinophils; high eosinophil; increased eosinophil; eosinophil | Bright granules stand out, but people think of it as a count.
m | Regenerative anemia | regeneration; regenerative response; regenerations | An overall interpretation built from several findings on the slide.
m | Anemia | low red cell density; reduced red cell density; low red cell count; decreased red cell density; nonregenerative anemia | Red cells look sparse, though most people would check the hematocrit first.
m | Leukocytosis | high white cell count; increased white cells; high white count; elevated white blood cells; increased white cell; elevated white blood cell | Can be estimated on a smear, but the analyzer usually reports it.
m | Reticulocytes | reticulocytosis; reticulocyte; aggregate reticulocytes; punctate reticulocytes; aggregate reticulocyte; punctate reticulocyte | Counting them needs a special stain such as new methylene blue.
z | Eccentrocytes | eccentrocyte; hemighosts; hemighost; pyknocytes; pyknocyte; eccentrocytosis; irregularly contracted cells; irregularly contracted cell | Another sign of oxidant damage that is overshadowed by Heinz bodies.
z | Dohle bodies | dohle body; doehle bodies; dohle; dohle inclusion bodies; doehle body; dohles; dohle inclusion body | The mildest toxic change, seen as faint blue smudges, and common in cats.
z | Toxic granulation | toxic granules; toxic granule | A severe toxic change that is much less common than Dohle bodies.
z | Cytoplasmic basophilia | basophilic cytoplasm; blue cytoplasm; increased cytoplasmic basophilia | Blue neutrophil cytoplasm that most readers fold into "toxic change".
z | Cytoplasmic vacuolation | vacuolated neutrophils; foamy cytoplasm; vacuolation; vacuoles; vacuolated lymphocytes; vacuolization; foamy neutrophils; cytoplasmic vacuoles; vacuolated cells; vacuolated leukocytes; vacuolated neutrophil; vacuolations; vacuole; vacuolated lymphocyte; vacuolizations; foamy neutrophil; vacuolated cell; vacuolated leukocyte | Foamy cytoplasm may be toxic change or just old blood.
z | Hypersegmented neutrophils | hypersegmentation; right shift; hypersegmented neutrophil; neutrophil hypersegmentation; hypersegmented; hypersegmentations; hypersegmenteds | Often mean steroids or aged cells, so people skip over them.
z | Keratocytes | keratocyte; bite cells; blister cells; bite cell; blister cell; prekeratocytes; horn cells; horned cells; prekeratocyte; horn cell; horned cell | Horned or blistered cells whose several nicknames cause confusion.
z | Elliptocytes | elliptocyte; ovalocytes; ovalocyte; elliptocytosis; ovalocytosis; pencil cells; pencil cell | Oval cells are easy to see but few people attach a disease to them.
z | Dacryocytes | dacryocyte; teardrop cells; tear drop cells; teardrop cell; teardrops; tear drop cell; teardrop | Teardrop cells are famous in human marrow disease, less so in animals.
z | Stomatocytes | stomatocyte; stomatocytosis; mouth cells; mouth cell | Linked with inherited disorders in Malamutes and Schnauzers.
z | Ghost cells | ghost cell; red cell ghosts; ghosts; RBC ghosts; ghost red cells; hemolysis; lysed red cells; intravascular hemolysis; ghost; ghost red cell; lysed red cell | Empty red cell shells point to bursting inside vessels, but are often missed.
z | Siderocytes | siderocyte; pappenheimer bodies; siderotic granules; pappenheimer body; sideroblasts; iron inclusions; siderotic granule; sideroblast; iron inclusion | Iron granules look like stippling, so many readers misname them.
z | Giant platelets | macroplatelets; giant platelet; large platelets; shift platelets; macrothrombocytes; macroplatelet; stress platelets; megathrombocytes; macrothrombocytopenia; large platelet; shift platelet; macrothrombocyte; stress platelet; megathrombocyte | Expected in many Cavaliers, so they are often noted and ignored.
z | Smudge cells | smudge cell; basket cells; ruptured cells; lysed cells; broken cells; basket cell; ruptured leukocytes; ruptured cell; lysed cell; broken cell; ruptured leukocyte | Usually the result of rough smearing, so people forget to list them.
z | Pelger-Huet anomaly | pelger huet; hyposegmented neutrophils; hyposegmentation; pseudo pelger huet; PHA; pelger huet cells; hyposegmented neutrophil; pelger huet neutrophils; pelger huet anomalies; hyposegmentations; pelger huet cell; pelger huet neutrophil | A harmless inherited trait that mimics a severe left shift, best known in Australian Shepherds.
z | Leukopenia | low white cells; low white count; low white blood cell count; low white cell count; pancytopenia; low white cell | Empty-looking fields suggest it, but the count makes the diagnosis.
z | Neutropenia | low neutrophils; low neutrophil | Parvo makes it famous, though it is usually read from the differential.
z | Lymphocytosis | high lymphocytes; increased lymphocytes; high lymphocyte; increased lymphocyte | A frightened cat can show it, but it is a count more than a picture.
z | Lymphopenia | low lymphocytes; low lymphocyte | Part of the stress pattern, and rarely named by itself.
z | Monocytosis | high monocytes; increased monocytes; monocytes; high monocyte; increased monocyte; monocyte; activated monocytes | Seldom the headline, because it follows so many kinds of inflammation.
z | Basophilia | basophils; increased basophils; basophil; increased basophil | Basophils are so rare that many readers fail to recognize them.
z | Stress leukogram | stress leucogram; steroid leukogram; steroid leucogram | A pattern of several counts that readers may not think of as one finding.
z | Thrombocytosis | high platelets; increased platelets; high platelet; increased platelet | Extra platelets rarely worry people as much as missing ones.
z | Anaplasma | anaplasma phagocytophilum; anaplasma marginale; anaplasmosis; granulocytic anaplasmosis; anaplasma platys | Seen in neutrophils, red cells or platelets depending on the species.
z | Ehrlichia | ehrlichiosis; ehrlichia ewingii; ehrlichia canis; rickettsia | Tests have replaced the hunt for it, since it is rarely visible in blood.
z | Morulae | morula; ehrlichia morula; anaplasma morulae | Mulberry-like clusters of bacteria in white cells that are easy to miss.
z | Heartworm microfilariae | microfilaria; microfilariae; heartworm; heartworms; dirofilaria; dirofilaria immitis; microfilaremia; heartworm larvae; microfilarial larvae; heartworm microfilaria | Everyone knows heartworm, but most people test antigen instead of looking.
z | Cytauxzoon | cytauxzoon felis; cytauxzoonosis; bobcat fever; signet ring piroplasms; cytauxzoons | Signet-ring forms in a very sick cat, familiar mainly in the south-central US.
z | Distemper inclusions | distemper inclusion bodies; distemper; canine distemper inclusions; viral inclusions; lentz bodies; distemper inclusion; canine distemper; viral inclusion bodies; inclusion bodies; inclusion body; inclusions; distemper inclusion body; distempers; canine distemper inclusion; viral inclusion; lentz body; viral inclusion body; inclusion | A classic photo that few people have found in a real patient.
z | Bacteria | bacteremia; intracellular bacteria; septicemia; sepsis; rods; cocci; phagocytosed bacteria; rod | Finding them in blood is dramatic and rare, and stain dirt can fool you.
z | Metamyelocytes | metamyelocyte; myelocytes; myelocyte; promyelocytes; promyelocyte | Cells younger than bands show a severe shift that many readers lump together.
z | Donut-shaped neutrophils | doughnut nuclei; ring form neutrophils; donut neutrophils; donut nuclei; ring neutrophils; ring nuclei; donut shaped neutrophil; ring form neutrophil; donut neutrophil; ring neutrophil | Ring nuclei are a subtle sign of rapid neutrophil release, and normal in some rodents.
z | Lipemia | lipemic smear; fat droplets; lipid droplets | Noticed in the tube first, but it also smears the background and distorts cells.
z | Stain precipitate | stain debris; stain artifact; precipitate; stain deposit; stain sediment; precipitates | Purple grit that everyone has mistaken for parasites at least once.
z | Artifact | drying artifact; water artifact; refractile artifact; storage artifact; smear artifact; moth eaten red cells; drying artefact; poor smear; artifacts; moth eaten red cell; artefact; artefacts; thick smear; hemolyzed sample | Drying and water spots cause many false alarms, yet they are rarely offered.
z | Mast cells | mastocytemia; mast cell; circulating mast cells; mastocythemia; mastocytosis; circulating mast cell | Finding one in blood raises concern for mast cell disease, but it is unusual.
z | Plasma cells | plasma cell; flame cells; flame cell | They belong in marrow and lymph nodes, so few expect them in blood.
z | Large granular lymphocytes | LGL; LGLs; granular lymphocytes; granular lymphocyte; large granular lymphocyte | Pink-granuled cells matter in some leukemias, but the name is long.
z | Trypanosomes | trypanosoma; trypanosome; trypanosoma cruzi; trypanosoma evansi; trypanosoma theileri; trypanosomiasis; trypomastigotes; trypanosomas; trypomastigote | Striking, wavy organisms that are common in the tropics and rare in US clinics.
z | Hemoglobin crystals | HB crystals; crystallized hemoglobin | Sometimes seen in cats, where they usually mean nothing.
z | Platelet satellitism | platelet satellitosis; satellitism; platelet rosettes; platelet satellites | Platelets ring a white cell in the sample tube, which fools the count.
z | Heterophilia | high heterophils; increased heterophils; elevated heterophils | The bird and reptile version of a high neutrophil count.
z | Toxic heterophils | toxic heterophil; heterophil toxicity | Birds and reptiles have heterophils instead of neutrophils, and illness changes them too.
z | Eosinopenia | low eosinophils; decreased eosinophils | Part of a stress pattern, and easy to miss because few are normal.
o | Torocytes | torocyte; punched out cells; punched out red cells; punched out cell; punched out red cell | Punched-out cells that imitate iron deficiency but come from smear making.
o | Knizocytes | knizocyte; folded cells; folded red cells; pinched cells; folded cell; folded red cell; pinched cell | A folded cell with a central bar that even many textbooks skip.
o | Hepatozoon | hepatozoon canis; hepatozoonosis; hepatozoon americanum; hepatozoon gamonts; hepatozoons | Capsule-shaped forms in white cells, seen mainly with the Old World species.
o | Theileria | theileriosis; theileria equi; babesia equi; theileria orientalis; koch bodies; theileria parva; koch body | Important in cattle and horses, but often grouped with Babesia.
o | Histoplasma | histoplasmosis; histoplasma capsulatum | Usually found in tissue samples, and only occasionally inside blood white cells.
o | Leishmania | leishmania amastigotes; leishmaniasis; amastigotes; amastigote | Marrow and lymph nodes are the usual places to look, not blood.
o | Toxoplasma | toxoplasma gondii; toxoplasma tachyzoites; toxoplasmosis; tachyzoites; tachyzoite | Very rarely circulates where a smear can catch it.
o | Malaria | plasmodium; malaria parasites; avian malaria; malaria parasite | Routine for penguin and falcon vets, and forgotten by everyone else.
o | Haemoproteus | hemoproteus | A bird blood parasite that curls around the red cell nucleus.
o | Leucocytozoon | leukocytozoon; leucocytozoons; leukocytozoons | Distorts bird blood cells so badly that the host cell is hard to identify.
o | Bartonella | bartonella henselae | Lives in red cells, but routine stains almost never show it.
o | Spirochetes | borrelia; spirochete; relapsing fever borrelia; borrelia turicatae | Relapsing fever is the rare time a spiral bacterium appears in blood.
o | Chediak-Higashi granules | chediak higashi; chediak higashi syndrome; giant granules; large neutrophil granules; chediak higashi granule; giant granule; large neutrophil granule | Oversized granules in smoke-colored Persians, remembered from exams.
o | Birman cat neutrophil granulation | birman granules; birman cat neutrophil granulation anomaly; azurophilic granules; birman granule; azurophilic granule | A harmless breed trait that can be mistaken for toxic granulation.
o | Mucopolysaccharidosis granules | alder reilly bodies; alder reilly granules; metachromatic granules; MPS granules; mucopolysaccharidosis; alder reilly anomaly; gangliosidosis; lysosomal storage disease; mucopolysaccharidosis granule; alder reilly body; alder reilly granule; metachromatic granule; mps granule | Storage disease leaves dark granules in white cells, a rare find.
o | May-Hegglin anomaly | may hegglin; may hegglin inclusions; MYH9 macrothrombocytopenia; may hegglin anomalies; may hegglin inclusion | Reported in a Pug, with giant platelets and blue neutrophil inclusions.
o | Megakaryocytes | megakaryocyte; micromegakaryocytes; micromegakaryocyte; megakaryocyte nuclei | A giant marrow cell that seldom escapes into the bloodstream.
o | Dysplasia | dysplastic cells; myelodysplasia; megaloblasts; dysplastic neutrophils; megaloblastic cells; giant neutrophils; giant neutrophil; giant bands; dysplastic cell; megaloblast; dysplastic neutrophil; megaloblastic cell | Mismatched, odd-looking cells suggest marrow disease, but calling it takes training.
o | Mitotic figures | mitosis; mitoses; mitose | A dividing cell in blood is unusual enough to raise concern for cancer.
o | Pyknotic cells | pyknosis; pyknotic nuclei; karyorrhexis; apoptotic cells; apoptotic cell; karyolysis; degenerate neutrophils; pyknotic neutrophils; pyknotic cell; degenerate neutrophil; pyknotic neutrophil | Dying cells with dense nuclei, often just from an old sample.
o | Sideroleukocytes | sideroleukocyte; hemosiderin; hemosiderin laden neutrophils; hemosiderin in neutrophils; hemosiderins; hemosiderin laden neutrophil; hemosiderin in neutrophil | White cells carrying iron after red cell destruction, a term few people use.
o | Erythrophages | erythrophagocytosis; erythrophagia; hemophagocytosis; erythrophage; hemophagocytic cells; hemophagocytic cell | A white cell caught eating a red cell supports immune destruction.
o | Cabot rings | | Thin purple loops that hematology fans know and few have seen.
o | Mott cells | mott cell; russell bodies; russell body | Plasma cells stuffed with antibody globules, usually met in marrow.
o | Auer rods | | A hallmark of human leukemia that is hardly ever described in animals.
o | LE cells | LE cell; lupus erythematosus cells; lupus erythematosus cell | A historical lupus test that newer antibody tests replaced.
o | Histiocytes | circulating histiocytes; macrophages; macrophage; malignant histiocytes; histiocyte; circulating histiocyte; malignant histiocyte | Tissue cells that reach the blood only in unusual disease.
o | Hypogranular platelets | hypogranular platelet; activated platelets; vacuolated platelets; degranulated platelets; activated platelet; vacuolated platelet; degranulated platelet | Pale platelets are easy to overlook and often reflect handling.
o | Leukergy | leukocyte aggregates; leukocyte aggregation; white cell clumping; neutrophil aggregates; leukoagglutination; white cell clumps; leukocyte clumping; leukergies; leukoagglutinations; white cell clump | White cells clumped together, a finding that can lower the machine count.
o | Dimorphic red cells | dimorphic population; two red cell populations; dimorphism; dimorphic RBC population; dual red cell population; dimorphic red cell; dimorphisms | Two red cell populations can follow a transfusion or iron treatment.
o | Fibrin strands | fibrin; fibrin clump; clot; microclots; clots; clotted sample; fibrins; fibrin clumps; microclot | Mean the sample clotted, so it should be redrawn rather than read.
o | Cryoglobulin | cryoprecipitate; cryoglobulins; protein precipitate; blue background; increased background protein; protein background; cryoprecipitates | Protein that settles in cool blood is a rarity tied to abnormal antibodies.
o | Polycythemia | erythrocytosis; hemoconcentration; hemoconcentrations | Too many red cells make a thick smear, but the hematocrit tells the story.
o | Leptocytes | leptocyte; thin red cells; thin red cell | Thin, folded cells that most people group with target cells.
o | Acanthocheilonema | dipetalonema; acanthocheilonema reconditum; dipetalonema reconditum | The harmless worm larva that must be told apart from heartworm.
o | Setaria | setaria digitata; setaria equina | A usually harmless abdominal worm of cattle and horses with larvae in blood.
o | Fungal organisms | yeast; fungi; fungus; candida; yeasts; cryptococcus; hyphae | Yeasts in blood are rare and mean severe, widespread infection.
o | Endothelial cells | circulating endothelial cells; endothelial cell; circulating endothelial cell | Vessel lining scraped off by the needle can puzzle the reader.
o | Hemogregarines | hemogregarine; haemogregarina; haemogregarines; hemogregarina | Sausage-shaped parasites in the red cells of snakes and turtles.
o | Sezary cells | sezary cell; sezary syndrome | Cancerous T cells with folded nuclei that spill from the skin into the blood.
o | Anisokaryosis | variation in nuclear size | Uneven nuclei hint that cancer cells are circulating.
q | Sickle cells | sickle cell; drepanocytes; drepanocyte; sickled cells; sickled red cells; sickling; sickle shaped cells; sickled cell; sickled red cell; sickle shaped cell | Deer blood often sickles in the tube. In most deer it is a harmless laboratory finding, not a sign of anemia.
x | Urine casts | urinary cast; casts; crystals; struvite; calcium oxalate; struvite crystals; urine crystals | That is a urine sediment finding.
x | Hypoalbuminemia | azotemia; hyperglycemia; hypercalcemia; high ALT; low albumin; hypoglycemia; hyperkalemia | That comes from a chemistry panel, not a smear.
x | Prolonged PT | prolonged PTT; prolonged clotting time; prolonged APTT | That is a measured value, not something you see under the microscope.
`),
  prompt("dog-tumor", "A tumor of dogs", "Benign or malignant, any site. Tumor types and tumors named by organ both count.", `
h | Mast cell tumor | MCT; mastocytoma; mast cell; mast cell sarcoma; mast cell disease; mastocytosis; mast cell cancer; mast cell tumors; mastocytomas; mast cells; mast cell sarcomas; mast cell cancers | Any dog lump could be one, so vets name it almost by reflex.
h | Lymphoma | lymphosarcoma; LSA; multicentric lymphoma; B cell lymphoma; T cell lymphoma; T zone lymphoma; lymphoid cancer; malignant lymphoma; large cell lymphoma; lymphomas; lymphosarcomas; multicentric lymphomas; b cell lymphomas; t cell lymphomas; t zone lymphomas; lymphoid cancers; malignant lymphomas; large cell lymphomas; cancer of the lymph nodes; lymph node cancer; lymph node tumor; malignant lymphosarcoma; lymphatic cancer; GI lymphoma; alimentary lymphoma; mediastinal lymphoma; intestinal lymphoma; renal lymphoma; hepatosplenic lymphoma; indolent lymphoma | One of the most common dog cancers, usually found as big lymph nodes.
h | Osteosarcoma | OSA; bone cancer; bone tumor; osteogenic sarcoma; appendicular osteosarcoma; osteosarcomas; bone cancers; bone tumors; osteogenic sarcomas; appendicular osteosarcomas; osteolytic sarcoma; osteolytic tumor; primary bone tumor; osteoblastic sarcoma; telangiectatic osteosarcoma; axial osteosarcoma; sarcoma of bone | The bone cancer everyone pictures in a limping giant breed.
h | Lipoma | fatty tumor; fatty lump; infiltrative lipoma; fat tumor; lipomas; fatty tumors; infiltrative lipomas; fat tumors; angiolipoma | The soft fatty lump that nearly every older Labrador seems to have.
h | Hemangiosarcoma | HSA; splenic hemangiosarcoma; angiosarcoma; splenic tumor; splenic cancer; spleen tumor; cutaneous hemangiosarcoma; right atrial hemangiosarcoma; cardiac hemangiosarcoma; spleen cancer; hemangiosarcomas; splenic hemangiosarcomas; angiosarcomas; splenic tumors; splenic cancers; spleen tumors; cutaneous hemangiosarcomas; right atrial hemangiosarcomas; cardiac hemangiosarcomas; spleen cancers; splenic mass; tumor of the spleen; haemangiosarcoma; cancer of the spleen; hemangiosarcoma of the spleen; hepatic hemangiosarcoma; retroperitoneal hemangiosarcoma | Feared as the bleeding spleen tumor that appears without warning.
p | Transmissible venereal tumor | TVT; CTVT; canine transmissible venereal tumor; sticker sarcoma; stickers sarcoma; sticker tumor; canine transmissible venereal sarcoma; venereal tumor; transmissible venereal tumors; canine transmissible venereal tumors; sticker sarcomas; stickers sarcomas; sticker tumors; canine transmissible venereal sarcomas; venereal tumors | The great trivia tumor: living cancer cells pass from dog to dog.
m | Melanoma | malignant melanoma; oral melanoma; digital melanoma; melanosarcoma; ocular melanoma; uveal melanoma; melanomas; malignant melanomas; oral melanomas; digital melanomas; melanosarcomas; ocular melanomas; uveal melanomas; iris melanoma | Well known in the mouth, where it is usually malignant.
m | Mammary tumor | mammary carcinoma; mammary cancer; mammary adenoma; breast cancer; mammary adenocarcinoma; mammary gland tumor; benign mixed mammary tumor; inflammatory mammary carcinoma; MGT; mammary mixed tumor; inflammatory carcinoma; mammary gland carcinoma; mammary gland adenocarcinoma; mammary tumors; mammary carcinomas; mammary cancers; mammary adenomas; breast cancers; mammary adenocarcinomas; mammary gland tumors; benign mixed mammary tumors; inflammatory mammary carcinomas; mammary mixed tumors; inflammatory carcinomas; mammary gland carcinomas; mammary gland adenocarcinomas; mammary mass; tumor of the mammary gland; mammary gland cancer; carcinoma of the mammary gland; mammary neoplasia; mammary sarcoma | Common in unspayed females, so spay talks keep it in mind.
m | Squamous cell carcinoma | SCC; subungual squamous cell carcinoma; tonsillar squamous cell carcinoma; squamous cell carcinomas; subungual squamous cell carcinomas; tonsillar squamous cell carcinomas | A familiar oral and toe cancer, though often associated with cats first.
m | Soft tissue sarcoma | STS; spindle cell tumor; spindle cell sarcoma; soft tissue sarcomas; spindle cell tumors; spindle cell sarcomas | An everyday umbrella term that some skip in favor of a specific tumor.
m | Histiocytoma | cutaneous histiocytoma; button tumor; canine cutaneous histiocytoma; histiocytomas; cutaneous histiocytomas; button tumors; canine cutaneous histiocytomas | The red button on a young dog that often disappears by itself.
m | Transitional cell carcinoma | TCC; urothelial carcinoma; bladder cancer; bladder tumor; UC; urinary bladder cancer; transitional cell carcinomas; urothelial carcinomas; bladder cancers; bladder tumors; urinary bladder cancers; carcinoma of the bladder; bladder carcinoma; tumor of the bladder; urothelial cell carcinoma; urothelial cancer; bladder mass | Known as the Scottish Terrier's bladder cancer.
m | Fibrosarcoma | FSA; oral fibrosarcoma; biologically high grade histologically low grade fibrosarcoma; fibrosarcomas; oral fibrosarcomas; biologically high grade histologically low grade fibrosarcomas | Recognized in dogs, though vaccine sites in cats made it famous.
m | Anal sac adenocarcinoma | AGASACA; anal gland adenocarcinoma; anal sac tumor; anal gland tumor; apocrine gland adenocarcinoma of the anal sac; apocrine gland anal sac adenocarcinoma; anal gland cancer; anal sac carcinoma; ASACA; ASAC; anal sac apocrine gland adenocarcinoma; anal sac gland carcinoma; anal gland carcinoma; anal sac adenocarcinomas; anal gland adenocarcinomas; anal sac tumors; anal gland tumors; apocrine gland anal sac adenocarcinomas; anal gland cancers; anal sac carcinomas; anal sac apocrine gland adenocarcinomas; anal sac gland carcinomas; anal gland carcinomas; carcinoma of the anal sac; adenocarcinoma of the anal sac; anal sac cancer; anal gland mass | Remembered for pushing blood calcium up from a tiny primary mass.
m | Insulinoma | beta cell tumor; islet cell tumor; islet cell carcinoma; pancreatic beta cell tumor; insulinomas; beta cell tumors; islet cell tumors; islet cell carcinomas; pancreatic beta cell tumors; insulin secreting tumor | Easy to recall as the cause of low blood sugar in an older dog.
m | Meningioma | intracranial meningioma; spinal meningioma; meningiomas; intracranial meningiomas; spinal meningiomas | The first brain tumor most people learn.
m | Thyroid carcinoma | thyroid tumor; thyroid cancer; thyroid adenoma; thyroid adenocarcinoma; medullary thyroid carcinoma; C-cell tumor; thyroid c cell tumor; thyroid carcinomas; thyroid tumors; thyroid cancers; thyroid adenomas; thyroid adenocarcinomas; medullary thyroid carcinomas; c cell tumors; thyroid c cell tumors; thyroid neoplasia; carcinoma of the thyroid; thyroid mass; follicular thyroid carcinoma; ectopic thyroid carcinoma | Dogs get malignant thyroid masses, unlike the mostly benign ones in cats.
m | Papilloma | wart; warts; oral papilloma; papillomatosis; papillomas; viral papilloma; cutaneous papilloma; oral papillomas; viral papillomas; cutaneous papillomas | Warts in puppies' mouths are common, but some forget they are tumors.
m | Perianal adenoma | hepatoid gland adenoma; perianal tumor; circumanal gland adenoma; perianal gland adenoma; hepatoid tumor; circumanal adenoma; perianal gland tumor; perianal adenomas; hepatoid gland adenomas; perianal tumors; circumanal gland adenomas; perianal gland adenomas; hepatoid tumors; circumanal adenomas; perianal gland tumors | Linked with intact old males, because testosterone feeds it.
m | Chondrosarcoma | CSA; cartilage tumor; chondrosarcomas; cartilage tumors | Often mentioned as the second bone cancer after osteosarcoma.
m | Brain tumor | intracranial tumor; brain cancer; intracranial neoplasia; brain tumors; intracranial tumors; brain cancers; brain mass; tumor of the brain; intracranial mass; brain neoplasia | A general answer that many players replace with meningioma or glioma.
m | Sertoli cell tumor | sertoli; sertolioma; sertoli cell tumors; sertoliomas | Known for turning a male dog's hormones upside down.
m | Sarcoma | sarcomas; malignant mesenchymal tumor; mesenchymal tumor | A broad family name, so most people give a member instead.
m | Carcinoma | adenocarcinoma; carcinomas; adenocarcinomas; epithelial tumor; malignant epithelial tumor | Correct but general, which makes it an uncommon first choice.
m | Sebaceous adenoma | sebaceous gland tumor; sebaceous epithelioma; sebaceous gland adenoma; sebaceous hyperplasia; sebaceous adenocarcinoma; sebaceous carcinoma; sebaceous gland adenocarcinoma; sebaceous adenomas; sebaceous gland tumors; sebaceous epitheliomas; sebaceous gland adenomas; sebaceous adenocarcinomas; sebaceous carcinomas; sebaceous gland adenocarcinomas | The warty bump on many old Cocker Spaniels and Poodles.
m | Skin tumor | skin cancer; cutaneous tumor; skin tumors; skin cancers; cutaneous tumors; skin mass; cutaneous neoplasia; tumor of the skin; subcutaneous tumor; dermal tumor | General and true, though the question invites something more specific.
m | Oral tumor | mouth tumor; oral cancer; mouth cancer; oral tumors; mouth tumors; oral cancers; mouth cancers; oral mass; oral neoplasia; tumor of the mouth | A useful location-based answer that covers several cancers.
m | Liver tumor | liver cancer; hepatic tumor; hepatic neoplasia; liver tumors; liver cancers; hepatic tumors; liver mass; cancer of the liver; hepatic cancer; hepatic mass; tumor of the liver | Seen on many ultrasound reports, usually before the exact type is known.
m | Lung tumor | lung cancer; pulmonary carcinoma; pulmonary adenocarcinoma; primary lung tumor; bronchogenic carcinoma; bronchoalveolar carcinoma; lung carcinoma; pulmonary tumor; lung adenocarcinoma; bronchial carcinoma; primary pulmonary carcinoma; lung tumors; lung cancers; pulmonary carcinomas; pulmonary adenocarcinomas; primary lung tumors; bronchogenic carcinomas; bronchoalveolar carcinomas; lung carcinomas; pulmonary tumors; lung adenocarcinomas; bronchial carcinomas; primary pulmonary carcinomas; lung mass; cancer of the lung; pulmonary cancer; pulmonary neoplasia; tumor of the lung | Primary lung cancer is less common in dogs than spread from elsewhere.
m | Testicular tumor | testicular cancer; testicular neoplasia; testicular tumors; testicular cancers; tumor of the testicle; testicle tumor; testicle cancer; testicular mass | Common in old intact males, but people often name one of the three types.
m | Leukemia | acute lymphoblastic leukemia; chronic lymphocytic leukemia; CLL; ALL; AML; acute myeloid leukemia; lymphocytic leukemia; chronic myeloid leukemia; acute leukemia | A blood cancer, so some do not think of it as a tumor.
m | Round cell tumor | round cell neoplasia; discrete cell tumor; round cell neoplasm | A cytology category that covers mast cell tumor, lymphoma, histiocytoma and others.
m | Cancer | malignancy; malignant tumor; cancers | It only repeats the prompt, but it is hard to call it wrong.
z | Histiocytic sarcoma | malignant histiocytosis; HS; disseminated histiocytic sarcoma; hemophagocytic histiocytic sarcoma; malignant histiocytoma; histiocytic sarcomas; disseminated histiocytic sarcomas; hemophagocytic histiocytic sarcomas; malignant histiocytomas | Strongly tied to Bernese Mountain Dogs and Flat-Coated Retrievers.
z | Hemangioma | haemangioma; splenic hemangioma; cutaneous hemangioma; conjunctival hemangioma; hemangiomas; haemangiomas; splenic hemangiomas; cutaneous hemangiomas; conjunctival hemangiomas | The benign cousin that hemangiosarcoma overshadows.
z | Hemangiopericytoma | HPC; perivascular wall tumor; canine hemangiopericytoma; PWT; hemangiopericytomas; perivascular wall tumors; canine hemangiopericytomas | An older name that now sits under perivascular wall tumors.
z | Peripheral nerve sheath tumor | PNST; nerve sheath tumor; malignant peripheral nerve sheath tumor; MPNST; neurofibrosarcoma; brachial plexus tumor; peripheral nerve sheath tumors; nerve sheath tumors; malignant peripheral nerve sheath tumors; neurofibrosarcomas; brachial plexus tumors; nerve tumor | Easy to mistake for a sprain when it grows in the foreleg nerves.
z | Schwannoma | neurofibroma; neurinoma; neurilemmoma; malignant schwannoma; schwannomas; neurofibromas; neurinomas; neurilemmomas; malignant schwannomas | A nerve tumor name that is more familiar from human medicine.
z | Multiple myeloma | myeloma; MM; myeloma related disorder; multiple myelomas; myelomas | Vets recall its punched-out bones and high globulin, but it is uncommon.
z | Plasmacytoma | extramedullary plasmacytoma; plasma cell tumor; cutaneous plasmacytoma; EMP; solitary plasmacytoma; plasmacytomas; extramedullary plasmacytomas; plasma cell tumors; cutaneous plasmacytomas; solitary plasmacytomas | A small, usually benign bump that rarely gets much attention.
z | Pheochromocytoma | phaeochromocytoma; pheo; adrenal medullary tumor; pheochromacytoma; pheochromocytomas; phaeochromocytomas; pheos; adrenal medullary tumors; pheochromacytomas | Hard to spell and hard to diagnose, since its signs come and go.
z | Adrenal tumor | adrenocortical carcinoma; adrenal adenoma; adrenocortical adenoma; adrenal carcinoma; adrenal gland tumor; adrenocortical tumor; adrenal cortical tumor; adrenal adenocarcinoma; adrenal tumors; adrenocortical carcinomas; adrenal adenomas; adrenocortical adenomas; adrenal carcinomas; adrenal gland tumors; adrenocortical tumors; adrenal cortical tumors; adrenal adenocarcinomas; adrenal mass; adrenal neoplasia; adrenal cancer | Causes a minority of Cushing's cases, so the pituitary gets named first.
z | Pituitary tumor | pituitary adenoma; pituitary macroadenoma; macroadenoma; pituitary macrotumor; pituitary gland tumor; pituitary microadenoma; pituitary carcinoma; corticotroph adenoma; pituitary tumors; pituitary adenomas; pituitary macroadenomas; macroadenomas; pituitary macrotumors; pituitary gland tumors; pituitary microadenomas; pituitary carcinomas; corticotroph adenomas; pituitary mass; pituitary neoplasia | Behind most canine Cushing's, yet people think of the disease and not the tumor.
z | Chemodectoma | aortic body tumor; heart base tumor; paraganglioma; carotid body tumor; nonchromaffin paraganglioma; aortic body carcinoma; chemodectomas; aortic body tumors; heart base tumors; paragangliomas; carotid body tumors; nonchromaffin paragangliomas; aortic body carcinomas | Grows at the heart base, mainly in Boxers and other flat-faced breeds.
z | Heart tumor | cardiac tumor; right atrial tumor; right atrial mass; heart tumors; cardiac tumors; right atrial tumors; cardiac mass; cardiac neoplasia; heart cancer; tumor of the heart; heart base mass | Most people name hemangiosarcoma instead of the location.
z | Prostatic carcinoma | prostate cancer; prostatic adenocarcinoma; prostate tumor; prostatic tumor; prostate carcinoma; prostatic cancer; prostatic carcinomas; prostate cancers; prostatic adenocarcinomas; prostate tumors; prostatic tumors; prostate carcinomas; prostatic cancers; prostatic neoplasia; carcinoma of the prostate; cancer of the prostate | Neutering does not prevent it, which surprises many people.
z | Seminoma | seminomas | One of the three common testicular tumors, usually listed after Sertoli.
z | Leydig cell tumor | interstitial cell tumor; interstitial cell adenoma; leydig tumor; leydig cell tumors; interstitial cell tumors; interstitial cell adenomas; leydig tumors | The quietest testicular tumor, often found by chance.
z | Leiomyoma | vaginal leiomyoma; fibroid; uterine leiomyoma; smooth muscle tumor; intestinal leiomyoma; leiomyomas; vaginal leiomyomas; fibroids; uterine leiomyomas; smooth muscle tumors; intestinal leiomyomas | A benign smooth muscle mass that is typical in the vagina of older intact females.
z | Leiomyosarcoma | LMS; intestinal leiomyosarcoma; leiomyosarcomas; intestinal leiomyosarcomas | Found in the gut wall, where lymphoma gets thought of first.
z | Gastrointestinal stromal tumor | GIST; gastrointestinal stromal tumors | Split from leiomyosarcoma by special stains, so older lists omit it.
z | Glioma | brain glioma; gliomatosis cerebri; gliomas; brain gliomas; gliomatosis | Favors flat-faced breeds such as Boxers and Boston Terriers.
z | Astrocytoma | glioblastoma; glioblastoma multiforme; GBM; astrocytomas; glioblastomas | A glioma subtype that usually needs biopsy or necropsy to name.
z | Oligodendroglioma | oligodendrogliomas | Another glioma of flat-faced dogs, with a name few volunteer.
z | Acanthomatous ameloblastoma | ameloblastoma; acanthomatous epulis; canine acanthomatous ameloblastoma; basal cell carcinoma of the gingiva; peripheral ameloblastoma; CAA; acanthomatous ameloblastomas; ameloblastomas; canine acanthomatous ameloblastomas; peripheral ameloblastomas | Invades jawbone but does not spread, a point dentists stress.
z | Epulis | epulides; peripheral odontogenic fibroma; fibromatous epulis; ossifying epulis; gingival tumor; gum tumor; POF; epulide; peripheral odontogenic fibromas; gingival tumors; gum tumors | An old catch-all for gum masses that many clinics still use.
z | Nasal tumor | nasal adenocarcinoma; nasal carcinoma; nasal cancer; sinonasal tumor; nose cancer; intranasal tumor; nasal chondrosarcoma; nasal tumors; nasal adenocarcinomas; nasal carcinomas; nasal cancers; sinonasal tumors; nose cancers; intranasal tumors; nasal chondrosarcomas; nasal neoplasia; nasal mass; nasal sarcoma; nasal lymphoma | Suspected when an older dog bleeds from one nostril.
z | Hepatocellular carcinoma | HCC; hepatoma; hepatocellular adenoma; massive hepatocellular carcinoma; hepatocellular carcinomas; hepatomas; hepatocellular adenomas; massive hepatocellular carcinomas | Often a single large mass that surgeons can remove.
z | Bile duct carcinoma | cholangiocarcinoma; biliary carcinoma; cholangiocellular carcinoma; bile duct adenoma; biliary adenoma; bile duct carcinomas; cholangiocarcinomas; biliary carcinomas; cholangiocellular carcinomas; bile duct adenomas; biliary adenomas | Less common than hepatocellular tumors, so it is often left out.
z | Renal carcinoma | kidney cancer; renal cell carcinoma; kidney tumor; renal tumor; renal adenocarcinoma; RCC; renal carcinomas; kidney cancers; renal cell carcinomas; kidney tumors; renal tumors; renal adenocarcinomas; carcinoma of the kidney; renal cancer; renal neoplasia; cancer of the kidney; renal mass | Uncommon, but it can push the red cell count up.
z | Gastric carcinoma | stomach cancer; gastric adenocarcinoma; stomach tumor; gastric cancer; gastric tumor; gastric carcinomas; stomach cancers; gastric adenocarcinomas; stomach tumors; gastric cancers; gastric tumors | Rare overall, with Belgian Shepherds and Chow Chows overrepresented.
z | Intestinal adenocarcinoma | intestinal tumor; colorectal carcinoma; colon cancer; rectal adenocarcinoma; intestinal carcinoma; colonic adenocarcinoma; intestinal cancer; small intestinal adenocarcinoma; colorectal adenocarcinoma; rectal carcinoma; bowel cancer; intestinal adenocarcinomas; intestinal tumors; colorectal carcinomas; colon cancers; rectal adenocarcinomas; intestinal carcinomas; colonic adenocarcinomas; intestinal cancers; small intestinal adenocarcinomas; colorectal adenocarcinomas; rectal carcinomas; bowel cancers | Gut lymphoma is more familiar, though this one often causes blockage.
z | Rectal polyp | colorectal polyp; polyp; rectal polyps; adenomatous polyp; polyps; colorectal polyps; adenomatous polyps | Found on a rectal exam after bloody stool, and many forget polyps are tumors.
z | Pancreatic carcinoma | pancreatic cancer; pancreatic adenocarcinoma; exocrine pancreatic carcinoma; pancreatic tumor; pancreatic exocrine carcinoma; pancreatic carcinomas; pancreatic cancers; pancreatic adenocarcinomas; exocrine pancreatic carcinomas; pancreatic tumors; pancreatic exocrine carcinomas; pancreatic adenoma | Aggressive and rare, so insulinoma is the pancreas tumor people name.
z | Mesothelioma | mesotheliomas | Suspected with unexplained fluid around the heart or lungs, but tough to confirm.
z | Thymoma | thymic tumor; thymic carcinoma; thymomas; thymic tumors; thymic carcinomas | A chest mass that can come with muscle weakness from myasthenia gravis.
z | Synovial cell sarcoma | synovial sarcoma; synovial tumor; joint tumor; synovial cell sarcomas; synovial sarcomas; synovial tumors; joint tumors | A joint cancer that many specimens turn out not to be after special stains.
z | Rhabdomyosarcoma | botryoid rhabdomyosarcoma; urinary bladder rhabdomyosarcoma; rhabdomyosarcomas; botryoid rhabdomyosarcomas; urinary bladder rhabdomyosarcomas | The grape-like bladder form strikes young large-breed dogs.
z | Liposarcoma | liposarcomas | Malignant fat tumors are rare, so everyone says lipoma.
z | Myxosarcoma | myxoma; myxofibrosarcoma; myxosarcomas; myxomas; myxofibrosarcomas | A slimy-textured sarcoma that is usually named only by the pathologist.
z | Fibroma | dermatofibroma; fibromas; dermatofibromas | A benign fibrous lump that rarely gets a name before biopsy.
z | Melanocytoma | benign melanoma; limbal melanocytoma; epibulbar melanocytoma; dermal melanocytoma; benign melanocytoma; limbal melanoma; melanocytomas; benign melanomas; limbal melanocytomas; epibulbar melanocytomas; dermal melanocytomas; benign melanocytomas; limbal melanomas | The preferred term for a benign pigmented tumor, but people still say melanoma.
z | Meibomian gland adenoma | eyelid tumor; meibomian adenoma; meibomian tumor; meibomian gland tumor; tarsal gland adenoma; meibomian epithelioma; meibomian gland adenomas; eyelid tumors; meibomian adenomas; meibomian tumors; meibomian gland tumors; tarsal gland adenomas; meibomian epitheliomas | The usual eyelid bump, though owners and vets just call it an eyelid mass.
z | Trichoblastoma | basal cell tumor; hair follicle tumor; hair matrix tumor; trichoblastomas; basal cell tumors; hair follicle tumors; hair matrix tumors | Many older "basal cell tumors" are now filed under this name.
z | Basal cell carcinoma | BCC; basal cell carcinomas | Very common in people but uncommon in dogs.
z | Infundibular keratinizing acanthoma | keratoacanthoma; intracutaneous cornifying epithelioma; ICE; IKA; cornifying epithelioma; infundibular keratinizing acanthomas; keratoacanthomas; intracutaneous cornifying epitheliomas; cornifying epitheliomas | Has collected several names, and Norwegian Elkhounds can grow many.
z | Multilobular osteochondrosarcoma | MLO; multilobular tumor of bone; chondroma rodens; multilobular osteoma; MLTB; multilobular osteochondroma; multilobular osteochondrosarcomas; multilobular osteomas; multilobular osteochondromas | A skull tumor described as a popcorn ball on imaging.
z | Cutaneous lymphoma | mycosis fungoides; epitheliotropic lymphoma; cutaneous T cell lymphoma; cutaneous epitheliotropic lymphoma; CTCL; cutaneous lymphomas; epitheliotropic lymphomas; cutaneous t cell lymphomas; cutaneous epitheliotropic lymphomas | Looks like skin disease, so it is often recognized late.
z | Granulosa cell tumor | granulosa theca cell tumor; GCT; granulosa cell tumors; granulosa theca cell tumors | Best known in mares, though female dogs get it too.
z | Tonsillar carcinoma | tonsil cancer; tonsillar tumor; tonsillar carcinomas; tonsil cancers; tonsillar tumors | A small site for a very aggressive cancer.
z | Metastatic tumor | metastasis; metastases; metastatic cancer; pulmonary metastasis; metastatic tumors; metastase; metastatic cancers | Common in practice, but it describes spread and not a starting point.
z | Spinal cord tumor | spinal tumor; vertebral tumor; spinal cord tumors; spinal tumors; vertebral tumors | Disc disease is far more common, so tumors come to mind later.
z | Choroid plexus tumor | choroid plexus papilloma; choroid plexus carcinoma; CPT; choroid plexus tumors; choroid plexus papillomas; choroid plexus carcinomas | Grows in the brain's fluid spaces and can cause hydrocephalus.
z | Ceruminous gland adenocarcinoma | ear canal tumor; ceruminous gland adenoma; ceruminous gland tumor; ceruminous adenoma; ear tumor; ceruminous gland carcinoma; ceruminous gland adenocarcinomas; ear canal tumors; ceruminous gland adenomas; ceruminous gland tumors; ceruminous adenomas; ear tumors; ceruminous gland carcinomas | Hides behind long-term ear infections.
z | Apocrine gland tumor | apocrine adenoma; sweat gland tumor; sweat gland carcinoma; apocrine carcinoma; apocrine adenocarcinoma; sweat gland adenoma; apocrine gland tumors; apocrine adenomas; sweat gland tumors; sweat gland carcinomas; apocrine carcinomas; apocrine adenocarcinomas; sweat gland adenomas; apocrine | Sweat gland tumors are uncommon and usually named on biopsy.
z | Undifferentiated pleomorphic sarcoma | malignant fibrous histiocytoma; MFH; undifferentiated sarcoma; giant cell tumor of soft parts; anaplastic sarcoma; pleomorphic sarcoma; undifferentiated pleomorphic sarcomas; malignant fibrous histiocytomas; undifferentiated sarcomas; anaplastic sarcomas; pleomorphic sarcomas | A label used when a sarcoma shows no clear origin.
z | Parathyroid adenoma | parathyroid tumor; parathyroid carcinoma; parathyroid adenocarcinoma; parathyroid adenomas; parathyroid tumors; parathyroid carcinomas; parathyroid adenocarcinomas | A pea-sized mass known for high calcium, with the Keeshond as the exam breed.
z | Skin tag | acrochordon; fibroepithelial polyp; acrochordons; fibroepithelial polyps | So harmless that few people count it as a tumor.
z | Ovarian tumor | ovarian cancer; ovarian carcinoma; ovarian adenocarcinoma; ovarian adenoma; ovarian tumors; ovarian cancers; ovarian carcinomas; ovarian adenocarcinomas; ovarian adenomas | Early spaying makes it uncommon in many countries.
z | Vascular tumor | blood vessel tumor; endothelial tumor | A general way to say hemangioma or hemangiosarcoma, which most players name directly.
z | Toe tumor | digital tumor; toe cancer; nail bed tumor | Squamous cell carcinoma and melanoma are the usual names behind a swollen toe.
z | Benign tumor | benign growth; adenoma | True for many dog lumps, but the label says little about the cell.
o | Trichoepithelioma | trichoepitheliomas | A benign hair follicle tumor that few can name without a report.
o | Pilomatricoma | pilomatrixoma; calcifying epithelioma of malherbe; malignant pilomatricoma; pilomatricomas; pilomatrixomas; malignant pilomatricomas | A gritty, calcified follicle tumor seen in Kerry Blue Terriers and Poodles.
o | Perianal adenocarcinoma | hepatoid gland carcinoma; perianal gland adenocarcinoma; perianal gland carcinoma; hepatoid gland adenocarcinoma; perianal adenocarcinomas; hepatoid gland carcinomas; perianal gland adenocarcinomas; perianal gland carcinomas; hepatoid gland adenocarcinomas | The rare malignant twin of the common perianal adenoma.
o | Osteoma | osteomas | A hard, benign skull lump that is seldom biopsied.
o | Chondroma | chondromas | Benign cartilage tumors are rare enough to be left off most lists.
o | Osteochondroma | multiple cartilaginous exostoses; osteochondromatosis; osteochondromas | Grows with the young dog and can stop when the skeleton matures.
o | Odontoma | complex odontoma; compound odontoma; odontogenic tumor; odontomas; complex odontomas; compound odontomas; odontogenic tumors | Contains real tooth tissue, often dozens of tiny teeth.
o | Plasma cell leukemia | | A rare blood-borne form of myeloma.
o | Glucagonoma | alpha cell tumor; glucagonomas; alpha cell tumors | A pancreatic tumor that shows itself through crusted feet.
o | Carcinoid | intestinal carcinoid; neuroendocrine tumor; hepatic carcinoid; neuroendocrine carcinoma; carcinoids; neuroendocrine tumors; neuroendocrine carcinomas | Comes from hormone cells of the gut or liver, and is rare in dogs.
o | Nephroblastoma | wilms tumor; thoracolumbar spinal tumor of young dogs; spinal nephroblastoma; nephroblastomas; wilms tumors; thoracolumbar spinal tumor of young dog; spinal nephroblastomas | A tumor of young dogs that can sit in the kidney or press on the spine.
o | Renal cystadenocarcinoma | cystadenocarcinoma; nodular dermatofibrosis; RCND; renal cystadenocarcinomas; cystadenocarcinomas | An inherited German Shepherd cancer that comes with firm skin nodules.
o | Myelolipoma | splenic myelolipoma; myelolipomas; splenic myelolipomas | A harmless mix of fat and marrow, usually found by chance.
o | Ependymoma | subependymoma; ependymomas; subependymomas | Arises from the lining of the brain ventricles and is very rare in dogs.
o | Medulloblastoma | primitive neuroectodermal tumor; PNET; medulloblastomas; primitive neuroectodermal tumors | A childhood brain cancer in people that is seldom reported in dogs.
o | Craniopharyngioma | craniopharyngiomas | Arises near the pituitary, where an adenoma is far more likely.
o | Olfactory neuroblastoma | esthesioneuroblastoma; esthesioneuroepithelioma; olfactory neuroblastomas; esthesioneuroblastomas; esthesioneuroepitheliomas | Starts from smell-sensing tissue, so it is mistaken for other nasal tumors.
o | Neuroblastoma | neuroblastomas | Mainly a tumor of children, with few canine reports.
o | Granular cell tumor | granular cell myoblastoma; granular cell tumors; granular cell myoblastomas | Classically a firm lump on the tongue.
o | Merkel cell tumor | merkel cell carcinoma; merkel cell tumors; merkel cell carcinomas | A round cell tumor that is easily confused with histiocytoma.
o | Dysgerminoma | dysgerminomas | The female counterpart of a seminoma, and just as easy to forget.
o | Ciliary body adenoma | iridociliary adenoma; intraocular tumor; iridociliary adenocarcinoma; ciliary body tumor; eye tumor; ciliary body adenocarcinoma; ciliary body adenomas; iridociliary adenomas; intraocular tumors; iridociliary adenocarcinomas; ciliary body tumors; eye tumors; ciliary body adenocarcinomas | The second most common tumor inside a dog's eye, after melanocytic ones.
o | Salivary gland adenocarcinoma | salivary gland tumor; salivary tumor; salivary carcinoma; salivary gland carcinoma; salivary adenocarcinoma; salivary gland adenocarcinomas; salivary gland tumors; salivary tumors; salivary carcinomas; salivary gland carcinomas; salivary adenocarcinomas | Most salivary swellings are mucoceles, so cancer comes to mind late.
o | Laryngeal tumor | laryngeal carcinoma; laryngeal cancer; laryngeal tumors; laryngeal carcinomas; laryngeal cancers | Voice change usually suggests paralysis before cancer.
o | Vaginal tumor | vaginal fibroma; vulvar tumor; vaginal cancer; vaginal tumors; vaginal fibromas; vulvar tumors; vaginal cancers | Usually benign, and usually called a vaginal mass or leiomyoma.
o | Urethral carcinoma | urethral tumor; urethral transitional cell carcinoma; urethral carcinomas; urethral tumors; urethral transitional cell carcinomas | Often lumped with bladder cancer, though it can stand alone.
o | Uterine carcinoma | uterine tumor; uterine adenocarcinoma; uterine cancer; uterine carcinomas; uterine tumors; uterine adenocarcinomas; uterine cancers | Rare in dogs, but well known in rabbits.
o | Splenic stromal sarcoma | splenic sarcoma; fibrohistiocytic nodule; splenic fibrohistiocytic nodule; stromal sarcoma; splenic stromal sarcomas; splenic sarcomas; stromal sarcomas | Hemangiosarcoma dominates any talk of the spleen.
o | Trichilemmoma | tricholemmoma; trichilemmomas; tricholemmomas | One of several hair follicle tumors that only pathologists tell apart.
o | Esophageal sarcoma | spirocerca sarcoma; esophageal osteosarcoma; spirocerca associated sarcoma; esophageal tumor; esophageal cancer; esophageal sarcomas; spirocerca sarcomas; esophageal osteosarcomas; spirocerca associated sarcomas; esophageal tumors; esophageal cancers | In warm regions a worm, Spirocerca lupi, can trigger it.
o | Lymphomatoid granulomatosis | pulmonary lymphomatoid granulomatosis | A rare lung disease of young dogs that behaves like lymphoma.
o | Lymphangiosarcoma | lymphangiosarcomas | A bruise-like, seeping swelling that is easily mistaken for something else.
o | Lymphangioma | lymphangiomas | A benign lymph vessel growth that few vets ever see.
o | Hamartoma | vascular hamartoma; collagenous hamartoma; collagen nevus; nevus; follicular hamartoma; hamartomas; vascular hamartomas; collagenous hamartomas; follicular hamartomas | Overgrown normal tissue, so pathologists debate whether it is a true tumor.
o | Rhabdomyoma | laryngeal rhabdomyoma; muscle tumor; rhabdomyomas; laryngeal rhabdomyomas; muscle tumors | A benign muscle tumor that turns up in the larynx.
o | Tracheal tumor | tracheal osteochondroma; tracheal cancer; tracheal chondroma; tracheal tumors; tracheal osteochondromas; tracheal cancers; tracheal chondromas | So rare that collapse and foreign objects come first.
o | Teratoma | ovarian teratoma; teratomas; ovarian teratomas | Can contain hair, bone or teeth, but it is rarely found in dogs.
o | Germ cell tumor | suprasellar germ cell tumor; germ cell tumors; suprasellar germ cell tumors | One form sits above the pituitary in fairly young dogs.
o | Ganglioneuroma | ganglioneuroblastoma; ganglioneuromas; ganglioneuroblastomas | A benign nerve cell tumor that is known largely from case reports.
o | Myeloproliferative neoplasm | myeloproliferative disease; polycythemia vera; essential thrombocythemia; primary polycythemia | Covers rare marrow cancers such as polycythemia vera.
o | Mucoepidermoid carcinoma | mucoepidermoid carcinomas | A mixed salivary-type cancer found mostly in pathology reports.
o | Adenosquamous carcinoma | adenosquamous carcinomas | Shows two cancer types at once, usually in the lung.
o | Orbital tumor | optic nerve meningioma; retrobulbar meningioma; retrobulbar tumor; orbital meningioma; orbital multilobular adenoma; orbital sarcoma; orbital tumors; optic nerve meningiomas; retrobulbar meningiomas; retrobulbar tumors; orbital meningiomas; orbital multilobular adenomas; orbital sarcomas | Pushes the eye forward, so people name the sign and not the mass.
o | Retinoblastoma | retinoblastomas | The famous eye cancer of children is barely reported in dogs.
o | Giant cell tumor of bone | giant cell tumor; osteoclastoma; giant cell tumors | A rare bone tumor packed with large cells that hold many nuclei.
o | Hibernoma | hibernomas | A rare tumor of brown fat.
o | Chordoma | chordomas | Comes from leftovers of the embryo's notochord, and is better known in ferrets.
o | Hepatoblastoma | hepatoblastomas | A liver tumor of children that is barely reported in dogs.
q | Gastrinoma | zollinger ellison syndrome; zollinger ellison; gastrin secreting tumor; gastrinomas; gastrin secreting tumors | This rare pancreatic tumor pours out the hormone gastrin. The extra stomach acid burns ulcers in the gut, and most have already spread by the time of surgery.
x | Equine sarcoid | sarcoid | That is a skin tumor of horses.
x | Bovine ocular squamous cell carcinoma | cancer eye; bovine leukosis; enzootic bovine leukosis | That is a cancer of cattle.
x | Sebaceous cyst | abscess; cyst; granuloma; hematoma; seroma; lick granuloma; hygroma; follicular cyst; epidermal inclusion cyst; sialocele; nodular hyperplasia; splenic nodular hyperplasia | A lump, but not a tumor.
`),
  prompt("cardiovascular-drug", "A heart or blood pressure drug", "For heart failure, arrhythmias, clots, blood pressure or fluid buildup. Generic, brand or class name. Not heartworm drugs.", `
h | Pimobendan | vetmedin; pimo; cardisure | The backbone of canine heart failure treatment, so it comes out first.
h | Furosemide | lasix; salix; frusemide; disal; frusedale | The diuretic everyone reaches for when lungs fill with fluid.
h | Enalapril | enacard; vasotec; enalaprilat | The ACE inhibitor many vets learned first.
p | Digoxin | lanoxin; cardoxin; digitalis; digoxin elixir; cardiac glycoside; cardiac glycosides; dig | The foxglove classic: famous, tricky to dose, and used less than it once was.
m | Benazepril | fortekor; lotensin | As common as enalapril in practice, but often named second.
m | Amlodipine | norvasc; amodip | The usual blood pressure pill for cats with kidney disease.
m | Atenolol | tenormin | Familiar from cats with outflow obstruction and fast hearts.
m | Diltiazem | cardizem; dilacor | Known for slowing atrial fibrillation, often as digoxin's partner.
m | Spironolactone | aldactone; prilactone | Commonly added to heart failure plans, but rarely the star.
m | Lidocaine | lignocaine; xylocaine; lidocaine CRI | First known as a local anesthetic, then as the drug for ventricular tachycardia.
m | Clopidogrel | plavix | Standard for cats at risk of clots, though some forget it counts here.
m | Dobutamine | dobutrex | Well known in intensive care and equine anesthesia for lifting blood pressure.
m | Dopamine | intropin | A familiar pressor whose effect changes with the dose.
m | Epinephrine | adrenaline; epi | Everyone knows it from CPR, but may file it under emergencies.
m | Atropine | atropine sulfate | The go-to for a slow heart under anesthesia.
m | Sotalol | betapace | Widely used for Boxers with ventricular arrhythmias.
m | Propranolol | inderal | The original beta blocker, now mostly replaced by selective ones.
m | Telmisartan | semintra; micardis | Known from the cat blood pressure and kidney product Semintra.
m | Sildenafil | viagra; revatio | Viagra for dogs with high lung pressure is a story people remember.
m | Norepinephrine | noradrenaline; levophed; norepi | A main pressor in septic shock, familiar to critical care teams.
m | ACE inhibitor | ACE inhibitors; angiotensin converting enzyme inhibitor; ACEI | A solid class answer, though most people name a "-pril".
m | Beta blocker | beta blockers; beta adrenergic blocker; class II antiarrhythmic; beta antagonist | Recognized from human medicine, but a class and not a single drug.
m | Calcium channel blocker | calcium channel blockers; CCB; class IV antiarrhythmic | Covers amlodipine and diltiazem, which are named more readily.
m | Diuretic | diuretics; loop diuretic; water pill; loop diuretics | A sensible class answer that furosemide usually beats.
m | Antihypertensive | antihypertensives; blood pressure medication; antihypertensive drug; blood pressure medicine; hypotensive drug | Simply restates the question as a class, so few people think it counts.
z | Torsemide | torasemide; upcard; demadex; isemid | A stronger, longer-acting relative that is often saved for later-stage cases.
z | Hydralazine | apresoline | A potent artery dilator that has lost ground to newer drugs.
z | Nitroprusside | sodium nitroprusside; nipride; nitropress; SNP | Reserved for crises, because blood pressure needs constant watching.
z | Nitroglycerin | nitroglycerine; glyceryl trinitrate; GTN; nitro; nitro paste; nitroglycerin ointment; nitrobid | The paste on the ear is memorable, but its use has faded.
z | Mexiletine | mexitil | Think of oral lidocaine, usually paired with sotalol or atenolol.
z | Procainamide | pronestyl; procan | A backup when lidocaine fails, and hard to obtain in some places.
z | Amiodarone | cordarone; nexterone; pacerone | Effective but avoided early on because of side effects in dogs.
z | Quinidine | quinidine gluconate; quinidine sulfate | The traditional drug for converting horses with atrial fibrillation.
z | Esmolol | brevibloc | Lasts only minutes, so it stays in the ICU and the operating room.
z | Carvedilol | coreg | Blocks beta and alpha receptors, but is much better known in people.
z | Metoprolol | lopressor; toprol | Extremely common in people and only an occasional choice in dogs.
z | Prazosin | minipress | Lowers blood pressure, yet most vets use it for blocked cats.
z | Phenoxybenzamine | dibenzyline | Known for preparing pheochromocytoma patients for surgery.
z | Phentolamine | regitine | A short-acting alpha blocker that few clinics stock.
z | Phenylephrine | neosynephrine; neo synephrine | Raises pressure by tightening vessels, but many know it as a nasal spray.
z | Ephedrine | | Anesthetists use it for low pressure, while others forget it.
z | Vasopressin | ADH; antidiuretic hormone; pitressin; arginine vasopressin | A pressor and CPR drug that some know only as antidiuretic hormone.
z | Hydrochlorothiazide | HCTZ; thiazide; thiazides; thiazide diuretic; dyazide | Added when furosemide is not enough, so it is rarely first in mind.
z | Chlorothiazide | diuril | An older thiazide that hydrochlorothiazide replaced.
z | Aspirin | acetylsalicylic acid; ASA; low dose aspirin | Used for its platelet effect, but clopidogrel has overtaken it in cats.
z | Heparin | unfractionated heparin; UFH; heparin sodium | Better known for keeping catheters open than for heart disease.
z | Rivaroxaban | xarelto | A newer clot preventer that is spreading from human cardiology.
z | Apixaban | eliquis | A blood thinner known mostly from human prescriptions.
z | Enoxaparin | lovenox; low molecular weight heparin; LMWH; clexane | An injectable option for clot-prone patients that is used in fewer clinics.
z | Dalteparin | fragmin | Less familiar than enoxaparin, although it works the same way.
z | Warfarin | coumadin | People think of rat poison before they think of treatment.
z | Tadalafil | cialis; adcirca | A longer-acting relative of sildenafil that is named less often.
z | Captopril | capoten | The first ACE inhibitor, now replaced by longer-acting ones.
z | Lisinopril | zestril; prinivil | A household name in people and an occasional choice in dogs.
z | Ramipril | vasotop; altace | Licensed for dogs in Europe, so less familiar to Americans.
z | Imidapril | prilium | Sold for dogs in Europe, and seldom seen elsewhere.
z | Losartan | cozaar | Popular in people, but dogs convert little of it to its active form.
z | Irbesartan | avapro | One of several "-sartans" that vets borrow only now and then.
z | Glycopyrrolate | robinul; glycopyrronium | Speeds a slow heart like atropine, but people file it under anesthesia.
z | Adenosine | adenocard | Famous for stopping human SVT, yet it does little in dogs.
z | Verapamil | calan; isoptin | Mostly replaced by diltiazem, which depresses the heart less.
z | Isoproterenol | isoprenaline; isuprel | Buys time before a pacemaker in severe heart block.
z | Magnesium sulfate | magnesium; magnesium chloride; mag sulfate | A mineral that can calm certain arrhythmias, which is easy to forget.
z | Milrinone | primacor | A hospital-only relative of pimobendan.
z | Amrinone | inamrinone | An older drug in milrinone's family that is rarely stocked.
z | Taurine | taurine supplement | A nutrient, but it can reverse deficiency-related dilated cardiomyopathy.
z | Mannitol | osmitrol; osmotic diuretic | A diuretic used for brains and eyes, and risky in heart failure.
z | Tissue plasminogen activator | tPA; alteplase; streptokinase; activase; thrombolytic; urokinase; tenecteplase | Dissolves clots, but cost and bleeding keep it rare.
z | Angiotensin receptor blocker | ARB; ARBs; angiotensin receptor blockers; angiotensin II receptor blocker | A class answer that usually shows up as telmisartan.
z | Antiarrhythmic | antiarrhythmics; antiarrhythmic drug; class I antiarrhythmic; sodium channel blocker; antiarrhythmic agent; class III antiarrhythmic; potassium channel blocker; antidysrhythmic; class 1 antiarrhythmic | A correct category that most players narrow to one drug.
z | Vasodilator | vasodilators; nitrates; nitrate; arterial dilator; vasodilating drug; venodilator; vasodilatory drug | Describes the effect, so people tend to give an example instead.
z | Vasopressor | pressor; vasopressors; pressors | An anesthesia and ICU category more than a drug people list.
z | Positive inotrope | inotrope; inotropes; positive inotropes; inodilator; inodilators; positive inotropic drug; inotropic agent | The textbook term for drugs that strengthen the heartbeat.
z | Phosphodiesterase inhibitor | PDE5 inhibitor; PDE inhibitor; phosphodiesterase 5 inhibitor; phosphodiesterase III inhibitor; PDE3 inhibitor | Links pimobendan and sildenafil, a pairing few people consider.
z | Anticoagulant | antithrombotic; blood thinner; blood thinners; antiplatelet; antiplatelet drug; anticoagulants; antithrombotics; anticoagulation; platelet inhibitor; factor xa inhibitor | Clots matter in heart disease, but the class is easy to leave out.
z | Potassium-sparing diuretic | aldosterone antagonist; mineralocorticoid receptor antagonist; MRA; potassium sparing diuretics | A mouthful that usually comes out as spironolactone.
z | Alpha blocker | alpha blockers; alpha adrenergic blocker | Relaxes vessels, though vets meet it more in urinary medicine.
z | Anticholinergic | anticholinergics; vagolytic; parasympatholytic; antimuscarinic | Speeds a slow heart, though people think of these as anesthesia drugs.
z | Calcium gluconate | calcium; calcium chloride | Shields the heart when potassium climbs, as in a blocked cat.
z | Statin | atorvastatin; simvastatin; lipitor; rosuvastatin; lovastatin; pravastatin; statins | Lowers cholesterol to protect human arteries, a problem pets seldom have.
z | Minoxidil | loniten; rogaine | A strong human blood pressure drug, and deadly to cats that lick the hair product.
o | Propafenone | rythmol | Used in horses and people with arrhythmias, and seldom stocked for dogs.
o | Flecainide | tambocor | Studied for equine atrial fibrillation, with safety worries.
o | Tocainide | tonocard | Abandoned after causing eye and kidney damage in dogs.
o | Disopyramide | norpace | A human antiarrhythmic that lasts too briefly in dogs.
o | Phenytoin | dilantin | Known for seizures, though equine cardiologists use it for arrhythmias.
o | Dofetilide | tikosyn | Restricted in people and almost unheard of in vet clinics.
o | Digitoxin | | Digoxin's sibling, which is cleared by the liver and now hard to find.
o | Levosimendan | simdax | A calcium sensitizer used in some countries but little known in the US.
o | Nicardipine | cardene | An injectable for blood pressure emergencies in human hospitals.
o | Clevidipine | cleviprex | Very short-acting and expensive, so it stays in specialty ICUs.
o | Nifedipine | procardia | A human blood pressure drug that amlodipine replaced in vet use.
o | Fenoldopam | corlopam | Opens kidney vessels, so nephrologists know it better.
o | Isosorbide dinitrate | isosorbide mononitrate; isordil; isosorbide | An oral nitrate from human angina care with limited vet use.
o | Labetalol | trandate | Blocks alpha and beta receptors, mostly in human emergencies.
o | Nadolol | | A long-acting human beta blocker with little veterinary history.
o | Bumetanide | bumex | A potent loop diuretic that lives in furosemide's shadow.
o | Ethacrynic acid | edecrin | A loop diuretic without a sulfa group, remembered from pharmacology class.
o | Triamterene | dyrenium | Usually hidden inside a combination pill with a thiazide.
o | Amiloride | midamor; moduretic | Potassium-sparing, but spironolactone gets all the attention.
o | Eplerenone | inspra | A cleaner version of spironolactone that is rarely prescribed for pets.
o | Acetazolamide | diamox; carbonic anhydrase inhibitor | Thought of for glaucoma, yet it appears on cardiac diuretic lists.
o | Chlorthalidone | | A mainstay of human blood pressure care that vets rarely write.
o | Quinapril | accupril | Another "-pril", with some use reported in horses and dogs.
o | Valsartan | diovan | Known today mostly as half of the drug Entresto.
o | Bosentan | endothelin antagonist; endothelin receptor antagonist | Treats human lung hypertension at a price few pet owners could manage.
o | Imatinib | gleevec | A cancer drug that has also been tested for dogs with lung hypertension.
o | Theophylline | aminophylline | A bronchodilator that also nudges the heart, but mostly the first.
o | Terbutaline | | Tried for slow heart rates, though everyone knows it for asthma.
o | Ivabradine | procoralan; corlanor | Slows the sinus node alone, and has been studied in cats with thick hearts.
o | Midodrine | | Keeps people from fainting, and is almost never used in pets.
o | Angiotensin II | giapreza | A hospital pressor for shock that has only recently been used as a drug.
o | Clonidine | | A human blood pressure drug that vets use for fearful dogs.
o | Acepromazine | ace; acepromazine maleate | Lowers blood pressure so reliably that people remember it as a side effect.
o | L-carnitine | carnitine; levocarnitine | Given to some Boxers and other dogs with dilated cardiomyopathy.
o | Omega-3 fatty acids | fish oil; omega 3; EPA; DHA; omega 3s | A supplement that may help appetite and weight in heart failure.
o | Coenzyme Q10 | coq10; ubiquinol | Sold for heart support, but the evidence in dogs is limited.
o | Ticagrelor | brilinta | A strong human platelet blocker with limited study in animals.
o | Fondaparinux | arixtra | A synthetic heparin relative that has been tested in cats.
o | Pentoxifylline | trental | Improves red cell flexibility, and is used more for skin and hooves.
o | Aficamten | myosin inhibitor; cardiac myosin inhibitor | Eases overactive heart muscle, and was tested in cats with HCM.
o | Benazepril-spironolactone | cardalis; benazepril and spironolactone | Two familiar drugs in one chew, sold as Cardalis.
o | Benazepril-pimobendan | fortekor plus; pimobendan and benazepril | Sold in Europe as Fortekor Plus, so Americans rarely name it.
o | Bisoprolol | | Common in European human medicine, and occasionally tried in dogs.
o | Timolol | | Vets know it as a glaucoma eye drop, not a heart pill.
o | Nebivolol | | A modern human beta blocker with vessel-relaxing effects.
o | Ibutilide | corvert | Converts human atrial fibrillation in hospital, and is hardly used in animals.
o | Metolazone | | Added to loop diuretics in stubborn human heart failure.
o | Indapamide | | A thiazide-like pill known mainly outside North America.
o | Fosinopril | | A human ACE inhibitor that never caught on with vets.
o | Perindopril | | Popular in Europe for people, and little used in pets.
o | Trandolapril | | A long-acting human "-pril" that few vets would recall.
o | Sacubitril-valsartan | entresto; sacubitril | A major human heart failure drug that is still being explored in dogs.
o | Macitentan | opsumit | A newer endothelin blocker from human specialty care.
o | Ambrisentan | letairis | Sits in the same rare class as bosentan.
o | Prostacyclin | treprostinil; iloprost; epoprostenol; beraprost; prostacyclin analog | Pump-delivered in people, so it is impractical for most animals.
o | Hyoscyamine | | Sometimes speeds a slow heart in dogs that are not ready for a pacemaker.
o | Propantheline | propantheline bromide | An oral stand-in for atropine that few clinics keep.
o | Methoxamine | | An old pressor that survives mostly in pharmacology books.
o | Reserpine | | An early blood pressure drug, now remembered as a long-acting horse calmer.
o | Methyldopa | | Famous for treating pregnant women, with no real place in vet practice.
o | Prasugrel | effient | Related to clopidogrel, but rarely mentioned for cats.
o | Abciximab | | An antibody that blocks platelets, used in human heart procedures.
o | Dabigatran | pradaxa | A human anticoagulant that vets usually pass over for rivaroxaban.
o | Edoxaban | | The least familiar of the newer oral blood thinners.
o | Mavacamten | camzyos | A human HCM drug whose early research included cats.
o | Candesartan | | Stays in human blood pressure clinics.
o | Olmesartan | | One more human "-sartan" with scant animal use.
o | Dipyridamole | persantine | An old platelet blocker also used in human heart stress tests.
o | Cilostazol | pletal | Widens vessels and slows platelets, and has been tried for slow heart rhythms.
o | SGLT2 inhibitor | empagliflozin; dapagliflozin; jardiance; farxiga; SGLT2 inhibitors | A diabetes drug class that became standard for human heart failure.
o | Tolvaptan | samsca | Makes the kidneys release water without salt in human heart failure.
o | Doxazosin | cardura | A longer-acting human relative of prazosin.
o | Ranolazine | ranexa | A human angina drug with some rhythm effects.
o | Bretylium | | An old shock-resistant fibrillation drug that came and went from the crash cart.
o | Riociguat | adempas | A human drug that boosts nitric oxide signaling in lung hypertension.
o | Vericiguat | verquvo | A sister of riociguat made for human heart failure.
o | Nitric oxide | inhaled nitric oxide | A gas that opens lung vessels, used mostly in newborn people and foals.
o | Selexipag | uptravi | A prostacyclin-like tablet for human lung hypertension.
o | Finerenone | kerendia | A newer human relative of spironolactone.
o | Landiolol | | A very short-acting beta blocker given by vein in people.
o | Acebutolol | | One of many human beta blockers that vets rarely name.
q | Sirolimus | rapamycin; felycin; felycin CA1; rapamune; felycin-ca1 | A transplant drug in people. In 2025 a once-weekly form became the first product with FDA approval, a conditional one, for cats with hypertrophic cardiomyopathy.
x | Melarsomine | immiticide; diroban; ivermectin; heartgard; milbemycin; interceptor; moxidectin | A heartworm drug. It targets the parasite, not the heart or blood pressure.
x | Maropitant | cerenia; ondansetron; metoclopramide | That is an antiemetic.
x | Phenylpropanolamine | proin; PPA | Used for urinary incontinence. High blood pressure is a side effect, not its purpose.
`),
  prompt("rodent-species", "A rodent", "Wild, pet or laboratory. Common names count.", `
h | Rat | rats; brown rat; norway rat; black rat; rattus; rattus norvegicus; roof rat; pet rat; fancy rat; ship rat; brown rats; norway rats; black rats; roof rats; pet rats; fancy rats; ship rats; sewer rat; lab rat; laboratory rat; sewer rats; lab rats | One of the two animals the word rodent brings to mind.
h | Mouse | mice; house mouse; mus musculus; fancy mouse; lab mouse; field mouse; laboratory mouse; mouses; mices; pet mouse | The most familiar rodent of all, in houses and labs alike.
h | Hamster | hamsters; syrian hamster; golden hamster; dwarf hamster; teddy bear hamster; syrian hamsters; golden hamsters; dwarf hamsters; teddy bear hamsters | A classroom and first-pet favorite that everyone knows.
h | Guinea pig | guinea pigs; cavy; cavia porcellus; cavies; cavia | A household pet, though a few people forget it is a rodent.
h | Squirrel | squirrels; tree squirrel; sciurus; tree squirrels | Seen in nearly every park, so it comes up quickly.
p | Capybara | capybaras; hydrochoerus; hydrochoerus hydrochaeris | The internet's favorite: the largest living rodent, and calm around everyone.
m | Chinchilla | chinchillas; long tailed chinchilla; short tailed chinchilla; short-tailed chinchilla | Well known for dense fur and dust baths, but owned by few people.
m | Gerbil | gerbils; mongolian gerbil; mongolian gerbils; great gerbil | A once-common pet that now trails hamsters.
m | Beaver | beavers; north american beaver; eurasian beaver; castor canadensis; american beaver; european beaver; castor; north american beavers; eurasian beavers; american beavers; european beavers; castors | North America's biggest rodent, though people think of dams before family trees.
m | Porcupine | porcupines; north american porcupine; african crested porcupine; crested porcupine; cape porcupine; new world porcupine; old world porcupine; erethizon dorsatum; north american porcupines; african crested porcupines; crested porcupines; cape porcupines; new world porcupines; old world porcupines | The quills distract people from remembering what it is.
m | Chipmunk | chipmunks; eastern chipmunk; siberian chipmunk; tamias; tamia; least chipmunk | Familiar in backyards, but usually grouped with squirrels.
m | Prairie dog | prairie dogs; black tailed prairie dog; cynomys; black tailed prairie dogs; cynomy | The name misleads people, since it is a ground squirrel.
m | Groundhog | groundhogs; woodchuck; marmota monax; woodchucks; whistle pig; whistle pigs | Famous one day a year, and actually a large marmot.
m | Degu | degus; octodon; octodon degus; octodons; moon-toothed degu | Exotic vets know it for diabetes, but many owners have never met one.
m | Vole | voles; meadow vole; prairie vole; field vole; bank vole; pine vole; meadow voles; prairie voles; field voles; bank voles; pine voles | Gardeners know the damage but often mistake it for a mouse.
m | Naked mole-rat | naked mole rat; naked mole rats; heterocephalus glaber; sand puppy | A science celebrity for long life and cancer resistance.
m | Gopher | gophers; pocket gopher; pocket gophers; bottas pocket gopher | Known for its mounds, and often confused with ground squirrels.
m | Lemming | lemmings; norway lemming; brown lemming; collared lemming | Remembered for a myth about cliffs that is not true.
m | Marmot | marmots; yellow bellied marmot; alpine marmot; hoary marmot; marmota; yellow bellied marmots; alpine marmots; hoary marmots; olympic marmot; vancouver island marmot; himalayan marmot; bobak marmot; tarbagan marmot; tarbagan | Hikers know its whistle, but others may only recall the groundhog.
m | Muskrat | muskrats; ondatra; ondatra zibethicus; musquash; musquashes | Common in wetlands but overlooked beside the beaver.
m | Mole-rat | mole rat; mole rats; molerat; damaraland mole rat; blind mole rat; cape mole rat; bathyergus; spalax; common mole rat; molerats; damaraland mole rats; blind mole rats; cape mole rats; spalaxes; common mole rats | Several digging species share the name, but the naked one gets the credit.
z | Dormouse | dormice; hazel dormouse; edible dormouse; african dormouse; garden dormouse; fat dormouse; african pygmy dormouse; glis glis; dormouses; dormices | Known from Alice's tea party more than from sightings.
z | Flying squirrel | flying squirrels; southern flying squirrel; northern flying squirrel; giant flying squirrel; siberian flying squirrel; southern flying squirrels; northern flying squirrels; giant flying squirrels; siberian flying squirrels | Common but nocturnal, so few people think of it.
z | Ground squirrel | ground squirrels; california ground squirrel; thirteen lined ground squirrel; arctic ground squirrel; souslik; richardsons ground squirrel; suslik; spermophilus; rock squirrel; cape ground squirrel; golden mantled ground squirrel; columbian ground squirrel; california ground squirrels; thirteen lined ground squirrels; arctic ground squirrels; sousliks; richardsons ground squirrels; susliks; rock squirrels; cape ground squirrels; golden mantled ground squirrels; columbian ground squirrels; richardson ground squirrel | A large group that people usually name as gophers or prairie dogs.
z | Gray squirrel | grey squirrel; eastern gray squirrel; eastern grey squirrel; western gray squirrel; gray squirrels; grey squirrels; eastern gray squirrels; eastern grey squirrels; western gray squirrels; black squirrel | Most people simply say squirrel and stop there.
z | Red squirrel | american red squirrel; eurasian red squirrel; pine squirrel; douglas squirrel; chickaree; eastern red squirrel; red squirrels; american red squirrels; eurasian red squirrels; pine squirrels; douglas squirrels; chickarees; eastern red squirrels | Loved in Britain, where the gray squirrel is pushing it out.
z | Fox squirrel | eastern fox squirrel; fox squirrels; eastern fox squirrels; delmarva fox squirrel | A big American tree squirrel that often gets called gray.
z | Nutria | coypu; myocastor; coypus; myocastor coypus; nutria rat; myocastors; nutria rats | An invasive swamp rodent that is well known in Louisiana.
z | Agouti | agoutis; dasyprocta; central american agouti | Seen at zoos, and better known to many as a coat color.
z | Paca | pacas; lowland paca; cuniculus paca; spotted paca | A spotted forest rodent that is hunted for meat in Latin America.
z | Mara | patagonian mara; patagonian cavy; maras; dolichotis; patagonian hare; patagonian cavies | Looks like a hare on deer legs, so people guess wrong.
z | Jerboa | jerboas; pygmy jerboa; long eared jerboa; egyptian jerboa | A hopping desert rodent with giant ears and little fame.
z | Kangaroo rat | kangaroo rats; dipodomys; ords kangaroo rat; dipodomy; ords kangaroo rats | Known for living without drinking water in the desert.
z | Deer mouse | deer mice; peromyscus; peromyscus maniculatus; cactus mouse; california mouse; beach mouse; brush mouse; oldfield mouse | Vets connect it with hantavirus, while others just say mouse.
z | White-footed mouse | white footed mice; peromyscus leucopus; white footed mouses | The main wild host of Lyme disease, a fact few apply here.
z | Pack rat | packrat; woodrat; wood rat; neotoma; bushy tailed woodrat; trade rat; pack rats; packrats; woodrats; wood rats; neotomas; bushy tailed woodrats; trade rats | Often used as an insult, so people forget it is a real animal.
z | Cotton rat | cotton rats; sigmodon; hispid cotton rat; sigmodons; hispid cotton rats | A southern field rodent and lab model that few can picture.
z | Spiny mouse | spiny mice; acomys; cairo spiny mouse; african spiny mouse; acomy | Sheds and regrows skin, which has made it popular in research.
z | Wood mouse | apodemus; long tailed field mouse; yellow necked mouse; apodemus sylvaticus | Common across Europe, but unknown to most Americans.
z | Harvest mouse | harvest mice; eurasian harvest mouse; western harvest mouse; micromys; micromy | Weaves ball-shaped nests in tall grass, mostly noticed in photos.
z | Grasshopper mouse | grasshopper mice; onychomys; southern grasshopper mouse; onychomy | Hunts scorpions and howls, but few people know it exists.
z | Pocket mouse | pocket mice; perognathus | A tiny seed eater of dry western land that is rarely noticed.
z | Jumping mouse | meadow jumping mouse; zapus; woodland jumping mouse | Has a very long tail and hibernates, yet seldom gets named.
z | Water vole | water voles; arvicola; european water vole; european water voles | Ratty in The Wind in the Willows, so British players may get it.
z | Roborovski hamster | roborovski; robo hamster; robo dwarf hamster; roborovski dwarf hamster; roborovski hamsters; robo hamsters; robo dwarf hamsters; roborovski dwarf hamsters | The smallest pet hamster, known mainly to keepers.
z | Chinese hamster | chinese dwarf hamster; cricetulus griseus; chinese hamsters; chinese dwarf hamsters | Its ovary cells make many modern drugs, though few keep one.
z | Djungarian hamster | siberian hamster; winter white hamster; campbells dwarf hamster; russian dwarf hamster; winter white dwarf hamster; russian hamster; phodopus; campbells hamster; djungarian hamsters; siberian hamsters; winter white hamsters; campbells dwarf hamsters; russian dwarf hamsters; winter white dwarf hamsters; russian hamsters; campbells hamsters | Sold as a dwarf hamster, so the proper name gets lost.
z | African pouched rat | giant pouched rat; gambian pouched rat; african giant pouched rat; gambian rat; hero rat; cricetomys; giant rat; hero rats; pouched rat; african pouched rats; giant pouched rats; gambian pouched rats; african giant pouched rats; gambian rats; cricetomy; giant rats; pouched rats | Trained to sniff out land mines, which is a great but obscure story.
z | African soft-furred rat | multimammate mouse; natal multimammate mouse; mastomys; multimammate rat; african soft fur rat; ASF rat; rat multimammate; ASF; african soft furred rats; mastomy; multimammate rats; african soft fur rats; asf rats | Raised to feed snakes, so reptile keepers know it best.
z | Mountain beaver | aplodontia; sewellel; aplodontia rufa; mountain beavers; sewellels | Not a true beaver, and found only in the Pacific Northwest.
z | Viscacha | plains viscacha; mountain viscacha; vizcacha; viscachas | A chinchilla relative from South America that looks like a sleepy rabbit.
z | Hutia | hutias; desmarests hutia; cuban hutia | A Caribbean rodent that has lost many species to extinction.
z | Kangaroo mouse | kangaroo mice; microdipodops; microdipodop | A tiny Great Basin hopper that few people have heard of.
z | Birch mouse | sicista; birch mice | A small Eurasian hibernator that even naturalists rarely see.
o | Cloud rat | giant cloud rat; bushy tailed cloud rat; slender tailed cloud rat; cloud rats; northern luzon giant cloud rat; phloeomys; giant cloud rats; bushy tailed cloud rats; slender tailed cloud rats; northern luzon giant cloud rats; phloeomy | Fluffy, tree-climbing giants from the Philippines.
o | Fat-tailed gerbil | duprasi; pachyuromys; fat tailed jird; duprasi gerbil; pachyuromys duprasi; fat tailed gerbils; pachyuromy; fat tailed jirds; duprasi gerbils | Stores fat in its bald tail, and is kept by small-pet fans.
o | Cane rat | grasscutter; greater cane rat; thryonomys; grasscutters; cane rats; greater cane rats; thryonomy | A farmed food animal in West Africa that is little known elsewhere.
o | Gundi | gundis; common gundi | Comb-footed North African rodent that gave Toxoplasma gondii its name.
o | Maned rat | crested rat; african crested rat; lophiomys; maned rats; crested rats; african crested rats; lophiomy | Coats its own fur with plant poison to deter predators.
o | Laotian rock rat | kha nyou; laonastes; rock rat; laotian rock rats; laonaste; rock rats | Belongs to a family once known only from fossils.
o | Pacarana | dinomys; pacaranas; dinomy | A slow South American rodent that very few zoos keep.
o | Acouchi | acouchis; acouchy; myoprocta; acouchies | A smaller cousin of the agouti from the Amazon.
o | Tuco-tuco | tuco tuco; ctenomys; ctenomy | Named for the drumming sound it makes underground.
o | Rock cavy | mocos; kerodon; moco; kerodon rupestris; rock cavies; kerodons | A climbing guinea pig relative from Brazil.
o | Prehensile-tailed porcupine | coendou; brazilian porcupine; coendu; prehensile tail porcupine; prehensile tailed porcupines; coendous; brazilian porcupines; coendus; prehensile tail porcupines | Hangs from branches by its tail, a zoo ambassador few can name.
o | Brush-tailed porcupine | african brush tailed porcupine; atherurus; brush tailed porcupines; african brush tailed porcupines | Has a tuft of bristles on its tail and little public profile.
o | Zokor | zokors | A burrowing Asian rodent that looks like a mole.
o | Bamboo rat | bamboo rats; hoary bamboo rat; rhizomys; hoary bamboo rats; rhizomy | Farmed in parts of Asia, and rarely mentioned elsewhere.
o | Scaly-tailed squirrel | anomalure; anomalures; anomaluridae; scaly tailed flying squirrel; scaly tailed squirrels; scaly tailed flying squirrels | Glides in African forests but is not a true squirrel.
o | Giant squirrel | indian giant squirrel; malabar giant squirrel; ratufa; black giant squirrel; giant squirrels; indian giant squirrels; malabar giant squirrels; black giant squirrels | India's colorful, cat-sized squirrel surprises those who see it.
o | Prevost's squirrel | tricolored squirrel; tricolour squirrel; prevosts squirrels; tricolored squirrels; tricolour squirrels | A three-colored zoo squirrel from Southeast Asia.
o | Abert's squirrel | kaibab squirrel; tassel eared squirrel; aberts squirrel; aberts squirrels; kaibab squirrels; tassel eared squirrels | Has tufted ears and lives among ponderosa pines.
o | Antelope squirrel | antelope ground squirrel; white tailed antelope squirrel; antelope squirrels; antelope ground squirrels; white tailed antelope squirrels | Often mistaken for a chipmunk in the American desert.
o | Rakali | hydromys; australian water rat; water rat; hydromys chrysogaster; hydromy; australian water rats; water rats | Australia's native water rat has learned to eat toxic cane toads.
o | Hopping mouse | spinifex hopping mouse; notomys; hopping mice; notomy | An Australian desert native that is easily confused with a jerboa.
o | Stick-nest rat | greater stick nest rat; leporillus; stick nest rats; greater stick nest rats | Builds huge stick homes, and was saved on Australian islands.
o | Rice rat | marsh rice rat; oryzomys; silver rice rat; rice rats; marsh rice rats; oryzomy; silver rice rats | A marsh rodent of the southeastern US that is seldom noticed.
o | African pygmy mouse | pygmy mouse; mus minutoides; african pygmy mice | Among the smallest rodents, and kept by a few hobbyists.
o | Striped grass mouse | zebra mouse; barbary striped grass mouse; lemniscomys; striped mouse; african striped mouse; barbary mouse; rhabdomys; four striped grass mouse; lemniscomy; rhabdomy | Sold as the zebra mouse to specialist keepers.
o | Vesper mouse | calomys; calomy | A South American mouse known to virologists as a virus host.
o | Polynesian rat | kiore; pacific rat; rattus exulans; polynesian rats; kiores; pacific rats | Travelled the Pacific in voyaging canoes.
o | Chinchilla rat | chinchilla rats | Looks halfway between its two namesakes and lives in the Andes.
o | European hamster | common hamster; cricetus; black bellied hamster; cricetus cricetus; european hamsters; common hamsters; black bellied hamsters | A wild hamster now in steep decline across Europe.
o | Bosavi woolly rat | woolly rat; giant woolly rat; flores giant rat; bosavi woolly rats; woolly rats; giant woolly rats; flores giant rats | A cat-sized rat found in a New Guinea crater in 2009.
o | Mole-vole | mole vole; ellobius; mole voles | A burrowing vole whose sex chromosomes fascinate geneticists.
o | Jird | shaws jird; meriones; libyan jird; persian jird; jirds; shaws jirds; merione; libyan jirds; persian jirds | Close to a gerbil, but the word itself is unfamiliar.
o | Sand rat | fat sand rat; psammomys; sand rats; fat sand rats; psammomy | Develops diabetes on lab chow, so researchers know it best.
o | Dassie rat | noki; dassie rats | A flat-skulled African rock dweller that shares a name with the hyrax.
o | Singing mouse | scotinomys; altons singing mouse; scotinomy | Trades musical calls in Central American cloud forests.
o | Bandicoot rat | lesser bandicoot rat; greater bandicoot rat; bandicoot rats; lesser bandicoot rats; greater bandicoot rats | A large Asian pest with no link to the marsupial bandicoot.
o | Malagasy giant rat | malagasy giant jumping rat; votsovotsa; malagasy giant rats; malagasy giant jumping rats | Jumps like a rabbit and lives only in western Madagascar.
o | Spiny rat | spiny rats; proechimys; proechimy | A stiff-haired tropical American rodent that biologists know.
o | Coruro | coruros | A black, burrowing Chilean rodent that lives in noisy colonies.
o | Rock mouse | | Used for several cliff-dwelling mice, so it is a vague pick.
o | Pallas's squirrel | callosciurus; finlaysons squirrel; variable squirrel; red bellied squirrel; red bellied tree squirrel; pallass squirrels; finlaysons squirrels; variable squirrels; red bellied squirrels; red bellied tree squirrels | An Asian squirrel that has become a pest in parts of Europe.
o | Bush rat | australian bush rat; rattus fuscipes; bush rats; australian bush rats | An Australian native that is often mistaken for an introduced rat.
o | Wild cavy | southern mountain cavy; yellow toothed cavy; brazilian guinea pig; cavia aperea; cuis; montane guinea pig; wild cavies; southern mountain cavies; yellow toothed cavies; brazilian guinea pigs; montane guinea pigs | The plain brown ancestor and cousins of the pet guinea pig.
o | Steppe lemming | lagurus | Sold as a small pet in Europe but barely known in America.
o | Rope squirrel | funisciurus; rope squirrels | A slim African forest squirrel that few people outside the field know.
o | Giant beaver | castoroides; giant beavers | This Ice Age beaver of North America grew as big as a black bear.
o | Josephoartigasia | josephoartigasia monesi; giant prehistoric rodent | A fossil from Uruguay that is the largest rodent known to science.
o | Palm squirrel | indian palm squirrel; funambulus; five-striped palm squirrel; three-striped palm squirrel | The striped squirrel of Indian gardens, named after its favorite tree.
o | Pinyon mouse | pinon mouse | A big-eared wild mouse of the American West, known mainly to field biologists.
q | Springhare | springhares; spring hare; pedetes; springhaas; pedetes capensis; south african springhare; pedete; springhaa | This African rodent hops like a tiny kangaroo, and under ultraviolet light its fur glows in pink and orange patches.
x | Rabbit | hare; pika; bunny; jackrabbit; rabbits; cottontail; lagomorph; pikas; hares | That is a lagomorph, with a second small pair of upper incisors.
x | Shrew | mole; hedgehog; moles; shrews; tenrec; solenodon; hedgehogs; elephant shrew; desman | It looks the part, but it eats mostly insects and other invertebrates and is not a rodent.
x | Ferret | weasel; stoat; mink; mongoose; otter; ermine; skunk; meerkat; badger | That is a carnivoran.
x | Opossum | sugar glider; possum; bandicoot; bilby; marsupial mole; wombat | That is a marsupial.
`),
  prompt("eye-part", "A part of the eye", "Any species. The globe, its lids and its tear glands all count.", `
h | Cornea | | The clear front window, and the part most often scratched.
h | Iris | | Gives the eye its color, so everyone knows it.
h | Retina | | The light-sensing layer that school science makes familiar.
h | Lens | crystalline lens; len | Cataracts keep it at the top of every vet's mind.
h | Pupil | pupils | The dark opening that people check with a penlight.
p | Tapetum lucidum | tapetum; tapetum fibrosum; tapetum cellulosum; tapetal fundus; eyeshine; eyeshines | The reason animal eyes shine at night, and an anatomy class favorite.
m | Sclera | white of the eye; scleral; sclerals | The white of the eye, known but less often named.
m | Conjunctiva | palpebral conjunctiva; bulbar conjunctiva; conjunctival sac | Pinkeye makes it familiar to almost every clinician.
m | Third eyelid | nictitating membrane; nictitans; haw; membrana nictitans; third eye lid; plica semilunaris; TEL; third eyelids; nictitan; third eye lids; haws | Animals have one that shows, so vets think of it faster than physicians.
m | Optic nerve | cranial nerve II; CN II; cranial nerve 2; CN 2; second cranial nerve; optic nerves; second cranial nerves | Links eye and brain, and is easy to recall from cranial nerve lists.
m | Optic disc | optic nerve head; optic disk; ONH; papilla; optic papilla; blind spot | Seen on every fundus exam, but mainly by those who own an ophthalmoscope.
m | Vitreous humor | vitreous; vitreous body; vitreous chamber; vitreous gel; vitreous bodies; vitreous chambers | The gel filling the back of the eye is widely taught.
m | Aqueous humor | aqueous; aqueous fluid | Its drainage explains glaucoma, so clinicians know it well.
m | Anterior chamber | front chamber; anterior chambers; front chambers | Named whenever blood or pus appears in front of the iris.
m | Posterior chamber | posterior chambers | Often confused with the vitreous space, though it lies just behind the iris.
m | Eyelid | eyelids; lid; upper eyelid; lower eyelid; palpebra; palpebrae; lids; upper lid; lower lid; upper eyelids; lower eyelids; upper lids; lower lids | So obvious that people skip it in favor of parts inside the globe.
m | Eyelashes | eyelash; cilia; cilium; lashes; lash | Known in dogs mostly when they grow in the wrong place.
m | Choroid | choroidea; choriocapillaris; choroids | The vessel layer that people remember after the retina and sclera.
m | Ciliary body | ciliary processes; ciliary process; pars plicata; pars plana; ciliary bodies | Makes the aqueous humor, a key exam point.
m | Lacrimal gland | tear gland; lachrymal gland; orbital lacrimal gland; tear glands; lacrimal glands; lachrymal glands; orbital lacrimal glands | Its failure causes dry eye, so it is well known in practice.
m | Uvea | uveal tract; anterior uvea; vascular tunic; posterior uvea | The umbrella term behind the word uveitis.
m | Fovea | fovea centralis | Human students know it, but dogs and cats do not have a true one.
m | Macula | macula lutea | Famous in human eye disease, but dogs and cats do not have a true one.
m | Rods | rod; rod cells; rod photoreceptors; rod cell | The night-vision cells that most biology classes cover.
m | Cones | cone; cone cells; cone photoreceptors; cone cell | Color vision makes them memorable, though dogs have only two types.
m | Photoreceptors | photoreceptor; photoreceptor layer; photoreceptor cells; photoreceptor cell | A group name that most people split into rods and cones.
z | Limbus | corneoscleral junction; corneal limbus; corneoscleral limbus | The border where cornea meets sclera, named mostly by surgeons.
z | Iridocorneal angle | drainage angle; filtration angle; ICA; ciliary cleft | Eye specialists examine it for glaucoma risk with a special lens.
z | Trabecular meshwork | uveal trabecular meshwork; corneoscleral trabecular meshwork; trabeculae | The drain itself, usually mentioned only in glaucoma lectures.
z | Pectinate ligament | pectinate ligaments | Its abnormal form predicts glaucoma in some dog breeds.
z | Descemet's membrane | descemets; descemet; descemet membrane; posterior limiting membrane; descemets membranes | Known from deep ulcers, when it is the last layer left.
z | Bowman's layer | bowmans membrane; bowman layer; anterior limiting membrane; bowmans layers | A primate corneal layer that dogs and cats lack.
z | Corneal epithelium | corneal epithelial cells; epithelium; corneal epithelial cell | The layer lost in a scratch, though people just say cornea.
z | Corneal stroma | stroma; substantia propria; corneal stromas; stromas | Makes up most of the cornea but is rarely singled out.
z | Corneal endothelium | endothelium | Pumps water out to keep the cornea clear, a quiet job.
z | Lens capsule | anterior lens capsule; posterior lens capsule | Cataract surgeons open it, while others forget it exists.
z | Lens nucleus | nucleus of the lens; nucleus | Hardens with age and gives old dogs a blue haze.
z | Zonules | zonular fibers; zonule; lens zonules; suspensory ligament; suspensory ligaments; ciliary zonule; zonules of zinn; suspensory ligament of the lens; zonule of zinn | Their failure lets the lens slip out of place in terriers.
z | Ciliary muscle | muscle of accommodation; ciliary muscles | Focuses the lens, but it is weak in most domestic animals.
z | Iris sphincter muscle | sphincter pupillae; iris sphincter; constrictor pupillae; sphincter muscle; pupillary sphincter; iris constrictor; iris sphincter muscles; sphincter muscles; sphincter | Closes the pupil, though people credit the iris as a whole.
z | Iris dilator muscle | dilator pupillae; iris dilator; dilator muscle; radial muscle; iris dilator muscles; dilator muscles; radial muscles; dilator | Opens the pupil in fear, and gets less notice than its partner.
z | Meibomian gland | meibomian glands; tarsal gland; tarsal glands | Makes the oily part of tears, and is best known when it forms a lump.
z | Tear film | tears; precorneal tear film; tear; mucin layer; aqueous layer | Counted by ophthalmologists as a true working layer.
z | Nasolacrimal duct | tear duct; nasolacrimal system; lacrimal duct; tear ducts; nasolacrimal ducts; lacrimal ducts | Drains tears to the nose, so people may file it under face.
z | Lacrimal punctum | puncta; punctum; lacrimal puncta; tear duct opening; nasolacrimal punctum; lacrimal canaliculus; canaliculus; canaliculi; lacrimal canaliculi | The tiny drain hole that is known mainly to those who flush it.
z | Lacrimal sac | nasolacrimal sac | A small pouch in the drainage path that is seldom mentioned.
z | Gland of the third eyelid | third eyelid gland; nictitans gland; nictitating gland; nictitating membrane gland; cherry eye gland; gland of the nictitating membrane; gland of the third eyelids; third eyelid glands; nictitans glands; nictitating glands; nictitating membrane glands; cherry eye glands | Everyone knows its prolapse as cherry eye, but not its real name.
z | Palpebral fissure | eye opening | The formal name for the gap between the lids.
z | Tarsal plate | tarsus | Stiffens the lid, and is thin in dogs, so it is easy to miss.
z | Corpora nigra | granula iridica; iridic granules; corpora nigrum; umbraculum; granulae iridicae; corpus nigrum; iridic granule | Equine vets know these dark tufts that shade the pupil.
z | Fundus | ocular fundus; back of the eye | What you see through the ophthalmoscope, and not a single structure.
z | Retinal pigment epithelium | RPE; pigment epithelium; pigmented epithelium; retinal pigmented epithelium; retinal pigment | Supports the photoreceptors but stays in textbook diagrams.
z | Ganglion cells | retinal ganglion cells; ganglion cell layer; ganglion cell; RGC; RGCs; retinal ganglion cell | Their fibers form the optic nerve, which gets named instead.
z | Bipolar cells | bipolar cell | Pass signals through the retina, a detail from physiology class.
z | Extraocular muscles | extraocular muscle; eye muscles; EOMs; eye muscle; eom; rectus muscles; rectus muscle; oblique muscles | A group answer for the muscles that turn the eye.
z | Lateral rectus | lateral rectus muscle; lateral rectus muscles | Usually learned with the abducens nerve in cranial nerve lists.
z | Medial rectus | medial rectus muscle; medial rectus muscles | Turns the eye toward the nose, and is one of a hard-to-recall set.
z | Dorsal rectus | superior rectus; dorsal rectus muscle; superior rectus muscle; dorsal rectus muscles; superior rectus muscles | Called superior in people, so the vet name takes thought.
z | Ventral rectus | inferior rectus; ventral rectus muscle; inferior rectus muscle; ventral rectus muscles; inferior rectus muscles | The lower partner that people list last.
z | Dorsal oblique | superior oblique; dorsal oblique muscle; superior oblique muscle; dorsal oblique muscles; superior oblique muscles | Loops through a tiny pulley and has its own cranial nerve.
z | Ventral oblique | inferior oblique; ventral oblique muscle; inferior oblique muscle; ventral oblique muscles; inferior oblique muscles | The only eye muscle here that starts at the front of the orbit.
z | Retractor bulbi | retractor bulbi muscle; retractor bulbi muscles | Pulls the eye back in animals but is missing in people.
z | Orbicularis oculi | orbicularis oculi muscle; orbicularis; orbicularis oculi muscles | Closes the lids, and is remembered from facial nerve block talks.
z | Levator palpebrae superioris | levator palpebrae; levator muscle; levator; levator palpebrae superioris muscle; levator muscles; levators; levator palpebrae superioris muscles | Lifts the upper lid, with a name that discourages typing.
z | Globe | eyeball; eye ball; bulbus oculi; globes; eyeballs | The clinic word for the eyeball, so obvious that people overlook it.
z | Orbit | eye socket; bony orbit; socket; orbits; sockets | The socket around the eye, which some count as skull instead.
z | Conjunctival fornix | fornix; fornices; conjunctival cul de sac; cul de sac; fornixes; fornice | The pocket where drops collect, rarely called by its name.
z | Nontapetal fundus | nontapetum; non tapetal fundus; tapetum nigrum; nontapetal region | The dark lower half of the view, defined by what it lacks.
z | Retinal blood vessels | retinal vessels; retinal artery; retinal vein; retinal arterioles; retinal venules; retinal vessel; central retinal artery; retinal blood vessel; retinal arteries; retinal veins; central retinal arteries; blood vessels; blood vessel | Their pattern differs by species, and horses have only short ones.
z | Lens cortex | cortex; cortexes | The softer outer lens where many cataracts begin.
z | Canthus | medial canthus; lateral canthus; inner canthus; outer canthus; canthi; inner corner; outer corner; nasal canthus; temporal canthus | The corner of the eye, a term used mostly in surgery and exams.
z | Area centralis | visual streak; area centralis retinae | The sharp-vision zone that dogs and cats have in place of a fovea.
z | Schlemm's canal | canal of schlemm; schlemm canal; schlemms canals; schlemm canals | The human drain for eye fluid, while dogs use a mesh of small veins instead.
z | Anterior segment | front of the eye | A doctor's term for everything from the cornea to the lens.
z | Posterior segment | | The vitreous, retina and optic nerve taken together.
z | Corneal nerves | corneal nerve; corneal nerve endings | Dense nerve endings make a scratched cornea so painful.
o | Scleral ossicles | scleral ring; sclerotic ring; ossicle; ossicles; sclerotic ossicles; scleral cartilage | A ring of small bones in the eyes of birds and many reptiles.
o | Spectacle | brille; ocular scale; eye cap; eyecap; spectacles; brilles; eyecaps | The clear scale over a snake's eye that sheds with the skin.
o | Harderian gland | harders gland; harderian glands; harders glands | Makes red secretions in stressed rats, so lab vets know it.
o | Angular aqueous plexus | scleral venous plexus; ciliary cleft plexus | Eye fluid leaves a dog's eye through this mesh of small vessels.
o | Lamina cribrosa | scleral lamina cribrosa | The sieve that lets nerve fibers leave the eye.
o | Tenon's capsule | tenon capsule; fascia bulbi; bulbar fascia; tenons capsules | A thin sleeve around the globe that surgeons cut through.
o | Bruch's membrane | bruch membrane; bruchs; bruchs membranes; bruch | Lies under the retina and is discussed mostly in human disease.
o | Ora serrata | ora ciliaris retinae; ora | The scalloped edge of the retina, much smoother in animals.
o | Hyaloid artery | hyaloid canal; hyaloid membrane; hyaloid; cloquets canal; hyaloid vessels; anterior hyaloid membrane; hyaloid remnant; hyaloid arteries; hyaloid canals; hyaloids; cloquets canals; hyaloid vessel | Feeds the lens before birth and should vanish afterward.
o | Lens sutures | Y suture; lens fibers; lens epithelium | Y-shaped seams that are visible in young or cataractous lenses.
o | Vortex veins | vortex vein; vorticose vein; vorticose veins | Drain the choroid, yet only eye surgeons tend to recall them.
o | Major arterial circle | major arterial circle of the iris; long posterior ciliary artery; ciliary artery; ciliary arteries; ciliary vessels; long posterior ciliary arteries; ciliary vessel | A ring in the iris that bleeds when surgeons cut it.
o | Iris collarette | collarette; pupillary zone; ciliary zone; pupillary margin; collarettes | The faint ring dividing two zones of the iris.
o | Glands of Zeis | gland of zeis; zeis glands; glands of moll; gland of moll; moll glands; zeis gland; moll gland | Tiny lid glands remembered, if at all, as the source of styes.
o | Goblet cells | goblet cell; conjunctival goblet cells; conjunctival goblet cell | Supply the mucus in tears and are counted only on biopsy.
o | Lacrimal caruncle | caruncle; caruncula; caruncles | The small, sometimes hairy bump in the inner corner.
o | Orbital fat pad | retrobulbar fat; orbital fat; fat pad; periorbital fat | Cushions the eye, and its loss makes thin animals look sunken.
o | Periorbita | orbital ligament; periorbital fascia; orbital ligaments | A fibrous cone around the eye muscles, met mostly in dissection.
o | Cartilage of the third eyelid | third eyelid cartilage; T-shaped cartilage; nictitans cartilage; T cartilage; cartilage of the third eyelids; t shaped cartilages | T-shaped, and noticed mainly when it scrolls over.
o | Inner limiting membrane | internal limiting membrane; outer limiting membrane; ILM | The retina's boundary with the vitreous, seldom named outside histology.
o | Nerve fiber layer | retinal nerve fiber layer; RNFL | Thins in glaucoma, and is usually measured only by specialists.
o | Muller cells | muller cell; muller glia | Support cells that span the retina and rarely make lists.
o | Ciliary nerves | ciliary nerve; long ciliary nerve; short ciliary nerve; ciliary ganglion; long ciliary nerves; short ciliary nerves | Carry corneal pain and pupil signals but are overshadowed by the optic nerve.
o | Episclera | episcleral vessels; episcleral tissue; episcleral vessel | Thin tissue whose engorged vessels hint at glaucoma.
o | Neurosensory retina | neuroretina; neural retina; sensory retina | The part that peels away in a detachment.
o | Muller's muscle | mullers muscle; superior tarsal muscle; mullers muscles; superior tarsal muscles | A smooth muscle whose failure droops the lid in Horner's syndrome.
o | Physiologic cup | optic cup; physiologic pit; cup | The small dip in the optic disc that glaucoma enlarges.
o | Pupillary membrane | persistent pupillary membrane; PPM | A fetal sheet whose leftover strands are common in Basenjis.
o | Conus papillaris | | The lizard's version of the bird pecten.
o | Amacrine cells | amacrine cell | Retinal connectors that most people last saw in a physiology exam.
o | Horizontal cells | horizontal cell | Sharpen contrast in the retina, but few can name them.
o | Falciform process | | A vascular ridge that nourishes the retina in some fish.
o | Annular pad | | A ring around the bird lens that helps it focus quickly.
o | Parietal eye | third eye; pineal eye; parapineal eye | The light-sensing third eye on the head of some lizards.
o | Malaris muscle | malaris; musculus malaris; malaris muscles | Pulls the lower lid down, and is known mostly to anatomists.
o | Nuclear layer | inner nuclear layer; outer nuclear layer | A band of cell bodies that is visible only on histology.
o | Plexiform layer | inner plexiform layer; outer plexiform layer | Where retinal cells connect, a detail few carry past school.
o | Orbital septum | | A thin sheet holding back orbital fat, named mainly in lid surgery.
o | Trochlea | trochleas; trochlear cartilage | A small pulley that turns the path of the dorsal oblique muscle.
o | Compound eye | ommatidia; ommatidium; facets; compound eyes | Insects and crabs see through many tiny units packed side by side.
o | Keratocytes | keratocyte | The quiet repair cells between the layers of the cornea.
o | Subretinal space | | The potential gap where fluid gathers when the retina detaches.
o | Iris stroma | melanocytes; iris melanocytes | The pigmented tissue that sets eye color.
q | Pecten | pecten oculi; pectens | This pleated, pigmented comb of blood vessels juts into the back of a bird's eye. The bird's retina has no blood vessels of its own.
x | Tympanic membrane | eardrum; cochlea; pinna; stapes | That is part of the ear.
x | Cataract | glaucoma; uveitis; cherry eye; entropion; ulcer; corneal ulcer; ectropion | That is an eye problem, not a part of the eye.
x | Optic chiasm | optic tract; visual cortex; lateral geniculate nucleus | That is part of the brain's visual pathway, inside the skull.
`),
];
