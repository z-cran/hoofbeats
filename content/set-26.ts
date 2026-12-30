// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set26 = [
  prompt("working-dog-breed", "A dog breed in a kennel club's working group", "Breeds listed as Working by the American Kennel Club (including its developing breeds), the Canadian Kennel Club or the UK's Royal Kennel Club. Other clubs' lists do not count.", `
h | Rottweiler | rottie; rott; rotty | A powerful guard and cart dog that springs to mind first.
h | Doberman Pinscher | doberman; dobermann; dobie; dobe | The sleek guard dog, and a cardiology lecture regular.
h | Siberian Husky | husky; sibe | The sled dog nearly everyone can name.
h | Boxer | german boxer | A bouncy family dog that many people forget was bred to work.
h | Great Dane | german mastiff; dane; deutsche dogge; harlequin great dane | The giant that comes up in every talk about bloat.
p | Portuguese Water Dog | portie; PWD; portuguese waterdog; cao de agua | The curly White House dog is the clever non-guard, non-sled answer.
m | Saint Bernard | st bernard; bernard; st bernhardshund | Alpine rescue legends keep this giant famous.
m | Bernese Mountain Dog | berner; bernese; BMD; berner sennenhund | A tricolor Swiss farm dog adored by families.
m | Newfoundland | newfie; newf; newfoundland dog; landseer | A web-footed water rescuer with a thick coat.
m | Alaskan Malamute | malamute; mal | The freight hauler among sled dogs, heavier than a husky.
m | Mastiff | english mastiff; old english mastiff | One of the heaviest breeds, and an ancient guard.
m | Bullmastiff | bull mastiff; gamekeepers night dog | English gamekeepers used it to hold poachers.
m | Akita | american akita; akita inu; japanese akita; great japanese dog | Hachiko's breed is Working in North America but Utility in Britain.
m | Great Pyrenees | pyrenean mountain dog; pyr; great pyr; pyrenees; patou | A white flock guard that barks through the night.
m | Samoyed | sammy; samoyede; sammie; bjelkier | The smiling white sled dog counts as Working in North America.
m | Giant Schnauzer | riesenschnauzer; giant schnauzers | The biggest schnauzer has done police work in Germany.
m | Cane Corso | italian mastiff; corso | An Italian guard whose popularity has climbed quickly.
m | Standard Schnauzer | schnauzer; mittelschnauzer; medium schnauzer | The original size is Working, while its miniature cousin is not.
m | Greater Swiss Mountain Dog | swissy; great swiss mountain dog; GSMD; swiss mountain dog; greater swiss; grosser schweizer sennenhund | The larger, short-coated relative of the Bernese.
z | Leonberger | leo; leonberg; leonbergers | A lion-like German giant whose breeders track a nerve disease.
z | Dogue de Bordeaux | french mastiff; bordeaux; ddb; bordeauxdogge | The wrinkled red star of Turner and Hooch.
z | Neapolitan Mastiff | neo; mastino napoletano; mastino; neapolitan | Folds upon folds make it easy to picture but hard to spell.
z | Anatolian Shepherd Dog | anatolian; anatolian shepherd; kangal; kangal dog; turkish kangal; coban kopegi | Guards goats from cheetahs in Namibia as well as sheep in Turkey.
z | Komondor | hungarian sheepdog; komondorok; mop dog; hungarian komondor | The Hungarian guard with a coat like a mop.
z | Kuvasz | kuvaszok; hungarian kuvasz | A white Hungarian guardian that is often mistaken for a Pyrenees.
z | Tibetan Mastiff | do khyi; tibetan mastiffs; tibetan dog | A thick-maned guard that once sold for wild prices in China.
z | Black Russian Terrier | russian black terrier; tchiorny terrier; BRT; stalins dog; chornyi terrier | It says terrier in the name, but the clubs class it as Working.
z | German Pinscher | deutscher pinscher; standard pinscher | A medium-sized ancestor of the Doberman that few people have met.
z | Boerboel | south african mastiff; south african boerboel | A heavy South African farm guard.
z | Dogo Argentino | argentine dogo; argentinian mastiff; dogo; argentine mastiff | A white big-game hunter that is banned in some countries.
z | Bouvier des Flandres | bouvier; flanders cattle dog; vlaamse koehond; bouviers | Working in Britain, though American lists call it a herding dog.
z | Canadian Eskimo Dog | canadian inuit dog; qimmiq; inuit sled dog; eskimo dog; exquimaux husky; qimmit | An Arctic sled dog that came close to vanishing.
z | American Bulldog | ambull; american bulldogs; old southern white | A farm bulldog on the AKC's list of developing Working breeds.
z | Presa Canario | perro de presa canario; canary mastiff; dogo canario; canary dog; presa | A powerful guard from the Canary Islands.
z | Caucasian Shepherd Dog | caucasian shepherd; caucasian ovcharka; ovcharka; caucasian mountain dog; caucasian sheepdog; kavkaz; caucasian | A bear-like flock guard from the Caucasus.
z | Tosa | tosa inu; japanese mastiff; tosa ken; japanese tosa | A quiet Japanese giant with a dog-fighting past.
z | Karelian Bear Dog | karelian; karjalankarhukoira; karelsk bjornhund | Black and white, bold, and used to scare bears away from people.
z | Canaan Dog | canaan; israeli canaan dog; kelef knaani | Canada files this desert dog under Working, while Americans list it as Herding.
z | Danish-Swedish Farmdog | danish swedish farmdog; farmdog; dansk-svensk gardshund; danish farmdog; DSF | A small ratting dog that shows Working breeds need not be giants.
z | Czechoslovakian Vlciak | czechoslovakian wolfdog; vlciak; vlcak; czech wolfdog; ceskoslovensky vlcak; CSV | It was bred from shepherd dogs and Carpathian wolves.
z | Central Asian Shepherd Dog | alabai; central asian shepherd; central asian ovcharka; CAS; central asian ovtcharka; turkmen alabai | Turkmenistan has built a golden statue to its version.
o | Hovawart | hovie; hovawarts | A German farm guard whose name means watcher of the estate.
o | Entlebucher Mountain Dog | entlebucher; entlebucher sennenhund; entelbucher; entle | The smallest Swiss mountain dog is Working in Britain and Canada but Herding in America.
o | Greenland Dog | greenland husky; greenland sled dog; gronlandshund; greenlander | Built for long polar hauls, and close kin to the Canadian Eskimo Dog.
o | Eurasier | eurasian dog; eurasian; eurasiers | Canada lists this modern spitz as Working, though the AKC calls it Non-Sporting.
o | Yakutian Laika | yakut laika; yakutian; yakutskaya laika | A patched Siberian sled dog from the Yakutia region.
o | Spanish Mastiff | mastin espanol; mastin; mastiff of spain | A deep-voiced flock guard that keeps wolves away from sheep.
o | Pyrenean Mastiff | mastin del pirineo; mostin; mastin d'aragon | A shaggy Spanish guard, not to be confused with the Great Pyrenees.
o | Estrela Mountain Dog | cao da serra da estrela; estrela; portuguese mountain dog | A Portuguese guard named after a high mountain range.
o | Rafeiro do Alentejo | alentejo mastiff; rafeiro; rafeiro do alentejano; portuguese mastiff | A huge, sleepy-looking night guard from southern Portugal.
o | Broholmer | danish mastiff; danish broholmer | A Danish mastiff that was rebuilt from very few dogs.
o | Tornjak | bosnian shepherd; croatian mountain dog; bosnian and herzegovinian-croatian shepherd dog | A long-coated mountain guard from Bosnia and Croatia.
o | Romanian Mioritic Shepherd Dog | mioritic; romanian mioritic; ciobanesc romanesc mioritic; mioritic shepherd | A fluffy flock guard that hides its eyes behind its hair.
o | Romanian Carpathian Shepherd | carpathian shepherd dog; carpatin; romanian shepherd; carpathian shepherd; carpathin | A wolfish gray flock guard from the Carpathians.
o | Hokkaido | hokkaido dog; hokkaido inu; ainu dog; hokkaido ken; ainu-ken; ainu ken | A hardy Japanese hunting spitz linked to the Ainu people.
o | Kai Ken | kai; kai inu; tora inu; tiger dog; kai dog | A brindle Japanese hunter nicknamed the tiger dog.
q | Chinook | chinook dog; chinook sled dog; chinooks | This tawny sled dog is the state dog of New Hampshire. Only eleven dogs able to breed were left in 1981.
x | German Shepherd | german shepherd dog; belgian malinois; malinois; belgian shepherd; GSD; alsatian; tervuren; belgian tervuren; groenendael; dutch shepherd; appenzeller sennenhund; slovensky cuvac; lapponian herder; working kelpie | It works for police and armies, but these clubs list it as Herding or Pastoral.
x | Border Collie | australian cattle dog; australian shepherd; collie; corgi; old english sheepdog; blue heeler; beauceron; briard; kelpie; shetland sheepdog; puli; welsh corgi; bearded collie; pembroke welsh corgi | It is a farm worker, but these clubs file it under Herding or Pastoral.
x | Labrador Retriever | golden retriever; labrador; german shorthaired pointer; lab; cocker spaniel; vizsla | It has plenty of jobs, but it belongs with the Sporting or Gundog breeds.
x | Miniature Schnauzer | mini schnauzer; miniature pinscher; min pin; affenpinscher | The bigger schnauzers and pinschers are Working, but the little ones are not.
x | Alaskan Husky | sled dog; labradoodle; goberian; pomsky; alaskan sled dog | It is a type or a mix, and these clubs do not register it as a breed.
x | Dalmatian | bulldog; chow chow; english bulldog; keeshond; shiba inu; french bulldog; poodle; alaskan klee kai; klee kai; korean jindo; jindo | That breed sits in the Non-Sporting or Utility group.
x | Airedale Terrier | pit bull; american staffordshire terrier; staffordshire bull terrier; bull terrier; amstaff; jack russell terrier | That is a terrier or terrier type, not a Working breed.
x | Bloodhound | beagle; greyhound; rhodesian ridgeback; irish wolfhound; norwegian elkhound; shikoku; shikoku ken; kishu ken | That breed is in the Hound group.
x | Fila Brasileiro | brazilian mastiff; akbash; sarplaninac; austrian pinscher | It is a working type, but none of these three clubs lists it as Working.
`),
  prompt("cat-skin-disease", "A skin disease or problem of cats", "Infections, parasites, allergies, immune disease, tumors, injuries and inherited problems of the skin, coat, claws or paw pads all count.", `
h | Ringworm | dermatophytosis; microsporum canis; dermatophyte; microsporum; trichophyton; dermatophytes; trichophyton mentagrophytes; tinea; microsporum gypseum | Every shelter worker and kitten owner knows this one.
h | Fleas | flea infestation; ctenocephalides felis; flea bites; pulicosis; cat flea; flea dirt | The first thing anyone checks on an itchy cat.
h | Flea allergy | flea allergy dermatitis; FAD; flea bite hypersensitivity; flea bite allergy; flea hypersensitivity | A few bites are enough to set off intense itching.
h | Feline acne | chin acne; acne; blackheads; chin blackheads; comedones; chin folliculitis; chin furunculosis | Those black specks on the chin worry many owners.
h | Allergy | allergies; allergic dermatitis; hypersensitivity; allergic skin disease; itchy skin; pruritus; allergic reaction; itching; allergic; hypersensitivity dermatitis; anaphylaxis | A broad and very sensible answer for a scratching cat.
p | Rodent ulcer | indolent ulcer; lip ulcer; eosinophilic ulcer; feline indolent ulcer; upper lip ulcer | A cratered upper lip with a name that has nothing to do with rodents.
m | Eosinophilic granuloma complex | EGC; eosinophilic granuloma; eosinophilic; linear granuloma; eosinophilic dermatitis; collagenolytic granuloma; eosinophilic skin disease; fat chin; pouty cat | Three lesion types share this name, and cats love to be the example.
m | Abscess | abscesses; cat bite abscess; bite abscess; fight wound abscess; cat fight abscess; bite wound infection; skin abscess; subcutaneous abscess; pasteurella; pasteurella multocida | Sharp teeth inject germs, then the skin seals over.
m | Miliary dermatitis | feline miliary dermatitis; scabby cat disease; feline scabby cat disease; miliary eczema; scabs; feline eczema; papulocrustous dermatitis | Tiny crusts feel like millet seeds along the back.
m | Ear mites | otodectes; otodectes cynotis; otodectic mange; otoacariasis | Mites from the ears can also wander onto the head and neck.
m | Food allergy | adverse food reaction; food hypersensitivity; cutaneous adverse food reaction; food intolerance; CAFR; food-induced dermatitis; food allergy dermatitis | It loves the face and neck, and only a diet trial can prove it.
m | Atopic dermatitis | atopy; feline atopic skin syndrome; FASS; environmental allergy; atopic skin syndrome; nonflea nonfood hypersensitivity dermatitis; pollen allergy; dust mite allergy; inhalant allergy; feline atopic syndrome; nonflea-induced hypersensitivity; seasonal allergy | Vets now have a special name for the cat version.
m | Overgrooming | psychogenic alopecia; self-induced alopecia; barbering; excessive grooming; fur mowing; excessive licking; self-trauma; stress licking; stress; overgrooming alopecia; compulsive grooming; self-inflicted alopecia; lick granuloma; acral lick dermatitis; acral lick granuloma | A smooth bald belly often means a cat that licks in secret.
m | Mange | mites; mite infestation; acariasis; scabies; mite dermatitis; notoedric mange; notoedres cati; feline scabies; head mange; notoedres; sarcoptic mange; sarcoptes; mange mites | Crusts that begin on the ear edges are the mark of cat scabies.
m | Hair loss | alopecia; bald spots; baldness; symmetrical alopecia; bald patches; feline symmetrical alopecia; thinning hair; fur loss; losing fur; patchy fur | It is a sign with a long list of causes behind it.
m | Squamous cell carcinoma | SCC; solar squamous cell carcinoma; ear tip cancer; squamous cell; nose cancer | White ears and pink noses pay the price for sunbathing.
m | Matted fur | mats; matting; matted hair; unkempt coat; tangled fur; pelted coat; poor grooming; hair mats; knots; matted coat | Stiff or heavy cats cannot reach their own backs.
m | Pemphigus foliaceus | pemphigus; PF; pemphigus complex; autoimmune skin disease | Crusts on ears, nose and claw folds make this immune disease stand out.
m | Skin cancer | skin tumor; cancer; tumor; neoplasia; skin mass; cutaneous neoplasia; skin lump; skin neoplasia; mass; lump | A fair general answer, since cat skin lumps are often malignant.
m | Sunburn | solar dermatitis; actinic dermatitis; actinic keratosis; photodermatitis; actinic change; sun damage; solar keratosis | Pale ear tips turn pink and scaly before cancer develops.
m | Dermatitis | rash; eczema; skin inflammation; inflamed skin; red skin | A plain word for inflamed skin, whatever set it off.
z | Skin parasites | parasites; ectoparasites; external parasites; parasite; bugs | Vets rule these out first because they are common and treatable.
z | Autoimmune disease | autoimmune; immune-mediated disease; immune-mediated skin disease; immune disease | Several rare crusting and ulcer diseases sit in this group.
z | Outer ear infection | otitis externa; ear infection; otitis | The ear canal is lined with skin, so the same mites and allergies reach it.
z | Demodicosis | demodex; demodex cati; demodex gatoi; demodectic mange; demodex mites; red mange | One of the cat's mites spreads between cats, unlike dog demodex.
z | Cheyletiellosis | walking dandruff; cheyletiella; cheyletiella blakei; cheyletiella mange; rabbit fur mite; cheyletiella mites | The dandruff really does move, because it is alive.
z | Lice | pediculosis; felicola subrostratus; louse infestation; felicola; chewing lice; louse | An uncommon find, mostly on neglected or sick cats.
z | Ticks | tick bite; tick infestation; tick; tick bite reaction; tick bites | Cats groom most of them away before anyone notices.
z | Fur mites | lynxacarus; lynxacarus radovskyi; cat fur mite; fur mite; hair mite | A salt-and-pepper coat in warm, humid places raises the idea.
z | Chiggers | trombiculosis; harvest mites; neotrombicula autumnalis; trombiculiasis; harvest mite; trombicula; chigger | Orange dots collect in the little pocket at the ear edge.
z | Mosquito bite hypersensitivity | mosquito bites; insect allergy; mosquito bite allergy; mosquito hypersensitivity; insect bite hypersensitivity; mosquito bite dermatitis; insect bites; insect bite | Sores on a dark nose and ears clear when the cat stays indoors.
z | Eosinophilic plaque | eosinophilic plaques; feline eosinophilic plaque | Raw, wet, itchy patches on the belly or thighs belong to the same family as lip ulcers.
z | Plasma cell pododermatitis | pillow foot; plasmacytic pododermatitis; pillow paw; feline plasma cell pododermatitis; pillow foot disease; plasma cell dermatitis; pododermatitis; mushy pads | The paw pads go soft and puffy like tiny cushions.
z | Mast cell tumor | cutaneous mast cell tumor; mastocytoma; MCT; mast cell | Usually small and firm on the head, and often kinder than the dog form.
z | Basal cell tumor | trichoblastoma; basal cell carcinoma; basal cell; basal cell epithelioma | A dark, slow lump that looks scarier than it generally is.
z | Injection site sarcoma | vaccine-associated sarcoma; feline injection site sarcoma; FISS; vaccine sarcoma; VAS | The reason vets now give vaccines low on a leg or tail.
z | Bowen disease | squamous cell carcinoma in situ; bowens; bowenoid in situ carcinoma; BISC; multicentric squamous cell carcinoma in situ; bowenoid carcinoma in situ; SCCIS | Dark crusty plaques in old cats, often tied to a papillomavirus.
z | Seborrhea | dandruff; scale; flaky skin; dry skin; seborrheic dermatitis; greasy coat; scaling; oily coat; scurf; oily skin; flakes; keratinization disorder; dull coat | An older or heavy cat that stops grooming soon turns flaky.
z | Stud tail | tail gland hyperplasia; supracaudal gland hyperplasia; greasy tail; preen gland hyperplasia; tail gland; supracaudal gland | Oil glands at the tail base work overtime, mainly in unneutered toms.
z | Pyoderma | bacterial skin infection; bacterial infection; infection; staph infection; skin infection; bacterial pyoderma; staphylococcus; superficial pyoderma; folliculitis; bacterial folliculitis; impetigo; staph; deep pyoderma; furunculosis; superficial bacterial folliculitis; infected skin; MRSP; MRSA; staphylococcus pseudintermedius; staphylococcal infection | Usually a side effect of allergy or licking rather than a disease by itself.
z | Yeast infection | malassezia dermatitis; malassezia; malassezia overgrowth; yeast dermatitis; yeast; yeast overgrowth; malassezia pachydermatis | In an old cat, a sudden yeast bloom can hint at internal disease.
z | Cellulitis | phlegmon; soft tissue infection; subcutaneous infection | Spreading infection under the skin may come before a true abscess.
z | Panniculitis | inflamed fat; fat inflammation | Inflamed belly fat forms lumps that ooze an oily fluid.
z | Paronychia | claw bed infection; nail bed infection; infected claw; claw infection; claw fold infection; nail infection; nail fold infection; nailbed infection | Cheesy material around many claws should raise thoughts of pemphigus.
z | Ingrown claw | overgrown claws; ingrown nail; overgrown nails; embedded claw; ingrown toenail; claw overgrowth; torn claw; broken nail; broken claw; torn nail; ingrown claws; long nails | An arthritic senior's claw can curl right into its pad.
z | Sporotrichosis | sporothrix; sporothrix schenckii; sporothrix brasiliensis; rose gardeners disease; sporothrix infection | Cat scratches have spread a large outbreak to people in Brazil.
z | Cryptococcosis | cryptococcus; cryptococcus neoformans; roman nose; cryptococcus gattii; clown nose; cutaneous cryptococcosis | A swollen bridge of the nose or skin nodules can be the giveaway.
z | Contact dermatitis | irritant contact dermatitis; contact allergy; allergic contact dermatitis; irritant dermatitis; chemical irritation; contact irritation; contact hypersensitivity | Fur protects most of the body, so thin-haired spots suffer.
z | Drug reaction | cutaneous drug reaction; drug eruption; cutaneous adverse drug reaction; adverse drug reaction; drug allergy; methimazole reaction; medication reaction; drug hypersensitivity | Methimazole can set off fierce scratching of the face and neck.
z | Skin fragility syndrome | acquired skin fragility; feline skin fragility syndrome; fragile skin; thin skin; tearing skin; skin fragility; feline acquired skin fragility | Skin tears like wet paper, commonly with high cortisol.
z | Paraneoplastic alopecia | shiny skin; feline paraneoplastic alopecia; paraneoplastic syndrome; pancreatic paraneoplastic alopecia | A smooth, shiny belly can be a warning of pancreatic cancer.
z | Hyperadrenocorticism | cushing disease; cushings; hypercortisolism | Rare in cats, and torn skin is one of its strangest signs.
z | Hyperthyroidism | hyperthyroid; overactive thyroid; thyroid disease; unkempt coat from hyperthyroidism | Greasy or clumped fur and thick claws join the weight loss.
z | Hives | urticaria; angioedema; facial swelling; wheals; swollen face | They come up fast after an insect sting or a vaccine.
z | Wound | laceration; trauma; skin wound; cut; scratch; bite; puncture wound; skin trauma; abrasion; degloving injury; degloving; skin tear; scratches; puncture; tear; injury; bite wound; fight wound; cat bite; cat bite wound; scar | Outdoor life is hard on a cat's skin.
z | Burn | thermal burn; chemical burn; scald; stove burn; hot stove burn; burns; heating pad burn; burned paws; electrical burn | Jumping onto a hot stove can blister all four pads.
z | Frostbite | cold injury; frozen ear tips; frostbitten ears; frozen ears | Ear tips and tail go first in a cold winter.
o | Cold agglutinin disease | cryoglobulinemia; cryopathy; cryofibrinogenemia | Chilled blood clumps in the ear tips and toes.
z | Feline hyperesthesia | hyperesthesia syndrome; rolling skin disease; twitchy cat syndrome; hyperesthesia; rippling skin; feline hyperesthesia syndrome; rolling skin syndrome; twitchy cat disease | The skin on the back ripples and the cat attacks its own tail.
z | Feline herpesvirus dermatitis | herpes dermatitis; feline herpes; herpesvirus dermatitis; FHV-1; feline herpesvirus; herpesvirus; herpes; facial herpes dermatitis; feline herpes dermatitis; ulcerative facial dermatitis; herpetic dermatitis; FHV-1 dermatitis; FHV-1 ulcerative dermatitis; herpesvirus ulcerative dermatitis | Stubborn crusts around the nose and eyes can come from the cat flu virus.
z | Persian facial dermatitis | idiopathic facial dermatitis; dirty face syndrome; dirty face disease; dirty face; facial dermatitis; idiopathic facial dermatitis of persians | Black waxy goo clings to the face of some Persians.
z | Skin fold dermatitis | facial fold dermatitis; intertrigo; skin fold pyoderma; fold dermatitis | Flat faces trap tears, warmth and yeast in their creases.
z | Idiopathic ulcerative dermatosis | neck ulcer; ulcerative dermatitis; ulcerative dermatosis; idiopathic ulcerative dermatitis; idiopathic neck ulcer; nonhealing neck ulcer | One stubborn sore between the shoulders resists every bandage.
z | Head and neck pruritus | facial pruritus; facial excoriations; head and neck excoriations; self-inflicted wounds; excoriation; head and neck dermatitis; excoriations; head and neck excoriation; facial itching; scratching wounds | Back claws can shred a face in one night.
z | Skin cyst | sebaceous cyst; follicular cyst; epidermal inclusion cyst; epidermoid cyst; cyst; infundibular cyst; inclusion cyst | A smooth bump full of cheesy keratin is usually harmless.
z | Apocrine cyst | hidrocystoma; apocrine hidrocystoma; eyelid cyst; apocrine cystadenoma; sweat gland cyst | Persians may collect a row of dark cysts on their eyelids.
z | Ceruminous cystomatosis | ceruminous cysts; feline ceruminous cystomatosis; cystomatosis; ear cysts | Clusters of blue-black bumps in the ear are often mistaken for melanoma.
z | Hot spot | acute moist dermatitis; pyotraumatic dermatitis; moist dermatitis; hot spots | Dogs get these far more often than cats do.
o | Cutaneous lymphoma | epitheliotropic lymphoma; mycosis fungoides; cutaneous T-cell lymphoma; lymphoma; epitheliotropic T-cell lymphoma; cutaneous lymphocytosis | A slow, scaly or red skin change may turn out to be cancer.
o | Melanoma | dermal melanoma; melanocytic tumor; malignant melanoma; melanocytoma | Dark skin tumors are far rarer in cats than in dogs.
o | Lentigo | lentigo simplex; freckles; black spots on the nose; lentigines; black spots on the lips; hyperpigmentation; orange cat spots | Orange cats get harmless black freckles on lips and nose.
o | Papilloma or wart | papilloma; wart; papillomavirus; viral plaque; warts; viral papilloma; papillomatosis; viral plaques; cutaneous papilloma; feline papillomavirus; fibropapilloma | True warts are unusual in cats.
o | Feline sarcoid | feline fibropapilloma; sarcoid; bovine papillomavirus | A cattle wart virus leaves this lump on young barn cats.
o | Lipoma | fatty tumor; fatty lump; lipomatosis | Soft fat lumps show up in cats, just less often than in dogs.
o | Blood vessel tumor | hemangiosarcoma; cutaneous hemangiosarcoma; hemangioma; dermal hemangiosarcoma; angiosarcoma; cutaneous hemangioma | Blood vessel tumors may show up as purple bumps.
o | Angiomatosis | progressive angiomatosis; feline ventral abdominal lymphangiosarcoma; lymphangiosarcoma | Bruise-like patches on the belly or feet can ooze for months.
o | Sweat gland tumor | apocrine adenocarcinoma; apocrine gland adenocarcinoma; apocrine adenoma; apocrine gland tumor; sweat gland adenocarcinoma | These tumors are more likely to be malignant in cats than people expect.
o | Ceruminous gland tumor | ceruminous gland adenocarcinoma; ceruminous gland carcinoma; ear canal tumor; ceruminous gland adenoma | Wax glands of the ear canal can turn cancerous in older cats.
o | Sebaceous gland tumor | sebaceous adenoma; sebaceous carcinoma; sebaceous hyperplasia; sebaceous gland adenoma | The cauliflower bumps of old dogs are uncommon in cats.
o | Lung-digit syndrome | metastatic lung carcinoma; feline lung-digit syndrome; lung digit; digital metastasis; metastatic bronchogenic carcinoma; digital carcinoma; metastatic digital carcinoma; bronchiogenic carcinoma; digital carcinoma metastasis; metastatic lung cancer | A swollen toe may really be spread from a hidden lung tumor.
o | Thymoma-associated exfoliative dermatitis | exfoliative dermatitis; thymoma; thymoma dermatitis; exfoliative dermatosis; paraneoplastic exfoliative dermatitis; thymoma exfoliative dermatitis | Heavy scaling clears in some cats when a chest tumor is removed.
o | Histiocytosis | histiocytic sarcoma; feline progressive histiocytosis; histiocytoma; progressive histiocytosis; cutaneous histiocytosis | Head and leg nodules slowly spread in the feline form.
o | Plasmacytoma | cutaneous plasmacytoma; extramedullary plasmacytoma; plasma cell tumor | A solitary plasma cell lump is a rare find in cats.
o | Cutaneous lupus | lupus; discoid lupus erythematosus; DLE; systemic lupus erythematosus; SLE; cutaneous lupus erythematosus; lupus erythematosus; systemic lupus; discoid lupus | An immune disease that is much rarer in cats than pemphigus.
o | Pemphigus vulgaris | PV | Deeper blisters break down to painful raw ulcers.
o | Pemphigus erythematosus | facial pemphigus | A milder pemphigus that stays mainly on the face and ears.
o | Bullous pemphigoid |  | The immune system attacks the glue between skin layers.
o | Erythema multiforme | EM | Target-like marks may follow a drug or herpesvirus infection.
o | Toxic epidermal necrolysis | stevens-johnson syndrome; SJS; TEN | Whole sheets of skin die and peel, most often after a drug.
o | Vasculitis | cutaneous vasculitis; ear tip necrosis; skin necrosis; vascular disease of the skin; ischemic dermatopathy; vasculopathy; necrosis; dermal necrosis | Blocked small vessels leave punched-out holes at the edges of the ears.
o | Alopecia areata | autoimmune alopecia | Immune cells crowd the hair roots, so patches fall out quietly.
o | Mural folliculitis | lymphocytic mural folliculitis; degenerative mucinotic mural folliculitis; mucinotic mural folliculitis | This biopsy pattern sometimes points to disease elsewhere in the body.
o | Sebaceous adenitis | granulomatous sebaceous adenitis | Destroyed oil glands leave scaly, thin hair and dark eyelid debris.
o | Relapsing polychondritis | auricular chondritis; ear chondritis; polychondritis; auricular chondropathy | Painful, swollen, curled ears come from inflamed cartilage.
o | Vitiligo | leukotrichia; depigmentation; loss of pigment; leukoderma; periocular leukotrichia; coat color change; aguirre syndrome; white spots | Siamese are the cats most often reported to lose pigment.
o | Xanthoma | cutaneous xanthoma; xanthomatosis; cutaneous xanthomatosis; xanthomas | Yellow bumps form when blood fat runs far too high.
o | Calcinosis cutis | calcinosis circumscripta; skin calcification; metastatic calcification of the paw pads | Chalky lumps in the pads can turn up in cats with failing kidneys.
o | Atypical mycobacterial infection | mycobacterial panniculitis; mycobacterium smegmatis; mycobacteriosis; rapidly growing mycobacteria; mycobacterium fortuitum; mycobacterial infection; opportunistic mycobacteria; mycobacterium; rapid-growing mycobacteria; atypical mycobacteriosis; mycobacterium chelonae; mycobacteria; mycobacterial disease | Belly fat fills with draining holes after a dirty wound.
o | Feline leprosy | mycobacterium lepraemurium; feline leprosy syndrome; leprosy; mycobacterium visibile; mycobacterium lepraemurium infection | Rodent bites may deliver the germ behind these nodules.
o | Cutaneous tuberculosis | tuberculosis; mycobacterium microti; mycobacterium bovis; feline tuberculosis; TB | British hunting cats catch the vole form of this infection.
o | Nocardiosis or actinomycosis | nocardiosis; nocardia; actinomycosis; actinomyces; nocardia infection | Thread-like bacteria cause slow, draining sores.
o | L-form infection | l-form bacteria; cell wall-deficient bacteria; bacterial l-form; mycoplasma | Ordinary cultures come up empty with these wall-less germs.
o | Plague | yersinia pestis; bubonic plague; plague abscess | A draining lymph node in a western hunter calls for gloves.
o | Tularemia | francisella tularensis; rabbit fever | Cats pick it up from rabbits and can pass it to people by a bite.
o | Phaeohyphomycosis | dark fungus infection; alternaria; alternariosis; dematiaceous fungi | Pigmented molds enter through a splinter or a bite.
o | Pseudomycetoma | dermatophytic pseudomycetoma; dermatophyte pseudomycetoma; dermatophytic mycetoma; majocchi granuloma; mycetoma; eumycetoma | Persians can grow deep lumps from the ringworm fungus.
o | Deep fungal infection | histoplasmosis; blastomycosis; coccidioidomycosis; valley fever; histoplasma; aspergillosis; blastomyces; coccidioides; systemic mycosis; fungal granuloma | Skin lumps can be the visible part of an infection in the lungs.
o | Pythiosis | pythium insidiosum; lagenidiosis; oomycosis; oomycete infection | A water mold causes slow, draining masses in warm, wet regions.
o | Candidiasis | candida; candida albicans; thrush | This yeast needs damp, damaged skin or weak defenses.
o | Leishmaniasis | leishmania; leishmania infantum; leishmania mexicana; cutaneous leishmaniasis; feline leishmaniasis | Ear nodules on a cat in sandfly country are a clue.
o | Cuterebra | warbles; bot fly larva; bot fly; cuterebriasis; cuterebra larva; warble; botfly; cuterebrosis; wolf worm | A breathing hole in the neck has a fat grub living inside.
o | Maggots | myiasis; flystrike; fly strike; maggot infestation; fly larvae | Flies choose dirty wounds and soiled long hair.
o | Poultry mites | dermanyssus gallinae; red mite; bird mites; bird mite; chicken mite; northern fowl mite; dermanyssus | A nearby henhouse or old bird nest can be the source.
o | Hookworm dermatitis | hookworm; ancylostoma; cutaneous larva migrans | Larvae that burrow through paw skin leave it red and sore.
o | Calicivirus infection | feline calicivirus; virulent systemic calicivirus; FCV; calicivirus; VS-FCV | The severe form brings swelling and crusts on the face and feet.
o | FeLV skin disease | feline leukemia virus; FeLV; giant cell dermatosis; feline leukemia | The leukemia virus weakens defenses and has been found in some odd skin growths.
o | Feline infectious peritonitis | FIP; feline coronavirus; FIP skin lesions | Raised bumps from inflamed vessels are an unusual form of this disease.
o | Feline immunodeficiency virus | FIV; feline AIDS | A weakened defense lets long-running skin infections take hold.
o | Ehlers-Danlos syndrome | cutaneous asthenia; feline cutaneous asthenia; dermatosparaxis; stretchy skin; winged cat; hyperextensible skin; hyperelastosis cutis | Folds of stretchy skin explain some old tales of winged cats.
o | Hypotrichosis | congenital hypotrichosis; congenital alopecia; hereditary alopecia; hereditary hypotrichosis; hairlessness; congenital hairlessness; hairless; hairless kitten | Kittens born nearly bald show it, separate from planned Sphynx coats.
o | Hair shaft disorder | follicular dysplasia; pili torti; hair shaft abnormality; trichorrhexis nodosa; follicular dystrophy; hair shaft dysplasia; broken hairs | Weak, twisted hairs snap off and leave a stubbly coat.
o | Urticaria pigmentosa | urticaria pigmentosa of the sphynx; maculopapular cutaneous mastocytosis; feline urticaria pigmentosa; cutaneous mastocytosis; devon rex urticaria pigmentosa; mastocytosis | Sphynx and Devon Rex cats can break out in itchy brown bumps.
o | Junctional epidermolysis bullosa | epidermolysis bullosa; dystrophic epidermolysis bullosa; hereditary epidermolysis bullosa; blistering disease; EB | Skin layers that fail to hold together shed at the lightest rub.
o | Primary seborrhea | idiopathic seborrhea; hereditary seborrhea | Lifelong greasy scale begins in kittens of a few breeds.
o | Ichthyosis | fish scale disease; congenital ichthyosis | Thick scale present from birth is very rarely reported in cats.
o | Dermoid sinus | nasal dermoid sinus; dermoid sinus cyst; nasal dermoid sinus cyst; dermoid; pilonidal sinus | A birth defect of Burmese cats can open on the bridge of the nose.
o | Nutritional deficiency | zinc deficiency; essential fatty acid deficiency; vitamin A deficiency; protein deficiency; malnutrition; poor diet; fatty acid deficiency; nutritional skin disease; poor nutrition | Hair is mostly protein, so a poor diet shows in the coat.
o | Pansteatitis | yellow fat disease; steatitis; vitamin E deficiency | An all-fish diet can turn body fat hard, yellow and sore.
o | Superficial necrolytic dermatitis | hepatocutaneous syndrome; necrolytic migratory erythema; metabolic epidermal necrosis; SND | Crusted, painful feet may reflect trouble with the liver or pancreas.
o | Diabetes | diabetes mellitus; diabetic dermatopathy; diabetic skin disease | Dull, flaky fur and repeat infections can go along with high sugar.
o | Telogen effluvium | telogen defluxion; shedding; excessive shedding | Hair can fall out weeks after a hard illness or a pregnancy.
o | Post-clipping alopecia | post-clipping hair loss; clipped hair not growing back; clipper burn; clipper rash | Shaved fur can be slow to return, and clippers can irritate skin.
o | Injection site reaction | injection site alopecia; vaccine reaction; injection reaction; vaccine site alopecia | A bald or lumpy spot may mark where a shot or flea drop went.
o | Preauricular thinning | pinnal alopecia; preauricular alopecia; bald temples; temporal alopecia | Sparse hair in front of the ears is normal but worries owners.
o | Perforating dermatitis | acquired reactive perforating collagenosis; feline perforating dermatitis; perforating collagenosis; reactive perforating collagenosis; acquired perforating dermatosis; perforating dermatosis | Hard, cone-shaped plugs push out of scratched skin.
o | Hypereosinophilic syndrome | feline hypereosinophilic syndrome; HES; hypereosinophilia | Itching joins organ trouble when eosinophils flood the body.
o | Sterile granuloma | sterile granulomatous dermatitis; sterile nodular panniculitis; sterile panniculitis; granuloma; pyogranuloma; granulomatous dermatitis; sterile pyogranuloma | Firm lumps grow no germs, so it is named after everything else is ruled out.
o | Foreign body in the skin | foreign body; grass awn; splinter; thorn; foxtail; draining tract; embedded foreign body; porcupine quill; sinus tract | A grass seed can leave a hole that never quite heals.
o | Collar injury | embedded collar; collar wound; collar rub; axillary wound; collar burn; armpit wound | A front leg caught through a loose collar cuts deep into the armpit.
o | Pressure sore | decubitus ulcer; bed sore; pressure ulcer; decubital ulcer; decubitus | Thin, paralyzed or bandaged cats are the ones at risk.
o | Urine scald | urine burn; perineal dermatitis; fecal scald; diaper rash | Very heavy or incontinent cats sit in wet, irritated skin.
o | Aural hematoma | ear hematoma; swollen ear flap; pinna hematoma; auricular hematoma | Scratching bursts a vessel, and blood fills the ear flap.
o | Venomous bite or sting | snakebite; spider bite; envenomation; bee sting; insect sting; scorpion sting; wasp sting; ant bites; venomous bite; sting; spider bites; insect stings; snake bite | Venom can leave a patch of dead skin.
z | Soft tissue sarcoma | fibrosarcoma; sarcoma; liposarcoma; spindle cell sarcoma; spindle cell tumor; myxosarcoma | These firm lumps send roots into nearby tissue, so they often grow back.
o | Nerve sheath tumor | peripheral nerve sheath tumor; neurofibroma; schwannoma; neurofibrosarcoma | A slow lump from the lining of a nerve can sit on the face or legs.
o | Fibroma | dermatofibroma; fibrous tumor | A benign fibrous lump that needs a biopsy to tell it from sarcoma.
o | Merkel cell carcinoma | merkel cell tumor | This rare, aggressive tumor of old cats has been tied to a feline papillomavirus.
o | Cutaneous horn | cutaneous horns; paw pad horn; paw pad horns; horn on the paw | Hard keratin spikes can sprout from the paw pads or from other skin growths.
o | Anagen effluvium | anagen defluxion; chemotherapy hair loss; whisker loss | Chemotherapy can make a cat's whiskers drop out while they are still growing.
o | Spot-on reaction | topical flea drop reaction; flea drop reaction; permethrin reaction; flea collar dermatitis; flea collar reaction | Fur may thin or skin may redden where a flea product was applied.
o | Pseudopelade | feline pseudopelade | A rare, quiet, permanent hair loss that wrecks follicles without itch.
o | Mucous membrane pemphigoid | MMP; pemphigoid; autoimmune subepidermal blistering disease; autoimmune blistering disease | Blisters and ulcers cluster on the lips, eyelids and ears.
z | Fungal infection | fungus; fungal skin infection; fungal; mycosis | A fair general answer, since ringworm alone makes it common.
o | Dermatophilosis | dermatophilus; dermatophilus congolensis; rain rot; rain scald; streptothricosis | The rain rot germ of horses and cattle is only rarely found in cats.
o | Parapoxvirus infection | parapoxvirus; orf; orf virus | Farm cats have been reported with stubborn wart-like growths on one foot.
o | Proliferative and necrotizing otitis externa | PNOE; proliferative necrotizing otitis externa; proliferative and necrotising otitis externa; necrotizing otitis externa | Thick dark crusts line the inner ear flaps, most often in kittens.
o | Anal sac disease | anal sac abscess; anal gland impaction; anal gland abscess; anal sac impaction; anal sacculitis; impacted anal glands; anal glands; anal gland infection | A burst sac leaves a raw hole in the skin beside the anus.
o | Bruise | bruising; bruises; ecchymosis; petechiae; purpura | Bruises without an injury can point to a clotting problem.
o | Hypothyroidism | underactive thyroid; iatrogenic hypothyroidism | Rare on its own in cats, it may follow thyroid treatment and dull the coat.
q | Cowpox | feline cowpox; cowpox virus; poxvirus; feline poxvirus; pox; catpox; cat pox; feline pox; orthopoxvirus | Hunting cats in Europe catch this from wild rodents, not from cows. A single sore at the bite is followed 7 to 10 days later by scabs all over.
x | Sweet itch | scratches in horses; summer sores; mud fever | That is a skin problem of horses, not one that cats are known for.
x | Black hair follicle dysplasia | alopecia X; puppy strangles | That is a recognized dog condition, not a standard cat diagnosis.
x | Scaly face | knemidocoptes; feather picking; bumblefoot; feather plucking | That is a problem of birds.
x | Declawing | onychectomy; spaying; tail docking | That is surgery, not a skin disease.
`),
  prompt("horse-cough-nasal-discharge-cause", "A cause of coughing or nasal discharge in horses", "Infections, allergies, airway, sinus and tooth problems, heart and lung disease all count. Discharge can be clear, thick, bloody or food-stained.", `
h | Strangles | streptococcus equi; strep equi; streptococcus equi equi; s equi; distemper of horses; streptococcus equi subsp equi; barn fever; equine distemper; strep equi equi; bastard strangles | Thick yellow discharge and swollen throat glands empty a barn aisle fast.
h | Equine influenza | flu; influenza; horse flu; equine flu; influenza virus; influenza A; EIV; equine influenza virus; H3N8 | A dry, harsh cough can race through a barn in days.
h | Equine asthma | heaves; recurrent airway obstruction; asthma; RAO; COPD; inflammatory airway disease; IAD; broken wind; severe equine asthma; hay dust allergy; mild equine asthma; mild-moderate equine asthma; allergic airway disease; chronic obstructive pulmonary disease; summer pasture-associated obstructive pulmonary disease; lower airway inflammation; SPAOPD; chronic bronchiolitis; small airway disease; reactive airway disease; pasture asthma; summer pasture-associated asthma; summer pasture-associated equine asthma | Dusty hay and a chronic cough go together in every horse owner's mind.
h | Pneumonia | bacterial pneumonia; bronchopneumonia; lung infection; lower respiratory infection; lower respiratory tract infection; pneumonitis; necrotizing pneumonia | A serious answer when fever joins the cough.
h | Allergies | allergy; hay fever; allergic rhinitis; seasonal allergies; pollen allergy; pollen; dust allergy; hypersensitivity; mold allergy; allergic reaction | Many owners blame pollen first, and sometimes they are right.
p | Guttural pouch infection | guttural pouch empyema; guttural pouch disease; guttural pouch; empyema of the guttural pouch; pus in the guttural pouch; empyema; guttural pouches; guttural pouch problem | A pouch that few other animals have makes this the clever horse answer.
m | Equine herpesvirus | rhinopneumonitis; EHV-1; EHV-4; rhino; herpesvirus; EHV; equine rhinopneumonitis; equine viral rhinopneumonitis; EHV1; EHV4; equine herpesvirus 1; equine herpesvirus 4; herpes; equine herpes; equine herpesvirus 2; EHV-2 | Young horses in groups pass it around like a school cold.
m | Sinusitis | sinus infection; sinus empyema; primary sinusitis; paranasal sinusitis; bacterial sinusitis; secondary sinusitis; sinus disease; maxillary sinusitis; frontal sinusitis | Smelly discharge from just one nostril points to a sinus.
m | Tooth root infection | tooth root abscess; dental disease; dental sinusitis; tooth abscess; infected tooth; apical infection; tooth infection; periapical abscess; cheek tooth infection; dental infection; fractured tooth; tooth disease; bad tooth; periapical infection; broken tooth | Upper cheek tooth roots sit right below the sinuses.
m | Exercise-induced pulmonary hemorrhage | EIPH; bleeder; bleeding in the lungs; lung bleeding; pulmonary hemorrhage; bleeders; nosebleed after racing; bleeding from the lungs | Lung capillaries burst under the pressure of racing.
m | Guttural pouch mycosis | fungal guttural pouch infection; guttural pouch fungal infection; aspergillus guttural pouch infection; GPM | Fungus on an artery wall can cause a sudden, deadly nosebleed.
m | Choke | esophageal obstruction; choking; food impaction in the esophagus; esophageal impaction; oesophageal choke; feed impaction; esophageal choke | Green frothy feed comes down both nostrils.
m | Dust | dusty hay; moldy hay; dusty bedding; poor ventilation; hay; dusty arena; dusty feed; straw bedding; stable dust; poor air quality; bedding; dusty stall; organic dust; mouldy hay; round bales; barn dust | A cough at the start of work may only need a cleaner stall.
m | Pleuropneumonia | shipping fever; pleuritis; pleurisy; travel sickness; septic pleuropneumonia; pleural effusion; transport pneumonia; shipping pneumonia | A long haul with the head tied high lets germs settle into the lungs.
m | Rhodococcus equi pneumonia | rhodococcus; rhodococcus equi; rattles; foal pneumonia; R equi; rhodococcus pneumonia; r equi pneumonia | Foals develop lung abscesses from this soil germ.
m | Viral respiratory infection | virus; viral infection; cold; upper respiratory infection; URI; respiratory virus; viral; common cold; respiratory infection; upper respiratory tract infection; viral respiratory disease; infection; viral pneumonia | A fair general answer for clear discharge in a young horse.
m | Lungworm | dictyocaulus arnfieldi; dictyocaulus; lungworms; donkey lungworm; verminous bronchitis; lung worm; verminous pneumonia; lungworm infection | Donkeys often carry it quietly and horses do the coughing.
m | Nosebleed | epistaxis; bleeding; hemorrhage; bloody nose; nose bleed; nasal bleeding | Blood at the nostril counts, whatever part of the airway it came from.
m | Ethmoid hematoma | progressive ethmoid hematoma; PEH; ethmoidal hematoma; ethmoid haematoma | A slow bleeding mass deep in the nose drips from one nostril.
m | Bacterial infection | bacterial respiratory infection; bacteria; streptococcus; streptococcal infection; strep; secondary bacterial infection | Germs that live quietly in the throat move in after a virus.
z | Equine viral arteritis | EVA; equine arteritis virus; EAV; viral arteritis; arteritis virus; equine arteritis | Stallions may carry this virus long after the runny nose is gone.
o | Parainfluenza virus | parainfluenza; equine parainfluenza virus; parainfluenza 3; equine parainfluenza | It is a rarely reported virus of the horse airway.
z | Equine rhinitis virus | equine rhinitis A virus; ERAV; ERBV; rhinitis virus; ERVA; equine rhinitis B virus; equine rhinovirus; rhinovirus | It is common on blood tests but seldom gets the blame.
z | Equine adenovirus | adenovirus; equine adenovirus 1; adenoviral pneumonia | Arabian foals with severe immune failure are its famous victims.
z | Ascarid migration | parascaris; roundworms; parascaris equorum; ascarids; roundworm migration; ascarid; parascaris univalens; summer cold; parasites; roundworm larvae; worms; large roundworm | Larvae pass through a foal's lungs on their way to the gut.
z | Pharyngitis or laryngitis | lymphoid hyperplasia; pharyngeal lymphoid hyperplasia; sore throat; follicular pharyngitis; PLH; throat infection; laryngopharyngitis; pharyngeal inflammation; pharyngitis; laryngitis; lymphoid follicular hyperplasia; pharyngeal lymphoid follicular hyperplasia | Young racehorses often have a bumpy, irritated throat.
z | Tracheitis or bronchitis | tracheobronchitis; tracheal inflammation; bronchiolitis; airway inflammation; chronic bronchitis; bronchial inflammation; tracheitis; bronchitis | A raw windpipe makes a horse cough when its throat is squeezed.
z | Rhinitis | nasal inflammation; nose infection; nasal infection; bacterial rhinitis | A plain name for an inflamed nasal lining.
z | Fungal pneumonia | mycotic pneumonia; aspergillus; aspergillosis; coccidioidomycosis; pneumocystis; valley fever; blastomycosis; fungal lung infection; pulmonary aspergillosis; histoplasmosis; aspergillus pneumonia; pneumocystis carinii | Severe gut disease can open the way for mold in the lungs.
z | Fungal rhinitis or sinusitis | fungal sinusitis; fungal rhinitis; cryptococcosis; mycotic rhinitis; nasal aspergillosis; conidiobolomycosis; cryptococcus; conidiobolus; mycotic sinusitis; conidiobolus coronatus; rhinosporidiosis; sinus fungal infection; nasal mycosis | Plaques or lumps in the nose bring smelly one-sided discharge.
z | Fungal infection | fungus; mold; mycosis; mold spores; fungal | A general answer that covers pouch, sinus and lung disease.
z | Pulmonary abscess | lung abscess; lung abscesses; pulmonary abscessation; abscess; internal abscess | A walled-off pocket of pus can flare months after a pneumonia.
z | Aspiration pneumonia | aspiration; inhaled food; inhalation pneumonia; aspiration of feed; food in the trachea; milk aspiration; misplaced stomach tube | It can follow a choke or a stomach tube in the wrong pipe.
z | Dysphagia | difficulty swallowing; swallowing disorder; pharyngeal paralysis; trouble swallowing; inability to swallow; pharyngeal dysfunction; laryngeal or pharyngeal paralysis | Food and water come back out through the nose.
z | Cleft palate | palatoschisis; soft palate defect; cleft soft palate; palate defect | Milk dribbles from a newborn foal's nostrils after nursing.
z | Dorsal displacement of the soft palate | DDSP; soft palate displacement; displaced soft palate; displaced palate; choking down; palate displacement; palatal instability; flipped palate; soft palate; tongue swallowing | A racehorse gurgles suddenly near the finish.
z | Epiglottic entrapment | entrapped epiglottis; aryepiglottic fold entrapment; epiglottis entrapment | A loose fold wraps the epiglottis like a glove.
z | Epiglottitis | inflamed epiglottis; epiglottic disease; swollen epiglottis; epiglottic abscess; subepiglottic abscess | Swelling below the epiglottis lets feed slip toward the airway.
z | Subepiglottic cyst | epiglottic cyst; pharyngeal cyst; throat cyst; subepiglottic granuloma | A foal with milk at its nose may have been born with this lump.
z | Arytenoid chondritis | chondritis; arytenoid chondropathy; laryngeal chondritis; arytenoid granuloma; laryngeal chondropathy | An infected cartilage narrows the throat and may leak feed.
z | Laryngeal hemiplegia | roaring; roarer; recurrent laryngeal neuropathy; laryngeal paralysis; left laryngeal hemiplegia; RLN; laryngeal disease; left recurrent laryngeal neuropathy | Known for noise, though a poorly closing larynx can cause coughing too.
z | Tie-back surgery complication | tie-back surgery; tieback; prosthetic laryngoplasty; laryngoplasty; throat surgery; laryngeal surgery; tie back; tie-back; airway surgery | A larynx fixed open cannot fully block feed, so coughing is common after it.
z | Paranasal sinus cyst | sinus cyst; maxillary cyst; paranasal cyst; sinonasal cyst; nasal cyst; maxillary sinus cyst; sinus mucocele; mucocele | It swells slowly and may bulge a young horse's face.
z | Nasal tumor | sinus tumor; squamous cell carcinoma; nasal cancer; sinonasal neoplasia; neoplasia; tumor; cancer; sinus cancer; nasal neoplasia; adenocarcinoma; sinonasal tumor; paranasal sinus neoplasia; nasal mass; nasal squamous cell carcinoma; sinonasal carcinoma; nasopharyngeal carcinoma | Smelly, bloody discharge with less air from one side is a bad sign.
z | Nasal polyp | polyps; nasal polyps; polyp; inflammatory polyp; nasal granuloma; nasal obstruction | A growth on a stalk can hang down far enough to see.
z | Nasal foreign body | foreign body; stick in the nose; foreign object; tracheal foreign body; twig in the trachea; bramble; inhaled foreign body; stick; airway foreign body; thorn; bronchial foreign body; twig; inhaled twig | A thorny twig can set off weeks of coughing and bad breath.
z | Head trauma | trauma; skull fracture; facial fracture; nasal trauma; kick to the head; basilar skull fracture; sinus fracture; rectus capitis rupture; nasal bone fracture; injury; depressed skull fracture; longus capitis rupture; sinus trauma; facial trauma | Bleeding follows when a horse flips over or runs into a post.
z | Stomach tube injury | nasogastric tube trauma; nasogastric intubation; stomach tubing; nasogastric tube; stomach tube; tubing; nasal tube; NG tube | A tube that scrapes the ethmoids can cause an alarming nosebleed.
z | Smoke inhalation | smoke; barn fire; wildfire smoke; fire smoke; air pollution; ammonia fumes; ammonia; irritant gas; toxic gas; inhaled irritants; chemical irritants; urine ammonia; irritants; pollution | Lung damage after a barn fire can get worse for days.
z | Heart failure | congestive heart failure; heart disease; left-sided heart failure; CHF; mitral regurgitation; cardiac disease; ruptured chordae tendineae | A failing left heart backs fluid up into the lungs, and froth is a late sign.
z | Equine multinodular pulmonary fibrosis | EMPF; pulmonary fibrosis; EHV-5; interstitial pneumonia; equine herpesvirus 5; interstitial lung disease; lung fibrosis; lung scarring; equine herpesvirus-5; fibrosing lung disease; multinodular pulmonary fibrosis | Nodules of scar fill the lungs in a disease tied to a herpesvirus.
z | Oroantral fistula | oronasal fistula; oromaxillary fistula; oroantral communication; oro-nasal fistula; oral-sinus fistula; oroantral fistulas; orosinus fistula; tooth extraction complication; tooth extraction; tooth removal; sinonasal fistula; oral fistula | After a tooth is lost, feed can pack from the mouth into the sinus.
z | Guttural pouch tympany | tympany; air in the guttural pouch; tympanites of the guttural pouch | A foal's throat balloons with trapped air.
z | Retropharyngeal abscess | retropharyngeal lymph node abscess; swollen lymph nodes; swollen glands; lymph node abscess; lymphadenopathy; retropharyngeal lymphadenopathy; throat latch abscess; retropharyngeal lymph node enlargement | A swollen node behind the throat can burst into the guttural pouch.
o | Esophageal disorder | megaesophagus; esophageal stricture; esophageal diverticulum; esophagitis; esophageal perforation; esophageal rupture; esophageal ulcer | Friesians are a breed to think of when choke keeps coming back.
o | Grass sickness | equine grass sickness; equine dysautonomia; EGS; dysautonomia | A paralyzed gut backs up until fluid runs from the nose.
o | Gastric reflux | reflux; stomach reflux; spontaneous reflux; proximal enteritis; anterior enteritis; small intestinal obstruction; duodenitis-proximal jejunitis | An overfull stomach spilling through the nose is an emergency.
o | African horse sickness | AHS; african horse sickness virus; AHSV; dunkop | Froth pours from the nostrils as the lungs flood.
o | Glanders | burkholderia mallei; farcy; burkholderia | An ancient, contagious disease with nasal ulcers and sticky discharge.
o | Hendra virus | hendra; equine morbillivirus; henipavirus; HeV | Australian fruit bats carry it, and people have died after treating horses.
o | Tuberculosis | mycobacterium; mycobacterium avium; TB; mycobacterium bovis; mycobacteriosis | Horses resist it well, so cases are few.
o | Hydatid cyst | echinococcus equinus; echinococcosis; echinococcus; echinococcus granulosus; hydatid disease; hydatidosis | A tapeworm cyst in the lung is generally a surprise finding.
o | Thoracic tumor | lung cancer; lung tumor; lymphoma; granular cell tumor; pulmonary neoplasia; mediastinal lymphoma; pulmonary granular cell tumor; pulmonary tumor; metastatic cancer; mediastinal mass; hemangiosarcoma; lymphosarcoma; mediastinal tumor; thoracic neoplasia; metastatic lung tumor; bronchial tumor; pulmonary carcinoma | Granular cell tumor is the best-known primary lung tumor of horses.
o | Guttural pouch tumor | melanoma; guttural pouch melanoma; guttural pouch neoplasia; parotid melanoma | Gray horses may grow dark lumps in this air pouch.
o | Tracheal disease | tracheal stenosis; tracheal collapse; collapsed trachea; tracheal obstruction; tracheal rupture; tracheal trauma; tracheal narrowing; tracheal stricture; tracheal perforation; tracheal compression; tracheomalacia; tracheal injury; collapsing trachea | Miniature horses are the ones best known for a flattened windpipe.
o | Temporohyoid osteoarthropathy | THO; temporohyoid joint disease; temporohyoid osteopathy | It fuses a throat joint and may leave the horse struggling to swallow.
o | Nerve damage to the throat | cranial nerve damage; glossopharyngeal nerve damage; vagus nerve damage; cranial nerve injury; cranial nerve paralysis; bulbar paralysis; cranial neuropathy; pharyngeal nerve damage; cranial nerve dysfunction; neurologic disease; neuropathy | Nerves that run through the guttural pouch control the swallow.
o | Botulism | clostridium botulinum; shaker foal; shaker foal syndrome; toxicoinfectious botulism; forage poisoning | Slack throat muscles let milk or feed return through the nose.
o | Equine protozoal myeloencephalitis | EPM; sarcocystis neurona | When it hits the swallowing nerves, feed shows up at the nostrils.
o | Rabies | rabies virus | A horse that seems to choke may have rabies, so gloves are wise.
o | Lead toxicosis | lead; plumbism | Damaged nerves to the throat can cause roaring and inhaled feed.
o | Yellow star thistle poisoning | yellow star thistle; russian knapweed; nigropallidal encephalomalacia; centaurea | The plant ruins brain centers for chewing, so feed and water dribble back.
o | Toxic plant lung damage | pyrrolizidine alkaloids; crotalaria; crofton weed; perilla mint; toxic plant; toxic plants; plant poisoning; ageratina adenophora; crotalariosis; numinbah horse sickness; perilla ketone | A few weeds scar the lungs, such as Crofton weed in Australia.
o | Toxins | poison; pesticides; organophosphates; toxin; paraquat; toxic pneumonia | Some poisons irritate the airway and others flood it with fluid.
o | Silicosis | silicate pneumoconiosis; pneumoconiosis; silicate pneumonitis; cristobalite; silicosis-associated osteoporosis; silica dust; silica; bone fragility syndrome; silicate-associated osteoporosis | Horses on some California soils breathe in harmful crystals.
o | Chest injury or collapsed lung | chest trauma; rib fracture; thoracic trauma; chest wound; penetrating chest wound; hemothorax; pulmonary contusion; punctured lung; thoracic injury; broken rib; thoracic wound; lung contusion; pneumothorax; collapsed lung; chest injury | Broken ribs or a chest wound can injure the lung.
o | Diaphragmatic hernia | diaphragm hernia; diaphragmatic rupture | Bowel in the chest crowds the lungs, though colic is more typical.
o | Pulmonary thromboembolism | septic jugular thrombophlebitis; thromboembolism; vena cava thrombosis; pulmonary embolism; lung clot; blood clot in the lung; lung infarct; septic emboli; pulmonary infarction; blood clot | Clots or infected plugs shower into the lungs from a vein.
o | Bleeding disorder | thrombocytopenia; coagulopathy; clotting disorder; low platelets; hemophilia; warfarin; DIC; anticoagulant rodenticide; immune-mediated thrombocytopenia; warfarin toxicosis; anticoagulant poisoning; rat poison; rodenticide | Tiny leaks from the nose lining are an early clue.
o | Purpura hemorrhagica | purpura; vasculitis; petechial fever | It can follow strangles, with swollen legs and leaky vessels.
o | Mycoplasma | mycoplasma felis; mycoplasma equirhinis; mycoplasma infection | It has been found in a few outbreaks of coughing and chest fluid.
o | Chlamydia | chlamydia psittaci; psittacosis; chlamydia abortus | A bird germ that Australian vets now link to sick foals and mares.
o | Gram-negative bacterial infection | klebsiella; actinobacillus equuli; bordetella bronchiseptica; bordetella; pasteurella; escherichia coli; pseudomonas; klebsiella pneumoniae; actinobacillus; e coli; salmonella; actinobacillus lignieresii | Hospital and travel pneumonias often involve germs beyond strep.
o | Nasal amyloidosis | amyloidosis; nasal amyloid; amyloid | Waxy protein lumps in the nose bleed when touched.
o | Nasal septum disease | nasal septal disease; nasal septum deformity; nasal septum deviation; nasal septum thickening; deviated septum | A thick or bent wall narrows both sides at once.
o | Wry nose | campylorrhinus lateralis; campylorrhinus; congenital nasal deformity | A foal born with a twisted muzzle struggles to nurse and breathe.
o | Nasal conchal disease | conchal necrosis; nasal conchal necrosis; conchal bulla empyema; conchal bulla disease; ventral conchal sinusitis; conchal infection; ventral conchal bulla empyema; conchal bulla infection | Pus in these scroll-like bones is a reason sinus treatment may fail.
o | Nasal bots | rhinoestrus; rhinoestrus purpureus; nasal bot fly; nose bots | Russian gadfly maggots grow in the nose and throat.
o | Leeches | leech; limnatis nilotica; nasal leech | A drink from a stream can bring one into the nose.
o | Summer sores | habronemiasis; habronema; cutaneous habronemiasis | Fly-borne larvae can cause raw lumps near the nostrils or eyes.
o | Blocked tear duct | tear duct blockage; nasolacrimal duct obstruction; dacryocystitis; nasolacrimal duct infection; nasolacrimal duct atresia | Pus from an infected duct can drain at the nostril.
o | Bone or tooth tumor of the face | bone tumor; osteoma; ossifying fibroma; odontogenic tumor; dental tumor; ameloblastoma; osteosarcoma; odontoma; sinus osteoma; fibrous dysplasia | A hard mass can fill a sinus before anyone sees a bump.
o | Immune deficiency | severe combined immunodeficiency; SCID; immunodeficiency; foal immunodeficiency syndrome; common variable immunodeficiency; fell pony syndrome; CVID; combined immunodeficiency; weak immune system | Weak defenses let ordinary germs become dangerous pneumonia.
o | Failure of passive transfer | FPT; lack of colostrum; low IgG | A foal that misses good colostrum starts life open to infection.
o | Sepsis | neonatal sepsis; septicemia; blood infection | Germs in a foal's blood often settle in its lungs.
o | Meconium aspiration | meconium aspiration syndrome; meconium | Brown staining at the nostrils of a newborn foal gives a clue.
o | PPID | cushing disease; cushings; pituitary pars intermedia dysfunction; pituitary disease | Older horses with it have more trouble clearing sinus infections.
o | Acute respiratory distress syndrome | ARDS; acute lung injury; acute interstitial pneumonia; acute bronchointerstitial pneumonia | Leaking lungs turn a sick foal critical within hours.
o | Exercise | hard work; galloping; intense exercise; heavy exercise; warm-up | A few clear drops after a brisk ride are usually harmless.
o | Cold air | cold weather; dry air; exercise in cold weather; winter air | Frosty breaths can start a runny nose or a few coughs.
o | Intubation | anesthesia; endotracheal intubation; recent anesthesia; nasotracheal intubation | The tube or a swollen nose after surgery can leave blood or froth.
o | Intranasal vaccine | vaccination; intranasal vaccination; vaccine reaction; nasal vaccine | The strangles vaccine squirted up the nose can bring mild discharge.
o | Near drowning | drowning; water inhalation; water aspiration; swimming | Pond water in the lungs can lead to pneumonia days later.
z | Streptococcus zooepidemicus | strep zooepidemicus; strep zoo; S zooepidemicus; streptococcus equi zooepidemicus; streptococcus equi subsp zooepidemicus | The normal throat strep is the germ most often grown from horse pneumonia.
z | Pulmonary edema | lung edema; fluid on the lungs; fluid in the lungs; negative pressure pulmonary edema | Pink or white froth at both nostrils is an emergency.
o | Anaerobic infection | anaerobes; anaerobic bacteria; bacteroides; fusobacterium; anaerobic pneumonia | Foul breath or discharge hints at germs that grow without oxygen.
o | Melioidosis | burkholderia pseudomallei | A tropical soil germ that can cause lung abscesses in horses.
o | Nipah virus | nipah; henipavirus infection | This close relative of Hendra virus was linked to sick horses in the Philippines.
o | Pythiosis | pythium; pythium insidiosum; oomycosis | A water mold that can grow raw masses in the nose in warm wetlands.
o | Choanal atresia | blocked nasal passage; choanal stenosis | A foal born with the back of its nose closed struggles from the first breath.
o | Nasopharyngeal cicatrix | nasopharyngeal cicatrix syndrome; nasopharyngeal scarring; pharyngeal scarring; cicatrix | Pastured horses in Texas are known for this web of scar in the throat.
o | Fourth branchial arch defect | 4-BAD; 4th branchial arch defect; rostral displacement of the palatopharyngeal arch; RDPA; laryngeal dysplasia; branchial arch defect | Missing throat cartilage and muscle from birth can let feed or saliva slip through.
o | Atrial fibrillation | afib; arrhythmia; irregular heartbeat | Racehorses in this rhythm may bleed from the lungs during hard work.
o | Bronchiectasis | dilated airways; damaged airways | Years of airway disease can leave stretched tubes that hold mucus.
q | Chondroids | guttural pouch chondroids; chondroid; guttural pouch stones; inspissated pus; guttural pouch concretions; pus stones | Pus trapped in the guttural pouch can dry into stone-like lumps. A horse may have no sign other than a snotty nose.
x | Kennel cough | canine distemper; canine parainfluenza; heartworm; feline calicivirus | That is a problem of dogs or cats, not a standard cause in horses.
x | Laminitis | navicular disease; founder; tying up; thrush; ringworm; white line disease | That problem does not affect the airways.
x | Bovine respiratory disease complex | BRD; infectious bovine rhinotracheitis; IBR; bovine respiratory syncytial virus; BRSV | That is a disease or germ of cattle, not a standard cause in horses.
x | Fever | flared nostrils; lethargy; head shaking | That is another sign and not a cause of the cough or discharge.
`),
  prompt("antifungal-antiviral-drug", "An antifungal or antiviral drug used in animals", "Pills, injections, eye drops, creams, shampoos, dips and sprays all count, including human drugs that vets use or have studied in animals.", `
h | Ketoconazole | nizoral; ketochlor; keto; ketohex; ketoconazole shampoo | The azole that turns up in countless medicated shampoos.
h | Fluconazole | diflucan | A water-soluble azole that reaches the brain, eye and urine.
h | Itraconazole | sporanox; itrafungol; itra; onmel | The one with a licensed liquid for ringworm in cats.
h | Acyclovir | aciclovir; zovirax; acyclovir ointment | The first antiviral most people learn, though it suits cats poorly.
h | Miconazole | monistat; malaseb; miconazole nitrate; conofite; miconahex; easotic; micaved; conzol; surolan; micatin | Vets reach for it in ear drops, creams and shampoos.
p | GS-441524 | GS441524; GS; GS-441; bova GS; FIP drug; FIP treatment; GS 441524 | It turned a nearly always fatal cat disease into a treatable one.
m | Terbinafine | lamisil; terbinafine hydrochloride; claro; osurnia; neptra; duotic; simplera | An athlete's foot remedy that also goes into ears and onto ringworm.
m | Clotrimazole | lotrimin; otomax; mometamax; canesten; clotrimazole cream; tri-otic; malotic; aurizon; gentizol | It is poured into the nose for fungal rhinitis in dogs.
m | Amphotericin B | fungizone; abelcet; ambisome; ampho B; amphotericin; amphoterrible; liposomal amphotericin B; ampho; amphotericin b lipid complex | Powerful, hard on kidneys, and nicknamed amphoterrible.
m | Griseofulvin | fulvicin; gris-peg; grisovin; grifulvin | The old ringworm pill that can harm unborn kittens.
m | Nystatin | panolog; animax; mycostatin; derma-vet; panalog; nystatin ointment; quadritop | Parrot chicks with crop yeast are its classic patients.
m | Lime sulfur | lime sulphur dip; lime sulfur dip; lymdyp; calcium polysulfide; sulfur; sulfurated lime; sulfur dip; limeplus dip; sulfur shampoo | The rotten egg dip that every ringworm ward smells of.
m | Famciclovir | famvir | The pill of choice for cats with herpes flare-ups.
m | Voriconazole | vfend; vori | A favorite for fungal corneas in horses, but cats react badly to it.
m | Enilconazole | imaverol; imazalil; clinafarm | A rinse for horses, cattle and dogs that also disinfects chicken houses.
m | Remdesivir | veklury; GS-5734 | An injectable relative of the main FIP drug.
m | Posaconazole | noxafil; mometamax ultra; posatex | It works against molds that shrug off older azoles.
m | Interferon | interferon omega; virbagen omega; feline interferon; interferon alpha; feline interferon omega; recombinant feline interferon omega; interferon alfa-2; roferon; interferon alfa; IFN; interferon alfa-2b; human interferon; virbagen | A body signal protein sold as a drug for cats and dogs.
m | Oseltamivir | tamiflu | It was tried for parvo pups, though proof is thin.
m | Azole antifungal | azole; azoles; imidazole; triazole; antifungal azole; imidazoles; triazoles; conazole | The class name is a fair answer that covers many of these drugs.
z | Idoxuridine | IDU; stoxil; herplex; idoxuridine eye drops | Old eye drops for cat herpes that now come from compounders.
z | Trifluridine | viroptic; trifluorothymidine; TFT | Potent herpes drops that sting many cats' eyes.
z | Cidofovir | vistide; cidofovir eye drops | Twice-a-day eye drops spare owners from hourly dosing.
z | Ganciclovir | zirgan; cytovene; ganciclovir gel | An eye gel for herpes that is also used for horses with neurologic herpes.
z | Valacyclovir | valtrex; valaciclovir | Useful in horses, but it can kill cats.
z | Penciclovir | denavir | The active form that famciclovir becomes in the body.
z | Vidarabine | vira-A; ara-A; adenine arabinoside | An older herpes eye ointment that is gentle but hard to find.
z | Zidovudine | AZT; retrovir; azidothymidine | A human HIV drug tried in cats with FIV or leukemia virus.
z | Molnupiravir | lagevrio; EIDD-2801; EIDD-1931 | It has been used when cats with FIP relapse on other drugs.
z | Amantadine | symmetrel | Born as a flu drug, it now mostly helps with chronic pain in dogs.
z | Potassium or sodium iodide | sodium iodide; iodides; SSKI; iodide; KI; ethylenediamine dihydroiodide; EDDI; organic iodide; potassium iodide | An old remedy for sporotrichosis that is still in use.
z | Chlorhexidine | chlorhexidine shampoo; chlorhex; hibiclens; nolvasan; chlorhexidine gluconate | An antiseptic that slows yeast on skin, often paired with an azole.
z | Flucytosine | 5-FC; ancobon; 5-fluorocytosine; 5 flucytosine | A partner drug for cryptococcal infection that often gives dogs a rash.
z | Silver sulfadiazine | silvadene; SSD; flamazine; SSD cream; silver sulfadiazine cream; baytril otic | A burn cream with activity against fungi in horse eyes.
z | Iodine | povidone-iodine; betadine; povidone iodine; tincture of iodine; iodophor; dilute betadine; iodophors | Farmers have painted it on ringworm for generations.
z | Selenium sulfide | selsun blue; selsun; seleen | A dandruff shampoo that knocks down skin yeast.
z | Econazole | econazole nitrate; spectazole | A topical azole for ringworm and yeast.
z | Caspofungin | cancidas | It blocks the fungal cell wall and is kept for hard cases.
z | Echinocandin | echinocandins | This newer class must go into a vein, so pets seldom receive it.
z | Copper sulfate or other copper product | copper sulfate; copper sulphate; bluestone; copper; copper naphthenate; coppertox; kopertox; copper-tox; cuprimyxin | Blue crystals serve against thrush in hooves and fungus in ponds.
z | Accelerated hydrogen peroxide | hydrogen peroxide; accel; pure oxygen shampoo; rescue; peroxide | A topical and cleaning product used around ringworm.
o | Isavuconazole | cresemba; isavuconazonium | A newer azole with little animal data so far.
o | Ravuconazole | fosravuconazole | An azole with a very long stay in the body, studied in dogs.
o | Olorofim | F901318 | A new kind of mold drug, tested in mice with lung aspergillosis.
o | Thiabendazole | tresaderm; tiabendazole; TBZ; thiabendazole ear drops | A dewormer that doubles as a fungus fighter in ear drops.
o | Clioquinol | iodochlorhydroxyquin; rheaform; vioform; hydroxyquinoline; oxyquinoline | An old iodine-based drug for skin and hoof trouble.
o | Gentian violet | crystal violet; methyl violet; methylrosaniline | A purple dye that stains wounds, hands and everything nearby.
o | Tolnaftate | tinactin; tolnaftate cream | A drugstore cream for athlete's foot that also treats ringworm spots.
o | Butenafine | lotrimin ultra; mentax | A close cousin of terbinafine in cream form.
o | Naftifine | naftin | The first allylamine, still named in veterinary references.
o | Ciclopirox | ciclopirox olamine; loprox; penlac; piroctone olamine; piroctone | It starves fungi of the metals they need.
o | Undecylenic acid | undecylenate; zinc undecylenate; desenex; calcium undecylenate | A castor oil product found in some ringworm sprays.
o | Climbazole | climbazole shampoo | An azole found in medicated wipes and shampoos for itchy dogs.
o | Tioconazole |  | The Merck manual lists this minor azole among topical ringworm drugs.
o | Acetic acid | vinegar; malacetic; acetic and boric acid; malacetic wipes | Acidic wipes make skin and ears less friendly to yeast.
o | Boric acid | borax; boric acid powder | A mild powder or flush long used for yeasty ears.
o | Salicylic or benzoic acid | salicylic acid; benzoic acid; whitfields ointment | Together they peel off the dead skin that ringworm feeds on.
o | Propionic acid | propionate; sodium propionate; calcium propionate; propionates | Better known for keeping mold out of hay and bread.
o | Lufenuron | program | A flea pill once hailed for ringworm, before careful studies let it down.
o | Zinc pyrithione | pyrithione zinc; head and shoulders | An old anti-dandruff ingredient with some power over yeast.
o | Formalin | formaldehyde; formalin bath; paracide-F | Fish farms use it on eggs coated with water mold.
o | Bronopol | pyceze | It replaced harsher dyes for fungus on fish eggs in Europe.
o | Malachite green | malachite | A strong fish fungus dye that is banned in food fish.
o | Methylene blue | methylene blue bath | Aquarium keepers use this dye to protect fish eggs.
o | Salt | sodium chloride; aquarium salt; salt bath | A plain salt bath can slow water mold on pond fish.
o | Mefenoxam | metalaxyl | A garden fungicide tried in dogs with pythiosis.
o | Nikkomycin Z | nikkomycin | An experimental blocker of fungal cell walls studied in dogs with valley fever.
o | GC376 | GC-376; protease inhibitor; 3CL protease inhibitor | One of the first drugs shown to push back FIP.
o | Nirmatrelvir | paxlovid; ritonavir; nirmatrelvir-ritonavir | A COVID pill that also blocks the cat coronavirus in lab dishes.
o | Mefloquine | lariam | A malaria drug studied for calicivirus and FIP in cats.
o | Hydroxychloroquine | chloroquine | Another malaria drug that slowed cat viruses in the lab.
o | Nitazoxanide | alinia; navigator | A parasite drug that eased calicivirus illness in an experiment with cats.
o | Favipiravir | avigan; T-705 | A flu drug from Japan that slowed canine distemper virus in cell cultures.
o | Plerixafor | AMD3100; mozobil | It blocks a door that the feline AIDS virus uses, and cats have been in trials.
o | Raltegravir | isentress; integrase inhibitor | An HIV drug that lowered leukemia virus levels in cats while they took it.
o | Adefovir | PMEA | It was tested in cats with FIV but caused anemia.
o | Fozivudine | fozivudine tidoxil | One of the AZT relatives studied in cats with FIV.
o | Antiretroviral | antiretrovirals; reverse transcriptase inhibitor; HIV drug; antiretroviral drug; tenofovir; stavudine; lamivudine; emtricitabine; didanosine; abacavir; zalcitabine; dolutegravir; bictegravir | The family of HIV drugs overlaps with research on feline AIDS.
o | Ribavirin | virazole; copegus | It hits many viruses in a dish but is hard on cats.
o | Rimantadine | flumadine | It was tested in horses against influenza.
o | Zanamivir | relenza | It blocks the same flu enzyme as Tamiflu and has been studied in animals.
o | Imiquimod | aldara; imiquimod cream | A cream that rouses the immune system against sarcoids and ear plaques.
o | Brivudine | BVDU | Dog and cat herpesviruses can switch it on, yet it barely slows them in the lab.
o | Foscarnet | phosphonoformate | It stops herpesviruses in a dish but is hard to use in cats.
o | Docosanol | abreva | This cold sore cream ingredient has been tested in chickens with Newcastle disease.
o | Tecovirimat | tpoxx | Animal studies supported this smallpox drug, since human trials were not possible.
o | Parvovirus monoclonal antibody | parvo antibody; monoclonal antibody; elanco parvo antibody; CPMA; parvo monoclonal antibody; canine parvovirus antibody; canine parvovirus monoclonal antibody | A ready-made antibody given to pups sick with parvo.
o | Lymphocyte T-cell immunomodulator | LTCI | Sold for cats with FIV or leukemia virus, with limited proof.
o | Polyprenyl immunostimulant | vetimmune PI; immunostimulant | A US product meant to ease signs of cat herpes.
o | Inactivated parapoxvirus ovis | zylexis; parapoxvirus ovis; PIND-ORF; baypamun | It wakes up early defenses in horses exposed to herpesviruses.
o | Dichlorophen | dichlorophene | It is among the older topical products still named in references.
o | Captan | orthocide; captan powder | A plant fungicide once used as a rinse for ringworm in horses and cattle.
o | Bleach | sodium hypochlorite; dilute bleach; household bleach; dakin solution | It is far better on floors than on a cat with ringworm.
o | Hypochlorous acid | vetericyn; hypochlorous | A gentle skin spray that can slow bacteria and yeast.
o | Thymol | thyme extract | A thyme-derived ingredient that still appears in ear cleaners.
o | Carbolfuchsin | castellani paint; phenol; carbol fuchsin | A red, phenol-based skin paint from the older ringworm days.
o | Tea tree or other plant oil | melaleuca oil; essential oil; oregano oil; thyme oil; neem oil; tea tree oil; tea tree; coconut oil | It has lab activity against yeast but can poison cats and small dogs.
o | Allylamine | allylamines | The class name for terbinafine and its relatives.
o | Polyene | polyenes; polyene antifungal | These drugs punch holes in the fungal cell membrane.
o | Nucleoside analog | nucleoside analogue; nucleoside analogs | Fake building blocks jam the copying of viral genes.
o | Neuraminidase inhibitor | neuraminidase inhibitors | This flu drug class is off limits for extra-label use in US poultry.
o | Micafungin | mycamine | An echinocandin that must go into a vein, so few animals ever get it.
o | Anidulafungin | eraxis | The least familiar of the echinocandin drugs to most vets.
o | Peramivir | rapivab | One dose into a vein has been tested in horses with influenza.
o | Baloxavir | xofluza; baloxavir marboxil | A newer flu drug that was tried in chickens with bird flu.
o | Valganciclovir | valcyte | An oral form of ganciclovir that has been tested in ponies with herpesvirus.
o | Brincidofovir | tembexa | A lipid form of cidofovir that was tested against pox viruses in rabbits.
o | Another topical azole | bifonazole; sertaconazole; sulconazole; isoconazole; oxiconazole; butoconazole; terconazole; luliconazole; parconazole; efinaconazole; fenticonazole | These lesser azoles are mainly human creams, with some animal research.
o | Hyperimmune serum or plasma | hyperimmune plasma; hyperimmune serum; antiserum; convalescent plasma | Ready-made antibodies from immune donors are given for some viral infections.
o | Acemannan | carrisyn | An aloe extract sold to stimulate immunity in cats with leukemia virus.
o | Immune stimulant | immunomodulator; immunoregulin; immune modulator; staphylococcal protein A | Several products try to rouse the body instead of hitting the virus.
o | Haloprogin | halotex | An old skin antifungal that references still list.
o | Hexetidine | hexoral | An antiseptic listed among miscellaneous topical antifungals.
o | Chlorphenesin | mycil | A little-known skin antifungal from older drug tables.
o | Candicidin | candeptin | An obscure relative of nystatin that the Merck manual still names.
o | Hachimycin | trichomycin | Another old polyene that survives mainly in reference lists.
o | Suramin | germanin | A sleeping sickness drug once tried in pet cats with leukemia virus.
o | Potassium permanganate | condys crystals | Purple crystals used in ponds against water mold and other fish problems.
q | Natamycin | pimaricin; natacyn; mycophyt; delvocid | It treats fungal infections of the eye, including in horses. The same compound keeps mold off the rind of some cheeses.
x | Amoxicillin | doxycycline; cephalexin; enrofloxacin; penicillin; clavamox; metronidazole; antibiotic; antibiotics; baytril; azithromycin; gentamicin; clindamycin; erythromycin; tetracycline; neomycin | It is an antibiotic, used against bacteria and not against viruses or fungi.
x | Ivermectin | praziquantel; pyrantel; selamectin; panacur; dewormer; moxidectin | It is an antiparasitic drug, not a recognized antifungal or antiviral.
x | Vaccine | rabies vaccine; parvo vaccine; ringworm vaccine; distemper vaccine; FVRCP | A vaccine trains the immune system and is not an antifungal or antiviral drug.
x | Prednisone | prednisolone; dexamethasone; steroids; meloxicam; cerenia; maropitant; apoquel | It eases inflammation or symptoms but does not act against the germ.
x | Vitamin C | probiotics; zinc supplement; vitamins | It is a supplement and not an antifungal or antiviral drug.
`),
  prompt("heart-rhythm-ecg-finding", "A heart rhythm, arrhythmia or named ECG finding", "Normal and abnormal rhythms, waves, intervals, conduction problems and named ECG patterns all count, in any animal.", `
h | Atrial fibrillation | afib; AF; a-fib; atrial fib; lone atrial fibrillation; lone afib; fib waves; f waves; a fib | An irregular thumping rhythm that horses and giant dogs are known for.
h | Ventricular premature complex | VPC; PVC; premature ventricular contraction; ventricular ectopy; premature beat; ventricular premature contraction; ventricular extrasystole; VPCs; ectopic beat; extra beat; ventricular premature beat; premature ventricular complex; premature ventricular beat; ventricular premature depolarization; PVCs; extrasystole; ventricular ectopic beat; VPD; premature complex | Every tech who watches monitors learns to spot this wide, odd beat.
h | Ventricular tachycardia | v-tach; vtach; VT; ventricular tach; v tach; sustained ventricular tachycardia; nonsustained ventricular tachycardia; paroxysmal ventricular tachycardia; monomorphic ventricular tachycardia; monomorphic VT; sustained VT; nonsustained VT; NSVT | A run of wide, fast beats that gets everybody moving.
h | Bradycardia | slow heart rate; brady; slow heartbeat; bradyarrhythmia; low heart rate | The simple word for a heart that beats too slowly.
h | Tachycardia | fast heart rate; tachy; rapid heart rate; tachyarrhythmia; high heart rate; fast heartbeat | The simple word for a heart that beats too fast.
p | Respiratory sinus arrhythmia | sinus arrhythmia; RSA; respiratory arrhythmia | Healthy dogs speed up as they breathe in, so the irregular answer is a normal one.
m | Normal sinus rhythm | sinus rhythm; NSR; normal rhythm; regular sinus rhythm; regular rhythm | The best thing to see, and simple to overlook as an answer.
m | Sinus bradycardia | slow sinus rhythm; sinus brady | It can be natural in a fit or sleeping animal.
m | Sinus tachycardia | fast sinus rhythm; sinus tach | Pain, fear, fever or low blood volume drives this fast normal rhythm.
m | Ventricular fibrillation | v-fib; vfib; VF; v fib; ventricular fib | The chaotic squiggle that needs a shock.
m | Asystole | flatline; flat line; cardiac standstill; ventricular standstill; no rhythm; ventricular asystole; ventricular arrest | The flat line of film drama does not respond to a shock.
m | Atrioventricular block | heart block; AV block; atrioventricular blocks; conduction block; AV nodal block; atrioventricular nodal block | The signal from the top chambers is delayed or never gets through.
m | Third-degree AV block | complete heart block; complete AV block; 3rd degree AV block; third degree heart block; third-degree atrioventricular block; 3rd degree heart block; third degree block; 3rd degree block; 3rd degree; third degree | P waves and QRS complexes march along with no link.
m | Second-degree AV block | 2nd degree AV block; second degree heart block; second-degree atrioventricular block; 2nd degree heart block; second degree block; mobitz; dropped beat; 2nd degree block; dropped beats; blocked p wave; 2nd degree; second degree | Fit resting horses drop beats this way and are perfectly fine.
m | First-degree AV block | 1st degree AV block; prolonged PR interval; first degree heart block; long PR interval; prolonged P-R interval; first-degree atrioventricular block; first degree block; 1st degree heart block; 1st degree block; 1st degree; first degree; PR prolongation; PR interval prolongation | Every beat gets through, only a little late.
m | Supraventricular tachycardia | SVT; paroxysmal supraventricular tachycardia; PSVT; supraventricular tachyarrhythmia | A sudden, narrow, racing rhythm that can weaken the heart over time.
m | Atrial premature complex | APC; PAC; premature atrial contraction; atrial premature contraction; supraventricular premature complex; SVPC; atrial premature beat; atrial ectopy; APCs; premature atrial complex; supraventricular premature beat; atrial premature depolarization; supraventricular ectopy; APD; SPC; premature atrial beat | A narrow early beat that starts above the ventricles.
m | Atrial flutter | flutter; saw-tooth waves; sawtooth pattern; flutter waves; sawtooth waves; a-flutter; saw tooth baseline | The baseline looks like the edge of a saw.
m | Atrial standstill | persistent atrial standstill; absent P waves; no P waves; loss of P waves; missing P waves; silent atrium; temporary atrial standstill | Missing P waves should prompt a quick check of potassium.
m | P wave | P; atrial depolarization; p waves | The small first bump marks the atria firing.
m | QRS complex | QRS; ventricular depolarization; QRS complexes | The tall spike is the part that monitors count.
m | T wave | ventricular repolarization; T waves; repolarization | Animals show it upright, inverted or both ways without any disease.
m | Sick sinus syndrome | SSS; sinus node dysfunction; tachycardia-bradycardia syndrome; brady-tachy syndrome; bradycardia-tachycardia syndrome; sick sinus; tachy-brady syndrome; sinus node disease | Older Miniature Schnauzers that faint are the textbook case.
z | Heart rate | HR; ventricular rate; heart rate on ECG | The first number read from any ECG strip.
z | Sinus arrest | sinus pause; sinoatrial arrest; SA arrest; pause | The pacemaker skips, and the pause lasts longer than two normal beats.
z | Sinoatrial block | SA block; SA exit block; sinoatrial exit block; sinus exit block | The signal is made but does not escape its starting node.
z | Tall T waves | peaked T waves; tented T waves; tented T; spiked T waves; hyperkalemia pattern; large T waves; tall T wave; peaked T; hyperkalemic ECG changes; tented T wave | A blocked cat's ECG might show these before the blood test is back.
z | Mobitz type I | wenckebach; wenckebach phenomenon; mobitz I; wenckebach block; second degree AV block type 1; type I second-degree AV block; mobitz 1; mobitz type 1 second-degree AV block; type 1 second degree AV block | The PR gap stretches step by step until one beat is dropped.
z | Mobitz type II | mobitz II; type 2 second-degree AV block; mobitz 2; type II second-degree AV block; second degree AV block type 2; mobitz block; hay block | Beats drop without warning, which is the more worrying form.
z | Bundle branch block | BBB; intraventricular conduction delay; aberrant conduction; intraventricular conduction disturbance; bundle block; ventricular aberrancy; aberrancy; rate-dependent bundle branch block; aberrant beat | One wiring branch fails, so the QRS becomes wide.
z | Right bundle branch block | RBBB; right BBB | It makes deep S waves and is often harmless in dogs.
z | Left bundle branch block | LBBB; left BBB | A wide upright QRS here usually comes with real heart disease.
z | Fascicular block | LAFB; left anterior hemiblock; hemiblock; left axis deviation from block; bifascicular block; trifascicular block; left posterior fascicular block; left anterior fascicular block | Cats with thick hearts sometimes show this pattern.
z | Escape rhythm | escape beat; ventricular escape rhythm; ventricular escape beat; ventricular escape complex; idioventricular; junctional escape rhythm; escape beats; idioventricular rhythm; junctional escape beat; junctional escape; ventricular escape; escape complex; terminal idioventricular rhythm; nodal escape rhythm | A backup pacemaker steps in, so it should never be suppressed.
z | Accelerated idioventricular rhythm | AIVR; slow ventricular tachycardia; slow v-tach; idioventricular tachycardia; slow VT | Common in dogs after spleen surgery or trauma, and often left alone.
z | Junctional rhythm | nodal rhythm; AV nodal rhythm; atrioventricular junctional rhythm; accelerated junctional rhythm; AV junctional rhythm | The beat starts near the middle of the heart, often with inverted P waves.
z | Junctional premature complex | junctional premature beat; premature junctional contraction; PJC; nodal premature complex; JPC; junctional premature complexes; nodal premature beat; premature junctional complex | It is an early beat born near the AV node.
z | Wandering pacemaker | wandering atrial pacemaker; WAP; wandering P waves; variable P waves; wandering sinus pacemaker | P waves grow and shrink with breathing in many normal dogs.
z | Torsades de pointes | torsades; torsade; twisting of the points; torsade de pointes | The peaks seem to twist around the baseline, often after a long QT.
z | Polymorphic ventricular tachycardia | polymorphic v-tach; polymorphic VT; catecholaminergic polymorphic ventricular tachycardia; multiform ventricular tachycardia | The shape changes from beat to beat, which signals a very unstable heart.
z | Bigeminy | ventricular bigeminy; bigeminal rhythm; atrial bigeminy; bigeminus | Every second beat is an early one.
z | Trigeminy | ventricular trigeminy; trigeminal rhythm; atrial trigeminy | Every third beat is an early one.
z | Quadrigeminy | ventricular quadrigeminy; quadrigeminal rhythm | Three normal beats and then an early one, over and over.
z | Couplet | ventricular couplet; pair of VPCs; couplets; ventricular pair; ventricular couplets; doublet | Two early beats in a row are worth counting on a Holter report.
z | Triplet | ventricular triplet; triplets; salvo; run of VPCs; ventricular salvo; ventricular triplets | Three in a row edge toward ventricular tachycardia.
z | R on T phenomenon | R on T; R-on-T; R wave on T wave | An early beat lands on the last one's T wave, which can spark fibrillation.
z | Electrical alternans | alternans; QRS alternans; alternating R wave height; R wave alternans; total electrical alternans | A heart that swings in a fluid-filled sac changes QRS height beat by beat.
z | Low voltage QRS | low amplitude QRS; small QRS complexes; decreased QRS amplitude; low-voltage complexes; small complexes; dampened QRS; low voltage; diminished R waves; small R waves; low amplitude complexes | Fluid, fat or air between heart and lead shrinks the trace.
z | P mitrale | wide P waves; wide P wave; notched P waves; left atrial enlargement; left atrial enlargement pattern; prolonged P wave; notched P wave; broad P waves; wide P | A broad or notched P wave suggests a stretched left atrium.
z | P pulmonale | tall P waves; tall P wave; right atrial enlargement; peaked P waves; right atrial enlargement pattern; spiked P waves; tall peaked P wave | Dogs with chronic lung or airway disease may show these tall peaks.
z | Tall R waves | left ventricular enlargement; tall R wave; left ventricular enlargement pattern; left ventricular hypertrophy; increased R wave amplitude; LVH; high voltage QRS; high R wave | A big left ventricle can draw a taller spike.
z | Deep S waves | right ventricular enlargement; deep S wave; right ventricular enlargement pattern; right ventricular hypertrophy; RVH; S1S2S3 pattern; S1 S2 S3 pattern; S wave in lead I | Several leads with deep dips point to a strained right side.
z | Wide QRS | prolonged QRS; wide QRS complex; wide complexes; QRS prolongation; wide complex tachycardia; broad QRS; widened QRS; wide and bizarre QRS | A slow path through the muscle spreads the spike out.
z | Narrow complex tachycardia | narrow QRS tachycardia; narrow QRS complex; narrow QRS; narrow complex | A fast rhythm with thin spikes most often starts above the ventricles.
z | ST segment depression | ST depression; ST slurring; J point depression; depressed ST segment | Poor oxygen supply can pull this stretch below the baseline.
z | ST segment change | ST segment changes; ST segment; ST segment deviation; ST change; ST coving; slurred ST | The stretch between QRS and T hints at how well the muscle is supplied.
z | ST segment elevation | ST elevation; STEMI; elevated ST segment; myocardial infarction pattern; coved ST; coved ST segment | Heart muscle injury or an inflamed heart sac may lift it.
z | Axis deviation | right axis deviation; mean electrical axis; left axis deviation; MEA; MEA shift; axis shift; electrical axis; RAD; heart axis; LAD; abnormal axis | Comparing leads shows which way the electrical wave is heading.
z | Long QT | prolonged QT interval; long QT syndrome; QT prolongation; LQTS; long QT interval; prolonged QT; QTc prolongation | Low calcium, low potassium and certain drugs stretch it.
z | PR interval | P-R interval; PQ interval; PR; P-Q interval | It measures the wait at the AV node.
z | Ventricular pre-excitation | pre-excitation; wolff-parkinson-white; WPW; wolff-parkinson-white syndrome; accessory pathway; short PR interval; preexcitation; ventricular preexcitation; bypass tract; bundle of kent; lown-ganong-levine; lown-ganong-levine syndrome | A shortcut around the AV node gives Labradors sudden bursts of speed.
z | Orthodromic AV reciprocating tachycardia | OAVRT; AVRT; atrioventricular reciprocating tachycardia; reentrant tachycardia; macroreentrant tachycardia; circus movement tachycardia; atrioventricular reentrant tachycardia; reentry; AV reentrant tachycardia; orthodromic AVRT; orthodromic tachycardia | The signal runs in a circle through an extra pathway.
o | AV nodal reentrant tachycardia | AVNRT; atrioventricular nodal reentrant tachycardia | This loop sits in or beside the AV node and needs no extra pathway.
z | Pulseless electrical activity | PEA; electromechanical dissociation; EMD; pulseless rhythm; electrical-mechanical dissociation | The screen looks alive although no pulse can be felt.
z | AV dissociation | atrioventricular dissociation; isorhythmic AV dissociation; isorhythmic dissociation; interference dissociation | Upper and lower chambers follow separate clocks.
z | Fusion beat | fusion complex; ventricular fusion beat; fusion beats; dressler beat | Two signals meet halfway and give an in-between shape.
z | Ventricular flutter | v-flutter | Smooth, rolling waves come just before fibrillation.
z | Pulseless ventricular tachycardia | pulseless v-tach; pulseless VT | It is one of the two arrest rhythms that call for a shock.
z | Sine wave pattern | sine wave; sine wave ECG; sine wave rhythm | Extreme potassium levels melt every wave into one smooth curve.
z | Paced rhythm | pacemaker rhythm; pacing spike; pacemaker spike; ventricular pacing; pacemaker; ventricular paced rhythm; pacing spikes; paced beat; failure to capture; loss of capture; artificial pacemaker rhythm | A thin vertical line before each beat shows the device at work.
z | Arrhythmia | irregular heartbeat; dysrhythmia; irregular rhythm; cardiac arrhythmia; ventricular arrhythmia; supraventricular arrhythmia; irregularly irregular rhythm; abnormal rhythm; irregular heart rate; atrial arrhythmia; regularly irregular rhythm; skipped beat; irregularly irregular; regularly irregular | The general word covers nearly everything else on this list.
z | Artifact | motion artifact; baseline wander; 60-cycle interference; purring artifact; electrical interference; muscle tremor artifact; shivering artifact; respiratory artifact; baseline artifact; 60 cycle; panting artifact; 60 hz interference; movement artifact; wandering baseline; tremor artifact; 60 hz; purring | Purring, panting and nearby plugs can all imitate disease.
o | Gallop rhythm | gallop; summation gallop; summation gallop rhythm | It keeps the name rhythm, though it is an extra heart sound and not an ECG finding.
o | Delta wave | delta waves; slurred upstroke; slurred R wave | A slurred start to the QRS shows that a shortcut is in use.
o | Compensatory pause | noncompensatory pause; postextrasystolic pause; full compensatory pause | A short rest usually follows an early ventricular beat.
o | Interpolated beat | interpolated VPC; interpolated premature complex; interpolated PVC | An extra beat squeezes in without upsetting the schedule.
o | Capture beat | capture beats; sinus capture beat | One normal beat slips through in the middle of ventricular tachycardia.
o | Parasystole | ventricular parasystole; parasystolic focus | A protected spot in the heart keeps beating to its own clock.
o | Ashman phenomenon | ashmans phenomenon; ashman beat | A long gap followed by a short one makes a beat look falsely wide.
o | Notched QRS | QRS notching; fragmented QRS; splintered QRS; splintered R wave; slurred QRS; splintered tricuspid QRS; fractionated QRS; notched R wave | Splintered spikes in a dog may point to a malformed tricuspid valve.
o | Epsilon wave | epsilon waves | A tiny blip that human doctors link with the disease seen in Boxers.
o | Deep Q waves | pathologic Q wave; deep Q wave; abnormal Q waves | Narrow, deep-chested young dogs can have them normally.
o | T wave change | inverted T wave; negative T wave; flipped T wave; biphasic T wave; inverted T waves; negative T waves; T wave alternans; flattened T waves; flat T wave; T wave abnormality; T wave inversion | On its own this rarely means much in a dog.
o | U wave | U waves; prominent U wave | A small late bump that people link with low potassium.
o | Atrial repolarization wave | Ta wave; T sub a wave; atrial T wave; auricular T wave; atrial repolarization | Horses often show the atria resetting right after the P wave.
o | Bifid P wave | biphasic P wave; double-humped P wave; M-shaped P wave; bifid P waves; two-peaked P wave; P wave notching in horses | A two-humped P is normal in horses with their huge atria.
o | Inverted P wave | retrograde P wave; negative P wave; ectopic P wave; retrograde P waves; inverted P waves | It says that the atria were switched on backward.
o | Short QT | shortened QT interval; short QT syndrome; short QT interval; shortened QT | High calcium is a reason for this brief interval.
o | R-R interval | RR interval; long RR interval; R-R variability; heart rate variability; RR variability; HRV; irregular RR intervals; variable RR interval; prolonged R-R interval | The gap between beats gives the rate and shows how steady it is.
o | Brugada pattern | brugada syndrome; brugada; brugada phenocopy | A human ECG pattern that is only rarely mentioned in animals.
o | Atrial dissociation | intraatrial dissociation; atrial dissociation waves | Two sets of P waves run side by side in the same heart.
o | Agonal rhythm | dying heart rhythm; agonal; agonal complexes; agonal beats | Slow, wide, fading beats appear at the very end.
o | Concealed conduction | concealed AV conduction | An unseen signal leaves its mark on the next beat.
o | S1Q3T3 | S1Q3T3 pattern; mcginn-white sign | A sign of right heart strain borrowed from human medicine.
o | Reperfusion arrhythmia | reperfusion rhythm | Restored blood flow can irritate the heart, as after bloat surgery.
o | Digoxin effect | digitalis effect; scooped ST segment; digitalis toxicity; digoxin toxicosis; dig effect | This heart drug can sag the ST segment and trigger many rhythms.
o | Multifocal ventricular ectopy | multiform VPCs; polymorphic VPCs; multifocal VPCs; multiform ventricular premature complexes; multifocal PVCs | Early beats of different shapes suggest more than one irritable spot.
o | Inherited ventricular arrhythmia | german shepherd inherited ventricular arrhythmia; inherited ventricular arrhythmia of german shepherds; juvenile ventricular arrhythmia; sudden arrhythmic death | Young German Shepherds can inherit rhythms that strike during sleep.
z | Atrial tachycardia | focal atrial tachycardia; ectopic atrial tachycardia; paroxysmal atrial tachycardia; multifocal atrial tachycardia; automatic atrial tachycardia | An irritable spot in the atria fires faster than the sinus node.
z | R wave | R waves; R wave amplitude | Its height in lead II is a classic, if rough, clue to heart size.
z | Q wave or S wave | Q wave; S wave; Q waves; S waves | These are the small dips just before and just after the R wave.
z | QT interval | QT; QTc; corrected QT interval; Q-T interval | It spans the time the ventricles take to fire and recover.
z | High-grade AV block | high-grade second-degree AV block; advanced second-degree AV block; 2:1 AV block; advanced AV block; 2 to 1 AV block | Two or more P waves appear for every QRS that gets through.
z | Junctional tachycardia | junctional ectopic tachycardia; nodal tachycardia; focal junctional tachycardia; AV junctional tachycardia; idiojunctional tachycardia | The junction speeds up and takes over, as seen in some Labradors.
z | Arrest rhythm | cardiac arrest; cardiac arrest rhythm; cardiopulmonary arrest; nonshockable rhythm; shockable rhythm | CPR teams sort these into rhythms to shock and rhythms not to shock.
o | Sinoventricular rhythm | sinoventricular conduction | High potassium silences the atria while the sinus node still drives the ventricles.
o | Bidirectional ventricular tachycardia | bidirectional VT | The QRS flips direction with each beat, a rare rhythm tied to digoxin.
o | Early repolarization | early repolarization pattern; benign early repolarization; J point elevation; J point | The junction between QRS and ST sits higher than the baseline.
o | Interatrial block | intra-atrial block; interatrial conduction delay | A slow trip between the atria makes the P wave wide.
o | PR segment change | PR segment; PR segment depression; PR depression; spodick sign | An inflamed heart sac can shift this short flat stretch.
o | Low atrial rhythm | ectopic atrial rhythm; atrial rhythm; coronary sinus rhythm | A pacemaker low in the atria turns the P wave upside down.
o | Vagally mediated arrhythmia | vagal arrhythmia; vasovagal; vagal tone; vagal bradycardia; vasovagal bradycardia | Eye, gut and airway problems can slow the heart through this nerve.
o | Poor R wave progression | R wave progression | A chest lead term from human ECGs that seldom comes up in animals.
o | Electrical storm | ventricular storm; arrhythmia storm; VT storm | Dangerous ventricular rhythms keep coming back within a short time.
o | Isoelectric line | baseline; isoelectric baseline | It is the flat line that every wave is measured against.
q | Osborn wave | J wave; camel-hump sign; hypothermic hump; osborn J wave; J waves; osborn waves; camel hump sign; camel hump | John Osborn described this extra bump in 1953 while studying chilled dogs. It sits at the J point, where the QRS meets the ST segment.
x | Heart murmur | murmur; systolic murmur; valve disease; mitral regurgitation; diastolic murmur; innocent murmur; split heart sound | That is a sound from blood flow, not a rhythm or an ECG finding.
x | Congestive heart failure | dilated cardiomyopathy; heartworm disease; hypertrophic cardiomyopathy; DCM; heart disease; HCM; pericardial effusion; heart attack; endocarditis; CHF; ARVC; boxer cardiomyopathy; arrhythmogenic right ventricular cardiomyopathy | That is a heart disease, not a rhythm or ECG finding.
x | Pulse deficit | bounding pulse; weak pulse; blood pressure; hypotension; hypertension; pulsus paradoxus; jugular pulse; pulsus alternans | You feel or measure that in the vessels and not on an ECG.
x | Hyperkalemia | hypokalemia; hypocalcemia; hypercalcemia; high potassium | That blood change can alter an ECG, but it is a cause and not the finding.
`),
  prompt("mastitis-organism", "An organism that causes mastitis in cows, sheep or goats", "Bacteria, yeasts, molds, algae and viruses linked with udder infection all count. A genus, species or group name is fine.", `
h | Staphylococcus aureus | staph aureus; S aureus; golden staph; MRSA; staph a; coagulase-positive staph; coagulase-positive staphylococci; gangrenous mastitis; bluebag; blue bag | The contagious germ that hides in udder tissue and frustrates every dairy.
h | E. coli | escherichia coli; ecoli | The classic cause of a watery quarter and a very sick cow.
h | Staphylococcus | staph; staphylococci | A quick genus answer that is right for cows, ewes and does.
h | Streptococcus | strep; streptococci | The other everyday genus that comes to mind at milking time.
p | Mycoplasma bovis | mycoplasma; M bovis; mycoplasmas; mycoplasma spp | Several quarters fail at once and routine culture finds nothing.
m | Streptococcus agalactiae | strep ag; S agalactiae; group B strep; strep agalactiae; GBS; group B streptococcus | It lives in the udder, so good herds can wipe it out.
m | Streptococcus uberis | strep uberis; S uberis | Straw bedding and pasture are its favorite hiding places.
m | Streptococcus dysgalactiae | strep dysgalactiae; S dysgalactiae; strep dysgal; streptococcus dysgalactiae subsp dysgalactiae | It behaves partly as a cow-to-cow germ and partly as a barn germ.
m | Klebsiella | klebsiella pneumoniae; klebsiella oxytoca; klebsiella grimontii; klebsiella variicola | Sawdust bedding is the well-known source of this harsh coliform.
m | Coliforms | coliform; coliform bacteria; coliform mastitis; environmental coliforms | A group name for gut-type germs that cause toxic mastitis.
m | Non-aureus staphylococci | coagulase-negative staphylococci; CNS; NAS; coagulase-negative staph; CoNS; coag-negative staph; NASM; non-aureus staph | The usual finding in heifers, ewes and does with mild infection.
m | Trueperella pyogenes | arcanobacterium pyogenes; summer mastitis; trueperella; corynebacterium pyogenes; actinomyces pyogenes; arcanobacterium; T pyogenes; actinomyces | Flies are blamed for summer mastitis in dry cows and heifers.
m | Pseudomonas | pseudomonas aeruginosa; P aeruginosa | Dirty wash water or hoses can bring it into the parlor.
m | Environmental streptococci | environmental strep; environmental streps | A herd label for strep species that live around the cow.
m | Enterococcus | enterococcus faecalis; enterococci; enterococcus faecium | It is often reported by labs together with the environmental streps.
m | Yeast | yeasts; yeast mastitis; pichia; saccharomyces; rhodotorula; kluyveromyces | Dirty treatment tubes can push it straight into a quarter.
m | Corynebacterium bovis | C bovis; corynebacterium; corynebacterium spp | A mild germ of the teat canal that hints at poor teat dipping.
m | Mannheimia haemolytica | mannheimia; pasteurella haemolytica; mannheimia hemolytica; M haemolytica | Lambs with this in the mouth can pass it to the ewe's udder.
z | Mycoplasma agalactiae | contagious agalactia; M agalactiae | It dries up milk in Mediterranean sheep and goat flocks.
z | Mycoplasma mycoides | mycoplasma mycoides subsp capri; mycoplasma mycoides large colony; M mycoides; mycoplasma mycoides capri | A goat pathogen that brings mastitis, sore joints and dying kids.
z | Pasteurella multocida | pasteurella; P multocida | Better known for pneumonia, it can also hit a quarter hard.
z | Serratia | serratia marcescens; serratia liquefaciens; serratia spp | It can survive in some weak teat dips.
z | Candida | candida albicans; candida krusei; candida parapsilosis; candida tropicalis; pichia kudriavzevii; candida spp | The best-known yeast found in milk after too many antibiotics.
z | Enterobacter | enterobacter aerogenes; enterobacter cloacae; klebsiella aerogenes; E aerogenes | A less common coliform from bedding and manure.
z | Bacillus | bacillus cereus; bacillus spp; B cereus; bacillus licheniformis; bacillus subtilis | Contaminated treatments have caused deadly gangrenous outbreaks.
z | Nocardia | nocardia asteroides; nocardia spp; nocardiosis; nocardia farcinica; nocardia nova; nocardia neocaledoniensis | A soil germ that leaves hard, lumpy, ruined quarters.
z | Proteus | proteus mirabilis; proteus vulgaris; proteus spp | It swarms across the culture plate and is hard to interpret.
z | Citrobacter | citrobacter freundii; citrobacter spp | One of the lesser coliforms on a milk culture report.
z | Lactococcus | lactococcus lactis; lactococcus garvieae; lactococci | Newer lab methods find it where older ones just said strep.
z | Staphylococcus chromogenes | S chromogenes; staph chromogenes | One of the most common staph species in first-calf heifers.
z | Staphylococcus epidermidis | staph epidermidis; S epidermidis; staph epi | Milkers' hands are a possible source of this skin germ.
z | Staphylococcus hyicus | staph hyicus; S hyicus | The greasy pig germ also turns up in cow's milk.
z | Streptococcus zooepidemicus | streptococcus equi subsp zooepidemicus; strep zoo; strep zooepidemicus; group C strep; S zooepidemicus | A horse-associated strep that has infected dairy goats and sheep.
z | Listeria monocytogenes | listeria; L monocytogenes; listeriosis | The milk and the animal can both look normal, which worries cheese makers.
z | Salmonella | salmonella dublin; salmonella typhimurium; salmonella muenster; salmonella enterica; salmonella spp | A few cows can shed it straight from an infected quarter.
z | Clostridium perfringens | clostridium; clostridia; clostridium perfringens type A; C perfringens; gas gangrene | Gas and a blue, cold quarter mark this rare emergency.
z | Mycobacterium bovis | bovine tuberculosis; tuberculosis; bovine TB; TB | It can cause a slow, firm mastitis, one reason milk is pasteurized.
z | Atypical mycobacteria | mycobacterium; mycobacterium smegmatis; mycobacterium fortuitum; nontuberculous mycobacteria; mycobacterium phlei; mycobacterium vaccae; mycobacteria; M smegmatis; M fortuitum | Oily home-made udder infusions have been a source.
z | Brucella | brucella abortus; brucella melitensis; brucellosis | It settles in the udder quietly and leaves in raw milk.
z | Caprine arthritis encephalitis virus | CAE; CAEV; hardbag virus; caprine arthritis encephalitis; caprine lentivirus | Goat keepers know the firm, nearly milkless udder as hard bag.
z | Maedi-visna virus | ovine progressive pneumonia virus; OPP; maedi-visna; OPPV; ovine lentivirus; maedi; ovine progressive pneumonia; small ruminant lentivirus; SRLV; MVV | Ewes get a hard bag, and their lambs grow poorly.
z | Fusobacterium necrophorum | fusobacterium; F necrophorum | It is often a partner germ in summer mastitis.
z | Peptoniphilus indolicus | peptostreptococcus indolicus; peptococcus indolicus; peptococcus; peptostreptococcus; anaerobic cocci; peptoniphilus | One of these helps create the foul smell of summer mastitis.
z | Corynebacterium pseudotuberculosis | caseous lymphadenitis; CL; C pseudotuberculosis | The cheesy gland germ of goats and sheep can form udder abscesses.
z | Bovine herpesvirus | bovine herpesvirus 2; bovine herpes mammillitis; BHV-2; bovine herpesvirus 4; bovine herpesvirus 1; BHV-1; BHV-4; IBR virus; herpesvirus; IBR; infectious bovine rhinotracheitis; mammillitis | Different types scar teats or have been found in mastitic milk.
z | Influenza A | H5N1; avian influenza; bird flu; highly pathogenic avian influenza; HPAI; influenza A virus; influenza; avian flu; HPAI H5N1; avian influenza virus | In 2024 US dairy cows with bird flu gave thick, yellow milk.
m | Bacteria | bacterium; gram-positive bacteria; bacterial infection; gram-negative bacteria; gram-negatives; gram-negative; gram-positive; gram-positives | The broadest true answer, since most cases start with one.
z | Virus | viruses; viral mastitis | A sound general answer, although milk is seldom tested for them.
z | Mold | mould; filamentous fungi; molds | A rare group that usually follows contaminated treatment.
o | Mycoplasma putrefaciens | M putrefaciens | Goat milk is said to turn foul when this mycoplasma is present.
o | Mycoplasma capricolum | mycoplasma capricolum subsp capricolum; M capricolum | Part of the contagious agalactia group in goats.
o | Aspergillus | aspergillus fumigatus; aspergillus spp; A fumigatus | This mold can form abscesses in the udders of dairy ewes and cows.
o | Cryptococcus neoformans | cryptococcus; C neoformans; cryptococcosis | With Candida, it is one of the two main yeasts blamed for mastitis in ruminants.
o | Trichosporon | trichosporon beigelii; trichosporon asahii; trichosporon cutaneum | An unusual yeast linked with dirty udder treatments.
o | Geotrichum | geotrichum candidum | A feed and dairy fungus that is now and then grown from milk.
o | Streptococcus canis | S canis; strep canis; group G strep | A farm cat or dog may be how it first enters the herd.
o | Streptococcus bovis | streptococcus equinus; streptococcus gallolyticus; S bovis; streptococcus lutetiensis; strep bovis | A rumen strep that sometimes shows up in environmental cases.
o | Streptococcus parauberis | S parauberis; strep parauberis | It was split from its better-known near-twin.
o | Streptococcus pyogenes | group A strep; S pyogenes; strep pyogenes | Infected milkers once passed it to cows, and raw milk then spread scarlet fever.
o | Streptococcus pneumoniae | pneumococcus; S pneumoniae; diplococcus pneumoniae | A human germ that has caught a few cows and goats.
o | Aerococcus | aerococcus viridans; aerococci | Often seen as a contaminant, yet now and then linked with raised cell counts.
o | Helcococcus | helcococcus ovis; helcococcus kunzii | A slow grower that is easy to miss in the lab.
o | Micrococcus | micrococcus luteus; micrococci | A skin germ that seldom does more than nudge the cell count.
o | Staphylococcus intermedius | staphylococcus pseudintermedius; staphylococcus coagulans; S intermedius; staph pseudintermedius; staph intermedius | The usual dog skin staph is a rare guest in the udder.
o | Yersinia | yersinia pseudotuberculosis; yersinia enterocolitica; yersiniosis | Rodent-borne germs in this group have caused mastitis in goats and cows.
o | Campylobacter jejuni | campylobacter; C jejuni | Cows can shed it in milk that looks normal.
o | Leptospira | leptospira hardjo; leptospirosis; leptospira pomona; leptospira interrogans serovar hardjo; leptospira interrogans; lepto; leptospira borgpetersenii; lepto hardjo; L hardjo | All four quarters go slack and the milk looks like colostrum.
o | Coxiella burnetii | Q fever; coxiella; C burnetii | It has been tied to long-term mild udder infection.
o | Chlamydia | chlamydia abortus; chlamydia psittaci; chlamydophila; chlamydia pecorum; chlamydiae | It is mainly an abortion germ that has also been linked to udder infection.
o | Histophilus somni | haemophilus somnus; histophilus; H somni; haemophilus | A respiratory germ of cattle that needs special culture to grow.
o | Actinobacillus | actinobacillus lignieresii; actinobacillus seminis | The wooden tongue germ and its relatives can reach a ewe's udder.
o | Bacteroides | bacteroides fragilis | An oxygen-hating germ in foul-smelling mixed infections.
o | Burkholderia | burkholderia cepacia; burkholderia pseudomallei; melioidosis; pseudomonas pseudomallei; burkholderia cepacia complex | One species causes melioidosis in tropical goats, and the udder may be hit.
o | Acinetobacter | acinetobacter baumannii; acinetobacter spp; acinetobacter lwoffii | A water and soil germ that can carry strong drug resistance.
o | Aeromonas | aeromonas hydrophila; aeromonas spp | Cows cooling off in dirty ponds can meet this water germ.
o | Stenotrophomonas maltophilia | stenotrophomonas; S maltophilia | It has been reported in outbreaks linked to wet farm surfaces.
o | Rhodococcus equi | rhodococcus; R equi | The foal pneumonia germ has been found in rare cow and goat cases.
o | Erysipelothrix rhusiopathiae | erysipelothrix; erysipelas | Pigs are its usual host, so an udder case is a surprise.
o | Bacillus anthracis | anthrax | Dying cows may pass this germ in bloody milk.
o | Mycobacterium avium paratuberculosis | johnes disease; mycobacterium avium; MAP; paratuberculosis; mycobacterium paratuberculosis; johnes | Cows with Johne disease can shed it in milk even when the udder feels normal.
o | Foot and mouth disease virus | FMD; FMDV; foot and mouth disease | Teat blisters stop proper milking, and bacteria take advantage.
o | Poxvirus | vaccinia virus; vaccinia; cowpox; cowpox virus; pseudocowpox; buffalopox; pseudocowpox virus; buffalopox virus; bovine vaccinia; sheeppox; goatpox; lumpy skin disease virus; lumpy skin disease; sheep pox | Sore teats from pox viruses open the door to mastitis.
o | Orf virus | orf; contagious ecthyma; soremouth; sore mouth; contagious pustular dermatitis; parapoxvirus | Scabby teats from nursing lambs set up a ewe for mastitis.
o | Vesicular stomatitis virus | VSV; vesicular stomatitis | Raw teats make cows refuse milking and then the udder suffers.
o | Bovine viral diarrhea virus | BVD; BVDV; bovine viral diarrhea | It weakens defenses more than it attacks the udder itself.
o | Bovine leukemia virus | BLV | Reviews suspect it of lowering the udder's defenses.
o | Parainfluenza 3 virus | parainfluenza; PI3; parainfluenza-3; bovine parainfluenza 3; bovine parainfluenza virus 3 | A lung virus that was isolated from mastitic milk in older work.
o | Bovine papillomavirus | teat warts; papillomavirus; BPV | Warts at the teat tip keep the canal from sealing.
o | Bluetongue virus | BTV; bluetongue | Swollen, sore teats can go with this midge-borne illness.
m | Fungus | fungi; mycotic mastitis; fungal mastitis; fungal infection | A fair general answer, although yeasts cause far more cases than molds.
z | Anaerobic bacteria | anaerobes; anaerobe; anaerobic mastitis | They usually join other germs in deep, foul-smelling udder infections.
z | Staphylococcus simulans | staph simulans; S simulans | One of the quiet staph species often named on dairy lab reports.
z | Staphylococcus xylosus | staph xylosus; S xylosus | A skin and barn staph that raises cell counts more than it causes illness.
z | Staphylococcus haemolyticus | staph haemolyticus; staph hemolyticus; S haemolyticus | It is known for picking up drug resistance and lives on cow skin.
o | Staphylococcus caprae | staph caprae; S caprae | Its name means goat, and does are where labs often find it.
o | Staphylococcus agnetis | staph agnetis; S agnetis | It is so like Staphylococcus hyicus that older lab tests confused the two.
o | Staphylococcus warneri | staph warneri; S warneri | A minor skin staph that is found now and then in milk samples.
o | Staphylococcus sciuri | mammaliicoccus sciuri; staph sciuri; S sciuri; mammaliicoccus | Named for squirrels, this barn germ has been moved to a new genus.
o | Staphylococcus saprophyticus | staph saprophyticus; S saprophyticus | Better known for bladder infections in people than for udder trouble.
o | Mycoplasma californicum | M californicum | After Mycoplasma bovis, this is among the next species labs look for in cows.
o | Mycoplasma canadense | M canadense | A less common relative of Mycoplasma bovis, named for Canada.
o | Mycoplasma bovigenitalium | M bovigenitalium | It is better known from the reproductive tract, but it can reach the udder.
o | Mycoplasma alkalescens | M alkalescens | A minor mycoplasma of cattle that also turns up in calves with sore joints.
o | Acholeplasma laidlawii | acholeplasma | It grows on mycoplasma plates and is often judged a harmless contaminant.
o | Raoultella | raoultella ornithinolytica; raoultella planticola | It was split from Klebsiella, and simple tests still mix the two up.
o | Hafnia | hafnia alvei | A minor gut germ that turns up on some lists of coliform mastitis.
o | Pantoea | pantoea agglomerans; enterobacter agglomerans | A plant-loving germ that labs find once in a while in milk.
o | Flavobacterium | flavobacterium spp | A water germ that reaches the udder through dirty wash water.
o | Prevotella | prevotella melaninogenica; bacteroides melaninogenicus | This anaerobe can join the mix in summer mastitis.
o | Bovine immunodeficiency virus | BIV | A cattle relative of HIV whose role in udder disease remains unproven.
o | Porphyromonas | porphyromonas levii | An anaerobe reported in the foul mix of summer mastitis.
o | Corynebacterium ulcerans | C ulcerans | People can catch a diphtheria-like illness from raw milk that carries it.
q | Prototheca | prototheca zopfii; prototheca bovis; algae; prototheca wickerhamii; prototheca blaschkeae; protothecosis; alga; prototheca ciferrii; colorless algae; protothecal mastitis | This germ is a colorless alga that lacks chlorophyll. The udder infections it causes tend to last and often resist treatment.
x | Canine distemper virus | distemper virus; feline leukemia virus; canine parvovirus; kennel cough | That is a pathogen of dogs or cats, not of the udder of farm ruminants.
x | Milk fever | hypocalcemia; ketosis; udder edema; puerperal hypocalcemia | That is a metabolic or fluid problem and not an organism.
x | Haemonchus contortus | liver fluke; barber pole worm; fasciola hepatica; ostertagia; roundworms; coccidia; eimeria | Gut and liver parasites do not cause mastitis.
`),
  prompt("animal-group-name", "A name for a group of animals", "Everyday words and traditional collective nouns both count, as long as published lists use them. Give the group word, with or without the animal.", `
h | Herd | herd of cattle; herd of elephants; herd of horses; herd of deer; cattle herd; herd of cows; herd of goats; herd of zebras; bachelor herd; herd of buffalo | The first word for cattle, elephants and most hoofed animals.
h | Flock | flock of sheep; flock of birds; flock of seagulls; flock of chickens; bird flock; flock of geese; flock of ducks | It works for sheep and birds alike.
h | Pack | pack of wolves; wolf pack; pack of dogs; dog pack; pack of hounds | Wolves and dogs make this an instant answer.
h | Pride | pride of lions; lion pride | Lions own this one, and nearly everybody knows it.
h | School | school of fish; fish school | The usual word for fish that swim together.
p | Murder | murder of crows; crow murder; murder of magpies; murder of ravens | The spooky crow word is the one everybody loves to share.
m | Gaggle | gaggle of geese | Geese on the ground earn this noisy-sounding word.
m | Swarm | swarm of bees; swarm of locusts; bee swarm; swarm of insects; swarm of flies | Honey bees do this when they leave to find a new home.
m | Colony | colony of ants; ant colony; bat colony; colony of bats; colony of penguins; colony of rabbits; colony of beavers; colony of cats; cat colony; colony of bees | It suits ants, bats, seabirds and community cats.
m | Litter | litter of puppies; litter of kittens; litter of piglets; litter of pigs | Brothers and sisters born together share this word.
m | Pod | pod of whales; pod of dolphins; dolphin pod; whale pod; pod of seals; pod of orcas; pod of lobsters; pod of pelicans | Whales and dolphins travel in one.
m | Parliament | parliament of owls; owl parliament; parliament of rooks | Wise-looking owls get the seat of government.
m | Troop | troop of monkeys; troop of baboons; monkey troop; troop of gorillas; troop of kangaroos; troupe; troupe of monkeys | Monkeys, baboons and gorillas all move in one.
m | Hive | beehive; hive of bees; bee hive | It names the bees' home as well as the bees within.
m | Flight | flight of birds; flight of swallows; flight of doves; flight of butterflies | Birds on the wing give this word its meaning.
m | Clan | clan of hyenas; hyena clan; clan of meerkats | Spotted hyenas live in one led by females.
m | Mob | mob of kangaroos; kangaroo mob; mob of sheep; mob of emus; mob of meerkats; mob of cattle; mob of wombats | Australians use it for kangaroos, sheep and cattle.
m | Clowder | clowder of cats; cat clowder | The favorite trivia word for a room full of cats.
m | Brood | brood of chicks; brood of hens; brood of ducklings; brood of chickens; brood of cicadas | A mother hen's chicks, or a year class of cicadas.
m | Covey | covey of quail; covey of partridge; covey of partridges; covey of grouse; quail covey | Bird hunters flush one of these from the grass.
m | Family | family group; family of otters; family of beavers; family of elephants | Plain, and still the right word for gorillas, beavers and elephants.
m | Unkindness | unkindness of ravens | Ravens share the crows' bad reputation.
z | Army | army of ants; army of frogs; army of caterpillars; ant army | Marching ants and noisy frogs both qualify.
z | Shoal | shoal of fish; shoal of herring | Fish that stay near each other form one, even if they do not swim in step.
z | Tower | tower of giraffes; giraffe tower | A sensible choice for the tallest animals on land.
z | Crash | crash of rhinos; crash of rhinoceros; crash of rhinoceroses; rhino crash | It is easy to picture when several rhinos start to run.
z | Murmuration | murmuration of starlings; starling murmuration | Thousands of starlings twist in the sky at dusk.
z | Flamboyance | flamboyance of flamingos; flamingo flamboyance | The word is as showy as the pink birds.
z | Tribe | tribe of goats; goat tribe; tribe of monkeys | Goat keepers may use it in place of herd.
z | Trip | trip of goats; trip of sheep | An old word for goats that confuses modern readers.
z | Drove | drove of cattle; drove of sheep; drove of pigs; drove of donkeys; droves; drove of hares | Livestock on the move to market gave us this word.
z | Sounder | sounder of swine; sounder of pigs; sounder of wild boar; sounder of boar; sounder of hogs | Feral pig hunters use it for sows with their young.
z | Sleuth | sleuth of bears; bear sleuth; slewth | An old bear word that has nothing to do with detectives.
z | Sloth | sloth of bears; bear sloth | Bears can be a sloth, while sloths have no well-known word.
z | Skulk | skulk of foxes; fox skulk | It fits the sly fox of old tales.
z | Leash | leash of foxes; leash of greyhounds; leash of hounds; lease | Hunters counted hounds and foxes in threes with this word.
z | Exaltation | exaltation of larks; lark exaltation; exultation; exultation of larks; exultation of skylarks; exalting | The lark's rising song inspired this medieval word.
z | Raft | raft of otters; raft of ducks; raft of sea otters; raft of penguins; otter raft | Sea otters float together wrapped in kelp.
z | Prickle | prickle of porcupines; prickle of hedgehogs; porcupine prickle | It gives fair warning about porcupines.
z | Array | array of hedgehogs; hedgehog array | Hedgehogs mostly live alone, so this one is rarely needed.
z | Smack | smack of jellyfish; jellyfish smack | It sounds like what jellyfish do to swimmers.
z | Bloom | bloom of jellyfish; jellyfish bloom; algal bloom of jellyfish | Scientists prefer this word for sudden jellyfish crowds.
z | Shiver | shiver of sharks; shark shiver | The perfect word for sharks near a beach.
z | Kettle | kettle of hawks; kettle of vultures; kettle of raptors; hawk kettle | Hawks circling up on warm air look like boiling water.
z | Cast | cast of hawks; cast of falcons; cast of crabs; cast of vultures | Falconers let two birds go at once and called it this.
z | Wake | wake of vultures; wake of buzzards; vulture wake | Used when vultures gather around a carcass.
z | Committee | committee of vultures; vulture committee | Vultures sitting in a tree seem to be in a meeting.
z | Skein | skein of geese; skein of ducks | Geese in the air trade their gaggle for this word.
o | Chevron | chevron of geese | It names the V stripe that flying geese draw.
z | Wedge | wedge of geese; wedge of swans | It describes the V shape in the sky.
z | Bevy | bevy of quail; bevy of swans; bevy of deer; bevy of larks; bevy of otters | Quail, swans and deer have all been counted in one.
z | Rafter | rafter of turkeys; turkey rafter | Turkeys roost up high, which may explain it.
z | Muster | muster of peacocks; muster of peafowl; muster of storks; mustering; mustering of storks | An old word for peafowl on parade.
z | Ostentation | ostentation of peacocks; ostentation of peafowl | It suits a bird that fans its tail for attention.
z | Pandemonium | pandemonium of parrots; parrot pandemonium | Anyone who has worked in a parrot room will agree.
z | Company | company of parrots; company of badgers; company of moles | A more polite word for parrots.
z | Charm | charm of finches; charm of goldfinches; charm of hummingbirds | It comes from an old word for blended birdsong.
z | Bask | bask of crocodiles; crocodile bask | Crocodiles on a sunny bank fit it well.
o | Float | float of crocodiles; float of alligators | Only eyes and nostrils show when crocodiles drift in the water.
z | Congregation | congregation of alligators; congregation of crocodiles; congregation of plovers | Alligators gather in warm shallow water, no church required.
z | Bloat | bloat of hippos; bloat of hippopotamuses; hippo bloat; bloat of hippopotami | Vets hear a cattle emergency, but hippos claim it too.
z | Ambush | ambush of tigers; tiger ambush | Tigers hunt this way, though rarely together.
z | Streak | streak of tigers; tiger streak | It pairs a fast cat with its stripes.
z | Leap | leap of leopards; leopard leap; lepe; leap of jaguars | Leopards live alone, so this is more poetry than biology.
z | Coalition | coalition of cheetahs; cheetah coalition; coalition of lions | Brothers that hunt together as adults are called this by scientists.
z | Knot | knot of toads; knot of frogs; knot of snakes; toad knot | Toads pile up like one in breeding season.
z | Den | den of snakes; snake den | Some snakes share a winter shelter by the hundreds.
z | Pit | pit of snakes; pit of vipers; snake pit | Movies made the snake pit famous.
z | Nest | nest of vipers; nest of wasps; nest of mice; nest of rabbits; nest of ants; nest of hornets; nest of snakes; wasp nest; nest of pheasants; nest of turtles | It covers mice, wasps, vipers and more.
z | Warren | warren of rabbits; rabbit warren | It means rabbits along with their maze of tunnels.
z | Mischief | mischief of mice; mischief of rats; rat mischief | Pet rat owners use this one with pride.
z | Business | business of ferrets; ferret business; busyness; busyness of ferrets; fesnyng | Ferrets always look as if they are late for a meeting.
z | Kindle | kindle of kittens; kindle of cats; kindle of rabbits; kindling | An old word for kittens, linked to giving birth.
z | Clutch | clutch of chicks; clutch of eggs; clutch of chickens; clutch of ducklings | It means the eggs, and by extension the chicks.
z | Team | team of horses; team of oxen; team of ducks; team of mules; dog team; sled dog team | Horses or oxen hitched together have this name.
z | Yoke | yoke of oxen | Two oxen under one wooden beam make it.
o | Span | span of mules; span of oxen; span of horses | It is a matched pair of mules in harness.
z | Stud | stud of horses; stud of mares | It is a breeding group of horses as well as a stallion.
z | String | string of horses; string of ponies; string of racehorses | Racing and polo barns count their horses this way.
o | Stable | stable of horses; stable of racehorses | It can mean every horse that one trainer looks after.
z | Harem | harem of horses; harem of seals; harem of mares; harem of elephant seals | One male guards several females in this kind of group.
z | Band | band of horses; band of gorillas; band of mustangs; band of coyotes; band of jays; bachelor band | Wild horses on western range live in one.
z | Kennel | kennel of dogs; kennel of hounds | It is the building and the dogs that live there.
z | Cete | cete of badgers; badger cete | A short, strange badger word that crossword fans know.
z | Romp | romp of otters; otter romp | Playful river otters suit it perfectly.
z | Gang | gang of elk; gang of buffalo; gang of weasels; gang of turkeys | Used for elk long before it meant trouble.
z | Journey | journey of giraffes; giraffe journey | This one is for giraffes on the walk.
z | Parade | parade of elephants; elephant parade | Elephants walking in line call for it.
z | Memory | memory of elephants; elephant memory | It leans on the saying that elephants never forget.
z | Caravan | caravan of camels; camel caravan | Loaded camels cross the desert in one.
z | Train | train of camels; camel train; train of jackdaws | Camels tied nose to tail move like railway cars.
z | Rookery | rookery of penguins; rookery of seals; rookery of herons; rookery of rooks; rookery of albatrosses | It means a crowded breeding site of seals, penguins or rooks.
z | Waddle | waddle of penguins; penguin waddle | Penguins on land earn this newer word.
z | Huddle | huddle of penguins; penguin huddle | Emperor penguins survive the winter this way.
z | Paddling | paddling of ducks; duck paddling | It works for ducks on water.
z | Conspiracy | conspiracy of ravens; conspiracy of lemurs; lemur conspiracy | Ravens and lemurs both seem to be plotting something.
z | Barrel | barrel of monkeys; barrel of apes | The children's game keeps this monkey phrase alive.
z | Town | prairie dog town; town of prairie dogs | Prairie dogs really do live in neighborhoods.
z | Coterie | coterie of prairie dogs | Biologists use it for one prairie dog family inside a town.
z | Squad | squad of squid; squid squad | It is popular because it is fun to say.
o | Squadron | squadron of pelicans; squadron of peccaries; squadron of javelinas | Peccaries and pelicans borrow a military word.
z | Cloud | cloud of bats; cloud of gnats; cloud of insects; cloud of mosquitoes; cloud of butterflies | So many flying insects or bats that they darken the air.
z | Plague | plague of locusts; plague of insects; plague of rats; locust plague | Locusts have carried this word since ancient times.
z | Infestation | infestation of fleas; infestation of rats; infestation of cockroaches | Pest controllers meet this one more than poets do.
o | Intrusion | intrusion of cockroaches; cockroach intrusion | No kitchen has ever invited one.
z | Group | ; group of animals | The plainest answer still turns up in published lists.
z | Brace | brace of ducks; brace of pheasants; brace of grouse | Hunters use it for two birds.
z | Community | community of chimpanzees; chimpanzee community | Primatologists use it for chimps that share a home range.
o | Dule | dule of doves; dole; dole of doves; dole of turtledoves; dole of turtles | The mournful coo of doves is behind it.
o | Pitying | pitying of doves; pitying of turtledoves; piteousness; piteousness of doves | Another sorrowful word for the soft-voiced dove.
o | Kit | kit of pigeons; pigeon kit | Pigeon racers and fanciers use it for birds that fly together.
o | Siege | siege of herons; siege of cranes; siege of bitterns; sege; sedge; sedge of cranes; sedge of herons | Herons stand like soldiers waiting outside a castle.
o | Convocation | convocation of eagles; eagle convocation | A grand word for grand birds.
o | Aerie | aerie of eagles; eyrie; aerie of hawks | It is a high nest that can stand for the birds as well.
o | Boil | boil of hawks | Hawks spinning upward look like bubbling water.
o | Watch | watch of nightingales; nightingale watch | These birds sing through the night, as a guard would.
o | Descent | descent of woodpeckers; descension; descension of woodpeckers | Woodpeckers climb up, yet the word points down.
o | Mutation | mutation of thrushes; mutation of thrush | An old idea said that thrushes changed their legs.
o | Deceit | deceit of lapwings; deceit of plovers | Lapwings fake an injury to draw danger from the nest.
o | Desert | desert of lapwings | A dry-sounding word for a bird of wet fields.
o | Bouquet | bouquet of pheasants; pheasant bouquet | Pheasants bursting into the air look like flowers.
o | Nye | nye of pheasants; nide; nide of pheasants; nide of geese | It comes from an old word for nest.
o | Building | building of rooks | Rooks nest in noisy treetop towns.
o | Clamor | clamour; clamor of rooks; clamour of rooks | Anyone living below a rookery knows the noise.
o | Tiding | tiding of magpies; tidings; tidings of magpies | Magpies are said to bring news, good or bad.
o | Scold | scold of jays; scold of blue jays | Jays shout at everything that moves.
o | Party | party of jays; party of rainbow fish | A cheerful word for jays that stay close together.
o | Gulp | gulp of cormorants; gulp of swallows; cormorant gulp | Cormorants swallow fish whole.
o | Scoop | scoop of pelicans | A pelican's bill works like a fishing net.
o | Pouch | pouch of pelicans | It is named for the stretchy skin under the bill.
o | Covert | cover; cover of coots; covert of coots | Coots like to stay hidden in the reeds.
o | Confusion | confusion of guinea fowl; confusion of wildebeest | Guinea fowl running in all directions explain it.
o | Implausibility | implausibility of gnus; implausibility of wildebeest; implausibility of wildebeests | Gnus look as if they were built from spare parts.
o | Obstinacy | obstinacy of buffalo; buffalo obstinacy; obstinacy of bison | Try to move a buffalo and you will see why.
o | Lamentation | lamentation of swans | It recalls the legend of the swan's last song.
o | Bank | bank of swans | Swans resting on the shore fit it.
o | Plump | plump of geese; plump of ducks; plump of waterfowl; plump of seals | An old word that simply meant a cluster.
o | Badling | badling of ducks; badelynge; badelynge of ducks | A medieval way to say that ducks are paddling.
o | Spring | spring of teal | Teal shoot straight up from the water.
o | Sord | sord of mallards | Mallards taking off have this odd old word.
o | Peep | peep of chickens; peep of chicks | It is simply the sound that chicks make.
o | Clattering | clattering of jackdaws; clattering of choughs | Jackdaws and choughs are nonstop talkers.
o | Chattering | chattering of choughs; chattering of starlings; chattering of magpies | It describes the noise better than the bird.
o | Fall | fall of woodcock; fall of woodcocks | Migrating woodcock seem to drop from the sky overnight.
o | Wisp | wisp of snipe | Snipe vanish over a marsh like a puff of smoke.
o | Host | host of sparrows; host of locusts | Sparrows share this word with angels.
o | Quarrel | quarrel of sparrows; sparrow quarrel | House sparrows bicker enough to earn it.
o | Pace | pace of asses; pace of donkeys; donkey pace | An old donkey word that is rarely heard in a barn.
o | Passel | passel of possums; passel of opossums; passel of hogs | A folksy American word for a good number of possums.
o | Barren | barren of mules; mule barren; barren of hinnies | Mules cannot usually have foals, hence the name.
o | Rake | rake of mules; rake of colts; rake of horses | It has been listed for mules and for young male horses.
o | Rag | rag of colts | Colts look a little scruffy in this old word.
o | Harras | harras of horses; haras | It is linked to the French word for a stud farm.
o | Remuda | remuda of horses; ramuda | Ranch hands pick the day's mount from this herd.
o | Field | field of horses; field of racehorses | All the runners in one race are counted together.
o | Bale | bale of turtles; turtle bale; bale of tortoises | Turtles piled on a log are counted by it.
o | Creep | creep of tortoises; tortoise creep | It suits the speed of a tortoise.
o | Lounge | lounge of lizards; lizard lounge | It is a modern joke that made it onto many lists.
o | Mess | mess of iguanas | Iguana owners cleaning a cage may nod at this word.
o | Generation | generation of vipers | It comes from the King James Bible.
o | Rhumba | rhumba of rattlesnakes; rumba; rattlesnake rhumba; rumba of rattlesnakes; rhumba of snakes | Their shaking tails suggested a dance.
o | Quiver | quiver of cobras; cobra quiver | A nervous word for a snake that rears up.
o | Shrewdness | shrewdness of apes; ape shrewdness | Medieval writers thought that apes were cunning.
o | Flange | flange of baboons; baboon flange | It began as a television comedy joke about baboons and then spread.
o | Congress | congress of baboons; congress of salamanders | Lists give this political word to baboons, and sometimes to salamanders.
o | Maelstrom | maelstrom of salamanders | A whirlpool of a word for a very quiet animal.
o | Wilderness | wilderness of monkeys | Shakespeare wrote this one into The Merchant of Venice.
o | Cartload | cartload of monkeys | A British saying about cleverness keeps it going.
o | Cackle | cackle of hyenas; hyena cackle | It copies the giggling call of spotted hyenas.
o | Embarrassment | embarrassment of pandas; panda embarrassment | Pandas mostly live alone, so any crowd is awkward.
o | Cupboard | cupboard of pandas | A cozy modern coinage for giant pandas.
o | Gaze | gaze of raccoons; raccoon gaze | It suits those bright eyes at the trash can.
o | Nursery | nursery of raccoons | A mother raccoon with her young fits it.
o | Surfeit | surfeit of skunks; skunk surfeit | Even one skunk can feel like too many.
o | Stench | stench of skunks | No explanation is needed after a dog gets sprayed.
o | Scurry | scurry of squirrels; squirrel scurry; scurry of chipmunks | Tree squirrels do little else.
o | Dray | dray of squirrels; drey | It is the leafy nest as well as the squirrels in it.
o | Labor | labor of moles; labour; labour of moles; mole labor | Moles dig all day, and medieval hunters noticed.
o | Down | down of hares; down of rabbits | Soft fur or open hills may lie behind this hare word.
o | Husk | husk of hares; husk of jackrabbits | An old word for hares, spelled huske in some dictionaries.
o | Fluffle | fluffle of rabbits; fluffle of bunnies; bunny fluffle | The internet has taken this fluffy bunny word to heart.
o | Richness | richness of martens; richesse; richesse of martens; richess; richess of martens | Marten fur was a sign of wealth.
o | Sneak | sneak of weasels | Farmers with missing eggs would approve.
o | Singular | singular of boars; singular of boar | A name for many boars that means only one.
o | Drift | drift of pigs; drift of swine; drift of hogs; drift of bees | Tame pigs being herded along gave us this word.
o | Parcel | parcel of hogs; parcel of penguins; parcel of deer | Penguins and hogs both appear under this one.
o | Destruction | destruction of cats; destruction of wildcats | Wild cats, and some house cats, live up to it.
o | Clutter | clutter of cats; clutter of spiders | It is a cousin of clowder and is also used for spiders.
o | Glaring | glaring of cats; cat glaring | Two strange cats in a waiting room show how it began.
o | Pounce | pounce of cats | A lively modern choice for cats at play.
o | Nuisance | nuisance of cats | House cats collect group names as easily as fur.
o | Intrigue | intrigue of kittens | It appears on modern lists for curious kittens.
o | Mute | mute of hounds | Despite the name, it comes from an old French word for a hunting pack.
o | Cry | cry of hounds; cry of dogs | It is named for the noise of hounds on a scent.
o | Cowardice | cowardice of curs | The Book of Saint Albans was not kind to mixed breeds.
o | Couple | couple of hounds; couples | Foxhounds are still counted two at a time.
o | Rangale | rangale of deer; deer rangale | A lost medieval word for a mixed band of deer.
o | Zeal | zeal of zebras; zebra zeal | It keeps the letter z going.
o | Cohort | cohort of zebras | An army word lent to a striped crowd.
o | Wisdom | wisdom of wombats; wombat wisdom | A gentle Australian joke that found its way into the lists.
o | Aurora | aurora of polar bears; polar bear aurora | Northern lights and northern bears go together.
o | Celebration | celebration of polar bears | Polar bears mostly roam alone, so a meeting is worth a party.
o | Gam | gam of whales; gam of sharks; whale gam | Whalers used it when ships met to chat at sea.
o | Blessing | blessing of narwhals; blessing of unicorns; blessing of narwhales; narwhal blessing | The unicorn of the sea has earned a kindly word.
o | Fever | fever of stingrays; fever of rays; stingray fever | It is the listed word for stingrays gliding together.
o | Battery | battery of barracuda; battery of barracudas; barracuda battery | Barracudas and rows of metal guns share it.
o | Run | run of salmon; salmon run; run of fish | Salmon heading home to spawn make one.
o | Glint | glint of goldfish | Goldfish flash as they turn in the light.
o | Troubling | troubling of goldfish | A puzzling word for a very calm pet.
o | Hover | hover of trout; hover of crows | Trout hold still in moving water.
o | Bed | bed of oysters; oyster bed; bed of clams; clam bed; bed of eels; bed of scorpions; mussel bed; bed of snakes | Oysters and clams stay put, so the word is no surprise.
o | Risk | risk of lobsters; risk of lobster | Lobsters and their pinchers make it fitting.
o | Fluther | fluther of jellyfish; jellyfish fluther; smuck; smuck of jellyfish | A softer choice than smack.
o | Escargatoire | escargatoire of snails | A mock French word for snails.
o | Rout | rout of wolves; rout of snails; route; route of wolves | It has been used for wolves since the Middle Ages.
o | Walk | walk of snails; walk of snipe | Snails go nowhere quickly, so the word is gentle teasing.
o | Cornucopia | cornucopia of slugs | A wet vegetable garden can produce one.
o | Kaleidoscope | kaleidoscope of butterflies; butterfly kaleidoscope | Shifting colors on many wings explain it.
o | Flutter | flutter of butterflies; butterfly flutter | It copies the motion of the wings.
o | Rabble | rabble of butterflies; rabble of bees; rabble of gnats | A rough word for such delicate insects.
o | Eclipse | eclipse of moths; moth eclipse | Moths around a lamp can blot out the light.
o | Whisper | whisper of moths; whisper of snipe | Soft wings make almost no noise, and snipe share the word.
o | Loveliness | loveliness of ladybugs; loveliness of ladybirds; ladybug loveliness | Gardeners agree with this ladybug word.
o | Scourge | scourge of mosquitoes; mosquito scourge | Nobody who has camped near a swamp will argue.
o | Horde | horde of gnats; horde of hamsters; horde of gerbils; hoard; horde of rats; horde of mice | Hamsters are solitary, so please do not test it.
o | Grist | grist of bees | A bee word that has nearly vanished.
o | Bike | bike of bees; bike of wasps; bike of hornets | In Scots it means a wild bees' or wasps' nest.
o | Cluster | cluster of spiders; cluster of grasshoppers; cluster of bees | Honey bees make a tight one to keep warm in winter.
o | Venom | venom of spiders | It sounds alarming, though most spiders are harmless to people.
o | Clew | clew of worms; clat; clat of worms; worm clew | Earthworms in a ball gave an old word for thread.
o | Galaxy | galaxy of starfish | A star-shaped animal gets a space-themed name.
o | Roll | roll of armadillos; armadillo roll | Some armadillos can curl into a ball.
o | Bellowing | bellowing of bullfinches | A loud word for a bird with a soft whistle.
o | Fling | fling of dunlins; fling of sandpipers; fling of dunlin | Small shorebirds twist together over the mudflats.
o | Tok | tok of capercaillies | It copies the clicking call of this giant grouse.
o | Bob | bob of seals; bob of sea lions | Heads that pop up in the waves inspired it.
o | Tuxedo | tuxedo of penguins | It is a modern nod to penguin evening wear.
o | Creche | creche of penguins; penguin creche; creche of flamingos | Penguin and flamingo chicks huddle in one while parents fish.
o | Aggregation | aggregation of manatees; manatee aggregation; aggregation of sharks | Scientists use it when manatees collect at warm springs.
o | Stand | stand of flamingos; flamingo stand | Tall pink birds at rest look like a small forest.
z | Bunch | bunch of deer; bunch of worms; bunch of ducks; bunch of animals | An everyday word that old lists give to deer, waterfowl and worms.
z | Crowd | crowd of redwing | A plain word that fits people best but is on some bird lists.
z | Gathering | ; gathering of animals | It says only that animals have come together in one place.
z | Pair | pair of horses; pair of lovebirds | The smallest group there is, used for horses in harness and bonded birds.
z | Lodge | lodge of beavers; lodge of otters; beaver lodge | It is the beavers' home, but some lists use it for the group too.
o | Ballet | ballet of swans | Swan Lake makes this one easy to remember.
o | Flush | flush of mallards; flush of ducks | Hunters flush birds, and mallards got the word as a group name.
o | Suit | sute; suit of mallards; sute of mallards; sute of bloodhounds; sute of hounds | A medieval word given to both mallards and bloodhounds.
o | Flick | flick of hares | It might bring to mind the kick of a hare's back feet.
o | Trace | trace of hares | Tracks in the snow come to mind with this hare word.
o | Hood | hood of snails | Think of the shell worn like a hood.
o | Boogle | boogle of weasels | One of the sillier words offered for weasels.
o | Slaughter | slaughter of iguanas | A strangely violent word for a leaf-eating lizard.
o | Constellation | constellation of starfish | Many stars together make this name for sea stars.
o | Asteroid | asteroid of starfish | Sea stars belong to the class Asteroidea, so the word fits twice.
o | Erst | erst of bees | An old bee word that few beekeepers have ever heard.
o | Dout | dowt; dout of cats; dout of wildcats | A rare old word for wild or house cats.
o | Bamboo | bamboo of pandas | The group is named for its lunch.
o | Cavvy | cavvy of horses; cavvyard | Cowboys in the Great Basin use it for the ranch's saddle horses.
o | Razzle | razzle of zebras | Take the other half of razzle-dazzle for the same stripes.
o | Armoury | armory; armoury of aardvarks; armory of aardvarks | A first-in-the-alphabet animal with a military group name.
o | Throng | throng of angelfish | Lists give this busy word to angelfish.
o | Ball | ball of snakes; ball of garter snakes; mating ball | Garter snakes really do form one when they mate.
o | Slither | slither of snakes | It is named for how a snake moves.
o | Coffle | coffle of donkeys; coffle of asses | An old word for animals fastened together in a line.
o | Corps | corps of giraffes | A military word for a very tall unit.
o | Court | court of kangaroos; kangaroo court; court of kingbirds | It makes a joke out of the phrase kangaroo court.
o | Camp | camp of bats; camp of flying foxes; flying fox camp | Australians use it for the trees where flying foxes roost.
o | Cauldron | cauldron of bats; cauldron of hawks; caldron | Bats pouring from a cave suit this witchy word.
o | Bivouac | bivouac of ants; bivouac of army ants | Army ants build a living nest from their own linked bodies.
o | Conclave | conclave of cardinals | The red bird shares its name with the churchmen who elect a pope.
o | Durante | durante of toucans | It honors Jimmy Durante, a comedian with a famous nose.
o | Delegation | delegation of mongooses | It sounds as if the mongooses have come to talk.
o | Dopping | dopping of goosanders; dopping of mergansers; dopping of sheldrakes | It comes from the way these ducks dip and dive.
o | Paddle | paddle of platypuses; puddle of platypuses; paddle of platypus | Platypuses mostly swim alone, with webbed front feet.
o | Menace | menace of crocodiles | Nobody argues with this word at the riverbank.
o | Draught | draft; draught of fish; draft of fish; draught of salmon | It first meant the fish taken in one pull of the net.
o | Venue | venue of vultures | Another vulture word that varies from list to list.
o | Volt | volt of vultures | A short word for vultures that circles in some lists.
o | Grind | grind of whales; grind of bottlenose whales; grind of blackfish | It comes from the Faroese word for a school of pilot whales.
o | Prowl | prowl of jaguars; prowl of leopards; prowl of pumas | Big cats that hunt at night get this stealthy word.
o | Comedy | comedy of dogs | Life with several dogs explains it.
o | Grumble | grumble of pugs | Pug owners know the noise behind this one.
o | Fleet | fleet of ducks; fleet of bass; fleet of pelicans; fleet of coots | Birds floating in line look like little ships.
o | Knob | knob of waterfowl; knob of pintails; knob of ducks | Dictionaries keep it for a small number of waterfowl.
o | Column | column of ducks; column of ants | A marching word for animals that move in line.
o | Rush | rush of birds; rush of ducks; rush of pochards | One dictionary gives it to birds on migration.
o | Rasp | rasp of guinea fowl; rasp of coots | It copies the harsh call of guinea fowl.
o | Cote | cote of doves | A dovecote is where tame doves live.
o | Chirm | chirm of finches; chirm of goldfinches | An older cousin of charm, meaning a mix of birdsong.
o | Glean | glean of herring | One of the old fishing words for herring.
o | Splendor | splendour; splendour of peacocks; splendor of peafowl | Peacocks could hardly have asked for a better word.
o | Dissimulation | dissimulation of birds | It means hiding the truth, and lists give it to small birds.
o | Improbability | improbability of wildebeest; improbability of gnus | A close partner to implausibility for the odd-looking gnu.
o | Whoop | whoop of gorillas; whoop of chimpanzees | Lists share this noisy word between gorillas and chimps.
o | Fold | fold of sheep; fold of cattle; fold of highland cattle | Highland cattle breeders use it in place of herd.
o | Roost | roost of partridges; roost of bats; roost of fowl | It covers birds or bats that sleep in one spot.
o | Wrack | wrack of rabbits | It is the listed word for young rabbits.
o | Bury | bury of rabbits; berry; berry of rabbits; bury of conies | An old form of the word burrow stands for the rabbits.
o | Earth | earth of foxes; fox earth | It is the fox's den and, on some lists, the foxes too.
o | Turn | turn of turtles | Pulling turtles onto their backs may be behind it.
o | Catch | catch of fish | Fishers count what the net brings up.
o | Hatch | hatch of flies; hatch of mayflies; insect hatch | Fly fishers wait for this burst of new insects.
o | Wing | wing of plovers; wing of butterflies | Plovers in the air are counted by it.
o | Phalanx | phalanx of storks | Storks standing together resemble rows of Greek soldiers.
o | Squabble | squabble of seagulls; squabble of gulls | One dropped French fry shows where this gull word began.
o | Screech | screech of gulls; screech of seagulls | It is loud, like the birds.
o | Chain | chain of bobolinks | It is given to bobolinks, small songbirds of American hayfields.
o | Stare | stare of owls | Forward-facing eyes earn owls this one.
o | Mews | mew of hawks; mew; mews of hawks | A mews is the building where falconers keep their birds.
o | Chine | chine of polecats | A little-known word for wild relatives of the ferret.
o | Ascension | ascension of larks | Skylarks climb high while they sing.
o | Bazaar | bazaar of guillemots; bazaar of falcons; bazaar of peregrines | Crowded sea cliffs are as noisy as a market.
o | Consortium | consortium of crabs; consortium of octopuses | A business word that some lists give to crabs.
o | Flotilla | flotilla of swordfish | It is a small navy for a fish that carries a sword.
o | Armada | armada of newts | A grand naval word for a tiny pond animal.
o | Slumber | slumber of sloths | Modern lists agree that sloths deserve something sleepy.
o | Orchestra | orchestra of crickets | Male crickets play their wings on warm evenings.
o | Audience | audience of squid | It appears on some lists in place of squad.
o | Volery | volary; volery of birds | It can also mean a large birdcage or aviary.
o | Culture | culture of bacteria | Lab staff grow this group on a plate.
o | Farrow | farrow of piglets; farrow of pigs | It is both the birth of a pig litter and the litter itself.
o | Flink | flink of cows | A flink is said to be twelve or more cows.
o | Stubbornness | stubbornness of rhinos; stubbornness of rhinoceroses | Few people would try to change a rhino's mind.
o | Scuttle | scuttle of crabs | It copies the sideways run of a crab.
o | Blush | blush of robins | The red breast explains this robin word.
o | Salon | salon of poodles | All that grooming inspired the poodle version.
o | Conflagration | conflagration of fireflies | Hundreds of tiny lights look like a harmless blaze.
o | Bind | bind of salmon | An old fishing word for salmon.
o | Ubiquity | ubiquity of sparrows | House sparrows do seem to live everywhere.
o | Storytelling | storytelling of ravens; storytelling of crows; storytelling of rooks | Talkative crows and ravens inspired this one.
o | Superpod | superpod of dolphins; super pod; superpod of orcas; megapod | Many pods join up where food is plentiful.
z | Assembly | assembly of animals | A formal word for creatures that have come together.
o | College | college of cardinals | Church cardinals form a college, so the birds got one too.
o | Vatican | vatican of cardinals | Bird lists borrowed the home of the Catholic church for red cardinals.
o | Radiance | radiance of cardinals | Bright red males against snow make sense of this one.
o | Shadow | shadow of jaguars | A black jaguar in dark forest is hard to see.
o | Haul | haul of fish | It names what comes up when the net is pulled in.
o | Take | take of fish | Lists include this short word for fish that have been caught.
o | True love | true love of doves | A Christmas song about two turtle doves may explain it.
o | Cade | cade of herring | It was once a barrel measure for herring.
o | Snuggle | snuggle of sloths | It is an unofficial word that sloth fans enjoy.
o | Kine | kine of cows | This is an old plural of cow that some lists give as a group word.
o | Sawt | sault; sawt of lions; sault of lions | A rare rival to pride that few people have met.
o | Prattle | prattle of parrots | Pet parrots talk all day, so it suits them.
o | Clash | clash of bucks | Bucks lock antlers in the fall, hence the noise.
o | Head | head of cattle; head of pheasants | Ranchers count cattle this way, and one list gives it to pheasants.
o | Hirsel | hirsel of sheep; heft of sheep | A Scottish word for the flock in one shepherd's care.
q | Dazzle | dazzle of zebras; zebra dazzle; dazzle of zebra | All those moving stripes can confuse the eye. The word is a favorite in lists of zebra names.
x | Zoo | aquarium; farm; sanctuary; barn; corral; pasture; coop | That is a place where animals are kept.
x | Kitten | puppy; calf; foal; joey; cub; lamb; piglet; duckling; chick | That is the name of a young animal.
x | Stallion | mare; bull; ram; ewe; sow; gander; cow; buck; doe | That names one animal by its sex.
x | Species | genus; breed; phylum; class; subspecies; kingdom | That is a scientific or breeding category, not a social group.
`),
];
