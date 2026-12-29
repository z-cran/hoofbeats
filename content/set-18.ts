// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set18 = [
  prompt("venomous-animal", "A venomous animal", "It must inject venom by bite, sting, spine or spur. Common or scientific names count.", `
h | Rattlesnake | crotalus; western diamondback; timber rattlesnake; diamondback rattlesnake; sidewinder; mojave rattlesnake; eastern diamondback; rattler; prairie rattlesnake; pygmy rattlesnake; massasauga; rattlesnakes; western diamondback rattlesnake; eastern diamondback rattlesnake; pigmy rattlesnake; diamondback; sistrurus; western rattlesnake; pacific rattlesnake; crotalus atrox; crotalus horridus; mojave green; canebrake rattlesnake; northern pacific rattlesnake; crotalus viridis | The warning buzz makes it the first American answer.
h | Cobra | king cobra; naja; ophiophagus hannah; egyptian cobra; indian cobra; spitting cobra; cobras; ophiophagus; monocled cobra; rinkhals; cape cobra; forest cobra; asp; naja naja; chinese cobra; snouted cobra; mozambique spitting cobra; spectacled cobra; naja haje; hemachatus; ring-necked spitting cobra; water cobra | The hood and the snake charmer are known all over the world.
h | Snake | venomous snake; snakes; pit viper; elapid; poisonous snake; pit vipers; crotalid; serpent; crotalids; viperid; venomous snakes; colubrid; rear-fanged snake; elapids; reptile; venomous reptile | A safe general answer that a species name improves on.
h | Scorpion | bark scorpion; scorpions; deathstalker; emperor scorpion; arizona bark scorpion; centruroides; fat-tailed scorpion; scorpiones; centruroides sculpturatus; death stalker; androctonus; tityus; leiurus; pandinus; indian red scorpion; hottentotta; leiurus quinquestriatus; brazilian yellow scorpion; striped bark scorpion | The curled tail is a symbol of poison in every culture.
h | Spider | spiders; arachnid; venomous spider; wolf spider; mouse spider; white-tailed spider; yellow sac spider; jumping spider; hobo spider; huntsman spider; missulena; trapdoor spider; orb weaver; house spider; garden spider; six-eyed sand spider; cheiracanthium; sicarius; sac spider | Nearly all have venom, though few can hurt a dog.
p | Platypus | duck-billed platypus; ornithorhynchus; duckbill; male platypus; duckbilled platypus; ornithorhynchus anatinus; platypuses; duck-bill platypus | The crowd's clever pick, since only the male's ankle spur stings.
m | Bee | honey bee; bumblebee; honeybee; killer bee; africanized bee; bees; apis; bumble bee; carpenter bee; africanized honey bee; apis mellifera; honey bees; sweat bee; mason bee; bombus; honeybees; giant honey bee | Every summer clinic treats swollen faces, yet bees feel too ordinary.
m | Black widow | black widow spider; redback; redback spider; latrodectus; widow spider; brown widow; red widow; latrodectus mactans; black widows; katipo; button spider; latrodectus hasselti; western black widow; red-back spider | The red hourglass and dark name keep it famous.
m | Brown recluse | brown recluse spider; loxosceles; recluse; recluse spider; violin spider; fiddleback; loxosceles reclusa; fiddleback spider; chilean recluse; brown spider; mediterranean recluse | Blamed for more wounds than it causes.
m | Tarantula | tarantulas; theraphosid; bird-eating spider; goliath birdeater; goliath bird-eating spider; theraphosidae; baboon spider; poecilotheria; mexican redknee; grammostola; mexican red-kneed tarantula; birdeater; rose hair tarantula; goliath bird eater | Big and hairy, but its bite is mild for people.
m | Copperhead | agkistrodon; agkistrodon contortrix; copperheads; southern copperhead; northern copperhead; broad-banded copperhead; eastern copperhead | The snake behind many dog bites in the eastern US.
m | Cottonmouth | water moccasin; cottonmouths; agkistrodon piscivorus; cotton mouth; water mocassin; moccasin; cantil; agkistrodon bilineatus; florida cottonmouth; mocassin | One snake with two names, both common in southern swamps.
m | Coral snake | micrurus; eastern coral snake; coral snakes; arizona coral snake; texas coral snake; micrurus fulvius; micruroides; coralsnake; calliophis; blue coral snake; malayan blue coral snake; asian coral snake; eastern coralsnake | A rhyme about red and yellow bands made it memorable.
m | Black mamba | mamba; green mamba; dendroaspis; mambas; dendroaspis polylepis; eastern green mamba; western green mamba; jamesons mamba | Speed and a deadly name give it an outsized reputation.
m | Viper | adder; european adder; common adder; vipera berus; vipers; horned viper; vipera; european viper; bush viper; nose-horned viper; asp viper; adders; desert horned viper; cerastes; meadow viper; night adder; viperidae; ammodytes; atheris; levantine viper; macrovipera; milos viper; pallas pit viper; causus; common european adder; vipera aspis; vipera ammodytes; berus; false horned viper; ammodytes viper; mountain viper; burmese viper; azemiops; pseudocerastes | Britain's only venomous snake is one, and Africa's biggest too.
m | Box jellyfish | sea wasp; irukandji; irukandji jellyfish; chironex; chironex fleckeri; box jelly; box jellies; cubozoan; cubozoa; carukia barnesi; carybdea; four-handed box jellyfish; malo kingi | Australian beach nets exist because of it.
m | Jellyfish | sea nettle; lions mane jellyfish; jelly; jellies; moon jellyfish; moon jelly; mauve stinger; lion's mane; jelly fish; blue bottle jellyfish; compass jellyfish; barrel jellyfish; scyphozoan; cannonball jellyfish; aurelia; nomura's jellyfish; cyanea; bluefire jellyfish; upside-down jellyfish; cassiopea; chrysaora; medusa; pelagia noctiluca | Everyone has a beach story, though some forget that a sting means venom.
m | Stingray | ray; stingrays; southern stingray; freshwater stingray; eagle ray; dasyatis; round stingray; sting ray; bluntnose stingray; cownose ray; bat ray; river stingray; potamotrygon; blue-spotted stingray; bluespotted stingray; bull ray; round ray; common stingray; ribbontail ray; spotted eagle ray; whiptail stingray | Its tail spine is remembered for the death of Steve Irwin.
m | Stonefish | synanceia; reef stonefish; synanceia verrucosa; stone fish; stonefishes; estuarine stonefish; synanceia horrida; waspfish; velvetfish; stinger fish; bearded ghoul; tasseled scorpionfish; inimicus; devil stinger; fortescue; false stonefish; soldierfish waspfish; sea goblin; demon stinger | The most venomous fish waits unseen for a bare foot.
m | Lionfish | pterois; zebrafish lionfish; red lionfish; lion fish; turkeyfish; firefish; pterois volitans; dwarf lionfish; dendrochirus; common lionfish; lionfishes; devil firefish; pterois miles; butterfly cod | A striped invader of Florida reefs with thirteen dorsal needles.
m | Gila monster | heloderma suspectum; heloderma; gila; gila monsters; banded gila monster; reticulate gila monster | The American desert lizard whose spit led to a diabetes drug.
m | Komodo dragon | varanus komodoensis; komodo; komodo monitor; komodo dragons; komodos; komodo monitor lizard | Long blamed on dirty teeth, its bite was shown to carry venom.
m | Blue-ringed octopus | hapalochlaena; blue ring octopus; greater blue-ringed octopus; southern blue-ringed octopus; hapalochlaena lunulata; lesser blue-ringed octopus | A golf-ball-sized killer shown on every deadly animals list.
m | Cone snail | cone shell; conus; cone snails; geographic cone; conus geographus; geography cone; conidae; geographer cone; textile cone; marbled cone; cigarette snail; cloth of gold cone; conus textile; geography cone snail; auger snail; turrid; terebrid; conus magus; terebra | A slow snail with a harpoon that also gave us a pain drug.
m | Wandering spider | brazilian wandering spider; banana spider; phoneutria; armed spider; wandering spiders; phoneutria nigriventer | It turns up in banana shipments and in many scary headlines.
m | Fire ant | solenopsis; fire ants; red imported fire ant; tropical fire ant; solenopsis invicta; imported fire ant | Its burning blisters are a daily fact of life in the South.
m | Ant | ants; bullet ant; bull ant; jack jumper ant; harvester ant; bulldog ant; paraponera; army ant; myrmecia; pogonomyrmex; jack jumper; bullet ants; inchman; maricopa harvester ant; trap-jaw ant; acacia ant; little fire ant; twig ant; inch ant; paraponera clavata | Many sting, but their size makes people overlook them.
m | Puff adder | bitis arietans; puff adders | Africa's quick-tempered sit-and-wait snake is behind many serious bites.
m | Wasp | hornet; yellow jacket; yellowjacket; paper wasp; asian giant hornet; murder hornet; wasps; hornets; tarantula hawk; velvet ant; cow killer; vespula; bald-faced hornet; vespa; yellow jackets; european hornet; vespa mandarinia; mud dauber; parasitoid wasp; cicada killer; polistes; ichneumon wasp; asian hornet; parasitic wasp; european wasp; mutillid; jewel wasp; northern giant hornet; warrior wasp; sand wasp | It can sting again and again, unlike the honey bee.
z | Taipan | inland taipan; coastal taipan; oxyuranus; fierce snake; taipans; oxyuranus microlepidotus; oxyuranus scutellatus; western taipan; central ranges taipan; small-scaled snake | Drop for drop, the strongest land snake venom belongs to one of these.
z | Brown snake | eastern brown snake; pseudonaja; western brown snake; common brown snake; gwardar; dugite; pseudonaja textilis; eastern brown; speckled brown snake | Australian vets treat its bites in dogs and cats every warm season.
z | Tiger snake | notechis; copperhead snake australian; notechis scutatus; tiger snakes; black tiger snake | Another Australian elapid that dogs corner in the yard.
z | Krait | banded krait; bungarus; common krait; kraits; many-banded krait; blue krait; malayan krait; bungarus fasciatus; bungarus multicinctus; bungarus caeruleus; indian krait; sri lankan krait | A quiet night biter known to South Asia and Kipling readers.
z | Sea snake | yellow-bellied sea snake; sea krait; hydrophis; laticauda; sea snakes; olive sea snake; sea kraits; banded sea krait; beaked sea snake; yellow-lipped sea krait; dubois sea snake; pelamis; hydrophis platurus; belchers sea snake; colubrine sea krait; aipysurus; faint-banded sea snake; coral reef snake | Divers meet it, and land people forget that snakes live at sea.
z | Fer-de-lance | bothrops; lancehead; terciopelo; golden lancehead; jararaca; lanceheads; common lancehead; bothrops asper; bothrops atrox; jararacussu; barba amarilla; urutu; bothriopsis; bothrops insularis; mapepire | The leading cause of serious snakebite in Latin America.
z | Mexican beaded lizard | beaded lizard; heloderma horridum; guatemalan beaded lizard; beaded lizards; rio fuerte beaded lizard; heloderma charlesbogerti; chiapan beaded lizard | The Gila monster's bigger, plainer cousin.
z | Portuguese man o' war | bluebottle; physalia; portuguese man of war; man of war; siphonophore; man o war; blue bottle; physalia physalis; bluebottle jellyfish; pacific man o' war; bluebottles; siphonophores | It looks like a jellyfish but is a floating colony.
z | Sea urchin | urchin; flower urchin; fire urchin; toxopneustes; sea urchins; diadema; urchins; long-spined sea urchin; asthenosoma; flower sea urchin; tripneustes; collector urchin; long-spined urchin; echinothuriid | Spines and tiny jaws deliver venom in some species.
z | Scorpionfish | sculpin; rockfish; scorpaena; california scorpionfish; scorpion fish; spotted scorpionfish; scorpionfishes; leaf scorpionfish; rascasse; redfish; rhinopias; weedy scorpionfish; bocaccio; sebastes; gurnard perch; ocean perch; scorpaenidae; stingfish; lumpfish scorpion; plumed scorpionfish; red rock cod; rockfishes; red scorpionfish | Anglers in California know the jab, though diners like the fillet.
z | Weever | weever fish; greater weever; lesser weever; weeverfish; trachinus; weevers; echiichthys; trachinus draco; echiichthys vipera; lesser weever fish; greater weever fish | Paddling Britons step on it at low tide.
z | Catfish | stinging catfish; striped eel catfish; plotosus; madtom; eel-tail catfish; catfishes; channel catfish; pictus catfish; eel catfish; hardhead catfish; bullhead; heteropneustes; asian stinging catfish; ictalurid; coral catfish; noturus; brown bullhead; striped catfish; tadpole madtom; brindled madtom; heteropneustes fossilis; blue catfish; sea catfish; gafftopsail catfish; walking catfish; plotosus lineatus; eeltail catfish; corydoras | Fishermen swear at the spines without knowing they carry venom.
z | Centipede | giant centipede; scolopendra; house centipede; centipedes; giant desert centipede; vietnamese centipede; amazonian giant centipede; scutigera; scolopendra gigantea; stone centipede; chilopoda; chilopod; peruvian giant centipede; giant red-headed centipede; lithobius; scolopendra subspinipes; red-headed centipede; vietnamese giant centipede; chinese red-headed centipede | It bites with claw-like legs instead of jaws.
z | Shrew | short-tailed shrew; northern short-tailed shrew; water shrew; blarina; eurasian water shrew; blarina brevicauda; shrews; mediterranean water shrew; blarina carolinensis; neomys; southern short-tailed shrew; neomys fodiens; american short-tailed shrew; elliot's short-tailed shrew; southern water shrew | A venomous mammal may be living in your compost heap.
z | Solenodon | hispaniolan solenodon; cuban solenodon; solenodons; solenodon paradoxus; atopogale; haitian solenodon; almiqui; solenodon cubanus; solenodontidae | It injects venom through grooved teeth, and lives on only two islands.
z | Caterpillar | puss caterpillar; saddleback caterpillar; lonomia; io moth caterpillar; asp caterpillar; processionary caterpillar; flannel moth caterpillar; caterpillars; megalopyge opercularis; southern flannel moth; saddleback; slug caterpillar; megalopyge; venomous caterpillar; pine processionary caterpillar; tree asp; oak processionary caterpillar; lonomia obliqua; giant silkworm moth; stinging caterpillar; hag moth caterpillar; buck moth caterpillar; io moth; acharia; flannel moth; assassin caterpillar; saddleback moth caterpillar; gypsy moth caterpillar; stinging rose caterpillar; pine processionary moth; brown-tail moth; browntail moth; buck moth; thaumetopoea; limacodid; moth; moth caterpillar; monkey slug | Hollow hairs do the stinging, and one Brazilian kind can kill.
z | Monitor lizard | lace monitor; perentie; varanus; goanna; earless monitor; lanthanotus; earless monitor lizard; earless monitors; nile monitor; monitor; savannah monitor; varanid; water monitor; crocodile monitor; asian water monitor; borneo earless monitor; monitor lizards; borneo monitor | The Komodo dragon's smaller cousins have similar mouth glands.
z | Venomous lizard | lizard; lizards; helodermatid; alligator lizard; anguid lizard; toxicofera; venomous lizards | A broad answer, since naming the species shows more.
z | False widow | steatoda; noble false widow; false widow spider; steatoda nobilis; cupboard spider | British newspapers panic about it nearly every autumn.
z | Gaboon viper | bitis gabonica; gaboon adder; rhinoceros viper; bitis; rhino viper; gaboon vipers; bitis nasicornis; berg adder; horned adder; bitis rhinoceros | It has the longest fangs of any snake.
z | Russell's viper | daboia; daboia russelii; eastern russells viper; palestine viper; daboia siamensis | Rice farmers in South Asia fear this one most.
z | Saw-scaled viper | echis; carpet viper; echis carinatus; echis ocellatus | Small and quick, it rubs its scales to make a sizzling warning.
z | Death adder | acanthophis; common death adder; northern death adder; death adders; desert death adder | An Australian relative of cobras that only looks like a viper.
z | Mulga snake | king brown snake; king brown; pseudechis australis; king brown snakes | The king brown is really a black snake, a naming trap.
z | Red-bellied black snake | black snake; pseudechis; blue-bellied black snake; collett's snake; collets snake; papuan black snake; spotted black snake; pseudechis porphyriacus | Eastern Australian dogs meet it near creeks and frog ponds.
z | Australian copperhead | austrelaps; lowland copperhead; pygmy copperhead; highland copperhead | It shares a name with the American pit viper but not a family.
z | Rough-scaled snake | tropidechis; clarence river snake; broad-headed snake; hoplocephalus; stephens banded snake; small-eyed snake; whip snake; yellow-faced whip snake; bandy-bandy; pale-headed snake | Lesser Australian elapids that locals know and tourists do not.
z | Bushmaster | lachesis; south american bushmaster; bushmasters; lachesis muta | The longest viper in the Americas lays eggs, unlike its relatives.
z | Eyelash viper | palm pit viper; bothriechis; eyelash pit viper; hognosed pit viper; jumping pit viper; hognose pit viper; atropoides; porthidium; bothriechis schlegelii; palm viper | Bright yellow with scales like lashes, it is a zoo favorite.
z | Tiger keelback | yamakagashi; rhabdophis; red-necked keelback; rhabdophis tigrinus; keelback | It borrows toad poison for its neck and has its own venom in the bite.
z | Brown tree snake | boiga; mangrove snake; boiga irregularis; cat snake; gold-ringed cat snake; cat-eyed snake | It wiped out most of Guam's forest birds, and its mild venom gets less notice.
z | Hognose snake | heterodon; western hognose; western hognose snake; eastern hognose snake; eastern hognose; hognose; hog-nosed snake | A common pet with mild venom that surprises its keepers.
z | Vine snake | twig snake; thelotornis; ahaetulla; asian vine snake; green vine snake; twig snakes; oxybelis; vine snakes | As thin as a twig, one African kind has killed people.
z | False water cobra | hydrodynastes; hydrodynastes gigas; mussurana; clelia; philodryas; green parrot snake; parrot snake; leptophis; phalotris | It spreads a hood without being a cobra.
z | Garter snake | ringneck snake; night snake; lyre snake; ring-necked snake; thamnophis; garter snakes | A garden snake with weak venom, harmless enough to fool everyone.
z | Montpellier snake | malpolon; sand racer; sand snake; psammophis; homalopsid; malpolon monspessulanus | Southern Europe's rear-fanged snake seldom bites deep enough to matter.
z | Boomslang | dispholidus; dispholidus typus; boomslangs | Thought harmless until its bite killed a snake expert who took notes.
z | Mamushi | gloydius; siberian pit viper; japanese pit viper; gloydius blomhoffii | Japan's best-known biter also ends up in bottles of liquor.
z | Malayan pit viper | calloselasma; calloselasma rhodostoma | Its venom gave doctors a clot-preventing drug.
z | Temple viper | waglers pit viper; tropidolaemus; tropidolaemus wagleri | Dozens rest in a Malaysian temple among the visitors.
z | Hundred-pace viper | deinagkistrodon; chinese moccasin; five-pace viper; sharp-nosed viper; hundred pacer; sharp-nosed pit viper; hundred pace snake | The legend says how far a victim can walk.
z | Hump-nosed viper | hypnale; hump-nosed pit viper; mangshan pit viper; himalayan pit viper; ovophis; protobothrops mangshanensis | Sri Lankan garden workers know this small, upturned snout.
z | Green pit viper | trimeresurus; white-lipped pit viper; bamboo viper; asian pit viper; bamboo pit viper; popes pit viper; mangrove pit viper; green pit vipers | It hides in leaves across Asia, and many species look the same.
z | Habu | protobothrops; okinawan habu; protobothrops flavoviridis; habu snake | Okinawa released mongooses against it, with poor results.
z | Octopus | common octopus; octopuses; giant pacific octopus; octopi; octopods; mimic octopus | Most kinds bite with toxic saliva, but only one is famous for it.
z | Anemone | sea anemone; anemones; sea anemones; snakelocks anemone; bubble-tip anemone; hells fire anemone; actinia; beadlet anemone; sea wasp anemone; anthozoan | Clownfish hide in it safely, which makes people forget that it stings.
z | Fire coral | coral; corals; coral polyp; millepora; fire corals; stony coral; soft coral; sea pen; sea fan; zoanthid | Divers who brush it learn that it is a stinger and not a rock.
z | Cnidarian | cnidarians; cnidaria | The group name for jellyfish and kin, all armed with stinging cells.
z | Crown-of-thorns starfish | acanthaster; crown of thorns; acanthaster planci; crown-of-thorns sea star; starfish; sea star | The coral-eating pest has spines that hurt for hours.
z | Toadfish | oyster toadfish; venomous toadfish; batrachoididae; thalassophryne; toadfishes | Brazilian waders get hurt by hollow spines, much like snake fangs.
z | Stargazer | stargazer fish; stargazers; uranoscopus | Buried in sand, it has venomous spines and can shock as well.
z | Rabbitfish | spinefoot; siganus; foxface; foxface rabbitfish; rabbit fish; siganid; rabbitfishes | Aquarium shops sell it with a warning about its fins.
z | Surgeonfish | tang; blue tang; surgeonfishes; yellow tang; acanthurus; doctorfish; unicornfish; tangs | A blade by the tail cuts, and some kinds add venom.
z | Chimaera | ratfish; spotted ratfish; ghost shark; elephant fish; rat fish; chimera; ghost shark chimaera; elephant shark; chimaeras | A deep-sea shark relative has one venomous spine on its back.
z | Fang blenny | blenny; saber-toothed blenny; sabre-toothed blenny; meiacanthus; poison-fang blenny; blennies; fangblenny; venomous blenny; forktail blenny | A finger-sized fish whose bite carries opioid-like chemicals.
z | Spiny dogfish | dogfish; squalus; squalus acanthias; dogfish shark; piked dogfish; spurdog; shark; spiny dogfishes; mud shark | A small shark with a stinging spine surprises most quiz players.
z | Venomous fish | fish | Thousands of species qualify, so a named one makes the better answer.
z | Giant water bug | water scorpion; giant water bugs; toe biter; water bug; belostomatid; lethocerus; belostomatidae; backswimmer; notonecta | Swimmers nicknamed it toe-biter for good reason.
z | Assassin bug | wheel bug; assassin bugs; reduviid; reduviidae; masked hunter; ambush bug; true bug; predatory bug | It injects a liquefying mix into prey, an insect story few recall.
z | Mole | european mole; talpa; moles; talpa europaea; common mole | It bites earthworms to store them alive and still.
z | Vampire bat | common vampire bat; desmodus; vampire bats; desmodus rotundus; hairy-legged vampire bat; white-winged vampire bat; desmodontinae; bat; bats | Its saliva keeps blood flowing, which counts as venom to many biologists.
z | Insect | insects; venomous insect; stinging insect; bug | A huge group, but only the stingers and stabbers qualify.
o | Funnel-web spider | sydney funnel-web spider; atrax; hadronyche; funnel web; sydney funnel web; atrax robustus; tree funnel-web spider; blue mountains funnel-web spider; funnel-web tarantula; northern tree funnel-web spider; australian funnel-web spider | A Sydney legend that kills people but spares most pets.
o | Squid | cuttlefish; humboldt squid; flamboyant cuttlefish; cephalopod; squids; pfeffers flamboyant cuttlefish; pyjama squid; striped pyjama squid; vampire squid; cephalopods; bobtail squid; common cuttlefish; metasepia; metasepia pfefferi; dumpling squid; giant squid | Studies suggest that most of these relatives share venomous spit.
o | Venomous frog | brunos casque-headed frog; greenings frog; casque-headed frog; aparasphenodon; corythomantis; corythomantis greeningi; frog; aparasphenodon brunoi; helmeted frog; venomous frogs; bruno frog | Two Brazilian frogs jab with spiny heads, news from 2015.
o | Remipede | xibalbanus; speleonectes; xibalbanus tulumensis; remipedes; crustacean; speleonectes tulumensis; cave crustacean; remipedia | The first venomous crustacean came from Mexican underwater caves.
o | Sea slug | blue dragon; glaucus; nudibranch; glaucus atlanticus; blue sea dragon; blue glaucus; sea swallow; blue sea slug; nudibranchs; sea slugs; aeolid nudibranch; blue angel sea slug | It steals stinging cells from its prey and uses them itself.
o | Pseudoscorpion | book scorpion; pseudoscorpions; chelifer; false scorpion; chelifer cancroides; pseudo scorpion | A tiny house guest with venom in its pincers, harmless to people.
o | Tick | paralysis tick; ticks; ixodes holocyclus; australian paralysis tick | Some scientists count toxic tick saliva as venom, a view most players miss.
o | Cellar spider | daddy longlegs spider; daddy longlegs; daddy long legs; pholcus; pholcidae | Its bite is weak, despite the playground rumor about deadly venom.
o | Stiletto snake | mole viper; atractaspis; burrowing asp; bibrons stiletto snake; stiletto snakes; side-stabbing snake | It stabs sideways without opening its mouth, so no grip is safe.
o | Hydra | hydroid; hydroids; hydrozoan; stinging hydroid; hydras; freshwater hydra; hydrozoa; fern hydroid | A pond-water speck with real stinging cells, seen in biology class.
o | Myxozoan | myxozoa | Tiny fish parasites still carry the stinging cells of jellyfish ancestors.
o | Horn shark | bullhead shark; port jackson shark; heterodontus | A sleepy bottom shark with a spine before each back fin.
o | Scat | scats; scatophagus; spotted scat | Brackish tank keepers find out when the fins prick them.
o | Leatherjacket fish | leatherjacket; queenfish; leatherjack; scomberoides; talang queenfish | Fishermen feel burning from its small fin spines.
o | Kissing bug | triatomine; triatoma; kissing bugs; cone-nose bug; conenose | Known for spreading Chagas disease, while its numbing saliva gets less notice.
o | Robber fly | robber flies; asilid; asilidae | A flying hunter that stabs other insects in midair.
o | Antlion | antlion larva; ant lion; lacewing larva; antlions; firefly larva; diving beetle larva | Its larva waits in a sand pit with hollow jaws.
o | Ringed caecilian | caecilian; caecilians; siphonops; siphonops annulatus | This legless amphibian was found in 2020 to have venom-like glands by its teeth.
o | Sharp-ribbed newt | iberian ribbed newt; ribbed newt; spanish ribbed newt; crocodile newt; pleurodeles; pleurodeles waltl; echinotriton; tylototriton; iberian newt; spanish newt; gallipato | It pushes its own ribs through poisoned skin.
o | Bloodworm | glycera; marine worm; bloodworms; glycera dibranchiata; polychaete; polychaete worm; blood worm; annelid | Bait diggers in Maine know its copper-tipped bite.
o | Fireworm | bearded fireworm; bristle worm; hermodice; bristleworm; bristle worms; hermodice carunculata; bristleworms; fire worm; fireworms | Its white bristles break off in fingers and burn for hours.
o | Ribbon worm | nemertean; nemertea; ribbon worms; nemerteans; bootlace worm; lineus | Some shoot a barbed snout, and one can stretch longer than a whale.
o | Arrow worm | chaetognath; arrow worms; chaetognatha | A glassy plankton hunter that uses pufferfish-type poison.
o | Leech | leeches; medicinal leech; hirudo; hirudo medicinalis | Its saliva stops clotting, and some scientists class that as venom.
o | Venomous mammal | mammal; mammals | So few mammals have venom that the group itself is trivia.
q | Slow loris | loris; nycticebus; slow lorises; pygmy slow loris; sunda slow loris; javan slow loris; bengal slow loris; lorises; pygmy loris; nycticebus coucang; greater slow loris; bornean slow loris; nycticebus javanicus; xanthonycticebus; nycticebus pygmaeus | This big-eyed primate licks a gland on its arm and mixes the secretion with saliva. Then its bite is toxic.
x | Poison dart frog | cane toad; pufferfish; toad; poison frog; poisonous frog; bufo toad; dart frog; rough-skinned newt; blowfish; hooded pitohui; fugu; golden poison frog; puffer fish; monarch butterfly; colorado river toad; blister beetle; monarch; pitohui; dendrobates; phyllobates; golden dart frog; puffer; rhinella; poison arrow frog; boxfish | It is poisonous, not venomous. It has no way to inject its toxin.
x | Bearded dragon | pogona; iguana; green iguana; iguanas; bearded dragons; central bearded dragon | Venom-like proteins occur in its mouth, but it is not known to inject venom.
x | Hedgehog | porcupine; skunk; echidna; crested rat; opossum; porcupines; hedgehogs; african crested rat; skunks; spiny anteater | It has other defenses, but it does not make and inject venom.
x | Python | boa constrictor; ball python; king snake; corn snake; anaconda; milk snake; rat snake; boa; gopher snake; bull snake; kingsnake; milksnake; burmese python; green anaconda; bullsnake; pythons; boas; reticulated python; black rat snake; carpet python; scarlet kingsnake | That snake has no venomous bite.
x | Millipede | camel spider; vinegaroon; solifuge; whip scorpion; harvestman; millipedes; wind scorpion; butterfly; earwig; cockroach; cricket; grasshopper; cicada; praying mantis; dragonfly; crane fly; ladybug | It has no venom to inject, although some of these bite, pinch or ooze.
`),
  prompt("dog-sudden-collapse", "A cause of sudden collapse in dogs", "Weakness, fainting or falling over without warning, whether or not the dog loses consciousness. Pathogens and toxins count.", `
h | Heart disease | cardiac disease; heart failure; congestive heart failure; CHF; heart attack; cardiovascular disease; cardiac failure; cardiogenic shock; heart problem; cardiac; cardiac syncope; structural heart disease; cardiac arrest; asystole; mi; myocardial infarction; cvd | The first thought when a dog drops without warning.
h | Hemoabdomen | ruptured splenic mass; splenic rupture; ruptured spleen; bleeding splenic tumor; bleeding splenic mass; internal bleeding; splenic tumor; splenic mass; hemoperitoneum; abdominal bleeding; bleeding tumor; ruptured tumor; intra-abdominal hemorrhage; spleen tumor | An old large dog with white gums makes emergency staff reach for the ultrasound.
h | Seizure | seizures; epilepsy; idiopathic epilepsy; convulsion; status epilepticus; fit; grand mal seizure; focal seizure; seizure disorder; epileptic; structural epilepsy; cluster seizures | Owners often cannot tell a fit from a faint, so both come up together.
h | Hypoglycemia | low blood sugar; low glucose; low blood glucose; juvenile hypoglycemia; insulin overdose; hypoglycemic crisis; toy breed hypoglycemia; hunting dog hypoglycemia | Tiny puppies and overdosed diabetic dogs make low sugar an early guess.
p | Pericardial effusion | cardiac tamponade; tamponade; fluid around the heart; pericardial tamponade; idiopathic pericarditis; pericarditis; hemorrhagic pericardial effusion; pericardial bleeding | The favorite clever answer, since draining the sac can revive the dog on the table.
m | Hemangiosarcoma | HSA; splenic hemangiosarcoma; right atrial hemangiosarcoma; cardiac hemangiosarcoma; right atrial mass; ruptured hemangiosarcoma | The tumor behind many sudden bleeds, though some people say spleen first.
m | Arrhythmia | arrhythmias; abnormal heart rhythm; dysrhythmia; ventricular tachycardia; VT; v-tach; cardiac arrhythmia; ventricular arrhythmia; irregular heartbeat; bradycardia; tachycardia; bradyarrhythmia; tachyarrhythmia; ventricular premature complexes; VPCs; ventricular fibrillation; ventricular arrhythmias; ventricular tachyarrhythmia; vfib; v-fib; long qt; long qt syndrome; torsades; torsades de pointes | The heart may look normal, so the rhythm is a second thought after heart disease.
m | Syncope | fainting; vasovagal syncope; vasovagal; neurocardiogenic syncope; faint; reflex syncope; vagal syncope; situational syncope; neurally mediated syncope; vasovagal reflex; carotid sinus syndrome; tight collar; vagal; vagal episode; fainting episode; syncopal episode | More a description than a cause, but clinicians use it as a diagnosis.
m | Heat stroke | heatstroke; hyperthermia; overheating; heat exhaustion; heat stress; heat; exertional heat stroke; heat illness | Summer walks with flat-faced dogs keep it in every clinic's mind.
m | Exercise-induced collapse | EIC; DNM1; exercise induced collapse syndrome; dynamin-related collapse; exercise-induced weakness; exercise intolerance | A Labrador that wobbles after retrieving has a known gene fault.
m | Gastric dilatation-volvulus | GDV; bloat; twisted stomach; gastric torsion; stomach torsion; gastric dilatation; gastric volvulus; gastric dilation volvulus; gastric dilatation and volvulus | Retching and a tight belly usually shout first, before the dog goes down.
m | Addison's disease | hypoadrenocorticism; addisonian crisis; addisons; adrenal insufficiency; glucocorticoid deficiency; mineralocorticoid deficiency; hyperkalemia; adrenal crisis | The great pretender appears on almost every exam list for weakness.
m | Shock | hypovolemic shock; hypovolemia; hypotension; low blood pressure; circulatory shock; hemorrhagic shock; distributive shock; obstructive shock; circulatory collapse; cardiovascular collapse; low bp | The final common pathway of many answers here, so it feels too general.
m | Anaphylaxis | allergic reaction; anaphylactic shock; bee sting; insect sting; vaccine reaction; anaphylactic reaction; acute allergic reaction; hypersensitivity reaction; wasp sting | A sting or vaccine minutes earlier is the clue, though hives are not always seen.
m | Trauma | hit by car; HBC; injury; blunt trauma; fall; polytrauma; road traffic accident; car accident; concussion; head trauma; gun shot; gunshot | People may skip it, since the cause is often plain to see.
m | Anemia | severe anemia; blood loss; hemorrhage; IMHA; immune-mediated hemolytic anemia; AIHA; bleeding; hemolytic anemia; low red blood cells; hemolysis; acute blood loss; blood loss anemia | Pale gums point here, though the dog has often been weak for days.
m | Dilated cardiomyopathy | DCM; cardiomyopathy; doberman cardiomyopathy; occult DCM; taurine deficiency; diet-associated DCM | Dobermans may faint before anyone knows their hearts are large.
m | Arrhythmogenic right ventricular cardiomyopathy | ARVC; boxer cardiomyopathy; boxer dog cardiomyopathy; arrhythmogenic cardiomyopathy | The fainting Boxer is so typical that the breed names the disease.
m | Toxin exposure | toxins; toxin; poison; poisoning; toxicosis; intoxication; drug ingestion; toxicity; ethylene glycol; antifreeze; mushroom; mushroom poisoning; sago palm; grapes | A broad answer that covers everything from stimulants to yard chemicals.
m | Rodenticide toxicosis | rat poison; anticoagulant rodenticide; brodifacoum; rodenticide; warfarin; vitamin K deficiency; anticoagulant toxicosis; rat bait | Hidden bleeding days after eating bait can drop a dog that seemed well.
m | Laryngeal paralysis | lar par; geriatric onset laryngeal paralysis polyneuropathy; GOLPP; laryngeal collapse; laryngeal obstruction | The old, noisy Labrador on a warm day is the one to picture.
m | Vestibular disease | idiopathic vestibular disease; old dog vestibular; old dog vestibular disease; vestibular syndrome; geriatric vestibular disease; loss of balance; vertigo; peripheral vestibular disease; inner ear infection; otitis interna | Owners report a stroke, but the tilted head and flicking eyes explain it.
z | Myasthenia gravis | MG; acquired myasthenia gravis; myasthenia; fulminant myasthenia gravis; congenital myasthenia gravis | Strength fades with exercise and returns with rest, a finer neuromuscular clue.
z | Intervertebral disc disease | IVDD; disc herniation; slipped disc; intervertebral disk disease; disc extrusion; herniated disc; disk disease; intervertebral disc extrusion; disc disease; back problem; spinal cord compression; ruptured disc; cervical disc | Dachshunds lose the back legs suddenly, but the dog stays wide awake.
z | Fibrocartilaginous embolism | FCE; spinal stroke; fibrocartilaginous embolic myelopathy; spinal cord infarct; FCEM; ischemic myelopathy | A yelp in mid-game and then no pain is the odd history.
z | Sick sinus syndrome | SSS; sinus arrest; sinus node dysfunction; bradycardia-tachycardia syndrome; tachy-brady syndrome; sinus pause; sinoatrial arrest; sinus node disease | Miniature Schnauzers are the breed to know for this pausing pacemaker.
z | Heart block | third-degree AV block; atrioventricular block; AV block; complete heart block; second-degree AV block; third degree heart block; high-grade AV block; 3rd degree AV block | A slow, steady pulse is the hint, and a pacemaker is the famous fix.
z | Atrial fibrillation | afib; AF; lone atrial fibrillation | Giant breeds get it, though it more often causes tiredness than a faint.
z | Heartworm disease | heartworm; heartworms; caval syndrome; dirofilaria; dirofilariasis; dirofilaria immitis; vena cava syndrome | Dogs with a heavy load can crash suddenly with dark red urine.
z | Pulmonary hypertension | high pulmonary pressure; cor pulmonale; PH; pulmonary arterial hypertension | Fainting on excitement is a leading clue that vets find with an echo.
z | Subaortic stenosis | SAS; aortic stenosis; subvalvular aortic stenosis | Newfoundlands and Golden Retrievers can faint or die young from it.
z | Pulmonic stenosis | pulmonary stenosis; pulmonary valve stenosis | Bulldogs and terriers are typical, but most cases are found as a murmur first.
z | Congenital heart defect | congenital heart disease; tetralogy of fallot; patent ductus arteriosus; PDA; ventricular septal defect; VSD; right to left shunt; eisenmenger syndrome; reverse PDA; tricuspid dysplasia; mitral dysplasia; atrial septal defect; tetralogy | Blue gums in a young dog that folds during play suggest this group.
z | Mitral valve disease | degenerative mitral valve disease; MMVD; myxomatous mitral valve disease; valve disease; mitral regurgitation; chordae tendineae rupture; ruptured chordae tendineae; endocardiosis; valvular heart disease; left atrial rupture; left atrial tear; ruptured chordae; mvd; chordae rupture | Little old dogs cough for years before a torn string brings them down.
z | Endocarditis | infective endocarditis; bacterial endocarditis; vegetative endocarditis; valve infection | An infected valve is uncommon, and fever with a new murmur is the clue.
z | Heart tumor | heart base tumor; chemodectoma; cardiac tumor; cardiac neoplasia; aortic body tumor; heart base mass; mesothelioma; cardiac mass | Flat-faced breeds get the slow-growing kind that leaks fluid around the heart.
z | Cancer | neoplasia; tumor; metastatic cancer; malignancy; neoplasm; lymphoma; leukemia; liver tumor; hepatocellular carcinoma; tumor rupture | True in many cases, but the tumor's name makes a stronger answer.
z | Insulinoma | pancreatic tumor; islet cell tumor; beta cell tumor; insulin-secreting tumor; pancreatic beta cell tumor; hyperinsulinism; islet cell carcinoma | A pancreas tumor lowers sugar in middle-aged dogs, one step past hypoglycemia.
z | Xylitol toxicosis | xylitol; sugarless gum; sugar-free gum; birch sugar | Sugar-free gum can crash blood sugar, but people file it under toxins.
z | Pulmonary thromboembolism | PTE; pulmonary embolism; blood clot; thromboembolism; PE; lung clot; blood clots; thrombosis; embolism; embolus | It strikes dogs already ill, and proof is hard to get.
z | Respiratory failure | severe respiratory disease; hypoxia; low oxygen; hypoxemia; respiratory distress; dyspnea; lung disease; respiratory disease; asphyxia; pulmonary fibrosis; bronchitis | Most of these dogs struggle to breathe first, so the collapse is less of a surprise.
z | Airway obstruction | choking; upper airway obstruction; foreign body; tracheal foreign body; ball in the throat; suffocation; strangulation; airway foreign body; laryngeal foreign body | A tennis ball stuck at the back of the throat can drop a dog in a minute.
z | Tracheal collapse | collapsing trachea; collapsed trachea; tracheal stenosis; hypoplastic trachea | The word collapse is in the name, yet it takes a severe case to faint.
z | Brachycephalic airway syndrome | BOAS; brachycephalic obstructive airway syndrome; BAS; brachycephalic syndrome; elongated soft palate; brachycephalic airway disease; stenotic nares | Bulldogs pass out in heat or excitement, though heat takes the blame.
z | Pneumothorax | collapsed lung; tension pneumothorax; spontaneous pneumothorax; ruptured bulla; pulmonary bulla | Ruptured air pockets in the lung can strike a healthy-looking husky.
z | Coughing | cough syncope; tussive syncope; cough drop; severe coughing; post-tussive syncope; cough drop syndrome; tussive; swallowing syncope | A coughing fit can cut blood flow to the brain, a trigger owners describe well.
z | Sepsis | septic shock; septic peritonitis; peritonitis; SIRS; pyometra; septicemia; systemic infection; bacteremia; infection; toxic shock; toxic shock syndrome; endotoxemia | Infected dogs usually fade over hours, so the drop is not so sudden.
z | Leptospirosis | leptospira; lepto; uremic encephalopathy | Organ failure ends in weakness, though vomiting usually comes first.
z | Hepatic encephalopathy | portosystemic shunt; liver shunt; HE; hyperammonemia | A strange spell after a meal in a small young dog hints at the liver.
z | Hypocalcemia | eclampsia; milk fever; low calcium; puerperal tetany; hypoparathyroidism; low blood calcium; puerperal hypocalcemia | A nursing small-breed mother that stiffens and shakes is the case to know.
z | Hypokalemia | low potassium; hypokalemic myopathy | Muscles fail without potassium, a blood test answer more than a gut one.
z | Diabetic ketoacidosis | DKA; diabetes; diabetes mellitus; hyperosmolar hyperglycemic syndrome; HHS; diabetic crisis; diabetic coma | Sick diabetics slump over days, while the insulin overdose does it in minutes.
z | Hypothyroidism | myxedema coma; low thyroid; hypothyroid; underactive thyroid | It slows a dog down over months, and only rarely ends in a crash.
z | Pheochromocytoma | adrenal tumor; ruptured adrenal tumor; adrenal hemorrhage; adrenal mass | Surges of adrenaline cause odd spells, and few people think of this gland.
z | Hypertension | high blood pressure; systemic hypertension; hypertensive crisis | Very high pressure harms the brain, although blindness is its usual warning.
z | Brain tumor | brain cancer; meningioma; brain disease; intracranial neoplasia; glioma; brain mass; intracranial disease; intracranial tumor; neurologic disease; neurological disease; central nervous system disease | Seizures or stumbling often appear before the true collapse.
z | Stroke | cerebrovascular accident; ischemic stroke; brain infarct; brain bleed; CVA; cerebral infarction; transient ischemic attack; TIA; cerebellar infarct; intracranial hemorrhage; brain hemorrhage | Clients suggest it first, while vets usually find a balance problem.
z | Encephalitis | meningitis; meningoencephalitis; GME; granulomatous meningoencephalitis; MUE; MUO; brain inflammation; necrotizing encephalitis; NME; meningoencephalitis of unknown origin | Brain inflammation tends to build over days, with neck pain or odd behavior.
z | Narcolepsy | cataplexy; narcolepsy-cataplexy; sleep attack; sleep disorder; hypocretin deficiency | The Doberman that falls asleep in its food bowl is a famous video.
z | Tick paralysis | ticks; ixodes holocyclus; paralysis tick; tick; tick toxicosis | Legs weaken over a day, and removing one tick may solve it.
z | Botulism | clostridium botulinum; botulinum toxin | Eating a rotten carcass brings limp paralysis, seen rarely in dogs.
z | Polyradiculoneuritis | coonhound paralysis; acute polyradiculoneuritis; acute canine polyradiculoneuritis; ACP; idiopathic polyradiculoneuritis | Raccoon hunters know the name, and weakness climbs from the back legs.
z | Myopathy | polymyositis; muscle disease; myositis; muscular dystrophy; centronuclear myopathy; mitochondrial myopathy; metabolic myopathy; lipid storage myopathy; myotonia congenita; neuromuscular disease | Muscle disease gives a stiff or short stride, which most owners call tired.
z | Orthopedic disease | cruciate ligament rupture; bilateral cruciate rupture; arthritis; hip dysplasia; polyarthritis; fracture; osteoarthritis; pathologic fracture; hip dislocation; elbow dysplasia; IMPA; bilateral cruciate disease; immune-mediated polyarthritis; broken leg; ruptured cruciate; orthopedic problem; cruciate tear; torn cruciate; torn ACL; CCL rupture; lameness; cruciate | Two bad knees at once can look like a nerve problem.
z | Pain | severe pain; back pain; neck pain; acute pain; discospondylitis; cervical pain | A dog that refuses to stand may simply hurt too much.
z | Snakebite | snake bite; envenomation; rattlesnake bite; brown snake bite; tiger snake; snake envenomation; coral snake bite; snake venom; brown snake; spider bite | Australian dogs may drop, get up and then sicken after a brown snake.
z | Electrocution | electric shock; lightning; lightning strike; electrical injury; chewing an electrical cord; stray voltage; electric shock injury | Chewed cords and wet lamp posts are real but rare dangers.
z | Drug reaction | medication side effect; sedation; acepromazine; adverse drug reaction; beta blocker overdose; overdose; blood pressure medication; drug overdose; medication; sedatives; anesthesia; amlodipine; beta blocker | Check the medicine cabinet, a question people forget to ask.
z | Organophosphate toxicosis | organophosphate; insecticide; carbamate; organophosphates; pesticide | Shaking and drooling usually give these poisons away before the fall.
z | Blue-green algae toxicosis | blue-green algae; cyanobacteria; algae; microcystin; anatoxin | A swim in a scummy pond can kill within the hour.
z | Toad toxicosis | cane toad; bufo toad; toad; bufo toxicosis; colorado river toad | Florida and Queensland dogs mouth these, a strongly local answer.
z | Hypothermia | cold exposure; cold; freezing; exposure | Wet, thin or tiny dogs are at risk, although people think of heat first.
z | Exhaustion | fatigue; overexertion; overexercise; exertion; extreme exercise; starvation; malnutrition | Too much running in an unfit dog is simple enough to forget.
z | Hypertrophic cardiomyopathy | HCM; hypertrophic obstructive cardiomyopathy; HOCM | A cat disease in most minds, though a few dogs have it too.
z | Supraventricular tachycardia | SVT; atrial tachycardia; atrial flutter; accessory pathway | A racing upper heart that Labradors can be born with.
z | Myocarditis | chagas disease; trypanosoma cruzi; chagas; american trypanosomiasis; inflammation of the heart muscle | Kissing bug country, such as Texas, sees sudden deaths from it.
z | Lungworm | angiostrongylus; french heartworm; angiostrongylosis; angiostrongylus vasorum | European vets worry about this snail-borne worm of the lung arteries.
z | Kidney failure | acute kidney injury; renal failure; uremia; kidney disease; AKI; chronic kidney disease; renal disease | Weakness builds with the toxins, so owners notice a sick dog first.
z | Liver failure | liver disease; acute liver failure; hepatic failure; cirrhosis; hepatic disease | The liver guards both blood sugar and clotting, a two-way route to collapse.
z | Dehydration | vomiting; diarrhea; gastroenteritis; severe vomiting and diarrhea; fluid loss; severe dehydration | Lost fluid lowers blood pressure, but the mess on the floor comes first.
z | Parvovirus | parvo; canine parvovirus; parvoviral enteritis; CPV | An unvaccinated puppy may go flat before the diarrhea even starts.
z | Hemorrhagic gastroenteritis | HGE; AHDS; acute hemorrhagic diarrhea syndrome | Small dogs thicken their blood overnight and arrive in shock.
z | Electrolyte imbalance | electrolyte disturbance; hyponatremia; hypernatremia; low sodium; electrolyte abnormality; salt toxicosis; high sodium; hypercalcemia; hypophosphatemia; water intoxication | A broad lab answer that hides several salts gone wrong.
z | Canine distemper | distemper; canine distemper virus; CDV; distemper virus | Shaking and seizures come late, long after the runny nose.
z | Rhabdomyolysis | exertional rhabdomyolysis; greyhound cramp; muscle breakdown; tying up | Racing Greyhounds and sled dogs can break down muscle after hard work.
z | Marijuana toxicosis | marijuana; cannabis; THC; weed; pot; edibles | Dogs that raid edibles sway and dribble urine more than they collapse.
z | Ivermectin toxicosis | ivermectin; macrocyclic lactone; MDR1 mutation; avermectin; moxidectin; MDR1; ABCB1 mutation | Collies with a drug-pump fault are the ones to remember.
z | Chocolate toxicosis | chocolate; caffeine; theobromine; methylxanthine; coffee; methylxanthine toxicosis | A racing heartbeat follows a stolen box, though vomiting is more usual.
z | Illicit drug exposure | illicit drugs; methamphetamine; amphetamine; cocaine; recreational drugs; opioids; opioid overdose; fentanyl; nicotine; amphetamine toxicosis; heroin; cocaine toxicosis | Owners may be slow to admit it, so staff have to ask kindly.
z | Metaldehyde toxicosis | metaldehyde; slug bait; snail bait; snail pellets; slug pellets | Shake-and-bake syndrome follows garden bait in wet regions.
z | Bromethalin toxicosis | bromethalin | This rat bait swells the brain and has no bleeding to warn you.
z | Smoke inhalation | house fire; smoke; fire | Firefighters with pet oxygen masks know this cause best.
z | Mesenteric torsion | mesenteric volvulus; intestinal volvulus; mesenteric root torsion; intestinal torsion; twisted intestine | Less famous than bloat, but it can kill a German Shepherd just as fast.
z | Splenic torsion | twisted spleen; torsion of the spleen | The spleen can twist alone in giant breeds, without the stomach.
z | Intestinal obstruction | gastrointestinal obstruction; intussusception; bowel obstruction; intestinal foreign body; GI obstruction; gastrointestinal foreign body | Days of vomiting come first, so few list it for a sudden drop.
z | Bleeding ulcer | gastric ulcer; perforated ulcer; gastrointestinal bleeding; GI ulcer; stomach ulcer; gastrointestinal perforation; GI bleed; perforated bowel; gastrointestinal ulcer | Pain pills given with steroids are a typical path to it.
z | Tick-borne disease | lyme disease; borreliosis; ehrlichiosis; anaplasmosis; ehrlichia; tick fever; rocky mountain spotted fever; RMSF; anaplasma | Low platelets and sore joints explain the weak spells.
z | Aortic thromboembolism | aortic thrombosis; saddle thrombus; aortic thrombus; ATE; arterial thromboembolism; saddle | Cats own this one, while dogs more often weaken over weeks.
z | Pneumonia | aspiration pneumonia; bronchopneumonia; lung infection; bacterial pneumonia | Cough and fever usually announce it days earlier.
z | Pulmonary edema | non-cardiogenic pulmonary edema; fluid in the lungs; noncardiogenic pulmonary edema; ARDS; acute respiratory distress syndrome | Fluid in the lungs often follows heart failure, which gets named instead.
z | Pleural effusion | pyothorax; hemothorax; fluid in the chest; chylothorax; hydrothorax | Fluid around the lungs steals space until a small effort is too much.
z | Neuropathy | polyneuropathy; nerve disease; peripheral neuropathy; diabetic neuropathy; neuromuscular weakness | Weak nerves let a dog sink to the ground, usually little by little.
z | Weakness | episodic weakness; collapse episode; generalized weakness; muscle weakness | It describes the event more than it explains it.
o | Spinal cord disease | spinal injury; atlantoaxial instability; atlantoaxial subluxation; wobbler syndrome; cervical spondylomyelopathy; spinal tumor; spinal fracture; vertebral fracture; degenerative myelopathy; AA luxation; caudal occipital malformation; spinal trauma; syringomyelia; spinal cord injury; lumbosacral disease; cauda equina | Neck instability in toy breeds is a drop that few people list.
o | Border collie collapse | BCC; border collie | It looks like the Labrador form, but no gene has been found.
o | Dysautonomia | canine dysautonomia; autonomic failure; autonomic dysfunction | Failing automatic nerves lower blood pressure, seen mostly in rural Midwest dogs.
o | Methemoglobinemia | acetaminophen toxicosis; tylenol; acetaminophen; onion toxicosis; hemoglobinopathy; cytochrome b5 reductase deficiency | Brown blood carries oxygen badly, a biochemist's answer.
o | Coagulopathy | DIC; hemophilia; thrombocytopenia; ITP; bleeding disorder; clotting disorder; evans syndrome; immune-mediated thrombocytopenia; disseminated intravascular coagulation; von willebrand disease | Bleeding into chest or belly may be the first sign of it.
o | Polycythemia | erythrocytosis; thick blood; hyperviscosity; polycythemia vera; hyperviscosity syndrome; multiple myeloma | Sludgy blood slows flow to the brain, the opposite of anemia.
o | Babesiosis | babesia; babesia canis; babesia rossi | African strains can put a dog into shock quickly.
o | Paroxysmal dyskinesia | paroxysmal movement disorder; scotty cramp; dyskinesia; movement disorder; canine epileptoid cramping syndrome; spikes disease; gluten sensitive dyskinesia; startle disease; paroxysmal gluten-sensitive dyskinesia | Cramping spells with a clear mind are easily taken for seizures.
o | Aortic rupture | ruptured aneurysm; aortic dissection; aneurysm; aortic aneurysm; aortic aneurysm rupture | A worm that weakens the great artery is the dog's strange route to it.
o | Fear or stress | stress; excitement; fear; panic; emotional stress; anxiety; tonic immobility | Strong emotion triggers a faint in a few dogs whose hearts are otherwise fine.
o | Atrial standstill | persistent atrial standstill; silent atrium | English Springer Spaniels are the textbook breed for this silent atrium.
o | Acidosis | metabolic acidosis; lactic acidosis; acid-base disorder | It shows on a blood gas as part of another illness.
o | Rabies | rabies virus; hydrophobia | Staggering and paralysis are possible, so vets keep it in the back of their minds.
o | Tetanus | clostridium tetani; lockjaw | Dogs resist it well, but stiff ones topple like a sawhorse.
o | Neosporosis | neospora; neospora caninum; toxoplasmosis; toxoplasma; protozoal myositis | A parasite that attacks nerve and muscle, mostly in puppies.
o | Strychnine toxicosis | strychnine; gopher bait; mole bait | Stiff spasms set off by noise come from an old gopher bait.
o | Drowning | near drowning; submersion; submersion injury | The setting gives it away, so people rarely list it.
o | Carbon monoxide toxicosis | carbon monoxide; CO toxicosis | A silent gas in a garage or cabin, which people tie to human news.
o | Liver lobe torsion | hepatic lobe torsion | An odd twist that is usually discovered on the operating table.
o | Diaphragmatic hernia | ruptured diaphragm; diaphragmatic rupture; diaphragm rupture | Gut in the chest after an accident squeezes out the room to breathe.
o | Enzyme deficiency | phosphofructokinase deficiency; PFK deficiency; pyruvate kinase deficiency; pyruvate dehydrogenase deficiency; pyruvate dehydrogenase phosphatase deficiency; glycogen storage disease; metabolic disease; PFK; carnitine deficiency; PDP1 deficiency; storage disease | Springer Spaniels with a missing enzyme tire and break down red cells.
o | Spirocercosis | spirocerca; spirocerca lupi | A gullet worm scars the great artery, mainly in warm countries.
o | Colonic torsion | colon torsion; colonic volvulus | A twist of the large bowel is rarer in dogs than in horses.
o | Cyanide poisoning | cyanide; cyanide toxicosis | House fires and some pits release it, but it seldom reaches dogs.
o | Pancreatitis | acute pancreatitis; severe pancreatitis; necrotizing pancreatitis | Severe cases cause shock, but the painful belly gets the attention.
o | Cushing's disease | hyperadrenocorticism; cushings; cushingoid; cushings syndrome | Its clots, high pressure and big adrenal tumors can bring sudden trouble.
o | Lung lobe torsion | twisted lung lobe; lung torsion | Pugs and deep-chested dogs struggle to breathe before they drop.
q | Episodic falling syndrome | episodic falling; EFS; hyperekplexia; falling cavalier syndrome; cavalier episodic falling; muscle hypertonicity; paroxysmal hypertonicity; deer stalking | Excited Cavaliers can stiffen, bow into a "deer-stalking" pose and tip over while fully awake. It is inherited.
o | Malignant hyperthermia | canine stress syndrome | A gene fault that anesthesia brings out, so it strikes on the table, not on walks.
o | Hydrocephalus | water on the brain | Toy puppies are the usual patients, and seizures or dullness are seen before collapse.
o | Uterine rupture | ruptured uterus | A disaster of late pregnancy that shows up as shock from bleeding or infection.
z | Mast cell tumor | degranulation; mast cell degranulation; mast cell tumor degranulation | Handling a large one can release enough histamine to drop blood pressure.
o | Air embolism | venous air embolism; gas embolism | Air entering a vein during surgery or a line change can stop the heart.
o | Cerebellar disease | cerebellar; cerebellar stroke | Falling is plain to see, though most people blame the inner ear first.
z | Fever | pyrexia; high fever | A hot, sore dog may refuse to stand, so infection gets named before fever does.
x | Ear mites | ringworm; dandruff; hot spot; lick granuloma | That does not make a dog collapse suddenly.
x | Feline infectious peritonitis | FIP; feline leukemia; FeLV; FIV | That is a disease of cats.
`),
  prompt("drug-class", "A class of drug", "Human or veterinary, grouped by what it does or how it works. Name the class, not a single drug.", `
h | Antibiotic | antibiotics; antibacterial; antimicrobial; antibacterials; antimicrobials | The first class most people learn and the one clients ask for.
h | NSAID | NSAIDs; nonsteroidal anti-inflammatory; nonsteroidal anti-inflammatory drug; COX inhibitor; nonsteroidal; COX-2 inhibitor; COX-2 selective NSAID; cyclooxygenase inhibitor; coxib; coxibs; salicylate; salicylates; oxicam; oxicams; propionic acid derivative; profen; NSAID drug | Every sore old dog keeps these five letters in daily use.
h | Opioid | opioids; narcotic; opiate; narcotics; opioid analgesic; opiates; mu agonist; opioid agonist; partial mu agonist; agonist-antagonist; full mu agonist; kappa agonist | Locked in the safe, so the class is on every technician's mind.
h | Steroid | corticosteroid; corticosteroids; steroids; glucocorticoid; glucocorticoids; cortisone | Itchy and inflamed patients made this a one-word reflex.
h | Diuretic | diuretics; water pill; water pills; loop diuretic; loop diuretics | Heart failure patients put it on the tip of the tongue.
p | Benzodiazepine | benzodiazepines; benzo; benzos | The clever answer that everyone in the anesthesia room can spell.
m | Beta blocker | beta blockers; beta adrenergic blocker; beta antagonist; beta-adrenergic antagonist; beta-adrenergic antagonists | Familiar from human blood pressure pills, and used in cats' hearts too.
m | ACE inhibitor | ACE inhibitors; angiotensin converting enzyme inhibitor; ACEI; angiotensin-converting enzyme inhibitors | The names that end in pril are easy to group.
m | Penicillin | penicillins; aminopenicillin; aminopenicillins; potentiated penicillin | The oldest antibiotic family, used as a drug name and as a class.
m | Cephalosporin | cephalosporins; first-generation cephalosporin; third-generation cephalosporin; cephalosporin antibiotic | Vets name generations of it, from skin pills to long-acting shots.
m | Fluoroquinolone | fluoroquinolones; quinolone; quinolones | Its names end in floxacin, which makes the class simple to spot.
m | Tetracycline | tetracyclines | Tick diseases keep one member in constant use.
m | Macrolide | macrolides; macrolide antibiotic; triamilide; azalide | Foal pneumonia and cattle lungs brought this family to vets.
m | Aminoglycoside | aminoglycosides | Kidney and ear warnings make students remember it.
m | Sulfonamide | sulfonamides; sulfa; sulfa drug; sulfas; potentiated sulfonamide; potentiated sulfonamides; trimethoprim-sulfa; sulfa drugs | The old sulfas are still handed out as pink horse powder.
m | Antifungal | antifungals; antifungal drug; antimycotic | Ringworm and yeast make it a quick reply.
m | Antiviral | antivirals; antiviral drug; nucleoside analog; nucleoside analogue; nucleoside analogs | Cat coronavirus treatment gave this class new life in vet practice.
m | Antiparasitic | dewormer; anthelmintic; parasiticide; anthelmintics; dewormers; antiparasitics; wormer; endectocide; ectoparasiticide; endectocides; endoparasiticide; anthelminthic; heartworm preventive; flea and tick preventive | So common in practice that people forget dewormers are a drug class.
m | Isoxazoline | isoxazolines; isoxazoline antiparasitic | The flea and tick chews of the last decade share this name.
m | Macrocyclic lactone | macrocyclic lactones; avermectin; avermectins; milbemycin; milbemycins | Heartworm prevention rests on it, though people say the drug name.
m | Antihistamine | antihistamines; H1 blocker; H1 antagonist; H1 antihistamine; H1 blockers; antihistaminic | Itching pets and hay fever bring it up fast.
m | Antacid | antacids; acid reducer; acid suppressant; gastroprotectant; gastroprotectants; acid suppressants; antiulcer; anti-ulcer drug | A household word that vets split into finer groups.
m | Proton pump inhibitor | PPI; PPIs; proton pump inhibitors; acid blocker | The names end in prazole, and horses with ulcers know them well.
m | H2 blocker | H2 antagonist; histamine-2 blocker; H2 blockers; H2 receptor antagonist; histamine H2 antagonist; H2 antagonists; H2 receptor antagonists | The older acid reducers, now second to stronger ones.
m | Antiemetic | antiemetics; anti-nausea; antinausea; antinausea drug; anti-emetic; anti-nausea medication | Carsick puppies and chemo patients give it steady work.
m | Anticonvulsant | anticonvulsants; antiepileptic; antiseizure; antiepileptic drug; antiepileptics; AED; antiseizure medication; anti-seizure; anti-epileptic; anti-epileptics | Seizure clinics know the class, while owners name the pill.
m | Sedative | sedatives; tranquilizer; tranquilizers; hypnotic; sedative-hypnotic; tranquillizer; hypnotics; sedation | A broad word that covers several truer classes.
m | Alpha-2 agonist | alpha-2 agonists; alpha-2 adrenergic agonist; alpha-2; alpha two agonist; alpha-2 adrenoceptor agonist; alpha-2 adrenergic agonists | Horse vets and sedation protocols lean on it every day.
m | Anesthetic | anesthetics; general anesthetic; inhalant anesthetic; volatile anesthetic; inhalant; inhalants; injectable anesthetic; anaesthetic; inhalational anesthetic; gas anesthetic; inhaled anesthetic; induction agent; neuroactive steroid | So basic that people name the gas or the injection instead.
m | Local anesthetic | local anesthetics; local anaesthetic; sodium channel blocker; amide local anesthetic; ester local anesthetic; topical anesthetic | The caine family that numbs a tooth, a foot or a flank.
m | Analgesic | analgesics; painkiller; pain reliever; painkillers; pain medication; analgesia; pain killer | It is the general heading over opioids and NSAIDs.
m | Bronchodilator | bronchodilators; methylxanthine; methylxanthines; beta-2 agonist; beta-2 agonists; xanthine | Cats with asthma and horses with heaves use it.
m | Vaccine | vaccines; biologic; immunization; biologics; immunobiological; vaccination | Many forget that this counts as a drug class at all.
m | Antidepressant | antidepressants; SSRI; TCA; tricyclic antidepressant; selective serotonin reuptake inhibitor; SSRIs; MAOI; SNRI; monoamine oxidase inhibitor; tricyclic; tricyclic antidepressants; TCAs; MAO inhibitor; atypical antidepressant; tricyclics; serotonin reuptake inhibitor | Pet behavior medicine borrows these from people.
m | Anticoagulant | anticoagulants; blood thinner; antithrombotic; blood thinners; low molecular weight heparin; factor Xa inhibitor; vitamin K antagonist; antithrombotics; heparins; direct thrombin inhibitor; LMWH; DOAC; direct oral anticoagulant | Rat bait and heart clots give it two very different faces.
m | Chemotherapy | chemotherapeutic; antineoplastic; cytotoxic drug; cytotoxic; chemo; chemotherapeutics; antineoplastics; anticancer drug; anticancer; cancer drug; antineoplastic agent | The oncology label that hides many separate families.
m | Muscle relaxant | muscle relaxants; skeletal muscle relaxant; centrally acting muscle relaxant; spasmolytic; centrally acting skeletal muscle relaxant | Tremoring dogs and stiff horses are the usual patients.
m | Hormone | hormones; hormone replacement; thyroid hormone; thyroid hormones; hormone therapy | People think of body chemistry before a shelf of drugs.
m | Calcium channel blocker | calcium channel blockers; CCB; dihydropyridine; dihydropyridines; calcium channel antagonist; CCBs; calcium antagonist | The blood pressure pill for cats belongs to it.
m | Stimulant | stimulants; amphetamine; CNS stimulant; respiratory stimulant; amphetamines; analeptic; analeptics; psychostimulant; central nervous system stimulant | Known better as a poisoning in dogs than as a treatment.
m | Antipsychotic | antipsychotics; butyrophenone; neuroleptic; butyrophenones; neuroleptics; atypical antipsychotic; major tranquilizer | The common dog sedative from this group surprises human doctors.
m | Barbiturate | barbiturates | Seizure pills and euthanasia solution share this old family.
m | Laxative | laxatives; cathartic; stool softener; osmotic laxative; purgative; cathartics; stool softeners; stimulant laxative; bulk laxative; bulk-forming laxative; emollient laxative; lubricant laxative | An everyday word that seems too humble for a drug quiz.
m | Emetic | emetics | The vomiting drugs that poison lines ask about.
m | Anti-inflammatory | anti-inflammatories; antiinflammatory; anti-inflammatory drug; antiinflammatories | It covers both steroids and NSAIDs, so most people get more specific.
m | Azole antifungal | azole; azoles; imidazole; triazole; triazoles; imidazoles; conazole; azole antifungals | The conazole ending makes this antifungal family easy to spot.
m | Beta-lactam | beta-lactams; beta lactam antibiotic | Penicillins and cephalosporins share the ring that names this group.
m | Insulin | insulins; long-acting insulin; intermediate-acting insulin | Diabetic pets make it a daily word, both one drug and a class.
m | Phenothiazine | phenothiazines; phenothiazine tranquilizer; phenothiazine sedative | Acepromazine's family is a daily part of clinic sedation.
z | NK-1 antagonist | neurokinin-1 antagonist; NK1 antagonist; NK1 receptor antagonist; neurokinin receptor antagonist; substance P antagonist; neurokinin-1 receptor antagonist; NK-1 receptor antagonist | The proper class of the best-known pet nausea drug.
z | JAK inhibitor | janus kinase inhibitor; JAK inhibitors; janus kinase inhibitors; JAKi | Itch tablets for dogs made it famous among skin vets.
z | Monoclonal antibody | monoclonal antibodies; mAb; mAbs; anti-NGF; anti-NGF antibody; caninized antibody; antibody therapy; anti-NGF monoclonal antibody; anti-NGF mAb | Monthly shots for itch and arthritis put antibodies on the shelf.
z | Anticholinergic | anticholinergics; antimuscarinic; parasympatholytic; muscarinic antagonist; antimuscarinics; parasympatholytics; muscarinic antagonists | Atropine is easy to say, while its class needs more syllables.
z | Cholinergic | cholinergics; parasympathomimetic; cholinesterase inhibitor; anticholinesterase; acetylcholinesterase inhibitor; cholinomimetic; parasympathomimetics; muscarinic agonist; cholinesterase inhibitors; acetylcholinesterase inhibitors; cholinergic agonist | It does the reverse of atropine, which people work out slowly.
z | Sympathomimetic | adrenergic agonist; vasopressor; catecholamine; vasopressors; alpha agonist; pressor; beta agonist; catecholamines; sympathomimetics; alpha-1 agonist; adrenergic; pressors; beta agonists; adrenergic agonists; vasoconstrictor; beta-3 agonist | Crash carts hold several, but staff say the drug name.
z | Alpha blocker | alpha-1 blocker; alpha antagonist; alpha-1 antagonist; alpha blockers; alpha-adrenergic antagonist; alpha-1 blockers; alpha adrenergic blocker; sympatholytic; alpha-1 adrenergic antagonist | Blocked cats may get one to relax the outlet.
z | Alpha-2 antagonist | alpha-2 antagonists; alpha-2 reversal | The wake-up shot has a class of its own.
z | Opioid antagonist | opioid antagonists; opiate antagonist; opioid reversal; narcotic antagonist | It undoes the famous class, yet few name it separately.
z | Angiotensin receptor blocker | ARB; ARBs; angiotensin II receptor blocker; angiotensin receptor blockers; angiotensin II antagonist; sartan; sartans | A newer choice for cats that leak protein in urine.
z | Vasodilator | vasodilators; nitrate; nitrates; arterial dilator; venodilator; arteriodilator | It opens vessels, a job done by drugs of many families.
z | Antihypertensive | antihypertensives; blood pressure medication; blood pressure drug; anti-hypertensive | A goal rather than a mechanism, so pharmacists frown a little.
z | Inodilator | inodilators; positive inotrope; inotrope; calcium sensitizer; inotropes; positive inotropes; inotropic agent; phosphodiesterase III inhibitor; calcium sensitizers | A heart drug that pumps and relaxes, known mostly to dog cardiologists.
z | Cardiac glycoside | cardiac glycosides; digitalis; digitalis glycoside; digitalis glycosides | Foxglove's gift to medicine, now used less often.
z | Antiarrhythmic | antiarrhythmics; antiarrhythmic drug; class III antiarrhythmic; class I antiarrhythmic; potassium channel blocker; anti-arrhythmic; antidysrhythmic; anti-arrhythmics | Holter monitor owners know it, others say the drug.
z | Aldosterone antagonist | mineralocorticoid receptor antagonist; potassium-sparing diuretic; potassium-sparing diuretics; aldosterone antagonists; MRA; aldosterone blocker | A heart drug better known for keeping potassium.
z | Thiazide | thiazides; thiazide diuretic; thiazide diuretics | An older diuretic family that dairy vets meet with udder swelling.
z | Carbonic anhydrase inhibitor | CAI; carbonic anhydrase inhibitors; CAIs | It treats glaucoma and horses with muscle twitching disease.
z | Osmotic diuretic | osmotic diuretics; osmotic agent; hyperosmotic agent; hyperosmolar agent; hyperosmotic | A sugar that shrinks a swollen brain, met in emergencies.
z | Phosphodiesterase inhibitor | PDE5 inhibitor; PDE-5 inhibitor; phosphodiesterase inhibitors; phosphodiesterase-5 inhibitor; PDE inhibitor; PDE5 inhibitors; phosphodiesterase type 5 inhibitor | Viagra's family also eases lung pressure in dogs.
z | Antiplatelet | platelet inhibitor; antiplatelet drug; antiplatelets; antiplatelet agent; P2Y12 inhibitor; anti-platelet; thienopyridine | Cats with heart disease take one to prevent leg clots.
z | Thrombolytic | clot buster; fibrinolytic; thrombolytics; fibrinolytics; clot busters; plasminogen activator | Clot busters belong to human stroke wards more than clinics.
z | Antifibrinolytic | antifibrinolytics | It protects clots, a growing trick for bleeding Greyhounds.
z | Phosphate binder | phosphorus binder; phosphate binders; phosphorus binders | Kidney cats get it mixed in food, and few call it a drug.
z | Appetite stimulant | appetite stimulants; ghrelin agonist; ghrelin receptor agonist; orexigenic; ghrelin receptor agonists; ghrelin mimetic | Two approved pet products made this a real category.
z | Prokinetic | prokinetics; promotility agent; motility drug; promotility; gastroprokinetic; motility modifier; dopamine antagonist; prokinetic agent; GI motility drug | It moves the gut along, a term from internal medicine and horse colic.
z | Serotonin antagonist | 5-HT3 antagonist; serotonin receptor antagonist; 5-HT3 antagonists; 5HT3 antagonist; serotonin antagonists; 5-HT3 receptor antagonist | The setron drugs calm hospital nausea.
z | Antidiarrheal | antidiarrheals; anti-diarrheal; antidiarrhoeal; antimotility agent | A drugstore term that vets use less than they once did.
z | Antispasmodic | antispasmodics; anti-spasmodic; spasmolytics; gastrointestinal antispasmodic | Mild colic in horses is where it earns its place.
z | Immunosuppressant | immunosuppressants; immunosuppressive; calcineurin inhibitor; antimetabolite; immunomodulator; calcineurin inhibitors; immunosuppressive drug; mTOR inhibitor; immunosuppressives; immunomodulators; immune suppressant; antimetabolites; purine analog; DMARD; purine analogue; disease-modifying antirheumatic drug | Dogs that attack their own cells need it, after steroids are named.
z | Immunostimulant | immunostimulants; immune stimulant | It wakes the immune system, the reverse of the more familiar kind.
z | Tyrosine kinase inhibitor | kinase inhibitor; TKI; tyrosine kinase inhibitors; receptor tyrosine kinase inhibitor; kinase inhibitors; TKIs; targeted therapy; small molecule inhibitor | A targeted cancer pill family that began in dogs with mast cell tumors.
z | Alkylating agent | alkylating agents; alkylator; nitrogen mustard; nitrosourea; alkylators; nitrosoureas; nitrogen mustards | Mustard gas led to these cancer drugs, a dark piece of history.
z | Vinca alkaloid | vinca alkaloids; mitotic inhibitor; antimicrotubule agent; plant alkaloid; plant alkaloids; mitotic inhibitors; spindle inhibitor; antimitotic | Periwinkle plants gave chemotherapy this pair of drugs.
z | Anthracycline | anthracyclines; antitumor antibiotic; anthracenedione; antitumor antibiotics | The red chemo that worries heart specialists.
z | Platinum drug | platinum compound; platinum agent; platinum-based chemotherapy; platinum drugs; platinum; platinum compounds; platinum agents; platinum chemotherapy | A precious metal turned cancer drug, and one of them kills cats.
z | Bisphosphonate | bisphosphonates | Horse foot pain and high calcium bring this bone class to vets.
z | Prostaglandin | prostaglandins; prostaglandin analog; PGF2 alpha; prostaglandin analogue; prostaglandin analogs; prostaglandin F2 alpha; prostaglandin E1 analog; PGE1 analog; prostaglandin E analog | Cattle breeders use it on schedule, others forget it is a drug family.
z | SGLT2 inhibitor | sodium-glucose cotransporter 2 inhibitor; SGLT2 inhibitors; gliflozin; gliflozins; SGLT-2 inhibitor; SGLT2 | Daily diabetes medicine for cats brought it to clinics in 2022.
z | Antidiabetic | antidiabetics; oral hypoglycemic; sulfonylurea; oral hypoglycemics; sulfonylureas; hypoglycemic; biguanide; anti-diabetic; hypoglycemic agent; alpha-glucosidase inhibitor; oral hypoglycemic agent; thiazolidinedione; antihyperglycemic; biguanides | Insulin takes the spotlight in pets, so pills come later.
z | Antithyroid drug | antithyroid; thionamide; thioamide; anti-thyroid; antithyroid drugs; antithyroid medication; anti-thyroid drug; thionamides | Old cats made it routine, but the class name is rarely spoken.
z | GnRH agonist | GnRH analog; GnRH analogue; GnRH; GnRH agonists; gonadotropin-releasing hormone agonist; GnRH antagonist | Ferret implants and dairy timing programs rely on it.
z | Gabapentinoid | gabapentinoids; GABA analog; GABA analogue | The before-the-vet capsule for cats, whose family name is new to many.
z | NMDA antagonist | NMDA receptor antagonist; NMDA antagonists; NMDA receptor antagonists; NMDA blocker | It quiets wound-up pain, a phrase loved by anesthetists.
z | Neuromuscular blocker | neuromuscular blocking agent; paralytic; NMBA; NMB; paralytics; neuromuscular blockers; depolarizing neuromuscular blocker; nondepolarizing neuromuscular blocker; neuromuscular blocking agents; nondepolarizing muscle relaxant | Eye surgeons ask for it, and the patient must be ventilated.
z | Euthanasia solution | euthanasia agent; euthanasia drug; euthanasia; euthanasia solutions; euthanasia agents | Vets use it often but seldom think of it as a category.
z | Antipyretic | antipyretics; fever reducer; anti-pyretic; fever reducers | A Greek-rooted word that most replace with fever reducer.
z | Anxiolytic | anxiolytics; antianxiety; anti-anxiety; antianxiety medication; azapirone; anti-anxiety medication; anti-anxiety drug; anxiety medication | Fireworks season makes the idea common and the word less so.
z | Lincosamide | lincosamides | Dental infections use its best member, and rabbits must avoid it.
z | Nitroimidazole | nitroimidazoles; 5-nitroimidazole | Diarrhea tablets belong here, though everybody says the drug.
z | Phenicol | phenicols; amphenicol; amphenicols | A short name for a family that cattle and ear products share.
z | Carbapenem | carbapenems | A last-line hospital antibiotic that vets try to save.
z | Benzimidazole | benzimidazoles; probenzimidazole; probenzimidazoles | The bendazoles for worms, simple once you see the ending.
z | Pyrethroid | pyrethrin; pyrethroids; pyrethrins | Safe on many dogs and dangerous for cats, a lesson that sticks.
z | Neonicotinoid | neonicotinoids | Bee news made the word known before flea labels did.
z | Insecticide | insecticides; acaricide; pesticide; miticide; acaricides; miticides; flea product; pesticides; pediculicide; adulticide | On farms it is a spray, so few say it for a drug.
z | Insect growth regulator | IGR; juvenile hormone analog; insect development inhibitor; insect growth regulators; IGRs; chitin synthesis inhibitor; juvenile hormone analogue; chitin inhibitor | It stops flea eggs from growing up, hidden in many products.
z | Coccidiostat | anticoccidial; ionophore; coccidiostats; ionophores; anticoccidials; coccidiocide; coccidiocidal; polyether ionophore | Poultry and calf feed is full of it, unseen by pet owners.
z | Antiseptic | antiseptics; disinfectant; disinfectants; topical antiseptic; quaternary ammonium compound; iodophor; biocide; iodophors | A bottle by every sink, which blurs the line with cleaning supplies.
z | Statin | statins; HMG-CoA reductase inhibitor; HMG-CoA reductase inhibitors | Millions of people take one, while pets rarely do.
z | Cannabinoid | cannabinoids; CBD; cannabis; cannabidiol; cannabinoid receptor agonist | Clients ask about it weekly, and product rules keep changing.
z | Vitamin | vitamins; electrolyte solution | Some are true medicines, though stores sell them as supplements.
z | Fluid therapy | crystalloid; colloid; crystalloids; colloids; plasma expander; IV fluids; volume expander; fluids; intravenous fluids; plasma volume expander; parenteral nutrition; synthetic colloid | Bags on a hook count as drugs, which few players consider.
z | Growth promotant | growth promoter; anabolic steroid; anabolic steroids; anabolic agent; growth promotants; growth hormone; anabolic; growth promoters; growth implant; steroid implant; repartitioning agent | Feedlots use these, and sports bans made one kind notorious.
z | Beta-lactamase inhibitor | beta-lactamase inhibitors | It is the partner that lets an old penicillin work again.
z | Chelator | chelating agent; chelators; chelating agents; copper chelator; heavy metal chelator | It grabs lead or copper, a class for poison cases.
z | Antivenom | antivenin; antivenoms; antivenins | A serum rather than a pill, so people place it elsewhere.
z | Mast cell stabilizer | mast cell stabilizers | A quiet allergy preventer found mainly in eye drops.
z | Leukotriene inhibitor | leukotriene receptor antagonist; leukotriene antagonist; leukotriene receptor antagonists; leukotriene modifier; leukotriene inhibitors; leukotriene antagonists; lipoxygenase inhibitor | Human asthma pills that did little for cats in studies.
z | Xanthine oxidase inhibitor | xanthine oxidase inhibitors; uricosuric; antigout; gout medication; urate-lowering drug; antigout drug; uricosurics | Dalmatians with stones take the gout drug of kings.
z | Dopamine agonist | dopaminergic; dopaminergics; dopamine agonists; prolactin inhibitor; antiprolactin; prolactin inhibitors; antiparkinsonian | Old horses with long coats take one every day.
z | Steroidogenesis inhibitor | adrenolytic; adrenal enzyme inhibitor; 3-beta-hydroxysteroid dehydrogenase inhibitor; cortisol inhibitor; adrenal steroid inhibitor; adrenocorticolytic; adrenolytics; adrenal suppressant | It treats Cushing's, though vets just say the capsule's name.
z | Dissociative | dissociative anesthetic; dissociatives; dissociative agent; dissociative anesthetics; cyclohexamine | Ketamine's group leaves the eyes open and the mind elsewhere.
z | Sex hormone | estrogen; progestin; progestins; estrogens; progestogen; progestogens; androgen; androgens; sex steroid; progesterone; sex hormones; sex steroids; progestogen drug; contraceptive; contraceptives; birth control | Mares and leaky spayed dogs are the usual animal patients.
z | Antidote | antidotes; reversal agent; reversal; reversal agents; antagonist | A job description that covers many unrelated drugs.
z | EP4 antagonist | piprant; piprants; prostaglandin receptor antagonist; EP4 receptor antagonist; EP4 prostaglandin receptor antagonist; prostaglandin E2 receptor antagonist | One newer dog arthritis pill skips the enzyme and blocks the receptor.
z | Gonadotropin | gonadotropins; gonadotrophin; gonadotrophins; hCG; eCG | Pregnant mares and women supply the classic ovulation shots.
z | Spinosyn | spinosyns | Soil germs from an old rum factory gave us this flea killer family.
z | Antiprotozoal | antiprotozoals; antiprotozoal drug; antiprotozoan | Giardia and horse brain parasites call for it.
z | Expectorant | expectorants | Cough syrup labels use the word, but few vets rely on it.
z | Mucolytic | mucolytics; mucoactive agent; mucus thinner | It thins thick mucus, and one member also rescues poisoned livers.
z | Decongestant | decongestants; nasal decongestant | Human cold pills hold it, and dogs get poisoned by them.
z | Lipid-lowering drug | fibrate; fibrates; antihyperlipidemic; cholesterol medication; cholesterol-lowering drug; hypolipidemic; antilipemic; antilipidemic; cholesterol drug | Miniature Schnauzers with milky blood are the vet's reason to know it.
z | Antipruritic | antipruritics; anti-itch; anti-itch drug; itch medication | A fancy word for itch relief, the top request in skin clinics.
z | Keratolytic | keratoplastic; antiseborrheic; keratolytics; antiseborrheics | Dandruff shampoo works through this skin-peeling effect.
z | Emollient | emollients; moisturizer; humectant; lubricant; artificial tears; tear substitute | Shampoo and cream labels use it, but few think of them as drugs.
z | Nutraceutical | nutraceuticals; supplement; dietary supplement; supplements; chondroprotective; chondroprotectant; antioxidant; antioxidants; joint supplement | Joint chews live here, in the gray zone between food and medicine.
z | Hepatoprotectant | hepatoprotectants; liver protectant; hepatoprotective; choleretic; choleretics; hepatic protectant | Milk thistle pills for sore livers get this label.
z | Oxytocic | uterotonic; oxytocics; uterotonics; ecbolic; ecbolics; uterine stimulant | It makes the womb squeeze after a slow birth.
z | Tocolytic | tocolytics; uterine relaxant | It calms the womb so that a calf can be turned.
z | Abortifacient | abortifacients; luteolytic; luteolytics | Cattle vets use the idea often, but the word feels uneasy.
z | Glycopeptide | glycopeptides; lipoglycopeptide; glycopeptide antibiotic | A last-line hospital group that vets are urged to leave alone.
z | Polymyxin | polymyxins; polypeptide antibiotic; polypeptide; polypeptides; polypeptide antibiotics | Triple antibiotic eye ointment holds one of these old drugs.
z | Rifamycin | rifamycins; ansamycin; ansamycins | It turns foal urine red while it treats lung abscesses.
z | Miotic | miotics | It shrinks the pupil, the opposite of what most eye exams need.
z | Mydriatic | mydriatics; cycloplegic; cycloplegics; mydriatic drug; pupil dilator | Eye doctors use it to open the pupil, a one-room word.
z | Urinary alkalinizer | alkalinizer; alkalinizing agent; urinary alkalinizers; urine alkalinizer; alkalinizers; systemic alkalinizer | Citrate in this group helps to prevent some bladder stones.
z | Urinary acidifier | urinary acidifiers; acidifier; urine acidifier; acidifying agent; acidifiers | Goats and sheep get it to keep stones from forming.
z | Carbamate | carbamates | Old flea powders used it, a milder relative of nerve poisons.
z | Organophosphate | organophosphates | Once a dewormer and dip, now remembered as a poison.
z | Checkpoint inhibitor | immune checkpoint inhibitor; checkpoint inhibitors; PD-1 inhibitor; immune checkpoint inhibitors; anti-PD-1; PD-L1 inhibitor | It takes the brakes off immune cells, a Nobel Prize idea.
z | Taxane | taxanes | Yew bark led to this chemo family, better known in people.
z | Topoisomerase inhibitor | topoisomerase inhibitors | It jams the enzyme that untwists DNA, a detail for oncologists.
z | Erythropoiesis-stimulating agent | ESA; hematopoietic; hematopoietic agent; ESAs; erythropoietin | Cyclists abused it, while vets use it for kidney anemia.
z | Antiandrogen | antiandrogens; anti-androgen; anti-androgens | It blocks male hormone, a job most vets do with surgery.
z | Immunotherapy | allergen immunotherapy; allergy shots; hyposensitization; desensitization; allergen-specific immunotherapy; ASIT | Allergy shots retrain the body, and skin vets mix them to order.
z | Hemostatic | hemostat; hemostatics; hemostatic agent; procoagulant; coagulant; styptic; hemostatic drug; styptics; coagulants | Even the yellow powder for a quicked nail counts.
z | Probiotic | probiotics; prebiotic; synbiotic; prebiotics; synbiotics | Packets sprinkled on food are common, though not legally a drug.
z | Adsorbent | adsorbents; toxin binder; toxin binders; intestinal adsorbent | Charcoal and clay hold on to poisons in the gut.
z | Antitoxin | antitoxins; immunoglobulin; antiserum; immune globulin; hyperimmune serum; immunoglobulins; hyperimmune plasma; antisera; IVIG | Ready-made antibodies guard an unvaccinated horse with a wound.
z | Antitussive | cough suppressant; antitussives; cough suppressants; cough medicine; anti-tussive | Kennel cough syrup is common, but its formal name is not.
o | Tetrahydropyrimidine | tetrahydropyrimidines; nicotinic agonist; nicotinic agonists | Puppy worm syrup belongs here, a name for parasite lecturers.
o | Salicylanilide | salicylanilides; flukicide; flukicides; halogenated salicylanilide; benzenesulfonamide | Cattle fluke drugs that few pet vets will ever handle.
o | Cyclooctadepsipeptide | depsipeptide; cyclic octadepsipeptide; cyclodepsipeptide; cyclic depsipeptide | Newer wormers for resistant parasites with names no one can spell.
o | Isoquinoline | cestocide; cestocides; taeniacide; pyrazinoisoquinoline; anticestodal; cestodicide; taenicide | The tapeworm drug's own chemical family.
o | Phenylpyrazole | phenylpyrazoles | Flea spot-ons and tick collars get their chemistry names here.
o | Antimonial | antimonials; pentavalent antimonial; pentavalent antimonials | Leishmaniasis treatment in southern Europe uses this heavy metal.
o | Triazine | triazines; triazinone; benzeneacetonitrile; triazinetrione; triazinones | The horse neurologic parasite paste comes from it.
o | HIF-PH inhibitor | HIF prolyl hydroxylase inhibitor; hypoxia-inducible factor prolyl hydroxylase inhibitor; HIF-PHI; HIF stabilizer | Anemic kidney cats got one in 2023, with a name like a password.
o | GLP-1 agonist | incretin mimetic; GLP-1 receptor agonist; GLP-1; GLP-1 agonists; incretin; GLP-1 receptor agonists; glucagon-like peptide-1 agonist; DPP-4 inhibitor; weight loss drug; gliptin | Human weight loss shots took over the news, not the clinic.
o | Renin inhibitor | RAAS inhibitor; renin inhibitors; RAAS blocker; neprilysin inhibitor; ARNI; direct renin inhibitor; aquaretic; vasopressin antagonist | A human pressure drug that sits behind the prils and sartans.
o | 5-alpha-reductase inhibitor | 5-alpha-reductase inhibitors | It shrinks a dog's prostate and slows baldness in men.
o | Progesterone receptor antagonist | antiprogestin; progesterone antagonist; antiprogestins; selective progesterone receptor modulator | European vets use it for unwanted pregnancy, unlike US clinics.
o | Triptan | triptans; antimigraine; antimigraine drug; serotonin agonist; serotonin agonists | Migraine relief for people, a class pets rarely need.
o | Contrast agent | contrast medium; radiopharmaceutical; diagnostic agent; contrast media; contrast; radiocontrast; diagnostic drug; radioisotope; contrast dye; gadolinium contrast | It treats nothing, but it shows what an image would miss.
o | Gene therapy |  | The newest shelf in medicine, nearly empty for animals so far.
o | Psychedelic | psychedelics; hallucinogen; hallucinogens; empathogen; deliriant | Research on people is growing, but vets see it as a poisoning.
o | Enzyme | enzymes; pancreatic enzymes; digestive enzyme; enzyme replacement; proteolytic enzyme; digestive enzymes; enzyme replacement therapy; pancreatic enzyme | Dogs without pancreas juice live on it, yet it feels like food.
o | Selective relaxant binding agent | SRBA; cyclodextrin; selective relaxant binding agents | One modern reversal drug has the whole class to itself.
o | Antimalarial | antimalarials; aminoquinoline; aminoquinolines; artemisinin | Travelers take these, though some serve against animal blood parasites.
o | Bile acid sequestrant | bile acid sequestrants; bile acid binder; bile acid resin | It mops up bile, and some vets use it for algae toxins.
o | Hematinic | iron supplement; hematinics; mineral supplement; mineral; minerals; iron | Every indoor piglet gets iron, though few would call that a drug class.
o | Oxazolidinone | oxazolidinones | A human reserve drug that kills resistant staph.
o | Pleuromutilin | pleuromutilins | Swine vets know this mushroom-derived family, and few others do.
o | Streptogramin | streptogramins; lipopeptide; lipopeptides | Resistance worries tied one feed drug from this group to human medicine.
o | Aminocyclitol | aminocyclitols | A close cousin of the aminoglycosides, used in calves and poultry.
o | Orthosomycin | orthosomycins; everninomicin | Piglet and chicken gut medicine with a name that almost nobody knows.
o | Nitrofuran | nitrofurans | Yellow wound powder for horses belongs to it, banned in food animals.
o | Urinary antiseptic | urinary antiseptics; urease inhibitor; urease inhibitors | An old idea that cleans urine without a true antibiotic.
o | Ergot alkaloid | ergot derivative; ergot alkaloids; ergot derivatives | Moldy rye gave medicine this family, with a dark medieval past.
o | Imidazothiazole | imidazothiazoles | Cattle and sheep wormer chemistry, known to parasite lecturers.
o | Amino-acetonitrile derivative | AAD; AADs; amino-acetonitrile derivatives; amino acetonitrile | New Zealand sheep farmers met this wormer class first.
o | Spiroindole | spiroindoles | Its lone member is sold for sheep with resistant worms.
o | Formamidine | formamidines | Tick dips and collars for dogs owe their effect to it.
o | Oxadiazine | oxadiazines; semicarbazone; semicarbazones | It turns into its active form only inside the flea.
o | Organochlorine | organochlorines | DDT's family is mostly banned but still in history lessons.
o | Polyene | polyenes; polyene antifungal; polyene antifungals | Amphotericin belongs here, nicknamed for how badly patients shake.
o | Echinocandin | echinocandins | A hospital antifungal family that attacks the cell wall.
o | Allylamine | allylamines | Athlete's foot cream chemistry that also treats cat ringworm.
o | Selective inhibitor of nuclear export | SINE; XPO1 inhibitor; SINE compound; nuclear export inhibitor; selective inhibitors of nuclear export | A modern lymphoma tablet for dogs blocks a cell's exit doors.
o | HDAC inhibitor | histone deacetylase inhibitor; HDAC inhibitors; histone deacetylase inhibitors | It loosens tightly wound DNA, an idea still mostly human.
o | Proteasome inhibitor | proteasome inhibitors | Human cancer units use it, so vets meet it only in papers.
o | Aromatase inhibitor | aromatase inhibitors | Breast cancer treatment in people, and at times a bird or ferret drug.
o | Selective estrogen receptor modulator | SERM; antiestrogen; SERMs; selective estrogen receptor modulators; antiestrogens | It blocks estrogen in one tissue and copies it in another.
o | Z-drug | nonbenzodiazepine hypnotic; imidazopyridine; Z drugs | Sleep pills named for a letter, seen in dogs after an accident.
o | Orexin antagonist | orexin receptor antagonist; dual orexin receptor antagonist; DORA; orexin antagonists | It blocks the wake signal that narcoleptic Dobermans cannot receive.
o | Melatonin agonist | melatonin receptor agonist; melatonin agonists | Implants of its hormone time the coats of mink and seasons of ewes.
o | CGRP antagonist | CGRP inhibitor; CGRP antagonists; gepant; gepants | The newest migraine family is all over human television ads.
o | Sclerosing agent | sclerosant; sclerosing agents; sclerosants | It scars a vessel or sac shut from the inside.
o | Counterirritant | counterirritants; blister; counter-irritant; rubefacient; blistering agent; caustic; caustic agent; rubefacients; caustics | Old horse remedies burned skin on purpose, now mostly history.
o | Stem cell therapy | cell therapy; stem cells; regenerative medicine; platelet-rich plasma; PRP | Torn horse tendons made this treatment familiar in sports medicine.
o | Antisense oligonucleotide | oligonucleotide; RNA therapy; siRNA; oligonucleotides; antisense oligonucleotides; mRNA therapy | It silences a gene's message, with no common pet use yet.
o | Bacteriophage therapy | phage therapy; bacteriophage; bacteriophages; phage | Viruses that eat bacteria are an old idea with fresh interest.
o | Antibody-drug conjugate | immunoconjugate; ADC; antibody-drug conjugates | An antibody carries poison to the cancer cell's door.
o | Cytokine | cytokines; colony-stimulating factor; interferon; interferons; interleukin; G-CSF; interleukins | Natural immune messengers can be bottled as drugs.
o | Monobactam | monobactams | A lone-ring cousin of penicillin that is rarely needed.
o | Demulcent | protectant; astringent; protectants; demulcents; astringents; mucosal protectant | It coats a sore surface, a term from old pharmacy books.
o | Mineralocorticoid | mineralocorticoids | Addison's dogs need a monthly dose of this salt-balancing steroid.
o | GABA agonist | GABA agonists; GABAergic; GABA-A agonist; GABA receptor agonist; GABA modulator | It turns up the brain's main calming signal, a pharmacology exam phrase.
o | PARP inhibitor | PARP inhibitors | It targets cancers with faulty DNA repair, so far in people.
q | Arsenical | arsenicals; organic arsenical; arsenic; organoarsenical; organic arsenicals; arsenic compound | Melarsomine, the injection that kills adult heartworms in dogs, is an organic form of arsenic.
x | Amoxicillin | carprofen; prednisone; furosemide; gabapentin; phenobarbital; rimadyl; ivermectin; meloxicam; trazodone; apoquel; aspirin; doxycycline; enrofloxacin; prednisolone; maropitant; cerenia; ketamine; morphine; acepromazine; diazepam; cephalexin; metronidazole; xylazine; propofol; fluoxetine; omeprazole; toltrazuril | That is a single drug. Name the class it belongs to.
x | Tablet | injection; capsule; ointment; generic drug; controlled substance; schedule II; prescription drug; liquid; topical; over the counter; controlled drug; oral drug; generic | That describes the form or legal status, not a class based on effect.
`),
  prompt("cattle-sheep-poisonous-plant", "A plant poisonous to cattle or sheep", "Pasture, range, garden or crop plants anywhere in the world. Common or genus names count.", `
h | Yew | taxus; japanese yew; english yew; yew tree; irish yew; pacific yew; taxus baccata; taxus cuspidata; ground hemlock | Trimmings thrown over a fence are a story every farm vet knows.
h | Oak | acorn; acorns; quercus; oak leaves; oak buds; oak tree; red oak; white oak; gambel oak; oak trees; shinnery oak; sand shinnery | Fallen acorns and spring buds harm kidneys, and oaks are everywhere.
h | Ragwort | senecio; tansy ragwort; senecio jacobaea; jacobaea; groundsel; jacobaea vulgaris; stinking willie; common ragwort; threadleaf groundsel; senecio vulgaris; common groundsel; riddells groundsel; broom groundsel; common ragweed senecio; marsh ragwort; fireweed; senecio madagascariensis | The yellow weed of British pastures that has its own law.
h | Larkspur | delphinium; tall larkspur; low larkspur; delphinium barbeyi; delphiniums; larkspurs; duncecap larkspur | Western cattle ranchers lose animals to it nearly every summer.
h | Rhododendron | azalea; rhododendrons; azaleas; rhododendron ponticum; great laurel; rosebay | Hungry sheep in snow eat this garden shrub and vomit.
p | Bracken fern | bracken; pteridium; brackenfern; pteridium aquilinum; pteridium esculentum; austral bracken; brake fern; bracken ferns; brake | The clever pick, a common fern that causes bleeding and bladder tumors.
m | Nightshade | black nightshade; solanum; bittersweet nightshade; silverleaf nightshade; horse nettle; horsenettle; nightshades; buffalo bur; buffalobur; bittersweet; carolina horsenettle; solanum nigrum; solanum dulcamara; silver-leaf nightshade; jerusalem cherry; woody nightshade; solanum elaeagnifolium; cutleaf nightshade; tropical soda apple; poroporo | The word itself sounds like poison.
m | Water hemlock | cicuta; cowbane; cicuta maculata; spotted water hemlock; western water hemlock; cicuta virosa; cicuta douglasii; northern water hemlock; beaver poison | Often called the most violently poisonous plant in North America.
m | Poison hemlock | conium; hemlock; conium maculatum; spotted hemlock; european hemlock; carrot fern | Socrates drank it, and pregnant cows that eat it bear crooked calves.
m | Water dropwort | hemlock water dropwort; oenanthe; oenanthe crocata; dead tongue; dead mans fingers; hemlock dropwort; dropwort | British vets see it when ditches are cleared and roots exposed.
m | Lupine | lupin; lupinus; bluebonnet; lupines; lupins; silky lupine; silvery lupine; wild lupine; velvet lupine; blue lupine; sundial lupine; yellow lupine; white lupine; texas bluebonnet; bluebonnets | Pretty blue spikes behind crooked calf disease on western range.
m | Milkweed | asclepias; whorled milkweed; milkweeds; labriform milkweed; showy milkweed; asclepias subverticillata; narrow-leaved milkweed; common milkweed; butterfly weed; butterfly milkweed; eastern whorled milkweed | Good for monarchs and bad for sheep on dry range.
m | Oleander | nerium; nerium oleander; rose laurel | A handful of leaves in hay can stop the heart of a cow.
m | White snakeroot | snakeroot; ageratina altissima; eupatorium rugosum; eupatorium; ageratina; richweed | Milk from poisoned cows is blamed for killing Abraham Lincoln's mother.
m | Foxglove | digitalis; digitalis purpurea; common foxglove; purple foxglove; foxgloves; digitalis lanata | Famous as a heart medicine, though animals seldom eat it fresh.
m | Death camas | zigadenus; toxicoscordion; meadow death camas; deathcamas; mountain death camas; foothill death camas; zygadenus; anticlea; grassy death camas; death camus; star lily; zigadenus venenosus; death lily | Sheep on early spring range mistake it for grass or wild onion.
m | Buttercup | ranunculus; buttercups; meadow buttercup; creeping buttercup; crowfoot; bulbous buttercup; tall buttercup; lesser celandine; celery-leaved buttercup; cursed buttercup; lesser spearwort; ficaria; crowfoot buttercup; tall crowfoot; spearwort | Fields turn yellow with it, but the taste keeps cattle away.
m | Cherry | wild cherry; chokecherry; prunus; black cherry; cherry tree; choke cherry; cherry leaves; pin cherry; prunus serotina; bird cherry; prunus virginiana; fire cherry; wilted cherry; wilted cherry leaves; wilted wild cherry | Wilted leaves after a storm release cyanide, a favorite exam case.
m | Sorghum | johnsongrass; sudangrass; milo; johnson grass; sudan grass; sorghum sudangrass; sorghum halepense; sorghum-sudan; sorghum bicolor; forage sorghum; shattercane; grain sorghum; sorgo; columbus grass; forage sorghums; sudan | A normal feed that turns dangerous after frost or drought.
m | Onion | allium; wild onion; garlic; leek; onions; wild garlic; cull onions; allium cepa; chives; leeks; wild onions; cull onion; ramsons | Sheep cope with it better than cattle, which turn anemic.
m | St. John's wort | hypericum; klamath weed; goatweed; hypericum perforatum; saint johns wort; hypericum triquetrifolium; perforate st johns wort; common st johns wort | People take it for mood, while white-faced stock get sunburned.
m | Sweet clover | melilotus; moldy sweet clover; yellow sweet clover; white sweet clover; melilot; sweetclover; yellow sweetclover; white sweetclover | Moldy hay made cows bleed and led to the drug warfarin.
m | Clover | subterranean clover; red clover; white clover; trifolium; alsike clover; clovers; berseem clover; crimson clover; ladino clover; kura clover; subclover; trifolium repens; persian clover; trifolium subterraneum | Bloat and ewe infertility come from a crop farmers plant on purpose.
m | Cocklebur | xanthium; noogoora burr; bathurst burr; cockle bur; cockleburs; xanthium strumarium; common cocklebur; xanthium spinosum; clotbur; burweed; spiny cocklebur | The seedling, not the sticky burr, is what usually kills.
m | Jimsonweed | datura; thorn apple; jimson weed; datura stramonium; devils trumpet; jimson; stramonium; thornapple; moonflower; angels trumpet; brugmansia; mad apple | It tastes foul, so silage and hay are the usual route.
m | Lantana | lantana camara; yellow sage; common lantana; shrub verbena; largeleaf lantana; lantanas | A pretty hedge that burns cattle skin in the tropics.
m | Ryegrass | perennial ryegrass; annual ryegrass; lolium; rye grass; ryegrass staggers; lolium perenne; lolium rigidum; wimmera ryegrass; darnel; italian ryegrass; lolium temulentum; lolium multiflorum | New Zealand sheep stagger on it, though it is ordinary pasture.
m | Locoweed | loco; crazyweed; oxytropis; locoweeds; loco weed; white locoweed; woolly loco; purple loco; white point loco; crazy weed; spotted locoweed | The name comes from the crazy behavior that it causes.
m | Milkvetch | astragalus; milk vetch; timber milkvetch; two-grooved milkvetch; poison vetch; two-grooved milk vetch; milkvetches | Same genus as locoweed, but these kinds harm lungs and nerves.
m | Kale | kale crop; collards; curly kale; marrowstem kale | Cattle graze it all winter, so red urine comes as a surprise.
m | Rape | canola; rapeseed; oilseed rape; forage rape; brassica napus | A yellow oil crop that can blind or bloat the cattle that break in.
m | Brassica | brassicas; forage brassicas; forage brassica; crucifers; broccoli; cauliflower; brussels sprouts; kohlrabi; cabbage; cabbages; brassica plants | The family name that covers cabbage, kale and turnips alike.
m | Alfalfa | lucerne; medicago; alfalfa hay; medicago sativa; medic; medics; burr medic; burr clover; bur clover; medicago polymorpha | Top-quality feed that can blow up a cow like a balloon.
m | Tall fescue | fescue; festuca; endophyte-infected fescue; fescue grass; festuca arundinacea; kentucky 31; endophyte infected tall fescue; lolium arundinaceum; fescue toxicosis | Its hidden fungus costs beef herds their heat tolerance.
z | Monkshood | aconite; aconitum; wolfsbane; wolfs bane; aconitum napellus; western monkshood; monks hood; devils helmet; friars cap | Its fame comes from murder stories more than from barns.
z | Laburnum | golden chain tree; golden rain tree; golden chain; golden rain; laburnum anagyroides; false laburnum | British gardens grow it, and the pods hang within reach.
z | Black locust | robinia; false acacia; robinia pseudoacacia; locust tree; yellow locust; locust | Horses are hit hardest, so cattle people think of it later.
z | Castor bean | ricinus; castor oil plant; ricinus communis; castor; castor beans; castor bean plant; castorbean | The source of ricin, which spies used before ranchers feared it.
z | Rattlebox | crotalaria; showy crotalaria; rattlepod; rattleweed; crotalaria spectabilis; showy rattlebox; rattlepods; rattle box; crotalaria retusa | The dry pods shake like a toy, hence the name.
z | Hound's tongue | cynoglossum; houndstongue; cynoglossum officinale; dog burr; gypsy flower; dogs tongue | Its velcro seeds stick to wool, and dried hay is the risk.
z | Dogbane | apocynum; hemp dogbane; indian hemp; dogbanes; spreading dogbane; apocynum cannabinum; prairie dogbane | A milky heart poison that people mistake for milkweed.
z | Buckeye | horse chestnut; aesculus; ohio buckeye; horsechestnut; california buckeye; conker; conkers; buckeyes; red buckeye; buckeye tree; aesculus hippocastanum; yellow buckeye; bottlebrush buckeye | The lucky charm in a pocket is not lucky in a rumen.
z | Kentucky coffeetree | kentucky coffee tree; gymnocladus; coffeetree; gymnocladus dioicus | Pods and sprouts are toxic, in spite of the friendly name.
z | Kochia | bassia; burning bush; fireweed kochia; kochia scoparia; bassia scoparia; mexican fireweed; summer cypress | It feeds cattle in dry years until liver or nerves protest.
z | Russian thistle | salsola; tumbleweed; soft roly-poly; prickly saltwort; salsola tragus | The tumbleweed of the movies holds nitrate and oxalate.
z | Pokeweed | phytolacca; pokeberry; poke; poke weed; american pokeweed; phytolacca americana; pokeroot; inkberry; poke salad; pokeberries | Farm wives cooked it as greens, though pigs suffer most.
z | False hellebore | veratrum; corn lily; skunk cabbage; california false hellebore; veratrum californicum; indian poke; veratrum viride; western false hellebore; white hellebore; green false hellebore; cyclops lamb plant | One-eyed lambs led scientists to a cancer drug through it.
z | Hellebore | christmas rose; helleborus; lenten rose; stinking hellebore; green hellebore; hellebores; helleborus foetidus; bear's foot; black hellebore; helleborus niger; helleborus viridis | A winter garden flower that farmers rarely suspect.
z | Autumn crocus | colchicum; meadow saffron; naked ladies; colchicum autumnale; meadow crocus; crocus | European hay meadows hide it, and drying does not help.
z | Cotton | cottonseed; gossypium; gossypol; cotton seed; whole cottonseed; cottonseed meal | A feed ingredient in the South, so people hardly call it poisonous.
z | Snakeweed | broom snakeweed; gutierrezia; perennial broomweed; threadleaf snakeweed; turpentine weed; gutierrezia sarothrae; matchweed; broomweed; sticky snakeweed; slinkweed; xanthocephalum | Old ranchers called it slinkweed for the calves lost early.
z | Phalaris | canary grass; canarygrass; reed canarygrass; harding grass; phalaris aquatica; bulbous canary grass; hardinggrass; phalaris staggers; toowoomba canary grass; reed canary grass; phalaris grass; phalaris arundinacea | Sheep nod and fall after new growth in the dry season's end.
z | Pimelea | rice flower; st george disease plant; riceflower; flaxweed; desert rice flower; pimelea trichostachya; flax weed; pimelea simplex | Outback cattle swell at the jaw from this small dry-country herb.
z | Yellow jessamine | gelsemium; carolina jessamine; carolina jasmine; gelsemium sempervirens; yellow jasmine; evening trumpet flower; false jasmine; carolina yellow jessamine | South Carolina's state flower paralyzes livestock.
z | Chinaberry | melia; white cedar; china berry; bead tree; melia azedarach; chinaberry tree; persian lilac; texas umbrella tree | Pigs are the usual victims, so ruminants are an afterthought.
z | Perilla mint | perilla; beefsteak plant; purple mint; perilla frutescens; beefsteak mint; shiso; perillamint | Shady lots in late summer hide this lung poison from cow owners.
z | Cardboard palm | cycad; zamia; burrawang; sago palm; macrozamia; cycas; zamia palm; cycads; bowenia; byfield fern; cycas revoluta; coontie; lepidozamia; macrozamia communis; zamia fern; king sago; sago | Cattle that eat the leaves lose control of the back legs.
z | Bog asphodel | narthecium; narthecium ossifragum; alveld plant | Norwegian lambs get swollen ears from this yellow moorland flower.
z | Turnip | turnips; forage turnip; swede; rutabaga; stubble turnips; swedes; wild turnip; turnip tops | A whole root can also choke a cow, besides its chemical risks.
z | Mustard | wild mustard; charlock; field mustard; black mustard; white mustard; mustards; sinapis; mustard seed; mustard greens | The seeds burn the gut, so ripe pods are worse than leaves.
z | Tansy mustard | descurainia; tansymustard; descurainia pinnata | Its old name, paralyzed tongue, describes how range cattle suffer.
z | Wild radish | radish; raphanus; raphanus raphanistrum; turnip weed; jointed charlock | A grain field weed that can ride along in hay or screenings.
z | Pennycress | field pennycress; stinkweed; thlaspi arvense; fanweed; thlaspi | It ruins the taste of milk before it upsets the gut.
z | Cherry laurel | laurel; laurel cherry; carolina laurel cherry; prunus laurocerasus; common laurel; english laurel; laurelcherry; laurel hedge | British hedge trimmings of this shiny shrub release cyanide.
z | Peach | plum; apricot; almond; peach tree; peach leaves; plum tree; bitter almond; apricot tree; nectarine | Orchard prunings carry cyanide just as wild cherry does.
z | Vetch | hairy vetch; vicia; woolly-pod vetch; common vetch; vicia villosa; woollypod vetch; tares; vicia sativa; vetches; bitter vetch | Black-haired cattle get a strange skin disease from a good forage.
z | Boxwood | box; buxus; common box; box hedge; buxus sempervirens; boxwood hedge; box tree | Hedge clippings dumped in a field do the harm.
z | Privet | ligustrum; privet hedge; chinese privet; common privet; ligustrum vulgare; privet berries | The plain green hedge around British gardens hides toxic berries.
z | Greasewood | sarcobatus; black greasewood; sarcobatus vermiculatus | Hungry sheep die after filling up on this salty desert shrub.
z | Halogeton | halogeton glomeratus; saltlover | Whole bands of sheep died on it in the western deserts.
z | Dock | rumex; curly dock; docks; curled dock; broadleaf dock; rumex crispus; yellow dock; sour dock | The rusty stalks are a farm weed that few suspect.
z | Sorrel | sheep sorrel; sheeps sorrel; red sorrel; rumex acetosella; common sorrel; garden sorrel | Its sour taste is oxalate, the same acid that is in rhubarb.
z | Oxalis | wood sorrel; soursob; oxalis pes-caprae; soursobs; creeping woodsorrel; woodsorrel; bermuda buttercup | Australian sheep on it for months end with scarred kidneys.
z | Rhubarb | rhubarb leaves; rheum; rhubarb leaf | Gardeners know the leaves are bad, but cows rarely meet them.
z | Beet | sugar beet; beet tops; beets; mangel; fodder beet; sugar beet tops; mangels; sugarbeet; chard; mangold; beetroot; mangolds; swiss chard; sugar beets; beta vulgaris | Too many sweet roots sour the rumen, and the tops carry oxalate.
z | Pigweed | amaranthus; redroot pigweed; redroot; amaranth; pigweeds; amaranthus retroflexus; palmer amaranth; waterhemp; carelessweed; spiny amaranth | Corrals full of it can harm kidneys, a danger in a dull weed.
z | Lambsquarters | lambs quarters; fat hen; goosefoot; chenopodium; common lambsquarters; goosefoots; chenopodium album | Heavy manure lets it store nitrate, though people eat it as greens.
z | Mountain laurel | kalmia; sheep laurel; lambkill; bog laurel; calfkill; ivybush; kalmia latifolia; kalmia angustifolia; sheepkill; wicky; spoonwood | One old name, lambkill, gives away the victim.
z | Pieris | japanese pieris; lily of the valley bush; andromeda; pieris japonica; forest flame; japanese andromeda; lily of the valley shrub; pieris formosa | Winter prunings thrown to sheep are a recurring mistake.
z | Fetterbush | leucothoe; doghobble; dog hobble; drooping leucothoe; black laurel; sierra laurel | An Appalachian cousin of rhododendron with the same heart poison.
z | Lily of the valley | convallaria; convallaria majalis | A perfume flower with a heart poison, usually kept behind garden fences.
z | Daffodil | narcissus; daffodils; daffodil bulbs; jonquil; narcissi; daffodil bulb | Spring bulbs mistaken for onions are the usual trouble.
z | Tulip | hyacinth; tulips; tulip bulbs; hyacinths; bulbs; tulip bulb; flower bulbs; hyacinth bulbs | Dutch cattle fell ill in lean times when fed surplus bulbs.
z | Potato | green potato; potatoes; potato sprouts; potato vines; green potatoes; solanum tuberosum; potato peels; sprouted potatoes; potato tops; potato haulm | Green, sprouted potatoes from a cellar are the danger.
z | Tomato | tomato vines; tomatoes; tomato plant; tomato plants; solanum lycopersicum; tomato vine; eggplant | Greenhouse vines fed as waste are the risk, not the ripe fruit.
z | Corn | maize; corn stalks; corn silage; cornstalks; zea mays; moldy corn; corn plant; drought-stressed corn; green corn | Drought-stricken stalks hold nitrate, a feed that turns on the feeder.
z | Oats | oat hay; oat; avena; oat plant; avena sativa; wild oats | Oat hay is a classic nitrate story from the northern plains.
z | Wheat | barley; wheat pasture; barley grain; small grains; barley hay; rye; triticale; cereal rye; grain; cereal grain; rye plant; cereal grains; wheat grain | Lush green wheat can drop blood magnesium, and spilled grain sours the rumen.
z | Pearl millet | millet; pearlmillet; foxtail millet; pennisetum glaucum; setaria italica | It is chosen because it lacks cyanide, but it still stores nitrate.
z | Flax | linseed; linum; linum usitatissimum; yellow pine flax; linum neomexicanum; flaxseed | Linked to cyanide, though the seed is sold as a health food.
z | Arrowgrass | triglochin; seaside arrowgrass; marsh arrowgrass; arrow grass; triglochin maritima | Salty western marshes hide this cyanide plant among real grasses.
z | Saskatoon serviceberry | serviceberry; saskatoon; amelanchier; saskatoon berry; western serviceberry; juneberry; amelanchier alnifolia | Mule deer and cattle browse this berry bush, with cyanide in its twigs.
z | Elderberry | elder; sambucus; elderberries; black elder; red elderberry; elder tree | People make syrup from the fruit and forget the leaves have cyanide.
z | Hydrangea | hydrangeas; hydrangea macrophylla | A big garden bloom that few people connect with cyanide.
z | Nandina | heavenly bamboo; sacred bamboo; nandina domestica | Its red winter berries hold cyanide, better known for killing birds.
z | Rayless goldenrod | jimmyweed; burroweed; isocoma; jimmy weed; isocoma pluriflora; haplopappus; isocoma wrightii; southern goldenbush; isocoma tenuisecta; goldenrod; tremetone; burrobush | It gives Southwest cattle trembles, just like white snakeroot.
z | Sneezeweed | helenium; orange sneezeweed; bitter sneezeweed; helenium hoopesii; sneeze weed; dugaldia; helenium amarum; hymenoxys hoopesii; western sneezeweed | Sheep that graze it vomit green cud, the so-called spewing sickness.
z | Bitterweed | hymenoxys; western bitterweed; hymenoxys odorata; bitter rubberweed | Texas sheep ranchers fight it on overgrazed land in winter.
z | Horsebrush | tetradymia; littleleaf horsebrush; coal oil brush; spineless horsebrush; tetradymia glabrata; gray horsebrush; tetradymia canescens | Swollen heads in white-faced sheep follow it on the desert trail.
z | Prince's plume | stanleya; selenium accumulator; selenium weed; selenium-accumulating plant; desert princes plume; selenium indicator plant; stanleya pinnata; goldenweed; oonopsis | It soaks up selenium, and grazers lose hair and hooves.
z | Paterson's curse | echium; salvation jane; vipers bugloss; echium plantagineum; blue weed; blueweed; riverina bluebell; echium vulgare | Purple Australian hills hide a slow liver poison.
z | Heliotrope | heliotropium; common heliotrope; blue heliotrope; heliotropium europaeum; heliotropium amplexicaule | Its liver damage sets sheep up for a fatal copper release.
z | Fiddleneck | amsinckia; tarweed; coast fiddleneck; amsinckia intermedia | Curled like a violin, its seeds spoil grain on the West Coast.
z | Comfrey | symphytum; borage; symphytum officinale; russian comfrey | Herbal gardeners feed it to stock, not knowing of its liver toxin.
z | Mesquite | prosopis; prosopis glandulosa; honey mesquite; mesquite beans; prosopis juliflora; algarrobo; mesquite pods | Too many sweet pods pack the rumen and weaken the jaw.
z | Leucaena | lead tree; leucaena leucocephala; koa haole; jumbie bean; mimosine | A Hawaiian rumen microbe solved its hair loss problem in cattle.
z | Sesbania | bladderpod; glottidium; coffeebean; sesbane; bagpod; sesbania vesicaria; hemp sesbania; danglepod; glottidium vesicarium; sesbania punicea; bagpod sesbania; purple sesbane; daubentonia; sesbania drummondii; poison bean | Its rattling pods stay tempting on Gulf Coast pastures after frost.
z | Coffee senna | senna; cassia; sicklepod; coffeeweed; senna occidentalis; coffee weed; cassia occidentalis; senna obtusifolia; coffeepod; styptic weed; septicweed; sickle pod; wild coffee | Harvested with corn or soybeans, its beans destroy cow muscle.
z | Mulga fern | rock fern; cheilanthes; cloak fern; cheilanthes sieberi; woolly cloak fern | Australia's bracken stand-in causes the same bleeding.
z | Jimmy fern | notholaena; astrolepis; cochise scaly cloak fern; notholaena sinuata; jimmyfern | Texas sheep driven to water tremble with the jimmies.
z | Horsetail | equisetum; mares tail; marestail; field horsetail; equisetum arvense; scouring rush; marsh horsetail; equisetum palustre | Horses lose their vitamin to it, though cattle on marsh hay suffer as well.
z | Lechuguilla | agave; agave lechuguilla; agave plant; century plant | West Texas goats and sheep swell from this spiny desert plant.
z | Sacahuista | nolina; beargrass; nolina texana; nolina microcarpa; bear grass; bunchgrass nolina | Only the buds and flowers do harm, during a short spring window.
z | Puncturevine | tribulus; caltrop; puncture vine; tribulus terrestris; goathead; goathead weed; bullhead; geeldikkop plant; cathead; devils thorn; yellow vine | South African sheep get big yellow heads from this bike-tire enemy.
z | Thistle | variegated thistle; milk thistle; canada thistle; silybum; silybum marianum; musk thistle; carduus; plumeless thistle; blessed milk thistle; bull thistle; thistles; cirsium; carduus nutans | Some hold deadly nitrate, though thorns limit how much gets eaten.
z | Capeweed | arctotheca; cape weed; arctotheca calendula | Australian paddocks turn yellow with this nitrate-storing daisy.
z | Darling pea | swainsona; swainson pea; swainsona galegifolia; swainsona canescens; swainsona greyana; swainson peas | Australia's own locoweed, with the same strange staggering.
z | Morning glory | ipomoea; weir vine; poison morning glory; ipomoea carnea; shrubby morning glory; ipomoea calobra; ipomoea muelleri | Tropical goats and sheep crave it and then lose their balance.
z | Moldy sweet potato | sweet potato; sweet potatoes; ipomoea batatas; mouldy sweet potato | A fungus on the root sets off fatal lung trouble in cattle.
z | Gastrolobium | poison pea; heart-leaf poison; heartleaf; heart leaf bush; fluoroacetate plant; oxylobium; york road poison; box poison; heart-leaf poison bush; gastrolobium grandiflorum | It makes the same poison as 1080 bait, and local wildlife tolerate it.
z | Cape tulip | moraea; homeria; tulp; one-leaf cape tulip; yellow tulp; two-leaf cape tulip; blue tulp | South African farmers call it tulp, one of many heart poisons.
z | Mother of millions | bryophyllum; kalanchoe; bryophyllum delagoense; kalanchoe delagoensis; mother of thousands; devils backbone; bryophyllum daigremontianum | A houseplant gone wild that kills Queensland cattle in bloom.
z | Cestrum | green cestrum; day-blooming jessamine; night-blooming jessamine; green poisonberry; cestrum parqui; cestrum diurnum; night blooming jasmine; day jessamine; king of the day; wild jasmine; willow-leaved jessamine; chilean cestrum; cestrum laevigatum | Some kinds destroy the liver, and others flood cattle with vitamin D.
z | Dallisgrass | paspalum; paspalum staggers; paspalum dilatatum; argentine bahia; bahiagrass; dallis grass; claviceps paspali | A pasture grass whose seed fungus makes cattle shake.
z | Bermudagrass | bermuda grass; couch grass; cynodon; cynodon dactylon; coastal bermudagrass; bermuda grass hay; bermudagrass hay | Southern lawns and hay fields now and then give cattle tremors.
z | Kikuyu grass | kikuyu; kikuyugrass; pennisetum clandestinum; cenchrus clandestinus | Cattle stand at the trough and sham drink after caterpillars invade it.
z | Signal grass | brachiaria; brachiaria decumbens; urochloa; mulato grass; urochloa decumbens; brachiaria grass | Brazil's cheap cattle pasture burns the skin of lambs.
z | Panicum | panic grass; kleingrass; switchgrass; guinea grass; klein grass; fall panicum; panicum coloratum; panicum grass; witchgrass | Lambs on these summer grasses get bile crystals and sunburn.
z | Buffelgrass | setaria; buffel grass; tropical grass; elephant grass; oxalate grass; napier grass; setaria sphacelata; cenchrus ciliaris; pennisetum; napiergrass | Oxalate in tropical grass can drop blood calcium in new arrivals.
z | Ergotized grass | ergot; claviceps; ergotised grass; claviceps purpurea; ergoted grass; ergot fungus | Dark fungus bodies in the seed heads cut off blood to feet and ears.
z | Tobacco | nicotiana; wild tobacco; tree tobacco; nicotiana glauca; native tobacco; nicotiana tabacum; tobacco stalks; burley tobacco; desert tobacco | Farmers feeding waste stalks got bent-legged piglets and calves.
z | Marijuana | hemp; cannabis; cannabis sativa; industrial hemp; hemp plant | Legal hemp fields raised a new question about feeding it to cattle.
z | Belladonna | deadly nightshade; atropa; atropa belladonna | A witch's garden plant that British livestock rarely find.
z | Poppy | corn poppy; papaver; papaver rhoeas; field poppy; opium poppy; poppies; papaver somniferum; iceland poppy | Tasmanian sheep that raid opium fields walk in circles.
z | Spurge | euphorbia; leafy spurge; caper spurge; spurges; candelabra tree; petty spurge; snow on the mountain; euphorbia esula; sun spurge; caustic weed; caustic creeper; euphorbia maculata; wolf's milk; spotted spurge; euphorbia drummondii | The milky sap burns mouths, so few animals eat enough.
z | Dog's mercury | mercury; mercurialis; annual mercury; mercurialis perennis; mercurialis annua | British sheep in bare woods eat it and pass red urine.
z | Wild carrot | queen annes lace; daucus carota | Some extension lists include it, but the usual complaint is tainted milk.
z | Scotch broom | broom; cytisus; cytisus scoparius; spanish broom; common broom | A yellow roadside invader with weak alkaloids for heart and nerves.
z | Sweet pea | lathyrus; vetchling; everlasting pea; grass pea; singletary pea; lathyrus sativus; indian pea; lathyrus odoratus; flat pea; lathyrus hirsutus | The seeds cripple nerves, a problem known since ancient famines.
z | Soybean | soybeans; soya bean; soya; raw soybeans; glycine max; soybean hay | Too many raw beans bring bloat and bad rumen upset.
z | Cooktown ironwood | ironwood; erythrophleum; erythrophleum chlorostachys; ordeal tree; sasswood | A few leaves can kill a bullock in northern Australia.
z | Paddy melon | paddymelon; cucumis; wild cucumber; colocynth; citrullus; bitter apple; cucumis myriocarpus; citrullus colocynthis; prickly paddy melon; camel melon; bitter melon; afghan melon | Spiky little Outback melons tempt cattle when grass is gone.
z | Yellow oleander | thevetia; cascabela; thevetia peruviana; cascabela thevetia; be still tree; lucky nut; captain cook tree | A tropical garden cousin with the same deadly effect on the heart.
z | Beech | beechnut; beech nuts; beech mast; fagus; beechnuts; fagus sylvatica; beech tree | Fallen nuts resemble acorns, but they upset animals far less often.
z | Horseradish | armoracia; horseradish root; watercress | Hot mustard oil in the root burns the stomach.
z | Bryony | white bryony; bryonia; black bryony; tamus; dioscorea communis; bryonia dioica; tamus communis | Cattle that find its huge root are said to seek it again.
z | Coyotillo | karwinskia; karwinskia humboldtiana; tullidora | Goats and sheep in South Texas get limber leg from its fruit.
z | Ivy | english ivy; hedera; hedera helix; common ivy | Shepherds offer a little to sick sheep, but a lot makes cattle stagger.
z | Hoya | wax flower; hoya australis; waxflower | A porch plant whose wild Queensland kin give cattle fits.
z | Blue-green algae | cyanobacteria; algae; microcystis; anabaena; pond scum; nodularia; algal bloom | It is no true plant, yet range handbooks list this pond killer.
z | Copperweed | oxytenia; oxytenia acerosa; iva acerosa | A Colorado River plant that only local herders worry about.
z | Avocado | persea; avocado leaves; persea americana; avocado tree | Birds get the headlines, though leaves hurt udders and hearts.
z | Juniper | juniperus; western juniper; common juniper; juniperus communis; juniper needles; juniperus occidentalis | It holds the same abortion acid as pine needles, but is eaten less.
z | Monterey cypress | cypress; cupressus; cupressus macrocarpa; macrocarpa; hesperocyparis macrocarpa; cypress tree | New Zealand shelterbelts of it cost farmers late-term calves.
z | Sunflower | helianthus; helianthus annuus; sunflowers; wild sunflower | People see bird seed, but the stalks can store nitrate.
z | Tansy | tanacetum; tanacetum vulgare; common tansy | People often mean tansy ragwort, though the true herb has its own toxic oil.
z | Toxic grass | grass; grasses; fungus-infected grass; tremorgenic grass | Ordinary pasture grasses turn risky with frost, drought or fungus.
o | Labrador tea | ledum; bog rosemary; rhododendron groenlandicum; andromeda polifolia | Northern bogs hold this grayanotoxin plant, far from most barns.
o | Bluebell | bluebells; star of bethlehem; ornithogalum; hyacinthoides; english bluebell; chincherinchee; ornithogalum thyrsoides | Pretty woodland bulbs carry heart poisons, but few cows graze there.
o | Cassava | manihot; manioc; tapioca plant; manihot esculenta; yuca | A tropical staple whose peels carry cyanide for livestock.
o | Lima bean | phaseolus lunatus; java bean; butter bean | Wild kinds have enough cyanide to matter, unlike the ones at dinner.
o | Mountain mahogany | cercocarpus; birchleaf mountain mahogany | A tough western shrub that turns risky after it wilts.
o | Photinia | red tip photinia; photinia fraseri; red tip; christmas berry; heteromeles; toyon | A popular southern hedge releases cyanide when its trimmings wilt.
o | Eucalyptus | sugar gum; eucalyptus cladocalyx; gum tree; eucalypt | Koalas manage, but sheep have died on fallen sugar gum leaves.
o | Rubberweed | pingue; colorado rubberweed; pingue rubberweed; hymenoxys richardsonii | Its latex was once tested as a source of rubber.
o | Paperflower | psilostrophe; paperflowers; woolly paperflower; paper flower | Yellow blooms dry like paper, and only sheep seem to suffer.
o | Sagebrush | artemisia; big sagebrush; black sagebrush; artemisia tridentata; wormwood; fringed sage | A little is winter feed, but its oils upset hungry sheep's rumens.
o | Woody aster | xylorhiza; machaeranthera; tansyaster; tansy aster | Wyoming badlands grow this aster on selenium-rich soil.
o | Saltbush | atriplex; four-wing saltbush; fourwing saltbush; nuttall saltbush | Good desert forage that picks up selenium on the wrong soil.
o | Mimosa tree | mimosa; albizia; silk tree; albizia versicolor; albizia julibrissin; persian silk tree | Its bean pods cause twitching, both in Virginia yards and in Africa.
o | Nardoo | marsilea; marsilea drummondii; common nardoo | Famous for starving explorers, this fern gives sheep brain damage.
o | Male fern | dryopteris; dryopteris filix-mas; fern; ferns | Once a tapeworm cure, it blinds cattle that eat it.
o | Creeping indigo | indigo; indigofera; indigofera spicata; indigofera linnaei; birdsville indigo; indigofera hendecaphylla | Florida horses made it known, yet cattle are hurt by it too.
o | Bindweed | field bindweed; convolvulus; convolvulus arvensis | A gardener's enemy whose alkaloids also upset grazing animals.
o | Sida | sida carpinifolia; sida acuta; fanpetals; wireweed | South American goats and cattle stagger from this mallow.
o | Gidgee | gidyea; acacia georginae; georgina gidgee; gidgee tree; acacia; guajillo; acacia berlandieri; catclaw acacia; wattle | Desert acacias differ, but some stop hearts and others wobble goats.
o | Gifblaar | dichapetalum; dichapetalum cymosum; poison leaf; dichapetalum toxicarium; ratsbane | Drink water after these South African leaves and the heart stops.
o | Palicourea | palicourea marcgravii; amorimia; cafezinho; erva-de-rato; mascagnia | Brazil's chief cause of sudden death from plants in cattle.
o | Gousiekte plants | pavetta; pachystigma; fadogia; gousiekte plant; pavetta harborii | South African sheep drop dead weeks after they ate it.
o | Cotyledon | plakkies; tylecodon; pigs ears; cotyledon orbiculata | Goats and sheep that eat it hang their necks, called krimpsiekte.
o | Squill | urginea; slangkop; sea squill; drimia; drimia sanguinea; drimia maritima; red squill; sea onion | Used as rat poison long ago, it also kills Karoo sheep.
o | Solanum glaucophyllum | duraznillo blanco; solanum malacoxylon; duraznillo; enteque seco plant | Argentine cattle turn chalky inside from its natural vitamin D.
o | Golden oat grass | trisetum; yellow oat grass; trisetum flavescens; golden oatgrass; yellow oatgrass | Alpine pastures hold this grass that hardens arteries.
o | Lobelia | indian tobacco; cardinal flower; great lobelia; lobelia inflata; lobelia berlandieri | Its alkaloids act like nicotine, and Texas ranchers know one kind.
o | Pituri | duboisia; corkwood; duboisia hopwoodii; duboisia myoporoides; corkwood tree | Outback travelers' camels and cattle died on this nicotine bush.
o | Henbane | hyoscyamus; hyoscyamus niger; black henbane; stinking nightshade | A stinking weed of old ruins with the same poison as belladonna.
o | Matrimony vine | goji; lycium; boxthorn; wolfberry; lycium halimifolium; african boxthorn | A thorny old homestead vine blamed for calf and sheep deaths.
o | Groundcherry | physalis; ground cherry; nicandra; apple of peru; chinese lantern plant | Its papery husk hides unripe fruit with nightshade alkaloids.
o | Corn cockle | agrostemma; corncockle; agrostemma githago; corn campion | Old grain fields were pink with it before seed was cleaned.
o | Soapwort | cow cockle; saponaria; bouncing bet; vaccaria; saponaria officinalis; cowherb | It makes suds in water and does much the same harm to a gut.
o | Inkweed | drymaria; drymaria pachyphylla; thickleaf drymary; thick-leaved drymary | A flat little desert plant of West Texas that kills overnight.
o | Prickly poppy | argemone; argemone mexicana; mexican poppy; mexican prickly poppy | Too spiny to graze, though its oily seeds contaminate feed.
o | Dutchman's breeches | dicentra; bleeding heart; staggerweed; dicentra cucullaria; squirrel corn | Little white trousers on a stem give Eastern woodland cattle staggers.
o | Corydalis | fitweed; fumewort; fumitory; fumaria; corydalis caseana | Mountain stream banks grow this quick killer of cattle and sheep.
o | Greater celandine | chelidonium; bloodroot; chelidonium majus; sanguinaria | Its orange sap was once dabbed on warts.
o | Caustic vine | sarcostemma; cynanchum; monkey rope; cynanchum viminale; sarcostemma viminale; sarcostemma australe | A leafless Australian climber that gives sheep fits.
o | Physic nut | jatropha; croton; croton weed; jatropha curcas; bellyache bush; jatropha gossypiifolia; barbados nut | A hedge plant and biofuel crop with a poison close to ricin.
o | Fly poison | staggergrass; amianthium; crow poison; amianthium muscaetoxicum; stagger grass; crowpoison | Early Appalachian pastures lose cattle to it before grass grows.
o | Atamasco lily | zephyranthes; rain lily; zephyr lily; cooperia; cooperia pedunculata; zephyranthes atamasca | A white Southern spring lily with a troublesome bulb.
o | Blind grass | stypandra; candyup poppy; stypandra glauca; stypandra imbricata; nodding blue lily | Its name warns that sheep in Western Australia lose their sight.
o | Onion weed | branched onion weed; trachyandra; asphodelus; trachyandra divaricata | Sheep on Perth's sandy coast store pigment in their nerves from it.
o | Giant hogweed | hogweed; heracleum; heracleum mantegazzianum; cow parsnip; common hogweed | Sheep and cattle eat much of it, but udders and noses may blister.
o | Bishop's weed | ammi; ammi majus; bishopweed; greater ammi | Its juice and strong sun together blister white cattle.
o | Spring parsley | cymopterus; cymopterus watsonii | Ewes with sunburned udders refuse to nurse their lambs.
o | Wild parsnip | pastinaca; pastinaca sativa; parsnip | Roadside sap that burns people can burn white sheep as well.
o | African rue | rue; peganum; peganum harmala; harmal; wild rue; syrian rue | A bitter desert invader that Southwest cattle avoid until starving.
o | False indigo | baptisia; wild indigo; baptisia australis; baptisia leucophaea; plains wild indigo | A prairie garden flower that cattle rarely eat enough of.
o | Mescal bean | texas mountain laurel; sophora; sophora secundiflora; frijolillo; mescalbean; silky sophora | Its hard red seeds pass harmlessly unless they are cracked.
o | Golden banner | thermopsis; false lupine; mountain thermopsis; golden pea; golden bean; buffalo pea; thermopsis montana; yellow pea; prairie thermopsis | Western cattle that eat it lie down and cannot get up.
o | Goat's rue | galega; galega officinalis; professor weed | Its chemistry led to a diabetes drug, but French sheep die of it.
o | Crown vetch | coronilla; crownvetch; securigera; securigera varia | Planted on highway banks, it holds the toxin of poisonous milkvetch.
o | Birdsfoot trefoil | lotus; lotus corniculatus; bird's-foot trefoil; trefoil; lotus australis | A good bloat-free forage that can carry a little cyanide.
o | Rosary pea | jequirity; abrus; precatory bean; crab's eye; gidee-gidee; abrus precatorius; jequirity bean | A pretty bead with a poison like ricin, seldom in pastures.
o | Black bean | castanospermum; moreton bay chestnut; castanospermum australe; black bean tree | Queensland rainforest pods that look like huge chestnuts.
o | Tephrosia | indigo pea; hoary pea; tephrosia apollinea; fish poison plant | People tossed it in rivers to stun fish.
o | Finger cherry | rhodomyrtus; rhodomyrtus macrocarpa; native loquat | It was blamed for sudden blindness in children and cattle.
o | Ellangowan poison bush | eremophila; eremophila deserti; turkey bush; dogwood poison bush | Traveling stock are the victims on Australian droving routes.
o | Ngaio | boobialla; myoporum; ngaio tree; myoporum laetum; mousehole tree | New Zealand's coastal shelter tree turns sheep yellow and sunburned.
o | Poison peach | trema; peach-leaf poison bush; trema tomentosa; native peach | Its leaves kill liver cells almost overnight in Queensland.
o | Tutu | coriaria; tutu plant; coriaria myrtifolia; coriaria arborea; redoul | Captain Cook's first New Zealand sheep are said to have died of it.
o | Yellow-wood | terminalia; yellowwood; terminalia oblongata; yellow-wood tree | A Queensland shade tree that damages kidneys in drought.
o | Grass tree | xanthorrhoea; xanthorrhoea johnsonii | Cattle that eat its spikes walk sideways and dribble urine.
o | Strychnine tree | strychnine; strychnos; strychnos nux-vomica; nux vomica; strychnine bush; strychnine plant | Its seeds supply the famous poison of detective novels.
o | Wedelia | yellow daisy; wedelia asperrima; sunflower daisy | Hungry sheep in northern Australia die fast of liver damage from it.
o | Crownbeard | verbesina; golden crownbeard; verbesina encelioides; cowpen daisy; wild sunflower daisy | It fills sheep chests with fluid, both in America and Australia.
o | Tie bush | wikstroemia; wikstroemia indica; tiebush | A bright red berry shrub of coastal Queensland cattle country.
o | Lamb poison | isotropis; isotropis cuneifolia; granny bonnets | The common name tells exactly who dies from it.
o | Rubber vine | cryptostegia; cryptostegia grandiflora; rubbervine | It smothers Queensland rivers and carries a heart poison.
o | Balloon cotton | gomphocarpus; red-head cotton bush; calotropis; giant milkweed; balloon cotton bush; swan plant; calotropis procera; sodom apple | Its puffy pods belong to a milkweed relative.
o | Pheasant's eye | adonis; adonis microcarpa; adonis aestivalis; summer pheasants eye | A red-flowered hay weed whose heart poison hurts horses most.
o | Allamanda | golden trumpet; allamanda cathartica | A showy Florida vine with a purgative sap.
o | Bushman's poison | carissa; acokanthera; adenium; desert rose; impala lily; acokanthera oppositifolia | African hunters used it to tip their arrows.
o | Reed sweet grass | glyceria; glyceria maxima; sweet grass; mannagrass; manna grass; reed sweetgrass; floating sweet grass; tall manna grass | Young shoots by the pond released cyanide in Australian and Danish cattle.
o | Sweet vernal grass | anthoxanthum; anthoxanthum odoratum; sweet vernal; vernal grass | Moldy hay from it makes cattle bleed, just like sweet clover.
o | Blown grass | agrostis; polypogon; annual beard grass; annual beardgrass; beard grass; bentgrass; lachnagrostis; chewings fescue; lachnagrostis filiformis | Floods let the ryegrass germ grow in its seed heads.
o | Velvetgrass | velvet grass; holcus lanatus; yorkshire fog; holcus; common velvetgrass | Soft gray leaves can carry some cyanide after stress.
o | Sleepygrass | achnatherum; sleepy grass; drunken horse grass; stipa; achnatherum inebrians; achnatherum robustum | Its fungus makes horses doze and, less often, cattle.
o | Vermeerbos | vermeersiekte bush; geigeria; vomiting disease bush; geigeria ornativa; vermeerbush | South African sheep bring up their cud for weeks after it.
o | Bitterbos | chrysocoma; bitterbush; chrysocoma ciliata; bitter bush | Kids and lambs shed their hair when the mothers graze it.
o | Kraalbos | galenia; galenia africana; geelbos; waterpens plant | Goats and sheep swell with belly fluid from this Karoo bush.
o | Ganskweek | lasiospermum; lasiospermum bipinnatum | Its liver poison appears on frosted South African wheat stubble.
o | Dimorphotheca | bietou; osteospermum; cape daisy; african daisy; cape marigold | This cheerful garden daisy releases cyanide in the wild Cape.
o | Athanasia | klaaslouwbos; athanasia trifurcata; asaemia; asaemia axillaris | A Cape shrub linked to swollen, sun-sore sheep heads.
o | Stagger weed | stachys; stachys arvensis; staggerweed mint | Working stock tremble when driven, then recover with rest.
o | Mintweed | mint weed; salvia; salvia reflexa; annual sage; lanceleaf sage | Droving routes in Queensland have lost cattle to its nitrate.
o | Henbit | lamium; dead nettle; lamium amplexicaule; deadnettle; henbit deadnettle | Sheep shiver when chased off this small purple lawn weed.
o | Inula | inula conyza; stinkwort; dittrichia; dittrichia graveolens; inula graveolens | Its barbed seeds stab the gut wall and open the way to clostridia.
o | Buckwheat | fagopyrum; fagopyrum esculentum; common buckwheat; tartary buckwheat | It gave its Latin name, fagopyrism, to sun-triggered skin burns.
o | Smartweed | polygonum; knotweed; smart weed; knotgrass; smartweeds; polygonum aviculare; persicaria; water pepper; water smartweed; ladys thumb | Peppery ditch plants redden light skin and can store nitrate.
o | Purslane | portulaca; portulaca oleracea; common purslane; trianthema; giant pigweed; black pigweed; trianthema portulacastrum | A salad green that carries oxalate when stock are starved.
o | Iceplant | ice plant; mesembryanthemum; mesembryanthemum crystallinum; psilocaulon; asbos; slender iceplant | Sheep collapse from low calcium after grazing this glittering plant.
o | Soda bush | neobassia; red spinach; neobassia proceriflora; new zealand spinach; tetragonia; trianthema triquetra | Traveling Australian sheep fill up on its oxalate and go down.
o | Mallow | malva; marshmallow weed; small-flowered mallow; malva parviflora; malva neglecta; cheeseweed; malva sylvestris; little mallow; common mallow; dwarf mallow; marshmallow | Driven sheep shake and stop, known as staggers in Australia.
o | Marsh marigold | caltha; kingcup; caltha palustris; cowslip marsh marigold; king cup | A wetland buttercup that burns the mouth when fresh.
o | Anemone | wood anemone; pasque flower; pulsatilla; windflower | An early woodland bloom with the buttercup family's blistering juice.
o | Clematis | old mans beard; travellers joy; traveler's joy; virgins bower; clematis vitalba | A climbing hedge plant that irritates any mouth that tries it.
o | Karaka | karaka tree; karaka berry; karaka berries; corynocarpus; corynocarpus laevigatus; new zealand laurel | A New Zealand tree whose kernels mostly make news for poisoning dogs.
o | Holly | ilex; english holly; american holly; holly berries; ilex aquifolium; ilex opaca | Usually mild, and better known as a holiday hazard for pets.
o | Baneberry | actaea; dolls eyes; actaea spicata | White berries with a black dot look like doll's eyes.
o | Spindle | euonymus; spindle tree; euonymus europaeus; spindleberry | Pink and orange hedge fruit has been blamed in old British reports.
o | Buckthorn | rhamnus; alder buckthorn; rhamnus cathartica; frangula; purging buckthorn | A strong laxative in the bark and berries works on cows too.
o | Mistletoe | phoradendron; viscum; viscum album; american mistletoe | Storm-felled branches put this Christmas plant within reach.
o | Daphne | mezereon; spurge laurel; daphne mezereum; daphne laureola | A sweet-smelling shrub whose bark blisters skin and gut.
o | Arum | cuckoo pint; arum lily; lords and ladies; zantedeschia; arum maculatum; calla lily; cuckoopint; calla; jack-in-the-pulpit; jack in the pulpit; arisaema | Needle crystals sting the mouth, so one bite is often enough.
o | Taro | elephant ear; dieffenbachia; philodendron; colocasia; dumb cane | House and swamp plants with needle crystals rarely meet a cow.
o | Stinging nettle | nettle; urtica; nettles; bull nettle; stinging nettles; urtica dioica | The sting is real, though wilted ones are used as hay.
o | Baccharis | silverling; yerba de pasmo; groundsel tree; baccharis coridifolia; baccharis halimifolia; sea myrtle; mio-mio; eastern baccharis; romerillo; consumption weed; baccharis pteronioides | New arrivals to South American pasture die, while locals avoid it.
o | Sumpweed | iva; marsh elder; marshelder; iva angustifolia; narrowleaf sumpweed | Texas cows have lost calves after grazing it.
o | Tung tree | aleurites; vernicia; tung nut; aleurites fordii; tung oil tree; vernicia fordii; tung | Gulf Coast oil orchards poisoned cattle that ate the prunings.
o | Quinine bush | bitter bark; alstonia; alstonia constricta | Farmers knew it for a bitter bark before they knew its strychnine effect.
o | Stinkwood | zieria; zieria arborescens | Tasmanian cattle that eat it drown in their own lung fluid.
o | Whitewood | atalaya; atalaya hemiglauca; cattle bush | Horses go walkabout from it, and cattle are hurt less often.
o | Lodgepole pine | pinus contorta; monterey pine; pinus radiata; radiata pine | Ponderosa's neighbor in the Rockies carries the same needle acid.
o | Parsley | celery; fool's parsley; aethusa; petroselinum | Large amounts of this kitchen herb let sunlight burn sheep.
o | Prickly pear | opuntia; cactus; pricklypear | Ranchers burn off the spines, but stock can still be hurt by eating it.
o | Thamnosma | thamnosma texana; blister weed; thamnosma texanum | A small Texas desert plant that burns white cattle in the sun.
q | Ponderosa pine | pine; pine needles; pinus ponderosa; western yellow pine; pine needle; pinus; pine tree; bull pine; yellow pine; ponderosa pine needles; ponderosa | The needles can make pregnant cattle lose their calves. Sheep and deer are not affected.
o | Iris | blue flag; yellow flag; flag iris; irises; iris versicolor; iris pseudacorus | Calves have been poisoned, though most people know it only as a garden flower.
o | Mayapple | may apple; mandrake; podophyllum; american mandrake; podophyllum peltatum | Woodland cattle rarely bother this umbrella-shaped plant, which gives a wart drug.
o | Poinsettia | christmas plant; euphorbia pulcherrima | A spurge with irritating sap whose deadly reputation is mostly legend.
o | Rangiora | brachyglottis; brachyglottis repanda | A New Zealand shrub with ragwort-type liver poison, rarely blamed today.
o | Russian knapweed | acroptilon; acroptilon repens; knapweed | Horses are the known victims, yet sheep deaths appear in Canadian lists.
o | Rabbitbrush | rubber rabbitbrush; rabbitbush; chrysothamnus; ericameria | A western shrub with a bad smell, so stock seldom eat enough to suffer.
o | Suckleya | poison suckleya; suckleya suckleyana | This cyanide plant grows on drying pond edges of the Great Plains.
o | Rusty menziesia | menziesia; false azalea; fools huckleberry | A mountain relative of rhododendron that has killed sheep in the West.
o | Scarlet pimpernel | pimpernel; anagallis; anagallis arvensis | Better known as a novel, though sheep and calves have died from it.
o | Coneflower | rudbeckia; black-eyed susan; cutleaf coneflower; golden glow; rudbeckia laciniata | Cheerful prairie daisies that few owners would suspect of harming sheep.
x | Poison ivy | poison oak | It blisters people, but cattle, sheep and goats graze it without trouble.
x | Timothy | timothy hay; orchardgrass; orchard grass; dandelion; dandelions; timothy grass; plantain; chicory; plantain weed | It is a normal feed or harmless pasture plant for cattle and sheep.
x | Yellow star thistle | yellow starthistle; centaurea solstitialis; black walnut; hoary alyssum; berteroa; juglans nigra; red maple; acer rubrum; walnut; box elder; boxelder; acer negundo; star thistle | It is known for poisoning horses, not cattle or sheep.
x | Cyclamen | cotoneaster; wisteria; persian violet; sowbread | It can sicken pets or people, but we found no good reports in cattle or sheep.
x | Tiger lily | daylily; lilium; asiatic lily; daylilies; stargazer lily; easter lily | It is known for kidney failure in cats, not in cattle or sheep.
`),
  prompt("body-cell-type", "A type of cell in the body", "Any normal cell of any animal, from any tissue or stage of development.", `
h | Red blood cell | erythrocyte; RBC; red cell; red blood cells; erythrocytes; RBCs; red blood corpuscle; nucleated red blood cell; red cells; blood cell; spherocyte; acanthocyte; ghost cell; nucleated red blood; ghost | The most familiar cell, drawn in every school science book.
h | White blood cell | leukocyte; WBC; white cell; leucocyte; leukocytes; white blood cells; WBCs; leucocytes; granulocyte; immune cell; granulocytes; polymorphonuclear cell; mononuclear cell; inflammatory cell; agranulocyte; polymorphonuclear; mononuclear; inflammatory | The general defender, which blood counts split into five kinds.
h | Neuron | nerve cell; neurone; neurons; brain cell; nerve cells; unipolar neuron; multipolar neuron; neural cell; neural | Every biology student has drawn one with its long tail.
h | Skin cell | keratinocyte; epidermal cell; keratinocytes; skin cells; corneocyte; squame; basal keratinocyte; prickle cell; spinous cell; epidermal keratinocyte; squamous keratinocyte; granular cell; prickle cells; epidermal; prickle; spinous; granular | An easy everyday answer, though keratinocyte is the proper name.
h | Muscle cell | muscle fiber; myocyte; muscle cells; skeletal muscle cell; skeletal muscle fiber; myofiber; skeletal muscle; muscle fibre; myocytes; striated muscle cell; type I fiber; type II fiber; fast twitch fiber; slow twitch fiber; muscle fibers; red muscle fiber; white muscle fiber | Long, striped and simple to remember from the gym or the lab.
p | Mast cell | mast cells; mastocyte; mastocytes; mast | The clever pick for dog people, famous for the tumor named after it.
m | Neutrophil | neutrophils; PMN; heterophil; band cell; band neutrophil; seg; segmented neutrophil; heterophils; neutrophil granulocyte; polymorphonuclear leukocyte; polymorphonuclear neutrophil; bands; segs; polymorph; band; immature neutrophil | Vet staff count these every day, so it comes right after white cell.
m | Lymphocyte | lymphocytes; small lymphocyte; lymphoid cell; reactive lymphocyte; plasmacytoid lymphocyte; lymphoid cells; lymphoid | The round one with little cytoplasm, second on the blood smear.
m | Monocyte | monocytes; mononuclear phagocyte; mononuclear phagocytes | The large, horseshoe-shaped one that students mix up with others.
m | Eosinophil | eosinophils; eosinophilic granulocyte; eosinophil granulocyte | Pink granules and worms go together on every quiz.
m | Basophil | basophils; basophil granulocyte | The rarest white cell on a smear, which is how people remember it.
m | Macrophage | macrophages; phagocyte; phagocytes; tissue macrophage; resident macrophage; alveolar macrophage; dust cell; foam cell; hemophagocytic macrophage; scavenger cell; siderophage; scavenger | The big eater of debris and germs.
m | Platelet | platelets; thrombocyte; thrombocytes | A cell fragment in mammals, a full cell in birds, so purists hesitate.
m | T cell | T lymphocyte; helper T cell; cytotoxic T cell; regulatory T cell; T cells; T helper cell; CD4 cell; CD8 cell; killer T cell; memory T cell; suppressor T cell; Treg; T lymphocytes; Th1 cell; Th2 cell; Th17 cell; CD4 T cell; CD8 T cell; naive T cell; gamma delta T cell; thymocyte; T follicular helper cell; WC1 cell; cd4; cd8; cd4 t cell; cd8 t cell; helper t; cytotoxic t; regulatory t; t helper; killer t; memory t; suppressor t; th1; th2; th17; cd4 t; cd8 t; naive t; gamma delta t; t follicular helper; wc1 | Immunology news made this one better known than its plain family name.
m | B cell | B lymphocyte; memory B cell; B cells; B lymphocytes; naive B cell; germinal center B cell; centroblast; centrocyte; memory b; naive b; germinal center b | The antibody maker's younger form, usually named after the T cell.
m | Plasma cell | plasma cells; plasmacyte; plasmacytes; plasmablast; antibody-secreting cell; mott cell; plasma; antibody-secreting; mott | The clock-face nucleus sticks after the first cytology class.
m | Natural killer cell | NK cell; natural killer; killer cell; NK cells; natural killer cells; large granular lymphocyte; NK | A dramatic name that people love, though they rarely meet it.
m | Stem cell | hematopoietic stem cell; mesenchymal stem cell; embryonic stem cell; stem cells; progenitor cell; adult stem cell; multipotent stem cell; pluripotent stem cell; mesenchymal stromal cell; MSC; HSC; totipotent cell; tissue stem cell; precursor cell; hemocytoblast; pluripotent cell; undifferentiated cell; induced pluripotent stem cell; bone marrow stem cell; progenitor cells; hematopoietic progenitor; stem; hematopoietic stem; mesenchymal stem; embryonic stem; progenitor; adult stem; multipotent stem; pluripotent stem; mesenchymal stromal; totipotent; pluripotent; undifferentiated; induced pluripotent stem; bone marrow stem | A news favorite, used in horse tendons as well as research.
m | Fat cell | adipocyte; adipose cell; lipocyte; adipocytes; fat cells; brown adipocyte; white adipocyte; brown fat cell; beige adipocyte; white fat cell; preadipocyte; signet ring cell; signet ring | Lumps on old dogs make this one easy to recall.
m | Osteoblast | osteoblasts; bone-forming cell; bone cell; bone cells; bone lining cell; bone-forming; bone lining | The builder of bone, easily mixed up with its destroying partner.
m | Osteoclast | osteoclasts; bone-resorbing cell; chondroclast; bone-resorbing | The bone eater, remembered by the letter c for chew.
m | Osteocyte | osteocytes; mature bone cell; mature bone | A bone cell trapped in its own work, named third of the three.
m | Chondrocyte | cartilage cell; chondroblast; chondrocytes; cartilage cells; chondroblasts; hypertrophic chondrocyte | Cartilage sellers print this word on joint supplement labels.
m | Fibroblast | fibroblasts; fibrocyte; connective tissue cell; fibrocytes; corneal fibroblast; stromal cell; connective tissue cells; stromal cells; dermal fibroblast; reticular fibroblast; stromal | The scar maker, seen in every healing wound slide.
m | Epithelial cell | epithelial cells; epithelium; columnar epithelial cell; cuboidal cell; cuboidal epithelial cell; columnar cell; lining cell; mucosal cell; cuboidal; columnar; epithelial; columnar epithelial; cuboidal epithelial; lining; mucosal | Urine and ear swabs show plenty, though the word is very broad.
m | Endothelial cell | endothelial cells; endothelium; endotheliocyte; vascular endothelial cell; lymphatic endothelial cell; high endothelial cell; high endothelial venule cell; fenestrated endothelial cell; endothelial; vascular endothelial; lymphatic endothelial; high endothelial; fenestrated endothelial | It lines every vessel, and people often confuse it with epithelium.
m | Hepatocyte | liver cell; hepatocytes; liver cells | The liver's worker, a simple Greek and Latin construction.
m | Sperm | spermatozoon; sperm cell; spermatozoa; male gamete; sperm cells | The one with a tail, known to anyone who has watched a semen check.
m | Egg cell | ovum; oocyte; egg; oocytes; ova; female gamete; oogonium; secondary oocyte; primary oocyte; polar body; oogonia | The largest cell in the body, and a whole yolk in a bird.
m | Cardiomyocyte | heart muscle cell; cardiac myocyte; cardiac muscle cell; cardiomyocytes; heart cell; cardiac muscle fiber; atrial cardiomyocyte; ventricular cardiomyocyte; heart cells; cardiac cell; atrial myocyte; cardiac | It beats on its own in a dish, a fact people love.
m | Smooth muscle cell | smooth muscle; vascular smooth muscle cell; smooth muscle cells; smooth myocyte; smooth muscle fiber; leiomyocyte; detrusor cell; vascular smooth muscle; detrusor | It moves gut and vessels out of sight and out of mind.
m | Astrocyte | glial cell; astroglia; glia; neuroglia; astrocytes; glial cells; radial glia; neuroglial cell; radial glial cell; macroglia; fibrous astrocyte; protoplasmic astrocyte; glial; neuroglial; radial glial | The star-shaped helper of the brain, first of the glia to be named.
m | Melanocyte | pigment cell; melanocytes; melanoblast; pigment cells; melanophore; chromatophore; pigment | It colors skin and coat, and its tumor keeps it well known.
m | Goblet cell | goblet cells; mucous cell; mucus cell; mucus-secreting cell; mucous cells; mucous neck cell; foveolar cell; mucin-secreting cell; mucus-producing cell; surface mucous cell; goblet; mucous; mucus-secreting; mucous neck; foveolar; mucin-secreting; mucus-producing; surface mucous | A cell shaped like a wine glass is hard to forget.
m | Rod cell | rod; rods; rod photoreceptor; rod cells; photoreceptor; photoreceptor cell; photoreceptors; rods and cones; photoreceptor cells | Dogs and cats have plenty for night vision, a common trivia item.
z | Reticulocyte | reticulocytes; polychromatophil; polychromatic erythrocyte; immature red blood cell; punctate reticulocyte; aggregate reticulocyte; immature red blood | A teenage red cell counted to judge an anemia.
z | Dendritic cell | dendritic cells; follicular dendritic cell; antigen-presenting cell; interdigitating cell; plasmacytoid dendritic cell; APC; professional antigen presenting cell; veiled cell; dendritic; follicular dendritic; antigen-presenting; interdigitating; plasmacytoid dendritic; professional antigen presenting; veiled | It shows germs to the immune system, a job few can name.
z | Megakaryocyte | megakaryocytes; megakaryoblast; promegakaryocyte | The giant of the marrow that sheds platelets.
z | Kupffer cell | kupffer cells; liver macrophage; stellate macrophage; stellate sinusoidal macrophage; kupffer | The liver's own macrophage, a named cell that students like.
z | Microglia | microglial cell; microglial cells; microgliocyte; hortega cell; microglial; hortega | The brain's cleaner that is not truly related to other glia.
z | Oligodendrocyte | oligodendroglia; oligodendrocytes; oligodendroglial cell; oligodendrocyte precursor cell; oligodendroglial; oligodendrocyte precursor | It wraps nerve fibers in the brain, with a mouthful of a name.
z | Schwann cell | schwann cells; neurolemmocyte; neurilemma cell; lemmocyte; schwann; neurilemma | The wrapper of nerves outside the brain, known from nerve tumors.
z | Ependymal cell | ependymal cells; ependymocyte; ependyma; ependymal | It lines the fluid spaces of the brain, last on most glia lists.
z | Purkinje cell | purkinje cells; purkinje neuron; purkinje fiber; purkinje fibre; purkinje fiber cell; purkinje fibers; purkinje neurons; purkinje | Kittens with a small cerebellum bring this name up in class.
z | Hair cell | cochlear hair cell; inner hair cell; outer hair cell; vestibular hair cell; hair cells; auditory hair cell; sensory hair cell; supporting cell of the organ of corti; deiters cell; hensen cell; pillar cell; claudius cell; hair; cochlear hair; inner hair; outer hair; vestibular hair; auditory hair; sensory hair; deiters; hensen; pillar; claudius | It hears instead of growing hair, which misleads people.
z | Beta cell | pancreatic beta cell; islet cell; insulin-secreting cell; insulin-producing cell; beta cells; pancreatic islet cell; islet beta cell; islet cells; pancreatic cell; pancreas cell; islet of langerhans cell; beta; pancreatic beta; insulin-secreting; insulin-producing; islet beta; pancreatic | Diabetes makes the insulin maker known, more than its neighbors.
z | Acinar cell | pancreatic acinar cell; serous cell; acinar cells; exocrine pancreatic cell; pancreatic exocrine cell; salivary acinar cell; salivary gland cell; serous acinar cell; serous demilune cell; serous cells; acinar; pancreatic acinar; serous; exocrine pancreatic; pancreatic exocrine; salivary acinar; serous acinar; serous demilune | It makes digestive juice, the forgotten side of the pancreas.
z | Parietal cell | oxyntic cell; parietal cells; acid-secreting cell; oxyntic cells; stomach acid cell; parietal; oxyntic; acid-secreting | The acid pump cell, familiar from ulcer drug lectures.
z | Chief cell | peptic cell; zymogenic cell; chief cells; peptic cells; gastric chief cell; zymogen cell; chief; peptic; zymogenic; gastric chief; zymogen | It has two homes, the stomach and the parathyroid.
z | Enterocyte | intestinal epithelial cell; absorptive cell; colonocyte; enterocytes; intestinal cell; colonocytes; intestinal absorptive cell; brush border cell; crypt cell; villus cell; intestinal epithelial; absorptive; intestinal; intestinal absorptive | The gut's absorber, a parvo and rotavirus target.
z | Enteroendocrine cell | g cell; enterochromaffin cell; argentaffin cell; I cell; neuroendocrine cell; enterochromaffin-like cell; ECL cell; S cell; K cell; L cell; APUD cell; kulchitsky cell; gastrin cell; enteroendocrine cells; pulmonary neuroendocrine cell; mo cell; enterochromaffin; enteroendocrine; argentaffin; neuroendocrine; enterochromaffin-like; ecl; apud; kulchitsky; pulmonary neuroendocrine | Scattered through the gut, each named by a single letter.
z | Podocyte | podocytes; visceral epithelial cell; glomerular epithelial cell; glomerular podocyte; visceral epithelial; glomerular epithelial | The kidney filter's foot-shaped cell, a term from renal biopsies.
z | Mesangial cell | mesangial cells; intraglomerular mesangial cell; extraglomerular mesangial cell; lacis cell; glomerular mesangial cell; mesangial; intraglomerular mesangial; extraglomerular mesangial; lacis; glomerular mesangial | It props up the filter's loops, near the end of a renal list.
z | Juxtaglomerular cell | JG cell; granular cell of the kidney; juxtaglomerular cells; renin-secreting cell; macula densa cell; macula densa; juxtaglomerular granular cell; juxtaglomerular; renin-secreting; juxtaglomerular granular | It releases renin, which only fluid-balance fans remember.
z | Renal tubular cell | proximal tubule cell; kidney cell; intercalated cell; principal cell; renal tubular epithelial cell; proximal tubular cell; renal epithelial cell; collecting duct cell; distal tubule cell; kidney cells; tubular epithelial cell; renal tubular cells; renal tubular epithelial cells; renal cell; tubular cell; renal tubular; intercalated; renal tubular epithelial; proximal tubular; renal epithelial; tubular epithelial; renal; tubular | Casts in urine come from these, though most people say kidney cell.
z | Pneumocyte | type II pneumocyte; type I pneumocyte; alveolar cell; type 2 pneumocyte; alveolar epithelial cell; lung cell; pneumonocyte; pneumocytes; type 1 pneumocyte; type II alveolar cell; lung cells; alveolar type II cell; type I alveolar cell; surfactant cell; alveolar; alveolar epithelial; type ii alveolar; alveolar type ii; type i alveolar | Newborn lungs need one kind to make surfactant.
z | Club cell | clara cell; bronchiolar exocrine cell; club cells; clara cells; club; clara; bronchiolar exocrine | A renamed airway cell, once called after a doctor with a dark past.
z | Leydig cell | interstitial cell; leydig cells; interstitial cells of leydig; interstitial cell of leydig; testicular interstitial cell; testosterone-secreting cell; interstitial cells; leydig; interstitial; testicular interstitial; testosterone-secreting | It makes testosterone, and its tumor shows up in old dogs.
z | Sertoli cell | sertoli cells; nurse cell; sustentacular cell; sustentacular cells; supporting cell; sertoli; nurse; sustentacular; supporting | Known through the tumor that makes male dogs look female.
z | Granulosa cell | granulosa cells; follicular cell of the ovary; granulosa | A mare ovary tumor keeps this name in horse practice.
z | Spermatocyte | spermatogonium; spermatid; spermatogonia; spermatids; spermatocytes; primary spermatocyte; secondary spermatocyte; spermatogonial stem cell; spermatogonial stem | Sperm go through stages with names that blur together.
z | Trophoblast | cytotrophoblast; syncytiotrophoblast; binucleate cell; trophoblasts; blastocyst cell; trophoblast cell; binucleate trophoblast cell; trophoblast giant cell; binucleate; binucleate trophoblast; trophoblast giant | The early embryo's outer layer builds the placenta.
z | Follicular cell | thyroid follicular cell; thyrocyte; thyroid cell; follicular cells; thyroid epithelial cell; follicular epithelial cell; thyrocytes; thyroid cells; follicular; thyroid follicular; thyroid epithelial; follicular epithelial | It makes thyroid hormone, though most people stop at the gland.
z | C cell | parafollicular cell; parafollicular cells; C cells; calcitonin-secreting cell; calcitonin cell; parafollicular; calcitonin-secreting | Calcium's quiet partner hides between the thyroid follicles.
z | Chromaffin cell | pheochromocyte; adrenal medulla cell; chromaffin cells; adrenal medullary cell; pheochromocytes; chromaffin; adrenal medullary | It pumps adrenaline, and only adrenal tumors bring it up.
z | Pituitary cell | corticotroph; somatotroph; lactotroph; gonadotroph; thyrotroph; melanotroph; mammotroph; chromophobe; acidophil; corticotrope; somatotrope; lactotrope; gonadotrope; thyrotrope; pituitary basophil; melanotrope; corticotrophs; folliculostellate cell; folliculostellate | Each hormone has its own maker, named by adding troph.
z | Pinealocyte | pineal cell; pinealocytes; pineal gland cell; pineal chief cell; pineal; pineal chief | It makes melatonin, which horse breeders manage with lamps.
z | Satellite cell | myosatellite cell; muscle stem cell; myoblast; satellite cells; myosatellite cells; myotube; myoblasts; muscle precursor cell; muscle satellite cell; satellite; myosatellite; muscle stem; muscle precursor; muscle satellite | It repairs torn muscle, a term from exercise science.
z | Tenocyte | tendon cell; tenoblast; ligament cell; ligamentocyte; tenocytes; tendon cells; tendon fibroblast; ligament fibroblast | Racehorse tendon research made this cell better known.
z | Synoviocyte | synovial cell; synovial lining cell; synovial fibroblast; synoviocytes; synovial cells; type A synoviocyte; type B synoviocyte; synovial; synovial lining | It lines joints and makes slippery fluid, seen on joint taps.
z | Mesothelial cell | mesothelium; mesothelial cells; mesotheliocyte; reactive mesothelial cell; serosal cell; mesothelial; reactive mesothelial; serosal | Fluid samples show them, and they often imitate cancer.
z | Pericyte | pericytes; rouget cell; mural cell; adventitial cell; mural cells; rouget; mural; adventitial | It hugs tiny vessels, a cell that only microscope fans cite.
z | Merkel cell | merkel cells; tactile epithelial cell; merkel-ranvier cell; touch cell; tactile cell; merkel; tactile epithelial; merkel-ranvier; tactile | The skin's touch sensor, best known from a human cancer.
z | Taste cell | taste receptor cell; gustatory cell; taste bud cell; taste cells; gustatory receptor cell; taste receptor; gustatory; gustatory receptor | Cats lack working sweet ones, a fact many people enjoy.
z | Olfactory receptor cell | olfactory neuron; olfactory sensory neuron; olfactory cell; olfactory receptor neuron; smell receptor cell; olfactory receptor; olfactory ensheathing cell; vomeronasal receptor cell; olfactory cells; olfactory; olfactory ensheathing; vomeronasal receptor | A dog's nose holds an army of these.
z | Erythroblast | normoblast; rubricyte; metarubricyte; rubriblast; proerythroblast; prorubricyte; pronormoblast; erythroblasts; metarubricytes; nRBC; orthochromatic erythroblast; erythroid precursor; late normoblast; megaloblast | Red cells have baby stages that only marrow readers name.
z | Hepatic stellate cell | ito cell; fat-storing cell; ito cells; stellate cells; lipocyte of the liver; pancreatic stellate cell; stellate cell; perisinusoidal cell; hepatic stellate cells; vitamin A storing cell; hepatic stellate; ito; fat-storing; stellate; pancreatic stellate; perisinusoidal; vitamin a storing | It stores vitamin A, then turns into a scar maker.
z | Cholangiocyte | bile duct cell; biliary epithelial cell; bile duct epithelial cell; cholangiocytes; gallbladder cell; oval cell; biliary cell; gallbladder epithelial cell; biliary epithelial; bile duct epithelial; oval; biliary; gallbladder epithelial | The bile duct's lining cell is hidden behind the hepatocyte.
z | Sebaceous cell | sebocyte; sebocytes; sebaceous gland cell; sebaceous | Oily skin starts here, but people name the gland instead.
z | Mammary epithelial cell | lactocyte; mammary cell; mammary secretory cell; alveolar cell of the udder; mammary gland cell; lactocytes; mammary alveolar cell; milk-producing cell; milk cell; udder cell; bovine mammary epithelial cell; mammary epithelial; mammary; mammary secretory; mammary alveolar; milk-producing; bovine mammary epithelial | Milk is made inside these, while somatic cell counts take the credit.
z | Hormone-secreting cell | endocrine cell; endocrine cells; hormone-producing cell; endocrinocyte; hormone-secreting; endocrine; hormone-producing | A job title shared by cells from the brain to the gut.
z | Exocrine cell | gland cell; glandular cell; secretory cell; exocrine cells; secretory cells; exocrine; glandular; secretory | It releases its product through a duct, a textbook grouping.
z | Sensory cell | receptor cell; sensory receptor cell; mechanoreceptor; nociceptor; sensory receptor; thermoreceptor; sensory | Touch, sound and smell each have a special kind.
z | Somatic cell | diploid cell; body cell; somatic cells; haploid cell; somatic; diploid; haploid | Dairy farmers count these in milk, though there they are mostly white cells.
z | Germ cell | germ cells; primordial germ cell; gamete; gametes; sex cell; sex cells; gonocyte; germ; primordial germ | The line that makes eggs and sperm, one step broader than either.
z | Zygote | fertilized egg; fertilised egg; fertilized ovum; blastomere; embryonic cell; embryonic | Every animal was this one cell for a day or so.
z | Myofibroblast | myofibroblasts | It pulls a wound closed, part builder and part muscle.
z | Myoepithelial cell | myoepithelial cells; basket cell of a gland; myoepitheliocyte; myoepithelial | It squeezes milk down when a calf butts the udder.
z | Squamous cell | squamous epithelial cell; squamous cells; squamous epithelial cells; superficial cell; cornified cell; superficial vaginal cell; squamous; squamous epithelial; superficial; cornified; superficial vaginal | Flat and scaly, it turns up on ear, skin and vaginal swabs.
z | Transitional cell | transitional epithelial cell; urothelial cell; umbrella cell; urothelial cells; transitional epithelial cells; transitional cells; transitional; transitional epithelial; urothelial; umbrella | It stretches with the bladder and floats in most urine samples.
z | Ciliated cell | ciliated epithelial cell; ciliated cells; ciliated columnar cell; ciliated columnar epithelial cell; ciliated; ciliated epithelial; ciliated columnar; ciliated columnar epithelial | Tiny beating hairs carry mucus up and out of the airway.
z | Basal cell | basal cells; reserve cell; parabasal cell; intermediate vaginal cell; reserve; parabasal; intermediate vaginal | The bottom row that replaces every layer above it.
z | Langerhans cell | langerhans cells; epidermal dendritic cell; langerhans; epidermal dendritic | Skin's sentinel shares a name with the islets, which confuses students.
z | Cone cell | cone; cones; cone photoreceptor; cone cells | Dogs have two kinds, so they see blue and yellow but not red.
z | Motor neuron | motor neurone; upper motor neuron; lower motor neuron; motoneuron; motor neurons; alpha motor neuron; motor nerve cell; gamma motor neuron; efferent neuron | Every neurologic exam asks whether the upper or lower one is hurt.
z | Sensory neuron | afferent neuron; pseudounipolar neuron; sensory neurons; dorsal root ganglion cell; dorsal root ganglion neuron | It brings news from the skin, less discussed than its motor partner.
z | Interneuron | interneurons; renshaw cell; association neuron; inhibitory interneuron; martinotti cell; chandelier cell; relay neuron; chandelier; renshaw; martinotti | The go-between inside brain and spinal cord.
z | Pyramidal cell | pyramidal neuron; betz cell; pyramidal cells; pyramidal neurons; betz cells; pyramidal; betz | The triangle-shaped neuron of the thinking cortex.
z | Granule cell | granule neuron; cerebellar granule cell; dentate granule cell; granule cells; granule; cerebellar granule; dentate granule | Tiny brain neurons by the billion, named only by brain fans.
z | Ganglion cell | retinal ganglion cell; ganglion cells; retinal ganglion cells; intrinsically photosensitive retinal ganglion cell; retinal ganglion; intrinsically photosensitive retinal ganglion | Its long threads form the optic nerve, a victim of glaucoma.
z | Bipolar cell | bipolar cells; retinal bipolar cell; rod bipolar cell; bipolar neuron; bipolar neurons; bipolar; retinal bipolar; rod bipolar | It passes the signal from the light catchers to the next layer.
z | Satellite glial cell | satellite cell of the ganglion; satellite glial cells; amphicyte; satellite glial | It huddles around nerve cell bodies outside the brain.
z | Parathyroid cell | parathyroid chief cell; oxyphil cell; principal cell of the parathyroid; parathyroid cells; oxyphil cells; oxyphil; parathyroid; parathyroid chief | It watches calcium and shares the chief name with the stomach.
z | Theca cell | theca cells; theca interna cell; thecal cell; theca externa cell; theca; thecal | It feeds hormones to its neighbor in the ovarian follicle.
z | Luteal cell | luteal cells; granulosa lutein cell; theca lutein cell; corpus luteum cell; lutein cell; luteal; granulosa lutein; theca lutein; lutein | Cattle timing programs aim to switch this progesterone maker off.
z | Cumulus cell | cumulus cells; corona radiata cell; cumulus oophorus cell; cumulus | A sticky cloud around the egg, known to embryo labs.
z | Adrenal cortical cell | zona glomerulosa cell; zona fasciculata cell; zona reticularis cell; adrenocortical cell; adrenal cell; adrenal cells; adrenal cortex cell; spongiocyte; adrenal cortical; adrenocortical; adrenal | Three layers make three hormones, a rhyme for exam week.
z | Pancreatic duct cell | centroacinar cell; pancreatic ductal cell; ductal cell; duct cell; centroacinar cells; duct cells; centroacinar; pancreatic ductal; ductal | It adds bicarbonate, while its neighbor gets the credit for enzymes.
z | Alpha cell | alpha cells; pancreatic alpha cell; glucagon-secreting cell; islet alpha cell; glucagon cell; A cell; alpha; pancreatic alpha; glucagon-secreting; islet alpha | The beta cell's rival raises sugar with glucagon.
z | Delta cell | delta cells; pancreatic delta cell; somatostatin cell; D cell; D cells; delta; pancreatic delta | It releases somatostatin, the brake on nearly every other gut hormone.
z | Corneal cell | corneal epithelial cell; keratocyte; corneal endothelial cell; keratocytes; corneal keratocyte; corneal endothelium cell; corneal cells; limbal stem cell; corneal; corneal epithelial; corneal endothelial; limbal stem | Its pump layer never grows back in an old dog.
z | Lens fiber cell | lens cell; lens epithelial cell; lens fibre; lens fiber; lens fibre cell; lens fibers; lens cells; lens epithelial | It throws away its nucleus to stay clear.
z | Sweat gland cell | dark cell; apocrine cell; apocrine gland cell; eccrine cell; clear cell; clear cells; eccrine gland cell; ceruminous gland cell; apocrine; eccrine | Horses lather with it, while dogs mostly keep it on their paws.
z | Hepatoid cell | hepatoid gland cell; perianal gland cell; hepatoid cells; hepatoid | A dog's tail-end gland cell that looks like liver.
z | Lymphoblast | lymphoblasts; prolymphocyte; common lymphoid progenitor; pro-B cell; pre-B cell; early T precursor; lymphoid precursor; immunoblast; prolymphocytes; pro-b; pre-b | Too many in a node smear tell the vet that it is lymphoma.
z | Monoblast | promonocyte; monoblasts; promonocytes | The monocyte's baby form is rarely singled out in marrow.
z | Myelocyte | promyelocyte; metamyelocyte; progranulocyte; metamyelocytes; myelocytes; promyelocytes | A left shift this deep means that marrow is under great strain.
z | Myeloblast | myeloid precursor; myeloid progenitor; blast cell; blast; myeloblasts; common myeloid progenitor; granulocyte precursor; blast cells; blasts | White cells start as this large, round form with a pale nucleus.
z | Paneth cell | paneth cells; paneth | It guards the base of the gut's pits with germ-killing granules.
z | Multinucleated giant cell | giant cell; giant cells; multinucleated giant cells; langhans giant cell; langhans cell; foreign body giant cell; epithelioid macrophage; epithelioid cell; multinucleated giant; langhans giant; langhans; foreign body giant; epithelioid | Macrophages fuse around something that they cannot digest.
z | Histiocyte | histiocytes; tissue histiocyte | Young dogs grow button tumors from its family.
z | Natural killer T cell | NKT cell; NKT cells; innate lymphoid cell; innate lymphoid cells; ILC; natural killer t; nkt; innate lymphoid | It sits between two arms of immunity and fits neither chart.
o | M cell | microfold cell; microfold cells; M cells; membranous cell; cup cell; microfold; membranous | A gateway that some germs use to enter the gut's lymph tissue.
o | Osteoprogenitor cell | osteogenic cell; bone stem cell; osteoprogenitor; osteoprogenitor cells; preosteoblast; osteogenic cells; osteogenic; bone stem | The parent of the bone builder, a line in histology tables.
o | Glomus cell | chemoreceptor cell; carotid body cell; type I glomus cell; glomus cells; baroreceptor cell; aortic body cell; chemoreceptor; chemoreceptor cells; glomus; type i glomus | It tastes oxygen in blood, and its tumor sits at the heart base.
o | Pacemaker cell | sinoatrial node cell; SA node cell; AV node cell; nodal cell; cardiac pacemaker cell; pacemaker cells; sinus node cell; atrioventricular node cell; conducting cell; nodal myocyte; pacemaker; sa node; av node; nodal; cardiac pacemaker; conducting | The spark of the heartbeat, though it is a modified muscle cell.
o | Nucleus pulposus cell | annulus fibrosus cell; disc cell; intervertebral disc cell; annulus fibrosus cells; chondrocyte-like disc cell; nucleus pulposus cells; chondrocyte-like disc | Dachshund disc trouble begins with changes in it.
o | Telocyte | cajal-like cell; telocytes; stave cell; cajal-like | A long-armed cell described only this century, still debated.
o | Globule leukocyte | globular leukocyte; mucosal mast cell; intraepithelial lymphocyte; IEL; globule leukocytes; globular leucocyte; intraepithelial lymphocytes; schollen leukocyte; mucosal mast | A gut cell in animals with worms, familiar to pathologists.
o | Basket cell | basket cells; golgi cell; golgi cells; stellate cell of the cerebellum; purkinje layer cell; unipolar brush cell; basket; golgi; unipolar brush | It wraps its ends around a neighbor in the cerebellum like wicker.
o | Mirror neuron | mirror neurons | Popular science made one brain neuron famous for copying others.
o | Amacrine cell | amacrine cells; amacrine | A retina neuron without a clear axon, hence its Greek name.
o | Müller cell | muller glia; muller glial cell; mueller cell; muller cells; müller; muller glial; mueller; muller | It props up the retina from front to back.
o | Retinal pigment epithelial cell | RPE cell; retinal pigment epithelium cell; retinal pigment epithelium; RPE; retinal cell; retinal pigment epithelial; retinal | The dark layer behind the retina recycles its worn-out tips.
o | Choroid plexus cell | choroid plexus epithelial cell; choroid plexus cells; choroid plexus epithelial | It makes the fluid that bathes the brain.
o | Tanycyte | tanycytes | A long-legged relative of the ependyma near the pituitary.
o | Hofbauer cell | hofbauer cells; decidual cell; placental cell; decidual cells; placental macrophage; hofbauer; decidual | A placenta's own macrophage has a surname few recall.
o | Endometrial cup cell | endometrial cup cells; chorionic girdle cell | A foal's cells invade the mare's womb to make a pregnancy hormone.
o | PP cell | pancreatic polypeptide cell; F cell; gamma cell; epsilon cell; PP cells; epsilon cells | The islet has minor residents that only specialists list.
o | Preosteoclast | osteoclast precursor; preosteoclasts | Blood-born cells must fuse before they can chew bone.
o | Ameloblast | ameloblasts; enamel-forming cell; stellate reticulum cell; enamel cell; enamel-forming | It makes enamel once and is gone when the tooth comes in.
o | Odontoblast | odontoblasts; dental pulp cell; dental cell; tooth cell; pulp cell; dental pulp stem cell; dentinoblast; dentin-forming cell; dental; dental pulp stem; dentin-forming | It lays down dentin for life, so old teeth have narrow canals.
o | Cementoblast | cementoblasts; cementocyte; cementoclast; cementocytes | Horse and cow teeth need its glue between the ridges.
o | Odontoclast | odontoclasts; odontoclast cell | It dissolves cat teeth in a painful disease.
o | Tuft cell | brush cell; tuft cells; brush cells; caveolated cell; tuft; brush; caveolated | It senses worms in the gut and calls the immune system.
o | Neural stem cell | neuroblast; neuroepithelial cell; neural progenitor cell; glioblast; neuroblasts; neural precursor cell; neural stem cells; neural stem; neuroepithelial; neural progenitor; neural precursor | The brain keeps a few of these even in adults.
o | Notochord cell | notochordal cell; notochordal cells; notochordal disc cell; notochord cells; notochordal; notochordal disc | Embryo leftovers cushion discs in some breeds for years.
o | Mesenchymal cell | mesenchymal cells; mesoderm cell; ectoderm cell; endoderm cell; ectodermal cell; endodermal cell; mesodermal cell; epiblast cell; angioblast; hemangioblast; mesenchymal; ectodermal; endodermal; mesodermal | An early, loose cell type that can still choose its trade.
o | Neural crest cell | neural crest cells | White-faced deaf dogs show what happens when these do not arrive.
o | Thymic epithelial cell | medullary thymic epithelial cell; cortical thymic epithelial cell; thymic epithelial reticular cell; hassall corpuscle cell; epithelial reticular cell; thymic cell; thymic epithelial; medullary thymic epithelial; cortical thymic epithelial; thymic epithelial reticular; epithelial reticular; thymic | It trains young T cells to leave the body alone.
o | Reticular cell | fibroblastic reticular cell; reticular cells; interdigitating reticular cell; littoral cell; reticulum cell; reticular; fibroblastic reticular; interdigitating reticular; littoral | It knits the frame of lymph nodes and spleen.
o | Peg cell | secretory cell of the oviduct; ciliated cell of the oviduct; intercalated oviduct cell; oviductal cell; oviduct cell; peg cells; peg; intercalated oviduct; oviductal | The oviduct's lining has a quiet partner to the hairy cells.
o | Endometrial cell | endometrial stromal cell; uterine cell; endometrial epithelial cell; endometrial cells; uterine epithelial cell; endometrial; endometrial stromal; uterine; endometrial epithelial; uterine epithelial | The womb's lining cell is seldom named apart from its tissue.
o | Prostate cell | prostatic cell; prostate epithelial cell; prostatic epithelial cell; epididymal cell; prostate cells; prostatic; prostate epithelial; prostatic epithelial; epididymal | Intact old dogs shed these in washes that vets examine.
o | Vaginal epithelial cell | vaginal cell; vaginal cells; vaginal epithelial cells; vaginal epithelial | Breeders time matings by how these change shape.
o | Ionocyte | chloride cell; mitochondria-rich cell; pavement cell; ionocytes; chloride cells; pulmonary ionocyte; chloride; mitochondria-rich; pavement | Salmon swap this gill cell's settings between river and sea.
o | Cnidocyte | nematocyte; stinging cell; cnidocytes; nematocytes; cnidoblast; stinging | A jellyfish fires a tiny harpoon from it.
o | Electrocyte | electrocytes; electroplax; electroplaque | Electric eels stack thousands like batteries in a flashlight.
o | Iridophore | xanthophore; erythrophore; leucophore; guanophore; iridocyte; cyanophore; iridophores; xanthophores; tapetal cell; tapetum cell; tapetal | Reptile and fish skins sparkle thanks to it, unlike mammal skin.
o | Peritubular cell | peritubular myoid cell; myoid cell; peritubular myoid cells; peritubular; peritubular myoid; myoid | It squeezes the tiny tubes that carry new sperm.
o | Trabecular meshwork cell | ciliary epithelial cell; iris cell; nonpigmented ciliary epithelial cell; ciliary epithelial; nonpigmented ciliary epithelial | A filter cell in the eye's drain, tied to glaucoma.
o | Hyalocyte | vitreous cell; vitreous hyalocyte; hyalocytes; vitreous | A cell of the eye's clear jelly that few textbooks mention.
o | Kurloff cell | foa-kurloff cell; kurloff body cell; kurloff cells; kurloff; foa-kurloff | Guinea pigs carry this white cell with one large inclusion.
o | Place cell | grid cell; place cells; grid cells; head direction cell | A rat's brain map, honored with a Nobel Prize in 2014.
o | Spindle neuron | von economo neuron; spindle cell; von economo cell; von economo | Apes, elephants and whales share this long brain cell.
o | Dopaminergic neuron | serotonergic neuron; cholinergic neuron; dopamine neuron; medium spiny neuron; adrenergic neuron | Naming a neuron by its chemical is a neuroscience habit.
o | Mitral cell | tufted cell; mitral cells; tufted cells; mitral; tufted | It relays smells inside the olfactory bulb, not in the heart valve.
o | Horizontal cell | horizontal cells; retinal horizontal cell; horizontal; retinal horizontal | It links neighboring light cells sideways to sharpen edges.
o | Pituicyte | pituicytes | A support cell in the back half of the pituitary.
o | Mauthner cell | mauthner neuron; mauthner cells; mauthner | One giant neuron per side lets a fish dart from danger.
o | Rodlet cell | rodlet cells; rodlet | A puzzling fish cell that was once mistaken for a parasite.
o | Choanocyte | collar cell; choanocytes; collar cells | Sponges pump water with this collared cell, a zoology class memory.
o | Renal interstitial cell | interstitial fibroblast; peripolar cell; renal interstitial fibroblast; interstitial cell of the kidney; renal interstitial; peripolar | A quiet kidney cell type makes the signal for new red cells.
q | Interstitial cell of Cajal | ICC; cajal cell; cells of cajal; interstitial cells of cajal; cajal; cajal cells; gut pacemaker cell; intestinal pacemaker cell; gastrointestinal pacemaker cell; gut pacemaker; intestinal pacemaker; gastrointestinal pacemaker | These cells set the rhythm of the gut. Their slow electrical waves pace the muscle that pushes food along.
x | Mitochondrion | nucleus; ribosome; mitochondria; golgi apparatus; lysosome; organelle; chromosome; DNA; cell membrane; endoplasmic reticulum; chloroplast; axon; dendrite; cytoplasm; synapse; protein; hemoglobin | That is part of a cell, not a whole cell.
x | Bacterium | virus; bacteria; yeast; plant cell; fungus; protozoan; prokaryote; fungal cell; bacterial cell; parasite; amoeba | That is not one of the animal's own cells.
x | Cancer cell | tumor cell; neoplastic cell; malignant cell; cancer cells | The scope asks for a normal cell, and this one is not.
x | Muscle tissue | bone; blood; muscle; skin; fat; nerve; liver; brain; cartilage; organ; heart; kidney | That is a tissue or organ. Name one of its cells.
`),
  prompt("hernia-displaced-organ", "A type of hernia or displaced organ in animals", "Any species. Hernias, prolapses, twists and organs found in the wrong place.", `
h | Umbilical hernia | belly button hernia; navel hernia; umbilical; umbilicus hernia; congenital umbilical hernia; navel rupture | The soft bump on a puppy's belly is the first one everybody meets.
h | Inguinal hernia | groin hernia; inguinal; indirect inguinal hernia; direct inguinal hernia | Groin swellings in piglets, foals and female dogs make it familiar.
h | Diaphragmatic hernia | diaphragm hernia; diaphragmatic rupture; DH; ruptured diaphragm; traumatic diaphragmatic hernia; torn diaphragm; congenital diaphragmatic hernia; diaphragmatic; diaphragmatic tear | Cats and cars supply the classic chest full of bowel.
h | Hiatal hernia | sliding hiatal hernia; hiatus hernia; hiatal; type I hiatal hernia; paraesophageal hernia; esophageal hiatal hernia; type II hiatal hernia; paraesophageal hiatal hernia; sliding hernia; paraesophageal | People have them too, so the word is already known.
p | Perineal hernia | perineal; perineal hernias; pelvic diaphragm hernia; rectal sacculation | The clever choice, a bulge beside the tail of an old intact male dog.
m | Displaced abomasum | LDA; DA; left displaced abomasum; right displaced abomasum; RDA; abomasal displacement; twisted stomach; abomasal volvulus; left displacement of the abomasum; abomasal torsion; RTA; RVA; right displacement of the abomasum; rda volvulus | The ping on a dairy cow's side is music to a bovine vet.
m | Gastric dilatation-volvulus | GDV; bloat; gastric torsion; gastric volvulus; stomach torsion; gastric dilatation and volvulus; twisted gut; gastric displacement; gastric malposition; partial gastric volvulus; gastric | A twisted dog stomach is famous, but it may not sound like displacement.
m | Rectal prolapse | prolapsed rectum; anal prolapse; prolapse of the rectum; rectal | Straining kittens, pigs and lambs show it in full view.
m | Uterine prolapse | prolapsed uterus; prolapse of the uterus; uterine eversion; cast withers; prolapsed womb; uterine | A calving emergency in a muddy field that no one forgets.
m | Vaginal prolapse | prolapsed vagina; vaginal hyperplasia; cervicovaginal prolapse; vaginal fold prolapse; vaginal edema; vaginal eversion; vaginal | Ewes in late pregnancy wear a spoon or harness for it.
m | Disc herniation | herniated disc; intervertebral disc herniation; IVDD; intervertebral disc disease; disc extrusion; disc protrusion; slipped disc; intervertebral disc extrusion; disk herniation; ruptured disc; herniated disk; hansen type I; hansen type II | The word hernia hides in plain sight, though this one is in the spine.
m | Incisional hernia | postoperative hernia; ventral incisional hernia; surgical hernia; incisional; spay hernia; incision hernia | Surgeons dread it a few days after closing a belly.
m | Scrotal hernia | inguinoscrotal hernia; scrotal; inguino-scrotal hernia | Pig farmers sort for it, while small animal vets rarely see one.
m | Cherry eye | prolapsed third eyelid gland; third eyelid gland prolapse; prolapsed nictitans gland; prolapse of the gland of the third eyelid; nictitans gland prolapse; prolapse of the third eyelid gland; prolapsed gland of the third eyelid; prolapsed gland of the nictitans | A red blob in a bulldog's eye is truly a displaced gland.
m | Cryptorchidism | undescended testicle; retained testicle; cryptorchid; undescended testis; ectopic testicle; ectopic testis; retained testis; abdominal testicle; ridgling; rig; monorchid; inguinal testicle; undescended testicles | A testicle left behind counts as an organ out of place.
m | Prolapse | organ prolapse; prolapsed organ | The general word for an organ that slips outside, less precise than its owner's name.
m | Colon displacement | large colon displacement; left dorsal displacement; right dorsal displacement; nephrosplenic entrapment; displaced colon; left dorsal displacement of the large colon; nephrosplenic ligament entrapment; colonic displacement; right dorsal displacement of the large colon; LDDLC; pelvic flexure displacement; RDDLC; renosplenic entrapment; pelvic flexure | Horse owners know it from the colic call, others hardly at all.
m | Volvulus | intestinal volvulus; mesenteric volvulus; mesenteric torsion; twisted intestine; intestinal torsion; torsion; mesenteric root torsion; twisted bowel; small intestinal volvulus; strangulating volvulus; root of the mesentery torsion | Gut turned on its own stalk is a word more read than said.
m | Intussusception | telescoping bowel; intestinal intussusception; ileocolic intussusception; telescoping intestine; ileocecal intussusception; cecocolic intussusception; bowel telescoping; intestinal telescoping | Bowel slides inside bowel, a puppy problem that needs a wide definition.
z | Peritoneopericardial diaphragmatic hernia | PPDH; peritoneopericardial hernia; pericardial hernia; peritoneal pericardial hernia; pericardial diaphragmatic hernia; peritoneopericardial; pericardioperitoneal hernia; pericardial | Liver inside the heart sac is a birth defect found by surprise.
z | Femoral hernia | crural hernia; femoral | It lies just beside the groin one, so vets often confuse the two.
z | Paracostal hernia | paracostal; rib hernia; lateral abdominal hernia; flank hernia; flank | A kick or bite near the last rib opens this side door.
z | Ventral hernia | abdominal wall hernia; abdominal hernia; traumatic hernia; body wall hernia; ventral abdominal hernia; traumatic abdominal wall hernia; body wall rupture; ventral; false hernia; midline hernia; epigastric hernia; belly hernia; abdominal wall rupture; linea alba hernia; body wall defect; hypogastric hernia; abdominal; traumatic; abdominal wall; body wall; epigastric; omental | A plain name that covers many holes in the belly wall.
z | Prepubic tendon rupture | prepubic hernia; cranial pubic ligament rupture; ruptured prepubic tendon; prepubic tendon hernia; cranial pubic ligament hernia; prepubic | Heavily pregnant mares can lose the whole belly support.
z | Pleuroperitoneal hernia | pleuroperitoneal; bochdalek hernia; congenital pleuroperitoneal hernia | The birth-defect version of a torn diaphragm, rarely taught in detail.
z | Mesenteric hernia | mesenteric rent; internal hernia; omental hernia; mesenteric tear; mesodiverticular band; mesenteric rent entrapment; mesocolic rent; internal herniation; gastrosplenic ligament entrapment; incarceration through a mesenteric rent; gastrosplenic entrapment; strangulated bowel; small intestinal entrapment | Bowel sneaks through an inner tear, seen only at colic surgery.
z | Incarcerated hernia | strangulated hernia; strangulating hernia; irreducible hernia; reducible hernia; strangulated; richter hernia; incarcerated; richters hernia; true hernia; congenital hernia; littre hernia; acquired hernia; non-reducible hernia | A description of how bad it is, whatever the location.
z | Brain herniation | tentorial herniation; foramen magnum herniation; transtentorial herniation; cerebellar herniation; subfalcine herniation; tonsillar herniation; caudal transtentorial herniation; cerebral herniation; rostral transtentorial herniation; cerebellar vermis herniation; coning; cingulate herniation; transcalvarial herniation; uncal herniation; falcine herniation; foramen magnum; tentorial; transtentorial | Swelling pushes the brain through a gap, which few file under hernias.
z | Urethral prolapse | prolapsed urethra; urethral mucosal prolapse | English bulldogs are the breed behind this small, red doughnut.
z | Cloacal prolapse | vent prolapse; prolapsed vent; prolapsed cloaca | Hens and tortoises show organs that mammals keep separate.
z | Splenic torsion | twisted spleen; torsion of the spleen; torsed spleen; splenic volvulus; splenic displacement; displaced spleen; splenic pedicle torsion; wandering spleen; splenic | German Shepherds and Great Danes can twist the spleen alone.
z | Uterine torsion | twisted uterus; torsion of the uterus; torsed uterus; uterine displacement; uterine horn torsion | The calf cannot come out because the door is wrung shut.
z | Testicular torsion | twisted testicle; torsion of the testicle; spermatic cord torsion; torsed testicle; torsion of the spermatic cord | Hidden testicles twist more often, a favorite exam link.
z | Lung lobe torsion | twisted lung lobe; torsed lung lobe; lung torsion; pulmonary torsion; pulmonary lobe torsion | Pugs and Afghan Hounds share this odd emergency.
z | Bladder retroflexion | retroflexed bladder; displaced bladder; bladder displacement; pelvic bladder; bladder herniation; bladder hernia; bladder malposition; bladder entrapment; retroflexion; retroflexed | The bladder flips backward, usually into a perineal bulge.
z | Ectopic ureter | ectopic ureters; ureteral ectopia; ectopic; misplaced ureter | A puppy that always drips may have a tube in the wrong port.
z | Cecal volvulus | cecal torsion; cecal displacement; cecal dilatation and volvulus; cecal inversion; cecal rotation; cecal dilation and torsion; cecal dilatation; cecal intussusception; cecal | Cows give a second kind of ping that few outside dairy know.
z | Colonic torsion | colon torsion; large colon volvulus; colonic volvulus; large colon torsion; colon volvulus; twisted colon; colic torsion | Mares after foaling are at risk of this deadly twist.
z | Soft palate displacement | dorsal displacement of the soft palate; DDSP; displaced soft palate; displaced palate; tongue swallowing | A racehorse gurgles because the palate flips over the airway.
z | Lens luxation | luxated lens; dislocated lens; displaced lens; lens subluxation; anterior lens luxation; ectopia lentis; primary lens luxation; posterior lens luxation | Terriers lose the lens from its seat, a displacement inside the eye.
z | Proptosis | eye proptosis; prolapsed eye; proptosed eye; displaced eye; popped out eye; globe proptosis; traumatic proptosis; proptosed globe; globe luxation; eyeball out; popped eye; exophthalmos | A Pekingese eye pushed past the lids is an organ out of place.
z | Iris prolapse | prolapsed iris; vitreous prolapse; uveal prolapse; prolapsed vitreous; iris herniation | A hole in the cornea is plugged from within by the iris.
z | Reticular hernia | reticulum hernia; reticular diaphragmatic hernia; reticular herniation; diaphragmatic hernia of the reticulum | Part of a cow or buffalo's stomach moves into the chest.
z | Everted laryngeal saccules | laryngeal saccule eversion; laryngeal eversion; everted saccules; laryngeal saccule prolapse; laryngeal saccule | Years of hard breathing pull these little pockets inside out.
z | Gastroesophageal intussusception | gastro-esophageal intussusception; GEI; esophageal intussusception; gastroesophageal invagination; pylorogastric intussusception | The stomach slides up into the gullet, mostly in puppies.
z | Omphalocele | exomphalos; omphalocoele | Bowel sits in a clear sac at the navel of a newborn.
z | Evisceration | eventration; wound dehiscence; dehiscence; disembowelment; gut evisceration | Newly castrated draft colts are the ones horse vets watch.
z | Bladder prolapse | prolapsed bladder; bladder eversion; everted bladder; urinary bladder prolapse | After foaling the bladder can turn inside out through its short tube.
z | Oviduct prolapse | prolapsed oviduct; oviductal prolapse; blowout; prolapse of the oviduct | Young hens laying large eggs suffer this, and flock mates peck at it.
z | Phallus prolapse | hemipenis prolapse; hemipenal prolapse; prolapsed phallus; prolapsed hemipenis; hemipene prolapse; phallic prolapse; prolapsed hemipenes; hemipenes prolapse | Drakes, tortoises and lizards can fail to tuck it back in.
z | Penile prolapse | paraphimosis; prolapsed penis; prolapse of the penis; penile paralysis; penile | Horses given certain sedatives are the known risk.
z | Preputial prolapse | prolapsed prepuce; preputial eversion; prepuce prolapse; prolapse of the prepuce; preputial | Bulls with long, loose sheaths, such as Brahmans, injure this lining.
z | Epiglottic entrapment | entrapped epiglottis; epiglottis entrapment; epiglottic retroversion | A fold of tissue hoods the racehorse's epiglottis.
z | Retinal detachment | detached retina; displaced retina | High blood pressure peels this layer away in old cats.
z | Third eyelid prolapse | third eyelid protrusion; haws; protruding third eyelid; prolapsed third eyelid; everted third eyelid cartilage; nictitating membrane prolapse; elevated third eyelid; third eyelid | Both third eyelids showing in a cat can follow a simple stomach upset.
z | Lung hernia | intercostal hernia; intercostal lung hernia; cervical lung hernia; cervical lung lobe herniation; lung herniation; cervical lung herniation; pulmonary hernia | Lung balloons at the neck or ribs when a dog coughs.
o | Morgagni hernia | retrosternal hernia; retrosternal; substernal hernia; morgagni; retrosternal diaphragmatic hernia; hernia of morgagni | A gap behind the breastbone, described mainly in horses.
o | Liver lobe torsion | hepatic lobe torsion; liver torsion; twisted liver lobe; hepatic torsion; torsed liver lobe | Rabbits, especially lops, are the patients to remember.
o | Renal ectopia | ectopic kidney; pelvic kidney; displaced kidney; crossed renal ectopia; floating kidney; horseshoe kidney; nephroptosis; wandering kidney; renal displacement; kidney displacement | A kidney found in the pelvis surprises both vet and sonographer.
o | Situs inversus | dextrocardia; situs inversus totalis; mirror image organs; levocardia; heterotaxy; situs ambiguus; dextroposition | All the organs sit in mirror image, usually by chance on X-ray.
o | Ectopia cordis | exposed heart; displaced heart; cervical ectopia cordis; ectopic heart; cardiac displacement; cardiac herniation | A calf with its heart beating in the neck is a museum legend.
o | Meningocele | meningoencephalocele; myelomeningocele; encephalocele; spina bifida; cranioschisis; meningomyelocele; cranium bifidum; cephalocele; exencephaly | Brain or cord lining bulges through a gap in bone.
o | Ovarian torsion | twisted ovary; ovarian displacement; ovarian hernia | A tumor-heavy ovary can swing around its own stalk.
o | Descemetocele | staphyloma; iridocele; keratocele | The last thin layer of cornea bulges before it bursts.
o | Orbital fat prolapse | fat prolapse; conjunctival fat prolapse; prolapsed orbital fat | A soft pink lump under the lid turns out to be fat.
o | Tonsil prolapse | everted tonsils; tonsillar eversion; tonsil eversion; prolapsed tonsil; tonsillar prolapse | Flat-faced dogs may push the tonsils out of their pockets.
o | Obturator hernia | obturator | Bowel finds a hole in the pelvis, mostly a human surgery story.
o | Dorsolateral hernia | lumbar hernia; dorsal hernia; lumbar; dorsal | Rabbits and cats may tear muscle high along the back.
o | Spigelian hernia | spigelian; amyand hernia; spieghelian hernia | Human surgery names that appear in only a few animal reports.
o | Gallbladder torsion | gallbladder volvulus; twisted gallbladder; displaced gallbladder | The green sac can spin, known from a handful of reports.
o | Ectopic pregnancy | abdominal pregnancy; extrauterine pregnancy; ectopic fetus; extrauterine fetus | Mummified kittens found loose in the belly are the usual evidence.
o | Persistent right aortic arch | PRAA; vascular ring anomaly; right aortic arch; aberrant subclavian artery; vascular ring; vascular ring entrapment | The great artery grew on the wrong side and traps the gullet.
o | Air sac hernia | ruptured air sac; coelomic hernia; air sac rupture; cervicocephalic air sac rupture | Under a parrot's skin the bubble looks like a balloon.
o | Crop prolapse | crop hernia; pendulous crop | Turkeys with sagging crops look as if they swallowed a ball.
o | Esophageal diverticulum | pulsion diverticulum; pharyngeal diverticulum; esophageal prolapse; esophageal pouch | Lining bulges through weak muscle, so food packs in a pouch.
o | Chiari malformation | chiari-like malformation; caudal occipital malformation; arnold-chiari malformation; COMS | Cavaliers have a skull too tight for the cerebellum.
o | Schistosomus reflexus | schistosoma reflexum; celosomia; inside out calf; schistosoma reflexus | A calf forms inside out, a shock when a farmer reaches in.
o | Gastroschisis | congenital evisceration; abdominoschisis | Newborns arrive with bowel outside and no sac to cover it.
o | Muscle hernia | fascial hernia; myocele; muscle herniation; fascia hernia | Muscle bulges through a split sheath, seen on greyhound and horse legs.
o | Tendon displacement | luxated tendon; superficial digital flexor tendon luxation; SDFT luxation; superficial digital flexor tendon displacement; displaced tendon; biceps tendon displacement; tendon luxation; slipped tendon | A hock tendon slips off its cap, a stretch of the topic.
o | Ectopic thyroid | ectopic thyroid tissue; ectopic organ tissue; lingual thyroid; ectopic parathyroid; ectopic thymus; ectopic adrenal; ectopic tissue | Thyroid tissue can settle anywhere from tongue to heart base.
o | Accessory spleen | ectopic spleen; splenosis; ectopic pancreas; ectopic pancreatic tissue; ectopic splenic tissue | Spare bits of spleen turn up during unrelated surgery.
q | Epiploic foramen entrapment | epiploic foramen hernia; epiploic foramen; EFE; epiploic foramen herniation; omental foramen entrapment; gastroepiploic foramen entrapment; foramen of winslow hernia; entrapment in the epiploic foramen; foramen of winslow | Bowel slips through a natural gap near a horse's liver. Horses that crib-bite are at much higher risk.
o | Cystocele | cystocoele | People say bladder prolapse or perineal hernia, and leave this term to textbooks.
o | Rectocele | rectocoele | It often comes with a perineal hernia, which takes all the attention.
o | Uterine hernia | hysterocele; gravid uterus; uterine horn hernia; metrocele | A pregnant uterus slides into a groin hernia, mostly in small bitches.
o | Gastrothorax | tension gastrothorax | The stomach swells inside the chest, a deadly twist on a diaphragmatic hernia.
o | Enterocele | intestinal hernia; bowel hernia | The plain name for gut in a hernia, which vets describe by location instead.
o | Sciatic hernia | ischiatic hernia; ischiorectal hernia; sciatic | Tissue slips out beside the sacrotuberous ligament, and most vets simply say perineal hernia.
x | Hydrocele | varicocele | Nothing is out of place. It is fluid or a swollen vein by the testicle.
x | Hernia | hernias; herniation; displaced organ; ectopic organ | That is the category. Name one type.
x | Hip dislocation | patellar luxation; luxating patella; hip luxation; elbow luxation; hip dysplasia; dislocated hip; luxated patella; shoulder luxation; dislocated shoulder; dislocated elbow; TMJ luxation; dislocated jaw; slipped stifle | That is a displaced bone or joint, not an organ.
x | Lipoma | seroma; abscess; hematoma; cyst; tumor; hygroma; fatty tumor; mammary tumor | It is a lump that can look like a hernia, but nothing is displaced.
x | Entropion | ectropion; tracheal collapse; collapsed trachea | Eyelids that roll and airways that flatten are not displaced organs.
`),
  prompt("fish-disease", "A disease or parasite of fish", "Aquarium, pond, farmed or wild fish, including problems caused by water or diet. Pathogen names count.", `
h | Ich | ick; white spot disease; white spot; ichthyophthirius; ichthyophthirius multifiliis; ichthyophthiriasis; freshwater ich; freshwater white spot | The salt-grain spots every aquarium owner has seen or feared.
h | Fin rot | tail rot; fin and tail rot; finrot; bacterial fin rot; frayed fins; fin erosion | Ragged fins are the first trouble many betta keepers meet.
h | Dropsy | pinecone disease; pine cone disease; ascites; pineconing; renal dropsy; bloat; swollen belly; bloated fish | Scales that stand out like a pinecone make this sign unforgettable.
h | Swim bladder disorder | swim bladder disease; swim bladder; buoyancy disorder; floating; upside down fish; buoyancy problem; swim bladder inflammation; aerocystitis; swim bladder infection; negative buoyancy; positive buoyancy | The upside-down goldfish is a pet shop classic.
p | Koi herpesvirus | KHV; koi herpesvirus disease; cyprinid herpesvirus 3; CyHV-3; koi herpes; koi herpes virus; KHVD | The clever answer, a costly and reportable killer of prized pond fish.
m | Velvet | velvet disease; oodinium; piscinoodinium; gold dust disease; rust disease; oodiniasis; rust; piscinoodinium pillulare; freshwater velvet | A golden dust on the skin that hobbyists spot with a flashlight.
m | Columnaris | cotton mouth; flavobacterium columnare; flavobacterium; saddleback disease; cottonmouth disease; mouth fungus; flexibacter; columnaris disease; mouth rot; flavobacterial disease; saddleback; body rot | It looks like cotton and fools people into treating a fungus.
m | Saprolegnia | fungus; fungal infection; water mold; saprolegniasis; cotton wool; saprolegniosis; egg fungus; oomycete; skin fungus; winter fungus; achlya; mycotic dermatitis; fungal disease; mycosis | Fluffy white tufts are called fungus by almost everyone.
m | Anchor worm | lernaea; lernaeosis; anchor worms; lernaea cyprinacea; anchorworm | You can see it hanging from the skin, which makes it memorable.
m | Fish louse | argulus; fish lice; argulosis; argulus foliaceus; carp louse; argulus japonicus; branchiuran | A flat crustacean that glides over koi, big enough to pick off.
m | Sea louse | sea lice; salmon louse; lepeophtheirus; caligus; salmon lice; lepeophtheirus salmonis; caligus rogercresseyi; lice | Salmon farm news keeps this costly parasite in public view.
m | Flukes | monogeneans; fluke; monogenean; flatworms; skin and gill flukes; trematodes; monogenea; monogenean trematodes; trematode; trematode infection | Scratching fish raise this question, though the exact fluke scores more.
m | Gill flukes | dactylogyrus; gill fluke; dactylogyrosis; dactylogyrid | It lays eggs and clings to the gills, one of a matched pair for students.
m | Skin flukes | gyrodactylus; skin fluke; gyrodactylosis; gyrodactylus salaris; gyrodactylid | The live-bearing half of the pair, under every fish vet's microscope.
m | Ammonia toxicosis | ammonia; new tank syndrome; ammonia burn; ammonia spike; new tank; high ammonia; ammonia burns | A new tank with no bacteria is the beginner's most common mistake.
m | Bacterial infection | bacteria; bacterial septicemia; bacterial disease; septicemia; sepsis; red pest; hemorrhagic septicemia; red pest disease; bacterial hemorrhagic septicemia; bacterial infections | A solid general answer for a red, streaky fish.
m | Hole in the head disease | HITH; head and lateral line erosion; hexamita; HLLE; spironucleus; hexamitiasis; hexamitosis; lateral line disease; hole-in-the-head; spironucleosis; hexamita infection; spironucleus vortens; lateral line erosion | Pitted cichlids and tangs gave it a name nobody forgets.
m | Popeye | exophthalmia; pop eye; exophthalmos; bulging eye; exophthalmus | Hobbyists say popeye, while vets know that it is only a sign.
m | Fish tuberculosis | mycobacteriosis; mycobacterium; mycobacterium marinum; TB; piscine tuberculosis; fish TB; mycobacteria; granuloma; granulomatous disease; mycobacterium chelonae; mycobacterium fortuitum; tuberculosis; granulomatosis; granulomatous inflammation; fish tank granuloma; wasting disease | It can infect a hobbyist's hand, which makes people remember it.
m | Low oxygen | hypoxia; oxygen depletion; suffocation; low dissolved oxygen; asphyxiation; pond turnover; dissolved oxygen depletion; oxygen deficiency; summerkill; winterkill; anoxia | Fish gasping at dawn in a warm pond are short of air, not sick.
m | Poor water quality | water quality problems; bad water; dirty water; water quality; old water | Vets test the water first, though players look for a named disease.
z | Marine ich | cryptocaryon; cryptocaryon irritans; saltwater ich; marine white spot; marine white spot disease; cryptocaryoniasis | The saltwater twin of ich is a different parasite altogether.
z | Marine velvet | amyloodinium; amyloodinium ocellatum; coral fish disease; amyloodiniosis; coral reef fish disease; saltwater velvet | It can empty a reef tank within days, as marine keepers learn.
z | Costia | ichthyobodo; blue slime disease; ichthyobodosis; ichthyobodo necator; ichthyobodiasis; slime disease; costiasis; slimy skin disease | A tiny comma-shaped parasite with an old name that koi keepers still use.
z | Trichodina | trichodiniasis; trichodinids; tripartiella; trichodinosis; trichodinella | It spins like a flying saucer under the microscope.
z | Tetrahymena | guppy killer; guppy disease; tet disease; tetrahymena corlissi; tetrahymenosis; guppy killer disease | Livebearer breeders know the nickname better than the genus.
z | Uronema | scuticociliate; uronema marinum; miamiensis; scuticociliatosis; miamiensis avidus; philasterides; scuticociliates | It eats into the muscle of seahorses and other marine fish.
z | Epistylis | red sore disease; heteropolaria; epistylis infection; ambiphrya; apiosoma; vorticella; ambiphyra; carchesium; stalked ciliates; scyphidia | Often mistaken for ich, this stalked passenger prefers dirty water.
z | Leeches | leech; piscicola; piscicola geometra; fish leech; hirudinea | Wild and pond fish carry them, unlike most aquarium fish.
z | Tapeworms | tapeworm; asian tapeworm; bothriocephalus; cestodes; cestode; ligula; schyzocotyle; diphyllobothrium; proteocephalus; eubothrium; fish tapeworm; corallobothrium; bothriocephalus acheilognathi; ligula intestinalis; diphyllobothriasis; broad fish tapeworm; triaenophorus; broad tapeworm | People recall the tapeworm caught from sushi before the fish that carried it.
z | Roundworms | nematodes; nematode; anisakis; capillaria; eustrongylides; anisakiasis; contracaecum; roundworm; pseudocapillaria; philometra; anisakid; internal parasites; worms; herring worm; intestinal worms; swim bladder worm; anguillicola; anguillicoloides; parasites; pseudoterranova; cod worm; philometra infection; capillariasis | Fish buyers meet the coiled ones, while aquarists see only thin fish.
z | Camallanus | camallanus worm; red worm; camallanus cotti; camallanus worms; callamanus; red worms | Red threads sticking out of a guppy's vent are hard to unsee.
z | Digenean flukes | black spot disease; black spot; yellow grub; eye fluke; diplostomum; digenean; white grub; diplostomiasis; clinostomum; neascus; posthodiplostomum; black grub; digenetic trematodes; digeneans; bolbophorus; diplostomum spathaceum; eye flukes; diplostomosis; grubs; metacercariae; black spot parasite; uvulifer; parasitic cataract | Birds and snails complete the cycle, so indoor tanks rarely have them.
z | Neobenedenia | benedenia; capsalid; capsalids; marine flukes; neobenedenia melleni; neobenedinia; capsalid monogenean; benedeniosis | Clear, tick-sized flukes that drop off marine fish in fresh water.
z | Aeromonas | motile aeromonad septicemia; aeromonas hydrophila; aeromonad septicemia; aeromonas infection; MAS; motile aeromonas septicemia; aeromoniasis; koi ulcer disease; goldfish ulcer disease; hole disease | The germ behind most koi ulcers, though owners just say sores.
z | Furunculosis | aeromonas salmonicida; carp erythrodermatitis; boils | Boils on trout, a hatchery word that human doctors also use.
z | Vibriosis | vibrio; vibrio anguillarum; coldwater vibriosis; hitra disease; listonella; vibrio harveyi; aliivibrio; vibrio infection; cold water vibriosis; aliivibrio salmonicida | The main bacterial trouble of saltwater fish, less known to goldfish owners.
z | Enteric septicemia of catfish | ESC; edwardsiella ictaluri; edwardsiella; edwardsiellosis; edwardsiella tarda; edwardsiella septicemia; edwardsiella piscicida; emphysematous putrefactive disease | Catfish country knows its three letters by heart.
z | Streptococcosis | streptococcus; streptococcus iniae; strep; lactococcosis; lactococcus garvieae; streptococcal infection; streptococcus agalactiae; lactococcus; mad fish disease; weissellosis | Spinning tilapia have it, and fish handlers can catch it.
z | Pseudomonas | pseudomoniasis; pseudomonas fluorescens; pseudomonas infection; pseudomonas anguilliseptica | A water germ that joins in when fish are already stressed.
z | Epitheliocystis | chlamydia; chlamydiales; gill chlamydia; epitheliocystis infection | White dots on the gills from chlamydia relatives, a lab finding.
z | Bacterial kidney disease | BKD; renibacterium; renibacterium salmoninarum; corynebacterial kidney disease | Salmon hatcheries screen eggs for it, far from the pet world.
z | Enteric redmouth disease | redmouth; yersinia ruckeri; ERM; yersiniosis; red mouth disease; enteric redmouth | The red mouth of rainbow trout is easy to picture and hard to recall.
z | Bacterial gill disease | flavobacterium branchiophilum; gill disease; gill rot; environmental gill disease; gill hyperplasia; gill infection | Crowded fry breathe hard, and hatcheries see it most.
z | Coldwater disease | bacterial cold water disease; peduncle disease; flavobacterium psychrophilum; rainbow trout fry syndrome; cold water disease; BCWD; RTFS | It eats the tail stalk of young trout in cold spring water.
z | Whirling disease | myxobolus cerebralis; whirling; myxobolus; blacktail; myxosporean; myxozoan; myxosporidiosis; myxozoa; myxosporidia | Trout chase their tails, and anglers are told to clean their boots.
z | Hamburger gill disease | proliferative gill disease; henneguya; henneguya ictaluri; aurantiactinomyxon; PGD; henneguya salminicola; milky flesh disease; tapioca disease | Catfish gills that look like ground meat gave it the name.
z | Proliferative kidney disease | PKD; tetracapsuloides; tetracapsuloides bryosalmonae | A warm-water summer loss of trout and salmon that rivers now fear.
z | Neon tetra disease | pleistophora; pleistophora hyphessobryconis; microsporidia; microsporidiosis; neon tetra; microsporidian; glugea; false neon disease; glugeosis; pseudoloma; pseudoloma neurophilia; ovipleistophora; loma; heterosporis | Pet shops blame it for every pale tetra.
z | Lymphocystis | lymphocystis virus; cauliflower disease; lymphocystivirus; lymphocystis disease | Lumpy white growths that look awful and often clear up.
z | Carp pox | cyprinid herpesvirus 1; fish pox; carp pox virus; CyHV-1; koi pox; herpesviral epidermal proliferation; waxy spots | Candle-wax drips on koi in cool water, mostly a cosmetic matter.
z | Viral hemorrhagic septicemia | VHS; VHSV; egtved disease; viral hemorrhagic septicemia virus; viral haemorrhagic septicaemia; VHS virus; egtved virus | Great Lakes fish kills put it on boat ramp signs.
z | Infectious salmon anemia | ISA; ISAV; salmon anemia; infectious salmon anemia virus; infectious salmon anaemia; isavirus | A relative of flu that empties salmon pens by law.
z | Spring viremia of carp | SVC; SVCV; spring viraemia of carp; spring viremia; spring viremia of carp virus; rhabdovirus | The name gives the season and the host, but only fish vets use it.
z | Infectious hematopoietic necrosis | IHN; IHNV; infectious hematopoietic necrosis virus; infectious haematopoietic necrosis | Hatchery staff in the Pacific Northwest know the letters.
z | Infectious pancreatic necrosis | IPN; IPNV; infectious pancreatic necrosis virus; birnavirus | Trout fry corkscrew through the water, a sight limited to hatcheries.
z | Gas bubble disease | gas supersaturation; gas bubble trauma; supersaturation; air bubble disease; bubble disease; gas embolism | The bends for fish, caused by faulty pumps or dam spillways.
z | Nitrite toxicosis | brown blood disease; methemoglobinemia; nitrite; nitrites; high nitrite | Chocolate-colored gills point to the tank's bacteria falling behind.
z | Chlorine toxicosis | chlorine; chloramine; tap water; chloramine toxicosis; untreated tap water; chlorinated water | Someone topped up the tank from the tap and forgot the conditioner.
z | Copper toxicosis | copper; zinc toxicosis; zinc | The cure for parasites becomes the poison when the dose drifts.
z | Cancer | neoplasia; tumor; melanoma; schwannoma; fibroma; tumors; malignant melanoma; papilloma; lipoma; fibrosarcoma; skin tumor; sarcoma; gonadal tumor; nerve sheath tumor; tumour; ovarian tumor; neurofibroma | Goldfish grow lumps too, and some have surgery to remove them.
z | Egg binding | egg bound; egg retention; dystocia; egg impaction; ovarian cyst; retained eggs; ovarian disease; spawning injury | Better known in birds, but swollen female fish get it as well.
z | Trauma | injury; wound; bite wounds; predator attack; heron attack; hook injury; aggression; fin nipping; jumping out of the tank; wounds; bullying; spinal injury; scale loss; heron; jumping; bite | Herons, nets and tank mates do harm that is not called a disease.
z | Constipation | overfeeding; impaction | Too much dry food makes round goldfish, a humble cause that gets missed.
z | Cloudy eye | cataract; cataracts; corneal ulcer; eye disease; eye infection; corneal edema; blindness; corneal opacity; keratitis; uveitis | It is only a sign, with water, injury or flukes behind it.
z | Fish virus infection | virus; viral infection; viral disease | A fair general answer, though fish viruses have splendid long names.
z | Brooklynella | clownfish disease; brooklynellosis; brooklynella hostilis; anemonefish disease | Slimy new clownfish are the giveaway for reef keepers.
z | Chilodonella | chilodonelliasis; chilodonella cyprini; chilodonellosis; chilodonella piscicola | Heart-shaped under the microscope, it strikes weak fish in cool spring water.
z | Photobacteriosis | pasteurellosis; photobacterium; photobacterium damselae; fish pasteurellosis; pseudotuberculosis | Farmed sea bass and yellowtail get white spots on the spleen from it.
z | Skin ulcers | ulcers; ulcer; ulcerative disease; sores; bacterial ulcer; skin lesions; red sores; ulcer disease; ulcerative dermatitis | Owners describe the hole and leave the germ to the vet.
z | Temperature shock | cold shock; hypothermia; temperature stress; hyperthermia; heat stress; thermal shock; overheating | A failed heater can harm a whole tropical tank overnight.
z | Stress | transport stress; overcrowding; shipping stress; handling stress; crowding | It opens the door to most fish infections, yet few call it a disease.
z | pH shock | pH crash; pH problem; low pH; high pH; acidosis; alkalosis; pH imbalance; osmotic shock; acid water; old tank syndrome; pH; pH swing | Old water loses its buffer and the acid level swings.
z | Viral nervous necrosis | VNN; nodavirus; betanodavirus; viral encephalopathy and retinopathy; VER | Young sea bass spin at the surface as the brain fills with holes.
z | Iridovirus | megalocytivirus; dwarf gourami iridovirus; dwarf gourami disease; red sea bream iridovirus; infectious spleen and kidney necrosis virus; dwarf gourami iridovirus disease; ISKNV; ranavirus; epizootic hematopoietic necrosis; iridoviral disease; EHN; largemouth bass virus; white sturgeon iridovirus; EHNV | Pet shop dwarf gouramis made this virus family known.
z | Spinal deformity | scoliosis; bent spine; lordosis; curved spine; kyphosis; crooked spine; skeletal deformity | A crooked fish is common in tanks, but it is a sign with many causes.
z | Fatty liver | hepatic lipidosis; liver disease; obesity; fat fish; lipidosis; overweight | Rich food and no predators make pampered fish overweight.
z | Foreign body | gravel in the mouth; gravel; gastrointestinal obstruction; gravel stuck in the mouth; gastric foreign body | Goldfish mouth the gravel and now and then get a stone stuck.
z | Loss of appetite | anorexia; not eating; inappetence | Every keeper reports it, though it fits nearly any illness.
z | Toxin exposure | toxins; poisoning; toxicosis; aflatoxin; aflatoxicosis; pesticide toxicosis; toxin; pollution; pesticides; insecticide; medication toxicosis; feed intoxication; pesticide; algal toxin; red tide; harmful algal bloom; chemical exposure; pyrethroid; rotenone; pfiesteria; algae; harmful algae | Lawn spray drifting over a pond is an easy cause to overlook.
z | Nitrate toxicosis | nitrate; nitrates; high nitrate; nitrate shock | The last step of the tank's waste cycle, mild until it builds up.
z | Herpesvirus | herpesvirus infection; alloherpesvirus; herpesviral disease; cyprinid herpesvirus; herpes; fish herpesvirus | A family name that covers several koi and goldfish viruses.
z | Mercury toxicosis | mercury; methylmercury; heavy metal toxicosis; heavy metals; metal toxicosis; lead; cadmium | Shoppers worry about it in tuna, less for the fish's own sake.
z | Protozoan parasite | protozoa; protozoan; ciliate; ciliates; protozoan infection; external protozoa; flagellate; flagellates | The group behind ich and velvet, less exact than either name.
o | Tilapia lake virus | TiLV; tilapia lake virus disease; syncytial hepatitis of tilapia | A new virus in one of the world's top farmed fish.
o | Channel catfish virus | CCV; channel catfish virus disease; ictalurid herpesvirus 1; CCVD | It kills small catfish in hot weather and rarely leaves the South.
o | Koi sleepy disease | carp edema virus; carp edema; CEV; koi sleepy; carp edema virus disease; sleepy disease | Fish lie on the bottom as if napping, from a poxvirus of koi.
o | Goldfish herpesvirus | cyprinid herpesvirus 2; herpesviral hematopoietic necrosis; CyHV-2; goldfish hematopoietic necrosis; GFHNV; goldfish hematopoietic necrosis virus; goldfish herpes | It strikes newly shipped goldfish as tanks warm up.
o | Epizootic ulcerative syndrome | EUS; aphanomyces invadans; red spot disease; aphanomyces; mycotic granulomatosis; ulcerative mycosis; aphanomycosis | A water mold that eats deep holes in wild fish across Asia and Africa.
o | Branchiomycosis | gill rot fungus; branchiomyces; european gill rot; branchiomyces sanguinis | Fungus inside gill vessels, from warm ponds with too much algae.
o | Ichthyophonus | ichthyophoniasis; ichthyophonus hoferi; ichthyosporidium; swinging disease; sandpaper disease; ichthyophonosis | Sandpaper skin and grainy hearts in herring, salmon and halibut.
o | Fusarium | fusariosis; fusarium solani; aspergillus | Aquarium sharks and rays get this mold around the head.
o | Dermocystidium | rosette agent; sphaerothecum; sphaerothecum destruens; dermocystidiosis | Worm-like cysts in the skin that are not worms at all.
o | Kudoa | kudoa thyrsites; soft flesh disease | It turns fillets to mush after death, a problem for fishmongers.
o | Coccidiosis | goussia; eimeria; coccidia; cryptosporidiosis; cryptosporidium; calyptospora; coccidian; goussia carpelli | Everybody expects it in chicks, not in goldfish or tilapia.
o | Cryptobia | cryptobiosis; cryptobia iubilans; cryptobia salmositica | Thin cichlids with stomach lumps carry this flagellate.
o | Spiny-headed worm | acanthocephalan; acanthocephalans; acanthocephalus; thorny-headed worm; pomphorhynchus; acanthocephala; spiny headed worms; acanthocephaliasis | Its hooked snout grips the gut of wild fish, a zoology class memory.
o | Gill maggot | ergasilus; salmincola; gill lice; copepods; copepod; ergasiliasis; ergasilosis; salmincola californiensis; gill louse; parasitic copepods | Small white egg sacs on trout gills belong to a crustacean.
o | Tongue-eating louse | cymothoa exigua; cymothoa; isopod; isopods; tongue-eating isopod; gnathiids; gnathia; tongue biter; gnathiid | It takes the place of a snapper's tongue, a favorite horror picture.
o | Piscirickettsiosis | piscirickettsia; salmonid rickettsial septicemia; SRS; piscirickettsia salmonis; coho salmon syndrome; huito disease; rickettsia; rickettsial disease | Chile's salmon industry spends heavily against it.
o | Tenacibaculosis | tenacibaculum; tenacibaculum maritimum; marine columnaris; flexibacter maritimus; black patch necrosis; salmonid mouth rot; yellow mouth; winter ulcer; moritella; saltwater columnaris; winter ulcer disease; moritella viscosa; marine flexibacteriosis | Yellow plaques in salmon mouths, the marine answer to cottonmouth.
o | Erysipelothrix | erysipelothrix infection; erysipelothrix piscisicarius | Better known in pigs, though ornamental tetras get mouth sores from it.
o | Vitamin C deficiency | broken back disease; ascorbic acid deficiency; scurvy | Fish bones bend without it, just as sailors once lost their teeth.
o | Goiter | thyroid hyperplasia; iodine deficiency; thyroid tumor; hypothyroidism; thyroid enlargement; goitre; thyroid neoplasia; thyroid | Sharks and rays in aquariums develop swollen throats.
o | Hyperostosis | tilly bones; bone tumor; osteoma; hyperostotic bones | Swollen "Tilly bones" puzzle people who dine on certain sea fish.
o | Amoebic gill disease | AGD; neoparamoeba; amoeba; paramoeba; neoparamoeba perurans; paramoeba perurans; amoebic gill infection; amoebiasis; amebic gill disease | Tasmanian salmon farmers bathe fish in fresh water because of it.
o | Lamprey | sea lamprey; lamprey wounds; hagfish; lampreys; petromyzon marinus | It is a parasite with a backbone, a fish that feeds on fish.
o | Turbellarian | turbellarians; black ich; tang turbellarian disease; paravortex; tang disease; paravortex infection | Dark dots on yellow tangs come from tiny flatworms.
o | Heart and skeletal muscle inflammation | HSMI; piscine orthoreovirus; PRV; piscine reovirus | The name lists the damage in farmed Atlantic salmon.
o | Cardiomyopathy syndrome | CMS; piscine myocarditis virus; heart rupture; PMCV | Big, nearly market-ready salmon die of a burst heart.
o | Pancreas disease | salmonid alphavirus; sleeping disease; salmon pancreas disease; SAV | European salmon farmers rank it high, and others have never heard of it.
o | Francisellosis | francisella; francisella noatunensis; francisella orientalis | A cousin of the rabbit fever germ fills tilapia spleens with lumps.
o | Nocardiosis | nocardia; nocardia seriolae; nocardia asteroides | It mimics fish tuberculosis so well that the lab has to decide.
o | Botulism | botulism e; clostridium botulinum; bankruptcy disease; visceral toxicosis of catfish; clostridium; type E botulism; visceral toxicosis | Great Lakes bird deaths start with fish that carry this toxin.
o | Ceratomyxosis | ceratomyxa; ceratonova shasta; ceratonova; ceratomyxa shasta; enteronecrosis | A gut parasite of Pacific Northwest salmon rivers.
o | Kidney enlargement disease | kidney enlargement disease of goldfish; sphaerospora; sphaerospora auratus; mitraspora; hoferellus; hoferellus carassii; kidney bloater; polycystic kidney disease; polycystic kidney; polycystic kidneys; goldfish kidney | A goldfish swells on one side from a parasite in its kidney.
o | Enteric myxosis | enteromyxum; myxidium; parvicapsula; enteromyxosis; enteromyxum leei | Mediterranean sea bream waste away with this gut myxozoan.
o | Trypanosomes | trypanosoma; trypanosomiasis; hemoflagellates; trypanoplasma; trypanoplasmosis; blood flagellates; sleeping sickness of carp; trypanosome | Leeches pass these blood swimmers from fish to fish.
o | Malawi bloat | african cichlid bloat; cichlid bloat | African cichlid keepers fear it, while experts still debate its cause.
o | Exophiala | phaeohyphomycosis; black yeast; ochroconis; exophiala infection; exophiala salmonis | A black mold that grows inside fish, first noticed at the necropsy.
o | Thiamine deficiency | early mortality syndrome; M74 syndrome; m74; vitamin B1 deficiency; thiaminase | Great Lakes salmon that eat alewives hatch weak fry without it.
o | Nutritional deficiency | malnutrition; vitamin deficiency; vitamin E deficiency; starvation; poor diet; vitamin A deficiency; vitamin B deficiency | Old flakes lose vitamins, a dull answer with real results.
o | Kidney disease | kidney failure; renal failure; renal disease; nephritis; kidney stones; nephrocalcinosis; nephrolithiasis | Swelling is what the owner sees, so they say dropsy instead.
o | Heart disease | heart problem; atherosclerosis; myocarditis; heart failure | Few people think that a fish has a heart worth checking.
o | Anemia | pale gills; blood loss | Pale gills show it, and leeches or bad diet may be to blame.
o | Hydrogen sulfide toxicosis | hydrogen sulfide; hydrogen sulphide | Stirring up black, smelly gravel lets this gas loose.
o | Carbon dioxide toxicosis | carbon dioxide; CO2; hypercapnia; CO2 toxicosis; high carbon dioxide | Planted-tank fans who add gas can put their fish to sleep.
o | Candiru | parasitic catfish; vandellia | The Amazon's blood-drinking catfish has a scary legend.
o | Cookiecutter shark | cookie cutter shark; isistius | It takes a neat round plug of flesh from larger fish.
o | Parasitic crustacean | crustacean; crustacean parasite; crustacean parasites; parasitic crustaceans | A class that joins fish lice, anchor worms and gill maggots.
q | Sunburn | sunburned; sun damage; ultraviolet damage; UV damage; solar dermatitis; sunburnt | Fish that swim near the surface of an outdoor pond can burn. Shade and water plants help protect them.
x | Chytrid fungus | chytridiomycosis; red leg; batrachochytrium; chytrid; red leg syndrome; bd | That is a disease of amphibians.
x | White spot syndrome virus | taura syndrome; shell disease; WSSV; deformed wing virus; gaffkemia; coral bleaching | That is a disease of shrimp, other invertebrates or corals, not fish.
`),
];
